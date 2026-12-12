(function () {
  var lines = document.getElementById('lines'), f = document.getElementById('of'), err = document.getElementById('err');
  var type = 'pickup', df = document.getElementById('dfields');
  try { var saved = JSON.parse(localStorage.getItem('wingy_info') || '{}'); ['name', 'phone', 'area', 'addr'].forEach(function (k) { if (saved[k]) f.elements[k].value = saved[k]; }); } catch (e) {}

  function draw() {
    var c = A.cart(), ids = Object.keys(c);
    if (!ids.length) {
      lines.innerHTML = '<div class="emptyb"><p>' + A.tr('empty') + '</p><a class="btn btn-ap" href="menu.html">' + A.tr('browse') + '</a></div>';
      return;
    }
    lines.innerHTML = '<div class="k" style="margin-bottom:6px">' + A.tr('cart') + '</div>' + ids.map(function (id) {
      var it = A.byId(id); if (!it) return '';
      return '<div class="ol">' + '<span class="ni">' + it.n + '</span>' +
        '<div class="nm"><b>' + A.nm(it) + '</b><span>' + A.money(it.price) + ' × ' + c[id] + ' = ' + A.money(it.price * c[id]) + '</span></div>' +
        '<span class="ctl">' + A.ctrl(it) + '</span></div>';
    }).join('') + '<div class="tot"><span>' + A.tr('subtotal') + '</span><span>' + A.totalText() + '</span></div>';
  }
  f.querySelectorAll('[data-type]').forEach(function (b) {
    b.addEventListener('click', function () {
      type = b.getAttribute('data-type');
      f.querySelectorAll('[data-type]').forEach(function (x) { x.classList.toggle('on', x === b); });
      df.hidden = type !== 'delivery';
    });
  });
  f.addEventListener('submit', function (e) {
    e.preventDefault(); err.textContent = '';
    var c = A.cart(), ids = Object.keys(c);
    if (!ids.length) { err.textContent = A.tr('empty'); return; }
    var E = f.elements, name = E['name'].value.trim(), phone = E['phone'].value.trim(), area = E['area'].value.trim(), addr = E['addr'].value.trim(), notes = E['notes'].value.trim();
    if (!name || !phone) { err.textContent = A.tr('need'); return; }
    if (type === 'delivery' && (!area || !addr)) { err.textContent = A.tr('needaddr'); return; }
    try { localStorage.setItem('wingy_info', JSON.stringify({ name: name, phone: phone, area: area, addr: addr })); } catch (x) {}
    var ar = A.lang() === 'ar';
    var msg = [A.tr('wa_hi'), ''];
    ids.forEach(function (id) { var it = A.byId(id); if (it) msg.push('• ' + c[id] + ' × ' + it.en + (ar ? ' (' + it.ar + ')' : '') + (it.price != null ? ' — ' + A.money(it.price * c[id]) : '')); });
    if (!A.unpriced()) msg.push('', (ar ? 'المجموع: ' : 'Total: ') + A.money(A.total())); msg.push('');
    msg.push((ar ? 'الاسم: ' : 'Name: ') + name, (ar ? 'التلفون: ' : 'Phone: ') + phone);
    msg.push((ar ? 'الطريقة: ' : 'Type: ') + A.tr(type));
    if (type === 'delivery') msg.push((ar ? 'المنطقة: ' : 'Area: ') + area, (ar ? 'العنوان: ' : 'Address: ') + addr);
    if (notes) msg.push((ar ? 'ملاحظات: ' : 'Notes: ') + notes);
    A.track('order_sent', { total: A.total(), type: type });
    window.open(A.waLink(msg.join('\n')), '_blank', 'noopener');
  });
  draw(); A.onRender(draw); A.onLang(draw);
})();
