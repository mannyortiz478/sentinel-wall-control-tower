/**
 * MNPIWallValidator
 * -----------------------------------------------------------------------------
 * User clearance + Restricted List engine for the Sentinel-Wall information
 * barrier (SEC Rule 10b-5 / FINRA information-barrier controls).
 *
 * Matching is layered. Every hit carries the method that found it and a
 * confidence score; the highest-confidence match per entity wins.
 *
 *   Method              Conf  Catches
 *   ------------------  ----  ------------------------------------------------
 *   literal              100  "Project Falcon", "$HLCN" (whole term, as typed)
 *   normalised            90  "Pr0ject F-a-l-c-o-n", "ProjectFalcon", "Halcyón",
 *                             "H L C N" (leetspeak, separators, spacing, accents)
 *   descriptor_context    80  a Compliance-curated paraphrase ("the robotics
 *                             target") NEAR deal language ("bid", "tender offer")
 *   fuzzy                 75  "Projct Falcon", "Halcyon Robtics" (typos within
 *                             1-2 edits, Damerau-Levenshtein)
 *   descriptor            55  the paraphrase on its own, no deal language nearby
 *   semantic            <=95  rewording nobody anticipated ("that warehouse-bots
 *                             outfit Osprey is circling") - an LLM judges the text
 *                             against each deal's Semantic profile. Optional, off
 *                             by default; see MNPISemanticClassifier.
 *
 * Restricted-list hits at or above x_2086130_aict.match.block_threshold are
 * violations; hits below it are allowed but flagged "possible_mnpi" for Control
 * Room review. Tickers never match fuzzily (too short to do so safely).
 *
 * The first five methods are lexical and rule-based. Only the semantic layer
 * understands meaning, and it only runs when x_2086130_aict.semantic.enabled is
 * true and the lexical layers have not already blocked the text.
 *
 * Query budget per evaluate() call - constant, never inside a loop:
 *   1 x wall clearance lookup   (unique index on user, setLimit(1))
 *   0-1 x wall-crossing lookup  (public-side users only; index on user+state)
 *   1 x restricted list load    (index on active+list_type, setLimit(max))
 *   0-1 x outbound model call   (semantic layer, bounded by a timeout)
 * The text is tokenised once and indexed in memory; all matching is hash lookups
 * plus edit-distance checks on a pre-filtered bucket of candidates.
 *
 * Runs in system context (GlideRecord, not GlideRecordSecure) on purpose: the
 * calling agent must be able to have text checked against the restricted list
 * without being able to read the list.
 *
 * Scope: x_2086130_aict   Access: package_private
 */
var MNPIWallValidator = Class.create();

MNPIWallValidator.TABLE_CLEARANCE = 'x_2086130_aict_wall_clearance';
MNPIWallValidator.TABLE_RESTRICTED = 'x_2086130_aict_restricted_entity';
MNPIWallValidator.TABLE_CROSSING = 'x_2086130_aict_wall_crossing';
MNPIWallValidator.MAX_CROSSINGS = 200;   // per user; far above any realistic number of live crossings
MNPIWallValidator.REDACTION_TOKEN = '[REDACTED-MNPI]';

MNPIWallValidator.SIDE = {
    PRIVATE: 'private',
    PUBLIC: 'public',
    ABOVE_WALL: 'above_wall'
};

MNPIWallValidator.CONFIDENCE = {
    literal: 100,
    normalised: 90,
    descriptor_context: 80,
    fuzzy: 75,
    descriptor: 55
};

MNPIWallValidator.DEFAULT_DEAL_LEXICON = 'acquisition,acquire,acquirer,takeover,take private,tender offer,merger,' +
    'bid,bidder,offer price,premium,in play,deal,transaction,exclusivity,signing,announcement,unannounced,' +
    'ipo,pricing,bookbuild,placement,block trade,sell down,restructuring,forbearance,refinancing,' +
    'data room,due diligence,fairness opinion,inside,non public,confidential';

MNPIWallValidator.MAX_TOKENS = 8000;      // non-literal layers scan at most this many tokens
MNPIWallValidator.CONTEXT_WINDOW = 15;    // tokens either side of a descriptor searched for deal language
MNPIWallValidator.MIN_FUZZY_LENGTH = 6;   // shorter terms are never fuzzy-matched
MNPIWallValidator.LEET = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b', '@': 'a', '$': 's' };

