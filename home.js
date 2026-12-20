let renderedChart43
function equation(a,b){
 const n=a+b
 return a+' + '+b+' = '+n+(n>22?' → '+reduce(n):'')
}
function symbol(n){return n+' · '+entries[n-1][0]}
function drawExtras(){
 if(typeof mountCards==="function"&&previousCard42!==data){
  previousCard42=data
  mountCards($('share42'),[data.p.E,...data.tail],false,sample)
 }
 if(typeof renderReading==='function')renderReading(data,sample)
 $('downloadReading').textContent=sample?'Download sample PDF':'Download my PDF'
 $('reportStatus').textContent='6 pages · Created on this device'
 const {p,love,money}=data,ages=milestones(data)
 const value=(id,n)=>'<span class="bead"><b>'+n+'</b>'+id+'</span>'
 const line=(kind,seq,labels,context)=>{
 const m=kind==='Money',first=m?p.C:p.D
 const sun=m?seq.indexOf(19):-1
 const position=['start','middle','balance'][sun]
 const guide=sun<0?'':'<p><a href="/money-line/#sun-'+position+'">What does 19 at the '+position+' mean? →</a></p>'
 return '<section class="box" tabindex="-1" id="'+kind+'Line43"><small>'+kind+' line</small><div class="beads">'+seq.map((n,i)=>value(labels[i],n)).join('')+'</div><h3>'+symbol(seq[1])+'</h3><p>'+context+' '+lineQuestions[seq[1]-1][m?0:1]+'</p>'+guide+'<details><summary>Show the three steps</summary><p>1. '+(m?'Year':'Bottom')+' plus center · '+equation(first,p.E)+'</p><p>2. Both lines meet at the balance point · '+equation(p.C2,p.D2)+'</p><p>3. Start plus balance gives the middle · '+equation(seq[0],seq[2])+'</p></details></section>'
 }
 window.mountChartPaths?.($('pathWalk'),data)
 $('lines').innerHTML=line('Money',money,['Start','Money','Balance'],'Think of one recent choice about time or resources.')+line('Love',love,['Start','Love','Balance'],'Think of a conversation with someone close to you.')
 const talents=[p.B,p.B1,p.B2].join('–'),purposes=[p.Personal,p.Social,p.Spiritual,p.Planetary].join('–')
 $('pathSummary').innerHTML='<section class="box" tabindex="-1" id="talent43"><small>Talent line</small><h3>'+talents+'</h3><p>Top · Middle · Inner</p><a href="/talent-line/">Explore your talent line →</a></section><section class="box" tabindex="-1" id="purpose43"><small>Life purpose</small><h3>'+purposes+'</h3><p>Personal · Social · Spiritual · Planetary</p><a href="/life-purpose/">Explore four purposes →</a></section>'
 $('scope').textContent=sample?'Sample chart · July 29, 1994':'Your chart'
 $('ageGrid').innerHTML=ages.map((n,i)=>'<button type="button" data-age="'+i+'" aria-pressed="false">Age '+i*5+'<strong>'+n+'</strong></button>').join('')
 function pick(i){
 const j=Math.floor(i/2),points=['day','upper left','month','upper right','year','lower right','bottom','lower left']
 $('ageRead').innerHTML='<h3>Age '+i*5+' · '+symbol(ages[i])+'</h3><p>'+(i%2?'Midpoint between '+points[j]+' and '+points[(j+1)%8]+' · '+equation(ages[i-1],ages[(i+1)%16]):'Outer point · '+points[j])+'</p><p>'+entries[ages[i]-1][2]+'</p>'
 document.querySelectorAll('[data-age]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.age)===i))
 }
 $('ageGrid').onclick=e=>{const b=e.target.closest('[data-age]');if(b)pick(Number(b.dataset.age))}
 pick(0)
 const [title,copy]=readings[data.tail.join('-')]
 $('paper').innerHTML='<small>Matrix of Me · '+(sample?'Sample':'Personal')+' reading</small><div class="printTitle">Destiny Matrix</div><h2>Center · '+symbol(p.E)+'</h2><p>'+meanings[p.E-1].join(' ')+'</p><h2>Karmic tail · '+data.tail.join(' – ')+'</h2><strong>'+title+'</strong><p>'+copy+'</p>'+[money,love].map((seq,i)=>'<h2>'+(i?'Love':'Money')+' line · '+seq.join(' – ')+'</h2><p>'+symbol(seq[1])+' · '+lineQuestions[seq[1]-1][i]+'</p>').join('')+'<h2>Talent line · '+talents+'</h2><p>Life purpose · '+purposes+'</p><h2>Age milestones</h2><p>'+ages.map((n,i)=>i*5+' yrs → '+n).join('  /  ')+'</p><p>Digit-sum method 1.0 · Symbolic prompts for reflection only. These numbers cannot predict outcomes.</p>'
}
$('saveReport').onclick=()=>window.print()
let lastTail43,lastOverview,previousCard42
let data=chart('1994-07-29'),selected='E',sample=true
const pos=layout(),keys=[...'ABCDE','D2','D1']
function draw(k='E'){
 selected=k
 if(k==="E"&&lastOverview!==data){
  drawExtras()
  const overview=$('overview43')
  overview.hidden=sample
  $('sampleLink42').hidden=!sample
  overview.replaceChildren()
  if(!sample){
   const center=entries[data.p.E-1]
   const item=(label,value,target)=>'<a href="#'+target+'"><span>'+label+' ↓</span><strong>'+value+'</strong></a>'
   overview.innerHTML='<div><small>Your center · '+center[1]+'</small><h2>'+data.p.E+' · '+center[0]+'</h2><p>'+center[2]+'</p><a href="/arcana-'+data.p.E+'/" target="_blank" rel="noopener">Explore center '+data.p.E+' (new tab) ↗</a></div><div class="shortcuts43">'+
    item('Center reading',center[0],'panel')+item('Karmic tail',data.tail.join('–'),'combined')+
    item('Love line',data.love.join('–'),'LoveLine43')+item('Money line',data.money.join('–'),'MoneyLine43')+
    item('Talent line',[data.p.B,data.p.B1,data.p.B2].join('–'),'talent43')+
    item('Life purpose',[data.p.Personal,data.p.Social,data.p.Spiritual,data.p.Planetary].join('–'),'purpose43')+
    '</div><a class="readingJump" href="#connected42">See how these numbers connect →</a><button type="button">Clear my chart</button>'
   overview.querySelector('button').onclick=()=>$('clearData').click()
   overview.querySelector('a').onclick=()=>draw('E')
  }
  lastOverview=data
 }
 const [headline,copy]=readings[data.tail.join('-')]
 if(!lastTail43||lastTail43!==data)$('combined').innerHTML='<small>'+(sample?'Example':'Your chart')+' · '+data.tail.join(' – ')+'</small><h3>'+headline+'</h3><p>' +copy+'</p><a href="/karmic-tail/'+data.tail.join('-')+'/">Explore this sequence →</a>'+frequencyPanel(data.tail.join('-'),data.p.E,sample)
 lastTail43=data
 const p=data.p,svg=chartArtwork(p,k)
 $('art').innerHTML=svg
 if(renderedChart43!==data){
  $('tourStart').textContent=sample?'Walk through the sample chart →':'Walk through my chart →'
  $('art').setAttribute('aria-label','Destiny Matrix. Center '+p.E+'. Clockwise from the left, '+ring.map(id=>p[id]).join(', ')+'. Karmic tail '+data.tail.join(', ')+'. Use the position buttons to explore.')
  $('cap').innerHTML='<span>Center <b>'+p.E+'</b></span><span>Karmic tail <b>'+data.tail.join('–')+'</b></span>'
  $('label').textContent=sample?'Explore the example':'Explore your result'
  $('badge').textContent=sample?'Example · 29 July 1994':'Your Destiny Matrix'
  const buttons=ids=>ids.map(id=>'<button data-pt="'+id+'" aria-pressed="'+(id===k)+'">'+(names[id]||({F:'Upper left',G:'Upper right',H:'Lower right',I:'Lower left'})[id])+' '+p[id]+'</button>').join('')
  $('tabs').innerHTML=buttons(['E','D2','D1','D','A','B','C'])
  $('allpts').innerHTML=buttons([...'FGHI'])
  renderedChart43=data
 }else{
  for(const btn of document.querySelectorAll('#panel [data-pt]')){
   const pressed=String(btn.dataset.pt===k)
   if(btn.getAttribute('aria-pressed')!==pressed)btn.setAttribute('aria-pressed',pressed)
  }
 }
 let t=data.trace[k],r=reading(k,p[k]),work=t.inputs.map(x=>typeof x==='string'?p[x]:x).join(' + '),n=t.total
 if(t.inputs.length>1)work+=' = '+n
 while(n>22){work+=' → '+String(n).split('').join(' + ');n=digits(n);work+=' = '+n}
 const positionLabel=names[k]||({F:'Upper left',G:'Upper right',H:'Lower right',I:'Lower left'})[k]
 const link=$('pointGuide')
 if(link){
  link.href='/arcana-'+p[k]+'/'
  link.textContent=positionLabel+' · '+p[k]+' · '+r.name+' ↗'
  link.setAttribute('aria-label',positionLabel+' '+p[k]+' · '+r.name+' guide, opens in a new tab')
 }
 $('explain').innerHTML='<small>'+positionLabel+' · '+r.theme+'</small><h3>'+p[k]+' · '+r.name+'</h3><p>'+r.context+'. ' +r.question+'</p><p><a href="/arcana-'+p[k]+'/" target="_blank" rel="noopener">Read Arcana '+p[k]+' · '+r.name+' (new tab) ↗</a></p><details><summary>Explore this symbol</summary><p>'+meanings[p[k]-1][0]+'</p><p>'+meanings[p[k]-1][1]+'</p></details><details><summary>Show calculation</summary>'+work+'</details><p><a href="#read-17">Try the four-line worksheet</a> · <a href="/how-to-read/#arcana-'+p[k]+'" target="_blank" rel="noopener">Find '+r.name+' in the guide (new tab)</a></p>'
}
function focusEl(id){$(id).focus({preventScroll:true});$(id).scrollIntoView({block:'start'})}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,[data-id]');if(!b)return
 const {theme,go,pt,id}=b.dataset
 if(go){$(go).open=true;$(go).querySelector('summary').focus();$(go).scrollIntoView()}
 if(pt||id){draw(pt||id);if(id)focusEl('panel');else document.querySelector('[data-pt="'+pt+'"]').focus({preventScroll:true})}
})
$('tailBtn').onclick=()=>{draw('D2');focusEl('panel')}
$('demo').onclick=()=>{
 document.querySelector('form').reset()
 $('err').textContent=''
 // The first paint already includes the example. Keep that chart when it is current.
 if(!sample){sample=true;data=chart('1994-07-29');draw()}
 else if(selected!=='E')draw()
 focusEl('fig')
}
document.querySelector('form').onsubmit=e=>{e.preventDefault();try{
const d=$('dd').value,y=$('yy').value,m=$('mm').value
if(!/^\d{1,2}$/.test(d)||!m||!/^\d{4}$/.test(y))throw Error()
data=chart([y,m.padStart(2,'0'),d.padStart(2,'0')].join('-'));sample=false;$('err').textContent='';draw();focusEl('fig');window.momComplete?.(e.currentTarget,'personal_complete')
}catch{$('err').textContent='Enter a valid birth date on or before today.'}}
draw()

