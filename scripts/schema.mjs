const root='https://matrixofme.com/';
const publisher={'@type':'Organization','@id':root+'#publisher',name:'Matrix of Me',url:root};
const site={'@type':'WebSite','@id':root+'#website',name:publisher.name,url:root,publisher};
const apps=new Set(['/','/compatibility/','/karmic-tail-calculator/']);
const tag=/<script type="application\/ld\+json">[\s\S]*?<\/script>/g;

export function schema(html,{key,locale},path){
  const head=html.split('</head>')[0];
  function one(pattern){
    const matches=[...head.matchAll(pattern)];
    if(matches.length!==1 || !matches[0][1]?.trim())throw Error('Invalid metadata '+path+' '+pattern);
    return matches[0][1].trim();
  }
  const url=one(/<link rel="canonical" href="([^"]+)"/g);
  if(url!==root+path.slice(1) || one(/<html\b[^>]* lang="([^"]+)"/g)!==locale ||
     html.match(tag)?.length!==1 || !head.match(tag))throw Error('Invalid schema source '+path);
  const fields={url,inLanguage:locale,name:one(/<title>(.*?)<\/title>/gs),
    description:one(/<meta name="description" content="([^"]+)"/g),publisher:{'@id':publisher['@id']}};
  const type=key==='/about/'?'AboutPage':key==='/contact/'?'ContactPage':'WebPage';
  const page={'@context':'https://schema.org','@type':type,'@id':url+'#webpage',...fields,isPartOf:site};
  if(type==='AboutPage')page.about={'@id':publisher['@id']};
  if(apps.has(key))page.mainEntity={'@type':'WebApplication','@id':url+'#app',...fields,
    mainEntityOfPage:{'@id':page['@id']},applicationCategory:'LifestyleApplication',
    operatingSystem:'Any',isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'USD'}};
  const json=JSON.stringify(page).replaceAll('<','\\u003c');
  return html.replace(tag,()=>'<script type="application/ld+json">'+json+'</script>');
}
