'use strict';
/* Mini game: fly the can through the candy canes. */

// 2) Coca-Cola: flappy can, powered by its own fizz
MG.fly = {
  init(G) {
    G.score = 0;
    G.y = (G.h / MG.fly.zoom()) * 0.42;
    G.vy = 0;
    G.go = false;
    G.dead = 0;
    G.ease = Math.max(0, Math.min(3, (S.flyMiss || 0) - 2)); // 0 = normal, 3 = easiest
    G.gates = [];
    G.fizz = [];
    G.pud = [];
    G.dist = 0;
    G.msg = '';
    G.jet = 0;
    G.an = 0.1;
  },
  key(G) {
    MG.fly.down(G);
  },
  down(G) {
    if (G.dead) return;
    G.go = true;
    G.vy = -365;
    G.jet = 0.26;
    sfx('bubble');
  },
  // liquid drops fall and splat, gas puffs grow and fade. "a" is the direction they shoot out
  spray(G, x, y, a, n, pw) {
    for (let i = 0; i < n && G.fizz.length < 260; i++) {
      const b = a + (Math.random() - 0.5) * 0.5,
        v = pw * (0.6 + Math.random() * 0.7);
      G.fizz.push({
        x,
        y,
        vx: Math.cos(b) * v,
        vy: Math.sin(b) * v,
        l: 1.1,
        r: 2 + Math.random() * 2.8,
        q: Math.random() < 0.3 ? 1 : 0,
      });
    }
    for (let i = 0; i < n * 0.6 && G.fizz.length < 140; i++) {
      const b = a + (Math.random() - 0.5) * 1.2,
        v = pw * (0.25 + Math.random() * 0.35);
      G.fizz.push({
        x,
        y,
        vx: Math.cos(b) * v,
        vy: Math.sin(b) * v,
        l: 0.8,
        r: 5 + Math.random() * 5,
        gas: 1,
      });
    }
  },
  cane(x, y0, y1, up) {
    const c = gx,
      w = 46;
    c.save();
    c.beginPath();
    c.rect(x - w / 2, y0, w, y1 - y0);
    c.clip();
    c.fillStyle = '#fff';
    c.fillRect(x - w / 2, y0, w, y1 - y0);
    c.strokeStyle = '#d8323c';
    c.lineWidth = 13;
    const o = up ? y1 : y0;
    for (let y = o - Math.ceil((o - y0) / 34 + 2) * 34; y < y1 + 60; y += 34) {
      c.beginPath();
      c.moveTo(x - w / 2 - 6, y + 20);
      c.lineTo(x + w / 2 + 6, y - 12);
      c.stroke();
    }
    const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, '#00000038');
    g.addColorStop(0.3, '#ffffff30');
    g.addColorStop(1, '#00000048');
    c.fillStyle = g;
    c.fillRect(x - w / 2, y0, w, y1 - y0);
    c.restore();
    const ey = up ? y1 - 18 : y0;
    c.fillStyle = '#2e8b57';
    rrc(c, x - w / 2 - 6, ey, w + 12, 18, 7);
    c.fill();
    c.fillStyle = '#ffd24a';
    c.beginPath();
    c.arc(x, ey + 9, 5, 0, 7);
    c.fill();
  },
  can(x, y, a, j) {
    const c = gx;
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(1 - j * 0.12, 1 + j * 0.16);
    c.fillStyle = '#fff';
    c.save();
    c.translate(-14, -2);
    c.rotate(-0.5 + Math.sin(performance.now() / (j > 0 ? 35 : 80)) * 0.6);
    c.beginPath();
    c.moveTo(3, -4);
    c.bezierCurveTo(-8, -15, -22, -11, -21, -3);
    c.quadraticCurveTo(-23, 2, -16, 3);
    c.quadraticCurveTo(-15, 8, -8, 6);
    c.quadraticCurveTo(-2, 8, 3, 3);
    c.closePath();
    c.fill();
    c.strokeStyle = '#7f95c4';
    c.lineWidth = 1.8;
    c.lineJoin = 'round';
    c.stroke();
    c.restore();
    drawArt(c, j > 0 ? 'canO' : 'can', 0, 0, 58);
    c.restore();
  },
  /** How much the camera is zoomed in. Big screens would show too many gates at once. */
  zoom: () => Math.max(1, Math.min(gc.clientWidth / 440, gc.clientHeight / 480)),
  frame(G, now, dt) {
    // the game is drawn in its own units, k pixels each
    const k = MG.fly.zoom(),
      pxW = G.w,
      pxH = G.h;
    G.w /= k;
    G.h /= k;
    gx.save();
    gx.scale(k, k);
    MG.fly.world(G, now, dt, 118 / k);
    gx.restore();
    G.w = pxW;
    G.h = pxH;
    kbar(G.score / G.sn.goal);
    khud('🥤 ' + G.score + ' / ' + G.sn.goal, '');
  },
  world(G, now, dt, top) {
    const gy = G.h - 56,
      x = G.w * 0.3,
      sp = (190 + G.score * 5) * (1 - G.ease * 0.12),
      gap0 = Math.min(G.h * 0.36, 222 - G.score * 4),
      gap = Math.max(gap0, Math.min(gap0 + G.ease * 22, gy - top - 90));
    if (G.state === 'run' && G.go && !G.dead) {
      G.vy = Math.min(620, G.vy + 1150 * dt);
      G.y += G.vy * dt;
      if (G.y < top + 22) {
        G.y = top + 22;
        G.vy = Math.max(0, G.vy);
      }
      G.dist += sp * dt;
      if (!G.gates.length || G.gates[G.gates.length - 1].x < G.w + 30 - 265) {
        const last = G.gates.length ? G.gates[G.gates.length - 1].c : G.h * 0.45,
          lo = top + gap / 2 + 34,
          hi = gy - gap / 2 - 34;
        G.gates.push({
          x: G.w + 40,
          c: Math.max(lo, Math.min(hi, last + (Math.random() - 0.5) * (300 - G.ease * 50))),
          g: gap,
        });
      }
      for (const q of G.gates) {
        q.x -= sp * dt;
        if (!q.ok && q.x < x - 23) {
          q.ok = 1;
          G.score++;
          sfx('coin');
        }
        if (Math.abs(q.x - x) < 23 + 13 && (G.y - 19 < q.c - q.g / 2 || G.y + 19 > q.c + q.g / 2))
          G.dead = 0.7;
      }
      G.gates = G.gates.filter(q => q.x > -50);
      if (G.y > gy - 20) G.dead = 0.7;
      if (G.dead) {
        G.shake = 0.3;
        G.vy = -240;
        sfx('spill');
        for (let k = 0; k < 6; k++) MG.fly.spray(G, x, G.y, k * 1.047, 5, 280);
        G.msg = 'You passed ' + G.score + ' of ' + G.sn.goal + ' gates.';
      } else if (G.score >= G.sn.goal) {
        S.flyMiss = 0;
        endGame(true);
      }
    } else if (G.dead && G.state === 'run') {
      G.vy += 1150 * dt;
      G.y = Math.min(gy - 14, G.y + G.vy * dt);
      MG.fly.spray(G, x, G.y, now / 60, 1, 240);
      G.dead -= dt;
      if (G.dead <= 0) {
        S.flyMiss = (S.flyMiss || 0) + 1;
        save();
        if (S.flyMiss > 2 && S.flyMiss < 6) G.msg += ' The next try is a bit easier.';
        endGame(false);
      }
    }
    const mv = G.state === 'run' && G.go && !G.dead ? sp : 0,
      ta = G.dead ? G.an + dt * 11 : G.go ? Math.max(-0.3, Math.min(0.75, G.vy / 700)) + 0.32 : 0.3;
    G.an = G.dead ? ta : G.an + (ta - G.an) * Math.min(1, dt * 14);
    if (G.jet > 0 && !G.dead && G.state === 'run') {
      G.jet -= dt;
      const A = G.an + Math.PI / 2;
      MG.fly.spray(
        G,
        x + Math.cos(A) * 26,
        G.y + Math.sin(A) * 26,
        A,
        Math.random() < dt * 95 ? 1 : Math.random() < 0.5 ? 1 : 0,
        400,
      );
    }
    gx.fillStyle = '#33508f';
    for (let i = -1; i < G.w / 220 + 1; i++) {
      const hx = i * 220 - ((G.dist * 0.25) % 220);
      gx.beginPath();
      gx.ellipse(hx + 110, gy + 16, 150, 74, 0, Math.PI, 0);
      gx.fill();
    }
    gx.fillStyle = '#2f6d52';
    for (let i = -1; i < G.w / 74 + 1; i++) {
      const tx = i * 74 - ((G.dist * 0.5) % 74);
      gx.beginPath();
      gx.moveTo(tx, gy);
      gx.lineTo(tx + 17, gy - 46);
      gx.lineTo(tx + 34, gy);
      gx.fill();
    }
    for (const q of G.gates) {
      MG.fly.cane(q.x, top, q.c - q.g / 2, true);
      MG.fly.cane(q.x, q.c + q.g / 2, gy + 4, false);
    }
    gx.fillStyle = '#eaf2ff';
    gx.fillRect(-10, gy, G.w + 20, G.h);
    gx.fillStyle = '#c9d8f0';
    for (let i = -1; i < G.w / 60 + 1; i++) gx.fillRect(i * 60 - (G.dist % 60), gy + 14, 26, 4);
    for (const q of G.pud) {
      q.x -= mv * dt;
      q.l -= dt * 0.25;
      gx.globalAlpha = Math.max(0, Math.min(0.6, q.l));
      gx.fillStyle = '#8a4a2a';
      gx.beginPath();
      gx.ellipse(q.x, gy + 3, q.r * 1.8, q.r * 0.5, 0, 0, 7);
      gx.fill();
    }
    G.pud = G.pud.filter(q => q.l > 0 && q.x > -20);
    for (const f of G.fizz)
      if (f.gas) {
        f.l -= dt * 1.1;
        f.vx *= 1 - dt * 3;
        f.vy = f.vy * (1 - dt * 3) - 30 * dt;
        f.x += (f.vx - mv) * dt;
        f.y += f.vy * dt;
        f.r += dt * 26;
        gx.globalAlpha = Math.max(0, f.l) * 0.3;
        gx.fillStyle = '#fff';
        gx.beginPath();
        gx.arc(f.x, f.y, f.r, 0, 7);
        gx.fill();
      }
    for (const f of G.fizz)
      if (!f.gas) {
        f.l -= dt * 0.8;
        f.vy += 900 * dt;
        f.x += (f.vx - mv * 0.6) * dt;
        f.y += f.vy * dt;
        if (f.y > gy) {
          f.l = 0;
          if (G.pud.length < 60) G.pud.push({ x: f.x, r: f.r, l: 0.9 });
        }
        gx.globalAlpha = Math.max(0, Math.min(1, f.l * 2));
        gx.fillStyle = f.q ? '#f3d3ad' : '#6b2d14';
        const v = Math.hypot(f.vx, f.vy) || 1,
          e = Math.min(1.9, 1 + v / 500);
        gx.beginPath();
        gx.ellipse(f.x, f.y, f.r * e, f.r / Math.sqrt(e), Math.atan2(f.vy, f.vx), 0, 7);
        gx.fill();
        if (!f.q) {
          gx.fillStyle = '#ffffff55';
          gx.beginPath();
          gx.arc(f.x - f.r * 0.3, f.y - f.r * 0.3, f.r * 0.28, 0, 7);
          gx.fill();
        }
      }
    gx.globalAlpha = 1;
    G.fizz = G.fizz.filter(f => f.l > 0 && f.y < G.h + 20);
    MG.fly.can(x, G.y + (G.go ? 0 : Math.sin(now / 260) * 7), G.an, Math.max(0, G.jet / 0.26));
    if (!G.go && G.state === 'run') {
      gx.fillStyle = '#fff';
      gx.textAlign = 'center';
      gx.font = '600 20px system-ui,sans-serif';
      gx.fillText('Tap to jump 👆', G.w / 2, G.h * 0.6);
    }
  },
};
