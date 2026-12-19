import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {routes} from '../i18n/routes.mjs';
import {schema} from '../scripts/schema.mjs';
const read=path=>readFileSync('.'+path+'index.html','utf8');
test('canonical page identities, shared publisher and localized calculator relationships',()=>{
  const ids=new Set(),langs=new Set();
  let apps=0;
  for(const key of routes.roots)for(const [locale,path] of Object.entries(routes.alternates(key))){
    const html=schema(read(path),{key,locale},path);
    assert.equal(schema(html,{key,locale},path),html);
    const p=JSON.parse(html.split('application/ld+json">')[1].split('</script>')[0]);
    const url='https://matrixofme.com'+path;
    assert.equal(p.url,url);
    assert.equal(p['@id'],url+'#webpage');
    assert.equal(p.inLanguage,locale);
    assert.equal(p['@type'],({'/about/':'AboutPage','/contact/':'ContactPage'})[path]||'WebPage');
    assert.equal(p.isPartOf['@id'],'https://matrixofme.com/#website');
    assert.equal(p.publisher['@id'],p.isPartOf.publisher['@id']);
    assert.equal(p.isPartOf.publisher.name,'Matrix of Me');
    ids.add(p['@id']);langs.add(locale);
    assert.equal(Boolean(p.mainEntity),['/','/compatibility/','/karmic-tail-calculator/'].includes(key));
    if(p.mainEntity){
      const a=p.mainEntity;
      assert.equal(a['@type'],'WebApplication');
      assert.equal(a.mainEntityOfPage['@id'],p['@id']);
      assert.equal(a['@id'],url+'#app');
      assert.equal(a.inLanguage,locale);
      assert.equal(a.offers.price,'0');
      assert.ok(!a.review && !a.aggregateRating);
      apps++;
    }
  }
  assert.deepEqual([ids.size,langs.size,apps],[123,9,26]);
});
test('reject duplicate markup and locale drift',()=>{
  const source=read('/');
  const build=html=>schema(html,routes.resolve('/'),'/');
  assert.throws(()=>build(source+'<script type="application/ld+json">{}</script>'));
  assert.throws(()=>build(source.replace('lang="en"','lang="de"')));
});
