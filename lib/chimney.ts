// What the explainers on Services say. Every line has a source, all read 2027-01-01:
//   [csia]  Chimney Safety Institute of America, www.csia.org/homeowner-resources
//   [guild] Pennsylvania chimney guild's terms, paguild.org/homeowners/chimney-info/terminology
//   [pipe]  DuraVent's DuraPlus chimney manual, duravent.com/instructions/L119_W.pdf (it quotes NFPA 211)
//   [vent]  DuraVent's PelletVent Pro manual, L550
//   [insert] Hearth & Home's 4100 wood insert manual, 7045-910
// The drawings follow the same manuals: the air space round a pipe, its height over the roof, what stands near a stove.

export type Part = { key: string; name: string; says: string };

/** [csia] "swept at 1/8” of sooty buildup, and sooner if there is any glaze" */
export const inches = { sweepAt: "1/8 inch", short: "1/8 in." } as const;
export const sweepRule = `The Chimney Safety Institute of America recommends sweeping a masonry fireplace at ${inches.sweepAt} of soot, and sooner if there is any glaze.`;

/** [csia] quoting NFPA 211: "shall be inspected at least once a year" */
export const inspectRule = "NFPA 211, the national standard, calls for an inspection of every chimney at least once a year.";

/** A chimney from the top down. `x` and `y`: where each part is in the drawing, in percent. */
export const parts = [
  { key: "cap", name: "Cap", says: "Keeps the rain and animals out.", x: 49.6, y: 8 }, // [guild]
  { key: "crown", name: "Crown", says: "The top of the chimney. It sheds water away from the flue.", x: 65, y: 14 }, // [guild]
  { key: "flashing", name: "Flashing", says: "Keeps water out where the chimney goes through the roof.", x: 70, y: 36 }, // [guild]
  { key: "liner", name: "Flue liner", says: "Clay tile here. Some are metal. The smoke goes up through it.", x: 49.6, y: 47 }, // [guild]
  { key: "chamber", name: "Smoke chamber", says: "The space between the fireplace and the flue.", x: 50, y: 71 }, // [guild]
  { key: "damper", name: "Damper", says: "A metal plate that closes the fireplace when it isn’t in use.", x: 46, y: 80 }, // [csia]
  { key: "firebox", name: "Firebox", says: "Where the fire burns. Firebrick is made for that heat.", x: 50, y: 89 }, // [guild]
] as const;

/** Where a stove goes, and how its pipe gets through the roof. In the order the manual puts them in. */
export const stoveRule = "Every stove comes with its own instructions for where it can stand."; // [pipe] "Position the appliance according to the manufacturer’s instructions"
export const stoveParts: Part[] = [
  { key: "hearth", name: "Hearth pad", says: "A floor that can’t burn, under the stove and in front of it." }, // [insert] floor protection
  { key: "stove", name: "Stove", says: "It stands as far from the walls as its instructions say." }, // [pipe]
  { key: "support", name: "Ceiling support", says: "Holds the chimney, and keeps the attic insulation away from it." }, // [pipe] support box, attic insulation shield
  { key: "chimney", name: "Chimney pipe", says: "There is air space all around it, and nothing goes in that space." }, // [pipe] "Never fill any required clearance space"
  { key: "flashing", name: "Flashing", says: "Keeps water out where the pipe goes through the roof." }, // [guild]
  { key: "cap", name: "Cap", says: "Keeps the rain out. The chimney stands at least 3 feet above the roof." }, // [pipe] quoting NFPA 211
  { key: "stovepipe", name: "Stovepipe", says: "Joins the stove to the chimney. It stops at the ceiling." }, // [pipe]
];

/** A stove made for a fireplace, and its own way up the old chimney. */
export const insertRule = "The old chimney should be inspected and cleaned before an insert goes in."; // [insert] section E
export const insertParts: Part[] = [
  { key: "liner", name: "Steel liner", says: "Runs up the old flue to the top. The damper comes out, and its place is sealed." }, // [insert] figure 15.1
  { key: "insert", name: "Insert", says: "A stove made to go inside a fireplace." }, // [insert]
];

export const wallRule = "Some stoves don’t go up through the roof. The pipe goes out through the wall instead."; // [pipe] [vent]
