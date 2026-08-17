import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import type { Sighting } from "../api";
import { UPLOADS_BASE } from "../api";
import { HAWAII_BOUNDS, HAWAII_CENTER } from "../islands";

interface Props {
  sightings: Sighting[];
  pendingLocation: { lat: number; lng: number } | null;
  onMapClick: (lat: number, lng: number) => void;
}

const THREAT_COLOR: Record<string, string> = {
  watch: "#dc2626",
  high: "#ea580c",
  moderate: "#ca8a04",
};

function sightingIcon(s: Sighting) {
  const color = s.species_threat_level ? THREAT_COLOR[s.species_threat_level] : "#64748b";
  const faded = s.status === "removed";
  const ring = s.status === "confirmed" ? "#15803d" : "#ffffff";
  const emoji = s.species_icon ?? "❓";
  return L.divIcon({
    className: "sighting-marker",
    html: `<span style="
      display:flex;align-items:center;justify-content:center;
      width:34px;height:34px;border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);
      background:${color};
      border:3px solid ${ring};
      opacity:${faded ? 0.45 : 1};
      box-shadow:0 2px 6px rgba(0,0,0,0.35);
    "><span style="transform:rotate(45deg);font-size:16px;">${emoji}</span></span>`,
    iconSize: [34, 34],
    iconAnchor: [17, 32],
    popupAnchor: [0, -30],
  });
}

const pendingIcon = L.divIcon({
  className: "pending-marker",
  html: `<span style="
    display:flex;align-items:center;justify-content:center;
    width:30px;height:30px;border-radius:50%;
    background:#0e7490;border:3px solid #fde047;
    box-shadow:0 0 0 6px rgba(14,116,144,0.25);
  ">📍</span>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
});

function ClickHandler({ onMapClick }: { onMapClick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export default function MapView({ sightings, pendingLocation, onMapClick }: Props) {
  return (
    <MapContainer
      center={HAWAII_CENTER}
      zoom={7}
      minZoom={6}
      maxBounds={HAWAII_BOUNDS}
      maxBoundsViscosity={0.7}
      style={{ position: "absolute", inset: 0 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ClickHandler onMapClick={onMapClick} />
      {sightings.map((s) => (
        <Marker key={s.id} position={[s.latitude, s.longitude]} icon={sightingIcon(s)}>
          <Popup>
            <div className="popup-card">
              <strong>
                {s.species_common_name ?? s.species_other ?? "Unknown species"}
              </strong>
              {s.species_scientific_name && <em>{s.species_scientific_name}</em>}
              {s.photo_path && (
                <img
                  src={`${UPLOADS_BASE}${s.photo_path}`}
                  alt={s.species_common_name ?? "sighting photo"}
                />
              )}
              {s.description && <p>{s.description}</p>}
              <p className="meta">
                {s.island}
                {s.location_name ? ` — ${s.location_name}` : ""}
                <br />
                Observed {new Date(s.observed_at).toLocaleDateString()}
                {s.reporter && ` · reported by ${s.reporter}`}
              </p>
              <span className={`status-pill status-${s.status}`}>{s.status}</span>
            </div>
          </Popup>
        </Marker>
      ))}
      {pendingLocation && (
        <Marker position={[pendingLocation.lat, pendingLocation.lng]} icon={pendingIcon} />
      )}
    </MapContainer>
  );
}
