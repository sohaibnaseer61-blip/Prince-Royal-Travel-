import { Building2, Check, MapPin } from 'lucide-react';
import { CallNowButton, CityButton, WhatsAppButton } from '../components/ActionButtons';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { SeoHead } from '../components/SeoHead';
import { useRouter } from '../context/RouterContext';
import { IMAGES } from '../data/siteConfig';

export function HotelBookingPage() {
  const { navigate, openBookingModal } = useRouter();

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Hotel Booking', path: '/hotel-booking' },
  ];

  const regions = [
    {
      region: 'Central Yerevan',
      style: 'Five-Star City Hotels · Boutique Heritage Stays',
      summary:
        'Stay within walking distance of Republic Square, Northern Avenue, the Opera House, and the Cascade terraces.',
      image: IMAGES.yerevanCascade,
      imageAlt: 'Yerevan city architecture and Cascade illuminated at blue hour',
    },
    {
      region: 'Lake Sevan Waterfront',
      style: 'Lakeside Resorts · Alpine Retreats',
      summary:
        'Wake up beside high-altitude sapphire waters with easy access to Sevanavank Monastery and summer shoreline dining.',
      image: IMAGES.lakeSevan,
      imageAlt: 'Lake Sevan and Sevanavank monastery under crisp morning sunlight',
    },
    {
      region: 'Dilijan & Tsaghkadzor',
      style: 'Forest Spa Resorts · Ski & Mountain Lodges',
      summary:
        'Ideal for restorative mountain retreats, autumn foliage escapes, and winter ski vacations on Mount Teghenis.',
      image: IMAGES.tatevMonastery,
      imageAlt: 'Misty emerald forested valleys and highlands of Armenia',
    },
  ];

  return (
    <>
      <SeoHead
        title="Hotel Booking in Armenia | Find Your Perfect Stay"
        description="Find comfortable accommodation in Armenia with hotel booking assistance across Yerevan, Lake Sevan, Dilijan, and Tsaghkadzor resorts."
        canonicalPath="/hotel-booking"
        breadcrumbs={breadcrumbs}
        serviceName="Hotel Booking in Armenia"
      />

      <PageHero
        title="Hotel Booking in Armenia"
        subtitle="Find comfortable accommodation in Armenia with convenient hotel booking assistance. Explore hotels, resorts, and accommodation options for business trips, family holidays, and tourism."
        image={IMAGES.yerevanCascade}
        imageAlt="Twilight view of Yerevan city center and pink tuff architecture"
        breadcrumbs={breadcrumbs}
        primaryCtaLabel="Request Hotel Options"
        primaryCtaService="Hotel Booking in Armenia"
      />

      <section className="py-16 sm:py-24 bg-[#F8F9FA] text-[#0A0D12]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9F7828]">
                Curated Stays Across Armenia
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0A0D12]">
                Accommodation Matched to Your Itinerary &amp; Comfort Level
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Whether you prefer a refined executive suite in downtown Yerevan,
                connecting family rooms for a multi-generational holiday, or a
                peaceful mountain sanctuary in Dilijan, we assist in shortlisting
                and coordinating suitable accommodations.
              </p>
              <ul className="space-y-2.5 pt-2">
                {[
                  'Coordinated arrival check-in aligned with your airport pickup',
                  'Options spanning boutique townhouses, 4-star, and 5-star properties',
                  'Multi-stop stay planning for Yerevan, Dilijan, Tsaghkadzor & Goris',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#C59B43] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 flex flex-wrap gap-3">
                <CityButton
                  variant="gold"
                  onClick={() => openBookingModal({ serviceType: 'Hotel Booking Assistance' })}
                >
                  Get a Free Quote
                </CityButton>
                <WhatsAppButton variant="navy" label="WhatsApp Travel Desk" />
                <CallNowButton variant="blackWhite" />
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 space-y-4">
              <div className="flex items-center gap-2.5 text-[#0B172A]">
                <Building2 className="w-5 h-5 text-[#C59B43]" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold">
                  Tell Us What You Need
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Share your check-in and check-out dates, number of rooms, guest
                count, and preferred neighborhood or resort area. We can also pair
                your stay with private transfers or a rental vehicle.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <CityButton
                  variant="cta"
                  onClick={() => navigate('/airport-transfers')}
                >
                  Pair With Airport Transfer
                </CityButton>
                <CityButton
                  variant="animated"
                  icon="arrow"
                  onClick={() => navigate('/armenia-tour-packages')}
                >
                  View Tour Packages
                </CityButton>
              </div>
            </div>
          </div>

          {/* Regional Accommodation Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {regions.map((item) => (
              <article
                key={item.region}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#0B172A] overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <p className="text-xs text-[#9F7828] font-medium flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{item.style}</span>
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#0A0D12]">
                      {item.region}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <CityButton
                    variant="navy"
                    className="w-full"
                    onClick={() =>
                      openBookingModal({
                        serviceType: `Hotel Booking — ${item.region}`,
                        destination: item.region,
                      })
                    }
                  >
                    Inquire About Stays
                  </CityButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
