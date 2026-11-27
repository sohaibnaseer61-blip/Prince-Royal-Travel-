import React from 'react';
import { ArrowRight, MessageCircle, PhoneCall } from 'lucide-react';
import { getWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';

export type CityButtonVariant =
  | 'gold'
  | 'blackWhite'
  | 'navy'
  | 'glass'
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
  className?: string;
  icon?: 'arrow' | 'whatsapp' | 'phone' | 'none';
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<CityButtonVariant, string> = {
  gold: 'bg-gradient-to-r from-[#C59B43] via-[#D8B45E] to-[#B68C35] text-[#0A0D12] font-semibold shadow-sm hover:shadow-md hover:brightness-105 active:scale-[0.99] rounded-lg',
  blackWhite:
    'bg-[#0A0D12] text-white border border-[#0A0D12] font-medium shadow-sm hover:bg-white hover:text-[#0A0D12] active:scale-[0.99] rounded-lg',
  navy: 'bg-[#0B172A] text-white border border-[#1B2F4F] font-medium shadow-sm hover:bg-[#132544] hover:border-[#C59B43]/60 active:scale-[0.99] rounded-lg',
  glass:
    'bg-white/10 backdrop-blur-md text-white border border-white/25 font-medium shadow-sm hover:bg-white/20 hover:border-white/45 active:scale-[0.99] rounded-lg',
  animated:
    'group bg-transparent text-[#0B172A] border border-slate-300 font-medium hover:border-[#0B172A] hover:bg-[#0B172A] hover:text-white active:scale-[0.99] rounded-lg',
  cta: 'bg-[#C59B43] text-[#0A0D12] font-semibold shadow-sm hover:bg-[#DFBA69] hover:shadow-md active:scale-[0.99] rounded-xl',
};

export function CityButton({
  variant = 'gold',
  children,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  className = '',
  icon = 'none',
  ariaLabel,
}: CityButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm leading-none whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B43] focus-visible:ring-offset-2 cursor-pointer min-h-[44px]';

  const iconEl =
    icon === 'arrow' ? (
      <ArrowRight
        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    ) : icon === 'whatsapp' ? (
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
    ) : icon === 'phone' ? (
      <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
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
        {icon === 'whatsapp' || icon === 'phone' ? iconEl : null}
        <span>{children}</span>
        {icon === 'arrow' ? iconEl : null}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={combined}
    >
      {icon === 'whatsapp' || icon === 'phone' ? iconEl : null}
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
  return (
    <CityButton
      variant={variant}
      href={SITE_CONFIG.phoneHref}
      icon="phone"
      className={className}
      ariaLabel={`Call ${SITE_CONFIG.phoneDisplay}`}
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
  return (
    <CityButton
      variant={variant}
      href={getWhatsAppUrl(message)}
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
