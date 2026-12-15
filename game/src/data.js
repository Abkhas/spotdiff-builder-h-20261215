// THE ORRERY AUDIT — scale data. Every headline count is computed here
// from the shipped tables, never typed twice:
// 32 charts x 16 moved details + a 20-move finale = 532 moved details.
// Each chart shows 24 objects: 16 moved, 8 honest lookalikes,
// so 32 x 8 = 256 lookalikes. 24 chart classes + 2 finale-only
// classes (eclipse date, comet name) = 26 move classes. 8 domes.
export const CHARTS = 32;
export const MOVES_PER_CHART = 16;
export const FINALE_MOVES = 20;
export const TOTAL_MOVES = CHARTS * MOVES_PER_CHART + FINALE_MOVES; // 532
export const LOOKALIKES_PER_CHART = 8;
export const TOTAL_LOOKALIKES = CHARTS * LOOKALIKES_PER_CHART; // 256

export const DOMES = [
  "Dawn Dome", "Meridian Dome", "Comet Dome", "Eclipse Dome",
  "Lantern Dome", "Zodiac Dome", "Owl Dome", "Lastlight Dome",
];
export const CHART_NAMES = [
  "Kepler's Ledger", "The Brass Orrery", "Moonphase Table", "Comet Watch",
  "Saturn's Rings", "The Sun Dial", "Scope No. 7", "Jupiter Bands",
  "The Moved Sky", "Eclipse Ledger", "Zodiac Wheel", "Armillary Row",
  "Lantern Gallery", "Hourglass Alcove", "Compass Rose", "Meteor Ledger",
  "Four Moons", "Nebula Cabinet", "The Tin Rocket", "The Observatory Owl",
  "Key to the Dome", "Sealed Scrolls", "The Dome Slit", "Sidereal Clock",
  "Orla's Chart", "The Blink Room", "Star Atlas B", "The Quiet Meridian",
  "Copper Planets", "The Night Audit", "Last Chart Standing", "The Finale Sky",
];

// 24 objects per chart. `cls` = move class, `subtle` 1 (Orla claims it
// first) .. 5 (quietest). Each object is drawn twice: dusk state and
// moved state, same object with one quiet change.
export const SLOTS = [
  { id: "plaque",   cls: "SIGN LETTER",    subtle: 2, label: "brass plaque" },
  { id: "moon",     cls: "MOON PHASE",     subtle: 2, label: "moon disc" },
  { id: "number",   cls: "CHART NUMBER",   subtle: 3, label: "chart number" },
  { id: "comet",    cls: "COMET TAIL",     subtle: 2, label: "comet" },
  { id: "saturn",   cls: "RING TILT",      subtle: 3, label: "ringed planet" },
  { id: "sun",      cls: "RAY COUNT",      subtle: 4, label: "sun disc" },
  { id: "scope",    cls: "SCOPE ANGLE",    subtle: 3, label: "telescope" },
  { id: "jupiter",  cls: "BAND COLOUR",    subtle: 2, label: "banded planet" },
  { id: "constel",  cls: "STAR COUNT",     subtle: 4, label: "constellation" },
  { id: "eclipse",  cls: "CORONA DOT",     subtle: 5, label: "eclipse disc" },
  { id: "zodiac",   cls: "ZODIAC GLYPH",   subtle: 4, label: "zodiac wheel" },
  { id: "armillary",cls: "ARMILLARY TURN", subtle: 3, label: "armillary sphere" },
  { id: "lantern",  cls: "LAMP LEAN",      subtle: 5, label: "brass lantern" },
  { id: "hourglass",cls: "SAND LEVEL",     subtle: 4, label: "hourglass" },
  { id: "compass",  cls: "NEEDLE SWING",   subtle: 3, label: "compass rose" },
  { id: "meteor",   cls: "STREAK COUNT",   subtle: 3, label: "meteor shower" },
  { id: "moons",    cls: "MOON COUNT",     subtle: 3, label: "planet and moons" },
  { id: "nebula",   cls: "SWIRL TURN",     subtle: 4, label: "nebula jar" },
  { id: "rocket",   cls: "FIN COLOUR",     subtle: 1, label: "tin rocket" },
  { id: "owl",      cls: "OWL WINK",       subtle: 2, label: "observatory owl" },
  { id: "key",      cls: "KEY TEETH",      subtle: 4, label: "dome key" },
  { id: "scroll",   cls: "SEAL COLOUR",    subtle: 2, label: "sealed scroll" },
  { id: "dome",     cls: "DOME SLIT",      subtle: 3, label: "dome slit" },
  { id: "clock",    cls: "HAND ANGLE",     subtle: 3, label: "sidereal clock" },
];
// Two finale-only plaques: the moved sky renames the comet and re-dates
// the eclipse. Drawn on the finale ledger strip, accused like any slot.
export const FINALE_EXTRA = [
  { id: "eclipsedate", cls: "ECLIPSE DATE", subtle: 3, label: "eclipse date plaque" },
  { id: "cometname",   cls: "COMET NAME",   subtle: 2, label: "comet name plaque" },
];
export const MOVE_CLASSES = [...SLOTS, ...FINALE_EXTRA].map((s) => s.cls); // 26

export const STAKE_TABLE = [
  { mult: 1, pay: 170, refund: false },
  { mult: 2, pay: 350, refund: false },
  { mult: 3, pay: 540, refund: true },
];
// Priced tools. BLINK is the signature: it flashes the moved sky over
// the dusk chart so moved details ghost — powerful, so it costs most
// per use and only carries 3 charges a chart.
export const TOOLS = [
  { id: "blink",  name: "BLINK",   price: 60,  charges: 3, blurb: "flash moved sky" },
  { id: "ring",   name: "RING",    price: 75,  charges: 3, blurb: "ring one row" },
  { id: "eclipse",name: "ECLIPSE", price: 150, charges: 1, blurb: "+20s of night" },
  { id: "freeze", name: "FREEZE",  price: 150, charges: 2, blurb: "Orla frozen 30s" },
];
// Cash-or-carry seal decision between domes (the lufiaq lesson, priced):
// bank the seal bonus, or carry it doubled into the next dome and lose
// it all if Orla out-claims you there.
export const SEAL = { bank: 900, carryMult: 2 };
export const SUSPECTS = [
  { name: "ORLA", role: "eclipse broker", tell: "brass dust on her cuff", price: 900 },
  { name: "PETRA", role: "chart copyist", tell: "ink on her thumb", price: 600 },
  { name: "THE OWL", role: "observatory owl", tell: "a star chart under its wing", price: 300 },
];
export const FINALE_RIGHT = 2400;