document.querySelector('form').oninput=()=>{
 $('err').textContent=''
 if(!sample){sample=true;data=chart('1994-07-29');draw()}
}

$('clearData').onclick=()=>{
 document.querySelector('form').reset()
 sample=true;data=chart('1994-07-29');$('err').textContent='';draw();$('mm').focus()
}

let pdfReady
function loadReport(){
 if(!pdfReady)pdfReady=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='/report.js'
  script.onload=()=>typeof matrixReport==='function'?resolve():reject()
  script.onerror=reject
  document.head.appendChild(script)
 })
 return pdfReady
}
$('downloadReading').onclick=async()=>{
 const btn=$('downloadReading'),status=$('reportStatus'),chartAtClick=data
 btn.disabled=true
 status.textContent='Preparing your PDF…'
 try{
  await loadReport()
  if(data!==chartAtClick)return

  const blob=new Blob([matrixReport(data,sample)],{type:'application/pdf'})
  const url=URL.createObjectURL(blob),a=document.createElement('a')
  a.href=url;a.download=sample?'MatrixOfMe_Sample.pdf':'MatrixOfMe_Reading.pdf'
  document.body.appendChild(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(url),60000)
  status.textContent=(sample?'Sample':'Personal')+' PDF prepared. Check your downloads or the PDF preview.'

 }catch{
  pdfReady=null
  if(data===chartAtClick)status.textContent='PDF could not be prepared. Choose Print and select Save as PDF if available.'
 }finally{btn.disabled=false}
}

