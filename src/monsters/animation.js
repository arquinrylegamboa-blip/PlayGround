import * as THREE from 'three';

/* Procedural performance system. Each titan family has a distinct gait, idle
   language and attack vocabulary layered on top of a shared rig. */

const TAU = Math.PI * 2;

function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
function easeIn(t) { return t * t * t; }
function smooth(t) { return t * t * (3 - 2 * t); }
function clamp01(t) { return Math.max(0, Math.min(1, t)); }

function base(rig, obj) {
  return rig.bases.get(obj) || { x: 0, y: 0, z: 0 };
}
function rot(rig, obj, x = 0, y = 0, z = 0) {
  if (!obj) return;
  const b = base(rig, obj);
  obj.rotation.set(b.x + x, b.y + y, b.z + z);
}

function resetRig(rig) {
  const refs = [
    rig.pelvis, rig.torso, rig.neck, rig.head, rig.jaw,
    rig.armL?.root, rig.armL?.upper, rig.armL?.end,
    rig.armR?.root, rig.armR?.upper, rig.armR?.end,
    rig.legL?.root, rig.legL?.upper, rig.legL?.end,
    rig.legR?.root, rig.legR?.upper, rig.legR?.end,
  ];
  for (const r of refs) if (r) rot(rig, r, 0, 0, 0);
  for (const s of rig.tail || []) rot(rig, s, 0, 0, 0);
  for (const s of rig.segments || []) rot(rig, s, 0, 0, 0);
  for (const s of rig.tentacles || []) for (const t of s) rot(rig, t, 0, 0, 0);
  for (const n of rig.necks || []) {
    for (const s of n.chain) rot(rig, s, 0, 0, 0);
    rot(rig, n.head, 0, 0, 0);
    rot(rig, n.jaw, 0, 0, 0);
  }
  for (const w of [rig.wingL, rig.wingR, rig.wingL2, rig.wingR2]) if (w) rot(rig, w, 0, 0, 0);
  for (const l of rig.legs || []) {
    rot(rig, l.base, 0, 0, 0);
    rot(rig, l.limb.root, 0, 0, 0);
    rot(rig, l.limb.upper, 0, 0, 0);
  }
  for (const key of Object.keys(rig)) {
    if (/^leg[FLR]/.test(key) && rig[key] && rig[key].root) {
      rot(rig, rig[key].root, 0, 0, 0);
      rot(rig, rig[key].upper, 0, 0, 0);
      rot(rig, rig[key].end, 0, 0, 0);
    }
  }
  if (rig.axe) rot(rig, rig.axe, 0, 0, 0);
  rig.visual.position.set(0, 0, 0);
}

function swayTail(rig, time, amp = 0.05, speed = 1.3, phase = 0) {
  (rig.tail || []).forEach((s, i) => {
    rot(rig, s, 0, Math.sin(time * speed - i * 0.45 + phase) * amp, 0);
  });
}

function flapWings(rig, time, amp = 0.1, speed = 1.2, spread = 0) {
  const f = Math.sin(time * speed) * amp + spread;
  if (rig.wingL) rot(rig, rig.wingL, 0, 0, -f);
  if (rig.wingR) rot(rig, rig.wingR, 0, 0, f);
}

function bipedWalk(rig, state, time, opt = {}) {
  const p = state.walkPhase || 0;
  const amp = opt.amp ?? 0.5;
  const speed = state.speed || 0;
  const running = state.running;
  const bob = Math.abs(Math.sin(p)) * (running ? 0.14 : 0.09);
  rig.visual.position.y = bob;
  const legSwing = Math.sin(p) * amp * (running ? 1.25 : 1);
  rot(rig, rig.legL?.root, legSwing, 0, 0);
  rot(rig, rig.legR?.root, -legSwing, 0, 0);
  rot(rig, rig.legL?.upper, Math.max(0, -Math.sin(p)) * 0.7, 0, 0);
  rot(rig, rig.legR?.upper, Math.max(0, Math.sin(p)) * 0.7, 0, 0);
  rot(rig, rig.legL?.end, -Math.max(0, -Math.sin(p)) * 0.3, 0, 0);
  rot(rig, rig.legR?.end, -Math.max(0, Math.sin(p)) * 0.3, 0, 0);
  const armSwing = Math.sin(p) * (opt.armAmp ?? 0.35);
  rot(rig, rig.armL?.root, -armSwing, 0, opt.armOut ?? 0);
  rot(rig, rig.armR?.root, armSwing, 0, -(opt.armOut ?? 0));
  rot(rig, rig.torso, 0.02 * Math.sin(p * 2), 0, Math.sin(p) * 0.035);
  rot(rig, rig.pelvis, 0, 0, Math.sin(p) * 0.03);
  rot(rig, rig.neck, -0.03 * Math.sin(p * 2), 0, -Math.sin(p) * 0.02);
  rot(rig, rig.head, 0.02 * Math.sin(p * 2 + 1), Math.sin(time * 0.7) * 0.05, 0);
  swayTail(rig, time, 0.07 + speed * 0.0015, 1.5, p * 0.3);
  return bob;
}

function bipedIdle(rig, state, time) {
  const breathe = Math.sin(time * 1.15) * 0.02;
  rig.visual.position.y = breathe;
  rot(rig, rig.torso, breathe * 0.8, Math.sin(time * 0.35) * 0.025, Math.sin(time * 0.5) * 0.02);
  rot(rig, rig.neck, -breathe, Math.sin(time * 0.45) * 0.06, 0);
  rot(rig, rig.head, Math.sin(time * 0.6) * 0.04, Math.sin(time * 0.38) * 0.18, 0);
  rot(rig, rig.armL?.root, Math.sin(time * 0.7) * 0.04, 0, Math.sin(time * 0.5) * 0.03);
  rot(rig, rig.armR?.root, Math.sin(time * 0.66 + 1) * 0.04, 0, -Math.sin(time * 0.5) * 0.03);
  swayTail(rig, time, 0.06, 0.8);
}

function quadWalk(rig, state, time, opt = {}) {
  const p = state.walkPhase || 0;
  const amp = opt.amp ?? 0.42;
  const keys = ['legFL', 'legFR', 'legBL', 'legBR'];
  const phases = opt.phases || [0, Math.PI, Math.PI, 0];
  for (let i = 0; i < keys.length; i++) {
    const l = rig[keys[i]];
    if (!l) continue;
    const a = Math.sin(p + phases[i]) * amp;
    rot(rig, l.root, a, 0, 0);
    rot(rig, l.upper, Math.max(0, -a) * 0.8, 0, 0);
    rot(rig, l.end, -Math.max(0, -a) * 0.25, 0, 0);
  }
  rig.visual.position.y = Math.abs(Math.sin(p * 2)) * (opt.bob ?? 0.06);
  rot(rig, rig.torso, Math.sin(p * 2) * 0.02, 0, Math.sin(p) * 0.02);
  rot(rig, rig.neck, -Math.sin(p * 2) * 0.03, 0, 0);
  rot(rig, rig.head, Math.sin(p * 2 + 0.6) * 0.02, Math.sin(time * 0.5) * 0.04, 0);
  swayTail(rig, time, opt.tail ?? 0.07, 1.4, p * 0.3);
}

function quadIdle(rig, time, opt = {}) {
  const breathe = Math.sin(time * (opt.speed ?? 1.05)) * 0.02;
  rig.visual.position.y = breathe;
  rot(rig, rig.torso, breathe * 0.8, Math.sin(time * 0.35) * 0.02, Math.sin(time * 0.45) * 0.015);
  rot(rig, rig.neck, -breathe + Math.sin(time * 0.55) * 0.03, Math.sin(time * 0.4) * 0.08, 0);
  rot(rig, rig.head, Math.sin(time * 0.6) * 0.04, Math.sin(time * 0.34) * 0.14, 0);
  swayTail(rig, time, opt.tail ?? 0.06, 0.8);
}

