// QR code generator (uses vendored qrcode-generator, MIT, by Kazuhiko Arase)
(function () {
  var root = document.querySelector('[data-qr]'); if (!root || !window.qrcode) return;
  qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
  var $ = function (s) { return root.querySelector(s); };
  var canvas = $('[data-canvas]'), err = $('[data-err]'), mode = 'text', qr = null;
  var MARGIN = 4; // quiet zone in modules
  root.querySelectorAll('[data-mode]').forEach(function (b) {
    b.addEventListener('click', function () {
      mode = b.getAttribute('data-mode');
      root.querySelectorAll('[data-mode]').forEach(function (x) { x.setAttribute('aria-selected', x === b); });
      root.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== mode; });
      render();
    });
  });
  function wifiEsc(s) { return s.replace(/([\\;,:"])/g, '\\$1'); }
  function content() {
    if (mode === 'wifi') {
      var ssid = $('[data-ssid]').value; if (!ssid) return '';
      var enc = $('[data-enc]').value, pass = $('[data-wpass]').value;
      return 'WIFI:T:' + enc + ';S:' + wifiEsc(ssid) + ';' + (enc !== 'nopass' ? 'P:' + wifiEsc(pass) + ';' : '') + ($('[data-hidden]').checked ? 'H:true;' : '') + ';';
    }
    return $('[data-text]').value;
  }
  function opts() {
    return { fg: $('[data-fg]').value, bg: $('[data-transparent]').checked ? null : $('[data-bgc]').value,
      size: Math.min(4000, Math.max(100, parseInt($('[data-size]').value, 10) || 600)) };
  }
  function draw(cv, o) {
    var n = qr.getModuleCount(), total = n + MARGIN * 2, cell = o.size / total;
    cv.width = o.size; cv.height = o.size;
    var ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, o.size, o.size);
    if (o.bg) { ctx.fillStyle = o.bg; ctx.fillRect(0, 0, o.size, o.size); }
    ctx.fillStyle = o.fg;
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) {
      var x = Math.floor((c + MARGIN) * cell), y = Math.floor((r + MARGIN) * cell);
      ctx.fillRect(x, y, Math.ceil((c + MARGIN + 1) * cell) - x, Math.ceil((r + MARGIN + 1) * cell) - y);
    }
  }
  function render() {
    var text = content();
    err.hidden = true; qr = null;
    if (!text) { canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height); return; }
    try { qr = qrcode(0, $('[data-ecc]').value); qr.addData(text); qr.make(); }
    catch (e) { qr = null; err.textContent = 'Too much text for a QR code. Shorten it or lower the error correction.'; err.hidden = false; return; }
    var o = opts(); o.size = 600; draw(canvas, o);
  }
  function svg() {
    var o = opts(), n = qr.getModuleCount(), t = n + MARGIN * 2, d = '';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) d += 'M' + (c + MARGIN) + ' ' + (r + MARGIN) + 'h1v1h-1z';
    return '<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + t + ' ' + t + '" width="' + o.size + '" height="' + o.size + '" shape-rendering="crispEdges">' +
      (o.bg ? '<rect width="100%" height="100%" fill="' + o.bg + '"/>' : '') + '<path fill="' + o.fg + '" d="' + d + '"/></svg>';
  }
  root.addEventListener('input', render);
  root.addEventListener('change', render);
  $('[data-png]').addEventListener('click', function () {
    if (!qr) return;
    var cv = document.createElement('canvas'); draw(cv, opts());
    cv.toBlob(function (b) { TN.download(b, 'qr-code.png'); }, 'image/png');
  });
  $('[data-svg]').addEventListener('click', function () {
    if (qr) TN.download(new Blob([svg()], { type: 'image/svg+xml' }), 'qr-code.svg');
  });
  render();
})();
