// One Pound, One Perfect Banana Cake — make.fun entry
// A complete classic banana cake built on 1 lb (454g) each of flour,
// butter, sugar, eggs and very ripe bananas, with every amount in
// pounds and grams, mixing and baking steps, two variations and three
// fail-proof tips. Node 22, no dependencies, no network. Writes
// entry.txt to $OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ONE-POUND BANANA CAKE: 1 lb (454g) each of plain flour, soft butter, caster sugar, eggs (about 8) and very ripe bananas (about 4). Plus 2 tsp baking powder, 1 tsp vanilla, a pinch of salt. Heat oven to 180°C (160°C fan, gas 4). Grease and line a 23cm round tin. Mash bananas until almost smooth. Cream butter and sugar 3 min until pale and fluffy. Beat in eggs one at a time with vanilla. Fold in flour, baking powder and salt, then bananas, just until combined. Bake 50-55 min until deep gold, caramel-edged, and a skewer comes out clean. Cool in tin 10 min, then on a rack. Serve warm in thick slices, the crumb soft and golden, smelling of caramelised banana. VARIATIONS: fold in 100g dark chocolate chips; or add 1 tsp cinnamon and lay sliced banana on top before baking. TIPS: MOIST - stop stirring once flour disappears; overmixing dries the crumb. EVEN RISE - weigh everything and bake in a fully hot oven. BANANA FLAVOUR - use black-spotted, soft bananas; pale ones taste of nothing.";

// Gate self-check (competition gate: /output/entry.txt must be UTF-8
// text of 1-1000 characters, not only white space). Fail loudly before
// writing if the text ever drifts out of it.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, outside the 1-1000 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
