(() => {
  const $=id=>document.getElementById(id);
  const savedKey=ergStorage.papers;
  const savedOnly=document.querySelector('.saved');
  const papers=[...$('paper-list').children];
  const saved=new Set();
  let persistent=true;
  function readSaved() {
    if (!persistent) return;
    try {
      const urls=new Set(ergStorage.read(savedKey));
      saved.clear();
      for (const paper of papers) {
        const url=paper.querySelector('h2 a').href;
        if(urls.has(url)) saved.add(url);
      }
    }
    catch { persistent=false; $('save-state').textContent='Bookmarks are available for this session only.' }
  }
  readSaved();
  let filterSaved=false,table=false;

  const index=papers.map(paper=>{
    const row=$('paper-table').querySelector('tbody').insertRow();
    const title=paper.querySelector('h2 a');
    const url=title.href;
    const words=paper.textContent.toLowerCase();
    for(const selector of ['h2 a','.paper-meta','.paper-sources']) row.insertCell().append(paper.querySelector(selector).cloneNode(true));
    const buttons=[paper,row.cells[0]].map((parent,i)=>{
      const b=document.createElement('button');
      b.className='save-one';
      b.append(savedOnly.querySelector('svg').cloneNode(true));
      if (i) {parent.append(document.createElement('br'));b.append('Save')}
      parent.append(b);
      b.setAttribute('aria-label','Save '+title.textContent);
      b.onclick=()=>{
        if (saved.has(url)) saved.delete(url);
        else saved.add(url);
        try { ergStorage.write(savedKey,saved) }
        catch { persistent=false; $('save-state').textContent='Bookmarks are available for this session only.' }
        render();
        if (paper.hidden) savedOnly.focus({preventScroll:true});
      };
      return b;
    });
    return {paper,row,buttons,url,words,source:paper.querySelector('.paper-meta span').textContent};
  });
  function render(){
    const words=$('paper-q').value.trim().toLowerCase().split(/\s+/);
    let count=0;
    for(const item of index) {
      const bookmarked=saved.has(item.url);
      const show=(!filterSaved || bookmarked) && (!$('source').value || item.source===$('source').value) && words.every(w=>item.words.includes(w));
      if(show) count++;
      item.paper.hidden=item.row.hidden=!show;
      for(const button of item.buttons) button.setAttribute('aria-pressed',String(bookmarked));
    }
    $('paper-count').textContent=count+' of '+index.length+' papers';
    $('save-count').textContent=index.filter(item=>saved.has(item.url)).length;
    savedOnly.setAttribute('aria-pressed',String(filterSaved));
    $('empty-papers').hidden=count>0;
    $('empty-papers').querySelector('p').textContent=filterSaved&&!saved.size?'Use the bookmark beside a paper to save it here.':'No papers match those filters.';
    $('paper-list').hidden=table||!count;
    $('paper-table').hidden=!table||!count;
  }
  savedOnly.onclick=()=>{filterSaved=!filterSaved;render()};
  $('paper-q').oninput=$('source').onchange=render;
  $('empty-papers').querySelector('button').onclick=()=>{
    filterSaved=false;
    $('paper-q').value=$('source').value='';
    render();
    $('paper-q').focus();
  };
  for (const b of $('paper-modes').children) b.onclick=()=>{
    table=b.dataset.mode==='table';
    for (const option of $('paper-modes').children) option.setAttribute('aria-pressed',String(option===b));
    render();
  };
  window.addEventListener('storage', event=>{
    if(event.key===savedKey || event.key===null) { readSaved();render(); }
  });
  window.addEventListener('pageshow',event=>{if(event.persisted){readSaved();render()}});
  render();
})();
