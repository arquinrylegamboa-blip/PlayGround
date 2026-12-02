/* ============================================================
   MOONFIELD — farm by sun, defend by moon
   A self-contained canvas game. No external assets.
   ============================================================ */
(() => {
  'use strict';

  // ---------- tiny utilities ----------
  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);
  const $ = id => document.getElementById(id);

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function ell(c, x, y, rx, ry, rot = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rot, 0, TAU);
  }

  function shadowEllipse(c, x, y, rx, ry, alpha = 0.25) {
    c.save();
    c.globalAlpha = alpha;
    c.fillStyle = '#14200f';
    ell(c, x, y, rx, ry);
    c.fill();
    c.restore();
  }

  function pointSegDist(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay;
    const l2 = dx * dx + dy * dy;
    if (!l2) return dist(px, py, ax, ay);
    let t = ((px - ax) * dx + (py - ay) * dy) / l2;
    t = clamp(t, 0, 1);
    return dist(px, py, ax + t * dx, ay + t * dy);
  }

  function polyDist(px, py, pts) {
    let d = Infinity;
    for (let i = 0; i < pts.length - 1; i++) {
      d = Math.min(d, pointSegDist(px, py, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]));
    }
    return d;
  }

  // ---------- audio ----------
  const Sound = {
    ctx: null,
    muted: false,
    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        return;
      }
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      } catch (e) { /* audio is a nice-to-have */ }
    },
    tone(freq, dur = 0.1, type = 'sine', vol = 0.035, slide = 0, delay = 0) {
      if (this.muted || !this.ctx) return;
      const t0 = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t0 + dur);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(t0); osc.stop(t0 + dur + 0.03);
    },
    click() { this.tone(520, 0.045, 'triangle', 0.02); },
    plant() { this.tone(340, 0.09, 'triangle', 0.035, 60); this.tone(510, 0.11, 'sine', 0.025, 40, 0.06); },
    harvest() { [523, 659, 784].forEach((f, i) => this.tone(f, 0.13, 'triangle', 0.03, 0, i * 0.055)); },
    coin() { this.tone(880, 0.07, 'sine', 0.022, 120); this.tone(1175, 0.09, 'sine', 0.018, 80, 0.05); },
    build() { this.tone(180, 0.12, 'square', 0.028, -40); this.tone(420, 0.16, 'triangle', 0.028, 80, 0.06); },
    hit() { this.tone(150, 0.07, 'square', 0.02, -50); },
    shoot() { this.tone(700, 0.045, 'triangle', 0.014, -200); },
    error() { this.tone(190, 0.12, 'sawtooth', 0.018, -40); },
    night() { this.tone(196, 0.5, 'sine', 0.03, -35); this.tone(146, 0.8, 'sine', 0.025, -20, 0.2); },
    wave() { this.tone(262, 0.22, 'sawtooth', 0.018, -30); this.tone(196, 0.32, 'sine', 0.025, -20, 0.1); },
    burst() { this.tone(523, 0.35, 'sine', 0.045, -300); this.tone(784, 0.28, 'triangle', 0.03, -400, 0.03); },
    hurt() { this.tone(92, 0.28, 'sawtooth', 0.035, -30); },
    dawn() { [392, 523, 659, 784].forEach((f, i) => this.tone(f, 0.5, 'sine', 0.025, 0, i * 0.12)); },
    victory() { [392, 523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.7, 'triangle', 0.035, 0, i * 0.16)); },
    lose() { [330, 262, 220, 165].forEach((f, i) => this.tone(f, 0.5, 'sine', 0.03, -20, i * 0.17)); }
  };

  // ---------- world constants ----------
  const W = 1280, H = 720;
  const DAY_LENGTH = 60;
  const MAX_NIGHTS = 4;
  const START_COINS = 32;
  const START_HP = 12;
  const HOUSE = { x: 795, y: 174, w: 240, h: 198, doorX: 916, doorY: 386 };
  const PLAYER_START = { x: 500, y: 500 };
  const FIELD = { x: 112, y: 150, cols: 4, rows: 3, cw: 89, ch: 72 };
  const POND = { x: 1138, y: 620, rx: 104, ry: 60 };
  const WAVES_BY_NIGHT = [2, 3, 3, 4];

  const PATHS = [
    [[-40, 470], [250, 462], [520, 442], [760, 412], [916, 386]],
    [[700, -40], [700, 140], [748, 260], [788, 340], [850, 380], [916, 386]],
    [[1320, 300], [1108, 318], [1006, 354], [940, 382], [916, 386]],
    [[430, 760], [525, 620], [670, 532], [812, 454], [916, 386]]
  ];

  const SPAWN_PATHS = {
    west: PATHS[0],
    north: PATHS[1],
    east: PATHS[2],
    south: PATHS[3]
  };

  const PAD_SPOTS = [
    { x: 560, y: 198 }, { x: 590, y: 392 }, { x: 350, y: 592 },
    { x: 1088, y: 474 }, { x: 1094, y: 152 }, { x: 760, y: 632 }
  ];

  const CROPS = {
    turnip: { name: 'Turnip', cost: 5, value: 12, grow: 18, tone: '#e9d8b7', leaf: '#5f9c4a' },
    pumpkin: { name: 'Pumpkin', cost: 12, value: 30, grow: 30, tone: '#e8832d', leaf: '#4f8739' },
    moonberry: { name: 'Moonberry', cost: 22, value: 60, grow: 44, tone: '#7ce1de', leaf: '#3f7f67' }
  };

  const TOWERS = {
    scarecrow: { name: 'Scarecrow', cost: 22, dmg: 8, rate: 0.62, range: 192, color: '#f0c05a', kind: 'shot' },
    sunflower: { name: 'Sunflower', cost: 44, dmg: 30, rate: 1.45, range: 248, color: '#ffd45c', kind: 'beam' },
    frost: { name: 'Frostcap', cost: 32, dmg: 4, rate: 0.45, range: 158, color: '#9fe5f2', kind: 'aura' }
  };

  const ENEMY_TYPES = {
    slime: { hp: 24, speed: 38, reward: 4, damage: 1, radius: 15, color: '#58bf91' },
    bat: { hp: 17, speed: 73, reward: 5, damage: 1, radius: 11, color: '#8c79d6' },
    brute: { hp: 82, speed: 27, reward: 11, damage: 2, radius: 21, color: '#b8664d' },
    boss: { hp: 500, speed: 20, reward: 90, damage: 4, radius: 34, color: '#38294f' }
  };

  const toolOrder = ['turnip', 'pumpkin', 'moonberry', 'scarecrow', 'sunflower', 'frost'];

  // ---------- canvas ----------
  const canvas = $('game');
  const ctx = canvas.getContext('2d', { alpha: false });
  let cw = 1280, ch = 720, dpr = 1;
  let camera = { x: 0, y: 0, zoom: 1 };
  let bgCanvas = null;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    cw = Math.max(1, rect.width);
    ch = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    buildBackground();
  }

  function computeCamera() {
    const mobile = cw < 900 || cw / ch < 1.22;
    if (!mobile) {
      camera.zoom = Math.min(cw / W, ch / H);
      camera.x = (W - cw / camera.zoom) / 2;
      camera.y = (H - ch / camera.zoom) / 2;
    } else {
      camera.zoom = Math.max(cw / 720, ch / H);
      const viewW = cw / camera.zoom;
      const viewH = ch / camera.zoom;
      const p = state.player;
      let tx = p.x - viewW / 2;
      let ty = p.y - viewH / 2;
      if (viewW >= W) tx = (W - viewW) / 2; else tx = clamp(tx, 0, W - viewW);
      if (viewH >= H) ty = (H - viewH) / 2; else ty = clamp(ty, 0, H - viewH);
      camera.x = tx;
      camera.y = ty;
    }
  }

  function screenToWorld(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    return {
      x: (clientX - r.left) / camera.zoom + camera.x,
      y: (clientY - r.top) / camera.zoom + camera.y
    };
  }

  // ---------- background painting ----------
  function buildBackground() {
    bgCanvas = document.createElement('canvas');
    bgCanvas.width = W; bgCanvas.height = H;
    const c = bgCanvas.getContext('2d');
    const rng = mulberry32(91827);

    // grass base
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#80ad55');
    g.addColorStop(0.55, '#6fa24b');
    g.addColorStop(1, '#5f9143');
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);

    // broad colour patches
    for (let i = 0; i < 80; i++) {
      const x = rng() * W, y = rng() * H, r = 40 + rng() * 150;
      const grad = c.createRadialGradient(x, y, 0, x, y, r);
      const light = rng() > 0.45;
      grad.addColorStop(0, light ? 'rgba(156,190,96,.13)' : 'rgba(59,109,55,.11)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = grad;
      c.fillRect(x - r, y - r, r * 2, r * 2);
    }

    // grass blades and speckles
    for (let i = 0; i < 4200; i++) {
      const x = rng() * W, y = rng() * H;
      const v = rng();
      c.strokeStyle = v > 0.7 ? 'rgba(179,207,112,.38)' : v > 0.3 ? 'rgba(64,116,53,.36)' : 'rgba(101,147,66,.4)';
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + (rng() - 0.5) * 3, y - 2 - rng() * 4);
      c.stroke();
    }

    // little stones
    for (let i = 0; i < 35; i++) {
      const x = rng() * W, y = rng() * H;
      if (polyDist(x, y, PATHS[0]) < 55 || polyDist(x, y, PATHS[3]) < 50) continue;
      c.fillStyle = 'rgba(72,92,61,.3)';
      ell(c, x, y, 2 + rng() * 3, 1 + rng() * 2, rng() * 3);
      c.fill();
    }

    // flowers
    const flowerColors = ['#f5e6b5', '#f1c7d8', '#e9f0ff', '#f4d061', '#d6c4f2'];
    for (let i = 0; i < 140; i++) {
      const x = 35 + rng() * (W - 70), y = 35 + rng() * (H - 70);
      if (x > FIELD.x - 24 && x < FIELD.x + 410 && y > FIELD.y - 24 && y < FIELD.y + 270) continue;
      if (x > HOUSE.x - 30 && x < HOUSE.x + HOUSE.w + 30 && y > HOUSE.y - 40 && y < HOUSE.y + HOUSE.h + 20) continue;
      if (dist(x, y, POND.x, POND.y) < POND.rx + 20) continue;
      if (PATHS.some(p => polyDist(x, y, p) < 42)) continue;
      const col = pick(flowerColors);
      c.fillStyle = col;
      const s = 1.4 + rng() * 1.4;
      for (let k = 0; k < 4; k++) {
        const a = k * TAU / 4 + rng() * 0.3;
        c.beginPath();
        c.arc(x + Math.cos(a) * s, y + Math.sin(a) * s * 0.7, s * 0.85, 0, TAU);
        c.fill();
      }
      c.fillStyle = '#d9a83e';
      c.beginPath(); c.arc(x, y, s * 0.7, 0, TAU); c.fill();
    }

    drawPond(c, rng);

    // paths
    PATHS.forEach((p, i) => drawPath(c, p, i === 3 ? 0.82 : 1, rng));

    // field bed
    c.save();
    rr(c, FIELD.x - 6, FIELD.y - 6, 382, 242, 18);
    c.fillStyle = '#62432b'; c.fill();
    c.strokeStyle = 'rgba(49,30,17,.55)'; c.lineWidth = 3; c.stroke();
    const soilGrad = c.createLinearGradient(0, FIELD.y, 0, FIELD.y + 235);
    soilGrad.addColorStop(0, '#805636');
    soilGrad.addColorStop(1, '#654229');
    rr(c, FIELD.x, FIELD.y, 370, 230, 14);
    c.fillStyle = soilGrad; c.fill();
    for (let i = 0; i < 90; i++) {
      const x = FIELD.x + 8 + rng() * 354, y = FIELD.y + 8 + rng() * 214;
      c.fillStyle = rng() > .5 ? 'rgba(156,108,68,.35)' : 'rgba(61,39,23,.32)';
      ell(c, x, y, 1 + rng() * 2.2, 1 + rng() * 1.3, rng() * 2);
      c.fill();
    }
    c.restore();

    drawFence(c);
    drawTreeBorder(c, rng);

    // foreground-ish grass tufts at very edge
    for (let i = 0; i < 80; i++) {
      const x = rng() * W;
      const y = rng() > .5 ? 4 + rng() * 16 : H - 4 - rng() * 14;
      c.strokeStyle = 'rgba(43,88,44,.55)';
      c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rng() - .5) * 6, y - 8 - rng() * 8); c.stroke();
    }
  }

  function drawPath(c, pts, scale, rng) {
    const widths = [72 * scale, 60 * scale, 48 * scale];
    const colors = ['rgba(83,60,37,.35)', '#9e7047', '#bd8d59'];
    c.save();
    c.lineJoin = 'round'; c.lineCap = 'round';
    widths.forEach((w, i) => {
      c.strokeStyle = colors[i];
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(pts[0][0], pts[0][1]);
      for (let k = 1; k < pts.length - 1; k++) {
        const xc = (pts[k][0] + pts[k + 1][0]) / 2;
        const yc = (pts[k][1] + pts[k + 1][1]) / 2;
        c.quadraticCurveTo(pts[k][0], pts[k][1], xc, yc);
      }
      c.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
      c.stroke();
    });
    // lighter worn centre
    c.strokeStyle = 'rgba(220,174,113,.2)';
    c.lineWidth = 18 * scale;
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let k = 1; k < pts.length; k++) c.lineTo(pts[k][0], pts[k][1]);
    c.stroke();

    // pebbles
    for (let i = 0; i < 70 * scale; i++) {
      const seg = Math.floor(rng() * (pts.length - 1));
      const t = rng();
      const x = lerp(pts[seg][0], pts[seg + 1][0], t) + (rng() - .5) * 38 * scale;
      const y = lerp(pts[seg][1], pts[seg + 1][1], t) + (rng() - .5) * 30 * scale;
      c.fillStyle = rng() > .5 ? 'rgba(96,69,44,.36)' : 'rgba(213,174,121,.28)';
      ell(c, x, y, 1 + rng() * 2.6, 1 + rng() * 1.5, rng() * 3);
      c.fill();
    }
    c.restore();
  }

  function drawFence(c) {
    const x = 94, y = 130, w = 400, h = 260;
    c.save();
    c.lineCap = 'round';
    // soft shadow
    c.strokeStyle = 'rgba(35,44,25,.2)';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(x + 4, y + 8); c.lineTo(x + w + 4, y + 8);
    c.moveTo(x + 4, y + 8); c.lineTo(x + 4, y + h + 8);
    c.moveTo(x + w + 4, y + 8); c.lineTo(x + w + 4, y + h + 8);
    c.stroke();

    const drawRail = (x1, y1, x2, y2) => {
      c.strokeStyle = '#7d5733'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      c.strokeStyle = '#b88b57'; c.lineWidth = 3.5;
      c.beginPath(); c.moveTo(x1, y1 - 1.5); c.lineTo(x2, y2 - 1.5); c.stroke();
    };
    drawRail(x, y + 15, x + w, y + 15);
    drawRail(x, y + 34, x + w, y + 34);
    drawRail(x, y + h - 30, x + w, y + h - 30);
    drawRail(x, y + h - 12, x + w, y + h - 12);
    drawRail(x + 10, y, x + 10, y + h);
    drawRail(x + w - 10, y, x + w - 10, y + h);

    const post = (px, py) => {
      c.fillStyle = '#5b3c24';
      rr(c, px - 4, py - 12, 8, 25, 2); c.fill();
      c.fillStyle = '#a4774b';
      rr(c, px - 2.5, py - 10, 4.5, 20, 1.5); c.fill();
      c.fillStyle = '#c29864';
      ell(c, px, py - 11, 4, 2.4); c.fill();
    };
    for (let i = 0; i <= 11; i++) post(x + i * (w / 11), y + 24);
    for (let i = 0; i <= 7; i++) { post(x, y + 24 + i * ((h - 34) / 7)); post(x + w, y + 24 + i * ((h - 34) / 7)); }
    // little gate at bottom
    c.fillStyle = 'rgba(63,43,25,.32)';
    rr(c, x + 150, y + h - 36, 72, 26, 4); c.fill();
    c.restore();
  }

  function drawPond(c, rng) {
    c.save();
    c.fillStyle = 'rgba(35,60,44,.22)';
    ell(c, POND.x + 4, POND.y + 8, POND.rx + 8, POND.ry + 7); c.fill();
    c.fillStyle = '#b5a06b';
    ell(c, POND.x, POND.y, POND.rx + 8, POND.ry + 7); c.fill();
    c.fillStyle = '#8a7d55';
    ell(c, POND.x, POND.y, POND.rx + 3, POND.ry + 2); c.fill();
    const wg = c.createRadialGradient(POND.x - 20, POND.y - 20, 8, POND.x, POND.y, POND.rx);
    wg.addColorStop(0, '#6bb2b1');
    wg.addColorStop(.55, '#3c818d');
    wg.addColorStop(1, '#255c6d');
    c.fillStyle = wg;
    ell(c, POND.x, POND.y, POND.rx, POND.ry); c.fill();
    c.strokeStyle = 'rgba(190,231,220,.3)'; c.lineWidth = 1.5;
    for (let i = 0; i < 5; i++) {
      c.beginPath();
      c.ellipse(POND.x - 25 + rng() * 50, POND.y - 20 + rng() * 40, 10 + rng() * 18, 3 + rng() * 4, rng() * .4, 0, TAU);
      c.stroke();
    }
    for (let i = 0; i < 4; i++) {
      const a = rng() * TAU, r = rng() * .7;
      const x = POND.x + Math.cos(a) * POND.rx * r;
      const y = POND.y + Math.sin(a) * POND.ry * r;
      c.fillStyle = '#4c8a51';
      ell(c, x, y, 10, 6, rng() * 2); c.fill();
      c.fillStyle = 'rgba(173,221,142,.65)';
      ell(c, x - 2, y - 1, 3.5, 2); c.fill();
    }
    // reeds
    c.strokeStyle = '#5b8244'; c.lineWidth = 1.4;
    for (let i = 0; i < 12; i++) {
      const x = POND.x - POND.rx + rng() * 30;
      const y = POND.y + (rng() - .5) * POND.ry;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 5, y - 14, x + 2, y - 24); c.stroke();
    }
    c.restore();
  }

  function drawTreeBorder(c, rng) {
    const trees = [];
    for (let x = -20; x < W + 30; x += 44 + rng() * 30) trees.push({ x, y: 6 + rng() * 28, s: .75 + rng() * .55 });
    for (let x = -10; x < W + 30; x += 55 + rng() * 34) trees.push({ x, y: H - 2 + rng() * 16, s: .7 + rng() * .45 });
    for (let y = 60; y < H - 40; y += 52 + rng() * 30) trees.push({ x: -8 + rng() * 20, y, s: .65 + rng() * .4 });
    for (let y = 40; y < H - 30; y += 50 + rng() * 28) trees.push({ x: W - 8 + rng() * 16, y, s: .65 + rng() * .4 });
    // feature trees
    trees.push({ x: 46, y: 590, s: 1.45 }, { x: 1240, y: 110, s: 1.35 }, { x: 1200, y: 640, s: 1.2 });
    trees.sort((a, b) => a.y - b.y);
    trees.forEach(t => drawTree(c, t.x, t.y, t.s, rng));
  }

  function drawTree(c, x, y, s, rng) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.globalAlpha = .22;
    c.fillStyle = '#102010';
    ell(c, 5, 14, 30, 11); c.fill();
    c.globalAlpha = 1;
    c.fillStyle = '#674429';
    rr(c, -5, -4, 10, 26, 3); c.fill();
    c.fillStyle = '#855b35';
    rr(c, -2, -2, 4, 22, 2); c.fill();
    const blobs = [
      [-18, -24, 24], [14, -27, 22], [0, -43, 26], [-5, -20, 26], [23, -13, 18], [-27, -9, 17]
    ];
    blobs.forEach((b, i) => {
      const g = c.createRadialGradient(b[0] - 6, b[1] - 8, 2, b[0], b[1], b[2]);
      g.addColorStop(0, i % 2 ? '#5c994e' : '#4f8b45');
      g.addColorStop(.7, i % 2 ? '#38733a' : '#316834');
      g.addColorStop(1, '#28562d');
      c.fillStyle = g;
      c.beginPath(); c.arc(b[0], b[1], b[2], 0, TAU); c.fill();
    });
    c.globalAlpha = .35;
    c.fillStyle = '#a6cc72';
    ell(c, -9, -46, 10, 5); c.fill();
    c.globalAlpha = 1;
    // tiny fruit
    if (rng() > .55) {
      c.fillStyle = '#e7ad4e';
      c.beginPath(); c.arc(9 + rng() * 8, -34 + rng() * 8, 2.2, 0, TAU); c.fill();
    }
    c.restore();
  }

  // ---------- state ----------
  let state;
  let lastHud = 0;
  let bannerTimer = null;
  let toastTimer = null;
  let endTimer = null;

  function createPlots() {
    const plots = [];
    for (let row = 0; row < FIELD.rows; row++) {
      for (let col = 0; col < FIELD.cols; col++) {
        plots.push({
          col, row,
          x: FIELD.x + 4 + col * FIELD.cw,
          y: FIELD.y + 4 + row * FIELD.ch,
          w: 81, h: 64,
          crop: null,
          growth: 0,
          tended: false,
          sway: Math.random() * TAU
        });
      }
    }
    return plots;
  }

  function createState(mode = 'menu') {
    return {
      mode,
      phase: 'day',
      day: 1,
      coins: START_COINS,
      houseHp: START_HP,
      maxHouseHp: START_HP,
      timeLeft: DAY_LENGTH,
      selected: 'turnip',
      plots: createPlots(),
      pads: PAD_SPOTS.map((p, i) => ({ ...p, id: i, tower: null, glow: 0 })),
      player: {
        x: PLAYER_START.x, y: PLAYER_START.y, facing: 1, moving: false,
        walk: 0, shootCd: 0, flash: 0
      },
      enemies: [],
      projectiles: [],
      beams: [],
      rings: [],
      particles: [],
      floaters: [],
      chickens: [
        { x: 748, y: 434, dir: 1, phase: 0.2, speed: 9 },
        { x: 986, y: 446, dir: -1, phase: 2.4, speed: 7 }
      ],
      fireflies: Array.from({ length: 28 }, () => ({
        x: rand(40, 1240), y: rand(80, 680), phase: rand(0, TAU), speed: rand(.2, .7), r: rand(.8, 1.8)
      })),
      butterflies: Array.from({ length: 9 }, () => ({
        x: rand(60, 1220), y: rand(90, 660), phase: rand(0, TAU), speed: rand(.3, .8), color: pick(['#fff3c4', '#f5c96a', '#f7e7f0'])
      })),
      waveIndex: 0,
      totalWaves: WAVES_BY_NIGHT[0],
      waveState: 'idle',
      waveTimer: 0,
      waveElapsed: 0,
      spawnQueue: [],
      focus: null,
      moonCd: 0,
      shake: 0,
      flash: 0,
      redFlash: 0,
      victoryPending: false,
      duskWarned: false,
      stats: { crops: 0, kills: 0, coins: 0, nights: 0 },
      hover: { plot: null, pad: null, enemy: null },
      mouse: { x: -100, y: -100, active: false },
      time: 0,
      gameOverShown: false
    };
  }

  // ---------- UI helpers ----------
  function showBanner(title, sub = '', hold = 2.2) {
    const el = $('canvas-banner');
    $('banner-title').textContent = title;
    $('banner-sub').textContent = sub;
    el.classList.add('show');
    if (bannerTimer) clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => el.classList.remove('show'), hold * 1000);
  }

  function showToast(text, hold = 2600) {
    const el = $('toast');
    el.textContent = text;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), hold);
  }

  function hideScreens() {
    $('start-screen').classList.add('hidden');
    $('pause-screen').classList.add('hidden');
    $('end-screen').classList.add('hidden');
  }

  function updateHud(force = false) {
    const now = performance.now();
    if (!force && now - lastHud < 90) return;
    lastHud = now;
    const day = state.phase === 'day';
    const dawn = state.phase === 'dawn';
    document.body.classList.toggle('night', !day);
    document.body.classList.toggle('day', day);
    $('phase-icon').textContent = day ? '☀' : dawn ? '✦' : '☾';
    $('day-label').textContent = `Day ${state.day}`;
    let phaseLabel = 'Morning';
    if (!day) phaseLabel = dawn ? 'Dawn' : 'Night';
    else if (state.timeLeft < 12) phaseLabel = 'Dusk';
    else if (state.timeLeft < 34) phaseLabel = 'Afternoon';
    $('phase-label').textContent = phaseLabel;
    $('coin-value').textContent = state.coins;
    $('hp-value').textContent = state.houseHp;
    $('wave-pill').classList.toggle('hidden', day || dawn);

    let progress, timeText;
    if (day) {
      progress = clamp(state.timeLeft / DAY_LENGTH, 0, 1);
      timeText = Math.ceil(state.timeLeft) + 's';
    } else if (dawn) {
      progress = 1;
      timeText = '☀';
    } else {
      progress = clamp((state.waveIndex + (state.waveState === 'cleared' ? 1 : 0)) / Math.max(1, state.totalWaves), 0, 1);
      timeText = `${state.waveIndex + 1}/${state.totalWaves}`;
      $('wave-label').textContent = cw < 620
        ? `${state.waveIndex + 1}/${state.totalWaves}`
        : `Wave ${state.waveIndex + 1} / ${state.totalWaves}`;
    }
    $('day-progress').style.width = (progress * 100).toFixed(1) + '%';
    $('time-label').textContent = timeText;

    document.querySelectorAll('.tool-card').forEach(btn => {
      const tool = btn.dataset.tool;
      btn.classList.toggle('selected', state.selected === tool);
      const data = CROPS[tool] || TOWERS[tool];
      btn.classList.toggle('cant-afford', state.coins < data.cost);
    });

    const action = $('action-btn');
    if (action) {
      const actionMode = day ? 'use' : 'burst';
      if (action.dataset.mode !== actionMode) {
        action.dataset.mode = actionMode;
        action.innerHTML = day ? '✦<small>Use</small>' : '☾<small>Burst</small>';
      }
      action.classList.toggle('cooling', state.moonCd > 0 || day);
      action.style.setProperty('--cool', state.moonCd > 0 ? (1 - state.moonCd / 10) : 1);
    }
  }

  function toolHint() {
    const t = state.selected;
    if (state.phase === 'night') return 'Click a creature to focus fire. Press space for Moonburst.';
    if (CROPS[t]) {
      return `Click a soil plot to plant ${CROPS[t].name} (${CROPS[t].cost}c). Click ripe crops to harvest.`;
    }
    return `Click a stone pad to build ${TOWERS[t].name} (${TOWERS[t].cost}c). Click a tower to upgrade it.`;
  }

  function selectTool(tool) {
    if (!toolOrder.includes(tool)) return;
    state.selected = tool;
    Sound.click();
    $('tool-hint').textContent = toolHint();
    updateHud(true);
  }

  function setSelectedSilent(tool) {
    state.selected = tool;
    $('tool-hint').textContent = toolHint();
  }

  // ---------- game flow ----------
  function newGame() {
    Sound.init();
    state = createState('playing');
    hideScreens();
    document.body.classList.remove('menu', 'night');
    document.body.classList.add('day');
    setSelectedSilent('turnip');
    updateHud(true);
    showBanner('Day 1', 'Plant, build, and ring the bell when ready', 3.1);
    setTimeout(() => {
      if (state.mode === 'playing') showToast('Click a plot to plant. Choose a tower, then click a stone pad to build.', 4400);
    }, 800);
    lastHud = 0;
  }

  function decorateMenu() {
    const demoTypes = ['turnip', 'pumpkin', 'moonberry'];
    state.plots.forEach((p, i) => {
      if (i % 5 === 4) return;
      p.crop = demoTypes[i % demoTypes.length];
      p.growth = i % 3 === 0 ? 1 : 0.35 + (i % 4) * 0.16;
    });
    state.pads[0].tower = { type: 'scarecrow', level: 2, cd: 0, glow: 0, pulse: 0 };
    state.pads[1].tower = { type: 'sunflower', level: 1, cd: 0, glow: 0, pulse: 0 };
    state.pads[2].tower = { type: 'frost', level: 1, cd: 0, glow: 0, pulse: 0 };
  }

  function toMenu() {
    state = createState('menu');
    decorateMenu();
    lastMenuRender = 0;
    document.body.classList.add('menu');
    document.body.classList.remove('night', 'day');
    hideScreens();
    $('start-screen').classList.remove('hidden');
    $('end-screen').classList.add('hidden');
    $('pause-screen').classList.add('hidden');
    updateHud(true);
  }

  function togglePause() {
    if (state.mode === 'playing') {
      state.mode = 'paused';
      $('pause-screen').classList.remove('hidden');
      Sound.click();
    } else if (state.mode === 'paused') {
      state.mode = 'playing';
      $('pause-screen').classList.add('hidden');
      Sound.click();
    }
  }

  function beginDay() {
    state.day++;
    state.phase = 'day';
    state.timeLeft = DAY_LENGTH;
    state.houseHp = Math.min(state.maxHouseHp, state.houseHp + 2);
    state.duskWarned = false;
    state.player.x = PLAYER_START.x;
    state.player.y = PLAYER_START.y;
    state.focus = null;
    state.moonCd = 0;
    state.plots.forEach(p => { p.tended = false; });
    document.body.classList.remove('night');
    document.body.classList.add('day');
    showBanner(`Day ${state.day}`, 'Sun on the soil. Another chance to grow.', 2.8);
    showToast('The farmhouse recovered 2 hearts. Night falls in 60 seconds.', 3200);
    Sound.dawn();
    updateHud(true);
  }

  function startNight() {
    if (state.mode !== 'playing' || state.phase !== 'day') return;
    state.phase = 'night';
    state.timeLeft = 0;
    state.waveIndex = 0;
    state.totalWaves = WAVES_BY_NIGHT[Math.min(MAX_NIGHTS, state.day) - 1];
    state.waveState = 'intro';
    state.waveTimer = 2.6;
    state.waveElapsed = 0;
    state.spawnQueue = [];
    state.enemies = [];
    state.projectiles = [];
    state.beams = [];
    state.focus = null;
    state.moonCd = 0;
    state.duskWarned = true;
    state.houseHp = Math.max(1, state.houseHp);
    document.body.classList.add('night');
    document.body.classList.remove('day');
    Sound.night();
    showBanner(`Night ${state.day}`, 'The dark is coming. Defend the farmhouse.', 3.1);
    showToast('Click creatures to focus fire. Space calls a Moonburst.', 3000);
    updateHud(true);
  }

  function buildWave(night, waveIndex, totalWaves) {
    const isBoss = night === MAX_NIGHTS && waveIndex === totalWaves - 1;
    const list = [];
    let count = 4 + night * 2 + waveIndex * 2;
    if (isBoss) count = 10;
    for (let i = 0; i < count; i++) {
      let type = 'slime';
      const roll = Math.random();
      if (night >= 2 && roll < 0.18 + waveIndex * 0.035) type = 'bat';
      if (night >= 2 && roll > 0.82 - waveIndex * 0.02) type = 'brute';
      if (night >= 3 && roll > 0.7) type = 'brute';
      list.push(type);
    }
    if (isBoss) list.unshift('boss');
    let t = 0;
    return list.map((type, i) => {
      t += type === 'boss' ? 0.8 : 0.58 + Math.random() * 0.24;
      return {
        type,
        side: type === 'boss' ? 'south' : randomSide(night),
        delay: t,
        index: i
      };
    });
  }

  function randomSide(night) {
    const sides = ['west', 'north'];
    if (night >= 2) sides.push('east');
    if (night >= 3) sides.push('south');
    return pick(sides);
  }

  function beginWave() {
    state.waveState = 'active';
    state.waveElapsed = 0;
    state.spawnQueue = buildWave(state.day, state.waveIndex, state.totalWaves);
    const final = state.day === MAX_NIGHTS && state.waveIndex === state.totalWaves - 1;
    showBanner(final ? 'The Hollow King' : `Wave ${state.waveIndex + 1}`,
      final ? 'The last thing in the woods is awake.' : `${state.spawnQueue.length} creatures slip out of the dark`, 2.2);
    Sound.wave();
    updateHud(true);
  }

  function finishNight() {
    if (state.phase !== 'night') return;
    state.phase = 'dawn';
    state.timeLeft = 3.4;
    state.waveState = 'done';
    state.enemies = [];
    state.projectiles = [];
    state.beams = [];
    state.focus = null;
    state.stats.nights++;
    const reward = 22 + state.day * 12 + state.houseHp * 2;
    state.coins += reward;
    state.stats.coins += reward;
    state.victoryPending = state.day >= MAX_NIGHTS;
    document.body.classList.remove('night');
    document.body.classList.add('day');
    $('dawn-flash').classList.remove('flash');
    void $('dawn-flash').offsetWidth;
    $('dawn-flash').classList.add('flash');
    showBanner('Dawn breaks', `The farmhouse holds. +${reward} coins`, 3.1);
    showToast(state.victoryPending ? 'The last night is over. The valley is safe.' : 'Dawn restores the farmhouse. Spend your coins before dusk.', 3600);
    Sound.dawn();
    updateHud(true);
  }

  function showVictory() {
    if (state.gameOverShown) return;
    state.gameOverShown = true;
    state.mode = 'victory';
    $('end-emblem').textContent = '☀';
    $('end-eyebrow').textContent = 'The farm endures';
    $('end-title').textContent = 'Dawn, at last';
    $('end-copy').textContent = 'The hollow things have gone back to the woods. The kettle is on, the hens are safe, and your little farm is still here.';
    fillEndStats();
    $('restart-btn').querySelector('span').textContent = 'Farm Again';
    $('end-screen').classList.remove('hidden');
    Sound.victory();
  }

  function showGameOver() {
    if (state.gameOverShown) return;
    state.gameOverShown = true;
    state.mode = 'gameover';
    $('end-emblem').textContent = '☾';
    $('end-eyebrow').textContent = 'The lanterns go out';
    $('end-title').textContent = 'The farm falls quiet';
    $('end-copy').textContent = 'The hollow things reached the porch. The fields will sleep until another farmer rings the dusk bell.';
    fillEndStats();
    $('restart-btn').querySelector('span').textContent = 'Try Again';
    $('end-screen').classList.remove('hidden');
    Sound.lose();
  }

  function fillEndStats() {
    $('stat-crops').textContent = state.stats.crops;
    $('stat-kills').textContent = state.stats.kills;
    $('stat-coins').textContent = state.stats.coins;
    $('stat-nights').textContent = state.stats.nights;
  }

  // ---------- interactions ----------
  function plotAt(x, y) {
    return state.plots.find(p => x >= p.x - 2 && x <= p.x + p.w + 2 && y >= p.y - 2 && y <= p.y + p.h + 2) || null;
  }

  function padAt(x, y) {
    return state.pads.find(p => dist(x, y, p.x, p.y) < 38) || null;
  }

  function enemyAt(x, y, extra = 14) {
    let best = null, bestD = Infinity;
    for (const e of state.enemies) {
      const d = dist(x, y, e.x, e.y);
      if (d < e.radius + extra && d < bestD) { best = e; bestD = d; }
    }
    return best;
  }

  function interactPlot(plot) {
    if (state.phase !== 'day') { showToast('The soil sleeps at night.'); return; }
    const tool = CROPS[state.selected];
    if (!tool) { showToast('Choose a seed from the toolbelt first.'); Sound.error(); return; }
    if (!plot.crop) {
      if (state.coins < tool.cost) { showToast(`Not enough coins for ${tool.name} seed.`); Sound.error(); return; }
      state.coins -= tool.cost;
      plot.crop = state.selected;
      plot.growth = 0.01;
      plot.tended = false;
      plot.sway = Math.random() * TAU;
      spawnBurst(plot.x + plot.w / 2, plot.y + plot.h / 2, tool.tone, 8, 'spark');
      addFloater(plot.x + plot.w / 2, plot.y + 10, `-${tool.cost}`, '#e8c57e');
      Sound.plant();
      updateHud(true);
      return;
    }
    if (plot.growth >= 1) {
      const data = CROPS[plot.crop];
      state.coins += data.value;
      state.stats.crops++;
      state.stats.coins += data.value;
      addFloater(plot.x + plot.w / 2, plot.y + 16, `+${data.value}`, '#ffe18a');
      spawnBurst(plot.x + plot.w / 2, plot.y + plot.h / 2, data.tone, 16, 'spark');
      spawnBurst(plot.x + plot.w / 2, plot.y + plot.h / 2, '#8fd36a', 7, 'leaf');
      plot.crop = null;
      plot.growth = 0;
      plot.tended = false;
      Sound.harvest();
      Sound.coin();
      updateHud(true);
      return;
    }
    if (!plot.tended) {
      plot.tended = true;
      plot.growth = Math.min(0.99, plot.growth + 0.12);
      spawnBurst(plot.x + plot.w / 2, plot.y + plot.h / 2, '#a8e6ff', 7, 'drop');
      addFloater(plot.x + plot.w / 2, plot.y + 12, 'tended', '#a9e2cf');
      Sound.plant();
      updateHud(true);
    } else {
      const pct = Math.floor(plot.growth * 100);
      showToast(`${CROPS[plot.crop].name} is ${pct}% grown. It will ripen with time.`);
    }
  }

  function upgradeCost(tower) {
    return Math.round(TOWERS[tower.type].cost * 0.78 * tower.level);
  }

  function interactPad(pad) {
    if (pad.tower) {
      const t = pad.tower;
      if (t.level >= 3) { showToast(`${TOWERS[t.type].name} is already fully grown.`); return; }
      const cost = upgradeCost(t);
      if (state.coins < cost) { showToast(`Need ${cost} coins to upgrade this tower.`); Sound.error(); return; }
      state.coins -= cost;
      t.level++;
      t.glow = 1;
      addFloater(pad.x, pad.y - 34, `Lv.${t.level}`, '#ffe08a');
      spawnBurst(pad.x, pad.y - 12, '#ffd66d', 18, 'spark');
      Sound.build();
      updateHud(true);
      return;
    }
    const tool = TOWERS[state.selected];
    if (!tool) { showToast('Choose a tower from the toolbelt first.'); Sound.error(); return; }
    if (state.coins < tool.cost) { showToast(`Not enough coins for a ${tool.name}.`); Sound.error(); return; }
    state.coins -= tool.cost;
    pad.tower = { type: state.selected, level: 1, cd: Math.random() * 0.3, glow: 1, pulse: 0 };
    addFloater(pad.x, pad.y - 34, `-${tool.cost}`, '#e8c57e');
    spawnBurst(pad.x, pad.y - 10, tool.color, 20, 'spark');
    Sound.build();
    showToast(`${tool.name} built. Click it later to upgrade.`);
    updateHud(true);
  }

  function interactNearest() {
    if (state.mode !== 'playing' || state.phase !== 'day') return;
    const p = state.player;
    let best = null, bestD = 95;
    for (const plot of state.plots) {
      const d = dist(p.x, p.y, plot.x + plot.w / 2, plot.y + plot.h / 2);
      if (d < bestD) { bestD = d; best = { type: 'plot', obj: plot }; }
    }
    for (const pad of state.pads) {
      const d = dist(p.x, p.y, pad.x, pad.y);
      if (d < bestD) { bestD = d; best = { type: 'pad', obj: pad }; }
    }
    if (best) best.type === 'plot' ? interactPlot(best.obj) : interactPad(best.obj);
    else showToast('Walk closer to a plot or stone pad.');
  }

  function useMoonburst() {
    if (state.mode !== 'playing' || state.phase !== 'night') return;
    if (state.moonCd > 0) return;
    state.moonCd = 10;
    state.flash = 0.55;
    state.shake = Math.max(state.shake, 8);
    state.rings.push({ x: state.player.x, y: state.player.y, r: 12, maxR: 210, life: 0.62, maxLife: 0.62, color: '#d9e8ff', width: 5 });
    state.enemies.forEach(e => {
      if (dist(e.x, e.y, state.player.x, state.player.y) < 215) {
        damageEnemy(e, 34, true);
        e.slowTimer = Math.max(e.slowTimer, 2.2);
      }
    });
    spawnBurst(state.player.x, state.player.y, '#cfe5ff', 40, 'star');
    showToast('Moonburst! The dark recoils.', 1600);
    Sound.burst();
    updateHud(true);
  }

  // ---------- combat ----------
  function spawnEnemy(type, side) {
    const cfg = ENEMY_TYPES[type];
    const path = SPAWN_PATHS[side];
    const scale = 1 + (state.day - 1) * 0.17;
    const hp = Math.round(cfg.hp * (type === 'boss' ? 1 + (state.day - 4) * 0.1 : scale));
    const e = {
      type, side,
      x: path[0][0], y: path[0][1],
      wp: 1,
      hp, maxHp: hp,
      speed: cfg.speed * (type === 'boss' ? 1 : 1 + (state.day - 1) * 0.025),
      radius: cfg.radius,
      reward: cfg.reward,
      damage: cfg.damage,
      slowTimer: 0,
      hitFlash: 0,
      dead: false,
      phase: Math.random() * TAU,
      wobble: Math.random() * TAU,
      roarCd: 4
    };
    state.enemies.push(e);
    spawnBurst(e.x, e.y, cfg.color, 10, 'smoke');
  }

  function damageEnemy(e, amount, burst = false) {
    if (!e || e.dead) return;
    e.hp -= amount;
    e.hitFlash = 0.11;
    if (burst) spawnBurst(e.x, e.y, '#dbe9ff', 4, 'spark');
    if (e.hp <= 0) killEnemy(e);
  }

  function killEnemy(e) {
    if (e.dead) return;
    e.dead = true;
    state.stats.kills++;
    state.coins += e.reward;
    state.stats.coins += e.reward;
    addFloater(e.x, e.y - 18, `+${e.reward}`, '#ffdd7f');
    spawnBurst(e.x, e.y, ENEMY_TYPES[e.type].color, e.type === 'boss' ? 46 : 15, 'smoke');
    spawnBurst(e.x, e.y, '#ffdf8b', e.type === 'boss' ? 30 : 8, 'spark');
    if (e.type === 'boss') {
      state.shake = 16;
      showToast('The Hollow King is gone. The woods are quiet.', 3600);
    }
    Sound.coin();
    updateHud(true);
  }

  function playerFire(target) {
    if (!target || target.dead || state.mode !== 'playing' || state.phase !== 'night') return;
    if (state.player.shootCd > 0) return;
    const p = state.player;
    state.player.shootCd = 0.52;
    state.projectiles.push({
      x: p.x + 6 * p.facing, y: p.y - 22,
      tx: target.x, ty: target.y,
      target, speed: 560, dmg: 10, life: 2.4,
      color: '#ffe7a3', type: 'player', trail: 0
    });
    spawnBurst(p.x + 8 * p.facing, p.y - 22, '#ffe7a3', 3, 'spark');
    Sound.shoot();
  }

  function towerTarget(x, y, range) {
    let best = null, bestD = Infinity;
    for (const e of state.enemies) {
      if (e.dead) continue;
      const d = dist(x, y, e.x, e.y);
      if (d <= range && d < bestD) { bestD = d; best = e; }
    }
    return best;
  }

  function spawnTowerShot(pad) {
    const t = pad.tower;
    const cfg = TOWERS[t.type];
    const range = cfg.range + (t.level - 1) * 15;
    const target = towerTarget(pad.x, pad.y, range);
    if (!target) return;
    const dmg = Math.round(cfg.dmg * (1 + (t.level - 1) * 0.55));
    if (cfg.kind === 'beam') {
      state.beams.push({ x1: pad.x, y1: pad.y - 22, x2: target.x, y2: target.y, life: 0.22, maxLife: 0.22, color: '#ffe27b', width: 3 + t.level });
      damageEnemy(target, dmg, true);
      spawnBurst(target.x, target.y, '#ffe9a3', 8, 'spark');
      state.shake = Math.max(state.shake, 1.2);
      Sound.tone(720, 0.1, 'sine', 0.018, -200);
    } else {
      state.projectiles.push({
        x: pad.x, y: pad.y - 26,
        tx: target.x, ty: target.y, target,
        speed: 470, dmg, life: 2.2,
        color: cfg.color, type: 'tower', trail: 0
      });
      Sound.tone(620, 0.05, 'triangle', 0.012, -160);
    }
    t.cd = Math.max(0.2, cfg.rate * (1 - (t.level - 1) * 0.09));
  }

  function damageHouse(amount) {
    if (state.phase !== 'night' || state.mode !== 'playing' || state.houseHp <= 0) return;
    state.houseHp -= amount;
    state.redFlash = 0.5;
    state.shake = Math.max(state.shake, 9);
    addFloater(HOUSE.doorX, HOUSE.doorY - 24, `-${amount} ♥`, '#ff8b7b');
    spawnBurst(HOUSE.doorX, HOUSE.doorY - 10, '#b83d3d', 18, 'smoke');
    $('hit-vignette').classList.remove('flash');
    void $('hit-vignette').offsetWidth;
    $('hit-vignette').classList.add('flash');
    Sound.hurt();
    updateHud(true);
    if (state.houseHp <= 0) {
      state.houseHp = 0;
      state.mode = 'gameover';
      updateHud(true);
      setTimeout(() => { if (state.mode === 'gameover') showGameOver(); }, 700);
    }
  }

  // ---------- particles ----------
  function spawnBurst(x, y, color, count = 10, type = 'spark') {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * TAU;
      const speed = type === 'smoke' ? rand(10, 45) : rand(35, 120);
      state.particles.push({
        x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - (type === 'smoke' ? 16 : 8),
        life: rand(0.35, 0.9), maxLife: 0.9, size: rand(1.5, 4.5),
        color, type, rot: rand(0, TAU), spin: rand(-5, 5), gravity: type === 'leaf' ? 40 : 0
      });
    }
  }

  function addFloater(x, y, text, color = '#fff3c4') {
    state.floaters.push({ x, y, text, color, life: 1.1, maxLife: 1.1, vy: -26 });
  }

  // ---------- update ----------
  function update(dt) {
    state.time += dt;
    updateChickens(dt);
    if (state.mode === 'menu') return;
    if (state.mode === 'paused' || state.mode === 'victory' || state.mode === 'gameover') {
      updateParticles(dt);
      return;
    }

    state.shake = Math.max(0, state.shake - dt * 35);
    state.flash = Math.max(0, state.flash - dt * 1.8);
    state.redFlash = Math.max(0, state.redFlash - dt * 1.8);
    state.moonCd = Math.max(0, state.moonCd - dt);
    state.player.shootCd = Math.max(0, state.player.shootCd - dt);
    state.player.flash = Math.max(0, state.player.flash - dt);

    if (state.phase === 'day') {
      state.timeLeft -= dt;
      if (state.timeLeft <= 10 && !state.duskWarned) {
        state.duskWarned = true;
        showBanner('Dusk approaches', 'Ring the bell when you are ready — or let the sun set.', 2.8);
        showToast('Dusk in 10 seconds. Build a tower or ring the bell early.', 3000);
      }
      if (state.timeLeft <= 0) startNight();
      state.plots.forEach(p => {
        if (p.crop && p.growth < 1) p.growth = Math.min(1, p.growth + dt / CROPS[p.crop].grow);
      });
      movePlayer(dt);
    } else if (state.phase === 'night') {
      movePlayer(dt);
      updateNight(dt);
    } else if (state.phase === 'dawn') {
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) {
        if (state.victoryPending) showVictory();
        else beginDay();
      }
    }

    updateProjectiles(dt);
    updateBeams(dt);
    updateRings(dt);
    updateParticles(dt);
    updateTowers(dt);
    updatePlayerAttack(dt);
  }

  function movePlayer(dt) {
    const p = state.player;
    let dx = 0, dy = 0;
    if (isDown('w') || isDown('arrowup')) dy -= 1;
    if (isDown('s') || isDown('arrowdown')) dy += 1;
    if (isDown('a') || isDown('arrowleft')) dx -= 1;
    if (isDown('d') || isDown('arrowright')) dx += 1;
    if (touchKeys.has('up')) dy -= 1;
    if (touchKeys.has('down')) dy += 1;
    if (touchKeys.has('left')) dx -= 1;
    if (touchKeys.has('right')) dx += 1;
    const len = Math.hypot(dx, dy);
    p.moving = len > 0;
    if (len > 0) {
      dx /= len; dy /= len;
      p.walk += dt * 11;
      if (Math.abs(dx) > 0.2) p.facing = dx > 0 ? 1 : -1;
      const speed = state.phase === 'night' ? 198 : 218;
      p.x += dx * speed * dt;
      p.y += dy * speed * dt;
    }
    p.x = clamp(p.x, 30, W - 30);
    p.y = clamp(p.y, 50, H - 26);
    // house collision
    const hx = HOUSE.x - 4, hy = HOUSE.y - 8, hw = HOUSE.w + 8, hh = HOUSE.h + 8;
    if (p.x > hx - 12 && p.x < hx + hw + 12 && p.y > hy - 12 && p.y < hy + hh + 12) {
      const left = p.x - (hx - 12), right = (hx + hw + 12) - p.x;
      const top = p.y - (hy - 12), bottom = (hy + hh + 12) - p.y;
      const m = Math.min(left, right, top, bottom);
      if (m === left) p.x = hx - 12;
      else if (m === right) p.x = hx + hw + 12;
      else if (m === top) p.y = hy - 12;
      else p.y = hy + hh + 12;
    }
    // pond collision
    const px = (p.x - POND.x) / (POND.rx + 12), py = (p.y - POND.y) / (POND.ry + 12);
    if (px * px + py * py < 1) {
      const a = Math.atan2(p.y - POND.y, p.x - POND.x);
      p.x = POND.x + Math.cos(a) * (POND.rx + 14);
      p.y = POND.y + Math.sin(a) * (POND.ry + 14);
    }
  }

  function updateNight(dt) {
    if (state.waveState === 'intro' || state.waveState === 'intermission') {
      state.waveTimer -= dt;
      if (state.waveTimer <= 0) {
        if (state.waveState === 'intermission') state.waveIndex++;
        beginWave();
      }
      updateEnemies(dt);
      return;
    }
    if (state.waveState === 'cleared') {
      state.waveTimer -= dt;
      if (state.waveTimer <= 0) {
        if (state.waveIndex >= state.totalWaves - 1) finishNight();
        else {
          state.waveState = 'intermission';
          state.waveTimer = 3.2;
          showBanner('A breath', 'The next wave is gathering at the treeline.', 2.2);
        }
      }
      updateEnemies(dt);
      return;
    }
    if (state.waveState === 'active') {
      state.waveElapsed += dt;
      while (state.spawnQueue.length && state.spawnQueue[0].delay <= state.waveElapsed) {
        const next = state.spawnQueue.shift();
        spawnEnemy(next.type, next.side);
      }
      updateEnemies(dt);
      if (!state.spawnQueue.length && !state.enemies.some(e => !e.dead)) {
        state.waveState = 'cleared';
        state.waveTimer = 1.4;
        if (state.waveIndex < state.totalWaves - 1) showBanner('Wave cleared', 'Breathe. They will come again.', 1.8);
        else showBanner('The last wave breaks', 'Hold until dawn.', 2);
        Sound.tone(392, 0.3, 'sine', 0.025, 120);
      }
    }
  }

  function updateEnemies(dt) {
    const target = { x: HOUSE.doorX, y: HOUSE.doorY };
    for (const e of state.enemies) {
      if (e.dead) continue;
      e.hitFlash = Math.max(0, e.hitFlash - dt);
      e.slowTimer = Math.max(0, e.slowTimer - dt);
      e.wobble += dt * (e.type === 'bat' ? 8 : 4);
      e.phase += dt;
      const path = SPAWN_PATHS[e.side];
      const dest = e.wp < path.length ? { x: path[e.wp][0], y: path[e.wp][1] } : target;
      const dx = dest.x - e.x, dy = dest.y - e.y;
      const d = Math.hypot(dx, dy);
      if (d < 5) {
        if (e.wp < path.length) e.wp++;
        else {
          e.dead = true;
          damageHouse(e.damage);
          spawnBurst(e.x, e.y, '#7a2f2f', 14, 'smoke');
          continue;
        }
      } else {
        const slow = e.slowTimer > 0 ? 0.52 : 1;
        const step = e.speed * slow * dt;
        e.x += dx / d * step;
        e.y += dy / d * step;
      }
      if (e.type === 'boss') {
        e.roarCd -= dt;
        if (e.roarCd <= 0) {
          e.roarCd = 5.5;
          state.shake = Math.max(state.shake, 6);
          state.rings.push({ x: e.x, y: e.y, r: 8, maxR: 90, life: .6, maxLife: .6, color: '#8f78c9', width: 4 });
          state.enemies.forEach(o => { if (o !== e && dist(o.x, o.y, e.x, e.y) < 120) o.speed += 1; });
        }
      }
    }
    state.enemies = state.enemies.filter(e => !e.dead);
    if (state.focus && state.focus.dead) state.focus = null;
  }

  function updateTowers(dt) {
    for (const pad of state.pads) {
      if (!pad.tower) continue;
      const t = pad.tower;
      t.glow = Math.max(0, t.glow - dt * 1.5);
      t.cd -= dt;
      if (state.phase !== 'night' || state.mode !== 'playing') continue;
      const cfg = TOWERS[t.type];
      if (cfg.kind === 'aura') {
        t.pulse = (t.pulse || 0) - dt;
        if (t.pulse <= 0) {
          t.pulse = 0.55;
          const range = cfg.range + (t.level - 1) * 12;
          state.rings.push({ x: pad.x, y: pad.y, r: 8, maxR: range, life: .55, maxLife: .55, color: 'rgba(153,225,242,.55)', width: 2 });
        }
        for (const e of state.enemies) {
          if (e.dead) continue;
          if (dist(e.x, e.y, pad.x, pad.y) < cfg.range + (t.level - 1) * 12) {
            e.slowTimer = Math.max(e.slowTimer, 0.45);
            if (t.cd <= 0) damageEnemy(e, Math.round(cfg.dmg * (1 + (t.level - 1) * 0.5)), false);
          }
        }
        if (t.cd <= 0) t.cd = cfg.rate;
      } else if (t.cd <= 0) {
        spawnTowerShot(pad);
      }
    }
  }

  function updatePlayerAttack(dt) {
    if (state.phase !== 'night' || state.mode !== 'playing') return;
    const p = state.player;
    if (state.focus && !state.focus.dead && !state.enemies.includes(state.focus)) state.focus = null;
    let target = state.focus;
    if (!target || target.dead) {
      let bestD = 265;
      for (const e of state.enemies) {
        const d = dist(p.x, p.y, e.x, e.y);
        if (d < bestD) { bestD = d; target = e; }
      }
    }
    if (target && p.shootCd <= 0) playerFire(target);
  }

  function updateProjectiles(dt) {
    for (const p of state.projectiles) {
      p.life -= dt;
      p.trail -= dt;
      if (p.target && !p.target.dead) { p.tx = p.target.x; p.ty = p.target.y; }
      const dx = p.tx - p.x, dy = p.ty - p.y;
      const d = Math.hypot(dx, dy);
      if (d < 12) {
        if (p.target && !p.target.dead) {
          damageEnemy(p.target, p.dmg, true);
          spawnBurst(p.x, p.y, p.color, 5, 'spark');
        }
        p.life = 0;
      } else {
        const step = Math.min(d, p.speed * dt);
        p.x += dx / d * step;
        p.y += dy / d * step;
        if (p.trail <= 0) {
          p.trail = 0.035;
          state.particles.push({
            x: p.x, y: p.y, vx: 0, vy: 0, life: .18, maxLife: .18,
            size: 1.8, color: p.color, type: 'dot', rot: 0, spin: 0, gravity: 0
          });
        }
      }
    }
    state.projectiles = state.projectiles.filter(p => p.life > 0);
  }

  function updateBeams(dt) {
    for (const b of state.beams) b.life -= dt;
    state.beams = state.beams.filter(b => b.life > 0);
  }

  function updateRings(dt) {
    for (const r of state.rings) {
      r.life -= dt;
      r.r = lerp(r.r, r.maxR, dt * 5.5);
    }
    state.rings = state.rings.filter(r => r.life > 0);
  }

  function updateParticles(dt) {
    for (const p of state.particles) {
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += (p.gravity || 0) * dt;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.rot += p.spin * dt;
    }
    state.particles = state.particles.filter(p => p.life > 0);
    for (const f of state.floaters) {
      f.life -= dt;
      f.y += f.vy * dt;
      f.vy *= 0.96;
    }
    state.floaters = state.floaters.filter(f => f.life > 0);
  }

  function updateChickens(dt) {
    for (const c of state.chickens) {
      c.phase += dt * 1.7;
      if (state.phase !== 'night') {
        c.x += c.dir * c.speed * dt;
        if (c.x < 705 || c.x > 1010) c.dir *= -1;
      }
      c.y += Math.sin(c.phase) * dt * 3;
    }
  }

  // ---------- input ----------
  const keys = new Set();
  const touchKeys = new Set();

  function isDown(k) { return keys.has(k); }

  function handlePointerDown(e) {
    Sound.init();
    if (state.mode !== 'playing') return;
    const w = screenToWorld(e.clientX, e.clientY);
    if (state.phase === 'night') {
      const enemy = enemyAt(w.x, w.y, 22);
      if (enemy) {
        state.focus = enemy;
        playerFire(enemy);
        addFloater(enemy.x, enemy.y - 30, 'focus', '#dbe7ff');
        Sound.click();
        return;
      }
    }
    const pad = padAt(w.x, w.y);
    if (pad) { interactPad(pad); return; }
    const plot = plotAt(w.x, w.y);
    if (plot) { interactPlot(plot); return; }
    if (state.phase === 'night') {
      // clicking empty ground points the farmer's attention there
      state.player.facing = w.x < state.player.x ? -1 : 1;
    }
  }

  function handlePointerMove(e) {
    if (e.pointerType !== 'mouse') return;
    const w = screenToWorld(e.clientX, e.clientY);
    state.mouse.x = w.x; state.mouse.y = w.y; state.mouse.active = true;
    state.hover.plot = plotAt(w.x, w.y);
    state.hover.pad = state.hover.plot ? null : padAt(w.x, w.y);
    state.hover.enemy = state.phase === 'night' ? enemyAt(w.x, w.y, 18) : null;
    const actionable = state.hover.plot || state.hover.pad || state.hover.enemy;
    canvas.style.cursor = actionable ? 'pointer' : 'crosshair';
  }

  window.addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    if (state.mode === 'menu' && (k === 'enter' || k === ' ')) {
      e.preventDefault();
      newGame();
      return;
    }
    if (k === 'p' || k === 'escape') {
      if (state.mode === 'playing' || state.mode === 'paused') {
        e.preventDefault();
        togglePause();
      }
      return;
    }
    if (state.mode !== 'playing') return;
    if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
    keys.add(k);
    if (k === ' ' && state.phase === 'night') useMoonburst();
    if (k === 'e' && state.phase === 'day') interactNearest();
    if (k === 'e' && state.phase === 'night') {
      if (state.focus) playerFire(state.focus);
    }
    const n = parseInt(k, 10);
    if (n >= 1 && n <= 6) selectTool(toolOrder[n - 1]);
  });

  window.addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
  window.addEventListener('blur', () => { keys.clear(); touchKeys.clear(); });
  window.addEventListener('resize', () => { resizeCanvas(); lastMenuRender = 0; updateHud(true); });

  canvas.addEventListener('pointerdown', e => { e.preventDefault(); handlePointerDown(e); });
  canvas.addEventListener('pointermove', handlePointerMove);
  canvas.addEventListener('pointerleave', () => { state.mouse.active = false; state.hover.plot = state.hover.pad = state.hover.enemy = null; });
  canvas.addEventListener('contextmenu', e => e.preventDefault());

  // touch d-pad
  document.querySelectorAll('.dpad-btn').forEach(btn => {
    const k = btn.dataset.key;
    const on = e => { e.preventDefault(); touchKeys.add(k); btn.setPointerCapture?.(e.pointerId); };
    const off = e => { e.preventDefault(); touchKeys.delete(k); };
    btn.addEventListener('pointerdown', on);
    btn.addEventListener('pointerup', off);
    btn.addEventListener('pointercancel', off);
    btn.addEventListener('pointerleave', off);
  });

  // UI wiring
  $('start-btn').addEventListener('click', () => { Sound.init(); newGame(); });
  $('pause-btn').addEventListener('click', togglePause);
  $('resume-btn').addEventListener('click', togglePause);
  $('quit-btn').addEventListener('click', toMenu);
  $('restart-btn').addEventListener('click', () => { hideScreens(); newGame(); });
  $('dusk-btn').addEventListener('click', () => {
    if (state.phase === 'day' && state.mode === 'playing') {
      showToast('You ring the dusk bell. The dark answers.', 1800);
      startNight();
    }
  });
  $('sound-btn').addEventListener('click', () => {
    Sound.muted = !Sound.muted;
    $('sound-btn').classList.toggle('muted', Sound.muted);
    $('sound-btn').textContent = Sound.muted ? '×' : '♪';
    if (!Sound.muted) Sound.click();
  });
  $('action-btn').addEventListener('click', () => {
    if (state.phase === 'night') useMoonburst();
    else interactNearest();
  });
  document.querySelectorAll('.tool-card').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.mode === 'menu') return;
      selectTool(btn.dataset.tool);
      if (state.phase === 'night') showToast('Towers can be built at night too — click a stone pad.', 2200);
    });
  });

  // ---------- render ----------
  function render() {
    computeCamera();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = '#132216';
    ctx.fillRect(0, 0, cw, ch);

    const shakeX = state.shake ? (Math.random() - .5) * state.shake : 0;
    const shakeY = state.shake ? (Math.random() - .5) * state.shake : 0;
    ctx.save();
    ctx.scale(camera.zoom, camera.zoom);
    ctx.translate(-camera.x + shakeX, -camera.y + shakeY);

    drawWorld(ctx);
    drawLighting(ctx);
    drawWorldUI(ctx);
    ctx.restore();

    drawScreenUI();
  }

  function drawWorld(c) {
    if (bgCanvas) c.drawImage(bgCanvas, 0, 0);

    // pond glints
    drawPondLife(c);

    // plots
    state.plots.forEach(p => drawPlot(c, p));

    // pads and towers
    state.pads.forEach(p => drawPad(c, p));

    // house and chickens
    drawHouse(c);
    state.chickens.forEach(ch => drawChicken(c, ch));

    // player
    drawPlayer(c);

    // enemies
    state.enemies.forEach(e => drawEnemy(c, e));

    // projectiles, beams, rings
    drawProjectiles(c);
    drawBeams(c);
    drawRings(c);

    // particles / floaters
    drawParticles(c);

    // fireflies and butterflies
    drawAmbient(c);
  }

  function drawPondLife(c) {
    const t = state.time;
    c.save();
    c.strokeStyle = 'rgba(195,238,230,.18)';
    c.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) {
      const r = 10 + ((t * 7 + i * 24) % 55);
      c.beginPath();
      c.ellipse(POND.x + 22, POND.y - 5, r, r * 0.32, 0, 0, TAU);
      c.stroke();
    }
    c.globalAlpha = .5;
    c.fillStyle = '#d9fbf0';
    ell(c, POND.x - 34 + Math.sin(t * .7) * 8, POND.y - 12, 2, 1.2); c.fill();
    ell(c, POND.x + 20 + Math.cos(t * .9) * 10, POND.y + 18, 1.4, .9); c.fill();
    c.restore();
  }

  function drawPlot(c, p) {
    const hovered = state.hover.plot === p;
    const selectedSeed = CROPS[state.selected];
    c.save();
    shadowEllipse(c, p.x + p.w / 2 + 2, p.y + p.h - 1, p.w * .46, 8, .18);
    rr(c, p.x, p.y, p.w, p.h, 9);
    const soil = c.createLinearGradient(0, p.y, 0, p.y + p.h);
    soil.addColorStop(0, '#805536');
    soil.addColorStop(1, '#5f3d27');
    c.fillStyle = soil; c.fill();
    c.strokeStyle = hovered ? 'rgba(255,221,139,.95)' : 'rgba(51,31,19,.55)';
    c.lineWidth = hovered ? 2.4 : 1.4; c.stroke();

    // furrows
    c.strokeStyle = 'rgba(54,34,21,.4)'; c.lineWidth = 1.2;
    for (let i = 1; i < 4; i++) {
      const yy = p.y + (p.h / 4) * i;
      c.beginPath(); c.moveTo(p.x + 7, yy); c.lineTo(p.x + p.w - 7, yy); c.stroke();
    }

    if (!p.crop && hovered && selectedSeed) {
      c.strokeStyle = 'rgba(255,224,151,.55)';
      c.setLineDash([5, 4]);
      rr(c, p.x + 10, p.y + 10, p.w - 20, p.h - 20, 6);
      c.stroke();
      c.setLineDash([]);
      c.fillStyle = 'rgba(255,236,184,.7)';
      c.font = '600 10px "Trebuchet MS", sans-serif';
      c.textAlign = 'center';
      c.fillText(`+ ${selectedSeed.cost}c`, p.x + p.w / 2, p.y + p.h / 2 + 4);
    }

    if (p.crop) drawCrop(c, p);

    if (p.crop && p.growth < 1) {
      const bw = p.w - 18;
      c.fillStyle = 'rgba(22,17,12,.45)';
      rr(c, p.x + 9, p.y + p.h - 8, bw, 3, 2); c.fill();
      c.fillStyle = 'rgba(171,220,119,.9)';
      rr(c, p.x + 9, p.y + p.h - 8, Math.max(1, bw * p.growth), 3, 2); c.fill();
    }
    if (p.crop && p.growth >= 1) {
      const pulse = .5 + Math.sin(state.time * 3 + p.sway) * .5;
      c.globalAlpha = .35 + pulse * .25;
      c.strokeStyle = '#ffe49a';
      c.lineWidth = 1.6;
      rr(c, p.x + 2, p.y + 2, p.w - 4, p.h - 4, 7);
      c.stroke();
      c.globalAlpha = 1;
      drawSparkle(c, p.x + p.w - 10, p.y + 9 + Math.sin(state.time * 2 + p.sway) * 2, 2.4, '#fff0b8');
    }
    c.restore();
  }

  function drawCrop(c, p) {
    const crop = p.crop;
    const data = CROPS[crop];
    const g = p.growth;
    const cx = p.x + p.w / 2;
    const base = p.y + p.h / 2 + 12;
    const sway = Math.sin(state.time * 1.7 + p.sway) * (g > .5 ? 1.8 : .7);
    c.save();
    c.translate(cx, base);

    if (g < .1) {
      c.fillStyle = 'rgba(47,29,17,.5)';
      ell(c, 0, 0, 8, 3.5); c.fill();
      c.fillStyle = '#d8c07f';
      ell(c, 0, -2, 2.4, 1.4); c.fill();
    } else if (g < .38) {
      c.strokeStyle = '#5e9d45'; c.lineWidth = 2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 2); c.quadraticCurveTo(sway, -9, sway, -15); c.stroke();
      c.fillStyle = '#72b456';
      ell(c, -4 + sway, -11, 5, 2.4, -.5); c.fill();
      ell(c, 5 + sway, -14, 5, 2.4, .45); c.fill();
    } else if (g < .72) {
      c.strokeStyle = '#4f8c3e'; c.lineWidth = 2.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 3); c.quadraticCurveTo(sway * .8, -13, sway, -24); c.stroke();
      c.fillStyle = '#62a54b';
      ell(c, -8 + sway, -12, 8, 3.6, -.55); c.fill();
      ell(c, 9 + sway, -17, 8, 3.6, .5); c.fill();
      c.fillStyle = '#7dbd5d';
      ell(c, -2 + sway, -22, 6, 2.7, -.2); c.fill();
      if (crop === 'pumpkin') {
        c.fillStyle = '#d8782a';
        ell(c, 6, -3, 5.5, 4.5); c.fill();
      }
    } else {
      if (crop === 'turnip') {
        // leaves
        c.fillStyle = '#4f8f3f';
        for (let i = 0; i < 3; i++) {
          const a = -1.8 + i * .8 + sway * .02;
          ell(c, Math.cos(a) * 10, -10 + Math.sin(a) * 4, 10, 3.8, a * .55); c.fill();
        }
        // bulbs
        [[-8, 1, 9], [8, 3, 8], [0, 8, 9.5]].forEach(([x, y, s]) => {
          c.fillStyle = 'rgba(79,48,31,.25)';
          ell(c, x + 1, y + 2, s, s * .55); c.fill();
          c.fillStyle = '#efe2c8';
          ell(c, x, y, s, s * .78); c.fill();
          c.fillStyle = '#c6a78b';
          ell(c, x, y + s * .36, s * .75, s * .27); c.fill();
          c.fillStyle = '#b18b6a';
          c.beginPath(); c.moveTo(x - 2, y - s * .7); c.lineTo(x, y - s * 1.25); c.lineTo(x + 2, y - s * .7); c.fill();
        });
      } else if (crop === 'pumpkin') {
        c.fillStyle = '#527f37';
        c.strokeStyle = '#527f37'; c.lineWidth = 3; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-20, 4); c.quadraticCurveTo(-8, -2, 0, 0); c.stroke();
        ell(c, 13, -5, 5, 2.5, -.4); c.fill();
        c.fillStyle = '#e6862e';
        ell(c, 0, 0, 20, 13); c.fill();
        c.fillStyle = '#f5a03d';
        ell(c, -4, -2, 7, 10); c.fill();
        c.fillStyle = '#c9681e';
        for (let i = -2; i <= 2; i++) {
          c.beginPath();
          c.ellipse(i * 6, 1, 1.2, 10, 0, 0, TAU);
          c.fill();
        }
        c.fillStyle = '#577c34';
        c.fillRect(-1.5, -17, 3, 6);
        c.fillStyle = '#6f9b46';
        ell(c, 4, -18, 5, 2.2, .4); c.fill();
      } else {
        // moonberry bush
        c.fillStyle = '#3d7459';
        ell(c, -12, 1, 15, 10); c.fill();
        ell(c, 12, 2, 14, 9); c.fill();
        ell(c, 0, -7, 15, 11); c.fill();
        c.fillStyle = '#528f6d';
        ell(c, -8, -10, 8, 5); c.fill();
        c.fillStyle = '#8debe0';
        [[-13, -4], [1, -11], [13, -2], [4, 4], [-4, 2]].forEach(([x, y], i) => {
          c.globalAlpha = .8 + Math.sin(state.time * 3 + i) * .2;
          c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill();
          c.fillStyle = '#e0fff8';
          c.beginPath(); c.arc(x - 1, y - 1, 1, 0, TAU); c.fill();
          c.fillStyle = '#8debe0';
        });
        c.globalAlpha = 1;
      }
    }
    c.restore();
  }

  function drawSparkle(c, x, y, s, color) {
    c.save();
    c.fillStyle = color;
    c.globalAlpha = .85;
    c.beginPath();
    c.moveTo(x, y - s * 2);
    c.lineTo(x + s * .45, y - s * .45);
    c.lineTo(x + s * 2, y);
    c.lineTo(x + s * .45, y + s * .45);
    c.lineTo(x, y + s * 2);
    c.lineTo(x - s * .45, y + s * .45);
    c.lineTo(x - s * 2, y);
    c.lineTo(x - s * .45, y - s * .45);
    c.closePath(); c.fill();
    c.restore();
  }

  function drawPad(c, pad) {
    const hovered = state.hover.pad === pad;
    c.save();
    shadowEllipse(c, pad.x + 3, pad.y + 12, 38, 15, .24);
    // pedestal stones
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU;
      const x = pad.x + Math.cos(a) * 32;
      const y = pad.y + Math.sin(a) * 20 + 5;
      c.fillStyle = i % 2 ? '#767a68' : '#929582';
      ell(c, x, y, 7.2, 4.8, a); c.fill();
      c.fillStyle = 'rgba(232,238,204,.22)';
      ell(c, x - 1, y - 1, 3.4, 1.8, a); c.fill();
    }
    c.fillStyle = hovered ? 'rgba(255,230,153,.2)' : 'rgba(236,238,200,.08)';
    ell(c, pad.x, pad.y + 4, 27, 17); c.fill();
    c.strokeStyle = hovered ? 'rgba(255,225,139,.9)' : 'rgba(232,226,182,.34)';
    c.lineWidth = hovered ? 2.2 : 1.3;
    ell(c, pad.x, pad.y + 4, 27, 17); c.stroke();

    if (!pad.tower) {
      // glowing rune circle
      c.save();
      c.globalAlpha = .45 + Math.sin(state.time * 2.4 + pad.id) * .15;
      c.strokeStyle = 'rgba(255,226,146,.9)';
      c.lineWidth = 1.4;
      c.setLineDash([4, 5]);
      c.beginPath(); c.arc(pad.x, pad.y + 3, 23, 0, TAU); c.stroke();
      c.setLineDash([]);
      c.fillStyle = 'rgba(255,226,146,.95)';
      c.font = '700 18px "Trebuchet MS", sans-serif';
      c.textAlign = 'center';
      c.fillText('+', pad.x, pad.y + 9);
      c.font = '700 6.5px "Trebuchet MS", sans-serif';
      c.fillStyle = 'rgba(255,239,196,.75)';
      c.fillText('BUILD PAD', pad.x, pad.y + 27);
      c.restore();
    } else {
      drawTower(c, pad);
    }
    c.restore();
  }

  function drawTower(c, pad) {
    const t = pad.tower;
    const cfg = TOWERS[t.type];
    const bob = Math.sin(state.time * 2 + pad.id) * 1.2;
    const glow = state.phase === 'night' ? .5 + Math.sin(state.time * 3 + pad.id) * .2 : .12;
    c.save();
    c.translate(pad.x, pad.y + 3 + bob);
    if (state.phase === 'night') {
      const g = c.createRadialGradient(0, -18, 2, 0, -18, 42);
      g.addColorStop(0, `${cfg.color}55`);
      g.addColorStop(1, `${cfg.color}00`);
      c.fillStyle = g;
      c.beginPath(); c.arc(0, -18, 42, 0, TAU); c.fill();
    }
    if (t.type === 'scarecrow') {
      c.strokeStyle = '#6c4728'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 8); c.lineTo(0, -42); c.stroke();
      c.strokeStyle = '#8e5d31'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(-18, -28); c.lineTo(18, -28); c.stroke();
      c.fillStyle = '#9b6a3a';
      rr(c, -8, -18, 16, 22, 4); c.fill();
      c.strokeStyle = '#d2b26c'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(-7, -11); c.lineTo(7, -6); c.moveTo(7, -11); c.lineTo(-7, -6); c.stroke();
      c.fillStyle = '#d9b56d';
      ell(c, 0, -46, 11, 10); c.fill();
      c.fillStyle = '#5e3e21';
      c.beginPath(); c.moveTo(-17, -50); c.lineTo(17, -50); c.lineTo(11, -56); c.lineTo(-11, -56); c.closePath(); c.fill();
      c.fillStyle = '#7b512c';
      rr(c, -9, -62, 18, 8, 3); c.fill();
      c.strokeStyle = '#d4b267'; c.lineWidth = 1.2;
      for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 4, -50); c.lineTo(i * 4 + 2, -43); c.stroke(); }
      c.fillStyle = state.phase === 'night' ? '#ffe06b' : '#49331e';
      c.shadowColor = '#ffd45c'; c.shadowBlur = state.phase === 'night' ? 8 : 0;
      c.beginPath(); c.arc(-4, -46, 1.8, 0, TAU); c.arc(4, -46, 1.8, 0, TAU); c.fill();
      c.shadowBlur = 0;
    } else if (t.type === 'sunflower') {
      c.strokeStyle = '#4c853c'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 8); c.quadraticCurveTo(2, -18, 0, -38); c.stroke();
      c.fillStyle = '#5e9a46';
      ell(c, -10, -12, 10, 4, -.5); c.fill();
      ell(c, 10, -20, 10, 4, .5); c.fill();
      const spin = Math.sin(state.time * .8 + pad.id) * .08;
      c.save();
      c.translate(0, -46);
      c.rotate(spin);
      c.fillStyle = '#f4bf45';
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * TAU;
        c.beginPath();
        c.ellipse(Math.cos(a) * 13, Math.sin(a) * 13, 8, 3.8, a, 0, TAU);
        c.fill();
      }
      c.fillStyle = '#f9d96d';
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * TAU + .2;
        c.beginPath();
        c.ellipse(Math.cos(a) * 13, Math.sin(a) * 13, 5, 2.3, a, 0, TAU);
        c.fill();
      }
      c.fillStyle = '#6a4921';
      c.beginPath(); c.arc(0, 0, 10, 0, TAU); c.fill();
      c.fillStyle = '#c08a35';
      for (let i = 0; i < 9; i++) {
        const a = i / 9 * TAU;
        c.beginPath(); c.arc(Math.cos(a) * 5, Math.sin(a) * 5, 1.1, 0, TAU); c.fill();
      }
      c.restore();
    } else {
      // frostcap mushrooms
      const puls = .5 + Math.sin(state.time * 2.4 + pad.id) * .2;
      c.globalAlpha = .25 + puls * .3;
      c.fillStyle = '#b5f0ff';
      ell(c, 0, 2, 25, 10); c.fill();
      c.globalAlpha = 1;
      const shroom = (x, y, s) => {
        c.fillStyle = '#e5f6e9';
        rr(c, x - 2.5 * s, y, 5 * s, 13 * s, 2.5 * s); c.fill();
        c.fillStyle = '#8ed8ea';
        c.beginPath(); c.ellipse(x, y, 10 * s, 6.5 * s, 0, Math.PI, TAU); c.fill();
        c.fillStyle = '#c9f4ff';
        ell(c, x - 2 * s, y - 2.5 * s, 2.4 * s, 1.6 * s, -.4); c.fill();
        c.fillStyle = 'rgba(230,255,255,.8)';
        c.beginPath(); c.arc(x + 3 * s, y - 1 * s, 1.1 * s, 0, TAU); c.fill();
      };
      shroom(-10, -4, 1.05);
      shroom(9, -1, .9);
      shroom(0, -13, 1.2);
    }
    // level pips
    for (let i = 0; i < t.level; i++) {
      c.fillStyle = '#ffd97e';
      c.shadowColor = '#ffcf5a'; c.shadowBlur = 5;
      c.beginPath(); c.arc(-6 + i * 6, -69, 1.8, 0, TAU); c.fill();
    }
    c.shadowBlur = 0;
    c.restore();

    if (hoveredPad(pad) && t.level < 3) {
      c.save();
      c.strokeStyle = 'rgba(255,224,145,.35)';
      c.setLineDash([4, 5]);
      c.lineWidth = 1.2;
      c.beginPath(); c.arc(pad.x, pad.y + 4, TOWERS[t.type].range + (t.level - 1) * 15, 0, TAU); c.stroke();
      c.restore();
    }
  }

  function hoveredPad(pad) { return state.hover.pad === pad; }

  function drawHouse(c) {
    const t = state.time;
    const night = state.phase === 'night' || state.phase === 'dawn';
    c.save();
    // ground shadow
    c.fillStyle = 'rgba(26,36,20,.28)';
    ell(c, HOUSE.x + HOUSE.w / 2 + 8, HOUSE.y + HOUSE.h + 8, 150, 27); c.fill();

    // chimney smoke
    for (let i = 0; i < 7; i++) {
      const p = ((t * .15 + i / 7) % 1);
      const sx = 985 + Math.sin(t * .7 + i * 2) * 7 + p * 10;
      const sy = 138 - p * 75;
      c.globalAlpha = (1 - p) * .24;
      c.fillStyle = '#e7e5d0';
      ell(c, sx, sy, 5 + p * 13, 4 + p * 10); c.fill();
    }
    c.globalAlpha = 1;

    // foundation
    c.fillStyle = '#6d6756';
    rr(c, HOUSE.x - 8, HOUSE.y + HOUSE.h - 34, HOUSE.w + 16, 42, 8); c.fill();
    c.fillStyle = '#89816a';
    rr(c, HOUSE.x - 3, HOUSE.y + HOUSE.h - 30, HOUSE.w + 6, 28, 6); c.fill();
    c.strokeStyle = 'rgba(60,55,44,.4)'; c.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
      const x = HOUSE.x + 8 + i * 30;
      c.beginPath(); c.moveTo(x, HOUSE.y + HOUSE.h - 28); c.lineTo(x - 4, HOUSE.y + HOUSE.h - 4); c.stroke();
    }

    // walls
    const wall = c.createLinearGradient(0, HOUSE.y + 70, 0, HOUSE.y + HOUSE.h);
    wall.addColorStop(0, '#f2d8a5');
    wall.addColorStop(1, '#d9b87d');
    c.fillStyle = wall;
    rr(c, HOUSE.x + 14, HOUSE.y + 82, HOUSE.w - 28, HOUSE.h - 102, 6); c.fill();
    c.strokeStyle = '#8a5f3a'; c.lineWidth = 3;
    rr(c, HOUSE.x + 14, HOUSE.y + 82, HOUSE.w - 28, HOUSE.h - 102, 6); c.stroke();
    // timber
    c.strokeStyle = 'rgba(102,63,33,.75)'; c.lineWidth = 4;
    c.beginPath();
    c.moveTo(HOUSE.x + 20, HOUSE.y + 94); c.lineTo(HOUSE.x + 20, HOUSE.y + HOUSE.h - 24);
    c.moveTo(HOUSE.x + HOUSE.w - 20, HOUSE.y + 94); c.lineTo(HOUSE.x + HOUSE.w - 20, HOUSE.y + HOUSE.h - 24);
    c.moveTo(HOUSE.x + 18, HOUSE.y + 160); c.lineTo(HOUSE.x + HOUSE.w - 18, HOUSE.y + 160);
    c.stroke();

    // roof
    const roof = c.createLinearGradient(0, HOUSE.y - 20, 0, HOUSE.y + 160);
    roof.addColorStop(0, '#c66a4b');
    roof.addColorStop(1, '#964534');
    c.fillStyle = roof;
    c.beginPath();
    c.moveTo(HOUSE.x - 22, HOUSE.y + 94);
    c.quadraticCurveTo(HOUSE.x + 14, HOUSE.y + 12, HOUSE.x + 72, HOUSE.y - 12);
    c.quadraticCurveTo(HOUSE.x + HOUSE.w / 2, HOUSE.y - 28, HOUSE.x + HOUSE.w - 72, HOUSE.y - 12);
    c.quadraticCurveTo(HOUSE.x + HOUSE.w - 14, HOUSE.y + 12, HOUSE.x + HOUSE.w + 22, HOUSE.y + 94);
    c.quadraticCurveTo(HOUSE.x + HOUSE.w / 2, HOUSE.y + 112, HOUSE.x - 22, HOUSE.y + 94);
    c.closePath(); c.fill();
    c.strokeStyle = '#6f3328'; c.lineWidth = 3; c.stroke();

    // shingles
    c.save();
    c.beginPath();
    c.moveTo(HOUSE.x - 18, HOUSE.y + 92);
    c.quadraticCurveTo(HOUSE.x + 20, HOUSE.y + 16, HOUSE.x + 72, HOUSE.y - 8);
    c.quadraticCurveTo(HOUSE.x + HOUSE.w / 2, HOUSE.y - 24, HOUSE.x + HOUSE.w - 72, HOUSE.y - 8);
    c.quadraticCurveTo(HOUSE.x + HOUSE.w - 20, HOUSE.y + 16, HOUSE.x + HOUSE.w + 18, HOUSE.y + 92);
    c.closePath(); c.clip();
    c.strokeStyle = 'rgba(102,43,33,.35)'; c.lineWidth = 1.3;
    for (let y = HOUSE.y - 10; y < HOUSE.y + 100; y += 12) {
      c.beginPath();
      c.moveTo(HOUSE.x - 30, y);
      c.quadraticCurveTo(HOUSE.x + HOUSE.w / 2, y - 18, HOUSE.x + HOUSE.w + 30, y);
      c.stroke();
    }
    for (let x = HOUSE.x - 10; x < HOUSE.x + HOUSE.w + 20; x += 21) {
      c.beginPath(); c.moveTo(x, HOUSE.y - 20); c.lineTo(x + 9, HOUSE.y + 105); c.stroke();
    }
    c.restore();

    // roof ridge / moss
    c.strokeStyle = 'rgba(68,89,49,.5)'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(HOUSE.x + 68, HOUSE.y - 4); c.quadraticCurveTo(HOUSE.x + HOUSE.w / 2, HOUSE.y - 19, HOUSE.x + HOUSE.w - 64, HOUSE.y - 3); c.stroke();
    c.fillStyle = 'rgba(105,136,71,.55)';
    ell(c, HOUSE.x + 70, HOUSE.y + 18, 15, 4, -.3); c.fill();
    ell(c, HOUSE.x + 190, HOUSE.y + 28, 18, 4, .2); c.fill();

    // chimney
    c.fillStyle = '#79624d';
    rr(c, 972, 122, 26, 48, 3); c.fill();
    c.fillStyle = '#9b8063';
    rr(c, 968, 116, 34, 10, 3); c.fill();

    // attic round window
    c.fillStyle = night ? '#ffd87c' : '#8aa8a2';
    c.beginPath(); c.arc(HOUSE.x + 120, HOUSE.y + 56, 13, 0, TAU); c.fill();
    c.strokeStyle = '#70432b'; c.lineWidth = 3;
    c.beginPath(); c.arc(HOUSE.x + 120, HOUSE.y + 56, 13, 0, TAU); c.stroke();
    c.beginPath(); c.moveTo(HOUSE.x + 120, HOUSE.y + 43); c.lineTo(HOUSE.x + 120, HOUSE.y + 69);
    c.moveTo(HOUSE.x + 107, HOUSE.y + 56); c.lineTo(HOUSE.x + 133, HOUSE.y + 56); c.stroke();

    // windows
    const winGlow = night ? '#ffda7f' : '#9ec3bd';
    [HOUSE.x + 45, HOUSE.x + 167].forEach((x, i) => {
      c.fillStyle = '#7a4a2c';
      rr(c, x - 4, 277, 46, 48, 4); c.fill();
      c.fillStyle = winGlow;
      rr(c, x, 281, 38, 40, 3); c.fill();
      c.strokeStyle = '#6d4329'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(x + 19, 282); c.lineTo(x + 19, 320);
      c.moveTo(x + 1, 301); c.lineTo(x + 37, 301); c.stroke();
      // curtain
      c.fillStyle = 'rgba(196,101,70,.5)';
      rr(c, x + 1, 282, 7, 38, 2); c.fill();
      rr(c, x + 30, 282, 7, 38, 2); c.fill();
      // flower box
      c.fillStyle = '#6c462b';
      rr(c, x - 5, 322, 48, 9, 3); c.fill();
      c.fillStyle = '#4f8b3d';
      for (let k = 0; k < 5; k++) {
        c.beginPath(); c.arc(x + 2 + k * 9, 320 - (k % 2) * 3, 4, 0, TAU); c.fill();
      }
      c.fillStyle = '#f3cf76';
      for (let k = 0; k < 4; k++) {
        c.beginPath(); c.arc(x + 5 + k * 11, 317 - (k % 2) * 2, 1.7, 0, TAU); c.fill();
      }
    });

    // door
    c.fillStyle = '#70452a';
    rr(c, HOUSE.x + 96, 300, 48, 78, 5); c.fill();
    c.fillStyle = '#9b6537';
    rr(c, HOUSE.x + 101, 305, 38, 72, 4); c.fill();
    c.strokeStyle = 'rgba(86,48,24,.55)'; c.lineWidth = 1.4;
    for (let i = 0; i < 3; i++) {
      c.beginPath(); c.moveTo(HOUSE.x + 108 + i * 11, 309); c.lineTo(HOUSE.x + 108 + i * 11, 374); c.stroke();
    }
    c.fillStyle = '#e6c16c';
    c.beginPath(); c.arc(HOUSE.x + 132, 341, 2.5, 0, TAU); c.fill();
    // door window
    c.fillStyle = night ? '#ffd776' : '#a9c8bf';
    rr(c, HOUSE.x + 111, 312, 18, 16, 2); c.fill();

    // porch
    c.fillStyle = '#8d6642';
    rr(c, HOUSE.x + 80, 378, 80, 14, 4); c.fill();
    c.fillStyle = '#a97d50';
    rr(c, HOUSE.x + 84, 378, 72, 7, 3); c.fill();
    c.fillStyle = '#b99d78';
    rr(c, HOUSE.x + 90, 392, 60, 5, 2); c.fill();
    // lantern
    c.fillStyle = '#49311e';
    rr(c, HOUSE.x + 147, 319, 8, 13, 2); c.fill();
    c.fillStyle = night ? '#ffe28b' : '#f4d599';
    rr(c, HOUSE.x + 149, 321, 4, 8, 1.5); c.fill();

    // little sign
    c.fillStyle = '#6e492d';
    rr(c, HOUSE.x - 27, 357, 8, 34, 2); c.fill();
    c.fillStyle = '#c9a36b';
    rr(c, HOUSE.x - 54, 350, 48, 19, 3); c.fill();
    c.fillStyle = '#604026';
    c.font = '600 7px "Trebuchet MS", sans-serif';
    c.textAlign = 'center';
    c.fillText('MOONFIELD', HOUSE.x - 30, 363);
    c.restore();
  }

  function drawChicken(c, ch) {
    const bob = Math.sin(ch.phase * 3) * 1.2;
    c.save();
    c.translate(ch.x, ch.y + bob);
    c.scale(ch.dir, 1);
    shadowEllipse(c, 0, 7, 9, 3, .22);
    c.fillStyle = '#f4ecd6';
    ell(c, 0, -2, 8, 7); c.fill();
    c.beginPath(); c.arc(6, -8, 4.5, 0, TAU); c.fill();
    c.fillStyle = '#d95345';
    c.beginPath(); c.arc(6, -12, 2, 0, TAU); c.fill();
    c.fillStyle = '#e9a63c';
    c.beginPath(); c.moveTo(10, -8); c.lineTo(15, -6.5); c.lineTo(10, -5); c.closePath(); c.fill();
    c.strokeStyle = '#d9a33c'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(-1, 4); c.lineTo(-1, 8); c.moveTo(3, 4); c.lineTo(3, 8); c.stroke();
    c.fillStyle = '#34291d';
    c.beginPath(); c.arc(7.5, -9, 1, 0, TAU); c.fill();
    c.restore();
  }

  function drawPlayer(c) {
    const p = state.player;
    const moving = p.moving;
    const bob = moving ? Math.sin(p.walk) * 1.7 : Math.sin(state.time * 2) * .6;
    const leg = moving ? Math.sin(p.walk) * 4 : 0;
    c.save();
    c.translate(p.x, p.y + bob);
    c.scale(p.facing, 1);
    shadowEllipse(c, 0, 12, 16, 6, .28);

    // legs
    c.fillStyle = '#3c4d63';
    rr(c, -9 + leg * .4, 2, 7, 14, 3); c.fill();
    rr(c, 2 - leg * .4, 2, 7, 14, 3); c.fill();
    c.fillStyle = '#5a3a25';
    rr(c, -10 + leg * .4, 12, 9, 5, 2); c.fill();
    rr(c, 1 - leg * .4, 12, 9, 5, 2); c.fill();

    // body / overalls
    c.fillStyle = '#f0dfb9';
    rr(c, -12, -20, 24, 24, 8); c.fill();
    c.fillStyle = '#4c7b73';
    rr(c, -11, -10, 22, 15, 5); c.fill();
    c.fillStyle = '#3d665f';
    rr(c, -11, -10, 22, 4, 2); c.fill();
    c.strokeStyle = '#4c7b73'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-8, -19); c.lineTo(-6, -9); c.moveTo(8, -19); c.lineTo(6, -9); c.stroke();
    // arms
    c.fillStyle = '#f0dfb9';
    rr(c, -16, -16, 5, 15, 2.5); c.fill();
    rr(c, 11, -16, 5, 15, 2.5); c.fill();
    c.fillStyle = '#d8b58e';
    c.beginPath(); c.arc(-13.5, -2, 2.8, 0, TAU); c.fill();
    c.beginPath(); c.arc(13.5, -2, 2.8, 0, TAU); c.fill();

    // neck + head
    c.fillStyle = '#e0b98d';
    rr(c, -4, -24, 8, 7, 3); c.fill();
    c.fillStyle = '#efc69b';
    c.beginPath(); c.arc(0, -31, 11, 0, TAU); c.fill();
    // hair
    c.fillStyle = '#704326';
    c.beginPath(); c.arc(-2, -35, 10, Math.PI * .9, Math.PI * 1.9); c.fill();
    c.fillStyle = '#8d5630';
    ell(c, -7, -33, 4, 6, -.3); c.fill();
    // face
    c.fillStyle = '#2d2017';
    c.beginPath(); c.arc(3, -31, 1.3, 0, TAU); c.fill();
    c.beginPath(); c.arc(8, -31, 1.3, 0, TAU); c.fill();
    c.fillStyle = 'rgba(211,112,91,.45)';
    ell(c, 7, -27, 2.4, 1.4); c.fill();

    // straw hat
    c.fillStyle = '#d7ac58';
    ell(c, 0, -41, 18, 5.5, -.05); c.fill();
    c.fillStyle = '#e8c777';
    c.beginPath(); c.ellipse(0, -47, 12, 8, 0, Math.PI, TAU); c.fill();
    c.fillStyle = '#b97f37';
    rr(c, -11, -43, 22, 4, 2); c.fill();
    c.strokeStyle = '#f0d58d'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(-15, -41); c.lineTo(-12, -39); c.stroke();

    // held item / slingshot at night
    if (state.phase === 'night') {
      c.strokeStyle = '#79502e'; c.lineWidth = 2.5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(14, -14); c.lineTo(19, -27); c.stroke();
      c.strokeStyle = '#d6c49c'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(19, -27); c.lineTo(15, -24); c.stroke();
      if (p.flash > 0) {
        c.fillStyle = '#fff0b3';
        c.globalAlpha = p.flash;
        c.beginPath(); c.arc(19, -27, 7, 0, TAU); c.fill();
        c.globalAlpha = 1;
      }
    } else {
      const seed = CROPS[state.selected];
      if (seed) {
        c.fillStyle = '#d8c188';
        c.beginPath(); c.arc(15, -6, 3, 0, TAU); c.fill();
        c.fillStyle = seed.tone;
        c.beginPath(); c.arc(15, -6, 1.5, 0, TAU); c.fill();
      }
    }
    c.restore();
  }

  function drawEnemy(c, e) {
    const cfg = ENEMY_TYPES[e.type];
    const bob = Math.sin(e.wobble) * (e.type === 'bat' ? 4 : 1.5);
    const squash = e.type === 'slime' ? 1 + Math.sin(e.wobble) * .07 : 1;
    c.save();
    c.translate(e.x, e.y + bob);
    const scale = e.type === 'boss' ? 1.2 : 1;
    c.scale(scale, scale);
    shadowEllipse(c, 0, e.radius * .72, e.radius * .9, e.radius * .36, .25);

    if (e.slowTimer > 0) {
      c.globalAlpha = .2 + Math.sin(state.time * 7) * .06;
      c.fillStyle = '#9fe6ff';
      c.beginPath(); c.arc(0, 0, e.radius + 8, 0, TAU); c.fill();
      c.globalAlpha = 1;
    }

    if (e.type === 'slime') {
      c.fillStyle = cfg.color;
      c.beginPath();
      c.ellipse(0, 2, e.radius * 1.05, e.radius * .82 * squash, 0, 0, TAU);
      c.fill();
      c.fillStyle = 'rgba(207,255,231,.32)';
      ell(c, -5, -3, 6, 4, -.3); c.fill();
      c.fillStyle = '#1c3a2d';
      c.beginPath(); c.arc(-4, -1, 2.2, 0, TAU); c.arc(5, -1, 2.2, 0, TAU); c.fill();
      c.fillStyle = '#e7fff2';
      c.beginPath(); c.arc(-4.7, -1.7, .7, 0, TAU); c.arc(4.3, -1.7, .7, 0, TAU); c.fill();
      c.strokeStyle = '#1c3a2d'; c.lineWidth = 1.2;
      c.beginPath(); c.arc(0, 4, 3, .2, Math.PI - .2); c.stroke();
      // little horn sprout
      c.strokeStyle = '#3b8b63'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(2, -11); c.quadraticCurveTo(7, -17, 10, -15); c.stroke();
    } else if (e.type === 'bat') {
      const flap = Math.sin(e.wobble * 1.8) * 7;
      c.fillStyle = '#6d5ab8';
      c.beginPath();
      c.moveTo(-4, -2); c.quadraticCurveTo(-20, -12 - flap, -25, -2); c.quadraticCurveTo(-18, 1, -10, 5); c.closePath(); c.fill();
      c.beginPath();
      c.moveTo(4, -2); c.quadraticCurveTo(20, -12 + flap, 25, -2); c.quadraticCurveTo(18, 1, 10, 5); c.closePath(); c.fill();
      c.fillStyle = cfg.color;
      c.beginPath(); c.arc(0, 0, e.radius, 0, TAU); c.fill();
      c.fillStyle = '#4a3a86';
      c.beginPath(); c.moveTo(-8, -9); c.lineTo(-4, -16); c.lineTo(-1, -8); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(8, -9); c.lineTo(4, -16); c.lineTo(1, -8); c.closePath(); c.fill();
      c.fillStyle = '#f5d85c';
      c.beginPath(); c.arc(-4, -1, 1.8, 0, TAU); c.arc(4, -1, 1.8, 0, TAU); c.fill();
      c.fillStyle = '#2b1c3c';
      c.beginPath(); c.arc(0, 4, 1.4, 0, TAU); c.fill();
    } else if (e.type === 'brute') {
      c.fillStyle = cfg.color;
      c.beginPath();
      c.ellipse(0, 3, e.radius * 1.1, e.radius * .95, 0, 0, TAU); c.fill();
      c.fillStyle = '#8e4536';
      c.beginPath(); c.moveTo(-14, -10); c.lineTo(-19, -24); c.lineTo(-7, -16); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(14, -10); c.lineTo(19, -24); c.lineTo(7, -16); c.closePath(); c.fill();
      c.fillStyle = '#2d1c18';
      c.beginPath(); c.arc(-6, -2, 3, 0, TAU); c.arc(6, -2, 3, 0, TAU); c.fill();
      c.fillStyle = '#ffb35f';
      c.beginPath(); c.arc(-6, -2, 1.4, 0, TAU); c.arc(6, -2, 1.4, 0, TAU); c.fill();
      c.fillStyle = '#f0e2bd';
      c.beginPath(); c.moveTo(-7, 7); c.lineTo(-3, 11); c.lineTo(1, 7); c.lineTo(5, 11); c.lineTo(8, 7); c.lineTo(7, 13); c.lineTo(-7, 13); c.closePath(); c.fill();
      c.fillStyle = '#6c3a2c';
      rr(c, -25, 4, 8, 13, 3); c.fill();
      rr(c, 17, 4, 8, 13, 3); c.fill();
    } else {
      // Hollow King
      c.fillStyle = 'rgba(74,53,102,.35)';
      c.beginPath(); c.arc(0, 0, e.radius + 12, 0, TAU); c.fill();
      c.fillStyle = cfg.color;
      c.beginPath();
      c.ellipse(0, 4, e.radius * .9, e.radius * 1.1, 0, 0, TAU); c.fill();
      // antlers
      c.strokeStyle = '#a8926e'; c.lineWidth = 4; c.lineCap = 'round';
      [[-1, 1], [1, 1]].forEach(([dir]) => {
        c.beginPath();
        c.moveTo(dir * 8, -20);
        c.quadraticCurveTo(dir * 24, -36, dir * 19, -52);
        c.moveTo(dir * 16, -37);
        c.lineTo(dir * 29, -43);
        c.moveTo(dir * 13, -28);
        c.lineTo(dir * 26, -27);
        c.stroke();
      });
      c.fillStyle = '#0d0a14';
      ell(c, -8, -4, 5, 6); c.fill();
      ell(c, 8, -4, 5, 6); c.fill();
      c.fillStyle = '#e9c96c';
      c.shadowColor = '#ffd75f'; c.shadowBlur = 9;
      c.beginPath(); c.arc(-8, -3, 2.3, 0, TAU); c.arc(8, -3, 2.3, 0, TAU); c.fill();
      c.shadowBlur = 0;
      c.strokeStyle = '#0d0a14'; c.lineWidth = 2;
      c.beginPath(); c.arc(0, 11, 7, .15, Math.PI - .15); c.stroke();
      c.fillStyle = 'rgba(119,92,160,.5)';
      c.beginPath(); c.arc(0, 4, e.radius * .65, 0, TAU); c.fill();
    }

    if (e.hitFlash > 0) {
      c.globalAlpha = Math.min(.85, e.hitFlash * 6);
      c.fillStyle = '#fffbe9';
      c.beginPath(); c.arc(0, 0, e.radius + 2, 0, TAU); c.fill();
      c.globalAlpha = 1;
    }
    c.restore();

    if (e.hp < e.maxHp) {
      const w = e.type === 'boss' ? 72 : 34;
      const x = e.x - w / 2, y = e.y - e.radius - (e.type === 'boss' ? 28 : 17);
      c.fillStyle = 'rgba(12,9,18,.6)';
      rr(c, x, y, w, 4, 2); c.fill();
      c.fillStyle = e.type === 'boss' ? '#c88bdc' : '#e07a6b';
      rr(c, x, y, w * clamp(e.hp / e.maxHp, 0, 1), 4, 2); c.fill();
    }
    if (state.focus === e) {
      c.save();
      c.strokeStyle = '#f5dd9c'; c.lineWidth = 1.5;
      c.setLineDash([5, 4]);
      c.beginPath(); c.arc(e.x, e.y, e.radius + 10, state.time, state.time + TAU); c.stroke();
      c.restore();
    }
  }

  function drawProjectiles(c) {
    for (const p of state.projectiles) {
      c.save();
      c.globalAlpha = .35;
      c.fillStyle = p.color;
      ell(c, p.x, p.y, 5, 3); c.fill();
      c.globalAlpha = 1;
      const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, 6);
      g.addColorStop(0, '#fffbe4');
      g.addColorStop(.35, p.color);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g;
      c.beginPath(); c.arc(p.x, p.y, 6, 0, TAU); c.fill();
      c.restore();
    }
  }

  function drawBeams(c) {
    for (const b of state.beams) {
      const a = b.life / b.maxLife;
      c.save();
      c.globalAlpha = a;
      c.strokeStyle = b.color; c.lineWidth = b.width;
      c.shadowColor = b.color; c.shadowBlur = 14;
      c.beginPath(); c.moveTo(b.x1, b.y1); c.lineTo(b.x2, b.y2); c.stroke();
      c.strokeStyle = '#fffbe2'; c.lineWidth = Math.max(1, b.width * .3);
      c.beginPath(); c.moveTo(b.x1, b.y1); c.lineTo(b.x2, b.y2); c.stroke();
      c.restore();
    }
  }

  function drawRings(c) {
    for (const r of state.rings) {
      const a = r.life / r.maxLife;
      c.save();
      c.globalAlpha = a * .8;
      c.strokeStyle = r.color;
      c.lineWidth = r.width * a;
      c.beginPath(); c.arc(r.x, r.y, r.r, 0, TAU); c.stroke();
      c.restore();
    }
  }

  function drawParticles(c) {
    for (const p of state.particles) {
      const a = clamp(p.life / p.maxLife, 0, 1);
      c.save();
      c.globalAlpha = a;
      c.fillStyle = p.color;
      if (p.type === 'spark') {
        c.translate(p.x, p.y); c.rotate(p.rot);
        c.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.6);
      } else if (p.type === 'leaf') {
        c.translate(p.x, p.y); c.rotate(p.rot);
        c.beginPath(); c.ellipse(0, 0, p.size * 1.5, p.size * .65, 0, 0, TAU); c.fill();
      } else if (p.type === 'smoke') {
        c.globalAlpha = a * .38;
        c.beginPath(); c.arc(p.x, p.y, p.size * (1.6 - a * .4), 0, TAU); c.fill();
      } else if (p.type === 'drop') {
        c.beginPath(); c.ellipse(p.x, p.y, p.size * .55, p.size, 0, 0, TAU); c.fill();
      } else if (p.type === 'star') {
        c.translate(p.x, p.y); c.rotate(p.rot);
        c.beginPath();
        c.moveTo(0, -p.size * 1.5); c.lineTo(p.size * .45, -p.size * .45);
        c.lineTo(p.size * 1.5, 0); c.lineTo(p.size * .45, p.size * .45);
        c.lineTo(0, p.size * 1.5); c.lineTo(-p.size * .45, p.size * .45);
        c.lineTo(-p.size * 1.5, 0); c.lineTo(-p.size * .45, -p.size * .45);
        c.closePath(); c.fill();
      } else {
        c.beginPath(); c.arc(p.x, p.y, p.size * a, 0, TAU); c.fill();
      }
      c.restore();
    }
    for (const f of state.floaters) {
      const a = clamp(f.life / f.maxLife, 0, 1);
      c.save();
      c.globalAlpha = a;
      c.fillStyle = f.color;
      c.font = '700 12px "Trebuchet MS", sans-serif';
      c.textAlign = 'center';
      c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 4;
      c.fillText(f.text, f.x, f.y);
      c.restore();
    }
  }

  function drawAmbient(c) {
    const day = state.phase === 'day';
    if (day) {
      state.butterflies.forEach((b, i) => {
        const x = b.x + Math.sin(state.time * b.speed + b.phase) * 35;
        const y = b.y + Math.cos(state.time * b.speed * .7 + b.phase) * 18;
        const flap = Math.abs(Math.sin(state.time * 9 + i));
        c.save();
        c.translate(x, y);
        c.globalAlpha = .7;
        c.fillStyle = b.color;
        c.beginPath(); c.ellipse(-3, 0, 3.5, 2 + flap * 2, -.5, 0, TAU); c.fill();
        c.beginPath(); c.ellipse(3, 0, 3.5, 2 + flap * 2, .5, 0, TAU); c.fill();
        c.restore();
      });
    } else {
      state.fireflies.forEach((f, i) => {
        const x = f.x + Math.sin(state.time * f.speed + f.phase) * 28;
        const y = f.y + Math.cos(state.time * f.speed * .8 + f.phase * 1.3) * 16;
        const a = .25 + (Math.sin(state.time * 2 + f.phase) * .5 + .5) * .75;
        c.save();
        c.globalAlpha = a;
        c.fillStyle = '#e8ff9b';
        c.shadowColor = '#d8ff72'; c.shadowBlur = 8;
        c.beginPath(); c.arc(x, y, f.r, 0, TAU); c.fill();
        c.restore();
      });
    }
    // gentle floating pollen by day
    if (day) {
      c.save();
      c.fillStyle = 'rgba(255,247,203,.45)';
      for (let i = 0; i < 20; i++) {
        const x = ((i * 167 + state.time * (8 + i % 4)) % W);
        const y = 80 + ((i * 93 + Math.sin(state.time * .5 + i) * 20) % 560);
        c.beginPath(); c.arc(x, y, .9, 0, TAU); c.fill();
      }
      c.restore();
    }
  }

  function drawLighting(c) {
    const night = state.phase === 'night';
    const dawn = state.phase === 'dawn';
    const dusk = state.phase === 'day' ? clamp((12 - state.timeLeft) / 12, 0, 1) : 0;
    const dark = night ? .55 : dawn ? .2 : dusk * .28;
    if (dark > 0.002) {
      c.save();
      c.fillStyle = night ? `rgba(6,11,31,${dark})` : `rgba(19,15,42,${dark})`;
      c.fillRect(0, 0, W, H);
      if (dusk > 0 && state.phase === 'day') {
        c.fillStyle = `rgba(148,71,37,${dusk * .12})`;
        c.fillRect(0, 0, W, H);
      }
      c.restore();
    }
    if (!night && !dawn && dusk <= 0.01) return;

    c.save();
    c.globalCompositeOperation = 'lighter';
    const glow = (x, y, r, color, alpha = .5) => {
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, color + Math.round(alpha * 255).toString(16).padStart(2, '0'));
      g.addColorStop(.5, color + Math.round(alpha * .35 * 255).toString(16).padStart(2, '0'));
      g.addColorStop(1, color + '00');
      c.fillStyle = g;
      c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    };
    if (night || dawn) {
      glow(HOUSE.x + 49, 301, 92, '#ffcf72', .48);
      glow(HOUSE.x + 171, 301, 92, '#ffcf72', .48);
      glow(HOUSE.x + 151, 324, 48, '#ffd88e', .34);
      glow(HOUSE.x + 120, 56, 34, '#ffce6d', .2);
      glow(state.player.x, state.player.y - 16, 70, '#ffdc8f', .22);
    }
    for (const pad of state.pads) {
      if (!pad.tower) continue;
      const cfg = TOWERS[pad.tower.type];
      glow(pad.x, pad.y - 24, 54, cfg.color, night ? .35 : .12);
    }
    if (night) {
      state.fireflies.forEach(f => {
        const x = f.x + Math.sin(state.time * f.speed + f.phase) * 28;
        const y = f.y + Math.cos(state.time * f.speed * .8 + f.phase * 1.3) * 16;
        glow(x, y, 16, '#e6ff9a', .15);
      });
    }
    c.restore();

    if (state.redFlash > 0) {
      c.save();
      c.fillStyle = `rgba(142,27,27,${state.redFlash * .26})`;
      c.fillRect(0, 0, W, H);
      c.restore();
    }
    if (state.flash > 0) {
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.fillStyle = `rgba(154,186,255,${state.flash * .22})`;
      c.fillRect(0, 0, W, H);
      c.restore();
    }
  }

  function drawWorldUI(c) {
    // a soft ring around a hovered empty pad
    if (state.hover.pad && !state.hover.pad.tower && state.phase === 'day') {
      c.save();
      c.globalAlpha = .3 + Math.sin(state.time * 4) * .1;
      c.strokeStyle = '#ffe19b';
      c.lineWidth = 1.4;
      c.setLineDash([4, 5]);
      c.beginPath(); c.arc(state.hover.pad.x, state.hover.pad.y + 4, 34, 0, TAU); c.stroke();
      c.restore();
    }
    // moonburst-ready glimmer on the farmer
    if (state.phase === 'night' && state.moonCd <= 0) {
      c.save();
      c.globalAlpha = .18 + Math.sin(state.time * 3) * .08;
      c.strokeStyle = '#bfd7ff';
      c.lineWidth = 1.2;
      c.beginPath(); c.arc(state.player.x, state.player.y - 12, 26 + Math.sin(state.time * 2) * 3, 0, TAU); c.stroke();
      c.restore();
    }
  }

  function drawScreenUI() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // vignette
    const vg = ctx.createRadialGradient(cw * .5, ch * .48, Math.min(cw, ch) * .25, cw * .5, ch * .48, Math.max(cw, ch) * .72);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, state.phase === 'night' ? 'rgba(2,6,17,.52)' : 'rgba(7,14,8,.34)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, cw, ch);

    if (state.mode === 'menu') return;
    const tip = getTooltip();
    if (!tip || !state.mouse.active) return;
    const wx = tip.x, wy = tip.y;
    const sx = (wx - camera.x) * camera.zoom;
    const sy = (wy - camera.y) * camera.zoom;
    if (sx < -80 || sy < -80 || sx > cw + 80 || sy > ch + 80) return;
    ctx.save();
    ctx.font = '600 10px "Trebuchet MS", sans-serif';
    const tw = Math.max(ctx.measureText(tip.title).width, ctx.measureText(tip.sub).width) + 22;
    const bw = Math.max(124, tw), bh = 42;
    let bx = clamp(sx + 16, 8, cw - bw - 8);
    let by = clamp(sy - 58, 8, ch - bh - 8);
    ctx.fillStyle = 'rgba(12,20,14,.93)';
    rr(ctx, bx, by, bw, bh, 8); ctx.fill();
    ctx.strokeStyle = 'rgba(241,211,145,.3)'; ctx.lineWidth = 1;
    rr(ctx, bx, by, bw, bh, 8); ctx.stroke();
    ctx.fillStyle = '#f6e6be';
    ctx.font = '600 10px "Trebuchet MS", sans-serif';
    ctx.fillText(tip.title, bx + 11, by + 17);
    ctx.fillStyle = tip.color || '#a8a486';
    ctx.font = '9px "Trebuchet MS", sans-serif';
    ctx.fillText(tip.sub, bx + 11, by + 31);
    ctx.restore();
  }

  function getTooltip() {
    if (state.mode !== 'playing') return null;
    const h = state.hover;
    if (h.plot) {
      const p = h.plot;
      if (p.crop) {
        const data = CROPS[p.crop];
        if (p.growth >= 1) {
          return { x: state.mouse.x, y: state.mouse.y, title: `${data.name} — ripe!`, sub: `Click to harvest +${data.value}c`, color: '#ffe18b' };
        }
        return {
          x: state.mouse.x, y: state.mouse.y,
          title: `${data.name} — ${Math.floor(p.growth * 100)}%`,
          sub: p.tended ? 'Growing. The soil is tended.' : 'Click once to tend (+12% growth)',
          color: '#a9e2cf'
        };
      }
      const seed = CROPS[state.selected];
      return {
        x: state.mouse.x, y: state.mouse.y,
        title: seed ? `Plant ${seed.name}` : 'Empty soil',
        sub: seed ? `${seed.cost} coins · ripens in ${seed.grow}s` : 'Choose a seed from the toolbelt',
        color: '#e8c57e'
      };
    }
    if (h.pad) {
      const p = h.pad;
      if (p.tower) {
        const t = p.tower, cfg = TOWERS[t.type];
        return {
          x: state.mouse.x, y: state.mouse.y,
          title: `${cfg.name} — Lv.${t.level}`,
          sub: t.level >= 3 ? 'Fully grown' : `Click to upgrade · ${upgradeCost(t)}c`,
          color: t.level >= 3 ? '#a9e2cf' : '#ffe18b'
        };
      }
      const tower = TOWERS[state.selected];
      return {
        x: state.mouse.x, y: state.mouse.y,
        title: tower ? `Build ${tower.name}` : 'Stone pad',
        sub: tower ? `${tower.cost} coins · click to build` : 'Choose a tower from the toolbelt',
        color: '#e8c57e'
      };
    }
    if (h.enemy) {
      const e = h.enemy;
      return {
        x: state.mouse.x, y: state.mouse.y,
        title: e.type === 'boss' ? 'The Hollow King' : e.type[0].toUpperCase() + e.type.slice(1),
        sub: `${Math.max(0, Math.ceil(e.hp))} / ${e.maxHp} HP · click to focus`,
        color: '#f0b4a5'
      };
    }
    return null;
  }

  // ---------- main loop ----------
  let lastTime = performance.now();
  let loopScheduled = false;

  function scheduleFrame() {
    if (loopScheduled) return;
    loopScheduled = true;
    requestAnimationFrame(now => {
      loopScheduled = false;
      frame(now);
    });
  }

  function frame(now) {
    const dt = Math.min(0.034, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    update(dt);
    render();
    updateHud();
    scheduleFrame();
  }

  // ---------- boot ----------
  function boot() {
    state = createState('menu');
    decorateMenu();
    document.body.classList.add('menu');
    resizeCanvas();
    updateHud(true);
    requestAnimationFrame(frame);
    if (new URLSearchParams(location.search).has('debug')) {
      window.__moonfield = {
        state: () => state,
        addCoins: n => { state.coins += n; updateHud(true); },
        setDay: n => { state.day = clamp(n, 1, MAX_NIGHTS); updateHud(true); },
        skipNight: () => {
          if (state.phase !== 'night') return;
          state.waveIndex = state.totalWaves - 1;
          state.spawnQueue = [];
          state.enemies.forEach(e => { e.dead = true; });
          state.enemies = [];
          state.waveState = 'cleared';
          state.waveTimer = 0.1;
        },
        forceNight: () => { if (state.mode === 'playing' && state.phase === 'day') startNight(); },
        giveTower: (type, i) => {
          const pad = state.pads[i];
          if (pad) pad.tower = { type, level: 3, cd: 0, glow: 1, pulse: 0 };
          updateHud(true);
        },
        openEnd: v => { if (v) showVictory(); else showGameOver(); }
      };
    }
  }

  boot();
})();



