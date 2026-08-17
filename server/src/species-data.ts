export interface SpeciesSeed {
  slug: string;
  common_name: string;
  hawaiian_name: string | null;
  scientific_name: string;
  category: "amphibian" | "insect" | "plant" | "mammal" | "reptile" | "pathogen";
  threat_level: "watch" | "high" | "moderate";
  description: string;
  impact: string;
  identifying_features: string;
  report_to: string;
  icon: string;
}

// A starter field guide of species that matter most to Hawaii's ecosystem.
// "watch" species are not yet established (or barely are) — sightings are
// especially time-sensitive because early detection is what keeps them out.
export const SPECIES: SpeciesSeed[] = [
  {
    slug: "coqui-frog",
    common_name: "Coqui Frog",
    hawaiian_name: null,
    scientific_name: "Eleutherodactylus coqui",
    category: "amphibian",
    threat_level: "high",
    description:
      "A small nocturnal frog from Puerto Rico whose piercing two-note call (\"ko-KEE\") can reach 90+ decibels. With no natural predators in Hawaii, populations explode to densities far higher than in its native range.",
    impact:
      "Competes with native birds and insects for food, disrupts sleep and lowers property values in infested neighborhoods, and can hitchhike in plant nursery stock to new islands.",
    identifying_features:
      "About 1-2 inches long, brown/tan/gray mottled skin, most often heard rather than seen — calls at night from trees and shrubs.",
    report_to: "State of Hawaii pest hotline 643-PEST (643-7378)",
    icon: "🐸",
  },
  {
    slug: "little-fire-ant",
    common_name: "Little Fire Ant",
    hawaiian_name: null,
    scientific_name: "Wasmannia auropunctata",
    category: "insect",
    threat_level: "high",
    description:
      "A tiny pale-orange ant, about the length of a penny's edge (1.5mm), that nests in trees, leaf litter, mulch, and potted plants and can blanket infested areas at extremely high densities.",
    impact:
      "Painful stings cause welts, and repeated exposure has blinded pets and wildlife. Infestations make yards, farms, and hiking trails unusable and can hitchhike statewide in soil and plants.",
    identifying_features:
      "Very small, light golden-brown, slow-moving (won't scatter when disturbed like other ants). Test by resting a chopstick with peanut butter near suspect areas for 45 minutes.",
    report_to: "State of Hawaii pest hotline 643-PEST (643-7378)",
    icon: "🐜",
  },
  {
    slug: "miconia",
    common_name: "Miconia",
    hawaiian_name: null,
    scientific_name: "Miconia calvescens",
    category: "plant",
    threat_level: "high",
    description:
      "Known as the \"green cancer\" of Hawaii's forests, this tree grows enormous velvety leaves (up to 3 feet long) that are dark green on top and vivid purple underneath. A single mature tree can produce millions of seeds a year.",
    impact:
      "Forms dense monoculture canopies that block light to the forest floor, wiping out native understory plants. Its shallow roots destabilize slopes, increasing landslide and erosion risk on steep terrain.",
    identifying_features:
      "Huge oval leaves with three prominent pale veins, purple undersides, small white/pink flower clusters, pea-sized purple-black berries.",
    report_to: "State of Hawaii pest hotline 643-PEST (643-7378)",
    icon: "🍃",
  },
  {
    slug: "albizia",
    common_name: "Albizia",
    hawaiian_name: null,
    scientific_name: "Falcataria moluccana",
    category: "plant",
    threat_level: "moderate",
    description:
      "One of the fastest-growing trees in the world, capable of adding 15+ feet a year and topping 150 feet tall. Originally planted for reforestation, it has since spread aggressively across lowland forests.",
    impact:
      "Its wood is extremely brittle — branches and whole trees snap in storms, damaging homes, roads, and power lines. As a nitrogen-fixer it also alters soil chemistry in ways that favor other invasive plants over natives.",
    identifying_features:
      "Tall straight trunk, umbrella-like flat crown, fern-like compound leaves, clusters of pale yellow-green flowers.",
    report_to: "Hawaii Invasive Species Council / local invasive species committee",
    icon: "🌳",
  },
  {
    slug: "strawberry-guava",
    common_name: "Strawberry Guava",
    hawaiian_name: "Waiawī",
    scientific_name: "Psidium cattleyanum",
    category: "plant",
    threat_level: "moderate",
    description:
      "A shrubby tree from Brazil that forms dense, shade-casting thickets in wet and mesic forests across every main Hawaiian island.",
    impact:
      "Outcompetes native plants for light and water, offers little food value to native wildlife, and its fruit hosts fruit flies that damage local agriculture.",
    identifying_features:
      "Smooth reddish peeling bark, glossy oval leaves, white flowers, round red fruit about an inch across.",
    report_to: "Local invasive species committee (report location for tracking)",
    icon: "🌿",
  },
  {
    slug: "fountain-grass",
    common_name: "Fountain Grass",
    hawaiian_name: null,
    scientific_name: "Cenchrus setaceus",
    category: "plant",
    threat_level: "moderate",
    description:
      "A tufted perennial grass from North Africa, widely planted ornamentally, that has escaped into dry lava landscapes especially on Hawaii Island.",
    impact:
      "Carries wildfire readily and recovers from fire faster than native dryland plants, driving a grass-fire cycle that converts native shrubland into flammable grassland and raises wildfire risk near communities.",
    identifying_features:
      "Arching clumps of thin blades topped with fuzzy pink-to-tan bottlebrush seed heads, common along roadsides and lava fields.",
    report_to: "Local invasive species committee (report location for tracking)",
    icon: "🌾",
  },
  {
    slug: "axis-deer",
    common_name: "Axis Deer",
    hawaiian_name: null,
    scientific_name: "Axis axis",
    category: "mammal",
    threat_level: "high",
    description:
      "Introduced in the 1860s as a gift, axis deer herds have since exploded on Maui, Molokai, and Lanai with no natural predators.",
    impact:
      "Overgrazing strips vegetation and accelerates erosion, herds raid farms and gardens, and there is an active statewide effort to keep them from establishing on Hawaii Island and Oahu.",
    identifying_features:
      "Reddish-brown coat with permanent white spots, males have branching antlers, moves in herds, most active at dawn/dusk.",
    report_to: "Hawaii Dept. of Land & Natural Resources (DLNR) — especially urgent on Hawaii Island/Oahu",
    icon: "🦌",
  },
  {
    slug: "feral-pig",
    common_name: "Feral Pig",
    hawaiian_name: "Puaʻa",
    scientific_name: "Sus scrofa",
    category: "mammal",
    threat_level: "moderate",
    description:
      "Descendants of Polynesian and European pigs now roam wild across forested areas of every main island, rooting through soil in search of food.",
    impact:
      "Rooting destroys native understory plants and tree ferns, spreads invasive weed seeds in their waste, and creates muddy wallows that become mosquito breeding sites — a major factor in avian malaria spread to native forest birds.",
    identifying_features:
      "Wild-type coloring (black, brown, or spotted), rooted-up soil and wallows, trails through dense forest.",
    report_to: "Hawaii Dept. of Land & Natural Resources (DLNR)",
    icon: "🐗",
  },
  {
    slug: "mongoose",
    common_name: "Small Indian Mongoose",
    hawaiian_name: null,
    scientific_name: "Urva auropunctata",
    category: "mammal",
    threat_level: "moderate",
    description:
      "Introduced in 1883 to control rats in sugarcane fields — a plan that famously backfired, since mongooses hunt by day and rats are active at night.",
    impact:
      "A major predator of native and endangered ground-nesting birds, including nene and seabirds, eating eggs and chicks. Kauai remains mongoose-free and is fiercely protected as a result.",
    identifying_features:
      "Slender brown-furred body about the size of a small cat, bushy tail, moves in quick darting runs, active during the day.",
    report_to: "Kauai sightings are extremely urgent — report to DLNR/HDOA immediately",
    icon: "🐾",
  },
  {
    slug: "coconut-rhinoceros-beetle",
    common_name: "Coconut Rhinoceros Beetle",
    hawaiian_name: null,
    scientific_name: "Oryctes rhinoceros",
    category: "insect",
    threat_level: "high",
    description:
      "A large horned beetle first detected on Oahu in 2013 that bores into the crowns of coconut palms and other palm species to feed, and has since been found spreading to other islands.",
    impact:
      "Repeated boring kills the growing tip of palms, threatening coconut trees that are both culturally significant and economically important to landscaping and agriculture.",
    identifying_features:
      "Large (1.5-2 in), shiny black/dark brown beetle with a single horn on its head; look for V-shaped cuts in new palm fronds.",
    report_to: "State of Hawaii pest hotline 643-PEST (643-7378)",
    icon: "🪲",
  },
  {
    slug: "rapid-ohia-death",
    common_name: "Rapid ʻŌhiʻa Death",
    hawaiian_name: "ʻŌhiʻa",
    scientific_name: "Ceratocystis lukuohia / C. huliohia",
    category: "pathogen",
    threat_level: "high",
    description:
      "A fungal disease that infects ʻōhiʻa trees — the most common native tree in Hawaii's forests and deeply significant in Hawaiian culture — through wounds in bark or roots, clogging the tree's water-conducting tissue.",
    impact:
      "Kills trees within days to weeks; entire ʻōhiʻa forests have died off on Hawaii Island since detection in 2014. Spreads via contaminated soil, wood, and tools, so reporting sudden canopy die-off is critical for containment.",
    identifying_features:
      "Individual ʻōhiʻa trees or branches with leaves that rapidly turn brown while still attached (browning happens in days, not gradually), often with dark staining visible in cut wood.",
    report_to: "Rapid ʻŌhiʻa Death Response — report via 643-PEST",
    icon: "🌺",
  },
  {
    slug: "brown-treesnake",
    common_name: "Brown Treesnake",
    hawaiian_name: null,
    scientific_name: "Boiga irregularis",
    category: "reptile",
    threat_level: "watch",
    description:
      "Not established in Hawaii — this is a watch species. On Guam, an accidental introduction wiped out nearly all native forest birds. Hawaii runs an active detection and interdiction program at ports and airports to keep it that way.",
    impact:
      "If established, could devastate Hawaii's native and endangered forest birds the same way it did on Guam, and is known to cause power outages by climbing utility lines.",
    identifying_features:
      "Slender, mildly venomous (rear-fanged), rust-brown with dark blotches, large eyes, can grow to 6-10 feet, nocturnal and arboreal.",
    report_to: "Any sighting is a statewide priority — call 643-PEST immediately",
    icon: "🐍",
  },
];