function applyPunch(rig, p, family, alternate = false) {
  const w = smooth(clamp01(p / 0.32));
  const strike = smooth(clamp01((p - 0.32) / 0.16));
  const rec = smooth(clamp01((p - 0.55) / 0.45));
  const arm = alternate ? rig.armR : rig.armL;
  const other = alternate ? rig.armL : rig.armR;
  if (arm) {
    rot(rig, arm.root, 0.7 * w - 1.9 * strike + 1.2 * rec, 0, 0.2 * w);
    rot(rig, arm.upper, -0.4 * w + 0.8 * strike - 0.4 * rec, 0, 0);
  }
  if (other) rot(rig, other.root, 0.25 * strike, 0, 0);
  rot(rig, rig.torso, -0.1 * w + 0.3 * strike, alternate ? -0.35 * strike : 0.35 * strike, 0);
  rot(rig, rig.neck, 0.08 * strike, 0, 0);
  if (family === 'kong') {
    rot(rig, rig.torso, -0.15 * w + 0.25 * strike, 0, 0);
    rot(rig, rig.pelvis, 0, alternate ? -0.18 * strike : 0.18 * strike, 0);
  } else if (family === 'gigan') {
    if (rig.saw) rig.saw.rotation.z = 5 * strike;
    rot(rig, rig.neck, 0.1 * strike, 0.35 * strike, 0);
    rig.visual.position.y = 0.06 * strike;
  } else if (family === 'megalon') {
    if (rig.armL) rot(rig, rig.armL.root, -0.5 * w - 0.9 * strike, 0, -0.15);
    if (rig.armR) rot(rig, rig.armR.root, -0.5 * w - 0.9 * strike, 0, 0.15);
    for (const d of [rig.drillL, rig.drillR]) if (d) d.rotation.z = 9 * strike;
    rot(rig, rig.torso, 0.12 * strike, 0, 0);
  } else if (family === 'hedorah') {
    rot(rig, rig.torso, -0.05 * w + 0.12 * strike, alternate ? -0.2 * strike : 0.2 * strike, 0.08 * strike);
    rig.visual.position.y = -0.05 * strike;
    if (rig.armL) rot(rig, rig.armL.root, 0.4 * w, 0, -0.5 * w - 0.3 * strike);
    if (rig.armR) rot(rig, rig.armR.root, 0.4 * w, 0, 0.5 * w + 0.3 * strike);
  } else if (family === 'biollante') {
    (rig.tentacles || []).forEach((t, ti) => t.forEach((s, i) => rot(rig, s, 0.45 * strike, 0, Math.sin(ti + i + p * 8) * 0.35 * strike)));
    (rig.necks || []).forEach((n, i) => {
      n.chain.forEach((s, j) => rot(rig, s, -0.12 * strike - 0.05 * w, 0, (i - 1) * 0.08 * strike));
      rot(rig, n.jaw, 0.35 * strike, 0, 0);
    });
    rot(rig, rig.torso, -0.08 * w + 0.2 * strike, 0, 0);
  } else if (family === 'battra') {
    flapWings(rig, 0, 0, 0, -0.45 * strike);
    if (rig.wingL2) rot(rig, rig.wingL2, 0, 0, -0.5 * strike);
    if (rig.wingR2) rot(rig, rig.wingR2, 0, 0, 0.5 * strike);
    rot(rig, rig.neck, 0.12 * strike, 0, 0);
  } else if (family === 'spacegodzilla') {
    for (const c of [rig.crystalL, rig.crystalR]) if (c) rot(rig, c, -0.25 * strike, 0, 0);
    rig.visual.position.y = 0.05 * strike;
  } else if (family === 'megaguirus') {
    if (rig.legL) { rot(rig, rig.legL.root, -0.6 * w - 0.6 * strike, 0, -0.2 * strike); rot(rig, rig.legL.upper, 0.45 * strike, 0, 0); }
    if (rig.legR) { rot(rig, rig.legR.root, -0.6 * w - 0.6 * strike, 0, 0.2 * strike); rot(rig, rig.legR.upper, 0.45 * strike, 0, 0); }
    flapWings(rig, 0, 0, 0, -0.4 * strike);
    rot(rig, rig.neck, 0.18 * strike, 0, 0);
  } else if (family === 'kumonga') {
    (rig.legs || []).forEach((l) => {
      if (l.index > 1) return;
      rot(rig, l.limb.root, -0.55 * w - 0.55 * strike, 0, 0);
      rot(rig, l.limb.upper, 0.4 * w + 0.4 * strike, 0, 0);
    });
    rot(rig, rig.neck, 0.18 * strike, 0, 0);
    rot(rig, rig.jaw, 0.3 * strike, 0, 0);
  }
}

