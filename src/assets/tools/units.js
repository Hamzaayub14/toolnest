// Unit converter. Factors convert to the category's base unit.
(function () {
  var root = document.querySelector('[data-units]'); if (!root) return;
  var $ = function (s) { return root.querySelector(s); };
  var U = {
    Length: { base: 'm', units: { 'Millimetre (mm)': 0.001, 'Centimetre (cm)': 0.01, 'Metre (m)': 1, 'Kilometre (km)': 1000, 'Inch (in)': 0.0254, 'Foot (ft)': 0.3048, 'Yard (yd)': 0.9144, 'Mile (mi)': 1609.344, 'Nautical mile (nmi)': 1852 }, def: ['Inch (in)', 'Centimetre (cm)'] },
    Weight: { units: { 'Milligram (mg)': 1e-6, 'Gram (g)': 0.001, 'Kilogram (kg)': 1, 'Tonne (t)': 1000, 'Ounce (oz)': 0.028349523125, 'Pound (lb)': 0.45359237, 'Stone (st)': 6.35029318, 'US ton': 907.18474 }, def: ['Kilogram (kg)', 'Pound (lb)'] },
    Temperature: { temp: true, units: { 'Celsius (°C)': 'C', 'Fahrenheit (°F)': 'F', 'Kelvin (K)': 'K' }, def: ['Celsius (°C)', 'Fahrenheit (°F)'] },
    Volume: { units: { 'Millilitre (ml)': 0.001, 'Litre (l)': 1, 'Cubic metre (m³)': 1000, 'Teaspoon (US)': 0.00492892159375, 'Tablespoon (US)': 0.01478676478125, 'Fluid ounce (US)': 0.0295735295625, 'Cup (US)': 0.2365882365, 'Pint (US)': 0.473176473, 'Quart (US)': 0.946352946, 'Gallon (US)': 3.785411784, 'Pint (UK)': 0.56826125, 'Gallon (UK)': 4.54609 }, def: ['Litre (l)', 'Gallon (US)'] },
    Area: { units: { 'Square metre (m²)': 1, 'Square kilometre (km²)': 1e6, 'Square centimetre (cm²)': 1e-4, 'Hectare (ha)': 1e4, 'Square foot (ft²)': 0.09290304, 'Square inch (in²)': 0.00064516, 'Square yard (yd²)': 0.83612736, 'Acre': 4046.8564224, 'Square mile (mi²)': 2589988.110336 }, def: ['Square metre (m²)', 'Square foot (ft²)'] },
    Speed: { units: { 'Kilometres per hour (km/h)': 1 / 3.6, 'Metres per second (m/s)': 1, 'Miles per hour (mph)': 0.44704, 'Knot (kn)': 1852 / 3600, 'Feet per second (ft/s)': 0.3048 }, def: ['Kilometres per hour (km/h)', 'Miles per hour (mph)'] },
    Time: { units: { 'Millisecond (ms)': 0.001, 'Second (s)': 1, 'Minute (min)': 60, 'Hour (h)': 3600, 'Day': 86400, 'Week': 604800, 'Month (avg)': 2629746, 'Year (365.24 d)': 31556952 }, def: ['Hour (h)', 'Minute (min)'] },
    'Digital storage': { units: { 'Bit (b)': 0.125, 'Byte (B)': 1, 'Kilobyte (kB)': 1e3, 'Megabyte (MB)': 1e6, 'Gigabyte (GB)': 1e9, 'Terabyte (TB)': 1e12, 'Kibibyte (KiB)': 1024, 'Mebibyte (MiB)': 1048576, 'Gibibyte (GiB)': 1073741824, 'Tebibyte (TiB)': 1099511627776 }, def: ['Gigabyte (GB)', 'Mebibyte (MiB)'] },
  };
  var cat = $('[data-cat]'), from = $('[data-from]'), to = $('[data-to]'), val = $('[data-val]');
  Object.keys(U).forEach(function (k) { cat.add(new Option(k, k)); });
  function fill() {
    var c = U[cat.value]; from.innerHTML = ''; to.innerHTML = '';
    Object.keys(c.units).forEach(function (u) { from.add(new Option(u, u)); to.add(new Option(u, u)); });
    from.value = c.def[0]; to.value = c.def[1];
  }
  function toK(v, u) { return u === 'C' ? v + 273.15 : u === 'F' ? (v - 32) * 5 / 9 + 273.15 : v; }
  function fromK(v, u) { return u === 'C' ? v - 273.15 : u === 'F' ? (v - 273.15) * 9 / 5 + 32 : v; }
  function conv(v, a, b) {
    var c = U[cat.value];
    return c.temp ? fromK(toK(v, c.units[a]), c.units[b]) : v * c.units[a] / c.units[b];
  }
  function fmt(n) {
    if (!isFinite(n)) return '—';
    if (n !== 0 && (Math.abs(n) >= 1e15 || Math.abs(n) < 1e-6)) return n.toExponential(6).replace(/\.?0+e/, 'e');
    return (+n.toPrecision(10)).toLocaleString('en-US', { maximumFractionDigits: 10 });
  }
  function short(u) { var m = /\(([^)]+)\)/.exec(u); return m ? m[1] : u; }
  function update() {
    var v = parseFloat(val.value), c = U[cat.value];
    if (isNaN(v)) { $('[data-result]').textContent = '—'; $('[data-formula]').textContent = ''; $('[data-all]').innerHTML = ''; return; }
    var r = conv(v, from.value, to.value);
    $('[data-result]').textContent = fmt(r) + ' ' + short(to.value);
    $('[data-formula]').textContent = fmt(v) + ' ' + short(from.value) + ' = ' + fmt(r) + ' ' + short(to.value) +
      (c.temp ? '' : '  ·  1 ' + short(from.value) + ' = ' + fmt(conv(1, from.value, to.value)) + ' ' + short(to.value));
    var t = $('[data-all]'); t.innerHTML = '';
    Object.keys(c.units).forEach(function (u) {
      if (u === from.value) return;
      var tr = t.insertRow(), th = document.createElement('th'); th.scope = 'row'; th.textContent = u; tr.appendChild(th);
      tr.insertCell().textContent = fmt(conv(v, from.value, u));
    });
  }
  cat.addEventListener('change', function () { fill(); update(); });
  [from, to, val].forEach(function (e) { e.addEventListener('input', update); e.addEventListener('change', update); });
  $('[data-swap]').addEventListener('click', function () { var a = from.value; from.value = to.value; to.value = a; update(); });
  fill(); update();
})();
