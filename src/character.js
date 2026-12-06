import * as THREE from 'three';
import {
  clamp, lerp, damp, rand, randInt, chance, choice, varyColor, bloodTint,
  smoothstep
} from './utils.js';

const VOX = 0.045;
const UP = new THREE.Vector3(0, 1, 0);
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _m = new THREE.Matrix4();
const _s = new THREE.Vector3();
const _zero = new THREE.Matrix4().makeScale(0, 0, 0);
const _euler = new THREE.Euler();
const _color = new THREE.Color();

const SKIN_TONES = [0xe8b88f, 0xd9a276, 0xc2845c, 0x9e6544, 0x70462e, 0x4e3021, 0xf0c7a2, 0xbb7b55];
const HAIR_COLORS = [0x241a12, 0x3a281a, 0x5a3b20, 0x8c6334, 0xcaa46a, 0x171512, 0x6d2d1c, 0xd6d1c3, 0x2f2a2a];
const EYE_COLORS = [0x3e6b5c, 0x4a7a9c, 0x6f8a4a, 0x7a5a3c, 0x2f2d2b, 0x6d8e9e, 0x9d7c4a];
const CLOTH_COLORS = [0x6d3430, 0x334b4b, 0x7b6a42, 0x3b3f55, 0x5b5e4a, 0x7f4b35, 0x2f3a3e, 0x8c7e63, 0x4f353d, 0x3c5143];
const PANTS_COLORS = [0x30394a, 0x35362f, 0x4b4438, 0x222b32, 0x584d3c, 0x3a3f45, 0x2a2a2a];
const ZOMBIE_SKIN = [0x72815f, 0x66765f, 0x7e8268, 0x5f6c58, 0x8a8d72, 0x756b5a];
const ALIEN_SKIN = [0x4e7d86, 0x5d6a9c, 0x6f5286, 0x3f766e, 0x7b5b74];
const CIV_NAMES = ['MARA VOSS', 'ELI KANE', 'DARA OKONKWO', 'JUNO REYES', 'HAL PETERSEN', 'NIA SOL', 'TOMAS BRIGHT', 'IRIS VALE', 'KAI MORROW', 'RUTH ADEYEMI', 'LEO SANTOS', 'MAYA CHEN', 'ABEL PRICE', 'SANA IQBAL', 'NOAH GRAY', 'LENA ORTIZ', 'FINN MERCER', 'AMARA BOOTHE'];
const SOLDIER_NAMES = ['SGT. HALE', 'CPL. ROOK', 'PVT. VEGA', 'SPC. DUNN', 'LT. MARS', 'SGT. OKAFOR', 'CPL. WARD', 'PVT. KESSLER'];
const ZOMBIE_NAMES = ['INFECTED 07', 'INFECTED 12', 'HOST 31', 'FERAL 08', 'ROTTER 44', 'SHAMBLER 19'];
const ALIEN_NAMES = ['XENO-1', 'THRALL-9', 'VISITOR-3', 'SPIRE-BROOD', 'NULL-6'];

const LAYER_DEPTH = { hair: 0, cloth: 0, skin: 1, fat: 2, muscle: 3, bone: 4, organ: 3, eye: 0 };

function paletteFromType(type, opts) {
  const sex = opts.sex || (chance(0.5) ? 'male' : 'female');
  const age = opts.age ?? rand(18, 68);
  const skin = choice(SKIN_TONES);
  const hair = choice(HAIR_COLORS);
  const eye = choice(EYE_COLORS);
  const shirt = choice(CLOTH_COLORS);
  const pants = choice(PANTS_COLORS);
  const shoe = choice([0x1d1e1b, 0x2b2118, 0x33322c, 0x4b3828]);
  if (type === 'soldier') {
    return { sex, age: rand(22, 44), skin, hair: choice([0x241a12, 0x3a281a, 0x5a3b20]), eye,
      shirt: 0x46523a, shirtAlt: 0x5d6747, pants: 0x394235, shoe: 0x1a1b18, pattern: 'camo',
      cloth: 0x46523a, vest: 0x252b22, helmet: 0x3a4431, metal: 0x2f332c };
  }
  if (type === 'zombie') {
    return { sex, age: rand(17, 70), skin: choice(ZOMBIE_SKIN), hair: choice([0x231d16, 0x30251b, 0x4d3d29, 0x171512]),
      eye: choice([0xd8d4b7, 0x9f9b6d, 0x9f4037, 0xc8c3a4]), shirt: choice([0x504238, 0x4a4c3d, 0x3b3430, 0x5e5745]),
      shirtAlt: choice([0x3c352d, 0x2d2c25]), pants: choice([0x30322d, 0x3a342b, 0x2a2c28]), shoe: 0x24231d,
      pattern: 'torn', rotten: true, blood: 0x4f090a };
  }
  if (type === 'alien') {
    return { sex: 'xeno', age: 0, skin: choice(ALIEN_SKIN), hair: 0x1e1e2a, eye: 0xd7f3e6,
      shirt: choice(ALIEN_SKIN), shirtAlt: 0x303d4a, pants: choice(ALIEN_SKIN), shoe: 0x2b3133,
      pattern: 'alien', alien: true };
  }
  return { sex, age, skin, hair, eye, shirt, shirtAlt: new THREE.Color(shirt).offsetHSL(0.03, -0.06, rand(-0.08, 0.06)).getHex(),
    pants, shoe, pattern: choice(['plain', 'plain', 'stripe', 'plaid', 'jacket', 'dress']), };
}

function createPartMaterial() {
  return new THREE.MeshStandardMaterial({ roughness: 0.79, metalness: 0.02, vertexColors: false });
}

function makeInvisibleHitMat() {
  return new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false, side: THREE.DoubleSide });
}

export class VoxelCharacter {
  constructor(game, type = 'civilian', options = {}) {
    this.game = game;
    this.scene = game.scene;
    this.world = game.world;
    this.type = type;
    this.isPlayer = type === 'player';
    this.variant = options.variant ?? randInt(0, 3);
    this.spec = paletteFromType(type === 'player' ? 'soldier' : type, options);
    if (options.spec) Object.assign(this.spec, options.spec);
    this.name = options.name || this.makeName(type);
    this.faction = type === 'zombie' ? 'zombie' : type === 'alien' ? 'alien' : 'human';
    this.alive = true;
    this.ragdoll = false;
    this.recovering = false;
    this.state = 'idle';
    this.balance = 1;
    this.balanceVel = 0;
    this.health = this.isPlayer ? 120 : type === 'soldier' ? 115 : type === 'zombie' ? 85 : type === 'alien' ? 135 : 90;
    this.maxHealth = this.health;
    this.armor = type === 'soldier' ? 18 : type === 'alien' ? 12 : 0;
    this.age = this.spec.age;
    this.sex = this.spec.sex;
    this.heightScale = options.heightScale ?? (this.spec.alien ? rand(1.03, 1.12) : rand(0.93, 1.06));
    this.buildScale = options.buildScale ?? (this.spec.sex === 'female' ? rand(0.92, 1.0) : rand(0.98, 1.08));
    this.speedWalk = type === 'zombie' ? rand(0.72, 0.98) : type === 'alien' ? rand(1.1, 1.3) : rand(1.3, 1.55);
    this.speedRun = type === 'zombie' ? rand(1.35, 1.8) : type === 'alien' ? rand(2.5, 3.1) : rand(2.7, 3.5);
    this.stepPhase = rand(0, Math.PI * 2);
    this.gaitSpeed = 0;
    this.aimWeight = 0;
    this.aimPitch = 0;
    this.target = null;
    this.targetTimer = rand(0, 1.2);
    this.attackCd = rand(0.4, 1.8);
    this.thinkTimer = 0;
    this.wander = null;
    this.flinch = 0;
    this.flinchDir = new THREE.Vector3();
    this.stagger = 0;
    this.staggerDir = new THREE.Vector3();
    this.recoil = 0;
    this.bleeders = [];
    this.bleedOut = 0;
    this.debris = [];
    this.stumps = [];
    this.removedVoxels = 0;
    this.hitboxes = [];
    this.parts = {};
    this.partList = [];
    this.eyes = [];
    this.eyeEjected = false;
    this.deathTimer = 0;
    this.recoverTimer = 0;
    this.ragdollState = null;
    this.hostileToPlayer = false;
    this.lastHitBy = null;
    this.lastDamageCause = '';
    this.hitFlash = 0;
    this.corpseAge = 0;
    this.voiceTimer = rand(4, 14);
    this.grounded = true;
    this.moveSpeed = 0;
    this.isAiming = type === 'soldier' || this.isPlayer;
    this.crouch = 0;
    this.inWater = false;
    this.deathRegistered = false;
    this.spawnTime = performance.now() / 1000;

    this.root = new THREE.Group();
    this.root.name = `${type}_${this.name}`;
    this.root.scale.set(1, this.heightScale, 1);
    this.root.userData.character = this;
    this.scene.add(this.root);
    this.pelvisBaseY = 0.9;
    this.buildSkeleton();
    this.buildAllVoxels();
    this.buildEyes();
    this.buildWeapon();
    this.root.position.copy(options.position || new THREE.Vector3(0, this.world.heightAt(0, 10), 0));
    this.yaw = options.yaw ?? rand(0, Math.PI * 2);
    this.root.rotation.y = this.yaw;
    this.baseY = this.root.position.y;
  }

  makeName(type) {
    const pool = type === 'soldier' || type === 'player' ? SOLDIER_NAMES : type === 'zombie' ? ZOMBIE_NAMES : type === 'alien' ? ALIEN_NAMES : CIV_NAMES;
    return choice(pool) + (chance(0.18) ? `-${randInt(2, 9)}` : '');
  }

