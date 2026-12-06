import * as THREE from 'three';
import { World } from './world.js';
import { Effects } from './effects.js';
import { VoxelCharacter } from './character.js';
import { AudioEngine } from './audio.js';
import {
  clamp, lerp, damp, rand, randInt, chance, choice, formatTime, isTouch, glowTexture
} from './utils.js';

const UP = new THREE.Vector3(0, 1, 0);
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _q = new THREE.Quaternion();

export const WEAPONS = {
  rifle: {
    key: 'rifle', name: 'MK-7 VOXEL CARBINE', cls: 'ASSAULT RIFLE', ammo: '5.56 VOX', mag: 30, damage: 27,
    pen: 2, rpm: 620, spread: 0.008, range: 130, reload: 1.55, recoil: 0.012, auto: true, silhouette: 'rifle',
  },
  smg: {
    key: 'smg', name: 'WASP-9 COMPACT', cls: 'SUBMACHINE GUN', ammo: '9MM VOX', mag: 35, damage: 18,
    pen: 1, rpm: 850, spread: 0.017, range: 85, reload: 1.3, recoil: 0.008, auto: true, silhouette: 'smg',
  },
  shotgun: {
    key: 'shotgun', name: 'BREACHER 12', cls: 'COMBAT SHOTGUN', ammo: '12G VOX', mag: 6, damage: 14,
    pen: 1, rpm: 95, spread: 0.055, range: 55, reload: 2.2, recoil: 0.045, auto: false, pellets: 8, silhouette: 'shotgun',
  },
  sniper: {
    key: 'sniper', name: 'LONGSHOT .338', cls: 'PRECISION RIFLE', ammo: '.338 VOX', mag: 5, damage: 92,
    pen: 4, rpm: 52, spread: 0.0018, range: 220, reload: 2.5, recoil: 0.06, auto: false, silhouette: 'sniper',
  },
  pistol: {
    key: 'pistol', name: 'SIDEARM P-9', cls: 'SERVICE PISTOL', ammo: '9MM VOX', mag: 12, damage: 22,
    pen: 1, rpm: 360, spread: 0.011, range: 75, reload: 1.15, recoil: 0.014, auto: false, silhouette: 'pistol',
  },
  rocket: {
    key: 'rocket', name: 'MULE-4 LAUNCHER', cls: 'ANTI-STRUCTURE', ammo: '84MM HE', mag: 1, damage: 20,
    pen: 0, rpm: 40, spread: 0.005, range: 200, reload: 3.0, recoil: 0.08, auto: false, projectile: 'rocket', silhouette: 'rocket',
  },
};

const NPC_WEAPON = {
  key: 'npcRifle', name: 'NPC CARBINE', cls: 'RIFLE', damage: 15, pen: 0, rpm: 300, spread: 0.018, range: 80, recoil: 0.01,
};

export class Game {
  constructor() {
    this.canvas = document.getElementById('game');
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(63, window.innerWidth / window.innerHeight, 0.06, 600);
    this.time = 0;
    this.fps = 60;
    this.fpsAccum = 0;
    this.fpsFrames = 0;
    this.frozen = false;
    this.mode = 'sandbox';
    this.kills = 0;
    this.wave = 0;
    this.waveActive = false;
    this.waveTimer = 0;
    this.nextWaveTimer = 0;
    this.shake = 0;
    this.hitFlash = 0;
    this.mouseSensitivity = 0.0021;
    this.cameraYaw = Math.PI;
    this.cameraPitch = -0.03;
    this.aiming = false;
    this.playerDead = false;
    this.playerDeadTimer = 0;
    this.inputEnabled = true;
    this.shooting = false;
    this.triggerHeld = false;
    this.triggerConsumed = false;
    this.fireTimer = 0;
    this.reloadTimer = 0;
    this.reloadTotal = 0;
    this.laserOn = true;
    this.grenades = 2;
    this.infiniteAmmo = true;
    this.owned = { rifle: { mag: 30, reserve: 120 } };
    this.currentWeapon = 'rifle';
    this.weaponKick = 0;
    this.keys = {};
    this.touchMove = { x: 0, y: 0, active: false };
    this.touchLook = { active: false, x: 0, y: 0 };
    this.touchFire = false;
    this.projectiles = [];
    this.debris = [];
    this.characters = [];
    this.pickupsNear = null;
    this.grabbed = null;
    this.grabbedType = null;
    this.selectedGodTool = null;
    this.uiHidden = false;
    this.raycaster = new THREE.Raycaster();
    this.modeTimers = { evacSpawn: 0, warSpawn: 0, evacDone: false };
    this.cameraTarget = new THREE.Vector3();
    this.cameraPos = new THREE.Vector3();
    this.cameraOrbit = { yaw: Math.PI, pitch: -0.03, dist: 4.45 };
    this.deathStats = { voxels: 0 };
    this.lastAim = { point: new THREE.Vector3(), hit: null, worldHit: null, distance: 100 };
    this.hitMarkerTimer = 0;
    this.hitFeedId = 0;
    this.started = false;
    this.spawnBeacons = [];
    this.dom = this.cacheDom();
    this.audio = new AudioEngine();
    this.world = new World(this.scene, this);
    this.effects = new Effects(this.scene, this);
    this.bindUI();
    this.bindInput();
    this.createLaser();
    this.spawnPlayer();
    this.spawnStartingCast();
    this.setMode('sandbox', true);
    this.updateHud();
    this.buildCompass();
    this.resize();
    this.animate = this.animate.bind(this);
    this.lastFrame = performance.now();
    this.loopRunning = false;
    window.addEventListener('resize', () => this.resize());
    this.audioHint = false;
    this.showToast('<b>MEMETICBOX</b> // LIVE VOXEL ANATOMY ONLINE', 3600);
  }

  cacheDom() {
    const id = (x) => document.getElementById(x);
    return {
      boot: id('boot'), bootProgress: id('bootProgress'), bootStatus: id('bootStatus'),
      hud: id('hud'), statVoxels: id('statVoxels'), statFps: id('statFps'), statKills: id('statKills'),
      healthFill: id('healthFill'), healthText: id('healthText'), healthPct: id('healthPct'),
      balanceFill: id('balanceFill'), balancePct: id('balancePct'), staminaFill: id('staminaFill'), staminaPct: id('staminaPct'),
      bioState: id('bioState'), chipLaser: id('chipLaser'), chipArmor: id('chipArmor'),
      weaponName: id('weaponName'), weaponClass: id('weaponClass'), weaponFireMode: id('weaponFireMode'),
      ammoMag: id('ammoMag'), ammoReserve: id('ammoReserve'), reloadBar: id('reloadBar'),
      laserFlag: id('laserFlag'), penFlag: id('penFlag'), grenadeFlag: id('grenadeFlag'), weaponSlots: id('weaponSlots'),
      weaponSilhouette: id('weaponSilhouette'), crosshair: id('crosshair'), hitmarker: id('hitmarker'),
      missionText: id('missionText'), missionTimer: id('missionTimer'), objTitle: id('objTitle'), objDesc: id('objDesc'),
      objMeta: id('objMeta'), objCount: id('objCount'), objProgress: id('objProgress'),
      killfeed: id('killfeed'), toastStack: id('toastStack'), interactPrompt: id('interactPrompt'),
      waveBanner: id('waveBanner'), waveKicker: id('waveKicker'), waveTitle: id('waveTitle'), waveSub: id('waveSub'),
      deathOverlay: id('deathOverlay'), deathVoxels: id('deathVoxels'), deathKills: id('deathKills'), deathTime: id('deathTime'),
      respawnBtn: id('respawnBtn'), radar: id('radar'), radarCount: id('radarCount'), compassStrip: id('compassStrip'), compassDeg: id('compassDeg'),
      hitFeed: id('hitFeed'), godPanel: id('godPanel'), freezeBtn: id('freezeBtn'), grabBtn: id('grabBtn'), throwBtn: id('throwBtn'),
      infiniteAmmoBtn: id('infiniteAmmoBtn'),
      muteBtn: id('muteBtn'), controlsHint: id('controlsHint'), mobileControls: id('mobileControls'),
      joystick: id('joystick'), touchAim: id('touchAim'), mFire: id('mFire'), mJump: id('mJump'), mReload: id('mReload'),
      mLaser: id('mLaser'), mGrenade: id('mGrenade'), mGod: id('mGod'), uiHiddenTag: id('uiHiddenTag'),
      bioAvatar: id('bioAvatar'), weaponPanel: id('weaponPanel'),
    };
  }

  bindUI() {
    document.querySelectorAll('#modeTabs button').forEach((btn) => {
      btn.addEventListener('click', () => this.setMode(btn.dataset.mode));
    });
    document.querySelectorAll('[data-spawn]').forEach((btn) => {
      btn.addEventListener('click', () => this.spawnFromGod(btn.dataset.spawn));
    });
    document.querySelectorAll('[data-tool]').forEach((btn) => {
      btn.addEventListener('click', () => this.runGodTool(btn.dataset.tool));
    });
    document.getElementById('godCollapse')?.addEventListener('click', () => {
      const collapsed = this.dom.godPanel.classList.toggle('collapsed');
      if (collapsed) this.dom.hud.classList.remove('mobile-god-open');
    });
    this.dom.respawnBtn.addEventListener('click', () => this.respawn());
    this.dom.muteBtn.addEventListener('click', () => {
      this.audio.setMuted(!this.audio.muted);
      this.dom.muteBtn.textContent = this.audio.muted ? 'MUTED' : 'SND';
    });
    this.dom.muteBtn.addEventListener('pointerenter', () => this.audio.resume());
    this.dom.mGod?.addEventListener('click', () => {
      const open = !this.dom.hud.classList.contains('mobile-god-open');
      this.dom.hud.classList.toggle('mobile-god-open', open);
      this.dom.godPanel.classList.toggle('collapsed', !open);
    });
    this.dom.mJump?.addEventListener('pointerdown', (e) => { e.preventDefault(); this.jump(); });
    this.dom.mReload?.addEventListener('pointerdown', (e) => { e.preventDefault(); this.reload(); });
    this.dom.mLaser?.addEventListener('pointerdown', (e) => { e.preventDefault(); this.toggleLaser(); });
    this.dom.mGrenade?.addEventListener('pointerdown', (e) => { e.preventDefault(); this.throwGrenade(); });
    this.dom.mFire?.addEventListener('pointerdown', (e) => { e.preventDefault(); this.touchFire = true; this.triggerHeld = true; this.triggerConsumed = false; this.audio.resume(); });
    this.dom.mFire?.addEventListener('pointerup', () => { this.touchFire = false; this.triggerHeld = false; });
    this.dom.mFire?.addEventListener('pointercancel', () => { this.touchFire = false; this.triggerHeld = false; });
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    this.bindTouchControls();
    // damage flash element
    const flash = document.createElement('div');
    flash.id = 'damageFlash';
    flash.className = 'damage-flash';
    this.dom.hud.appendChild(flash);
    this.damageFlash = flash;
  }

