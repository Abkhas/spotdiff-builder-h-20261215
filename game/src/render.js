// Rendering: chart screen (twin panels, stake banner, priced tools),
// dome atlas with the cash-or-carry seal card, and the finale ledger
// with priced accusations. Bright cream ground throughout — the cover
// is a mid-hunt frame, legible at thumbnail size.
import {
  CHARTS, TOTAL_MOVES, TOTAL_LOOKALIKES, MOVE_CLASSES, DOMES, CHART_NAMES,
  SLOTS, STAKE_TABLE, TOOLS, SEAL, SUSPECTS, FINALE_RIGHT,
} from "./data.js";
import { drawObject, NAVY, TEAL, BRASS, RED, CREAM, INK, GOLD, text } from "./art.js";
import { leftCount } from "./state.js";

export const W = 1024, H = 640;
export const PANEL_L = { x: 10, y: 104, w: 497, h: 410 };
export const PANEL_R = { x: 517, y: 104, w: 497, h: 410 };
const COLS = 6, ROWS = 4;

export function slotAt(px, py) {
  // nearest scene object within its marker radius
  let best = -1, bestD = 1e9;
  POS.forEach(([lx, ly, sc], i) => {
    const d = Math.hypot(px - lx, py - ly);
    if (d < 44 * sc && d < bestD) { bestD = d; best = i; }
  });
  return best;
}
function rr(g, x, y, w, h, r, fill, stroke, lw = 3) {
  g.beginPath(); g.roundRect(x, y, w, h, r);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
}
function pill(g, x, y, w, h, fill, str, size, color = "#fff") {
  rr(g, x, y, w, h, h / 2, fill);
  text(g, str, x + w / 2, y + h / 2 + 1, size, color);
}
function footer(g) {
  text(g, `${CHARTS} CHARTS · ${TOTAL_MOVES} MOVED · ${TOTAL_LOOKALIKES} LOOKALIKES · ` +
    `${MOVE_CLASSES.length} CLASSES · ${DOMES.length} DOMES · NAME THE MOVER`,
    W / 2, 622, 18, NAVY);
}
// Scene positions: the 24 objects live inside a layered observatory
// interior (arched windows, orrery table, shelves, checkered floor),
// each at its own scale — a scene worth studying, not an icon grid.
// [x, y, scale] in panel-local coords (panel 497x410, header 30).
const POS = [
  [62, 74, 0.95],   // plaque on wall
  [150, 82, 0.9],   // moon in left window
  [428, 78, 0.95],  // chart number
  [248, 76, 1.0],   // comet centre window
  [340, 84, 0.95],  // saturn hanging
  [452, 140, 0.8],  // sun disc
  [412, 348, 1.0], // telescope floor right
  [96, 150, 0.9],   // jupiter hanging
  [248, 150, 1.0],  // constellation window
  [248, 60, 0.0],   // eclipse (drawn in dome arc, see below)
  [428, 196, 0.9],  // zodiac wheel wall
  [248, 256, 1.2],  // armillary on table, centrepiece
  [128, 282, 1.0],  // lantern table left
  [52, 206, 0.85],  // hourglass shelf
  [362, 296, 0.85],  // compass table right
  [150, 158, 0.85], // meteor window
  [392, 196, 0.8], // planet and moons hanging
  [52, 282, 0.9],   // nebula jar shelf
  [76, 348, 1.0],   // tin rocket floor left
  [442, 252, 0.9], // owl perch right
  [176, 322, 0.9],  // dome key table edge
  [320, 330, 0.9],  // sealed scroll table
  [150, 352, 0.9],  // dome model floor
  [62, 140, 0.0],   // sidereal clock (wall, see below)
];
POS[9] = [318, 138, 0.72];   // eclipse disc
POS[23] = [168, 214, 0.85];  // sidereal clock

