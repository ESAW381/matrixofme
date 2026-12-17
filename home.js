let data=chart('1994-07-29'),selected='E',sample=true
const pos=layout(),keys=[...'ABCDE','D2','D1']
function draw(k='E'){
 selected=k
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
