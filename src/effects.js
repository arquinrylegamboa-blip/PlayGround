import * as THREE from 'three';
import {
  rand, randInt, clamp, bloodTexture, smokeTexture, glowTexture, choice, chance
} from './utils.js';

const _m = new THREE.Matrix4();
const _p = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();
const _e = new THREE.Euler();
const _c = new THREE.Color();
const _up = new THREE.Vector3(0, 1, 0);

export class Effects {
  constructor(scene, game) {
    this.scene = scene;
    this.game = game;
    this.world = game.world;
    this.blood = [];
    this.sparks = [];
    this.gibs = [];
    this.tracers = [];
    this.smoke = [];
    this.fire = [];
    this.flashes = [];
    this.stains = [];
    this.fires = [];
    this.time = 0;
    this.bloodMesh = null;
    this.sparkMesh = null;
    this.gibMesh = null;
    this.stainMesh = null;
    this.initBlood();
    this.initSparks();
    this.initGibs();
    this.initStains();
    this.initSmoke();
    this.initTracers();
    this.muzzleLight = new THREE.PointLight(0xffb15e, 0, 9, 2);
    this.muzzleLight.castShadow = false;
    this.scene.add(this.muzzleLight);
    this.muzzleTimer = 0;
    this.muzzleSprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture('#ffd29a'), color: 0xffffff, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    this.muzzleSprite.scale.set(1.8, 1.8, 1);
    this.scene.add(this.muzzleSprite);
    this.lightningLight = new THREE.PointLight(0xcbe7ff, 0, 30, 1.5);
    this.scene.add(this.lightningLight);
  }

