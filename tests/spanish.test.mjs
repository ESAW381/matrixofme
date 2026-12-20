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
  assert.equal(languages(path).length,9);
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

test('Spanish calculations agree with independent digit sums for leap years and month boundaries',()=>{
 const digitSum=n=>String(n).split('').reduce((s,x)=>s+Number(x),0);
 const norm=n=>n>22?norm(digitSum(n)):n;
 let previous;
 for(let t=Date.UTC(1900,0,1);t<Date.UTC(2026,0,1);t+=86400000){
  const iso=new Date(t).toISOString().slice(0,10);
  const [year,m,d]=iso.split('-').map(Number);
  const day=norm(d),y=norm(digitSum(year)),base=norm(day+m+y);
  const center=norm(day+m+y+base),tail=norm(base+center),right=norm(y+center);
  const end=norm(right+tail);
  const c=math.chart(iso,{today:'2026-01-01'});
  assert.equal(c.p.E,center);
  assert.equal(c.tail.join(),[tail,norm(tail+base),base].join());
  assert.equal(c.love.join(),[tail,norm(tail+end),end].join());
  assert.equal(c.money.join(),[right,norm(right+end),end].join());
  if(previous && d===1){
   const rows=comparison(c,previous,math)[0][2];
   const reverse=comparison(previous,c,math)[0][2];
   ['E','Love','Money','X','D2','D1','D','A'].forEach((k,i)=>{
    assert.equal(rows[i][0],reverse[i][0]);
    assert.equal(Number(rows[i][0].split(' · ')[1]),norm(c.p[k]+previous.p[k]));
   });
  }
  previous=c;
 }
});
test('Spanish examples match the downloadable calculation rows',()=>{
 const readPage=path=>readFileSync(new URL('../es/'+path+'index.html',import.meta.url),'utf8');
 const rows=Array.from(readPage('compatibilidad/').matchAll(/<th scope="row">([^<]+)<\/th><td>([^<]+)<\/td><td>(\d+)<\/td>/g),m=>m.slice(1));
 assert.deepEqual(rows,comparison(a,b,math)[0][2].map(([label,sum])=>{
  const [position,n]=label.split(' · ');
  return [position,sum.split(' (')[0],n];
 }));
 for(const sequence of [a.tail,a.love,a.money])assert.ok(readPage('').includes(sequence.join(' → ')));
 for(let n=1;n<=22;n++)assert.ok(readPage('como-leer/').includes('id="arcano-'+n+'"'));
});

import {practiceDates} from '../i18n/es-results.mjs';
test('Spanish practice covers every reachable position with a real date',()=>{
 const sets={A:new Set(),E:new Set(),Love:new Set(),Money:new Set()};
 const r=math.reduce;
 for(let a=1;a<=22;a++)for(let b=1;b<=12;b++)for(let c=1;c<=22;c++){
  const d=r(a+b+c),e=r(a+b+c+d),l=r(d+e),m=r(c+e),x=r(l+m);
  sets.A.add(a);sets.E.add(e);sets.Love.add(r(l+x));sets.Money.add(r(m+x));
 }
 for(const [key,values] of Object.entries(sets))for(let n=1;n<=22;n++){
  const date=practiceDates[key][n];
  assert.equal(Boolean(date),values.has(n),key+n);
  if(date)assert.equal(math.chart(date).p[key],n);
 }
});
test('July and September dates share the center but swap day and month',()=>{
 const x=math.chart('1992-07-09').p,y=math.chart('1992-09-07').p;
 assert.deepEqual([x.A,x.B,x.E,y.A,y.B,y.E],[9,7,11,7,9,11]);
});
