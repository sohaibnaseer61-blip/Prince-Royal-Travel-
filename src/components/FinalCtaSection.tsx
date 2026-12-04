import { useRouter } from '../context/RouterContext';
import { IMAGES } from '../catalog/siteConfig';
import { CallNowButton, CityButton, WhatsAppButton } from './ActionButtons';
import { ResilientImage } from './ResilientImage';

export function FinalCtaSection() {
  const { navigate, openBookingModal } = useRouter();

  return (
    <section className="relative bg-[#0B172A] text-white overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <ResilientImage
          src={IMAGES.tatevMonastery}
          alt="Scenic Armenian mountains and Tatev Monastery gorge"
          className="w-full h-full object-cover object-center opacity-100 brightness-[1.04] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071B3A]/70 via-[#071B3A]/30 to-transparent" />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#F3DC9B] mb-3 drop-shadow-[0_1px_6px_rgba(4,16,36,0.9)]">
            Yerevan, Armenia · Personal Concierge &amp; Reservations · +374 93 365598
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12] drop-shadow-[0_3px_14px_rgba(4,16,36,0.9)]">
            Your Armenian Adventure Starts Here
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/95 leading-relaxed drop-shadow-[0_2px_10px_rgba(4,16,36,0.9)]">
            Discover the beauty of Armenia with comfortable transportation,
            personalized tours, and premium travel services.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <CityButton
              variant="gold"
              onClick={() => openBookingModal({ serviceType: 'Armenia Custom Trip' })}
            >
              Book Your Trip Today
            </CityButton>
            <CityButton
              variant="glass"
              onClick={() => navigate('/contact-us')}
            >
              Contact Our Travel Team
            </CityButton>
            <WhatsAppButton variant="navy" label="WhatsApp Us" />
            <CallNowButton variant="blackWhite" label="Call Now" />
          </div>
        </div>
      </div>
    </section>
  );
}
