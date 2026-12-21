// Password generator (crypto.getRandomValues, unbiased)
(function () {
  var root = document.querySelector('[data-pw]'); if (!root) return;
  var $ = function (s) { return root.querySelector(s); };
  var SETS = { upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', lower: 'abcdefghijklmnopqrstuvwxyz', digits: '0123456789', symbols: '!@#$%^&*()-_=+[]{};:,.?/~' };
  var AMB = /[Il1O0o|]/g;
  var out = $('[data-out]'), len = $('[data-len]'), lout = $('[data-lout]'), list = $('[data-list]');
  function rand(n) { // unbiased integer in [0, n)
    var max = Math.floor(0x100000000 / n) * n, a = new Uint32Array(1);
    do { crypto.getRandomValues(a); } while (a[0] >= max);
    return a[0] % n;
  }
  function sets() {
    var noamb = $('[data-noamb]').checked;
    return [].slice.call(root.querySelectorAll('[data-set]')).filter(function (c) { return c.checked; })
      .map(function (c) { var s = SETS[c.getAttribute('data-set')]; return noamb ? s.replace(AMB, '') : s; });
  }
  function make() {
    var ss = sets(), n = +len.value;
    if (!ss.length) return '';
    var pool = ss.join(''), chars = ss.map(function (s) { return s[rand(s.length)]; });
    while (chars.length < n) chars.push(pool[rand(pool.length)]);
    chars = chars.slice(0, n);
    for (var i = chars.length - 1; i > 0; i--) { var j = rand(i + 1), t = chars[i]; chars[i] = chars[j]; chars[j] = t; }
    return chars.join('');
  }
  function strength() {
    var pool = sets().join('').length, bits = pool ? Math.round(+len.value * Math.log2(pool)) : 0;
    var lv = bits < 40 ? ['Weak', '#dc2626', 25] : bits < 60 ? ['Fair', '#f59e0b', 50] : bits < 80 ? ['Strong', '#16a34a', 75] : ['Very strong', '#047857', 100];
    var m = $('[data-meter]'); m.style.width = lv[2] + '%'; m.style.background = lv[1];
    $('[data-strength]').textContent = pool ? lv[0] + ' · about ' + bits + ' bits of entropy' : 'Select at least one character type.';
  }
  function gen() {
    lout.textContent = len.value; out.textContent = make(); strength();
    list.innerHTML = '';
    for (var i = 0; i < 5; i++) {
      var p = make(); if (!p) break;
      var li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.textContent = p; b.title = 'Copy';
      b.addEventListener('click', function () { TN.copy(this.textContent); });
      li.appendChild(b); list.appendChild(li);
    }
  }
  root.addEventListener('input', gen);
  $('[data-gen]').addEventListener('click', gen);
  $('[data-copy]').addEventListener('click', function () { TN.copy(out.textContent); });
  gen();
})();
