import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {formatDateInput,personal,comparison,parseDate} from '../i18n/pt-results.mjs';
import {symbols} from '../i18n/pt-symbols.mjs';
import {pdf,workbook} from '../i18n/pt-pdf.mjs';
const math={document:{getElementById:()=>null}};
vm.runInNewContext(readFileSync(new URL('../core.js',import.meta.url),'utf8'),math);
const a=math.chart('1994-07-29'),b=math.chart('2000-02-29');
test('Brazilian date parsing and leap years',()=>{
 const parse=v=>parseDate(v,'2026-12-19');
 assert.equal(parse('29/02/2000'),'2000-02-29');
 assert.equal(parse('19/12/2026'),'2026-12-19');
 for(const date of ['29/02/1900','31/04/2024','20/12/2026','01/01/0000','02/29/2000',''])assert.throws(()=>parse(date));
});
test('Portuguese models use the English positions and reduction order',()=>{
 const rows=personal(a,math)[0][2];
 assert.deepEqual(rows.map(r=>Number(r[0].split(' · ')[1])),['E','D2','D1','D','A','B','C','F','G','H','I'].map(id=>a.p[id]));
 const joined=comparison(a,b,math)[0][2];
 assert.deepEqual(joined.map(r=>Number(r[0].split(' · ')[1])),['E','Love','Money','X','D2','D1','D','A'].map(id=>math.reduce(a.p[id]+b.p[id])));
 assert.equal(math.pair(a,b).shared,math.pair(b,a).shared);
 assert.equal(symbols.length,23);
});
test('printable reports contain ASCII streams, valid cross references and no personal dates',()=>{
 for(const [model,count] of [[personal(a,math),6],[comparison(a,b,math),3],[workbook(math),7]]){
  const file=pdf(model);
  assert.match(file,new RegExp('/Count '+count+' '));
  assert.doesNotMatch(file,/[^\x00-\x7f]/);
  assert.ok(file.slice(Number(file.split('startxref\n')[1].split('\n')[0])).startsWith('xref'));
  if(count!==7)assert.doesNotMatch(file,/1994|2000-02-29|29\/02\/2000/);
 }
});
test('all 22 symbols fit both report layouts',()=>{
 const seen=new Set();
 for(let i=0;i<120;i++){
  const c=math.chart(new Date(Date.UTC(1980+i%40,i%12,1+i%28)).toISOString().slice(0,10));
  Object.values(c.p).forEach(n=>seen.add(n));
  pdf(personal(c,math));pdf(comparison(c,b,math));
 }
 assert.equal(seen.size,22);
});

test('typing, pasting and correcting dates preserves the intended birthday',()=>{
 const parse=s=>parseDate(formatDateInput(s),'2026-12-19');
 for(const [input,date] of [['2001-01-01','2001-01-01'],['2000-02-29','2000-02-29'],['1/2/2000','2000-02-01'],['29022000','2000-02-29'],['29/02/2000','2000-02-29']])assert.equal(parse(input),date);
 for(const bad of ['31/04/2020','1900-02-29','010120001','01/01/2000abc','2027-01-01'])assert.throws(()=>parse(bad));
 for(const input of ['29022000','29/02/2000','1/2/2000']){
  let field='';
  for(const key of input)field=formatDateInput(field+key);
  assert.equal(field,formatDateInput(input));
 }
});

test('the shared 13 is explained as a symbol in the PDF and on screen',()=>{
 assert.match(comparison(a,b,math)[0][1],/Não prevê morte nem separação/);
});
