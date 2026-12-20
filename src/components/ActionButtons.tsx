import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { CalendarCheckIcon, PhoneDuotoneIcon } from './ModernIcons';
import { SocialBrandIcon } from './SocialBrandIcons';

export type CityButtonVariant =
  | 'gold'
  | 'blackWhite'
  | 'navy'
  | 'glass'
  | 'navyGlass'
  | 'animated'
  | 'cta';

interface CityButtonProps {
  variant?: CityButtonVariant;
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  icon?: 'arrow' | 'whatsapp' | 'phone' | 'calendar' | 'none';
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<CityButtonVariant, string> = {
  gold: 'bg-gradient-to-r from-[#C9A24A] via-[#DFBA69] to-[#B89038] text-[#071B3A] font-semibold shadow-sm hover:shadow-md hover:brightness-105 active:scale-[0.99] rounded-lg',
  blackWhite:
    'bg-[#151515] text-white border border-[#151515] font-medium shadow-sm hover:bg-white hover:text-[#151515] active:scale-[0.99] rounded-lg',
  navy: 'bg-[#071B3A] text-white border border-[#16325F] font-medium shadow-sm hover:bg-[#0D2854] hover:border-[#C9A24A]/65 active:scale-[0.99] rounded-lg',
  glass:
    'bg-white/10 backdrop-blur-md text-white border border-white/25 font-medium shadow-sm hover:bg-white/20 hover:border-white/45 active:scale-[0.99] rounded-lg',
  navyGlass:
    'bg-[#071B3A]/90 md:bg-white/10 backdrop-blur-md text-white border border-[#C9A24A]/55 md:border-white/25 font-medium shadow-sm hover:bg-[#0D2854] md:hover:bg-white/20 hover:border-[#DFBA69] md:hover:border-white/45 active:scale-[0.99] rounded-lg',
  animated:
    'group bg-transparent text-[#071B3A] border border-slate-300 font-medium hover:border-[#071B3A] hover:bg-[#071B3A] hover:text-white active:scale-[0.99] rounded-lg',
  cta: 'bg-[#C9A24A] text-[#071B3A] font-semibold shadow-sm hover:bg-[#DFBA69] hover:shadow-md active:scale-[0.99] rounded-xl',
};

export function CityButton({
  variant = 'gold',
  children,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  disabled = false,
  className = '',
  icon = 'none',
  ariaLabel,
}: CityButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 px-3.5 sm:px-5 py-2.5 text-xs sm:text-sm leading-none whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B43] focus-visible:ring-offset-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed min-h-[44px]';

  const iconEl =
    icon === 'arrow' ? (
      <ArrowRight
        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    ) : icon === 'whatsapp' ? (
      <SocialBrandIcon
        id="whatsapp"
        variant={variant === 'gold' || variant === 'animated' ? 'brand' : 'mono'}
        className="w-4 h-4 shrink-0"
      />
    ) : icon === 'phone' ? (
      <PhoneDuotoneIcon className="w-4 h-4 shrink-0" />
    ) : icon === 'calendar' ? (
      <CalendarCheckIcon className="w-4 h-4 shrink-0" />
    ) : null;

  const combined = `${baseClasses} ${VARIANT_CLASSES[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        className={combined}
      >
        {icon === 'whatsapp' || icon === 'phone' || icon === 'calendar' ? iconEl : null}
        <span>{children}</span>
        {icon === 'arrow' ? iconEl : null}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={combined}
    >
      {icon === 'whatsapp' || icon === 'phone' || icon === 'calendar' ? iconEl : null}
      <span>{children}</span>
      {icon === 'arrow' ? iconEl : null}
    </button>
  );
}

export function CallNowButton({
  variant = 'navy',
  label = 'Call Now',
  className = '',
}: {
  variant?: CityButtonVariant;
  label?: string;
  className?: string;
}) {
  const { settings, phoneHref } = useSiteContent();
  return (
    <CityButton
      variant={variant}
      href={phoneHref}
      icon="phone"
      className={className}
      ariaLabel={`Call ${settings.phone_display}`}
    >
      {label}
    </CityButton>
  );
}

export function WhatsAppButton({
  variant = 'glass',
  label = 'WhatsApp Us',
  message,
  className = '',
}: {
  variant?: CityButtonVariant;
  label?: string;
  message?: string;
  className?: string;
}) {
  const { getWhatsAppHref } = useSiteContent();
  return (
    <CityButton
      variant={variant}
      href={getWhatsAppHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      icon="whatsapp"
      className={className}
      ariaLabel={`${label} on WhatsApp`}
    >
      {label}
    </CityButton>
  );
}
