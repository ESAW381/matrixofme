import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {positions} from '../scripts/brazil.mjs';
import {routes} from '../i18n/routes.mjs';
const read=p=>readFileSync(p,'utf8');
const {chart}=runInNewContext(read('core.js')+';({chart})',{document:{getElementById:()=>null}});
for(const n of [3,4,5,6,7,8,9,10,12,15,20,21])test('Brazilian Arcano '+n+' calculations, links and language pairing',()=>{
 const path=routes.switchTo('/arcana-'+n+'/','pt-BR');
 const html=read('.'+path+'index.html');
 if(n===20)assert.ok(html.includes('1994 dá 1 + 9 + 9 + 4 = 23 → 5'));
 if(n===21)assert.ok(html.includes('21-4-10'));
 assert.ok(read('pt-br/arcanos/index.html').split('<details id="a'+n+'">')[1].split('</details>')[0].includes('href="'+path+'"'));
 assert.ok(read('arcana-'+n+'/index.html').includes('hreflang="pt-BR" href="https://matrixofme.com'+path+'"'));
 assert.deepEqual(positions[n].map(row=>row[1]),[[15,21].includes(n)?'D2':'E','Love','Money']);
 for(const [date,key,...steps] of positions[n]){
  const c=chart(date);
  assert.equal(c.p[key],n);
  assert.ok(html.includes('datetime="'+date+'"'));
  const equations=(key==='E'?['D','E']:[key]).map(k=>{
    const {inputs,total,value}=c.trace[k];
    return inputs.map(i=>c.p[i]).join(' + ')+' = '+total+(total===value?'':' → '+value);
  });
  assert.deepEqual(steps,equations);
  for(const eq of steps)assert.ok(html.includes(eq));
 }
});
