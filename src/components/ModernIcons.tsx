import React from 'react';

type IconProps = {
  className?: string;
};

/**
 * Crisp modern solid-duotone SVG icons built on a 24x24 grid.
 * Secondary surfaces use reduced fillOpacity so single `text-*` color classes work seamlessly
 * across light, navy, and gold containers.
 */

export function HomeNavIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M3.5 10.6 12 3.5l8.5 7.1V19.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-8.9Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 21v-6a1.5 1.5 0 0 1 1.5-1.5h2a1.5 1.5 0 0 1 1.5 1.5v6"
        fill="currentColor"
      />
    </svg>
  );
}

export function LuxuryCarIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5.4 10.2 7.1 5.9A2 2 0 0 1 9 4.6h6a2 2 0 0 1 1.9 1.3l1.7 4.3"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="2.75"
        y="10"
        width="18.5"
        height="7.5"
        rx="2.2"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M5.2 17.5v1.6a.9.9 0 0 0 .9.9h1.3a.9.9 0 0 0 .9-.9v-1.6M15.7 17.5v1.6a.9.9 0 0 0 .9.9h1.3a.9.9 0 0 0 .9-.9v-1.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="6.75" cy="13.75" r="1.25" fill="currentColor" />
      <circle cx="17.25" cy="13.75" r="1.25" fill="currentColor" />
      <path d="M10.2 13.75h3.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function CommercialPlaneIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M21 15.8v-1.9l-7.8-4.7V4.2a1.2 1.2 0 1 0-2.4 0v5L3 13.9v1.9l7.8-2.3v4.7l-2.3 1.7V21l3.5-1 3.5 1v-1.1l-2.3-1.7v-4.7l7.8 2.3Z"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M12 3.2v16.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
    </svg>
  );
}

export function CompassRouteIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle
        cx="12"
        cy="12"
        r="9.25"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="m15.6 8.4-2.2 5.2-5 2 2.2-5.2 5-2Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1.05" fill="#071B3A" />
    </svg>
  );
}

export function LuggageTourIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M9 6.5V4.6A1.6 1.6 0 0 1 10.6 3h2.8A1.6 1.6 0 0 1 15 4.6v1.9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <rect
        x="5"
        y="6.5"
        width="14"
        height="13.5"
        rx="2.5"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M9.5 10.2v6.2M14.5 10.2v6.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M8 20v1.3M16 20v1.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function HalalDiningIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4.5 16.5a7.5 7.5 0 0 1 15 0H4.5Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M12 6.2a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Z" fill="currentColor" />
      <path d="M3 19.5h18" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" />
      <path d="M12 4.5v1.7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function BusinessBriefcaseIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M8.5 7V5.2A1.7 1.7 0 0 1 10.2 3.5h3.6a1.7 1.7 0 0 1 1.7 1.7V7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <rect
        x="3"
        y="7"
        width="18"
        height="13.2"
        rx="2.4"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M3.2 12.2c5.2 2 12.4 2 17.6 0" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
      <rect x="10.7" y="11" width="2.6" height="2.6" rx="0.6" fill="currentColor" />
    </svg>
  );
}

export function CalendarCheckIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect
        x="3.2"
        y="5"
        width="17.6"
        height="15.8"
        rx="2.6"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M7.5 3v3.5M16.5 3v3.5M3.5 9.6h17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="m9 14.8 2 2 4.2-4.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CalendarModernIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect
        x="3.2"
        y="5"
        width="17.6"
        height="15.8"
        rx="2.6"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M7.5 3v3.5M16.5 3v3.5M3.5 9.6h17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="8.8" cy="14" r="1.15" fill="currentColor" />
      <circle cx="12" cy="14" r="1.15" fill="currentColor" />
      <circle cx="15.2" cy="14" r="1.15" fill="currentColor" />
    </svg>
  );
}

export function MapPinDuotoneIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 21.3s6.5-5.3 6.5-11a6.5 6.5 0 1 0-13 0c0 5.7 6.5 11 6.5 11Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10.2" r="2.3" fill="currentColor" />
    </svg>
  );
}

export function PhoneDuotoneIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6.4 3.5h2.8a1.4 1.4 0 0 1 1.38 1.16l.5 2.75a1.4 1.4 0 0 1-.4 1.25L9.2 10.1a12.5 12.5 0 0 0 4.7 4.7l1.44-1.48a1.4 1.4 0 0 1 1.25-.4l2.75.5A1.4 1.4 0 0 1 20.5 14.8v2.8a1.9 1.9 0 0 1-2.06 1.9A15.4 15.4 0 0 1 4.5 5.56 1.9 1.9 0 0 1 6.4 3.5Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MailDuotoneIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect
        x="2.8"
        y="5"
        width="18.4"
        height="14"
        rx="2.4"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="m3.8 6.8 8.2 5.8 8.2-5.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GlobeCurrencyIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle
        cx="12"
        cy="12"
        r="9.25"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <ellipse cx="12" cy="12" rx="4.2" ry="9.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3.2 9.2h17.6M3.2 14.8h17.6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ShieldVerifiedIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 2.8 4.2 6v5.4c0 5 3.3 9.2 7.8 10.6 4.5-1.4 7.8-5.6 7.8-10.6V6L12 2.8Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="m8.8 12.2 2.2 2.2 4.4-4.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CreditCardModernIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect
        x="2.75"
        y="5.2"
        width="18.5"
        height="13.6"
        rx="2.5"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M3 9.6h18" stroke="currentColor" strokeWidth="2.1" />
      <rect x="6" y="13.2" width="4.2" height="2.4" rx="0.6" fill="currentColor" />
    </svg>
  );
}

export function ClockModernIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle
        cx="12"
        cy="12"
        r="9.25"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M12 7.2v5.1l3.3 2"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PassengersModernIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="9.2" cy="8.2" r="3.1" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M3.5 19.2a5.7 5.7 0 0 1 11.4 0"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="16.7" cy="9.2" r="2.3" stroke="currentColor" strokeWidth="1.65" />
      <path d="M16.5 14.2a4.3 4.3 0 0 1 4 4.3" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    </svg>
  );
}

export function CoinsModernIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <ellipse
        cx="9.5"
        cy="8"
        rx="6"
        ry="3.2"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path d="M3.5 8v8c0 1.8 2.7 3.2 6 3.2s6-1.4 6-3.2V8" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3.5 12c0 1.8 2.7 3.2 6 3.2s6-1.4 6-3.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M15.5 10.6c2.8.4 5 1.7 5 3.3V18c0 1.5-2.1 2.7-4.8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function CheckVerifiedIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="9.25" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="m8.4 12.2 2.4 2.4 4.8-4.8"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
