import {routes} from './routes.mjs';

const origin = 'https://matrixofme.com';
const managed = /<!-- locales:start -->[\s\S]*?<!-- locales:end -->/g;

// Prepare all outputs before touching the static files. Only registered pages qualify.
export function generate(read, registry = routes) {
  const pages = new Map();
  const entries = [];
  let multilingual = false;
  for (const key of registry.roots) {
    const group = registry.alternates(key);
    const variants = Object.entries(group);
    const links = variants.length > 1 ? (group.en ? [...variants, ['x-default', group.en]] : variants) : [];
    const tags = links.map(([lang,path]) =>
      'rel="alternate" hreflang="' + lang + '" href="' + origin + path + '"');
    const html = tags.length ? '<!-- locales:start -->' +
      tags.map(t => '<link ' + t + '>').join('') + '<!-- locales:end -->' : '';
    const xml = tags.map(t => '<xhtml:link ' + t + '/>').join('');
    if (tags.length) multilingual = true;
    for (const [locale,path] of variants) {
      const source = read(path).replace(managed,'');
      const head = source.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
      if (!head || !source.includes('<html lang="' + locale + '">') ||
          /<meta\b[^>]*(?:noindex|\bnone\b)[^>]*>/i.test(head) ||
          /<link\b[^>]*\bhreflang\s*=/i.test(head))
        throw Error('Check language, indexing or unmanaged hreflang on ' + path);
      const canonicals = head.match(/<link\b[^>]*\brel\s*=\s*["']?canonical\b[^>]*>/gi) || [];
      if (canonicals.length !== 1) throw Error('Expected one canonical on ' + path);
      const url = origin + path;
      const canonical = '<link rel="canonical" href="' + url + '">';
      pages.set(path,source.replace(canonicals[0], canonical + html));
      entries.push('<url><loc>' + url + '</loc>' + xml + '</url>');
    }
  }
  const namespace = multilingual ? ' xmlns:xhtml="http://www.w3.org/1999/xhtml"' : '';
  const sitemap = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"' +
    namespace + '>' + entries.join('') + '</urlset>';
  return {pages,sitemap};
}
