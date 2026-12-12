(function () {
  function draw() {
    document.getElementById('sig').innerHTML = A.D.ITEMS.map(function (i) { return A.card(i); }).join('');
    A.render();
  }
  draw(); A.onLang(draw);
  var h = document.querySelector('.hero');
  if (h && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { document.body.classList.toggle('at-top', e[0].intersectionRatio > 0.35); }, { threshold: [0, 0.35, 1] }).observe(h);
})();
