(() => {
  const art = document.querySelector('.art');
  const prints = [...art.querySelectorAll('.print')];
  const fig = document.querySelector('.fig-info');
  const [prev,next] = document.querySelectorAll('.turn button');
  const zoom = document.querySelector('.zoom');
  const glass = art.querySelector('.lens');
  const labels = ['The surface','Skin layers','A pigment cell'];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let plate = 0, active = false, x=.47, y=.43;
  const clamp = value => Math.max(.03,Math.min(.97,value));
  function drawGlass() {
    const s = art.clientWidth;
    const r = glass.offsetWidth / 2;
    glass.style.transform = 'translate3d('+(s*x-r)+'px,'+(s*y-r)+'px,0)';
    const view = glass.firstElementChild.style;
    const enlarged = s*2.35;
    view.backgroundSize = enlarged+'px';
    view.backgroundPosition = (r-enlarged*x)+'px '+(r-enlarged*y)+'px';
  }
  function magnify(open) {
    active = open;
    for(const button of [zoom,art]) button.setAttribute('aria-pressed',String(active));
    zoom.title = open ? 'Close magnifier' : 'Inspect illustration';
    zoom.setAttribute('aria-label',zoom.title);
    if (!open) return;
    glass.firstElementChild.style.backgroundImage='url("'+prints[plate].src+'")';
    drawGlass();
  }
  function turn(direction) {
    magnify(false);
    plate=(plate+direction+prints.length)%prints.length;
    prints.forEach((img,i)=>{
      img.classList.toggle('current',i===plate);
      img.setAttribute('aria-hidden',String(i!==plate));
    });
    fig.firstElementChild.textContent = 'Fig. 0'+(plate+1);
    fig.lastElementChild.textContent = labels[plate];
    document.body.dataset.plate=plate;
    if(!reduced.matches) fig.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:400});
    scatter();
  }
  prev.onclick=()=>turn(-1);
  next.onclick=()=>turn(1);
  zoom.onclick=()=>{
    x=.48;y=.44;
    magnify(!active);
    if (active) art.focus({preventScroll:true});
  };
  art.onkeydown=e=>{
    if(e.key==='Escape') magnify(false);
    if(!e.key.startsWith('Arrow')) return;
    e.preventDefault();
    if(!active) return turn(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1);
    x=clamp(x+(e.key==='ArrowRight'?.05:e.key==='ArrowLeft'?-.05:0));
    y=clamp(y+(e.key==='ArrowDown'?.05:e.key==='ArrowUp'?-.05:0));
    drawGlass();
  };
  let origin,dragged=false;
  function locate(e) {
    const bounds=art.getBoundingClientRect();
    x=clamp((e.clientX-bounds.left)/bounds.width);
    y=clamp((e.clientY-bounds.top)/bounds.height);
    if (active) drawGlass();
    else disturb(x,y);
  }
  art.onpointerdown=e=>{
    origin=[e.clientX,e.clientY];
    dragged=false;
    if (e.pointerType!=='mouse') art.setPointerCapture(e.pointerId);
    locate(e);
  };
  art.onpointermove=e=>{
    if (origin && Math.hypot(e.clientX-origin[0],e.clientY-origin[1])>12) dragged=true;
    locate(e);
  };
  art.onpointerup=e=>{
    if (origin && !active && Math.abs(e.clientX-origin[0])>50) turn(e.clientX<origin[0]?1:-1);
    origin=null;
  };
  art.onpointercancel=()=>{origin=null;dragged=false};
  art.onclick=e=>{
    if(e.detail && dragged) return;
    if (!e.detail) {x=.48;y=.44}
    magnify(!active);
  };
  art.onblur=e=>{ if(e.relatedTarget!==zoom) magnify(false); };
  // Tiny ink motes sit over the dissolving edge of each plate. The force decays
  // when the pointer stops moving so the page has no continuous render loop.
  const canvas=art.querySelector('.field');
  const ctx=canvas.getContext('2d');
  const dots=Array.from({length:190},()=>{
    const t=Math.random();
    return {u:.66+Math.random()*.32,v:.28+.17*Math.sin(4*t)+Math.random()*.22,
      radius:.45+Math.random()*.92,phase:t*6.28};
  });
  let frame=0, energy=0, sx=.78, sy=.36;
  function draw(time) {
    frame=0;
    const w=canvas.width;
    ctx.clearRect(0,0,w,w);
    if (reduced.matches || energy<.01) return;
    ctx.fillStyle=['#aa471c','#21635c','#3f45a3'][plate];
    ctx.globalAlpha=Math.min(.7,energy);
    for (const p of dots) {
      const dx=p.u-sx,dy=p.v-sy,d=Math.hypot(dx,dy)+.025;
      const force=energy*.075*Math.exp(-d*5);
      const wave=Math.sin(p.phase+time*.002)*energy*.018;
      ctx.beginPath();
      ctx.arc((p.u+force*dx/d+wave)*w,(p.v+force*dy/d+wave)*w,p.radius*w/620,0,Math.PI*2);
      ctx.fill();
    }
    energy*=.963;
    frame=requestAnimationFrame(draw);
  }
  function scatter() {energy=1;if(!frame && !reduced.matches) frame=requestAnimationFrame(draw)}
  function disturb(u,v) {sx=u;sy=v;if(u>.45)scatter()}
  new ResizeObserver(()=>{
    canvas.width=canvas.height=Math.round(art.clientWidth*Math.min(devicePixelRatio,2));
    if (active) drawGlass();
  }).observe(art);
  scatter();
})();
