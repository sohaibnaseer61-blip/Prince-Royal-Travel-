import { ArrowRight } from 'lucide-react';
import { CallNowButton, CityButton, WhatsAppButton } from '../components/ActionButtons';
import { BrandLogo } from '../components/BrandLogo';
import {
  BusinessBriefcaseIcon,
  CheckVerifiedIcon,
  CommercialPlaneIcon,
  CompassRouteIcon,
  HalalDiningIcon,
  LuggageTourIcon,
  LuxuryCarIcon,
  MailDuotoneIcon,
  MapPinDuotoneIcon,
  PhoneDuotoneIcon,
  ShieldVerifiedIcon,
} from '../components/ModernIcons';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { useCurrency } from '../context/CurrencyContext';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { IMAGES, SITE_CONFIG } from '../catalog/siteConfig';

const CORE_PILLARS = [
  {
    number: '01',
    title: 'Direct Fleet & Vehicle Care',
    description:
      'Every Economy sedan, Comfort saloon, 4x4 SUV, Luxury flagship, and VIP Sprinter van is serviced locally in Yerevan and inspected prior to each handover at Zvartnots Airport (EVN) or city hotels.',
  },
  {
    number: '02',
    title: 'Armenian Hospitality & Halal Support',
    description:
      'Multilingual chauffeurs and local coordinators plan comfortable itineraries across Garni, Geghard, Lake Sevan, Dilijan, Tsaghkadzor, and Tatev with verified Halal dining guidance whenever requested.',
  },
  {
    number: '03',
    title: 'Clear Quotes in Four Currencies',
    description:
      'All car rentals, private transfers, multi-day packages, and business consultations are confirmed with written quotes in USD, AMD, EUR, or GBP with zero hidden fees or middleman markups.',
  },
];

const SERVICE_STANDARDS = [
  {
    icon: CommercialPlaneIcon,
    title: '24/7 EVN Airport Monitoring',
    body: 'Flight numbers are tracked continuously so our drivers wait outside Arrivals at Zvartnots International Airport (EVN) with meet-and-greet signage—even on early-morning or delayed landings.',
  },
  {
    icon: ShieldVerifiedIcon,
    title: 'Registered Yerevan Agency',
    body: 'Prince Royal Travel Rental LLC operates directly from Yerevan with transparent written rental terms, clean documentation, and single-point coordination by phone and WhatsApp.',
  },
  {
    icon: CompassRouteIcon,
    title: 'Private Drivers & Self-Drive Options',
    body: 'Choose effortless chauffeur-driven touring with an experienced local driver or flexible self-drive car hire backed by 24/7 roadside phone assistance throughout Armenia.',
  },
  {
    icon: BusinessBriefcaseIcon,
    title: 'Travel & Business Desk Combined',
    body: 'Beyond leisure holidays and family trips, our local team assists international founders, investors, and executives with Yerevan company formation guidance and ground logistics.',
  },
];

const QUICK_DESTINATIONS = [
  {
    title: 'Rental Car Services',
    subtitle: 'Economy, Comfort, 4x4 SUV, Luxury & VIP Vans',
    path: '/car-rental',
    icon: LuxuryCarIcon,
  },
  {
    title: 'Armenia Travel & Tours',
    subtitle: 'EVN Airport Transfers, Private Sightseeing & Hotels',
    path: '/armenia-tours',
    icon: CompassRouteIcon,
  },
  {
    title: 'Armenia Tour Packages',
    subtitle: 'Family, Honeymoon, Custom & Worldwide Packages',
    path: '/armenia-tour-packages',
    icon: LuggageTourIcon,
  },
  {
    title: 'Halal Food & Business',
    subtitle: 'Verified Halal Dining & Armenia Business Setup',
    path: '/halal-food-business',
    icon: HalalDiningIcon,
  },
];

