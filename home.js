const lineQuestions=`Which skill could save you time this week?|What small gesture could you initiate?
Which assumption about cost deserves a second look?|What did you sense but never ask about?
What would benefit from a little regular care?|What kind of support would feel welcome?
What boundary would protect your time?|Which expectation needs to be spoken aloud?
Who taught you how to think about spending?|Which relationship rule did you inherit?
Which priority did your last purchase reflect?|What choice could you make together?
What does enough look like for this project?|Where do you want to go together?
Who else carries part of the workload?|How do you share the unseen work?
What matters when you ignore other people’s purchases?|How much time alone feels restorative?
Which expense or commitment keeps returning?|What conversation keeps repeating?
When has patience helped you avoid rushing a choice?|What limit could you express gently?
How would you value this task from the other side?|How might the other person describe the same moment?
Which old commitment has served its purpose?|What tradition are you both ready to retire?
What mix of work and rest feels sustainable?|What compromise leaves room for both people?
What reward keeps pulling your attention back?|When does reassurance turn into a habit?
Which plan rests on an assumption you could check?|What would you rebuild after a disagreement?
Which small step would make a long project feel possible?|What shared hope deserves a little attention?
Which estimate would be easier to check than to guess?|What could you ask instead of guessing how they feel?
Whose contribution should be more visible?|What appreciation have you left unspoken?
What did you learn from the last time you made this choice?|Which old decision deserves a fresh conversation?
What would let you call this task complete?|What do you want to celebrate together?
Which idea could you try on a small scale?|What new activity would you both enjoy trying?`.split('\n').map(x=>x.split('|'))
function equation(a,b){
 const n=a+b
 return a+' + '+b+' = '+n+(n>22?' → '+reduce(n):'')
}
function symbol(n){return n+' · '+entries[n-1][0]}
function drawExtras(){
 const {p,love,money}=data,ages=milestones(data)
 const value=(id,n)=>'<span class="bead"><b>'+n+'</b>'+id+'</span>'
 const line=(kind,seq,labels,context)=>{
 const m=kind==='Money',first=m?p.C:p.D
 return '<section class="box"><small>'+kind+' line</small><div class="beads">'+seq.map((n,i)=>value(labels[i],n)).join('')+'</div><h3>'+symbol(seq[1])+'</h3><p>'+context+' '+lineQuestions[seq[1]-1][m?0:1]+'</p><details><summary>Show the three steps</summary><p>1. '+(m?'Year':'Bottom')+' plus center · '+equation(first,p.E)+'</p><p>2. Both lines meet at the balance point · '+equation(p.C2,p.D2)+'</p><p>3. Start plus balance gives the middle · '+equation(seq[0],seq[2])+'</p></details></section>'
 }
 $('lines').innerHTML=line('Money',money,['Start','Money','Balance'],'Think of one recent choice about time or resources.')+line('Love',love,['Start','Love','Balance'],'Think of a conversation with someone close to you.')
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
 $('paper').innerHTML='<small>Matrix of Me · '+(sample?'Sample':'Personal')+' reading</small><h1>Destiny Matrix</h1><h2>Center · '+symbol(p.E)+'</h2><p>'+meanings[p.E-1].join(' ')+'</p><h2>Karmic tail · '+data.tail.join(' – ')+'</h2><strong>'+title+'</strong><p>'+copy+'</p>'+[money,love].map((seq,i)=>'<h2>'+(i?'Love':'Money')+' line · '+seq.join(' – ')+'</h2><p>'+symbol(seq[1])+' · '+lineQuestions[seq[1]-1][i]+'</p>').join('')+'<h2>Age milestones</h2><p>'+ages.map((n,i)=>i*5+' yrs → '+n).join('  /  ')+'</p><p>Digit-sum method 1.0 · Symbolic prompts for reflection only. These numbers cannot predict outcomes.</p>'
}
$('saveReport').onclick=()=>window.print()
let data=chart('1994-07-29'),selected='E',sample=true
const pos=layout(),keys=[...'ABCDE','D2','D1']
function draw(k='E'){
 selected=k
 if(k==="E")drawExtras()
 const [headline,copy]=readings[data.tail.join('-')]
 $('combined').innerHTML='<small>'+(sample?'Example':'Your chart')+' · '+data.tail.join(' – ')+'</small><h3>'+headline+'</h3><p>'+copy+'</p>'
 let p=data.p,svg=''
 for(let r of [388,448,468])svg+='<circle cx="500" cy="500" r="'+r+'" fill="none" stroke="var(--line)" stroke-width="2"/>'
 for(let i=0;i<120;i++)svg+='<path transform="rotate('+i*3+' 500 500)" d="M500 32v'+(i%5?9:21)+'" stroke="var(--soft)" stroke-width="2"/>'
 for(let l of ['ABCDA','FGHIF','AC','BD','FH','GI'])svg+='<polyline points="'+[...l].map(x=>pos[x].join(',')).join(' ')+'" stroke="var(--soft)" stroke-width="2" fill="none"/>'
 svg+='<path d="M500 500V900" stroke="var(--hot)" stroke-width="6"/>'
 for(let id of [...ring,'E','D1','D2']){
 let [x,y]=pos[id],active=k===id,tail=['D','D1','D2'].includes(id),main='ABCDE'.includes(id),r=id==='E'?72:tail?37:main?52:39
 let color=active||tail?'var(--hot)':'var(--accent)'
 svg+='<g data-id="'+id+'" transform="translate('+x+' '+y+')">'+(active?'<circle r="'+(r+7)+'" stroke="'+color+'" fill="none" stroke-width="3"/>':'')+'<circle r="'+r+'" fill="'+(active||main&&!tail?color:'var(--paper)')+'" stroke="'+color+'" stroke-width="3"/><text text-anchor="middle" dy=".34em" font-size="'+(id==='E'?68:main&&!tail?46:36)+'" fill="'+(active||main&&!tail?'var(--bg)':color)+'">'+p[id]+'</text></g>'
 }
 $('art').innerHTML=svg
 $('cap').textContent='Center  '+p.E+'　 /　 Karmic tail  '+data.tail.join(' – ')
 $('label').textContent=sample?'Explore the example':'Explore your result'
 $('badge').textContent=sample?'Example · 29 July 1994':'Your Destiny Matrix'
 const buttons=ids=>ids.map(id=>'<button data-pt="'+id+'" aria-pressed="'+(id===k)+'">'+(names[id]||({F:'Upper left',G:'Upper right',H:'Lower right',I:'Lower left'})[id])+' '+p[id]+'</button>').join('')
 $('tabs').innerHTML=buttons(['E','D2','D1','D','A','B','C'])
 $('allpts').innerHTML=buttons([...'FGHI'])
 let t=data.trace[k],r=reading(k,p[k]),work=t.inputs.map(x=>typeof x==='string'?p[x]:x).join(' + '),n=t.total
 if(t.inputs.length>1)work+=' = '+n
 while(n>22){work+=' → '+String(n).split('').join(' + ');n=digits(n);work+=' = '+n}
 $('explain').innerHTML='<small>'+(names[k]||({F:'Upper left',G:'Upper right',H:'Lower right',I:'Lower left'})[k])+' · '+r.theme+'</small><h3>'+p[k]+' · '+r.name+'</h3><p>'+r.context+'. '+r.question+'</p><details><summary>Explore this symbol</summary><p>'+meanings[p[k]-1][0]+'</p><p>'+meanings[p[k]-1][1]+'</p></details><details><summary>Show calculation</summary>'+work+'</details>'
}
function focusEl(id){$(id).focus({preventScroll:true});$(id).scrollIntoView({block:'start'})}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,[data-id]');if(!b)return
 const {theme,go,pt,id}=b.dataset
 if(go){$(go).open=true;$(go).querySelector('summary').focus();$(go).scrollIntoView()}
 if(pt||id){draw(pt||id);if(id)focusEl('panel');else document.querySelector('[data-pt="'+pt+'"]').focus({preventScroll:true})}
})
$('tailBtn').onclick=()=>{draw('D2');focusEl('panel')}
$('demo').onclick=()=>{document.querySelector('form').reset();sample=true;data=chart('1994-07-29');$('err').textContent='';draw();focusEl('fig')}
document.querySelector('form').onsubmit=e=>{e.preventDefault();try{
const d=$('dd').value,y=$('yy').value,m=$('mm').value
if(!/^\d{1,2}$/.test(d)||!m||!/^\d{4}$/.test(y))throw Error()
data=chart([y,m.padStart(2,'0'),d.padStart(2,'0')].join('-'));sample=false;$('err').textContent='';draw();focusEl('fig')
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
