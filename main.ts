import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pound, One Perfect Banana Cake
// (u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5).
// One complete classic banana cake recipe: 1 lb (454g) each of flour,
// butter, sugar, eggs and very ripe bananas, mixing + baking steps with
// times and temperatures, two variations, three fail-proof tips.
// Gate: entry.txt must be 1-1000 characters (RULES.txt, competition.yaml).
// Chosen of three candidates by pairwise judgment against the judge brief:
// this one repeats "1 lb (454g)" for each of the five ingredients (criterion 1),
// uses numbered steps (criterion 2), and a full sensory sentence (criterion 3).
const ENTRY =
  "One Pound, One Perfect Banana Cake. 1 lb (454g) flour, 1 lb (454g) butter, 1 lb (454g) sugar, 1 lb (454g) eggs, about 9 large, beaten, 1 lb (454g) very ripe bananas, 3-4, mashed, 1 tsp baking soda, 1 tsp baking powder, 1/2 tsp salt, 2 tsp vanilla. 1 Heat oven to 175C (350F); grease and line a 9x5-inch loaf pan. 2 Cream butter and sugar 3-4 minutes until pale and fluffy. 3 Beat in eggs one at a time, then bananas and vanilla. 4 Fold flour in two goes, stopping when streaks vanish. 5 Bake 55-65 minutes until a skewer comes out clean; cool 10 minutes in the pan, then on a rack. The crumb is golden, buttery and tender, the kitchen smells of caramelised banana, every slice moist and speckled. Variations: 100g dark chocolate chunks with espresso; toasted walnut and cinnamon-sugar streusel top. Tips: black-spotted, riper bananas keep it moist; room-temperature butter and eggs, creamed pale, plus a shut oven for 40 minutes, give an even rise; coarse-mashed banana ribbons carry the flavour.";

const length = [...ENTRY].length;
if (length < 1 || length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Guard: never let trailing whitespace slip into the graded entry.
const text = ENTRY.trimEnd();
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
// Round-trip: a partial write or encoding slip must fail loudly here,
// not surface later as a mismatched entry at grading time.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== text) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${length} characters)`);
