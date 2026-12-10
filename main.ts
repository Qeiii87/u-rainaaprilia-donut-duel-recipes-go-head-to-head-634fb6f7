import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Churro Donuts with Dulce de Leche Glaze — makes 12.
// Deterministic: writes the same recipe text on every run.
const recipe = `Churro Donuts with Dulce de Leche Glaze — makes 12.

Dough: 500g bread flour, 7g instant yeast, 60g caster sugar, 8g fine salt, 2 large eggs (100g), 200ml whole milk, 60g unsalted butter, softened, 1 tsp vanilla extract. Glaze: 120g dulce de leche, 2 tbsp milk. Coating: 100g caster sugar, 2 tsp ground cinnamon.

1. Warm the milk to 40°C. Mix flour, yeast, sugar and salt. Add eggs, milk and vanilla; knead 8 min until smooth. Knead in the butter, 5 min more, until elastic.
2. Cover and rise 60 min in a warm spot at about 24°C until doubled in size. If the kitchen is cold, give it 15 min more.
3. Roll the dough 1.5cm thick. Cut 12 rings with an 8cm cutter and 3cm hole. Rest 30 min until puffy.
4. Heat 1 litre neutral oil to 175°C in a deep pan. Fry 3 at a time, 90 seconds per side, until deep golden and cooked through. Drain on paper towels.
5. Toss warm donuts in cinnamon sugar. Warm the dulce de leche with milk for 30 seconds and drizzle over each donut. Serve warm.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
