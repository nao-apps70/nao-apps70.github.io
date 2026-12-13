// スクロールで要素が下からふわっと上がってくる
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var sel = '.title span, .lead, .stickers, .wrap > p.mono, h2, ol.games li, .premium, .qa p, .wrap > p, .mail, .en, .policy section, footer';
  var els = document.querySelectorAll(sel);
  var io = new IntersectionObserver(function (entries) {
    var i = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.style.transitionDelay = (i++ * 70) + 'ms';
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (el) { el.classList.add('rv'); io.observe(el); });
})();
