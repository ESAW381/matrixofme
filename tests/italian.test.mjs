import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {matrixView} from '../i18n/matrix-view.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const html=read('it/come-leggere/index.html');
const strings=JSON.parse(html.split('id="edition">')[1].split('</script>')[0]);
const chart=runInNewContext(read('core.js')+';chart',{document:{getElementById:()=>null}});
const view=matrixView(strings,'/it/significato-numeri/');
test('Italian worked examples retain day 22 and distinguish repeated values',()=>{
 assert.ok(html.includes('id="linee"'));
 const jan=chart('2000-01-22').p;
 assert.deepEqual([jan.A,jan.D,jan.E],[22,7,5]);
 const leap=chart('2000-02-29');
 assert.deepEqual([...leap.tail],[18,6,15]);
 assert.deepEqual([...leap.love],[18,5,5]);
 assert.deepEqual([...leap.money],[5,10,5]);
 const sums=view.lineSteps(leap);
 assert.equal(sums.match(/(?:18 \+ 5|5 \+ 18) = 23 → 5/g).length,2);
 assert.ok(sums.includes('5 + 5 = 10'));
 assert.doesNotMatch(sums,/undefined/);
});
test('Italian money and heart prompts match the selected arcana',()=>{
 assert.equal(new Set(strings[17].slice(3).flat()).size,40);
 for(let n=3;n<=22;n++){
  const card=html.split('<details id="a'+n+'">')[1].split('</details>')[0];
  for(const q of strings[17][n])assert.ok(card.includes(q));
 }
 const [,heart,money]=view.lines(chart('2000-02-29')).split('</p>');
 assert.ok(heart.includes(strings[17][5][0]));
 assert.ok(money.includes(strings[17][10][1]));
});
