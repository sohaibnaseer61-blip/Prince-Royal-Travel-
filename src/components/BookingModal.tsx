import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  PAYMENT_METHODS,
  SUPPORTED_CURRENCIES,
  SupportedCurrency,
  useCurrency,
} from '../context/CurrencyContext';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { apiRequest } from '../lib/apiClient';
import { CallNowButton, CityButton, WhatsAppButton } from './ActionButtons';
import { CheckVerifiedIcon, CreditCardModernIcon } from './ModernIcons';

export function BookingModal() {
  const { bookingModalOpen, bookingPreset, closeBookingModal } = useRouter();
  const { settings, emailHref, phoneHref, getWhatsAppHref } = useSiteContent();
  const { currency: globalCurrency, setCurrency: setGlobalCurrency } = useCurrency();
  const today = new Date().toISOString().split('T')[0];

  const [fullName, setFullName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [serviceType, setServiceType] = useState('Car Rental / Travel Package');
  const [pickupLocation, setPickupLocation] = useState(
    'Zvartnots International Airport (EVN)'
  );
  const [destination, setDestination] = useState('Yerevan & Armenia Tours');
  const [pickupDate, setPickupDate] = useState(today);
  const [pickupTime, setPickupTime] = useState('10:00');
  const [returnDate, setReturnDate] = useState('');
  const [vehicleType, setVehicleType] = useState('Luxury Sedan');
  const [passengers, setPassengers] = useState('2');
  const [preferredCurrency, setPreferredCurrency] = useState<SupportedCurrency>(globalCurrency);
  const [paymentMethod, setPaymentMethod] = useState<string>(PAYMENT_METHODS[0].id);
  const [notes, setNotes] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [renderedAt, setRenderedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState('');
  const [notificationInfo, setNotificationInfo] = useState<{
    emailRecipient: string;
    emailSent: boolean;
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (bookingModalOpen) {
      setSubmitted(false);
      setSubmitting(false);
      setReferenceCode('');
      setNotificationInfo(null);
      setError('');
      setWebsiteUrl('');
      setRenderedAt(Date.now());
      if (bookingPreset.serviceType) setServiceType(bookingPreset.serviceType);
      if (bookingPreset.pickupLocation)
        setPickupLocation(bookingPreset.pickupLocation);
      if (bookingPreset.destination) setDestination(bookingPreset.destination);
      if (bookingPreset.pickupDate) setPickupDate(bookingPreset.pickupDate);
      if (bookingPreset.pickupTime) setPickupTime(bookingPreset.pickupTime);
      if (bookingPreset.returnDate) setReturnDate(bookingPreset.returnDate);
      if (bookingPreset.vehicleType) setVehicleType(bookingPreset.vehicleType);
      if (bookingPreset.passengers) setPassengers(bookingPreset.passengers);
      if (bookingPreset.preferredCurrency) {
        setPreferredCurrency(bookingPreset.preferredCurrency);
      } else {
        setPreferredCurrency(globalCurrency);
      }
      if (bookingPreset.paymentMethod) setPaymentMethod(bookingPreset.paymentMethod);
      if (bookingPreset.notes) setNotes(bookingPreset.notes);
    }
  }, [bookingModalOpen, bookingPreset, globalCurrency]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && bookingModalOpen) {
        closeBookingModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookingModalOpen, closeBookingModal]);

  if (!bookingModalOpen) return null;

  const whatsappSummary = `Hello ${settings.company_name}, booking inquiry:\n${
    referenceCode ? `Ref: ${referenceCode}\n` : ''
  }Service: ${serviceType}\nPickup: ${pickupLocation}\nDestination: ${destination}\nSchedule: ${pickupDate} (${pickupTime}) to ${
    returnDate || 'Flexible'
  }\nVehicle: ${vehicleType}\nPassengers: ${passengers}\nCurrency: ${preferredCurrency}\nPayment Preference: ${paymentMethod}${
    fullName ? `\nName: ${fullName}` : ''
  }${notes ? `\nNotes: ${notes}` : ''}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const contactVal = phoneOrEmail.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
    const isPhone = /^[+\d][\d\s()-]{6,}$/.test(contactVal);
    if (!isEmail && !isPhone) {
      setError('Please provide a valid phone number (with country code) or email address.');
      return;
    }

    if (returnDate && pickupDate && returnDate < pickupDate) {
      setError('Return date cannot be earlier than the pickup date.');
      return;
    }

    setSubmitting(true);
    try {
      const resp = await apiRequest<{
        success: boolean;
        referenceCode: string;
        notification?: {
          emailRecipient: string;
          emailSent: boolean;
          whatsappUrl: string;
          mailtoUrl: string;
        };
      }>('/api/bookings', {
        method: 'POST',
        body: {
          fullName: fullName.trim(),
          phoneOrEmail: contactVal,
          serviceType,
          vehicleType,
          pickupLocation,
          destination,
          pickupDate,
          pickupTime,
          returnDate: returnDate || pickupDate,
          passengers,
          preferredCurrency,
          paymentMethod,
          notes,
          websiteUrl,
          formRenderedAt: renderedAt,
        },
      });
      setReferenceCode(resp.referenceCode || '');
      setNotificationInfo(resp.notification || null);
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit booking right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071B3A]/80 backdrop-blur-sm overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl bg-white text-[#151515] rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        <div className="bg-[#071B3A] text-white px-6 py-5 flex items-center justify-between gap-4 border-b border-[#C9A24A]/35">
          <div>
            <h2
              id="booking-modal-title"
              className="font-display text-xl sm:text-2xl font-semibold"
            >
              Reserve &amp; Choose Settlement Currency
            </h2>
            <p className="text-xs sm:text-sm text-white/75 mt-0.5">
              {settings.company_name} · {settings.phone_display}
            </p>
          </div>
          <button
            type="button"
            onClick={closeBookingModal}
            aria-label="Close booking dialog"
            className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3.5">
              <CheckVerifiedIcon className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display text-xl font-semibold text-[#071B3A]">
                  Booking Request Logged
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Thank you, <span className="font-semibold text-[#151515]">{fullName}</span>. Your{' '}
                  <span className="font-semibold text-[#151515]">{serviceType}</span> inquiry for{' '}
                  <span className="font-mono-num">
                    {pickupDate} ({pickupTime})
                  </span>{' '}
                  is recorded with status <span className="font-semibold">Quote Pending</span>.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F5F6F8] border border-slate-200 text-sm text-slate-700 space-y-1.5">
              {referenceCode && (
                <p>
                  <span className="font-semibold">Reference Code:</span>{' '}
                  <span className="font-mono-num font-semibold text-[#071B3A]">
                    {referenceCode}
                  </span>
                </p>
              )}
              <p>
                <span className="font-semibold">Route:</span> {pickupLocation} → {destination}
              </p>
              <p>
                <span className="font-semibold">Currency &amp; Settlement:</span>{' '}
                <span className="font-mono-num font-semibold text-[#071B3A]">
                  {preferredCurrency}
                </span>{' '}
                · {paymentMethod}
              </p>
              <p>
                <span className="font-semibold">Contact Provided:</span> {phoneOrEmail}
              </p>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              No card has been charged automatically. Our Yerevan desk will confirm availability and
              share your itemized quote in <span className="font-semibold">{preferredCurrency}</span>{' '}
              via{' '}
              <a href={emailHref} className="font-semibold text-[#071B3A] underline">
                {notificationInfo?.emailRecipient || settings.email}
              </a>{' '}
              and WhatsApp ({settings.phone_display}).
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <CityButton
                variant="gold"
                href={notificationInfo?.whatsappUrl || getWhatsAppHref(whatsappSummary)}
                target="_blank"
                rel="noopener noreferrer"
                icon="whatsapp"
              >
                Send on WhatsApp
              </CityButton>
              <CityButton
                variant="navy"
                href={
                  notificationInfo?.mailtoUrl ||
                  `${emailHref}?subject=${encodeURIComponent(
                    `Booking Request ${referenceCode || ''} - ${serviceType}`
                  )}`
                }
              >
                Email Copy
              </CityButton>
              <CallNowButton variant="blackWhite" label={`Call ${settings.phone_display}`} />
              <CityButton variant="animated" onClick={closeBookingModal}>
                Close
              </CityButton>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="bm-website-hp">Company Website</label>
              <input
                id="bm-website-hp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
              />
            </div>

            {error && (
              <div
                role="alert"
                className="px-4 py-2.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bm-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  id="bm-name"
                  type="text"
                  required
                  maxLength={120}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                />
              </div>

              <div>
                <label htmlFor="bm-contact" className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone / WhatsApp or Email *
                </label>
                <input
                  id="bm-contact"
                  type="text"
                  required
                  maxLength={140}
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  placeholder="+374 ... or name@example.com"
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                />
              </div>

              <div>
                <label htmlFor="bm-service" className="block text-xs font-semibold text-slate-700 mb-1">
                  Service Required
                </label>
                <input
                  id="bm-service"
                  type="text"
                  maxLength={140}
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                />
              </div>

              <div>
                <label htmlFor="bm-vehicle" className="block text-xs font-semibold text-slate-700 mb-1">
                  Vehicle Category
                </label>
                <select
                  id="bm-vehicle"
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                >
                  {[
                    'Luxury Sedan',
                    'Premium SUV',
                    'SUV / Family 4x4',
                    'Comfort Sedan',
                    'Economy Car',
                    'VIP Van / Minibus',
                    'Sports Bike Rental',
                    'Not Applicable (Tour / Halal / Business Setup)',
                  ].map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="bm-pickup" className="block text-xs font-semibold text-slate-700 mb-1">
                  Pickup Location
                </label>
                <input
                  id="bm-pickup"
                  type="text"
                  maxLength={160}
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                />
              </div>

              <div>
                <label htmlFor="bm-destination" className="block text-xs font-semibold text-slate-700 mb-1">
                  Drop-Off / Destination
                </label>
                <input
                  id="bm-destination"
                  type="text"
                  maxLength={160}
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="bm-pdate" className="block text-xs font-semibold text-slate-700 mb-1">
                    Pickup Date
                  </label>
                  <input
                    id="bm-pdate"
                    type="date"
                    min={today}
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full h-11 px-2.5 rounded-lg border border-slate-300 font-mono-num text-xs focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                  />
                </div>
                <div>
                  <label htmlFor="bm-ptime" className="block text-xs font-semibold text-slate-700 mb-1">
                    Pickup Time
                  </label>
                  <input
                    id="bm-ptime"
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full h-11 px-2.5 rounded-lg border border-slate-300 font-mono-num text-xs focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="bm-rdate" className="block text-xs font-semibold text-slate-700 mb-1">
                    Return Date
                  </label>
                  <input
                    id="bm-rdate"
                    type="date"
                    min={pickupDate || today}
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full h-11 px-2.5 rounded-lg border border-slate-300 font-mono-num text-xs focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                  />
                </div>
                <div>
                  <label htmlFor="bm-pass" className="block text-xs font-semibold text-slate-700 mb-1">
                    Passengers
                  </label>
                  <input
                    id="bm-pass"
                    type="text"
                    maxLength={20}
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 font-mono-num text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                  />
                </div>
              </div>

              {/* Currency & International Payment Options */}
              <div>
                <label htmlFor="bm-currency" className="block text-xs font-semibold text-slate-700 mb-1">
                  Preferred Currency
                </label>
                <select
                  id="bm-currency"
                  value={preferredCurrency}
                  onChange={(e) => {
                    const next = e.target.value as SupportedCurrency;
                    setPreferredCurrency(next);
                    setGlobalCurrency(next);
                  }}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white font-mono-num text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                >
                  {SUPPORTED_CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} — {c.label} ({c.symbol})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="bm-pay-method"
                  className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1"
                >
                  <CreditCardModernIcon className="w-4 h-4 text-[#9E7823]" />
                  <span>Payment Preference</span>
                </label>
                <select
                  id="bm-pay-method"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
                >
                  {PAYMENT_METHODS.map((pm) => (
                    <option key={pm.id} value={pm.id}>
                      {pm.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="bm-notes" className="block text-xs font-semibold text-slate-700 mb-1">
                Flight Number, Chauffeur Preference, Halal Dining or Special Requests
              </label>
              <textarea
                id="bm-notes"
                rows={2}
                maxLength={800}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share arrival flight details, self-drive or chauffeur preference, Halal stops..."
                className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
              />
            </div>

            <div className="p-3 rounded-lg bg-[#F5F6F8] border border-slate-200 text-xs text-slate-600">
              Online card checkout links and bank invoices are issued after our Yerevan concierge
              confirms live vehicle or tour availability in <span className="font-semibold">{preferredCurrency}</span>.
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-3">
                <CityButton type="submit" variant="gold">
                  {submitting ? 'Submitting...' : 'Submit Booking Request'}
                </CityButton>
                <WhatsAppButton
                  variant="blackWhite"
                  label="WhatsApp Directly"
                  message={`Hello, I am inquiring about ${serviceType} (${vehicleType}, ${preferredCurrency}) in Armenia.`}
                />
              </div>
              <a
                href={phoneHref}
                className="text-xs font-mono-num text-slate-600 hover:text-[#071B3A] underline"
              >
                {settings.phone_display}
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
