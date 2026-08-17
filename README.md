# Mālama Watch

A crowdsourced invasive species reporting app centered on Hawaii's ecosystem. Community members drop a pin on a map of the Hawaiian islands, pick the species from a built-in field guide (or describe what they saw), attach a photo, and the sighting is added to a shared, browsable map.

The client is also an installable PWA — add it to your phone's home screen for field use.

## Stack

- **Client**: React + TypeScript (Vite), Leaflet / react-leaflet for the map (bounded to the Hawaiian islands), `vite-plugin-pwa` for the installable app shell
- **Server**: Express + TypeScript, SQLite (via `better-sqlite3`), `multer` for photo uploads

## What's included

- A seeded field guide of real Hawaii invasive species — coquí frogs, little fire ants, miconia, albizia, strawberry guava, fountain grass, axis deer, feral pigs, mongoose, coconut rhinoceros beetle, rapid ʻōhiʻa death, and the brown treesnake (a "watch" species not yet established in Hawaii)
- A map bounded to the main Hawaiian islands with color-coded pins by threat level
- A report form with island auto-detection from the pin location, optional photo upload, and notes
- A reports list with island/status filters and simple community moderation (mark confirmed / resolved)
- A stats bar (total reports, confirmed, islands reporting, most-reported species)

## Setup

```bash
# install server deps
cd server && npm install

# install client deps
cd ../client && npm install
```

## Run

Start the API server (defaults to port 4000):

```bash
cd server && npm run dev
```

Start the client (defaults to port 5173):

```bash
cd client && npm run dev
```

Then open http://localhost:5173. Click anywhere on the map to drop a pin and report a sighting.

The species field guide is seeded automatically into `server/sightings.db` the first time the server starts.

## API

- `GET /api/species` — list the field guide
- `GET /api/species/:slug` — a single species' detail
- `GET /api/sightings` — list all sightings (joined with species info)
- `POST /api/sightings` — create a sighting (multipart form: `species_id` or `species_other`, `latitude`, `longitude`, `island` required; `description`, `location_name`, `reporter`, `observedAt`, `photo` optional)
- `PATCH /api/sightings/:id/status` — update status (`unverified` | `confirmed` | `removed`)
- `DELETE /api/sightings/:id` — remove a sighting

Uploaded photos are stored in `server/uploads/` and served at `/uploads/<filename>`.

## Real-world reporting

This app is a community tracking tool, not a replacement for Hawaii's official reporting channels. For confirmed high-priority sightings (little fire ants, coconut rhinoceros beetle, brown treesnake, etc.), also call the state pest hotline at **643-PEST (643-7378)** — each species entry in the field guide lists who to notify.
