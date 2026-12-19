import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
for (const [page,key,area] of [['love-line','heart','answer'],['compatibility','shared','duo']]){
 test(page+' links every result to one matching entry and back',()=>{
  const doc=read(page+'/index.html');
  const cards=[...doc.matchAll(/<details class="lookup" id="([^"]+)"><summary>(\d+) · ([\s\S]+?)<\/details>/g)];
  assert.equal(cards.length,20);
  cards.forEach(([,id,label,body],i)=>{
   assert.equal(id,key+'-'+(i+3));
   assert.equal(Number(label),i+3);
   assert.ok(body.includes('data-return="'+area+'"'));
  });
 });
}
test('English center and tail walkthrough matches the sample',()=>{
 const doc=read('how-to-read/index.html');
 const {p,tail}=vm.runInNewContext(read('core.js')+";chart('1994-07-29')",{document:{getElementById:()=>null}});
 assert.equal(p.E,10);
 assert.equal(tail.join(','),'15,20,5');
 for(const [n,step] of [[p.E,2],...tail.map(i=>[i,3])]){
  assert.ok(doc.includes('href="#arcana-'+n+'"'));
  assert.ok(doc.split('id="arcana-'+n+'"')[1].split('</details>')[0].includes('href="#read-'+step+'"'));
 }
});
