import type { Sighting } from "../api";

export default function StatsBar({ sightings }: { sightings: Sighting[] }) {
  const total = sightings.length;
  const confirmed = sightings.filter((s) => s.status === "confirmed").length;
  const islands = new Set(sightings.map((s) => s.island)).size;
  const topSpecies = mostCommon(sightings);

  return (
    <div className="stats-bar">
      <div className="stat">
        <strong>{total}</strong>
        <span>total reports</span>
      </div>
      <div className="stat">
        <strong>{confirmed}</strong>
        <span>confirmed</span>
      </div>
      <div className="stat">
        <strong>{islands}</strong>
        <span>islands reporting</span>
      </div>
      {topSpecies && (
        <div className="stat">
          <strong>
            {topSpecies.icon} {topSpecies.name}
          </strong>
          <span>most reported</span>
        </div>
      )}
    </div>
  );
}

function mostCommon(sightings: Sighting[]): { name: string; icon: string } | null {
  const counts = new Map<string, { count: number; icon: string }>();
  for (const s of sightings) {
    const name = s.species_common_name ?? s.species_other;
    if (!name) continue;
    const existing = counts.get(name);
    counts.set(name, { count: (existing?.count ?? 0) + 1, icon: s.species_icon ?? "❓" });
  }
  let best: { name: string; count: number; icon: string } | null = null;
  for (const [name, { count, icon }] of counts) {
    if (!best || count > best.count) best = { name, count, icon };
  }
  return best ? { name: best.name, icon: best.icon } : null;
}