function applyHeavy(rig, p, family, def) {
  const w = smooth(clamp01(p / 0.4));
  const strike = smooth(clamp01((p - 0.4) / 0.15));
  const rec = smooth(clamp01((p - 0.58) / 0.42));
  if (family === 'godzilla' || family === 'mecha') {
    // tail slam / rocket kick
    if (family === 'godzilla') {
      rot(rig, rig.pelvis, 0, -0.55 * w + 0.9 * strike - 0.35 * rec, 0);
      (rig.tail || []).forEach((s, i) => rot(rig, s, 0.05 * w, -0.2 * w + 0.55 * strike * (1 - i * 0.06), 0));
      rot(rig, rig.torso, 0.1 * w, 0.3 * strike, 0);
    } else {
      rot(rig, rig.legR?.root, -0.2 * w - 1.6 * strike + 0.6 * rec, 0, 0);
      rot(rig, rig.legR?.upper, 0.3 * w + 1.0 * strike, 0, 0);
      rot(rig, rig.torso, 0.3 * w - 0.2 * strike, 0, 0);
    }
  } else if (family === 'kong') {
    rot(rig, rig.armL?.root, 1.0 * w - 2.7 * strike + 1.4 * rec, 0, 0.2);
    rot(rig, rig.armR?.root, 1.0 * w - 2.7 * strike + 1.4 * rec, 0, -0.2);
    rot(rig, rig.torso, -0.35 * w + 0.55 * strike - 0.2 * rec, 0, 0);
    rot(rig, rig.neck, -0.2 * w + 0.3 * strike, 0, 0);
  } else if (family === 'ghidorah') {
    (rig.necks || []).forEach((n, i) => {
      n.chain.forEach((s, j) => rot(rig, s, (i === 1 ? -0.4 : -0.2) * w + 0.6 * strike, 0, (i - 1) * 0.2 * strike));
    });
    rot(rig, rig.torso, -0.2 * w + 0.4 * strike, 0, 0);
    flapWings(rig, 0, 0.25, 0, 0.35 * strike);
  } else if (family === 'rodan' || family === 'mothra') {
    flapWings(rig, 0, 0.6, 0, 0.4 * w - 0.5 * strike);
    rot(rig, rig.torso, -0.2 * w + 0.3 * strike, 0, 0);
    rot(rig, rig.neck, -0.2 * w + 0.5 * strike, 0, 0);
  } else if (family === 'shimo') {
    rot(rig, rig.torso, -0.2 * w + 0.4 * strike, 0, 0);
    rot(rig, rig.neck, -0.25 * w + 0.5 * strike, 0, 0);
    for (const key of ['legFL', 'legFR', 'legBL', 'legBR']) {
      const l = rig[key];
      if (l) rot(rig, l.root, -0.2 * w + 0.3 * strike, 0, 0);
    }
  } else if (family === 'scylla') {
    (rig.tentacles || []).forEach((t, ti) => t.forEach((s, i) => rot(rig, s, 0.2 * w + 0.5 * strike, 0, Math.sin(ti + i) * 0.3 * strike)));
    rot(rig, rig.torso, -0.2 * w + 0.3 * strike, 0, 0);
  } else if (family === 'tiamat') {
    (rig.segments || []).forEach((s, i) => rot(rig, s, -0.2 * w + 0.5 * strike, 0.2 * strike * Math.sin(i), 0));
    rot(rig, rig.neck, 0, 0, 0);
  } else if (family === 'behemoth') {
    rot(rig, rig.torso, -0.32 * w + 0.6 * strike - 0.15 * rec, 0, 0);
    rot(rig, rig.neck, -0.3 * w + 0.65 * strike, 0, 0);
    rot(rig, rig.head, 0.2 * w - 0.35 * strike, 0, 0);
    for (const k of ['legFL', 'legFR']) {
      const l = rig[k];
      if (l) { rot(rig, l.root, -0.25 * w - 0.7 * strike, 0, 0); rot(rig, l.upper, 0.3 * w + 0.5 * strike, 0, 0); }
    }
  } else if (family === 'methuselah') {
    rot(rig, rig.pelvis, 0, 0, Math.sin(strike * Math.PI) * 0.16);
    rot(rig, rig.torso, 0.3 * w - 0.5 * strike + 0.1 * rec, 0, 0);
    rot(rig, rig.neck, 0.25 * w - 0.5 * strike, 0, 0);
    for (const k of ['legFL', 'legFR', 'legBL', 'legBR']) {
      const l = rig[k];
      if (l) rot(rig, l.root, 0.2 * w + 0.35 * strike, 0, 0);
    }
  } else if (family === 'muto') {
    rot(rig, rig.armL?.root, 0.6 * w - 2.2 * strike + 0.9 * rec, 0, 0.2);
    rot(rig, rig.armR?.root, 0.6 * w - 2.2 * strike + 0.9 * rec, 0, -0.2);
    rot(rig, rig.torso, -0.2 * w + 0.35 * strike, 0, 0);
    rot(rig, rig.neck, 0.2 * w - 0.3 * strike, 0, 0);
    flapWings(rig, 0, 0.3, 0, 0.25 * strike);
  } else if (family === 'skullcrawler') {
    rot(rig, rig.torso, -0.25 * w + 0.55 * strike, 0, 0);
    rot(rig, rig.neck, 0.25 * w - 0.55 * strike, 0, 0);
    rot(rig, rig.head, 0.2 * w - 0.35 * strike, 0, 0);
    rot(rig, rig.jaw, 0.35 * strike, 0, 0);
    for (const k of ['legFL', 'legFR']) {
      const l = rig[k];
      if (l) { rot(rig, l.root, -0.5 * strike, 0, 0); rot(rig, l.upper, 0.5 * strike, 0, 0); }
    }
  } else if (family === 'warbat') {
    (rig.segments || []).forEach((s, i) => rot(rig, s, -0.25 * w + 0.45 * strike, 0.25 * strike * Math.sin(i * 1.7), 0));
    rot(rig, rig.neck, 0, 0, 0);
    flapWings(rig, 0, 0.5, 0, 0.45 * w - 0.5 * strike);
    rot(rig, rig.jaw, 0.5 * strike, 0, 0);
  } else if (family === 'anguirus') {
    rot(rig, rig.pelvis, 0, -0.45 * w + 0.75 * strike, 0);
    (rig.tail || []).forEach((s, i) => rot(rig, s, 0.05 * w, -0.25 * w + 0.55 * strike * (1 - i * 0.06), 0));
    rot(rig, rig.torso, 0.15 * w, 0.25 * strike, 0);
    rot(rig, rig.neck, 0.15 * w, -0.2 * strike, 0);
  } else if (family === 'baragon') {
    rot(rig, rig.torso, -0.2 * w + 0.35 * strike, 0, 0);
    rot(rig, rig.neck, -0.25 * w + 0.5 * strike, 0, 0);
    rot(rig, rig.head, 0.2 * w - 0.4 * strike, 0, 0);
    rot(rig, rig.jaw, 0.4 * strike, 0, 0);
    for (const k of ['legFL', 'legFR']) {
      const l = rig[k];
      if (l) rot(rig, l.root, -0.4 * strike, 0, 0);
    }
  } else if (family === 'destoroyah') {
    rot(rig, rig.armR?.root, 0.8 * w - 2.5 * strike + 1.1 * rec, 0, 0.25);
    rot(rig, rig.armL?.root, 0.4 * w - 0.9 * strike, 0, -0.2);
    rot(rig, rig.torso, -0.25 * w + 0.45 * strike, -0.35 * strike, 0);
    rot(rig, rig.neck, 0.2 * w - 0.35 * strike, 0.25 * strike, 0);
    flapWings(rig, 0, 0.45, 0, 0.4 * w - 0.35 * strike);
    (rig.tail || []).forEach((s, i) => rot(rig, s, 0.08 * w, 0.35 * strike * (1 - i * 0.05), 0));
  } else if (family === 'gigan') {
    // twin hook windmill
    rot(rig, rig.armR?.root, 0.9 * w - 2.6 * strike + 1.0 * rec, 0, 0.3);
    rot(rig, rig.armL?.root, 0.5 * w - 1.2 * strike, 0, -0.25);
    rot(rig, rig.torso, -0.3 * w + 0.45 * strike, -0.55 * strike, 0);
    rot(rig, rig.neck, 0.2 * w - 0.4 * strike, 0.3 * strike, 0);
    if (rig.saw) rig.saw.rotation.z = 6 * strike;
    if (rig.wingL) flapWings(rig, 0, 0.4, 0, 0.3 * w - 0.3 * strike);
  } else if (family === 'megalon') {
    // double drill hammer
    rot(rig, rig.armL?.root, 1.1 * w - 2.8 * strike + 1.2 * rec, 0, -0.2);
    rot(rig, rig.armR?.root, 1.1 * w - 2.8 * strike + 1.2 * rec, 0, 0.2);
    rot(rig, rig.torso, -0.35 * w + 0.55 * strike - 0.15 * rec, 0, 0);
    rot(rig, rig.neck, -0.2 * w + 0.35 * strike, 0, 0);
    for (const d of [rig.drillL, rig.drillR]) if (d) d.rotation.z = 3 * strike;
    if (rig.wingL) flapWings(rig, 0, 0.35, 0, 0.5 * w - 0.3 * strike);
  } else if (family === 'hedorah') {
    rot(rig, rig.torso, -0.5 * w + 0.9 * strike - 0.2 * rec, 0, 0);
    rot(rig, rig.pelvis, 0.2 * w - 0.3 * strike, 0, 0);
    rot(rig, rig.armL?.root, 0.5 * w - 1.4 * strike, 0, -0.7 * w);
    rot(rig, rig.armR?.root, 0.5 * w - 1.4 * strike, 0, 0.7 * w);
    rot(rig, rig.jaw, 0.4 * strike, 0, 0);
    rig.visual.position.y = -0.15 * strike;
  } else if (family === 'biollante') {
    (rig.necks || []).forEach((n, i) => {
      n.chain.forEach((s, j) => rot(rig, s, -0.45 * w + 0.8 * strike, 0, (i - 1) * 0.25 * strike));
      rot(rig, n.head, 0.3 * w - 0.5 * strike, 0, 0);
      rot(rig, n.jaw, 0.5 * strike, 0, 0);
    });
    (rig.tentacles || []).forEach((t, ti) => t.forEach((s, i) => rot(rig, s, 0.2 * w + 0.5 * strike, 0, Math.sin(ti + i) * 0.3 * strike)));
    rot(rig, rig.torso, -0.25 * w + 0.4 * strike, 0, 0);
  } else if (family === 'spacegodzilla') {
    rot(rig, rig.pelvis, 0, -0.5 * w + 0.9 * strike, 0);
    rot(rig, rig.torso, 0.15 * w, 0.35 * strike, 0);
    (rig.tail || []).forEach((s, i) => rot(rig, s, 0.05 * w, -0.25 * w + 0.6 * strike * (1 - i * 0.05), 0));
    rot(rig, rig.armL?.root, 0.4 * w - 0.9 * strike, 0, -0.3);
    rot(rig, rig.armR?.root, 0.4 * w - 0.9 * strike, 0, 0.3);
    for (const c of [rig.crystalL, rig.crystalR]) if (c) rot(rig, c, -0.2 * strike, 0, 0);
  } else if (family === 'battra') {
    // wing scythe sweep
    flapWings(rig, 0, 0.5, 0, 0.6 * w - 0.8 * strike);
    if (rig.wingL2) rot(rig, rig.wingL2, 0, 0, -0.5 * w + 0.7 * strike);
    if (rig.wingR2) rot(rig, rig.wingR2, 0, 0, 0.5 * w - 0.7 * strike);
    rot(rig, rig.torso, -0.2 * w + 0.4 * strike, -0.4 * strike, 0);
    rot(rig, rig.neck, 0.2 * w - 0.3 * strike, 0.3 * strike, 0);
    rot(rig, rig.armR?.root, 0.4 * w - 1.4 * strike, 0, 0.2);
  } else if (family === 'kingcaesar') {
    rot(rig, rig.armL?.root, 1.1 * w - 2.7 * strike + 1.3 * rec, 0, -0.25);
    rot(rig, rig.armR?.root, 1.1 * w - 2.7 * strike + 1.3 * rec, 0, 0.25);
    rot(rig, rig.torso, -0.35 * w + 0.6 * strike - 0.2 * rec, 0, 0);
    rot(rig, rig.neck, -0.25 * w + 0.45 * strike, 0, 0);
    rot(rig, rig.jaw, 0.45 * strike, 0, 0);
  } else if (family === 'jetjaguar') {
    // rocket kick
    rot(rig, rig.legR?.root, -0.3 * w - 1.9 * strike + 0.8 * rec, 0, 0);
    rot(rig, rig.legR?.upper, 0.4 * w + 1.2 * strike, 0, 0);
    rot(rig, rig.torso, 0.3 * w - 0.35 * strike, 0, 0);
    rot(rig, rig.armL?.root, 0.5 * w, 0, -0.5 * w);
    rot(rig, rig.armR?.root, 0.5 * w, 0, 0.5 * w);
    rig.visual.position.y = Math.sin(p * Math.PI) * 0.2;
  } else if (family === 'orga') {
    rot(rig, rig.armL?.root, 1.0 * w - 2.6 * strike + 1.2 * rec, 0, -0.25);
    rot(rig, rig.armR?.root, 1.0 * w - 2.6 * strike + 1.2 * rec, 0, 0.25);
    rot(rig, rig.torso, -0.4 * w + 0.7 * strike, 0, 0);
    rot(rig, rig.neck, -0.3 * w + 0.55 * strike, 0, 0);
    rot(rig, rig.jaw, 0.7 * strike, 0, 0);
  } else if (family === 'megaguirus') {
    (rig.segments || []).forEach((s, i) => rot(rig, s, -0.2 * w + 0.45 * strike, 0.35 * strike * Math.sin(i * 1.4), 0));
    flapWings(rig, 0, 0.5, 0, 0.5 * w - 0.7 * strike);
    if (rig.wingL2) rot(rig, rig.wingL2, 0, 0, -0.4 * w + 0.6 * strike);
    if (rig.wingR2) rot(rig, rig.wingR2, 0, 0, 0.4 * w - 0.6 * strike);
    rot(rig, rig.neck, 0.25 * w - 0.35 * strike, 0, 0);
    rot(rig, rig.jaw, 0.5 * strike, 0, 0);
  } else if (family === 'kumonga') {
    // front four legs rear up then stab down
    (rig.legs || []).forEach((l) => {
      if (l.index > 1) return;
      rot(rig, l.limb.root, -0.7 * w + 1.0 * strike, 0, 0);
      rot(rig, l.limb.upper, 0.5 * w + 0.4 * strike, 0, 0);
    });
    rot(rig, rig.torso, -0.25 * w + 0.5 * strike, 0, 0);
    rot(rig, rig.neck, 0.2 * w - 0.4 * strike, 0, 0);
    rot(rig, rig.jaw, 0.6 * strike, 0, 0);
  } else if (family === 'titanosaurus') {
    rot(rig, rig.pelvis, 0, -0.5 * w + 0.9 * strike, 0);
    (rig.tail || []).forEach((s, i) => rot(rig, s, 0.05 * w, -0.3 * w + 0.7 * strike * (1 - i * 0.05), 0));
    rot(rig, rig.torso, 0.15 * w, 0.3 * strike, 0);
    rot(rig, rig.neck, 0.2 * w, -0.3 * strike, 0);
    rot(rig, rig.armL?.root, 0.4 * w, 0, -0.4 * w);
    rot(rig, rig.armR?.root, 0.4 * w, 0, 0.4 * w);
  }
}

