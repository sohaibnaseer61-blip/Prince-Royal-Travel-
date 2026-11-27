import { Check, Clock, Globe2, Plane } from 'lucide-react';
import { CallNowButton, CityButton, WhatsAppButton } from '../components/ActionButtons';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { useRouter } from '../context/RouterContext';
import { IMAGES } from '../data/siteConfig';

export function FlightBookingPage() {
  const { navigate, openBookingModal } = useRouter();

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Flight Booking', path: '/flight-booking' },
  ];

  return (
    <>
      <SeoHead
        title="Flight Ticket Booking | Armenia Travel Assistance"
        description="Plan your trip to or from Yerevan, Armenia with convenient flight ticket booking assistance for UK, Europe, Middle East, and international routes."
        canonicalPath="/flight-booking"
        breadcrumbs={breadcrumbs}
        serviceName="Flight Ticket Booking Assistance"
      />

      <PageHero
        title="Flight Ticket Booking & Armenia Air Travel Assistance"
        subtitle="Plan your journey with convenient flight ticket booking assistance. Get support with travel planning, flight options, and reservations for your next trip to or from Armenia."
        image={IMAGES.heroArarat}
        imageAlt="Mount Ararat skyline above the Ararat Valley in Armenia"
        breadcrumbs={breadcrumbs}
        primaryCtaLabel="Request Flight Options"
        primaryCtaService="Flight Ticket Booking Assistance"
      />

      <section className="py-16 sm:py-24 bg-white text-[#0A0D12]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9F7828]">
              International Connections Into EVN &amp; LWN
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0A0D12]">
              Coordinated Flight Planning for UK, Europe &amp; Global Travelers
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Travelers flying to Armenia’s Zvartnots International Airport (EVN)
              from London, Manchester, continental Europe, Dubai, Doha, or North
              America often balance layover durations, cabin preferences, and
              late-evening arrival windows.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              Our travel team helps review convenient routing options, baggage
              allowances, and return schedules so your flight tickets fit seamlessly
              around your hotel check-in, airport transfer, and Armenia sightseeing
              dates.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {[
                {
                  icon: Globe2,
                  title: 'Global Departures',
                  desc: 'Support for itineraries originating from the UK, EU, Gulf, and worldwide.',
                },
                {
                  icon: Clock,
                  title: 'Timed Transfers',
                  desc: 'Arrival windows synchronized directly with your private EVN airport pickup.',
                },
                {
                  icon: Plane,
                  title: 'Cabin Flexibility',
                  desc: 'Assistance comparing economy, premium economy, and business class routes.',
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="p-5 rounded-xl bg-[#F8F9FA] border border-slate-200 space-y-2"
                  >
                    <Icon className="w-5 h-5 text-[#C59B43]" aria-hidden="true" />
                    <h3 className="font-display text-lg font-semibold">{card.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#0B172A] text-white space-y-5">
            <h3 className="font-display text-2xl font-semibold">
              Request Flight Itinerary Support
            </h3>
            <p className="text-sm text-white/75 leading-relaxed">
              Share your departure city, preferred travel dates, cabin class, and
              passenger count. We will prepare practical flight options alongside
              optional airport transfer and hotel recommendations.
            </p>
            <ul className="space-y-2.5 text-sm text-white/85">
              {[
                'One-way, round-trip, and multi-city routings',
                'Family & group flight planning coordination',
                'Seamless alignment with Armenia tour start dates',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#DFBA69] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 pt-2">
              <CityButton
                variant="gold"
                className="w-full"
                onClick={() => openBookingModal({ serviceType: 'Flight Ticket Booking' })}
              >
                Get a Free Flight Quote
              </CityButton>
              <WhatsAppButton variant="glass" className="w-full" label="WhatsApp Travel Desk" />
              <CallNowButton variant="blackWhite" className="w-full" label="Call +44 7300 092708" />
            </div>
            <div className="pt-2 border-t border-white/10 flex justify-between text-xs text-white/70">
              <button
                type="button"
                onClick={() => navigate('/airport-transfers')}
                className="hover:text-[#DFBA69] underline cursor-pointer"
              >
                Airport Transfers →
              </button>
              <button
                type="button"
                onClick={() => navigate('/visa-assistance')}
                className="hover:text-[#DFBA69] underline cursor-pointer"
              >
                Visa Assistance →
              </button>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
