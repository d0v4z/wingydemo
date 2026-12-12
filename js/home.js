(function () {
  function draw() {
    document.getElementById('sig').innerHTML = A.D.ITEMS.map(function (i, k) { return A.card(i, false, k); }).join('');
    A.render(); A.reveal();
  }
  draw(); A.onLang(draw);
  var h = document.querySelector('.hero');
  if (h && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { document.body.classList.toggle('at-top', e[0].intersectionRatio > 0.35); }, { threshold: [0, 0.35, 1] }).observe(h);
})();

(function () {
  var el = document.querySelector('.facts b'); if (!el || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var t0 = null, end = 39;
  function f(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(end * e) + 'K'; if (p < 1) requestAnimationFrame(f); }
  setTimeout(function () { requestAnimationFrame(f); }, 700);
})();
