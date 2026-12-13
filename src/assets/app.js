/* DriveCalc shared helpers. No dependencies. */
(function () {
  'use strict';
  var store = {
    get: function (k) { try { return localStorage.getItem('dc_' + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem('dc_' + k, v); } catch (e) {} },
  };
  var lang = (navigator.language || 'en-US');
  var region = (lang.split('-')[1] || '').toUpperCase();
  var CUR_BY_REGION = { US: 'USD', GB: 'GBP', CA: 'CAD', AU: 'AUD', NZ: 'NZD', IN: 'INR', ZA: 'ZAR', IE: 'EUR', DE: 'EUR', FR: 'EUR', ES: 'EUR', IT: 'EUR', NL: 'EUR', PT: 'EUR', AT: 'EUR', BE: 'EUR', FI: 'EUR', MX: 'MXN', BR: 'BRL', JP: 'JPY', SG: 'SGD', PH: 'PHP', NG: 'NGN', PK: 'PKR', AE: 'AED', CH: 'CHF', SE: 'SEK', NO: 'NOK', DK: 'DKK', PL: 'PLN' };
  var IMPERIAL = { US: 1, LR: 1, MM: 1 };

  var DC = window.DC = {
    store: store,
    defaultSystem: function () { return store.get('system') || (IMPERIAL[region] ? 'imperial' : 'metric'); },
    defaultCurrency: function () { return store.get('currency') || CUR_BY_REGION[region] || 'USD'; },
    num: function (el) {
      if (typeof el === 'string') el = document.getElementById(el);
      if (!el) return NaN;
      var v = parseFloat(String(el.value).replace(',', '.'));
      return isFinite(v) ? v : NaN;
    },
    fmt: function (n, d) {
      if (!isFinite(n)) return '–';
      return n.toLocaleString(lang, { minimumFractionDigits: d == null ? 0 : d, maximumFractionDigits: d == null ? 2 : d });
    },
    money: function (n, cur) {
      if (!isFinite(n)) return '–';
      cur = cur || DC.defaultCurrency();
      try { return n.toLocaleString(lang, { style: 'currency', currency: cur }); }
      catch (e) { return cur + ' ' + DC.fmt(n, 2); }
    },
    set: function (id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; },
    // Wire a calculator form: run fn on every change and on load.
    bind: function (formId, fn) {
      var f = document.getElementById(formId);
      if (!f) return;
      f.addEventListener('submit', function (e) { e.preventDefault(); fn(); });
      f.addEventListener('input', fn);
      f.addEventListener('change', fn);
      fn();
    },
  };

  // Currency selects: <select data-currency>
  var CURS = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'NZD', 'INR', 'ZAR', 'CHF', 'SEK', 'NOK', 'DKK', 'PLN', 'MXN', 'BRL', 'JPY', 'SGD', 'PHP', 'NGN', 'PKR', 'AED'];
  document.querySelectorAll('select[data-currency]').forEach(function (s) {
    var cur = DC.defaultCurrency();
    if (CURS.indexOf(cur) < 0) CURS.unshift(cur);
    s.innerHTML = CURS.map(function (c) { return '<option' + (c === cur ? ' selected' : '') + '>' + c + '</option>'; }).join('');
    s.addEventListener('change', function () { store.set('currency', s.value); });
  });
  // Unit-system toggles: <div data-system> with radio inputs value=metric|imperial
  document.querySelectorAll('[data-system] input[type=radio]').forEach(function (r) {
    if (r.value === DC.defaultSystem()) r.checked = true;
    r.addEventListener('change', function () { if (r.checked) store.set('system', r.value); });
  });

  // Mobile menu
  var btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
  if (btn && menu) btn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  // Dropdown
  document.querySelectorAll('.dd-btn').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = b.parentNode.classList.toggle('open');
      b.setAttribute('aria-expanded', open);
    });
  });
  document.addEventListener('click', function () {
    document.querySelectorAll('.dd.open').forEach(function (d) { d.classList.remove('open'); d.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); });
  });
  // Copy result buttons: <button data-copy="elementId">
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]');
    if (!b) return;
    var el = document.getElementById(b.getAttribute('data-copy'));
    if (!el || !navigator.clipboard) return;
    navigator.clipboard.writeText(el.innerText.trim()).then(function () {
      var t = b.textContent; b.textContent = 'Copied!'; setTimeout(function () { b.textContent = t; }, 1400);
    });
  });
})();
