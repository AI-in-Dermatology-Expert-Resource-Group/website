(() => {
  const key = ergStorage.tour;
  const dialog = document.getElementById('learning-tour');
  if (typeof dialog.showModal !== 'function') return;
  const next = document.getElementById('tour-next');
  const title = document.getElementById('tour-title');
  const copy = document.getElementById('tour-copy');
  const steps = [
    {title:title.textContent,copy:copy.textContent,icons:['atom','molecule']},
    {title:'Explore a study map',copy:'Choose General AI or Vision Language. Select a topic to see what it builds on, then follow a connection to the next idea.',icons:['video','book-open']}
  ];
  let index;
  function showStep(i) {
    index=i;
    const step=steps[i];
    dialog.querySelector('.tour-scene').replaceChildren(...step.icons.map(name=>{
      return document.getElementById('tour-icon-'+name).content.cloneNode(true);
    }));
    title.textContent=step.title;
    copy.textContent=step.copy;
    document.getElementById('tour-step').textContent=(i+1)+' of 2';
    next.textContent=i?'Choose a map':'Next';
  }
  function openTour() {
    showStep(0);
    dialog.showModal();
    try {localStorage.setItem(key,'seen');} catch {}
  }
  next.onclick=()=>{
    if(index===1) return dialog.close();
    showStep(1);
    title.tabIndex=-1;
    title.focus();
  };
  document.getElementById('tour-skip').onclick=()=>dialog.close();
  document.getElementById('replay-tour').onclick=openTour;
  if (location.hash === '#tour') return openTour();
  try {if(localStorage.getItem(key)) return;} catch {}
  openTour();
})();
