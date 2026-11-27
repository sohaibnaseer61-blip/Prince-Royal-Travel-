import { SITE_CONFIG } from '../data/siteConfig';

interface BrandLogoProps {
  variant?: 'header' | 'plaque' | 'compact';
  className?: string;
}

export function BrandLogo({ variant = 'header', className = '' }: BrandLogoProps) {
  if (variant === 'plaque') {
    return (
      <div
        className={`group relative inline-flex items-center justify-center rounded-2xl p-[2px] bg-gradient-to-br from-[#DFBA69] via-[#C59B43] to-[#7D5E1D] shadow-[0_14px_38px_-10px_rgba(197,155,67,0.42)] hover:shadow-[0_18px_46px_-8px_rgba(223,186,105,0.55)] transition-all duration-300 ${className}`}
      >
        <div className="relative rounded-[14px] bg-[#FDFBF7] px-5 py-3.5 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 rounded-[10px] border border-[#C59B43]/30"
          />
          <img
            src={SITE_CONFIG.logoUrl}
            alt={SITE_CONFIG.companyName}
            className="relative h-20 sm:h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-xl p-[1.5px] bg-gradient-to-br from-[#DFBA69] via-[#C59B43] to-[#8C6A20] shadow-md ${className}`}
      >
        <div className="rounded-[10px] bg-[#FDFBF7] px-3 py-1.5">
          <img
            src={SITE_CONFIG.logoUrl}
            alt={SITE_CONFIG.companyName}
            className="h-12 w-auto object-contain"
          />
        </div>
      </div>
    );
  }

  // Header Variant: Royal Gold Medallion Crest + Sculpted Metallic Wordmark
  return (
    <div className={`group inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      {/* Beveled Champagne-Gold & Ivory Crest Medallion */}
      <span className="relative inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full p-[2px] bg-gradient-to-br from-[#F3DC9B] via-[#C59B43] to-[#7A5B1A] shadow-[0_0_20px_rgba(197,155,67,0.32)] group-hover:shadow-[0_0_26px_rgba(223,186,105,0.55)] transition-all duration-300 shrink-0">
        <span className="relative w-full h-full rounded-full bg-[#FDFBF7] overflow-hidden flex items-center justify-center ring-1 ring-inset ring-[#0B172A]/10">
          <img
            src={SITE_CONFIG.logoUrl}
            alt=""
            aria-hidden="true"
            style={{
              transform: 'scale(1.86) translate(22.5%, 1%)',
              transformOrigin: 'center center',
            }}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:brightness-105"
          />
        </span>
      </span>

      {/* Single-element sculpted display wordmark */}
      <span className="font-display text-lg sm:text-[22px] font-semibold tracking-tight bg-gradient-to-r from-white via-[#F6E4B0] to-[#DFBA69] bg-clip-text text-transparent group-hover:from-[#FFF9E6] group-hover:to-[#F3D179] transition-all duration-200 whitespace-nowrap shrink-0">
        Prince Royal
      </span>
    </div>
  );
}
