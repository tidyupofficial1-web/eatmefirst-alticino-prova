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
  function position(panel) {
    const bubble = panel.querySelector('.bubble');
    const trigger = panel.querySelector('summary').getBoundingClientRect();
    const rect = box.getBoundingClientRect();
    if (panel.classList.contains('inline') && innerWidth <= 780) {
      bubble.style.maxHeight = '';
      return;
    }
    const above = trigger.top > innerHeight - trigger.bottom;
    bubble.style.top = above ? 'auto' : trigger.bottom - rect.top + 'px';
    bubble.style.bottom = above ? rect.bottom - trigger.top + 'px' : 'auto';
    bubble.style.maxHeight = Math.max(130,(above ? trigger.top : innerHeight - trigger.bottom) - 8) + 'px';
  }
  for (const panel of panels) {
    const trigger = panel.querySelector('summary');
    let leave;
    panel.querySelector('button').onclick = () => {
      panel.open = false;
      trigger.focus({preventScroll:true});
    };
    trigger.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || panel.open) return;
      clearTimeout(pending);
      pending = setTimeout(() => {
        if (!trigger.matches(':hover')) return;
        closeOthers(panel);
        panel.classList.remove('inline');
        panel.dataset.hover = '1';
        panel.open = true;
        position(panel);
      }, 150);
    });
    panel.addEventListener('pointerenter', () => clearTimeout(leave));
    panel.addEventListener('pointerleave', () => {
      clearTimeout(pending);
      leave = setTimeout(() => {
        if (panel.dataset.hover && !panel.querySelector('.bubble').contains(document.activeElement)) panel.open = false;
      }, 180);
    });
    trigger.onclick = e => {
      closeOthers(panel);
      if (panel.open && panel.dataset.hover) e.preventDefault();
      if (!panel.open) panel.classList.toggle('inline', e.pointerType !== 'mouse');
      delete panel.dataset.hover;
    };
    panel.ontoggle = () => {
      if (!panel.open) { delete panel.dataset.hover; return; }
      closeOthers(panel);
      position(panel);
      if (panel.classList.contains('inline')) panel.scrollIntoView({block:'nearest'});
    };
    panel.onfocusout = e => { if (e.relatedTarget && !panel.contains(e.relatedTarget)) panel.open = false; };
  }
  window.addEventListener('resize', () => {for (const panel of panels) if (panel.open) position(panel);});
  document.addEventListener('click', e => {if (!box.contains(e.target)) closeOthers();});
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const current = panels.find(d => d.open);
      closeOthers();
      current?.querySelector('summary').focus();
    }
  });
})();
