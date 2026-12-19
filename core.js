
const version='digit-1.0'
const digits=n=>[...String(n)].map(Number).reduce((a,b)=>a+b,0)
function reduce(n,rule='digits'){
 if(!Number.isSafeInteger(n)||n<1||!['digits','subtract'].includes(rule))throw RangeError('Invalid reduction')
 if(rule==='subtract')return 1+(n-1)%22
 while(n>22)n=digits(n)
 return n
}
const ring=['A','F','B','G','C','H','D','I']
function chart(date,{rule='digits',today=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10)}={}){
 if(typeof date!=='string'||!/^\d{4}-\d\d-\d\d$/.test(date)||date<'0001-01-01'||date>today)throw RangeError('Invalid date')
 const utc=new Date(date+'T00:00:00Z')
 if(!Number.isFinite(+utc)||utc.toISOString().slice(0,10)!==date)throw RangeError('Invalid date')
 const [y,m,d]=date.split('-').map(Number),p={},trace={}
 function set(id,...inputs){
  const total=inputs.reduce((s,i)=>s+(typeof i==='string'?p[i]:i),0)
  p[id]=reduce(total,rule);trace[id]={inputs,total,value:p[id]}
 }
 set('A',d);set('B',m);set('C',...[...String(y)].map(Number))
 set('D','A','B','C');set('E','A','B','C','D')
 for(const [i,c] of [...'FGHI'].entries())set(c,'ABCD'[i],'BCDA'[i])
 set('U',...'FGHI')
 for(const c of ring){set(c+'2',c,'ABCD'.includes(c)?'E':'U');set(c+'1',c,c+'2')}
 for(const c of 'AB')set(c+'3',c+'2','E')
 set('X','C2','D2');set('Love','D2','X');set('Money','C2','X')
 for(const [id,a,b] of [['Sky','B','D'],['Earth','A','C'],['Personal','Sky','Earth'],['Male','F','H'],['Female','G','I'],['Social','Male','Female'],['Spiritual','Personal','Social'],['Planetary','Social','Spiritual']])set(id,a,b)
 return {version,rule,p,trace,tail:[p.D2,p.D1,p.D],love:[p.D2,p.Love,p.X],money:[p.C2,p.Money,p.X]}
}
function milestones(c){
 return ring.flatMap((k,i)=>[c.p[k],reduce(c.p[k]+c.p[ring[(i+1)%8]],c.rule)])
}
function pair(a,b){
 if(a.rule!==b.rule||a.version!==b.version)throw RangeError('Different methods')
 return {shared:reduce(a.p.E+b.p.E,a.rule)}
}
function layout(){
 const xy={E:[500,500]}
 ring.forEach((c,i)=>{
  const t=Math.PI+i*Math.PI/4
  for(const [key,r] of [[c,400],[c+'1',322],[c+'2',c==='H'?240:224],...('AB'.includes(c)?[[c+'3',132]]:[])])
   xy[key]=[Math.round(500+r*Math.cos(t)),Math.round(500+r*Math.sin(t))]
 })
 return {...xy,Love:[556,668],X:[612,612],Money:[668,556]}
}
function lookup(text,catalog){
 if(typeof text==='string')text=text.replace(/[‐‑‒–—−]/g,'-')
 if(typeof text!=='string'||!/^\d{1,2}(?:(?:\s*-\s*|\s+)\d{1,2}){2}$/.test(text.trim()))throw RangeError('Expected three numbers')
 const parts=text.trim().match(/\d+/g).map(Number)
 if(parts.some(n=>n<1||n>22))throw RangeError('Use numbers from 1 to 22')
 const key=parts.join('-'),reverse=[...parts].reverse().join('-')
 return {key,matched:catalog.includes(key),alternative:reverse!==key&&catalog.includes(reverse)?reverse:null}
}
const entries=`Magician|initiative|What skill could you put to use today?
High Priestess|intuition|What deserves a second look before you act?
Empress|care|What are you helping to grow?
Emperor|structure|Which boundary would make your week easier?
Hierophant|learning|Which inherited rule would you reconsider?
Lovers|choice|Which choice best fits your values?
Chariot|direction|Where would a clear destination help?
Justice|fairness|Whose perspective have you missed?
Hermit|solitude|What becomes clearer when you step away?
Wheel of Fortune|change|What pattern would you like to interrupt?
Strength|patience|Where could gentleness help you persist?
Hanged Man|perspective|What would you see from the other side?
Death|transition|What has run its course?
Temperance|balance|What two needs could you reconcile?
Devil|attachment|What habit is claiming too much attention?
Tower|disruption|Which assumption needs another look?
Star|hope|What small step would restore confidence?
Moon|uncertainty|Which facts would help you check a fear?
Sun|openness|What would you be glad to share?
Judgement|review|What have you learned since your last attempt?
World|completion|What would a satisfying finish look like?
Fool|curiosity|What is a small, reversible experiment?`.split('\n').map(s=>s.split('|'))
const roles={A:'A first step to consider',B:'A priority worth revisiting',C:'A skill you could practice',F:'How a first step fits a goal',G:'A skill that could support a goal',H:'A resource for a difficult moment',I:'A different way to begin again',E:'A response you might recognize',Love:'A question about connection',Money:'A choice about time or resources',D2:'A pattern to notice',D1:'How the pattern repeats',D:'A possible response',Male:'A family example you remember',Female:'A family example you remember',shared:'A conversation for both people'}
function reading(id,n,swap=false){
 if(!Number.isInteger(n)||n<1||n>22)throw RangeError()
 const [name,theme,question]=entries[(swap&&[8,11].includes(n)?19-n:n)-1]
 return {number:n,name,theme,context:Object.prototype.hasOwnProperty.call(roles,id)?roles[id]:'Reflect on this position',question}
}
const $=id=>document.getElementById(id), names={A:'Day',B:'Month',C:'Year',D:'Bottom',E:'Center',D2:'Tail · 1',D1:'Tail · 2'}
if($('mm'))for(let i=1;i<=12;i++)$('mm').add(new Option('January February March April May June July August September October November December'.split(' ')[i-1],i))

