// JSON formatter & validator
(function () {
  var root = document.querySelector('[data-json]'); if (!root) return;
  var ta = root.querySelector('[data-in]'), st = root.querySelector('[data-status]');
  var indent = root.querySelector('[data-indent]'), sort = root.querySelector('[data-sort]');
  function sortKeys(v) {
    if (Array.isArray(v)) return v.map(sortKeys);
    if (v && typeof v === 'object') return Object.keys(v).sort().reduce(function (o, k) { o[k] = sortKeys(v[k]); return o; }, {});
    return v;
  }
  function status(msg, ok) { st.textContent = msg; st.className = 'status ' + (ok ? 'ok' : 'bad'); }
  // Small strict JSON scanner: returns the index of the first syntax error (browsers' messages differ).
  function errorPos(s) {
    var i = 0;
    function ws() { while (i < s.length && ' \t\n\r'.indexOf(s[i]) > -1) i++; }
    function fail() { throw i; }
    function str() {
      i++;
      while (i < s.length && s[i] !== '"') {
        if (s.charCodeAt(i) < 32) fail();
        if (s[i] === '\\') { i++; if (s[i] === 'u') { if (!/^[0-9a-fA-F]{4}$/.test(s.substr(i + 1, 4))) fail(); i += 4; } else if ('"\\/bfnrt'.indexOf(s[i]) < 0) fail(); }
        i++;
      }
      if (s[i] !== '"') fail(); i++;
    }
    function val() {
      ws(); var c = s[i], m;
      if (c === '{') { i++; ws(); if (s[i] === '}') { i++; return; } for (;;) { ws(); if (s[i] !== '"') fail(); str(); ws(); if (s[i] !== ':') fail(); i++; val(); ws(); if (s[i] === ',') { i++; continue; } if (s[i] === '}') { i++; return; } fail(); } }
      if (c === '[') { i++; ws(); if (s[i] === ']') { i++; return; } for (;;) { val(); ws(); if (s[i] === ',') { i++; continue; } if (s[i] === ']') { i++; return; } fail(); } }
      if (c === '"') return str();
      if ((m = /^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(s.slice(i, i + 400))) && m[0]) { i += m[0].length; return; }
      for (var k of ['true', 'false', 'null']) if (s.startsWith(k, i)) { i += k.length; return; }
      fail();
    }
    try { val(); ws(); if (i < s.length) fail(); return -1; } catch (p) { return typeof p === 'number' ? p : -1; }
  }
  function locate(text) {
    var pos = errorPos(text);
    if (pos < 0) return '';
    var before = text.slice(0, pos).split('\n');
    return ' (line ' + before.length + ', column ' + (before[before.length - 1].length + 1) + ')';
  }
  function parse() {
    var t = ta.value.trim();
    if (!t) { status('Paste some JSON first.', false); return undefined; }
    try { return { v: JSON.parse(t) }; }
    catch (e) { status('Invalid JSON: ' + e.message.replace(/^JSON\.parse: /, '').replace(/,\s*"[\s\S]*" is not valid JSON$/, '').replace(/ at line \d+ column \d+ of the JSON data$/, '').replace(/ in JSON at position \d+.*$/, '') + locate(t), false); return undefined; }
  }
  root.querySelectorAll('[data-act]').forEach(function (b) {
    b.addEventListener('click', function () {
      var r = parse(); if (!r) return;
      var v = sort.checked ? sortKeys(r.v) : r.v, act = b.getAttribute('data-act');
      if (act === 'format') { ta.value = JSON.stringify(v, null, indent.value === 'tab' ? '\t' : +indent.value); status('Valid JSON — formatted.', true); }
      else if (act === 'minify') { ta.value = JSON.stringify(v); status('Valid JSON — minified to ' + TN.bytes(new Blob([ta.value]).size) + '.', true); }
      else status('Valid JSON ✓', true);
    });
  });
  root.querySelector('[data-copy]').addEventListener('click', function () { TN.copy(ta.value); });
  root.querySelector('[data-dl]').addEventListener('click', function () { if (ta.value) TN.download(new Blob([ta.value], { type: 'application/json' }), 'data.json'); });
})();
