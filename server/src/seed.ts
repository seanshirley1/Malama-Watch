import db from "./db";
import { SPECIES } from "./species-data";

const insert = db.prepare(`
  INSERT INTO species (
    slug, common_name, hawaiian_name, scientific_name, category,
    threat_level, description, impact, identifying_features, report_to, icon
  ) VALUES (
    @slug, @common_name, @hawaiian_name, @scientific_name, @category,
    @threat_level, @description, @impact, @identifying_features, @report_to, @icon
  )
  ON CONFLICT(slug) DO UPDATE SET
    common_name = excluded.common_name,
    hawaiian_name = excluded.hawaiian_name,
    scientific_name = excluded.scientific_name,
    category = excluded.category,
    threat_level = excluded.threat_level,
    description = excluded.description,
    impact = excluded.impact,
    identifying_features = excluded.identifying_features,
    report_to = excluded.report_to,
    icon = excluded.icon
`);

const seedAll = db.transaction(() => {
  for (const species of SPECIES) {
    insert.run(species);
  }
});

seedAll();
console.log(`Seeded ${SPECIES.length} species into the field guide.`);
