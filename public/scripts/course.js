(() => {
  const vision = !!window.visionLessons;
  const course = vision ? 'vision-language' : 'general-ai';
  const progressKey = ergStorage.course(course);
  const panel = document.getElementById('lesson');
  const otherPath = document.querySelector('.path-switch a[data-path]');
  const positionKey = ergStorage.position;
  // Only the switcher resumes a topic. Links from the library and shared
  // lesson URLs keep their usual behavior, even if storage is unavailable.
  function updateSwitch() {
    if (!otherPath) return;
    try {
      otherPath.hash = sessionStorage.getItem(positionKey(otherPath.dataset.path)) || '';
    } catch {}
  }
  updateSwitch();
  window.addEventListener('pageshow', updateSwitch);
  const topics = new Map();
  const edges = [];
  const groups = [];
  if (vision) {
    const {topics:lessons,sources} = window.visionLessons;
    const edits = {
      skin:'SkinCAP pairs images with captions. DermLIP was evaluated on SkinCAP by retrieving images from text and text from images.',
      model:'DermLIP learns to match images and text from Derm1M using a contrastive objective. Its authors tested several combinations of image and text encoders.',
      sup:'Supervised learning pairs examples with targets. In a linear probe, labeled images teach a classifier to interpret the features of a frozen encoder.'
    };
    const palette=['#266750','#82542b','#424f7c','#954329','#53476e','#7e3958'];
    studyGraphData.groups.filter(group=>group.topics.length).forEach((group,index)=>{
      groups.push({...group,color:palette[index]});
      for (const id of group.topics) {
        const [title,,summary,refs,,extras=[]]=lessons[id];
        const resources=[...refs.map(r=>sources[r]),...extras];
        topics.set(id,{group,title,summary:edits[id] || summary,resources});
      }
    });
    edges.push(...studyGraphData.edges);
  } else {
    for (const [id,name,color,rows] of curriculum) {
      const group={id,name,color,topics:rows.map(row=>row[0]),anchor:rows[0][0]};
      groups.push(group);
      for (const [to,title,parents,summary,example] of rows) {
        topics.set(to,{group,title,summary,example});
        parents.split(' ').filter(Boolean).forEach((from,i)=>edges.push({
          from,to,kind:i?'related':'hierarchy',label:i?'also informs':'helps explain',directed:true
        }));
      }
    }
  }
  const ids=Array.from(topics.keys());
  const nameFor=id=>topics.get(id).title;
  const learned=new Set();
  let persistent=true;
  function loadLearned() {
    learned.clear();
    try {
      for(const id of ergStorage.read(progressKey)) if(topics.has(id)) learned.add(id);
    } catch {persistent=false}
  }
  loadLearned();

  function progress(){
    const bar=document.querySelector('progress');
    bar.max=topics.size;
    bar.value=learned.size;
    document.getElementById('progress').textContent=learned.size+' of '+topics.size+' learned · '+(persistent?'Saved in this browser':'Session only');
  }
  function add(tag,copy,parent=panel){
    const el=document.createElement(tag);
    if (copy) el.textContent=copy;
    parent.append(el);
    return el;
  }
  function reset(label,focus){
    panel.replaceChildren();
    panel.scrollTop=0;
    const top=add('p',label);
    top.className='mono';
    if(focus){
      top.tabIndex=-1;
      top.focus({preventScroll:true});
      if(matchMedia('(max-width:840px)').matches) panel.scrollIntoView({block:'start'});
    }
  }
  function jump(id,label,parent=panel){
    const b=add('button',label,parent);
    b.onclick=()=>show(id);
    if(parent===panel)b.className='jump';
  }
  function links(label,items,field){
    if(!items.length)return;
    add('h3',label);
    for(const edge of items) jump(edge[field],nameFor(edge[field]));
  }
  function connect(edge) {
    reset('Connection',true);
    add('h2',nameFor(edge.from)+' → '+nameFor(edge.to));
    if(edge.detail) add('p',edge.detail);
    else {
      add('p',topics.get(edge.from).summary);
      add('h3',nameFor(edge.to));
      add('p',topics.get(edge.to).summary);
    }
    add('h3','Explore these topics');
    for (const id of [edge.from,edge.to]) jump(id,nameFor(id));
  }
  function show(id,zoom=true,focus=zoom){
    const {title,summary,example,resources,group}=topics.get(id);
    const index=ids.indexOf(id);
    if (zoom && focus) {
      try { sessionStorage.setItem(positionKey(course),id); } catch {}
    }
    graph.select(id,zoom);
    reset(group.name+' · '+(index+1)+' / '+topics.size,focus);
    add('h2',title);
    add('p',summary);
    if (example) {
      add('h3','In practice');
      add('p',example);
    }
    panel.append(createTopicVideo(vision ? visionVideos[id] : generalVideos[id]));
    const label=add('label');
    const check=add('input',null,label);
    check.type='checkbox';
    check.checked=learned.has(id);
    label.append('Mark as learned');
    check.dataset.topic = id;
    check.onchange=()=>{
      const checked = check.checked;
      if(checked)learned.add(id);
      else learned.delete(id);
      try {ergStorage.write(progressKey,learned)}
      catch {persistent=false}
      progress();
      graph.refreshProgress();
    };
    const actions=add('div');
    actions.className='step-actions';
    if(index)jump(ids[index-1],'← Previous',actions);
    else add('span','',actions);
    const last=index===ids.length-1;
    jump(last ? (ids.find(i=>!learned.has(i)&&i!==id)||ids[0]) : ids[index+1],last?'Review →':'Next →',actions);
    links(vision?'Linked from':'Builds on',edges.filter(e=>e.to===id),'from');
    links(vision?'Connects to':'Leads to',edges.filter(e=>e.from===id),'to');
    if (resources?.length) {
      add('h3','Further study');
      const seen=new Set();
      for (const [text,url] of resources) {
        if(!url || seen.has(url))continue;
        seen.add(url);
        add('a',text+' ↗').href=url;
      }
    }
    // Keep links shareable without filling browser history for every step.
    if(zoom && location.protocol!=='file:') history.replaceState(null,'','#'+id);
  }
  const graph=createStudyGraph({
    container:document.getElementById('study-graph'),data:{groups,edges},nameFor,
    statusFor:id=>learned.has(id)?'read':'pending',onTopic:show,onEdge:connect
  });
  progress();
  const refreshProgress = ()=>{
    if (persistent) loadLearned();
    progress();
    graph.refreshProgress();
    const check = panel.querySelector('input[data-topic]');
    if (check) check.checked = learned.has(check.dataset.topic);
  };
  window.addEventListener('storage',refreshProgress);
  window.addEventListener('pageshow',refreshProgress);
  const start=location.hash.slice(1);
  if(topics.has(start)) show(start,true,false);
  else show(ids.find(id=>!learned.has(id))||ids[0],false);
  window.addEventListener('hashchange',()=>{
    const next=location.hash.slice(1);
    if(topics.has(next)) show(next);
  });
})();
