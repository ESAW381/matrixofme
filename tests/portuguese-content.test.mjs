import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8');
const guide = read('pt-br/como-ler/index.html');
test('Portuguese guide comparison agrees with the calculator',()=>{
  const {love,money}=vm.runInNewContext(read('core.js')+"\nchart('2000-02-29')",{document:{getElementById:()=>null}});
  assert.notEqual(love[1],money[1]);
  for (const line of [love,money]) assert.ok(guide.includes(line.join(' → ')));
});
test('Portuguese page links and result shortcuts resolve',()=>{
  for (const path of ['pt-br/','pt-br/como-ler/','pt-br/compatibilidade/','pt-br/linha-do-amor/']){
    const page=read(path+'index.html');
    const module=read('i18n/pt-tools.mjs');
    const extra=path==='pt-br/compatibilidade/'?module.match(/<p><a href="#posicoes".*?<\/p>/)?.[0]:path==='pt-br/'?module.match(/<p><a href="\/pt-br\/como-ler\/".*?<\/p>/)?.[0]:'';
    assert.equal(typeof extra,'string');
    for (const [,link] of (page+extra).matchAll(/href="((?:\/pt-br\/|#)[^"]*)"/g)){
      const [url,hash]=link.split('#');
      const target=url?read(url.slice(1)+'index.html'):page;
      if(hash)assert.ok(target.includes('id="'+hash+'"'),link);
    }
  }
});
test('love guide covers every symbol and both personal examples',()=>{
 const page=read('pt-br/linha-do-amor/index.html');
 const chart=vm.runInNewContext(read('core.js')+';chart',{document:{getElementById:()=>null}});
 for (const date of ['1994-07-29','2000-02-29'])assert.ok(page.includes(chart(date).love.join(' → ')));
 for(let i=1;i<=22;i++)assert.ok(page.includes('id="amor-'+i+'"'));
 assert.ok(page.includes('hreflang="en" href="https://matrixofme.com/love-line/"'));
 assert.ok(read('love-line/index.html').includes('hreflang="pt-BR" href="https://matrixofme.com/pt-br/linha-do-amor/"'));
});
test('Portuguese diagrams match the default chart before scripts run',()=>{
 const chart=vm.runInNewContext(read('core.js')+";chart('1994-07-29')",{document:{getElementById:()=>null}});
 for(const [path,points] of [['como-ler',['E','D2','D1','D']],['linha-do-amor',['E','D2','Love','X']]]){
  const labels=[...read('pt-br/'+path+'/index.html').matchAll(/data-pos="(\w+)">(\d+)</g)];
  assert.deepEqual(labels.map(m=>m[1]),points);
  for(const [,key,n] of labels) assert.equal(+n,chart.p[key]);
 }
});