if(typeof embedSetup==="function")embedSetup()

function chartArtwork(p,k){
 let svg=''
 for(let l of ['ABCDA','FGHIF','AC','BD','FH','GI'])svg+='<polyline points="'+[...l].map(x=>pos[x].join(',')).join(' ')+'" stroke="#a29acb" stroke-width="2.5" fill="none"/>'
 svg+='<path d="M500 500V900" stroke="var(--hot)" stroke-width="6"/>'
 for(let id of [...ring,'E','D1','D2']){
 let [x,y]=pos[id],active=k===id,tail=['D','D1','D2'].includes(id),main='ABCDE'.includes(id),r=id==='E'?72:tail?46:main?56:48
 // Space the three tail labels evenly in the interactive diagram.
 if(id==='D1')y=790
 if(id==='D2')y=680
 let color=active||tail?'var(--hot)':'var(--accent)'
 svg+='<g data-id="'+id+'" transform="translate('+x+' '+y+')">'+(active?'<circle r="'+(r+7)+'" stroke="'+color+'" fill="none" stroke-width="3"/>':'')+'<circle r="'+r+'" fill="'+(active||main&&!tail?color:'var(--paper)')+'" stroke="'+color+'" stroke-width="3"/><text text-anchor="middle" dy=".34em" font-size="'+(id==='E'?70:main&&!tail?53:46)+'" fill="'+(active||main&&!tail?'var(--bg)':color)+'">'+p[id]+'</text></g>'
 }
 return svg
}
