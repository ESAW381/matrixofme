const pathForm=document.querySelector('form')
const talentMode=pathForm.dataset.kind==='talent'
const prompts=`starting with available tools|Build a rough sample using only what is on your desk.|What could you begin before anyone grants permission?
noticing subtle cues|Listen to a conversation and separate what you heard from what you inferred.|What are you assuming that someone could clarify?
caring for unfinished work|Revisit a neglected project and give it one useful hour.|What would keep growing with a little regular attention?
creating structure|Write a checklist that a newcomer can follow without calling you.|Which rule protects people and which just adds work?
explaining a technique|Teach a shortcut and ask the learner to show it back to you.|What knowledge would you like to pass on?
choosing between competing values|Compare two real options and write down what each would cost in time.|Which choice would you still respect if nobody saw it?
setting a direction|Describe a clear finish line before starting a group task.|What destination would make a change of pace worthwhile?
checking fairness|List every task behind a shared meal, including cleanup.|Whose effort has gone uncounted?
working independently|Spend twenty minutes on a problem before collecting other opinions.|When does quiet help you form your own view?
recognizing cycles|Compare three similar weeks and look for a repeated bottleneck.|What keeps coming back despite changes in the people involved?
using patience under pressure|Repeat a difficult task at half speed and count the corrections.|Where could a gentler pace improve the outcome?
changing perspective|Try following your own instructions as a first-time user.|What would look different from the other side of the desk?
ending outdated routines|Retire one unused checklist after checking who depends on it.|What deserves a careful handover before you let go?
balancing competing needs|Move ten minutes from one activity to another and compare the results.|Which two needs could share the same hour?
recognizing incentives|Switch off one optional reminder and see whether the habit survives.|What reward might be pulling attention away from the real goal?
spotting fragile assumptions|Rehearse what happens when the usual organizer is away.|Which part of a plan needs a backup?
turning hopes into small steps|Make a one-day version of a project that feels years away.|What small piece of progress would restore confidence?
working through uncertainty|Write two explanations for an unexpected result and check one detail.|What evidence would change your first impression?
making work visible|Show a before-and-after example and credit the people involved.|Whose contribution deserves to be seen?
learning from past attempts|Review one decision using only the information you had at the time.|What would you change if you tried again?
bringing work to completion|Hand a finished task to its next user and watch for missing pieces.|What still needs to happen before you can call this finished?
trying unfamiliar approaches|Run a small experiment with an agreed stopping point.|What could you test without a long commitment?`.split('\n').map(s=>s.split('|'))
const pathIds=talentMode?['B','B1','B2']:['Personal','Social','Spiritual','Planetary']
const pathLabels=talentMode?['Top','Middle','Inner']:['Personal','Social','Spiritual','Planetary']
function showPath(c,sample){
 const p=c.p
 const labels={A:'Day',B:'Month',C:'Year',D:'Bottom',E:'Center',F:'Upper left',G:'Upper right',H:'Lower right',I:'Lower left',B2:'Inner',B1:'Middle',Male:'First diagonal',Female:'Second diagonal'}
 const steps=talentMode?['A','B','C','D','E','B2','B1']:['A','B','C','D','F','G','H','I','Sky','Earth','Personal','Male','Female','Social','Spiritual','Planetary']
 const work=steps.map(k=>{
  const t=c.trace[k],v=t.inputs.map(i=>typeof i==='string'?p[i]:i)
  return '<li><strong>'+(labels[k]||k)+'</strong> · '+v.join(' + ')+(v.length>1?' = '+t.total:'')+(t.total>22?' → '+p[k]:'')+'</li>'
 }).join('')
 const values=pathIds.map(k=>p[k])
 const tiles=values.map((v,i)=>`<button type="button" data-slot="${i}" aria-controls="pathReading">${pathLabels[i]}<b>${v}</b>${entries[v-1][0]}</button>`).join('')
 const summary=talentMode?'Start with '+prompts[p.B-1][0]+', practice '+prompts[p.B1-1][0]+' and look for a chance to apply it through '+prompts[p.B2-1][0]+'.':'Compare your own priorities around '+prompts[p.Personal-1][0]+' with the role you play in groups around '+prompts[p.Social-1][0]+'.'
 const repeat=new Set(values).size<values.length?'<p>A symbol appears more than once. Try the question in each setting before deciding whether the same idea fits both.</p>':''
 const out=$('answer')
 out.innerHTML=`<div class="box"><small>${sample?'Example · June 23, 1992':'Your result'}</small><h2>${talentMode?'Talent line':'Life purpose'} · ${values.join('–')}</h2><p>${summary}</p><p>Choose a position to explore it.</p><div class="pathTiles ${talentMode?'triple':''}">${tiles}</div><div id="pathReading" aria-live="polite"></div>${repeat}<details><summary>Show calculation</summary><ol>${work}</ol><p>Keep numbers through 22. Add the digits of larger totals before continuing.</p></details></div>`
 const buttons=out.querySelectorAll('[data-slot]')
 function select(i){
  const n=values[i],q=prompts[n-1]
  const lead=talentMode?['Think of a task you often volunteer to start.','Choose a technique you could practice twice this week.','Look for a situation where someone else could use the result.']:['Think about a decision you can make on your own.','Picture a team or household you belong to.','Consider a value you want your daily routine to reflect.','Look beyond your usual circle to someone affected by the work.']
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  $('pathReading').innerHTML=`<h3>${pathLabels[i]} · ${entries[n-1][0]}</h3><p>${lead[i]} ${q[2]}</p><p><strong>Try this</strong> · ${q[1]}</p><a href="/arcana-${n}/">Read about ${n} · ${entries[n-1][0]} →</a>`
 }
 buttons.forEach((b,i)=>b.onclick=()=>select(i))
 select(0);out.focus()
}
function clearPath(){$('answer').textContent='';$('err').textContent=''}
pathForm.oninput=clearPath
pathForm.onsubmit=e=>{
 e.preventDefault();clearPath()
 const d=$('dd').value,m=$('mm').value,y=$('yy').value
 let c
 try{
  if(!m||!/^\d{1,2}$/.test(d)||!/^\d{4}$/.test(y))throw Error()
  c=chart([y,m.padStart(2,'0'),d.padStart(2,'0')].join('-'))
 }catch{$('err').textContent='Enter a valid birth date on or before today.';return}
 showPath(c,false)
}
$('demo').onclick=()=>{pathForm.reset();clearPath();showPath(chart('1992-06-23'),true)}
$('clearData').onclick=()=>{pathForm.reset();clearPath();$('mm').focus()}
