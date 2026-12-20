import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {matrixView} from '../i18n/matrix-view.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const html=read('ru/kak-chitat/index.html');
const strings=JSON.parse(html.split('id="edition">')[1].split('</script>')[0]);
const {chart,reduce}=runInNewContext(read('core.js')+';({chart,reduce})',{document:{getElementById:()=>null}});
test('Russian examples preserve day 22 and follow both lines from the tail',()=>{
 const a=chart('2002-02-22');
 assert.deepEqual([a.p.A,a.p.C,a.p.D,a.p.E],[22,4,10,11]);
 assert.deepEqual([...a.tail],[21,4,10]);
 assert.deepEqual([...a.love],[21,3,9]);
 assert.deepEqual([...a.money],[15,6,9]);
 assert.ok(html.includes('id="razbor"'));
 const b=chart('1994-07-29'),c=chart('2000-02-29');
 assert.equal(reduce(b.p.Love+c.p.Love),5);
 assert.equal(reduce(b.p.E+c.p.E),13);
});
test('Russian money and heart prompts match the selected arcana',()=>{
 assert.equal(new Set(strings[17].slice(3).flat()).size,40);
 for(let n=3;n<=22;n++){
  const card=html.split('<details id="a'+n+'">')[1].split('</details>')[0];
  for(const q of strings[17][n])assert.ok(card.includes(q));
 }
 const [,heart,money]=matrixView(strings,'/ru/znachenie-chisel/').lines(chart('2000-02-29')).split('</p>');
 assert.ok(heart.includes(strings[17][5][0]));
 assert.ok(money.includes(strings[17][10][1]));
});
