import { useSiteContent } from '../context/SiteContentContext';
import { SocialBrandIcon } from './SocialBrandIcons';

const SIDE_ACCENTS: Record<string, string> = {
  tiktok: 'border-white/25 text-white hover:bg-[#071B3A] hover:border-[#C9A24A]',
  youtube: 'border-white/25 text-[#FCA5A5] hover:bg-[#DC2626] hover:border-white/40 hover:text-white',
  facebook: 'border-white/25 text-[#93C5FD] hover:bg-[#1877F2] hover:border-white/40 hover:text-white',
  whatsapp: 'border-[#25D366]/55 text-[#86EFAC] hover:bg-[#25D366] hover:text-white',
};

export function FloatingSocialDock() {
  const { settings, getWhatsAppHref, socialChannels } = useSiteContent();
  const whatsappUrl = getWhatsAppHref(
    `Hello ${settings.company_name}, I would like assistance in ${settings.location}.`
  );

  return (
    <>
      {/* Bottom-Left Compact WhatsApp Direct Button */}
      <div className="fixed bottom-3 left-3 sm:bottom-5 sm:left-6 z-40">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp ${settings.phone_display}`}
          className="group relative inline-flex items-center gap-2 sm:gap-2.5 rounded-full bg-[#071B3A]/95 backdrop-blur-md p-1 pr-3.5 sm:p-1.5 sm:pr-4 border border-[#C9A24A]/60 shadow-[0_10px_24px_-6px_rgba(7,27,58,0.65)] hover:border-[#25D366] hover:-translate-y-0.5 transition-all duration-200"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#25D366] text-white shrink-0">
            <SocialBrandIcon id="whatsapp" className="w-4 h-4 sm:w-5 sm:h-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C9A24A]">
              WhatsApp Desk
            </span>
            <span className="font-mono-num text-[11px] sm:text-xs font-semibold text-white">
              {settings.phone_display}
            </span>
          </span>
        </a>
      </div>

      {/* Right-Edge Social Channels Dock (Desktop & Tablet/Mobile accessible) */}
      <aside
        aria-label="Prince Royal Travel Social Channels"
        className="fixed right-2 sm:right-4 top-[58%] sm:top-1/2 -translate-y-1/2 z-40 flex flex-col gap-1.5 sm:gap-2"
      >
        {socialChannels.map((channel) => {
          const href = channel.id === 'whatsapp' ? whatsappUrl : channel.href;
          return (
            <a
              key={channel.id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${channel.label} — ${channel.handle}`}
              className={`group relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#071B3A]/90 backdrop-blur-md border shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 ${
                SIDE_ACCENTS[channel.id] || 'border-[#C9A24A]/40 text-[#C9A24A]'
              }`}
            >
              <SocialBrandIcon id={channel.id} className="w-4 h-4" />
              <span className="hidden md:inline-block pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-[#071B3A] border border-[#C9A24A]/40 text-white text-xs font-medium whitespace-nowrap shadow-xl">
                <span className="text-[#C9A24A] font-semibold">{channel.label}</span>
                <span className="text-white/50 mx-1.5">·</span>
                <span>{channel.handle}</span>
              </span>
            </a>
          );
        })}
      </aside>
    </>
  );
}
