import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
for(const [lang,file] of [['en','index.html'],['es','es/index.html'],['pt-BR','pt-br/index.html']]){
 test(lang+' chart highlights the selected positions including repeated numbers',()=>{
  const direct=read(file).split('src="/chart-paths.js"').length-1;
  const bundles=read(file).split('src="/calculator.js"').length-1;
  const bundled=bundles ? bundles*(read('calculator.js').split(read('chart-paths.js')).length-1) : 0;
  assert.equal(direct+bundled,1);
  const context={window:{},document:{documentElement:{lang},getElementById:()=>null}};
  const chart=vm.runInNewContext(read('core.js')+';chart',context);
  vm.runInNewContext(read('chart-paths.js'),context);
  const buttons=[0,1,2].map(()=>({setAttribute(k,v){this[k]=v}}));
  const svg={setAttribute(){}},steps={};
  const host={querySelectorAll:()=>buttons,querySelector:q=>q==='svg'?svg:steps};
  for(const date of ['1994-07-29','1992-07-09','2000-02-29','1999-12-22']){
   const data=chart(date);
   context.window.mountChartPaths(host,data);
   for(const [i,keys] of [['D2','D1','D'],['D2','Love','X'],['C2','Money','X']].entries()){
    buttons[i].onclick();
    const rendered=[...svg.innerHTML.matchAll(/data-point-key="(\w+)" class="onPath"/g)].map(m=>m[1]);
    assert.deepEqual(rendered.sort(),[...keys].sort());
    assert.ok(steps.innerHTML.includes(keys.map(k=>data.p[k]).join(' → ')));
    assert.doesNotMatch(steps.innerHTML,/undefined|NaN/);
    assert.equal(buttons.filter(b=>b['aria-pressed']==='true').length,1);
   }
  }
 });
}
