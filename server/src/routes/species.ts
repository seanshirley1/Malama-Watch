import { Router, Request, Response } from "express";
import db from "../db";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  const rows = db.prepare("SELECT * FROM species ORDER BY threat_level = 'watch' DESC, common_name ASC").all();
  res.json(rows);
});

router.get("/:slug", (req: Request, res: Response) => {
  const row = db.prepare("SELECT * FROM species WHERE slug = ?").get(req.params.slug);
  if (!row) {
    return res.status(404).json({ error: "species not found" });
  }
  res.json(row);
});

export default router;