function drawScene(g, panel) {
  const { x, y, w, h } = panel;
  // warm wall + dome arc
  const grad = g.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, "#f3dfba"); grad.addColorStop(0.62, "#e8cf9f");
  grad.addColorStop(1, "#c9a86a");
  g.fillStyle = grad; g.fillRect(x, y + 30, w, h - 30);
  g.beginPath(); g.ellipse(x + w / 2, y + 30, w / 2, 74, 0, 0, Math.PI);
  g.fillStyle = "#1d3557"; g.fill();
  for (let i = 0; i < 34; i++) {
    const sx = x + ((i * 53) % w), sy = y + 38 + ((i * 31) % 52);
    g.fillStyle = i % 3 ? GOLD : "#fff";
    g.beginPath(); g.arc(sx, sy, i % 3 ? 1.8 : 2.8, 0, Math.PI * 2); g.fill();
  }
  // three arched windows, navy night sky
  [118, 248, 378].forEach((cx) => {
    g.beginPath();
    g.moveTo(x + cx - 52, y + 216); g.lineTo(x + cx - 52, y + 96);
    g.arc(x + cx, y + 96, 52, Math.PI, 0);
    g.lineTo(x + cx + 52, y + 216); g.closePath();
    g.fillStyle = "#24466e"; g.fill();
    g.strokeStyle = "#8a5a2b"; g.lineWidth = 6; g.stroke();
    g.strokeStyle = "rgba(255,246,224,0.5)"; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(x + cx, y + 46); g.lineTo(x + cx, y + 216); g.stroke();
    g.beginPath(); g.moveTo(x + cx - 52, y + 140); g.lineTo(x + cx + 52, y + 140); g.stroke();
    for (let i = 0; i < 12; i++) {
      g.fillStyle = i % 2 ? GOLD : "#fff";
      g.beginPath();
      g.arc(x + cx - 42 + ((i * 37) % 84), y + 58 + ((i * 43) % 140), 1.8, 0, Math.PI * 2);
      g.fill();
    }
  });
  // bookshelves flanking
  [18, w - 52].forEach((sx) => {
    g.fillStyle = "#7a4a21"; g.fillRect(x + sx, y + 120, 34, 190);
    const cols = ["#c0392b", "#177e70", "#2a6f97", "#c98a1b", "#8e44ad"];
    for (let r = 0; r < 4; r++) {
      for (let b = 0; b < 4; b++) {
        g.fillStyle = cols[(r + b) % 5];
        g.fillRect(x + sx + 3 + b * 8, y + 128 + r * 47, 6, 34 - ((r * 7 + b * 3) % 9));
      }
      g.fillStyle = "#5d3715"; g.fillRect(x + sx, y + 164 + r * 47, 34, 5);
    }
  });
  // checkered floor in perspective + rug
  for (let r = 0; r < 4; r++) {
    const fy = y + 316 + r * 24, fh = 24;
    for (let c = 0; c < 10; c++) {
      g.fillStyle = (r + c) % 2 ? "#b08968" : "#e6d3ac";
      const fx = x + c * (w / 10) - r * 6;
      g.fillRect(fx, fy, w / 10 + 12, fh);
    }
  }
  g.beginPath();
  g.moveTo(x + 108, y + 322); g.lineTo(x + 389, y + 322);
  g.lineTo(x + 428, y + 398); g.lineTo(x + 70, y + 398); g.closePath();
  g.fillStyle = "#8e2f26"; g.fill();
  g.strokeStyle = GOLD; g.lineWidth = 3; g.stroke();
  // orrery table
  g.fillStyle = "#6d4218";
  g.beginPath(); g.ellipse(x + 248, y + 316, 138, 20, 0, 0, Math.PI * 2); g.fill();
  g.fillRect(x + 238, y + 316, 20, 52);
  g.beginPath(); g.ellipse(x + 248, y + 370, 52, 10, 0, 0, Math.PI * 2); g.fill();
  // hanging planet strings
  [[96, 150], [340, 84], [340, 156]].forEach(([hx, hy]) => {
    g.strokeStyle = "rgba(36,48,68,0.55)"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x + hx, y + 34); g.lineTo(x + hx, y + hy - 24); g.stroke();
  });
}

