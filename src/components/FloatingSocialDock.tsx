import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { SocialBrandIcon } from './SocialBrandIcons';

const SIDE_ACCENTS: Record<string, string> = {
  tiktok: 'border-white/25 hover:bg-[#111111] hover:border-[#C9A24A]',
  youtube: 'border-white/25 hover:bg-[#0D2854] hover:border-[#FF0000]/70',
  facebook: 'border-white/25 hover:bg-[#0D2854] hover:border-[#1877F2]/75',
  whatsapp: 'border-[#25D366]/55 hover:bg-[#0D2854] hover:border-[#25D366]',
};

export function FloatingSocialDock() {
  const { currentPath } = useRouter();
  const { settings, getWhatsAppHref, socialChannels } = useSiteContent();
  const whatsappUrl = getWhatsAppHref(
    `Hello ${settings.company_name}, I would like assistance in ${settings.location}.`
  );
  const isHomepage = currentPath === '/';
  const visibleChannels = isHomepage
    ? socialChannels.filter((channel) => channel.id !== 'whatsapp')
    : socialChannels;

  return (
    <>
      {/* Right-Edge Social Channels Dock (shifted to bottom-right on homepage so middle-right stays reserved for FloatingWhatsAppButton) */}
      <aside
        aria-label="Prince Royal Travel Social Channels"
        className={`fixed z-40 flex flex-col gap-1.5 sm:gap-2 ${
          isHomepage
            ? 'right-2.5 sm:right-4 lg:right-6 bottom-4 sm:bottom-6'
            : 'right-2 sm:right-4 top-[58%] sm:top-1/2 -translate-y-1/2'
        }`}
      >
        {visibleChannels.map((channel) => {
          const href = channel.id === 'whatsapp' ? whatsappUrl : channel.href;
          return (
            <a
              key={channel.id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${channel.label} — ${channel.handle}`}
              className={`group relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#071B3A]/90 backdrop-blur-md border shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 ${
                SIDE_ACCENTS[channel.id] || 'border-[#C9A24A]/40'
              }`}
            >
              <SocialBrandIcon id={channel.id} variant="brand" className="w-5 h-5" />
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
