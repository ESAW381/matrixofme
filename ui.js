(() => {
 const menus=[...document.querySelectorAll('header details')]
 const toc=document.querySelector('.contents')
 const wide=matchMedia('(min-width: 1000px)')
 const links=toc?[...toc.querySelectorAll('a')]:[]
 const headings=links.map(a=>document.getElementById(a.hash.slice(1)))
 const back=document.querySelector('.backtop'),bar=document.getElementById('progress')
 function openSection(hash,focus){
  if(!hash)return
  const target=document.getElementById(hash.slice(1))
  if(!target)return
  for(let node=target;node;node=node.parentElement)if(node.matches('details'))node.open=true
  if(focus){
   const dest=target.matches('details')?target.querySelector('summary'):target
   if(!dest)return
   if(dest.tabIndex<0&&!dest.hasAttribute('tabindex'))dest.tabIndex=-1
   // Let native fragment navigation finish before focusing the disclosure.
   if(dest!==target)requestAnimationFrame(()=>{
    if(target.open&&location.hash===hash)dest.focus({preventScroll:true})
   })
   else dest.focus({preventScroll:true})
  }
 }
 // A direct visit to a lookup entry may have no calculation to return to.
 document.addEventListener('click',e=>{
  const link=e.target.closest('a[data-return]')
  if(!link||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
  const result=document.getElementById(link.dataset.return)
  if(result?.childElementCount)link.hash=result.id
  else link.hash='main'
 })
 if(toc){
  document.addEventListener('click',e=>{
   const link=e.target.closest('a[href^="#"]')
   if(link&&(toc.contains(link)||document.getElementById(link.hash.slice(1))?.matches('details'))&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)openSection(link.hash,true)
  })
  openSection(location.hash,false)
  addEventListener('hashchange',()=>openSection(location.hash,false))
 }
 function sync(){if(toc)toc.open=wide.matches}
 sync()
 wide.addListener(sync)
 for (const m of menus) m.addEventListener('toggle',()=>{if(m.open)menus.forEach(n=>{if(n!==m)n.open=false})})
 document.addEventListener('click',e=>{
  for(const m of menus)if(!m.contains(e.target)||e.target.closest('a'))m.open=false
  if(toc&&!wide.matches&&(!toc.contains(e.target)||e.target.closest('a')))toc.open=false
 })
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return
  const m=menus.find(n=>n.open)||(toc&&toc.open&&!wide.matches?toc:null)
  if(m){m.open=false;m.querySelector('summary').focus()}
 })
 document.addEventListener('focusin',e=>{for(const m of menus)if(!m.contains(e.target))m.open=false})
 let current=-1,waiting=false
 function update(){
  waiting=false
  const top=window.scrollY
  back.hidden=top<650
  bar.style.transform='scaleX('+Math.min(1,top/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'
  if(!toc)return
  let next=-1
  // Contents links follow document order. Skip the remaining layout reads.
  for(const [i,el] of headings.entries()){
   if(!el||!el.getClientRects().length)continue
   if(el.getBoundingClientRect().top>=130)break
   next=i
  }
  if(next===current)return
  if(links[current])links[current].removeAttribute('aria-current')
  current=next
  if(current<0)return
  const item=links[current]
  item.setAttribute('aria-current','location')
  if(wide.matches&&toc.open&&!toc.matches(':hover')){
   const list=item.parentElement
   if(item.offsetTop<list.scrollTop||item.offsetTop+item.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=item.offsetTop-80
  }
 }
 function schedule(){if(!waiting){waiting=true;requestAnimationFrame(update)}}
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 addEventListener('load',schedule)
 update()
})()

;(()=>{
 const get=id=>document.getElementById(id)
 const month=get('mm'),day=get('dd'),year=get('yy'),err=get('err')
 if(!month||!day||!year||!err)return
 const form=month.form
 let invalid
 function reset(){
  if(!invalid)return
  invalid.removeAttribute('aria-invalid')
  invalid=null
  err.textContent=''
 }
 form.addEventListener('input',reset,true)
 form.addEventListener('reset',reset,true)
 form.addEventListener('submit',event=>{
  reset()
  const fail=(field,message)=>{
   event.preventDefault()
   event.stopImmediatePropagation()
   invalid=field
   field.setAttribute('aria-invalid','true')
   err.textContent=message
   field.focus()
  }
  const m=Number(month.value),d=Number(day.value),y=Number(year.value)
  if(!m)return fail(month,'Choose your birth month.')
  if(!/^\d{1,2}$/.test(day.value)||d<1||d>31)return fail(day,'Enter a day from 1 to 31.')
  if(!/^\d{4}$/.test(year.value)||y===0)return fail(year,'Enter a four-digit birth year, for example 1994.')
  const last=[31,y%4===0&&(y%100!==0||y%400===0)?29:28,31,30,31,30,31,31,30,31,30,31][m-1]
  if(d>last)return fail(day,month.selectedOptions[0].text+' has '+last+' days in '+y+'. Check the day or year.')
  const now=new Date()
  if(y>now.getFullYear()||y===now.getFullYear()&&(m>now.getMonth()+1||m===now.getMonth()+1&&d>now.getDate()))
   return fail(y>now.getFullYear()?year:m>now.getMonth()+1?month:day,'Your birth date must be today or earlier.')
 },true)
})()