function drawPanel(g, s, panel, movedSide, label, labelColor) {
  const blink = s.now < s.blinkUntil;
  rr(g, panel.x, panel.y, panel.w, panel.h, 14, "#fdf3d8", blink && !movedSide ? GOLD : BRASS, blink && !movedSide ? 6 : 4);
  g.save(); g.beginPath(); g.roundRect(panel.x, panel.y, panel.w, panel.h, 14); g.clip();
  g.fillStyle = NAVY; g.fillRect(panel.x, panel.y, panel.w, 30);
  for (let i = 0; i < 26; i++) {
    const sx = panel.x + ((i * 67) % panel.w), sy = panel.y + 6 + ((i * 29) % 20);
    g.fillStyle = i % 3 ? GOLD : "#fff";
    g.beginPath(); g.arc(sx, sy, i % 3 ? 2 : 3, 0, Math.PI * 2); g.fill();
  }
  drawScene(g, panel);
  SLOTS.forEach((slot, i) => {
    const [lx, ly, sc] = POS[i];
    const cx = panel.x + lx, cy = panel.y + ly;
    const isMoved = s.moves.has(i);
    const showMoved = movedSide ? isMoved : (blink && isMoved);
    if (blink && !movedSide && isMoved) {
      g.beginPath(); g.arc(cx, cy, 40 * sc, 0, Math.PI * 2);
      g.fillStyle = "rgba(242,183,5,0.4)"; g.fill();
    }
    // soft shadow grounds the object in the scene
    g.beginPath(); g.ellipse(cx, cy + 30 * sc, 26 * sc, 7 * sc, 0, 0, Math.PI * 2);
    g.fillStyle = "rgba(60,40,10,0.22)"; g.fill();
    g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
    drawObject(g, slot.id, cx, cy, showMoved);
    g.restore();
    const who = s.found.get(i);
    if (who) {
      g.beginPath(); g.arc(cx, cy, 36 * sc, 0, Math.PI * 2);
      g.strokeStyle = who === "you" ? TEAL : RED;
      g.lineWidth = 5;
      if (who === "orla") g.setLineDash([8, 6]);
      g.stroke(); g.setLineDash([]);
      g.beginPath(); g.arc(cx + 34 * sc, cy - 34 * sc, 12, 0, Math.PI * 2);
      g.fillStyle = who === "you" ? TEAL : RED; g.fill();
      text(g, who === "you" ? "✓" : "O", cx + 34 * sc, cy - 33 * sc, 15, "#fff");
    }
  });
  g.restore();
  pill(g, panel.x + panel.w / 2 - 105, panel.y + 3, 210, 24, labelColor, label, 15);
  if (blink && !movedSide) pill(g, panel.x + 10, panel.y + panel.h - 30, 150, 26, RED, "BLINK — GHOSTS", 15);
}

