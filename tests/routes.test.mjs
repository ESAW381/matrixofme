// Run with node --test tests/routes.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {english, routes, createRoutes, prefixes} from '../i18n/routes.mjs';

test('registry matches English sitemap and routes round trip', () => {
  const xml = readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8');
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
  assert.deepEqual(paths.filter(p => !Object.values(prefixes).slice(1).some(x => p.startsWith(x))).sort(), [...english].sort());
  for (const key of english) {
    assert.deepEqual(routes.resolve(key), {key, locale:'en', path:key});
    for (const [locale,path] of Object.entries(routes.alternates(key))) {
      assert.equal(routes.switchTo(path,'en'), key);
      assert.equal(routes.switchTo(key,locale), path);
    }
  }
});
test('partial Portuguese pilot works in isolation', () => {
  const pilot = createRoutes({'pt-BR':{'/':'/pt-br/', '/how-to-read/':'/pt-br/como-ler/', '/compatibility/':'/pt-br/compatibilidade/'}});
  assert.equal(pilot.switchTo('/how-to-read?date=example#chart','pt-BR'),'/pt-br/como-ler/');
  assert.equal(pilot.switchTo('/pt-br/compatibilidade/', 'en'), '/compatibility/');
  assert.equal(pilot.switchTo('/about/', 'pt-BR'), null);
  assert.deepEqual(pilot.alternates('/pt-br'), {en:'/', 'pt-BR':'/pt-br/'});
  for (const path of ['//example.com/', '/pt-br/../', '/missing/', 'https://example.com/', '/es/'])
    assert.equal(pilot.resolve(path), null);
});
test('invalid publication maps fail closed', () => {
  for (const entries of [{'/':'/es/'},{'/about/':'/pt-br/sobre/'},{'/':'/pt-br/','/unknown/':'/pt-br/x/'},{'/':'/pt-br/','/about/':'/pt-br/x/','/method/':'/pt-br/x/'}])
    assert.throws(() => createRoutes({'pt-BR':entries}));
});
