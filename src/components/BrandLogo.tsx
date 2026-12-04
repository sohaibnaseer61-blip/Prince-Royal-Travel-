import { SITE_CONFIG } from '../catalog/siteConfig';

interface BrandLogoProps {
  variant?: 'header' | 'plaque' | 'compact' | 'crest';
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Official Prince Royal Travel Rental LLC circular medallion logo.
 * Clipped cleanly to the golden outer rim so corners never appear against navy or light surfaces.
 */
function OfficialLogoMedallion({
  sizeClass = 'w-11 h-11',
  ringClass = 'ring-1 ring-[#DFBA69]/85',
}: {
  sizeClass?: string;
  ringClass?: string;
}) {
  return (
    <span
      className={`${sizeClass} relative inline-flex items-center justify-center rounded-full overflow-hidden bg-white shrink-0 select-none ${ringClass} shadow-[0_6px_18px_rgba(4,16,36,0.5)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
    >
      <img
        src={SITE_CONFIG.logoUrl}
        alt={SITE_CONFIG.companyName}
        loading="eager"
        decoding="async"
        className="w-full h-full object-cover object-center scale-[1.04]"
      />
    </span>
  );
}

export function BrandLogo({
  variant = 'header',
  tone = 'dark',
  className = '',
}: BrandLogoProps) {
  const isLight = tone === 'light';

  if (variant === 'crest') {
    return (
      <div className={`group inline-flex flex-col items-center gap-2.5 ${className}`}>
        <OfficialLogoMedallion
          sizeClass="w-24 h-24 sm:w-32 sm:h-32"
          ringClass="ring-2 ring-[#DFBA69]/90"
        />
        <div className="text-center leading-tight">
          <span
            className={`block font-display text-xl sm:text-2xl font-semibold tracking-tight ${
              isLight ? 'text-[#071B3A]' : 'text-white'
            }`}
          >
            Prince Royal <span className="italic text-[#C9A24A]">Travel</span>
          </span>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C9A24A] mt-0.5">
            Travel Rental LLC · Yerevan
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'plaque') {
    return (
      <div className={`group inline-flex items-center gap-3.5 ${className}`}>
        <OfficialLogoMedallion
          sizeClass="w-20 h-20 sm:w-24 sm:h-24"
          ringClass="ring-2 ring-[#DFBA69]/90"
        />
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`group inline-flex items-center justify-center ${className}`}>
        <OfficialLogoMedallion
          sizeClass="w-16 h-16"
          ringClass="ring-2 ring-[#DFBA69]/85"
        />
      </div>
    );
  }

  // Header Variant: Official Circular Prince Royal Medallion + Crisp Display Wordmark
  return (
    <div
      className={`group inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 ${className}`}
    >
      <OfficialLogoMedallion
        sizeClass="w-10 h-10 sm:w-12 sm:h-12"
        ringClass="ring-[1.5px] ring-[#DFBA69]/85"
      />

      <div className="flex flex-col leading-none">
        <span className="font-display text-[17px] sm:text-[21px] font-semibold tracking-tight whitespace-nowrap shrink-0 leading-none">
          <span
            className={
              isLight
                ? 'text-[#071B3A]'
                : 'bg-gradient-to-r from-white via-[#FAF0D1] to-[#E6C56F] bg-clip-text text-transparent'
            }
          >
            Prince Royal
          </span>{' '}
          <span
            className={`italic font-medium tracking-normal ${
              isLight
                ? 'text-[#9E7823]'
                : 'bg-gradient-to-r from-[#DFBA69] to-[#F7E5A8] bg-clip-text text-transparent'
            }`}
          >
            Travel
          </span>
        </span>
        <span
          className={`hidden sm:block text-[9px] font-semibold uppercase tracking-[0.22em] mt-1 ${
            isLight ? 'text-[#071B3A]/70' : 'text-[#DFBA69]/90'
          }`}
        >
          Travel Rental LLC
        </span>
      </div>
    </div>
  );
}
