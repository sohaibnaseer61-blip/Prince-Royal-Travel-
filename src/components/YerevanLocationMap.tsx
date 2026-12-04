import { useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { Navigation } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { CityButton, WhatsAppButton } from './ActionButtons';
import { CompassRouteIcon, MapPinDuotoneIcon, PhoneDuotoneIcon } from './ModernIcons';

export interface MapHubSpot {
  id: string;
  label: string;
  category: string;
  driveNote: string;
  lat: number;
  lng: number;
  isPrimary?: boolean;
}

const ARMENIA_MAP_SPOTS: MapHubSpot[] = [
  {
    id: 'yerevan-hub',
    label: 'Prince Royal Travel Rental LLC · Yerevan',
    category: 'Primary Dispatch & Concierge City Hub',
    driveNote: 'Central Yerevan city delivery & chauffeur dispatch across Armenia',
    lat: 40.1772,
    lng: 44.5035,
    isPrimary: true,
  },
  {
    id: 'zvartnots-evn',
    label: 'Zvartnots International Airport (EVN)',
    category: '24/7 Airport Pickup & Drop-Off',
    driveNote: '20 min from central Yerevan · Meet & greet flight tracking',
    lat: 40.1473,
    lng: 44.3959,
  },
  {
    id: 'garni-temple',
    label: 'Garni Temple',
    category: 'Kotayk Heritage Route',
    driveNote: '40 min private scenic drive from Yerevan',
    lat: 40.1124,
    lng: 44.7303,
  },
  {
    id: 'geghard-monastery',
    label: 'Geghard Monastery (UNESCO)',
    category: 'Upper Azat Gorge',
    driveNote: '55 min drive from Yerevan',
    lat: 40.1404,
    lng: 44.8184,
  },
  {
    id: 'lake-sevan',
    label: 'Lake Sevan & Sevanavank',
    category: 'Alpine Highland Resort',
    driveNote: '1 hr 10 min highway drive from Yerevan',
    lat: 40.5639,
    lng: 45.0117,
  },
  {
    id: 'tsaghkadzor',
    label: 'Tsaghkadzor Mountain Resort',
    category: 'Alpine Ropeway & Skiing',
    driveNote: '55 min drive from Yerevan',
    lat: 40.5326,
    lng: 44.7267,
  },
  {
    id: 'dilijan',
    label: 'Dilijan & Haghartsin Forest',
    category: 'Tavush Woodland Reserve',
    driveNote: '1 hr 35 min drive from Yerevan',
    lat: 40.7408,
    lng: 44.8634,
  },
  {
    id: 'tatev',
    label: 'Tatev Monastery & Wings Cableway',
    category: 'Syunik Southern Expedition',
    driveNote: 'Full-day private tour from Yerevan',
    lat: 39.3794,
    lng: 46.2504,
  },
];

interface SpotMarkerProps {
  spot: MapHubSpot;
  selected: boolean;
  onSelect: (spot: MapHubSpot) => void;
  onClose: () => void;
  onBookSpot: (spotLabel: string) => void;
}

function SpotAdvancedMarker({ spot, selected, onSelect, onClose, onBookSpot }: SpotMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: spot.lat, lng: spot.lng }}
        title={spot.label}
        onClick={() => onSelect(spot)}
      >
        <Pin
          background={spot.isPrimary ? '#C9A24A' : '#071B3A'}
          borderColor={spot.isPrimary ? '#071B3A' : '#C9A24A'}
          glyphColor={spot.isPrimary ? '#071B3A' : '#FFFFFF'}
          scale={spot.isPrimary ? 1.2 : 1.0}
        />
      </AdvancedMarker>
      {selected && marker && (
        <InfoWindow anchor={marker} onCloseClick={onClose}>
          <div className="max-w-[230px] p-1 text-[#151515]">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9E7823]">
              {spot.category}
            </p>
            <p className="font-display text-sm font-semibold text-[#071B3A] mt-0.5">
              {spot.label}
            </p>
            <p className="text-xs text-slate-600 mt-1">{spot.driveNote}</p>
            <button
              type="button"
              onClick={() => onBookSpot(spot.label)}
              className="mt-2 inline-flex items-center text-xs font-semibold text-[#071B3A] underline hover:text-[#C9A24A] cursor-pointer"
            >
              Book Pickup / Tour Here →
            </button>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function YerevanLocationMap({ compact = false }: { compact?: boolean }) {
  const { openBookingModal } = useRouter();
  const { settings, phoneHref } = useSiteContent();
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();
  const [selectedSpotId, setSelectedSpotId] = useState<string>('yerevan-hub');
  const [mapViewZoom, setMapViewZoom] = useState<'yerevan' | 'armenia'>('yerevan');

  const activeSpot =
    ARMENIA_MAP_SPOTS.find((s) => s.id === selectedSpotId) || ARMENIA_MAP_SPOTS[0];

  return (
    <div className="rounded-2xl overflow-hidden border border-[#071B3A]/15 bg-white shadow-xl">
      {/* Location Header & Spot Selector Controls */}
      <div className="bg-[#071B3A] text-white px-5 py-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#C9A24A]/30">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9A24A] flex items-center gap-1.5">
            <CompassRouteIcon className="w-4 h-4" />
            <span>Interactive Location &amp; Route Map</span>
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-0.5">
            Yerevan, Armenia · Dispatch &amp; Sightseeing Hubs
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedSpotId('yerevan-hub');
              setMapViewZoom('yerevan');
            }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              mapViewZoom === 'yerevan'
                ? 'bg-[#C9A24A] text-[#071B3A]'
                : 'bg-white/10 text-white hover:bg-white/15'
            }`}
          >
            Yerevan &amp; EVN Airport
          </button>
          <button
            type="button"
            onClick={() => setMapViewZoom('armenia')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              mapViewZoom === 'armenia'
                ? 'bg-[#C9A24A] text-[#071B3A]'
                : 'bg-white/10 text-white hover:bg-white/15'
            }`}
          >
            All Armenia Landmarks
          </button>
        </div>
      </div>

      {/* Quick Landmark Strip */}
      <div className="px-4 sm:px-6 py-3 bg-[#F5F6F8] border-b border-slate-200 flex items-center gap-2 overflow-x-auto">
        {ARMENIA_MAP_SPOTS.map((spot) => (
          <button
            key={spot.id}
            type="button"
            onClick={() => {
              setSelectedSpotId(spot.id);
              if (spot.id !== 'yerevan-hub' && spot.id !== 'zvartnots-evn') {
                setMapViewZoom('armenia');
              }
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border ${
              selectedSpotId === spot.id
                ? 'bg-[#071B3A] text-[#C9A24A] border-[#071B3A]'
                : 'bg-white text-[#151515] border-slate-200 hover:border-[#C9A24A]'
            }`}
          >
            {spot.label.replace('Prince Royal Travel Rental LLC · ', '')}
          </button>
        ))}
      </div>

      {/* Interactive Map Canvas */}
      <div className={`w-full relative ${compact ? 'h-[340px] sm:h-[390px]' : 'h-[380px] sm:h-[450px]'}`}>
        {apiKey ? (
          <APIProvider apiKey={apiKey} language="en" region="AM">
            <GoogleMap
              key={mapViewZoom}
              defaultCenter={
                mapViewZoom === 'armenia'
                  ? { lat: 40.22, lng: 45.05 }
                  : { lat: 40.165, lng: 44.46 }
              }
              defaultZoom={mapViewZoom === 'armenia' ? 8 : 11}
              mapId="DEMO_MAP_ID"
              gestureHandling="cooperative"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
            >
              {ARMENIA_MAP_SPOTS.map((spot) => (
                <SpotAdvancedMarker
                  key={spot.id}
                  spot={spot}
                  selected={selectedSpotId === spot.id}
                  onSelect={(clicked) => setSelectedSpotId(clicked.id)}
                  onClose={() => setSelectedSpotId('')}
                  onBookSpot={(label) =>
                    openBookingModal({
                      serviceType: 'Armenia Transfer / Tour Inquiry',
                      destination: label,
                    })
                  }
                />
              ))}
            </GoogleMap>
          </APIProvider>
        ) : (
          <div className="w-full h-full bg-[#071B3A] text-white flex flex-col items-center justify-center p-6 text-center">
            <MapPinDuotoneIcon className="w-10 h-10 text-[#C9A24A] mb-3" />
            <p className="font-display text-xl font-semibold">Yerevan, Armenia</p>
            <p className="text-sm text-white/75 mt-1 max-w-md">
              Dispatching across Zvartnots Airport (EVN), central Yerevan, Lake Sevan, Garni, Geghard, Dilijan, Tsaghkadzor, and Tatev.
            </p>
          </div>
        )}
      </div>

      {/* Selected Spot Details + Action Strip */}
      <div className="p-5 sm:px-6 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-slate-200">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#9E7823]">
            <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{activeSpot.category}</span>
          </div>
          <p className="font-display text-lg font-semibold text-[#071B3A]">
            {activeSpot.label}
          </p>
          <p className="text-xs sm:text-sm text-slate-600">
            {activeSpot.driveNote} · Serving {settings.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <CityButton
            variant="gold"
            onClick={() =>
              openBookingModal({
                serviceType: 'Transfer / Vehicle Delivery',
                destination: activeSpot.label,
              })
            }
          >
            Book for This Location
          </CityButton>
          <WhatsAppButton
            variant="navy"
            label="Share Pickup Pin"
            message={`Hello ${settings.company_name}, please coordinate pickup/transfer near ${activeSpot.label}.`}
          />
          <a
            href={phoneHref}
            className="inline-flex items-center gap-1.5 h-11 px-4 rounded-lg border border-slate-300 text-xs font-mono-num font-semibold text-[#071B3A] hover:border-[#C9A24A] transition-colors"
          >
            <PhoneDuotoneIcon className="w-4 h-4 text-[#C9A24A]" />
            <span>{settings.phone_display}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
