import * as THREE from 'three';
import {
  clamp, lerp, smoothstep, rand, choice, chance, SeededRandom, glowTexture,
  smokeTexture, makeBox, varyColor, bloodTexture
} from './utils.js';

const WORLD = 156;
const HALF = WORLD / 2;
const CELL = 1.5;

const _raycaster = new THREE.Raycaster();
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();

function pathDistance(x, z) {
  const segs = [
    [[0, 15], [0, 2]],
    [[0, 2], [10, -8]],
    [[10, -8], [22, -15]],
    [[0, 2], [-13, -4]],
    [[-13, -4], [-23, -15]],
    [[0, 2], [4, -20]],
    [[4, -20], [-2, -36]],
  ];
  let d = Infinity;
  for (const [[ax, az], [bx, bz]] of segs) {
    const abx = bx - ax, abz = bz - az;
    const t = clamp(((x - ax) * abx + (z - az) * abz) / (abx * abx + abz * abz), 0, 1);
    d = Math.min(d, Math.hypot(x - (ax + abx * t), z - (az + abz * t)));
  }
  return d;
}

export class World {
  constructor(scene, game) {
    this.scene = scene;
    this.game = game;
    this.size = WORLD;
    this.craters = [];
    this.colliders = [];
    this.colliderMeshes = [];
    this.trees = [];
    this.vehicles = [];
    this.pickups = [];
    this.terrainCells = [];
    this.cellMap = new Map();
    this.buildings = [];
    this.ray = new THREE.Raycaster();
    this.ray.far = 300;
    this.safeZone = { x: 0, z: 13, r: 7 };
    this.rng = new SeededRandom(7331);
    this.time = 0;
    this.sky = null;
    this.sunLight = null;
    this.initSky();
    this.initTerrain();
    this.initScenery();
    this.initBuildings();
    this.initVehicles();
    this.initLoot();
    this.initExtraction();
  }

  /* ---------------- terrain ---------------- */
  baseHeight(x, z) {
    let h = 0.35;
    h += Math.sin(x * 0.052 + 1.4) * Math.cos(z * 0.047 - 0.6) * 1.15;
    h += Math.sin((x + z) * 0.031) * 0.62;
    h += Math.cos((x - z) * 0.071) * 0.28;
    const hill1 = Math.exp(-((x - 40) ** 2 + (z + 25) ** 2) / 460) * 5.2;
    const hill2 = Math.exp(-((x + 47) ** 2 + (z - 29) ** 2) / 620) * 4.0;
    const ridge = Math.exp(-((x - 55) ** 2) / 500) * Math.exp(-((z - 20) ** 2) / 1300) * 2.8;
    h += hill1 + hill2 + ridge;
    const pond = Math.exp(-((x + 32) ** 2 + (z - 26) ** 2) / 170);
    h -= pond * 3.2;
    const flat = smoothstep(5, 25, Math.hypot(x, z - 7));
    h = lerp(0.72, h, flat);
    return h;
  }

  heightAt(x, z) {
    let h = this.baseHeight(x, z);
    for (const c of this.craters) {
      const d = Math.hypot(x - c.x, z - c.z);
      if (d < c.r) {
        const k = 1 - d / c.r;
        h -= c.depth * Math.pow(k, 1.5);
      }
    }
    return Math.round(h * 5) / 5;
  }

