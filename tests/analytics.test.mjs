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
 const scripts=[],allow={focus(){}},decline={},panel={querySelector:s=>s==='[data-allow]'?allow:decline},settings={};
 const window={};window.top=window;
 const document={getElementById:k=>k==='analytics-choice'?panel:settings,head:{append:t=>scripts.push(t)},
  createElement:()=>({}),querySelector:()=>({href:'https://matrixofme.com/fr/'}),title:'Test',referrer:'https://example.org/private?secret'};
 const localStorage={getItem:()=>saved,setItem:(_,v)=>{saved=v}};
 runInNewContext(read('analytics.js'),{window,document,localStorage,location:{origin,search:'?secret'},URL,addEventListener(){}});
 return {scripts,allow,decline,panel,settings,window};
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
