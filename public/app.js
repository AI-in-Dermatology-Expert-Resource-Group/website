const el = id => document.getElementById(id);
function element(tag, content, cls) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (cls) node.className = cls;
  return node;
}
const search = el('q'), filter = el('modality'), modal = el('dialog');
for (const type of [...new Set(datasets.map(d => d.type))].sort()) filter.add(new Option(type,type));
function block(parent,title,body) { parent.append(element('h3',title),element('p',body)); }
function show(title,category) {
  el('content').replaceChildren(element('h2',title));
  el('content').firstChild.id = 'detail-title';
  modal.setAttribute('aria-labelledby','detail-title');
  el('kind').textContent = category;
  modal.showModal();
  modal.scrollTop = 0;
}
function detail(d) {
  show(d.name,d.type.toUpperCase());
  const a = el('content');
  el('detail-title').append(yearChip(d));
  a.append(element('p',d.scope+' · '+d.size+' '+d.unit));
  if (d.tags?.length) a.append(datasetTags(d));
  for (const [title,key] of [['Research use','use'],['Label evidence','labels'],['Limitations & overlap','caution'],['Access & reuse','access']]) block(a,title,d[key]);
  const links = element('div',null,'links');
  for (const [title,url] of [['Primary source',d.url],['Supporting source',d.terms],['Publication',d.publicationUrl]]) if (url) {
    const link=element('a',title);link.href=url;link.target='_blank';link.rel='noopener noreferrer';links.append(link);
  }
  const licenseRow = element('div',null,'dataset-license');
  licenseRow.append(element('h3','License'),licenseLinks(d));
  a.append(licenseRow,links);
  a.append(previewControl(d));
}
const preview = el('preview');
function previewControl(d) {
  const slides = previews[d.name] || [];
  if (!slides.length) {
    const status = element('span', '0 previews', 'unavailable');
    status.title = 'The atlas has no verified display image for this dataset.';
    return status;
  }
  const count = slides.length + (slides.length === 1 ? ' image' : ' images');
  const button = element('button', count, 'preview-button');
  button.setAttribute('aria-label', 'View ' + count + ' from ' + d.name);
  button.onclick = () => {
    hideTip();
    gallery = slides;
    el('preview-title').replaceChildren(document.createTextNode(d.name), yearChip(d));
    showSlide(0);
    preview.showModal();
    preview.scrollTop = 0;
  };
  return button;
}
let gallery = [], slideIndex = 0;
function showSlide(index) {
  slideIndex = (index + gallery.length) % gallery.length;
  const sample = gallery[slideIndex];
  el('slide-position').textContent = 'Image ' + (slideIndex + 1) + ' of ' + gallery.length;
  el('previous-slide').disabled = el('next-slide').disabled = gallery.length === 1;
  const image = el('sample');
  image.hidden = false;
  image.alt = sample.alt;
  image.onerror = () => {
    image.hidden = true;
    el('credit').textContent = 'Preview could not load. The original source is linked below.';
  };
  el('credit').textContent = sample.credit;
  el('image-source').href = sample.url;
  image.src = sample.src;
}
el('previous-slide').onclick = () => showSlide(slideIndex - 1);
el('next-slide').onclick = () => showSlide(slideIndex + 1);
preview.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showSlide(slideIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
let touchStart;
preview.addEventListener('touchstart', event => {
  const touch = event.changedTouches[0];
  touchStart = [touch.clientX, touch.clientY];
}, {passive:true});
preview.addEventListener('touchend', event => {
  if (!touchStart) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - touchStart[0], dy = touch.clientY - touchStart[1];
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)*1.5) showSlide(slideIndex + (dx < 0 ? 1 : -1));
  touchStart = null;
}, {passive:true});
el('preview-close').onclick = () => preview.close();
preview.addEventListener('click', event => {
  if (event.target !== preview) return;
  const rect = preview.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) preview.close();
});
let view = document.querySelector('[data-view][aria-pressed="true"]').dataset.view;
const order = el('order');
const viewButtons = [...document.querySelectorAll('[data-view]')];
const alphabetical = new Intl.Collator('en', { numeric:true, sensitivity:'base' });
function sorted(rows) {
  const mode = order.value;
  if (mode === 'curated') return rows;
  return rows.sort((a,b) => {
    const names = alphabetical.compare(a.name,b.name);
    if (mode === 'az' || mode === 'za') return mode === 'az' ? names : -names;
    const byYear = mode === 'newest' || mode === 'oldest';
    const key = byYear ? 'publicationYear' : 'imageCount';
    if (a[key] == null || b[key] == null)
      return Number(a[key] == null) - Number(b[key] == null) || names;
    const descending = mode === 'desc' || mode === 'newest';
    return (descending ? b[key] - a[key] : a[key] - b[key]) || names;
  });
}
function countText(d) {
  if (d.imageCount === null) return 'Unverified';
  return d.imageCount.toLocaleString('en-US') + (d.name === 'SCIN' ? '+' : '');
}
function yearChip(d) {
  const chip = element('span', d.publicationYear?.toString() || 'Undated', 'year-chip');
  chip.title = d.publicationYear ? 'Dataset publication or release year' : 'Publication year unverified';
  return chip;
}
function nameButton(d) {
  const button = element('button',d.name,'dsname');
  button.append(yearChip(d));
  button.onclick = () => detail(d);
  return button;
}
const fields = ['Clinical photos','Dermoscopy','Paired clinical + dermoscopic views','Image–text benchmark or corpus'];
function features(d) {
  const paired = d.type === 'Paired imaging';
  const clinical = paired || d.type === 'Clinical photos' || d.type === 'Image + text';
  const dermoscopic = paired || d.type === 'Dermoscopy';
  const mixed = ['Derm1M','DermoBench'].includes(d.name);
  const text = d.type === 'Image + text';
  return [
    [clinical, clinical ? d.scope+' '+d.use : 'The cataloged release focuses on '+d.type.toLowerCase()+'.'],
    [mixed ? null : dermoscopic, mixed ? 'Mixed upstream sources. Dermoscopy coverage is not quantified in this entry.' : dermoscopic ? d.use : 'The cataloged images are '+(d.type === 'Dermatopathology' ? 'histopathology figures.' : 'clinical photographs.')],
    [mixed ? null : paired, mixed ? 'Systematic matching of clinical and dermoscopic views is unverified.' : paired ? d.use : 'The release does not offer a systematic same-lesion clinical and dermoscopic pairing.'],
    [text || d.name === 'DermpathNet', text || d.name === 'DermpathNet' ? d.labels : 'Primary research targets: '+d.labels]
  ];
}
let activeMark;
function hideTip() {
  activeMark?.removeAttribute('aria-describedby');
  activeMark = null;
  el('tip').hidden = true;
}
function showTip(button, message) {
  hideTip();
  activeMark = button;
  const tip = el('tip');
  tip.textContent = message;tip.hidden = false;button.setAttribute('aria-describedby','tip');
  const r = button.getBoundingClientRect();
  tip.style.left = Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,r.left+r.width/2-tip.offsetWidth/2))+'px';
  tip.style.top = (r.bottom+tip.offsetHeight+8 < innerHeight ? r.bottom+5 : Math.max(5,r.top-tip.offsetHeight-5))+'px';
}
const tagLabels = { SOC:'Skin of color' };
function datasetTags(d) {
  const group = element('span',null,'dataset-tags');
  for (const tag of d.tags ?? []) {
    const chip = element('span',tag,'dataset-tag');
    if (tagLabels[tag]) {
      chip.title = tagLabels[tag];
      chip.append(element('span',' ('+tagLabels[tag]+')','dataset-tag-label'));
    }
    group.append(chip);
  }
  return group;
}
function licenseLinks(d) {
  const group = element('span',null,'license-links');
  if (!d.licenses?.length) {
    group.append(element('span','Unverified','license-unverified'));
    return group;
  }
  for (const {label,url,note} of d.licenses) {
    const link = element('a',label,'license-link');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label',label+' — evidence for '+d.name+' (opens in new tab)');
    if (note) link.title = note;
    group.append(link);
  }
  return group;
}
function renderTable(rows,list) {
  list.append(element('p','✓ Included    × Outside scope    ? Unverified. Hover, focus, or tap a mark for details.','legend'));
  const wrap=element('div',null,'scrolltable'),table=element('table',null,'compare');
  table.setAttribute('aria-label','Dataset feature comparison');
  const header=table.createTHead().insertRow();
  for(const label of ['Dataset','Tags','License','Preview','Image count',...fields]) { const th=element('th',label);th.scope='col';header.append(th); }
  const body=table.createTBody();
  for(const d of rows){
    const row=body.insertRow();row.insertCell().append(nameButton(d));row.insertCell().append(datasetTags(d));row.insertCell().append(licenseLinks(d));row.insertCell().append(previewControl(d));row.insertCell().textContent=countText(d);
    features(d).forEach(([value,note],index)=>{
      const label=value===null?'Unverified':value?'Included':'Outside scope';
      const button=element('button',value===null?'?':value?'✓':'×','cellmark '+(value===null?'unknown':value?'yes':'no'));
      button.setAttribute('aria-label',d.name+', '+fields[index]+', '+label);
      const show=()=>showTip(button,note);
      button.onpointerenter=show;button.onfocus=show;button.onclick=show;
      button.onpointerleave=()=>{if(document.activeElement!==button)hideTip()};button.onblur=hideTip;
      row.insertCell().append(button);
    });
  }
  wrap.append(table);list.append(wrap);
}
function renderSizes(rows,list) {
  list.append(element('p','Reported image counts on a linear scale. Training splits and source cohorts are labeled below.','legend'));
  const max=Math.max(1,...rows.map(d=>d.imageCount??0));
  for(const d of rows) {
    const row=element('div',null,'countrow'),track=element('span',null,'track');
    if(d.imageCount!==null){const bar=element('i');bar.style.width=(d.imageCount/max*100)+'%';track.append(bar)}
    row.append(nameButton(d),track,element('strong',countText(d),'number'),element('span',d.countNote,'countnote'));list.append(row);
  }
}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.cellmark'))hideTip()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTip()});
window.addEventListener('scroll',hideTip,true);
window.addEventListener('resize',hideTip);
for(const b of viewButtons) b.onclick=()=>{
  view=b.dataset.view;
  for(const item of viewButtons)item.setAttribute('aria-pressed',String(item===b));
  render();
};
order.onchange=render;

