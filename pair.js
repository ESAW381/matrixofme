let reportReady
function loadComparisonReport(){
 if(!reportReady)reportReady=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='/report.js'
  script.onload=()=>typeof matrixReport==='function'?resolve():reject()
  script.onerror=reject
  document.head.appendChild(script)
 })
 return reportReady
}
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
 $('pairPreview').open=false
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
  return '<a href="/arcana-'+n+'/">'+n+' · '+entries[n-1][0]+'</a> ('+entries[n-1][1]+') · '+math
 }
 const shared=pairRows.map(([k,label,where,ask])=>{
  const left=a.p[k],right=b.p[k],value=reduce(left+right)
  return {label,left,right,value,ask,formula:equationFor(left,right),action:meanings[value-1][1]}
 })
 const spokes=shared.map(({label,value},i)=>{
  const angle=i*Math.PI/4-Math.PI/2
  return '<button type="button" data-spoke="'+i+'" style="left:'+(50+36*Math.cos(angle))+'%;top:'+(50+36*Math.sin(angle))+'%"><b>'+value+'</b>'+label+'</button>'
 }).join('')
 const rows=pairRows.map(([k,label,where,ask],i)=>{
  const m=a.p[k],n=b.p[k],same=m===n
  return `<details class="pairRow" ${k==='Love'?'open':''}><summary><span>${label}</span><b aria-label="Person A, ${m}">${m}</b><b aria-label="Person B, ${n}">${n}</b><span aria-label="Shared value ${shared[i].value}">${shared[i].value}</span></summary>
  <div><small>${where}</small><p><strong>Shared ${label.toLowerCase()} · <a href="/arcana-${shared[i].value}/">${entries[shared[i].value-1][0]}</a></strong><br>${shared[i].formula}</p><p>${shared[i].action}</p><p>A · ${point(a,k)}<br>B · ${point(b,k)}</p>
  <p>${same?'You both have the theme of '+entries[m-1][1]+'. Give one example each before assuming it means the same thing to you.':'Try answering from two angles, '+entries[m-1][1]+' and '+entries[n-1][1]+'. Swap perspectives for a second round.'}</p><strong>${ask}</strong></div></details>`
 }).join('')
 $('duo').innerHTML=`<div class="box"><small>${sample?'Example · July 29, 1994 and February 29, 2000':'Your comparison'} · Combined center</small>
 <h2>${joined} · ${entries[joined-1][0]}</h2><p>${equationFor(x,y)}${joined===13?' · Here Death means a transition. It does not predict a death or breakup.':''}</p>
 <p>${meanings[joined-1][0]}</p><strong>Discuss together · ${entries[joined-1][2]}</strong>
 <p><a href="#shared-${joined}">See an example for shared center ${joined}</a></p>
 <details><summary>Show calculation</summary>${[a,b].map((c,i)=>'<p>Person '+(i?'B':'A')+' · '+equationFor(c.p.A,c.p.B,c.p.C,c.p.D)+'</p>').join('')}<p>Centers · ${equationFor(x,y)}</p></details></div>
 <div class="twins">${tile('Person A · Center',x)}${tile('Person B · Center',y)}</div>
 <section class="box" id="heartConversation"><small>Heart points · A ${a.p.Love} and B ${b.p.Love}</small>
 <h3>What would you actually ask?</h3>
 <p>Shared heart · ${shared[1].formula} · ${entries[shared[1].value-1][0]}. This sum uses the two heart points. The shared center uses the centers.</p>
 <p><strong>${a.p.Love===b.p.Love?'Both hearts':'A · '+entries[a.p.Love-1][1]}</strong> “${heartRequest[a.p.Love-1]}”</p>
 ${a.p.Love===b.p.Love?'<p>Answer separately, then compare. Where did you picture different situations?</p>':'<p><strong>B · '+entries[b.p.Love-1][1]+'</strong> “'+heartRequest[b.p.Love-1]+'”</p><p>Take turns. Each person can change the wording or suggest a different question.</p>'}
 <a href="/love-line/">Find my own heart number →</a></section>
 <h2>Shared chart</h2><p>Choose a point to explore its theme. Each number combines the two values at that position.</p>
<div class="orbit40"><svg aria-hidden="true" viewBox="0 0 360 360" fill="none" stroke="currentColor"><circle cx="180" cy="180" r="130"/><path d="M180 50L310 180 180 310 50 180Z M88 88H272V272H88Z M180 50V310M50 180H310M88 88L272 272M272 88L88 272"/></svg>${spokes}<div id="orbitLabel"></div></div>
<div class="box" id="sharedDetail" aria-live="polite"></div>
<button class="primary" id="savePair" type="button">Download ${sample?'example ':''}PDF</button><p id="pairStatus" role="status">Three pages · Made on this device. Ask before sharing either person’s results.</p>
<div id="sharePair42"></div><h2>Compare eight positions</h2><p>${intro}</p><p>Open any row for the arithmetic and a question. Matching numbers do not measure relationship quality.</p>
 <div class="pairGrid"><div class="pairHead"><span>Position</span><span>A</span><span>B</span><span>Shared</span></div>${rows}</div>`
 const buttons=[...$('duo').querySelectorAll('[data-spoke]')]
 function select(i){
  const {value,label,ask,formula,action}=shared[i],entry=entries[value-1]
  buttons.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))
  $('orbitLabel').innerHTML='<strong>'+value+'</strong>'+entry[0]
  $('sharedDetail').innerHTML='<small>'+label+' · '+formula+'</small><h3>'+entry[0]+' · '+entry[1]+'</h3><p>'+ask+'</p><p>'+action+'</p><a href="/arcana-'+value+'/">Explore Arcana '+value+' →</a>'
 }
 buttons.forEach((el,i)=>el.onclick=()=>select(i))
 select(1)
 if(typeof mountCards==="function")mountCards($('sharePair42'),shared.slice(0,4).map(row=>row.value),true,sample)
 const save=$('savePair'),status=$('pairStatus')
 save.onclick=async()=>{
  save.disabled=true
  status.textContent='Preparing your PDF…'
  try{
   await loadComparisonReport()
   if(!save.isConnected)return
   const blob=new Blob([matrixReport(a,sample,shared)],{type:'application/pdf'})
   const link=document.createElement('a'),url=URL.createObjectURL(blob)
   link.href=url;link.download=sample?'MatrixOfMe_Example_Comparison.pdf':'MatrixOfMe_Compatibility.pdf'
   document.body.appendChild(link);link.click();link.remove()
   setTimeout(()=>URL.revokeObjectURL(url),60000)
   $('pairStatus').textContent='PDF prepared. Check your downloads or PDF preview.'
  }catch{reportReady=null;status.textContent='PDF unavailable. Please try again.'}
  finally{save.disabled=false}
 }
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
 renderPair(...charts,false);window.momComplete?.(form,'compatibility_complete')
}
$('demo').onclick=()=>{form.reset();clearPair();renderPair(chart('1994-07-29'),chart('2000-02-29'),true)}
$('clearData').onclick=()=>{form.reset();clearPair();$('first').focus()}
