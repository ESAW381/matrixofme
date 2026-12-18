// Read the same chart and trace as the main calculator. Discard its view on close.
;(()=>{
 const dialog=$('chartTour'),launch=$('tourStart'),picker=$('tourPick')
 if(!dialog||!launch||typeof dialog.showModal!=='function')return
 const steps=[
 ['E','Center','The four outer points meet here. Use this symbol as a starting question, then see how it changes in other positions.','Add the day, month, year and bottom points.'],
 ['A','Day · left','This is the first point on the age ring. Think of a time you took the first step without knowing how things would turn out.','Use the day of birth.'],
 ['B','Month · top','The talent line begins here. Think about a skill you enjoy practicing even when nobody is watching.','Use the month number, from January (1) to December (12).'],
 ['C','Year · right','The money line starts one step inward from here. Add this point to the center to find its starting value.','Add the four digits of the birth year.'],
 ['D','Bottom · tail 3','This is the last number of the karmic tail. It also contributes to the center. Next, go back up to the first point below the center.','Add the day, month and year points.'],
 ['D2','Tail 1 · below center','Read the gold line from the center down, skipping the center itself. This first number suggests a pattern to notice.','Add the center and bottom.'],
 ['D1','Tail 2 · middle','This middle point is a prompt to consider how a pattern repeats. Read the three points in order before interpreting them together.','Add the first tail point and the bottom.'],
 ['F','Upper left','This corner joins the day and month. How does the way you begin a task affect how you practice it?','Add the left and top points.'],
 ['G','Upper right','Here the month meets the year. Think of a skill that helped you use limited time or materials well.','Add the top and right points.'],
 ['H','Lower right','Trace the diagonal back to the upper left. Compare what helps you get started with what helps you keep going.','Add the right and bottom points.'],
 ['I','Lower left','Follow the other diagonal to the upper right. Which part of a familiar routine would you try differently next time?','Add the bottom and left points.']
 ]
 let index=0
 steps.forEach(([,name],i)=>picker.add(new Option((i+1)+' · '+name,i)))
 function show(i){
  index=Math.max(0,Math.min(steps.length-1,i))
  const [id,name,lesson,rule]=steps[index],{p,trace,tail}=data,n=p[id],entry=entries[n-1]
  const stage=(index+1)+' of '+steps.length
  picker.selectedIndex=index
  $('tourProgress').value=index+1
  $('tourStep').textContent=stage
  $('tourBack').disabled=index===0
  $('tourNext').textContent=index===steps.length-1?'Finish →':'Next →'
  const art=$('tourArt')
  art.innerHTML=chartArtwork(p,id)
  art.querySelectorAll('g[data-id]').forEach(point=>{
   const key=point.dataset.id
   point.removeAttribute('data-id')
   point.dataset.tour=key
   point.style.opacity=key===id?'1':'.68'
   if(key===id){
    const halo=point.querySelector('circle')
    halo.setAttribute('stroke','#fff6dd')
    halo.setAttribute('stroke-width','10')
    halo.setAttribute('r',Number(halo.getAttribute('r'))+10)
   }
  })
  art.setAttribute('aria-label',name+' highlighted, '+n+' · '+entry[0])
  let extra=''
  if(id==='C')extra=' Money line start: '+p.C2+'.'
  if(id==='D1')extra=' '+tail.join(' – ')+' · '+readings[tail.join('-')][0]+'.'
  if(id==='H')extra=' Upper left: '+p.F+'.'
  if(id==='I')extra=' Upper right: '+p.G+'.'
  $('tourReading').innerHTML='<small>Step '+stage+' · '+entry[1]+'</small><h2>'+n+' · '+entry[0]+'</h2><p>'+lesson+extra+'</p><p class="tourPrompt">'+entry[2]+'</p>'
  const t=trace[id]
  let total=t.total,work=t.inputs.map(v=>typeof v==='string'?p[v]:v).join(' + ')
  if(t.inputs.length>1)work+=' = '+total
  while(total>22){work+=' → '+String(total).split('').join(' + ');total=digits(total);work+=' = '+total}
  $('tourMath').open=false
  $('tourFormula').textContent=rule+' '+work+'. '+(t.total>22?'For totals over 22, add the digits until the result is 22 or less.':'Keep values from 1 to 22.')
  dialog.scrollTop=0
 }
 function reset(){
  $('tourArt').replaceChildren()
  $('tourReading').replaceChildren()
  $('tourFormula').textContent=''
  $('tourMath').open=false
 }
 launch.onclick=()=>{
  $('tourTitle').textContent=sample?'Sample chart walkthrough':'Your chart walkthrough'
  show(0);dialog.showModal();picker.focus({preventScroll:true})
 }
 dialog.onclose=reset
 $('tourClose').onclick=()=>dialog.close()
 picker.onchange=()=>show(picker.selectedIndex)
 $('tourArt').onclick=e=>{const g=e.target.closest('[data-tour]');if(g)show(steps.findIndex(row=>row[0]===g.dataset.tour))}
 function next(){
  if(index<steps.length-1)show(index+1)
  else{dialog.close();focusEl('connected42')}
 }
 $('tourNext').onclick=next
 $('tourBack').onclick=()=>{show(index-1);if(!index)$('tourNext').focus({preventScroll:true})}
 dialog.addEventListener('keydown',e=>{
  if(e.target===picker||e.altKey||e.ctrlKey||e.metaKey)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   show(index+(e.key==='ArrowRight'?1:-1))
   if(document.activeElement===document.body)$('tourNext').focus()
  }
 })
 launch.hidden=false
})()
