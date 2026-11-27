import { AlertTriangle, CheckCircle2, FileCheck2 } from 'lucide-react';
import { CallNowButton, CityButton, WhatsAppButton } from '../components/ActionButtons';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { useRouter } from '../context/RouterContext';
import { IMAGES } from '../data/siteConfig';

export function VisaAssistancePage() {
  const { openBookingModal } = useRouter();

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Visa Assistance', path: '/visa-assistance' },
  ];

  const faqs = [
    {
      question: 'Do you guarantee Armenia visa approval?',
      answer:
        'No. We provide travel documentation organization and general guidance only. Visa approval, processing times, and border entry decisions are made exclusively by official Armenian government and immigration authorities.',
    },
    {
      question: 'What kind of documentation support do you offer?',
      answer:
        'We help travelers review general entry prerequisites, organize supporting hotel or tour itinerary summaries, and understand standard application steps.',
    },
  ];

  return (
    <>
      <SeoHead
        title="Armenia Visa Assistance | Travel Documentation Support"
        description="Helpful travel documentation and Armenia visa assistance. Guidance on entry requirements, supporting travel itineraries, and application preparation."
        canonicalPath="/visa-assistance"
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        serviceName="Armenia Visa Assistance"
      />

      <PageHero
        title="Armenia Visa Assistance &amp; Documentation Support"
        subtitle="Get helpful travel documentation and visa assistance for your Armenia journey. Receive guidance regarding visa requirements, application information, and essential travel documents."
        image={IMAGES.tatevMonastery}
        imageAlt="Historic Tatev Monastery perched above forested canyon in Armenia"
        breadcrumbs={breadcrumbs}
        primaryCtaLabel="Request Documentation Support"
        primaryCtaService="Armenia Visa Assistance"
      />

      <section className="py-16 sm:py-24 bg-white text-[#0A0D12]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Mandatory Clear Disclaimer */}
          <div className="p-6 rounded-xl bg-amber-50 border border-amber-300 flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-amber-950">
                Important Visa &amp; Immigration Disclaimer
              </h2>
              <p className="text-sm text-amber-900 leading-relaxed">
                Our visa assistance service provides administrative guidance and
                travel documentation preparation support only. We are not a
                government embassy or immigration authority, and we do not
                guarantee visa issuance, processing speed, or entry approval.
                Final eligibility and decisions always rest with official
                Armenian consular and border officials.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-3xl font-semibold text-[#0A0D12]">
                How Our Travel Documentation Guidance Helps
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Entry regulations for Armenia depend on your passport nationality,
                purpose of visit, and length of stay. Some travelers enjoy
                visa-exempt entry, while others apply online via Armenia’s
                official e-Visa portal or through an embassy prior to travel.
              </p>

              <div className="space-y-4">
                {[
                  {
                    title: 'Entry Requirement Orientation',
                    desc: 'Guidance on checking whether your nationality requires a pre-arranged visa, e-Visa, or qualifies for visa-free arrival.',
                  },
                  {
                    title: 'Itinerary & Stay Documentation',
                    desc: 'Preparation of clear booking summaries for hotel stays, planned tour routes, and airport transfers booked through our desk.',
                  },
                  {
                    title: 'Pre-Departure File Review',
                    desc: 'Checklist verification covering passport validity windows, onward travel details, and supporting documentation organization.',
                  },
                ].map((step) => (
                  <div
                    key={step.title}
                    className="p-5 rounded-xl bg-[#F8F9FA] border border-slate-200 flex items-start gap-3.5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#C59B43] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-base font-semibold text-[#0A0D12]">
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#0B172A] text-white space-y-5">
              <div className="flex items-center gap-2.5 text-[#DFBA69]">
                <FileCheck2 className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Documentation Desk
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold">
                Ask About Travel Documentation
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Share your passport nationality, planned arrival date in
                Armenia, and whether you also need flight, hotel, or airport
                transfer arrangements.
              </p>
              <div className="flex flex-col gap-3">
                <CityButton
                  variant="gold"
                  className="w-full"
                  onClick={() => openBookingModal({ serviceType: 'Armenia Visa Assistance' })}
                >
                  Request Visa Guidance
                </CityButton>
                <WhatsAppButton variant="glass" className="w-full" label="WhatsApp Us" />
                <CallNowButton variant="blackWhite" className="w-full" label="Call +44 7300 092708" />
              </div>
            </div>
          </div>

          <div className="max-w-[900px] pt-6 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#0A0D12]">
              Visa Assistance Questions
            </h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((f) => (
                <div key={f.question} className="py-5 space-y-1.5">
                  <h3 className="text-base font-semibold text-[#0A0D12]">{f.question}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
