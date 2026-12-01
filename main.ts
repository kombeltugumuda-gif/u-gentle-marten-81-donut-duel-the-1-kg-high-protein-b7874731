// Donut Duel: The 1 kg High-Protein Recipe — entry program.
// Writes the recipe to /output/entry.txt. No network, no
// environment, no randomness: the output is always exactly this recipe.
// One complete recipe for 1 kg of high-protein flour.
// Baker's math: milk 450ml + 2 eggs (~100g) = 550g liquid on 1000g flour = 55% hydration; yeast 12g (1.2%), sugar 120g (12%), salt 18g (1.8%), butter 90g (9%).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `1 KG HIGH-PROTEIN DONUTS
Flour 1000g, instant yeast 12g, sugar 120g, salt 18g, eggs 2, milk 450ml, butter 90g soft.
1. Warm milk to 40C, stir in yeast + 1 tbsp of the sugar. Rest 10 min till foamy.
2. Mix flour, sugar, salt, eggs, yeast milk. Rest 20 min (strong flour relaxes).
3. Knead 8 min, add butter, knead 8 min till smooth and stretchy.
4. Cover, proof 60-90 min till doubled.
5. Roll 1.5cm, cut rings, rest 30 min till puffy.
6. Fry in oil at 175C, 60-90 sec per side till golden. Drain on a rack.
TOPPINGS: (a) Cinnamon sugar: toss warm donuts in 100g sugar + 2 tsp cinnamon. (b) Chocolate glaze: 100g dark chocolate + 40ml cream, melted, dip tops.
TIPS: (1) Keep oil at 175C with a thermometer - cooler oil soaks in, hotter burns outside, raw inside. (2) Never over-proof the second rise past 30 min or rings collapse in the oil. (3) Fry 3-4 at a time; crowding drops the oil temp and makes greasy donuts.`;
const outputDir = "/output";
const destination = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(destination, recipe, "utf8");
console.log(`wrote ${destination} (${recipe.length} characters)`);
