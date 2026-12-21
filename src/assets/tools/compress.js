// Image compressor
(function () {
  var root = document.querySelector('[data-compress]'); if (!root) return;
  var q = root.querySelector('[data-quality]'), qout = root.querySelector('[data-qout]');
  var maxw = root.querySelector('[data-maxw]'), fmt = root.querySelector('[data-format]');
  var list = root.querySelector('[data-results]'), all = root.querySelector('[data-download-all]');
  var summary = root.querySelector('[data-summary]');
  var done = [], before = 0, after = 0;
  q.addEventListener('input', function () { qout.textContent = q.value; });
  TN.drop(root, async function (files) {
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      try {
        var img = await TN.loadImage(f);
        var type = fmt.value !== 'auto' ? fmt.value : (f.type === 'image/webp' ? 'image/webp' : 'image/jpeg');
        var w = img.naturalWidth, h = img.naturalHeight, m = parseInt(maxw.value, 10);
        if (m > 0 && w > m) { h = Math.round(h * m / w); w = m; }
        var blob = await TN.encode(img, { type: type, quality: q.value / 100, width: w, height: h });
        URL.revokeObjectURL(img.src);
        var pct = Math.round((1 - blob.size / f.size) * 100);
        var note = pct > 0 ? '<span class="saved">−' + pct + '%</span>' : '<span class="error">+' + (-pct) + '% (larger — keep your original or lower the quality)</span>';
        before += f.size; after += Math.min(blob.size, f.size);
        done.push(TN.resultRow(list, blob, TN.rename(f.name, type),
          w + '×' + h + ' · ' + TN.bytes(f.size) + ' → <b>' + TN.bytes(blob.size) + '</b> ' + note));
      } catch (e) { TN.errorRow(list, f.name + ': ' + e.message); }
    }
    if (before) summary.textContent = 'Total: ' + TN.bytes(before) + ' → ' + TN.bytes(after) + ' (saved ' + Math.max(0, Math.round((1 - after / before) * 100)) + '%)';
    all.hidden = done.length < 2;
  });
  all.addEventListener('click', function () {
    done.forEach(function (d, i) { setTimeout(function () { TN.download(d.blob, d.name); }, i * 300); });
  });
})();
