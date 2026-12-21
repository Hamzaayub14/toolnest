// Base64 encode / decode (UTF-8 safe)
(function () {
  var root = document.querySelector('[data-b64]'); if (!root) return;
  var input = root.querySelector('[data-in]'), out = root.querySelector('[data-out]'), st = root.querySelector('[data-status]');
  var urlsafe = root.querySelector('[data-urlsafe]');
  function status(m, ok) { st.textContent = m; st.className = 'status ' + (ok ? 'ok' : 'bad'); }
  function bytesToB64(bytes) {
    var bin = '', CH = 0x8000;
    for (var i = 0; i < bytes.length; i += CH) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
    return btoa(bin);
  }
  function encode(s) {
    var b = bytesToB64(new TextEncoder().encode(s));
    return urlsafe.checked ? b.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') : b;
  }
  function decode(s) {
    s = s.trim().replace(/^data:[^,]*,/, '').replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
    if (/[^A-Za-z0-9+/=]/.test(s)) throw new Error('Input contains characters that are not valid Base64.');
    while (s.length % 4) s += '=';
    var bin = atob(s), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  }
  root.querySelector('[data-act="encode"]').addEventListener('click', function () {
    out.value = encode(input.value); status('Encoded ' + TN.bytes(new Blob([input.value]).size) + ' of text.', true);
  });
  root.querySelector('[data-act="decode"]').addEventListener('click', function () {
    try { out.value = decode(input.value); status('Decoded successfully.', true); }
    catch (e) { out.value = ''; status(e instanceof TypeError ? 'Decoded data is binary, not text (for example an image or file).' : (e.message.indexOf('valid Base64') > -1 ? e.message : 'This is not valid Base64.'), false); }
  });
  root.querySelector('[data-copy]').addEventListener('click', function () { TN.copy(out.value); });
  root.querySelector('[data-swap]').addEventListener('click', function () { input.value = out.value; out.value = ''; st.textContent = ''; });
  root.querySelector('[data-file]').addEventListener('change', function (e) {
    var f = e.target.files[0]; if (!f) return;
    if (f.size > 20 * 1048576) { status('Please choose a file under 20 MB.', false); return; }
    var r = new FileReader();
    r.onload = function () { out.value = r.result; status(f.name + ' (' + TN.bytes(f.size) + ') converted to a Base64 data URL.', true); };
    r.readAsDataURL(f);
  });
})();
