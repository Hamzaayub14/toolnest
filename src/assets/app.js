// Shared helpers + cookie consent (Google Consent Mode v2) + ad slot init.
(function () {
  'use strict';
  var KEY = 'tn-consent';

  // ── Consent banner ──
  var banner = document.querySelector('[data-consent]');
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function choose(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    var g = v === 'granted' ? 'granted' : 'denied';
    if (window.gtag) gtag('consent', 'update', { ad_storage: g, ad_user_data: g, ad_personalization: g, analytics_storage: g });
    (window.adsbygoogle = window.adsbygoogle || []).requestNonPersonalizedAds = v === 'granted' ? 0 : 1;
    if (banner) banner.hidden = true;
  }
  if (banner) {
    if (!stored()) banner.hidden = false;
    banner.addEventListener('click', function (e) {
      var b = e.target.closest('[data-consent-choice]');
      if (b) choose(b.getAttribute('data-consent-choice'));
    });
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-consent-open]') && banner) { banner.hidden = false; banner.querySelector('button').focus(); }
  });

  // ── Ad units ──
  document.querySelectorAll('ins.adsbygoogle').forEach(function () {
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  });

  // ── Helpers for tool scripts ──
  var TN = (window.TN = {});
  TN.$ = function (sel, root) { return (root || document).querySelector(sel); };
  TN.toast = function (msg) {
    var t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 1600);
  };
  TN.copy = function (text) {
    if (!text) return;
    var done = function () { TN.toast('Copied to clipboard'); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      ta.remove();
    }
  };
  TN.download = function (blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  };
  TN.bytes = function (n) {
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1048576).toFixed(2) + ' MB';
  };
  TN.ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
  TN.rename = function (name, type) { return name.replace(/\.[^.]+$/, '') + '.' + TN.ext[type]; };
  TN.drop = function (root, onFiles) {
    var zone = root.querySelector('[data-drop]'), input = root.querySelector('[data-files]');
    input.addEventListener('change', function () { if (input.files.length) onFiles([].slice.call(input.files)); input.value = ''; });
    ['dragenter', 'dragover'].forEach(function (ev) { zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.add('over'); }); });
    ['dragleave', 'drop'].forEach(function (ev) { zone.addEventListener(ev, function () { zone.classList.remove('over'); }); });
    zone.addEventListener('drop', function (e) {
      e.preventDefault();
      var files = [].slice.call(e.dataTransfer.files).filter(function (f) { return /^image\//.test(f.type); });
      if (!input.multiple) files = files.slice(0, 1);
      if (files.length) onFiles(files);
    });
  };
  TN.loadImage = function (file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('Could not read ' + file.name)); };
      img.src = url;
    });
  };
  // Draw an image to a canvas (optionally resized / with a solid background) and encode it.
  TN.encode = function (img, opts) {
    var w = opts.width || img.naturalWidth, h = opts.height || img.naturalHeight;
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var ctx = c.getContext('2d');
    if (opts.type === 'image/jpeg') { ctx.fillStyle = opts.background || '#ffffff'; ctx.fillRect(0, 0, w, h); }
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, w, h);
    return new Promise(function (resolve, reject) {
      c.toBlob(function (b) {
        if (!b) return reject(new Error('Your browser could not create this image format.'));
        if (b.type !== opts.type) return reject(new Error('Your browser cannot save ' + TN.ext[opts.type].toUpperCase() + ' images. Try Chrome, Edge or Firefox.'));
        resolve(b);
      }, opts.type, opts.quality);
    });
  };
  // Render a result row with thumbnail + download button.
  TN.resultRow = function (list, blob, name, info) {
    var li = document.createElement('li');
    var img = document.createElement('img'); img.alt = ''; img.src = URL.createObjectURL(blob); img.width = 56; img.height = 56;
    var div = document.createElement('div'); div.className = 'info';
    div.innerHTML = '<strong></strong><br><span class="small muted"></span>';
    div.querySelector('strong').textContent = name;
    div.querySelector('span').innerHTML = info;
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn primary'; btn.textContent = 'Download';
    btn.addEventListener('click', function () { TN.download(blob, name); });
    li.append(img, div, btn); list.appendChild(li);
    return { blob: blob, name: name };
  };
  TN.errorRow = function (list, msg) {
    var li = document.createElement('li'); li.className = 'error'; li.textContent = msg; list.appendChild(li);
  };
})();
