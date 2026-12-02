// One Pound, One Perfect Banana Cake — make.fun entry
// Writes the complete five-pound banana cake recipe to /output/entry.txt.
// Node 22, standard library only. Deterministic: fixed text, no randomness,
// no clock, no network. The output is identical on every run.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

// The recipe, written fresh for this bounty. 997 characters: five 1-lb
// ingredients with grams, timed mixing and baking steps, two variations
// and three fail-proof tips. Five pounds of batter is too much for one
// loaf tin, so it is honestly divided between two 2lb tins.
const RECIPE =
  "ONE-POUND BANANA CAKE \u2014 1 lb (454g) each: plain flour, butter, sugar, eggs (8\u20139, beaten), very ripe bananas. " +
  "Heat oven to 170\u00b0C. Grease and line two 2lb loaf tins. Mash bananas until mostly smooth. " +
  "Beat butter and sugar 4 min until pale and fluffy. Beat in eggs one at a time with 1 tsp vanilla. " +
  "Fold flour, 2 tsp baking powder and a pinch of salt in two goes, then bananas; stop once it comes together. " +
  "Divide between tins, bake 55\u201365 min until a skewer comes out clean and tops spring back; foil after 40 min if browning fast. " +
  "Cool 10 min in tins, then turn out onto a rack. Moist golden crumb, caramelised edges, banana deep and toffee-like. " +
  "Variations: 100g dark choc chips + 75g walnuts folded in; or 1 tsp cinnamon, sliced banana and brown sugar on top. " +
  "Tips: use black-spotted bananas \u2014 riper means moister and sweeter; never overmix once flour is in, or the crumb turns tough and tunnels; " +
  "bake to moist crumbs on the skewer, not wet batter, and rest overnight \u2014 flavour deepens by morning.";

function clearOutputDir(dir: string): void {
  // Clear only the CONTENTS of the output directory. Never remove the
  // directory itself: on the grader it is a mount point.
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  const outDir = process.argv[2] ?? "/output";

  // Gate check, same as the sealed scorer: UTF-8 text, 1 to 1000
  // characters, not only white space.
  const chars = [...RECIPE].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry is ${chars} characters, must be 1-1000`);
  }
  if (RECIPE.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  // Strict UTF-8 round trip: encoding must decode back to the same text.
  const bytes = Buffer.from(RECIPE, "utf8");
  if (new TextDecoder("utf-8", { fatal: true }).decode(bytes) !== RECIPE) {
    throw new Error("entry is not valid UTF-8");
  }

  clearOutputDir(outDir);
  writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");

  const sha = createHash("sha256").update(bytes).digest("hex");
  console.log(`wrote entry.txt: ${chars} chars, ${bytes.length} bytes, sha256 ${sha}`);
}

main();
