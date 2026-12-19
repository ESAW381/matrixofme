import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pageCopy, validate} from '../i18n/catalog.mjs';
import pt from '../i18n/pt-BR.mjs';

for (const path of ['/', '/how-to-read/', '/compatibility/']) {
  test('English source and Portuguese publication ' + path, () => {
    const html = readFileSync(new URL('..' + path + 'index.html', import.meta.url), 'utf8');
    const en = pageCopy(path, 'en');
    assert.ok(html.includes('<title>' + en.title + '</title>'));
    assert.ok(html.includes('name="description" content="' + en.description + '"'));
    assert.equal(html.match(/<h1>(.*?)<\/h1>/)[1].replace(/<[^>]+>/g,''), en.heading);
    const blocks = html.match(/<header[\s\S]*?<\/header>|<footer[\s\S]*?<\/footer>/g);
    const labels = new Set(blocks.flatMap(x => x.split(/<[^>]+>/).map(y => y.trim()).filter(Boolean)));
    assert.deepEqual(labels, new Set(Object.entries(en.shared).filter(([k]) => !['language','mainNav','skip'].includes(k)).map(([,v]) => v)));
    assert.deepEqual(pageCopy(path, 'pt-BR'),pageCopy(path, 'pt-BR',{draft:true}));
    const draft = pageCopy(path, 'pt-BR', {draft:true});
    assert.match(draft.heading, /Matriz do Destino/);
    assert.equal(draft.shared.calculator, 'Calculadora');
    assert.deepEqual(pageCopy(path, 'es'),pageCopy(path, 'es',{draft:true}));
    assert.throws(() => pageCopy(path, 'it', {draft:true}));
  });
}
test('reject missing, unexpected, empty and markup messages', () => {
  const partial = {...pt};
  delete partial['home.title'];
  for (const bad of [partial, {...pt, typo:'x'}, {...pt,'home.title':' '}, {...pt,'home.title':'<b>'}])
    assert.throws(() => validate('pt-BR', bad));
});
