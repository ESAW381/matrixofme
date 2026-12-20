import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {matrixView} from '../i18n/matrix-view.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const html=read('fr/comment-lire/index.html');
const strings=JSON.parse(html.split('id="edition">')[1].split('</script>')[0]);
const {chart,reduce}=runInNewContext(read('core.js')+';({chart,reduce})',{document:{getElementById:()=>null}});
test('French worked example keeps a shared point of 22',()=>{
 const a=chart('1996-09-14');
 assert.deepEqual([a.p.C,a.p.D,a.p.E],[7,3,6]);
 assert.deepEqual([...a.love],[9,4,22]);
 assert.deepEqual([...a.money],[13,8,22]);
 assert.ok(html.includes('id="coeur"'));
});
test('French compatibility example gives the same three positions in either order',()=>{
 const a=chart('1994-07-29'),b=chart('2000-02-29');
 for(const [x,y] of [[a,b],[b,a]]){
  assert.deepEqual(['E','Love','Money'].map(k=>reduce(x.p[k]+y.p[k])),[13,5,10]);
 }
 for(let a=3;a<=22;a++)for(let b=3;b<=22;b++){
  assert.equal(strings[17][reduce(a+b)].length,2);
 }
});
test('French money and heart prompts match the selected arcana',()=>{
 assert.equal(new Set(strings[17].slice(3).flat()).size,40);
 for(let n=3;n<=22;n++){
  const card=html.split('<details id="a'+n+'">')[1].split('</details>')[0];
  for(const q of strings[17][n])assert.ok(card.includes(q));
 }
 const [,heart,money]=matrixView(strings,'/fr/signification-nombres/').lines(chart('2000-02-29')).split('</p>');
 assert.ok(heart.includes(strings[17][5][0]));
 assert.ok(money.includes(strings[17][10][1]));
});
