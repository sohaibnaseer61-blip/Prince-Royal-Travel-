import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, PhoneCall } from 'lucide-react';
import { CallNowButton, CityButton, WhatsAppButton } from '../components/ActionButtons';
import { BrandLogo } from '../components/BrandLogo';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';
import { IMAGES, SITE_CONFIG } from '../data/siteConfig';
import { apiRequest } from '../lib/apiClient';

export function ContactUsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Car Rental / Chauffeur Quote');
  const [message, setMessage] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState(''); // Honeypot spam trap
  const [renderedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact Us', path: '/contact-us' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 8) {
      setError('Please include a brief description of your travel dates or request.');
      return;
    }

    setSubmitting(true);
    try {
      const resp = await apiRequest<{ success: boolean; referenceCode: string }>(
        '/api/inquiries',
        {
          method: 'POST',
          body: {
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            subject,
            message: message.trim(),
            websiteUrl,
            formRenderedAt: renderedAt,
          },
        }
      );
      setReferenceCode(resp.referenceCode || '');
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send inquiry right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const waMessage = `Hello Prince Royal Travel, my name is ${name || 'a traveler'}. Subject: ${subject}. ${
    referenceCode ? `Ref: ${referenceCode}. ` : ''
  }${message}`;

  return (
    <>
      <SeoHead
        title="Contact Us | Armenia Travel & Car Rental Reservations"
        description="Contact our Armenia travel and car rental team by phone (+44 7300 092708), WhatsApp, or online quote form for tours, luxury cars, and airport transfers."
        canonicalPath="/contact-us"
        breadcrumbs={breadcrumbs}
      />

      <PageHero
        title="Contact Our Armenia Travel Team"
        subtitle="Reach our reservations desk directly by phone, WhatsApp, or the inquiry form below for car rentals, airport transfers, custom tours, hotels, and travel assistance."
        image={IMAGES.yerevanCascade}
        imageAlt="Evening skyline of Yerevan city center and Mount Ararat"
        breadcrumbs={breadcrumbs}
        primaryCtaLabel="Get a Free Quote"
        primaryCtaService="General Travel Inquiry"
      />

      <section className="py-16 sm:py-24 bg-[#F8F9FA] text-[#0A0D12]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details & Editable Placeholders */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0B172A] text-white space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#DFBA69] mb-1">
                    {SITE_CONFIG.companyName}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                    Speak With Us Today
                  </h2>
                </div>
                <BrandLogo variant="compact" className="shrink-0" />
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <PhoneCall className="w-5 h-5 text-[#DFBA69] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block text-xs text-white/60">Phone &amp; WhatsApp</span>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="font-mono-num text-lg font-semibold text-white hover:text-[#DFBA69] transition-colors"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#DFBA69] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block text-xs text-white/60">Email (Editable Placeholder)</span>
                    <span className="text-white/90">{SITE_CONFIG.emailPlaceholder}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#DFBA69] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block text-xs text-white/60">Location (Editable Placeholder)</span>
                    <span className="text-white/90">{SITE_CONFIG.addressPlaceholder}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#DFBA69] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="block text-xs text-white/60">Service Availability</span>
                    <span className="text-white/90">
                      {SITE_CONFIG.hoursPlaceholder} · Airport Transfers Arranged 24/7
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <CallNowButton variant="gold" label="Call Now" />
                <WhatsAppButton variant="glass" label="WhatsApp Us" />
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-xs text-white/60 mb-2">
                  Social Profiles (Editable Placeholders)
                </p>
                <div className="flex flex-wrap gap-3 text-xs text-white/80">
                  {SITE_CONFIG.socialLinks.map((s) => (
                    <span
                      key={s.label}
                      className="px-2.5 py-1 rounded border border-white/15 bg-white/5"
                    >
                      {s.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Validated Contact & Quote Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0D12]">
              Send an Inquiry or Request a Free Quote
            </h2>
            <p className="text-sm text-slate-600 mt-1 mb-6">
              Share your dates, vehicle preference, or tour ideas and receive a tailored response.
            </p>

            {sent ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-emerald-950">
                      Inquiry Received{referenceCode ? ` (${referenceCode})` : ''}
                    </h3>
                    <p className="text-sm text-emerald-900 mt-1 leading-relaxed">
                      Thank you, {name}. Your inquiry regarding{' '}
                      <span className="font-semibold">{subject}</span> has been securely saved to
                      our travel desk. For immediate assistance, forward this message via WhatsApp
                      or call {SITE_CONFIG.phoneDisplay}.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <WhatsAppButton
                    variant="gold"
                    label="Send Inquiry on WhatsApp"
                    message={waMessage}
                  />
                  <CallNowButton variant="navy" />
                  <CityButton variant="animated" onClick={() => setSent(false)}>
                    Send Another Message
                  </CityButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Hidden spam honeypot field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="cu-website-hp">Company Website</label>
                  <input
                    id="cu-website-hp"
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
                    <label htmlFor="cu-name" className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      id="cu-name"
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cu-email" className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      id="cu-email"
                      type="email"
                      required
                      maxLength={140}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cu-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="cu-phone"
                      type="tel"
                      maxLength={40}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+44 ..."
                      className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm font-mono-num focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cu-subject" className="block text-xs font-semibold text-slate-700 mb-1">
                      Service Inquiry
                    </label>
                    <select
                      id="cu-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                    >
                      <option>Car Rental / Chauffeur Quote</option>
                      <option>Luxury Car Rental</option>
                      <option>Airport Pickup &amp; Drop (EVN)</option>
                      <option>Armenia Tour Package</option>
                      <option>Hotel or Flight Booking Assistance</option>
                      <option>Visa Documentation Support</option>
                      <option>Long-Term / Monthly Car Rental</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="cu-message" className="block text-xs font-semibold text-slate-700 mb-1">
                    Travel Dates, Passengers &amp; Details *
                  </label>
                  <textarea
                    id="cu-message"
                    rows={4}
                    required
                    maxLength={1500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Let us know your arrival date, preferred vehicle category, destinations, or questions..."
                    className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  />
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <CityButton type="submit" variant="gold">
                    {submitting ? 'Sending...' : 'Send Inquiry'}
                  </CityButton>
                  <WhatsAppButton
                    variant="blackWhite"
                    label="Message on WhatsApp"
                    message={waMessage}
                  />
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