function applySpecial(rig, p, def, atk) {
  const type = def.special.type;
  const beam = type === 'beam' || type === 'tripleBeam' || type === 'freezeBeam' || type === 'godrays'
    || type === 'prismBeam' || type === 'swarm' || type === 'webShot' || type === 'sonicTorrent';
  let w, fire, rec;
  if (beam && atk) {
    const t = atk.t;
    const dur = Math.max(0.5, atk.dur);
    const wind = Math.min(0.42, dur * 0.35);
    const recStart = Math.max(wind + 0.15, dur - 0.42);
    w = smooth(clamp01(t / wind));
    fire = smooth(clamp01((t - wind) / 0.12));
    rec = smooth(clamp01((t - recStart) / (dur - recStart)));
  } else {
    w = smooth(clamp01(p / 0.35));
    fire = smooth(clamp01((p - 0.35) / 0.15));
    rec = smooth(clamp01((p - 0.72) / 0.28));
  }
  const jawOpen = Math.max(w * 0.7, fire * 0.9) * (1 - rec * 0.4);
  rot(rig, rig.jaw, jawOpen * 0.75, 0, 0);
  if (beam) {
    rot(rig, rig.neck, 0.35 * w - 0.55 * fire + 0.2 * rec, 0, 0);
    rot(rig, rig.head, 0.2 * w - 0.15 * fire, 0, 0);
    rot(rig, rig.torso, -0.12 * w + 0.1 * fire, 0, 0);
    if (type === 'tripleBeam' && rig.necks) {
      rig.necks.forEach((n, i) => {
        n.chain.forEach((s, j) => rot(rig, s, (0.15 + j * 0.03) * w - 0.25 * fire, 0, (i - 1) * 0.16 * fire));
        rot(rig, n.head, 0.1 * w - 0.1 * fire, 0, 0);
        rot(rig, n.jaw, jawOpen * 0.8, 0, 0);
      });
    }
    if (type === 'godrays') {
      flapWings(rig, 0, 0.2, 0, 0.55 * w);
      rot(rig, rig.neck, 0.4 * w - 0.2 * fire, 0, 0);
    }
  } else if (type === 'pulse' || type === 'shockwave' || type === 'acid') {
    rot(rig, rig.armL?.root, 0.4 * w - 1.3 * fire, 0, -0.5 * w);
    rot(rig, rig.armR?.root, 0.4 * w - 1.3 * fire, 0, 0.5 * w);
    rot(rig, rig.torso, -0.3 * w + 0.5 * fire, 0, 0);
    rot(rig, rig.neck, -0.25 * w + 0.45 * fire, 0, 0);
    rig.visual.position.y = Math.max(0, Math.sin(p * Math.PI)) * 0.16;
  } else if (type === 'cleave' || type === 'firestorm') {
    rot(rig, rig.armR?.root, 0.9 * w - 2.5 * fire + 1.0 * rec, 0, 0);
    rot(rig, rig.armL?.root, 0.4 * w - 0.8 * fire, 0, 0);
    rot(rig, rig.torso, -0.35 * w + 0.5 * fire, -0.4 * fire, 0);
    if (type === 'firestorm') {
      flapWings(rig, 0, 0.5, 0, 0.4 * w - 0.6 * fire);
      rot(rig, rig.neck, 0.35 * w - 0.5 * fire, 0, 0);
    }
  } else if (type === 'sawStorm') {
    // whole-body saw spin with arms flung wide
    rot(rig, rig.pelvis, 0, -p * TAU * 1.6, 0);
    rot(rig, rig.torso, 0.1 * w - 0.15 * fire, p * TAU * 2.4, 0);
    rot(rig, rig.armL?.root, 0.3 * w, 0, -1.2 * w + 0.4 * fire);
    rot(rig, rig.armR?.root, 0.3 * w, 0, 1.2 * w - 0.4 * fire);
    rig.visual.rotation.y = p * TAU * 2;
    rig.visual.position.y = Math.sin(p * Math.PI) * 0.2;
    if (rig.saw) rig.saw.rotation.z = p * TAU * 3;
  } else if (type === 'drillRush' || type === 'jetStrike') {
    rig.visual.rotation.x = 0.34 * (w - rec);
    rot(rig, rig.torso, 0.25 * w - 0.1 * fire, 0, 0);
    rot(rig, rig.neck, -0.35 * w + 0.2 * fire, 0, 0);
    rot(rig, rig.armL?.root, -1.15 * w, 0, -0.1);
    rot(rig, rig.armR?.root, -1.15 * w, 0, 0.1);
    rot(rig, rig.legL?.root, 0.6 * w, 0, 0);
    rot(rig, rig.legR?.root, -0.6 * w, 0, 0);
    if (rig.wingL) flapWings(rig, 0, 0.4, 0, 0.7 * w);
  } else if (type === 'toxicRain' || type === 'sporeStorm') {
    rot(rig, rig.torso, -0.28 * w + 0.2 * fire, 0, 0);
    rot(rig, rig.neck, 0.45 * w - 0.25 * fire, 0, 0);
    rot(rig, rig.head, 0.25 * w, 0, 0);
    rot(rig, rig.armL?.root, -1.4 * w, 0, -0.7 * w);
    rot(rig, rig.armR?.root, -1.4 * w, 0, 0.7 * w);
    rig.visual.position.y = Math.sin(p * Math.PI) * 0.28;
    if (rig.wingL) flapWings(rig, 0, 0.5, 0, 0.6 * w);
  } else if (type === 'sonicWave') {
    rot(rig, rig.neck, 0.55 * w - 0.95 * fire, 0, 0);
    rot(rig, rig.head, 0.35 * w - 0.4 * fire, 0, 0);
    rot(rig, rig.jaw, 0.8 * fire, 0, 0);
    rot(rig, rig.torso, 0.2 * w - 0.3 * fire, 0, 0);
    rot(rig, rig.armL?.root, 0.4 * w, 0, -0.9 * w);
    rot(rig, rig.armR?.root, 0.4 * w, 0, 0.9 * w);
    if (rig.wingL) flapWings(rig, 0, 0.6, 0, 0.5 * w);
  } else if (type === 'energyDrain') {
    rot(rig, rig.neck, -0.3 * w + 0.45 * fire, 0, 0);
    rot(rig, rig.head, -0.2 * w - 0.1 * fire, 0, 0);
    rot(rig, rig.jaw, 0.95 * fire, 0, 0);
    rot(rig, rig.torso, -0.18 * w + 0.15 * fire, 0, 0);
    rot(rig, rig.armL?.root, 0.5 * w, 0, -0.75 * w);
    rot(rig, rig.armR?.root, 0.5 * w, 0, 0.75 * w);
    if (rig.wingL) flapWings(rig, 0, 0.35, 0, 0.3 * fire);
  }
}

