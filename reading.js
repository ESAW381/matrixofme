// Each row gives a possible strength, its tradeoff, a question for another
// person, a small practice task and a way to evaluate its cost.
const lenses42 = `making the first move|taking over before anyone has agreed|What would you like to start yourself?|build a rough version with supplies already on hand|which purchase the trial actually made unnecessary
noticing a change in tone|mistaking a hunch for an answer|What am I missing about how that felt?|listen to someone describe a problem and repeat it back|which assumption changed the estimate
making others feel supported|doing work someone wanted to learn|What kind of help would feel welcome?|teach a task without taking it back|how much ongoing care the solution requires
giving a group structure|turning a useful rule into a veto|Which decision should stay yours?|write a checklist someone else can follow|which limit kept the task manageable
passing on experience|assuming an old rule still fits|Which family custom would you keep or change?|show a beginner one method and explain its limits|which inherited spending rule still makes sense
bringing people into a decision|agreeing too quickly to avoid friction|Which option would you choose if I had no preference?|compare two workable options with a teammate|what choosing one option means giving up
keeping a goal in sight|setting a pace others cannot sustain|How fast would you like us to move?|finish one small deliverable before starting another|whether the deadline justified the extra effort
spotting an uneven split|keeping score after an agreement|What would a fair division look like this week?|list the invisible work behind a shared task|who carried the time cost
making room for independent thought|leaving others guessing during a pause|When should we come back to this conversation?|work alone for twenty minutes and share one finding|whether uninterrupted time reduced rework
adapting when plans change|waiting for circumstances to make a decision|Which part of our routine would you change first?|adjust one repeating step in a weekly routine|whether the same cost keeps coming back
staying patient under pressure|enduring a strain that needs discussing|Where would a gentler response help?|rehearse a difficult step slowly three times|whether the pace would be sustainable next week
looking at a problem from another angle|postponing a decision indefinitely|What would I see if we swapped roles?|redo a familiar task from a beginner's perspective|what the delay cost in extra work
letting an old routine end|ending something before agreeing on a replacement|What should we carry forward from this change?|retire one redundant step for a single trial|which obligation continues after the change
finding a workable compromise|watering down a clear preference|What adjustment would make this arrangement easier?|combine two approaches in a small test|which adjustment saved effort without reducing quality
recognizing a strong incentive|overlooking the price of keeping a reward|What feels difficult to say no to?|try a task without its usual reward|what kept drawing attention away from the task
questioning a weak assumption|discarding useful parts along with a broken one|Which assumption should we revisit together?|test what happens when one usual resource is unavailable|how much repair a single failure required
keeping a distant goal visible|confusing encouragement with a plan|What small sign of progress would matter to you?|turn an aspiration into a ten-minute demonstration|which expense could wait until progress is visible
recognizing uncertainty|filling gaps with the most worrying explanation|What could we check before guessing each other's reasons?|separate observations from guesses in a short note|what you would need to know to estimate the work more accurately
making good work visible|overlooking quiet contributions|Whose effort went unnoticed today?|show a work sample and credit everyone involved|whether showing the work helped someone use it
reconsidering a past decision|reopening a settled question without new evidence|What have we learned since we last decided this?|review one finished task using what you know now|which new fact changed the original estimate
bringing loose ends together|rushing a handover to feel finished|What would make this feel complete for both of us?|hand off a small finished task with a one-page note|what work remained after the handover
trying an unfamiliar approach|committing before checking the limits|What could we try once without committing to it?|run a reversible experiment with a new technique|how easy it was to undo the experiment`.split('\n').map(row=>row.split('|'))

