(function () {
  var D = A.D, list = document.getElementById('mlist'), tabs = document.getElementById('tabs'), q = document.getElementById('q');
  var view = list.hasAttribute('data-view');
  function draw() {
    var term = q ? q.value.trim().toLowerCase() : '';
    tabs.innerHTML = D.CATS.map(function (c) { return '<a href="#' + c.id + '" data-cat="' + c.id + '">' + (A.lang() === 'ar' ? c.ar : c.en) + '</a>'; }).join('');
    list.innerHTML = D.CATS.map(function (c) {
      var its = D.ITEMS.filter(function (i) {
        return i.cat === c.id && (!term || (i.en + ' ' + i.ar + ' ' + i.desc).toLowerCase().indexOf(term) > -1);
      });
      if (!its.length) return '';
      return '<section class="mcat" id="' + c.id + '"><h2>' + (A.lang() === 'ar' ? c.ar : c.en) + '</h2>' +
        '<div class="grid">' + its.map(function (i, k) { return A.card(i, view, k); }).join('') + '</div></section>';
    }).join('') || '<p class="emptyb">' + A.tr('empty') + '</p>';
    spy(); A.reveal();
  }
  var secs = [];
  function spy() {
    secs = Array.prototype.slice.call(list.querySelectorAll('.mcat'));
    onScroll();
  }
  function onScroll() {
    var y = window.scrollY + 170, on = secs[0] && secs[0].id;
    secs.forEach(function (s) { if (s.offsetTop <= y) on = s.id; });
    tabs.querySelectorAll('a').forEach(function (a) {
      var act = a.getAttribute('data-cat') === on;
      if (act && !a.classList.contains('on')) a.scrollIntoView({ inline: 'center', block: 'nearest' });
      a.classList.toggle('on', act);
    });
  }
  window.addEventListener('scroll', function () { requestAnimationFrame(onScroll); }, { passive: true });
  if (q) q.addEventListener('input', draw);
  draw(); A.onLang(draw);
  if (location.hash) { var t = document.querySelector(location.hash); if (t) setTimeout(function () { t.scrollIntoView(); }, 50); }
})();