function applyRoar(rig, p, family) {
  const up = smooth(clamp01(p / 0.25));
  const down = smooth(clamp01((p - 0.7) / 0.3));
  const k = up * (1 - down * 0.6);
  rot(rig, rig.jaw, 0.9 * k, 0, 0);
  rot(rig, rig.neck, 0.4 * k, 0, 0);
  rot(rig, rig.head, 0.25 * k, 0, 0);
  rot(rig, rig.torso, 0.12 * k, 0, 0);
  rot(rig, rig.armL?.root, 0.35 * k, 0, -0.5 * k);
  rot(rig, rig.armR?.root, 0.35 * k, 0, 0.5 * k);
  if (family === 'kong') {
    rot(rig, rig.armL?.root, -0.6 * k, 0, -0.5 * k);
    rot(rig, rig.armR?.root, -0.6 * k, 0, 0.5 * k);
    rot(rig, rig.armL?.upper, 1.2 * k, 0, 0);
    rot(rig, rig.armR?.upper, 1.2 * k, 0, 0);
  }
  if (rig.wingL) flapWings(rig, 0, 0.2, 0, 0.5 * k);
  if (family === 'ghidorah') {
    rig.necks?.forEach((n, i) => {
      n.chain.forEach((s, j) => rot(rig, s, 0.2 * k, 0, (i - 1) * 0.15 * k));
      rot(rig, n.jaw, 0.8 * k, 0, 0);
    });
  }
}

function applyBlock(rig) {
  rot(rig, rig.armL?.root, -1.1, 0, -0.35);
  rot(rig, rig.armR?.root, -1.1, 0, 0.35);
  rot(rig, rig.armL?.upper, 1.0, 0, 0);
  rot(rig, rig.armR?.upper, 1.0, 0, 0);
  rot(rig, rig.torso, 0.15, 0, 0);
  rot(rig, rig.neck, 0.18, 0, 0);
}

function applyHit(rig, p, dir = 1) {
  const k = Math.sin(clamp01(p) * Math.PI) * 0.45;
  rot(rig, rig.torso, -0.25 * k, 0.15 * k * dir, 0.2 * k * dir);
  rot(rig, rig.neck, -0.35 * k, 0, 0.1 * k);
  rot(rig, rig.head, -0.2 * k, 0, 0);
  rot(rig, rig.armL?.root, 0.3 * k, 0, -0.2 * k);
  rot(rig, rig.armR?.root, 0.3 * k, 0, 0.2 * k);
}

function ragdollFlail(rig, state, time) {
  const t = time * 1.4;
  const flail = Math.sin(t) * 0.4;
  rot(rig, rig.armL?.root, 0.5 + Math.sin(t * 1.1) * 0.6, 0, -0.5 + flail * 0.4);
  rot(rig, rig.armR?.root, 0.5 + Math.cos(t * 0.9) * 0.6, 0, 0.5 - flail * 0.4);
  rot(rig, rig.armL?.upper, 0.5 + Math.sin(t * 1.3) * 0.5, 0, 0);
  rot(rig, rig.armR?.upper, 0.5 + Math.cos(t * 1.2) * 0.5, 0, 0);
  rot(rig, rig.legL?.root, 0.3 + Math.sin(t * 0.8) * 0.4, 0, -0.1);
  rot(rig, rig.legR?.root, 0.3 + Math.cos(t * 0.85) * 0.4, 0, 0.1);
  rot(rig, rig.neck, -0.15 + Math.sin(t * 0.7) * 0.15, Math.sin(t * 0.5) * 0.2, 0);
  rot(rig, rig.head, Math.sin(t * 0.9) * 0.2, Math.sin(t * 0.6) * 0.2, 0);
  rot(rig, rig.jaw, 0.2 + Math.sin(t * 1.2) * 0.15, 0, 0);
  swayTail(rig, time, 0.12, 1.1);
  if (rig.wingL) flapWings(rig, time, 0.25, 2.0, 0.1);
  if (rig.necks) rig.necks.forEach((n, i) => {
    n.chain.forEach((s, j) => rot(rig, s, Math.sin(t + i + j) * 0.15, Math.sin(t * 0.8 + i) * 0.15, 0));
    rot(rig, n.jaw, 0.3 + Math.sin(t + i) * 0.2, 0, 0);
  });
  if (rig.legs) rig.legs.forEach((l, i) => {
    rot(rig, l.limb.root, 0.3 + Math.sin(t * 0.8 + i) * 0.4, 0, l.side * 0.2);
  });
  if (rig.segments) rig.segments.forEach((s, i) => rot(rig, s, Math.sin(t * 0.7 + i * 0.4) * 0.15, Math.sin(t * 0.5 + i * 0.3) * 0.2, 0));
  if (rig.tentacles) rig.tentacles.forEach((tent, i) => tent.forEach((s, j) => rot(rig, s, Math.sin(t * 1.2 + i + j) * 0.2, 0, Math.sin(t + i + j) * 0.2)));
}

