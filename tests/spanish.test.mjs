import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {personal,comparison,workbook,parseDate,formatDateInput} from '../i18n/es-results.mjs';
import {pdf} from '../i18n/pt-pdf.mjs';
import {routes} from '../i18n/routes.mjs';
import {languages} from '../i18n/navigation.mjs';
const math=runInNewContext(readFileSync(new URL('../core.js',import.meta.url),'utf8')+';({chart,reduce,milestones})',{document:{getElementById:()=>null}});
const a=math.chart('1992-07-09'),b=math.chart('1990-05-14');
test('Spanish alternates stay on the same page and omit user input',()=>{
 for(const [path,en] of [['/es/','/'],['/es/como-leer/','/how-to-read/'],['/es/compatibilidad/','/compatibility/']]){
  assert.equal(routes.switchTo(path+'?date=test#x','en'),en);
  assert.equal(languages(path).length,3);
  assert.equal(routes.switchTo(routes.switchTo(path,'pt-BR'),'es'),path);
 }
 assert.equal(routes.switchTo('/about/','es'),null);
});
test('Spanish dates and worked examples',()=>{
 assert.equal(parseDate(formatDateInput('29022000'),'2026-01-01'),'2000-02-29');
 for(const input of ['29/02/1900','01/01/2100','00/05/2000','abc'])assert.throws(()=>parseDate(input,'2026-01-01'));
 assert.equal(a.tail.join(), '21,4,10');
 assert.equal(b.tail.join(), '6,17,11');
 assert.equal(a.p.E,a.p.Love);
 const rows=(x,y)=>comparison(x,y,math)[0][2].map(r=>r[0].split(' · ')[1]);
 assert.deepEqual(rows(a,b),['6','10','11','19','9','21','21','5']);
 assert.deepEqual(rows(a,b),rows(b,a));
});
test('Spanish downloads use WinAnsi and never embed birth dates in personal documents',()=>{
 for(const [model,n] of [[personal(a,math),6],[comparison(a,b,math),3],[workbook(math),7]]){
  const file=pdf(model,false,'es');
  assert.equal(file.match(/\/Type \/Page\b/g).length,n);
  assert.doesNotMatch(file,/EXEMPLO|PORTUGU|soma dos algarismos/);
  if(n!==7)assert.doesNotMatch(file,/1992-07-09|09\/07\/1992|1990-05-14|14\/05\/1990/);
 }
});
