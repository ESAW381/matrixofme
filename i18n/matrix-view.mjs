export function matrixView(strings,guide) {
 const [,,,,u,l,,,,,names,questions]=strings;
 const label={A:u[13],B:u[14],C:l[6],D:l[7],E:l[5],C2:l[9],D2:l[8],D1:l[13],Love:l[11],Money:l[12],X:l[10]};
 function position(key,pair){
  const n=['D2','D1','D'].indexOf(key);
  return pair&&n>=0?l[2]+' '+(n+1):label[key];
 }
 function table(rows,isPair=false){
  return '<table class="sums"><thead><tr>'+u.slice(10,13).map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.map(([key,calc,n])=>'<tr><th scope="row">'+position(key,isPair)+'</th><td>'+calc+'</td><td><a href="'+guide+'#a'+n+'">'+n+' · '+names[n-1]+'</a></td></tr>').join('')+'</tbody></table>';
 }
 function sum(values,n){
  let v=values.reduce((a,b)=>a+b,0);
  let eq=values.join(' + ')+(values.length>1?' = '+v:'');
  while(v>22){v=Array.from(String(v),Number).reduce((a,b)=>a+b,0);eq+=' → '+v}
  if(v!==n)throw Error('Unexpected reduction');
  return eq;
 }
 function operations(c,keys){
  return table(keys.map(k=>[k,sum(c.trace[k].inputs.map(x=>typeof x==='number'?x:c.p[x]),c.p[k]),c.p[k]]));
 }
 function personal(c){
  return operations(c,['A','B','C','D','E']);
 }
 function lineSteps(c){
  return operations(c,['D2','D1','C2','X','Love','Money']);
 }
 function centerExample(a,b,reduce){
  const n=reduce(a.p.E+b.p.E);
  if(n!==13)throw Error('Review localized text for the example center');
  return sum([a.p.E,b.p.E],n)+' · '+names[n-1];
 }
 function pair(a,b,reduce){
  const keys=['E','Love','Money','X','D2','D1','D','A'];
  const rows=keys.map(k=>{const n=reduce(a.p[k]+b.p[k]);return [k,sum([a.p[k],b.p[k]],n),n]});
  return table(rows,true)+'<h3>'+u[15]+'</h3><ul>'+rows.map(([k,,n],i)=>'<li><strong>'+position(k,true)+' · '+names[n-1]+(strings[14]?' · '+strings[14][n-1]:'')+'</strong><br>'+strings[13][i]+(rows.slice(0,i).some(row=>row[2]===n) ? '' : ' '+questions[n-1])+'</li>').join('')+'</ul>';
 }
 function lines(c){
  return [c.tail,c.love,c.money].map((v,i)=>'<p><strong>'+l[i+2]+' · '+v.join(' → ')+'</strong><br>'+names[v[1]-1]+' · '+(i && strings[17]?.[v[1]] ? strings[17][v[1]][i-1] : i && v[1]===18 && strings[16] ? strings[16][i-1] : questions[v[1]-1])+'</p>').join('');
 }
 function diagram(c){
  const coords={A:[34,167],B:[167,34],C:[300,167],D:[167,300],E:[167,167],F:[73,73],G:[261,73],H:[261,261],I:[73,261],D2:[167,222],D1:[167,261]};
  return '<svg class="fullChart" viewBox="0 0 334 334" role="img" aria-label="'+Object.keys(coords).filter(k=>label[k]).map(k=>label[k]+' '+c.p[k]).join(', ')+'"><path d="M34 167L167 34 300 167 167 300Z M73 73H261V261H73Z M34 167H300M167 34V300M73 73L261 261M261 73L73 261" fill="none" stroke="var(--accent)" opacity=".65" stroke-width="1.5"/>'+Object.entries(coords).map(([k,[x,y]])=>'<g><circle cx="'+x+'" cy="'+y+'" r="'+(k==='E'?23:17)+'" fill="'+('ED'.includes(k)||k.startsWith('D')?'var(--hot)':'var(--accent)')+'"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="var(--bg)">'+c.p[k]+'</text></g>').join('')+'</svg>';
 }
 return {centerExample,personal,pair,lines,diagram,lineSteps};
}
