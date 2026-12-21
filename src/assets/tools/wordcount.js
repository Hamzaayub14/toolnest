// Word counter
(function () {
  var root = document.querySelector('[data-wc]'); if (!root) return;
  var ta = root.querySelector('[data-text]'), stats = root.querySelector('[data-stats]'), kw = root.querySelector('[data-kw]');
  var STOP = ('a an and are as at be but by for from has have he her his i in is it its of on or our she so that the their them they this to was we were what when which who will with you your not do does did can if then than there these those been into about just also more my me us').split(' ');
  var stop = new Set(STOP);
  var wordRe = /[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu;
  function mins(n, wpm) { var m = n / wpm; return m < 1 ? Math.max(0, Math.round(m * 60)) + ' sec' : Math.round(m) + ' min'; }
  function update() {
    var t = ta.value, words = t.match(wordRe) || [];
    var sentences = (t.match(/[^.!?…]*[\p{L}\p{N}][^.!?…]*([.!?…]+|$)/gu) || []).filter(function (s) { return s.trim(); }).length;
    var paras = t.split(/\n\s*\n/).filter(function (p) { return p.trim(); }).length;
    var data = [
      ['Words', words.length], ['Characters', [...t].length], ['Without spaces', [...t.replace(/\s/g, '')].length],
      ['Sentences', sentences], ['Paragraphs', paras], ['Reading time', mins(words.length, 238)], ['Speaking time', mins(words.length, 150)],
    ];
    stats.innerHTML = data.map(function (d) { return '<div class="stat"><b>' + d[1] + '</b><span>' + d[0] + '</span></div>'; }).join('');
    var freq = {};
    words.forEach(function (w) { w = w.toLowerCase(); if (w.length > 2 && !stop.has(w) && !/^\d+$/.test(w)) freq[w] = (freq[w] || 0) + 1; });
    var top = Object.entries(freq).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 10);
    kw.innerHTML = '';
    if (!top.length) { kw.innerHTML = '<li class="muted">Keywords appear here as you type.</li>'; return; }
    top.forEach(function (e) {
      var li = document.createElement('li');
      li.textContent = e[0] + ' — ' + e[1] + '× (' + (e[1] / words.length * 100).toFixed(1) + '%)';
      kw.appendChild(li);
    });
  }
  ta.addEventListener('input', update);
  root.querySelector('[data-clear]').addEventListener('click', function () { ta.value = ''; update(); ta.focus(); });
  update();
})();
