import { useSiteContent } from '../context/SiteContentContext';
import { useFooterInView } from '../hooks/useFooterInView';
import { SocialBrandIcon } from './SocialBrandIcons';

/**
 * Homepage-only middle-right (desktop) / safe-area bottom-right (mobile) floating WhatsApp CTA button.
 * Reuses the existing site WhatsApp number and pre-filled message from SiteContentContext.
 */
export function FloatingWhatsAppButton() {
  const { settings, getWhatsAppHref } = useSiteContent();
  const footerInView = useFooterInView();
  const href = getWhatsAppHref();

  return (
    <div
      className={`fixed right-[max(0.55rem,env(safe-area-inset-right))] md:right-4 lg:right-6 bottom-[calc(8.25rem+env(safe-area-inset-bottom))] md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-40 transition-all duration-200 ${
        footerInView
          ? 'opacity-0 pointer-events-none translate-x-3 md:opacity-100 md:pointer-events-auto md:translate-x-0'
          : 'opacity-100 translate-x-0'
      }`}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat With Us on WhatsApp (${settings.phone_display})`}
        className="group relative flex items-center justify-center w-10 h-10 md:w-13 md:h-13 lg:w-14 lg:h-14 rounded-full animate-whatsapp-float focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA69] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B3A]"
      >
        {/* Subtle emerald pulse halo */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/45 animate-whatsapp-pulse"
        />

        {/* Modern 3D glossy circular WhatsApp badge with subtle Prince Royal gold rim */}
        <span
          className="relative flex items-center justify-center w-full h-full rounded-full bg-gradient-to-br from-[#34E878] via-[#25D366] to-[#128C7E] text-white border-[1.5px] border-[#DFBA69]/80 shadow-[0_12px_28px_-4px_rgba(18,140,126,0.7),0_6px_14px_rgba(7,27,58,0.45),inset_0_2px_4px_rgba(255,255,255,0.45),inset_0_-3px_6px_rgba(7,94,84,0.45)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:border-[#F7E5A8] group-hover:shadow-[0_16px_34px_-4px_rgba(37,211,102,0.75),0_8px_18px_rgba(7,27,58,0.5),inset_0_2px_5px_rgba(255,255,255,0.55)] group-active:scale-95"
        >
          {/* Specular top glass highlight for subtle 3D sphere depth */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 inset-x-2.5 h-2.5 rounded-full bg-gradient-to-b from-white/40 to-transparent"
          />
          <SocialBrandIcon
            id="whatsapp"
            className="relative w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 drop-shadow-[0_1px_2px_rgba(7,27,58,0.35)] transition-transform duration-300 group-hover:scale-105"
          />
        </span>

        {/* Luxury "Chat With Us" hover/focus tooltip */}
        <span
          role="tooltip"
          className="hidden md:inline-flex items-center gap-1.5 pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] absolute right-full mr-3.5 px-3.5 py-2 rounded-xl bg-[#071B3A]/95 border border-[#C9A24A]/60 text-white text-xs font-semibold tracking-wide whitespace-nowrap shadow-[0_12px_28px_rgba(4,16,36,0.65)]"
        >
          <span className="text-[#F5DC96]">Chat With Us</span>
          <span
            aria-hidden="true"
            className="w-2 h-2 rotate-45 bg-[#071B3A] border-t border-r border-[#C9A24A]/60 -mr-4.5 ml-1"
          />
        </span>
      </a>
    </div>
  );
}
