(()=>{
 if(location.origin!=='https://matrixofme.com'||window.top!==window)return;
 const id='G-PY9CTZJP9B',key='mom.analytics.v2',off='ga-disable-'+id;
 const panel=document.getElementById('analytics-choice'),settings=document.getElementById('analytics-settings');
 const allow=panel.querySelector('[data-allow]'),decline=panel.querySelector('[data-decline]');
 const notices={
  en:'Also allow Microsoft Clarity cookies and session recordings (clicks and scrolling)?',
  es:'¿Permites también cookies y grabaciones de sesión de Microsoft Clarity (clics y desplazamientos)?',
  pt:'Permitir também cookies e gravações de sessão do Microsoft Clarity (cliques e rolagem)?',
  fr:'Autoriser aussi les cookies et les enregistrements de session de Microsoft Clarity (clics et défilement) ?',
  de:'Auch Cookies und Sitzungsaufzeichnungen von Microsoft Clarity (Klicks und Scrollen) erlauben?',
  it:'Consentire anche i cookie e le registrazioni delle sessioni di Microsoft Clarity (clic e scorrimento)?',
  pl:'Zezwolić też na pliki cookie i nagrania sesji Microsoft Clarity (kliknięcia i przewijanie)?',
  tr:'Microsoft Clarity çerezlerine ve oturum kayıtlarına (tıklama ve kaydırma) da izin veriyor musunuz?',
  ru:'Разрешить также файлы cookie и запись сеансов Microsoft Clarity (клики и прокрутка)?'
 };
 const notice=notices[document.documentElement.lang.split('-')[0]]||notices.en;
 panel.querySelector('a').before(notice+' ');
 const policy=document.querySelector('article a[href="https://policies.google.com/privacy"]');
 if(policy){
  const link=document.createElement('a');
  link.href='https://privacy.microsoft.com/privacystatement';
  link.textContent='Microsoft Clarity';
  policy.after(' '+notice+' ',link);
 }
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
  if(window.clarity)return;
  document.body.setAttribute('data-clarity-mask','true');
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", "zwmd71y3fs");
  window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});
 }
 function apply(value){
  panel.hidden=value==='yes'||value==='no';
  if(value==='yes'){window[off]=false;start();return}
  window[off]=true;
  if(value==='no'||started){
   for(const name of ['_clck','_clsk','_ga','_ga_'+id.slice(2)]){
    document.cookie=name+'=; Max-Age=0; Path=/; Domain=matrixofme.com; Secure; SameSite=Lax';
   }
   if(started){
    window.clarity?.('consentv2',{ad_Storage:'denied',analytics_Storage:'denied'});
    location.reload();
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
 if(saved===null){
  try{if(localStorage.getItem('mom.analytics.v1')==='no')saved='no'}catch{}
 }
 apply(saved);
})();