  initSky() {
    const geo = new THREE.SphereGeometry(420, 32, 18);
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        top: { value: new THREE.Color(0x18292d) },
        mid: { value: new THREE.Color(0x526f70) },
        horizon: { value: new THREE.Color(0xc8b48e) },
        sunDir: { value: new THREE.Vector3(0.48, 0.63, 0.61).normalize() },
      },
      vertexShader: `varying vec3 vWorld; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vWorld = normalize(wp.xyz); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `varying vec3 vWorld; uniform vec3 top; uniform vec3 mid; uniform vec3 horizon; uniform vec3 sunDir;
        void main(){
          float h = clamp(vWorld.y, -0.15, 1.0);
          vec3 c = mix(horizon, mid, smoothstep(-0.03, 0.26, h));
          c = mix(c, top, smoothstep(0.2, 0.78, h));
          float sun = pow(max(dot(normalize(vWorld), sunDir), 0.0), 340.0);
          float halo = pow(max(dot(normalize(vWorld), sunDir), 0.0), 10.0);
          c += vec3(1.0,0.67,0.34) * sun * 1.5 + vec3(0.55,0.32,0.13) * halo * 0.22;
          c += vec3(0.04,0.015,0.0) * (1.0 - h);
          gl_FragColor = vec4(c,1.0);
        }`,
    });
    this.sky = new THREE.Mesh(geo, mat);
    this.sky.frustumCulled = false;
    this.scene.add(this.sky);

    const sun = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture('#ffcf8e'), color: 0xffd8a0, transparent: true,
      blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.78,
    }));
    sun.position.set(170, 185, 210);
    sun.scale.set(95, 95, 1);
    this.scene.add(sun);
    this.sunSprite = sun;

    const hemi = new THREE.HemisphereLight(0xb8cfca, 0x2e3122, 1.55);
    this.scene.add(hemi);
    const dir = new THREE.DirectionalLight(0xffd9ae, 3.05);
    dir.position.set(34, 58, 28);
    dir.castShadow = true;
    dir.shadow.mapSize.set(2048, 2048);
    dir.shadow.camera.left = -50;
    dir.shadow.camera.right = 50;
    dir.shadow.camera.top = 50;
    dir.shadow.camera.bottom = -50;
    dir.shadow.camera.near = 1;
    dir.shadow.camera.far = 160;
    dir.shadow.bias = -0.00025;
    dir.shadow.normalBias = 0.035;
    this.scene.add(dir);
    this.sunLight = dir;
    const fill = new THREE.DirectionalLight(0x6c8f9b, 0.48);
    fill.position.set(-40, 20, -25);
    this.scene.add(fill);

    this.scene.fog = new THREE.FogExp2(0x8e9a8c, 0.0075);

    const cloudTex = smokeTexture();
    this.clouds = new THREE.Group();
    for (let i = 0; i < 18; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({
        map: cloudTex, transparent: true, opacity: rand(0.05, 0.14), depthWrite: false,
        color: new THREE.Color(0xcfcbb8), blending: THREE.NormalBlending,
      }));
      const a = rand(0, Math.PI * 2), r = rand(55, 190);
      s.position.set(Math.cos(a) * r, rand(35, 65), Math.sin(a) * r);
      s.scale.set(rand(30, 65), rand(8, 18), 1);
      s.userData.speed = rand(0.08, 0.28);
      this.clouds.add(s);
    }
    this.scene.add(this.clouds);

    // distant mountain silhouettes
    const mtnMat = new THREE.MeshStandardMaterial({ color: 0x44564c, roughness: 1, flatShading: true });
    const mtnMat2 = new THREE.MeshStandardMaterial({ color: 0x394b43, roughness: 1, flatShading: true });
    for (let i = 0; i < 17; i++) {
      const a = (i / 17) * Math.PI * 2 + rand(-0.1, 0.1);
      const r = rand(115, 175);
      const h = rand(14, 34);
      const geo = new THREE.ConeGeometry(rand(14, 34), h, rand(5, 8), 1);
      const m = new THREE.Mesh(geo, i % 2 ? mtnMat : mtnMat2);
      m.position.set(Math.cos(a) * r, h * 0.42 - 1, Math.sin(a) * r);
      m.rotation.y = rand(0, Math.PI);
      this.scene.add(m);
    }
  }

  initTerrain() {
    const n = Math.floor(WORLD / CELL);
    const cells = [];
    const geometry = new THREE.BoxGeometry(CELL * 1.02, 1.8, CELL * 1.02);
    const material = new THREE.MeshStandardMaterial({ roughness: 0.98, metalness: 0 });
    this.terrainMesh = new THREE.InstancedMesh(geometry, material, n * n);
    this.terrainMesh.receiveShadow = true;
    this.terrainMesh.castShadow = false;
    this.terrainMesh.frustumCulled = false;
    const m = new THREE.Matrix4();
    const c = new THREE.Color();
    let idx = 0;
    for (let ix = 0; ix < n; ix++) {
      for (let iz = 0; iz < n; iz++) {
        const x = (ix - n / 2 + 0.5) * CELL;
        const z = (iz - n / 2 + 0.5) * CELL;
        const h = this.heightAt(x, z);
        const dPath = pathDistance(x, z);
        const dPond = Math.hypot(x + 32, z - 26);
        const slope = Math.abs(this.baseHeight(x + 1, z) - this.baseHeight(x - 1, z)) + Math.abs(this.baseHeight(x, z + 1) - this.baseHeight(x, z - 1));
        let col;
        if (dPond < 11.8) col = new THREE.Color(0x554f35);
        else if (dPath < 1.7) col = new THREE.Color(0x7b6344);
        else if (dPath < 2.7) col = new THREE.Color(0x6a603e);
        else if (slope > 0.65) col = new THREE.Color(0x5b6143);
        else col = new THREE.Color(0x536a39);
        const hsl = {};
        col.getHSL(hsl);
        col.setHSL(hsl.h + rand(-0.015, 0.015), hsl.s + rand(-0.05, 0.05), hsl.l + rand(-0.055, 0.065));
        if (dPond < 9.8) col.multiplyScalar(0.68);
        c.copy(col);
        m.makeTranslation(x, h - 0.9, z);
        this.terrainMesh.setMatrixAt(idx, m);
        this.terrainMesh.setColorAt(idx, c);
        const cell = { x, z, h, idx, hidden: false, baseColor: c.clone() };
        cells.push(cell);
        this.cellMap.set(`${ix},${iz}`, cell);
        idx++;
      }
    }
    this.terrainCells = cells;
    this.terrainMesh.count = idx;
    this.terrainMesh.instanceMatrix.needsUpdate = true;
    this.terrainMesh.instanceColor.needsUpdate = true;
    this.scene.add(this.terrainMesh);

    // pond
    const pondY = this.baseHeight(-32, 26) + 0.35;
    this.waterY = pondY;
    const water = new THREE.Mesh(
      new THREE.CircleGeometry(13, 64),
      new THREE.MeshPhysicalMaterial({
        color: 0x335b58, roughness: 0.2, metalness: 0.08, transparent: true, opacity: 0.72,
        transmission: 0.1, clearcoat: 0.8, clearcoatRoughness: 0.15, side: THREE.DoubleSide,
      })
    );
    water.rotation.x = -Math.PI / 2;
    water.position.set(-32, pondY, 26);
    water.receiveShadow = true;
    this.scene.add(water);
    this.water = water;
    const waterGlow = new THREE.Mesh(new THREE.CircleGeometry(13.1, 64), new THREE.MeshBasicMaterial({
      color: 0x8fc4b8, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    }));
    waterGlow.rotation.x = -Math.PI / 2;
    waterGlow.position.set(-32, pondY + 0.02, 26);
    this.scene.add(waterGlow);

    // grass tufts
    const grassGeo = new THREE.BoxGeometry(0.055, 0.34, 0.055);
    grassGeo.translate(0, 0.17, 0);
    const grassMat = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
    const grassCount = 2600;
    this.grass = new THREE.InstancedMesh(grassGeo, grassMat, grassCount);
    this.grass.frustumCulled = false;
    const gm = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    const p = new THREE.Vector3();
    let gi = 0;
    for (let i = 0; i < grassCount * 2 && gi < grassCount; i++) {
      const x = rand(-HALF + 4, HALF - 4);
      const z = rand(-HALF + 4, HALF - 4);
      if (Math.hypot(x, z - 8) < 9) continue;
      if (pathDistance(x, z) < 2.2) continue;
      if (Math.hypot(x + 32, z - 26) < 12) continue;
      const h = this.heightAt(x, z);
      p.set(x + rand(-0.35, 0.35), h, z + rand(-0.35, 0.35));
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rand(0, Math.PI));
      s.set(rand(0.7, 1.3), rand(0.7, 1.8), rand(0.7, 1.3));
      gm.compose(p, q, s);
      this.grass.setMatrixAt(gi, gm);
      const gc = new THREE.Color().setHSL(rand(0.17, 0.26), rand(0.25, 0.45), rand(0.25, 0.42));
      this.grass.setColorAt(gi, gc);
      gi++;
    }
    this.grass.count = gi;
    this.grass.instanceMatrix.needsUpdate = true;
    this.grass.instanceColor.needsUpdate = true;
    this.scene.add(this.grass);
  }

  initScenery() {
    const treePositions = [];
    for (let i = 0; i < 34; i++) {
      let x, z, ok = false;
      for (let tries = 0; tries < 30 && !ok; tries++) {
        x = rand(-HALF + 8, HALF - 8);
        z = rand(-HALF + 8, HALF - 8);
        ok = Math.hypot(x, z - 8) > 17 && pathDistance(x, z) > 3.2 &&
          Math.hypot(x + 32, z - 26) > 14 &&
          !treePositions.some((t) => Math.hypot(t[0] - x, t[1] - z) < 4.5);
      }
      if (ok) treePositions.push([x, z]);
    }
    this.treePositions = treePositions;

    const trunkCells = [];
    const leafCells = [];
    for (const [x, z] of treePositions) {
      const h = this.heightAt(x, z);
      const height = rand(3.4, 6.8);
      const radius = rand(0.34, 0.62);
      const tree = { x, z, h, height, trunk: [], leaves: [], alive: true, collider: null };
      const trunkN = Math.ceil(height / 0.48);
      for (let i = 0; i < trunkN; i++) {
        const cell = { x: x + rand(-0.05, 0.05), y: h + i * 0.47, z: z + rand(-0.05, 0.05), sx: radius * 2, sy: 0.5, sz: radius * 2, color: new THREE.Color(0x5a412b).offsetHSL(0, 0, rand(-0.05, 0.06)), hidden: false, idx: trunkCells.length };
        trunkCells.push(cell);
        tree.trunk.push(cell.idx);
      }
      const crownY = h + height * 0.7;
      const crownR = rand(1.7, 2.8);
      const blobs = 18 + Math.floor(rand(0, 16));
      for (let i = 0; i < blobs; i++) {
        const a = rand(0, Math.PI * 2), r = rand(0, crownR);
        const yy = crownY + rand(-1.2, 1.8) * (1 - r / (crownR + 0.1));
        const size = rand(0.7, 1.2);
        const cell = {
          x: x + Math.cos(a) * r, y: yy, z: z + Math.sin(a) * r,
          sx: size, sy: rand(0.6, 1.0), sz: size,
          color: new THREE.Color().setHSL(rand(0.22, 0.33), rand(0.3, 0.48), rand(0.16, 0.3)),
          hidden: false, idx: leafCells.length,
        };
        leafCells.push(cell);
        tree.leaves.push(cell.idx);
      }
      this.trees.push(tree);
    }

    const buildInstanced = (cells, material, cast) => {
      const geo = new THREE.BoxGeometry(1, 1, 1);
      const mesh = new THREE.InstancedMesh(geo, material, cells.length);
      mesh.castShadow = cast;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      const m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
      cells.forEach((c, i) => {
        p.set(c.x, c.y, c.z); s.set(c.sx, c.sy, c.sz); m.compose(p, q, s);
        mesh.setMatrixAt(i, m); mesh.setColorAt(i, c.color);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor.needsUpdate = true;
      this.scene.add(mesh);
      return { mesh, cells };
    };
    this.trunkData = buildInstanced(trunkCells, new THREE.MeshStandardMaterial({ roughness: 0.95 }), true);
    this.leafData = buildInstanced(leafCells, new THREE.MeshStandardMaterial({ roughness: 0.92 }), true);

    // tree collision trunks
    for (const tree of this.trees) {
      const box = new THREE.Box3(new THREE.Vector3(tree.x - 0.42, tree.h, tree.z - 0.42), new THREE.Vector3(tree.x + 0.42, tree.h + tree.height, tree.z + 0.42));
      tree.collider = box;
      this.addCollider(box, 'wood');
    }

    // rocks
    const rockCells = [];
    for (let i = 0; i < 70; i++) {
      let x = rand(-HALF + 6, HALF - 6), z = rand(-HALF + 6, HALF - 6);
      if (Math.hypot(x, z - 8) < 12 || Math.hypot(x + 32, z - 26) < 13) continue;
      const h = this.heightAt(x, z);
      const n = 2 + Math.floor(rand(0, 5));
      for (let j = 0; j < n; j++) {
        rockCells.push({
          x: x + rand(-0.45, 0.45), y: h + rand(0.02, 0.22), z: z + rand(-0.45, 0.45),
          sx: rand(0.25, 0.8), sy: rand(0.2, 0.55), sz: rand(0.25, 0.75),
          color: new THREE.Color().setHSL(rand(0.12, 0.18), rand(0.03, 0.12), rand(0.2, 0.36)),
          hidden: false, idx: 0,
        });
      }
    }
    const rockGeo = new THREE.BoxGeometry(1, 1, 1);
    const rockMesh = new THREE.InstancedMesh(rockGeo, new THREE.MeshStandardMaterial({ roughness: 1 }), rockCells.length);
    rockMesh.castShadow = true; rockMesh.receiveShadow = true;
    const m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
    rockCells.forEach((c, i) => {
      c.idx = i;
      p.set(c.x, c.y, c.z); s.set(c.sx, c.sy, c.sz); m.compose(p, q, s);
      rockMesh.setMatrixAt(i, m); rockMesh.setColorAt(i, c.color);
    });
    rockMesh.instanceMatrix.needsUpdate = true; rockMesh.instanceColor.needsUpdate = true;
    this.scene.add(rockMesh);
    this.rockData = { mesh: rockMesh, cells: rockCells };

    // sandbags around spawn
    const sandCells = [];
    for (let s = 0; s < 3; s++) {
      const a = -0.5 + s * 0.9;
      for (let i = 0; i < 7; i++) {
        const x = Math.cos(a) * (8 + (i % 2) * 0.2) + (i - 3) * 0.55;
        const z = 9 + Math.sin(a) * 8 + (i % 2) * 0.18;
        const h = this.heightAt(x, z);
        for (let j = 0; j < 2 + (i % 2); j++) {
          sandCells.push({ x, y: h + 0.17 + j * 0.32, z, sx: 0.52, sy: 0.28, sz: 0.4, color: new THREE.Color().setHSL(0.12, 0.18, rand(0.3, 0.4)) });
        }
      }
    }
    const sandMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 1 }), sandCells.length);
    sandMesh.castShadow = true; sandMesh.receiveShadow = true;
    sandCells.forEach((c, i) => {
      p.set(c.x, c.y, c.z); s.set(c.sx, c.sy, c.sz); m.compose(p, q, s);
      sandMesh.setMatrixAt(i, m); sandMesh.setColorAt(i, c.color);
    });
    sandMesh.instanceMatrix.needsUpdate = true; sandMesh.instanceColor.needsUpdate = true;
    this.scene.add(sandMesh);
  }

  initBuildings() {
    const configs = [
      { x: 19, z: -17, w: 12, d: 9, h: 5.4, seed: 3, label: 'FARMHOUSE RUIN' },
      { x: -20, z: -14, w: 9, d: 8, h: 4.2, seed: 8, label: 'DEPOT RUIN' },
      { x: -3, z: -38, w: 15, d: 10, h: 7.2, seed: 12, label: 'CHAPEL RUIN' },
    ];
    for (const cfg of configs) this.buildRuin(cfg);
  }

  buildRuin(cfg) {
    const r = new SeededRandom(cfg.seed * 991);
    const block = 0.72;
    const baseY = this.heightAt(cfg.x, cfg.z);
    const cells = [];
    const stoneCols = [0x6d6b5d, 0x777362, 0x5e5d50, 0x817c68, 0x55584b];
    const add = (x, y, z, color, sx = block, sy = block, sz = block) => {
      cells.push({ x, y, z, sx: sx * 0.96, sy: sy * 0.96, sz: sz * 0.96, color: varyColor(color, 0.08) });
    };
    const wallCells = (axis, fixed, start, end, height, holes, side) => {
      for (let u = start; u < end; u += block) {
        for (let y = 0; y < height; y += block) {
          const bx = axis === 'x' ? u : fixed;
          const bz = axis === 'x' ? fixed : u;
          let skip = false;
          for (const hole of holes) {
            if (u > hole.a && u < hole.b && y > hole.c && y < hole.d) skip = true;
          }
          if (y > height - block * 1.4 && r.chance(0.35)) skip = true;
          if (r.chance(0.018)) skip = true;
          if (!skip) {
            const col = r.pick(stoneCols);
            const jitter = r.chance(0.12) ? r.range(-0.1, 0.1) : 0;
            add(bx + (axis === 'z' ? jitter : 0), baseY + y + block / 2, bz + (axis === 'x' ? jitter : 0), col);
          }
        }
      }
    };
    const w2 = cfg.w / 2, d2 = cfg.d / 2;
    const door = { a: -1.2, b: 1.2, c: 0, d: 2.5 };
    const win1 = { a: -w2 * 0.7, b: -w2 * 0.35, c: 1.5, d: 3.0 };
    const win2 = { a: w2 * 0.3, b: w2 * 0.65, c: 1.4, d: 2.9 };
    wallCells('x', cfg.z + d2, cfg.x - w2, cfg.x + w2, cfg.h, [door, win1, win2], 'front');
    wallCells('x', cfg.z - d2, cfg.x - w2, cfg.x + w2, cfg.h * 0.88, [{ a: cfg.x - 2.4, b: cfg.x + 3.4, c: 0, d: 3.1 }], 'back');
    wallCells('z', cfg.x - w2, cfg.z - d2, cfg.z + d2, cfg.h, [{ a: cfg.z - 1.8, b: cfg.z + 1.0, c: 1.6, d: 3.4 }], 'left');
    wallCells('z', cfg.x + w2, cfg.z - d2, cfg.z + d2, cfg.h * 0.94, [{ a: cfg.z + 0.3, b: cfg.z + 2.6, c: 1.2, d: 3.1 }], 'right');

    // partial roof beams / collapsed floor
    for (let i = 0; i < 18; i++) {
      const x = cfg.x + r.range(-w2, w2), z = cfg.z + r.range(-d2, d2);
      if (r.chance(0.7)) add(x, baseY + cfg.h + r.range(-0.3, 0.4), z, r.pick([0x4c3e2e, 0x3d3428, 0x61503b]), r.range(0.8, 2.6), r.range(0.12, 0.22), r.range(0.16, 0.28));
    }
    // rubble piles
    for (let i = 0; i < 55; i++) {
      const x = cfg.x + r.range(-w2 - 1.5, w2 + 1.5), z = cfg.z + r.range(-d2 - 1.5, d2 + 1.5);
      const h = this.heightAt(x, z);
      add(x, h + r.range(0.05, 0.28), z, r.pick(stoneCols), r.range(0.22, 0.7), r.range(0.15, 0.5), r.range(0.22, 0.7));
    }

    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.96 }), cells.length);
    mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false;
    const m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
    cells.forEach((c, i) => {
      c.idx = i; c.hidden = false;
      p.set(c.x, c.y, c.z); s.set(c.sx, c.sy, c.sz); m.compose(p, q, s);
      mesh.setMatrixAt(i, m); mesh.setColorAt(i, c.color);
    });
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true;
    this.scene.add(mesh);
    const building = { ...cfg, cells, mesh, colliders: [], baseY };

    // simple colliders with door and breach openings
    const addWallBox = (cx, cz, sx, sz) => {
      const box = new THREE.Box3(
        new THREE.Vector3(cx - sx / 2, baseY, cz - sz / 2),
        new THREE.Vector3(cx + sx / 2, baseY + cfg.h, cz + sz / 2)
      );
      building.colliders.push(box);
      this.addCollider(box, 'stone');
    };
    addWallBox(cfg.x - w2 * 0.38, cfg.z + d2, w2 * 0.76, 0.75);
    addWallBox(cfg.x + w2 * 0.38, cfg.z + d2, w2 * 0.76, 0.75);
    addWallBox(cfg.x, cfg.z - d2, cfg.w * 0.72, 0.75);
    addWallBox(cfg.x - w2, cfg.z, 0.75, cfg.d);
    addWallBox(cfg.x + w2, cfg.z, 0.75, cfg.d);
    this.buildings.push(building);

    // interior props
    const crateCount = 2 + Math.floor(r.range(0, 2));
    for (let i = 0; i < crateCount; i++) {
      const x = cfg.x + r.range(-w2 * 0.55, w2 * 0.55);
      const z = cfg.z + r.range(-d2 * 0.55, d2 * 0.55);
      this.addCrate(x, this.heightAt(x, z), z, r.chance(0.45));
    }
    // signage / burnt marks
    const scorch = new THREE.Mesh(new THREE.CircleGeometry(r.range(1.5, 3.2), 20), new THREE.MeshBasicMaterial({
      color: 0x16130e, transparent: true, opacity: 0.6, depthWrite: false,
    }));
    scorch.rotation.x = -Math.PI / 2;
    scorch.position.set(cfg.x + r.range(-w2, w2), baseY + 0.02, cfg.z + r.range(-d2, d2));
    scorch.scale.y = 0.65;
    this.scene.add(scorch);
  }

  addCrate(x, y, z, loot) {
    const g = new THREE.Group();
    const crate = makeBox(0.78, 0.55, 0.55, 0x5e4a2d, { roughness: 0.95 });
    crate.position.y = 0.28;
    g.add(crate);
    const lid = makeBox(0.82, 0.08, 0.6, 0x78613b);
    lid.position.y = 0.58;
    g.add(lid);
    const band = makeBox(0.84, 0.07, 0.61, 0x2b2a22);
    band.position.y = 0.37;
    g.add(band);
    g.position.set(x, y, z);
    g.rotation.y = rand(0, Math.PI);
    this.scene.add(g);
    if (loot) this.game.queueLootAt?.(x, y + 0.5, z);
    return g;
  }

  initVehicles() {
    this.addVehicle(10, 5, 0.4, 0x3e4c37, 'truck');
    this.addVehicle(-10, 1, -1.1, 0x6b4031, 'car');
    this.addVehicle(24, -11, 2.1, 0x494b42, 'car');
  }

  addVehicle(x, z, rot, color, kind) {
    const g = new THREE.Group();
    const y = this.heightAt(x, z);
    const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.24, 8);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x171916, roughness: 0.95 });
    const addWheel = (wx, wz) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(wx, 0.36, wz);
      w.castShadow = true;
      g.add(w);
    };
    const bodyCol = new THREE.Color(color);
    if (kind === 'truck') {
      const chassis = makeBox(2.05, 0.5, 4.4, color);
      chassis.position.y = 0.66;
      g.add(chassis);
      const cab = makeBox(1.9, 1.25, 1.55, color);
      cab.position.set(0, 1.42, 1.2);
      g.add(cab);
      const hood = makeBox(1.78, 0.5, 1.1, bodyCol.clone().offsetHSL(0, 0, -0.04));
      hood.position.set(0, 1.04, 2.3);
      g.add(hood);
      const bed = makeBox(1.92, 0.65, 2.25, 0x4f513f);
      bed.position.set(0, 1.1, -0.85);
      g.add(bed);
      const tarp = makeBox(1.85, 0.14, 2.2, 0x30362b);
      tarp.position.set(0, 1.74, -0.85);
      g.add(tarp);
      addWheel(-0.9, 1.45); addWheel(0.9, 1.45); addWheel(-0.9, -1.45); addWheel(0.9, -1.45);
      const box = new THREE.Box3(new THREE.Vector3(x - 1.3, y, z - 2.6), new THREE.Vector3(x + 1.3, y + 2.1, z + 2.6));
      this.addCollider(box, 'metal');
      this.vehicles.push({ group: g, box, kind });
    } else {
      const base = makeBox(1.72, 0.52, 3.5, color);
      base.position.y = 0.62;
      g.add(base);
      const cabin = makeBox(1.5, 0.62, 1.75, bodyCol.clone().offsetHSL(0, 0, -0.03));
      cabin.position.set(0, 1.12, -0.15);
      g.add(cabin);
      const roof = makeBox(1.42, 0.16, 1.55, bodyCol.clone().offsetHSL(0, 0, 0.06));
      roof.position.set(0, 1.45, -0.2);
      g.add(roof);
      const glass = makeBox(1.38, 0.42, 0.08, 0x263634, { metalness: 0.3, roughness: 0.2 });
      glass.position.set(0, 1.16, 0.73);
      g.add(glass);
      addWheel(-0.82, 1.15); addWheel(0.82, 1.15); addWheel(-0.82, -1.15); addWheel(0.82, -1.15);
      const box = new THREE.Box3(new THREE.Vector3(x - 1.05, y, z - 2.0), new THREE.Vector3(x + 1.05, y + 1.6, z + 2.0));
      this.addCollider(box, 'metal');
      this.vehicles.push({ group: g, box, kind });
    }
    g.position.set(x, y, z);
    g.rotation.y = rot;
    this.scene.add(g);
  }

  addCollider(box, kind = 'stone') {
    this.colliders.push({ box, kind });
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const geo = new THREE.BoxGeometry(size.x, size.y, size.z);
    const mat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(center);
    mesh.userData.worldKind = kind;
    this.scene.add(mesh);
    this.colliderMeshes.push(mesh);
    return mesh;
  }

  initLoot() {
    // Loot placed deliberately near spawn and inside ruins.
    this.addPickup('rifle', 4.4, 0.6, 6.8, 'WEAPON');
    this.addPickup('ammo_rifle', -3.2, 0.4, 7.2, 'AMMO');
    this.addPickup('shotgun', -20, 0.4, -13, 'WEAPON');
    this.addPickup('ammo_shotgun', -18.8, 0.4, -15.2, 'AMMO');
    this.addPickup('sniper', 19, 0.4, -17.5, 'WEAPON');
    this.addPickup('ammo_sniper', 21, 0.4, -16, 'AMMO');
    this.addPickup('smg', -3.2, 0.4, -36.5, 'WEAPON');
    this.addPickup('grenade', 2.5, 0.4, 5.8, 'FRAG');
    this.addPickup('grenade', 12.4, 0.4, 3.2, 'FRAG');
    this.addPickup('medkit', -6, 0.4, 2, 'MED');
    this.addPickup('rocket', 10, 0.4, 2.5, 'HEAVY');
  }

  addPickup(type, x, y, z, label) {
    const group = new THREE.Group();
    const baseY = this.heightAt(x, z) + 0.6;
    const color = type.includes('ammo') ? 0xd0a552 : type === 'medkit' ? 0xd7ded0 : type === 'grenade' ? 0x9b8d64 : 0x8d9a8a;
    const core = makeBox(type.includes('ammo') ? 0.36 : 0.5, type.includes('ammo') ? 0.26 : 0.18, type.includes('ammo') ? 0.24 : 0.75, color, { roughness: 0.55, metalness: 0.28 });
    if (type === 'grenade') { core.geometry.dispose(); core.geometry = new THREE.SphereGeometry(0.16, 8, 6); core.position.y = 0.1; }
    group.add(core);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.018, 6, 24), new THREE.MeshBasicMaterial({ color: 0xd9b66b, transparent: true, opacity: 0.72 }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.26;
    group.add(ring);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture(type.includes('ammo') ? '#f2c167' : '#ff845e'), color: 0xffffff,
      transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    glow.scale.set(1.5, 1.5, 1);
    group.add(glow);
    group.position.set(x, baseY, z);
    group.userData = { type, label, baseY, phase: rand(0, 10), group };
    this.scene.add(group);
    this.pickups.push(group);
    return group;
  }

  initExtraction() {
    const g = new THREE.Group();
    const y = this.heightAt(-2, 15);
    g.position.set(-2, y, 15);
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.6, 3.0, 40), new THREE.MeshBasicMaterial({ color: 0x7ed6c2, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 0.05, 0);
    g.add(ring);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const post = makeBox(0.08, 0.55, 0.08, 0x7ed6c2, { roughness: 0.3 });
      post.material.emissive = new THREE.Color(0x2a6c5f);
      post.position.set(Math.cos(a) * 2.8, 0.27, Math.sin(a) * 2.8);
      g.add(post);
    }
    this.scene.add(g);
    this.extraction = g;
    this.extractionRing = ring;
  }

  addBloodDecal(x, z, size, color = 0x4a0708) {
    // handled by effects; kept as world hook for lore markers
  }

  scatterLootAt(x, z) {
    if (chance(0.35)) {
      const type = choice(['ammo_rifle', 'ammo_shotgun', 'grenade', 'medkit']);
      const y = this.heightAt(x, z);
      this.addPickup(type, x + rand(-0.5, 0.5), y, z + rand(-0.5, 0.5), type.includes('ammo') ? 'AMMO' : 'SUPPLY');
    }
  }

  /* ---------------- destruction ---------------- */
  destroyAt(x, z, radius, depth = 0.55) {
    const cr = { x, z, r: radius, depth };
    this.craters.push(cr);
    const radiusSq = radius * radius;
    for (const cell of this.terrainCells) {
      if (cell.hidden) continue;
      const d = Math.hypot(cell.x - x, cell.z - z);
      if (d < radius) {
        cell.hidden = true;
        const m = new THREE.Matrix4().makeScale(0, 0, 0);
        this.terrainMesh.setMatrixAt(cell.idx, m);
      }
    }
    this.terrainMesh.instanceMatrix.needsUpdate = true;
    // dark crater floor
    const h = this.heightAt(x, z);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.96, 22), new THREE.MeshStandardMaterial({
      color: 0x1c1812, roughness: 1, transparent: true, opacity: 0.92, polygonOffset: true, polygonOffsetFactor: -1,
    }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(x, h + 0.025, z);
    floor.scale.y = rand(0.7, 1.0);
    this.scene.add(floor);
    // rim chunks
    for (let i = 0; i < 10; i++) {
      const a = rand(0, Math.PI * 2);
      const rr = radius * rand(0.7, 1.05);
      const bx = x + Math.cos(a) * rr, bz = z + Math.sin(a) * rr;
      const ch = this.heightAt(bx, bz);
      const chunk = makeBox(rand(0.15, 0.45), rand(0.12, 0.34), rand(0.15, 0.45), 0x39372c, { castShadow: false });
      chunk.position.set(bx, ch + 0.1, bz);
      chunk.rotation.set(rand(0, 2), rand(0, 3), rand(0, 2));
      this.scene.add(chunk);
    }
    // hide nearby foliage and ruin blocks
    for (const tree of this.trees) {
      if (!tree.alive) continue;
      if (Math.hypot(tree.x - x, tree.z - z) < radius + 2.2) {
        this.destroyTree(tree);
      }
    }
    for (const b of this.buildings) {
      let changed = false;
      for (const cell of b.cells) {
        if (cell.hidden) continue;
        if (Math.hypot(cell.x - x, cell.z - z) < radius * 0.8 && cell.y - b.baseY < radius) {
          cell.hidden = true;
          const m = new THREE.Matrix4().makeScale(0, 0, 0);
          b.mesh.setMatrixAt(cell.idx, m);
          changed = true;
        }
      }
      if (changed) b.mesh.instanceMatrix.needsUpdate = true;
    }
    for (const rock of this.rockData.cells) {
      if (!rock.hidden && Math.hypot(rock.x - x, rock.z - z) < radius * 0.8) {
        rock.hidden = true;
        const m = new THREE.Matrix4().makeScale(0, 0, 0);
        this.rockData.mesh.setMatrixAt(rock.idx, m);
        this.rockData.mesh.instanceMatrix.needsUpdate = true;
      }
    }
  }

  destroyTree(tree) {
    if (!tree.alive) return;
    tree.alive = false;
    const m = new THREE.Matrix4().makeScale(0, 0, 0);
    for (const i of tree.trunk) this.trunkData.mesh.setMatrixAt(i, m);
    for (const i of tree.leaves) this.leafData.mesh.setMatrixAt(i, m);
    this.trunkData.mesh.instanceMatrix.needsUpdate = true;
    this.leafData.mesh.instanceMatrix.needsUpdate = true;
    if (tree.collider) {
      const idx = this.colliders.findIndex((c) => c.box === tree.collider);
      if (idx >= 0) this.colliders.splice(idx, 1);
      const mesh = this.colliderMeshes.find((m) => {
        const c = m.position;
        return Math.abs(c.x - tree.x) < 0.6 && Math.abs(c.z - tree.z) < 0.6 && c.y > tree.h + 0.5;
      });
      if (mesh) {
        mesh.parent?.remove(mesh);
        const mi = this.colliderMeshes.indexOf(mesh);
        if (mi >= 0) this.colliderMeshes.splice(mi, 1);
      }
    }
  }

  /* ---------------- queries ---------------- */
  raycast(origin, dir, far = 200, includeTerrain = true) {
    _raycaster.set(origin, dir);
    _raycaster.far = far;
    let best = null;
    const hits = _raycaster.intersectObjects(this.colliderMeshes, false);
    if (hits.length) {
      const hit = hits[0];
      best = {
        distance: hit.distance, point: hit.point.clone(),
        normal: hit.face?.normal?.clone().transformDirection(hit.object.matrixWorld) || dir.clone().negate(),
        kind: hit.object.userData.worldKind || 'world', object: hit.object,
      };
    }
    if (includeTerrain) {
      const t = this.rayTerrain(origin, dir, Math.min(far, best?.distance ?? far));
      if (t && (!best || t.distance < best.distance)) best = t;
    }
    return best;
  }

  rayTerrain(origin, dir, far) {
    let t = 0.2;
    let prev = null;
    const max = Math.min(far, 220);
    while (t < max) {
      const p = _v1.copy(origin).addScaledVector(dir, t);
      const h = this.heightAt(p.x, p.z);
      if (p.y <= h + 0.02) {
        if (!prev) prev = { t: Math.max(0, t - 0.25), h };
        let lo = Math.max(0, t - 0.35), hi = t;
        for (let i = 0; i < 8; i++) {
          const mid = (lo + hi) / 2;
          const q = _v2.copy(origin).addScaledVector(dir, mid);
          if (q.y <= this.heightAt(q.x, q.z)) hi = mid; else lo = mid;
        }
        const dist = (lo + hi) / 2;
        const point = origin.clone().addScaledVector(dir, dist);
        const eps = 0.3;
        const nx = this.heightAt(point.x - eps, point.z) - this.heightAt(point.x + eps, point.z);
        const nz = this.heightAt(point.x, point.z - eps) - this.heightAt(point.x, point.z + eps);
        const normal = new THREE.Vector3(nx, eps * 2, nz).normalize();
        return { distance: dist, point, normal, kind: 'ground', object: this.terrainMesh };
      }
      t += Math.max(0.2, t * 0.03);
    }
    return null;
  }

  resolveCollision(pos, radius, bodyHeight = 1.7) {
    let hit = false;
    for (const { box } of this.colliders) {
      if (pos.y + bodyHeight < box.min.y || pos.y > box.max.y) continue;
      const closestX = clamp(pos.x, box.min.x, box.max.x);
      const closestZ = clamp(pos.z, box.min.z, box.max.z);
      let dx = pos.x - closestX, dz = pos.z - closestZ;
      const d2 = dx * dx + dz * dz;
      if (d2 < radius * radius) {
        const d = Math.sqrt(d2);
        if (d < 0.0001) {
          const cx = (box.min.x + box.max.x) / 2, cz = (box.min.z + box.max.z) / 2;
          dx = pos.x - cx; dz = pos.z - cz;
          const len = Math.hypot(dx, dz) || 1;
          pos.x = (box.min.x + box.max.x) / 2 + (dx / len) * ((box.max.x - box.min.x) / 2 + radius);
          pos.z = (box.min.z + box.max.z) / 2 + (dz / len) * ((box.max.z - box.min.z) / 2 + radius);
        } else {
          const push = radius - d;
          pos.x += (dx / d) * push;
          pos.z += (dz / d) * push;
        }
        hit = true;
      }
    }
    return hit;
  }

  inWater(x, z) {
    return Math.hypot(x + 32, z - 26) < 12.5 && this.heightAt(x, z) < this.waterY + 0.1;
  }

  randomFieldPoint(minDistFromSpawn = 14, maxRadius = 68) {
    for (let i = 0; i < 50; i++) {
      const a = rand(0, Math.PI * 2), r = rand(minDistFromSpawn, maxRadius);
      const x = Math.cos(a) * r, z = Math.sin(a) * r + 5;
      if (pathDistance(x, z) < 2 || Math.hypot(x + 32, z - 26) < 14) continue;
      if (this.buildings.some((b) => Math.abs(x - b.x) < b.w / 2 + 1 && Math.abs(z - b.z) < b.d / 2 + 1)) continue;
      if (this.trees.some((t) => t.alive && Math.hypot(t.x - x, t.z - z) < 2)) continue;
      return new THREE.Vector3(x, this.heightAt(x, z), z);
    }
    return new THREE.Vector3(rand(-20, 20), 0, rand(-10, 20));
  }

  update(dt, time) {
    this.time += dt;
    if (this.water) {
      this.water.position.y = this.waterY + Math.sin(time * 0.7) * 0.02;
    }
    for (const p of this.pickups) {
      if (p.userData.collected) continue;
      p.rotation.y += dt * 0.85;
      p.position.y = p.userData.baseY + Math.sin(time * 1.8 + p.userData.phase) * 0.09;
    }
    for (const c of this.clouds.children) {
      c.position.x += dt * c.userData.speed;
      if (c.position.x > 210) c.position.x = -210;
    }
    if (this.extractionRing) this.extractionRing.material.opacity = 0.3 + Math.sin(time * 2) * 0.14;
  }
}
