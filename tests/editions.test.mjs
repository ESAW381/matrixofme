import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {routes} from '../i18n/routes.mjs';
import {matrixView} from '../i18n/matrix-view.mjs';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
const math=runInNewContext(read('core.js')+';({chart,reduce})',{document:{getElementById:()=>null}});
for(const lang of ['it','pl','fr','ru','de','tr'])test(lang+' personal, guide and comparison',()=>{
 const paths=['/','/how-to-read/','/compatibility/'].map(k=>routes.switchTo(k,lang));
 for(const path of paths){
  const doc=read(path.slice(1)+'index.html');
  assert.ok(doc.includes('<html lang="'+lang+'">'));
  assert.equal(Object.keys(routes.alternates(path)).length,9);
  for(const [l,u] of Object.entries(routes.alternates(path))){
   assert.ok(doc.includes('hreflang="'+l+'" href="https://matrixofme.com'+u+'"'));
   assert.equal(routes.switchTo(path+'?dob=example#x',l),u);
  }
 }
 const guide=read(paths[1].slice(1)+'index.html');
 assert.equal(guide.match(/<details id="a\d+"/g).length,22);
 const data=read('i18n/editions/'+lang+'.txt').trim().split(/\r?\n/).map(line=>line.split('|'));
 const view=matrixView(data,paths[1]);
 const a=math.chart('1994-07-29'),b=math.chart('2000-02-29');
 assert.ok(view.lines(b).includes('18 → 5 → 5'));
 assert.ok(view.lines(b).includes('5 → 10 → 5'));
 assert.ok(view.personal(a).includes('11 + 7 + 5 + 5 = 28 → 10'));
 const table=view.pair(a,b,math.reduce);
 assert.equal(table.match(/scope="row"/g).length,8);
 assert.equal(table.match(/<li>/g).length,8);
 const reversed=view.pair(b,a,math.reduce);
 const results=html=>[...html.matchAll(/#a(\d+)"/g)].map(m=>m[1]);
 assert.deepEqual(results(table),results(reversed));
 assert.match(table,/18 \+ 10 = 28 → 10/);
 assert.doesNotMatch(table,/undefined|NaN/);
});
test('worked examples match chart centers and distinguish the two Moon positions',()=>{
 const a=math.chart('1994-07-29'),b=math.chart('2000-02-29');
 for(const lang of ['it','pl','fr','ru','de','tr']){
  const doc=read(routes.switchTo('/compatibility/',lang).slice(1)+'index.html');
  const data=JSON.parse(doc.split('id="edition">')[1].split('</script>')[0]);
  const view=matrixView(data,'/');
  assert.ok(view.centerExample(a,b,math.reduce).startsWith('10 + 3 = 13 · '));
  assert.ok(doc.includes('<strong>'+view.centerExample(a,b,math.reduce)+'</strong>'));
  assert.equal(new Set(data[16]).size,2);
  for(const prompt of data[16])assert.ok(view.lines(a).includes(prompt));
  const pair=view.pair(a,b,math.reduce);
  assert.equal(pair.split(data[11][7]).length,2);
 }
});
