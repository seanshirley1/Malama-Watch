import axios from "axios";

export type SpeciesCategory = "amphibian" | "insect" | "plant" | "mammal" | "reptile" | "pathogen";
export type ThreatLevel = "watch" | "high" | "moderate";
export type SightingStatus = "unverified" | "confirmed" | "removed";

export interface Species {
  id: number;
  slug: string;
  common_name: string;
  hawaiian_name: string | null;
  scientific_name: string;
  category: SpeciesCategory;
  threat_level: ThreatLevel;
  description: string;
  impact: string;
  identifying_features: string;
  report_to: string;
  icon: string;
}

export interface Sighting {
  id: number;
  species_id: number | null;
  species_other: string | null;
  description: string | null;
  latitude: number;
  longitude: number;
  island: string;
  location_name: string | null;
  photo_path: string | null;
  reporter: string | null;
  status: SightingStatus;
  observed_at: string;
  created_at: string;
  species_slug: string | null;
  species_common_name: string | null;
  species_scientific_name: string | null;
  species_icon: string | null;
  species_category: SpeciesCategory | null;
  species_threat_level: ThreatLevel | null;
}

export interface NewSighting {
  species_id?: number;
  species_other?: string;
  description?: string;
  latitude: number;
  longitude: number;
  island: string;
  location_name?: string;
  reporter?: string;
  observedAt?: string;
  photo?: File | null;
}

const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:4000/api";
export const UPLOADS_BASE = import.meta.env.VITE_UPLOADS_BASE ?? "http://localhost:4000";

export async function fetchSpecies(): Promise<Species[]> {
  const { data } = await axios.get<Species[]>(`${API_BASE}/species`);
  return data;
}

export async function fetchSightings(): Promise<Sighting[]> {
  const { data } = await axios.get<Sighting[]>(`${API_BASE}/sightings`);
  return data;
}

export async function createSighting(sighting: NewSighting): Promise<Sighting> {
  const form = new FormData();
  if (sighting.species_id) form.append("species_id", String(sighting.species_id));
  if (sighting.species_other) form.append("species_other", sighting.species_other);
  if (sighting.description) form.append("description", sighting.description);
  form.append("latitude", String(sighting.latitude));
  form.append("longitude", String(sighting.longitude));
  form.append("island", sighting.island);
  if (sighting.location_name) form.append("location_name", sighting.location_name);
  if (sighting.reporter) form.append("reporter", sighting.reporter);
  if (sighting.observedAt) form.append("observedAt", sighting.observedAt);
  if (sighting.photo) form.append("photo", sighting.photo);

  const { data } = await axios.post<Sighting>(`${API_BASE}/sightings`, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function updateSightingStatus(id: number, status: SightingStatus): Promise<Sighting> {
  const { data } = await axios.patch<Sighting>(`${API_BASE}/sightings/${id}/status`, { status });
  return data;
}

export async function deleteSighting(id: number): Promise<void> {
  await axios.delete(`${API_BASE}/sightings/${id}`);
}
