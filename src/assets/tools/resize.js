// Image resizer
(function () {
  var root = document.querySelector('[data-resize]'); if (!root) return;
  var $ = function (s) { return root.querySelector(s); };
  var ed = $('[data-editor]'), W = $('[data-w]'), H = $('[data-h]'), P = $('[data-pct]'), lock = $('[data-lock]');
  var fmt = $('[data-format]'), q = $('[data-quality]'), qout = $('[data-qout]'), prev = $('[data-preview]');
  var img, file;
  q.addEventListener('input', function () { qout.textContent = q.value; });
  TN.drop(root, async function (files) {
    file = files[0];
    try { img = await TN.loadImage(file); } catch (e) { alert(e.message); return; }
    ed.hidden = false; prev.innerHTML = '';
    $('[data-original]').textContent = file.name + ' — original size ' + img.naturalWidth + ' × ' + img.naturalHeight + ' px, ' + TN.bytes(file.size);
    W.value = img.naturalWidth; H.value = img.naturalHeight; P.value = 100;
    if (file.type === 'image/png') fmt.value = 'image/png'; else if (file.type === 'image/webp') fmt.value = 'image/webp'; else fmt.value = 'image/jpeg';
  });
  var ratio = function () { return img.naturalHeight / img.naturalWidth; };
  W.addEventListener('input', function () { if (img && lock.checked && W.value > 0) H.value = Math.max(1, Math.round(W.value * ratio())); if (img) P.value = Math.round(W.value / img.naturalWidth * 100); });
  H.addEventListener('input', function () { if (img && lock.checked && H.value > 0) { W.value = Math.max(1, Math.round(H.value / ratio())); P.value = Math.round(W.value / img.naturalWidth * 100); } });
  P.addEventListener('input', function () { if (img && P.value > 0) { W.value = Math.max(1, Math.round(img.naturalWidth * P.value / 100)); H.value = Math.max(1, Math.round(img.naturalHeight * P.value / 100)); } });
  $('[data-go]').addEventListener('click', async function () {
    if (!img) return;
    var w = parseInt(W.value, 10), h = parseInt(H.value, 10);
    if (!(w > 0 && h > 0) || w > 16000 || h > 16000) { prev.innerHTML = '<p class="error">Enter a width and height between 1 and 16000 px.</p>'; return; }
    try {
      var blob = await TN.encode(img, { type: fmt.value, quality: q.value / 100, width: w, height: h });
      var name = TN.rename(file.name, fmt.value).replace(/(\.\w+)$/, '-' + w + 'x' + h + '$1');
      prev.innerHTML = '';
      var p = document.createElement('p'); p.className = 'small'; p.textContent = w + ' × ' + h + ' px · ' + TN.bytes(blob.size);
      var im = document.createElement('img'); im.src = URL.createObjectURL(blob); im.alt = 'Resized image preview';
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn primary'; b.textContent = 'Download ' + name;
      b.addEventListener('click', function () { TN.download(blob, name); });
      var row = document.createElement('div'); row.className = 'row'; row.appendChild(b);
      prev.append(p, row, im);
    } catch (e) { prev.innerHTML = ''; var er = document.createElement('p'); er.className = 'error'; er.textContent = e.message; prev.appendChild(er); }
  });
})();
