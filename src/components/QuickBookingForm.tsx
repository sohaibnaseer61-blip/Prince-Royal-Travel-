import React, { useState } from 'react';
import { Calendar, Car, Clock, Coins, MapPin, Users } from 'lucide-react';
import { SUPPORTED_CURRENCIES, SupportedCurrency, useCurrency } from '../context/CurrencyContext';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { CityButton } from './ActionButtons';

const PICKUP_LOCATIONS = [
  'Zvartnots International Airport (EVN)',
  'Yerevan City Center Hotel / Address',
  'Shirak Airport (Gyumri)',
  'Lake Sevan / Dilijan Resort',
  'Tsaghkadzor Mountain Resort',
];

const DESTINATIONS = [
  'Yerevan City & Surroundings',
  'Garni Temple & Geghard Monastery',
  'Lake Sevan & Dilijan',
  'Tsaghkadzor Mountain Resort',
  'Tatev Monastery (Syunik)',
  'Khor Virap & Areni',
  'Custom Multi-Day Armenia Route',
];

const VEHICLE_TYPES = [
  'Economy Car',
  'Comfort Sedan',
  'SUV / Family 4x4',
  'Luxury Sedan',
  'Premium SUV',
  'VIP Van / Minibus',
  'Sports Bike Rental',
];

export function QuickBookingForm({ compact = false }: { compact?: boolean }) {
  const { openBookingModal } = useRouter();
  const { settings } = useSiteContent();
  const { currency, setCurrency } = useCurrency();
  const today = new Date().toISOString().split('T')[0];

  const [pickupLocation, setPickupLocation] = useState(PICKUP_LOCATIONS[0]);
  const [destination, setDestination] = useState(DESTINATIONS[0]);
  const [pickupDate, setPickupDate] = useState(today);
  const [pickupTime, setPickupTime] = useState('10:00');
  const [returnDate, setReturnDate] = useState('');
  const [vehicleType, setVehicleType] = useState(VEHICLE_TYPES[3]);
  const [passengers, setPassengers] = useState('2');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!pickupDate) {
      setErrorMsg('Please select a pickup date.');
      return;
    }
    if (returnDate && returnDate < pickupDate) {
      setErrorMsg('Return date cannot be earlier than pickup date.');
      return;
    }

    openBookingModal({
      serviceType: 'Car Rental & Travel Request',
      pickupLocation,
      destination,
      pickupDate,
      pickupTime,
      returnDate: returnDate || pickupDate,
      vehicleType,
      passengers,
      preferredCurrency: currency,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Quick Trip & Vehicle Booking Form"
      className={`bg-white/95 backdrop-blur-md text-[#151515] rounded-2xl shadow-2xl border border-[#C9A24A]/30 ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-5 border-b border-slate-200">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#071B3A]">
            Reserve Your Vehicle, Transfer or Armenia Tour
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Self-drive, private chauffeur, EVN airport pickup, or multi-day tour · Quote in{' '}
            {currency}
          </p>
        </div>
        <span className="font-mono-num text-xs font-semibold text-[#071B3A] shrink-0">
          24/7 Desk · {settings.phone_display}
        </span>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-4 px-4 py-2.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
        >
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qb-pickup"
            className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5 text-[#C9A24A]" aria-hidden="true" />
            <span>Pickup Location</span>
          </label>
          <select
            id="qb-pickup"
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            className="h-11 px-3 rounded-lg border border-slate-300 bg-[#F5F6F8] text-sm text-[#151515] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
          >
            {PICKUP_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qb-destination"
            className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5 text-[#071B3A]" aria-hidden="true" />
            <span>Drop-Off / Tour Route</span>
          </label>
          <select
            id="qb-destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="h-11 px-3 rounded-lg border border-slate-300 bg-[#F5F6F8] text-sm text-[#151515] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
          >
            {DESTINATIONS.map((dest) => (
              <option key={dest} value={dest}>
                {dest}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="qb-pickup-date"
              className="text-xs font-semibold text-slate-700 flex items-center gap-1"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C9A24A]" aria-hidden="true" />
              <span>Pickup Date</span>
            </label>
            <input
              id="qb-pickup-date"
              type="date"
              min={today}
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              required
              className="h-11 px-2.5 rounded-lg border border-slate-300 bg-[#F5F6F8] text-xs font-mono-num text-[#151515] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="qb-pickup-time"
              className="text-xs font-semibold text-slate-700 flex items-center gap-1"
            >
              <Clock className="w-3.5 h-3.5 text-[#071B3A]" aria-hidden="true" />
              <span>Time</span>
            </label>
            <input
              id="qb-pickup-time"
              type="time"
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="h-11 px-2.5 rounded-lg border border-slate-300 bg-[#F5F6F8] text-xs font-mono-num text-[#151515] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qb-return-date"
            className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5 text-[#071B3A]" aria-hidden="true" />
            <span>Return Date</span>
          </label>
          <input
            id="qb-return-date"
            type="date"
            min={pickupDate || today}
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            className="h-11 px-3 rounded-lg border border-slate-300 bg-[#F5F6F8] text-sm font-mono-num text-[#151515] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qb-vehicle"
            className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <Car className="w-3.5 h-3.5 text-[#C9A24A]" aria-hidden="true" />
            <span>Vehicle Class</span>
          </label>
          <select
            id="qb-vehicle"
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
            className="h-11 px-3 rounded-lg border border-slate-300 bg-[#F5F6F8] text-sm text-[#151515] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
          >
            {VEHICLE_TYPES.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qb-passengers"
            className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <Users className="w-3.5 h-3.5 text-[#071B3A]" aria-hidden="true" />
            <span>Passengers</span>
          </label>
          <select
            id="qb-passengers"
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            className="h-11 px-3 rounded-lg border border-slate-300 bg-[#F5F6F8] text-sm font-mono-num text-[#151515] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
          >
            {['1', '2', '3', '4', '5', '6', '7', '8–12', '13–18'].map((p) => (
              <option key={p} value={p}>
                {p} Passenger{p === '1' ? '' : 's'}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qb-currency"
            className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <Coins className="w-3.5 h-3.5 text-[#C9A24A]" aria-hidden="true" />
            <span>Quote Currency</span>
          </label>
          <select
            id="qb-currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as SupportedCurrency)}
            className="h-11 px-3 rounded-lg border border-slate-300 bg-[#F5F6F8] text-sm font-mono-num text-[#151515] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A24A]"
          >
            {SUPPORTED_CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} — {c.label} ({c.symbol})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col justify-end">
          <CityButton type="submit" variant="gold" className="w-full h-11">
            Continue Booking
          </CityButton>
        </div>
      </div>
    </form>
  );
}
