'use strict';
/* Mini game: slice the gummy bears. */

// 1) Gummy bears: slice them
MG.slice = {
  init(G) {
    G.items = [];
    G.parts = [];
    G.trail = [];
    G.spawn = 0.4;
    G.score = 0;
    G.t = G.sn.time;
    G.dn = false;
    G.px = 0;
    G.py = 0;
  },
  down(G, x, y) {
    G.dn = true;
    G.px = x;
    G.py = y;
    G.trail = [{ x, y, a: 0 }];
  },
  move(G, x, y) {
    if (!G.dn) return;
    G.trail.push({ x, y, a: 0 });
    for (const it of G.items) {
      if (it.cut) continue;
      if (segd(G.px, G.py, x, y, it.x, it.y) < it.r + 8) {
        it.cut = 1;
        if (it.bad) {
          G.score = Math.max(0, G.score - 3);
          G.shake = 0.35;
          sfx('bonk');
          G.parts.push({ x: it.x, y: it.y, vx: 0, vy: -40, e: '💥', life: 0.5 });
        } else {
          G.score++;
          sfx('squish');
          const a = Math.atan2(y - G.py, x - G.px);
          for (let i = 0; i < 9; i++) {
            const b = Math.random() * 6.283,
              v = 60 + Math.random() * 190;
            G.parts.push({
              x: it.x,
              y: it.y,
              vx: Math.cos(b) * v,
              vy: Math.sin(b) * v - 60,
              j: 2 + Math.random() * 4,
              col: it.col,
              life: 0.7,
            });
          }
          for (const h of [-1, 1])
            G.parts.push({
              x: it.x,
              y: it.y,
              vx: it.vx * 0.4 + Math.cos(a + 1.57) * h * 150,
              vy: it.vy * 0.3 - 50,
              rot: it.rot,
              vr: h * 3,
              half: h,
              col: it.col,
              life: 1.3,
            });
        }
      }
    }
    G.px = x;
    G.py = y;
  },
  up(G) {
    G.dn = false;
  },
  frame(G, now, dt) {
    if (G.state === 'run') {
      G.t -= dt;
      G.spawn -= dt;
      if (G.spawn <= 0) {
        G.spawn = 0.5 + Math.random() * 0.45;
        for (let n = Math.random() < 0.3 ? 2 : 1; n > 0; n--) {
          const x = 40 + Math.random() * (G.w - 80),
            bad = Math.random() < 0.17;
          G.items.push({
            x,
            y: G.h + 30,
            vx: (G.w / 2 - x) * 0.35 + (Math.random() - 0.5) * 60,
            vy: -Math.sqrt(2 * 900 * G.h * (0.5 + Math.random() * 0.22)),
            r: bad ? 22 : 26,
            bad,
            rot: 0,
            vr: (Math.random() - 0.5) * 4,
            col: Math.floor(Math.random() * 5),
          });
        }
      }
      if (G.score >= G.sn.goal) {
        endGame(true);
      } else if (G.t <= 0) endGame(false);
    }
    for (const it of G.items) {
      it.vy += 900 * dt;
      it.x += it.vx * dt;
      it.y += it.vy * dt;
      it.rot += it.vr * dt;
    }
    G.items = G.items.filter(it => !it.cut && (it.y < G.h + 60 || it.vy < 0));
    for (const q of G.parts) {
      q.vy = (q.vy || 0) + 900 * dt;
      q.x += (q.vx || 0) * dt;
      q.y += q.vy * dt;
      q.rot += (q.vr || 0) * dt;
      q.life -= dt;
    }
    G.parts = G.parts.filter(q => q.life > 0);
    for (const it of G.items) {
      if (it.bad) {
        drawArt(gx, 'broccoli', it.x, it.y, 64, it.rot * 0.5);
      } else bear(gx, it.x, it.y, 1.7, it.col, it.rot);
    }
    for (const q of G.parts) {
      gx.globalAlpha = Math.min(1, q.life);
      if (q.e) {
        gx.font = '40px serif';
        gx.textAlign = 'center';
        gx.fillText(q.e, q.x, q.y);
      } else if (q.j) {
        gx.fillStyle = BEARS[q.col][0];
        gx.beginPath();
        gx.arc(q.x, q.y, q.j, 0, 7);
        gx.fill();
      } else bear(gx, q.x, q.y, 1.7, q.col, q.rot, q.half);
      gx.globalAlpha = 1;
    }
    for (const t of G.trail) t.a += dt;
    G.trail = G.trail.filter(t => t.a < 0.22);
    if (G.trail.length > 1) {
      gx.lineCap = 'round';
      gx.lineJoin = 'round';
      for (let i = 1; i < G.trail.length; i++) {
        const a = G.trail[i - 1],
          b = G.trail[i];
        gx.strokeStyle = 'rgba(255,255,255,' + Math.max(0, 1 - b.a / 0.22) + ')';
        gx.lineWidth = 6 * Math.max(0.2, 1 - b.a / 0.22);
        gx.beginPath();
        gx.moveTo(a.x, a.y);
        gx.lineTo(b.x, b.y);
        gx.stroke();
      }
    }
    kbar(G.score / G.sn.goal);
    khud('🐻 ' + G.score + ' / ' + G.sn.goal, Math.max(0, Math.ceil(G.t)) + 's');
  },
};
