import test from 'node:test';
import assert from 'node:assert/strict';
import {controls} from '../scripts/pt-form.mjs';
import {readFileSync} from 'node:fs';
test('first paint includes complete localized controls',()=>{
 for (const [mode,fields] of [['home',1],['pair',2],['guide',0]]){
  const html=controls(mode);
  assert.equal((html.match(/<input /g)||[]).length,fields);
  assert.equal((html.match(/<button /g)||[]).length,fields?3:1);
  assert.ok((html.match(/<button [^>]+>/g)||[]).every(t=>t.includes('disabled')));
 }
});
test('PDF writers load only on demand',()=>{
 const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
 assert.doesNotMatch(read('compatibility/index.html'),/src="[^"]*report\.js"/);
 assert.doesNotMatch(read('i18n/pt-tools.mjs'),/from ['"].*pt-pdf/);
});

import {routes} from '../i18n/routes.mjs';
import {calculatorNote,preloadImports} from '../scripts/mobile.mjs';
const local=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('all nine personal tools explain the method and privacy without a script',()=>{
 for(const [lang,path] of Object.entries(routes.alternates('/'))){
  const html=local(path.slice(1)+'index.html');
  assert.equal(html.match(/class="calculationNote"/g)?.length,1);
  assert.match(html,/<details class="calculationNote"><summary>[^<]+<\/summary><p>[^<]+<\/p>/);
  assert.ok(html.split('class="calculationNote"')[1].split('</details>')[0].includes('href="'+routes.switchTo('/privacy/',lang)+'"'));
  assert.ok(html.includes('href="/method/"'));
  assert.equal(calculatorNote(html,lang),html);
  assert.equal(preloadImports(html),html);
  assert.ok(!html.includes('undefined'));
 }
});
test('homepage defers one initial script and leaves PDF code on demand',()=>{
 const page=local('index.html');
 assert.deepEqual([...page.matchAll(/<script[^>]* src="([^"]+)"/g)].map(m=>m[1]),['/calculator.js']);
 assert.ok(page.includes('<script defer src="/calculator.js"></script>'));
 const bundle=local('calculator.js');
 assert.ok(bundle.includes('function chart('));
 assert.ok(!bundle.includes('function matrixReport('));
});
test('all translated page groups provide native language navigation',()=>{
 for(const root of routes.roots){
  const pages=Object.values(routes.alternates(root));
  if(pages.length===1)continue;
  for(const path of pages){
   const page=local(path.slice(1)+'index.html');
   const picker=page.match(/<details class="languagePicker">([\s\S]+?)<\/details>/)?.[1];
   assert.ok(picker,path);
   assert.equal(picker.match(/<a href=/g).length,pages.length-1);
   assert.equal(picker.match(/aria-current="page"/g).length,1);
  }
 }
});
