// After production deploy, pass updated canonical URLs, or --launch for initial discovery.
import {readFileSync} from 'node:fs';
const host='matrixofme.com', site='https://'+host;
const key='e7b2512ff1759f44b59b3de93bc87302', keyLocation=site+'/'+key+'.txt';
const xml=readFileSync(new URL('../sitemap.xml',import.meta.url),'utf8');
const pages=new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
const args=process.argv.slice(2);
const urlList=args.length===1&&args[0]==='--launch'?[...pages]:[...new Set(args)];
if(!urlList.length||urlList.length>10000||urlList.some(u=>!pages.has(u)||!u.startsWith(site+'/')))
  throw Error('Supply updated production URLs from sitemap.xml');
const check=await fetch(keyLocation,{redirect:'error'});
if(!check.ok||(await check.text()).trim()!==key) throw Error('Key missing on production');
const response=await fetch('https://api.indexnow.org/indexnow',{
 method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},
 body:JSON.stringify({host,key,keyLocation,urlList})
});
console.log(response.status,urlList.length,await response.text());
if(![200,202].includes(response.status))process.exitCode=1;