function connectedReading(c){
 const p=c.p
 const lens=n=>lenses42[n-1],theme=n=>entries[n-1][1]
 const [strength,risk]=lens(p.E)
 const positions={E:'center',Love:'heart',Money:'money',B1:'middle talent',B2:'inner talent',D2:'first tail',D1:'middle tail',D:'bottom'}
 const groups=new Map()
 for(const [key,label] of Object.entries(positions)){
  if(!groups.has(p[key]))groups.set(p[key],[])
  groups.get(p[key]).push(label)
 }
 const repeats=[...groups].filter(([,v])=>v.length>1).sort((a,b)=>b[1].length-a[1].length)
 const describe=([n,labels])=>n+' ('+theme(n)+') appears at '+labels.slice(0,-1).join(', ')+' and '+labels.at(-1)
 const pattern=repeats.length?repeats.map(describe).join('. ')+'.':'All eight positions differ. Compare the first tail theme of '+theme(p.D2)+' with the center theme of '+theme(p.E)+'.'
 const sameLines=c.love.every((n,i)=>n===c.money[i])
 const repeatTip=sameLines?'Both lines start at '+p.D2+' and end at '+p.X+', so the two middle numbers must match. Treat this as one arithmetic pattern.':
 repeats.length?'Pick one repeated number. When did its theme help in one position but get in the way in another?':'Which theme better describes a choice you made this week?'
 const heart=p.E===p.Love?'The center and heart both suggest '+theme(p.E)+'. Check whether the response you prefer is also what the other person wants.':
 'Your center suggests '+strength+'. The heart brings up '+theme(p.Love)+'. Try asking this before you decide how to respond.'
 const task=lens(p.B1)[3]
 const focus=p.B1===p.Money?'Both points suggest '+theme(p.Money)+'. Try the same idea twice, once as a skill and once as a way to judge the result.':'The middle talent point suggests '+theme(p.B1)+'. The money point asks you to look at '+theme(p.Money)+' when weighing time or cost.'
 return [
 {label:'Center '+p.E+'  /  Heart '+p.Love,title:'In a conversation',body:heart,action:lens(p.Love)[2]},
 {label:'Talent '+[p.B,p.B1,p.B2].join('-')+'  /  Money '+p.Money,title:'A skill worth testing',body:focus,action:'Try to '+task+'. Note '+lens(p.Money)[4]+'.'},
 {label:'Eight positions compared',title:repeats.length?'Where numbers repeat':'Eight different numbers',body:pattern,action:repeatTip},
 {label:'Center '+p.E+'  /  Inner talent '+p.B2,title:'A seven-day experiment',body:'Consider the difference between '+strength+' and '+risk+'. Which did you notice most recently?',action:'This week, '+lens(p.B2)[3]+'. On day seven, note what helped and what got in the way.'}
 ]
}
function renderReading(c,sample){
 const host=$('connected42')
 host.innerHTML='<small>'+(sample?'Sample reading':'Your reading')+' · Digit-sum method</small><h2>How your numbers work together</h2><p>Use these prompts to reflect on a real situation. The chart cannot determine your personality or predict an outcome.</p><div class="readingGrid">'+connectedReading(c).map(x=>'<section><small>'+x.label+'</small><h3>'+x.title+'</h3><p>'+x.body+'</p><p><strong>'+x.action+'</strong></p></section>').join('')+'</div><details><summary>How was this reading put together?</summary><p>We compare the center, heart, money point, middle and inner talent points and three tail positions. Each distinct point counts once. The heart supplies a conversation prompt, the middle talent suggests a task, and the money point suggests what to measure. The final exercise uses the inner talent point.</p><p>Each number has a fixed set of writing prompts. The same chart gives the same result. Some positions share inputs, so repetition does not imply a stronger trait. <a href="/method/">Check the formulas</a> or <a href="/editorial-policy/#writing">read how we write the prompts</a>.</p></details>'
 mount44(host,c)
}

