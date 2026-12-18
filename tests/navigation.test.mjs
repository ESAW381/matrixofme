import test from 'node:test';
import assert from 'node:assert/strict';
import {languages} from '../i18n/navigation.mjs';
import {createRoutes} from '../i18n/routes.mjs';
const pilot = createRoutes({'pt-BR':{'/':'/pt-br/', '/how-to-read/':'/pt-br/como-ler/', '/compatibility/':'/pt-br/compatibilidade/'}});
test('hide absent alternatives', () => {
  assert.deepEqual(languages('/about/',pilot),[]);
  assert.deepEqual(languages('/unknown/',pilot),[]);
  assert.deepEqual(languages('/', createRoutes()),[]);
});
test('only the matching page, without input data or fragments', () => {
  for (const [key,href] of Object.entries({'/':'/pt-br/', '/how-to-read/':'/pt-br/como-ler/', '/compatibility/':'/pt-br/compatibilidade/'})) {
    const [en,pt] = languages(key+'?date=example#result',pilot);
    assert.ok(en.current && !pt.current);
    assert.equal(pt.href,href);
    assert.equal(languages(href,pilot)[0].href,key);
    assert.equal(languages(href,pilot)[1].current,true);
  }
});
