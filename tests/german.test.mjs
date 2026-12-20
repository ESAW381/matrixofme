import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {matrixView} from '../i18n/matrix-view.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const html=read('de/lesen/index.html');
const strings=JSON.parse(html.split('id="edition">')[1].split('</script>')[0]);
const chart=runInNewContext(read('core.js')+';chart',{document:{getElementById:()=>null}});
test('German comparison and line examples reproduce both calculations',()=>{
 const a=chart('1992-06-23'),b=chart('1992-06-23',{rule:'subtract'}),c=chart('1994-07-29');
 assert.deepEqual([a.p.A,a.p.D,a.p.E],[5,5,10]);
 assert.deepEqual([b.p.A,b.p.D,b.p.E],[1,6,12]);
 assert.equal(a.p.E,c.p.E);
 assert.deepEqual(a.tail,c.tail);
 assert.deepEqual([a.p.Love,a.p.Money,c.p.Love,c.p.Money],[7,5,18,18]);
 assert.ok(html.includes('id="linien"'));
});
test('German money and heart prompts match the selected arcana',()=>{
 assert.equal(new Set(strings[17].slice(3).flat()).size,40);
 for(let n=3;n<=22;n++){
  const card=html.split('<details id="a'+n+'">')[1].split('</details>')[0];
  for(const q of strings[17][n])assert.ok(card.includes(q));
 }
 const [,heart,money]=matrixView(strings,'/de/zahlen-bedeutung/').lines(chart('2000-02-29')).split('</p>');
 assert.ok(heart.includes(strings[17][5][0]));
 assert.ok(money.includes(strings[17][10][1]));
});