// The situation selects a chart position. No user text or storage is needed.
const work44=`Offer one small example before agreeing to deliver the whole change.
Ask which part of the first version left the requester unsure.
Offer to walk them through one edit they can repeat themselves.
Write down what the original handover included and mark the new request separately.
Check the last project brief. Does the same revision rule make sense here?
Offer two options and ask which matters more before committing to either.
Ask which existing deadline can move to make room for the change.
List the extra hours and agree who will take each part.
Take ten minutes alone to estimate the work, then give a time for your reply.
Ask what changed since approval and update only the affected part.
Pause before answering. Check whether this is the third exception this week.
Ask to see the problem from the end user’s side before editing.
Name the old version that will be retired if this change goes ahead.
Suggest a smaller revision that covers the most important use case.
Ask yourself whether the promise of future work is changing your answer.
Test the assumption behind the request with a rough mockup.
Turn the ideal result into one thing the requester can check tomorrow.
Ask for one example of what “better” would look like.
Show a before-and-after example and credit the person who made the original.
Reopen the approval notes and highlight the new information.
Agree on one acceptance check that will close the task.
Try the change on a copy so you can undo it easily.`.split('\n')
const heart44=`Would you like to suggest the next time we meet?
Is there a reason these plans have been hard to keep that I missed?
Would it help if I took care of the arrangements this time?
Can we agree on a time to confirm before either of us sets out?
What worked when we used to meet more often?
Would you prefer a short call or another day together?
Are we trying to fit too much into one visit?
Could we take turns travelling so the trip feels fair?
Would you like a week to yourself before we plan anything else?
Is there a different day that fits your new routine?
How long should we leave the invitation open?
How has planning these visits felt from your side?
Is it time to drop our standing plan and start fresh?
Would meeting halfway make the trip easier?
Do you feel obliged to say yes when I suggest a date?
Have I been assuming evenings are still free for you?
What would make our next visit something to look forward to?
Can I check what happened before I jump to conclusions?
Did I miss how much effort it takes you to get here?
What did we learn from the last two cancellations?
Should we close this plan for now so neither of us is waiting?
Could we try a spontaneous walk instead of booking ahead?`.split('\n')
function situation44(c,mode){
 const p=c.p,work=mode==='work',heart=mode==='heart'
 const [start,mid,end]=work?c.money:heart?c.love:c.tail
 const name=work?'Money line':heart?'Love line':'Karmic tail'
 const role=work?'money point':heart?'heart point':'middle tail point'
 const theme=n=>entries[n-1][1]
 const [strength,risk]=lenses42[p.E-1]
 const title=work?'A finished project gets one more request':heart?'A friend cancels plans for the second time':'You keep saying yes to a task you meant to hand over'
 const action=work?work44[mid-1]:heart?'Ask your friend, “'+heart44[mid-1]+'” Give them time to answer before suggesting a new plan.':'Before agreeing again, look for a sign of '+lenses42[mid-1][1]+'. Write down one part someone else could own.'
 const link=work?'/money-line/':heart?'/love-line/':'/karmic-tail/'+c.tail.join('-')+'/'
 const bridge=p.E===mid?'The same theme appears at the center and the '+role+'. Notice whether your first instinct helps here or gets in the way.':mid===end?'The middle and end share a theme. Ask the same question again after the conversation.':start===end?'The line returns to its starting theme. Compare what you wanted at the start with what you agreed to.':'The '+role+' adds '+theme(mid)+'. How could that change your first response?'
 return '<small>Center '+p.E+' · '+name+' '+[start,mid,end].join('–')+'</small><h3>'+title+'</h3>'+
 '<p><strong>First reaction.</strong> Center '+p.E+' suggests '+strength+'. With '+theme(start)+' at the start of the '+name.toLowerCase()+', watch for '+risk+'.</p>'+
 '<p><strong>'+entries[mid-1][0]+' · '+mid+'</strong> '+bridge+'</p><p class="practice44">'+action+'</p>'+
 '<p><strong>Check back · '+end+' ('+theme(end)+')</strong> '+entries[end-1][2]+'</p><a href="'+link+'">Explore the '+name.toLowerCase()+' →</a>'
}
function mount44(host,c){
 const box=document.createElement('div')
 box.className='case44'
 box.innerHTML='<label for="choice44">Choose a situation</label><select id="choice44"><option value="work">Work · an extra request</option><option value="heart">Love · a change of plans</option><option value="tail">Patterns · setting a boundary</option></select><div id="response44" aria-live="polite" aria-atomic="true"></div><details><summary>Why these numbers?</summary><p>The center suggests a first reaction. The first number sets the theme, the middle gives you a response to try and the last supplies a question. Work and love share the same endpoint by design. The tail runs from the center outward. These examples are writing prompts, not predictions.</p></details>'
 const pick=box.querySelector('select')
 const refresh=()=>box.querySelector('#response44').innerHTML=situation44(c,pick.value)
 pick.onchange=refresh
 refresh()
 host.querySelector('.readingGrid').before(box)
}
