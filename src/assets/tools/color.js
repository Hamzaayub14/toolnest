// Color picker & converter
(function () {
  var root = document.querySelector('[data-color]'); if (!root) return;
  var $ = function (s) { return root.querySelector(s); };
  var picker = $('[data-picker]'), input = $('[data-input]'), err = $('[data-err]');
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var hex2 = function (n) { return ('0' + Math.round(n).toString(16)).slice(-2); };
  function parse(s) {
    s = s.trim().toLowerCase(); var m;
    if ((m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/.exec(s))) {
      var h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }
    if ((m = /^rgba?\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})/.exec(s))) return [+m[1], +m[2], +m[3]].map(function (v) { return clamp(v, 0, 255); });
    if ((m = /^hsla?\(\s*(-?[\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/.exec(s))) return hslToRgb(+m[1], +m[2], +m[3]);
    return null;
  }
  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360; s = clamp(s, 0, 100) / 100; l = clamp(l, 0, 100) / 100;
    var k = function (n) { return (n + h / 30) % 12; }, a = s * Math.min(l, 1 - l);
    var f = function (n) { return l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)); };
    return [f(0) * 255, f(8) * 255, f(4) * 255].map(Math.round);
  }
  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, h = 0, l = (max + min) / 2;
    var s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [Math.round((h * 60 + 360) % 360), Math.round(s * 100), Math.round(l * 100)];
  }
  function rgbToHsv(r, g, b) {
    var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, h = rgbToHsl(r, g, b)[0];
    return [h, Math.round(max ? d / max * 100 : 0), Math.round(max / 255 * 100)];
  }
  function rgbToCmyk(r, g, b) {
    var k = 1 - Math.max(r, g, b) / 255; if (k === 1) return [0, 0, 0, 100];
    return [r, g, b].map(function (v) { return Math.round((1 - v / 255 - k) / (1 - k) * 100); }).concat(Math.round(k * 100));
  }
  function lum(rgb) {
    var c = rgb.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  var grade = function (c) { return c.toFixed(2) + ':1 ' + (c >= 7 ? '— AAA ✓' : c >= 4.5 ? '— AA ✓' : c >= 3 ? '— AA large text only' : '— fails'); };
  var toHex = function (rgb) { return '#' + rgb.map(hex2).join(''); };
  function show(rgb, from) {
    var hex = toHex(rgb), hsl = rgbToHsl.apply(null, rgb), hsv = rgbToHsv.apply(null, rgb), cmyk = rgbToCmyk.apply(null, rgb);
    if (from !== 'picker') picker.value = hex;
    if (from !== 'input') input.value = hex;
    $('[data-swatch]').style.background = hex;
    var rows = [['HEX', hex], ['RGB', 'rgb(' + rgb.join(', ') + ')'], ['HSL', 'hsl(' + hsl[0] + ', ' + hsl[1] + '%, ' + hsl[2] + '%)'],
      ['HSV / HSB', 'hsv(' + hsv[0] + ', ' + hsv[1] + '%, ' + hsv[2] + '%)'], ['CMYK', 'cmyk(' + cmyk.map(function (v) { return v + '%'; }).join(', ') + ')'],
      ['Contrast on white', grade(contrast(rgb, [255, 255, 255]))], ['Contrast on black', grade(contrast(rgb, [0, 0, 0]))]];
    var t = $('[data-table]'); t.innerHTML = '';
    rows.forEach(function (r, i) {
      var tr = t.insertRow(), th = document.createElement('th'), td = tr.insertCell();
      th.scope = 'row'; th.textContent = r[0]; tr.insertBefore(th, td);
      if (i < 5) { var b = document.createElement('button'); b.type = 'button'; b.textContent = r[1]; b.title = 'Click to copy'; b.addEventListener('click', function () { TN.copy(r[1]); }); td.appendChild(b); }
      else td.textContent = r[1];
    });
    var sh = $('[data-shades]'); sh.innerHTML = '';
    [95, 85, 75, 65, 55, 45, 35, 25, 15].forEach(function (l) {
      var c = hslToRgb(hsl[0], hsl[1], l), hx = toHex(c), b = document.createElement('button');
      b.type = 'button'; b.textContent = hx; b.style.background = hx; b.style.color = l > 55 ? '#111' : '#fff'; b.title = 'Use ' + hx;
      b.addEventListener('click', function () { show(c); });
      sh.appendChild(b);
    });
  }
  picker.addEventListener('input', function () { err.hidden = true; show(parse(picker.value), 'picker'); });
  input.addEventListener('input', function () {
    var rgb = parse(input.value);
    if (!rgb) { err.textContent = 'Enter a colour like #2563eb, rgb(37, 99, 235) or hsl(221, 83%, 53%).'; err.hidden = false; return; }
    err.hidden = true; show(rgb, 'input');
  });
  show(parse(input.value));
})();
