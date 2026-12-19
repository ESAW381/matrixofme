import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {routes} from '../i18n/routes.mjs';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
const page=p=>read(p.slice(1)+'index.html');
test('local number references are reciprocal with no invented English URL',()=>{
 const group={pl:'/pl/znaczenie-liczb/',tr:'/tr/sayilarin-anlamlari/'};
 for(const [locale,path] of Object.entries(group)){
  assert.deepEqual(routes.alternates(path),group);
  const html=page(path);
  assert.doesNotMatch(html,/hreflang="x-default"/);
  for(const [lang,url] of Object.entries(group))assert.ok(html.includes('hreflang="'+lang+'" href="https://matrixofme.com'+url+'"'));
  for(let i=1;i<=22;i++){
   assert.ok(html.includes('<details id="a'+i+'">'));
   assert.ok(page(routes.switchTo('/how-to-read/',locale)).includes('href="'+path+'#a'+i+'"'));
  }
 }
});
test('Polish tail lookup contains the complete set for the current formula',()=>{
 const route=routes.switchTo('/karmic-tail-calculator/','pl');
 const html=page(route);
 const catalog=[...html.matchAll(/<button type="button" disabled>([0-9-]+)<\/button>/g)].map(m=>m[1]);
 const {reduce,lookup}=runInNewContext(read('core.js')+';({reduce,lookup})',{document:{getElementById:()=>null}});
 const possible=new Set();
 for(let sum=3;sum<=22+12+22;sum++){
  const base=reduce(sum),center=reduce(sum+base),start=reduce(center+base);
  possible.add([start,reduce(start+base),base].join('-'));
 }
 assert.deepEqual(new Set(catalog),possible);
 assert.equal(lookup('5-20-15',catalog).alternative,'15-20-5');
 assert.equal(lookup('1 2 3',catalog).matched,false);
});
