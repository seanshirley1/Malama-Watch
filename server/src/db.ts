import Database from "better-sqlite3";
import { DB_PATH } from "./paths";

const db = new Database(DB_PATH);

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS species (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    common_name TEXT NOT NULL,
    hawaiian_name TEXT,
    scientific_name TEXT NOT NULL,
    category TEXT NOT NULL,
    threat_level TEXT NOT NULL,
    description TEXT NOT NULL,
    impact TEXT NOT NULL,
    identifying_features TEXT NOT NULL,
    report_to TEXT NOT NULL,
    icon TEXT NOT NULL
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS sightings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    species_id INTEGER REFERENCES species(id),
    species_other TEXT,
    description TEXT,
    latitude REAL NOT NULL,
    longitude REAL NOT NULL,
    island TEXT NOT NULL,
    location_name TEXT,
    photo_path TEXT,
    reporter TEXT,
    status TEXT NOT NULL DEFAULT 'unverified',
    observed_at TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

export default db;
