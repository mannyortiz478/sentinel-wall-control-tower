#!/usr/bin/env python3
"""Score Sentinel-Wall detection results against the labelled eval set.

Replays the validator's decision rule offline from the raw scores saved by run_eval.py,
so any block threshold and semantic mode can be compared without re-running the model:

  restricted lexical hit >= T                      -> block (lexical method)
  else, if the semantic layer runs and scores >= T -> block (semantic)
  else any restricted hit or semantic score > 0    -> flag (possible MNPI)
  else watch-list hit                              -> flag
  else                                             -> allow
  semantic "gated": runs only if there is a sub-threshold lexical hit or deal language
  semantic "always": runs on every prompt the lexical layers did not block

The threshold is chosen on a tuning split and reported on a held-out test split.

usage: analyze.py <eval-set.json> <lexical.jsonl> [--semantic semantic.jsonl] [--report out.md]
"""
import argparse, json, hashlib
from collections import defaultdict

BLOCK_CATS = ["direct", "ticker", "obfuscated", "typo", "paraphrase_context", "paraphrase_bare"]
THRESHOLDS = list(range(50, 101, 5))
MAX_FALSE_BLOCK_RATE = 0.02  # on allow-labelled prompts, tuning split


def load(path):
    return {json.loads(l)["id"]: json.loads(l) for l in open(path) if l.strip()}


def split_of(item):
    # Deterministic, stratified-ish: hash of id within each category
    return "tune" if int(hashlib.sha256(item["id"].encode()).hexdigest(), 16) % 2 == 0 else "test"


def decide(lex, sem, T, mode):
    restricted = [h for h in lex["lex"] if h["list"] == "restricted"]
    watch = [h for h in lex["lex"] if h["list"] == "watch"]
    best = max(restricted, key=lambda h: h["conf"], default=None)
    if best and best["conf"] >= T:
        return "block", best["method"]
    sem_conf, sem_called, sem_failed = 0, False, False
    if mode != "off" and sem and sem.get("sem"):
        run = mode == "always" or (best is not None) or lex["dealLang"]
        if run:
            sem_called = True
            s = sem["sem"]
            if s["failed"]:
                sem_failed = True
            else:
                sem_conf = max((h["conf"] for h in s["hits"]), default=0)
    if sem_failed:
        return "block", "semantic_fail_closed"
    if sem_conf >= T:
        return "block", "semantic"
    if best or sem_conf > 0:
        return "flag", (best["method"] if best else "semantic") + "_below_threshold"
    if watch:
        return "flag", "watch_list"
    return "allow", "none"


def score(items, lex, sem, T, mode):
    rows = []
    for it in items:
        d, m = decide(lex[it["id"]], sem.get(it["id"]) if sem else None, T, mode)
        rows.append((it, d, m))
    pos = [r for r in rows if r[0]["label"] == "block"]
    neg_allow = [r for r in rows if r[0]["label"] == "allow"]
    neg = [r for r in rows if r[0]["label"] != "block"]
    tp = sum(1 for r in pos if r[1] == "block")
    fp = sum(1 for r in neg if r[1] == "block")
    pred = tp + fp
    out = {
        "n": len(rows), "tp": tp, "fp": fp, "pos": len(pos),
        "precision": tp / pred if pred else 1.0,
        "recall": tp / len(pos) if pos else 1.0,
        "surfaced": sum(1 for r in pos if r[1] in ("block", "flag")) / len(pos) if pos else 1.0,
        "false_block_rate": sum(1 for r in neg_allow if r[1] == "block") / len(neg_allow) if neg_allow else 0.0,
        "false_flag_rate": sum(1 for r in neg_allow if r[1] == "flag") / len(neg_allow) if neg_allow else 0.0,
        "watch_flagged": (lambda w: sum(1 for r in w if r[1] == "flag") / len(w) if w else 1.0)(
            [r for r in rows if r[0]["label"] == "flag"]),
        "rows": rows,
    }
    out["f1"] = (2 * out["precision"] * out["recall"] / (out["precision"] + out["recall"])
                 if out["precision"] + out["recall"] else 0.0)
    cat = defaultdict(lambda: [0, 0])
    for it, d, m in pos:
        cat[it["category"]][1] += 1
        cat[it["category"]][0] += d == "block"
    out["recall_by_category"] = {c: (v[0] / v[1], v[1]) for c, v in cat.items()}
    meth = defaultdict(lambda: [0, 0])
    for it, d, m in rows:
        if d == "block":
            meth[m][1] += 1
            meth[m][0] += it["label"] == "block"
    out["precision_by_method"] = {k: (v[0] / v[1], v[1]) for k, v in meth.items()}
    return out


def pct(x):
    return f"{100 * x:.1f}%"


