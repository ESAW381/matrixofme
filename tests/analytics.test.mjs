import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {routes} from '../i18n/routes.mjs';
import {withAnalytics} from '../scripts/analytics.mjs';

const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
test('each registered page gets one local loader and localized privacy link',()=>{
 for(const key of routes.roots)for(const [locale,path] of Object.entries(routes.alternates(key))){
  const html=withAnalytics(read(path.slice(1)+'index.html'),path);
  assert.equal(html.split('src="/analytics.js"').length,2,path);
  assert.ok(html.includes('id="analytics-settings"'));
  assert.ok(html.includes('href="'+routes.switchTo('/privacy/',locale)+'"'));
  assert.ok(!html.includes('googletagmanager.com'));
  if(key==='/privacy/')assert.ok(html.includes('policies.google.com/privacy'));
 }
});
function simulate(origin,saved){
 const listeners={};const scripts=[],allow={focus(){}},decline={},panel={querySelector:s=>s==='[data-allow]'?allow:decline},settings={};
 const window={};window.top=window;
 const document={getElementById:k=>k==='analytics-choice'?panel:settings,head:{append:t=>scripts.push(t)},
  createElement:()=>({}),querySelector:()=>({href:'https://matrixofme.com/fr/'}),title:'Test',referrer:'https://example.org/private?secret'};
 const localStorage={getItem:()=>saved,setItem:(_,v)=>{saved=v}};
 runInNewContext(read('analytics.js'),{window,document,localStorage,location:{origin,search:'?secret'},URL,addEventListener(name,fn){listeners[name]=fn}});
 return {listeners,scripts,allow,decline,panel,settings,window};
}
test('no tracking before opt-in, on rejection, or on preview',()=>{
 assert.equal(simulate('https://matrixofme.vercel.app','yes').scripts.length,0);
 const a=simulate('https://matrixofme.com');
 assert.equal(a.scripts.length,0);
 a.decline.onclick();
 assert.equal(a.scripts.length,0);
 a.settings.onclick();
 a.allow.onclick();
 assert.equal(a.scripts.length,1);
 assert.ok(!JSON.stringify(a.window.dataLayer).includes('secret'));
 assert.equal(a.window.dataLayer[2][2].page_location,'https://matrixofme.com/fr/');
 a.decline.onclick();
 assert.equal(a.window['ga-disable-G-PY9CTZJP9B'],true);
 assert.equal(simulate('https://matrixofme.com','no').scripts.length,0);
 assert.equal(simulate('https://matrixofme.com','yes').scripts.length,1);
});
test('completion events require consent and a fresh edit, and include no form data',()=>{
 const a=simulate('https://matrixofme.com'),form={value:'1994-07-29'};
 const edit=()=>a.listeners.input({target:{form}});
 const send=type=>a.window.momComplete(form,type);
 edit();send('personal_complete');
 a.allow.onclick();
 send('personal_complete');
 edit();a.listeners.reset({target:form});send('personal_complete');
 edit();send('15-20-5');
 assert.equal(a.window.dataLayer.length,3);
 for(const type of ['personal_complete','compatibility_complete','karmic_tail_complete']){
  edit();send(type);send(type);
  const event=a.window.dataLayer.at(-1);
  assert.deepEqual(JSON.parse(JSON.stringify([...event])),['event',type,{send_to:'G-PY9CTZJP9B'}]);
 }
 a.decline.onclick();edit();send('personal_complete');
 assert.equal(a.window.dataLayer.length,6);
});
