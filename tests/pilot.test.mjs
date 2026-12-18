import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pageCopy} from '../i18n/catalog.mjs';
import {routes} from '../i18n/routes.mjs';
import {generate} from '../i18n/seo.mjs';
const {pages,sitemap}=generate(p=>readFileSync(new URL('..'+p+'index.html',import.meta.url),'utf8'));
for(const [key,tool] of [['/','home'],['/how-to-read/','guide'],['/compatibility/','pair']]){
 test('Published Portuguese '+tool,()=>{
  const path=routes.switchTo(key,'pt-BR');
  const html=pages.get(path);
  const copy=pageCopy(key,'pt-BR');
  assert.ok(html.includes('<title>'+copy.title+'</title>'));
  assert.ok(html.includes('<h1>'+copy.heading+'</h1>'));
  assert.ok(html.includes('data-pt-tool="'+tool+'"'));
  assert.ok(html.includes('href="'+key+'" lang="en"'));
  assert.ok(sitemap.includes('<loc>https://matrixofme.com'+path+'</loc>'));
  const tag='hreflang="pt-BR" href="https://matrixofme.com'+path+'"';
  assert.ok(pages.get(key).includes(tag)&&html.includes(tag));
  for(const [,href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)){
   if(href.startsWith('#'))assert.ok(html.includes('id="'+href.slice(1)+'"'));
   else assert.ok(pages.has(href),href);
  }
  if(tool==='guide')assert.equal(html.match(/id="arcano-/g).length,22);
 });
}
