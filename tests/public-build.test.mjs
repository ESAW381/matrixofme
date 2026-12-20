import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {publicFiles} from '../scripts/public-build.mjs';

const config=JSON.parse(readFileSync(new URL('../vercel.json',import.meta.url)));
test('deployment includes registered pages and browser dependencies only',()=>{
  assert.equal(config.outputDirectory,'dist');
  assert.match(config.buildCommand,/build-seo\.mjs && node scripts\/public-build\.mjs$/);
  const files=publicFiles();
  assert.ok(files.has('e7b2512ff1759f44b59b3de93bc87302.txt'));
  assert.equal(readFileSync(new URL('../e7b2512ff1759f44b59b3de93bc87302.txt',import.meta.url),'utf8'),'e7b2512ff1759f44b59b3de93bc87302');
  for(const f of files) if(f!=='robots.txt'&&f!=='e7b2512ff1759f44b59b3de93bc87302.txt') assert.doesNotMatch(f,/^(?:scripts\/|tests\/|i18n\/editions\/)|\.(?:txt|json|dat)$/);
  for(const f of ['widget/index.html','report.js','i18n/pt-pdf.mjs','404.html','sitemap.xml','robots.txt','downloads/destiny-matrix-reading-workbook.pdf'])
    assert.ok(files.has(f),f);
});
test('permanent directory redirects preserve preview-only indexing guard',()=>{
  for(const [source,destination] of [['/index.html','/'],['/:path*/index.html','/:path*/']])
    assert.ok(config.redirects.some(r=>r.source===source && r.destination===destination && r.permanent));
  const guard=config.headers.find(h=>h.headers.some(v=>v.key==='X-Robots-Tag' && v.value.includes('noindex')));
  const host=new RegExp('^'+guard.has.find(h=>h.type==='host').value+'$');
  assert.ok(host.test('matrixofme.vercel.app'));
  assert.ok(!host.test('matrixofme.com'));
});
