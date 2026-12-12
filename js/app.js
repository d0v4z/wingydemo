/* shared: language, cart, cards, tracking */
(function () {
  var D = window.CD, KEY = 'wingy_cart_v1', LKEY = 'wingy_lang';
  var lang = 'en';
  try { lang = localStorage.getItem(LKEY) || (navigator.language || '').slice(0, 2) === 'ar' && 'ar' || 'en'; } catch (e) {}
  if (lang !== 'ar') lang = 'en';

  var I = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2S21.8 6.6 21.8 12 17.4 21.8 12 21.8zM12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    arr: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-1.8-2.5V9.8a5.7 5.7 0 1 0 4.9 5.6V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z"/></svg>'
  };

  function tr(k) { return (D.T[lang] && D.T[lang][k]) || D.T.en[k] || k; }
  function nm(it) { return lang === 'ar' ? it.ar : it.en; }
  function ds(it) { return lang === 'ar' ? it.descAr : it.desc; }
  function money(n) { if (n == null) return tr('ask_price'); return '$' + (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0).replace(/\.50$/, '.5'); }
  function byId(id) { for (var i = 0; i < D.ITEMS.length; i++) if (D.ITEMS[i].id === id) return D.ITEMS[i]; }
  function track(ev, data) {
    try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: ev }, data || {})); } catch (e) {}
    try { window.clarity && window.clarity('event', ev); } catch (e) {}
  }

  // cart
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { cart = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} render(); }
  function qty(id) { return cart[id] || 0; }
  function setQty(id, q) { if (q <= 0) delete cart[id]; else cart[id] = q; save(); }
  function count() { var c = 0; for (var k in cart) c += cart[k]; return c; }
  function total() { var t = 0; for (var k in cart) { var it = byId(k); if (it && it.price != null) t += it.price * cart[k]; } return t; }
  function totalText() { return unpriced() ? (total() ? money(total()) + ' + ' : '') + tr('ask_price') : money(total()); }
  function unpriced() { for (var k in cart) { var it = byId(k); if (it && it.price == null) return true; } return false; }
  function add(id) { setQty(id, qty(id) + 1); document.querySelectorAll('[data-count]').forEach(function (b) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }); var it = byId(id); toast(tr('added') + ' · ' + (it ? nm(it) : '')); track('add_to_order', { item: id }); }

  var tt;
  function toast(m) {
    var el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = m; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove('on'); }, 1600);
  }

  function waLink(msg) { return 'https://wa.me/' + D.WA + '?text=' + encodeURIComponent(msg || tr('wa_q')); }

  // card html
  function ctrl(it) {
    var q = qty(it.id);
    if (!q) return '<button class="add" data-add="' + it.id + '">+ ' + tr('add') + '</button>';
    return '<span class="step"><button data-dec="' + it.id + '" aria-label="−">−</button><span>' + q + '</span><button data-inc="' + it.id + '" aria-label="+">+</button></span>';
  }
  function badge(it) {
    if (it.tag === 'house') return '<span class="badge">' + (lang === 'ar' ? 'خاص بالبيت' : 'House signature') + '</span>';
    if (it.tag === 'star') return '<span class="badge">' + (lang === 'ar' ? 'من الفيديو' : 'From the video') + '</span>';
    if (it.tag === 'new') return '<span class="badge">' + (lang === 'ar' ? 'جديد' : 'New') + '</span>';
    return '';
  }
  function priceH(it) { return it.price == null ? '<span class="price ask">' + tr('ask_price') + '</span>' : '<span class="price"><small>USD</small>' + money(it.price).slice(1) + '</span>'; }
  function card(it, view, k) {
    return '<article class="card c-' + it.cat + '" data-it="' + it.id + '" data-r style="--d:' + ((k || 0) * 0.09).toFixed(2) + 's"><span class="num">' + it.n + '</span><h3>' + nm(it) + '</h3><p>' + ds(it) + '</p>' +
      '<div class="ft">' + priceH(it) + (view ? '' : '<span class="ctl" data-ctl="' + it.id + '">' + ctrl(it) + '</span>') + '</div></article>';
  }
  function row(it, view) { return card(it, view); }

  // static translations
  function applyLang() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = tr(el.getAttribute('data-t')); });
    document.querySelectorAll('[data-tp]').forEach(function (el) { el.setAttribute('placeholder', tr(el.getAttribute('data-tp'))); });
    document.querySelectorAll('[data-wa]').forEach(function (el) {
      el.href = waLink(el.getAttribute('data-wa') ? tr(el.getAttribute('data-wa')) : '');
      el.target = '_blank'; el.rel = 'noopener';
    });
    document.querySelectorAll('[data-tel]').forEach(function (el) { el.href = 'tel:' + D.PHONE; });
    document.querySelectorAll('[data-map]').forEach(function (el) { el.href = D.MAP; el.target = '_blank'; el.rel = 'noopener'; });
    document.querySelectorAll('[data-ig]').forEach(function (el) { el.href = D.IG; el.target = '_blank'; el.rel = 'noopener'; });
    
    document.querySelectorAll('[data-i]').forEach(function (el) { if (!el.querySelector('svg')) el.insertAdjacentHTML('afterbegin', I[el.getAttribute('data-i')] || ''); });
  }

  var hooks = [];
  function render() {
    var c = count();
    document.querySelectorAll('[data-count]').forEach(function (el) { el.textContent = c; });
    document.querySelectorAll('.cartb,.cp').forEach(function (el) { el.classList.toggle('has', c > 0); });
    document.querySelectorAll('[data-total]').forEach(function (el) { el.textContent = totalText(); });
    document.querySelectorAll('[data-ctl]').forEach(function (el) { var it = byId(el.getAttribute('data-ctl')); if (it) el.innerHTML = ctrl(it); });
    hooks.forEach(function (f) { f(); });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add],[data-inc],[data-dec],.lang,[data-wa],[data-tel],[data-map]');
    if (!b) return;
    if (b.hasAttribute('data-add')) { add(b.getAttribute('data-add')); }
    else if (b.hasAttribute('data-inc')) { var i = b.getAttribute('data-inc'); setQty(i, qty(i) + 1); }
    else if (b.hasAttribute('data-dec')) { var d = b.getAttribute('data-dec'); setQty(d, qty(d) - 1); }
    else if (b.classList.contains('lang')) {
      lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem(LKEY, lang); } catch (x) {}
      applyLang(); render(); langHooks.forEach(function (f) { f(); }); track('lang', { lang: lang });
    }
    else if (b.hasAttribute('data-wa')) track('whatsapp_click', { where: b.getAttribute('data-where') || '' });
    else if (b.hasAttribute('data-tel')) track('call_click');
    else if (b.hasAttribute('data-map')) track('directions_click');
  });

  // reveal
  function reveal() {
    var els = document.querySelectorAll('[data-r]:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  var langHooks = [];
  window.A = {
    D: D, I: I, tr: tr, nm: nm, ds: ds, money: money, byId: byId, track: track, card: card, row: row, ctrl: ctrl, waLink: waLink,
    qty: qty, setQty: setQty, count: count, total: total, unpriced: unpriced, totalText: totalText, cart: function () { return cart; }, clear: function () { cart = {}; save(); },
    lang: function () { return lang; }, onRender: function (f) { hooks.push(f); }, onLang: function (f) { langHooks.push(f); }, reveal: reveal, render: render, toast: toast
  };
  applyLang();
  document.addEventListener('DOMContentLoaded', function () { applyLang(); render(); reveal(); });
})();
