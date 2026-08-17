import express from "express";
import cors from "cors";
import fs from "fs";
import speciesRouter from "./routes/species";
import sightingsRouter from "./routes/sightings";
import db from "./db";
import { SPECIES } from "./species-data";
import { UPLOADS_DIR } from "./paths";

const app = express();
const PORT = process.env.PORT || 4000;

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// Seed the species field guide on first boot so the app is usable immediately.
const speciesCount = (db.prepare("SELECT COUNT(*) AS count FROM species").get() as { count: number }).count;
if (speciesCount === 0) {
  const insert = db.prepare(`
    INSERT INTO species (
      slug, common_name, hawaiian_name, scientific_name, category,
      threat_level, description, impact, identifying_features, report_to, icon
    ) VALUES (
      @slug, @common_name, @hawaiian_name, @scientific_name, @category,
      @threat_level, @description, @impact, @identifying_features, @report_to, @icon
    )
  `);
  const seedAll = db.transaction(() => {
    for (const species of SPECIES) insert.run(species);
  });
  seedAll();
  console.log(`Seeded ${SPECIES.length} species into the field guide.`);
}

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(UPLOADS_DIR));

app.use("/api/species", speciesRouter);
app.use("/api/sightings", sightingsRouter);

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Mālama Watch API listening on http://localhost:${PORT}`);
});
