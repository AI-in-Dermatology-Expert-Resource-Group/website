// Verify the static Astro output before deployment.
import {strict as assert} from 'node:assert';
import {readFileSync,statSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {runInNewContext} from 'node:vm';

const root=resolve('dist');
const text=file=>readFileSync(file,'utf8');
const paths=['','learning','learning/general-ai','learning/vision-language','papers','datasets','get-involved',
  'about', 'resources', 'glossary', 'applications', 'learn'];
for (const section of ['learn','applications']) {
  for (const article of readdirSync('src/content/'+section)) {
    if (article.endsWith('.md')) paths.push(section+'/'+article.slice(0,-3));
  }
}
function asset(file,href) {
  const url = new URL(href, 'https://site.test/'+file.slice(root.length+1));
  assert.equal(url.protocol,'https:',href);
  if(url.origin!=='https://site.test')return;
  const path=join(root,url.pathname,/\.[a-z0-9]+$/i.test(url.pathname)?'':'index.html');
  assert(statSync(path).size>0,path);
  if(url.hash && url.hash!=='#vit') assert(text(path).includes('id="'+url.hash.slice(1)+'"'),href);
}
for(const path of paths) {
  const file=join(root,path,'index.html');
  const html=text(file);
  assert.match(html,/nav id="navigation"/);
  assert(html.includes('src="/scripts/storage.js"'));
  assert(html.includes('id="clear-data"'));
  if (path.startsWith('learning/')) {
    assert(html.includes('src="/'+path+'/videos.js"'), path);
    assert(html.includes('src="/learning/topic-video.js"'), path);
    assert(html.includes('href="/learning/topic-video.css"'), path);
    const switcher = html.match(/<div class="path-switch">(.*?)<\/div>/)?.[1];
    const general = path === 'learning/general-ai';
    const other = general ? 'vision-language' : 'general-ai';
    assert(switcher?.includes('<span aria-current="page">'+(general?'General AI':'Vision Language')+'</span>'), path);
    assert(switcher.includes('href="/learning/'+other+'/"'),path);
  }
  assert.doesNotMatch(html,/href="\/tracking\/?"/);
  const ids=Array.from(html.matchAll(/\sid="([^"]+)"/g),m=>m[1]);
  assert.equal(ids.length,new Set(ids).size,file);
  for(const [,href] of html.matchAll(/(?:src|href)="([^"]+)"/g))asset(file,href);
}
const data=(file,key)=>runInNewContext(text(join(root,file))+';'+key,{window:{}});
const previews = Object.values(data('previews.js','previews')).flat();
for(const {src,credit,url} of previews) {
  assert(credit && url && src.startsWith('/previews/'),src);
  assert.equal(new URL(url).protocol, 'https:');
  asset(join(root,'datasets/index.html'),src);
}
const previewFiles = readdirSync(join(root,'previews'),{recursive:true,withFileTypes:true}).filter(d=>d.isFile());
assert.equal(new Set(previews.map(p=>p.src)).size,previewFiles.length,'Unlisted previews');
const graph=data('learning/study-graph-data.js','studyGraphData');
const lessons=data('learning/vision.js','window.visionLessons');
const topics=new Set(graph.groups.flatMap(group=>group.topics));
for(const id of topics)assert(lessons.topics[id],id);
for(const {from,to} of graph.edges)assert(topics.has(from)&&topics.has(to));
const general=data('learning/general-ai/curriculum.js','curriculum').flatMap(row=>row[3]);
function checkVideos(path, ids) {
  const catalog=data('learning/'+path+'/videos.js', path==='general-ai' ? 'generalVideos' : 'visionVideos');
  assert.deepEqual(new Set(Object.keys(catalog)),new Set(ids),path);
  const linked=new Set();
  for (const id of ids) {
    const video=catalog[id];
    assert(video?.title && video.publisher, 'Missing video for '+id);
    assert.match(video.duration, /^[0-9]:[0-5][0-9]$/, id);
    assert.notEqual(video.duration, '0:00', id);
    if (video.file) {
      assert(!video.youtube && Array.isArray(video.transcript) && video.transcript.length>0, id);
      assert(video.transcript.every(s=>s.trim().length>0),id);
      assert.match(video.file, /^videos\/[a-z0-9-]+\.mp4$/,id);
      assert(statSync(join(root,'learning',path,video.file)).size>0,id);
    } else {
      assert.match(video.youtube, /^[a-zA-Z0-9_-]{11}$/, id);
    }
    const src=video.file || video.youtube;
    assert(!linked.has(src), 'Repeated video for '+id);
    linked.add(src);
  }
}
checkVideos('general-ai',general.map(([id])=>id));
checkVideos('vision-language',topics);
assert.doesNotMatch(JSON.stringify(lessons), /youtu(?:be\.com|\.be)\//i,
  'Keep video links in the catalog to avoid duplicate or timestamped recommendations.');
for (const path of ['index.html','learning/index.html']) {
  const html=text(join(root,path));
  for (const [key,total] of [['general-ai',general.length],['vision-language',topics.size]]) {
    assert(html.includes('data-progress="'+key+'">'+total+' topics'),key);
  }
}
assert(text(join(root,'index.html')).includes('Compare '+data('data.js','datasets').length+' dermatology datasets'));
for (const [route,target] of [['hackathons','/get-involved/#hackathons'],['articles','/papers/#articles']]) {
  const file=join(root,route,'index.html');
  assert(text(file).includes('content="0; url='+target+'"'));
  asset(file,target);
}
console.log('Verified',paths.length,'pages, 2 redirects,',previews.length,'credited previews and',general.length+topics.size,'lessons.');
