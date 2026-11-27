import { AlertCircle, CheckCircle2 } from 'lucide-react';
import {
  CallNowButton,
  CityButton,
  WhatsAppButton,
} from '../components/ActionButtons';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { SeoHead } from '../components/SeoHead';
import { useRouter } from '../context/RouterContext';
import { getServiceBySlug, SERVICES } from '../data/services';

export function ServiceDetailPage({ slug }: { slug: string }) {
  const { navigate, openBookingModal } = useRouter();
  const service = getServiceBySlug(slug) || SERVICES[0];

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Our Services', path: '/our-services' },
    { name: service.shortName, path: `/services/${service.slug}` },
  ];

  const relatedServices = service.relatedSlugs
    .map((r) => getServiceBySlug(r))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.metaDescription}
        canonicalPath={`/services/${service.slug}`}
        breadcrumbs={breadcrumbs}
        faqs={service.faqs}
        serviceName={service.h1}
      />

      <PageHero
        title={service.h1}
        subtitle={service.seoLead}
        image={service.image}
        imageAlt={service.imageAlt}
        breadcrumbs={breadcrumbs}
        primaryCtaLabel={service.ctaLabel}
        primaryCtaService={service.shortName}
      />

      <section className="py-16 sm:py-24 bg-white text-[#0A0D12]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Primary Service Editorial Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9F7828]">
                {service.number}. {service.category}
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#0A0D12]">
                Service Overview &amp; Travel Standards
              </h2>
              <p className="text-base text-slate-700 leading-relaxed font-medium">
                {service.seoLead}
              </p>
              {service.extendedCopy.map((para) => (
                <p key={para} className="text-base text-slate-600 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            {service.disclaimer && (
              <div className="p-5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-sm text-amber-950">
                <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{service.disclaimer}</p>
              </div>
            )}

            <div className="p-6 rounded-xl bg-[#F8F9FA] border border-slate-200 space-y-4">
              <h3 className="font-display text-xl font-semibold text-[#0A0D12]">
                Key Service Highlights
              </h3>
              <ul className="space-y-3">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#C59B43] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visible Genuine FAQs (matched by JSON-LD FAQPage schema) */}
            <div className="space-y-4 pt-2">
              <h2 className="font-display text-2xl font-semibold text-[#0A0D12]">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {service.faqs.map((faq) => (
                  <div key={faq.question} className="py-5 space-y-2">
                    <h3 className="text-base font-semibold text-[#0A0D12]">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Booking Sidebar & Internal Links */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#0B172A] text-white">
              <div className="aspect-[16/10] overflow-hidden">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="font-display text-2xl font-semibold">
                  Reserve {service.shortName}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Request rates, vehicle availability, or custom itinerary
                  scheduling directly with our Armenia booking desk.
                </p>
                <div className="flex flex-col gap-3 pt-1">
                  <CityButton
                    variant="gold"
                    className="w-full"
                    onClick={() =>
                      openBookingModal({ serviceType: service.shortName })
                    }
                  >
                    {service.ctaLabel}
                  </CityButton>
                  <WhatsAppButton
                    variant="glass"
                    className="w-full"
                    label="WhatsApp for Booking"
                    message={`Hello, I would like to book ${service.shortName} in Armenia.`}
                  />
                  <CallNowButton
                    variant="blackWhite"
                    className="w-full"
                    label="Call +44 7300 092708"
                  />
                </div>
              </div>
            </div>

            {relatedServices.length > 0 && (
              <div className="p-6 rounded-xl bg-[#F8F9FA] border border-slate-200 space-y-4">
                <h3 className="font-display text-lg font-semibold text-[#0A0D12]">
                  Related Armenia Services
                </h3>
                <ul className="space-y-3">
                  {relatedServices.map((rel) => (
                    <li
                      key={rel.id}
                      className="pb-3 border-b border-slate-200 last:border-none last:pb-0"
                    >
                      <a
                        href={`/services/${rel.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/services/${rel.slug}`);
                        }}
                        className="group block"
                      >
                        <p className="text-sm font-semibold text-[#0B172A] group-hover:text-[#9F7828] transition-colors">
                          {rel.number}. {rel.shortName} →
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">
                          {rel.seoLead}
                        </p>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
