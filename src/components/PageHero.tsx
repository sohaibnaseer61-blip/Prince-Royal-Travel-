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
  breadcrumbs: BreadcrumbSchemaItem[];
  primaryCtaLabel?: string;
  primaryCtaService?: string;
}

export function PageHero({
  title,
  subtitle,
  image,
  imageAlt,
  breadcrumbs,
  primaryCtaLabel = 'Get a Free Quote',
  primaryCtaService,
}: PageHeroProps) {
  const { openBookingModal } = useRouter();
  const { settings } = useSiteContent();

  return (
    <section className="relative bg-[#071B3A] text-white overflow-hidden">
      <div className="absolute inset-0">
        <ResilientImage
          src={image}
          alt={imageAlt}
          loading="eager"
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071B3A]/95 via-[#071B3A]/80 to-[#071B3A]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071B3A] via-transparent to-[#071B3A]/60" />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <Breadcrumbs items={breadcrumbs} dark />
        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white max-w-3xl leading-[1.12]">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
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
    </section>
  );
}
