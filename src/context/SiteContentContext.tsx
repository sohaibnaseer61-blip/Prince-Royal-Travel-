import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SERVICES, ServiceItem } from '../catalog/services';
import { IMAGES, SITE_CONFIG, SOCIAL_CHANNELS, SocialChannel } from '../catalog/siteConfig';

export interface SiteSettingsMap {
  company_name: string;
  phone_display: string;
  email: string;
  location: string;
  hours: string;
  hero_title: string;
  hero_subtitle: string;
  hero_description: string;
  hero_image: string;
  tiktok_url: string;
  youtube_url: string;
  facebook_url: string;
}

export interface SitePageRecord {
  slug: string;
  name: string;
  hero_title: string;
  hero_subtitle: string;
  hero_image: string;
  seo_title: string;
  meta_description: string;
}

export interface SiteServiceOverride {
  slug: string;
  number: string;
  short_name: string;
  h1: string;
  category: 'Car & Mobility' | 'Tours & Transfers' | 'Travel Concierge';
  seo_lead: string;
  cta_label: string;
  image_url: string;
  image_alt: string;
  seo_title: string;
  meta_description: string;
  is_active: number;
}

const DEFAULT_SETTINGS: SiteSettingsMap = {
  company_name: SITE_CONFIG.companyName,
  phone_display: SITE_CONFIG.phoneDisplay,
  email: SITE_CONFIG.emailPlaceholder,
  location: SITE_CONFIG.addressPlaceholder,
  hours: SITE_CONFIG.hoursPlaceholder,
  hero_title: 'Travel More... Live Better...',
  hero_subtitle: 'Explore the World with Comfort & Style',
  hero_description:
    'Operating from Yerevan across Armenia and worldwide—delivering 24/7 EVN airport transfers, luxury & economy car rentals, Armenia sightseeing tours, custom holiday packages, Halal dining coordination, and business setup support.',
  hero_image: IMAGES.heroYerevanTwilight,
  tiktok_url: SOCIAL_CHANNELS.find((c) => c.id === 'tiktok')?.href || 'https://www.tiktok.com/',
  youtube_url: SOCIAL_CHANNELS.find((c) => c.id === 'youtube')?.href || 'https://www.youtube.com/',
  facebook_url: SOCIAL_CHANNELS.find((c) => c.id === 'facebook')?.href || 'https://www.facebook.com/',
};

interface SiteContentContextValue {
  settings: SiteSettingsMap;
  phoneHref: string;
  emailHref: string;
  whatsappDigits: string;
  getWhatsAppHref: (message?: string) => string;
  socialChannels: SocialChannel[];
  pagesBySlug: Record<string, SitePageRecord>;
  services: ServiceItem[];
  getPageMeta: (slug: string, fallback: Partial<SitePageRecord>) => SitePageRecord;
  getService: (slug: string) => ServiceItem;
  refreshSiteContent: () => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettingsMap>(DEFAULT_SETTINGS);
  const [pagesBySlug, setPagesBySlug] = useState<Record<string, SitePageRecord>>({});
  const [serviceOverrides, setServiceOverrides] = useState<Record<string, SiteServiceOverride>>({});

  const refreshSiteContent = useCallback(async () => {
    try {
      const res = await fetch('/api/site-content');
      if (!res.ok) return;
      const data = (await res.json()) as {
        settings?: Partial<SiteSettingsMap>;
        pages?: SitePageRecord[];
        services?: SiteServiceOverride[];
      };

      if (data.settings) {
        setSettings((prev) => ({ ...prev, ...data.settings }));
      }
      if (Array.isArray(data.pages)) {
        const nextPages: Record<string, SitePageRecord> = {};
        for (const p of data.pages) {
          nextPages[p.slug] = p;
        }
        setPagesBySlug(nextPages);
      }
      if (Array.isArray(data.services)) {
        const nextServices: Record<string, SiteServiceOverride> = {};
        for (const s of data.services) {
          nextServices[s.slug] = s;
        }
        setServiceOverrides(nextServices);
      }
    } catch {
      // Keep built-in defaults if server fetch fails
    }
  }, []);