export function drawChart(g, s) {
  g.fillStyle = "#f7ead0"; g.fillRect(0, 0, W, H);
  g.fillStyle = NAVY; g.fillRect(0, 0, W, 54);
  g.textAlign = "left";
  g.fillStyle = GOLD; g.font = "800 30px Georgia, serif"; g.textBaseline = "middle";
  g.fillText("THE ORRERY AUDIT", 14, 22);
  g.fillStyle = CREAM; g.font = "600 16px Georgia, serif";
  g.fillText(`Chart ${s.chart + 1}/${CHARTS} · ${CHART_NAMES[s.chart]} · ${DOMES[Math.floor(s.chart / 4)]}`, 14, 44);
  const you = [...s.found.values()].filter((v) => v === "you").length;
  const orla = [...s.found.values()].filter((v) => v === "orla").length;
  pill(g, 392, 7, 196, 40, TEAL, `YOU ${you} — ORLA ${orla}`, 23);
  pill(g, 598, 7, 128, 40, RED, `${leftCount(s)} LEFT`, 24);
  pill(g, 736, 7, 278, 40, RED,
    s.orlaFrozen > 0 ? `ORLA FROZEN ${Math.ceil(s.orlaFrozen)}s` : `ORLA CLAIMS IN ${Math.max(0, Math.ceil(s.orlaIn))}s`, 23);
  // Stake banner: the decision, the number, the loss, in one line.
  rr(g, 10, 60, 1004, 38, 10, GOLD);
  g.textAlign = "left"; g.fillStyle = INK; g.font = "800 24px Georgia, serif";
  g.font = "800 23px Georgia, serif";
  g.fillText("STAKE 3× → +540 +REFUND · MISS BURNS 3×, ORLA CLAIMS FREE", 18, 80);
  STAKE_TABLE.forEach((t, i) => {
    const x = 812 + i * 68;
    rr(g, x, 64, 62, 30, 8, s.stake === t.mult ? NAVY : CREAM, INK, 2);
    text(g, `${t.mult}× +${t.pay}`, x + 31, 80, 16, s.stake === t.mult ? GOLD : INK);
  });
  drawPanel(g, s, PANEL_L, false, "DUSK CHART", NAVY);
  drawPanel(g, s, PANEL_R, true, "MOVED SKY — AUDIT IT", RED);
  // Priced tools + score.
  TOOLS.forEach((t, i) => {
    const x = 10 + i * 196;
    rr(g, x, 522, 186, 46, 10, s.charges[t.id] ? "#fff" : "#e5dcc4", NAVY, 3);
    text(g, `${i + 4} ${t.name} −${t.price}`, x + 93, 538, 20, NAVY);
    text(g, `${t.blurb} · ×${s.charges[t.id]}`, x + 93, 557, 15, INK, false);
  });
  rr(g, 794, 522, 220, 46, 10, NAVY);
  text(g, `SCORE ${s.score}`, 904, 538, 23, GOLD);
  text(g, `streak ${s.streak} · night ${Math.ceil(s.nightLeft)}s`, 904, 557, 15, CREAM, false);
  rr(g, 10, 574, 1004, 34, 10, TEAL);
  text(g, s.toast, W / 2, 592, 20, "#fff");
  footer(g);
}

export function drawAtlas(g, s) {
  g.fillStyle = "#f7ead0"; g.fillRect(0, 0, W, H);
  g.fillStyle = NAVY; g.fillRect(0, 0, W, 78);
  text(g, `ORRERY ATLAS — ${CHARTS} CHARTS, ${TOTAL_MOVES} MOVES, ${TOTAL_LOOKALIKES} LOOKALIKES`, W / 2, 30, 30, GOLD);
  text(g, `classes found ${s.classesFound.size}/${MOVE_CLASSES.length} · score ${s.score} · Orla claims faster each dome`,
    W / 2, 60, 18, CREAM, false);
  for (let i = 0; i < CHARTS; i++) {
    const col = i % 8, row = Math.floor(i / 8);
    const x = 12 + col * 126, y = 90 + row * 92;
    const done = i < s.doneCharts, now = i === s.chart;
    rr(g, x, y, 118, 84, 10, done ? "#d8ecdf" : now ? "#fff" : "#efe3c8",
      now ? RED : NAVY, now ? 5 : 2.5);
    g.textAlign = "left"; g.fillStyle = INK; g.font = "800 20px Georgia, serif";
    g.fillText(String(i + 1), x + 9, y + 18);
    text(g, done ? "✓ DONE" : now ? "▶ NOW" : "🔒", x + 82, y + 18, 14, done ? TEAL : RED);
    text(g, CHART_NAMES[i].length > 17 ? CHART_NAMES[i].slice(0, 16) + "…" : CHART_NAMES[i], x + 59, y + 44, 13, INK);
    text(g, `${DOMES[Math.floor(i / 4)].replace(" Dome", "")} · 16 moves`, x + 59, y + 64, 12.5, INK, false);
  }
  // The cash-or-carry seal decision, priced both ways.
  rr(g, 112, 466, 800, 104, 14, "#fff", BRASS, 4);
  text(g, "SEAL DECISION — BANK IT OR CARRY IT?", W / 2, 490, 24, NAVY);
  rr(g, 140, 508, 350, 48, 10, TEAL);
  text(g, `BANK +${SEAL.bank} NOW`, 315, 533, 22, "#fff");
  rr(g, 534, 508, 350, 48, 10, RED);
  text(g, `CARRY ×${SEAL.carryMult} = ${SEAL.bank * SEAL.carryMult} OR LOSE ${SEAL.bank}`, 709, 533, 21, "#fff");
  text(g, "carry rides on out-claiming Orla through the next dome", W / 2, 588, 16, INK, false);
  footer(g);
}

