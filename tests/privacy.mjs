// Guard the release contents, including files a navigation test wouldn't see.
import assert from 'node:assert/strict';
import {readdirSync, readFileSync, lstatSync} from 'node:fs';
import {join, extname} from 'node:path';
import {runInNewContext} from 'node:vm';
import {optimize} from 'svgo';

const read = file => readFileSync(join('dist', file));
const headers = read('_headers').toString();
for (const policy of ["default-src 'none'", "script-src 'self'", "style-src 'self'",
  "frame-ancestors 'none'", "form-action 'none'", "connect-src 'none'",
  'X-Content-Type-Options: nosniff', 'Referrer-Policy: no-referrer']) {
  assert(headers.includes(policy), 'Missing security policy: '+policy);
}
assert.doesNotMatch(headers, /unsafe-inline|unsafe-eval/);

const available = readdirSync('dist', {recursive:true});
const formats = new Set(['.css','.js','.svg','.woff2','.txt','.html','.mp4','.webp','.png','.jpg','.xml']);
const sensitive = /(?:\.chatgpt\.site|appgprj_|__Host-|\/Users\/|[?&#]enroll=|-----BEGIN (?:\w+ )?PRIVATE KEY-----|[a-z\d._+-]+@(?:gmail|icloud|outlook|yahoo)\.com)/i;
for (const file of available) {
  const stat = lstatSync(join('dist',file));
  assert(!stat.isSymbolicLink(),file);
  assert.doesNotMatch(file, /(^|\/)(?:\.|(?:api|admin|training)(?:\/|$)|tracking|profile-navigation|worker\/|drizzle\/|research\/)/i);
  if (stat.isDirectory()) continue;
  const type = extname(file);
  assert(formats.has(type) || file === '_headers' || file.endsWith('LICENSE'), 'Review unrecognized file: '+file);
  const bytes = read(file);
  assert(!sensitive.test(bytes.toString('latin1')), 'Review sensitive reference in '+file);
  if (type === '.jpg' || type === '.png' || type === '.webp') {
    // Keep credits and color profiles. Reject camera records, edit histories and device identifiers.
    const raw = bytes.toString('latin1');
    assert(!/(?:Exif\x00\x00|eXIf|GPSLatitude|GPSLongitude|RawFileName|SerialNumber|DateTimeOriginal|xmp:CreateDate|photoshop:DateCreated)/i.test(raw), 'Check metadata in '+file);
  }
  if (type === '.html' || type === '.svg') {
    const text=bytes.toString();
    assert.doesNotMatch(text, /<form\b|<iframe\b|<object\b|<embed\b|<style\b|\son\w+\s*=|\sstyle=|data-profile|javascript:/i, file);
    for (const [,src] of text.matchAll(/\ssrc="([^"]+)"/g)) {
      assert.match(src,/^\/(?!\/)/,file);
    }
    for (const [tag] of text.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)) {
      assert.match(tag,/^<script defer src="\/(?!\/)[^"]+\.js"><\/script>$/,file);
    }
    if (type === '.svg') {
      assert(!text.includes('<script'),file);
      assert(optimize(text).data.includes('<svg'),file);
    }
  }
  if (type === '.js' && !file.endsWith('.min.js')) {
    const code=bytes.toString();
    assert.doesNotMatch(code, /document\.cookie|XMLHttpRequest|sendBeacon|WebSocket|["'\x60]\/api\/|\/tracking\/|\/admin\/|\.setRequestHeader\(/,file);
    assert.doesNotMatch(code, /\bfetch\s*\(/,file);
  }
}

// Clearing the learning site must never wipe another application's storage.
const mockStore = () => {
  const values=new Map([['unrelated','keep']]);
  return {
    getItem:key=>values.get(key) ?? null,
    setItem:(key,value)=>values.set(key,value),
    removeItem:key=>values.delete(key),
    keys:()=>[...values.keys()],
  };
};
const localStorage=mockStore(), sessionStorage=mockStore();
const data=runInNewContext(read('scripts/storage.js').toString()+'\nergStorage',
  {localStorage, sessionStorage, document:{getElementById:()=>({})}});
for (const course of ['general-ai','vision-language']) {
  data.write(data.course(course),new Set(['data','model']));
  assert.equal(data.read(data.course(course)).length,2);
  sessionStorage.setItem(data.position(course),'model');
}
data.write(data.papers,['example']);
localStorage.setItem(data.tour,'seen');
data.clear();
assert.deepEqual(localStorage.keys(),['unrelated']);
assert.deepEqual(sessionStorage.keys(),['unrelated']);
console.log('Verified static files, security headers, media metadata rules and browser storage cleanup.');
