/* Same reader preference across the portal and the study. */
(() => {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  function stored() {
    try { return localStorage.getItem('dark'); }
    catch { return null; }
  }
  let preference = stored();
  let control;
  function apply() {
    const dark = preference === '1' || (preference !== '0' && system.matches);
    root.dataset.colorTheme = dark ? 'dark' : 'light';
    if (!control) return;
    const english = root.lang === 'en';
    const label = dark ? (english ? 'Light mode' : 'Modo claro')
                       : (english ? 'Dark mode' : 'Modo escuro');
    control.querySelector('[aria-hidden]').textContent = '◐';
    control.querySelector('.theme-label').hidden = true;
    control.setAttribute('aria-label', label);
    control.title = label;
  }
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    control = document.querySelector('[data-theme-toggle]');
    if (!control) return;
    control.addEventListener('click', () => {
      preference = root.dataset.colorTheme === 'dark' ? '0' : '1';
      try { localStorage.setItem('dark', preference); } catch {}
      apply();
    });
    control.hidden = false;
    new MutationObserver(apply).observe(root, {attributes: true, attributeFilter: ['lang']});
    apply();
  });
  system.addEventListener('change', apply);
  window.addEventListener('storage', (event) => {
    if (event.key === 'dark' || event.key === null) {
      preference = stored();
      apply();
    }
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      preference = stored();
      apply();
    }
  });
})();
