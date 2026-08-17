import { useState } from "react";
import type { FormEvent } from "react";
import type { NewSighting, Species } from "../api";
import { ISLAND_NAMES, detectIsland } from "../islands";

interface Props {
  location: { lat: number; lng: number };
  species: Species[];
  onSubmit: (sighting: NewSighting) => Promise<void>;
  onCancel: () => void;
}

export default function ReportForm({ location, species, onSubmit, onCancel }: Props) {
  const [speciesId, setSpeciesId] = useState<string>("");
  const [speciesOther, setSpeciesOther] = useState("");
  const [description, setDescription] = useState("");
  const [island, setIsland] = useState(detectIsland(location.lat, location.lng) ?? "");
  const [locationName, setLocationName] = useState("");
  const [reporter, setReporter] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setPhoto(file);
    setPhotoPreview(file ? URL.createObjectURL(file) : null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const usingCatalog = speciesId !== "" && speciesId !== "other";
    if (!usingCatalog && speciesOther.trim() === "") {
      setError("Pick a species from the list, or describe what you saw.");
      return;
    }
    if (!island) {
      setError("Select which island this was on.");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        species_id: usingCatalog ? Number(speciesId) : undefined,
        species_other: usingCatalog ? undefined : speciesOther.trim(),
        description: description.trim() || undefined,
        latitude: location.lat,
        longitude: location.lng,
        island,
        location_name: locationName.trim() || undefined,
        reporter: reporter.trim() || undefined,
        photo,
      });
    } catch {
      setError("Couldn't submit that report — check the server is running and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="report-form" onSubmit={handleSubmit}>
      <h2>Report a sighting</h2>
      <p className="coords">
        📍 {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
      </p>

      <label>
        Species
        <select value={speciesId} onChange={(e) => setSpeciesId(e.target.value)}>
          <option value="">— select from field guide —</option>
          {species.map((s) => (
            <option key={s.id} value={s.id}>
              {s.icon} {s.common_name}
            </option>
          ))}
          <option value="other">Something else / not sure</option>
        </select>
      </label>

      {(speciesId === "" || speciesId === "other") && (
        <label>
          Describe what you saw
          <input
            type="text"
            value={speciesOther}
            onChange={(e) => setSpeciesOther(e.target.value)}
            placeholder="e.g. unfamiliar orange ant, spotted deer, purple-leaved tree"
          />
        </label>
      )}

      <label>
        Island
        <select value={island} onChange={(e) => setIsland(e.target.value)} required>
          <option value="">— select island —</option>
          {ISLAND_NAMES.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Location name (optional)
        <input
          type="text"
          value={locationName}
          onChange={(e) => setLocationName(e.target.value)}
          placeholder="e.g. Mānoa Falls trailhead"
        />
      </label>

      <label>
        Notes (optional)
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          placeholder="Anything else that would help — how many, what they were doing, nearby landmarks…"
        />
      </label>

      <label>
        Photo (optional, but very helpful for verification)
        <input type="file" accept="image/*" capture="environment" onChange={handlePhotoChange} />
      </label>
      {photoPreview && <img className="photo-preview" src={photoPreview} alt="preview" />}

      <label>
        Your name (optional)
        <input
          type="text"
          value={reporter}
          onChange={(e) => setReporter(e.target.value)}
          placeholder="Stays with the report, not required"
        />
      </label>

      {error && <p className="error">{error}</p>}

      <div className="form-actions">
        <button type="button" className="secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
        <button type="submit" disabled={submitting}>
          {submitting ? "Submitting…" : "Submit report"}
        </button>
      </div>
    </form>
  );
}
