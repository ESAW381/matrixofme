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
  assert.ok(html.includes('name="description" content="'+copy.description+'"'));
  assert.ok(html.includes('property="og:title" content="'+copy.title+'"'));
  const tag='hreflang="pt-BR" href="https://matrixofme.com'+path+'"';
  assert.ok(pages.get(key).includes(tag)&&html.includes(tag));
  for(const [,href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)){
   if(href.startsWith('#'))assert.ok(html.includes('id="'+href.slice(1)+'"'));
   else {
    const [dest,anchor]=href.split('#');
    assert.ok(pages.has(dest),href);
    if(anchor)assert.ok(pages.get(dest).includes('id="'+anchor+'"'),href);
   }
  }
  if(tool==='guide')assert.equal(html.match(/id="arcano-/g).length,22);
 });
}

test('the Brazilian guide includes an applied example for every arcana number',()=>{
 const html=pages.get('/pt-br/como-ler/');
 for(let n=1;n<=22;n++){
  const entry=html.split('id="arcano-'+n+'"')[1].split('</details>')[0];
  assert.equal(entry.match(/<p>/g).length,2);
 }
});
import vm from 'node:vm';
test('published couple sums reproduce the two example birth dates',()=>{
 const math={document:{getElementById:()=>null}};
 vm.runInNewContext(readFileSync(new URL('../core.js',import.meta.url),'utf8'),math);
 const a=math.chart('1994-07-29').p,b=math.chart('2000-02-29').p;
 const actual=Array.from(pages.get('/pt-br/compatibilidade/').matchAll(/<td>(\d+) \+ (\d+) = (\d+)<\/td><td>(\d+)<\/td>/g),m=>m.slice(1).map(Number));
 assert.deepEqual(actual,['E','Love','Money','X','D2','D1','D','A'].map(k=>[a[k],b[k],a[k]+b[k],math.reduce(a[k]+b[k])]));
});