  buildSkeleton() {
    const S = this.spec;
    const broad = this.buildScale;
    const female = S.sex === 'female';
    this.dims = {
      shoulderW: (this.spec.alien ? 0.45 : female ? 0.355 : 0.415) * broad,
      hipW: (female ? 0.315 : 0.295) * broad,
      torsoD: (female ? 0.21 : 0.235) * broad,
      torsoH: (this.spec.alien ? 0.6 : female ? 0.51 : 0.55) * this.heightScale,
      headW: this.spec.alien ? 0.26 : female ? 0.22 : 0.235,
      headH: this.spec.alien ? 0.34 : 0.275,
      headD: this.spec.alien ? 0.24 : 0.225,
      armLen: this.spec.alien ? 0.36 : 0.29,
      foreLen: this.spec.alien ? 0.31 : 0.255,
      thighLen: this.spec.alien ? 0.45 : 0.42,
      shinLen: this.spec.alien ? 0.4 : 0.355,
    };
    const d = this.dims;
    this.pelvisBaseY = 0.9 * this.heightScale;
    const addGroup = (name, parent, pivot) => {
      const g = new THREE.Group();
      g.name = name;
      g.position.set(...pivot);
      parent.add(g);
      return g;
    };
    const pelvis = addGroup('pelvis', this.root, [0, this.pelvisBaseY, 0]);
    const torso = addGroup('torso', pelvis, [0, 0.08, 0]);
    const head = addGroup('head', torso, [0, d.torsoH + 0.035, 0]);
    const upperArmR = addGroup('upperArmR', torso, [d.shoulderW / 2 + 0.02, d.torsoH - 0.055, 0]);
    const foreArmR = addGroup('foreArmR', upperArmR, [0, -d.armLen, 0]);
    const handR = addGroup('handR', foreArmR, [0, -d.foreLen, 0]);
    const upperArmL = addGroup('upperArmL', torso, [-d.shoulderW / 2 - 0.02, d.torsoH - 0.055, 0]);
    const foreArmL = addGroup('foreArmL', upperArmL, [0, -d.armLen, 0]);
    const handL = addGroup('handL', foreArmL, [0, -d.foreLen, 0]);
    const thighR = addGroup('thighR', pelvis, [d.hipW * 0.31, -0.06, 0]);
    const shinR = addGroup('shinR', thighR, [0, -d.thighLen, 0]);
    const footR = addGroup('footR', shinR, [0, -d.shinLen, 0]);
    const thighL = addGroup('thighL', pelvis, [-d.hipW * 0.31, -0.06, 0]);
    const shinL = addGroup('shinL', thighL, [0, -d.thighLen, 0]);
    const footL = addGroup('footL', shinL, [0, -d.shinLen, 0]);
    this.groups = { pelvis, torso, head, upperArmR, foreArmR, handR, upperArmL, foreArmL, handL, thighR, shinR, footR, thighL, shinL, footL };
    if (this.spec.alien) {
      const upperArmR2 = addGroup('upperArmR2', torso, [d.shoulderW / 2 + 0.01, d.torsoH - 0.18, -0.03]);
      const foreArmR2 = addGroup('foreArmR2', upperArmR2, [0, -d.armLen * 0.72, 0]);
      const upperArmL2 = addGroup('upperArmL2', torso, [-d.shoulderW / 2 - 0.01, d.torsoH - 0.18, -0.03]);
      const foreArmL2 = addGroup('foreArmL2', upperArmL2, [0, -d.armLen * 0.72, 0]);
      Object.assign(this.groups, { upperArmR2, foreArmR2, upperArmL2, foreArmL2 });
    }
    this.partDefs = [
      { name: 'pelvis', group: pelvis, shape: 'pelvis', w: d.hipW + 0.045, h: 0.22, dep: 0.23, y0: -0.13, cloth: 'pants', health: 130 },
      { name: 'torso', group: torso, shape: 'torso', w: d.shoulderW, h: d.torsoH, dep: d.torsoD, y0: 0, cloth: 'shirt', health: 165 },
      { name: 'head', group: head, shape: 'head', w: d.headW, h: d.headH, dep: d.headD, y0: 0, cloth: 'head', health: 80 },
      { name: 'upperArmR', group: upperArmR, shape: 'limb', w: 0.105 * broad, h: d.armLen, dep: 0.11 * broad, y0: -d.armLen, cloth: 'sleeve', health: 70 },
      { name: 'foreArmR', group: foreArmR, shape: 'limb', w: 0.086 * broad, h: d.foreLen, dep: 0.09 * broad, y0: -d.foreLen, cloth: 'skin', health: 55 },
      { name: 'handR', group: handR, shape: 'hand', w: 0.082 * broad, h: 0.095, dep: 0.065, y0: -0.095, cloth: 'skin', health: 34 },
      { name: 'upperArmL', group: upperArmL, shape: 'limb', w: 0.105 * broad, h: d.armLen, dep: 0.11 * broad, y0: -d.armLen, cloth: 'sleeve', health: 70 },
      { name: 'foreArmL', group: foreArmL, shape: 'limb', w: 0.086 * broad, h: d.foreLen, dep: 0.09 * broad, y0: -d.foreLen, cloth: 'skin', health: 55 },
      { name: 'handL', group: handL, shape: 'hand', w: 0.082 * broad, h: 0.095, dep: 0.065, y0: -0.095, cloth: 'skin', health: 34 },
      { name: 'thighR', group: thighR, shape: 'limb', w: 0.14 * broad, h: d.thighLen, dep: 0.15 * broad, y0: -d.thighLen, cloth: 'pants', health: 90 },
      { name: 'shinR', group: shinR, shape: 'limb', w: 0.115 * broad, h: d.shinLen, dep: 0.125 * broad, y0: -d.shinLen, cloth: 'pants', health: 75 },
      { name: 'footR', group: footR, shape: 'foot', w: 0.115 * broad, h: 0.085, dep: 0.23, y0: -0.085, cloth: 'boot', health: 40 },
      { name: 'thighL', group: thighL, shape: 'limb', w: 0.14 * broad, h: d.thighLen, dep: 0.15 * broad, y0: -d.thighLen, cloth: 'pants', health: 90 },
      { name: 'shinL', group: shinL, shape: 'limb', w: 0.115 * broad, h: d.shinLen, dep: 0.125 * broad, y0: -d.shinLen, cloth: 'pants', health: 75 },
      { name: 'footL', group: footL, shape: 'foot', w: 0.115 * broad, h: 0.085, dep: 0.23, y0: -0.085, cloth: 'boot', health: 40 },
    ];
    if (this.spec.alien) {
      const d2 = this.dims;
      this.partDefs.push(
        { name: 'upperArmR2', group: this.groups.upperArmR2, shape: 'limb', w: 0.08, h: d2.armLen * 0.72, dep: 0.085, y0: -d2.armLen * 0.72, cloth: 'alien', health: 55 },
        { name: 'foreArmR2', group: this.groups.foreArmR2, shape: 'limb', w: 0.07, h: d2.foreLen * 0.7, dep: 0.075, y0: -d2.foreLen * 0.7, cloth: 'alien', health: 45 },
        { name: 'upperArmL2', group: this.groups.upperArmL2, shape: 'limb', w: 0.08, h: d2.armLen * 0.72, dep: 0.085, y0: -d2.armLen * 0.72, cloth: 'alien', health: 55 },
        { name: 'foreArmL2', group: this.groups.foreArmL2, shape: 'limb', w: 0.07, h: d2.foreLen * 0.7, dep: 0.075, y0: -d2.foreLen * 0.7, cloth: 'alien', health: 45 }
      );
    }
  }

  buildAllVoxels() {
    for (const def of this.partDefs) {
      const part = {
        ...def, voxels: [], maxHealth: def.health, health: def.health,
        detached: false, hidden: false, group: def.group, mesh: null, hitbox: null,
        bleed: 0, parentName: null, hiddenCount: 0,
      };
      this.parts[part.name] = part;
      this.partList.push(part);
      this.generatePartVoxels(part);
      if (part.name === 'head') this.decorateHead(part);
      if (part.name === 'torso') this.decorateTorso(part);
      this.buildPartMesh(part);
      this.buildHitbox(part);
    }
    this.root.updateMatrixWorld(true);
  }

  generatePartVoxels(part) {
    const S = this.spec;
    const { w, h, dep, y0, shape } = part;
    const nx = Math.ceil(w / VOX), ny = Math.ceil(h / VOX), nz = Math.ceil(dep / VOX);
    const halfW = w / 2, halfD = dep / 2;
    const cx = 0;
    const zombie = this.type === 'zombie';
    const isHead = part.name === 'head';
    const isTorso = part.name === 'torso';
    const isPelvis = part.name === 'pelvis';
    const isLimb = shape === 'limb';
    const isFoot = shape === 'foot';
    for (let iy = 0; iy < ny; iy++) {
      const y = y0 + (iy + 0.5) * VOX;
      const ty = clamp((y - y0) / h, 0, 1);
      for (let ix = 0; ix < nx; ix++) {
        const x = cx - halfW + (ix + 0.5) * VOX;
        for (let iz = 0; iz < nz; iz++) {
          let z = -halfD + (iz + 0.5) * VOX;
          if (isFoot) z += 0.055;
          let rx = halfW, rz = halfD;
          let inside = false;
          let shell = 0;
          if (shape === 'head') {
            const jaw = 0.83 + ty * 0.17;
            const u = x / (halfW * jaw);
            const v = z / (halfD * (0.86 + ty * 0.14));
            const ww = (y - y0) / h * 2 - 1;
            const rr = u * u + v * v + ww * ww * 0.92;
            inside = rr <= 1;
            shell = (1 - Math.sqrt(rr)) * Math.min(halfW, halfD) / VOX;
          } else if (isTorso) {
            const chest = 0.78 + Math.sin(ty * Math.PI) * 0.27;
            rx = halfW * chest;
            rz = halfD * (0.78 + Math.sin(ty * Math.PI) * 0.25);
            const u = x / rx, v = z / rz;
            const rr = u * u + v * v;
            inside = rr <= 1 && ty > 0.015 && ty < 0.99;
            shell = (1 - Math.sqrt(rr)) * Math.min(rx, rz) / VOX;
          } else if (isPelvis) {
            const u = x / (halfW * (0.9 + Math.sin(ty * Math.PI) * 0.12));
            const v = z / (halfD * (0.88 + Math.sin(ty * Math.PI) * 0.12));
            const ww = (ty * 2 - 1) * 0.9;
            const rr = u * u + v * v + ww * ww * 0.45;
            inside = rr <= 1;
            shell = (1 - Math.sqrt(rr)) * Math.min(halfW, halfD) / VOX;
          } else if (isFoot) {
            const toe = smoothstep(-halfD, halfD, z);
            const u = x / (halfW * (0.82 + toe * 0.12));
            const v = z / (halfD * 1.02);
            const ww = (ty * 2 - 1) * 1.1;
            const rr = u * u + v * v + ww * ww * 0.28;
            inside = rr <= 1;
            shell = (1 - Math.sqrt(rr)) * Math.min(halfW, halfD) / VOX;
          } else {
            const taper = 0.76 + (1 - ty) * 0.24;
            rx = halfW * taper;
            rz = halfD * taper;
            const u = x / rx, v = z / rz;
            const rr = u * u + v * v;
            inside = rr <= 1;
            shell = (1 - Math.sqrt(rr)) * Math.min(rx, rz) / VOX;
          }
          if (!inside) continue;
          if (zombie && shell < 1.6 && chance(0.13)) continue;

          let layer, color;
          const depth = Math.max(0, shell);
          const central = Math.hypot(x, z);
          const isOrgan = this.organAt(part, x, y, z, depth);
          if (isOrgan) {
            layer = 'organ';
            color = isOrgan.color;
          } else if (isHead) {
            if (depth < 1.35) { layer = 'skin'; color = new THREE.Color(S.skin); }
            else if (depth < 2.4) { layer = 'fat'; color = new THREE.Color(0xb98f63); }
            else if (depth < 3.3) { layer = 'muscle'; color = new THREE.Color(0x7d2928); }
            else { layer = 'bone'; color = new THREE.Color(0xcfc4a5); }
            if (y - y0 > h * 0.58 || (z < -halfD * 0.15 && y - y0 > h * 0.22)) {
              if (depth < 1.7) { layer = 'hair'; color = new THREE.Color(S.hair); }
            }
            if (zombie && chance(0.05)) { layer = 'bone'; color = new THREE.Color(0xd4c9ad); }
          } else {
            const clothed = part.cloth !== 'skin' && part.cloth !== 'alien';
            if (depth < 1.1 && clothed) { layer = 'cloth'; color = this.clothColor(part, x, y, z, ty); }
            else if (depth < (clothed ? 2.15 : 1.15)) { layer = 'skin'; color = new THREE.Color(S.skin); }
            else if (depth < (clothed ? 3.15 : 2.2)) { layer = 'fat'; color = new THREE.Color(0xb88a5e); }
            else { layer = 'muscle'; color = new THREE.Color(0x772525); }
            if (isLimb && central < Math.max(0.025, Math.min(halfW, halfD) * 0.23) && ty > 0.04 && ty < 0.96) {
              layer = 'bone'; color = new THREE.Color(0xcec3a4);
            }
            if (isTorso && ((Math.abs(x) < 0.032 && z < 0.025) || (ty > 0.38 && ty < 0.7 && depth > 2.4 && Math.abs(x) > 0.04 && chance(0.22)))) {
              layer = 'bone'; color = new THREE.Color(0xd3c9ab);
            }
            if (isPelvis && central < 0.04 && ty < 0.65) { layer = 'bone'; color = new THREE.Color(0xc9bfa1); }
            if (zombie && depth < 2.2 && chance(0.09)) {
              layer = chance(0.22) ? 'bone' : 'muscle';
              color = new THREE.Color(layer === 'bone' ? 0xcfc2a2 : 0x662326);
            }
          }
          if (!color) continue;
          color = varyColor(color, 0.035);
          if (zombie && chance(0.03)) color.multiplyScalar(rand(0.72, 0.92));
          const v = { x, y, z, layer, depth, color, hidden: false, idx: part.voxels.length };
          part.voxels.push(v);
        }
      }
    }
    if (this.spec.alien) this.addAlienDetails(part);
    if (this.type === 'soldier' || this.isPlayer) this.addSoldierDetails(part);
    if (zombie) this.addZombieDetails(part);
  }

