import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import { CityButton, WhatsAppButton } from '../components/ActionButtons';
import {
  BusinessBriefcaseIcon,
  CheckVerifiedIcon,
  CompassRouteIcon,
  HalalDiningIcon,
  ShieldVerifiedIcon,
} from '../components/ModernIcons';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { useCurrency } from '../context/CurrencyContext';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { IMAGES } from '../catalog/siteConfig';
import { apiRequest } from '../lib/apiClient';

export function HalalBusinessPage() {
  const { openBookingModal } = useRouter();
  const { settings, getPageMeta, getWhatsAppHref } = useSiteContent();
  const { currency } = useCurrency();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Halal Food & Restaurant Coordination');
  const [message, setMessage] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [renderedAt, setRenderedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [refCode, setRefCode] = useState('');
  const [waUrl, setWaUrl] = useState('');

  const meta = getPageMeta('/halal-food-business', {
    hero_title: 'Halal Food & Business Services in Armenia',
    hero_subtitle:
      'Authentic Halal restaurant guidance and family dining coordination in Yerevan, paired with company formation, business consultancy, and executive local support across Armenia.',
    hero_image: IMAGES.halalFood,
    seo_title: 'Halal Food & Business Setup in Armenia | Prince Royal Travel Rental LLC',
    meta_description:
      'Trusted Halal food coordination in Yerevan & sightseeing routes plus company formation, business consultancy, and local ground support in Armenia.',
  });

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setRefCode('');
    setSubmitting(true);
    try {
      const resp = await apiRequest<{
        success: boolean;
        referenceCode: string;
        notification?: { whatsappUrl?: string };
      }>('/api/inquiries', {
        method: 'POST',
        body: {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject: topic,
          message: message.trim(),
          websiteUrl,
          formRenderedAt: renderedAt,
        },
      });
      setRefCode(resp.referenceCode || 'INQ-LOGGED');
      setWaUrl(resp.notification?.whatsappUrl || '');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setRenderedAt(Date.now());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title={meta.seo_title}
        description={meta.meta_description}
        canonicalPath="/halal-food-business"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Halal Food & Business Services', path: '/halal-food-business' },
        ]}
        serviceName="Halal Food Coordination & Business Setup in Armenia"
      />

      <PageHero
        title={meta.hero_title}
        subtitle={meta.hero_subtitle}
        image={meta.hero_image}
        imageAlt="Fine Halal culinary dinner spread with saffron rice and charcoal-grilled skewers in Yerevan"
        imagePosition="object-[65%_center] lg:object-center"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Halal Food & Business Services', path: '/halal-food-business' },
        ]}
        primaryCtaLabel="Request Halal or Business Consultation"
        primaryCtaService="Halal Food & Business Setup Consultation"
      />

      {/* SECTION A: HALAL FOOD SERVICES */}
      <section id="halal-food" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <Reveal className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7823]">
              <HalalDiningIcon className="w-4 h-4" />
              <span>Halal Food Services · Yerevan &amp; Tour Routes</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#071B3A]">
              Trusted Halal Dining &amp; Family Meal Planning Across Armenia
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Muslim families, corporate travelers, and international groups visiting Armenia can
              dine with complete peace of mind. We coordinate reservations and stopovers at trusted
              Halal-certified restaurants, Middle Eastern &amp; South Asian kitchens in Yerevan, and
              route-aligned dining along Lake Sevan, Dilijan, and Garni excursions.
            </p>

            <div className="space-y-3 pt-1">
              {[
                'Vetted Halal dining stops in central Yerevan & suburban avenues',
                'Pre-scheduled family lunch or dinner boxes during full-day sightseeing tours',
                'Private group & corporate Halal hospitality catering coordination',
                'Seamlessly paired with our private driver and VIP van schedules',
              ].map((pt) => (
                <div key={pt} className="flex items-start gap-2.5 text-sm text-[#151515]">
                  <CheckVerifiedIcon className="w-4 h-4 text-[#C9A24A] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <CityButton
                variant="gold"
                onClick={() =>
                  openBookingModal({
                    serviceType: 'Halal Food & Tour Dining Coordination',
                    preferredCurrency: currency,
                  })
                }
              >
                Plan Halal Dining
              </CityButton>
              <WhatsAppButton
                variant="navy"
                label="WhatsApp Halal Desk"
                message={`Hello ${settings.company_name}, I would like Halal restaurant & meal coordination during our stay in Yerevan, Armenia.`}
              />
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="group rounded-2xl overflow-hidden border border-slate-200 aspect-[4/5] bg-[#071B3A]">
              <ResilientImage
                src={IMAGES.halalFood}
                alt="Warm Halal restaurant platter with saffron rice, flatbread, and grilled meats"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="group rounded-2xl overflow-hidden border border-slate-200 aspect-[4/5] bg-[#071B3A] sm:mt-8">
              <ResilientImage
                src={IMAGES.halalPlatter}
                alt="Freshly grilled Halal dishes prepared for visiting families in Yerevan"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION B: BUSINESS SETUP IN ARMENIA */}
      <section id="business-setup" className="py-16 sm:py-20 bg-[#071B3A] text-white">
        <Reveal className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="group rounded-2xl overflow-hidden border border-[#C9A24A]/40 shadow-2xl aspect-[4/3] bg-[#041024]">
              <ResilientImage
                src={IMAGES.businessSetup}
                alt="Executive handshake overlooking Yerevan skyline representing business setup in Armenia"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A24A]">
              <BusinessBriefcaseIcon className="w-4 h-4" />
              <span>Start Your Business in Armenia &amp; Beyond</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              Company Formation, Consultancy &amp; Local Yerevan Support
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Establishing operations in Armenia? Our Yerevan team coordinates founder visits,
              initial business orientation, licensed specialist introductions, corporate ground
              transport, and extended vehicle leasing so you can move decisively from day one.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              {[
                {
                  icon: Building2,
                  title: 'Company Formation',
                  desc: 'Coordinated steps for LLC setup, office location tours, and local documentation.',
                },
                {
                  icon: CompassRouteIcon,
                  title: 'Business Consultancy',
                  desc: 'Structured local orientation, supplier meetings, and hospitality logistics.',
                },
                {
                  icon: ShieldVerifiedIcon,
                  title: 'Local Ground Support',
                  desc: 'EVN VIP pickups, long-term monthly cars, and bilingual Yerevan assistance.',
                },
              ].map((b) => {
                const IconComp = b.icon;
                return (
                  <div
                    key={b.title}
                    className="p-4 rounded-xl bg-white/[0.06] border border-white/15 space-y-2"
                  >
                    <IconComp className="w-5 h-5 text-[#C9A24A]" aria-hidden="true" />
                    <h3 className="font-display text-lg font-semibold text-white">{b.title}</h3>
                    <p className="text-xs text-white/75 leading-relaxed">{b.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <CityButton
                variant="gold"
                onClick={() =>
                  openBookingModal({
                    serviceType: 'Business Setup & Executive Mobility in Armenia',
                    preferredCurrency: currency,
                  })
                }
              >
                Book Business Consultation
              </CityButton>
              <WhatsAppButton
                variant="glass"
                label="WhatsApp Business Desk"
                message={`Hello ${settings.company_name}, I would like information about starting a business and local support in Yerevan, Armenia.`}
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* DEDICATED HALAL FOOD & BUSINESS INQUIRY FORM */}
      <section className="py-16 sm:py-20 bg-[#F5F6F8]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleInquiry}
            className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-5"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7823]">
                Direct Request Form
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#071B3A]">
                Inquire About Halal Dining or Business Setup
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Notifies {settings.email} &amp; WhatsApp {settings.phone_display}.
              </p>
            </div>

            <div className="sr-only" aria-hidden="true">
              <label htmlFor="hb-hp">Website</label>
              <input
                id="hb-hp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
              />
            </div>

            {error && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
              >
                {error}
              </div>
            )}

            {refCode && (
              <div
                role="status"
                className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 space-y-2"
              >
                <p className="font-semibold">Request Recorded · Reference {refCode}</p>
                <a
                  href={waUrl || getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#25D366] text-white text-xs font-semibold"
                >
                  Continue on WhatsApp →
                </a>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="hb-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  id="hb-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                />
              </div>
              <div>
                <label htmlFor="hb-email" className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  id="hb-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                />
              </div>
              <div>
                <label htmlFor="hb-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone / WhatsApp
                </label>
                <input
                  id="hb-phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+374 ... or +971 ..."
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                />
              </div>
              <div>
                <label htmlFor="hb-topic" className="block text-xs font-semibold text-slate-700 mb-1">
                  Service Topic
                </label>
                <select
                  id="hb-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                >
                  <option>Halal Food &amp; Restaurant Coordination</option>
                  <option>Business Setup &amp; Company Formation in Armenia</option>
                  <option>Combined Family Halal Tour + Vehicle Package</option>
                  <option>Executive Monthly Car Lease + Local Consultancy</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="hb-msg" className="block text-xs font-semibold text-slate-700 mb-1">
                Inquiry Details *
              </label>
              <textarea
                id="hb-msg"
                rows={4}
                required
                minLength={8}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share travel dates, group dining preferences, or business formation questions..."
                className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CityButton type="submit" variant="gold">
                {submitting ? 'Submitting...' : 'Submit Inquiry'}
              </CityButton>
              <WhatsAppButton variant="navy" label="WhatsApp Desk" />
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
