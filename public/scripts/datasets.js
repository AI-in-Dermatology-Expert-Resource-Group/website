// Add keyboard and scroll affordances without changing catalog data or filters.
(() => {
  const list=document.getElementById('list');
  function annotate(){
    const scroll=list.querySelector('.scrolltable');
    if (scroll) {
      scroll.tabIndex=0;
      scroll.setAttribute('role','region');
      scroll.setAttribute('aria-label','Scrollable dataset comparison');
    }
  }
  new MutationObserver(annotate).observe(list,{childList:true});
  annotate();
})();
