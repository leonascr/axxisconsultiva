// Comportamentos do site (substitui o JS do construtor antigo)

// Imagens de fundo das seções só carregam quando a seção se aproxima da tela
(function () {
  var sections = document.querySelectorAll('.ax-con.ax-parent:not(.ax-lazyloaded)');
  if (!('IntersectionObserver' in window)) {
    sections.forEach(function (s) { s.classList.add('ax-lazyloaded'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('ax-lazyloaded');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '200px 0px' });
  sections.forEach(function (s) { io.observe(s); });
})();

// Vídeos de fundo: só baixam quando visíveis (no celular ficam ocultos). A capa (data-poster)
// aparece na hora; o vídeo só começa a baixar depois que a página terminou de carregar, para não
// disputar a conexão com o resto da página. Com "economia de dados" ou "reduzir movimento"
// ligados no aparelho, fica só a capa.
document.addEventListener('DOMContentLoaded', function () {
  var videos = [].filter.call(document.querySelectorAll('video[data-src]'), function (v) {
    if (v.offsetParent === null) return false;
    if (v.dataset.poster) v.poster = v.dataset.poster;
    return true;
  });
  if (!videos.length) return;
  var semVideo = (navigator.connection && navigator.connection.saveData) ||
    (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (semVideo) return;
  function iniciar() {
    videos.forEach(function (v) {
      v.preload = 'auto';
      v.src = v.dataset.src;
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    });
  }
  function depoisDoLoad() {
    if ('requestIdleCallback' in window) requestIdleCallback(iniciar, { timeout: 1500 });
    else setTimeout(iniciar, 200);
  }
  if (document.readyState === 'complete') depoisDoLoad();
  else window.addEventListener('load', depoisDoLoad);
});
