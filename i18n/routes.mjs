// English paths are stable page keys. Only add translations alongside real static pages.
export const english = Object.freeze([
  "/",
  "/karmic-tail-calculator/",
  "/how-to-read/",
  "/method/",
  "/why-charts-differ/",
  "/about/",
  "/editorial-policy/",
  "/privacy/",
  "/contact/",
  "/compatibility/",
  "/money-line/",
  "/love-line/",
  "/chart-frequencies/",
  "/karmic-tail-meanings/",
  "/arcana-4/",
  "/arcana-6/",
  "/arcana-1/",
  "/arcana-2/",
  "/arcana-3/",
  "/arcana-5/",
  "/arcana-7/",
  "/arcana-8/",
  "/arcana-9/",
  "/arcana-10/",
  "/arcana-11/",
  "/arcana-12/",
  "/arcana-13/",
  "/arcana-14/",
  "/arcana-15/",
  "/arcana-16/",
  "/arcana-17/",
  "/arcana-18/",
  "/arcana-19/",
  "/arcana-20/",
  "/arcana-21/",
  "/arcana-22/",
  "/yearly-energy/",
  "/talent-line/",
  "/life-purpose/",
  "/karmic-tail/3-13-10/",
  "/karmic-tail/3-22-19/",
  "/karmic-tail/3-7-22/",
  "/karmic-tail/6-14-8/",
  "/karmic-tail/6-17-11/",
  "/karmic-tail/6-20-14/",
  "/karmic-tail/6-5-17/",
  "/karmic-tail/6-8-20/",
  "/karmic-tail/9-12-3/",
  "/karmic-tail/9-15-6/",
  "/karmic-tail/9-18-9/",
  "/karmic-tail/9-3-21/",
  "/karmic-tail/9-9-18/",
  "/karmic-tail/12-16-4/",
  "/karmic-tail/12-19-7/",
  "/karmic-tail/15-20-5/",
  "/karmic-tail/15-5-8/",
  "/karmic-tail/15-8-11/",
  "/karmic-tail/18-3-12/",
  "/karmic-tail/18-6-15/",
  "/karmic-tail/18-6-6/",
  "/karmic-tail/18-9-9/",
  "/karmic-tail/21-10-16/",
  "/karmic-tail/21-10-7/",
  "/karmic-tail/21-4-10/",
  "/karmic-tail/21-7-13/"
]);
export const prefixes = Object.freeze({
  en: '/', 'pt-BR': '/pt-br/', es: '/es/', it: '/it/', pl: '/pl/',
  ru: '/ru/', tr: '/tr/', fr: '/fr/', de: '/de/'
});

