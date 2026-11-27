import React, { useState } from 'react';
import { Calendar, Car, MapPin, Users } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { CityButton } from './ActionButtons';

const PICKUP_LOCATIONS = [
  'Zvartnots International Airport (EVN)',
  'Yerevan City Center Hotel / Address',
  'Shirak Airport (Gyumri)',
  'Lake Sevan / Dilijan Resort',
  'Tsaghkadzor Resort',
];

const DESTINATIONS = [
  'Yerevan City & Surroundings',
  'Garni Temple & Geghard Monastery',
  'Lake Sevan & Dilijan',
  'Khor Virap & Areni',
  'Tatev Monastery (Syunik)',
  'Tsaghkadzor Mountain Resort',
  'Custom Multi-Day Armenia Route',
];

const VEHICLE_TYPES = [
  'Luxury Sedan',
  'Premium SUV',
  'Standard SUV (4x4)',
  'Comfort Car',
  'Economy Car',
  'VIP Van / Minibus',
  'Sports Bike Rental',
];

export function QuickBookingForm({ compact = false }: { compact?: boolean }) {
  const { openBookingModal } = useRouter();
  const today = new Date().toISOString().split('T')[0];

  const [pickupLocation, setPickupLocation] = useState(PICKUP_LOCATIONS[0]);
  const [destination, setDestination] = useState(DESTINATIONS[0]);
  const [pickupDate, setPickupDate] = useState(today);
  const [returnDate, setReturnDate] = useState('');
  const [vehicleType, setVehicleType] = useState(VEHICLE_TYPES[0]);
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
      setErrorMsg('Return date cannot be earlier than the pickup date.');
      return;
    }

    openBookingModal({
      serviceType: 'Car Rental & Travel Request',
      pickupLocation,
      destination,
      pickupDate,
      returnDate: returnDate || pickupDate,
      vehicleType,
      passengers,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Quick Trip & Vehicle Booking Form"
      className={`bg-white text-[#0A0D12] rounded-2xl shadow-2xl border border-slate-200/80 ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-5 border-b border-slate-200">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0A0D12]">
            Reserve Your Vehicle or Journey
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Instant itinerary quote request · Self-drive, private chauffeur, or airport pickup
          </p>
        </div>
        <span className="font-mono-num text-xs font-medium text-[#0B172A] shrink-0">
          Direct Desk: +44 7300 092708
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Pickup Location */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qb-pickup"
            className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5 text-[#C59B43]" aria-hidden="true" />
            <span>Pickup Location</span>
          </label>
          <select
            id="qb-pickup"
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            className="h-11 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm text-[#0A0D12] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
          >
            {PICKUP_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Destination */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qb-destination"
            className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5 text-[#0B172A]" aria-hidden="true" />
            <span>Destination</span>
          </label>
          <select
            id="qb-destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="h-11 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm text-[#0A0D12] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
          >
            {DESTINATIONS.map((dest) => (
              <option key={dest} value={dest}>
                {dest}
              </option>
            ))}
          </select>
        </div>

        {/* Pickup Date */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qb-pickup-date"
            className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5 text-[#C59B43]" aria-hidden="true" />
            <span>Pickup Date</span>
          </label>
          <input
            id="qb-pickup-date"
            type="date"
            min={today}
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            required
            className="h-11 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm font-mono-num text-[#0A0D12] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
          />
        </div>

        {/* Return Date */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qb-return-date"
            className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5 text-[#0B172A]" aria-hidden="true" />
            <span>Return Date</span>
          </label>
          <input
            id="qb-return-date"
            type="date"
            min={pickupDate || today}
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            className="h-11 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm font-mono-num text-[#0A0D12] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
          />
        </div>

        {/* Vehicle Type */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qb-vehicle"
            className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <Car className="w-3.5 h-3.5 text-[#C59B43]" aria-hidden="true" />
            <span>Vehicle Type</span>
          </label>
          <select
            id="qb-vehicle"
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
            className="h-11 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm text-[#0A0D12] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
          >
            {VEHICLE_TYPES.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>

        {/* Number of Passengers & Submit */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qb-passengers"
            className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <Users className="w-3.5 h-3.5 text-[#0B172A]" aria-hidden="true" />
            <span>Passengers</span>
          </label>
          <div className="flex gap-2">
            <select
              id="qb-passengers"
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              className="h-11 w-20 px-2.5 rounded-lg border border-slate-300 bg-slate-50 text-sm font-mono-num text-[#0A0D12] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B43] shrink-0"
            >
              {['1', '2', '3', '4', '5', '6', '7', '8–12', '13–18'].map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <CityButton
              type="submit"
              variant="gold"
              className="flex-1 h-11"
            >
              Book Now
            </CityButton>
          </div>
        </div>
      </div>
    </form>
  );
}
