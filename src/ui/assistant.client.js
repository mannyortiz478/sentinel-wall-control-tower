(function () {
    var ENDPOINT = '/api/x_2086130_aict/sentinel/chat';
    var history = [];
    var busy = false;

    function el(id) { return document.getElementById(id); }

    function chip(text, kind) {
        var c = document.createElement('span');
        c.className = 'sw-chip' + (kind ? ' ' + kind : '');
        c.textContent = text;
        return c;
    }

    function addMessage(role, text, chips, tone) {
        var wrap = document.createElement('div');
        wrap.className = 'sw-msg ' + (role === 'user' ? 'sw-user' : 'sw-bot');
        var body = document.createElement('div');
        body.className = 'sw-body' + (tone ? ' ' + tone : '');
        body.textContent = text;
        wrap.appendChild(body);
        if (chips && chips.length) {
            var meta = document.createElement('div');
            meta.className = 'sw-meta';
            for (var i = 0; i < chips.length; i++) {
                meta.appendChild(chips[i]);
            }
            wrap.appendChild(meta);
        }
        el('sw-log').appendChild(wrap);
        el('sw-log').scrollTop = el('sw-log').scrollHeight;
        return wrap;
    }

    function verdictChip(label, v) {
        if (!v) {
            return null;
        }
        var kind = v.decision === 'allowed' ? 'sw-ok' : (v.decision === 'flagged' || v.decision === 'redacted') ? 'sw-warn' : 'sw-stop';
        var text = label + ': ' + v.decision + (v.violationType && v.violationType !== 'none' ? ' (' + v.violationType + ')' : '') +
            (v.auditNumber ? ' ' + v.auditNumber : '');
        return chip(text, kind);
    }

    function render(result) {
        var chips = [];
        var p = verdictChip('Prompt', result.prompt);
        var r = verdictChip('Answer', result.response);
        if (p) { chips.push(p); }
        if (r) { chips.push(r); }
        if (result.usage) {
            chips.push(chip(result.model + ' / ' + result.usage.input_tokens + ' in, ' + result.usage.output_tokens + ' out'));
        }

        if (result.status === 'answered' || result.status === 'redacted') {
            history.push({ role: 'assistant', content: result.text });
            addMessage('bot', result.text, chips, result.status === 'redacted' ? 'sw-warn-body' : '');
            if (result.reason) {
                addMessage('bot', result.reason, [], 'sw-warn-body');
            }
            return;
        }
        // Nothing usable came back: drop the user's message so it is not resent.
        history.pop();
        var messages = {
            blocked_prompt: 'Blocked before reaching Claude. ',
            blocked_response: 'Claude answered, but the answer was withheld. ',
            refused: '',
            error: 'The request failed and nothing was sent back. '
        };
        addMessage('bot', (messages[result.status] || '') + (result.reason || ''), chips,
            result.status === 'error' || result.status === 'refused' ? 'sw-warn-body' : 'sw-stop-body');
    }

    function send(text) {
        text = (text || '').trim();
        if (!text || busy) {
            return;
        }
        busy = true;
        el('sw-send').disabled = true;
        el('sw-agent').disabled = true;
        addMessage('user', text);
        history.push({ role: 'user', content: text });
        el('sw-input').value = '';
        var pending = addMessage('bot', 'Screening and asking Claude...', [], '');

        fetch(ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'X-UserToken': window.g_ck },
            body: JSON.stringify({ agentId: el('sw-agent').value, messages: history })
        }).then(function (res) {
            return res.json().then(function (json) { return { ok: res.ok, json: json }; });
        }).then(function (out) {
            pending.parentNode.removeChild(pending);
            var result = (out.json && out.json.result) || { status: 'error', reason: 'Unexpected response from the instance.' };
            render(result);
        }).catch(function (e) {
            pending.parentNode.removeChild(pending);
            render({ status: 'error', reason: String(e) });
        }).then(function () {
            busy = false;
            el('sw-send').disabled = false;
            el('sw-agent').disabled = history.length > 0;
            el('sw-input').focus();
        });
    }

    function reset() {
        history = [];
        el('sw-log').innerHTML = '';
        el('sw-agent').disabled = false;
    }

    function init() {
        el('sw-send').addEventListener('click', function () { send(el('sw-input').value); });
        el('sw-input').addEventListener('keydown', function (e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                send(el('sw-input').value);
            }
        });
        el('sw-reset').addEventListener('click', reset);
        var samples = el('sw-samples').getElementsByTagName('button');
        for (var i = 0; i < samples.length; i++) {
            samples[i].addEventListener('click', function () { send(this.textContent); });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
