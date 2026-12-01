import { useEffect, useState } from 'react';
import { FLEET_CATEGORIES, FleetCategory } from '../catalog/fleet';

export function useFleet() {
  const [fleet, setFleet] = useState<FleetCategory[]>(FLEET_CATEGORIES);

  useEffect(() => {
    let active = true;
    fetch('/api/fleet')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { fleet?: FleetCategory[] } | null) => {
        if (active && data && Array.isArray(data.fleet) && data.fleet.length > 0) {
          setFleet(data.fleet);
        }
      })
      .catch(() => {
        // Fallback silently to bundled fleet defaults if backend is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  return fleet;
}
