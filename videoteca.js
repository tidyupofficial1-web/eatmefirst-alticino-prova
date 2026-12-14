(() => {
  const box = document.querySelector('.apps');
  const month = new Date().getMonth();
  // Both hemispheres are always represented. No location or storage needed.
  if (month >= 3 && month <= 8) {
    for (const line of box.querySelectorAll('.cold,.warm')) line.hidden = line.classList.contains('cold');
  }
  for (const badge of document.querySelectorAll('[data-new]')) {
    const age = Date.now() - Date.parse(badge.dataset.new);
    badge.hidden = !(age >= 0 && age < 7 * 86400000);
  }
  const panels = [...box.querySelectorAll('details')];
  let pending;
  function closeOthers(current) {
    clearTimeout(pending);
    for (const d of panels) if (d !== current) d.open = false;
  }
  for (const panel of panels) {
    const trigger = panel.querySelector('summary');
    const bubble = panel.querySelector('.bubble');
    const dismiss = () => { panel.open = false; trigger.focus({preventScroll:true}); };
    panel.querySelector('button').onclick = dismiss;
    trigger.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || !matchMedia('(hover:hover) and (min-width:781px)').matches) return;
      clearTimeout(pending);
      pending = setTimeout(() => {
        if (box.contains(document.activeElement) && !panel.contains(document.activeElement)) return;
        closeOthers(panel);
        panel.open = true;
        panel.dataset.hover = '1';
      }, 240);
    });
    panel.addEventListener('pointerleave', () => {
      clearTimeout(pending);
      if (panel.dataset.hover && !panel.contains(document.activeElement)) panel.open = false;
    });
    trigger.onclick = e => {
      closeOthers(panel);
      if (panel.open && panel.dataset.hover) e.preventDefault();
      delete panel.dataset.hover;
    };
    panel.ontoggle = () => {
      if (!panel.open) { delete panel.dataset.hover; return; }
      closeOthers(panel);
      const rect = box.getBoundingClientRect();
      bubble.style.top = rect.bottom + Math.min(460, innerHeight * .8) > innerHeight && rect.top > 320 ? 'auto' : '100%';
      bubble.style.bottom = bubble.style.top === 'auto' ? '100%' : 'auto';
      if (innerWidth > 780) bubble.style.maxHeight = Math.max(180, (bubble.style.top === 'auto' ? rect.top : innerHeight - rect.bottom) - 12) + 'px';
      else { bubble.style.maxHeight = ''; panel.scrollIntoView({block:'nearest'}); }
    };
    panel.onfocusout = e => { if (e.relatedTarget && !panel.contains(e.relatedTarget)) panel.open = false; };
  }
  document.addEventListener('click', e => {if (!box.contains(e.target)) closeOthers();});
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const current = panels.find(d => d.open);
      closeOthers();
      current?.querySelector('summary').focus();
    }
  });
  window.addEventListener('resize', () => {if (innerWidth <= 780) for (const b of box.querySelectorAll('.bubble')) b.style.maxHeight = '';});
})();