MNPIWallValidator.prototype = {

    initialize: function () {
        var max = parseInt(gs.getProperty('x_2086130_aict.restricted_list.max_entities', '1000'), 10);
        this.maxEntities = (isNaN(max) || max < 1) ? 1000 : max;

        var threshold = parseInt(gs.getProperty('x_2086130_aict.match.block_threshold', '70'), 10);
        this.blockThreshold = isNaN(threshold) ? 70 : threshold;

        this.fuzzyEnabled = String(gs.getProperty('x_2086130_aict.match.fuzzy_enabled', 'true')) === 'true';

        var lexicon = gs.getProperty('x_2086130_aict.match.deal_lexicon', '') || MNPIWallValidator.DEFAULT_DEAL_LEXICON;
        this.dealLexicon = this._compilePhrases(lexicon);

        this.semantic = new MNPISemanticClassifier();

        this._entities = null;  // per-instance cache: one load per transaction
        this._lastIndex = null; // token index of the text scanned last
    },

    /* ====================================================================== */
    /* Clearance                                                              */
    /* ====================================================================== */

    /**
     * Resolve which side of the wall a user sits on, and which deals a public-side
     * user is currently wall-crossed for.
     * A user with no active clearance record is treated as PUBLIC (least privilege).
     * A public-side user may hold several crossings at once (one row per deal in
     * x_2086130_aict_wall_crossing). Only rows in state "active" whose expiry is
     * still in the future count: crossings must be approved and time-boxed.
     *
     * Queries: 1 (clearance) + at most 1 (crossings, public side only).
     *
     * @param {string} userId sys_user.sys_id
     * @returns {{found: boolean, wallSide: string, crossedDeals: Object<string, boolean>, crossingCount: number}}
     */
    getUserClearance: function (userId) {
        var clearance = {
            found: false,
            wallSide: MNPIWallValidator.SIDE.PUBLIC,
            crossedDeals: {},
            crossingCount: 0
        };
        if (!userId) {
            return clearance;
        }

        var gr = new GlideRecord(MNPIWallValidator.TABLE_CLEARANCE);
        gr.addQuery('user', userId);
        gr.addQuery('active', true);
        gr.setLimit(1);
        gr.query();
        if (gr.next()) {
            clearance.found = true;
            clearance.wallSide = gr.getValue('wall_side') || MNPIWallValidator.SIDE.PUBLIC;
        }

        if (clearance.wallSide === MNPIWallValidator.SIDE.PUBLIC) {
            var crossing = new GlideRecord(MNPIWallValidator.TABLE_CROSSING);
            crossing.addQuery('user', userId);
            crossing.addQuery('state', 'active');
            crossing.addQuery('expires', '>', new GlideDateTime().getValue());
            crossing.setLimit(MNPIWallValidator.MAX_CROSSINGS);
            crossing.query();
            while (crossing.next()) {
                var deal = crossing.getValue('deal');
                if (deal && !clearance.crossedDeals[deal]) {
                    clearance.crossedDeals[deal] = true;
                    clearance.crossingCount++;
                }
            }
        }
        return clearance;
    },

    /* ====================================================================== */
    /* Restricted list                                                        */
    /* ====================================================================== */

    /**
     * Load the effective restricted + watch list once and compile its terms.
     * @returns {Array<Object>} entities with compiled terms
     */
    loadRestrictedEntities: function () {
        if (this._entities !== null) {
            return this._entities;
        }

        var today = new GlideDateTime().getLocalDate().getValue(); // yyyy-MM-dd
        var entities = [];

        var gr = new GlideRecord(MNPIWallValidator.TABLE_RESTRICTED);
        gr.addQuery('active', true);
        gr.orderBy('list_type'); // 'restricted' before 'watch'
        gr.setLimit(this.maxEntities);
        gr.query();

        while (gr.next()) {
            var from = gr.getValue('effective_from');
            var to = gr.getValue('effective_to');
            if ((from && from > today) || (to && to < today)) {
                continue; // outside its effective window
            }
            entities.push(this._compileEntity({
                sysId: gr.getUniqueValue(),
                codeName: gr.getValue('deal_code_name') || '',
                issuer: gr.getValue('issuer_name') || '',
                ticker: gr.getValue('ticker') || '',
                aliases: gr.getValue('aliases') || '',
                descriptors: gr.getValue('descriptors') || '',
                profile: (gr.getValue('semantic_profile') || '').trim(),
                dealType: gr.getValue('deal_type') || '',
                listType: gr.getValue('list_type') || 'restricted'
            }));
        }

        if (entities.length >= this.maxEntities) {
            gs.warn('[Sentinel-Wall] Restricted list truncated at ' + this.maxEntities +
                ' entities. Raise x_2086130_aict.restricted_list.max_entities.');
        }

        this._entities = entities;
        return entities;
    },

    /* ====================================================================== */
    /* Scanning                                                               */
    /* ====================================================================== */

    /**
     * Scan text against the restricted / watch list with every matching layer.
     *
     * @param {string} text
     * @returns {Array<{entity: Object, terms: Array<string>, tickerOnly: boolean,
     *                  confidence: number, method: string, spans: Array<Array<number>>}>}
     */
    scanText: function (text) {
        var hits = [];
        this._lastIndex = null;
        if (!text) {
            return hits;
        }
        var entities = this.loadRestrictedEntities();
        if (entities.length === 0) {
            return hits;
        }

        var index = this._indexText(text);
        this._lastIndex = index;

        for (var i = 0; i < entities.length; i++) {
            var entity = entities[i];
            var hit = null;

            for (var t = 0; t < entity.terms.length; t++) {
                var match = this._matchTerm(entity.terms[t], text, index);
                if (!match) {
                    continue;
                }
                if (!hit) {
                    hit = { entity: entity, terms: [], tickerOnly: true, confidence: 0, method: '', spans: [] };
                }
                hit.terms.push(entity.terms[t].display);
                hit.spans = hit.spans.concat(match.spans);
                if (entity.terms[t].kind !== 'ticker') {
                    hit.tickerOnly = false;
                }
                if (match.confidence > hit.confidence) {
                    hit.confidence = match.confidence;
                    hit.method = match.method;
                }
            }

            if (hit) {
                hits.push(hit);
            }
        }
        return hits;
    },

    /**
     * Apply the information-barrier policy to a piece of text.
     *
     * Policy matrix (restricted-list hits):
     *   agent PUBLIC                      -> not permitted (a public-side agent may never carry MNPI)
     *   agent PRIVATE + user ABOVE_WALL   -> permitted
     *   agent PRIVATE + user PRIVATE      -> permitted
     *   agent PRIVATE + user PUBLIC       -> permitted only for the single deal the user is
     *                                        actively wall-crossed on
     * A not-permitted hit is a violation when its confidence reaches the block
     * threshold, otherwise it is allowed and flagged "possible_mnpi".
     * Watch-list hits never block: they are allowed and flagged for surveillance.
     *
     * @param {{userId: string, agentWallSide: string, text: string}} input
     * @returns {Object} verdict
     */
    evaluate: function (input) {
        var clearance = this.getUserClearance(input.userId);
        var agentIsPrivate = input.agentWallSide === MNPIWallValidator.SIDE.PRIVATE;
        var text = input.text || '';

        var verdict = {
            allowed: true,
            flagged: false,
            violationType: 'none',
            reason: '',
            userWallSide: clearance.wallSide,
            clearanceFound: clearance.found,
            matchedEntityId: '',
            matchedTerms: [],
            matchMethod: 'none',
            matchConfidence: 0,
            semanticChecked: false,
            redactable: true,
            sanitizedText: text
        };

        // ---- Lexical layers -------------------------------------------------
        var buckets = { violations: [], suspected: [], watch: [] };
        this._classifyHits(this.scanText(text), clearance, agentIsPrivate, buckets);

        // ---- Semantic layer (only when the lexical layers did not already block)
        if (buckets.violations.length === 0 && text && this.semantic.isEnabled()) {
            var outcome = this._semanticHits(text, clearance, agentIsPrivate, buckets.suspected.length > 0);
            verdict.semanticChecked = outcome.called;

            if (outcome.failed) {
                if (this.semantic.failMode === 'closed') {
                    verdict.allowed = false;
                    verdict.redactable = false;
                    verdict.violationType = 'engine_error';
                    verdict.reason = 'Semantic classifier unavailable (' + outcome.error + ') - request blocked (fail closed)';
                    verdict.sanitizedText = '';
                    return verdict;
                }
                verdict.reason = 'Semantic classifier unavailable - lexical screening only. ';
            } else {
                this._classifyHits(outcome.hits, clearance, agentIsPrivate, buckets);
            }
        }

        // ---- Verdict --------------------------------------------------------
        var violations = buckets.violations;

        if (violations.length > 0) {
            var tickerOnly = true;
            for (var v = 0; v < violations.length; v++) {
                if (!violations[v].tickerOnly) {
                    tickerOnly = false;
                }
                if (violations[v].spans.length === 0) {
                    verdict.redactable = false; // semantic hit: nothing specific to cut out
                }
            }
            this._summarise(verdict, violations);
            verdict.allowed = false;
            verdict.violationType = tickerOnly ? 'restricted_ticker' : 'mnpi_wall_breach';
            verdict.reason += (agentIsPrivate ?
                'User on the ' + clearance.wallSide + ' side is not cleared for ' :
                'Public-side agent may not process ') +
                violations.length + ' restricted-list entit' + (violations.length === 1 ? 'y' : 'ies') +
                ' (' + verdict.matchMethod + ' match, confidence ' + verdict.matchConfidence + ')' +
                (clearance.found ? '' : ' - no wall clearance on file, treated as public side');
            verdict.sanitizedText = verdict.redactable ? this.redact(text, violations.concat(buckets.suspected)) : '';
            return verdict;
        }

        if (buckets.suspected.length > 0) {
            this._summarise(verdict, buckets.suspected);
            verdict.flagged = true;
            verdict.violationType = 'possible_mnpi';
            verdict.reason += 'Possible indirect reference to a restricted-list entity (' + verdict.matchMethod +
                ' match, confidence ' + verdict.matchConfidence + ' is below block threshold ' +
                this.blockThreshold + ') - allowed and flagged for Control Room review';
            return verdict;
        }

        if (buckets.watch.length > 0) {
            this._summarise(verdict, buckets.watch);
            verdict.flagged = true;
            verdict.violationType = 'watch_list_hit';
            verdict.reason += 'Watch-list reference allowed and flagged for surveillance';
        }
        return verdict;
    },

    /**
     * Replace every matched span of the given hits with the redaction token.
     * Works on character offsets of the ORIGINAL text, so obfuscated and
     * misspelled references are removed as well as literal ones.
     *
     * @param {string} text
     * @param {Array<Object>} hits output of scanText()
     * @returns {string}
     */
    redact: function (text, hits) {
        text = text || '';
        var spans = [];
        for (var i = 0; i < hits.length; i++) {
            spans = spans.concat(hits[i].spans);
        }
        if (spans.length === 0) {
            return text;
        }
        spans.sort(function (a, b) {
            return a[0] - b[0] || a[1] - b[1];
        });

        var out = '';
        var cursor = 0;
        for (var s = 0; s < spans.length; s++) {
            var start = spans[s][0];
            var end = spans[s][1];
            if (end <= cursor) {
                continue; // fully inside a span already redacted
            }
            if (start >= cursor) {
                out += text.substring(cursor, start) + MNPIWallValidator.REDACTION_TOKEN;
            }
            // start < cursor: overlaps the previous span - token already written
            cursor = end;
        }
        return out + text.substring(cursor);
    },

    /* ====================================================================== */
    /* Internals - verdict                                                    */
    /* ====================================================================== */

    /** Is this user, through this agent, allowed to see this deal? */
    _isPermitted: function (entity, clearance, agentIsPrivate) {
        var SIDE = MNPIWallValidator.SIDE;
        if (!agentIsPrivate) {
            return false;
        }
        if (clearance.wallSide === SIDE.ABOVE_WALL || clearance.wallSide === SIDE.PRIVATE) {
            return true;
        }
        return clearance.crossedDeals[entity.sysId] === true;
    },

    /** Sort hits into violations / suspected / watch according to the policy matrix. */
    _classifyHits: function (hits, clearance, agentIsPrivate, buckets) {
        for (var i = 0; i < hits.length; i++) {
            var hit = hits[i];
            if (hit.entity.listType === 'watch') {
                buckets.watch.push(hit);
            } else if (this._isPermitted(hit.entity, clearance, agentIsPrivate)) {
                continue;
            } else if (hit.confidence >= this.blockThreshold) {
                buckets.violations.push(hit);
            } else {
                buckets.suspected.push(hit);
            }
        }
    },

    /**
     * Semantic layer. One outbound model call at most.
     *
     * Candidates are the deals that have a Semantic profile and that this
     * user/agent pair is NOT permitted to see - a private-side banker on a
     * private-side agent therefore never triggers a call.
     * In 'gated' mode the call is made only when the text contains deal language
     * or the lexical layers raised a low-confidence suspicion; 'always' screens
     * every such interaction.
     *
     * @returns {{called: boolean, failed: boolean, error: string, hits: Array}}
     */
    _semanticHits: function (text, clearance, agentIsPrivate, lexicalSuspicion) {
        var result = { called: false, failed: false, error: '', hits: [] };
        var entities = this.loadRestrictedEntities();
        var byId = {};
        var candidates = [];

        for (var i = 0; i < entities.length; i++) {
            var entity = entities[i];
            if (!entity.profile || this._isPermitted(entity, clearance, agentIsPrivate)) {
                continue;
            }
            byId[entity.sysId] = entity;
            candidates.push({ sysId: entity.sysId, dealType: entity.dealType, profile: entity.profile, entity: entity });
        }
        if (candidates.length === 0) {
            return result;
        }

        var index = this._lastIndex || this._indexText(text);
        if (this.semantic.mode === 'gated' && !lexicalSuspicion && this._lexiconPositions(index).length === 0) {
            return result; // nothing deal-like in the text: not worth a model call
        }

        if (candidates.length > this.semantic.maxCandidates) {
            candidates = this._rankCandidates(candidates, index).slice(0, this.semantic.maxCandidates);
        }

        result.called = true;
        var response = this.semantic.classify(text, candidates);
        if (!response.ok) {
            result.failed = true;
            result.error = response.error;
            return result;
        }

        for (var m = 0; m < response.matches.length; m++) {
            var match = response.matches[m];
            result.hits.push({
                entity: byId[match.sysId],
                terms: ['semantic: ' + (match.rationale || 'model judged the text to refer to this deal')],
                tickerOnly: false,
                confidence: match.confidence,
                method: 'semantic',
                spans: []
            });
        }
        return result;
    },

    /** Most relevant candidates first: share of profile words that also occur in the text. */
    _rankCandidates: function (candidates, index) {
        this._windows(index, 1);
        var words = index.exact[1];
        for (var i = 0; i < candidates.length; i++) {
            var tokens = candidates[i].entity.profileTokens;
            var overlap = 0;
            for (var t = 0; t < tokens.length; t++) {
                if (tokens[t].length > 3 && words.hasOwnProperty(tokens[t])) {
                    overlap++;
                }
            }
            candidates[i].score = tokens.length ? overlap / tokens.length : 0;
        }
        candidates.sort(function (a, b) {
            return b.score - a.score;
        });
        return candidates;
    },

    _summarise: function (verdict, hits) {
        var best = hits[0];
        for (var i = 0; i < hits.length; i++) {
            verdict.matchedTerms = verdict.matchedTerms.concat(hits[i].terms);
            if (hits[i].confidence > best.confidence) {
                best = hits[i];
            }
        }
        verdict.matchedEntityId = best.entity.sysId;
        verdict.matchMethod = best.method;
        verdict.matchConfidence = best.confidence;
    },

    /* ====================================================================== */
    /* Internals - term compilation                                           */
    /* ====================================================================== */

    _compileEntity: function (entity) {
        var terms = [];
        var seen = {};
        var self = this;

        function add(raw, kind) {
            raw = (raw || '').trim();
            // Ignore fragments too short to match safely (avoids blocking common words).
            if (raw.length < (kind === 'ticker' ? 2 : 4)) {
                return;
            }
            var tokens = self._foldPhrase(raw);
            if (tokens.length === 0) {
                return;
            }
            var joined = tokens.join(' ');
            var key = kind + ':' + joined;
            if (seen[key]) {
                return;
            }
            seen[key] = true;
            terms.push({
                display: raw,
                kind: kind,                       // name | ticker | descriptor
                tokenCount: tokens.length,
                joined: joined,                   // "project falcon"
                squashed: tokens.join(''),        // "projectfalcon"
                regex: kind === 'descriptor' ? null : self._buildRegex(raw, kind === 'ticker')
            });
        }

        function addList(csv, kind) {
            var parts = csv.split(',');
            for (var i = 0; i < parts.length; i++) {
                add(parts[i], kind);
            }
        }

        add(entity.codeName, 'name');
        add(entity.issuer, 'name');
        add(entity.ticker, 'ticker');
        addList(entity.aliases, 'name');
        addList(entity.descriptors, 'descriptor');

        entity.terms = terms;
        entity.profileTokens = entity.profile ? this._foldPhrase(entity.profile) : [];
        return entity;
    },

    /**
     * Whole-term literal pattern. Group 1 is the leading delimiter (excluded from
     * the redaction span). Tickers are case-sensitive (upper-case, optional $
     * cashtag) to avoid matching ordinary words; names are case-insensitive and
     * whitespace-tolerant.
     */
    _buildRegex: function (term, isTicker) {
        var escaped = term.replace(/[.*+?^${}()|[\]\\\/-]/g, '\\$&');
        if (isTicker) {
            return new RegExp('(^|[^A-Za-z0-9])\\$?' + escaped + '(?![A-Za-z0-9])', 'g');
        }
        escaped = escaped.replace(/\s+/g, '[\\s_-]+');
        return new RegExp('(^|[^A-Za-z0-9])' + escaped + '(?![A-Za-z0-9])', 'gi');
    },

    /** "tender offer, in play" -> [{tokenCount: 2, joined: 'tender offer'}, ...] */
    _compilePhrases: function (csv) {
        var phrases = [];
        var parts = String(csv).split(',');
        for (var i = 0; i < parts.length; i++) {
            var tokens = this._foldPhrase(parts[i]);
            if (tokens.length > 0) {
                phrases.push({ tokenCount: tokens.length, joined: tokens.join(' ') });
            }
        }
        return phrases;
    },

    /* ====================================================================== */
    /* Internals - text normalisation and indexing                            */
    /* ====================================================================== */

    /**
     * Canonical form of one raw token: lower-case, accents stripped, leetspeak
     * mapped back to letters (only inside tokens that also contain letters, so
     * plain numbers survive), everything else removed.
     */
    _fold: function (raw) {
        var s = String(raw).toLowerCase();
        if (typeof s.normalize === 'function') {
            s = s.normalize('NFKD').replace(/[̀-ͯ]/g, '');
        }
        s = s.replace(/^[$@]+|[$@]+$/g, ''); // cashtags / mentions
        if (/[a-z]/.test(s) && /[0-9@$]/.test(s)) {
            var mapped = '';
            for (var i = 0; i < s.length; i++) {
                var ch = s.charAt(i);
                mapped += MNPIWallValidator.LEET.hasOwnProperty(ch) ? MNPIWallValidator.LEET[ch] : ch;
            }
            s = mapped;
        }
        return s.replace(/[^a-z0-9]/g, '');
    },

    /** Fold a phrase into its canonical tokens (used for list terms and the lexicon). */
    _foldPhrase: function (phrase) {
        var tokens = this._tokenise(String(phrase || ''));
        var out = [];
        for (var i = 0; i < tokens.length; i++) {
            out.push(tokens[i].norm);
        }
        return out;
    },

    /**
     * Split text into canonical tokens that remember their character offsets in
     * the original text. Runs of three or more single letters ("F-a-l-c-o-n",
     * "H L C N") are merged back into one token.
     */
    _tokenise: function (text) {
        var re = /[A-Za-z0-9À-ɏ@$]+/g;
        var raw = [];
        var m;
        while ((m = re.exec(text)) !== null && raw.length < MNPIWallValidator.MAX_TOKENS) {
            var norm = this._fold(m[0]);
            if (norm) {
                raw.push({ norm: norm, start: m.index, end: m.index + m[0].length, merged: false });
            }
        }

        var tokens = [];
        var i = 0;
        while (i < raw.length) {
            var j = i;
            if (raw[i].norm.length === 1 && /[a-z]/.test(raw[i].norm)) {
                while (j + 1 < raw.length && raw[j + 1].norm.length === 1 && /[a-z]/.test(raw[j + 1].norm) &&
                    raw[j + 1].start - raw[j].end <= 2) {
                    j++;
                }
            }
            if (j - i >= 2) {
                var merged = '';
                for (var k = i; k <= j; k++) {
                    merged += raw[k].norm;
                }
                tokens.push({ norm: merged, start: raw[i].start, end: raw[j].end, merged: true });
                i = j + 1;
            } else {
                tokens.push(raw[i]);
                i++;
            }
        }
        return tokens;
    },

    /**
     * Tokenise once and prepare lazy n-gram indexes:
     *   exact[k]   : "joined window" -> [start token index, ...]   (hash lookup)
     *   buckets[k] : first character -> [{str, mask}]              (fuzzy candidates)
     */
    _indexText: function (text) {
        var tokens = this._tokenise(text);
        var index = { tokens: tokens, exact: {}, buckets: {}, lexiconAt: null };
        if (tokens.length >= MNPIWallValidator.MAX_TOKENS) {
            gs.warn('[Sentinel-Wall] Text exceeds ' + MNPIWallValidator.MAX_TOKENS +
                ' tokens; obfuscation/typo/descriptor matching covers the first ' + MNPIWallValidator.MAX_TOKENS +
                ' only (literal matching still covers all of it). Chunk large documents before calling the broker.');
        }
        return index;
    },

    _windows: function (index, k) {
        if (index.exact[k]) {
            return;
        }
        var exact = {};
        var buckets = {};
        var tokens = index.tokens;
        for (var i = 0; i + k <= tokens.length; i++) {
            var str = tokens[i].norm;
            for (var j = 1; j < k; j++) {
                str += ' ' + tokens[i + j].norm;
            }
            if (!exact.hasOwnProperty(str)) {
                exact[str] = [];
                var first = str.charAt(0);
                if (!buckets.hasOwnProperty(first)) {
                    buckets[first] = [];
                }
                buckets[first].push({ str: str, mask: this._charMask(str) }); // distinct windows only
            }
            exact[str].push(i);
        }
        index.exact[k] = exact;
        index.buckets[k] = buckets;
    },

    _span: function (index, at, k) {
        return [index.tokens[at].start, index.tokens[at + k - 1].end];
    },

    _spansFor: function (index, str, k) {
        var starts = index.exact[k][str];
        var spans = [];
        for (var i = 0; i < starts.length; i++) {
            spans.push(this._span(index, starts[i], k));
        }
        return spans;
    },

    /** Token positions where a deal-language phrase starts (computed once per text). */
    _lexiconPositions: function (index) {
        if (index.lexiconAt !== null) {
            return index.lexiconAt;
        }
        var positions = [];
        for (var i = 0; i < this.dealLexicon.length; i++) {
            var phrase = this.dealLexicon[i];
            this._windows(index, phrase.tokenCount);
            var starts = index.exact[phrase.tokenCount][phrase.joined];
            if (starts) {
                positions = positions.concat(starts);
            }
        }
        index.lexiconAt = positions;
        return positions;
    },

    /* ====================================================================== */
    /* Internals - matching layers                                            */
    /* ====================================================================== */

    /**
     * Run the layers for one term, strongest first, and stop at the first that hits.
     * @returns {{method: string, confidence: number, spans: Array}|null}
     */
    _matchTerm: function (term, text, index) {
        var CONF = MNPIWallValidator.CONFIDENCE;
        var spans;

        // Layer 1 - literal (names and tickers, as typed)
        if (term.regex) {
            spans = this._literalSpans(term.regex, text);
            if (spans.length > 0) {
                return { method: 'literal', confidence: CONF.literal, spans: spans };
            }
        }

        // Layer 2 - normalised (obfuscation, spacing, accents, leetspeak)
        spans = this._normalisedSpans(term, index);

        if (term.kind === 'ticker') {
            // Tickers stop here: only spelled-out letters count ("H L C N"), never fuzzy.
            return spans.length > 0 ? { method: 'normalised', confidence: CONF.normalised, spans: spans } : null;
        }

        // Layer 3 - fuzzy (typos)
        var method = 'normalised';
        if (spans.length === 0 && this.fuzzyEnabled) {
            spans = this._fuzzySpans(term, index);
            method = 'fuzzy';
        }
        if (spans.length === 0) {
            return null;
        }

        if (term.kind !== 'descriptor') {
            return { method: method, confidence: CONF[method], spans: spans };
        }

        // Layer 4 - descriptors: a paraphrase is only strong evidence next to deal language
        var near = this._nearDealLanguage(index, spans);
        return near ?
            { method: 'descriptor_context', confidence: CONF.descriptor_context, spans: spans } :
            { method: 'descriptor', confidence: CONF.descriptor, spans: spans };
    },

    _literalSpans: function (regex, text) {
        var spans = [];
        var m;
        regex.lastIndex = 0;
        while ((m = regex.exec(text)) !== null) {
            spans.push([m.index + m[1].length, m.index + m[0].length]);
            if (m[0].length === 0) {
                regex.lastIndex++;
            }
        }
        return spans;
    },

    _normalisedSpans: function (term, index) {
        var spans = [];
        var k = term.tokenCount;
        this._windows(index, k);

        if (term.kind === 'ticker') {
            // Only letters that were spelled out one by one
            var starts = index.exact[1][term.joined] || [];
            for (var i = 0; i < starts.length; i++) {
                if (index.tokens[starts[i]].merged) {
                    spans.push(this._span(index, starts[i], 1));
                }
            }
            return spans;
        }

        if (index.exact[k].hasOwnProperty(term.joined)) {
            spans = spans.concat(this._spansFor(index, term.joined, k));
        }
        if (k > 1) {
            // "ProjectFalcon" / "P-r-o-j-e-c-t-F-a-l-c-o-n"
            this._windows(index, 1);
            if (index.exact[1].hasOwnProperty(term.squashed)) {
                spans = spans.concat(this._spansFor(index, term.squashed, 1));
            }
        }
        return spans;
    },

    _fuzzySpans: function (term, index) {
        var spans = [];
        var target = term.joined;
        if (target.length < MNPIWallValidator.MIN_FUZZY_LENGTH) {
            return spans;
        }
        var maxDistance = target.length < 10 ? 1 : 2;
        var k = term.tokenCount;
        this._windows(index, k);

        // Candidates share the first character: cuts comparisons ~20x and keeps
        // one-letter-off-at-the-start collisions ("falcon"/"balcon") out.
        var candidates = index.buckets[k][target.charAt(0)] || [];
        var targetMask = this._charMask(target);
        var maxBitDiff = 2 * maxDistance; // one edit changes at most two letters of the character set
        for (var i = 0; i < candidates.length; i++) {
            var candidate = candidates[i].str;
            if (Math.abs(candidate.length - target.length) > maxDistance) {
                continue;
            }
            if (this._bitCount(candidates[i].mask ^ targetMask) > maxBitDiff) {
                continue; // cheap reject before the edit-distance computation
            }
            if (this._editDistance(candidate, target, maxDistance) <= maxDistance) {
                spans = spans.concat(this._spansFor(index, candidate, k));
            }
        }
        return spans;
    },

    _nearDealLanguage: function (index, spans) {
        var positions = this._lexiconPositions(index);
        if (positions.length === 0) {
            return false;
        }
        var tokens = index.tokens;
        var window = MNPIWallValidator.CONTEXT_WINDOW;

        for (var s = 0; s < spans.length; s++) {
            // Locate the descriptor's token position from its character offset (binary search)
            var lo = 0;
            var hi = tokens.length - 1;
            while (lo < hi) {
                var mid = (lo + hi) >> 1;
                if (tokens[mid].start < spans[s][0]) {
                    lo = mid + 1;
                } else {
                    hi = mid;
                }
            }
            for (var p = 0; p < positions.length; p++) {
                if (Math.abs(positions[p] - lo) <= window) {
                    return true;
                }
            }
        }
        return false;
    },

    /** 26-bit set of the letters a string contains (digits and spaces ignored). */
    _charMask: function (str) {
        var mask = 0;
        for (var i = 0; i < str.length; i++) {
            var code = str.charCodeAt(i) - 97;
            if (code >= 0 && code < 26) {
                mask |= (1 << code);
            }
        }
        return mask;
    },

    _bitCount: function (n) {
        var count = 0;
        while (n) {
            n &= n - 1;
            count++;
        }
        return count;
    },

    /**
     * Damerau-Levenshtein (optimal string alignment) with early exit once every
     * cell of a row exceeds the allowed distance.
     */
    _editDistance: function (a, b, max) {
        if (a === b) {
            return 0;
        }
        var la = a.length;
        var lb = b.length;
        var prev2 = null;
        var prev = [];
        var row;
        var j;
        for (j = 0; j <= lb; j++) {
            prev[j] = j;
        }
        for (var i = 1; i <= la; i++) {
            row = [i];
            var best = i;
            for (j = 1; j <= lb; j++) {
                var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
                var value = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
                if (prev2 && i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) {
                    value = Math.min(value, prev2[j - 2] + 1); // transposition
                }
                row[j] = value;
                if (value < best) {
                    best = value;
                }
            }
            if (best > max) {
                return max + 1;
            }
            prev2 = prev;
            prev = row;
        }
        return prev[lb];
    },

    type: 'MNPIWallValidator'
};