export function drawFinale(g, s) {
  g.fillStyle = "#f7ead0"; g.fillRect(0, 0, W, H);
  g.fillStyle = NAVY; g.fillRect(0, 0, W, 84);
  text(g, "NAME THE MOVER — THE 20-MOVE FINALE SKY", W / 2, 32, 34, GOLD);
  const you = [...s.found.values()].filter((v) => v === "you").length;
  text(g, `You found ${you} of 20 · accuse right +${FINALE_RIGHT.toLocaleString()} · accuse wrong −900 and she walks`,
    W / 2, 64, 19, CREAM, false);
  // Finale ledger strip: the two finale-only plaques, moved states.
  rr(g, 212, 96, 600, 118, 12, "#fff", BRASS, 3);
  text(g, "FINALE LEDGER — LAST MOVES ON RECORD", W / 2, 116, 17, NAVY);
  rr(g, 240, 132, 260, 62, 9, "#fdf3d8", INK, 2.5);
  text(g, "ECLIPSE DATE", 370, 148, 14, RED);
  text(g, "12 MAR → 21 MAR", 370, 174, 24, INK);
  rr(g, 524, 132, 260, 62, 9, "#fdf3d8", INK, 2.5);
  text(g, "COMET NAME", 654, 148, 14, RED);
  text(g, "VESPER → VESPR", 654, 174, 24, INK);
  text(g, `score ${s.score} · classes ${s.classesFound.size}/${MOVE_CLASSES.length} · seal ${s.sealCarried ? `carried ${s.sealCarried}` : "banked"} · night nearly over`,
    W / 2, 236, 18, INK, false);
  SUSPECTS.forEach((sus, i) => {
    const x = 24 + i * 332;
    rr(g, x, 262, 316, 262, 14, i === s.finalePick ? "#fdf3d8" : "#fff",
      i === s.finalePick ? RED : NAVY, i === s.finalePick ? 5 : 3);
    g.beginPath(); g.arc(x + 58, 330, 38, 0, Math.PI * 2);
    g.fillStyle = [RED, NAVY, BRASS][i]; g.fill();
    text(g, ["♀", "✎", "🦉"][i], x + 58, 332, 34, "#fff");
    g.textAlign = "left"; g.fillStyle = INK; g.font = "800 27px Georgia, serif";
    g.fillText(`${i + 1}  ${sus.name}`, x + 112, 318);
    g.font = "600 17px Georgia, serif";
    g.fillText(sus.role, x + 112, 346);
    g.fillText(`tell: ${sus.tell}`, x + 28, 408);
    g.fillText(i === 0 ? "brass dust matches the plaque screws" :
      i === 1 ? "her copies never move a date" : "it only winks, never writes", x + 28, 436);
    // evidence icons: the moves each suspect is tied to
    const ev = [["plaque", "key", "scroll"], ["number", "clock", "zodiac"], ["owl", "moon", "comet"]][i];
    ev.forEach((id, k) => drawObject(g, id, x + 58 + k * 92, 462, i === 0));
    rr(g, x + 20, 500, 276, 40, 20, NAVY);
    text(g, `ACCUSE −${sus.price} · RIGHT +${FINALE_RIGHT.toLocaleString()}`, x + 158, 521, 18, GOLD);
  });
  footer(g);
  text(g, "the moved sky, after Orla's last round", W / 2, 556, 17, INK, false);
}
