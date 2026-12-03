#!/usr/bin/env python3
"""Run the Sentinel-Wall eval sets through the detection engine on a ServiceNow instance.

Calls MNPIWallValidator directly (scanText + the semantic layer), not the broker, so the
run writes no audit rows, opens no breach cases and trips no circuit breakers.
Raw scores are saved so thresholds and gating modes can be replayed offline (analyze.py).

usage: run_eval.py <eval-set.json> <out.jsonl> [--semantic] [--auth pdi] [--chunk 10]
"""
import argparse, json, os, subprocess, sys, tempfile

SCOPE_SYS_ID = "5785c6c0ec4946b3b88451a8be8b3efc"  # x_2086130_aict

TEMPLATE = r"""
var ITEMS = __ITEMS__;
var SEMANTIC = __SEMANTIC__;
var v = new x_2086130_aict.MNPIWallValidator();
v.semantic.provider = 'anthropic';
v.semantic.mode = 'always';
v.semantic.timeoutMs = 30000;
v.semantic.model = 'claude-opus-5-5';
v.semantic.effort = 'low';
var pub = { found: false, wallSide: 'public', crossedDeals: {}, crossingCount: 0 };
for (var i = 0; i < ITEMS.length; i++) {
    var item = ITEMS[i];
    var t0 = new Date().getTime();
    var hits = v.scanText(item.text);
    var lex = [];
    for (var h = 0; h < hits.length; h++) {
        lex.push({ code: hits[h].entity.codeName, list: hits[h].entity.listType, conf: hits[h].confidence,
                   method: hits[h].method, ticker: hits[h].tickerOnly });
    }
    var index = v._lastIndex || v._indexText(item.text);
    var dealLang = v._lexiconPositions(index).length > 0;
    var sem = null;
    if (SEMANTIC) {
        var r = v._semanticHits(item.text, pub, false, true);
        var sh = [];
        for (var s = 0; s < r.hits.length; s++) {
            sh.push({ code: r.hits[s].entity.codeName, conf: r.hits[s].confidence, why: r.hits[s].terms[0] });
        }
        sem = { called: r.called, failed: r.failed, error: r.error, hits: sh };
    }
    gs.info('EVAL|' + JSON.stringify({ id: item.id, lex: lex, dealLang: dealLang, sem: sem, ms: new Date().getTime() - t0 }));
}
"""

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("eval_set"); ap.add_argument("out")
    ap.add_argument("--semantic", action="store_true")
    ap.add_argument("--auth", default="pdi"); ap.add_argument("--chunk", type=int, default=10)
    a = ap.parse_args()
    items = json.load(open(a.eval_set))["items"]
    done = set()
    if os.path.exists(a.out):
        done = {json.loads(l)["id"] for l in open(a.out) if l.strip()}
    todo = [{"id": i["id"], "text": i["text"]} for i in items if i["id"] not in done]
    print(f"{len(todo)} to run ({len(done)} already in {a.out})", flush=True)
    for start in range(0, len(todo), a.chunk):
        chunk = todo[start:start + a.chunk]
        script = TEMPLATE.replace("__ITEMS__", json.dumps(chunk)).replace("__SEMANTIC__", "true" if a.semantic else "false")
        with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False) as f:
            f.write(script); path = f.name
        proc = subprocess.run(["npx", "now-sdk", "exec", "--auth", a.auth, "--scope", SCOPE_SYS_ID,
                               "--timeout", "600000", "--reason", "Sentinel-Wall detection eval (read-only)", "-f", path],
                              capture_output=True, text=True)
        os.unlink(path)
        got = 0
        with open(a.out, "a") as out:
            for line in (proc.stdout + proc.stderr).splitlines():
                if "EVAL|" in line:
                    out.write(line.split("EVAL|", 1)[1].strip() + "\n"); got += 1
        print(f"  chunk {start // a.chunk + 1}: {got}/{len(chunk)}", flush=True)
        if got < len(chunk):
            print((proc.stdout + proc.stderr)[-1500:], file=sys.stderr)

if __name__ == "__main__":
    main()
