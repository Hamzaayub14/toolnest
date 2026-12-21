// Case converter
(function () {
  var root = document.querySelector('[data-case]'); if (!root) return;
  var ta = root.querySelector('[data-text]');
  var SMALL = new Set('a an and as at but by en for if in nor of on or per the to v vs via with'.split(' '));
  function words(s) {
    return s.replace(/([a-z\d])([A-Z])/g, '$1 $2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
      .split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(function (w) { return w.toLowerCase(); });
  }
  var cap = function (w) { return w.charAt(0).toUpperCase() + w.slice(1); };
  var fns = {
    upper: function (s) { return s.toUpperCase(); },
    lower: function (s) { return s.toLowerCase(); },
    title: function (s) {
      var i = 0;
      return s.toLowerCase().replace(/[\p{L}\p{N}]+(['’][\p{L}]+)?/gu, function (w, _a, off) {
        var first = i++ === 0, afterColon = /[:.!?]\s*$/.test(s.slice(0, off));
        return (!first && !afterColon && SMALL.has(w)) ? w : cap(w);
      });
    },
    sentence: function (s) {
      return s.toLowerCase().replace(/(^\s*|[.!?…]\s+|\n\s*)(\p{L})/gu, function (m, p, c) { return p + c.toUpperCase(); })
        .replace(/\bi\b/g, 'I');
    },
    camel: function (s) { return words(s).map(function (w, i) { return i ? cap(w) : w; }).join(''); },
    pascal: function (s) { return words(s).map(cap).join(''); },
    snake: function (s) { return words(s).join('_'); },
    kebab: function (s) { return words(s).join('-'); },
    constant: function (s) { return words(s).join('_').toUpperCase(); },
    alternating: function (s) { var i = 0; return [...s].map(function (c) { return /\p{L}/u.test(c) ? (i++ % 2 ? c.toUpperCase() : c.toLowerCase()) : c; }).join(''); },
    inverse: function (s) { return [...s].map(function (c) { var u = c.toUpperCase(); return c === u ? c.toLowerCase() : u; }).join(''); },
  };
  root.querySelectorAll('[data-c]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = fns[b.getAttribute('data-c')](ta.value);
      ta.focus(); ta.select();
      // keep native undo where supported
      if (!document.execCommand || !document.execCommand('insertText', false, v)) ta.value = v;
    });
  });
  root.querySelector('[data-copy]').addEventListener('click', function () { TN.copy(ta.value); });
  root.querySelector('[data-clear]').addEventListener('click', function () { ta.value = ''; ta.focus(); });
})();
