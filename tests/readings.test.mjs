import test from 'node:test';
import assert from 'node:assert/strict';
import {routes} from '../i18n/routes.mjs';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=f=>readFileSync(f,'utf8');
const {chart,reduce}=runInNewContext(read('core.js')+';({chart,reduce})',{document:{getElementById:()=>null}});
test('published readings use real chart positions',()=>{
 for(const [date,center,love,money,tail] of [
  ['1990-01-02',8,15,21,'3-7-22'],['1990-11-22',14,3,15,'21-10-7'],
  ['1994-07-29',10,18,18,'15-20-5'],['1990-01-03',10,5,19,'15-20-5'],
  ['1990-01-07',9,10,20,'18-9-9'],['1991-01-06',9,11,22,'18-9-9'],
  ['1991-01-07',11,10,11,'21-4-10'],['1990-01-08',11,9,9,'21-4-10'],
  ['2001-01-23',18,12,6,'9-18-9'],['1999-01-22',12,22,8,'18-6-6'],['2000-02-02',12,5,19,'18-6-6']
 ]){
  const c=chart(date);
  assert.deepEqual([c.p.E,c.p.Love,c.p.Money,c.tail.join('-')],[center,love,money,tail]);
 }
 for(let s=3;s<=56;s++)assert.notEqual(reduce(s+reduce(s)),15);
});
test('regional articles link from their own index with reciprocal alternates',()=>{
 for(const [locale,keys] of [['es',['arcana-15','arcana-18','karmic-tail/15-20-5']],['pt-BR',['arcana-11','arcana-18','karmic-tail/18-9-9']]]){
  for(const key of keys){
   const path=routes.switchTo('/'+key+'/',locale);
   const parent=path.split('/').slice(0,-2).join('/')+'/';
   const page=p=>read('.'+p+'index.html');
   assert.ok(page(parent).includes('href="'+path+'"'));
   assert.ok(page(path).includes('href="'+parent+'"'));
   assert.doesNotMatch(page(path),/specialists\.js|undefined/);
   for(const alt of Object.values(routes.alternates(path)))assert.ok(page(alt).includes('hreflang="'+locale+'" href="https://matrixofme.com'+path+'"'));
  }
 }
});
