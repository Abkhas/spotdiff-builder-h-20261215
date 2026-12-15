// Vector art for the 24 chart objects. Each painter takes `moved`:
// false = dusk chart state, true = the same object after Orla's quiet
// change. Differences are hidden by design (a letter, a digit, a count,
// a lean) but fair: bold shapes, bright cream ground, no murk.
const NAVY = "#1d3557", TEAL = "#177e70", BRASS = "#c98a1b", RED = "#c0392b";
const CREAM = "#fff6e0", INK = "#243044", SKY = "#2a6f97", GOLD = "#f2b705";

function circle(g, x, y, r, fill, stroke) {
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = 3; g.stroke(); }
}
function line(g, x1, y1, x2, y2, color, w = 4) {
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2);
  g.strokeStyle = color; g.lineWidth = w; g.lineCap = "round"; g.stroke();
}
function text(g, str, x, y, size, color, bold = true) {
  g.fillStyle = color;
  g.font = `${bold ? "800" : "600"} ${size}px Georgia, serif`;
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(str, x, y);
}
function star(g, x, y, r, color) {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    i ? g.lineTo(px, py) : g.moveTo(px, py);
  }
  g.closePath(); g.fillStyle = color; g.fill();
}

const PAINTERS = {
  plaque(g, x, y, m) {
    g.fillStyle = NAVY; g.beginPath(); g.roundRect(x - 34, y - 24, 68, 48, 8); g.fill();
    g.strokeStyle = GOLD; g.lineWidth = 3; g.stroke();
    text(g, "KEPLER", x, y - 10, 15, CREAM);
    text(g, m ? "& C0" : "& CO", x, y + 9, 15, GOLD);
  },
  moon(g, x, y, m) {
    circle(g, x, y, 24, GOLD, BRASS);
    circle(g, x + (m ? -13 : 13), y - 4, 20, "#fdf3d8");
    star(g, x + (m ? 24 : -24), y - 20, 7, BRASS);
  },
  number(g, x, y, m) {
    g.fillStyle = CREAM; g.beginPath(); g.roundRect(x - 30, y - 26, 60, 52, 7); g.fill();
    g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
    text(g, "CHART", x, y - 14, 11, RED);
    text(g, m ? "No 9" : "No 7", x, y + 8, 24, INK);
  },
  comet(g, x, y, m) {
    const dir = m ? 1 : -1;
    for (let i = 0; i < 3; i++)
      line(g, x, y, x + dir * (30 + i * 4), y - 18 + i * 13, i ? SKY : TEAL, 5 - i);
    circle(g, x, y, 13, GOLD, BRASS);
    circle(g, x - 4, y - 4, 4, "#fff");
  },
  saturn(g, x, y, m) {
    g.save(); g.translate(x, y); g.rotate(m ? 0.42 : -0.18);
    g.beginPath(); g.ellipse(0, 0, 36, 11, 0, 0, Math.PI * 2);
    g.strokeStyle = BRASS; g.lineWidth = 6; g.stroke(); g.restore();
    circle(g, x, y, 19, "#e8a13a", BRASS);
    line(g, x - 17, y - 5, x + 17, y - 5, "#c96f1b", 4);
    line(g, x - 15, y + 6, x + 15, y + 6, "#c96f1b", 4);
  },
  sun(g, x, y, m) {
    const rays = m ? 7 : 8;
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * Math.PI * 2;
      line(g, x + Math.cos(a) * 20, y + Math.sin(a) * 20,
        x + Math.cos(a) * 32, y + Math.sin(a) * 32, BRASS, 5);
    }
    circle(g, x, y, 18, GOLD, BRASS);
    circle(g, x - 6, y - 3, 2.6, INK); circle(g, x + 6, y - 3, 2.6, INK);
    g.beginPath(); g.arc(x, y + 3, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  },
  scope(g, x, y, m) {
    const a = m ? -0.25 : -0.62;
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = TEAL; g.beginPath(); g.roundRect(-8, -11, 52, 22, 6); g.fill();
    g.fillStyle = BRASS; g.fillRect(34, -13, 10, 26);
    g.fillStyle = NAVY; g.fillRect(-18, -6, 12, 12);
    g.restore();
    line(g, x - 4, y + 8, x - 20, y + 32, INK, 5);
    line(g, x - 4, y + 8, x + 14, y + 32, INK, 5);
  },
  jupiter(g, x, y, m) {
    circle(g, x, y, 26, "#f4d8a0", BRASS);
    const bands = m ? [RED, "#e8a13a", TEAL] : [TEAL, "#e8a13a", RED];
    bands.forEach((c, i) => {
      g.save(); g.beginPath(); g.arc(x, y, 25, 0, Math.PI * 2); g.clip();
      g.fillStyle = c; g.fillRect(x - 26, y - 16 + i * 13, 52, 8); g.restore();
    });
    circle(g, x + 10, y + 12, 6, RED);
  },
  constel(g, x, y, m) {
    const pts = [[-26, 16], [-12, -6], [2, 6], [14, -16], [27, 2]];
    g.beginPath();
    pts.forEach(([dx, dy], i) => i ? g.lineTo(x + dx, y + dy) : g.moveTo(x + dx, y + dy));
    g.strokeStyle = SKY; g.lineWidth = 2.5; g.stroke();
    pts.forEach(([dx, dy], i) => {
      if (m && i === 2) return; // one star quietly gone
      star(g, x + dx, y + dy, i === 3 ? 9 : 7, i === 3 ? RED : GOLD);
    });
  },
  eclipse(g, x, y, m) {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      line(g, x + Math.cos(a) * 21, y + Math.sin(a) * 21,
        x + Math.cos(a) * 31, y + Math.sin(a) * 31, GOLD, 4);
    }
    circle(g, x, y, 20, NAVY, GOLD);
    if (!m) circle(g, x + 26, y - 24, 4.5, RED); // corona bead
  },
  zodiac(g, x, y, m) {
    circle(g, x, y, 27, CREAM, BRASS);
    circle(g, x, y, 17, null, SKY);
    text(g, m ? "♌" : "♈", x, y + 1, 26, RED);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      circle(g, x + Math.cos(a) * 22, y + Math.sin(a) * 22, 2.2, BRASS);
    }
  },
  armillary(g, x, y, m) {
    circle(g, x, y, 11, SKY, NAVY);
    [0, Math.PI / 3, (2 * Math.PI) / 3].forEach((a, i) => {
      g.save(); g.translate(x, y); g.rotate(a + (m && i === 1 ? 0.5 : 0));
      g.beginPath(); g.ellipse(0, 0, 30, 12, 0, 0, Math.PI * 2);
      g.strokeStyle = i ? BRASS : TEAL; g.lineWidth = 3.5; g.stroke(); g.restore();
    });
    line(g, x, y + 26, x, y + 34, INK, 5);
  },
  lantern(g, x, y, m) {
    g.beginPath(); g.arc(x, y - 30, 8, Math.PI, 0);
    g.strokeStyle = BRASS; g.lineWidth = 4; g.stroke();
    g.fillStyle = NAVY; g.beginPath();
    g.moveTo(x - 20, y - 18); g.lineTo(x + 20, y - 18); g.lineTo(x + 12, y - 30);
    g.lineTo(x - 12, y - 30); g.closePath(); g.fill();
    g.fillStyle = "#ffe9a8"; g.beginPath(); g.roundRect(x - 16, y - 18, 32, 42, 7); g.fill();
    g.strokeStyle = NAVY; g.lineWidth = 3.5; g.stroke();
    const lean = m ? 7 : -7;
    g.beginPath(); g.ellipse(x + lean, y + 4, 7, 14, lean * 0.04, 0, Math.PI * 2);
    g.fillStyle = "#f08c1a"; g.fill();
    line(g, x - 18, y + 27, x + 18, y + 27, BRASS, 6);
  },
  hourglass(g, x, y, m) {
    line(g, x - 18, y - 28, x + 18, y - 28, BRASS, 6);
    line(g, x - 18, y + 28, x + 18, y + 28, BRASS, 6);
    g.beginPath();
    g.moveTo(x - 15, y - 25); g.lineTo(x + 15, y - 25); g.lineTo(x, y);
    g.lineTo(x + 15, y + 25); g.lineTo(x - 15, y + 25); g.closePath();
    g.strokeStyle = SKY; g.lineWidth = 3; g.stroke();
    const top = m ? 6 : 15;
    g.fillStyle = GOLD;
    g.beginPath(); g.moveTo(x - top, y - 23); g.lineTo(x + top, y - 23);
    g.lineTo(x, y - 2); g.closePath(); g.fill();
    g.beginPath(); g.ellipse(x, y + 21, m ? 13 : 7, 5, 0, 0, Math.PI * 2); g.fill();
  },
  compass(g, x, y, m) {
    circle(g, x, y, 27, CREAM, BRASS);
    text(g, "N", x, y - 19, 13, RED);
    const a = m ? 0.8 : -0.35;
    g.save(); g.translate(x, y); g.rotate(a);
    g.beginPath(); g.moveTo(0, -19); g.lineTo(6, 0); g.lineTo(-6, 0);
    g.closePath(); g.fillStyle = RED; g.fill();
    g.beginPath(); g.moveTo(0, 19); g.lineTo(6, 0); g.lineTo(-6, 0);
    g.closePath(); g.fillStyle = NAVY; g.fill(); g.restore();
  },
  meteor(g, x, y, m) {
    const n = m ? 2 : 3;
    for (let i = 0; i < n; i++) {
      const dx = -22 + i * 20, dy = -14 + (i % 2) * 16;
      line(g, x + dx, y + dy, x + dx + 20, y + dy + 14, SKY, 4);
      star(g, x + dx, y + dy, 7, GOLD);
    }
  },
  moons(g, x, y, m) {
    circle(g, x, y, 17, TEAL, NAVY);
    line(g, x - 15, y - 4, x + 15, y - 4, CREAM, 4);
    const n = m ? 3 : 4;
    for (let i = 0; i < n; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.5;
      circle(g, x + Math.cos(a) * 30, y + Math.sin(a) * 24, 6, "#d9d9d9", INK);
    }
  },
  nebula(g, x, y, m) {
    g.fillStyle = "#e6f2f7"; g.beginPath(); g.roundRect(x - 20, y - 28, 40, 56, 10); g.fill();
    g.strokeStyle = SKY; g.lineWidth = 3; g.stroke();
    g.save(); g.translate(x, y); g.scale(m ? -1 : 1, 1);
    g.beginPath(); g.arc(0, 0, 15, 0.3, Math.PI * 1.7);
    g.strokeStyle = "#8e44ad"; g.lineWidth = 6; g.stroke();
    g.beginPath(); g.arc(0, 0, 8, Math.PI, Math.PI * 2.4);
    g.strokeStyle = RED; g.lineWidth = 5; g.stroke(); g.restore();
    star(g, x + 12, y - 18, 6, GOLD);
  },
  rocket(g, x, y, m) {
    g.fillStyle = CREAM; g.beginPath();
    g.moveTo(x, y - 32); g.quadraticCurveTo(x + 15, y - 12, x + 13, y + 14);
    g.lineTo(x - 13, y + 14); g.quadraticCurveTo(x - 15, y - 12, x, y - 32);
    g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
    circle(g, x, y - 8, 7, SKY, NAVY);
    g.fillStyle = m ? TEAL : RED;
    g.beginPath(); g.moveTo(x - 13, y + 4); g.lineTo(x - 24, y + 24); g.lineTo(x - 10, y + 20); g.fill();
    g.beginPath(); g.moveTo(x + 13, y + 4); g.lineTo(x + 24, y + 24); g.lineTo(x + 10, y + 20); g.fill();
    g.beginPath(); g.moveTo(x - 6, y + 16); g.lineTo(x, y + 32); g.lineTo(x + 6, y + 16);
    g.fillStyle = GOLD; g.fill();
  },
  owl(g, x, y, m) {
    g.fillStyle = "#8a5a2b"; g.beginPath(); g.ellipse(x, y + 4, 21, 26, 0, 0, Math.PI * 2); g.fill();
    circle(g, x - 9, y - 8, 9, CREAM); circle(g, x + 9, y - 8, 9, CREAM);
    circle(g, x - 9, y - 8, 4, INK);
    if (m) line(g, x + 3, y - 8, x + 15, y - 8, INK, 5); // the wink
    else circle(g, x + 9, y - 8, 4, INK);
    g.beginPath(); g.moveTo(x - 4, y + 2); g.lineTo(x + 4, y + 2); g.lineTo(x, y + 9);
    g.closePath(); g.fillStyle = GOLD; g.fill();
    line(g, x - 16, y - 22, x - 8, y - 30, "#8a5a2b", 6);
    line(g, x + 16, y - 22, x + 8, y - 30, "#8a5a2b", 6);
  },
  key(g, x, y, m) {
    circle(g, x - 18, y - 12, 13, null, BRASS);
    line(g, x - 9, y - 4, x + 24, y + 24, BRASS, 7);
    const teeth = m ? 2 : 3;
    for (let i = 0; i < teeth; i++)
      line(g, x + 8 + i * 8, y + 10 + i * 8, x + 2 + i * 8, y + 22 + i * 8, BRASS, 6);
  },
  scroll(g, x, y, m) {
    g.fillStyle = CREAM; g.beginPath(); g.roundRect(x - 26, y - 20, 52, 40, 8); g.fill();
    g.strokeStyle = BRASS; g.lineWidth = 3; g.stroke();
    line(g, x - 17, y - 9, x + 17, y - 9, SKY, 3);
    line(g, x - 17, y, x + 10, y, SKY, 3);
    circle(g, x + 14, y + 11, 9, m ? TEAL : RED, BRASS);
    star(g, x + 14, y + 11, 5, CREAM);
  },
  dome(g, x, y, m) {
    g.beginPath(); g.arc(x, y + 16, 30, Math.PI, 0); g.closePath();
    g.fillStyle = SKY; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 3; g.stroke();
    g.fillStyle = m ? GOLD : NAVY;
    g.beginPath(); g.roundRect(x - 6, y - 16, 12, 32, 5); g.fill();
    g.fillStyle = "#b08968"; g.fillRect(x - 32, y + 16, 64, 14);
    circle(g, x - 18, y + 23, 4, GOLD); circle(g, x + 18, y + 23, 4, GOLD);
  },
  clock(g, x, y, m) {
    circle(g, x, y, 27, CREAM, BRASS);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      circle(g, x + Math.cos(a) * 21, y + Math.sin(a) * 21, 2, INK);
    }
    line(g, x, y, x + 12, y - 12, INK, 5);
    const a = m ? 2.2 : 0.7;
    line(g, x, y, x + Math.cos(a) * 19, y + Math.sin(a) * 19, RED, 4);
    circle(g, x, y, 4, BRASS);
  },
};
export function drawObject(g, id, x, y, moved) {
  (PAINTERS[id] || PAINTERS.plaque)(g, x, y, moved);
}
export { NAVY, TEAL, BRASS, RED, CREAM, INK, SKY, GOLD, circle, line, text, star };
