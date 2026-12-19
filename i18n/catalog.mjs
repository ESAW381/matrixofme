import es from './es.mjs';
import en from './en.mjs';
import ptBR from './pt-BR.mjs';
import {prefixes, routes} from './routes.mjs';

const catalogs = new Map([['en', en], ['pt-BR', ptBR], ['es', es]]);
const pages = new Map([['/', 'home'], ['/how-to-read/', 'guide'], ['/compatibility/', 'pair']]);

export function validate(locale, copy) {
  if (!Object.hasOwn(prefixes, locale)) throw Error('Unknown locale ' + locale);
  for (const key of new Set([...Object.keys(en), ...Object.keys(copy)])) {
    if (!Object.hasOwn(en, key) || !Object.hasOwn(copy, key) ||
        typeof copy[key] !== 'string' || !copy[key].trim() || /[<>]/.test(copy[key]))
      throw Error('Invalid message ' + locale + ' ' + key);
  }
}
for (const [locale, copy] of catalogs) validate(locale, copy);

// Static page generation only. Treat all values as plain text.
// Draft review is explicit and never registers a public URL.
export function pageCopy(key, locale, {draft = false} = {}) {
  const id = pages.get(key);
  const copy = catalogs.get(locale);
  if (!id || !copy || (!draft && !routes.switchTo(key, locale)))
    throw Error('Unavailable copy for ' + locale + ' ' + key);
  const shared = Object.fromEntries(Object.entries(copy)
    .filter(([k]) => k.startsWith('shared.')).map(([k,v]) => [k.slice(7), v]));
  if (id !== 'home') delete shared.embed;
  return Object.freeze({
    shared: Object.freeze(shared),
    title: copy[id + '.title'],
    description: copy[id + '.description'],
    heading: copy[id + '.heading']
  });
}
