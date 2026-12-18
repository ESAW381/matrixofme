// Local PDF 1.4 writer. All stream content is ASCII, including escaped WinAnsi text.
function matrixReport(c,isSample,comparison=null){
 const {p,tail,love,money}=c
 const lineCopy=[["One person may always start the conversation. Leave room for the other person to choose the time or suggest the plan.", "Before buying another tool, try one small job with what you have. The result can show where a purchase would genuinely help."], ["A quiet response can have several meanings. Describe the change you noticed and let the other person explain it.", "An estimate that feels incomplete deserves a closer look. Ask which charges are included and which depend on the final scope."], ["Care can mean doing a task or simply staying nearby while someone else does it. Ask which would feel welcome today.", "Notice the maintenance behind a successful project. Give repairs, restocking and training a place in the schedule."], ["An agreement about calls or visits works best when both people can suggest changes. Check how the routine feels on a busy day.", "A spending limit can simplify shared decisions. Agree on who can change it and what happens when an exception comes up."], ["Families can teach different rules about affection. Explain what a familiar gesture meant in your home before expecting it from someone else.", "A rule passed down by a mentor may have suited a different kind of work. Identify the problem it originally solved."], ["A quick yes can hide a preference. Each person can name one thing they would like before deciding together.", "Compare two uses for the same hour or amount of money. Write down what each option would mean giving up."], ["A shared destination can hide different ideas about pace. Decide what reaching the goal together would look like.", "Put one quality check beside a speed target. Finishing sooner is less useful when the work needs to be done twice."], ["Count preparation and cleanup when dividing a task. A fair split can look different once that work becomes visible.", "Look at who receives the benefit of a discount and who spends the extra time making the arrangement work."], ["A little space can help a difficult conversation. Agree on when to return so neither person has to guess.", "Make your own estimate before looking at someone else's. Differences can reveal tasks one person has missed."], ["Notice when the same argument returns. A change to the routine just before it starts may help more than another debate.", "Compare a busy week with the same period last year. A recurring peak can be easy to mistake for a lasting change."], ["Patience can mean slowing down a tense exchange or pausing it. Decide together how to signal when a break would help.", "Repeated overtime may hide a planning problem. Compare the original estimate with the time spent on revisions."], ["Retell a disagreement from the other person's perspective. Let them correct the account before you offer your own.", "Read an invoice as someone seeing the project for the first time. Check which words would need an explanation."], ["An old ritual can lose its purpose as circumstances change. Ask what you both want to keep. This symbol cannot predict a breakup.", "Before closing an old project, list outstanding promises and decide who will take care of each one."], ["Try a small change to the mix of shared and separate time. Check with each other after a week.", "Shift a little time between two competing tasks. Compare the effect on both queues before making a lasting change."], ["A daily habit may feel comforting to one person and compulsory to the other. Ask whether both still want to keep it.", "A limited offer can make a purchase feel urgent. Consider whether the item would still serve a purpose without the countdown."], ["A missed arrangement can expose an assumption both people made. Agree on how to confirm the next plan.", "Test one dependency in a project. What could still be delivered if the usual supplier were unavailable?"], ["Describe one ordinary day in a future you hope to share. Look for a small part you could try together now.", "A trial run can give a distant goal a useful first measure. Decide what you want to learn before committing resources."], ["A short message leaves room for several stories. Start with what was actually said and ask for the detail you still need.", "A vague quote can hide different expectations. List the delivery date, revisions and final files before comparing prices."], ["Before sharing a happy moment publicly, ask how the other person would like to celebrate it.", "A finished result can hide hours of preparation. Show one concrete step that helps someone understand the work involved."], ["Revisit a promise after the next opportunity to keep it. Talk about what changed in practice.", "Review a past decision using the information available at the time. Separate what you knew from what you learned later."], ["Two people can have different ideas of when a shared task is done. Name the final step each of you has in mind.", "After delivery, check for unrecorded expenses and missing instructions. Ask the next person to try using the result."], ["Choose a new activity with an easy way to stop. Make room for both people to decide whether to repeat it.", "Try a sample under realistic conditions before ordering a batch. Note the time and materials it takes to use."]]
 const pages=[],ink='211d39',plum='644e93',gold='ffcf90',light='ddd6fc',white='ffffff',gray='56526c',line='d8d2e5',paper='fbf9f6'
 const widths=[[278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 278, 333, 556, 556, 556, 556, 260, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 556, 537, 278], [278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 278, 333, 556, 556, 556, 556, 280, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 611, 556, 278], [250, 333, 408, 500, 500, 833, 778, 180, 333, 333, 500, 564, 250, 333, 250, 278, 500, 500, 500, 500, 500, 500, 500, 500, 500, 500, 278, 278, 564, 564, 564, 444, 921, 722, 667, 667, 722, 611, 556, 722, 722, 333, 389, 722, 611, 889, 722, 722, 556, 722, 667, 556, 611, 722, 722, 944, 722, 722, 611, 333, 278, 333, 469, 500, 333, 444, 500, 444, 500, 444, 333, 500, 500, 278, 278, 500, 278, 778, 500, 500, 500, 500, 333, 389, 278, 500, 500, 722, 500, 500, 444, 480, 200, 480, 541, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 761, 250, 333, 500, 500, 500, 500, 200, 500, 333, 760, 276, 500, 564, 333, 760, 333, 400, 564, 300, 300, 333, 500, 453, 250]]
 let stream=''
 const f=n=>Number(n.toFixed(3))
 const rgb=h=>h.match(/../g).map(v=>f(parseInt(v,16)/255)).join(' ')
 const fill=h=>rgb(h)+' rg ',stroke=h=>rgb(h)+' RG '
 function rect(x,y,w,h,color){stream+=fill(color)+x+' '+(842-y-h)+' '+w+' '+h+' re f\n'}
 function rule(x,y,u,v,h=line,w=.7){stream+=stroke(h)+w+' w '+f(x)+' '+f(842-y)+' m '+f(u)+' '+f(842-v)+' l S\n'}
 function dot(x,y,r,bg,border=bg){
  const k=r*.552285; y=842-y
  stream+=fill(bg)+stroke(border)+'1 w '+f(x+r)+' '+f(y)+' m '
  for(const a of [[r,k,k,r,0,r],[-k,r,-r,k,-r,0],[-r,-k,-k,-r,0,-r],[k,-r,r,-k,r,0]]){
   stream+=a.map((v,i)=>f(v+(i%2?y:x))).join(' ')+' c '
  }
  stream+='B\n'
 }
 const norm=s=>String(s).replace(/[“”]/g,'"').replace(/[’‘]/g,"'").replace(/→/g,'then').replace(/…/g,'...').replace(/[–—]/g,'-')
 function measure(str,size,font){let w=0;for(const ch of str)w+=widths[font-1][ch.charCodeAt(0)-32]||600;return w*size/1000}
 function text(x,y,s,size=12,font=1,color=ink,align='left'){
  const str=norm(s),w=measure(str,size,font)
  x-=align==='mid'?w/2:align==='right'?w:0
  if(x<0||x+w>596||y>842||y<size*.6)throw Error('Text outside page')
  const safe=str.replace(/[()\\]/g,'\\$&').replace(/·/g,'\\267')
  if(/[^ -~]/.test(safe))throw Error('Unsupported character')
  stream+=fill(color)+'BT /F'+font+' '+size+' Tf '+f(x)+' '+f(842-y)+' Td ('+safe+') Tj ET\n'
 }
 function para(y,s,x=46,w=503,size=12,color=gray,leading=17,font=1){
  let row=''
  for(const word of norm(s).split(/\s+/)){
   const next=row?row+' '+word:word
   if(row&&measure(next,size,font)>w-3){text(x,y,row,size,font,color);y+=leading;row=word}else row=next
  }
  text(x,y,row,size,font,color);return y+leading
 }
 function begin(title,tag,cover=false){
  stream='';rect(0,0,595,842,paper);rect(0,0,595,cover?461:139,ink)
  text(46,40,'M A T R I X   /   O F   M E',10,2,gold)
  text(549,40,isSample?'SAMPLE READING':'PERSONAL READING',10,2,light,'right')
  text(46,87,title,32,3,white)
  text(46,115,tag,12,1,light)
  rule(46,790,549,790)
  text(46,813,'Matrix of Me    /    Digit-sum method 1.0',10,1,gray)
  text(549,813,'0'+(pages.length+1)+(comparison?'    /    03':'    /    06'),10,2,plum,'right')
 }
 const end=()=>pages.push(stream)
 const title=n=>n+' · '+entries[n-1][0]
 const seq=arr=>arr.join(' - ')
 const label=(y,s)=>text(46,y,s.toUpperCase(),10,2,plum)
 function check(y,max){if(y>max)throw Error('Report section overflow '+y+' / '+max)}
 if(comparison){
  begin('Your shared chart','Eight positions   /   A conversation guide for two people')
  label(180,'Combined center')
  text(46,216,title(comparison[0].value),26,3)
  para(244,comparison[0].value===13?'Death is a symbol of transition here. It cannot predict a death or breakup. Which routine would you like to change?':entries[comparison[0].value-1][2])
  ;['POSITION','A','B','SHARED SYMBOL','CALCULATION'].forEach((v,i)=>text([46,141,182,225,416][i],299,v,10,2,plum))
  comparison.forEach(({label,left,right,value,formula},i)=>{
   const y=338+i*39
   rule(46,y-24,549,y-24)
   ;[label,left,right,title(value),formula].forEach((v,j)=>text([46,141,182,225,416][j],y,v,11,j===3?2:1))
  })
  label(661,'How to read the rows')
  para(687,'Add A and B in each row. Keep 22. For a higher sum, add its digits. Each row stands alone. The three shared tail numbers may differ from any single birth chart.')
  para(747,'This is a reflection exercise, not a relationship score. Both charts contain personal information. Ask each other before sharing this file.',46,503,11)
  end()
  for(let page=0;page<2;page++){
   begin(page?'Patterns and first steps':'Everyday decisions','Take turns answering each question. Choose one small action to try together.')
   comparison.slice(page*4,page*4+4).forEach(({label:name,value,ask,action},i)=>{
    const y=177+149*i
    label(y,name+'   /   '+entries[value-1][1])
    text(46,y+26,title(value),18,2)
    const next=para(y+50,ask,46,503,12,ink)
    check(para(next+5,action),y+145)
    rule(46,y+128,549,y+128)
   })
   end()
  }
 }else{
 begin('Destiny Matrix',isSample?'Worked example   /   July 29, 1994':'Your chart   /   Eleven positions and a guide to reading them',true)
 const coords=layout()
 const posOf=k=>[297.5+(coords[k][0]-500)*.335,288+(coords[k][1]-500)*.335]
 for(const path of ['ABCDA','FGHIF','AC','BD','FH','GI']){
  for(let i=1;i<path.length;i++)rule(...posOf(path[i-1]),...posOf(path[i]),'988bbd',1)
 }
 rule(...posOf('E'),...posOf('D'),gold,2)
 for(const id of [...ring,'E','D1','D2']){
  const [x,y]=posOf(id),ctr=id==='E',base=id.startsWith('D'),main='ABC'.includes(id)
  const rad=ctr?24:base?11.6:main?17:14
  dot(x,y,rad,ctr?gold:main?light:ink,base||ctr?gold:light)
  text(x,y+(ctr?7:4),p[id],ctr?21:12,2,main||ctr?ink:base?gold:white,'mid')
 }
 text(136,292,'DAY',10,2,light,'right');text(459,292,'YEAR',10,2,light)
 text(326,158,'MONTH',10,2,light);text(321,426,'BOTTOM',10,2,gold)
 label(498,'Center   /   '+entries[p.E-1][1]);text(46,535,title(p.E),27,3)
 let y=para(565,meanings[p.E-1][0],46,503,13,ink,19)
 check(para(y+10,meanings[p.E-1][1]),674)
 rule(46,681,549,681)
 text(46,710,'Follow the gold line down',17,3)
 para(735,'Below the center, the three gold rings form your karmic tail, '+seq(tail)+'. Read from the inside out. Use these symbols for reflection. They cannot predict events or measure your ability.')
 end()
 const [name,story]=readings[tail.join('-')]
 begin('Karmic tail',seq(tail)+'    /    Read from the center toward the bottom')
 text(46,189,name,22,3)
 check(para(220,story,46,503,13,ink,19),308)
 tail.forEach((n,i)=>{
  const top=321+119*i
  rule(46,top,549,top);label(top+23,['01   /   Pattern','02   /   Repetition','03   /   Response'][i])
  text(46,top+54,title(n),20,3)
  check(para(top+80,entries[n-1][2]),top+118)
 })
 label(706,'Check the sequence')
 para(734,'Center plus bottom gives '+equation(p.E,p.D)+'. Add the bottom again for '+equation(tail[0],p.D)+'. Copy the bottom point, '+p.D+', into the last position.')
 end()
 begin('Love and money','Read the middle point of each line. Both lines end at the same balance point.')
 ;[love,money].forEach((arr,i)=>{
  const top=177+i*300,n=arr[1]
  label(top,(i?'Money line':'Love line')+'    /    '+seq(arr))
  text(46,top+42,title(n),24,3)
  const after=para(top+73,lineCopy[n-1][i],46,503,12.5,ink,18)
  check(after,top+144)
  text(46,top+150,'Middle point    /    '+equation(arr[0],arr[2]),11,2,plum)
  rect(46,top+172,503,91,'eee9f8')
  text(63,top+196,i?'TIME AND RESOURCES':'A CONVERSATION STARTER',10,2,plum)
  check(para(top+222,lineQuestions[n-1][i?0:1],63,467,13,ink,18),top+263)
 })
 end()
 begin('Talent and purpose','Use one skill in a real situation, then ask who benefited from it.')
 label(176,'Talent line   /   '+seq([p.B,p.B1,p.B2]))
 ;[p.B,p.B1,p.B2].forEach((n,i)=>{
  const top=211+i*56
  text(46,top,['Top','Middle','Inner'][i],11,2,plum);text(124,top,title(n),15,2)
  check(para(top+20,entries[n-1][2],124,425,11,gray,14),top+52)
 })
 rule(46,369,549,369);label(401,'Four purpose numbers')
 ;['Personal','Social','Spiritual','Planetary'].forEach((id,i)=>{
  const top=440+i*87,n=p[id]
  text(46,top,id,11,2,plum);text(134,top,title(n),18,3)
  check(para(top+22,['For yourself','In a group','For a value you care about','Beyond your usual circle'][i]+'  /  '+entries[n-1][2],134,415,11.5,gray,16),top+64)
 })
 end()
 begin('Age milestones','Every five years around the outer ring, starting at the day point.')
 const ages=milestones(c)
 ;['AGE','SYMBOL','THEME'].forEach((s,i)=>text([48,122,380][i],179,s,10,2,plum))
 ages.forEach((n,i)=>{
  const top=209+i*29
  rule(46,top-18,549,top-18);text(48,top,i*5,12,2,plum)
  text(122,top,title(n),12,2);text(380,top,entries[n-1][1],12,1,gray)
 })
 label(693,'A question for your next review')
 para(721,'Choose a row and describe one decision you made around that age. What did you know then, and what did you learn later? For a future milestone, write down a skill you would like to practice before you reach it.')
 end()
 begin('How your numbers connect','Four reflection prompts   /   These symbols cannot predict outcomes.')
 connectedReading(c).forEach(({label:source,title:heading,body,action},i)=>{
  const top=169+i*154
  label(top,source)
  text(46,top+24,heading,18,2)
  const next=para(top+45,body,46,503,11.5,ink,15)
  check(para(next+4,action,46,503,11.5,plum,15),top+146)
  if(i<3)rule(46,top+132,549,top+132)
 })
 end()
 }
 const objs=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(6+i*2)+' 0 R').join(' ')+'] >>',...['Helvetica','Helvetica-Bold','Times-Roman'].map(n=>'<< /Type /Font /Subtype /Type1 /BaseFont /'+n+' /Encoding /WinAnsiEncoding >>')]
 pages.forEach((s,i)=>objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents '+(7+2*i)+' 0 R >>','<< /Length '+s.length+' >>\nstream\n'+s+'endstream'))
 let pdf='%PDF-1.4\n',offsets=''
 objs.forEach((obj,i)=>{offsets+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=(i+1)+' 0 obj\n'+obj+'\nendobj\n'})
 const xref=pdf.length
 pdf+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n'+offsets+'trailer\n<< /Root 1 0 R /Size '+(objs.length+1)+' >>\nstartxref\n'+xref+'\n%%EOF\n'
 return pdf
}
