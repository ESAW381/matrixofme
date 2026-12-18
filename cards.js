// Only reduced results reach the card renderer. No names, dates or URL parameters.
function drawCard(canvas,values,duo,sample,portrait,extra){
 const w=canvas.width=portrait?1000:1080,h=canvas.height=portrait?1500:1080
 const c=canvas.getContext('2d'),gold='#ffcd92',ivory='#fff7eb',lilac='#d4c9ff'
 const cx=w/2,cy=portrait?590:430,r=portrait?283:222
 const g=c.createRadialGradient(cx,cy,0,cx,cy,h*.72)
 g.addColorStop(0,'#492f71');g.addColorStop(.55,'#201b41');g.addColorStop(1,'#0e1025')
 c.fillStyle=g;c.fillRect(0,0,w,h)
 function line(x,y,u,v,color,width=2){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
 function circle(x,y,r,color,fill){c.beginPath();c.arc(x,y,r,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}c.strokeStyle=color;c.lineWidth=2;c.stroke()}
 function word(s,y,size,color=ivory,font='Georgia',x=cx,max=w-110){c.font=size+'px '+font;c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y,max)}
 for(let i=1;i<170;i++){
  const x=48+(w-96)*((i*137.217)%100)/100,y=46+(h-92)*((i*63.791)%101)/101
  if(Math.hypot(x-cx,y-cy)>r+28)circle(x,y,i%4*.46,'#d4c9ff44')
 }
 c.strokeStyle='#b3927966';c.strokeRect(28,28,w-56,h-56)
 word('M A T R I X   O F   M E',portrait?99:82,26,gold,'Arial')
 word((sample?'Sample · ':'')+(duo?'Shared center':'Destiny Matrix'),portrait?192:148,portrait?64:54)
 circle(cx,cy,r,'#c8b3ff99');circle(cx,cy,r-13,'#c8b3ff44')
 const pt=i=>[cx+r*Math.cos(i*Math.PI/4),cy+r*Math.sin(i*Math.PI/4)]
 for(let i=0;i<8;i++){line(...pt(i),...pt(i+2),'#e5c9acaa');line(...pt(i),...pt(i+3),'#baa4ff77')}
 for(let i=0;i<8;i++)circle(...pt(i),8,gold,'#352750')
 circle(cx,cy,r*.51,gold,'#201934');circle(cx,cy,r*.46,'#b7956755')
 word(values[0],cy+6,r*.59,gold)
 const entry=entries[values[0]-1]
 word(entry[0],portrait?976:732,portrait?78:66)
 word(entry[1].toUpperCase().split('').join(' '),portrait?1050:794,26,lilac,'Arial')
 if(extra){
  const labels=duo?['HEART','MONEY','BALANCE']:['TAIL 1','TAIL 2','TAIL 3']
  labels.forEach((label,i)=>{const x=cx+(i-1)*w*.27;word(label,portrait?1155:855,21,lilac,'Arial',x);word(values[i+1],portrait?1214:912,48,gold,'Georgia',x)})
 }else{
  const words=entry[2].split(' '),mid=Math.ceil(words.length/2)
  word(words.slice(0,mid).join(' '),portrait?1160:866,36,ivory)
  word(words.slice(mid).join(' '),portrait?1215:914,36,ivory)
 }
 line(cx-94,h-121,cx+94,h-121,'#ffcd9277')
 word('Symbolic reflection   ·   '+location.hostname,h-78,24,lilac,'Arial')
 canvas.setAttribute('aria-label',(sample?'Sample ':'')+(duo?'shared center ':'center ')+values[0]+' '+entry[0]+(extra?(duo?', heart, money and balance ':', tail ')+values.slice(1).join(', '):', '+entry[2]))
}
function mountCards(host,values,duo,sample){
 const url=location.origin+(duo?'/compatibility/':'/')
 host.innerHTML='<details class="card42"><summary>'+(sample?'Preview sample card':'Create a shareable card')+'</summary><p>'+(duo?'Only shared numbers appear. Ask both people before sharing.':'The card starts with your center number and symbol.')+' No birth dates appear. Preview the image before sharing.</p><label>Image size<select><option>Instagram square · 1080 × 1080</option><option>Pinterest portrait · 1000 × 1500</option></select></label><label><input type="checkbox"> Include '+(duo?'shared heart, money and balance':'my three tail numbers')+'</label><canvas role="img"></canvas><div class="actions42"><button type="button">Save PNG</button><button type="button" hidden>Share image</button></div><p role="status"></p><p>Share the blank calculator instead. These links leave out your results.</p><div class="actions42"><button type="button">Copy link</button><a target="_blank" rel="noopener noreferrer" href="https://wa.me/?text='+encodeURIComponent(url)+'">WhatsApp link ↗</a></div><p>To send your card on WhatsApp, attach the saved PNG yourself.</p></details>'
 const q=s=>host.querySelector(s),details=q('details'),canvas=q('canvas'),status=q('[role=status]'),[save,share,copy]=host.querySelectorAll('button')
 let file,version=0
 function paint(){
  const current=++version
  file=null;save.disabled=true;share.hidden=true;status.textContent=''
  if(!details.open){canvas.width=1;canvas.height=1;return}
  drawCard(canvas,values,duo,sample,q('select').selectedIndex===1,q('input').checked)
  canvas.toBlob(blob=>{
   if(current!==version||!details.isConnected)return
   if(!blob){status.textContent='Image unavailable. Reopen the preview to retry.';return}
   file=new File([blob],'MatrixOfMe_'+(sample?'Sample_':'')+(duo?'Shared':'Center')+'.png',{type:'image/png'})
   save.disabled=false
   share.hidden=!(navigator.share&&navigator.canShare?.({files:[file]}))
  },'image/png')
 }
 details.ontoggle=paint;q('input').onchange=paint;q('select').onchange=paint
 save.onclick=()=>{
  if(!file)return
  const link=document.createElement('a'),src=URL.createObjectURL(file)
  link.href=src;link.download=file.name;document.body.append(link);link.click();link.remove()
  setTimeout(()=>URL.revokeObjectURL(src),60000)
  status.textContent='PNG prepared. Check your downloads.'
 }
 share.onclick=async()=>{if(file)try{await navigator.share({files:[file]})}catch(e){status.textContent=e.name==='AbortError'?'Sharing canceled.':'Save the PNG and attach it manually.'}}
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(url);status.textContent='Calculator link copied.'}catch{status.textContent=url}}
}

function embedSetup(){
 const panel=document.getElementById('embed42')
 const field=panel.querySelector('textarea')
 field.value='<iframe src="'+location.origin+'/widget/" title="Destiny Matrix mini calculator" width="100%" height="540" style="border:0;border-radius:18px" loading="lazy" referrerpolicy="no-referrer" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"></iframe>'
 panel.querySelector('button').onclick=async()=>{
  const status=panel.querySelector('[role=status]')
  try{await navigator.clipboard.writeText(field.value);status.textContent='Embed code copied.'}
  catch{field.focus();field.select();status.textContent='Copy the selected code.'}
 }
}