export function createRoutes(translations = {}, localGroups = []) {
  const pages = new Map();
  const paths = new Map();
  function register(key, locale, path) {
    if (typeof path !== 'string' || !/^\/(?:[a-z0-9-]+\/)*$/.test(path) ||
        !path.startsWith(prefixes[locale]) || paths.has(path) ||
        (key === '/') !== (path === prefixes[locale])) {
      throw new Error('Invalid or duplicate route: ' + path);
    }
    paths.set(path, Object.freeze({key, locale, path}));
    pages.get(key).set(locale, path);
  }
  for (const key of english) {
    if (Object.values(prefixes).slice(1).some(prefix => key.startsWith(prefix)))
      throw new Error('Reserved locale prefix: ' + key);
    pages.set(key, new Map());
    register(key, 'en', key);
  }
  for (const [locale, entries] of Object.entries(translations)) {
    if (!Object.hasOwn(prefixes, locale) || locale === 'en' || !Object.hasOwn(entries, '/'))
      throw new Error('Invalid locale or missing home: ' + locale);
    for (const [key, path] of Object.entries(entries)) {
      if (!pages.has(key)) throw new Error('Unknown page: ' + key);
      register(key, locale, path);
    }
  }
  // References available only in local languages have no English fallback URL.
  for (const group of localGroups) {
    const key=Object.values(group)[0];
    if (!key || pages.has(key)) throw Error('Invalid local group');
    pages.set(key,new Map());
    for (const [locale,path] of Object.entries(group)) {
      if (locale==='en' || !translations[locale]) throw Error('Missing local edition');
      register(key,locale,path);
    }
  }
  const roots=Object.freeze([...pages.keys()]);
  // Accept site-relative paths only. Never propagate calculator inputs across links.
  function resolve(input) {
    if (typeof input !== 'string') return null;
    const path = input.split(/[?#]/, 1)[0];
    if (!path.startsWith('/')) return null;
    return paths.get(path.endsWith('/') ? path : path + '/') ?? null;
  }
  function alternates(input) {
    const page = resolve(input);
    return page ? Object.fromEntries(pages.get(page.key)) : {};
  }
  function switchTo(input, locale) {
    const page = resolve(input);
    return page ? pages.get(page.key).get(locale) ?? null : null;
  }
  return Object.freeze({resolve, alternates, switchTo, roots});
}

export const routes = createRoutes({'pt-BR':{'/arcana-3/':'/pt-br/arcanos/3/','/arcana-8/':'/pt-br/arcanos/8/','/arcana-20/':'/pt-br/arcanos/20/','/arcana-21/':'/pt-br/arcanos/21/','/arcana-4/':'/pt-br/arcanos/4/','/arcana-9/':'/pt-br/arcanos/9/','/arcana-12/':'/pt-br/arcanos/12/','/arcana-15/':'/pt-br/arcanos/15/','/arcana-5/':'/pt-br/arcanos/5/','/arcana-6/':'/pt-br/arcanos/6/','/arcana-7/':'/pt-br/arcanos/7/','/arcana-10/':'/pt-br/arcanos/10/','/arcana-11/':'/pt-br/arcanos/11/','/arcana-18/':'/pt-br/arcanos/18/','/karmic-tail/18-9-9/':'/pt-br/cauda-carmica/18-9-9/',"/":"/pt-br/","/privacy/":"/pt-br/privacidade/","/karmic-tail-calculator/":"/pt-br/cauda-carmica/","/how-to-read/":"/pt-br/como-ler/","/compatibility/":"/pt-br/compatibilidade/","/love-line/":"/pt-br/linha-do-amor/"},es:{'/arcana-15/':'/es/arcanos/15/','/arcana-18/':'/es/arcanos/18/','/karmic-tail/15-20-5/':'/es/cola-karmica/15-20-5/',"/":"/es/","/privacy/":"/es/privacidad/","/karmic-tail-calculator/":"/es/cola-karmica/","/how-to-read/":"/es/como-leer/","/compatibility/":"/es/compatibilidad/"},...{
  "de": {
    "/": "/de/","/privacy/":"/de/datenschutz/",
    "/karmic-tail-calculator/": "/de/karmischer-schweif/",
    "/how-to-read/": "/de/lesen/",
    "/compatibility/": "/de/partnerschaft/"
  },
  "fr": {
    "/": "/fr/","/privacy/":"/fr/confidentialite/",
    "/karmic-tail-calculator/": "/fr/queue-karmique/",
    "/how-to-read/": "/fr/comment-lire/",
    "/compatibility/": "/fr/compatibilite/"
  },
  "it": {
    "/": "/it/","/privacy/":"/it/privacy/",
    "/karmic-tail-calculator/": "/it/coda-karmica/",
    "/how-to-read/": "/it/come-leggere/",
    "/compatibility/": "/it/compatibilita/"
  },
  "pl": {
    "/": "/pl/","/privacy/":"/pl/prywatnosc/",
    "/karmic-tail-calculator/": "/pl/ogon-karmiczny/",
    "/how-to-read/": "/pl/jak-czytac/",
    "/compatibility/": "/pl/zgodnosc/"
  },
  "ru": {
    "/": "/ru/","/privacy/":"/ru/konfidentsialnost/",
    "/karmic-tail-calculator/": "/ru/karmicheskiy-hvost/",
    "/how-to-read/": "/ru/kak-chitat/",
    "/compatibility/": "/ru/sovmestimost/"
  },
  "tr": {
    "/": "/tr/","/privacy/":"/tr/gizlilik/",
    "/karmic-tail-calculator/": "/tr/karmik-kuyruk/",
    "/how-to-read/": "/tr/nasil-okunur/",
    "/compatibility/": "/tr/uyum/"
  }
}} , [{pl:'/pl/znaczenie-liczb/',tr:'/tr/sayilarin-anlamlari/',it:'/it/significato-numeri/',ru:'/ru/znachenie-chisel/',de:'/de/zahlen-bedeutung/',fr:'/fr/signification-nombres/',es:'/es/arcanos/','pt-BR':'/pt-br/arcanos/'}]);
