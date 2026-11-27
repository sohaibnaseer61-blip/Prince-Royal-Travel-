import { Check, Clock, Luggage, PlaneLanding } from 'lucide-react';
import { CallNowButton, CityButton, WhatsAppButton } from '../components/ActionButtons';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { PageHero } from '../components/PageHero';
import { QuickBookingForm } from '../components/QuickBookingForm';
import { ResilientImage } from '../components/ResilientImage';
import { SeoHead } from '../components/SeoHead';
import { useRouter } from '../context/RouterContext';
import { IMAGES } from '../data/siteConfig';

export function AirportTransfersPage() {
  const { openBookingModal } = useRouter();

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Airport Transfers', path: '/airport-transfers' },
  ];

  const routes = [
    {
      route: 'Zvartnots Airport (EVN) ↔ Yerevan City Center',
      time: 'Approx. 20–30 min',
      vehicles: 'Comfort Sedan · Luxury Sedan · Executive Van',
      ratePlaceholder: '[Transfer Rate Placeholder]',
    },
    {
      route: 'Zvartnots Airport (EVN) ↔ Tsaghkadzor Resort',
      time: 'Approx. 1 hr 10 min',
      vehicles: '4x4 SUV · Premium SUV · Group Minibus',
      ratePlaceholder: '[Transfer Rate Placeholder]',
    },
    {
      route: 'Zvartnots Airport (EVN) ↔ Lake Sevan / Dilijan',
      time: 'Approx. 1 hr 15 min – 1 hr 45 min',
      vehicles: 'Comfort Sedan · Premium SUV · Executive Van',
      ratePlaceholder: '[Transfer Rate Placeholder]',
    },
    {
      route: 'Shirak Airport (LWN, Gyumri) ↔ Yerevan / Resorts',
      time: 'Approx. 1 hr 45 min – 2 hrs',
      vehicles: 'Comfort Sedan · SUV · Private Minivan',
      ratePlaceholder: '[Transfer Rate Placeholder]',
    },
  ];

  return (
    <>
      <SeoHead
        title="Armenia Airport Transfers | Airport Pickup & Drop Service"
        description="Book reliable airport transfers in Armenia at Zvartnots (EVN) and Shirak (LWN). Private sedans, luxury SUVs, and VIP vans to Yerevan hotels and resorts."
        canonicalPath="/airport-transfers"
        breadcrumbs={breadcrumbs}
        serviceName="Armenia Airport Transfers"
      />

      <PageHero
        title="Armenia Airport Transfers"
        subtitle="Enjoy convenient airport pickup and drop-off services in Armenia. Arrange comfortable transportation between Zvartnots International Airport (EVN), hotels, city destinations, and popular resorts."
        image={IMAGES.vipTransfer}
        imageAlt="Chauffeur beside black executive VIP minivan ready for Armenia airport transfer"
        breadcrumbs={breadcrumbs}
        primaryCtaLabel="Book Airport Transfer"
        primaryCtaService="Airport Pickup & Drop Service"
      />

      <section className="py-16 sm:py-24 bg-white text-[#0A0D12]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9F7828]">
                Zvartnots (EVN) &amp; Shirak (LWN)
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0A0D12]">
                Smooth Arrival &amp; Departure Coordination Day or Night
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Many international flights from London, Europe, and the Middle
                East arrive in Yerevan during late-night or early-morning hours.
                Our private airport transfer service ensures a waiting vehicle
                sized for both your guests and luggage.
              </p>
              <ul className="space-y-3">
                {[
                  'Coordinated arrival monitoring using your flight number',
                  'Direct transfer to Yerevan hotels, apartments, or regional resorts',
                  'Sedans, luxury vehicles, 4x4 SUVs, and spacious VIP vans',
                  'Instant reservation assistance via +44 7300 092708',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#C59B43] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                <CityButton
                  variant="gold"
                  onClick={() =>
                    openBookingModal({
                      serviceType: 'Airport Pickup & Drop',
                      pickupLocation: 'Zvartnots International Airport (EVN)',
                    })
                  }
                >
                  Schedule Pickup
                </CityButton>
                <WhatsAppButton variant="navy" label="WhatsApp Flight Details" />
                <CallNowButton variant="animated" />
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 aspect-[16/10]">
              <ResilientImage
                src={IMAGES.luxurySedan}
                alt="Black executive sedan prepared for airport arrival transfer in Armenia"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Popular Transfer Corridors */}
          <div className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0D12]">
              Popular Armenia Airport Transfer Routes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {routes.map((r) => (
                <div
                  key={r.route}
                  className="p-6 rounded-xl bg-[#F8F9FA] border border-slate-200 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#0B172A]">
                        <Clock className="w-3.5 h-3.5 text-[#C59B43]" aria-hidden="true" />
                        {r.time}
                      </span>
                      <span className="font-mono-num text-[#9F7828]">{r.ratePlaceholder}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#0A0D12] flex items-start gap-2">
                      <PlaneLanding className="w-5 h-5 text-[#C59B43] shrink-0 mt-1" aria-hidden="true" />
                      <span>{r.route}</span>
                    </h3>
                    <p className="text-xs text-slate-600 flex items-center gap-1.5">
                      <Luggage className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>{r.vehicles}</span>
                    </p>
                  </div>
                  <CityButton
                    variant="blackWhite"
                    className="self-start"
                    onClick={() =>
                      openBookingModal({
                        serviceType: 'Airport Transfer',
                        destination: r.route,
                      })
                    }
                  >
                    Reserve Transfer
                  </CityButton>
                </div>
              ))}
            </div>
          </div>

          <QuickBookingForm />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
