const lineForm=document.querySelector('form'), moneyMode=lineForm.dataset.kind==='money'
const example=moneyMode?'1990-01-03':'1992-06-23'
function sum(a,b){return a+' + '+b+' = '+(a+b)+(a+b>22?' → '+reduce(a+b):'')}
function resetLine(){
 $('answer').textContent=''
 $('err').textContent=''
}
function renderLine(date,sample){
 const c=chart(date),p=c.p,line=moneyMode?c.money:c.love
 const labels=['Start',moneyMode?'Money':'Heart','Balance']
 const beads=line.map((n,i)=>'<span class="bead"><b>'+n+'</b>'+labels[i]+'</span>').join('')
 const sun=moneyMode?line.indexOf(19):-1
 const position=['start','middle','balance'][sun]
 const guide=sun<0?'':'<p class="sunLink"><a href="#sun-'+position+'">19 at the '+position+' · See what this means →</a></p>'
 const mid=line[1],symbol=entries[mid-1]
 const invitation=moneyMode?'':'<div class="insight" id="heartRequest"><strong>One way to ask</strong><p>“'+heartRequest[mid-1]+'”</p><p>Try changing the wording to fit your situation. <a href="#ideal-partner">What can this tell me about an ideal partner?</a></p></div><p>See both heart numbers and the shared center. <a href="/compatibility/">Compare two birth dates →</a></p>'
 $('answer').innerHTML='<section class="box"><small>'+(sample?'Worked example':'Your result')+'</small><div class="beads">'+beads+'</div>'+guide+'<h2>'+(moneyMode?(sun>=0?'Money point '+mid:mid):'Heart '+mid)+' · '+symbol[0]+'</h2><p>'+lineQuestions[mid-1][moneyMode?0:1]+'</p>'+invitation+(moneyMode?'':'<p><a href="#heart-'+mid+'">See a worked example for heart '+mid+'</a></p>')+'<details><summary>Check my numbers</summary><p>Center · '+p.E+' / Year · '+p.C+' / Bottom · '+p.D+'</p><p>Money start · '+sum(p.C,p.E)+'</p><p>Love start · '+sum(p.D,p.E)+'</p><p>Balance · '+sum(p.C2,p.D2)+'</p><p>'+labels[1]+' · '+sum(line[0],p.X)+'</p></details><p><a href="/arcana-'+mid+'/">Explore '+symbol[0]+'</a></p></section>'
 $('answer').focus()
}
lineForm.oninput=resetLine
lineForm.onsubmit=e=>{
 e.preventDefault();resetLine()
 const d=$('dd').value,m=$('mm').value,y=$('yy').value
 let date=[y,m.padStart(2,'0'),d.padStart(2,'0')].join('-')
 try{
 if(!m||!/^\d{1,2}$/.test(d)||!/^\d{4}$/.test(y))throw Error()
 chart(date)
 }catch{ $('err').textContent='Enter a valid date on or before today.';return }
 renderLine(date,false)
}
$('demo').onclick=()=>{lineForm.reset();resetLine();renderLine(example,true)}
$('clearData').onclick=()=>{lineForm.reset();resetLine();$('mm').focus()}