  initBlood() {
    const capacity = 3200;
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.56, metalness: 0.02 });
    this.bloodMesh = new THREE.InstancedMesh(geo, mat, capacity);
    this.bloodMesh.frustumCulled = false;
    this.bloodMesh.castShadow = false;
    this.bloodMesh.receiveShadow = false;
    this.scene.add(this.bloodMesh);
    for (let i = 0; i < capacity; i++) {
      this.blood.push({ active: false, pos: new THREE.Vector3(), vel: new THREE.Vector3(), life: 0, maxLife: 1, size: 0.04, rot: new THREE.Euler(), spin: new THREE.Vector3(), color: new THREE.Color(0x5c0709), trail: 0, floor: true });
      _m.makeScale(0, 0, 0);
      this.bloodMesh.setMatrixAt(i, _m);
    }
    this.bloodMesh.instanceMatrix.needsUpdate = true;
    this.bloodIdx = 0;
  }

  initSparks() {
    const capacity = 900;
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffc278, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    this.sparkMesh = new THREE.InstancedMesh(geo, mat, capacity);
    this.sparkMesh.frustumCulled = false;
    this.scene.add(this.sparkMesh);
    for (let i = 0; i < capacity; i++) {
      this.sparks.push({ active: false, pos: new THREE.Vector3(), vel: new THREE.Vector3(), life: 0, maxLife: 1, size: 0.03 });
      _m.makeScale(0, 0, 0);
      this.sparkMesh.setMatrixAt(i, _m);
    }
    this.sparkMesh.instanceMatrix.needsUpdate = true;
    this.sparkIdx = 0;
  }

  initGibs() {
    const capacity = 850;
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.72, metalness: 0.01 });
    this.gibMesh = new THREE.InstancedMesh(geo, mat, capacity);
    this.gibMesh.castShadow = true;
    this.gibMesh.receiveShadow = true;
    this.gibMesh.frustumCulled = false;
    this.scene.add(this.gibMesh);
    for (let i = 0; i < capacity; i++) {
      this.gibs.push({
        active: false, pos: new THREE.Vector3(), vel: new THREE.Vector3(), rot: new THREE.Euler(),
        spin: new THREE.Vector3(), size: 0.12, life: 0, color: new THREE.Color(0x7a1515),
        trail: 0, floor: true, bounce: 0.26, friction: 0.62, kind: 'flesh',
      });
      _m.makeScale(0, 0, 0);
      this.gibMesh.setMatrixAt(i, _m);
    }
    this.gibMesh.instanceMatrix.needsUpdate = true;
    this.gibIdx = 0;
  }

  initStains() {
    const capacity = 620;
    const tex = bloodTexture();
    const mat = new THREE.MeshBasicMaterial({
      map: tex, transparent: true, opacity: 0.67, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide,
    });
    this.stainMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, capacity);
    this.stainMesh.frustumCulled = false;
    this.stainMesh.receiveShadow = false;
    this.stainMesh.renderOrder = 2;
    this.scene.add(this.stainMesh);
    for (let i = 0; i < capacity; i++) {
      this.stains.push({ active: false, life: 0 });
      _m.makeScale(0, 0, 0);
      this.stainMesh.setMatrixAt(i, _m);
      this.stainMesh.setColorAt(i, new THREE.Color(0x4b0708));
    }
    this.stainMesh.instanceMatrix.needsUpdate = true;
    this.stainMesh.instanceColor.needsUpdate = true;
    this.stainIdx = 0;
  }

  initSmoke() {
    const smokeTex = smokeTexture();
    const glow = glowTexture('#ffb45e');
    for (let i = 0; i < 170; i++) {
      const mat = new THREE.SpriteMaterial({ map: smokeTex, color: 0x8d877b, transparent: true, opacity: 0, depthWrite: false });
      const s = new THREE.Sprite(mat);
      s.visible = false;
      s.scale.set(1, 1, 1);
      this.scene.add(s);
      this.smoke.push({ sprite: s, active: false, vel: new THREE.Vector3(), life: 0, maxLife: 1, size: 1, grow: 1, color: new THREE.Color(0x8d877b), fade: 1 });
    }
    for (let i = 0; i < 100; i++) {
      const mat = new THREE.SpriteMaterial({ map: glow, color: 0xff9e45, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
      const s = new THREE.Sprite(mat);
      s.visible = false;
      s.scale.set(1, 1, 1);
      this.scene.add(s);
      this.fire.push({ sprite: s, active: false, vel: new THREE.Vector3(), life: 0, maxLife: 1, size: 1, grow: 1, color: new THREE.Color(0xff9e45), fade: 1 });
    }
  }

  initTracers() {
    const geo = new THREE.CylinderGeometry(0.008, 0.008, 1, 5, 1, true);
    geo.translate(0, 0.5, 0);
    for (let i = 0; i < 28; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffe1b3, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.tracers.push({ mesh, active: false, life: 0, maxLife: 0.06, color: new THREE.Color(0xffe1b3) });
    }
    this.tracerIdx = 0;
  }

  spawnBlood(pos, dir, count = 12, force = 1, spread = 0.8, size = 0.05, color = 0x65080b) {
    for (let i = 0; i < count; i++) {
      const p = this.blood[this.bloodIdx];
      this.bloodIdx = (this.bloodIdx + 1) % this.blood.length;
      p.active = true;
      p.pos.copy(pos);
      p.vel.set(
        dir.x * force * rand(0.25, 1.15) + rand(-spread, spread),
        dir.y * force * rand(0.2, 1.0) + rand(-spread * 0.35, spread * 1.0) + rand(0.1, 0.8),
        dir.z * force * rand(0.25, 1.15) + rand(-spread, spread)
      );
      p.maxLife = p.life = rand(0.7, 2.6);
      p.size = size * rand(0.45, 1.5);
      p.rot.set(rand(0, 3), rand(0, 3), rand(0, 3));
      p.spin.set(rand(-9, 9), rand(-9, 9), rand(-9, 9));
      p.trail = rand(0, 0.14);
      p.floor = true;
      p.color.setHex(color).offsetHSL(rand(-0.01, 0.01), rand(-0.08, 0.05), rand(-0.07, 0.07));
    }
  }

  spawnBloodMist(pos, dir, count = 20, force = 1) {
    this.spawnBlood(pos, dir, count, force, 1.3, 0.024, 0x6d0b0d);
  }

  spawnSparks(pos, normal, count = 12, color = 0xffc47a) {
    for (let i = 0; i < count; i++) {
      const p = this.sparks[this.sparkIdx];
      this.sparkIdx = (this.sparkIdx + 1) % this.sparks.length;
      p.active = true;
      p.pos.copy(pos);
      p.vel.set(rand(-1, 1), rand(-0.2, 1.2), rand(-1, 1)).normalize().multiplyScalar(rand(1, 6));
      if (normal) p.vel.addScaledVector(normal, rand(0.5, 3));
      p.maxLife = p.life = rand(0.12, 0.55);
      p.size = rand(0.015, 0.05);
    }
  }

  spawnDust(pos, normal, count = 8, color = 0x8d7b5e) {
    for (let i = 0; i < count; i++) {
      this.spawnSmoke(pos.clone().add(new THREE.Vector3(rand(-0.12, 0.12), rand(-0.05, 0.18), rand(-0.12, 0.12))), {
        color, size: rand(0.25, 0.7), life: rand(0.45, 1.2), grow: rand(0.6, 1.8),
        vel: new THREE.Vector3(rand(-0.35, 0.35), rand(0.1, 0.5), rand(-0.35, 0.35)).addScaledVector(normal || _up, 0.3),
        opacity: 0.34,
      });
    }
  }

  spawnGib(pos, vel, color = 0x7a1515, size = 0.13, kind = 'flesh', spin = 10) {
    const p = this.gibs[this.gibIdx];
    this.gibIdx = (this.gibIdx + 1) % this.gibs.length;
    p.active = true;
    p.pos.copy(pos);
    p.vel.copy(vel);
    p.rot.set(rand(0, 3), rand(0, 3), rand(0, 3));
    p.spin.set(rand(-spin, spin), rand(-spin, spin), rand(-spin, spin));
    p.size = size;
    p.life = 0;
    p.color.setHex(color).offsetHSL(rand(-0.02, 0.02), rand(-0.1, 0.06), rand(-0.08, 0.08));
    p.trail = rand(0, 0.2);
    p.kind = kind;
    p.bounce = kind === 'bone' ? 0.36 : 0.22;
    p.friction = kind === 'bone' ? 0.5 : 0.67;
    p.floor = true;
  }

  spawnChunkCluster(pos, dir, count = 8, colors = [0x6d1011, 0x8a1b1c, 0x47100e], force = 4) {
    for (let i = 0; i < count; i++) {
      const vel = dir.clone().multiplyScalar(rand(0.2, 1.0) * force)
        .add(new THREE.Vector3(rand(-2.8, 2.8), rand(0.6, 4.0), rand(-2.8, 2.8)));
      this.spawnGib(
        pos.clone().add(new THREE.Vector3(rand(-0.16, 0.16), rand(-0.14, 0.2), rand(-0.16, 0.16))),
        vel, choice(colors), rand(0.055, 0.19), 'flesh', 13
      );
    }
  }

  spawnOrgan(pos, dir, type = 'flesh') {
    const conf = {
      brain: { c: 0xd18c8a, s: 0.18 },
      heart: { c: 0x7e1014, s: 0.14 },
      lung: { c: 0x9c4d4f, s: 0.16 },
      intestine: { c: 0xb06b58, s: 0.14 },
      eye: { c: 0xe6ded0, s: 0.07 },
      bone: { c: 0xd7cfb5, s: 0.14 },
      cloth: { c: 0x5f5546, s: 0.11 },
    }[type] || { c: 0x8e2928, s: 0.13 };
    this.spawnGib(pos, dir.clone().multiplyScalar(rand(1, 4)).add(new THREE.Vector3(rand(-1, 1), rand(1, 3), rand(-1, 1))), conf.c, conf.s, type, 12);
  }

  spawnSmoke(pos, opts = {}) {
    let p = this.smoke.find((s) => !s.active);
    if (!p) {
      p = this.smoke[0];
      for (let i = 0; i < this.smoke.length; i++) if (this.smoke[i].life < p.life) p = this.smoke[i];
    }
    p.active = true;
    p.sprite.visible = true;
    p.sprite.position.copy(pos);
    p.vel.copy(opts.vel || new THREE.Vector3(rand(-0.3, 0.3), rand(0.2, 0.8), rand(-0.3, 0.3)));
    p.maxLife = p.life = opts.life ?? rand(1.2, 2.8);
    p.size = opts.size ?? rand(0.6, 1.8);
    p.grow = opts.grow ?? rand(0.4, 1.2);
    p.opacity = opts.opacity ?? rand(0.18, 0.35);
    p.color.set(opts.color ?? 0x8d877b);
    p.sprite.material.color.copy(p.color);
    p.sprite.material.opacity = p.opacity;
    p.sprite.scale.set(p.size, p.size, 1);
    p.sprite.material.rotation = rand(0, 6.28);
  }

  spawnFire(pos, opts = {}) {
    let p = this.fire.find((s) => !s.active);
    if (!p) {
      p = this.fire[0];
      for (let i = 0; i < this.fire.length; i++) if (this.fire[i].life < p.life) p = this.fire[i];
    }
    p.active = true;
    p.sprite.visible = true;
    p.sprite.position.copy(pos);
    p.vel.copy(opts.vel || new THREE.Vector3(rand(-0.4, 0.4), rand(0.8, 2.2), rand(-0.4, 0.4)));
    p.maxLife = p.life = opts.life ?? rand(0.25, 0.7);
    p.size = opts.size ?? rand(0.45, 1.4);
    p.grow = opts.grow ?? rand(0.8, 2.2);
    p.opacity = opts.opacity ?? rand(0.45, 0.8);
    p.color.set(opts.color ?? choice([0xff7a27, 0xffb24a, 0xff4b1f]));
    p.sprite.material.color.copy(p.color);
    p.sprite.material.opacity = p.opacity;
    p.sprite.scale.set(p.size, p.size, 1);
  }

  tracer(start, end, color = 0xffe4b5, life = 0.055) {
    const t = this.tracers[this.tracerIdx];
    this.tracerIdx = (this.tracerIdx + 1) % this.tracers.length;
    const dir = end.clone().sub(start);
    const len = dir.length();
    if (len < 0.01) return;
    t.active = true;
    t.life = t.maxLife = life;
    t.color.setHex(color);
    t.mesh.visible = true;
    t.mesh.position.copy(start);
    t.mesh.scale.set(1, len, 1);
    t.mesh.quaternion.setFromUnitVectors(_up, dir.normalize());
    t.mesh.material.color.copy(t.color);
    t.mesh.material.opacity = 0.9;
  }

  muzzleFlash(pos, dir, scale = 1) {
    this.muzzleSprite.position.copy(pos);
    this.muzzleSprite.position.addScaledVector(dir, 0.12);
    this.muzzleSprite.scale.set(1.8 * scale, 1.8 * scale, 1);
    this.muzzleSprite.material.opacity = 0.95;
    this.muzzleSprite.material.rotation = rand(0, 6.28);
    this.muzzleLight.position.copy(pos);
    this.muzzleLight.intensity = 8 * scale;
    this.muzzleLight.distance = 8 + scale * 4;
    this.muzzleTimer = 0.055;
    this.spawnSparks(pos, dir, 6, 0xffb057);
    for (let i = 0; i < 3; i++) this.spawnSmoke(pos, { size: rand(0.2, 0.5), life: rand(0.3, 0.8), opacity: 0.14, color: 0x9b8d7c, vel: dir.clone().multiplyScalar(rand(0.5, 1.5)).add(new THREE.Vector3(rand(-0.2, 0.2), 0.2, rand(-0.2, 0.2))) });
  }

  addStain(x, z, size = 0.6, color = 0x4a0708) {
    const p = this.stains[this.stainIdx];
    this.stainIdx = (this.stainIdx + 1) % this.stains.length;
    p.active = true;
    const y = this.world.heightAt(x, z) + 0.035;
    _p.set(x, y, z);
    _q.setFromEuler(new THREE.Euler(-Math.PI / 2, 0, rand(0, 6.28)));
    _s.set(size, size * rand(0.6, 1.15), 1);
    _m.compose(_p, _q, _s);
    this.stainMesh.setMatrixAt(this.stainIdx, _m);
    this.stainMesh.setColorAt(this.stainIdx, new THREE.Color(color).offsetHSL(0, 0, rand(-0.05, 0.03)));
    this.stainMesh.instanceMatrix.needsUpdate = true;
    this.stainMesh.instanceColor.needsUpdate = true;
  }

  bloodSplat(pos, count = 1) {
    for (let i = 0; i < count; i++) {
      this.addStain(pos.x + rand(-0.4, 0.4), pos.z + rand(-0.4, 0.4), rand(0.25, 0.9));
    }
  }

  addFireField(pos, duration = 6, radius = 2.2) {
    this.fires.push({ pos: pos.clone(), duration, radius, age: 0, tick: 0 });
  }

  bloodRain(center, radius = 12, count = 100) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2), r = rand(0, radius);
      const x = center.x + Math.cos(a) * r, z = center.z + Math.sin(a) * r;
      const y = this.world.heightAt(x, z) + rand(5, 14);
      const p = this.blood[this.bloodIdx];
      this.bloodIdx = (this.bloodIdx + 1) % this.blood.length;
      p.active = true;
      p.pos.set(x, y, z);
      p.vel.set(rand(-0.3, 0.3), rand(-1, 0.4), rand(-0.3, 0.3));
      p.maxLife = p.life = rand(1.5, 4);
      p.size = rand(0.03, 0.08);
      p.color.setHex(0x65080b);
      p.rot.set(rand(0, 3), rand(0, 3), rand(0, 3));
      p.spin.set(rand(-5, 5), rand(-5, 5), rand(-5, 5));
      p.trail = 0.08;
      p.floor = true;
    }
  }

  explosion(pos, radius = 5, power = 1) {
    // flash sphere
    const flash = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshBasicMaterial({
      color: 0xffd59b, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    flash.position.copy(pos);
    flash.scale.setScalar(0.4);
    this.scene.add(flash);
    this.flashes.push({ mesh: flash, life: 0.32, maxLife: 0.32, from: 0.4, to: radius * 1.2, baseOpacity: 0.95 });
    const core = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshBasicMaterial({
      color: 0xff5b20, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    core.position.copy(pos);
    core.scale.setScalar(0.3);
    this.scene.add(core);
    this.flashes.push({ mesh: core, life: 0.5, maxLife: 0.5, from: 0.5, to: radius * 0.7, baseOpacity: 0.65 });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.75, 1, 48), new THREE.MeshBasicMaterial({
      color: 0xffb36c, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.copy(pos);
    ring.position.y = this.world.heightAt(pos.x, pos.z) + 0.08;
    ring.scale.setScalar(0.5);
    this.scene.add(ring);
    this.flashes.push({ mesh: ring, life: 0.55, maxLife: 0.55, from: 0.5, to: radius * 1.55, ring: true });

    const light = new THREE.PointLight(0xff7f36, 55 * power, radius * 5, 1.7);
    light.position.copy(pos);
    this.scene.add(light);
    this.flashes.push({ light, life: 0.38, maxLife: 0.38, isLight: true });

    for (let i = 0; i < 70; i++) {
      const dir = new THREE.Vector3(rand(-1, 1), rand(-0.2, 1), rand(-1, 1)).normalize();
      this.spawnFire(pos.clone().addScaledVector(dir, rand(0, radius * 0.4)), {
        vel: dir.clone().multiplyScalar(rand(2, 10)),
        size: rand(0.5, 2.4), life: rand(0.3, 1.1), grow: rand(1, 3), opacity: rand(0.4, 0.9),
      });
    }
    for (let i = 0; i < 34; i++) {
      const dir = new THREE.Vector3(rand(-1, 1), rand(0.2, 1), rand(-1, 1)).normalize();
      this.spawnSmoke(pos.clone().addScaledVector(dir, rand(0, radius * 0.55)), {
        vel: dir.clone().multiplyScalar(rand(1, 4)).add(new THREE.Vector3(0, rand(0.4, 1.6), 0)),
        size: rand(1.2, 3.4), life: rand(1.2, 3.8), grow: rand(0.5, 1.8),
        opacity: rand(0.2, 0.42), color: chance(0.45) ? 0x3d3b34 : 0x7b6e5b,
      });
    }
    this.spawnSparks(pos, _up, 90, 0xffb45e);
    this.spawnDust(pos, _up, 22, 0x6d5f4c);
    this.muzzleLight.position.copy(pos);
    this.muzzleLight.intensity = 26;
    this.muzzleLight.distance = radius * 5;
    this.muzzleTimer = 0.2;
  }

  lightning(from, to) {
    const points = [];
    const segments = 12;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const p = from.clone().lerp(to, t);
      if (i > 0 && i < segments) {
        p.x += rand(-1.1, 1.1) * (1 - Math.abs(t - 0.5));
        p.z += rand(-1.1, 1.1) * (1 - Math.abs(t - 0.5));
      }
      points.push(p);
    }
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({
      color: 0xd8efff, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    this.scene.add(line);
    this.flashes.push({ mesh: line, life: 0.3, maxLife: 0.3, lightning: true });
    const glowLine = new THREE.Line(geo.clone(), new THREE.LineBasicMaterial({
      color: 0x6ba7ff, transparent: true, opacity: 0.38, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    this.scene.add(glowLine);
    this.flashes.push({ mesh: glowLine, life: 0.4, maxLife: 0.4, lightning: true });
    this.lightningLight.position.copy(to).add(new THREE.Vector3(0, 2, 0));
    this.lightningLight.intensity = 35;
    this.lightningLight.distance = 30;
    this.spawnSparks(to, _up, 40, 0xcce4ff);
    this.spawnDust(to, _up, 14, 0x8f8676);
  }

  update(dt, time) {
    this.time = time;
    this.updateBlood(dt);
    this.updateSparks(dt);
    this.updateGibs(dt);
    this.updateSmoke(dt);
    this.updateTracers(dt);
    this.updateFlashes(dt);
    this.updateFires(dt);

    if (this.muzzleTimer > 0) {
      this.muzzleTimer -= dt;
      if (this.muzzleTimer <= 0) {
        this.muzzleLight.intensity = 0;
        this.muzzleSprite.material.opacity = 0;
      } else {
        this.muzzleLight.intensity *= Math.max(0, 1 - dt * 13);
      }
    }
    this.lightningLight.intensity *= Math.max(0, 1 - dt * 9);
  }

  updateBlood(dt) {
    let dirty = false;
    for (let i = 0; i < this.blood.length; i++) {
      const p = this.blood[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        _m.makeScale(0, 0, 0);
        this.bloodMesh.setMatrixAt(i, _m);
        dirty = true;
        continue;
      }
      p.vel.y -= 15 * dt;
      p.vel.multiplyScalar(1 - dt * 0.45);
      p.pos.addScaledVector(p.vel, dt);
      p.rot.x += p.spin.x * dt; p.rot.y += p.spin.y * dt; p.rot.z += p.spin.z * dt;
      const ground = this.world.heightAt(p.pos.x, p.pos.z);
      if (p.pos.y < ground + p.size * 0.5) {
        if (chance(0.19)) this.addStain(p.pos.x, p.pos.z, rand(0.14, 0.4) * (0.7 + p.size * 5));
        p.active = false;
        _m.makeScale(0, 0, 0);
        this.bloodMesh.setMatrixAt(i, _m);
        dirty = true;
        continue;
      }
      const fade = clamp(p.life / Math.min(0.35, p.maxLife), 0, 1);
      _p.copy(p.pos);
      _q.setFromEuler(p.rot);
      const sc = p.size * fade;
      _s.set(sc, sc, sc);
      _m.compose(_p, _q, _s);
      this.bloodMesh.setMatrixAt(i, _m);
      this.bloodMesh.setColorAt(i, p.color);
      dirty = true;
    }
    if (dirty) {
      this.bloodMesh.instanceMatrix.needsUpdate = true;
      if (this.bloodMesh.instanceColor) this.bloodMesh.instanceColor.needsUpdate = true;
    }
  }

  updateSparks(dt) {
    let dirty = false;
    for (let i = 0; i < this.sparks.length; i++) {
      const p = this.sparks[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        _m.makeScale(0, 0, 0); this.sparkMesh.setMatrixAt(i, _m); dirty = true; continue;
      }
      p.vel.y -= 13 * dt;
      p.pos.addScaledVector(p.vel, dt);
      const ground = this.world.heightAt(p.pos.x, p.pos.z);
      if (p.pos.y < ground + 0.02) {
        p.pos.y = ground + 0.02;
        p.vel.y *= -0.35;
        p.vel.x *= 0.6; p.vel.z *= 0.6;
      }
      const sc = p.size * (p.life / p.maxLife);
      _p.copy(p.pos); _s.set(sc, sc, sc);
      _m.compose(_p, _q.identity(), _s);
      this.sparkMesh.setMatrixAt(i, _m);
      dirty = true;
    }
    if (dirty) this.sparkMesh.instanceMatrix.needsUpdate = true;
  }

  updateGibs(dt) {
    let dirty = false;
    for (let i = 0; i < this.gibs.length; i++) {
      const p = this.gibs[i];
      if (!p.active) continue;
      p.life += dt;
      p.vel.y -= 18 * dt;
      p.pos.addScaledVector(p.vel, dt);
      p.rot.x += p.spin.x * dt; p.rot.y += p.spin.y * dt; p.rot.z += p.spin.z * dt;
      const ground = this.world.heightAt(p.pos.x, p.pos.z) + p.size * 0.45;
      if (p.pos.y < ground) {
        p.pos.y = ground;
        if (p.vel.y < -0.4) {
          p.vel.y *= -p.bounce;
          p.vel.x *= p.friction; p.vel.z *= p.friction;
          p.spin.multiplyScalar(0.72);
        } else {
          p.vel.y = 0;
          p.vel.x *= 1 - dt * 5; p.vel.z *= 1 - dt * 5;
          p.spin.multiplyScalar(1 - dt * 6);
        }
        p.trail -= dt;
        if (p.trail <= 0 && p.kind !== 'bone' && p.kind !== 'cloth') {
          p.trail = rand(0.18, 0.5);
          if (chance(0.55)) this.addStain(p.pos.x, p.pos.z, p.size * rand(2.2, 5));
        }
      }
      const sc = p.size;
      _p.copy(p.pos); _q.setFromEuler(p.rot); _s.set(sc, sc * rand(0.85, 1), sc);
      _m.compose(_p, _q, _s);
      this.gibMesh.setMatrixAt(i, _m);
      this.gibMesh.setColorAt(i, p.color);
      dirty = true;
    }
    if (dirty) {
      this.gibMesh.instanceMatrix.needsUpdate = true;
      if (this.gibMesh.instanceColor) this.gibMesh.instanceColor.needsUpdate = true;
    }
  }

  updateSmoke(dt) {
    for (const p of this.smoke) {
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) { p.active = false; p.sprite.visible = false; continue; }
      p.vel.y += dt * 0.25;
      p.vel.multiplyScalar(1 - dt * 0.7);
      p.sprite.position.addScaledVector(p.vel, dt);
      const t = p.life / p.maxLife;
      p.sprite.scale.setScalar(p.size * (1 + (1 - t) * p.grow));
      p.sprite.material.opacity = p.opacity * Math.sin(Math.min(1, (1 - t) * 1.4) * Math.PI * 0.5) * t;
      p.sprite.material.rotation += dt * 0.2;
    }
    for (const p of this.fire) {
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) { p.active = false; p.sprite.visible = false; continue; }
      p.vel.y += dt * 0.9;
      p.vel.x *= 1 - dt * 2.2; p.vel.z *= 1 - dt * 2.2;
      p.sprite.position.addScaledVector(p.vel, dt);
      const t = p.life / p.maxLife;
      p.sprite.scale.setScalar(p.size * (1 + (1 - t) * p.grow));
      p.sprite.material.opacity = p.opacity * t;
    }
  }

  updateTracers(dt) {
    for (const t of this.tracers) {
      if (!t.active) continue;
      t.life -= dt;
      if (t.life <= 0) { t.active = false; t.mesh.visible = false; continue; }
      t.mesh.material.opacity = (t.life / t.maxLife) * 0.9;
    }
  }

  updateFlashes(dt) {
    for (let i = this.flashes.length - 1; i >= 0; i--) {
      const f = this.flashes[i];
      f.life -= dt;
      if (f.life <= 0) {
        if (f.mesh) {
          this.scene.remove(f.mesh);
          f.mesh.geometry?.dispose();
          f.mesh.material?.dispose();
        }
        if (f.light) this.scene.remove(f.light);
        this.flashes.splice(i, 1);
        continue;
      }
      const t = 1 - f.life / f.maxLife;
      if (f.isLight && f.light) {
        f.light.intensity = 55 * (1 - t) * (1 - t);
      } else if (f.ring) {
        f.mesh.scale.setScalar(f.from + (f.to - f.from) * t);
        f.mesh.material.opacity = 0.8 * (1 - t);
      } else if (f.lightning) {
        f.mesh.material.opacity = 1 - t;
      } else {
        f.mesh.scale.setScalar(f.from + (f.to - f.from) * t);
        f.mesh.material.opacity = (f.baseOpacity ?? 0.95) * (1 - t);
      }
    }
  }

  updateFires(dt) {
    for (let i = this.fires.length - 1; i >= 0; i--) {
      const f = this.fires[i];
      f.age += dt;
      f.tick -= dt;
      if (f.age > f.duration) { this.fires.splice(i, 1); continue; }
      if (f.tick <= 0) {
        f.tick = 0.06;
        const a = rand(0, Math.PI * 2), r = rand(0, f.radius);
        const x = f.pos.x + Math.cos(a) * r, z = f.pos.z + Math.sin(a) * r;
        const y = this.world.heightAt(x, z);
        this.spawnFire(new THREE.Vector3(x, y + rand(0.1, 0.8), z), {
          vel: new THREE.Vector3(rand(-0.3, 0.3), rand(1, 2.8), rand(-0.3, 0.3)),
          size: rand(0.3, 0.95), life: rand(0.3, 0.85), grow: rand(0.8, 1.7), opacity: rand(0.4, 0.8),
        });
        if (chance(0.45)) this.spawnSmoke(new THREE.Vector3(x, y + rand(0.7, 1.5), z), {
          size: rand(0.4, 1.1), life: rand(0.8, 2), grow: rand(0.5, 1.4), opacity: 0.18, color: 0x403b32,
        });
      }
    }
  }

  countActive() {
    let n = 0;
    for (const p of this.blood) if (p.active) n++;
    for (const p of this.gibs) if (p.active) n++;
    return n;
  }
}
