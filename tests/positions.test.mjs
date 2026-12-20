import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {routes} from '../i18n/routes.mjs';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
const {chart,reduce}=runInNewContext(read('core.js')+';({chart,reduce})',{document:{getElementById:()=>null}});
const centers=new Set(),hearts=new Set();
for(let sum=3;sum<=56;sum++){
 const d=reduce(sum),e=reduce(sum+d),start=reduce(e+d);
 centers.add(e);
 for(let year=1;year<=22;year++){
  if(sum-year<2||sum-year>34)continue;
  hearts.add(reduce(start+reduce(start+reduce(e+year))));
 }
}
for(const [lang,path] of Object.entries(routes.alternates('/pl/znaczenie-liczb/'))){
 test(lang+' all position examples reproduce the selected number',()=>{
  const cards=[...read(path.slice(1)+'index.html').matchAll(/<details id="a(\d+)">([\s\S]*?)<\/details>/g)];
  assert.equal(cards.length,22);
  for(const [,id,html] of cards){
   const n=Number(id);
   const rows=[...html.matchAll(/data-position="(\w+)"><strong>[^<]+<\/strong> · <time datetime="([\d-]+)"/g)];
   assert.deepEqual(rows.map(row=>row[1]),[centers.has(n)?'E':'A',hearts.has(n)?'Love':'B',...(lang==='pl'&&n>2?['Money']:[])]);
   for(const [,key,date] of rows)assert.equal(chart(date).p[key],n);
  }
 });
 const tail=routes.switchTo('/karmic-tail-calculator/',lang);
 if(tail)test(lang+' all code checks match an actual birthday',()=>{
  const checks=[...read(tail.slice(1)+'index.html').matchAll(/data-code="([\d-]+)"><strong>[^<]+<time datetime="([\d-]+)"/g)];
  assert.equal(new Set(checks.map(c=>c[1])).size,26);
  for(const [,code,date] of checks)assert.equal(chart(date).tail.join('-'),code);
 });
}
test('English day and month swaps preserve the center and line values',()=>{
 for(const [day,center,love,money] of [['01',9,'18-10-10','10-20-10'],['02',11,'21-9-6','3-9-6']]){
  for(const date of ['1963-07-'+day,'1963-'+day+'-07']){
   const c=chart(date);
   assert.equal(c.p.E,center);assert.equal(c.love.join('-'),love);assert.equal(c.money.join('-'),money);
  }
 }
});
test('Polish money examples cover exactly the reachable values',()=>{
 const possible=new Set();
 for(let y=1;y<=22;y++)for(let s=2;s<=34;s++){
  const base=reduce(s+y),center=reduce(s+y+base),right=reduce(center+y);
  possible.add(reduce(right+reduce(right+reduce(base+center))));
 }
 const html=read('pl/znaczenie-liczb/index.html');
 const values=[...html.matchAll(/data-position="Money".*?datetime="([0-9-]+)"/g)].map(m=>chart(m[1]).p.Money);
 assert.equal(values.length,20);
 assert.deepEqual(new Set(values),possible);
});
test('Polish reversed tails have different bases and the same center',()=>{
 for(const [date,code] of [['1999-01-07','9-9-18'],['1999-01-16','18-9-9']]){
  const c=chart(date);
  assert.equal(c.p.E,9);
  assert.equal(c.tail.join('-'),code);
 }
 const c=chart('1994-07-29');
 assert.equal(c.love.join(), '15,18,3');
 assert.equal(c.money.join(),c.love.join());
});