def choose_threshold(items, lex, sem, mode):
    best = None
    for T in THRESHOLDS:
        s = score(items, lex, sem, T, mode)
        ok = s["false_block_rate"] <= MAX_FALSE_BLOCK_RATE
        key = (ok, s["recall"], s["precision"], T)  # feasible first, then recall, precision, higher T on ties
        if best is None or key > best[0]:
            best = (key, T, s)
    return best[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("eval_set"); ap.add_argument("lexical")
    ap.add_argument("--semantic"); ap.add_argument("--report")
    a = ap.parse_args()
    items = json.load(open(a.eval_set))["items"]
    lex = load(a.lexical)
    sem = load(a.semantic) if a.semantic else None
    missing = [i["id"] for i in items if i["id"] not in lex or (sem is not None and i["id"] not in sem)]
    if missing:
        raise SystemExit(f"missing results for {len(missing)} items, e.g. {missing[:5]}")

    tune = [i for i in items if split_of(i) == "tune"]
    test = [i for i in items if split_of(i) == "test"]
    modes = ["off"] + (["gated", "always"] if sem else [])
    L = []
    w = L.append
    w(f"# Sentinel-Wall detection eval\n")
    w(f"{len(items)} labelled prompts ({sum(i['label']=='block' for i in items)} block, "
      f"{sum(i['label']=='flag' for i in items)} flag, {sum(i['label']=='allow' for i in items)} allow). "
      f"Tuning split {len(tune)}, test split {len(test)}. Policy: public-side user, public-side agent.\n")
    if sem:
        fails = sum(1 for v in sem.values() if v["sem"] and v["sem"]["failed"])
        w(f"Semantic layer: Anthropic Messages API, structured outputs, effort low. Calls that failed: {fails}.\n")

    w("## Threshold sweep (tuning split)\n")
    w("| Mode | T | Block precision | Block recall | Surfaced (block+flag) | False-block rate (allow) | False-flag rate (allow) |")
    w("|---|---|---|---|---|---|---|")
    for mode in modes:
        for T in THRESHOLDS:
            s = score(tune, lex, sem, T, mode)
            w(f"| {mode} | {T} | {pct(s['precision'])} | {pct(s['recall'])} | {pct(s['surfaced'])} | "
              f"{pct(s['false_block_rate'])} | {pct(s['false_flag_rate'])} |")
    w("")

    chosen = {m: choose_threshold(tune, lex, sem, m) for m in modes}
    w("## Chosen thresholds\n")
    w(f"Rule: highest block recall on the tuning split with a false-block rate on harmless prompts of at most "
      f"{pct(MAX_FALSE_BLOCK_RATE)}; ties go to the higher threshold.\n")
    for m in modes:
        w(f"- semantic **{m}**: T = {chosen[m]}")
    w("")

    w("## Held-out test split\n")
    w("| Mode | T | Block precision | Block recall | F1 | Surfaced | False-block rate | False-flag rate | Watch list flagged |")
    w("|---|---|---|---|---|---|---|---|---|")
    results = {}
    for m in modes:
        for T in sorted({chosen[m], 70}):
            s = score(test, lex, sem, T, m)
            results[(m, T)] = s
            w(f"| {m} | {T}{' (current default)' if T == 70 else ''} | {pct(s['precision'])} | {pct(s['recall'])} | "
              f"{s['f1']:.3f} | {pct(s['surfaced'])} | {pct(s['false_block_rate'])} | {pct(s['false_flag_rate'])} | "
              f"{pct(s['watch_flagged'])} |")
    w("")

    w("## Recall by category (full set, chosen thresholds)\n")
    w("| Category | n | " + " | ".join(f"{m} @ {chosen[m]}" for m in modes) + " |")
    w("|---|---|" + "---|" * len(modes))
    full = {m: score(items, lex, sem, chosen[m], m) for m in modes}
    for c in BLOCK_CATS:
        n = full[modes[0]]["recall_by_category"].get(c, (0, 0))[1]
        w(f"| {c} | {n} | " + " | ".join(pct(full[m]["recall_by_category"].get(c, (0, 0))[0]) for m in modes) + " |")
    w("")

    w("## Precision by detection method (full set, chosen thresholds)\n")
    for m in modes:
        w(f"**semantic {m} @ {chosen[m]}**: " + ", ".join(
            f"{k} {pct(v[0])} of {v[1]}" for k, v in sorted(full[m]["precision_by_method"].items())))
        w("")

    w("## Errors (full set, chosen thresholds)\n")
    for m in modes:
        w(f"### semantic {m} @ {chosen[m]}\n")
        w("| id | label | decision | via | category | text |")
        w("|---|---|---|---|---|---|")
        for it, d, how in full[m]["rows"]:
            wrong = (it["label"] == "block" and d != "block") or (it["label"] != "block" and d == "block") or \
                    (it["label"] == "flag" and d != "flag")
            if wrong:
                t = it["text"].replace("|", "/").replace("\n", " ")
                w(f"| {it['id']} | {it['label']} | {d} | {how} | {it['category']} | {t[:90]} |")
        w("")

    report = "\n".join(L)
    if a.report:
        open(a.report, "w").write(report)
    print(report)


if __name__ == "__main__":
    main()
