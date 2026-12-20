import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { ShieldVerifiedIcon } from './ModernIcons';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalInfoModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export function LegalInfoModal({ docType, onClose }: LegalInfoModalProps) {
  const { settings, phoneHref } = useSiteContent();

  useEffect(() => {
    if (!docType) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#041024]/75 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl max-h-[86vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-[#071B3A] border-t sm:border border-[#C9A24A]/45 text-white shadow-2xl p-5 sm:p-7 pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/15">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-[#C9A24A]/15 border border-[#C9A24A]/45 text-[#DFBA69] flex items-center justify-center shrink-0">
              <ShieldVerifiedIcon className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DFBA69]">
                {settings.company_name}
              </p>
              <h2 id="legal-modal-title" className="font-display text-xl sm:text-2xl font-semibold text-white">
                {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal information"
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isPrivacy ? (
          <div className="pt-4 space-y-3.5 text-xs sm:text-sm text-white/85 leading-relaxed">
            <p>
              <strong className="text-white">Information We Collect:</strong> When you submit a car
              rental, airport transfer, Armenia tour package, or business inquiry, we collect your
              name, contact number/WhatsApp, email address, travel dates, and service preferences
              solely to confirm availability and coordinate your booking in Yerevan, Armenia.
            </p>
            <p>
              <strong className="text-white">How We Use Your Details:</strong> Your contact details
              are used directly by our Yerevan concierge desk to issue written quotes in USD, AMD,
              EUR, or GBP, coordinate Zvartnots Airport (EVN) meet-and-greet pickups, and prepare
              rental documentation. We never sell or rent customer contact records to third-party
              marketers.
            </p>
            <p>
              <strong className="text-white">Data Requests &amp; Inquiries:</strong> To update or
              remove any submitted booking inquiry, contact{' '}
              <a href="mailto:info@princeroyaltravel.com" className="text-[#DFBA69] underline">
                info@princeroyaltravel.com
              </a>{' '}
              or call{' '}
              <a href={phoneHref} className="text-[#DFBA69] font-mono-num underline">
                {settings.phone_display}
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="pt-4 space-y-3.5 text-xs sm:text-sm text-white/85 leading-relaxed">
            <p>
              <strong className="text-white">Reservations &amp; Quotes:</strong> All vehicle rentals,
              private chauffeur services, airport transfers, tour packages, and business support
              requests are confirmed with a written quote in USD, AMD, EUR, or GBP prior to
              confirmation. No automated card charges occur on this website without your written
              approval.
            </p>
            <p>
              <strong className="text-white">Driver &amp; Rental Requirements:</strong> Self-drive
              renters must present a valid driver&apos;s license recognized in Armenia, passport/ID,
              and meet agreed handover terms at our office (172 Bashinjaghyan St, Yerevan) or
              Zvartnots Airport (EVN).
            </p>
            <p>
              <strong className="text-white">Schedule Changes &amp; Support:</strong> Flight arrival
              delays for Zvartnots Airport pickups are monitored continuously. Contact our 24/7
              desk at{' '}
              <a href={phoneHref} className="text-[#DFBA69] font-mono-num underline">
                {settings.phone_display}
              </a>{' '}
              for rescheduling or itinerary adjustments.
            </p>
          </div>
        )}

        <div className="pt-5 mt-5 border-t border-white/15 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto min-h-[44px] px-6 rounded-xl bg-[#C9A24A] text-[#071B3A] font-semibold text-sm hover:bg-[#DFBA69] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
