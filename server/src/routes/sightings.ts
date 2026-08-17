import { Router, Request, Response } from "express";
import multer from "multer";
import path from "path";
import crypto from "crypto";
import db from "../db";
import { UPLOADS_DIR } from "../paths";

const router = Router();

const storage = multer.diskStorage({
  destination: UPLOADS_DIR,
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${crypto.randomUUID()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (/^image\/(jpeg|png|webp|heic|heif)$/.test(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only image uploads are allowed"));
    }
  },
});

const SELECT_WITH_SPECIES = `
  SELECT
    sightings.*,
    species.slug AS species_slug,
    species.common_name AS species_common_name,
    species.scientific_name AS species_scientific_name,
    species.icon AS species_icon,
    species.category AS species_category,
    species.threat_level AS species_threat_level
  FROM sightings
  LEFT JOIN species ON species.id = sightings.species_id
`;

router.get("/", (_req: Request, res: Response) => {
  const rows = db.prepare(`${SELECT_WITH_SPECIES} ORDER BY sightings.observed_at DESC`).all();
  res.json(rows);
});

router.post("/", upload.single("photo"), (req: Request, res: Response) => {
  const { species_id, species_other, description, latitude, longitude, island, location_name, reporter, observedAt } =
    req.body;

  const lat = Number(latitude);
  const lng = Number(longitude);

  if (!species_id && (!species_other || String(species_other).trim() === "")) {
    return res.status(400).json({ error: "species_id or species_other is required" });
  }
  if (Number.isNaN(lat) || Number.isNaN(lng)) {
    return res.status(400).json({ error: "latitude and longitude must be numbers" });
  }
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    return res.status(400).json({ error: "latitude/longitude out of range" });
  }
  if (!island || String(island).trim() === "") {
    return res.status(400).json({ error: "island is required" });
  }

  const photoPath = req.file ? `/uploads/${req.file.filename}` : null;

  const stmt = db.prepare(`
    INSERT INTO sightings (
      species_id, species_other, description, latitude, longitude,
      island, location_name, photo_path, reporter, observed_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    species_id ? Number(species_id) : null,
    species_other?.trim() || null,
    description?.trim() || null,
    lat,
    lng,
    island.trim(),
    location_name?.trim() || null,
    photoPath,
    reporter?.trim() || null,
    observedAt || new Date().toISOString()
  );

  const created = db
    .prepare(`${SELECT_WITH_SPECIES} WHERE sightings.id = ?`)
    .get(result.lastInsertRowid);
  res.status(201).json(created);
});

router.patch("/:id/status", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  const allowed = ["unverified", "confirmed", "removed"];
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "invalid id" });
  }
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: `status must be one of ${allowed.join(", ")}` });
  }
  const result = db.prepare("UPDATE sightings SET status = ? WHERE id = ?").run(status, id);
  if (result.changes === 0) {
    return res.status(404).json({ error: "sighting not found" });
  }
  const updated = db.prepare(`${SELECT_WITH_SPECIES} WHERE sightings.id = ?`).get(id);
  res.json(updated);
});

router.delete("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "invalid id" });
  }
  const result = db.prepare("DELETE FROM sightings WHERE id = ?").run(id);
  if (result.changes === 0) {
    return res.status(404).json({ error: "sighting not found" });
  }
  res.status(204).send();
});

export default router;
