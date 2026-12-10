// Donut Duel entry: writes the recipe text to /output/entry.txt.
// The grader runs `node /bot/main.ts` with cwd `/`, so the output
// directory comes from MAKEFUN_OUTPUT_DIR, defaulting to /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Brown-Butter Glazed Brioche Donuts (12)

Dough: 500 g bread flour, 60 g caster sugar, 7 g instant yeast, 8 g fine salt, 2 large eggs (100 g), 240 ml whole milk warmed to 40°C, 60 g unsalted butter, softened, 1 tsp vanilla extract.

1. Whisk flour, sugar, yeast and salt in a large bowl. Beat in the eggs, warm milk and vanilla, then knead in the butter until smooth, about 8 minutes.
2. Cover and prove in a warm spot for 60 minutes, until doubled.
3. Roll the dough 1.5 cm thick on a floured surface. Cut 12 rings with an 8 cm cutter and a 2.5 cm hole cutter, then rest on floured trays for 30 minutes, until puffy.
4. Fry in oil at 175°C, 3 at a time, 60–75 seconds a side, until deep golden. Drain on a rack for 5 minutes.

Glaze: melt 30 g butter until nutty and brown, about 2 minutes. Whisk with 150 g icing sugar, 2 tbsp milk, ½ tsp vanilla and a pinch of salt until glossy.
Dip each warm donut, let the glaze set for 10 minutes. Crisp outside, pillowy inside, with a warm toffee shine.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${outPath}`);
