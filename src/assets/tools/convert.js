// PNG→JPG, JPG→PNG, →WebP converter
(function () {
  var root = document.querySelector('[data-convert]'); if (!root) return;
  var type = root.getAttribute('data-convert');
  var q = root.querySelector('[data-quality]'), qout = root.querySelector('[data-qout]');
  var bg = root.querySelector('[data-bg]'), list = root.querySelector('[data-results]');
  var all = root.querySelector('[data-download-all]'), done = [];
  if (q) q.addEventListener('input', function () { qout.textContent = q.value; });
  TN.drop(root, async function (files) {
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      try {
        var img = await TN.loadImage(f);
        var blob = await TN.encode(img, { type: type, quality: q ? q.value / 100 : undefined, background: bg && bg.value });
        URL.revokeObjectURL(img.src);
        done.push(TN.resultRow(list, blob, TN.rename(f.name, type),
          img.naturalWidth + '×' + img.naturalHeight + ' · ' + TN.bytes(f.size) + ' → <b>' + TN.bytes(blob.size) + '</b>'));
      } catch (e) { TN.errorRow(list, f.name + ': ' + e.message); }
    }
    all.hidden = done.length < 2;
  });
  all.addEventListener('click', function () {
    done.forEach(function (d, i) { setTimeout(function () { TN.download(d.blob, d.name); }, i * 300); });
  });
})();
