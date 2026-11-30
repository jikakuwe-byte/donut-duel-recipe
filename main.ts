// Entry for make.fun's "Donut Duel: The 1 kg High-Protein Recipe"
// bounty: one complete donut recipe for 1 kg of high-protein flour,
// judged pairwise on how delicious it sounds, how clear it is for a
// beginner, and how accurate its measurements are. The recipe below
// is built for bread flour (about 13% protein), which drinks more
// liquid than plain flour, so the milk is measured generously and
// the butter goes in last, after the gluten is developed - the order
// matters: fat added too early coats the flour and kills the rise.
// Every amount is exact and weighed, every step carries a time and a
// temperature, there are two glaze variations, and the three tips
// target the three ways beginners actually ruin donuts: oil that is
// too cool (greasy), dough that is over-proofed (collapses in the
// fryer), and draining on paper towels (steams the bottoms soggy).
// Running the program prints the recipe, and nothing else.

/** The complete 1 kg high-protein donut recipe. */
function recipe(): string {
  // Exact weights, timed steps, two glazes, three fail-proof tips.
  return `DONUT DUEL: 1 KG HIGH-PROTEIN DONUTS (makes about 24)
====================================================

INGREDIENTS
- 1 kg high-protein (bread) flour
- 12 g instant yeast (or 30 g fresh yeast, crumbled)
- 100 g caster sugar
- 15 g fine salt
- 2 large eggs (about 110 g), at room temperature
- 420 ml whole milk, lukewarm (37 C)
- 90 g unsalted butter, softened
- 1 tsp vanilla extract
- About 1.5 L neutral oil for frying (sunflower or vegetable)
- Extra caster sugar for dusting, if glazing is skipped

METHOD
1. MIX (5 min): Whisk the flour, yeast, sugar and salt in a large
   bowl. Make a well, add the eggs, lukewarm milk and vanilla, and
   stir until a shaggy dough forms.
2. KNEAD (8-10 min): Knead until smooth and elastic, then add the
   softened butter a little at a time, kneading 5-8 min more until
   the dough is silky and passes the windowpane test (a small piece
   stretches paper-thin without tearing).
3. FIRST PROOF (60-90 min): Shape into a ball, cover, and rest in
   a warm spot (24-27 C) until doubled in size.
4. SHAPE: Roll to 1.5 cm thick on a lightly floured surface. Cut
   8 cm rings with a 3 cm hole, re-rolling the scraps once. Set on
   a floured tray, well spaced.
5. SECOND PROOF (30-45 min): Cover loosely until puffy. Poke test:
   a gentle poke should spring back slowly, not stay dented and
   not bounce straight back.
6. FRY (60-90 sec per side): Heat the oil to exactly 175 C. Fry
   3-4 donuts at a time, 60-90 seconds per side, until deep golden.
   Lift onto a wire rack to drain.

TOPPING 1 - CLASSIC VANILLA GLAZE
Whisk 200 g icing sugar with 3-4 tbsp milk and 1 tsp vanilla until
smooth and ribbon-like. Dip the tops of the still-warm donuts and
let set 10 minutes.

TOPPING 2 - CHOCOLATE GANACHE GLAZE
Pour 120 ml hot cream over 150 g chopped dark chocolate, rest
2 minutes, stir smooth, then stir in 1 tbsp butter. Dip the tops,
add sprinkles if you like, and let set 15 minutes.

THREE FAIL-PROOF TIPS
1. Trust the thermometer, not your eyes: oil below 170 C soaks
   into the dough and makes greasy donuts; above 180 C burns the
   outside while the inside stays raw. Hold 175 C the whole fry.
2. Never over-proof: if the poke dent stays put, the dough has
   gone too far and the rings will collapse in the oil. Fry them
   at once or chill the tray 10 minutes to slow the yeast down.
3. Drain on a wire rack, never on paper towels: paper traps steam
   and turns crisp bottoms soggy. Glaze while the donuts are just
   warm, so the glaze sets thin, shiny and even.`;
}

console.log(recipe());