function familyIdle(rig, family, state, time) {
  switch (family) {
    case 'godzilla':
      bipedIdle(rig, state, time);
      swayTail(rig, time, 0.1, 0.9);
      break;
    case 'kong':
      bipedIdle(rig, state, time);
      rot(rig, rig.torso, 0.22, 0, 0);
      rot(rig, rig.armL?.root, 0.15, 0, -0.12);
      rot(rig, rig.armR?.root, 0.15, 0, 0.12);
      rot(rig, rig.neck, -0.12, 0, 0);
      break;
    case 'mecha':
      bipedIdle(rig, state, time);
      rot(rig, rig.torso, 0, Math.sin(time * 0.4) * 0.02, 0);
      rot(rig, rig.head, 0, Math.sin(time * 0.9) * 0.25, 0);
      break;
    case 'ghidorah':
      bipedIdle(rig, state, time);
      flapWings(rig, time, 0.08, 0.8, 0.08);
      rig.necks?.forEach((n, i) => {
        n.chain.forEach((s, j) => rot(rig, s, Math.sin(time * 0.8 + i * 1.3 + j * 0.4) * 0.07, 0, Math.sin(time * 0.6 + i) * 0.06));
        rot(rig, n.head, Math.sin(time * 0.9 + i) * 0.06, Math.sin(time * 0.5 + i * 1.7) * 0.2, 0);
        rot(rig, n.jaw, Math.max(0, Math.sin(time * 0.5 + i)) * 0.06, 0, 0);
      });
      swayTail(rig, time, 0.08, 0.7);
      break;
    case 'rodan':
      bipedIdle(rig, state, time);
      flapWings(rig, time, 0.16, 1.1, 0.12);
      rot(rig, rig.neck, 0.1, Math.sin(time * 0.5) * 0.2, 0);
      break;
    case 'mothra':
      bipedIdle(rig, state, time);
      flapWings(rig, time, 0.22, 1.6, 0.18);
      rig.visual.position.y = Math.sin(time * 1.4) * 0.08;
      rot(rig, rig.neck, 0.1, Math.sin(time * 0.4) * 0.2, 0);
      break;
    case 'shimo': {
      const b = Math.sin(time * 0.8) * 0.02;
      rig.visual.position.y = b;
      rot(rig, rig.torso, b, 0, Math.sin(time * 0.4) * 0.02);
      rot(rig, rig.neck, Math.sin(time * 0.6) * 0.04, Math.sin(time * 0.4) * 0.12, 0);
      swayTail(rig, time, 0.08, 0.7);
      break;
    }
    case 'scylla': {
      const b = Math.sin(time * 1.1) * 0.02;
      rig.visual.position.y = b;
      rot(rig, rig.torso, b, 0, 0);
      rot(rig, rig.neck, Math.sin(time * 0.7) * 0.05, Math.sin(time * 0.5) * 0.12, 0);
      rig.legs?.forEach((l, i) => {
        rot(rig, l.base, 0, 0, Math.sin(time * 0.9 + i) * 0.04);
        rot(rig, l.limb.root, 0, 0, Math.sin(time * 0.8 + i * 0.8) * 0.05);
      });
      rig.tentacles?.forEach((t, ti) => t.forEach((s, i) => rot(rig, s, Math.sin(time * 1.3 + ti + i) * 0.1, 0, Math.sin(time + ti * 0.7 + i) * 0.12)));
      break;
    }
    case 'tiamat': {
      rig.visual.position.y = Math.sin(time * 1.2) * 0.04;
      rig.segments?.forEach((s, i) => rot(rig, s, Math.sin(time * 0.9 + i * 0.45) * 0.05, Math.sin(time * 0.7 + i * 0.35) * 0.09, 0));
      rot(rig, rig.neck, 0, 0, 0);
      rot(rig, rig.head, Math.sin(time * 0.8) * 0.08, Math.sin(time * 0.5) * 0.25, 0);
      break;
    }
    case 'behemoth':
      quadIdle(rig, time, { speed: 0.85, tail: 0.05 });
      rot(rig, rig.head, Math.sin(time * 0.5) * 0.05, Math.sin(time * 0.3) * 0.16, 0);
      break;
    case 'methuselah':
      quadIdle(rig, time, { speed: 0.62, tail: 0.035 });
      rot(rig, rig.neck, 0.08, Math.sin(time * 0.25) * 0.1, 0);
      break;
    case 'muto':
      bipedIdle(rig, state, time);
      flapWings(rig, time, 0.1, 2.4, 0.06);
      rot(rig, rig.head, Math.sin(time * 1.8) * 0.07, Math.sin(time * 1.1) * 0.24, 0);
      rot(rig, rig.armL?.root, Math.sin(time * 1.2) * 0.1, 0, -0.05);
      rot(rig, rig.armR?.root, Math.sin(time * 1.2 + 1) * 0.1, 0, 0.05);
      rot(rig, rig.jaw, Math.max(0, Math.sin(time * 1.6)) * 0.1, 0, 0);
      break;
    case 'skullcrawler':
      quadIdle(rig, time, { speed: 1.35, tail: 0.1 });
      rot(rig, rig.neck, 0.1, Math.sin(time * 0.9) * 0.16, 0);
      rot(rig, rig.head, 0, Math.sin(time * 0.7) * 0.3, 0);
      rot(rig, rig.jaw, Math.max(0, Math.sin(time * 0.8)) * 0.18, 0, 0);
      break;
    case 'warbat':
      rig.visual.position.y = Math.sin(time * 1.4) * 0.06;
      rig.segments?.forEach((s, i) => rot(rig, s, Math.sin(time * 1.1 + i * 0.5) * 0.06, Math.sin(time * 0.8 + i * 0.4) * 0.1, 0));
      flapWings(rig, time, 0.2, 1.7, 0.14);
      rot(rig, rig.head, Math.sin(time * 0.9) * 0.08, Math.sin(time * 0.6) * 0.24, 0);
      break;
    case 'anguirus':
      quadIdle(rig, time, { speed: 1.0, tail: 0.07 });
      rot(rig, rig.head, Math.sin(time * 0.55) * 0.04, Math.sin(time * 0.4) * 0.18, 0);
      break;
    case 'baragon':
      quadIdle(rig, time, { speed: 1.5, tail: 0.09 });
      rot(rig, rig.head, Math.sin(time * 1.3) * 0.06, Math.sin(time * 0.8) * 0.3, 0);
      rot(rig, rig.jaw, Math.max(0, Math.sin(time * 1.1)) * 0.1, 0, 0);
      break;
    case 'destoroyah':
      bipedIdle(rig, state, time);
      flapWings(rig, time, 0.12, 1.0, 0.08);
      rot(rig, rig.head, Math.sin(time * 0.8) * 0.05, Math.sin(time * 0.5) * 0.2, 0);
      rot(rig, rig.armL?.root, 0.1 + Math.sin(time * 0.7) * 0.05, 0, -0.06);
      rot(rig, rig.armR?.root, 0.1 + Math.sin(time * 0.7 + 1) * 0.05, 0, 0.06);
      break;
    case 'gigan':
      bipedIdle(rig, state, time);
      if (rig.saw) rig.saw.rotation.z = time * 4;
      flapWings(rig, time, 0.06, 1.1, 0.06);
      rot(rig, rig.head, 0, Math.sin(time * 0.45) * 0.3, 0);
      rot(rig, rig.armL?.root, 0.25, 0, -0.18);
      rot(rig, rig.armR?.root, 0.25, 0, 0.18);
      break;
    case 'megalon':
      bipedIdle(rig, state, time);
      for (const d of [rig.drillL, rig.drillR]) if (d) d.rotation.z = time * 2.4;
      flapWings(rig, time, 0.08, 1.2, 0.08);
      rot(rig, rig.neck, 0.12, Math.sin(time * 0.4) * 0.2, 0);
      rot(rig, rig.armL?.root, 0.3, 0, -0.25);
      rot(rig, rig.armR?.root, 0.3, 0, 0.25);
      break;
    case 'hedorah': {
      const b = Math.sin(time * 0.9) * 0.05;
      rig.visual.position.y = b;
      rot(rig, rig.torso, 0.06 + b * 0.6, Math.sin(time * 0.35) * 0.05, Math.sin(time * 0.5) * 0.04);
      rot(rig, rig.neck, -b, Math.sin(time * 0.4) * 0.12, 0);
      rot(rig, rig.armL?.root, 0.15 + Math.sin(time * 0.6) * 0.08, 0, -0.35);
      rot(rig, rig.armR?.root, 0.15 + Math.sin(time * 0.6 + 1) * 0.08, 0, 0.35);
      break;
    }
    case 'biollante':
      bipedIdle(rig, state, time);
      (rig.necks || []).forEach((n, i) => {
        n.chain.forEach((s, j) => rot(rig, s, Math.sin(time * 0.6 + i * 1.4 + j * 0.4) * 0.06, 0, Math.sin(time * 0.5 + i) * 0.05));
        rot(rig, n.head, Math.sin(time * 0.7 + i) * 0.06, Math.sin(time * 0.4 + i * 1.3) * 0.2, 0);
        rot(rig, n.jaw, Math.max(0, Math.sin(time * 0.4 + i)) * 0.05, 0, 0);
      });
      (rig.tentacles || []).forEach((t, ti) => t.forEach((s, i) => rot(rig, s, Math.sin(time * 1.1 + ti + i) * 0.08, 0, Math.sin(time * 0.8 + ti + i) * 0.1)));
      break;
    case 'spacegodzilla':
      bipedIdle(rig, state, time);
      swayTail(rig, time, 0.09, 0.85);
      rot(rig, rig.head, Math.sin(time * 0.5) * 0.04, Math.sin(time * 0.4) * 0.22, 0);
      for (const c of [rig.crystalL, rig.crystalR]) if (c) rot(rig, c, Math.sin(time * 0.7) * 0.02, 0, 0);
      break;
    case 'battra':
      bipedIdle(rig, state, time);
      flapWings(rig, time, 0.22, 1.7, 0.16);
      if (rig.wingL2) rot(rig, rig.wingL2, 0, 0, -0.14 - Math.sin(time * 1.7) * 0.12);
      if (rig.wingR2) rot(rig, rig.wingR2, 0, 0, 0.14 + Math.sin(time * 1.7) * 0.12);
      rig.visual.position.y = Math.sin(time * 1.4) * 0.08;
      rot(rig, rig.neck, 0.08, Math.sin(time * 0.4) * 0.24, 0);
      break;
    case 'kingcaesar':
      bipedIdle(rig, state, time);
      rot(rig, rig.torso, 0.2, 0, 0);
      rot(rig, rig.neck, -0.14, Math.sin(time * 0.3) * 0.14, 0);
      rot(rig, rig.armL?.root, 0.2 + Math.sin(time * 0.6) * 0.05, 0, -0.14);
      rot(rig, rig.armR?.root, 0.2 + Math.sin(time * 0.6 + 1) * 0.05, 0, 0.14);
      break;
    case 'jetjaguar':
      bipedIdle(rig, state, time);
      rot(rig, rig.head, 0, Math.sin(time * 1.1) * 0.35, 0);
      rot(rig, rig.armL?.root, 0.12, 0, -0.1);
      rot(rig, rig.armR?.root, 0.12, 0, 0.1);
      if (rig.jet) rig.jet.rotation.x = Math.sin(time * 1.2) * 0.03;
      break;
    case 'orga':
      bipedIdle(rig, state, time);
      rot(rig, rig.torso, 0.18 + Math.sin(time * 0.9) * 0.02, Math.sin(time * 0.3) * 0.03, 0);
      rot(rig, rig.neck, -0.15, Math.sin(time * 0.35) * 0.12, 0);
      rot(rig, rig.jaw, Math.max(0, Math.sin(time * 0.9)) * 0.16, 0, 0);
      rot(rig, rig.armL?.root, 0.2, 0, -0.22);
      rot(rig, rig.armR?.root, 0.2, 0, 0.22);
      break;
    case 'megaguirus':
      rig.visual.position.y = Math.sin(time * 1.6) * 0.12 + 0.08;
      rig.segments?.forEach((s, i) => rot(rig, s, Math.sin(time * 1.1 + i * 0.5) * 0.07, Math.sin(time * 0.8 + i * 0.4) * 0.1, 0));
      flapWings(rig, time, 0.26, 2.6, 0.18);
      if (rig.wingL2) rot(rig, rig.wingL2, 0, 0, -0.18 - Math.sin(time * 2.6 + 0.5) * 0.16);
      if (rig.wingR2) rot(rig, rig.wingR2, 0, 0, 0.18 + Math.sin(time * 2.6 + 0.5) * 0.16);
      rot(rig, rig.head, Math.sin(time * 1.1) * 0.08, Math.sin(time * 0.7) * 0.3, 0);
      break;
    case 'kumonga': {
      const b = Math.sin(time * 1.1) * 0.03;
      rig.visual.position.y = b;
      rig.legs?.forEach((l, i) => {
        rot(rig, l.base, 0, Math.sin(time * 0.8 + i) * 0.03, 0);
        rot(rig, l.limb.root, Math.sin(time * 0.9 + i * 0.7) * 0.05, 0, Math.sin(time * 0.7 + i) * 0.04);
      });
      rot(rig, rig.torso, b * 0.5, Math.sin(time * 0.4) * 0.04, 0);
      rot(rig, rig.head, Math.sin(time * 0.8) * 0.05, Math.sin(time * 0.6) * 0.22, 0);
      rot(rig, rig.jaw, Math.max(0, Math.sin(time * 0.7)) * 0.08, 0, 0);
      break;
    }
    case 'titanosaurus':
      bipedIdle(rig, state, time);
      swayTail(rig, time, 0.1, 0.9);
      rot(rig, rig.neck, 0.06, Math.sin(time * 0.4) * 0.16, 0);
      rot(rig, rig.armL?.root, 0.2, 0, -0.1);
      rot(rig, rig.armR?.root, 0.2, 0, 0.1);
      break;
    default:
      bipedIdle(rig, state, time);
  }
}

