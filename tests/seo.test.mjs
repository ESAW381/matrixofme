import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoutes,english} from '../i18n/routes.mjs';
import {generate} from '../i18n/seo.mjs';

const pilot = createRoutes({'pt-BR':{'/':'/pt-br/','/how-to-read/':'/pt-br/como-ler/','/compatibility/':'/pt-br/compatibilidade/'}});
const read = path => '<html lang="' + pilot.resolve(path).locale + '"><head><link rel="canonical" href="https://wrong.example/"></head></html>';
test('no placeholders for English-only pages',()=>{
  const {pages,sitemap} = generate(read,createRoutes());
  assert.equal(pages.size,english.length);
  assert.doesNotMatch(sitemap,/hreflang|pt-br|wrong.example/);
});
test('reciprocal HTML and XML links and stable repeat builds',()=>{
  const {pages,sitemap} = generate(read,pilot);
  assert.equal(pages.size,english.length+3);
  assert.equal(sitemap.match(/<xhtml:link/g).length,18);
  assert.doesNotMatch(pages.get('/about/'),/hreflang/);
  for(const [path,html] of pages){
    assert.ok(html.includes('rel="canonical" href="https://matrixofme.com'+path+'"'));
    const group = pilot.alternates(path);
    if(!group['pt-BR']) continue;
    const xml = sitemap.split('<loc>https://matrixofme.com'+path+'</loc>')[1].split('</url>')[0];
    for(const [lang,target] of Object.entries({...group,'x-default':group.en})){
      const tag='hreflang="'+lang+'" href="https://matrixofme.com'+target+'"';
      assert.ok(html.includes(tag) && xml.includes(tag));
    }
  }
  assert.deepEqual(generate(path=>pages.get(path),pilot),{pages,sitemap});
});
test('missing, excluded, mislabeled and conflicting translation files stop generation',()=>{
  for(const invalid of [undefined,'<head></head>',read('/'),...['<meta name="robots" content="noindex">','<link hreflang="es">','<link rel="canonical">'].map(tag=>read('/pt-br/').replace('</head>',tag+'</head>'))])
    assert.throws(()=>generate(path=>path==='/pt-br/'?invalid:read(path),pilot));
});
