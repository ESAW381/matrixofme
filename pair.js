const form=document.querySelector('form')
const pairRows=[
 ['E','Center','The central symbol of each chart','If a shared plan changed tomorrow, what would each of you want to keep?'],
 ['Love','Heart','Middle of the love line','After a hard day, would you prefer company, advice or quiet?'],
 ['Money','Money','Middle of the money line','Which shared purchases would you like to discuss in advance?'],
 ['X','Balance','The endpoint where the love and money lines meet','How would you spend a free weekend if one of you wanted to save money and the other wanted to go out?'],
 ['D2','Tail 1','First point below the center','Think of a recurring disagreement. What is the first sign each of you notices?'],
 ['D1','Tail 2','Middle point on the karmic tail','What do you each do next, and how does the other person experience it?'],
 ['D','Tail 3','Bottom point of the chart','What could either of you try next time to change how the conversation ends?'],
 ['A','Day','Left point, calculated from the day of birth','When you start something together, who likes to plan and who likes to try a first step?']
]
function renderPair(a,b,sample){
 const joined=pair(a,b).shared,x=a.p.E,y=b.p.E
 const equationFor=(...values)=>{
  const sum=values.reduce((s,v)=>s+v,0)
  return values.join(' + ')+' = '+sum+(sum>22?' → '+reduce(sum):'')
 }
 const tile=(title,n)=>'<div><small>'+title+'</small><h3>'+n+' · '+entries[n-1][0]+'</h3><p>'+entries[n-1][2]+'</p></div>'
 const matches=pairRows.filter(([k])=>a.p[k]===b.p[k]).map(row=>row[1])
 const intro=matches.length===0?'Each position shows two different numbers. Start with the heart and compare what support means to you.':
 matches.length===pairRows.length?'All eight positions match. Try answering the same question separately before comparing your answers.':
 'Same number in both charts at '+matches.join(', ')+'. Pick one of these rows and one where the numbers differ.'
 const point=(c,k)=>{
  const n=c.p[k],t=c.trace[k]
  const values=t.inputs.map(i=>typeof i==='string'?c.p[i]:i)
  const math=values.length===1?values[0]+(values[0]>22?' → '+n:''):equationFor(...values)
  return '<a href="/how-to-read/#arcana-'+n+'">'+n+' · '+entries[n-1][0]+'</a> ('+entries[n-1][1]+') · '+math
 }
 const rows=pairRows.map(([k,label,where,ask])=>{
  const m=a.p[k],n=b.p[k],same=m===n
  return `<details class="pairRow" ${k==='Love'?'open':''}><summary><span>${label}</span><b aria-label="Person A, ${m}">${m}</b><b aria-label="Person B, ${n}">${n}</b><span>${same?'Same':'Different'}</span></summary>
  <div><small>${where}</small><p>A · ${point(a,k)}<br>B · ${point(b,k)}</p>
  <p>${same?'You both have the theme of '+entries[m-1][1]+'. Give one example each before assuming it means the same thing to you.':'Try answering from two angles, '+entries[m-1][1]+' and '+entries[n-1][1]+'. Swap perspectives for a second round.'}</p><strong>${ask}</strong></div></details>`
 }).join('')
 $('duo').innerHTML=`<div class="box"><small>${sample?'Example · July 29, 1994 and February 29, 2000':'Your comparison'} · Combined center</small>
 <h2>${joined} · ${entries[joined-1][0]}</h2><p>${equationFor(x,y)}${joined===13?' · Here Death means a transition. It does not predict a death or breakup.':''}</p>
 <p>${meanings[joined-1][0]}</p><strong>Discuss together · ${entries[joined-1][2]}</strong>
 <details><summary>Show calculation</summary>${[a,b].map((c,i)=>'<p>Person '+(i?'B':'A')+' · '+equationFor(c.p.A,c.p.B,c.p.C,c.p.D)+'</p>').join('')}<p>Centers · ${equationFor(x,y)}</p></details></div>
 <div class="twins">${tile('Person A · Center',x)}${tile('Person B · Center',y)}</div>
 <h2>Compare eight positions</h2><p>${intro}</p><p>Open any row for the arithmetic and a question. Matching numbers do not measure relationship quality.</p>
 <div class="pairGrid"><div class="pairHead"><span>Position</span><span>A</span><span>B</span><span>Values</span></div>${rows}</div>`
 $('duo').focus()
}
function clearPair(){ $('duo').textContent='';$('err').textContent='' }
form.oninput=clearPair
form.onsubmit=e=>{
 e.preventDefault();clearPair()
 const charts=[]
 for(const id of ['first','second']){
  try{charts.push(chart($(id).value))}catch{
   $('err').textContent='Enter a valid date for person '+(id==='first'?'A':'B')+' on or before today.'
   $(id).focus();return
  }
 }
 renderPair(...charts,false)
}
$('demo').onclick=()=>{form.reset();clearPair();renderPair(chart('1994-07-29'),chart('2000-02-29'),true)}
$('clearData').onclick=()=>{form.reset();clearPair();$('first').focus()}
