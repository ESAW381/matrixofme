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