function render() {
  hideTip();
  const words=search.value.toLowerCase().trim().split(/\s+/);
  const rows=sorted(datasets.filter(d=>(!filter.value||d.type===filter.value)&&words.every(w=>[d.name,d.type,d.scope,d.use,d.labels,d.access,d.caution,...(d.tags??[]),...(d.tags??[]).map(tag=>tagLabels[tag]),...(d.licenses??[]).map(x=>x.label)].join(' ').toLowerCase().includes(w))));
  el('count').textContent=rows.length+' of '+datasets.length+' datasets';
  const list=el('list');list.replaceChildren();
  if(rows.length && view==='table') return renderTable(rows,list);
  if(rows.length && view==='size') return renderSizes(rows,list);
  for (const d of rows) {
    const row=element('button',null,'row'); row.setAttribute('aria-label','Read evaluation of '+d.name);
    const title=element('span');const heading=element('span',d.name,'name');heading.append(yearChip(d));title.append(heading,element('span',d.type,'type'));
    if(d.tags?.length) title.append(datasetTags(d));
    const byImageCount = order.value === 'desc' || order.value === 'asc';
    const size = element('span', byImageCount ? countText(d) : d.size, 'size');
    size.append(element('small', byImageCount ? 'images' : d.unit));
    if (byImageCount) size.title = d.countNote;
    row.append(title,element('span',d.use,'use'),size,element('span','+','plus'));
    row.onclick=()=>detail(d);list.append(row);
  }
  if(!rows.length){const box=element('div',null,'empty'),clear=element('button','Clear filters');clear.onclick=()=>{search.value='';filter.value='';render();search.focus()};box.append(element('p','No datasets match this search.'),clear);list.append(box)}
}
el('method').onclick=()=>{show('Selection & review','EDITORIAL METHOD');const a=el('content');block(a,'How we select','This first edition covers established reference cohorts, multi-institution challenges and recent image–text benchmarks. Each entry supports a distinct research question or helps identify reused data. Coverage is curated and will expand.');block(a,'How to read an evaluation','Research use and limitations are editorial judgments based on the linked dataset documentation and publications. Counts refer to the unit and release shown. Overlapping datasets can contain the same patients or images.');block(a,'Publication years','Chips show the online publication year of the dataset paper or preprint, or the release year for a challenge. Undated entries sort last.');block(a,'Access and currency','Access summaries reflect published terms as of 26 November 2026. Follow the linked license evidence for the specific release. A license for annotations or a paper does not necessarily cover its source images. Unverified means the Atlas has not confirmed a license.')};
el('close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
search.oninput=render;filter.onchange=render;render();
