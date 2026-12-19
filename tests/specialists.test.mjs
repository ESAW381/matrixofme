import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {routes} from '../i18n/routes.mjs';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
const page=p=>read(p.slice(1)+'index.html');
test('local number references are reciprocal with no invented English URL',()=>{
 const group={pl:'/pl/znaczenie-liczb/',tr:'/tr/sayilarin-anlamlari/',it:'/it/significato-numeri/',ru:'/ru/znachenie-chisel/',de:'/de/zahlen-bedeutung/',fr:'/fr/signification-nombres/',es:'/es/arcanos/','pt-BR':'/pt-br/arcanos/'};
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
for(const [lang,demo,expected] of [['it','1994-07-29','15-20-5'],['ru','2000-02-29','18-6-15'],['de','1994-07-29','15-20-5'],['fr','1994-07-29','15-20-5'],['es','1992-07-09','21-4-10'],['pt-BR','1994-07-29','15-20-5']]){
 test(lang+' tail demo, local number reference and couple example',()=>{
  const path=routes.switchTo('/karmic-tail-calculator/',lang);
  const html=page(path);
  const config=JSON.parse(html.match(/id="prompts">([^<]*)<\/script>/)[1]);
  assert.equal(config.demo,demo);
  assert.equal(config.url,routes.switchTo('/pl/znaczenie-liczb/',lang));
  assert.equal(config.prompts.length,22);
  assert.equal(html.match(/<button type="button" disabled>\d+/g).length,26);
  const chart=runInNewContext(read('core.js')+';chart',{document:{getElementById:()=>null}});
  assert.equal(chart(demo).tail.join('-'),expected);
  assert.ok(html.includes(expected));
  assert.match(page(routes.switchTo('/compatibility/',lang)),/7 (?:\+|e) 18/);
  assert.doesNotMatch(html,/undefined|Ogon karmiczny/);
 });
}
for(const [locale,slug] of [['es','es'],['pt-BR','pt-br']]){
 test(locale+' reading guides link all numbered examples and omit date field names and preset values',()=>{
  const guide=page(routes.switchTo('/how-to-read/',locale));
  const lookup=routes.switchTo('/pl/znaczenie-liczb/',locale);
  const tail=routes.switchTo('/karmic-tail-calculator/',locale);
  assert.equal(lookup,'/'+slug+'/arcanos/');
  for(let n=1;n<=22;n++)assert.ok(guide.includes('href="'+lookup+'#a'+n+'"'));
  for(const key of ['/','/how-to-read/','/compatibility/']){
   const html=page(routes.switchTo(key,locale));
   assert.ok(html.includes('href="'+tail+'"'));
   assert.ok(html.includes('href="'+lookup+'"'));
  }
  assert.doesNotMatch(page(tail),/<input[^>]*(?:name=|value=)/);
 });
}
