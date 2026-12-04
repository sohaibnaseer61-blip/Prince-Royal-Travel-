import { useEffect, useState } from 'react';
import { CalendarClock } from 'lucide-react';
import { CityButton, WhatsAppButton } from '../components/ActionButtons';
import {
  CheckVerifiedIcon,
  CoinsModernIcon,
  LuggageTourIcon,
  LuxuryCarIcon,
  PassengersModernIcon,
  ShieldVerifiedIcon,
} from '../components/ModernIcons';
import { PageHero } from '../components/PageHero';
import { QuickBookingForm } from '../components/QuickBookingForm';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { SUPPORTED_CURRENCIES, SupportedCurrency, useCurrency } from '../context/CurrencyContext';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { FLEET_CATEGORIES, FleetCategory } from '../catalog/fleet';
import { IMAGES } from '../catalog/siteConfig';

type FleetFilter = 'all' | 'standard' | 'luxury' | 'vans';

export function RentalCarServicesPage() {
  const { openBookingModal } = useRouter();
  const { settings, getPageMeta } = useSiteContent();
  const { currency, setCurrency, formatRateDisplay } = useCurrency();
  const [fleet, setFleet] = useState<FleetCategory[]>(FLEET_CATEGORIES);
  const [activeFilter, setActiveFilter] = useState<FleetFilter>('all');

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

  const meta = getPageMeta('/car-rental', {
    hero_title: 'Rental Car Services in Armenia',
    hero_subtitle:
      'Economy, comfort, 4x4 SUVs, flagship luxury cars, VIP vans, and long-term vehicle hire in Yerevan—available with self-drive or private driver.',
    hero_image: IMAGES.luxuryTouringYerevan,
    seo_title: 'Rental Car Services in Armenia | Prince Royal Travel Rental LLC',
    meta_description:
      'Economy cars, comfort sedans, SUVs, luxury fleet, self-drive, chauffeur-driven, and long-term car rental in Yerevan, Armenia.',
  });

  const filteredFleet = fleet.filter((car) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'standard') return car.tier === 'Standard Fleet';
    if (activeFilter === 'luxury') return car.tier === 'Luxury Fleet';
    if (activeFilter === 'vans') return car.id === 'vans-minibuses' || car.id.includes('suv');
    return true;
  });

  return (
    <>
      <SeoHead
        title={meta.seo_title}
        description={meta.meta_description}
        canonicalPath="/car-rental"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Rental Car Services', path: '/car-rental' },
        ]}
        serviceName="Car Rental & Chauffeur Fleet in Armenia"
      />

      <PageHero
        title={meta.hero_title}
        subtitle={meta.hero_subtitle}
        image={meta.hero_image}
        imageAlt="Silver-graphite luxury touring sedan parked on a sunlit pink-tuff stone boulevard in Yerevan Armenia"
        imagePosition="object-[68%_center] lg:object-center"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Rental Car Services', path: '/car-rental' },
        ]}
        primaryCtaLabel="Request Rental Quote"
        primaryCtaService="Car Rental Service in Armenia"
      />

      {/* Rental Booking Date, Time & Pickup Bar */}
      <section className="py-10 bg-[#071B3A] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <QuickBookingForm compact />
        </div>
      </section>

      {/* Self-Drive, Chauffeur & Long-Term Pillars */}
      <section className="py-14 bg-white border-b border-slate-200">
        <Reveal className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: LuxuryCarIcon,
              title: 'Self-Drive Car Rental',
              desc: 'Collect at Zvartnots Airport (EVN) or your Yerevan hotel with flexible daily or weekly rental options.',
              cta: 'Book Self-Drive',
            },
            {
              icon: ShieldVerifiedIcon,
              title: 'Chauffeur-Driven Hire',
              desc: 'Experienced local drivers fluent on Armenia’s mountain passes, city venues, and VIP airport arrivals.',
              cta: 'Book with Driver',
            },
            {
              icon: CalendarClock,
              title: 'Long-Term & Monthly Plans',
              desc: 'Custom monthly vehicle hire tailored for expats, corporate delegations, and business founders in Armenia.',
              cta: 'Request Monthly Rate',
            },
          ].map((mode) => {
            const ModeIcon = mode.icon;
            return (
              <div
                key={mode.title}
                className="p-6 rounded-2xl bg-[#F5F6F8] border border-slate-200 flex flex-col justify-between gap-4 hover:border-[#C9A24A]/60 transition-colors"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#071B3A] text-[#DFBA69] border border-[#C9A24A]/45 flex items-center justify-center mb-4">
                    <ModeIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[#071B3A]">
                    {mode.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{mode.desc}</p>
                </div>
                <CityButton
                  variant="navy"
                  onClick={() =>
                    openBookingModal({
                      serviceType: mode.title,
                      preferredCurrency: currency,
                    })
                  }
                  className="self-start"
                >
                  {mode.cta}
                </CityButton>
              </div>
            );
          })}
        </Reveal>
      </section>

      {/* Full Vehicle Fleet Grid with Filter & Multi-Currency Controls */}
      <section className="py-16 sm:py-20 bg-[#F5F6F8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7823]">
                Live Synced Fleet Categories
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#071B3A]">
                Economy, SUV &amp; Luxury Rental Fleet
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-2xl">
                Models, daily rates, and specifications can be customized by the administrator.
                Availability and final quotes in {currency} are confirmed directly by our Yerevan
                desk.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Currency Selector */}
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-white border border-slate-200">
                <CoinsModernIcon className="w-4 h-4 text-[#9E7823] ml-2" />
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
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Vehicle Classes' },
              { id: 'standard', label: 'Economy & Standard Fleet' },
              { id: 'luxury', label: 'Luxury & Executive' },
              { id: 'vans', label: 'SUVs & Group Vans' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id as FleetFilter)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-[#071B3A] text-[#C9A24A]'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-[#C9A24A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFleet.map((car) => (
              <article
                key={car.id}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#C9A24A] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#071B3A] overflow-hidden">
                    <ResilientImage
                      src={car.image}
                      alt={car.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-wider text-[#9E7823]">
                        {car.tier}
                      </span>
                      <span className="font-mono-num font-semibold text-[#071B3A]">
                        {formatRateDisplay(car.ratePlaceholder)}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#071B3A]">
                        {car.name}
                      </h3>
                      <p className="text-xs font-mono-num text-slate-500 mt-0.5">
                        {car.exampleModelsPlaceholder}
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{car.description}</p>

                    <div className="p-3.5 rounded-xl bg-[#F5F6F8] border border-slate-200 grid grid-cols-2 gap-2.5 text-xs text-[#151515]">
                      <span className="flex items-center gap-1.5">
                        <PassengersModernIcon className="w-4 h-4 text-[#9E7823]" />
                        {car.passengers}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <LuggageTourIcon className="w-4 h-4 text-[#9E7823]" />
                        {car.luggage}
                      </span>
                      <span className="col-span-2 text-slate-600">
                        {car.transmission} · {car.driveOptions}
                      </span>
                    </div>

                    <ul className="space-y-1.5 text-xs text-slate-600 pt-1">
                      {car.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <CheckVerifiedIcon className="w-4 h-4 text-[#C9A24A] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 flex items-center gap-2.5">
                  <CityButton
                    variant="gold"
                    className="flex-1"
                    onClick={() =>
                      openBookingModal({
                        serviceType: `Car Rental — ${car.name}`,
                        vehicleType: car.name,
                        preferredCurrency: currency,
                      })
                    }
                  >
                    Inquire Now
                  </CityButton>
                  <WhatsAppButton
                    variant="navy"
                    label="WhatsApp"
                    message={`Hello ${settings.company_name}, I would like an availability check for ${car.name} in Armenia (${currency}).`}
                  />
                </div>
              </article>
            ))}
          </div>

          {/* Sports Bike Rental Callout */}
          <Reveal className="group rounded-2xl bg-[#071B3A] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center border border-[#C9A24A]/35">
            <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:h-full bg-[#041024] overflow-hidden">
              <ResilientImage
                src={IMAGES.sportsBike}
                alt="Modern dark navy and gold sports motorcycle for rent in Yerevan Armenia"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A24A]">
                Specialty Two-Wheel Mobility
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                Sports Bike Rental in Yerevan &amp; Canyon Routes
              </h3>
              <p className="text-sm text-white/80 leading-relaxed max-w-xl">
                Licensed motorcycle riders can inquire for modern sports bikes for Yerevan
                boulevards and open scenic highways—subject to valid motorcycle licensing and
                safety briefing confirmation.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <CityButton
                  variant="gold"
                  onClick={() =>
                    openBookingModal({
                      serviceType: 'Sports Bike Rental',
                      vehicleType: 'Sports Bike Rental',
                      preferredCurrency: currency,
                    })
                  }
                >
                  Request Sports Bike
                </CityButton>
                <WhatsAppButton
                  variant="glass"
                  label="WhatsApp Bike Desk"
                  message={`Hello ${settings.company_name}, please share availability for Sports Bike Rental in Yerevan.`}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
