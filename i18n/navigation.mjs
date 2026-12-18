import {routes} from './routes.mjs';

const names = {en:'English', 'pt-BR':'Português (Brasil)', es:'Español', it:'Italiano',
  pl:'Polski', ru:'Русский', tr:'Türkçe', fr:'Français', de:'Deutsch'};

export function languages(path, registry = routes) {
  const page = registry.resolve(path);
  if (!page) return [];
  const options = Object.entries(registry.alternates(path));
  if (options.length < 2) return [];
  return options.map(([locale, href]) => ({
    locale, href, label:names[locale], current:locale === page.locale
  }));
}

// The pilot uses the English header/footer structure. Preserve SVGs and menu handlers.
function localize(root, source, target, locale, registry) {
  const labels = new Map(Object.entries(source).map(([key,value]) => [value,target[key]]));
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const value = node.data.trim();
    if (labels.has(value)) node.data = node.data.replace(value, () => labels.get(value));
  }
  for (const link of root.querySelectorAll('a[href^="/"]')) {
    const href = link.getAttribute('href');
    const path = href.split('#')[0];
    const dest = registry.switchTo(path, locale);
    // No guarantee that English section IDs exist in translated guides.
    if (dest && !href.includes('#')) link.setAttribute('href', dest);
    else if (['/privacy/', '/editorial-policy/', '/contact/'].includes(path)) {
      link.hreflang = 'en';
      link.append(' (English)');
    } else link.remove();
  }
  for (const group of root.querySelectorAll('details,section,footer > div')) {
    if (!group.querySelector('a')) group.remove();
  }
}

export async function mount(path, registry = routes) {
  const options = languages(path, registry);
  const header = document.querySelector('header#top');
  if (!header || !options.length || document.querySelector('.siteLanguages')) return;
  const {locale,key} = registry.resolve(path);
  if (document.documentElement.lang !== locale) return;
  const {pageCopy} = await import('./catalog.mjs');
  const copy = pageCopy(key, locale, {draft:registry !== routes}).shared;
  if (locale !== 'en') {
    const source = pageCopy(key, 'en').shared;
    for (const root of [header, document.querySelector('footer')]) {
      if (root) localize(root, source, copy, locale, registry);
    }
    header.querySelector('.primaryNav')?.setAttribute('aria-label',copy.mainNav);
    const skip = document.querySelector('.skip');
    if (skip) skip.textContent = copy.skip;
  }
  const nav = document.createElement('nav');
  nav.className = 'siteLanguages';
  nav.setAttribute('aria-label',copy.language);
  const caption = document.createElement('span');
  caption.textContent = copy.language;
  nav.append(caption);
  for (const {locale,href,label,current} of options) {
    const item = document.createElement(current ? 'span' : 'a');
    item.lang = locale;
    item.textContent = label;
    if (current) item.setAttribute('aria-current','page');
    else {
      item.href = href;
      item.hreflang = locale;
    }
    nav.append(item);
  }
  header.after(nav);
}

if (typeof document !== 'undefined') mount(location.pathname);