  bindInput() {
    const canvas = this.canvas;
    canvas.addEventListener('mousedown', (e) => {
      if (isTouch()) return;
      this.audio.resume();
      if (document.pointerLockElement !== canvas) {
        canvas.requestPointerLock?.();
        return;
      }
      if (e.button === 0) {
        this.shooting = true;
        this.triggerHeld = true;
        this.triggerConsumed = false;
      } else if (e.button === 2) {
        this.aiming = true;
      }
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) { this.shooting = false; this.triggerHeld = false; }
      if (e.button === 2) this.aiming = false;
    });
    document.addEventListener('mousemove', (e) => {
      if (document.pointerLockElement !== canvas) return;
      this.cameraYaw += e.movementX * this.mouseSensitivity;
      this.cameraPitch = clamp(this.cameraPitch - e.movementY * this.mouseSensitivity, -1.25, 1.25);
    });
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement !== canvas) {
        this.shooting = false;
        this.triggerHeld = false;
        this.aiming = false;
      }
    });
    window.addEventListener('keydown', (e) => {
      if (e.repeat) {
        this.keys[e.code] = true;
        return;
      }
      this.keys[e.code] = true;
      this.audio.resume();
      switch (e.code) {
        case 'KeyR': this.reload(); break;
        case 'KeyF': this.toggleLaser(); break;
        case 'KeyG': this.throwGrenade(); break;
        case 'KeyE': this.interact(); break;
        case 'KeyH': this.toggleUi(); break;
        case 'KeyZ': this.callHorde(); break;
        case 'Tab': e.preventDefault(); this.dom.godPanel.classList.toggle('collapsed'); break;
        case 'Space': e.preventDefault(); this.jump(); break;
        case 'Digit1': case 'Digit2': case 'Digit3': case 'Digit4': case 'Digit5': case 'Digit6':
          this.selectWeaponByIndex(Number(e.code.slice(5)) - 1); break;
        case 'KeyP': this.toggleFreeze(); break;
        case 'KeyI': this.toggleInfiniteAmmo(); break;
      }
    });
    window.addEventListener('keyup', (e) => { this.keys[e.code] = false; });
    window.addEventListener('blur', () => { this.keys = {}; this.shooting = false; this.triggerHeld = false; });
    this.canvas.addEventListener('wheel', (e) => {
      const keys = Object.keys(this.owned);
      if (keys.length < 2) return;
      const idx = keys.indexOf(this.currentWeapon);
      this.selectWeapon(keys[(idx + (e.deltaY > 0 ? 1 : keys.length - 1)) % keys.length]);
    }, { passive: true });
  }

  bindTouchControls() {
    if (!isTouch()) return;
    const joy = this.dom.joystick;
    const knob = joy.querySelector('i');
    let joyId = null;
    const updateJoy = (e) => {
      const rect = joy.getBoundingClientRect();
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
      let dx = e.clientX - cx, dy = e.clientY - cy;
      const max = rect.width * 0.38;
      const len = Math.hypot(dx, dy);
      if (len > max) { dx = dx / len * max; dy = dy / len * max; }
      knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      this.touchMove.x = dx / max;
      this.touchMove.y = dy / max;
      this.touchMove.active = true;
    };
    joy.addEventListener('pointerdown', (e) => { e.preventDefault(); joyId = e.pointerId; joy.setPointerCapture(e.pointerId); updateJoy(e); });
    joy.addEventListener('pointermove', (e) => { if (e.pointerId === joyId) updateJoy(e); });
    const endJoy = (e) => {
      if (e.pointerId !== joyId) return;
      joyId = null; this.touchMove = { x: 0, y: 0, active: false };
      knob.style.transform = 'translate(-50%,-50%)';
    };
    joy.addEventListener('pointerup', endJoy);
    joy.addEventListener('pointercancel', endJoy);

    let lookId = null, lastX = 0, lastY = 0;
    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      if (e.target.closest('.mobile-buttons, .joystick')) return;
      lookId = e.pointerId; lastX = e.clientX; lastY = e.clientY;
      this.audio.resume();
    });
    this.canvas.addEventListener('pointermove', (e) => {
      if (e.pointerId !== lookId) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      this.cameraYaw += dx * 0.006;
      this.cameraPitch = clamp(this.cameraPitch - dy * 0.006, -1.2, 1.2);
    });
    const endLook = (e) => { if (e.pointerId === lookId) lookId = null; };
    this.canvas.addEventListener('pointerup', endLook);
    this.canvas.addEventListener('pointercancel', endLook);
  }

  /* ---------------- spawning ---------------- */
  spawnPlayer() {
    const pos = new THREE.Vector3(0, this.world.heightAt(0, 14), 14);
    this.player = new VoxelCharacter(this, 'player', { position: pos, yaw: Math.PI, name: 'OPERATOR' });
    this.player.health = 120;
    this.player.maxHealth = 120;
    this.player.root.rotation.y = Math.PI;
    this.player.yaw = Math.PI;
    this.player.setWeapon('rifle');
    this.characters.push(this.player);
    this.cameraYaw = Math.PI;
    this.cameraPitch = -0.04;
    this.playerPos = this.player.root.position;
    this.playerVel = new THREE.Vector3();
    this.playerVy = 0;
    this.onGround = true;
    this.stamina = 100;
    this.playerDead = false;
    this.playerDeadTimer = 0;
    this.player.health = 120;
    this.player.armor = 18;
    this.updateCamera(0, true);
  }

  spawnStartingCast() {
    const civilians = [
      [5.4, 8.5, 1.2], [-6.8, 8.1, -0.8], [9.2, 2.1, 0.4], [-4.2, 3.6, 2.1],
      [13.4, 10.8, -1.4], [-12.8, 8.6, 0.7], [6.8, -2.4, 2.2], [-8.3, -1.5, -1.9],
    ];
    for (let i = 0; i < civilians.length; i++) {
      const [x, z, yaw] = civilians[i];
      this.spawnCharacter('civilian', new THREE.Vector3(x, this.world.heightAt(x, z), z), { yaw, silent: true });
    }
    const soldiers = [
      [4.8, 6.6, 2.8], [-4.6, 5.8, 0.2], [13.2, 3.4, 2.1], [-9.4, 10.4, 1.1],
    ];
    for (const [x, z, yaw] of soldiers) {
      this.spawnCharacter('soldier', new THREE.Vector3(x, this.world.heightAt(x, z), z), { yaw, silent: true });
    }
    this.spawnCharacter('zombie', new THREE.Vector3(28, this.world.heightAt(28, -4), -4), { silent: true });
    this.spawnCharacter('zombie', new THREE.Vector3(-29, this.world.heightAt(-29, 7), 7), { silent: true });
    this.spawnCharacter('alien', new THREE.Vector3(35, this.world.heightAt(35, 25), 25), { silent: true });
  }

  spawnCharacter(type, pos, opts = {}) {
    if (this.characters.length > 31) {
      const idx = this.characters.findIndex((c) => c !== this.player && (!c.alive || c.removed));
      if (idx >= 0) this.characters[idx].dispose(), this.characters.splice(idx, 1);
      else return null;
    }
    const c = new VoxelCharacter(this, type, { position: pos, yaw: opts.yaw ?? rand(0, Math.PI * 2), ...opts });
    c.root.position.y = this.world.heightAt(pos.x, pos.z);
    c.baseY = c.root.position.y;
    this.characters.push(c);
    if (!opts.silent) {
      this.effects.spawnDust(pos.clone().add(new THREE.Vector3(0, 0.15, 0)), UP, 10, 0x8b8065);
      this.spawnBeacon(pos, type);
      this.toast(`${c.name} // SPAWNED`, type);
      this.audio.tone(220, 0.08, 0.05, 'square', 440);
    }
    return c;
  }

  spawnBeacon(pos, type) {
    const color = type === 'zombie' ? 0xb8d26a : type === 'alien' ? 0x8c7bff : type === 'soldier' ? 0xffb05b : 0x7ed6c2;
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.45, 30), new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.copy(pos).add(new THREE.Vector3(0, 0.08, 0));
    this.scene.add(ring);
    this.spawnBeacons.push({ mesh: ring, life: 0.8, maxLife: 0.8 });
    this.effects.spawnSparks(pos.clone().add(new THREE.Vector3(0, 0.5, 0)), UP, 16, color);
  }

  /* ---------------- modes ---------------- */
  setMode(mode, silent = false) {
    this.mode = mode;
    this.modeTimers = { evacSpawn: 0, warSpawn: 0, evacDone: false };
    document.querySelectorAll('#modeTabs button').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
    this.waveActive = false;
    this.wave = 0;
    this.nextWaveTimer = 0;
    this.effects.fires.length = 0;
    if (mode === 'sandbox') {
      this.dom.missionText.textContent = 'FREE SANDBOX // GOD TOOLS ONLINE';
      this.dom.objTitle.textContent = 'TOTAL FREEDOM';
      this.dom.objDesc.textContent = 'Experiment on living voxel bodies. Every layer is real.';
      this.dom.objMeta.textContent = 'NO HOSTILES DETECTED';
      this.dom.objCount.textContent = '∞';
    } else if (mode === 'waves') {
      this.dom.missionText.textContent = 'ZOMBIE WAVES // SURVIVE THE HORDE';
      this.dom.objTitle.textContent = 'HOLD THE FIELD';
      this.dom.objDesc.textContent = 'Endless infected waves. Scavenge, reload, and keep the horde off the line.';
      this.dom.objMeta.textContent = 'HOSTILES INBOUND';
      this.dom.objCount.textContent = '0';
      this.nextWaveTimer = 2.4;
    } else if (mode === 'evac') {
      this.dom.missionText.textContent = 'ZOMBIE EVAC // PROTECT THE CIVILIANS';
      this.dom.objTitle.textContent = 'ESCORT SURVIVORS';
      this.dom.objDesc.textContent = 'Civilians are moving to the extraction ring. Keep the infected off them.';
      this.dom.objMeta.textContent = 'EXTRACTION ACTIVE';
      this.dom.objCount.textContent = '0/0';
      for (let i = 0; i < 5; i++) {
        const p = this.world.randomFieldPoint(12, 35);
        const c = this.spawnCharacter('civilian', p, { silent: true });
        if (c) c.state = 'evac';
      }
      this.nextWaveTimer = 3;
    } else if (mode === 'war') {
      this.dom.missionText.textContent = 'WAR SIMULATOR // TWO FACTIONS';
      this.dom.objTitle.textContent = 'BATTLEFIELD CONTROL';
      this.dom.objDesc.textContent = 'Soldiers and infected clash across the field. Pick a side or pick them apart.';
      this.dom.objMeta.textContent = 'ACTIVE COMBAT';
      this.dom.objCount.textContent = '0';
      this.modeTimers.warSpawn = 2;
    }
    if (!silent) {
      this.audio.ui();
      this.toast(`MODE // ${mode.toUpperCase()}`, 'mode');
      this.showBanner('MODE INITIALIZED', mode === 'waves' ? 'ZOMBIE WAVES' : mode === 'evac' ? 'EVACUATION' : mode === 'war' ? 'WAR SIM' : 'SANDBOX', mode === 'waves' ? 'INFECTED SIGNAL DETECTED' : 'SIMULATION RECONFIGURED');
    }
    this.updateHud();
  }

  callHorde() {
    if (this.mode === 'waves') { this.nextWaveTimer = 0.1; return; }
    this.spawnWave(5 + Math.floor(rand(0, 4)));
    this.toast('HORDE SIGNAL BROADCAST', 'wave');
    this.showBanner('HOSTILE SIGNAL', `WAVE ${String(++this.wave).padStart(2, '0')}`, 'MANUAL HORDE DEPLOYMENT');
  }

  spawnWave(countOverride = null) {
    const count = countOverride ?? Math.min(26, 5 + this.wave * 3);
    const playerPos = this.player.root.position;
    for (let i = 0; i < count; i++) {
      let x, z, tries = 0;
      do {
        const a = rand(0, Math.PI * 2);
        const r = rand(38, 62);
        x = playerPos.x + Math.cos(a) * r;
        z = playerPos.z + Math.sin(a) * r;
        tries++;
      } while (tries < 20 && (Math.abs(x) > 72 || Math.abs(z) > 72));
      x = clamp(x, -70, 70); z = clamp(z, -70, 70);
      const type = chance(0.08) ? 'alien' : 'zombie';
      this.spawnCharacter(type, new THREE.Vector3(x, this.world.heightAt(x, z), z), { silent: true });
    }
    this.waveActive = true;
    this.waveTimer = 0;
    this.updateHud();
  }

  updateModes(dt) {
    if (this.mode === 'waves') {
      if (!this.waveActive) {
        this.nextWaveTimer -= dt;
        if (this.nextWaveTimer <= 0) {
          this.wave++;
          this.spawnWave();
          this.showBanner('HOSTILE SIGNAL', `WAVE ${String(this.wave).padStart(2, '0')}`, `${5 + this.wave * 3} INFECTED INBOUND // HOLD THE LINE`);
          this.audio.zombie();
        }
      } else {
        this.waveTimer += dt;
        const alive = this.characters.filter((c) => c.alive && c.type === 'zombie').length;
        if (alive === 0) {
          this.waveActive = false;
          this.nextWaveTimer = 6;
          this.toast(`WAVE ${this.wave} CLEARED // REARM`, 'wave');
          this.audio.tone(440, 0.12, 0.06, 'triangle', 660);
        }
      }
    } else if (this.mode === 'evac') {
      this.nextWaveTimer -= dt;
      if (this.nextWaveTimer <= 0) {
        this.nextWaveTimer = rand(10, 16);
        const p = this.world.randomFieldPoint(25, 55);
        this.spawnCharacter('zombie', p, { silent: true });
      }
      const civs = this.characters.filter((c) => c.type === 'civilian' && c.alive);
      const arrived = civs.filter((c) => c.root.position.distanceTo(this.world.extraction.position) < 3.4).length;
      const total = civs.length;
      this.dom.objCount.textContent = `${arrived}/${total}`;
      this.dom.objProgress.style.width = `${total ? (arrived / total) * 100 : 0}%`;
      if (arrived >= 3 && !this.modeTimers.evacDone) {
        this.modeTimers.evacDone = true;
        this.showBanner('EXTRACTION COMPLETE', 'SURVIVORS SAFE', 'EVACUATION SUCCESSFUL // SECTOR HELD');
        this.toast('EVACUATION SUCCESS', 'wave');
        this.audio.tone(520, 0.2, 0.08, 'triangle', 780);
      }
    } else if (this.mode === 'war') {
      this.modeTimers.warSpawn -= dt;
      if (this.modeTimers.warSpawn <= 0) {
        this.modeTimers.warSpawn = rand(7, 12);
        const p = this.world.randomFieldPoint(20, 55);
        const type = chance(0.5) ? 'zombie' : 'soldier';
        this.spawnCharacter(type, p, { silent: true });
      }
      const zombies = this.characters.filter((c) => c.type === 'zombie' && c.alive).length;
      const soldiers = this.characters.filter((c) => c.type === 'soldier' && c.alive).length;
      this.dom.objCount.textContent = `${soldiers} / ${zombies}`;
      this.dom.objMeta.textContent = `BLUE ${soldiers} // INFECTED ${zombies}`;
    }
  }

  /* ---------------- main loop ---------------- */
  start() {
    if (this.loopRunning) return;
    this.loopRunning = true;
    this.started = true;
    this.lastFrame = performance.now();
    requestAnimationFrame(this.animate);
  }

  animate(now) {
    if (!this.loopRunning) return;
    requestAnimationFrame(this.animate);
    const rawDt = Math.min(0.05, (now - this.lastFrame) / 1000 || 0.016);
    this.lastFrame = now;
    this.fpsAccum += rawDt;
    this.fpsFrames++;
    if (this.fpsAccum >= 0.5) {
      this.fps = Math.round(this.fpsFrames / this.fpsAccum);
      this.fpsAccum = 0; this.fpsFrames = 0;
    }
    if (!this.frozen) {
      this.time += rawDt;
      this.updateSimulation(rawDt);
    }
    this.updateCamera(rawDt, false);
    this.updateLaser();
    this.updateHud(rawDt);
    this.renderer.render(this.scene, this.camera);
    if (!this.firstRenderDone) {
      this.firstRenderDone = true;
      window.__memeticReady = true;
      window.__memeticFirstFrame = true;
    }
  }

  updateSimulation(dt) {
    this.fireTimer = Math.max(0, this.fireTimer - dt);
    this.hitMarkerTimer = Math.max(0, this.hitMarkerTimer - dt);
    this.hitFlash = Math.max(0, this.hitFlash - dt * 2.4);
    this.shake = Math.max(0, this.shake - dt * 2.3);
    this.weaponKick = damp(this.weaponKick, 0, 14, dt);
    if (this.hitMarkerTimer <= 0) this.dom.hitmarker.className = 'ch-hit';
    if (this.damageFlash) this.damageFlash.style.opacity = String(this.hitFlash * 0.72);

    if (!this.playerDead) this.updatePlayer(dt);
    for (const c of [...this.characters]) {
      if (c.removed) continue;
      if (c === this.player) c.update(dt, this.time);
      else c.update(dt, this.time);
    }
    this.separateCharacters(dt);
    this.updateWeapon(dt);
    this.updateProjectiles(dt);
    this.updateGrabbed(dt);
    this.updateFires(dt);
    this.effects.update(dt, this.time);
    this.world.update(dt, this.time);
    this.updateModes(dt);
    this.updatePickups();
    this.updateBeacons(dt);
    if (this.playerDead) {
      this.playerDeadTimer += dt;
      this.dom.deathVoxels.textContent = this.player?.removedVoxels ?? 0;
      this.dom.deathKills.textContent = this.kills;
      this.dom.deathTime.textContent = formatTime(this.time);
      if (this.playerDeadTimer > 1.2) this.dom.deathOverlay.classList.add('on');
    }
    // old player corpse stays physical but no longer drives input
    if (this.player && !this.player.alive) this.player.isAiming = false;
  }

  updatePlayer(dt) {
    const p = this.player;
    if (!p || p.removed) return;
    if (!p.alive) return;
    const forward = _v.set(Math.sin(this.cameraYaw), 0, Math.cos(this.cameraYaw));
    const right = _v2.set(Math.cos(this.cameraYaw), 0, -Math.sin(this.cameraYaw));
    let ix = 0, iz = 0;
    if (this.keys.KeyW) iz += 1;
    if (this.keys.KeyS) iz -= 1;
    if (this.keys.KeyD) ix += 1;
    if (this.keys.KeyA) ix -= 1;
    if (this.touchMove.active) { ix += this.touchMove.x; iz -= this.touchMove.y; }
    const inputLen = Math.hypot(ix, iz);
    if (inputLen > 1) { ix /= inputLen; iz /= inputLen; }
    const crouching = !!this.keys.KeyC;
    const sprinting = !!this.keys.ShiftLeft && !crouching && inputLen > 0.1 && this.stamina > 2 && !this.aiming;
    let speed = crouching ? 1.7 : sprinting ? 5.6 : this.aiming ? 2.35 : 3.25;
    if (p.inWater) speed *= 0.56;
    if (this.reloadTimer > 0) speed *= 0.82;
    const move = new THREE.Vector3();
    move.addScaledVector(forward, iz);
    move.addScaledVector(right, ix);
    if (move.lengthSq() > 1) move.normalize();
    const targetVx = move.x * speed;
    const targetVz = move.z * speed;
    this.playerVel.x = damp(this.playerVel.x, targetVx, 12, dt);
    this.playerVel.z = damp(this.playerVel.z, targetVz, 12, dt);
    p.root.position.x += this.playerVel.x * dt;
    p.root.position.z += this.playerVel.z * dt;
    this.world.resolveCollision(p.root.position, 0.32, 1.65);
    const lim = this.world.size / 2 - 4;
    p.root.position.x = clamp(p.root.position.x, -lim, lim);
    p.root.position.z = clamp(p.root.position.z, -lim, lim);
    const ground = this.world.heightAt(p.root.position.x, p.root.position.z);
    p.inWater = this.world.inWater(p.root.position.x, p.root.position.z);
    if (this.keys.Space) this.keys.Space = false;
    if (!this.onGround) {
      this.playerVy -= 16 * dt;
      p.root.position.y += this.playerVy * dt;
      if (p.root.position.y <= ground) {
        p.root.position.y = ground;
        this.playerVy = 0;
        this.onGround = true;
        this.audio.thud();
      }
    } else {
      p.root.position.y = damp(p.root.position.y, ground, 20, dt);
    }
    if (p.inWater) p.root.position.y = Math.max(ground, this.world.waterY - 0.55);
    const horizontalSpeed = Math.hypot(this.playerVel.x, this.playerVel.z);
    p.moveSpeed = damp(p.moveSpeed, horizontalSpeed, 12, dt);
    p.crouch = damp(p.crouch, crouching ? 1 : 0, 10, dt);
    p.isAiming = true;
    p.aimPitch = this.cameraPitch;
    p.yaw = dampAngle(p.yaw, this.cameraYaw, 18, dt);
    p.root.rotation.y = p.yaw;
    if (sprinting) this.stamina = Math.max(0, this.stamina - dt * 17);
    else this.stamina = Math.min(100, this.stamina + dt * 12);
    if (horizontalSpeed > 0.2) this.audio.footstep(false);
    if (this.aiming && horizontalSpeed < 2.4) p.moveSpeed *= 0.7;
    this.handleWeaponInput(dt);
    this.updateInteractPrompt();
  }

  jump() {
    if (this.playerDead || !this.player?.alive) return;
    if (this.onGround) {
      this.playerVy = 5.4;
      this.onGround = false;
      this.audio.noise(0.08, 0.06, 'lowpass', 500, 0.6);
    }
  }

  separateCharacters(dt) {
    const chars = this.characters;
    for (let i = 0; i < chars.length; i++) {
      const a = chars[i];
      if (a.removed || a.ragdoll || !a.alive) continue;
      for (let j = i + 1; j < chars.length; j++) {
        const b = chars[j];
        if (b.removed || b.ragdoll || !b.alive) continue;
        const dx = b.root.position.x - a.root.position.x;
        const dz = b.root.position.z - a.root.position.z;
        const d = Math.hypot(dx, dz);
        const minD = 0.56;
        if (d < minD && d > 0.001) {
          const push = (minD - d) * 0.5;
          a.root.position.x -= (dx / d) * push;
          a.root.position.z -= (dz / d) * push;
          b.root.position.x += (dx / d) * push;
          b.root.position.z += (dz / d) * push;
        }
      }
    }
  }

  /* ---------------- camera ---------------- */
  updateCamera(dt, instant = false) {
    if (!this.player) return;
    const p = this.player;
    const target = this.cameraTarget.set(p.root.position.x, p.root.position.y + (this.aiming ? 1.42 : 1.38), p.root.position.z);
    if (this.playerDead) {
      const t = this.time * 0.25;
      const radius = 5.2;
      const desired = new THREE.Vector3(target.x + Math.sin(t) * radius, target.y + 1.5 + Math.sin(t * 0.7) * 0.4, target.z + Math.cos(t) * radius);
      this.camera.position.lerp(desired, instant ? 1 : 1 - Math.exp(-2.5 * dt));
      this.camera.lookAt(target.x, target.y + 0.2, target.z);
      return;
    }
    // Orbit the camera rig instead of lerping its world position. Smoothing the position
    // made the camera cut straight through the player on fast turns; rotating the rig keeps
    // a constant radius and smooth arc while the look direction still tracks the aim.
    const orbit = this.cameraOrbit;
    if (instant) {
      orbit.yaw = this.cameraYaw;
      orbit.pitch = this.cameraPitch;
    } else {
      orbit.yaw = dampAngle(orbit.yaw, this.cameraYaw, 34, dt);
      orbit.pitch = damp(orbit.pitch, this.cameraPitch, 34, dt);
    }
    const cp = Math.cos(orbit.pitch);
    const forward = new THREE.Vector3(Math.sin(orbit.yaw) * cp, Math.sin(orbit.pitch), Math.cos(orbit.yaw) * cp);
    const right = new THREE.Vector3(Math.cos(orbit.yaw), 0, -Math.sin(orbit.yaw));
    const portrait = this.camera.aspect < 0.78;
    const dist = this.aiming ? (portrait ? 3.6 : 3.5) : p.crouch > 0.4 ? (portrait ? 4.0 : 3.9) : (portrait ? 4.4 : 4.45);
    const shoulder = this.aiming ? (portrait ? -0.26 : -0.62) : (portrait ? -0.4 : -0.82);
    const desired = target.clone().addScaledVector(forward, -dist).addScaledVector(right, shoulder).add(new THREE.Vector3(0, portrait ? 0.22 : 0.3, 0));
    const toCam = desired.clone().sub(target);
    const camDist = toCam.length();
    toCam.normalize();
    let safeDist = camDist;
    const hit = this.world.raycast(target, toCam, camDist + 0.25, true);
    if (hit && hit.distance < camDist) safeDist = Math.max(0.55, hit.distance - 0.3);
    // Snap inward when geometry intrudes, ease back out when the view clears.
    if (instant) orbit.dist = safeDist;
    else if (safeDist < orbit.dist) orbit.dist = safeDist;
    else orbit.dist = damp(orbit.dist, safeDist, 6, dt);
    this.camera.position.copy(target).addScaledVector(toCam, orbit.dist);
    const groundY = this.world.heightAt(this.camera.position.x, this.camera.position.z) + 0.3;
    if (this.camera.position.y < groundY) this.camera.position.y = groundY;
    if (this.shake > 0) {
      const s = this.shake * 0.12;
      this.camera.position.x += rand(-s, s);
      this.camera.position.y += rand(-s, s);
      this.camera.position.z += rand(-s, s);
    }
    const aimCp = Math.cos(this.cameraPitch);
    const aimForward = new THREE.Vector3(Math.sin(this.cameraYaw) * aimCp, Math.sin(this.cameraPitch), Math.cos(this.cameraYaw) * aimCp);
    const look = target.clone().addScaledVector(aimForward, 16);
    this.camera.lookAt(look);
    const targetFov = this.aiming ? (portrait ? 62 : 58) : (portrait ? 68 : 64);
    this.camera.fov = damp(this.camera.fov, targetFov, 8, dt);
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();
  }

  getCameraRay() {
    const origin = this.camera.position.clone();
    const dir = new THREE.Vector3();
    this.camera.getWorldDirection(dir);
    return { origin, dir };
  }

  /* ---------------- weapon handling ---------------- */
  currentDef() {
    return WEAPONS[this.currentWeapon] || WEAPONS.rifle;
  }

  currentAmmo() {
    return this.owned[this.currentWeapon] || { mag: 0, reserve: 0 };
  }

  handleWeaponInput(dt) {
    if (this.reloadTimer > 0) {
      this.reloadTimer -= dt;
      if (this.reloadTimer <= 0) this.finishReload();
    }
    if (!this.player.alive) return;
    if (this.triggerHeld) {
      const def = this.currentDef();
      if (def.auto || !this.triggerConsumed) {
        if (this.fireTimer <= 0) {
          this.triggerConsumed = true;
          this.fireWeapon();
        }
      }
    }
  }

  fireWeapon() {
    if (this.playerDead || !this.player.alive || this.frozen) return;
    if (this.reloadTimer > 0) return;
    const def = this.currentDef();
    const ammo = this.currentAmmo();
    if (this.infiniteAmmo) {
      // Keep the magazine topped up and skip the empty/reload cycle entirely.
      ammo.mag = def.mag;
    } else {
      if (ammo.mag <= 0) {
        this.audio.empty();
        this.fireTimer = 0.25;
        this.reload();
        return;
      }
      ammo.mag--;
    }
    this.fireTimer = 60 / def.rpm;
    this.weaponKick = 1;
    this.player.recoil = 1;
    this.audio.gunshot(def.key);
    this.cameraPitch = clamp(this.cameraPitch + def.recoil * (this.aiming ? 0.65 : 1), -1.2, 1.25);
    this.shake = Math.min(1, this.shake + def.recoil * 2.2);
    const muzzle = this.player.getMuzzleWorld(new THREE.Vector3());
    if (!muzzle) return;
    const { origin, dir } = this.getCameraRay();
    const aim = this.castAim(origin, dir, def.range, this.player);
    const aimPoint = aim.endPoint;
    const camDir = aimPoint.clone().sub(muzzle).normalize();
    this.effects.muzzleFlash(muzzle, camDir, def.key === 'shotgun' ? 1.35 : def.key === 'sniper' ? 1.5 : 1);
    const spread = def.spread * (this.aiming ? 0.5 : 1) * (this.player.moveSpeed > 1 ? 1.6 : 1);
    if (def.projectile === 'rocket') {
      this.spawnRocket(muzzle, camDir);
      this.updateAmmoHud();
      return;
    }
    const pellets = def.pellets || 1;
    for (let i = 0; i < pellets; i++) {
      const d = camDir.clone();
      const right = new THREE.Vector3(Math.cos(this.cameraYaw), 0, -Math.sin(this.cameraYaw));
      const up = new THREE.Vector3().crossVectors(right, d).normalize();
      const sr = spread * (pellets > 1 ? 1 : 1);
      d.addScaledVector(right, rand(-sr, sr) * (pellets > 1 ? 1.8 : 1));
      d.addScaledVector(up, rand(-sr, sr) * (pellets > 1 ? 1.8 : 1));
      d.normalize();
      this.hitscan(muzzle, d, def, this.player);
    }
    // shell casing
    const casing = muzzle.clone().add(new THREE.Vector3(rand(-0.1, 0.1), 0.05, rand(-0.1, 0.1)));
    this.effects.spawnGib(casing, new THREE.Vector3(rand(-1.5, 1.5), rand(1.2, 2.6), rand(-1.5, 1.5)), 0xc09b5e, 0.022, 'bone', 18);
    this.updateAmmoHud();
    if (!this.infiniteAmmo && ammo.mag <= 0) setTimeout(() => this.reload(), 220);
  }

  reload() {
    if (this.infiniteAmmo || this.playerDead || this.reloadTimer > 0) return;
    const def = this.currentDef();
    const ammo = this.currentAmmo();
    if (ammo.mag >= def.mag || ammo.reserve <= 0) return;
    this.reloadTotal = this.reloadTimer = def.reload;
    this.audio.reload();
    this.toast(`RELOADING // ${def.name}`, 'reload');
    this.dom.reloadBar.style.width = '0%';
  }

  finishReload() {
    const def = this.currentDef();
    const ammo = this.currentAmmo();
    const need = def.mag - ammo.mag;
    const take = Math.min(need, ammo.reserve);
    ammo.mag += take;
    ammo.reserve -= take;
    this.reloadTimer = 0;
    this.updateAmmoHud();
    this.audio.tone(620, 0.035, 0.05, 'square', 520);
  }

  selectWeapon(kind) {
    if (!this.owned[kind]) return;
    if (this.reloadTimer > 0) return;
    this.currentWeapon = kind;
    this.player.setWeapon(kind);
    this.audio.ui();
    this.updateAmmoHud();
    this.toast(`EQUIPPED // ${WEAPONS[kind].name}`, 'weapon');
  }

  selectWeaponByIndex(i) {
    const keys = Object.keys(this.owned);
    if (keys[i]) this.selectWeapon(keys[i]);
  }

  addWeapon(kind) {
    const def = WEAPONS[kind];
    if (!def) return;
    if (this.owned[kind]) {
      this.owned[kind].reserve += def.mag * 2;
      this.toast(`${def.name} // AMMO +${def.mag * 2}`, 'loot');
    } else {
      this.owned[kind] = { mag: def.mag, reserve: def.mag * 2 };
      this.toast(`${def.name} ACQUIRED`, 'loot');
      this.selectWeapon(kind);
    }
    this.updateAmmoHud();
  }

  addAmmo(kind, amount) {
    if (kind === 'grenade') { this.grenades = Math.min(9, this.grenades + amount); this.toast(`FRAG GRENADES +${amount}`, 'loot'); }
    else if (kind === 'medkit') {
      this.player.health = Math.min(this.player.maxHealth, this.player.health + 45);
      this.toast('VITALS RESTORED +45', 'loot');
    } else if (this.owned[kind]) {
      this.owned[kind].reserve += amount;
      this.toast(`${WEAPONS[kind].ammo} +${amount}`, 'loot');
    } else {
      const def = WEAPONS[kind];
      if (def) { this.owned[kind] = { mag: Math.min(def.mag, amount), reserve: Math.max(0, amount - def.mag) }; this.toast(`${def.name} ACQUIRED`, 'loot'); this.selectWeapon(kind); }
    }
    this.audio.pickup();
    this.updateAmmoHud();
  }

  castAim(origin, dir, maxDistance = 180, ignore = null) {
    this.scene.updateMatrixWorld(true);
    const ray = this.raycaster;
    ray.set(origin, dir);
    ray.far = maxDistance;
    const worldHit = this.world.raycast(origin, dir, maxDistance, true);
    const hits = [];
    for (const c of this.characters) {
      if (c === ignore || c.removed) continue;
      if (!c.alive && !c.ragdoll) continue;
      const parts = c.raycastParts(ray);
      if (!parts.length) continue;
      const nearest = parts[0];
      if (worldHit && nearest.distance >= worldHit.distance) continue;
      hits.push({ character: c, part: nearest.part, point: nearest.point.clone(), distance: nearest.distance, normal: nearest.face?.normal || dir.clone().negate() });
    }
    hits.sort((a, b) => a.distance - b.distance);
    let endDistance = maxDistance;
    let endPoint = origin.clone().addScaledVector(dir, maxDistance);
    if (worldHit && worldHit.distance < endDistance) { endDistance = worldHit.distance; endPoint = worldHit.point.clone(); }
    if (hits.length && hits[0].distance < endDistance) { endDistance = hits[0].distance; endPoint = hits[0].point.clone(); }
    return { hits, worldHit, endPoint, endDistance };
  }

  hitscan(origin, dir, weapon, shooter) {
    const range = weapon.range || 120;
    const aim = this.castAim(origin, dir, range, shooter);
    let remaining = weapon.pen ?? 0;
    let endPoint = origin.clone().addScaledVector(dir, range);
    let lastCharHit = null;
    if (aim.worldHit) endPoint = aim.worldHit.point.clone();
    for (const hit of aim.hits) {
      if (remaining <= 0) break;
      if (aim.worldHit && hit.distance > aim.worldHit.distance) break;
      lastCharHit = hit;
      endPoint = hit.point.clone();
      const wasDetached = hit.part.detached;
      const dmg = weapon.damage * rand(0.9, 1.12) * (remaining < (weapon.pen ?? 0) ? 0.78 : 1);
      hit.character.damageAt(hit.part, hit.point, dir, dmg, {
        attacker: shooter, cause: weapon.name || weapon.key,
      });
      const severed = !wasDetached && hit.part.detached;
      remaining--;
      if (shooter === this.player) {
        const head = hit.part.name === 'head';
        this.showHitMarker(hit.character.alive ? 'hit' : 'kill', head);
        if (severed) this.addHitFeed(head ? 'DECAPITATED' : 'LIMB SEVERED', '#ff9e5e');
        else this.addHitFeed(head ? 'HEADSHOT' : `${Math.round(dmg)} DMG`, head ? '#ffd27a' : '#ff6652');
      }
    }
    if (aim.worldHit) {
      const wh = aim.worldHit;
      this.effects.spawnDust(wh.point, wh.normal, 5, wh.kind === 'metal' ? 0x8a8b82 : wh.kind === 'wood' ? 0x745b3c : 0x8e7e63);
      this.effects.spawnSparks(wh.point, wh.normal, wh.kind === 'metal' ? 8 : 3, 0xffc87a);
      this.audio.impact();
    }
    const tracerColor = shooter === this.player ? 0xffe2b5 : 0xffc48e;
    this.effects.tracer(origin, endPoint, tracerColor, shooter === this.player ? 0.045 : 0.06);
    return { endPoint, hits: aim.hits, worldHit: aim.worldHit };
  }

  npcShoot(shooter, target) {
    if (!shooter.alive || shooter.removed || !target.alive) return;
    const muzzle = shooter.getMuzzleWorld(new THREE.Vector3());
    if (!muzzle) return;
    const chest = target.root.position.clone().add(new THREE.Vector3(0, target.parts.head?.detached ? 0.8 : 1.25, 0));
    const dir = chest.sub(muzzle).normalize();
    dir.x += rand(-0.018, 0.018);
    dir.y += rand(-0.014, 0.018);
    dir.z += rand(-0.018, 0.018);
    dir.normalize();
    this.effects.muzzleFlash(muzzle, dir, 0.8);
    this.audio.gunshot('rifle');
    this.hitscan(muzzle, dir, NPC_WEAPON, shooter);
    shooter.recoil = 1;
    shooter.flinch = Math.max(shooter.flinch, 0.08);
  }

  npcMelee(attacker, target) {
    if (!attacker.alive || !target.alive || target.removed) return;
    const dist = attacker.root.position.distanceTo(target.root.position);
    if (dist > 2.4) return;
    const part = target.pickPartForHit(chance(0.2) ? 'head' : chance(0.5) ? 'torso' : null);
    const point = part.group.getWorldPosition(new THREE.Vector3());
    const dir = target.root.position.clone().sub(attacker.root.position).setY(0.12).normalize();
    const dmg = attacker.type === 'alien' ? rand(17, 27) : rand(10, 18);
    target.damageAt(part, point, dir, dmg, { attacker, cause: attacker.type === 'alien' ? 'alien strike' : 'infected bite' });
    target.root.position.addScaledVector(dir, 0.18);
    this.effects.spawnBlood(point, dir, 12, 2.2, 0.9, 0.045);
    this.audio.flesh();
    if (target === this.player) this.shake = Math.min(1, this.shake + 0.45);
  }

  spawnRocket(origin, dir) {
    const mesh = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.085, 0.7, 8), new THREE.MeshStandardMaterial({ color: 0x3c443a, roughness: 0.5, metalness: 0.3 }));
    body.rotation.x = Math.PI / 2;
    mesh.add(body);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 8), new THREE.MeshStandardMaterial({ color: 0x8f6b3b, roughness: 0.5, metalness: 0.4 }));
    tip.rotation.x = Math.PI / 2;
    tip.position.z = 0.42;
    mesh.add(tip);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('#ffb45e'), color: 0xffffff, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.scale.set(0.7, 0.7, 1);
    glow.position.z = -0.4;
    mesh.add(glow);
    mesh.position.copy(origin);
    this.scene.add(mesh);
    this.projectiles.push({ type: 'rocket', mesh, pos: origin.clone(), vel: dir.clone().multiplyScalar(42), life: 6, trail: 0, radius: 4.6, power: 1.5 });
    this.audio.gunshot('rocket');
  }

  throwGrenade() {
    if (this.playerDead || !this.player.alive || (!this.infiniteAmmo && this.grenades <= 0) || this.frozen) return;
    if (!this.infiniteAmmo) this.grenades--;
    const { origin, dir } = this.getCameraRay();
    const start = this.player.root.position.clone().add(new THREE.Vector3(0, 1.4, 0)).addScaledVector(dir, 0.7);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), new THREE.MeshStandardMaterial({ color: 0x3f4b36, roughness: 0.6, metalness: 0.2 }));
    mesh.position.copy(start);
    this.scene.add(mesh);
    this.projectiles.push({ type: 'grenade', mesh, pos: start.clone(), vel: dir.clone().multiplyScalar(13).add(new THREE.Vector3(0, 4.5, 0)), life: 2.7, trail: 0, radius: 4.0, power: 1.1 });
    this.audio.whoosh();
    this.toast(`FRAG OUT // ${this.infiniteAmmo ? '∞' : this.grenades} LEFT`, 'weapon');
    this.updateAmmoHud();
  }

  updateProjectiles(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      if (p.type === 'grenade') p.vel.y -= 15 * dt;
      else p.vel.y -= 2.2 * dt;
      const step = p.vel.clone().multiplyScalar(dt);
      const next = p.pos.clone().add(step);
      const hitWorld = this.world.raycast(p.pos, step.clone().normalize(), step.length() + 0.2, true);
      let explode = false;
      if (hitWorld && hitWorld.distance <= step.length() + 0.12) {
        if (p.type === 'grenade') {
          next.copy(hitWorld.point).addScaledVector(hitWorld.normal, 0.16);
          p.vel.reflect(hitWorld.normal).multiplyScalar(0.42);
          p.vel.y = Math.abs(p.vel.y) * 0.45 + 0.3;
          p.pos.copy(next);
          p.mesh.position.copy(next);
          this.audio.tone(180, 0.03, 0.03, 'square', 90);
        } else {
          explode = true;
          p.pos.copy(hitWorld.point);
        }
      } else {
        p.pos.copy(next);
        p.mesh.position.copy(next);
      }
      if (p.type === 'rocket') {
        p.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), p.vel.clone().normalize());
        p.trail -= dt;
        if (p.trail <= 0) {
          p.trail = 0.02;
          this.effects.spawnSmoke(p.pos.clone().addScaledVector(p.vel.clone().normalize(), -0.3), { size: rand(0.2, 0.45), life: rand(0.3, 0.9), opacity: 0.3, color: 0x8d8475, vel: new THREE.Vector3(rand(-0.2, 0.2), rand(0.1, 0.4), rand(-0.2, 0.2)) });
          this.effects.spawnFire(p.pos.clone().addScaledVector(p.vel.clone().normalize(), -0.3), { size: 0.2, life: 0.15, opacity: 0.7 });
        }
        for (const c of this.characters) {
          if (c.removed || c === this.player) continue;
          if (c.root.position.clone().add(new THREE.Vector3(0, 1, 0)).distanceTo(p.pos) < 1.1) { explode = true; break; }
        }
      }
      if (p.type === 'grenade') {
        for (const c of this.characters) {
          if (c.removed) continue;
          if (c.root.position.clone().add(new THREE.Vector3(0, 0.8, 0)).distanceTo(p.pos) < 0.6) {
            p.vel.x += rand(-2, 2); p.vel.z += rand(-2, 2);
          }
        }
      }
      if (p.life <= 0) explode = true;
      if (explode) {
        this.explode(p.pos.clone(), p.radius, p.power, this.player);
        this.scene.remove(p.mesh);
        p.mesh.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
        this.projectiles.splice(i, 1);
      }
    }
  }

  updateFires(dt) {
    for (const f of this.effects.fires) {
      for (const c of this.characters) {
        if (!c.alive || c.removed) continue;
        if (c.root.position.distanceTo(f.pos) < f.radius) {
          c.health -= dt * 13;
          if (c.health <= 0) c.die(new THREE.Vector3(rand(-1, 1), 0.3, rand(-1, 1)).normalize(), 1, 'burned');
        }
      }
      if (this.player && this.player.alive && this.player.root.position.distanceTo(f.pos) < f.radius) {
        this.hitFlash = Math.max(this.hitFlash, 0.4);
      }
    }
  }

  updateBeacons(dt) {
    for (let i = this.spawnBeacons.length - 1; i >= 0; i--) {
      const b = this.spawnBeacons[i];
      b.life -= dt;
      const t = 1 - b.life / b.maxLife;
      b.mesh.scale.setScalar(0.5 + t * 5);
      b.mesh.material.opacity = (1 - t) * 0.8;
      if (b.life <= 0) {
        this.scene.remove(b.mesh);
        b.mesh.geometry.dispose(); b.mesh.material.dispose();
        this.spawnBeacons.splice(i, 1);
      }
    }
  }

  /* ---------------- laser ---------------- */
  createLaser() {
    const beamGeo = new THREE.CylinderGeometry(0.007, 0.007, 1, 6, 1, true);
    beamGeo.translate(0, 0.5, 0);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xff2b22, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false });
    this.laserBeam = new THREE.Mesh(beamGeo, beamMat);
    this.laserBeam.frustumCulled = false;
    this.scene.add(this.laserBeam);
    const glowGeo = new THREE.CylinderGeometry(0.025, 0.025, 1, 6, 1, true);
    glowGeo.translate(0, 0.5, 0);
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xff3c28, transparent: true, opacity: 0.13, blending: THREE.AdditiveBlending, depthWrite: false });
    this.laserGlow = new THREE.Mesh(glowGeo, glowMat);
    this.laserGlow.frustumCulled = false;
    this.scene.add(this.laserGlow);
    this.laserDot = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture('#ff3b2a'), color: 0xffffff, transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    this.laserDot.scale.set(0.18, 0.18, 1);
    this.scene.add(this.laserDot);
    this.laserImpact = new THREE.Mesh(new THREE.RingGeometry(0.045, 0.075, 16), new THREE.MeshBasicMaterial({
      color: 0xff4f3c, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    }));
    this.scene.add(this.laserImpact);
    this.laserVisible = false;
  }

  updateLaser() {
    const active = this.laserOn && this.player?.alive && !this.playerDead && !this.frozen;
    if (!active) {
      this.laserBeam.visible = false;
      this.laserGlow.visible = false;
      this.laserDot.visible = false;
      this.laserImpact.visible = false;
      return;
    }
    const muzzle = this.player.getMuzzleWorld(new THREE.Vector3());
    if (!muzzle) return;
    const { origin, dir } = this.getCameraRay();
    const aim = this.castAim(origin, dir, 180, this.player);
    let target = aim.endPoint;
    let normal = aim.worldHit?.normal || dir.clone().negate();
    if (aim.hits.length && (!aim.worldHit || aim.hits[0].distance < aim.worldHit.distance)) {
      target = aim.hits[0].point;
      normal = aim.hits[0].normal;
    }
    const delta = target.clone().sub(muzzle);
    const len = delta.length();
    if (len < 0.15) return;
    const n = delta.normalize();
    this.laserBeam.visible = true;
    this.laserGlow.visible = true;
    this.laserDot.visible = true;
    this.laserImpact.visible = true;
    this.laserBeam.position.copy(muzzle);
    this.laserBeam.scale.set(1, len, 1);
    this.laserBeam.quaternion.setFromUnitVectors(UP, n);
    this.laserGlow.position.copy(muzzle);
    this.laserGlow.scale.set(1, len, 1);
    this.laserGlow.quaternion.copy(this.laserBeam.quaternion);
    this.laserDot.position.copy(target).addScaledVector(normal, 0.015);
    const pulse = 0.15 + Math.sin(this.time * 8) * 0.025;
    this.laserDot.scale.set(pulse, pulse, 1);
    this.laserImpact.position.copy(target).addScaledVector(normal, 0.01);
    this.laserImpact.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    this.laserImpact.scale.setScalar(1 + Math.sin(this.time * 5) * 0.12);
  }

  toggleLaser() {
    this.laserOn = !this.laserOn;
    this.audio.laser(this.laserOn);
    this.toast(`LASER SIGHT // ${this.laserOn ? 'ON' : 'OFF'}`, 'laser');
    this.updateHud();
  }

  /* ---------------- pickups / interaction ---------------- */
  updatePickups() {
    let near = null, best = 2.6;
    for (const p of this.world.pickups) {
      if (p.userData.collected || !p.parent) continue;
      const d = p.position.distanceTo(this.player.root.position);
      if (d < best) { best = d; near = p; }
    }
    this.pickupsNear = near;
    if (near) {
      const u = near.userData;
      this.dom.interactPrompt.classList.add('on');
      this.dom.interactPrompt.querySelector('span').textContent = `PICK UP ${u.label || u.type.toUpperCase()}`;
    } else {
      this.dom.interactPrompt.classList.remove('on');
    }
  }

  updateInteractPrompt() {}

  interact() {
    const p = this.pickupsNear;
    if (!p) return;
    const u = p.userData;
    u.collected = true;
    p.parent?.remove(p);
    this.scene.remove(p);
    const type = u.type;
    if (type === 'grenade') this.addAmmo('grenade', 2);
    else if (type === 'medkit') this.addAmmo('medkit', 1);
    else if (type.startsWith('ammo_')) {
      const kind = type.slice(5);
      const amount = kind === 'sniper' ? 10 : kind === 'shotgun' ? 18 : 45;
      this.addAmmo(kind, amount);
    } else this.addWeapon(type);
    this.audio.pickup();
    this.pickupsNear = null;
    this.dom.interactPrompt.classList.remove('on');
  }

  updateGrabbed(dt) {
    if (!this.grabbed) return;
    const { origin, dir } = this.getCameraRay();
    const target = origin.clone().addScaledVector(dir, 4.5);
    if (this.grabbedType === 'char') {
      const c = this.grabbed;
      c.ragdoll = true;
      if (!c.ragdollState) c.knockDown(dir, 0.2, 'god');
      c.ragdollState.forced = true;
      c.ragdollState.vel.set(0, 0, 0);
      c.root.position.lerp(target, 1 - Math.exp(-9 * dt));
      c.root.quaternion.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(rand(-0.2, 0.2), this.time, rand(-0.2, 0.2))), 1 - Math.exp(-4 * dt));
      if (chance(dt * 3)) this.effects.spawnBlood(target, new THREE.Vector3(0, -0.2, 0), 2, 0.6, 0.2, 0.03);
    } else if (this.grabbedType === 'debris') {
      const d = this.grabbed;
      d.object.position.lerp(target, 1 - Math.exp(-9 * dt));
      d.object.rotation.y += dt * 2;
    }
  }

  /* ---------------- combat events ---------------- */
  onPlayerHit(dmg, headshot, dir) {
    this.shake = Math.min(1.2, this.shake + dmg * 0.018 + 0.12);
    this.hitFlash = Math.min(1, this.hitFlash + 0.35 + dmg / 100);
    this.audio.flesh();
    if (this.player.health <= 0) this.hitFlash = 1;
    this.updatePlayerHud();
  }

  onPlayerDeath() {
    if (this.playerDead) return;
    this.playerDead = true;
    this.playerDeadTimer = 0;
    this.shooting = false;
    this.triggerHeld = false;
    document.exitPointerLock?.();
    this.dom.deathVoxels.textContent = this.player.removedVoxels;
    this.dom.deathKills.textContent = this.kills;
    this.dom.deathTime.textContent = formatTime(this.time);
    setTimeout(() => {
      if (!this.playerDead) return;
      this.dom.deathOverlay.classList.add('on');
    }, 1250);
    this.addKillFeed('<b>OPERATOR</b> <em>✕</em> FIELD', '#ff5b48');
    this.toast('<b>VITAL SIGNS LOST</b> // BODY DISASSEMBLED', 6000);
    this.audio.tone(110, 0.7, 0.08, 'sawtooth', 40);
  }

  onCharacterKilled(char, killer, cause) {
    if (char === this.player) { this.onPlayerDeath(); return; }
    if (killer === this.player) {
      this.kills++;
      this.dom.statKills.textContent = String(this.kills);
    }
    const kName = killer === this.player ? '<b>OPERATOR</b>' : killer ? `<b>${killer.name}</b>` : '<b>FIELD</b>';
    const color = char.type === 'alien' ? '#b9a7ff' : char.type === 'zombie' ? '#c4d878' : '#ffcf8f';
    this.addKillFeed(`${kName} <em>✕</em> <span style="color:${color}">${char.name}</span>`, color);
    this.effects.bloodSplat(char.root.position.clone().add(new THREE.Vector3(0, 0.1, 0)), 4);
    // scavenge drops
    const pos = char.root.position;
    if (char.type === 'soldier' && chance(0.72)) {
      const kind = choice(['rifle', 'shotgun', 'smg', 'pistol']);
      this.world.addPickup(kind, pos.x + rand(-0.8, 0.8), 0, pos.z + rand(-0.8, 0.8), 'WEAPON');
    } else if (char.type === 'zombie' && chance(0.24)) {
      this.world.addPickup(chance(0.5) ? 'ammo_rifle' : 'medkit', pos.x + rand(-0.6, 0.6), 0, pos.z + rand(-0.6, 0.6), 'SUPPLY');
    } else if (char.type === 'civilian' && chance(0.18)) {
      this.world.addPickup('ammo_pistol', pos.x + rand(-0.5, 0.5), 0, pos.z + rand(-0.5, 0.5), 'AMMO');
    }
    if (char.type === 'alien') {
      this.showBanner('XENO TERMINATED', 'BIOFORM DOWN', 'EXOTIC ANATOMY RECOVERED');
      this.audio.lightning();
    }
    if (killer === this.player) this.toast(`${char.name} // ${String(cause).toUpperCase()}`, 'kill');
    this.updateHud();
  }

  explode(pos, radius = 5, power = 1, source = null) {
    this.effects.explosion(pos, radius, power);
    this.audio.explosion(this.player ? this.player.root.position.distanceTo(pos) : 0);
    const distToPlayer = this.player ? this.player.root.position.distanceTo(pos) : 20;
    this.shake = Math.min(1.5, this.shake + clamp(1 - distToPlayer / (radius * 4), 0, 1) * 1.1);
    this.hitFlash = Math.max(this.hitFlash, clamp(1 - distToPlayer / (radius * 4), 0, 1) * 0.55);
    this.world.destroyAt(pos.x, pos.z, Math.max(1.1, radius * 0.62), 0.5 * power);
    for (const c of [...this.characters]) {
      if (c.removed) continue;
      if (c !== this.player) c.lastHitBy = source || this.player;
      c.applyExplosion(pos, radius, power);
      const rag = c.ragdollState;
      if (rag) {
        const dist = c.root.position.distanceTo(pos);
        const f = clamp(1 - dist / (radius * 2.4), 0, 1);
        if (f > 0.05) {
          const push = c.root.position.clone().sub(pos).normalize();
          rag.vel.addScaledVector(push, f * 14);
          rag.vel.y += f * 6;
          rag.angVel.add(new THREE.Vector3(rand(-7, 7), rand(-5, 5), rand(-7, 7)).multiplyScalar(f));
          rag.grounded = false;
          c.impulseRagdollJoints(f * 1.6);
        }
      }
    }
    for (const d of this.debris) {
      if (!d.object) continue;
      const dist = d.object.position.distanceTo(pos);
      if (dist < radius * 1.6) {
        const dir = d.object.position.clone().sub(pos).normalize();
        d.vel.addScaledVector(dir, (1 - dist / (radius * 1.6)) * 18);
        d.vel.y += rand(2, 7);
        d.angVel.set(rand(-12, 12), rand(-12, 12), rand(-12, 12));
      }
    }
    // ambient debris and scorch
    this.effects.addStain(pos.x, pos.z, radius * 0.6, 0x211811);
    for (let i = 0; i < 8; i++) {
      const a = rand(0, Math.PI * 2), r = radius * rand(0.4, 1.2);
      const p = new THREE.Vector3(pos.x + Math.cos(a) * r, this.world.heightAt(pos.x + Math.cos(a) * r, pos.z + Math.sin(a) * r) + 0.15, pos.z + Math.sin(a) * r);
      this.effects.spawnGib(p, new THREE.Vector3(rand(-4, 4), rand(3, 8), rand(-4, 4)), choice([0x4a3f31, 0x655a44, 0x2d2a22]), rand(0.07, 0.22), 'cloth', 14);
    }
    this.updateHud();
  }

  /* ---------------- god tools ---------------- */
  getAimPoint(max = 90) {
    const { origin, dir } = this.getCameraRay();
    const aim = this.castAim(origin, dir, max, this.player);
    const p = aim.endPoint.clone();
    const ground = this.world.heightAt(p.x, p.z);
    if (p.y < ground + 0.1) p.y = ground + 0.1;
    return p;
  }

  spawnFromGod(type) {
    const p = this.getAimPoint(80);
    p.y = this.world.heightAt(p.x, p.z);
    if (Math.hypot(p.x - this.player.root.position.x, p.z - this.player.root.position.z) < 1.5) {
      p.x += rand(-2, 2); p.z += rand(-2, 2); p.y = this.world.heightAt(p.x, p.z);
    }
    this.spawnCharacter(type, p);
    this.audio.ui();
    this.updateHud();
  }

  findAimedTarget() {
    const { origin, dir } = this.getCameraRay();
    const aim = this.castAim(origin, dir, 100, this.player);
    if (aim.hits.length && (!aim.worldHit || aim.hits[0].distance < aim.worldHit.distance)) {
      return { type: 'char', character: aim.hits[0].character, part: aim.hits[0].part, point: aim.hits[0].point };
    }
    const objs = this.debris.filter((d) => d.object?.parent).map((d) => d.object);
    if (objs.length) {
      this.raycaster.set(origin, dir);
      this.raycaster.far = 100;
      const hits = this.raycaster.intersectObjects(objs, true);
      if (hits.length && (!aim.worldHit || hits[0].distance < aim.worldHit.distance)) {
        let obj = hits[0].object;
        while (obj && !this.debris.some((d) => d.object === obj)) obj = obj.parent;
        const d = this.debris.find((x) => x.object === obj);
        if (d) return { type: 'debris', debris: d, point: hits[0].point };
      }
    }
    return { type: 'world', point: aim.endPoint };
  }

  runGodTool(tool) {
    const target = this.findAimedTarget();
    const point = target.point?.clone() || this.getAimPoint();
    this.selectedGodTool = tool;
    switch (tool) {
      case 'explode':
        this.explode(point, 5.2, 1.25, this.player);
        this.toast('<b>DETONATION</b> // MASS DISASSEMBLY', 2600);
        break;
      case 'lightning': {
        const from = point.clone().add(new THREE.Vector3(rand(-4, 4), 26, rand(-4, 4)));
        this.effects.lightning(from, point);
        this.audio.lightning();
        this.shake = Math.min(1.4, this.shake + 0.65);
        this.hitFlash = Math.max(this.hitFlash, 0.35);
        this.explode(point, 3.4, 0.85, this.player);
        this.toast('<b>IONIC STRIKE</b> // ATMOSPHERE WEAPONIZED', 2600);
        break;
      }
      case 'fire':
        this.effects.addFireField(point, 8, 2.6);
        this.toast('<b>THERMAL FIELD</b> // BURNING FOR 8 SECONDS', 2600);
        break;
      case 'freeze':
        this.toggleFreeze();
        break;
      case 'grab':
        this.grabTarget(target);
        break;
      case 'throw':
        this.throwGrabbed();
        break;
      case 'stretch': {
        const c = target.character;
        if (c && c.alive) {
          const part = target.part || c.pickPartForHit();
          this.stretchPart(c, part);
        } else this.toast('NO BODY TARGETED', 1800);
        break;
      }
      case 'heal': {
        const c = target.character;
        if (c) {
          c.health = c.maxHealth;
          c.armor = Math.max(c.armor, 12);
          for (const p of c.partList) p.health = p.maxHealth;
          c.bleeders.length = 0;
          c.bleedOut = 0;
          c.balance = 1;
          if (!c.alive) this.toast('CANNOT RESTORE A DEAD BODY', 2000);
          else {
            if (c.ragdoll) c.startRecovery();
            this.effects.spawnDust(c.root.position.clone().add(new THREE.Vector3(0, 1, 0)), UP, 8, 0x8fd2c0);
            this.toast(`${c.name} // VITALS RESTORED`, 2200);
          }
        }
        break;
      }
      case 'kill': {
        const c = target.character;
        if (c) {
          const dir = c.root.position.clone().sub(this.player.root.position).setY(0.1).normalize();
          c.lastHitBy = this.player;
          c.die(dir, 5.2, 'god execution');
          this.effects.spawnBlood(c.root.position.clone().add(new THREE.Vector3(0, 1.5, 0)), dir, 45, 5, 1.2, 0.06);
          this.toast(`${c.name} // EXECUTED`, 2000);
          this.kills++;
          this.dom.statKills.textContent = String(this.kills);
        }
        break;
      }
      case 'ragdoll': {
        const c = target.character;
        if (c) {
          const dir = c.root.position.clone().sub(this.player.root.position).setY(0.1).normalize();
          if (c.alive) c.knockDown(dir, 4.5, 'god force');
          else if (c.ragdollState) c.ragdollState.vel.add(dir.multiplyScalar(8));
          this.toast(`${c.name} // BALANCE OVERRIDDEN`, 2000);
        }
        break;
      }
      case 'bloodrain':
        this.effects.bloodRain(point, 12, 150);
        this.audio.whoosh();
        this.toast('<b>VOLUMETRIC BLOOD RAIN</b>', 2600);
        break;
      case 'wipe':
        this.wipeBodies();
        break;
      case 'ammo':
        this.toggleInfiniteAmmo();
        break;
      case 'wave':
        this.callHorde();
        break;
      case 'mode':
        break;
    }
  }

  grabTarget(target) {
    if (this.grabbed) { this.throwGrabbed(); return; }
    if (target.type === 'char' && target.character && !target.character.removed) {
      const c = target.character;
      if (c.alive && !c.ragdoll) c.knockDown(new THREE.Vector3(0, 0, 1), 0.4, 'god grab');
      c.ragdoll = true;
      if (!c.ragdollState) c.knockDown(new THREE.Vector3(0, 0, 1), 0.4, 'god grab');
      c.ragdollState.forced = true;
      this.grabbed = c;
      this.grabbedType = 'char';
      this.dom.grabBtn?.classList.add('active');
      this.audio.whoosh();
      this.toast(`GRABBED // ${c.name}`, 2200);
    } else if (target.type === 'debris' && target.debris) {
      this.grabbed = target.debris;
      this.grabbedType = 'debris';
      this.dom.grabBtn?.classList.add('active');
      this.audio.whoosh();
      this.toast('BODY PART GRABBED', 2200);
    } else {
      this.toast('NO PHYSICS TARGET UNDER RETICLE', 1800);
    }
  }

  throwGrabbed() {
    if (!this.grabbed) return;
    const { dir } = this.getCameraRay();
    if (this.grabbedType === 'char') {
      const c = this.grabbed;
      c.ragdollState.forced = false;
      c.ragdollState.vel.copy(dir).multiplyScalar(22).add(new THREE.Vector3(0, 5.5, 0));
      c.ragdollState.angVel.set(rand(-9, 9), rand(-9, 9), rand(-9, 9));
      this.audio.whoosh();
      this.toast(`${c.name} // LAUNCHED`, 2000);
    } else if (this.grabbedType === 'debris') {
      this.grabbed.vel.copy(dir).multiplyScalar(25).add(new THREE.Vector3(0, 6, 0));
      this.grabbed.angVel.set(rand(-14, 14), rand(-14, 14), rand(-14, 14));
      this.audio.whoosh();
    }
    this.grabbed = null;
    this.grabbedType = null;
    this.dom.grabBtn?.classList.remove('active');
  }

  stretchPart(c, part) {
    if (!part || part.detached) return;
    part.group.scale.y = 1.8;
    part.group.scale.x = 0.82;
    this.effects.spawnBlood(part.group.getWorldPosition(new THREE.Vector3()), new THREE.Vector3(0, 0.2, 0), 18, 3, 0.6, 0.05);
    this.audio.noise(0.3, 0.12, 'bandpass', 500, 1.4);
    this.toast(`${c.name} // ${part.name.toUpperCase()} UNDER TENSION`, 1800);
    setTimeout(() => {
      if (c.removed || part.detached) return;
      const dir = new THREE.Vector3(rand(-1, 1), rand(0.2, 1), rand(-1, 1)).normalize();
      part.group.scale.set(1, 1, 1);
      c.detachPart(part, dir, 7);
      this.effects.spawnBlood(part.group.getWorldPosition(new THREE.Vector3()), dir, 45, 5, 1.2, 0.065);
      this.toast(`TEAR // ${part.name.toUpperCase()} SEPARATED`, 2200);
    }, 650);
  }

  wipeBodies() {
    let n = 0;
    for (const c of [...this.characters]) {
      if (c === this.player) continue;
      if (!c.alive || c.ragdoll) {
        c.dispose();
        this.characters.splice(this.characters.indexOf(c), 1);
        n++;
      }
    }
    for (const d of this.debris) if (d.object) this.scene.remove(d.object);
    this.debris.length = 0;
    this.toast(`WIPED ${n} BODIES // BLOOD REMAINS`, 2400);
  }

  toggleFreeze() {
    this.frozen = !this.frozen;
    this.dom.freezeBtn?.classList.toggle('active', this.frozen);
    this.toast(`TIME ${this.frozen ? 'FROZEN' : 'RESUMED'}`, 2200);
    this.audio.tone(this.frozen ? 180 : 440, 0.2, 0.06, 'triangle', this.frozen ? 90 : 660);
  }

  toggleInfiniteAmmo(force) {
    this.infiniteAmmo = typeof force === 'boolean' ? force : !this.infiniteAmmo;
    this.reloadTimer = 0;
    this.reloadTotal = 0;
    if (this.infiniteAmmo) {
      for (const [kind, ammo] of Object.entries(this.owned)) {
        const def = WEAPONS[kind];
        if (def) ammo.mag = def.mag;
      }
    }
    this.dom.infiniteAmmoBtn?.classList.toggle('active', this.infiniteAmmo);
    this.audio.tone(this.infiniteAmmo ? 880 : 220, 0.09, 0.05, 'square', this.infiniteAmmo ? 1180 : 160);
    this.toast(`AMMO // ${this.infiniteAmmo ? 'UNLIMITED' : 'LIMITED'}`, 'weapon');
    this.updateAmmoHud();
  }

  toggleUi() {
    this.uiHidden = !this.uiHidden;
    this.dom.hud.classList.toggle('hidden-ui', this.uiHidden);
    this.dom.uiHiddenTag.classList.toggle('on', this.uiHidden);
  }

  /* ---------------- HUD ---------------- */
  updateHud(dt = 0.016) {
    if (!this.player) return;
    this.hudTimer = (this.hudTimer || 0) - dt;
    const p = this.player;
    const hp = Math.max(0, Math.round(p.health));
    const hpPct = clamp(hp / p.maxHealth, 0, 1);
    this.dom.healthFill.style.width = `${hpPct * 100}%`;
    this.dom.healthText.textContent = String(hp);
    this.dom.healthPct.textContent = String(Math.round(hpPct * 100));
    const bal = Math.round(clamp(p.balance, 0, 1) * 100);
    this.dom.balanceFill.style.width = `${bal}%`;
    this.dom.balancePct.textContent = String(bal);
    this.dom.staminaFill.style.width = `${this.stamina}%`;
    this.dom.staminaPct.textContent = String(Math.round(this.stamina));
    this.dom.bioState.textContent = this.playerDead ? 'TERMINATED / CORPSE' : hpPct > 0.65 ? 'STABLE / ARMED' : hpPct > 0.3 ? 'WOUNDED / BLEEDING' : 'CRITICAL / UNSTABLE';
    this.dom.chipArmor.textContent = `PLATES ${Math.round(p.armor)}`;
    this.dom.chipLaser.textContent = `LASER ${this.laserOn ? 'ON' : 'OFF'}`;
    this.dom.chipLaser.classList.toggle('on', this.laserOn);
    this.dom.missionTimer.textContent = formatTime(this.time);
    this.dom.statFps.textContent = String(this.fps);
    const aliveZ = this.characters.filter((c) => c.alive && c.type === 'zombie').length;
    if (this.mode === 'sandbox') {
      this.dom.objMeta.textContent = aliveZ ? `${aliveZ} INFECTED TRACKED` : 'NO HOSTILES DETECTED';
      this.dom.objCount.textContent = '∞';
      this.dom.objProgress.style.width = aliveZ ? '18%' : '0%';
    } else if (this.mode === 'waves') {
      this.dom.objMeta.textContent = `${aliveZ} HOSTILES ACTIVE`;
      this.dom.objCount.textContent = String(aliveZ);
      this.dom.objProgress.style.width = `${clamp(aliveZ / Math.max(1, 5 + this.wave * 3), 0, 1) * 100}%`;
    }
    if (this.hudTimer <= 0) {
      this.hudTimer = 0.22;
      let voxels = 0;
      for (const c of this.characters) {
        if (c.removed) continue;
        for (const part of c.partList) {
          if (part.detached) continue;
          voxels += Math.max(0, part.voxels.length - (part.hiddenCount || 0));
        }
      }
      this.dom.statVoxels.textContent = voxels > 9999 ? `${(voxels / 1000).toFixed(1)}K` : String(voxels);
      this.dom.statKills.textContent = String(this.kills);
      this.drawRadar();
      this.updateCompass();
      this.updateWeaponSlots();
    }
    this.updateAmmoHud();
  }

  updatePlayerHud() {
    if (!this.player) return;
    this.dom.healthFill.style.width = `${clamp(this.player.health / this.player.maxHealth, 0, 1) * 100}%`;
    this.dom.healthText.textContent = String(Math.max(0, Math.round(this.player.health)));
  }

  updateAmmoHud() {
    if (!this.player) return;
    const def = this.currentDef();
    const ammo = this.currentAmmo();
    this.dom.weaponName.textContent = def.name;
    this.dom.weaponClass.textContent = def.cls;
    this.dom.weaponFireMode.textContent = def.auto ? 'AUTO' : 'SEMI';
    this.dom.ammoMag.textContent = this.infiniteAmmo ? String(def.mag) : String(ammo.mag);
    this.dom.ammoReserve.textContent = this.infiniteAmmo ? '∞' : String(ammo.reserve);
    this.dom.laserFlag.textContent = this.laserOn ? '● LASER SIGHT' : '○ LASER OFF';
    this.dom.laserFlag.classList.toggle('on', this.laserOn);
    this.dom.penFlag.textContent = `PEN ${def.pen}`;
    this.dom.grenadeFlag.textContent = this.infiniteAmmo ? 'FRAG ×∞' : `FRAG ×${this.grenades}`;
    if (this.infiniteAmmo) {
      this.dom.reloadBar.style.width = '100%';
      this.dom.reloadBar.style.opacity = '0.65';
    } else if (this.reloadTimer > 0 && this.reloadTotal > 0) {
      const t = clamp(1 - this.reloadTimer / this.reloadTotal, 0, 1);
      this.dom.reloadBar.style.width = `${t * 100}%`;
    } else {
      this.dom.reloadBar.style.width = ammo.mag === 0 ? '0%' : '100%';
      this.dom.reloadBar.style.opacity = ammo.mag === 0 ? '0.4' : '0.65';
    }
    this.dom.crosshair.style.setProperty('--spread', `${this.aiming ? 6 : 12 + this.player.moveSpeed * 2.3}px`);
    this.dom.weaponSilhouette.dataset.kind = def.silhouette || 'rifle';
  }

  updateWeaponSlots() {
    if (!this.dom.weaponSlots) return;
    const keys = Object.keys(this.owned);
    this.dom.weaponSlots.innerHTML = keys.map((k, i) => `<div class="weapon-slot ${k === this.currentWeapon ? 'active' : ''}"><b>${i + 1}</b>${WEAPONS[k]?.cls.split(' ')[0] || k.toUpperCase()}</div>`).join('');
  }

  drawRadar() {
    const canvas = this.dom.radar;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2;
    const R = W * 0.47;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = 'rgba(10,20,15,.5)'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(190,220,198,.1)'; ctx.lineWidth = 1;
    for (let r = 0.25; r <= 1; r += 0.25) { ctx.beginPath(); ctx.arc(cx, cy, R * r, 0, Math.PI * 2); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();
    const yaw = this.cameraYaw;
    const forward = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
    const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    const scale = R / 42;
    const pPos = this.player.root.position;
    const plot = (pos, color, size = 4, alpha = 1) => {
      const dx = pos.x - pPos.x, dz = pos.z - pPos.z;
      const rx = dx * right.x + dz * right.z;
      const fz = dx * forward.x + dz * forward.z;
      const x = cx + rx * scale, y = cy - fz * scale;
      if (Math.hypot(x - cx, y - cy) > R - 2) return;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(x, y, size, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    };
    for (const p of this.world.pickups) {
      if (p.userData.collected || !p.parent) continue;
      plot(p.position, '#e7bd65', 2, 0.75);
    }
    for (const c of this.characters) {
      if (c === this.player || c.removed) continue;
      const color = !c.alive ? '#4a514a' : c.type === 'zombie' ? '#c4d878' : c.type === 'alien' ? '#b59dff' : c.type === 'soldier' ? '#f0b15d' : '#7ed6c2';
      plot(c.root.position, color, c.type === 'zombie' ? 3.4 : 2.7, c.alive ? 1 : 0.3);
    }
    plot(pPos, '#f5f0df', 4.5);
    // sweep
    const sweep = (this.time * 1.3) % (Math.PI * 2);
    const grad = ctx.createConicGradient?.(sweep, cx, cy);
    if (grad) { grad.addColorStop(0, 'rgba(126,214,194,.14)'); grad.addColorStop(0.12, 'rgba(126,214,194,0)'); grad.addColorStop(1, 'rgba(126,214,194,0)'); ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H); }
    ctx.restore();
    ctx.strokeStyle = 'rgba(126,214,194,.24)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    this.dom.radarCount.textContent = `${this.characters.filter((c) => c.alive && c !== this.player).length} SIG`;
  }

  buildCompass() {
    const labels = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' };
    let html = '';
    for (let d = -360; d <= 720; d += 15) {
      const norm = ((d % 360) + 360) % 360;
      const label = labels[norm] || String(norm).padStart(3, '0');
      html += `<span class="${labels[norm] ? 'card' : ''}">${label}</span>`;
    }
    this.dom.compassStrip.innerHTML = html;
    this.compassLabels = labels;
  }

  updateCompass() {
    const yaw = this.cameraYaw;
    const heading = ((yaw * 180 / Math.PI) % 360 + 360) % 360;
    const spanW = 46;
    const total = 73 * spanW;
    const offset = (heading / 360) * total;
    this.dom.compassStrip.style.transform = `translateX(${-offset - spanW * 2}px)`;
    const cardinals = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    this.dom.compassDeg.textContent = `${String(Math.round(heading)).padStart(3, '0')}° ${cardinals[Math.round(heading / 45) % 8]}`;
  }

  toast(text, type = 'info', duration = 2600) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = text;
    this.dom.toastStack.appendChild(el);
    while (this.dom.toastStack.children.length > 5) this.dom.toastStack.firstChild.remove();
    setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(-6px)'; setTimeout(() => el.remove(), 220); }, duration);
  }

  showToast(text, duration = 2800) { this.toast(text, 'info', duration); }

  showBanner(kicker, title, sub, duration = 3200) {
    this.dom.waveKicker.textContent = kicker;
    this.dom.waveTitle.textContent = title;
    this.dom.waveSub.textContent = sub;
    this.dom.waveBanner.classList.add('on');
    clearTimeout(this.bannerTimer);
    this.bannerTimer = setTimeout(() => this.dom.waveBanner.classList.remove('on'), duration);
  }

  addKillFeed(html, color = '#ff5b48') {
    const el = document.createElement('div');
    el.className = 'feed-item';
    el.style.borderRightColor = color;
    el.innerHTML = html;
    this.dom.killfeed.appendChild(el);
    while (this.dom.killfeed.children.length > 5) this.dom.killfeed.firstChild.remove();
    setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 260); }, 5200);
  }

  addHitFeed(text, color = '#ff6652') {
    const el = document.createElement('span');
    el.textContent = text;
    el.style.color = color;
    this.dom.hitFeed.appendChild(el);
    setTimeout(() => el.remove(), 850);
  }

  showHitMarker(kind, head) {
    this.hitMarkerTimer = 0.12;
    this.dom.hitmarker.className = `ch-hit on ${kind === 'kill' ? 'kill' : ''}`;
    if (head) this.dom.hitmarker.style.filter = 'sepia(1) saturate(7) hue-rotate(320deg) brightness(1.5)';
    else this.dom.hitmarker.style.filter = '';
  }

  updateWeapon(dt) {}

  respawn() {
    if (!this.playerDead) return;
    const old = this.player;
    old.isPlayer = false;
    old.playerControlled = false;
    old.isAiming = false;
    old.name = `${old.name} [CORPSE]`;
    old.hostileToPlayer = false;
    this.playerDead = false;
    this.dom.deathOverlay.classList.remove('on');
    this.spawnPlayer();
    this.player.setWeapon(this.currentWeapon);
    this.player.health = 120;
    this.player.armor = 18;
    this.stamina = 100;
    this.updateHud();
    this.toast('<b>REASSEMBLED</b> // NEW BODY DEPLOYED', 3200);
    this.audio.tone(280, 0.1, 0.06, 'triangle', 560);
    this.audio.tone(560, 0.15, 0.05, 'triangle', 840);
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }
}

function dampAngle(current, target, lambda, dt) {
  let delta = target - current;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  return current + delta * (1 - Math.exp(-lambda * dt));
}
