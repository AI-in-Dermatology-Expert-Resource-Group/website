(() => {
  // Retain links shared before Datasets and the study map had their own pages.
  if (location.pathname === '/' && location.hash === '#catalog') {
    return location.replace('/datasets/#catalog');
  }
  if (document.body.dataset.page === 'learning') {
    if (location.hash === '#articles') return location.replace('/papers/#articles');
    if (['#constellation','#derm1m','#explore'].includes(location.hash)) {
      return location.replace('/learning/vision-language/');
    }
  }
  function progressLabels() {
    for (const label of document.querySelectorAll('[data-progress]')) {
      const total = label.dataset.count ||= label.textContent;
      try {
        const list = ergStorage.read(ergStorage.course(label.dataset.progress));
        label.textContent=list.length ? list.length+' of '+total+' learned' : total;
      } catch {label.textContent=total}
    }
  }
  window.addEventListener('pageshow',progressLabels);
  window.addEventListener('storage',progressLabels);
  const menu = document.getElementById('menu');
  const nav = document.getElementById('navigation');
  function toggle(open) {
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open',open);
  }
  menu.onclick = () => {
    const open = !nav.classList.contains('open');
    toggle(open);
    if(open) nav.querySelector('a').focus({preventScroll:true});
  };
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); }
  });
  document.addEventListener('click',e=>{if (!menu.contains(e.target)) toggle(false)});
  document.addEventListener('focusin',e=>{
    if (!e.target.closest('.mast')) toggle(false);
  });
  window.addEventListener('pageshow',()=>toggle(false));
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver(entries=>{
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('reveal');
        seen.unobserve(entry.target);
      }
    });
    for (const section of document.querySelectorAll('.section-intro,.pair>div,.lab-grid>div:first-child,.dataset-call')) seen.observe(section);
  }
})();