  organAt(part, x, y, z, depth) {
    if (part.name === 'head' && depth > 2.6) {
      const d = Math.hypot(x * 1.0, (y - 0.17) * 0.9, z * 1.05);
      if (d < 0.085) return { type: 'brain', color: new THREE.Color(0xc98282) };
    }
    if (part.name === 'torso' && depth > 2.0) {
      const heart = Math.hypot((x + 0.025) / 0.06, (y - 0.35) / 0.07, z / 0.055);
      if (heart < 1) return { type: 'heart', color: new THREE.Color(0x7e161b) };
      const lungL = Math.hypot((x - 0.09) / 0.075, (y - 0.37) / 0.09, z / 0.05);
      const lungR = Math.hypot((x + 0.09) / 0.075, (y - 0.37) / 0.09, z / 0.05);
      if (lungL < 1 || lungR < 1) return { type: 'lung', color: new THREE.Color(0x9a4e50) };
      const guts = Math.hypot(x / 0.105, (y - 0.16) / 0.115, z / 0.065);
      if (guts < 1) return { type: 'intestine', color: new THREE.Color(0xa96450) };
      const stomach = Math.hypot((x - 0.055) / 0.055, (y - 0.25) / 0.05, z / 0.045);
      if (stomach < 1) return { type: 'intestine', color: new THREE.Color(0x9d5d45) };
    }
    if (part.name === 'pelvis' && depth > 2.1) {
      const d = Math.hypot(x / 0.07, (y + 0.02) / 0.06, z / 0.05);
      if (d < 1) return { type: 'intestine', color: new THREE.Color(0x9b5b49) };
    }
    return null;
  }

  clothColor(part, x, y, z, ty) {
    const S = this.spec;
    let base;
    if (part.cloth === 'pants') base = S.pants;
    else if (part.cloth === 'boot') base = S.shoe;
    else if (part.cloth === 'sleeve') base = S.shirt;
    else if (part.cloth === 'alien') base = S.skin;
    else base = S.shirt;
    let c = new THREE.Color(base);
    if (S.pattern === 'stripe' && Math.floor((y + 4) / (VOX * 5)) % 2 === 0) c = new THREE.Color(S.shirtAlt);
    if (S.pattern === 'plaid') {
      const a = Math.floor((x + 2) / (VOX * 4)) % 2;
      const b = Math.floor((y + 2) / (VOX * 4)) % 2;
      if (a === b) c = new THREE.Color(S.shirtAlt);
    }
    if (S.pattern === 'camo') {
      const n = Math.sin(x * 91.7 + y * 37.1 + z * 53.3);
      if (n > 0.35) c = new THREE.Color(S.shirtAlt);
      if (n < -0.55) c = new THREE.Color(0x2e382b);
    }
    if (S.pattern === 'torn') {
      if (chance(0.08)) c.multiplyScalar(rand(0.55, 0.82));
      if (chance(0.035)) c = new THREE.Color(0x4d4539);
    }
    if (S.pattern === 'jacket' && ty > 0.35) c.multiplyScalar(0.78);
    if (part.cloth === 'pants' && ty < 0.22) c.multiplyScalar(0.65);
    if (S.alien) c = new THREE.Color(S.skin);
    return c;
  }

  addExtraVoxel(part, x, y, z, layer, color, size = VOX) {
    const v = { x, y, z, layer, depth: LAYER_DEPTH[layer] ?? 0, color: new THREE.Color(color), hidden: false, idx: part.voxels.length, size };
    part.voxels.push(v);
  }

  addSoldierDetails(part) {
    const S = this.spec;
    if (part.name === 'head') {
      const { w, h, dep } = part;
      const nx = Math.ceil((w + 0.05) / VOX), ny = Math.ceil((h + 0.03) / VOX), nz = Math.ceil((dep + 0.05) / VOX);
      for (let iy = 0; iy < ny; iy++) {
        const y = (iy + 0.5) * VOX;
        for (let ix = 0; ix < nx; ix++) {
          const x = -(w + 0.05) / 2 + (ix + 0.5) * VOX;
          for (let iz = 0; iz < nz; iz++) {
            const z = -(dep + 0.05) / 2 + (iz + 0.5) * VOX;
            const u = x / ((w + 0.05) / 2), v = z / ((dep + 0.05) / 2), ww = (y - h * 0.68) / (h * 0.48);
            const rr = u * u + v * v + ww * ww;
            if (rr <= 1 && y > h * 0.42 && y < h + 0.02) {
              this.addExtraVoxel(part, x, y, z, 'cloth', varyColor(S.helmet, 0.07));
            }
          }
        }
      }
      // brim
      for (let ix = -3; ix <= 3; ix++) this.addExtraVoxel(part, ix * VOX, h * 0.48, (dep / 2) + 0.018, 'cloth', S.helmet);
      // goggles strap
      for (let ix = -2; ix <= 2; ix++) this.addExtraVoxel(part, ix * VOX, h * 0.56, (dep / 2) + 0.005, 'cloth', 0x1b1d1a);
    }
    if (part.name === 'torso') {
      // armor plates on chest
      const { w, dep, h } = part;
      for (let iy = 0; iy < 7; iy++) {
        for (let ix = -3; ix <= 3; ix++) {
          if (Math.abs(ix) > 2 && iy > 4) continue;
          this.addExtraVoxel(part, ix * VOX, 0.18 + iy * VOX, dep / 2 + 0.012, 'cloth', varyColor(S.vest, 0.04));
        }
      }
      // backpack
      for (let iy = 0; iy < 6; iy++) {
        for (let ix = -2; ix <= 2; ix++) {
          for (let iz = 0; iz < 2; iz++) {
            this.addExtraVoxel(part, ix * VOX, 0.18 + iy * VOX, -dep / 2 - 0.045 - iz * VOX, 'cloth', varyColor(0x39402f, 0.04));
          }
        }
      }
      // belt
      for (let ix = -3; ix <= 3; ix++) this.addExtraVoxel(part, ix * VOX, 0.02, dep / 2 + 0.006, 'cloth', 0x26291f);
    }
    if (part.name === 'pelvis') {
      for (let ix = -3; ix <= 3; ix++) this.addExtraVoxel(part, ix * VOX, 0.07, 0.125, 'cloth', 0x26291f);
    }
  }

  addZombieDetails(part) {
    if (part.name === 'head') {
      for (let i = 0; i < 16; i++) {
        const v = chance(0.5) ? part.voxels[randInt(0, part.voxels.length - 1)] : null;
        if (v && v.depth < 2.6) {
          v.layer = chance(0.35) ? 'bone' : 'muscle';
          v.color.setHex(v.layer === 'bone' ? 0xcfc3a5 : 0x672124);
        }
      }
    }
    if (part.name === 'torso') {
      for (let i = 0; i < 22; i++) {
        const v = part.voxels[randInt(0, part.voxels.length - 1)];
        if (v && v.depth < 3.2 && chance(0.55)) {
          v.layer = chance(0.3) ? 'bone' : 'muscle';
          v.color.setHex(v.layer === 'bone' ? 0xd1c5a6 : 0x5c1e21);
        }
      }
    }
  }

  addAlienDetails(part) {
    const S = this.spec;
    if (part.name === 'head') {
      // crest
      for (let iy = 0; iy < 10; iy++) {
        for (let ix = -2; ix <= 2; ix++) {
          if (iy > 5 && Math.abs(ix) > 1) continue;
          this.addExtraVoxel(part, ix * VOX, part.h + iy * VOX * 0.85, -0.02 - iy * 0.006, 'skin', varyColor(S.skin, 0.05));
        }
      }
      // cheek ridges
      for (let ix = -3; ix <= 3; ix += 2) {
        this.addExtraVoxel(part, ix * VOX, part.h * 0.48, part.dep / 2 + 0.006, 'bone', 0x9caa95);
      }
    }
    if (part.name === 'torso') {
      for (let iy = 0; iy < 9; iy++) {
        for (let ix = -2; ix <= 2; ix++) {
          if ((iy + ix) % 3 === 0) this.addExtraVoxel(part, ix * VOX, 0.2 + iy * VOX, part.dep / 2 + 0.01, 'bone', 0x879889);
        }
      }
    }
  }

  decorateHead(part) {
    const S = this.spec;
    // long hair volume behind head
    if (S.sex === 'female' && !S.alien) {
      const style = this.variant % 3;
      for (let iy = 0; iy < 10; iy++) {
        for (let ix = -2; ix <= 2; ix++) {
          if (iy > 6 && Math.abs(ix) > 1) continue;
          const z = -part.dep / 2 - 0.025 - (style === 2 ? Math.abs(ix) * 0.004 : 0);
          this.addExtraVoxel(part, ix * VOX, part.h * 0.3 + iy * VOX * 0.82, z, 'hair', varyColor(S.hair, 0.04));
        }
      }
    }
    if (S.sex === 'male' && this.variant === 3 && !S.alien) {
      // beard
      for (let iy = 0; iy < 3; iy++) for (let ix = -2; ix <= 2; ix++) {
        if (Math.abs(ix) === 2 && iy > 1) continue;
        this.addExtraVoxel(part, ix * VOX, part.h * 0.23 + iy * VOX, part.dep / 2 + 0.002, 'hair', varyColor(S.hair, 0.03));
      }
    }
    // simple voxel eyebrows / mouth / nose using extra cubes
    for (let ix = -1; ix <= 1; ix++) {
      this.addExtraVoxel(part, ix * VOX, part.h * 0.34, part.dep / 2 + 0.003, 'skin', S.skin, VOX * 0.8);
    }
  }

  decorateTorso(part) {
    const S = this.spec;
    const { w, dep, h } = part;
    // Collar and neckline give the torso a readable silhouette instead of a
    // smooth voxel tube. These cubes are cloth-layer and fall away with the
    // surrounding body when the chest is destroyed.
    for (let ix = -3; ix <= 3; ix++) {
      const y = h - VOX * 0.5;
      const collarColor = S.alien ? S.skin : S.shirtAlt;
      this.addExtraVoxel(part, ix * VOX, y, dep / 2 + 0.006, 'cloth', varyColor(collarColor, 0.035));
      if (Math.abs(ix) <= 1) continue;
      this.addExtraVoxel(part, ix * VOX, y - VOX * 1.1, dep / 2 + 0.004, 'cloth', varyColor(collarColor, 0.03));
    }
    // A shallow breastplate / jacket seam down the front.
    if (S.pattern !== 'torn') {
      for (let iy = 2; iy < 8; iy++) {
        const seam = S.alien ? 0x6f7f74 : new THREE.Color(S.shirt).offsetHSL(0, 0, -0.09).getHex();
        this.addExtraVoxel(part, 0, 0.13 + iy * VOX, dep / 2 + 0.007, 'cloth', varyColor(seam, 0.03));
      }
    }
    // Belt loops / waistband break up the lower torso.
    for (let ix = -4; ix <= 4; ix += 2) {
      this.addExtraVoxel(part, ix * VOX, 0.035, dep / 2 + 0.005, 'cloth', 0x24251f);
    }
  }


