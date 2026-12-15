// Game state: seeded move selection, priced accusations, Orla's claim
// clock, blink/ring/eclipse/freeze tools, the cash-or-carry seal
// decision between domes, and the name-the-mover finale.
import {
  CHARTS, MOVES_PER_CHART, FINALE_MOVES, SLOTS, STAKE_TABLE, TOOLS, SEAL,
} from "./data.js";

function rng(seed) {
  let a = seed >>> 0 || 1;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// Which 16 of the 24 objects moved on this chart (seeded, stable).
export function movesForChart(chart, seed, count = MOVES_PER_CHART) {
  const r = rng(seed * 7919 + chart * 104729 + 13);
  const idx = SLOTS.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return new Set(idx.slice(0, count));
}
export function orlaInterval(chart) {
  // Orla claims the most obvious move still standing, faster each dome.
  return Math.max(9, 24 - Math.floor(chart / 4) * 2);
}
export function newGame(seed = 1) {
  return {
    seed, screen: "chart", chart: 8, doneCharts: 8,
    moves: movesForChart(8, seed),
    found: new Map(), // slot -> "you" | "orla"
    score: 1840, streak: 4, stake: 3,
    nightLeft: 96, orlaIn: 8, orlaFrozen: 0,
    charges: Object.fromEntries(TOOLS.map((t) => [t.id, t.charges])),
    blinkUntil: 0, ringRow: -1, ringUntil: 0, now: 0,
    toast: "+540 · SIGN LETTER KEPLER & C0 · stake refunded · streak +60",
    classesFound: new Set(SLOTS.slice(0, 11).map((s) => s.cls)),
    sealPending: 0, sealCarried: 0, finalePick: -1, finaleExtraFound: 0,
  };
}
export function leftCount(s) {
  return s.moves.size - s.found.size;
}
export function accuseSlot(s, slot) {
  if (s.found.has(slot)) return "again";
  const stake = STAKE_TABLE[s.stake - 1];
  if (s.moves.has(slot)) {
    s.found.set(slot, "you");
    s.streak += 1;
    const gain = stake.pay + Math.min(120, s.streak * 15);
    s.score += gain;
    s.classesFound.add(SLOTS[slot].cls);
    s.toast = `+${stake.pay} · ${SLOTS[slot].cls} ${SLOTS[slot].label.toUpperCase()}` +
      (stake.refund ? " · stake refunded" : "") + ` · streak ${s.streak}`;
    return "found";
  }
  // Wrong accusation burns the whole stake and hands Orla a free claim:
  // blind pressing is negative-EV by construction.
  s.score = Math.max(0, s.score - stake.mult * 90);
  s.streak = 0;
  s.toast = `MISS · burn ${stake.mult}x stake · Orla claims free`;
  orlaClaim(s);
  return "miss";
}
export function orlaClaim(s) {
  const open = [...s.moves].filter((i) => !s.found.has(i));
  if (!open.length) return;
  open.sort((a, b) => SLOTS[a].subtle - SLOTS[b].subtle);
  s.found.set(open[0], "orla");
}
export function useTool(s, id) {
  const tool = TOOLS.find((t) => t.id === id);
  if (!tool || s.charges[id] <= 0 || s.score < tool.price) return false;
  s.charges[id] -= 1;
  s.score -= tool.price;
  if (id === "blink") { s.blinkUntil = s.now + 1.6; s.toast = "BLINK · moved sky flashes over dusk chart"; }
  if (id === "ring") {
    const open = [...s.moves].filter((i) => !s.found.has(i));
    s.ringRow = open.length ? Math.floor(open[0] / 6) : -1;
    s.ringUntil = s.now + 4;
    s.toast = `RING · a move hides in row ${s.ringRow + 1}`;
  }
  if (id === "eclipse") { s.nightLeft += 20; s.toast = "ECLIPSE · +20s of night"; }
  if (id === "freeze") { s.orlaFrozen = 30; s.toast = "FREEZE · Orla frozen 30s"; }
  return true;
}
export function tick(s, dt) {
  s.now += dt;
  if (s.screen !== "chart") return;
  s.nightLeft = Math.max(0, s.nightLeft - dt);
  if (s.orlaFrozen > 0) { s.orlaFrozen -= dt; return; }
  s.orlaIn -= dt;
  if (s.orlaIn <= 0) {
    orlaClaim(s);
    s.orlaIn = orlaInterval(s.chart);
    s.toast = "ORLA CLAIMED · the obvious move is hers";
  }
}
export function nextChart(s) {
  s.doneCharts = Math.min(CHARTS, s.doneCharts + 1);
  if (s.chart >= CHARTS - 1) { s.screen = "finale"; return; }
  s.chart += 1;
  s.moves = movesForChart(s.chart, s.seed);
  s.found = new Map();
  s.orlaIn = orlaInterval(s.chart);
  s.charges = Object.fromEntries(TOOLS.map((t) => [t.id, t.charges]));
  // Dome boundary: the seal decision. Bank it or carry it doubled.
  if (s.chart % 4 === 0) s.sealPending = SEAL.bank;
}
export function sealDecision(s, carry) {
  if (!s.sealPending) return;
  if (carry) { s.sealCarried = s.sealPending * SEAL.carryMult; s.toast = `SEAL CARRIED · ${s.sealCarried} rides on the next dome`; }
  else { s.score += s.sealPending; s.toast = `SEAL BANKED · +${s.sealPending}`; }
  s.sealPending = 0;
}
export function finaleMoves(seed) {
  return movesForChart(CHARTS, seed, FINALE_MOVES - 2); // +2 finale plaques = 20
}
