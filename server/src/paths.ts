import path from "path";

// On Render (or any host with an ephemeral filesystem), set DATA_DIR to a
// mounted persistent disk (e.g. /var/data) so the database and uploaded
// photos survive restarts and redeploys. Defaults to the project folder
// for local development.
const DATA_DIR = process.env.DATA_DIR ?? path.join(__dirname, "..");

export const DB_PATH = path.join(DATA_DIR, "sightings.db");
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads");
