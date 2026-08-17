import { useState } from "react";
import type { Species } from "../api";

const THREAT_LABEL: Record<string, string> = {
  watch: "Watch species — not yet established",
  high: "High threat",
  moderate: "Moderate threat",
};

const CATEGORY_LABEL: Record<string, string> = {
  amphibian: "Amphibian",
  insect: "Insect",
  plant: "Plant",
  mammal: "Mammal",
  reptile: "Reptile",
  pathogen: "Pathogen",
};

export default function SpeciesGuide({ species }: { species: Species[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(species.map((s) => s.category)))];
  const visible = filter === "all" ? species : species.filter((s) => s.category === filter);

  return (
    <div className="species-guide">
      <div className="guide-filters">
        {categories.map((c) => (
          <button
            key={c}
            className={`chip ${filter === c ? "chip-active" : ""}`}
            onClick={() => setFilter(c)}
            type="button"
          >
            {c === "all" ? "All" : CATEGORY_LABEL[c] ?? c}
          </button>
        ))}
      </div>

      <ul className="species-list">
        {visible.map((s) => {
          const open = openSlug === s.slug;
          return (
            <li key={s.id} className={`species-card threat-${s.threat_level}`}>
              <button
                type="button"
                className="species-card-header"
                onClick={() => setOpenSlug(open ? null : s.slug)}
              >
                <span className="species-icon">{s.icon}</span>
                <span className="species-titles">
                  <strong>
                    {s.common_name}
                    {s.hawaiian_name && <span className="hawaiian-name"> · {s.hawaiian_name}</span>}
                  </strong>
                  <em>{s.scientific_name}</em>
                </span>
                <span className={`threat-badge threat-badge-${s.threat_level}`}>
                  {THREAT_LABEL[s.threat_level]}
                </span>
              </button>
              {open && (
                <div className="species-card-body">
                  <p>{s.description}</p>
                  <p>
                    <strong>Why it matters:</strong> {s.impact}
                  </p>
                  <p>
                    <strong>How to identify it:</strong> {s.identifying_features}
                  </p>
                  <p className="report-to">
                    <strong>Also report to:</strong> {s.report_to}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
