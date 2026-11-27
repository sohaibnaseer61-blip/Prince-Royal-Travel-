import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { getWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { apiRequest } from '../lib/apiClient';
import { CallNowButton, CityButton, WhatsAppButton } from './ActionButtons';

export function BookingModal() {
  const { bookingModalOpen, bookingPreset, closeBookingModal } = useRouter();
  const today = new Date().toISOString().split('T')[0];

  const [fullName, setFullName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [serviceType, setServiceType] = useState('Car Rental / Travel Package');
  const [pickupLocation, setPickupLocation] = useState(
    'Zvartnots International Airport (EVN)'
  );
  const [destination, setDestination] = useState('Yerevan & Armenia Tours');
  const [pickupDate, setPickupDate] = useState(today);
  const [returnDate, setReturnDate] = useState('');
  const [vehicleType, setVehicleType] = useState('Luxury Sedan');
  const [passengers, setPassengers] = useState('2');
  const [notes, setNotes] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState(''); // Honeypot spam trap
  const [renderedAt, setRenderedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (bookingModalOpen) {
      setSubmitted(false);
      setSubmitting(false);
      setReferenceCode('');
      setError('');
      setWebsiteUrl('');
      setRenderedAt(Date.now());
      if (bookingPreset.serviceType) setServiceType(bookingPreset.serviceType);
      if (bookingPreset.pickupLocation)
        setPickupLocation(bookingPreset.pickupLocation);
      if (bookingPreset.destination) setDestination(bookingPreset.destination);
      if (bookingPreset.pickupDate) setPickupDate(bookingPreset.pickupDate);
      if (bookingPreset.returnDate) setReturnDate(bookingPreset.returnDate);
      if (bookingPreset.vehicleType) setVehicleType(bookingPreset.vehicleType);
      if (bookingPreset.passengers) setPassengers(bookingPreset.passengers);
      if (bookingPreset.notes) setNotes(bookingPreset.notes);
    }
  }, [bookingModalOpen, bookingPreset]);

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

  const whatsappSummary = `Hello Prince Royal Travel, I would like to request a booking in Armenia:%0A${
    referenceCode ? `- Reference: ${referenceCode}%0A` : ''
  }- Service: ${serviceType}%0A- Pickup: ${pickupLocation}%0A- Destination: ${destination}%0A- Dates: ${pickupDate} to ${returnDate || 'Flexible'}%0A- Vehicle: ${vehicleType}%0A- Passengers: ${passengers}${
    fullName ? `%0A- Name: ${fullName}` : ''
  }${notes ? `%0A- Notes: ${notes}` : ''}`;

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
      const resp = await apiRequest<{ success: boolean; referenceCode: string }>(
        '/api/bookings',
        {
          method: 'POST',
          body: {
            fullName: fullName.trim(),
            phoneOrEmail: contactVal,
            serviceType,
            vehicleType,
            pickupLocation,
            destination,
            pickupDate,
            returnDate: returnDate || pickupDate,
            passengers,
            notes,
            websiteUrl,
            formRenderedAt: renderedAt,
          },
        }
      );
      setReferenceCode(resp.referenceCode || '');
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0D12]/80 backdrop-blur-sm overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl bg-white text-[#0A0D12] rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        {/* Top Header */}
        <div className="bg-[#0B172A] text-white px-6 py-5 flex items-center justify-between gap-4">
          <div>
            <h2
              id="booking-modal-title"
              className="font-display text-xl sm:text-2xl font-semibold"
            >
              Book Your Armenia Journey
            </h2>
            <p className="text-xs sm:text-sm text-white/75 mt-0.5">
              Prince Royal Travel · {SITE_CONFIG.phoneDisplay}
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
              <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0A0D12]">
                  Booking Request Confirmed
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Thank you, <span className="font-medium text-[#0A0D12]">{fullName}</span>. Your{' '}
                  <span className="font-medium text-[#0A0D12]">{serviceType}</span> request for{' '}
                  <span className="font-mono-num">{pickupDate}</span> ({vehicleType}, {passengers}{' '}
                  passenger{passengers === '1' ? '' : 's'}) has been securely logged.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 space-y-1.5">
              {referenceCode && (
                <p>
                  <span className="font-semibold">Booking Reference:</span>{' '}
                  <span className="font-mono-num font-semibold text-[#0B172A]">
                    {referenceCode}
                  </span>
                </p>
              )}
              <p>
                <span className="font-semibold">Pickup:</span> {pickupLocation}
              </p>
              <p>
                <span className="font-semibold">Destination:</span> {destination}
              </p>
              <p>
                <span className="font-semibold">Contact Provided:</span> {phoneOrEmail}
              </p>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              For immediate confirmation with our dispatch &amp; travel desk, forward this summary
              directly on WhatsApp or call us at{' '}
              <a href={SITE_CONFIG.phoneHref} className="font-semibold text-[#0B172A] underline">
                {SITE_CONFIG.phoneDisplay}
              </a>
              .
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <CityButton
                variant="gold"
                href={`https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${whatsappSummary}`}
                target="_blank"
                rel="noopener noreferrer"
                icon="whatsapp"
              >
                Send Booking via WhatsApp
              </CityButton>
              <CallNowButton variant="navy" label="Call +44 7300 092708" />
              <CityButton variant="animated" onClick={closeBookingModal}>
                Close
              </CityButton>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            {/* Hidden spam honeypot field */}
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
                <label
                  htmlFor="bm-name"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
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
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <div>
                <label
                  htmlFor="bm-contact"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Phone / WhatsApp or Email *
                </label>
                <input
                  id="bm-contact"
                  type="text"
                  required
                  maxLength={140}
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  placeholder="+44 ... or name@example.com"
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <div>
                <label
                  htmlFor="bm-service"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Service Required
                </label>
                <input
                  id="bm-service"
                  type="text"
                  maxLength={140}
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <div>
                <label
                  htmlFor="bm-vehicle"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Vehicle Category
                </label>
                <select
                  id="bm-vehicle"
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                >
                  {[
                    'Luxury Sedan',
                    'Premium SUV',
                    'Standard SUV (4x4)',
                    'Comfort Car',
                    'Economy Car',
                    'VIP Van / Minibus',
                    'Sports Bike Rental',
                    'Not Applicable (Hotel / Flight / Visa)',
                  ].map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="bm-pickup"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Pickup Location
                </label>
                <input
                  id="bm-pickup"
                  type="text"
                  maxLength={160}
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <div>
                <label
                  htmlFor="bm-destination"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Destination / Route
                </label>
                <input
                  id="bm-destination"
                  type="text"
                  maxLength={160}
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <div>
                <label
                  htmlFor="bm-pdate"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Pickup / Arrival Date
                </label>
                <input
                  id="bm-pdate"
                  type="date"
                  min={today}
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 font-mono-num text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="bm-rdate"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Return Date
                  </label>
                  <input
                    id="bm-rdate"
                    type="date"
                    min={pickupDate || today}
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full h-11 px-2.5 rounded-lg border border-slate-300 font-mono-num text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="bm-pass"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Passengers
                  </label>
                  <input
                    id="bm-pass"
                    type="text"
                    maxLength={20}
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 font-mono-num text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="bm-notes"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Flight Number, Chauffeur Preference, or Special Requests
              </label>
              <textarea
                id="bm-notes"
                rows={2}
                maxLength={800}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share arrival flight details, child seat needs, or preferred hotels..."
                className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap gap-3">
                <CityButton type="submit" variant="gold">
                  {submitting ? 'Submitting...' : 'Submit Booking Request'}
                </CityButton>
                <WhatsAppButton
                  variant="blackWhite"
                  label="WhatsApp Directly"
                  message={`Hello, I am inquiring about ${serviceType} in Armenia (${vehicleType}, ${passengers} passengers).`}
                />
              </div>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-500 hover:text-[#0B172A] underline"
              >
                Direct Line: {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
