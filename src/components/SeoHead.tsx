import { useEffect } from 'react';
import { SITE_CONFIG } from '../catalog/siteConfig';
import { ServiceFaq } from '../catalog/services';

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  breadcrumbs?: BreadcrumbSchemaItem[];
  faqs?: ServiceFaq[];
  serviceName?: string;
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  breadcrumbs,
  faqs,
  serviceName,
}: SeoHeadProps) {
  useEffect(() => {
    const origin = window.location.origin;
    const fullUrl = `${origin}${canonicalPath === '/' ? '' : canonicalPath}`;

    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          const match = selector.match(/property="([^"]+)"/);
          if (match) el.setAttribute('property', match[1]);
        } else if (selector.includes('name=')) {
          const match = selector.match(/name="([^"]+)"/);
          if (match) el.setAttribute('name', match[1]);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', fullUrl);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', fullUrl);

    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': ['TravelAgency', 'LocalBusiness'],
        name: SITE_CONFIG.companyName,
        slogan: SITE_CONFIG.tagline,
        description:
          'Prince Royal Travel Rental LLC in Yerevan, Armenia — Luxury & economy car rental, 24/7 EVN airport pickup & drop-off, private tours, holiday packages, Halal dining coordination, and business setup.',
        telephone: SITE_CONFIG.phoneDisplay,
        email: SITE_CONFIG.emailPlaceholder,
        url: origin,
        currenciesAccepted: 'USD, AMD, EUR, GBP',
        areaServed: {
          '@type': 'Country',
          name: 'Armenia',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Yerevan',
          addressCountry: 'AM',
        },
      },
    ];

    if (serviceName) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: serviceName,
        description,
        areaServed: {
          '@type': 'Country',
          name: 'Armenia',
        },
        provider: {
          '@type': 'TravelAgency',
          name: SITE_CONFIG.companyName,
          telephone: SITE_CONFIG.phoneDisplay,
        },
      });
    }

    if (breadcrumbs && breadcrumbs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: `${origin}${crumb.path === '/' ? '' : crumb.path}`,
        })),
      });
    }

    if (faqs && faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const scriptId = 'dynamic-seo-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schemas);
  }, [title, description, canonicalPath, breadcrumbs, faqs, serviceName]);

  return null;
}