function familyWalk(rig, family, state, time) {
  switch (family) {
    case 'godzilla':
      bipedWalk(rig, state, time, { amp: 0.48, armAmp: 0.3, armOut: 0.06 });
      break;
    case 'kong':
      bipedWalk(rig, state, time, { amp: 0.38, armAmp: 0.6, armOut: 0.15 });
      rot(rig, rig.torso, 0.32 + Math.sin(state.walkPhase * 2) * 0.03, 0, 0);
      rot(rig, rig.neck, -0.22, 0, 0);
      break;
    case 'mecha':
      bipedWalk(rig, state, time, { amp: 0.36, armAmp: 0.22, armOut: 0 });
      rot(rig, rig.torso, 0.04, 0, 0);
      break;
    case 'ghidorah':
      bipedWalk(rig, state, time, { amp: 0.42, armAmp: 0.1, armOut: 0.1 });
      flapWings(rig, time, 0.12, 1.4, 0.15);
      rig.necks?.forEach((n, i) => n.chain.forEach((s, j) => rot(rig, s, 0, 0, Math.sin(state.walkPhase + i + j * 0.4) * 0.05)));
      break;
    case 'rodan':
      bipedWalk(rig, state, time, { amp: 0.55, armAmp: 0.1, armOut: 0.1 });
      flapWings(rig, time, 0.2, 2.2, 0.18);
      break;
    case 'mothra':
      bipedWalk(rig, state, time, { amp: 0.4, armAmp: 0.05, armOut: 0.1 });
      flapWings(rig, time, 0.3, 3.0, 0.22);
      break;
    case 'shimo': {
      const p = state.walkPhase || 0;
      const bob = Math.abs(Math.sin(p)) * 0.09;
      rig.visual.position.y = bob;
      const a = Math.sin(p) * 0.42;
      rot(rig, rig.legFL.root, a, 0, 0);
      rot(rig, rig.legBR.root, a, 0, 0);
      rot(rig, rig.legFR.root, -a, 0, 0);
      rot(rig, rig.legBL.root, -a, 0, 0);
      rot(rig, rig.legFL.upper, Math.max(0, -a) * 0.7, 0, 0);
      rot(rig, rig.legBR.upper, Math.max(0, -a) * 0.7, 0, 0);
      rot(rig, rig.legFR.upper, Math.max(0, a) * 0.7, 0, 0);
      rot(rig, rig.legBL.upper, Math.max(0, a) * 0.7, 0, 0);
      rot(rig, rig.torso, Math.sin(p * 2) * 0.025, 0, Math.sin(p) * 0.02);
      rot(rig, rig.neck, -Math.sin(p * 2) * 0.03, 0, 0);
      swayTail(rig, time, 0.08, 1.5, p);
      break;
    }
    case 'scylla': {
      const p = state.walkPhase || 0;
      rig.visual.position.y = Math.abs(Math.sin(p)) * 0.05;
      rig.legs?.forEach((l, i) => {
        const ph = p + i * 0.8;
        rot(rig, l.base, 0, Math.sin(ph) * 0.1, 0);
        rot(rig, l.limb.root, Math.sin(ph) * 0.18, 0, Math.sin(ph) * 0.12);
        rot(rig, l.limb.upper, Math.max(0, Math.sin(ph)) * 0.3, 0, 0);
      });
      rig.tentacles?.forEach((t, ti) => t.forEach((s, i) => rot(rig, s, Math.sin(p + ti + i) * 0.08, 0, Math.sin(p * 0.7 + ti + i) * 0.08)));
      break;
    }
    case 'tiamat': {
      const p = state.walkPhase || 0;
      rig.visual.position.y = Math.abs(Math.sin(p * 0.5)) * 0.05;
      rig.segments?.forEach((s, i) => rot(rig, s, Math.sin(p + i * 0.4) * 0.05, Math.sin(p + i * 0.6) * 0.08, 0));
      break;
    }
    case 'behemoth':
      quadWalk(rig, state, time, { amp: 0.4, bob: 0.08, tail: 0.06 });
      break;
    case 'methuselah':
      quadWalk(rig, state, time, { amp: 0.28, bob: 0.05, phases: [0, Math.PI, 0, Math.PI], tail: 0.04 });
      break;
    case 'muto':
      bipedWalk(rig, state, time, { amp: 0.45, armAmp: 0.45, armOut: 0.08 });
      flapWings(rig, time, 0.12, 2.6, 0.1);
      rot(rig, rig.neck, -0.18, 0, 0);
      break;
    case 'skullcrawler':
      quadWalk(rig, state, time, { amp: 0.55, bob: 0.05, tail: 0.1 });
      rot(rig, rig.neck, 0.12, 0, 0);
      break;
    case 'warbat': {
      const p = state.walkPhase || 0;
      rig.visual.position.y = Math.abs(Math.sin(p * 0.5)) * 0.06;
      rig.segments?.forEach((s, i) => rot(rig, s, Math.sin(p + i * 0.4) * 0.07, Math.sin(p + i * 0.6) * 0.1, 0));
      flapWings(rig, time, 0.22, 1.9, 0.16);
      break;
    }
    case 'anguirus':
      quadWalk(rig, state, time, { amp: 0.36, bob: 0.06, tail: 0.08 });
      break;
    case 'baragon':
      quadWalk(rig, state, time, { amp: 0.5, bob: 0.06, tail: 0.1 });
      break;
    case 'destoroyah':
      bipedWalk(rig, state, time, { amp: 0.4, armAmp: 0.35, armOut: 0.1 });
      flapWings(rig, time, 0.14, 1.4, 0.1);
      break;
    case 'gigan':
      bipedWalk(rig, state, time, { amp: 0.5, armAmp: 0.25, armOut: 0.1 });
      if (rig.saw) rig.saw.rotation.z = time * 6;
      flapWings(rig, time, 0.1, 1.7, 0.08);
      rot(rig, rig.neck, -0.08, 0, 0);
      break;
    case 'megalon':
      bipedWalk(rig, state, time, { amp: 0.55, armAmp: 0.3, armOut: 0.18 });
      for (const d of [rig.drillL, rig.drillR]) if (d) d.rotation.z = time * 4;
      flapWings(rig, time, 0.12, 1.5, 0.1);
      break;
    case 'hedorah': {
      const p = state.walkPhase || 0;
      rig.visual.position.y = Math.abs(Math.sin(p)) * 0.1;
      rot(rig, rig.torso, 0.08 + Math.sin(p * 2) * 0.03, Math.sin(p) * 0.1, Math.sin(p) * 0.05);
      rot(rig, rig.legL?.root, Math.sin(p) * 0.3, 0, 0);
      rot(rig, rig.legR?.root, -Math.sin(p) * 0.3, 0, 0);
      rot(rig, rig.armL?.root, Math.sin(p * 2) * 0.15, 0, -0.3);
      rot(rig, rig.armR?.root, -Math.sin(p * 2) * 0.15, 0, 0.3);
      break;
    }
    case 'biollante':
      bipedWalk(rig, state, time, { amp: 0.3, armAmp: 0.1, armOut: 0.1 });
      (rig.necks || []).forEach((n, i) => n.chain.forEach((s, j) => rot(rig, s, Math.sin(state.walkPhase + i + j * 0.5) * 0.04, 0, (i - 1) * 0.03)));
      (rig.tentacles || []).forEach((t, ti) => t.forEach((s, i) => rot(rig, s, Math.sin(state.walkPhase + ti + i) * 0.1, 0, Math.sin(state.walkPhase * 0.7 + ti + i) * 0.1)));
      break;
    case 'spacegodzilla':
      bipedWalk(rig, state, time, { amp: 0.46, armAmp: 0.28, armOut: 0.08 });
      break;
    case 'battra':
      bipedWalk(rig, state, time, { amp: 0.42, armAmp: 0.1, armOut: 0.12 });
      flapWings(rig, time, 0.28, 2.8, 0.22);
      if (rig.wingL2) rot(rig, rig.wingL2, 0, 0, -0.2 - Math.sin(time * 2.8) * 0.18);
      if (rig.wingR2) rot(rig, rig.wingR2, 0, 0, 0.2 + Math.sin(time * 2.8) * 0.18);
      break;
    case 'kingcaesar':
      bipedWalk(rig, state, time, { amp: 0.4, armAmp: 0.45, armOut: 0.16 });
      rot(rig, rig.torso, 0.2 + Math.sin(state.walkPhase * 2) * 0.03, 0, 0);
      rot(rig, rig.neck, -0.16, 0, 0);
      break;
    case 'jetjaguar':
      bipedWalk(rig, state, time, { amp: 0.44, armAmp: 0.5, armOut: 0.05 });
      rot(rig, rig.torso, 0.03, Math.sin(state.walkPhase) * 0.03, 0);
      break;
    case 'orga':
      bipedWalk(rig, state, time, { amp: 0.44, armAmp: 0.28, armOut: 0.2 });
      rot(rig, rig.torso, 0.16, Math.sin(state.walkPhase) * 0.04, 0);
      rot(rig, rig.jaw, Math.max(0, Math.sin(time * 1.4)) * 0.12, 0, 0);
      break;
    case 'megaguirus': {
      const p = state.walkPhase || 0;
      rig.visual.position.y = Math.abs(Math.sin(p * 0.5)) * 0.12 + 0.08;
      rig.segments?.forEach((s, i) => rot(rig, s, Math.sin(p + i * 0.4) * 0.06, Math.sin(p + i * 0.6) * 0.1, 0));
      flapWings(rig, time, 0.3, 3.4, 0.2);
      if (rig.wingL2) rot(rig, rig.wingL2, 0, 0, -0.22 - Math.sin(time * 3.4 + 0.6) * 0.2);
      if (rig.wingR2) rot(rig, rig.wingR2, 0, 0, 0.22 + Math.sin(time * 3.4 + 0.6) * 0.2);
      break;
    }
    case 'kumonga': {
      const p = state.walkPhase || 0;
      rig.visual.position.y = Math.abs(Math.sin(p * 2)) * 0.03;
      rig.legs?.forEach((l, i) => {
        const ph = p + i * 0.7 + (l.side > 0 ? Math.PI : 0);
        rot(rig, l.base, 0, Math.sin(ph) * 0.06, 0);
        rot(rig, l.limb.root, Math.sin(ph) * 0.22, 0, Math.sin(ph) * 0.12);
        rot(rig, l.limb.upper, Math.max(0, Math.sin(ph)) * 0.28, 0, 0);
      });
      rot(rig, rig.torso, Math.sin(p * 2) * 0.02, Math.sin(p) * 0.03, 0);
      break;
    }
    case 'titanosaurus':
      bipedWalk(rig, state, time, { amp: 0.44, armAmp: 0.2, armOut: 0.12 });
      swayTail(rig, time, 0.12, 1.3, state.walkPhase || 0);
      rot(rig, rig.neck, -0.1, 0, 0);
      break;
    default:
      bipedWalk(rig, state, time, {});
  }
}