const meanings=[["The Magician starts with tools already at hand. The trap is spending the afternoon setting up a workspace and never making anything.", "Make a rough version with one tool you already know."], ["The High Priestess makes room for a quiet impression before other voices crowd it out. A strong hunch can still be mistaken.", "Write down your first impression and one observation that could change it."], ["The Empress asks what needs steady care. Taking over every task can leave someone else with little room to grow.", "Ask a friend which part of a shared project they would like to own."], ["The Emperor gives a group structure. A rule that once prevented confusion can become a bottleneck when every choice requires approval.", "Name one decision a teammate can make independently."], ["The Hierophant represents a lesson passed down by a teacher or community. Familiar advice can survive long after its original purpose disappears.", "Write down a family rule and ask when it first helped."], ["The Lovers highlights a choice between competing values. In a busy week, saying yes to every invitation may crowd out time you promised yourself.", "Put two commitments side by side and say what each protects."], ["The Chariot brings effort into one direction. Speed becomes a distraction when people disagree about the destination.", "Before the next meeting, finish the sentence \u201cWe can stop when\u2026\u201d together."], ["Justice asks who carries the cost of a decision. Dividing tasks equally can hide the time someone spends planning them.", "Include scheduling and reminders when you divide a shared chore."], ["The Hermit steps back to think independently. Solitude can become a way to postpone a difficult conversation.", "Take a short walk alone, then bring one clear question back to the group."], ["The Wheel of Fortune draws attention to cycles. A missed deadline every Friday may have more to do with Thursday\u2019s workload than Friday\u2019s motivation.", "Compare two ordinary weeks and change one recurring trigger."], ["Strength here means patience under pressure. Keeping a calm voice while agreeing to every demand can bury your own needs.", "Practice a gentle refusal that still makes the limit clear."], ["The Hanged Man pauses to see a familiar problem from another angle. Waiting indefinitely can disguise itself as thoughtful reflection.", "Try explaining the disagreement from the other chair, then set a time to decide."], ["Death symbolizes an ending or transition in this reading. It makes no prediction about anyone\u2019s life. An old role can linger even after a project ends.", "Name one task you can retire and one lesson worth carrying forward."], ["Temperance looks for a workable mixture. A perfect fifty-fifty split may leave both needs unmet.", "Try a quiet morning and a social evening, then see which part needs adjusting."], ["The Devil puts a spotlight on attachment. A familiar reward, such as the relief of clearing an inbox, can pull attention away from a larger goal.", "Notice the cue before opening an app and wait one minute before acting."], ["The Tower asks what happens when an assumption falls apart. A canceled venue can expose how much of a plan rests on one booking.", "List the parts of the event that could still work somewhere else."], ["The Star gives a distant hope a place in everyday life. Imagining the finished work can feel safer than sharing a rough attempt.", "Send one paragraph to a reader you trust and ask what stayed with them."], ["The Moon represents uncertainty. A short reply can leave enough space for several stories about what someone meant.", "Separate the words you received from your interpretation and ask one neutral question."], ["The Sun explores what becomes possible when work is visible. Public praise can overlook quiet contributions.", "Share a small success and credit someone whose help was easy to miss."], ["Judgement invites an honest review of a past choice. Replaying the outcome with hindsight can obscure what you actually knew at the time.", "Write down the information available then and what you would check next time."], ["The World marks completion. A finished project can still occupy your attention if nobody knows who owns the next step.", "Write a handover with the outcome, remaining question and next owner."], ["The Fool makes space for a beginner\u2019s curiosity. A fresh start can lose its appeal as soon as practice becomes repetitive.", "Try one short lesson with borrowed materials and decide afterward whether to continue."]];
const readings={"12-16-4": ["When a plan breaks", "A delayed decision can expose a weak assumption. If a shared booking falls through, pause long enough to find what everyone took for granted. Agree on a single confirmation step for next time."], "12-19-7": ["From observation to direction", "You may have watched a group struggle while waiting for the right moment to speak. Share one thing you noticed and ask everyone to choose the next destination together."], "15-20-5": ["The rule behind the habit", "If you keep accepting extra work, review the last three requests. Did you inherit the idea that helpful people always say yes? Try offering a smaller commitment once."], "15-5-8": ["Who benefits from the rule?", "A routine can persist because everyone calls it tradition. Trace who does the preparation for a family gathering and invite others to share the invisible work."], "15-8-11": ["Keeping a fair boundary", "Feeling needed can make an unequal arrangement hard to change. Count how often you cover a shift and practice declining one request without criticizing the person asking."], "18-3-12": ["When worry becomes extra work", "Uncertainty about a friend\u2019s silence may lead you to offer more help than they want. Ask what they need and leave room for an answer before making plans."], "18-6-15": ["The reassurance loop", "A choice feels uncertain, so you ask for another opinion. Notice whether each answer brings only a moment of relief. Pick one criterion before requesting more feedback."], "18-6-6": ["Choosing twice", "The first 6 can stand for seeking agreement. Read the second as a chance to choose deliberately. If two friends suggest different plans, write down your preference before polling the group again."], "18-9-9": ["A quiet pause with an end", "When an unclear message sends you into private analysis, the two 9s can mark different kinds of solitude. Try ten minutes of reflection followed by one clarifying question."], "21-10-16": ["The recurring last-minute surprise", "A project reaches its final day and the same obstacle appears again. Revisit the assumption that caused the surprise. Test it at the start of the next cycle."], "21-10-7": ["Choosing the next destination", "Finishing one course may lead straight into enrolling in another. Look at the pattern and choose a concrete skill you want to use before starting again."], "21-4-10": ["Changing the handover", "A fixed checklist may work until the team changes. Ask the newest member which step was unclear and revise that part before the next handover."], "21-7-13": ["Stopping after the finish", "Momentum can keep a completed project alive through endless improvements. Decide what counts as finished and close one task that no longer serves the goal."], "3-13-10": ["Care through a transition", "A person you helped may now manage on their own. Let the old routine end and agree on a lighter rhythm for checking in."], "3-22-19": ["Letting a beginner be seen", "You may want to protect a new collaborator from every mistake. Let them try a small task and ask whether they would like to present the result themselves."], "3-7-22": ["Making room for exploration", "A carefully planned learning routine can crowd out play. Leave one session open so the learner can choose an experiment without a target."], "6-14-8": ["A fair compromise", "An arrangement can look balanced while one person does all the traveling. Compare the time each person gives and suggest a different meeting place."], "6-17-11": ["Patience with a shared goal", "Choosing a common ambition is easier than keeping it alive through slow weeks. Replace a sweeping promise with one small commitment both people can sustain."], "6-20-14": ["Revisiting an agreement", "An old choice may suit only one person after a schedule change. Review what each person originally needed and try a temporary compromise for a week."], "6-5-17": ["A hope of your own", "When choosing a new direction, familiar advice can drown out personal interest. Name one possibility you would still explore without anyone else\u2019s approval."], "6-8-20": ["Reviewing a shared decision", "The group voted, but someone affected had no voice. Ask who missed the discussion and revisit the decision with their concerns on the table."], "9-12-3": ["Returning with practical care", "Time alone may help you see a conflict from another angle. Come back with a specific offer of help and let the other person decide whether to accept."], "9-15-6": ["Choosing contact", "A private routine can become so comfortable that every invitation feels disruptive. Decide which connection you want to maintain and suggest a time that works for you."], "9-18-9": ["Checking a private story", "A pause after a disagreement can fill with guesses. Write down one fact before stepping back again. Notice whether the second pause brings clarity or repeats the same story."], "9-3-21": ["Finishing work done quietly", "You have tended a project behind the scenes. Choose one person to receive the finished work and tell them which parts are ready to use."], "9-9-18": ["When thinking leaves a gap", "Two rounds of reflection can still leave a key fact unknown. Put the unanswered question into words and identify who could answer it."]};
