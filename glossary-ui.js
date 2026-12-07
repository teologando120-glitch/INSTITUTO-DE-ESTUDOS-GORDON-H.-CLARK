/* Shared glossary search and alphabetical controls. */
(() => {
  const normalize = value => String(value || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
  const words = value => normalize(value).match(/[\p{L}\p{N}]+/gu) || [];
  const index = new WeakMap();
  const portalRows = typeof documentedLexicon === 'undefined' ? null : new Map(documentedLexicon.map(row=>['lex-'+lexId(row),row]));
  function searchable(row) {
    if (!index.has(row)) {
      const record = portalRows?.get(row.id);
      const visible = Array.from(row.querySelectorAll('.lex-definition, .lex-static-content > p'), n=>n.textContent);
      index.set(row, normalize(record ? record.slice(0,4).join(' ') : [row.dataset.glossaryKey,...visible].join(' ')));
    }
    return index.get(row);
  }
  function apply(panel) {
    const q = panel.querySelector('[data-glossary-query]');
    const active = panel.querySelector('[data-glossary-letter][aria-pressed="true"]');
    const letter = active?.dataset.glossaryLetter || '';
    const terms = words(q.value);
    let count = 0;
    for (const row of panel.querySelectorAll('[data-glossary-key]')) {
      const key = normalize(row.dataset.glossaryKey);
      row.hidden = Boolean((letter && !key.startsWith(letter)) || !terms.every(t=>searchable(row).includes(t)));
      if (!row.hidden) count++;
    }
    const status = panel.querySelector('[data-glossary-count]');
    status.textContent = count + ' ' + status.dataset.glossaryCount;
    const empty = panel.querySelector('[data-glossary-empty]');
    if (empty) empty.hidden = count > 0;
  }
  function route() {
    if (!location.hash.startsWith('#lex-')) return;
    const target = document.getElementById(location.hash.slice(1));
    if (!target?.matches('[data-glossary-key]')) return;
    const panel = target.closest('[data-glossary-view]');
    if (target.hidden && panel) {
      panel.querySelector('[data-glossary-query]').value='';
      for (const button of panel.querySelectorAll('[data-glossary-letter]')) button.setAttribute('aria-pressed',String(!button.dataset.glossaryLetter));
      apply(panel);
    }
    if (target.open === false) target.open=true;
    target.querySelector('details')?.setAttribute('open','');
    target.scrollIntoView({block:'start'});
  }
  document.addEventListener('input', e => {
    if(e.target.matches('[data-glossary-query]'))apply(e.target.closest('[data-glossary-view]'));
  });
  document.addEventListener('click', e => {
    const btn=e.target.closest('[data-glossary-letter]');
    if (btn) {
      const panel=btn.closest('[data-glossary-view]');
      for (const b of panel.querySelectorAll('[data-glossary-letter]'))b.setAttribute('aria-pressed',String(b===btn));
      apply(panel);
    }
    const link=e.target.closest('a[href^="#lex-"]');
    if(link && link.hash===location.hash)route();
  });
  document.querySelectorAll('[data-glossary-controls]').forEach(el => { el.hidden=false; });
  window.addEventListener('hashchange',route);
  route();
})();
