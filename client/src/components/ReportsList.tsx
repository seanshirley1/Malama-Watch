import { useMemo, useState } from "react";
import type { Sighting, SightingStatus } from "../api";
import { UPLOADS_BASE } from "../api";
import { ISLAND_NAMES } from "../islands";

interface Props {
  sightings: Sighting[];
  onUpdateStatus: (id: number, status: SightingStatus) => void;
  onDelete: (id: number) => void;
}

export default function ReportsList({ sightings, onUpdateStatus, onDelete }: Props) {
  const [islandFilter, setIslandFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | SightingStatus>("all");

  const filtered = useMemo(() => {
    return sightings.filter((s) => {
      if (islandFilter !== "all" && s.island !== islandFilter) return false;
      if (statusFilter !== "all" && s.status !== statusFilter) return false;
      return true;
    });
  }, [sightings, islandFilter, statusFilter]);

  const islandsInUse = ISLAND_NAMES.filter((name) => sightings.some((s) => s.island === name));

  return (
    <div className="reports-list">
      <div className="reports-filters">
        <select value={islandFilter} onChange={(e) => setIslandFilter(e.target.value)}>
          <option value="all">All islands</option>
          {islandsInUse.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}>
          <option value="all">All statuses</option>
          <option value="unverified">Unverified</option>
          <option value="confirmed">Confirmed</option>
          <option value="removed">Removed / resolved</option>
        </select>
      </div>

      {filtered.length === 0 && <p className="empty">No reports match those filters yet.</p>}

      <ul className="report-cards">
        {filtered.map((s) => (
          <li key={s.id} className="report-card">
            {s.photo_path && (
              <img src={`${UPLOADS_BASE}${s.photo_path}`} alt={s.species_common_name ?? "sighting"} />
            )}
            <div className="report-card-body">
              <div className="report-card-title">
                <span>{s.species_icon ?? "❓"}</span>
                <strong>{s.species_common_name ?? s.species_other ?? "Unknown"}</strong>
                <span className={`status-pill status-${s.status}`}>{s.status}</span>
              </div>
              <p className="meta">
                {s.island}
                {s.location_name ? ` — ${s.location_name}` : ""} · {new Date(s.observed_at).toLocaleDateString()}
                {s.reporter && ` · ${s.reporter}`}
              </p>
              {s.description && <p className="notes">{s.description}</p>}
              <div className="report-card-actions">
                {s.status !== "confirmed" && (
                  <button type="button" onClick={() => onUpdateStatus(s.id, "confirmed")}>
                    Mark confirmed
                  </button>
                )}
                {s.status !== "removed" && (
                  <button type="button" onClick={() => onUpdateStatus(s.id, "removed")}>
                    Mark resolved
                  </button>
                )}
                <button type="button" className="danger" onClick={() => onDelete(s.id)}>
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
