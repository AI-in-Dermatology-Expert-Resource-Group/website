(() => {
  const grid = document.querySelector('.patch-grid');
  const preview = document.querySelector('.slice');
  const coords = document.querySelector('.sample output');
  const summary = document.querySelector('.output b');
  const choices = [...document.querySelectorAll('[data-patch]')];
  const source = document.querySelector('.patch-area img');
  const image = document.createElement('canvas');
  image.width=image.height=224;
  const small = image.getContext('2d');
  const ctx = preview.getContext('2d');
  let n, current;
  function renderPatch() {
    if(!source.naturalWidth || !n) return;
    const size=224/n;
    preview.width=preview.height=size;
    ctx.drawImage(image,(current%n)*size,Math.floor(current/n)*size,size,size,0,0,size,size);
  }
  function prepare() {
    small.imageSmoothingQuality='high';
    small.drawImage(source,0,0,224,224);
    renderPatch();
  }
  if(source.complete && source.naturalWidth) prepare();
  else source.addEventListener('load',prepare,{once:true});
  function select(i,focus=false) {
    if(current!==undefined) {
      const old=grid.children[current];
      old.tabIndex=-1;
      old.setAttribute('aria-pressed','false');
    }
    const button=grid.children[i];
    current=i;
    button.tabIndex=0;
    button.setAttribute('aria-pressed','true');
    if(focus) button.focus({preventScroll:true});
    const col=i%n,row=Math.floor(i/n);
    renderPatch();
    document.querySelector('#token').textContent='Patch '+(i+1)+' of '+n*n;
    coords.textContent='Row '+(row+1)+' · Col '+(col+1);
  }
  function change(button) {
    for (const b of choices) b.setAttribute('aria-pressed',String(b===button));
    const u=n?(current%n+.5)/n:.5, v=n?(Math.floor(current/n)+.5)/n:.5;
    n=224/Number(button.dataset.patch);
    current=undefined;
    grid.replaceChildren();
    grid.style.setProperty('--cols',n);
    summary.textContent=(n*n)+' patch tokens';
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches) grid.animate([{opacity:.2},{opacity:1}],{duration:320});
    for(let i=0;i<n*n;i++){
      const b=document.createElement('button');
      b.tabIndex=-1;
      b.setAttribute('aria-label','Row '+(Math.floor(i/n)+1)+', column '+(i%n+1));
      b.setAttribute('aria-pressed','false');
      b.onclick=()=>select(i);
      grid.append(b);
    }
    select(Math.floor(v*n)*n+Math.floor(u*n));
  }
  grid.onkeydown=e=>{
    const d={ArrowDown:n,ArrowUp:-n,ArrowLeft:-1,ArrowRight:1}[e.key];
    if(!d) return;
    e.preventDefault();
    const i=current+d;
    if(i>=0 && i<n*n) select(i,true);
  };
  choices.forEach(b=>b.onclick=()=>change(b));
  change(choices[0]);
})();
