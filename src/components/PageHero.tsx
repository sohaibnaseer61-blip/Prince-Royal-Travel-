import { Breadcrumbs } from './Breadcrumbs';
import { BreadcrumbSchemaItem } from './SeoHead';
import { ResilientImage } from './ResilientImage';
import { CallNowButton, CityButton, WhatsAppButton } from './ActionButtons';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';

interface PageHeroProps {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  breadcrumbs: BreadcrumbSchemaItem[];
  primaryCtaLabel?: string;
  primaryCtaService?: string;
}

export function PageHero({
  title,
  subtitle,
  image,
  imageAlt,
  imagePosition = 'object-center',
  breadcrumbs,
  primaryCtaLabel = 'Get a Free Quote',
  primaryCtaService,
}: PageHeroProps) {
  const { openBookingModal } = useRouter();
  const { settings } = useSiteContent();

  return (
    <section className="relative bg-[#071B3A] text-white overflow-hidden min-h-[380px] sm:min-h-[440px] lg:min-h-[490px] flex items-center">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <ResilientImage
          src={image}
          alt={imageAlt}
          loading="eager"
          className={`w-full h-full object-cover ${imagePosition} opacity-100 brightness-[1.04] contrast-[1.05] saturate-[1.05] animate-hero-kenburns`}
        />
        {/* Light measured left-edge text scrim leaving center & right photography crystal clear */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071B3A]/72 via-[#071B3A]/32 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071B3A]/48 via-transparent to-[#071B3A]/18" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C9A24A]/65 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-14 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
        <div className="max-w-2xl">
          <Breadcrumbs items={breadcrumbs} dark />
          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.14] drop-shadow-[0_3px_14px_rgba(4,16,36,0.9)]">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/95 max-w-xl leading-relaxed drop-shadow-[0_2px_10px_rgba(4,16,36,0.9)]">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CityButton
              variant="gold"
              onClick={() =>
                openBookingModal({
                  serviceType: primaryCtaService || title,
                })
              }
            >
              {primaryCtaLabel}
            </CityButton>
            <WhatsAppButton
              variant="glass"
              label="WhatsApp Us"
              message={`Hello, I would like information about ${title} in Armenia.`}
            />
            <CallNowButton variant="navy" label={`Call ${settings.phone_display}`} />
          </div>
        </div>
      </div>
    </section>
  );
}
