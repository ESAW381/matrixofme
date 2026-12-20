import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {matrixView} from '../i18n/matrix-view.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const html=read('tr/nasil-okunur/index.html');
const strings=JSON.parse(html.split('id="edition">')[1].split('</script>')[0]);
const chart=runInNewContext(read('core.js')+';chart',{document:{getElementById:()=>null}});

test('Turkish guide includes distinct heart and money questions for each reachable number',()=>{
 assert.ok(html.includes('id="konum"'));
 assert.equal(new Set(strings[17].slice(3).flat()).size,40);
 for(let n=3;n<=22;n++){
  const card=html.split('<details id="a'+n+'">')[1].split('</details>')[0];
  for(const question of strings[17][n])assert.ok(card.includes(question));
 }
});
test('Turkish chart selects each question from the correct line',()=>{
 const view=matrixView(strings,'/tr/sayilarin-anlamlari/');
 for(const [date,center,heart,money] of [['1994-07-29',10,18,18],['2000-02-29',3,5,10],['1992-06-23',10,7,5]]){
  const c=chart(date);
  assert.equal(c.p.E,center);
  const [,loveLine,moneyLine]=view.lines(c).split('</p>');
  assert.ok(loveLine.includes(strings[17][heart][0]));
  assert.ok(moneyLine.includes(strings[17][money][1]));
 }
});

test('Turkish tail lookup has local links, 26 distinct examples and reciprocal language links',()=>{
 const path='/tr/karmik-kuyruk/';
 const page=read(path.slice(1)+'index.html');
 for(const dir of ['','uyum/','nasil-okunur/','sayilarin-anlamlari/']){
  assert.ok(read('tr/'+dir+'index.html').includes('href="'+path+'"'));
 }
 const examples=[...page.matchAll(/Günlük hayattan bir örnek<\/strong><br>([^<]+)/g)];
 assert.equal(new Set(examples.map(m=>m[1])).size,26);
 const settings=JSON.parse(page.split('id="prompts">')[1].split('</script>')[0]);
 assert.equal(settings.url,'/tr/sayilarin-anlamlari/');
 assert.equal(chart(settings.demo).tail.join('-'),'15-20-5');
 const locales=[...page.matchAll(/hreflang="(?!x-default)[^"]+" href="https:\/\/matrixofme.com\/([^"]+)"/g)];
 assert.equal(locales.length,9);
 for(const [,route] of locales)assert.ok(read(route+'index.html').includes('hreflang="tr" href="https://matrixofme.com'+path+'"'));
 assert.doesNotMatch(page,/undefined|Ogon karmiczny/);
});
