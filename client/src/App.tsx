import { useEffect, useState } from "react";
import MapView from "./components/MapView";
import ReportForm from "./components/ReportForm";
import ReportsList from "./components/ReportsList";
import SpeciesGuide from "./components/SpeciesGuide";
import StatsBar from "./components/StatsBar";
import {
  fetchSightings,
  fetchSpecies,
  createSighting,
  updateSightingStatus,
  deleteSighting,
} from "./api";
import type { Sighting, Species, NewSighting, SightingStatus } from "./api";
import "./App.css";

type Tab = "map" | "reports" | "guide";

export default function App() {
  const [sightings, setSightings] = useState<Sighting[]>([]);
  const [species, setSpecies] = useState<Species[]>([]);
  const [pendingLocation, setPendingLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [tab, setTab] = useState<Tab>("map");
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const [sightingsData, speciesData] = await Promise.all([fetchSightings(), fetchSpecies()]);
      setSightings(sightingsData);
      setSpecies(speciesData);
      setLoadError(null);
    } catch {
      setLoadError("Could not reach the server. Is it running on port 4000?");
    }
  }

  async function handleCreate(newSighting: NewSighting) {
    const created = await createSighting(newSighting);
    setSightings((prev) => [created, ...prev]);
    setPendingLocation(null);
    setTab("reports");
  }

  async function handleUpdateStatus(id: number, status: SightingStatus) {
    const updated = await updateSightingStatus(id, status);
    setSightings((prev) => prev.map((s) => (s.id === id ? updated : s)));
  }

  async function handleDelete(id: number) {
    await deleteSighting(id);
    setSightings((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <div className="app">
      <header>
        <div className="brand">
          <span className="brand-icon">🌺</span>
          <div>
            <h1>Mālama Watch</h1>
            <p>Community reporting for invasive species across Hawaiʻi</p>
          </div>
        </div>
        <nav className="tabs">
          <button className={tab === "map" ? "active" : ""} onClick={() => setTab("map")}>
            Map
          </button>
          <button className={tab === "reports" ? "active" : ""} onClick={() => setTab("reports")}>
            Reports ({sightings.length})
          </button>
          <button className={tab === "guide" ? "active" : ""} onClick={() => setTab("guide")}>
            Field Guide
          </button>
        </nav>
      </header>

      {loadError && <p className="error banner">{loadError}</p>}

      <StatsBar sightings={sightings} />

      {tab === "map" && (
        <div className="layout">
          <div className="map-pane">
            <MapView
              sightings={sightings}
              pendingLocation={pendingLocation}
              onMapClick={(lat, lng) => setPendingLocation({ lat, lng })}
            />
            <p className="map-hint">Tap or click anywhere on the map to report a sighting there.</p>
          </div>

          {pendingLocation && (
            <aside className="sidebar">
              <ReportForm
                location={pendingLocation}
                species={species}
                onSubmit={handleCreate}
                onCancel={() => setPendingLocation(null)}
              />
            </aside>
          )}
        </div>
      )}

      {tab === "reports" && (
        <div className="panel">
          <ReportsList sightings={sightings} onUpdateStatus={handleUpdateStatus} onDelete={handleDelete} />
        </div>
      )}

      {tab === "guide" && (
        <div className="panel">
          <SpeciesGuide species={species} />
        </div>
      )}
    </div>
  );
}
