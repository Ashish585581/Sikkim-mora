import seoData from '../data/seo.json';
import { siteConfig } from '../config/siteConfig';
import { normalizePath } from './navigation';

interface RouteSeoEntry {
  title: string;
  description: string;
  heading: string;
  summary: string;
}

const routeSeoMap = seoData as Record<string, RouteSeoEntry>;

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Updates document title, canonical URL, and Open Graph / Twitter metadata
 * when navigating between client-side routes.
 */
export function updateRouteSeo(path: string) {
  const normalized = normalizePath(path);
  const entry = routeSeoMap[normalized] || routeSeoMap['/'];
  const baseUrl = siteConfig.siteUrl.replace(/\/+$/, '');
  const fullUrl = normalized === '/' ? `${baseUrl}/` : `${baseUrl}${normalized}`;

  document.title = entry.title;

  upsertMeta('name', 'title', entry.title);
  upsertMeta('name', 'description', entry.description);

  upsertMeta('property', 'og:url', fullUrl);
  upsertMeta('property', 'og:title', entry.title);
  upsertMeta('property', 'og:description', entry.description);

  upsertMeta('name', 'twitter:url', fullUrl);
  upsertMeta('name', 'twitter:title', entry.title);
  upsertMeta('name', 'twitter:description', entry.description);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', fullUrl);
}
