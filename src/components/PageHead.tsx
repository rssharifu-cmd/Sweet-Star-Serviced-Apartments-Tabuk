import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

interface PageHeadProps {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
}

export function PageHead({
  titleAr,
  titleEn,
  descriptionAr,
  descriptionEn,
}: PageHeadProps) {
  const { lang } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const title = lang === 'ar' ? titleAr : titleEn;
    const description = lang === 'ar' ? descriptionAr : descriptionEn;

    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const origin = window.location.origin;
    const currentUrl = `${origin}${location.pathname}`;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    const upsertAlternate = (hreflang: string, href: string) => {
      let link = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'alternate');
        link.setAttribute('hreflang', hreflang);
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    };

    upsertAlternate('ar', `${currentUrl}?lang=ar`);
    upsertAlternate('en', `${currentUrl}?lang=en`);
    upsertAlternate('x-default', currentUrl);
  }, [lang, titleAr, titleEn, descriptionAr, descriptionEn, location.pathname]);

  return null;
}
