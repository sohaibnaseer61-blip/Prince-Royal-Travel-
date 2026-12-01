import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Car,
  CheckCircle2,
  Coins,
  Compass,
  CreditCard,
  Luggage,
  Mail,
  MapPin,
  PhoneCall,
  Plane,
  ShieldCheck,
  Users,
  Utensils,
} from 'lucide-react';
import { CallNowButton, CityButton, WhatsAppButton } from '../components/ActionButtons';
import { BrandLogo } from '../components/BrandLogo';
import { QuickBookingForm } from '../components/QuickBookingForm';
import { ResilientImage } from '../components/ResilientImage';
import { SeoHead } from '../components/SeoHead';
import { YerevanLocationMap } from '../components/YerevanLocationMap';
import { SUPPORTED_CURRENCIES, SupportedCurrency, useCurrency } from '../context/CurrencyContext';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { ARMENIA_DESTINATIONS } from '../catalog/destinations';
import { FLEET_CATEGORIES, FleetCategory } from '../catalog/fleet';
import { TOUR_PACKAGES } from '../catalog/packages';
import { IMAGES, SITE_CONFIG } from '../catalog/siteConfig';
import { apiRequest } from '../lib/apiClient';

export function HomePage() {
  const { navigate, openBookingModal } = useRouter();
  const { settings, phoneHref, emailHref, getPageMeta, getWhatsAppHref } = useSiteContent();
  const { currency, setCurrency, formatRateDisplay } = useCurrency();
  const [fleet, setFleet] = useState<FleetCategory[]>(FLEET_CATEGORIES);

  // Direct Inquiry form state
  const [inqName, setInqName] = useState('');
  const [inqEmail, setInqEmail] = useState('');
  const [inqPhone, setInqPhone] = useState('');
  const [inqSubject, setInqSubject] = useState('Armenia Travel & Car Rental Inquiry');
  const [inqMessage, setInqMessage] = useState('');
  const [inqWebsiteUrl, setInqWebsiteUrl] = useState('');
  const [inqRenderedAt, setInqRenderedAt] = useState(() => Date.now());
  const [inqSending, setInqSending] = useState(false);
  const [inqError, setInqError] = useState('');
  const [inqSuccessRef, setInqSuccessRef] = useState('');
  const [inqNotifUrl, setInqNotifUrl] = useState('');

  useEffect(() => {
    fetch('/api/fleet')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { fleet?: FleetCategory[] } | null) => {
        if (data?.fleet && data.fleet.length > 0) {
          setFleet(data.fleet);
        }
      })
      .catch(() => {});
  }, []);

  const homeMeta = getPageMeta('/', {
    name: 'Home',
    hero_title: SITE_CONFIG.tagline,
    hero_subtitle: settings.hero_description,
    hero_image: settings.hero_image || IMAGES.heroYerevanTwilight,
    seo_title: `${settings.company_name} | ${SITE_CONFIG.tagline} — Yerevan, Armenia`,
    meta_description:
      'Prince Royal Travel Rental LLC in Yerevan, Armenia. Luxury & economy car rentals, 24/7 Zvartnots Airport (EVN) transfers, Armenia tours, worldwide packages, Halal dining coordination, and business setup.',
  });

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInqError('');
    setInqSuccessRef('');
    setInqSending(true);
    try {
      const resp = await apiRequest<{
        success: boolean;
        referenceCode: string;
        notification?: { whatsappUrl?: string };
      }>('/api/inquiries', {
        method: 'POST',
        body: {
          name: inqName.trim(),
          email: inqEmail.trim(),
          phone: inqPhone.trim(),
          subject: inqSubject.trim(),
          message: inqMessage.trim(),
          websiteUrl: inqWebsiteUrl,
          formRenderedAt: inqRenderedAt,
        },
      });
      setInqSuccessRef(resp.referenceCode || 'INQ-LOGGED');
      setInqNotifUrl(resp.notification?.whatsappUrl || '');
      setInqName('');
      setInqEmail('');
      setInqPhone('');
      setInqMessage('');
      setInqRenderedAt(Date.now());
    } catch (err) {
      setInqError(err instanceof Error ? err.message : 'Unable to send inquiry right now.');
    } finally {
      setInqSending(false);
    }
  };

  return (
    <>
      <SeoHead
        title={homeMeta.seo_title}
        description={homeMeta.meta_description}
        canonicalPath="/"
        breadcrumbs={[{ name: 'Home', path: '/' }]}
      />

      {/* 1. LUXURY CINEMATIC HERO WITH GLASS-EFFECT BRAND CARD & QUICK BOOKING ENGINE */}
      <section className="relative bg-[#071B3A] text-white overflow-hidden border-b border-[#C9A24A]/45">
        <div className="pointer-events-none absolute inset-0">
          <ResilientImage
            src={settings.hero_image || IMAGES.heroYerevanTwilight}
            alt="Black Mercedes-Benz luxury sedan parked before snow-capped Mount Ararat, historic Armenian monastery church, and flying airplane in a clear blue sky"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071B3A]/78 via-[#071B3A]/35 to-[#071B3A]/15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#071B3A]/20 via-transparent to-[#071B3A]/88" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A24A]/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-20 sm:pb-16 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Left: Glass-Effect Luxury Brand & Headline Card */}
            <div className="lg:col-span-6 rounded-2xl bg-[#071B3A]/62 backdrop-blur-md border border-[#C9A24A]/45 p-6 sm:p-8 shadow-[0_24px_60px_-15px_rgba(4,16,36,0.75)] space-y-5">
              <div className="flex items-center gap-4">
                <BrandLogo variant="compact" />
                <div className="border-l border-[#C9A24A]/60 pl-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFBA69]">
                    {settings.location}
                  </p>
                  <p className="font-display text-lg sm:text-xl font-semibold text-white">
                    {settings.company_name}
                  </p>
                </div>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.08] text-balance drop-shadow-[0_2px_10px_rgba(4,16,36,0.7)]">
                {settings.hero_title || SITE_CONFIG.tagline}
              </h1>

              <p className="text-sm sm:text-base text-white/92 leading-relaxed">
                {settings.hero_description}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/85 pt-1">
                <span>Self-Drive &amp; Chauffeur Fleet</span>
                <span className="text-[#DFBA69]" aria-hidden="true">
                  ·
                </span>
                <span>24/7 Airport Pickup (EVN)</span>
                <span className="text-[#DFBA69]" aria-hidden="true">
                  ·
                </span>
                <span>Armenia Tours &amp; Worldwide Packages</span>
                <span className="text-[#DFBA69]" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono-num text-[#DFBA69]">USD · AMD · EUR · GBP</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <CityButton
                  variant="gold"
                  onClick={() => openBookingModal({ preferredCurrency: currency })}
                >
                  Book Your Trip
                </CityButton>
                <WhatsAppButton variant="glass" label={`WhatsApp ${settings.phone_display}`} />
                <CallNowButton variant="navy" label="Call Yerevan Desk" />
              </div>
            </div>

            {/* Right: Open Scenic Showcase Space for Mercedes-Benz, Historic Monastery, Snowy Ararat & Airplane */}
            <div className="hidden lg:block lg:col-span-6 min-h-[280px]" aria-hidden="true" />
          </div>

          <div className="rounded-2xl p-1.5 sm:p-2 bg-[#071B3A]/40 backdrop-blur-md border border-[#C9A24A]/40 shadow-[0_24px_60px_-12px_rgba(4,16,36,0.7)]">
            <QuickBookingForm compact />
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION & OFFICIAL BRAND BANNER */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7823]">
              Official Agency Profile · Yerevan, Armenia
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#071B3A] leading-tight">
              International Hospitality, Ground Mobility &amp; Armenia Concierge
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Headquartered in Yerevan, {settings.company_name} delivers end-to-end travel logistics
              for holidaymakers, corporate delegations, families, and founders visiting Armenia or
              traveling abroad. Every inquiry goes directly to our reservations desk—no middlemen,
              clear pricing in four currencies, and attentive 24/7 airport coordination.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {[
                '24/7 Zvartnots Airport (EVN) Meet & Greet',
                'Self-Drive, Chauffeur & Monthly Fleet Plans',
                'Verified Halal Dining & Family Tour Support',
                'Armenia Company Formation & Local Guidance',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-[#151515]">
                  <CheckCircle2 className="w-4 h-4 text-[#C9A24A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <CityButton variant="navy" onClick={() => navigate('/car-rental')} icon="arrow">
                Explore Rental Fleet
              </CityButton>
              <CityButton
                variant="animated"
                onClick={() => navigate('/armenia-tours')}
                icon="arrow"
              >
                Armenia Travel &amp; Tours
              </CityButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#C9A24A]/40 shadow-2xl bg-[#071B3A]">
              <img
                src={SITE_CONFIG.bannerUrl}
                alt="Prince Royal Travel Rental LLC official horizontal branding banner"
                className="w-full h-auto object-cover"
              />
              <div className="px-6 py-4 bg-[#071B3A] text-white flex flex-wrap items-center justify-between gap-3 border-t border-[#C9A24A]/30">
                <div>
                  <p className="text-xs font-semibold text-[#C9A24A]">{SITE_CONFIG.tagline}</p>
                  <p className="text-xs text-white/75">{settings.location}</p>
                </div>
                <div className="font-mono-num text-xs text-white">
                  {settings.phone_display} · {settings.email}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE TRAVEL, AIRPORT & MOBILITY SERVICES */}
      <section className="py-16 sm:py-20 bg-[#F5F6F8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7823]">
              Integrated Services
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#071B3A]">
              Everything Needed for Your Stay in Armenia
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Car,
                title: 'Car Rental & Chauffeur Fleet',
                desc: 'Economy hatchbacks, comfort sedans, 4x4 SUVs, flagship luxury cars, sports bikes, and 7–18 passenger VIP vans.',
                path: '/car-rental',
                cta: 'View Rental Fleet',
                image: IMAGES.luxurySedan,
              },
              {
                icon: Plane,
                title: '24/7 Airport Pickup & Drop (EVN)',
                desc: 'Punctual private transfers from Zvartnots International Airport and Shirak Airport with live arrival flight monitoring.',
                path: '/armenia-tours',
                cta: 'Explore Transfers',
                image: IMAGES.vipTransfer,
              },
              {
                icon: Compass,
                title: 'Armenia Sightseeing & Tours',
                desc: 'Private guided routes across Yerevan, Lake Sevan, Garni Temple, Geghard Monastery, Dilijan, Tsaghkadzor, and Tatev.',
                path: '/armenia-tours',
                cta: 'Browse Destinations',
                image: IMAGES.geghardMonastery,
              },
              {
                icon: Users,
                title: 'Armenia & Worldwide Packages',
                desc: 'Family holidays, couple & honeymoon retreats, weekend escapes, and international flight + hotel coordination.',
                path: '/armenia-tour-packages',
                cta: 'View Packages',
                image: IMAGES.tsaghkadzorAlpine,
              },
              {
                icon: Utensils,
                title: 'Halal Food & Dining Concierge',
                desc: 'Reliable Halal restaurant planning in Yerevan and along multi-province sightseeing routes for families & groups.',
                path: '/halal-food-business',
                cta: 'Halal Food Info',
                image: IMAGES.halalFood,
              },
              {
                icon: Briefcase,
                title: 'Business Setup in Armenia',
                desc: 'Structured company formation coordination, local business orientation, executive mobility, and consultancy.',
                path: '/halal-food-business#business-setup',
                cta: 'Business Support',
                image: IMAGES.businessSetup,
              },
            ].map((card) => {
              const IconComp = card.icon;
              return (
                <article
                  key={card.title}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#C9A24A]/60 transition-all flex flex-col"
                >
                  <div className="aspect-[16/10] bg-[#071B3A] overflow-hidden relative">
                    <ResilientImage
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="w-10 h-10 rounded-xl bg-[#071B3A]/90 border border-[#C9A24A]/50 text-[#C9A24A] flex items-center justify-center absolute bottom-3 left-4">
                      <IconComp className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#071B3A]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(card.path)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#071B3A] hover:text-[#9E7823] transition-colors cursor-pointer self-start"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED RENTAL FLEET PREVIEW */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7823]">
                Modern Inspected Fleet
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#071B3A]">
                Featured Rental Vehicles
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F5F6F8] border border-slate-200">
                <Coins className="w-3.5 h-3.5 text-[#9E7823] ml-2" aria-hidden="true" />
                {SUPPORTED_CURRENCIES.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => setCurrency(c.code as SupportedCurrency)}
                    className={`px-2.5 py-1 rounded-md font-mono-num text-xs font-semibold cursor-pointer ${
                      currency === c.code
                        ? 'bg-[#071B3A] text-[#C9A24A]'
                        : 'text-slate-600 hover:text-[#071B3A]'
                    }`}
                  >
                    {c.code}
                  </button>
                ))}
              </div>
              <CityButton variant="navy" onClick={() => navigate('/car-rental')} icon="arrow">
                All Vehicles
              </CityButton>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fleet.slice(0, 6).map((car) => (
              <article
                key={car.id}
                className="rounded-2xl bg-[#F5F6F8] border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-[#C9A24A] transition-all"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#071B3A] overflow-hidden">
                    <ResilientImage
                      src={car.image}
                      alt={car.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#9E7823] uppercase tracking-wider">
                        {car.tier}
                      </span>
                      <span className="font-mono-num font-semibold text-[#071B3A]">
                        {formatRateDisplay(car.ratePlaceholder)}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#071B3A]">
                      {car.name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{car.description}</p>
                    <div className="pt-2 border-t border-slate-200/80 grid grid-cols-2 gap-2 text-xs text-slate-700">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#C9A24A]" />
                        {car.passengers}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Luggage className="w-3.5 h-3.5 text-[#C9A24A]" />
                        {car.luggage}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="px-5 pb-5 flex items-center gap-2">
                  <CityButton
                    variant="gold"
                    className="flex-1"
                    onClick={() =>
                      openBookingModal({
                        serviceType: `Car Rental: ${car.name}`,
                        vehicleType: car.name,
                        preferredCurrency: currency,
                      })
                    }
                  >
                    Request Vehicle
                  </CityButton>
                  <WhatsAppButton
                    variant="navy"
                    label="WhatsApp"
                    message={`Hello ${settings.company_name}, I would like to inquire about ${car.name} (${currency}).`}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ARMENIA DESTINATIONS & TOUR PACKAGES PREVIEW */}
      <section className="py-16 sm:py-20 bg-[#071B3A] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A24A]">
                Curated Sightseeing &amp; Holiday Routes
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white">
                Explore Iconic Landmarks Across Armenia
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <CityButton variant="gold" onClick={() => navigate('/armenia-tours')} icon="arrow">
                All Armenia Destinations
              </CityButton>
              <CityButton
                variant="glass"
                onClick={() => navigate('/armenia-tour-packages')}
                icon="arrow"
              >
                View Tour Packages
              </CityButton>
            </div>
          </div>

          {/* 4-Card Featured Destinations Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ARMENIA_DESTINATIONS.slice(0, 4).map((dest) => (
              <article
                key={dest.id}
                className="group rounded-2xl overflow-hidden bg-white/[0.06] border border-white/15 hover:border-[#C9A24A]/70 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#041024]">
                    <ResilientImage
                      src={dest.image}
                      alt={dest.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-mono-num text-[#C9A24A]">
                      {dest.region} · {dest.driveTimeFromYerevan}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-white">
                      {dest.name}
                    </h3>
                    <p className="mt-2 text-xs text-white/75 line-clamp-3 leading-relaxed">
                      {dest.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() =>
                      openBookingModal({
                        serviceType: `Armenia Tour: ${dest.name}`,
                        destination: dest.name,
                        preferredCurrency: currency,
                      })
                    }
                    className="text-xs font-semibold text-[#C9A24A] hover:text-white transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Book Private Visit</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Tour Package Highlights */}
          <div className="pt-8 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TOUR_PACKAGES.slice(0, 3).map((pkg) => (
              <article
                key={pkg.id}
                className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-mono-num text-[#C9A24A]">
                    {pkg.category} · {pkg.duration}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 text-xs text-white/75 leading-relaxed">{pkg.description}</p>
                </div>
                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono-num text-[#DFBA69]">
                    {formatRateDisplay(pkg.pricePlaceholder)}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate('/armenia-tour-packages')}
                    className="text-xs font-semibold text-white underline hover:text-[#C9A24A] cursor-pointer"
                  >
                    Details →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HALAL FOOD & BUSINESS SETUP INTRODUCTION */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <article className="rounded-2xl overflow-hidden border border-slate-200 bg-[#F5F6F8] grid grid-cols-1 sm:grid-cols-5">
            <div className="sm:col-span-2 bg-[#071B3A] min-h-[220px]">
              <ResilientImage
                src={IMAGES.halalFood}
                alt="Upscale Halal restaurant spread in Yerevan"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:col-span-3 p-6 flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E7823]">
                  Muslim-Friendly Armenia Travel
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#071B3A]">
                  Halal Food &amp; Dining Coordination
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Travel comfortably across Yerevan, Lake Sevan, and Dilijan with vetted Halal
                  restaurant recommendations and pre-coordinated family or group dining schedules.
                </p>
              </div>
              <CityButton
                variant="navy"
                onClick={() => navigate('/halal-food-business')}
                icon="arrow"
                className="self-start"
              >
                Explore Halal Dining Desk
              </CityButton>
            </div>
          </article>

          <article className="rounded-2xl overflow-hidden border border-slate-200 bg-[#F5F6F8] grid grid-cols-1 sm:grid-cols-5">
            <div className="sm:col-span-2 bg-[#071B3A] min-h-[220px]">
              <ResilientImage
                src={IMAGES.businessSetup}
                alt="Executive business setup consultancy in Yerevan Armenia"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:col-span-3 p-6 flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E7823]">
                  Corporate &amp; Founder Desk
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#071B3A]">
                  Business Setup in Armenia
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Practical guidance for company formation in Armenia, local Yerevan ground support,
                  long-term executive vehicle rentals, and arrival coordination.
                </p>
              </div>
              <CityButton
                variant="navy"
                onClick={() => navigate('/halal-food-business#business-setup')}
                icon="arrow"
                className="self-start"
              >
                Business Setup Support
              </CityButton>
            </div>
          </article>
        </div>
      </section>

      {/* 7. GOOGLE MAPS YEREVAN LOCATION & DIRECT INQUIRY / CURRENCY OPTIONS */}
      <section className="py-16 sm:py-20 bg-[#F5F6F8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <YerevanLocationMap />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: International Payment & Settlement Guide */}
            <div className="lg:col-span-5 space-y-6 bg-[#071B3A] text-white rounded-2xl p-6 sm:p-8 shadow-xl">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A24A]">
                  International Booking &amp; Settlement
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  Flexible Currencies &amp; Direct Dispatch
                </h2>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">
                  Submit your trip or rental request in USD, AMD, EUR, or GBP. Our Yerevan desk
                  confirms availability first—never automated card charges without written
                  confirmation.
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="p-4 rounded-xl bg-white/[0.06] border border-white/10 flex items-start gap-3">
                  <CreditCard className="w-5 h-5 text-[#C9A24A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">
                      Pay on Arrival · Bank Invoice · Card Link
                    </p>
                    <p className="text-xs text-white/70 mt-1">
                      Settle locally in Yerevan, via international corporate wire invoice, or request
                      a card payment link upon confirmation.
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.06] border border-white/10 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#C9A24A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Instant Email &amp; WhatsApp Dispatch</p>
                    <p className="text-xs text-white/70 mt-1">
                      Every submission alerts {settings.email} and WhatsApp {settings.phone_display}.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-2 text-sm text-white/85">
                <a
                  href={phoneHref}
                  className="flex items-center gap-2 font-mono-num hover:text-[#C9A24A]"
                >
                  <PhoneCall className="w-4 h-4 text-[#C9A24A]" />
                  <span>{settings.phone_display}</span>
                </a>
                <a href={emailHref} className="flex items-center gap-2 hover:text-[#C9A24A]">
                  <Mail className="w-4 h-4 text-[#C9A24A]" />
                  <span>{settings.email}</span>
                </a>
                <p className="flex items-center gap-2 text-white/70">
                  <MapPin className="w-4 h-4 text-[#C9A24A]" />
                  <span>{settings.location}</span>
                </p>
              </div>
            </div>

            {/* Right: Direct Inquiry Form */}
            <form
              onSubmit={handleInquirySubmit}
              className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4"
            >
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#071B3A]">
                  Send a Direct Travel, Car Rental or Business Inquiry
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Replies directly from our Yerevan concierge to your email or WhatsApp.
                </p>
              </div>

              <div className="sr-only" aria-hidden="true">
                <label htmlFor="home-inq-hp">Website</label>
                <input
                  id="home-inq-hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={inqWebsiteUrl}
                  onChange={(e) => setInqWebsiteUrl(e.target.value)}
                />
              </div>

              {inqError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  {inqError}
                </div>
              )}

              {inqSuccessRef && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 space-y-2"
                >
                  <p className="font-semibold">
                    Inquiry Logged · Reference {inqSuccessRef}
                  </p>
                  <p className="text-xs">
                    Sent to {settings.email}. You can also forward your inquiry directly on WhatsApp:
                  </p>
                  {inqNotifUrl && (
                    <a
                      href={inqNotifUrl || getWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#25D366] text-white text-xs font-semibold"
                    >
                      Open in WhatsApp →
                    </a>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hi-name" className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    id="hi-name"
                    type="text"
                    required
                    value={inqName}
                    onChange={(e) => setInqName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                  />
                </div>
                <div>
                  <label htmlFor="hi-email" className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    id="hi-email"
                    type="email"
                    required
                    value={inqEmail}
                    onChange={(e) => setInqEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                  />
                </div>
                <div>
                  <label htmlFor="hi-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="hi-phone"
                    type="text"
                    value={inqPhone}
                    onChange={(e) => setInqPhone(e.target.value)}
                    placeholder="+374 ... / +971 ... / +44 ..."
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                  />
                </div>
                <div>
                  <label htmlFor="hi-subject" className="block text-xs font-semibold text-slate-700 mb-1">
                    Inquiry Topic
                  </label>
                  <select
                    id="hi-subject"
                    value={inqSubject}
                    onChange={(e) => setInqSubject(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                  >
                    <option>Armenia Travel & Car Rental Inquiry</option>
                    <option>24/7 Zvartnots Airport Pickup / Drop</option>
                    <option>Armenia Holiday or Family Package</option>
                    <option>Halal Food & Restaurant Coordination</option>
                    <option>Business Setup in Armenia Consultancy</option>
                    <option>Flights, Hotels or Visa Support</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="hi-msg" className="block text-xs font-semibold text-slate-700 mb-1">
                  Travel Dates, Group Size &amp; Requirements *
                </label>
                <textarea
                  id="hi-msg"
                  rows={3}
                  required
                  minLength={8}
                  value={inqMessage}
                  onChange={(e) => setInqMessage(e.target.value)}
                  placeholder="Tell us your arrival dates, preferred vehicle or tour destinations, and preferred currency (USD, AMD, EUR, GBP)..."
                  className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <CityButton type="submit" variant="gold">
                  {inqSending ? 'Sending...' : 'Send Inquiry'}
                </CityButton>
                <WhatsAppButton variant="navy" label="WhatsApp Directly" />
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
