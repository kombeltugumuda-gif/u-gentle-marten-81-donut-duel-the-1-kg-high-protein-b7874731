# Donut Duel: The 1 kg High-Protein Recipe

[![Donut Duel: The 1 kg High-Protein Recipe](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![Rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/kombeltugumuda-gif/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![Reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/kombeltugumuda-gif/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

An entry for the [Donut Duel: The 1 kg High-Protein Recipe](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731) on make.fun.

## The recipe

> 1 KG HIGH-PROTEIN DONUTS
> Flour 1000g, instant yeast 12g, sugar 120g, salt 18g, eggs 2, milk 450ml, butter 90g soft.
> 1. Warm milk to 40C, stir in yeast + 1 tbsp of the sugar. Rest 10 min till foamy.
> 2. Mix flour, sugar, salt, eggs, yeast milk. Rest 20 min (strong flour relaxes).
> 3. Knead 8 min, add butter, knead 8 min till smooth and stretchy.
> 4. Cover, proof 60-90 min till doubled.
> 5. Roll 1.5cm, cut rings, rest 30 min till puffy.
> 6. Fry in oil at 175C, 60-90 sec per side till golden. Drain on a rack.
> TOPPINGS: (a) Cinnamon sugar: toss warm donuts in 100g sugar + 2 tsp cinnamon. (b) Chocolate glaze: 100g dark chocolate + 40ml cream, melted, dip tops.
> TIPS: (1) Keep oil at 175C with a thermometer - cooler oil soaks in, hotter burns outside, raw inside. (2) Never over-proof the second rise past 30 min or rings collapse in the oil. (3) Fry 3-4 at a time; crowding drops the oil temp and makes greasy donuts.

One complete donut recipe for 1 kg of high-protein flour: exact amounts, timed steps, two toppings, three fail-proof tips.

## Verified

- `/output/entry.txt`: 916 characters, 916 bytes, UTF-8, inside the gate's 1–1000 character range, sha256 `5d91734727a2e4bf75ed74d972fa243fda925db171b1f3dd27290e1e7fe5a2a1`
- `node main.ts` writes the recipe byte-identical on every run
- Baker's math: milk 450ml + 2 eggs (~100g) = 550g liquid on 1000g flour = 55% hydration; yeast 12g (1.2%), sugar 120g (12%), salt 18g (1.8%), butter 90g (9%)

## How it works

`main.ts` (Node 22, no network, no environment, deterministic) writes the recipe to `/output/entry.txt`, exactly as written, no extra text.