export function AboutUsPage() {
  const { navigate, openBookingModal } = useRouter();
  const { settings, phoneHref, emailHref, getPageMeta } = useSiteContent();
  const { currency } = useCurrency();

  const meta = getPageMeta('/about-us', {
    hero_title: 'About Prince Royal Travel',
    hero_subtitle:
      'Your direct Yerevan travel, car rental, private tour, Halal dining, and Armenia business support partner—built around reliability, clear pricing, and personal hospitality.',
    hero_image: IMAGES.yerevanCascade,
    seo_title: 'About Us | Prince Royal Travel Rental LLC — Yerevan, Armenia',
    meta_description:
      'Meet Prince Royal Travel Rental LLC in Yerevan, Armenia. Direct luxury & economy car rentals, 24/7 EVN airport transfers, private Armenia tours, Halal dining coordination, and business setup support.',
  });

  return (
    <>
      <SeoHead
        title={meta.seo_title}
        description={meta.meta_description}
        canonicalPath="/about-us"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about-us' },
        ]}
        serviceName="About Prince Royal Travel Rental LLC — Yerevan Travel & Car Rental Agency"
      />

      <PageHero
        title={meta.hero_title}
        subtitle={meta.hero_subtitle}
        image={meta.hero_image}
        imageAlt="Panoramic twilight view over Yerevan Cascade complex and Mount Ararat in Armenia"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about-us' },
        ]}
        primaryCtaLabel="Plan Your Trip With Us"
        primaryCtaService="General Travel & Car Rental Inquiry"
      />

      {/* SECTION 1: COMPANY OVERVIEW & DIRECT DESK PROFILE */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <Reveal className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7823]">
              <ShieldVerifiedIcon className="w-4 h-4" />
              <span>Who We Are · Yerevan, Armenia</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#071B3A] leading-tight">
              One Direct Travel &amp; Mobility Partner in Yerevan
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {settings.company_name} was founded with a straightforward purpose: to help travelers,
              families, corporate guests, and international investors experience Armenia with complete
              comfort and peace of mind—under one accountable local team.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Instead of coordinating separate brokers for an airport pickup, a rental vehicle, a
              licensed sightseeing driver, Halal meals, or local company setup, you speak directly
              with our reservations desk in Yerevan. From Zvartnots Airport (EVN) meet-and-greet
              arrivals to tailored mountain routes across Lake Sevan, Dilijan, Garni, Geghard, and
              Tatev, every step is arranged before you land.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                'Direct Yerevan fleet ownership & inspected handovers',
                '24/7 Zvartnots Airport (EVN) flight-tracked pickups',
                'Transparent pricing in USD, AMD, EUR, and GBP',
                'Family-friendly itineraries & verified Halal support',
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-[#F5F6F8] border border-slate-200 text-xs sm:text-sm text-[#071B3A] font-medium"
                >
                  <CheckVerifiedIcon className="w-4 h-4 text-[#C9A24A] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl bg-[#071B3A] text-white p-7 sm:p-8 border border-[#C9A24A]/35 shadow-lg space-y-6">
              <div className="flex flex-col items-center text-center pb-5 border-b border-white/15">
                <BrandLogo variant="crest" tone="dark" />
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#DFBA69] font-semibold">
                  {SITE_CONFIG.tagline}
                </p>
              </div>

              <div className="space-y-3 text-sm text-white/90">
                <div className="flex items-start gap-3">
                  <MapPinDuotoneIcon className="w-4 h-4 text-[#DFBA69] shrink-0 mt-1" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/60">Headquarters</p>
                    <p className="font-medium text-white">
                      {settings.location} · {settings.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneDuotoneIcon className="w-4 h-4 text-[#DFBA69] shrink-0 mt-1" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/60">
                      Direct Reservations &amp; WhatsApp
                    </p>
                    <a
                      href={phoneHref}
                      className="font-mono-num font-semibold text-white hover:text-[#DFBA69] transition-colors"
                    >
                      {settings.phone_display}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MailDuotoneIcon className="w-4 h-4 text-[#DFBA69] shrink-0 mt-1" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/60">Official Email</p>
                    <div className="flex flex-wrap items-center gap-x-2">
                      <a
                        href="mailto:info@princeroyaltravel.com"
                        className="text-white hover:text-[#DFBA69] transition-colors font-medium"
                      >
                        info@princeroyaltravel.com
                      </a>
                      {settings.email &&
                        settings.email.toLowerCase() !== 'info@princeroyaltravel.com' && (
                          <>
                            <span className="text-white/40" aria-hidden="true">
                              ·
                            </span>
                            <a
                              href={emailHref}
                              className="text-white/85 hover:text-[#DFBA69] transition-colors"
                            >
                              {settings.email}
                            </a>
                          </>
                        )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <CallNowButton variant="gold" label="Call Desk" className="flex-1" />
                <WhatsAppButton
                  variant="glass"
                  label="WhatsApp"
                  message="Hello Prince Royal Travel Rental LLC, I would like to speak with your Yerevan team."
                  className="flex-1"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 1B: FOUNDER & CEO LEADERSHIP PROFILE */}
      <section className="py-16 sm:py-20 bg-[#F5F6F8] border-b border-slate-200">
        <Reveal className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <figure className="rounded-xl overflow-hidden bg-white border border-[#C9A24A]/45 shadow-[0_14px_38px_rgba(7,27,58,0.12)]">
              <div className="w-full overflow-hidden bg-[#FAF8F4]">
                <ResilientImage
                  src={IMAGES.founderCeo}
                  alt="Founder & CEO – Prince Royal Travel Rental LLC at Yerevan office desk"
                  className="w-full h-auto block object-cover object-center"
                />
              </div>
              <figcaption className="px-5 py-4 bg-[#071B3A] text-white border-t border-[#C9A24A]/40">
                <p className="font-display text-lg font-semibold text-white leading-snug">
                  Founder &amp; CEO – Prince Royal Travel Rental LLC
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-[#DFBA69] font-semibold mt-1">
                  Yerevan Headquarters · Direct Executive Desk
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7823]">
              <ShieldVerifiedIcon className="w-4 h-4" />
              <span>Leadership &amp; Promise</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#071B3A] leading-tight">
              Founder &amp; CEO – Prince Royal Travel Rental LLC
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every journey arranged through {settings.company_name} carries our personal guarantee
              of punctuality, immaculate vehicles, and sincere hospitality in Armenia. From the
              moment your flight touches down at Zvartnots International Airport (EVN) until your
              departure, our leadership stays directly reachable for every detail.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Whether you are visiting Yerevan for a family holiday, hiring an executive chauffeur
              or self-drive 4x4 SUV, coordinating Halal dining along mountain tour routes, or
              establishing business operations in Armenia, our desk ensures seamless ground
              support and clear written agreements every step of the way.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <CityButton
                variant="gold"
                icon="calendar"
                onClick={() =>
                  openBookingModal({
                    serviceType: 'Executive Inquiry — Founder Desk',
                    preferredCurrency: currency,
                  })
                }
              >
                Message Our Desk
              </CityButton>
              <WhatsAppButton
                variant="navy"
                label="WhatsApp Direct"
                message="Hello Founder & CEO Desk at Prince Royal Travel Rental LLC, I would like to discuss my trip or car rental in Armenia."
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 2: THREE EDITORIAL CORE PILLARS */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <Reveal className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7823]">
              Our Commitment
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#071B3A]">
              Why Guests Return to Prince Royal Travel
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-[#F5F6F8] rounded-xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <span className="font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7823]">
                    {pillar.number}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#071B3A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-[#071B3A]/75">
                  Direct Yerevan Coordination
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* SECTION 3: VISUAL STORY & SERVICE STANDARDS */}
      <section className="py-16 sm:py-20 bg-[#F5F6F8] border-b border-slate-200">
        <Reveal className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md aspect-[4/3]">
              <ResilientImage
                src={IMAGES.luxuryTouringYerevan}
                alt="Luxury touring vehicle with private chauffeur prepared along Yerevan boulevards"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm aspect-[4/3]">
                <ResilientImage
                  src={IMAGES.heroArarat}
                  alt="Mount Ararat rising beyond historic Armenian valley landscapes"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm aspect-[4/3]">
                <ResilientImage
                  src={IMAGES.vipTransfer}
                  alt="Executive airport VIP transfer van waiting curbside for passenger arrivals"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7823]">
                Service Standards
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#071B3A]">
                Built for Leisure Travelers, Families &amp; Executives
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SERVICE_STANDARDS.map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-5 rounded-xl bg-white border border-slate-200 space-y-2.5 shadow-sm"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#071B3A] text-[#DFBA69] flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#071B3A]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 4: EXPLORE OUR DIVISIONS & BOOKING CTA */}
      <section className="py-16 sm:py-20 bg-white">
        <Reveal className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7823]">
                Our Specialized Divisions
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#071B3A]">
                Explore Everything We Coordinate
              </h2>
            </div>
            <CityButton
              variant="gold"
              icon="calendar"
              onClick={() =>
                openBookingModal({
                  serviceType: 'Custom Armenia Itinerary & Fleet Inquiry',
                  preferredCurrency: currency,
                })
              }
            >
              Book Your Trip
            </CityButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {QUICK_DESTINATIONS.map((div) => {
              const IconComp = div.icon;
              return (
                <a
                  key={div.path}
                  href={div.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(div.path);
                  }}
                  className="group bg-[#F5F6F8] hover:bg-white rounded-xl border border-slate-200 hover:border-[#C9A24A] p-5 transition-all shadow-sm hover:shadow-md flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-[#071B3A]/5 text-[#9E7823] group-hover:bg-[#071B3A] group-hover:text-[#DFBA69] transition-colors flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#071B3A] group-hover:text-[#9E7823] transition-colors">
                      {div.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{div.subtitle}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#071B3A] group-hover:text-[#9E7823]">
                    <span>Explore Page</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              );
            })}
          </div>
        </Reveal>
      </section>
    </>
  );
}
