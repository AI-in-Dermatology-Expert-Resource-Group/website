/* D3 supplies the camera. Topic positions stay fixed while the reader explores. */
function createStudyGraph({container, data, nameFor, statusFor, onTopic, onEdge}) {
  const groups = data.groups.filter(group => group.topics.length);
  const byId = new Map();

  const host = d3.select(container).classed('study-graph', true);
  host.selectAll('*').remove();
  const toolbar = host.append('div').attr('class', 'sg-toolbar');
  const menuLabel = toolbar.append('label').attr('class', 'sg-topic-label');
  menuLabel.append('span').text('Find a topic');
  const menu = menuLabel.append('select').attr('class', 'sg-topic-menu');
  menu.append('option').attr('value', '').text('Choose a topic');
  for (const group of groups) {
    const options = menu.append('optgroup').attr('label', group.name);
    for (const id of group.topics) options.append('option').attr('value', id).text(nameFor(id));
  }
  menu.on('change', () => { if (menu.property('value')) onTopic(menu.property('value')); });

  const controls = toolbar.append('div').attr('class', 'sg-controls');
  function control(label, text, action) {
    return controls.append('button').attr('type', 'button').attr('aria-label', label)
      .attr('title', label).text(text).on('click', action);
  }
  const minus = control('Zoom out', '−', () => scaleBy(1 / 1.4));
  const zoomLevel = controls.append('output').attr('class', 'sg-zoom-level').attr('aria-label', 'Zoom level');
  const plus = control('Zoom in', '+', () => scaleBy(1.4));
  control('Show full map', 'Full map', overview);

  const svg = host.append('svg').attr('class', 'sg-sky').attr('aria-label', 'Learning constellation, ordered from higher to lower levels');
  const imageSize = 38;
  const imageClip = 'sg-topic-image-clip';
  svg.append('defs').append('clipPath').attr('id',imageClip).append('rect')
    .attr('x',-imageSize/2).attr('y',-imageSize/2).attr('width',imageSize).attr('height',imageSize).attr('rx',7);
  const world = svg.append('g');
  const bands = world.append('g').attr('aria-hidden','true');
  const rays = world.append('g');
  const nodes = world.append('g');
  const captions = world.append('g');
  const progressSlice = d3.arc().innerRadius(0).outerRadius(14).startAngle(0);
  const clusters = world.append('g').attr('class', 'sg-clusters');
  const families = [
    {label:'Attention mechanisms', ids:['multi','masked']},
    {label:'BERT encoders', ids:['bert','pmb256']}
  ];
  const measure = document.createElement('canvas').getContext('2d');
  measure.font = '550 14px system-ui';
  const metrics = new Map();
  const positions = new Map();
  function labelMetrics(label) {
    if (!metrics.has(label)) {
      const parts = lines(label,18);
      const width = Math.ceil(Math.max(...parts.map(line => measure.measureText(line).width))) + 5;
      metrics.set(label,{parts,width,height:parts.length * 16});
    }
    return metrics.get(label);
  }
  const foot = host.append('div').attr('class', 'sg-foot');
  const legend = foot.append('div').attr('class', 'sg-legend');
  legend.append('span').attr('class','sg-learned-key').text('Learned');
  legend.append('span').attr('class','sg-pending-key').text('Still to learn');
  legend.append('span').attr('class', 'sg-solid-key').text('Builds into');
  legend.append('span').attr('class', 'sg-dotted-key').text('Cross-link');
  const defaultHint = 'Select a numbered cluster to zoom in.';
  const hint = foot.append('p').attr('class', 'sg-hint').text(defaultHint);
  let width, height, fitScale, bounds, selected = null, selectedEdge = null;
  let geometry = [];
  let view = d3.zoomIdentity;
  const camera = d3.zoom().on('zoom', event => {
    view = event.transform;
    world.attr('transform', view);
    const ratio = view.k / fitScale;
    zoomLevel.text(Math.round(ratio * 100) + '%');
    minus.property('disabled', ratio <= 1.001);
    plus.property('disabled', view.k >= camera.scaleExtent()[1] - .001);
    svg.classed('sg-detail', ratio >= 1.25);
    world.style('--sg-caption-size', 14/view.k + 'px');
    updateLabels();
  });
  svg.call(camera).on('dblclick.zoom', null);

  function lines(label, limit, maxLines = 3) {
    const result = [''];
    for (const word of label.split(/\s+/)) {
      const i = result.length - 1;
      if (result[i] && result[i].length + word.length >= limit && result.length < maxLines) result.push(word);
      else result[i] += (result[i] ? ' ' : '') + word;
    }
    return result;
  }
  function textLines(label, parts) {
    label.selectAll('tspan').data(parts).join('tspan')
      .attr('x', 0).attr('dy', (_, index) => index ? '1.12em' : '0').text(part => part);
  }
  function keyboardActivate(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.currentTarget.dispatchEvent(new MouseEvent('click', {bubbles:true}));
    }
  }
  function moveTo(x, y, k, animate = true) {
    const t = d3.zoomIdentity.translate(width / 2, height / 2).scale(k).translate(-x,-y);
    svg.interrupt();
    const move = animate && !matchMedia('(prefers-reduced-motion: reduce)').matches
      ? svg.transition().duration(420) : svg;
    const viewport = [[0,0],[width,height]];
    move.call(camera.transform,camera.constrain()(t,viewport,camera.translateExtent()));
  }
  function scaleBy(factor) {
    svg.interrupt();
    svg.call(camera.scaleBy, factor);
  }
  function overview(animate = true) {
    if (bounds) moveTo(bounds.w / 2, bounds.h / 2, fitScale, animate);
  }
  function mark() {
    nodes.selectAll('.sg-node')
      .attr('aria-pressed', node => String(node.id === selected && !selectedEdge))
      .classed('sg-neighbor', node => !!selectedEdge && (node.id === selectedEdge.from || node.id === selectedEdge.to));
    rays.selectAll('.sg-edge')
      .attr('aria-pressed', edge => String(edge === selectedEdge))
      .classed('sg-incident', edge => !selectedEdge && (edge.from === selected || edge.to === selected));
  }
  function select(id, zoom = true) {
    const node = byId.get(id);
    if (!node) return;
    selected = id;
    selectedEdge = null;
    menu.property('value', id);
    mark();
    if (zoom) moveTo(node.x, node.y, Math.min(camera.scaleExtent()[1], Math.max(1.8, fitScale * 2.1, view.k)));
  }
  function selectEdge(edge, zoom = false) {
    selectedEdge = edge;
    menu.property('value', '');
    mark();
    hint.text(describeEdge(edge));
    if (zoom) {
      const a = byId.get(edge.from), b = byId.get(edge.to);
      const k = Math.max(fitScale, Math.min(1.4, width/(Math.abs(a.x-b.x)+175), height/(Math.abs(a.y-b.y)+120)));
      moveTo((a.x+b.x)/2,(a.y+b.y)/2,k);
    }
  }
  function describeEdge(edge) {
    return nameFor(edge.from)+' '+edge.label+' '+nameFor(edge.to);
  }
  function drawEdges() {
    const elements = rays.selectAll('.sg-edge').data(data.edges).join(enter => {
      const g = enter.append('g').attr('class','sg-edge').attr('role','button').attr('tabindex',0);
      g.append('path').attr('class','sg-ray');
      g.append('path').attr('class','sg-arrow').attr('d','M -4,-3 L 1,0 L -4,3');
      g.append('path').attr('class','sg-ray-hit');
      return g;
    });
    elements.attr('data-from', e => e.from).attr('data-to', e => e.to)
      .attr('data-kind', e => e.kind).attr('aria-label', describeEdge)
      .on('mouseenter focus', (_, edge) => hint.text(describeEdge(edge)))
      .on('mouseleave blur', () => hint.text(defaultHint))
      .on('click', (_, edge) => {
        selectEdge(edge);
        onEdge(edge);
      }).on('keydown', keyboardActivate);
  }
  function positionEdges() {
    // A cluster represents a set of topics. Draw one connection per pair of sets.
    const seen=new Set();
    rays.selectAll('.sg-edge').each(function(edge) {
      const a = positions.get(edge.from), b = positions.get(edge.to);
      const pair=a.members[0].id+'-'+b.members[0].id;
      const hidden=a===b || seen.has(pair);
      d3.select(this).attr('display',hidden?'none':null);
      if (hidden) return;
      seen.add(pair);
      const dx = b.x-a.x, dy = b.y-a.y;
      const length = Math.hypot(dx,dy) || 1;
      const curve = Math.min(42, length * .10);
      const cx = (a.x+b.x)/2 - dy/length * curve, cy = (a.y+b.y)/2 + dx/length * curve;
      d3.select(this).selectAll('.sg-ray,.sg-ray-hit').attr('d', 'M'+a.x+','+a.y+' Q'+cx+','+cy+' '+b.x+','+b.y);
      // Use the curve tangent so the direction cue follows the line at every zoom.
      const t = .63, u = 1-t;
      const x = u*u*a.x + 2*u*t*cx + t*t*b.x;
      const y = u*u*a.y + 2*u*t*cy + t*t*b.y;
      const angle = Math.atan2(u*(cy-a.y)+t*(b.y-cy), u*(cx-a.x)+t*(b.x-cx))*180/Math.PI;
      d3.select(this).select('.sg-arrow').attr('display',edge.directed===false?'none':null)
        .attr('transform','translate('+x+','+y+') rotate('+angle+')');
    });
  }
  function drawNodes() {
    const elements = nodes.selectAll('.sg-node').data([...byId.values()], n => n.id).join(enter => {
      const g = enter.append('g').attr('class','sg-node').attr('role','button').attr('tabindex',0);
      g.append('circle').attr('class','sg-hit').attr('r',19);
      g.append('circle').attr('class','sg-halo').attr('r',11);
      g.append('circle').attr('class','sg-core');
      const illustrated=g.filter(n=>n.image);
      illustrated.append('image').attr('class','sg-artwork')
        .attr('x',-imageSize/2).attr('y',-imageSize/2).attr('width',imageSize).attr('height',imageSize)
        .attr('preserveAspectRatio','xMidYMid slice').attr('clip-path','url(#'+imageClip+')')
        .on('load',function(){d3.select(this.parentNode).classed('sg-imaged',true);})
        .on('error',function(){d3.select(this.parentNode).classed('sg-imaged',false);})
        .attr('href',n=>n.image);
      illustrated.append('rect').attr('class','sg-image-outline')
        .attr('x',-imageSize/2).attr('y',-imageSize/2).attr('width',imageSize).attr('height',imageSize).attr('rx',7);
      g.append('text').attr('class','sg-label').attr('text-anchor','middle').attr('y',20);
      g.append('text').attr('class','sg-review').attr('x',10).attr('y',-8);
      return g;
    });
    elements.attr('data-topic', n=>n.id).attr('transform',n=>'translate('+n.x+','+n.y+')')
      .attr('data-learned', n=>n.status==='read').classed('sg-anchor', n=>n.anchor)
      .classed('sg-secondary', n=>n.secondary)
      .attr('aria-label', n=>nameFor(n.id)+(n.status==='read'?', learned':', still to learn'))
      .on('mouseenter focus', (_,n)=>hint.text(nameFor(n.id)))
      .on('mouseleave blur', ()=>hint.text(defaultHint))
      .on('click', (_,n)=>onTopic(n.id)).on('keydown', keyboardActivate);
    elements.select('.sg-core').attr('r',n=>n.anchor?6.8:4.8);
    elements.select('.sg-label').each(function(n){textLines(d3.select(this),lines(nameFor(n.id),18));});
    elements.select('.sg-review').attr('fill',n=>n.status==='read'?'#a3d7b5':'#e4aaa6')
      .text(n=>n.status==='read'?'✓':n.status==='pending'?'○':'');
  }
  function marker(members, compactIndex) {
    const group = members[0].group;
    let x = d3.mean(members,n => n.x), y = d3.mean(members,n => n.y);
    if (compactIndex!==undefined) {
      const band = geometry[compactIndex];
      x = bounds.w * (compactIndex%2 ? .61 : .77);
      y = band.top + band.height * .33;
    }
    const px = view.applyX(x), py = view.applyY(y);
    const single = members.length === 1;
    const family = families.find(f => members.every(n => f.ids.includes(n.id)));
    const label = compactIndex!==undefined ? nameFor(group.anchor) :
      single ? nameFor(members[0].id) : family?.label || nameFor(members[0].id);
    const m = labelMetrics(label);
    const radius = single ? (members[0].image ? imageSize/2+2 : 11) : 14;
    const inFrame = px >= 0 && px <= width && py >= 0 && py <= height;
    const lx = inFrame ? Math.min(width-m.width/2-2,Math.max(m.width/2+2,px)) : px;
    const above = inFrame && py+radius+5+m.height > height;
    const top = above ? py-radius-5-m.height : py+radius+5;
    return {members,group,x,y,label,m,dx:lx-px,baseline:top-py+13,inFrame,
      left:Math.min(px-radius,lx-m.width/2)-4,right:Math.max(px+radius,lx+m.width/2)+4,
      top:Math.min(py-radius,top)-3,bottom:Math.max(py+radius,top+m.height)+3};
  }
  function updateLabels() {
    // Compare footprints in CSS pixels so zooming never shrinks the type.
    const singles = [...byId.values()].map(n => marker([n]));
    const compact=width<530 && view.k/fitScale<1.12;
    const visible = compact
      ? geometry.map(({group},index)=>marker(group.topics.map(id=>byId.get(id)),index))
      : singles.filter(n => n.inFrame);
    while (!compact) {
      let pair = null, nearest = Infinity;
      for (let i=0;i<visible.length;i++) for (let j=i+1;j<visible.length;j++) {
        const a=visible[i], b=visible[j];
        if (a.group!==b.group || a.left>=b.right || a.right<=b.left || a.top>=b.bottom || a.bottom<=b.top) continue;
        const distance = Math.hypot(a.x-b.x,a.y-b.y);
        if (distance<nearest) {nearest=distance; pair=[i,j];}
      }
      if (!pair) break;
      const [i,j] = pair;
      const merged = marker([...visible[i].members,...visible[j].members]);
      visible.splice(j,1);
      visible[i]=merged;
    }
    positions.clear();
    for (const item of singles) positions.set(item.members[0].id,item);
    for (const item of visible) for (const n of item.members) positions.set(n.id,item);
    nodes.selectAll('.sg-node').each(function(n) {
      const item=positions.get(n.id);
      const el=d3.select(this).attr('display',item.members.length===1 && item.inFrame ? null : 'none');
      if (!item.inFrame || item.members.length!==1) return;
      el.attr('transform','translate('+n.x+','+n.y+') scale('+1/view.k+')');
      el.select('.sg-label').attr('transform','translate('+item.dx+',0)').attr('y',item.baseline);
    });
    const badges=clusters.selectAll('.sg-cluster').data(visible.filter(item=>item.members.length>1),
      item=>item.members.map(n=>n.id).join('-')).join(enter=>{
      const el=enter.append('g').attr('class','sg-cluster').attr('role','button').attr('tabindex',0);
      el.append('circle').attr('r',14);
      el.append('path').attr('class','sg-progress-slice').attr('aria-hidden','true');
      el.append('text').attr('class','sg-count').attr('dy','.35em');
      el.append('text').attr('class','sg-cluster-label');
      return el;
    });
    badges.attr('transform',item=>'translate('+item.x+','+item.y+') scale('+1/view.k+')')
      .attr('data-learned',item=>item.members.every(n=>n.status==='read'))
      .attr('aria-label',item=>'Zoom into '+item.label+', '+item.members.length+' topics, '+item.members.filter(n=>n.status==='read').length+' learned')
      .on('click',function(_,item) {
        if (document.activeElement===this) plus.node().focus({preventScroll:true});
        const n=item.members[0];
        moveTo(n.x,n.y,Math.min(camera.scaleExtent()[1],Math.max(1.45,view.k*1.85)));
      }).on('keydown',keyboardActivate);
    badges.select('.sg-progress-slice').attr('d',item=>{
      const learned = item.members.filter(node=>node.status==='read').length;
      if (!learned || learned===item.members.length) return null;
      return progressSlice.endAngle(2*Math.PI*learned/item.members.length)();
    });
    badges.select('.sg-count').text(item=>item.members.length);
    badges.select('.sg-cluster-label').each(function(item) {
      textLines(d3.select(this).attr('transform','translate('+item.dx+',0)').attr('y',item.baseline),item.m.parts);
    });
    captions.selectAll('.sg-tier').attr('transform',band =>
      'translate(29,'+(band.top+33)+') scale('+1/view.k+')');
    positionEdges();
  }
  function layout() {
    const rect = svg.node().getBoundingClientRect();
    if (!rect.width || !rect.height || (rect.width===width && rect.height===height)) return;
    width = rect.width; height = rect.height;
    // Levels read down the map. A larger curriculum adds rows within its level.
    const columns = Math.max(4, Math.min(8, Math.floor(width / 85)));
    const rowHeight = 82;
    let top = 0;
    geometry = [...groups].reverse().map(group => {
      const rows = width<530 ? 4 : Math.ceil(group.topics.length / columns);
      const height = 64 + rows * rowHeight;
      const band = {group, top, height};
      top += height + 8;
      return band;
    });
    const worldHeight = top - 8;
    bounds = {w: Math.max(columns * 125, worldHeight * width / height), h: worldHeight};
    fitScale = Math.min((width-14)/bounds.w,(height-26)/bounds.h);
    const gutter = Math.min(bounds.w*.43,130/fitScale);
    byId.clear();
    for (const band of geometry) {
      const {group} = band;
      const anchor = group.anchor || group.topics[0];
      group.topics.forEach((id,i) => {
        const row = Math.floor(i / columns);
        const nInRow = Math.min(columns,group.topics.length - row * columns);
        const region = bounds.w - gutter - 28;
        const x = gutter + region * (i % columns + .5) / nInRow;
        const y = band.top + 64 + row * rowHeight + ((i % columns) % 2) * 10;
        // Give each level a few entry points even before readers zoom in.
        const lastInRow = i % columns === nInRow-1;
        const secondary = lastInRow && nInRow >= 2 && (width >= 560 || row === 0);
        byId.set(id,{id,x,y,group,image:data.images?.[id],color:group.color,anchor:id===anchor,secondary,status:statusFor(id)});
      });
    }

    const lanes = bands.selectAll('g').data(geometry).join(enter => {
      const lane = enter.append('g');
      lane.append('rect').attr('class','sg-band');
      lane.append('path').attr('class','sg-band-rule');
      return lane;
    });
    lanes.select('rect').attr('x',2).attr('y',d=>d.top).attr('width',bounds.w-4)
      .attr('height',d=>d.height).attr('rx',12).attr('fill',d=>d.group.color);
    lanes.select('path').attr('d',d=>'M 12 '+(d.top+12)+' v '+(d.height-24))
      .attr('stroke',d=>d.group.color);

    drawEdges();
    drawNodes();
    const tiers = captions.selectAll('.sg-tier').data(geometry).join(enter => {
      const tier = enter.append('g').attr('class','sg-tier').attr('role','button').attr('tabindex',0);
      tier.append('rect').attr('x',-3).attr('y',-15).attr('width',112).attr('height',48).attr('fill','transparent');
      tier.append('text').attr('class','sg-group-name');
      tier.append('use').attr('y',5).attr('width',27).attr('height',27);
      return tier;
    });
    tiers.style('color',d=>d.group.color)
      .attr('aria-label',d=>d.group.name+' · Explore '+nameFor(d.group.anchor))
      .on('click',(_,d)=>onTopic(d.group.anchor)).on('keydown',keyboardActivate);
    tiers.select('text').attr('fill','currentColor').style('font-size',width<530?'13px':'14px')
      .each(function(d){textLines(d3.select(this),d.group.name.split(' '));});
    tiers.select('use').attr('y',d=>d.group.name.includes(' ')?20:5);
    tiers.select('use').attr('href',d=>'#level-'+d.group.id);
    mark();
    camera.extent([[0,0],[width,height]])
      .scaleExtent([fitScale,Math.max(2.4,fitScale*6)])
      .translateExtent([[0,0],[bounds.w,bounds.h]])
      .interpolate(d3.interpolateArray);
    overview(false);
  }
  layout();
  new ResizeObserver(layout).observe(svg.node());
  return {select, selectEdge, overview, refreshProgress() {
    for (const n of byId.values()) n.status=statusFor(n.id);
    drawNodes();
    mark();
    updateLabels();
  }};
}
