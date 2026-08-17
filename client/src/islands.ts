export interface IslandBounds {
  name: string;
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
}

// Approximate bounding boxes for the main Hawaiian islands, used to
// auto-fill the island field when a reporter drops a pin on the map.
export const ISLANDS: IslandBounds[] = [
  { name: "Hawaiʻi Island", minLat: 18.85, maxLat: 20.32, minLng: -156.12, maxLng: -154.75 },
  { name: "Maui", minLat: 20.5, maxLat: 21.05, minLng: -156.75, maxLng: -155.95 },
  { name: "Oʻahu", minLat: 21.2, maxLat: 21.75, minLng: -158.3, maxLng: -157.6 },
  { name: "Kauaʻi", minLat: 21.83, maxLat: 22.28, minLng: -159.8, maxLng: -159.25 },
  { name: "Molokaʻi", minLat: 21.03, maxLat: 21.24, minLng: -157.35, maxLng: -156.7 },
  { name: "Lānaʻi", minLat: 20.7, maxLat: 20.92, minLng: -157.06, maxLng: -156.78 },
  { name: "Niʻihau", minLat: 21.83, maxLat: 21.95, minLng: -160.27, maxLng: -160.1 },
  { name: "Kahoʻolawe", minLat: 20.47, maxLat: 20.6, minLng: -156.7, maxLng: -156.53 },
];

export const ISLAND_NAMES = ISLANDS.map((i) => i.name);

export function detectIsland(lat: number, lng: number): string | null {
  const match = ISLANDS.find(
    (i) => lat >= i.minLat && lat <= i.maxLat && lng >= i.minLng && lng <= i.maxLng
  );
  return match?.name ?? null;
}

// A generous box covering the full main Hawaiian island chain, used to
// keep the map focused on Hawaii instead of the entire Pacific.
export const HAWAII_BOUNDS: [[number, number], [number, number]] = [
  [18.5, -160.5],
  [22.5, -154.5],
];

export const HAWAII_CENTER: [number, number] = [20.5, -157.3];
