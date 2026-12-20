(()=>{
 if(location.origin!=='https://matrixofme.com'||window.top!==window)return;
 const id='G-PY9CTZJP9B',key='mom.analytics.v1',off='ga-disable-'+id;
 const panel=document.getElementById('analytics-choice'),settings=document.getElementById('analytics-settings');
 const allow=panel.querySelector('[data-allow]'),decline=panel.querySelector('[data-decline]');
 let started=false;
 // Count one successful result per edited form. Never read field values.
 const edited=new WeakSet();
 addEventListener('input',e=>{if(e.target.form)edited.add(e.target.form)},true);
 addEventListener('reset',e=>edited.delete(e.target),true);
 function gtag(){window.dataLayer.push(arguments)}
 window.momComplete=(form,type)=>{
  if(!edited.delete(form)||!started||window[off])return;
  if(!['personal_complete','compatibility_complete','karmic_tail_complete'].includes(type))return;
  try{gtag('event',type,{send_to:id})}catch{} // Never interrupt the calculator.
 };
 function start(){
  if(started)return;
  started=true;
  window[off]=false;
  window.dataLayer=window.dataLayer||[];
  const access={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'};
  gtag('consent','default',access);
  gtag('js',new Date());
  const url=document.querySelector('link[rel=canonical]').href;
  let source='';
  try{source=new URL(document.referrer).origin}catch{}
  gtag('config',id,{page_location:url,page_referrer:source,page_title:document.title,
   allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'matrixofme.com'});
  const tag=document.createElement('script');
  tag.async=true;tag.referrerPolicy='no-referrer';
  tag.src='https://www.googletagmanager.com/gtag/js?id='+id;
  document.head.append(tag);
 }
 function apply(value){
  panel.hidden=value==='yes'||value==='no';
  if(value==='yes'){window[off]=false;start();return}
  window[off]=true;
  if(value==='no'){
   for(const name of ['_ga','_ga_'+id.slice(2)]){
    document.cookie=name+'=; Max-Age=0; Path=/; Domain=matrixofme.com; Secure; SameSite=Lax';
   }
  }
 }
 function choose(value){
  try{localStorage.setItem(key,value)}catch{}
  apply(value);
 }
 settings.hidden=false;
 settings.onclick=()=>{panel.hidden=false;allow.focus({preventScroll:true})};
 allow.onclick=()=>choose('yes');
 decline.onclick=()=>choose('no');
 addEventListener('storage',e=>{if(e.key===key||e.key===null)apply(e.newValue)});
 let saved;
 try{saved=localStorage.getItem(key)}catch{}
 apply(saved);
})();
