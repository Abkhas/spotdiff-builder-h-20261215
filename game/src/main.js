// Main loop: input (mouse + keyboard), seeded screenshot states, screens.
// Screenshot states are mid-hunt frames with live state, never cold menus.
import { newGame, accuseSlot, useTool, tick, nextChart, sealDecision, finaleMoves } from "./state.js";
import { drawChart, drawAtlas, drawFinale, slotAt, PANEL_L, PANEL_R, W, H } from "./render.js";
import { SLOTS, SUSPECTS, FINALE_RIGHT } from "./data.js";

const canvas = document.getElementById("game");
const g = canvas.getContext("2d");
const params = new URLSearchParams(location.search);
const seed = Number(params.get("seed") || 1);
const s = newGame(seed);

function seedShot(name) {
  const byId = (id) => SLOTS.findIndex((x) => x.id === id);
  const force = (ids, who) => ids.forEach((id) => {
    const i = byId(id); s.moves.add(i); s.found.set(i, who);
  });
  if (name === "cover") { // chart 9: you 6, Orla 2, 8 left of 16
    force(["moon", "comet", "rocket", "owl"], "you");
    force(["plaque", "number"], "you");
    force(["jupiter", "scroll"], "orla");
    // trim/extend to exactly 16 moves with 8 left
    while (s.moves.size > 16) {
      const extra = [...s.moves].find((i) => !s.found.has(i));
      s.moves.delete(extra);
    }
    s.score = 1840; s.streak = 4; s.nightLeft = 96; s.orlaIn = 8; s.stake = 3;
    s.toast = "+540 · SIGN LETTER KEPLER & C0 · stake refunded · streak +60";
    s.classesFound = new Set(SLOTS.slice(0, 11).map((x) => x.cls));
  }
  if (name === "late") { // chart 27, deep in the hunt, Orla close
    s.chart = 26; s.doneCharts = 26;
    s.moves = new Set([...s.moves].slice(0, 16));
    force(["plaque", "moon", "comet", "saturn", "scope", "owl", "rocket"], "you");
    force(["jupiter", "scroll", "dome", "clock", "key"], "orla");
    while (s.moves.size > 16) {
      const extra = [...s.moves].find((i) => !s.found.has(i));
      s.moves.delete(extra);
    }
    s.score = 7240; s.streak = 6; s.nightLeft = 41; s.orlaIn = 6; s.stake = 3;
    s.sealCarried = 1800;
    s.toast = "+540 · CHART NUMBER No 7→9 · stake refunded · seal 1800 riding";
    s.classesFound = new Set(SLOTS.slice(0, 21).map((x) => x.cls));
  }
  if (name === "atlas") { s.screen = "atlas"; s.chart = 8; s.doneCharts = 8; s.score = 3640; }
  if (name === "finale") {
    s.screen = "finale"; s.chart = 31; s.doneCharts = 32;
    s.moves = finaleMoves(seed);
    const open = [...s.moves];
    s.found = new Map();
    open.slice(0, 13).forEach((i) => s.found.set(i, "you"));
    open.slice(13, 17).forEach((i) => s.found.set(i, "orla"));
    s.score = 9840; s.finalePick = 0; s.sealCarried = 1800;
    s.classesFound = new Set([...SLOTS.map((x) => x.cls), "ECLIPSE DATE", "COMET NAME"]);
  }
}
const shot = params.get("shot");
if (shot) seedShot(shot);

function draw() {
  if (s.screen === "atlas") drawAtlas(g, s);
  else if (s.screen === "finale") drawFinale(g, s);
  else drawChart(g, s);
}
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!shot) tick(s, dt);
  draw(); requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

canvas.addEventListener("click", (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * W / r.width;
  const y = (e.clientY - r.top) * H / r.height;
  if (s.screen === "finale") {
    SUSPECTS.forEach((sus, i) => {
      if (x > 24 + i * 332 && x < 340 + i * 332 && y > 262 && y < 524 && s.finalePick < 0) {
        s.finalePick = i;
        s.score = Math.max(0, s.score - sus.price);
        if (i === 0) s.score += FINALE_RIGHT;
      }
    });
    return;
  }
  if (s.screen === "atlas") {
    if (y > 508 && y < 556 && x > 140 && x < 490) sealDecision(s, false);
    if (y > 508 && y < 556 && x > 534 && x < 884) sealDecision(s, true);
    s.screen = "chart";
    return;
  }
  for (const p of [PANEL_L, PANEL_R]) {
    if (x < p.x || x > p.x + p.w || y < p.y || y > p.y + p.h) continue;
    const slot = slotAt(x - p.x, y - p.y);
    if (slot >= 0) { accuseSlot(s, slot); return; }
  }
  if (y > 60 && y < 98 && x > 812) s.stake = Math.min(3, Math.floor((x - 812) / 68) + 1);
  const toolIds = ["blink", "ring", "eclipse", "freeze"];
  if (y > 522 && y < 568 && x < 790) {
    const i = Math.floor((x - 10) / 196);
    if (toolIds[i]) useTool(s, toolIds[i]);
  }
});
addEventListener("keydown", (e) => {
  if (e.key >= "1" && e.key <= "3") s.stake = Number(e.key);
  const toolIds = ["blink", "ring", "eclipse", "freeze"];
  if (e.key >= "4" && e.key <= "7") useTool(s, toolIds[Number(e.key) - 4]);
  if (e.key === "m" || e.key === "M") s.screen = s.screen === "atlas" ? "chart" : "atlas";
  if (e.key === "n" || e.key === "N") nextChart(s);
  if (e.key === "b" || e.key === "B") sealDecision(s, false);
  if (e.key === "c" || e.key === "C") sealDecision(s, true);
});