  buildPartMesh(part) {
    if (!part.voxels.length) return;
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mat = createPartMaterial();
    const mesh = new THREE.InstancedMesh(geo, mat, part.voxels.length);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    const m = new THREE.Matrix4();
    const p = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    part.voxels.forEach((v, i) => {
      v.idx = i;
      p.set(v.x, v.y, v.z);
      const sz = (v.size || VOX) * 1.015;
      s.set(sz, sz, sz);
      m.compose(p, q, s);
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, v.color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    part.mesh = mesh;
    part.group.add(mesh);
  }

  buildHitbox(part) {
    const shape = part.shape;
    let geo;
    if (part.name === 'head') geo = new THREE.SphereGeometry(part.w * 0.64, 7, 5);
    else if (shape === 'limb') geo = new THREE.CapsuleGeometry(Math.max(0.045, part.w * 0.42), Math.max(0.05, part.h - part.w * 0.5), 3, 6);
    else geo = new THREE.BoxGeometry(part.w * 1.02, part.h * 1.02, part.dep * 1.05);
    const hit = new THREE.Mesh(geo, makeInvisibleHitMat());
    if (part.name === 'head') hit.position.set(0, part.h * 0.55, 0);
    else if (shape === 'limb') hit.position.set(0, -part.h / 2, 0);
    else if (shape === 'foot') hit.position.set(0, -part.h / 2, 0.055);
    else if (part.name === 'torso' || part.name === 'pelvis') hit.position.set(0, part.h * 0.5, 0);
    else hit.position.set(0, part.y0 / 2, 0);
    hit.userData = { character: this, part };
    hit.castShadow = false;
    hit.receiveShadow = false;
    hit.renderOrder = -10;
    part.group.add(hit);
    part.hitbox = hit;
    this.hitboxes.push(hit);
  }

  buildEyes() {
    const head = this.parts.head;
    if (!head) return;
    const S = this.spec;
    const eyeY = head.h * 0.58;
    const eyeZ = head.dep / 2 + 0.012;
    const alien = !!S.alien;
    const eyeW = alien ? 0.052 : 0.038;
    const eyeH = alien ? 0.028 : 0.022;
    for (const side of [-1, 1]) {
      const eg = new THREE.Group();
      eg.position.set(side * (alien ? 0.058 : 0.048), eyeY, eyeZ);
      if (this.type === 'zombie' && side === 1 && chance(0.45)) {
        // ruined socket
        const socket = new THREE.Mesh(new THREE.BoxGeometry(eyeW, eyeH, 0.008), new THREE.MeshBasicMaterial({ color: 0x2c0909 }));
        eg.add(socket);
      } else {
        const whiteMat = new THREE.MeshStandardMaterial({ color: alien ? 0x121918 : 0xe9e2d1, roughness: 0.5 });
        const white = new THREE.Mesh(new THREE.BoxGeometry(eyeW, eyeH, 0.012), whiteMat);
        eg.add(white);
        const irisMat = new THREE.MeshStandardMaterial({ color: S.eye, roughness: 0.35, emissive: alien ? S.eye : 0x000000, emissiveIntensity: alien ? 0.35 : 0 });
        const iris = new THREE.Mesh(new THREE.BoxGeometry(eyeW * (alien ? 0.8 : 0.52), eyeH * (alien ? 0.85 : 0.65), 0.007), irisMat);
        iris.position.z = 0.009;
        eg.add(iris);
        const pupilMat = new THREE.MeshBasicMaterial({ color: alien ? 0x050807 : 0x10100e });
        const pupil = new THREE.Mesh(new THREE.BoxGeometry(eyeW * 0.28, eyeH * (alien ? 0.75 : 0.5), 0.004), pupilMat);
        pupil.position.z = 0.014;
        eg.add(pupil);
        if (!alien) {
          const brow = new THREE.Mesh(new THREE.BoxGeometry(eyeW * 1.2, 0.009, 0.009), new THREE.MeshStandardMaterial({ color: S.hair, roughness: 0.9 }));
          brow.position.set(0, eyeH * 0.8, 0.003);
          brow.rotation.z = side * -0.08;
          eg.add(brow);
        }
      }
      eg.userData = { character: this, eye: true, side };
      head.group.add(eg);
      this.eyes.push(eg);
    }
    if (this.type === 'alien') {
      const third = new THREE.Group();
      third.position.set(0, head.h * 0.78, eyeZ + 0.002);
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.026, 0.01), new THREE.MeshBasicMaterial({ color: 0x111b19 }));
      third.add(w);
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.018, 0.004), new THREE.MeshBasicMaterial({ color: 0x7ef0ce }));
      p.position.z = 0.007;
      third.add(p);
      head.group.add(third);
      this.eyes.push(third);
    }
    // mouth
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.011, 0.007), new THREE.MeshStandardMaterial({ color: 0x4c1b1a, roughness: 0.8 }));
    mouth.position.set(0, head.h * 0.33, eyeZ + 0.002);
    head.group.add(mouth);
    // nose
    if (!alien) {
      const nose = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.036, 0.024), new THREE.MeshStandardMaterial({ color: new THREE.Color(S.skin).offsetHSL(0, 0, -0.06), roughness: 0.7 }));
      nose.position.set(0, head.h * 0.47, eyeZ + 0.006);
      head.group.add(nose);
    }
  }

  buildWeapon() {
    this.weapons = {};
    this.weaponHolder = new THREE.Group();
    this.weaponHolder.position.set(0, -0.04, 0.02);
    this.weaponHolder.rotation.x = Math.PI / 2;
    this.parts.handR.group.add(this.weaponHolder);
    const kind = this.isPlayer ? 'rifle' : this.type === 'soldier' ? choice(['rifle', 'shotgun', 'rifle']) : this.type === 'zombie' && chance(0.25) ? 'pipe' : null;
    if (!kind) { this.weaponHolder.visible = false; return; }
    const kinds = this.isPlayer ? ['rifle', 'pistol', 'shotgun', 'sniper', 'smg', 'rocket'] : [kind];
    for (const k of kinds) {
      const w = this.makeWeaponModel(k);
      this.weaponHolder.add(w);
      this.weapons[k] = w;
    }
    this.weaponKind = kind;
    this.setWeapon(kind);
  }

  makeWeaponModel(kind) {
    const g = new THREE.Group();
    const dark = new THREE.MeshStandardMaterial({ color: 0x252a25, roughness: 0.46, metalness: 0.45 });
    const dark2 = new THREE.MeshStandardMaterial({ color: 0x151817, roughness: 0.6, metalness: 0.25 });
    const accent = new THREE.MeshStandardMaterial({ color: 0x6f6246, roughness: 0.55, metalness: 0.25 });
    const add = (w, h, d, x, y, z, mat = dark) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      b.position.set(x, y, z); b.castShadow = true; g.add(b); return b;
    };
    let muzzleZ = 0.5;
    if (kind === 'rifle' || kind === 'smg') {
      const len = kind === 'rifle' ? 0.66 : 0.5;
      add(0.07, 0.09, len * 0.66, 0, 0, 0.05, dark);
      add(0.038, 0.038, len * 0.68, 0, 0.02, len * 0.47, dark2);
      add(0.06, 0.13, 0.12, 0, -0.08, -0.03, dark2);
      add(0.055, 0.16, 0.085, 0, -0.09, 0.12, accent);
      add(0.07, 0.06, 0.22, 0, 0.008, -0.28, dark2);
      add(0.034, 0.034, 0.16, 0, 0.062, 0.12, dark2);
      add(0.018, 0.018, 0.08, 0, 0.07, 0.25, dark2);
      muzzleZ = len * 0.81;
    } else if (kind === 'pistol') {
      add(0.06, 0.08, 0.28, 0, 0.01, 0.08, dark);
      add(0.05, 0.13, 0.08, 0, -0.08, 0.02, dark2);
      add(0.03, 0.03, 0.16, 0, 0.02, 0.27, dark2);
      muzzleZ = 0.36;
    } else if (kind === 'shotgun') {
      add(0.075, 0.09, 0.72, 0, 0, 0.1, dark);
      add(0.035, 0.035, 0.78, 0, 0.025, 0.4, dark2);
      add(0.08, 0.08, 0.18, 0, -0.015, 0.28, accent);
      add(0.07, 0.16, 0.24, 0, -0.06, -0.25, accent);
      muzzleZ = 0.79;
    } else if (kind === 'sniper') {
      add(0.065, 0.085, 0.9, 0, 0, 0.16, dark);
      add(0.028, 0.028, 1.0, 0, 0.02, 0.58, dark2);
      add(0.09, 0.07, 0.28, 0, 0.055, 0.18, dark2);
      add(0.035, 0.04, 0.32, 0, 0.1, 0.16, accent);
      add(0.07, 0.14, 0.18, 0, -0.06, -0.2, accent);
      muzzleZ = 1.08;
    } else if (kind === 'rocket') {
      add(0.13, 0.13, 1.0, 0, 0, 0.2, dark);
      add(0.17, 0.17, 0.2, 0, 0, 0.75, dark2);
      add(0.06, 0.18, 0.22, 0, -0.12, 0.02, accent);
      add(0.04, 0.06, 0.28, 0, 0.09, 0.12, dark2);
      muzzleZ = 1.05;
    } else {
      add(0.035, 0.035, 0.75, 0, 0, 0.22, accent);
      muzzleZ = 0.58;
    }
    // laser emitter
    if (this.isPlayer || this.type === 'soldier') {
      const emitter = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.024, 0.06), new THREE.MeshStandardMaterial({ color: 0x3b1b18, emissive: 0x8a120d, emissiveIntensity: 0.5 }));
      emitter.position.set(0.036, 0.03, muzzleZ - 0.14);
      g.add(emitter);
    }
    const muzzle = new THREE.Object3D();
    muzzle.position.set(0, 0.02, muzzleZ);
    g.add(muzzle);
    g.userData = { muzzle, kind };
    g.visible = false;
    return g;
  }

  setWeapon(kind) {
    if (!this.weapons?.[kind]) return;
    for (const [k, w] of Object.entries(this.weapons)) w.visible = k === kind;
    this.weaponKind = kind;
    this.weaponHolder.visible = true;
  }

  getMuzzleWorld(out = new THREE.Vector3()) {
    if (!this.weaponHolder?.visible || !this.weapons?.[this.weaponKind]) return null;
    const g = this.weapons[this.weaponKind];
    g.updateWorldMatrix(true, false);
    g.userData.muzzle.getWorldPosition(out);
    return out;
  }

  getAimPoint(out = new THREE.Vector3()) {
    return this.getMuzzleWorld(out) || out.copy(this.root.position).add(new THREE.Vector3(0, 1.4, 0));
  }

  /* ---------------- simulation ---------------- */
  update(dt, time) {
    if (this.removed) return;
    this.updateDebris(dt);
    this.updateBleed(dt);
    if (this.ragdoll) {
      this.updateRagdoll(dt, time);
      return;
    }
    if (this.recovering) {
      this.updateRecovery(dt, time);
      return;
    }
    if (!this.isPlayer) this.think(dt, time);
    this.updateBalance(dt, time);
    this.animate(dt, time);
    if (!this.isPlayer) {
      const ground = this.world.heightAt(this.root.position.x, this.root.position.z);
      this.root.position.y = damp(this.root.position.y, ground, 18, dt);
      if (this.inWater) this.root.position.y -= 0.1;
    }
  }

  think(dt, time) {
    this.voiceTimer -= dt;
    if (this.voiceTimer <= 0) {
      this.voiceTimer = rand(7, 18);
      if (this.type === 'zombie' && Math.hypot(this.root.position.x - this.game.player.root.position.x, this.root.position.z - this.game.player.root.position.z) < 22) this.game.audio.zombie();
      else if (this.type === 'civilian' && chance(0.28)) this.game.audio.scream();
    }
    this.targetTimer -= dt;
    if (this.targetTimer <= 0) {
      this.targetTimer = rand(0.75, 1.5);
      this.target = this.findTarget();
    }
    const t = this.target;
    const pos = this.root.position;
    let desired = null;
    let speed = 0;
    let aim = false;

    if (this.type === 'civilian') {
      const threat = this.nearestThreat(17);
      if (this.game.mode === 'evac') {
        const ex = this.game.world.extraction.position;
        const d = Math.hypot(ex.x - pos.x, ex.z - pos.z);
        if (d > 3) {
          desired = new THREE.Vector3(ex.x - pos.x, 0, ex.z - pos.z).normalize();
          speed = 2.0;
          this.state = 'evac';
        } else {
          this.state = 'safe';
        }
      } else if (threat) {
        const dx = pos.x - threat.root.position.x, dz = pos.z - threat.root.position.z;
        desired = new THREE.Vector3(dx, 0, dz).normalize();
        if (desired.lengthSq() < 0.1) desired.set(rand(-1, 1), 0, rand(-1, 1)).normalize();
        speed = rand(2.4, 3.5);
        this.state = 'flee';
      } else {
        this.state = 'wander';
        if (!this.wander || pos.distanceTo(this.wander) < 1.3 || chance(dt * 0.08)) this.wander = this.world.randomFieldPoint(6, 45);
        desired = this.wander.clone().sub(pos); desired.y = 0; desired.normalize();
        speed = 0.85;
      }
    } else if (this.type === 'soldier') {
      const target = this.hostileToPlayer ? this.game.player : t;
      if (target && target.alive) {
        const dx = target.root.position.x - pos.x;
        const dz = target.root.position.z - pos.z;
        const dist = Math.hypot(dx, dz);
        aim = true;
        this.state = 'combat';
        if (dist > 19) {
          desired = new THREE.Vector3(dx, 0, dz).normalize();
          speed = 1.55;
        } else if (dist < 5.5) {
          desired = new THREE.Vector3(-dx, 0, -dz).normalize();
          speed = 1.1;
        } else {
          desired = new THREE.Vector3(dx, 0, dz).normalize();
          speed = 0;
        }
        this.aimPitch = Math.atan2(target.root.position.y + 1.25 - (pos.y + 1.45), Math.max(1.5, dist));
        if (dist < 34 && this.attackCd <= 0) {
          this.attackCd = rand(1.4, 2.8);
          this.game.npcShoot(this, target);
        }
      } else {
        this.state = 'patrol';
        if (!this.wander || pos.distanceTo(this.wander) < 1.6) this.wander = this.world.randomFieldPoint(5, 30);
        desired = this.wander.clone().sub(pos); desired.y = 0;
        if (desired.lengthSq() > 0.1) desired.normalize();
        speed = 0.72;
      }
    } else if (this.type === 'zombie') {
      const target = t && t.alive ? t : this.game.player;
      const dx = target.root.position.x - pos.x;
      const dz = target.root.position.z - pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 1.45) {
        desired = new THREE.Vector3(dx + rand(-0.18, 0.18), 0, dz + rand(-0.18, 0.18)).normalize();
        speed = dist > 12 ? this.speedWalk * 1.25 : this.speedWalk;
        this.state = 'stalk';
      } else {
        this.state = 'attack';
        if (this.attackCd <= 0) {
          this.attackCd = rand(0.85, 1.45);
          this.game.npcMelee(this, target);
        }
      }
      this.aimPitch = 0;
    } else if (this.type === 'alien') {
      const target = t && t.alive ? t : this.game.player;
      const dx = target.root.position.x - pos.x;
      const dz = target.root.position.z - pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 1.55) {
        desired = new THREE.Vector3(dx, 0, dz).normalize();
        speed = dist > 16 ? this.speedRun * 0.82 : this.speedWalk * 1.35;
        this.state = 'hunt';
      } else {
        this.state = 'attack';
        if (this.attackCd <= 0) {
          this.attackCd = rand(0.55, 1.0);
          this.game.npcMelee(this, target);
        }
      }
    }

    this.attackCd -= dt;
    if (this.stagger > 0.35) speed *= 0.25;
    this.isAiming = aim || this.isAiming && this.type === 'soldier';
    if (desired && speed > 0.01) {
      const targetYaw = Math.atan2(desired.x, desired.z);
      this.yaw = dampAngle(this.yaw, targetYaw, this.type === 'zombie' ? 3.8 : 7, dt);
      this.root.rotation.y = this.yaw;
      pos.x += desired.x * speed * dt;
      pos.z += desired.z * speed * dt;
      this.world.resolveCollision(pos, 0.29, 1.55);
      this.moveSpeed = damp(this.moveSpeed, speed, 7, dt);
    } else {
      this.moveSpeed = damp(this.moveSpeed, 0, 7, dt);
    }
    // keep inside playable bounds
    const lim = this.world.size / 2 - 4;
    pos.x = clamp(pos.x, -lim, lim);
    pos.z = clamp(pos.z, -lim, lim);
    this.inWater = this.world.inWater(pos.x, pos.z);
    if (this.inWater) this.moveSpeed *= 0.58;
  }

  nearestThreat(radius) {
    let best = null, bestD = radius * radius;
    for (const c of this.game.characters) {
      if (c === this || !c.alive || c.removed) continue;
      if (c.type !== 'zombie' && c.type !== 'alien') continue;
      const d = this.root.position.distanceToSquared(c.root.position);
      if (d < bestD) { bestD = d; best = c; }
    }
    return best;
  }

  findTarget() {
    let best = null, bestD = Infinity;
    const p = this.root.position;
    if (this.hostileToPlayer) {
      if (this.game.player.alive && !this.game.player.removed) return this.game.player;
    }
    for (const c of this.game.characters) {
      if (c === this || !c.alive || c.removed || c.ragdoll) continue;
      let hostile = false;
      if (this.type === 'zombie') hostile = c.type !== 'zombie';
      else if (this.type === 'soldier') hostile = c.type === 'zombie' || c.type === 'alien';
      else if (this.type === 'alien') hostile = c.type === 'civilian' || c.type === 'soldier' || c.type === 'player';
      else hostile = false;
      if (!hostile) continue;
      const d = p.distanceToSquared(c.root.position);
      if (d < bestD) { bestD = d; best = c; }
    }
    if (!best && this.type === 'zombie') {
      if (this.game.player.alive && !this.game.player.removed) return this.game.player;
    }
    return best;
  }

  updateBalance(dt, time) {
    this.flinch = Math.max(0, this.flinch - dt);
    this.stagger = Math.max(0, this.stagger - dt);
    this.hitFlash = Math.max(0, this.hitFlash - dt);
    this.recoil = Math.max(0, this.recoil - dt * 5);
    if (this.isPlayer) { this.balance = 1; return; }
    const missing = this.missingLimbPenalty();
    const regen = this.health > 22 ? 0.3 : 0.05;
    this.balance = clamp(this.balance + regen * dt - missing * dt * 0.45, 0, 1);
    this.balanceVel *= Math.exp(-3.4 * dt);
    this.balance += this.balanceVel * dt;
    this.balanceVel *= Math.exp(-4.2 * dt);
    if (this.balance < 0.06 && this.alive && !this.ragdoll) {
      if (missing > 0.25 || this.health < 32) this.die(this.staggerDir.clone(), 1.2, 'collapsed');
      else this.knockDown(this.staggerDir.clone(), 1.6, 'stagger');
    }
    if (this.type === 'zombie') this.balance = Math.min(this.balance, 0.72);
  }

  missingLimbPenalty() {
    let n = 0;
    if (this.parts.thighL?.detached || this.parts.shinL?.detached) n += 0.5;
    if (this.parts.thighR?.detached || this.parts.shinR?.detached) n += 0.5;
    if (this.parts.upperArmL?.detached) n += 0.1;
    if (this.parts.upperArmR?.detached) n += 0.1;
    if (this.parts.head?.detached) n += 3;
    return n;
  }

  animate(dt, time) {
    const g = this.groups;
    if (!g) return;
    const speedRatio = clamp(this.moveSpeed / Math.max(1, this.speedRun), 0, 1);
    const moving = this.moveSpeed > 0.12;
    const gaitScale = this.type === 'zombie' ? 0.72 : this.spec.alien ? 1.16 : 1;
    if (moving) this.stepPhase += dt * (4.0 + this.moveSpeed * 2.2) * gaitScale;
    const phase = this.stepPhase;
    const stride = clamp(this.moveSpeed / 2.5, 0, 1.25);
    const bob = moving ? Math.abs(Math.sin(phase)) * 0.026 * stride : Math.sin(time * 1.7 + this.spawnTime) * 0.006;
    const crouch = this.crouch || 0;
    const balanceLean = (1 - this.balance) * 0.48;
    const sway = Math.sin(time * 1.15 + this.spawnTime) * (0.018 + (1 - this.balance) * 0.15);
    const flinchAmt = this.flinch * 0.4;
    const staggerAmt = this.stagger * 0.32;

    g.pelvis.position.y = this.pelvisBaseY + bob - crouch * 0.19;
    g.pelvis.rotation.x = damp(g.pelvis.rotation.x, this.type === 'zombie' ? 0.09 + staggerAmt : balanceLean * 0.35 + staggerAmt * 0.4, 9, dt);
    g.pelvis.rotation.z = damp(g.pelvis.rotation.z, sway + this.staggerDir.x * staggerAmt * 0.3, 8, dt);
    g.torso.rotation.x = damp(g.torso.rotation.x, (moving ? 0.04 + speedRatio * 0.11 : 0) + balanceLean * 0.32 + flinchAmt * 0.22 - this.recoil * 0.18 + (this.type === 'zombie' ? 0.16 : 0), 8, dt);
    g.torso.rotation.z = damp(g.torso.rotation.z, -sway * 0.8 + this.staggerDir.z * staggerAmt * 0.35, 7, dt);
    g.torso.rotation.y = damp(g.torso.rotation.y, moving ? Math.sin(phase) * 0.06 * stride : 0, 6, dt);
    g.head.rotation.x = damp(g.head.rotation.x, -this.aimPitch * (this.isAiming ? 0.35 : 0) + (this.type === 'zombie' ? 0.12 : 0) + flinchAmt * 0.2, 7, dt);
    g.head.rotation.z = damp(g.head.rotation.z, this.type === 'zombie' ? Math.sin(time * 0.7 + this.spawnTime) * 0.13 + (this.variant % 2 ? 0.1 : -0.08) : Math.sin(time * 0.8 + this.spawnTime) * 0.012, 5, dt);
    g.head.rotation.y = damp(g.head.rotation.y, moving ? Math.sin(time * 0.4 + this.spawnTime) * 0.06 : Math.sin(time * 0.3 + this.spawnTime) * 0.09, 4, dt);

    if (this.type === 'zombie') {
      const lurch = Math.sin(phase * 0.55) * 0.32 * (moving ? 1 : 0.35);
      g.thighR.rotation.x = damp(g.thighR.rotation.x, -0.22 + Math.sin(phase) * 0.34 * stride + lurch * 0.2, 8, dt);
      g.thighL.rotation.x = damp(g.thighL.rotation.x, 0.18 + Math.sin(phase + 0.7) * 0.25 * stride, 8, dt);
      g.shinR.rotation.x = damp(g.shinR.rotation.x, 0.28 + Math.max(0, Math.sin(phase + 0.4)) * 0.45, 8, dt);
      g.shinL.rotation.x = damp(g.shinL.rotation.x, 0.35 + Math.max(0, Math.sin(phase + 1.1)) * 0.32, 8, dt);
      g.upperArmR.rotation.x = damp(g.upperArmR.rotation.x, -1.08 + Math.sin(time * 1.8) * 0.12, 5, dt);
      g.upperArmL.rotation.x = damp(g.upperArmL.rotation.x, -0.95 + Math.sin(time * 1.6 + 1) * 0.15, 5, dt);
      g.upperArmR.rotation.z = damp(g.upperArmR.rotation.z, -0.12, 4, dt);
      g.upperArmL.rotation.z = damp(g.upperArmL.rotation.z, 0.16, 4, dt);
      g.foreArmR.rotation.x = damp(g.foreArmR.rotation.x, -0.25 + Math.sin(time * 2.3) * 0.1, 5, dt);
      g.foreArmL.rotation.x = damp(g.foreArmL.rotation.x, -0.32 + Math.sin(time * 2 + 1) * 0.08, 5, dt);
    } else {
      const legAmp = moving ? (0.34 + stride * 0.35) : 0;
      const swingR = -Math.sin(phase) * legAmp;
      const swingL = Math.sin(phase) * legAmp;
      g.thighR.rotation.x = damp(g.thighR.rotation.x, swingR - crouch * 0.7, 10, dt);
      g.thighL.rotation.x = damp(g.thighL.rotation.x, swingL - crouch * 0.7, 10, dt);
      const kneeR = moving ? Math.max(0, Math.sin(phase + 0.7)) * (0.35 + stride * 0.55) : 0.02;
      const kneeL = moving ? Math.max(0, Math.sin(phase + Math.PI + 0.7)) * (0.35 + stride * 0.55) : 0.02;
      g.shinR.rotation.x = damp(g.shinR.rotation.x, kneeR + crouch * 1.05, 12, dt);
      g.shinL.rotation.x = damp(g.shinL.rotation.x, kneeL + crouch * 1.05, 12, dt);
      g.footR.rotation.x = damp(g.footR.rotation.x, -kneeR * 0.35 - swingR * 0.35 + crouch * 0.2, 10, dt);
      g.footL.rotation.x = damp(g.footL.rotation.x, -kneeL * 0.35 - swingL * 0.35 + crouch * 0.2, 10, dt);

      const armAmp = moving ? 0.36 + stride * 0.24 : 0;
      const armSwingR = Math.sin(phase) * armAmp;
      const armSwingL = -Math.sin(phase) * armAmp;
      const aimW = damp(this.aimWeight, this.isAiming && this.type !== 'zombie' ? 1 : 0, 7, dt);
      this.aimWeight = aimW;
      const pitch = this.aimPitch || 0;
      const aimArmX = -Math.PI / 2 - pitch * 0.9;
      const aimLeftX = -1.34 - pitch * 0.8;
      if (this.spec.alien) {
        g.upperArmR2.rotation.x = damp(g.upperArmR2.rotation.x, -0.5 + Math.sin(phase + 1) * armAmp * 0.8, 8, dt);
        g.upperArmL2.rotation.x = damp(g.upperArmL2.rotation.x, -0.4 - Math.sin(phase + 1) * armAmp * 0.8, 8, dt);
        g.foreArmR2.rotation.x = damp(g.foreArmR2.rotation.x, -0.3, 7, dt);
        g.foreArmL2.rotation.x = damp(g.foreArmL2.rotation.x, -0.3, 7, dt);
      }
      if (aimW > 0.05) {
        g.upperArmR.rotation.x = damp(g.upperArmR.rotation.x, lerp(armSwingR, aimArmX, aimW), 13, dt);
        g.upperArmR.rotation.z = damp(g.upperArmR.rotation.z, lerp(0, -0.11, aimW), 11, dt);
        g.upperArmR.rotation.y = damp(g.upperArmR.rotation.y, lerp(0, 0.06, aimW), 11, dt);
        g.foreArmR.rotation.x = damp(g.foreArmR.rotation.x, lerp(0.04, -0.07, aimW), 12, dt);
        g.upperArmL.rotation.x = damp(g.upperArmL.rotation.x, lerp(armSwingL, aimLeftX, aimW), 11, dt);
        g.upperArmL.rotation.z = damp(g.upperArmL.rotation.z, lerp(0, 0.48, aimW), 11, dt);
        g.foreArmL.rotation.x = damp(g.foreArmL.rotation.x, lerp(0.04, -0.36, aimW), 10, dt);
      } else {
        g.upperArmR.rotation.x = damp(g.upperArmR.rotation.x, armSwingR, 8, dt);
        g.upperArmL.rotation.x = damp(g.upperArmL.rotation.x, armSwingL, 8, dt);
        g.upperArmR.rotation.z = damp(g.upperArmR.rotation.z, -0.06, 7, dt);
        g.upperArmL.rotation.z = damp(g.upperArmL.rotation.z, 0.06, 7, dt);
        g.foreArmR.rotation.x = damp(g.foreArmR.rotation.x, 0.08, 7, dt);
        g.foreArmL.rotation.x = damp(g.foreArmL.rotation.x, 0.08, 7, dt);
      }
    }
    // hit flinch arm windmill / torso twist
    if (this.flinch > 0.01) {
      const f = this.flinch;
      g.upperArmL.rotation.z += Math.sin(time * 25) * f * 0.35;
      g.upperArmR.rotation.z -= Math.sin(time * 22) * f * 0.3;
      g.torso.rotation.z += Math.sin(time * 18) * f * 0.13;
    }
    if (this.stagger > 0.01) {
      g.pelvis.position.x = Math.sin(time * 6.5) * this.stagger * 0.06;
      g.upperArmL.rotation.z += Math.sin(time * 7.2) * this.stagger * 0.5;
      g.upperArmR.rotation.z -= Math.cos(time * 6.7) * this.stagger * 0.45;
    } else {
      g.pelvis.position.x = damp(g.pelvis.position.x, 0, 8, dt);
    }
    // limb stump / missing parts hide their groups
    for (const part of this.partList) {
      if (part.detached && part.group.parent === this.root) part.group.visible = false;
    }
    if (this.stepPhase - (this.lastStepPhase ?? 0) > Math.PI * 0.92) {
      this.lastStepPhase = this.stepPhase;
      if (moving && this.game.camera.position.distanceToSquared(this.root.position) < 400) {
        this.game.audio.footstep(this.type === 'soldier' || this.type === 'alien');
        if (this.inWater) this.game.effects.spawnDust(this.root.position.clone().add(new THREE.Vector3(0, 0.1, 0)), UP, 2, 0x7d9188);
      }
    }
  }

  /* ---------------- ragdoll / recovery ---------------- */
  knockDown(dir, force = 1, cause = 'impact') {
    if (this.ragdoll || !this.alive || this.isPlayer) return;
    this.ragdoll = true;
    this.state = 'ragdoll';
    this.recovering = false;
    this.ragdollState = {
      vel: dir.clone().multiplyScalar(force * 1.2).add(new THREE.Vector3(rand(-0.4, 0.4), rand(1.1, 2.2), rand(-0.4, 0.4))),
      angVel: new THREE.Vector3(rand(-2.8, 2.8), rand(-1.8, 1.8), rand(-2.8, 2.8)).add(new THREE.Vector3(dir.z * 2, 0, -dir.x * 2)),
      time: 0, grounded: false, seed: rand(0, 20), recoverAt: rand(4.2, 7.5), toppleDone: false,
      joints: this.createRagdollJoints(dir, force),
    };
    this.balance = 0;
    this.recoil = 0;
    this.game.audio.thud();
  }

  createRagdollJoints(dir, force = 1) {
    const rest = {
      pelvis: [0.02, 0, 0],
      torso: [0.06, 0, rand(-0.16, 0.16)],
      head: [0.18, rand(-0.35, 0.35), rand(-0.3, 0.3)],
      upperArmR: [0.35, 0, -1.12],
      upperArmL: [0.22, 0, 1.12],
      foreArmR: [0.5, 0, -0.08],
      foreArmL: [0.42, 0, 0.08],
      thighR: [0.08, 0, -0.24],
      thighL: [-0.12, 0, 0.24],
      shinR: [0.62, 0, 0],
      shinL: [0.48, 0, 0],
      footR: [-0.18, 0, 0],
      footL: [-0.14, 0, 0],
      upperArmR2: [0.3, 0, -1.0],
      upperArmL2: [0.2, 0, 1.0],
      foreArmR2: [0.42, 0, 0],
      foreArmL2: [0.32, 0, 0],
    };
    const impulse = clamp(force, 0.4, 6);
    const joints = {};
    for (const [name, group] of Object.entries(this.groups)) {
      if (!group || !rest[name] || this.parts[name]?.detached) continue;
      const side = name.endsWith('L') || name.endsWith('L2') ? 1 : -1;
      const [rx, ry, rz] = rest[name];
      joints[name] = {
        group, rx, ry, rz,
        x: group.rotation.x, y: group.rotation.y, z: group.rotation.z,
        vx: rand(-2.6, 2.6) * impulse + dir.z * 2.2,
        vy: rand(-1.4, 1.4) * impulse,
        vz: rand(-2.6, 2.6) * impulse - dir.x * 2.2 + side * impulse * 0.8,
      };
    }
    return joints;
  }

  impulseRagdollJoints(amount = 1) {
    const joints = this.ragdollState?.joints;
    if (!joints) return;
    for (const j of Object.values(joints)) {
      j.vx += rand(-1, 1) * amount;
      j.vy += rand(-0.6, 0.6) * amount;
      j.vz += rand(-1, 1) * amount;
    }
  }

  updateRagdollJoints(dt, time, s) {
    const grounded = s.grounded;
    const spring = grounded ? 18 : 3.5;
    const damping = grounded ? 9 : 1.8;
    const flail = grounded ? 0 : Math.max(0, 1 - s.time / 1.6) * 9;
    for (const [name, j] of Object.entries(s.joints || {})) {
      if (!j.group.parent || this.parts[name]?.detached) continue;
      const f = time * 4.4 + s.seed + name.length * 1.9;
      if (flail > 0.05) {
        j.vx += Math.sin(f * 1.3) * flail * dt;
        j.vz += Math.cos(f * 1.1) * flail * dt;
        j.vy += Math.sin(f * 0.8) * flail * 0.5 * dt;
      }
      j.vx += (j.rx - j.x) * spring * dt;
      j.vy += (j.ry - j.y) * spring * dt;
      j.vz += (j.rz - j.z) * spring * dt;
      const d = Math.exp(-damping * dt);
      j.vx = clamp(j.vx * d, -26, 26);
      j.vy = clamp(j.vy * d, -26, 26);
      j.vz = clamp(j.vz * d, -26, 26);
      j.x += j.vx * dt;
      j.y += j.vy * dt;
      j.z += j.vz * dt;
      j.group.rotation.set(j.x, j.y, j.z);
    }
  }

  updateRagdoll(dt, time) {
    const s = this.ragdollState;
    if (!s) return;
    s.time += dt;
    this.moveSpeed = 0;
    if (this.alive && !this.ragdollState.forced && s.time > s.recoverAt && this.health > 22 && this.missingLimbPenalty() < 0.35) {
      this.startRecovery();
      return;
    }
    const pos = this.root.position;
    s.vel.y -= 16 * dt;
    pos.addScaledVector(s.vel, dt);
    s.vel.x *= 1 - dt * 1.1;
    s.vel.z *= 1 - dt * 1.1;
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(s.angVel.x * dt, s.angVel.y * dt, s.angVel.z * dt));
    this.root.quaternion.multiply(q);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(this.root.quaternion);
    const ground = this.world.heightAt(pos.x, pos.z);
    // The root pivot sits at the feet: only raise it when the body points below ground.
    const floor = ground + 0.13 + 1.62 * Math.max(0, -up.y);
    if (pos.y < floor) {
      const impactSpeed = -s.vel.y;
      pos.y = floor;
      if (impactSpeed > 0.6) {
        s.vel.y = impactSpeed * 0.24;
        s.vel.x *= 0.66; s.vel.z *= 0.66;
        s.angVel.multiplyScalar(0.62);
        this.impulseRagdollJoints(Math.min(1.8, impactSpeed * 0.28));
        if (impactSpeed > 2.2) this.game.audio.thud();
      } else {
        s.vel.y = 0;
        s.vel.x *= 1 - dt * 6; s.vel.z *= 1 - dt * 6;
        s.angVel.multiplyScalar(1 - dt * 5.5);
        s.grounded = true;
      }
    }
    // A corpse that lands upright keeps tipping in the direction it is already leaning.
    if (s.grounded && up.y > 0.4) {
      let tx = up.x, tz = up.z;
      if (Math.hypot(tx, tz) < 0.05) { tx = Math.cos(s.seed); tz = Math.sin(s.seed); }
      s.angVel.z -= tx * 12 * dt;
      s.angVel.x += tz * 12 * dt;
      s.toppleDone = true;
    }
    this.updateRagdollJoints(dt, time, s);
    // bleed out while downed
    if (this.health > 0 && this.bleeders.length) this.health -= dt * 0.6;
    if (this.health <= 0 && this.alive) this.die(s.vel.clone().normalize(), 0.1, 'blood loss');
    this.updateCorpsePose(dt);
  }

  updateCorpsePose(dt) {
    if (this.alive) return;
    this.corpseAge += dt;
    if (this.corpseAge > 45) {
      // sink slightly and fade? keep voxel body persistent
    }
  }

  startRecovery() {
    this.ragdoll = false;
    this.recovering = true;
    this.recoverTimer = 0;
    this.state = 'recovering';
    this.ragdollState = null;
    this.root.quaternion.setFromEuler(new THREE.Euler(0, this.yaw, 0));
  }

  updateRecovery(dt, time) {
    this.recoverTimer += dt;
    const t = clamp(this.recoverTimer / 2.4, 0, 1);
    const ground = this.world.heightAt(this.root.position.x, this.root.position.z);
    this.root.position.y = damp(this.root.position.y, ground, 8, dt);
    this.root.quaternion.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, this.yaw, 0)), Math.min(1, dt * 4));
    const g = this.groups;
    g.pelvis.position.y = this.pelvisBaseY - (1 - t) * 0.45;
    g.torso.rotation.x = (1 - t) * 0.7;
    g.thighR.rotation.x = (1 - t) * 1.1;
    g.thighL.rotation.x = (1 - t) * 0.8;
    g.shinR.rotation.x = (1 - t) * 1.2;
    g.shinL.rotation.x = (1 - t) * 1.0;
    g.upperArmR.rotation.x = (1 - t) * 1.2;
    g.upperArmL.rotation.x = (1 - t) * 1.0;
    g.upperArmR.rotation.z = damp(g.upperArmR.rotation.z, 0, 8, dt);
    g.upperArmL.rotation.z = damp(g.upperArmL.rotation.z, 0, 8, dt);
    g.foreArmR.rotation.x = damp(g.foreArmR.rotation.x, 0.08, 8, dt);
    g.foreArmL.rotation.x = damp(g.foreArmL.rotation.x, 0.08, 8, dt);
    g.footR.rotation.x = damp(g.footR.rotation.x, 0, 8, dt);
    g.footL.rotation.x = damp(g.footL.rotation.x, 0, 8, dt);
    g.head.rotation.x = (1 - t) * 0.4;
    g.head.rotation.z = damp(g.head.rotation.z, 0, 8, dt);
    this.balance = t * 0.7;
    if (t >= 1) {
      this.recovering = false;
      this.state = 'idle';
      this.health = Math.max(this.health, 18);
      this.balance = 0.72;
      this.game.toast(`${this.name} // BACK ON ITS FEET`, 'recover');
    }
  }

  /* ---------------- damage / dismemberment ---------------- */
  pickPartForHit(prefer = null) {
    if (prefer && this.parts[prefer] && !this.parts[prefer].detached) return this.parts[prefer];
    const choices = this.partList.filter((p) => !p.detached);
    const weights = choices.map((p) => p.name === 'head' ? 0.55 : p.name === 'torso' ? 2.2 : p.name === 'pelvis' ? 1.2 : 1);
    let sum = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * sum;
    for (let i = 0; i < choices.length; i++) { r -= weights[i]; if (r <= 0) return choices[i]; }
    return choices[0];
  }

  damageAt(part, pointWorld, dir, amount, opts = {}) {
    if (!this.alive && !opts.allowDead) return;
    if (!part || part.detached) return;
    const headshot = part.name === 'head';
    const isPlayer = this.isPlayer;
    const multiplier = headshot ? (this.armor > 0 ? 1.65 : 1.95) : 1;
    const armorReduce = this.armor > 0 && !headshot ? 0.78 : 1;
    const dmg = amount * multiplier * armorReduce;
    if (this.armor > 0) this.armor = Math.max(0, this.armor - dmg * 0.18);
    part.health -= dmg * (headshot ? 1.25 : 1);
    this.health -= dmg * (headshot ? 1.3 : part.name === 'torso' ? 1.0 : 0.42);
    this.lastDamageCause = opts.cause || 'trauma';
    if (opts.attacker) {
      this.lastHitBy = opts.attacker;
      if (opts.attacker === this.game.player && this.type === 'soldier') this.hostileToPlayer = true;
    }
    this.flinch = Math.min(1, this.flinch + 0.38 + dmg / 140);
    this.stagger = Math.min(1.2, this.stagger + dmg / 90);
    this.staggerDir.copy(dir).setY(0).normalize();
    this.balance -= dmg / (headshot ? 110 : 190);
    this.balanceVel += (dir.x * 0.1 + rand(-0.08, 0.08));
    this.hitFlash = 0.14;
    if (isPlayer) this.game.onPlayerHit(dmg, headshot, dir);
    const local = part.group.worldToLocal(pointWorld.clone());
    this.erode(part, local, pointWorld, dir, dmg, opts);
    const bloodDir = dir.clone().multiplyScalar(-0.4);
    const bloodCount = Math.round(5 + dmg * 0.55);
    this.game.effects.spawnBlood(pointWorld, bloodDir, bloodCount, 2.6, 0.9, 0.045);
    if (headshot || dmg > 20) this.game.effects.spawnBloodMist(pointWorld, dir, Math.round(8 + dmg * 0.35), 1.2);
    if (headshot) this.game.audio.headshot(); else this.game.audio.flesh();
    if (this.isPlayer) {
      this.game.shake = Math.min(1, this.game.shake + dmg * 0.01);
    }
    // detach check
    const jointHit = opts.dismember || part.health <= 0 || (headshot && dmg > 32) ||
      ((part.name.startsWith('upperArm') || part.name.startsWith('thigh')) && local.y > -0.07 && dmg > 24);
    if (jointHit && !opts.noDismember) {
      if (headshot) {
        this.detachPart(part, dir, 4 + dmg * 0.06, true);
        this.health = 0;
      } else if (part.name === 'torso' || part.name === 'pelvis') {
        this.erode(part, local, pointWorld, dir, dmg * 1.8, opts);
        this.health -= dmg * 0.7;
      } else {
        this.detachPart(part, dir, 2.6 + dmg * 0.035);
      }
    }
    if (this.health <= 0 && this.alive) {
      this.die(dir, 2.2 + dmg * 0.045, opts.cause || 'trauma');
    }
    if (isPlayer) this.game.updatePlayerHud();
  }

  erode(part, localPoint, worldPoint, dir, amount, opts = {}) {
    if (!part.mesh) return;
    const radius = clamp(0.075 + amount * 0.0048, 0.08, 0.34);
    const count = Math.min(part.voxels.length, Math.ceil(amount * (opts.explosive ? 2.4 : 0.85) + 2));
    const candidates = [];
    for (const v of part.voxels) {
      if (v.hidden) continue;
      const d = Math.hypot(v.x - localPoint.x, v.y - localPoint.y, v.z - localPoint.z);
      if (d > radius * 2.1) continue;
      const layerWeight = { cloth: 0, hair: 0, skin: 0.12, fat: 0.2, muscle: 0.3, bone: 0.42, organ: 0.35 }[v.layer] ?? 0.2;
      candidates.push({ v, score: d + layerWeight * 0.035 + rand(0, 0.012) });
    }
    candidates.sort((a, b) => a.score - b.score);
    const removed = [];
    for (let i = 0; i < Math.min(count, candidates.length); i++) {
      const v = candidates[i].v;
      if (v.hidden) continue;
      v.hidden = true;
      part.hiddenCount = (part.hiddenCount || 0) + 1;
      removed.push(v);
      _m.makeScale(0, 0, 0);
      part.mesh.setMatrixAt(v.idx, _m);
      this.removedVoxels++;
    }
    if (!removed.length) return;
    part.mesh.instanceMatrix.needsUpdate = true;
    // blood-stain nearby surviving voxels
    const tintCount = Math.min(30, part.voxels.length);
    for (let i = 0; i < tintCount; i++) {
      const v = part.voxels[randInt(0, part.voxels.length - 1)];
      if (!v || v.hidden || v.layer === 'bone') continue;
      const d = Math.hypot(v.x - localPoint.x, v.y - localPoint.y, v.z - localPoint.z);
      if (d < radius * 2.6) {
        v.color.lerp(new THREE.Color(0x3d0507), 0.55);
        part.mesh.setColorAt(v.idx, v.color);
      }
    }
    if (part.mesh.instanceColor) part.mesh.instanceColor.needsUpdate = true;

    const layerCounts = {};
    for (const v of removed) layerCounts[v.layer] = (layerCounts[v.layer] || 0) + 1;
    const gibPos = part.group.localToWorld(new THREE.Vector3(localPoint.x, localPoint.y, localPoint.z));
    if ((layerCounts.muscle || 0) + (layerCounts.fat || 0) > 0) {
      const n = Math.min(5, Math.ceil(((layerCounts.muscle || 0) + (layerCounts.fat || 0)) * 0.32));
      this.game.effects.spawnChunkCluster(gibPos, dir, n, [0x6f1416, 0x8c2120, 0x4b0d0e], opts.explosive ? 6 : 3.3);
      this.game.audio.flesh();
    }
    if (layerCounts.bone) {
      this.game.effects.spawnGib(gibPos, dir.clone().multiplyScalar(2).add(new THREE.Vector3(rand(-1, 1), rand(0.5, 2), rand(-1, 1))), 0xd6c9aa, rand(0.05, 0.11), 'bone', 9);
      this.game.audio.bone();
    }
    if (layerCounts.organ) {
      const type = chance(0.45) ? 'heart' : chance(0.5) ? 'intestine' : 'lung';
      this.game.effects.spawnOrgan(gibPos, dir, type);
      this.game.effects.spawnBlood(gibPos, dir, 18, 3.4, 1.2, 0.05);
    }
    if (layerCounts.cloth) {
      for (let i = 0; i < Math.min(3, layerCounts.cloth); i++) {
        this.game.effects.spawnGib(gibPos, dir.clone().multiplyScalar(1.2).add(new THREE.Vector3(rand(-1.4, 1.4), rand(0.4, 2), rand(-1.4, 1.4))), this.spec.shirt, rand(0.04, 0.085), 'cloth', 11);
      }
    }
    if (part.name === 'head' && (layerCounts.skin || layerCounts.muscle) && !this.eyeEjected && chance(0.4)) {
      this.ejectEye(gibPos, dir);
    }
    // arterial spray for neck/head / torso
    if (part.name === 'head' || part.name === 'torso') {
      this.game.effects.spawnBlood(gibPos, dir.clone().add(new THREE.Vector3(0, 0.9, 0)).normalize(), 18, 5.4, 0.55, 0.06, 0x780a0d);
    }
    if (this.bleeders.length < 5) this.bleeders.push({ part, time: rand(2, 5), rate: rand(0.06, 0.16), timer: 0 });
  }

  ejectEye(pos, dir) {
    if (this.eyeEjected) return;
    this.eyeEjected = true;
    for (const eye of this.eyes) {
      if (!eye.parent) continue;
      this.scene.attach(eye);
      const vel = dir.clone().multiplyScalar(rand(1, 3)).add(new THREE.Vector3(rand(-1.6, 1.6), rand(1, 3), rand(-1.6, 1.6)));
      this.debris.push({ object: eye, vel, angVel: new THREE.Vector3(rand(-8, 8), rand(-8, 8), rand(-8, 8)), radius: 0.05, age: 0, bloodTimer: 0, eye: true });
    }
    this.game.effects.spawnBlood(pos, dir, 12, 3, 0.8, 0.04);
  }

  detachPart(part, dir, force = 3, head = false) {
    if (!part || part.detached) return;
    part.detached = true;
    part.group.updateWorldMatrix(true, false);
    const worldPos = part.group.getWorldPosition(new THREE.Vector3());
    const parentPart = this.parts[this.parentPartName(part.name)];
    const parentLocal = parentPart && !parentPart.detached
      ? parentPart.group.worldToLocal(worldPos.clone())
      : null;
    this.scene.attach(part.group);
    // Cap both sides of the wound with gore so the cut reads as a real stump.
    this.addStumpWound(part.group, new THREE.Vector3(0, 0, 0), head ? 0.14 : 0.1);
    if (parentPart && parentLocal) this.addStumpWound(parentPart.group, parentLocal, head ? 0.15 : 0.1);
    const debris = {
      object: part.group, vel: dir.clone().multiplyScalar(force * 0.8).add(new THREE.Vector3(rand(-1.2, 1.2), rand(1.0, 2.6), rand(-1.2, 1.2))),
      angVel: new THREE.Vector3(rand(-6, 6), rand(-6, 6), rand(-6, 6)), radius: head ? 0.16 : 0.22,
      age: 0, bloodTimer: 0, partNames: this.subtreeParts(part.name), stump: true,
    };
    this.debris.push(debris);
    this.game.debris.push(debris);
    const subtree = this.subtreeParts(part.name);
    this.hitboxes = this.hitboxes.filter((h) => !subtree.includes(h.userData.part?.name));
    for (const child of subtree) {
      const p = this.parts[child];
      if (p && p !== part) {
        p.detached = true;
        if (p.hitbox) p.hitbox.visible = false;
      }
    }
    this.game.effects.spawnBlood(worldPos, dir, head ? 70 : 34, 5.5, 1.2, 0.07);
    this.game.effects.spawnBloodMist(worldPos, dir, head ? 35 : 16, 1.8);
    this.game.effects.spawnChunkCluster(worldPos, dir, head ? 12 : 7, [0x6f1114, 0x8a1e1d, 0x4b0a0c], 5);
    if (head) {
      this.game.effects.spawnOrgan(worldPos, dir, 'brain');
      this.ejectEye(worldPos, dir);
    }
    this.bleeders.push({ part: this.parts[part.name === 'head' ? 'torso' : part.name], time: 20, rate: 0.07, timer: 0, stump: true });
    this.game.audio.flesh();
    this.game.audio.bone();
    this.balance = 0;
    this.balanceVel += rand(-1, 1);
    this.stagger = 1;
    if (this.alive && !head) this.bleedOut = Math.max(this.bleedOut, 18);
    if (head) {
      this.health = 0;
      this.die(dir, 4, 'decapitation');
    } else if (part.name.includes('thigh') || part.name.includes('shin')) {
      if (this.alive) this.knockDown(dir, 3.4, 'limb loss');
    } else if (part.name.includes('Arm')) {
      this.balance -= 0.45;
    }
    if (part.name === 'torso' || part.name === 'pelvis') {
      this.health = 0;
      this.die(dir, 5, 'bisection');
    }
    this.game.updatePlayerHud?.();
  }

  parentPartName(name) {
    const map = {
      head: 'torso', torso: 'pelvis',
      upperArmR: 'torso', upperArmL: 'torso',
      foreArmR: 'upperArmR', foreArmL: 'upperArmL',
      handR: 'foreArmR', handL: 'foreArmL',
      thighR: 'pelvis', thighL: 'pelvis',
      shinR: 'thighR', shinL: 'thighL',
      footR: 'shinR', footL: 'shinL',
      upperArmR2: 'torso', upperArmL2: 'torso',
      foreArmR2: 'upperArmR2', foreArmL2: 'upperArmL2',
    };
    return map[name] || null;
  }

  addStumpWound(group, local, radius = 0.1) {
    if (!group) return null;
    const count = 14;
    const mesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0 }),
      count
    );
    mesh.frustumCulled = false;
    const palette = [0x4e0809, 0x650c0f, 0x7d1517, 0x3a0507, 0xc7b49a];
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const pos = new THREE.Vector3();
    const scale = new THREE.Vector3();
    const color = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const r = Math.sqrt(Math.random()) * radius * 0.72;
      pos.set(local.x + Math.cos(a) * r, local.y + rand(-radius, radius) * 0.55, local.z + Math.sin(a) * r);
      const s = radius * rand(0.34, 0.95);
      scale.set(s, s * rand(0.75, 1.35), s);
      e.set(rand(0, Math.PI), rand(0, Math.PI), rand(0, Math.PI));
      q.setFromEuler(e);
      m.compose(pos, q, scale);
      mesh.setMatrixAt(i, m);
      color.setHex(i === 0 ? 0xc7b49a : palette[randInt(0, palette.length - 2)]);
      mesh.setColorAt(i, color);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    group.add(mesh);
    this.stumps.push(mesh);
    return mesh;
  }

  subtreeParts(name) {
    const map = {
      upperArmR: ['upperArmR', 'foreArmR', 'handR'], upperArmL: ['upperArmL', 'foreArmL', 'handL'],
      foreArmR: ['foreArmR', 'handR'], foreArmL: ['foreArmL', 'handL'],
      thighR: ['thighR', 'shinR', 'footR'], thighL: ['thighL', 'shinL', 'footL'],
      shinR: ['shinR', 'footR'], shinL: ['shinL', 'footL'],
      upperArmR2: ['upperArmR2', 'foreArmR2'], upperArmL2: ['upperArmL2', 'foreArmL2'],
    };
    return map[name] || [name];
  }

  die(dir = new THREE.Vector3(0, 0, 1), force = 2, cause = 'trauma') {
    if (!this.alive) return;
    this.alive = false;
    this.health = 0;
    this.state = 'dead';
    this.ragdoll = true;
    this.recovering = false;
    this.deathTimer = 0;
    const rag = this.ragdollState || {};
    this.ragdollState = {
      vel: (rag.vel || new THREE.Vector3()).add(dir.clone().multiplyScalar(force * 1.2)).add(new THREE.Vector3(rand(-0.5, 0.5), rand(1.2, 2.8), rand(-0.5, 0.5))),
      angVel: new THREE.Vector3(rand(-4, 4), rand(-2.5, 2.5), rand(-4, 4)).add(new THREE.Vector3(dir.z * force, 0, -dir.x * force)),
      time: 0, grounded: false, seed: rand(0, 20), forced: true, toppleDone: false,
      joints: rag.joints || this.createRagdollJoints(dir, force),
    };
    this.game.effects.spawnBlood(this.root.position.clone().add(new THREE.Vector3(0, 1.2, 0)), dir, 25, 2.5, 1.1, 0.06);
    if (!this.deathRegistered) {
      this.deathRegistered = true;
      this.game.onCharacterKilled(this, this.lastHitBy, cause);
    }
    if (this.isPlayer) this.game.onPlayerDeath();
  }

  updateBleed(dt) {
    if (this.bleedOut > 0 && this.alive) {
      this.bleedOut -= dt;
      this.health -= dt * 1.9;
      if (this.health <= 0) {
        this.health = 0;
        this.die(new THREE.Vector3(rand(-0.4, 0.4), 0.2, rand(-0.4, 0.4)), 0.6, 'blood loss');
        return;
      }
    }
    for (let i = this.bleeders.length - 1; i >= 0; i--) {
      const b = this.bleeders[i];
      b.time -= dt;
      b.timer -= dt;
      if (b.time <= 0) { this.bleeders.splice(i, 1); continue; }
      if (b.timer <= 0 && b.part && b.part.group.parent) {
        b.timer = b.rate;
        const wp = b.part.group.getWorldPosition(new THREE.Vector3());
        wp.y += b.part.name === 'torso' ? 0.3 : 0.1;
        this.game.effects.spawnBlood(wp, new THREE.Vector3(rand(-0.2, 0.2), -0.4, rand(-0.2, 0.2)), 2, 1.1, 0.3, 0.035);
        if (chance(0.35)) this.game.effects.addStain(wp.x + rand(-0.2, 0.2), wp.z + rand(-0.2, 0.2), rand(0.18, 0.45));
      }
    }
  }

  updateDebris(dt) {
    for (const d of this.debris) {
      if (d.eye) {
        d.vel.y -= 13 * dt;
        d.object.position.addScaledVector(d.vel, dt);
        d.object.rotation.x += d.angVel.x * dt;
        d.object.rotation.y += d.angVel.y * dt;
        d.object.rotation.z += d.angVel.z * dt;
        const gh = this.world.heightAt(d.object.position.x, d.object.position.z) + 0.03;
        if (d.object.position.y < gh) {
          d.object.position.y = gh;
          d.vel.y *= -0.3; d.vel.x *= 0.7; d.vel.z *= 0.7; d.angVel.multiplyScalar(0.7);
        }
        continue;
      }
      d.age += dt;
      d.vel.y -= 15 * dt;
      d.object.position.addScaledVector(d.vel, dt);
      d.object.rotation.x += d.angVel.x * dt;
      d.object.rotation.y += d.angVel.y * dt;
      d.object.rotation.z += d.angVel.z * dt;
      if (d.stump && d.age < 8 && chance(0.07)) {
        this.game.effects.spawnBlood(d.object.position.clone(), new THREE.Vector3(rand(-0.25, 0.25), -0.5, rand(-0.25, 0.25)), 1, 1.3, 0.25, 0.03);
      }
      const ground = this.world.heightAt(d.object.position.x, d.object.position.z);
      const floor = ground + 0.16;
      if (d.object.position.y < floor) {
        d.object.position.y = floor;
        if (d.vel.y < -0.5) {
          d.vel.y *= -0.22;
          d.vel.x *= 0.55; d.vel.z *= 0.55;
          d.angVel.multiplyScalar(0.55);
        } else {
          d.vel.y = 0;
          d.vel.x *= 1 - dt * 5; d.vel.z *= 1 - dt * 5;
          d.angVel.multiplyScalar(1 - dt * 4.5);
        }
        d.bloodTimer -= dt;
        if (d.bloodTimer <= 0) {
          d.bloodTimer = rand(0.3, 0.9);
          if (chance(0.55)) this.game.effects.addStain(d.object.position.x, d.object.position.z, rand(0.25, 0.75));
        }
      }
      if (d.age > 30) {
        d.vel.set(0, 0, 0);
        d.angVel.set(0, 0, 0);
      }
    }
  }

  applyExplosion(pos, radius, power = 1) {
    if (this.removed) return;
    const bodyPos = this.root.position.clone().add(new THREE.Vector3(0, 1.1, 0));
    const dist = bodyPos.distanceTo(pos);
    if (dist > radius * 1.6) return;
    const falloff = clamp(1 - dist / (radius * 1.6), 0, 1);
    const dir = bodyPos.clone().sub(pos).normalize();
    for (const part of [...this.partList]) {
      if (part.detached) continue;
      const wp = part.group.getWorldPosition(new THREE.Vector3());
      const d = wp.distanceTo(pos);
      if (d > radius * 1.35) continue;
      const f = clamp(1 - d / (radius * 1.35), 0, 1);
      const amount = power * (16 + f * 105) * rand(0.65, 1.2);
      part.health -= amount * 1.4;
      const hitPoint = wp.clone().lerp(pos, 0.22);
      this.erode(part, part.group.worldToLocal(hitPoint.clone()), hitPoint, dir.clone().add(new THREE.Vector3(rand(-0.2, 0.2), 0.25, rand(-0.2, 0.2))), amount, { explosive: true });
      if ((amount > 42 || part.health <= 0) && chance(0.72)) {
        this.detachPart(part, dir.clone().add(new THREE.Vector3(rand(-0.4, 0.4), rand(0.2, 0.9), rand(-0.4, 0.4))).normalize(), 5 + f * 9);
      }
    }
    this.health -= power * (38 + falloff * 120);
    this.balance = 0;
    this.stagger = 1.2;
    this.flinch = 1;
    if (this.health <= 0 && this.alive) this.die(dir, 6 + power * 2.5, 'explosion');
    else if (!this.ragdoll) this.knockDown(dir, 4 + power * 2, 'explosion');
    this.game.effects.spawnBlood(bodyPos, dir, 55, 6, 1.5, 0.07);
    if (this.isPlayer) this.game.onPlayerHit(power * 45, false, dir);
  }

  /* ---------------- raycast helpers ---------------- */
  raycastParts(raycaster) {
    if (!this.alive && !this.ragdoll) return [];
    if (this.removed) return [];
    this.root.updateMatrixWorld(true);
    const active = this.hitboxes.filter((h) => h.parent && !h.userData.part.detached);
    const hits = raycaster.intersectObjects(active, false);
    return hits.map((h) => ({ ...h, character: this, part: h.object.userData.part }));
  }

  dispose() {
    this.removed = true;
    this.scene.remove(this.root);
    for (const d of this.debris) this.scene.remove(d.object);
    for (const eye of this.eyes) if (eye.parent) eye.parent.remove(eye);
    this.root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
  }
}

function dampAngle(current, target, lambda, dt) {
  let delta = target - current;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  return current + delta * (1 - Math.exp(-lambda * dt));
}
