/* Common return-to-top control for the portal and reading pages. */
(() => {
  const doc = document;
  const root = doc.documentElement;
  const scroller = doc.scrollingElement || root;
  let button = doc.getElementById('back-to-top');
  if (!button) {
    button = doc.createElement('button');
    button.type = 'button';
    button.id = 'back-to-top';
    button.hidden = true;
    button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 20V4M5 11l7-7 7 7"/></svg>';
    doc.body.append(button);
  }
  function label() {
    const name = /^pt(?:-|$)/i.test(root.lang || 'pt') ? 'Voltar ao topo' : 'Back to top';
    button.setAttribute('aria-label', name);
    button.title = name;
  }
  label();
  new MutationObserver(label).observe(root, {attributes:true, attributeFilter:['lang']});

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  function update() {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      const extent = scroller.scrollHeight - scroller.clientHeight;
      const threshold = Math.min(360, Math.max(36, extent * 0.38));
      button.hidden = extent <= 0 || scroller.scrollTop < Math.min(threshold, extent);
    });
  }
  button.addEventListener('click', () => {
    const target = doc.getElementById('portal-top') || doc.querySelector('main h1, article h1, body > header, h1');
    if (target) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex','-1');
      target.focus({preventScroll:true});
    }
    window.scrollTo({top:0, behavior:motion.matches ? 'instant' : 'smooth'});
    update();
  });
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update,{passive:true});
  window.addEventListener('pageshow',update);
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(doc.body);
  update();
})();