export function animateMonster(rig, state, time, dt) {
  resetRig(rig);
  const family = rig.family;
  const dead = state.dead;
  const rag = state.ragdoll;

  if (dead || rag) {
    ragdollFlail(rig, state, time);
    if (state.hitPulse) applyHit(rig, state.hitPulse, state.hitDir || 1);
    if (rig.mouthGlow) rig.mouthGlow.visible = false;
    return;
  }

  // clear any leftover authored body tilt from a previous special/dodge
  rig.visual.rotation.set(0, 0, 0);

  const speed = state.speed || 0;
  const moving = speed > 0.6 && state.grounded !== false;
  if (moving) familyWalk(rig, family, state, time);
  else familyIdle(rig, family, state, time);

  if (state.block) applyBlock(rig);
  if (state.hitPulse > 0) applyHit(rig, state.hitPulse, state.hitDir || 1);

  const atk = state.attack;
  if (atk) {
    const p = clamp01(atk.t / atk.dur);
    switch (atk.kind) {
      case 'light': applyPunch(rig, p, family, atk.alt); break;
      case 'heavy': applyHeavy(rig, p, family, rig.def); break;
      case 'special': applySpecial(rig, p, rig.def, atk); break;
      case 'roar': applyRoar(rig, p, family); break;
      case 'bite':
        rot(rig, rig.neck, -0.35 * Math.sin(p * Math.PI), 0, 0);
        rot(rig, rig.head, -0.25 * Math.sin(p * Math.PI), 0, 0);
        rot(rig, rig.jaw, 0.8 * Math.sin(p * Math.PI), 0, 0);
        break;
      case 'stomp': {
        const lift = p < 0.4 ? easeOut(p / 0.4) : 1 - easeIn((p - 0.4) / 0.6);
        rot(rig, rig.legR?.root, -1.2 * lift, 0, 0);
        rot(rig, rig.legR?.upper, 1.1 * lift, 0, 0);
        rig.visual.position.y = -0.08 * (1 - lift);
        break;
      }
      case 'grab':
        rot(rig, rig.armL?.root, -1.3 * Math.sin(p * Math.PI), 0, -0.2);
        rot(rig, rig.armR?.root, -1.3 * Math.sin(p * Math.PI), 0, 0.2);
        rot(rig, rig.neck, -0.2 * Math.sin(p * Math.PI), 0, 0);
        rot(rig, rig.jaw, 0.5 * Math.sin(p * Math.PI), 0, 0);
        break;
      case 'throw': {
        const k = Math.sin(p * Math.PI);
        rot(rig, rig.armL?.root, -1.8 * k, 0, -0.4 * k);
        rot(rig, rig.armR?.root, -1.8 * k, 0, 0.4 * k);
        rot(rig, rig.torso, -0.4 * k, 0, 0);
        break;
      }
      case 'dodge':
        rig.visual.rotation.z = Math.sin(p * Math.PI) * 0.35;
        rig.visual.position.y = -0.1 * Math.sin(p * Math.PI);
        break;
      case 'axe':
        rot(rig, rig.armR?.root, 0.9 * Math.sin(p * Math.PI), 0, 0);
        rot(rig, rig.armR?.upper, -1.8 * Math.sin(p * Math.PI), 0, 0);
        rot(rig, rig.torso, -0.3 * Math.sin(p * Math.PI), 0, 0);
        break;
      default:
        break;
    }
  }

  // eye / plate glow pulse
  if (rig.glowParts) {
    const glow = rig.def.build?.glow ?? 0.2;
    const pulse = 0.65 + Math.sin(time * 2.2) * 0.15;
    for (const part of rig.glowParts) {
      if (part?.material?.emissiveIntensity !== undefined) part.material.emissiveIntensity = 0.4 + glow * pulse * 2.2;
    }
  }
  if (rig.mouthGlow) rig.mouthGlow.visible = !!(atk && (atk.kind === 'special' || atk.kind === 'roar'));
  if (rig.teamRing) rig.teamRing.rotation.z += dt * 0.25;
}

export function captureRigBases(rig) {
  rig.bases = new Map();
  rig.visual.traverse(o => {
    if (o && o.isObject3D) rig.bases.set(o, { x: o.rotation.x, y: o.rotation.y, z: o.rotation.z });
  });
  return rig;
}

export function setRigTeamColor(rig, color) {
  if (!rig.teamRingMat) return;
  rig.teamRingMat.color.setHex(color);
  rig.teamRingMat.opacity = 0.34;
}
