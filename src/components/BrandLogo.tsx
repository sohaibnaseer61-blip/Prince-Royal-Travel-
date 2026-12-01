import { SITE_CONFIG } from '../catalog/siteConfig';

interface BrandLogoProps {
  variant?: 'header' | 'plaque' | 'compact' | 'crest';
  className?: string;
}

export function BrandLogo({ variant = 'header', className = '' }: BrandLogoProps) {
  if (variant === 'crest') {
    return (
      <div
        className={`group relative inline-flex items-center justify-center rounded-full p-[3px] bg-gradient-to-br from-[#F7E5A8] via-[#C59B43] to-[#87641D] shadow-[0_18px_46px_-8px_rgba(197,155,67,0.55)] transition-transform duration-300 hover:scale-[1.02] ${className}`}
      >
        <div className="relative rounded-full bg-white p-1 overflow-hidden ring-2 ring-[#081936]/15">
          <img
            src={SITE_CONFIG.logoUrl}
            alt={SITE_CONFIG.companyName}
            className="w-20 h-20 sm:w-32 sm:h-32 rounded-full object-cover scale-[1.03]"
          />
        </div>
      </div>
    );
  }

  if (variant === 'plaque') {
    return (
      <div
        className={`group relative inline-flex items-center justify-center rounded-full p-[2.5px] bg-gradient-to-br from-[#F7E5A8] via-[#C59B43] to-[#7D5E1D] shadow-[0_14px_38px_-10px_rgba(197,155,67,0.45)] hover:shadow-[0_18px_46px_-8px_rgba(223,186,105,0.6)] transition-all duration-300 ${className}`}
      >
        <div className="relative rounded-full bg-white p-1 overflow-hidden">
          <img
            src={SITE_CONFIG.logoUrl}
            alt={SITE_CONFIG.companyName}
            className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover scale-[1.03] transition-transform duration-300 group-hover:scale-[1.05]"
          />
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-full p-[2px] bg-gradient-to-br from-[#F5E0A0] via-[#C59B43] to-[#8C6A20] shadow-md ${className}`}
      >
        <div className="rounded-full bg-white p-0.5 overflow-hidden">
          <img
            src={SITE_CONFIG.logoUrl}
            alt={SITE_CONFIG.companyName}
            className="h-14 w-14 rounded-full object-cover scale-[1.03]"
          />
        </div>
      </div>
    );
  }

  // Header Variant: Circular Gold-Framed Royal Crest + Sculpted Metallic Wordmark
  return (
    <div className={`group inline-flex items-center gap-2 sm:gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <span className="relative inline-flex items-center justify-center w-9 h-9 sm:w-12 sm:h-12 rounded-full p-[2px] bg-gradient-to-br from-[#F7E5A8] via-[#C59B43] to-[#7A5B1A] shadow-[0_0_22px_rgba(197,155,67,0.38)] group-hover:shadow-[0_0_28px_rgba(223,186,105,0.6)] transition-all duration-300 shrink-0">
        <span className="relative w-full h-full rounded-full bg-white overflow-hidden flex items-center justify-center ring-1 ring-inset ring-[#081936]/10">
          <img
            src={SITE_CONFIG.logoUrl}
            alt=""
            aria-hidden="true"
            className="w-full h-full rounded-full object-cover scale-[1.05] transition-transform duration-300 group-hover:scale-[1.08]"
          />
        </span>
      </span>

      <span className="font-display text-base sm:text-[22px] font-semibold tracking-tight bg-gradient-to-r from-white via-[#F6E4B0] to-[#DFBA69] bg-clip-text text-transparent group-hover:from-[#FFF9E6] group-hover:to-[#F3D179] transition-all duration-200 whitespace-nowrap shrink-0">
        Prince Royal
      </span>
    </div>
  );
}
