import { useEffect } from 'react';
import { useLocation } from 'wouter';
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  jsonLdForPage,
  seoForPath,
} from '@/lib/seo';

/**
 * Keeps the document head correct as the SPA navigates.
 *
 * Each route already ships a prerendered HTML file with these tags baked in
 * (see `scripts/src/prerender-seo.ts`), so this is what keeps things right
 * after a client-side navigation — it never has to run for the first paint.
 */

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);

  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }

  el.setAttribute('content', content);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);

  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    document.head.appendChild(el);
  }

  el.href = href;
}

export function Seo() {
  const [location] = useLocation();

  useEffect(() => {
    const page = seoForPath(location);
    const url = `${SITE_URL}${page.path === '/' ? '/' : page.path}`;

    document.title = page.title;

    setMeta('meta[name="description"]', 'name', 'description', page.description);
    setMeta('meta[name="keywords"]', 'name', 'keywords', page.keywords);
    setLink('canonical', url);

    setMeta('meta[property="og:title"]', 'property', 'og:title', page.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', page.description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    setMeta('meta[property="og:image"]', 'property', 'og:image', DEFAULT_OG_IMAGE);
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);

    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', page.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', page.description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', DEFAULT_OG_IMAGE);
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');

    // Replace the structured data graph for this route.
    const id = 'seo-json-ld';
    document.getElementById(id)?.remove();

    const script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.textContent = jsonLdForPage(page);
    document.head.appendChild(script);
  }, [location]);

  return null;
}
