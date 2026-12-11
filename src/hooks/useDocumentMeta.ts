import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { STUDIO_CONFIG } from '../data/studioConfig';

interface DocumentMetaOptions {
  title: string;
  description: string;
  ogImage?: string;
}

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function useDocumentMeta({ title, description, ogImage }: DocumentMetaOptions) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    if (ogImage) {
      upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
      upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);
    }

    const baseOrigin = STUDIO_CONFIG.confirmedDomain
      ? STUDIO_CONFIG.confirmedDomain.replace(/\/$/, '')
      : window.location.origin;
    const canonicalUrl = `${baseOrigin}${pathname}`;

    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [title, description, ogImage, pathname]);
}
