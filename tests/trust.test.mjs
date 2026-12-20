import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {routes} from '../i18n/routes.mjs';
import {publisherFooter} from '../scripts/publisher.mjs';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
test('local checker fixtures agree with seven positions on each public chart',()=>{
 const code=read('contact/check.js');
 const samples=runInNewContext(code.split('const root=')[0]+';samples');
 const chart=runInNewContext(read('core.js')+';chart',{document:{getElementById:()=>null}});
 assert.equal(samples.length,4);
 for(const [date,label,numbers] of samples){
  assert.equal(new Date(date).toLocaleDateString('en-GB',{timeZone:'UTC',dateStyle:'long'}),label);
  const {p}=chart(date);
  assert.deepEqual([...numbers],[p.E,p.D2,p.D1,p.D,p.Love,p.Money,p.X]);
 }
 assert.doesNotMatch(code,/fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document\.cookie|innerHTML/);
 assert.doesNotMatch(read('contact/index.html'),/<form|<input|<textarea|mailto:/);
});
test('publisher, correction and data policies are reachable in every footer',()=>{
 for(const key of routes.roots)for(const [locale,path] of Object.entries(routes.alternates(key))){
  const html=read(path.slice(1)+'index.html');
  const footer=html.split('<footer>')[1].split('</footer>')[0];
  for(const slug of ['about','contact','editorial-policy','method'])
   assert.ok(footer.includes('href="/'+slug+'/"'),path+slug);
  assert.ok(footer.includes('href="'+routes.switchTo('/privacy/',locale)+'"'),path);
  if(locale==='en')continue;
  assert.equal(footer.match(/class="publisherNote"/g)?.length,1,path);
  assert.equal(publisherFooter(html,locale),html,path);
 }
});
test('privacy policies switch between nine languages without carrying form data',()=>{
 const group=routes.alternates('/privacy/');
 assert.equal(Object.keys(group).length,9);
 for(const [locale,path] of Object.entries(group)){
  const html=read(path.slice(1)+'index.html');
  assert.ok(html.includes('<html lang="'+locale+'">'));
  assert.doesNotMatch(html.replace('<script defer src="../ui.js"></script>',''),/<form\b|<input\b|mailto:|<script[^>]*\bsrc=/i);
  for(const [lang,target] of Object.entries(group)){
   assert.equal(routes.switchTo(path+'?sample=1#test',lang),target);
   assert.ok(html.includes('hreflang="'+lang+'" href="https://matrixofme.com'+target+'"'));
  }
  if(locale==='en')continue;
  const body=html.split('<article')[1].split('</article>')[0];
  for(const token of ['Vercel','IP','PDF','WhatsApp','Matrix of Me','/contact/','/method/'])assert.ok(body.includes(token),path+token);
  assert.equal(body.match(/<h2>/g).length,6);
 }
});
