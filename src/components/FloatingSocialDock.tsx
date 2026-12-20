import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { useFooterInView } from '../hooks/useFooterInView';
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
  const footerInView = useFooterInView();
  const whatsappUrl = getWhatsAppHref(
    `Hello ${settings.company_name}, I would like assistance in ${settings.location}.`
  );
  const isHomepage = currentPath === '/';
  const visibleChannels = isHomepage
    ? socialChannels.filter((channel) => channel.id !== 'whatsapp')
    : socialChannels;

  return (
    <>
      {/* Right-Edge Social Channels Dock — compact & safe-area-aware on mobile, recedes smoothly when footer is in view so footer content is never overlapped */}
      <aside
        aria-label="Prince Royal Travel Social Channels"
        className={`fixed z-40 flex flex-col gap-1.5 md:gap-2 transition-all duration-200 ${
          isHomepage
            ? 'right-[max(0.625rem,env(safe-area-inset-right))] md:right-4 lg:right-6 bottom-[calc(0.875rem+env(safe-area-inset-bottom))] md:bottom-6'
            : 'right-[max(0.625rem,env(safe-area-inset-right))] md:right-4 bottom-[calc(0.875rem+env(safe-area-inset-bottom))] md:bottom-auto md:top-1/2 md:-translate-y-1/2'
        } ${
          footerInView
            ? 'opacity-0 pointer-events-none translate-x-3 md:opacity-100 md:pointer-events-auto md:translate-x-0'
            : 'opacity-100 translate-x-0'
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
              className={`group relative w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-[#071B3A]/90 backdrop-blur-md border shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 ${
                SIDE_ACCENTS[channel.id] || 'border-[#C9A24A]/40'
              }`}
            >
              <SocialBrandIcon id={channel.id} variant="brand" className="w-4 h-4 md:w-5 md:h-5" />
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