  useEffect(() => {
    refreshSiteContent();
  }, [refreshSiteContent]);

  const phoneDigits = useMemo(() => {
    const digits = settings.phone_display.replace(/[^\d]/g, '');
    return digits || SITE_CONFIG.whatsappDigits;
  }, [settings.phone_display]);

  const phoneHref = useMemo(() => {
    const cleaned = settings.phone_display.replace(/[^\d+]/g, '');
    return `tel:${cleaned || '+37493365598'}`;
  }, [settings.phone_display]);

  const emailHref = useMemo(
    () => `mailto:${settings.email || SITE_CONFIG.emailPlaceholder}`,
    [settings.email]
  );

  const getWhatsAppHref = useCallback(
    (message?: string) => {
      const defaultMsg =
        'Hello Prince Royal Travel Rental LLC, I would like information about travel, car rental, or services in Yerevan, Armenia.';
      return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message || defaultMsg)}`;
    },
    [phoneDigits]
  );

  const socialChannels = useMemo<SocialChannel[]>(
    () => [
      {
        id: 'tiktok',
        label: 'TikTok',
        handle: '@mr.prince.khokhar',
        href: settings.tiktok_url || DEFAULT_SETTINGS.tiktok_url,
        external: true,
      },
      {
        id: 'youtube',
        label: 'YouTube',
        handle: '@princeroyaltravel',
        href: settings.youtube_url || DEFAULT_SETTINGS.youtube_url,
        external: true,
      },
      {
        id: 'facebook',
        label: 'Facebook',
        handle: settings.company_name || 'Prince Royal Travel',
        href: settings.facebook_url || DEFAULT_SETTINGS.facebook_url,
        external: true,
      },
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        handle: settings.phone_display,
        href: `https://wa.me/${phoneDigits}`,
        external: true,
      },
    ],
    [settings, phoneDigits]
  );

  const services = useMemo<ServiceItem[]>(() => {
    return SERVICES.map((base) => {
      const ov = serviceOverrides[base.slug];
      if (!ov) return base;
      return {
        ...base,
        shortName: ov.short_name || base.shortName,
        h1: ov.h1 || base.h1,
        category: ov.category || base.category,
        seoLead: ov.seo_lead || base.seoLead,
        ctaLabel: ov.cta_label || base.ctaLabel,
        image: ov.image_url || base.image,
        imageAlt: ov.image_alt || base.imageAlt,
        seoTitle: ov.seo_title || base.seoTitle,
        metaDescription: ov.meta_description || base.metaDescription,
      };
    }).filter((svc) => {
      const ov = serviceOverrides[svc.slug];
      return !ov || ov.is_active !== 0;
    });
  }, [serviceOverrides]);

  const getPageMeta = useCallback(
    (slug: string, fallback: Partial<SitePageRecord>): SitePageRecord => {
      const found = pagesBySlug[slug];
      return {
        slug,
        name: found?.name || fallback.name || slug,
        hero_title: found?.hero_title || fallback.hero_title || '',
        hero_subtitle: found?.hero_subtitle || fallback.hero_subtitle || '',
        hero_image: found?.hero_image || fallback.hero_image || IMAGES.heroAirportCar,
        seo_title: found?.seo_title || fallback.seo_title || SITE_CONFIG.companyName,
        meta_description: found?.meta_description || fallback.meta_description || '',
      };
    },
    [pagesBySlug]
  );

  const getService = useCallback(
    (slug: string): ServiceItem => {
      return services.find((s) => s.slug === slug) || SERVICES.find((s) => s.slug === slug) || SERVICES[0];
    },
    [services]
  );

  return (
    <SiteContentContext.Provider
      value={{
        settings,
        phoneHref,
        emailHref,
        whatsappDigits: phoneDigits,
        getWhatsAppHref,
        socialChannels,
        pagesBySlug,
        services,
        getPageMeta,
        getService,
        refreshSiteContent,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent(): SiteContentContextValue {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used inside SiteContentProvider');
  }
  return ctx;
}
