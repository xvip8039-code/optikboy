import { useEffect } from 'react';
import { config } from '../data/config';

const setTag = (selector, create, attr, value) => {
  let el = document.head.querySelector(selector);
  if (!el) { el = create(); document.head.appendChild(el); }
  el.setAttribute(attr, value);
};
const meta = (type, name, content) => setTag(`meta[${type}="${name}"]`, () => {
  const el = document.createElement('meta'); el.setAttribute(type, name); return el;
}, 'content', content);

// Har bir sahifa uchun title, description, Open Graph, canonical
export function useSeo(title, description) {
  useEffect(() => {
    const full = `${title} — PREMIUM GLASSES`;
    const url = config.siteUrl + window.location.pathname;
    document.title = full;
    meta('name', 'description', description || full);
    meta('property', 'og:title', full);
    meta('property', 'og:description', description || full);
    meta('property', 'og:url', url);
    meta('property', 'og:type', 'website');
    setTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', url);
  }, [title, description]);
}
