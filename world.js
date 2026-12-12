"use strict";
// ======================================================================
//  Welt
// ======================================================================
const W = 64, H = 40, D = 64, WL = 3, CX = 32, CZ = 32, LH = 5, LAB_R = 4;
const LAKE_Y = 5, LAKE_R = 6, FLOOR_H = 5; // See (Wasseroberfläche, Radius), Höhe einer Labor-Etage
const B = { AIR:0, GRASS:1, DIRT:2, STONE:3, SAND:4, WATER:5, LOG:6, LEAVES:7, PLANKS:8, LABFLOOR:9, PLACED:10, STATION:11, DONE:12, CAULDRON:13, DECOR:15, ZUTAT:16 };
function zutCount(level){ return Math.max(4, 12 - level.tasks.length); } // Trankzutaten: zusammen mit den Aufgabenblöcken etwa 12 Stationen
let BDEF = {};
function setupBlockDefs(){
  BDEF = {};
  const d = (id, side, top = side, bottom = side) => BDEF[id] = { side, top, bottom };
  d(B.GRASS, T.grass_side, T.grass_top, T.dirt); d(B.DIRT, T.dirt); d(B.STONE, T.stone); d(B.SAND, T.sand);
  d(B.WATER, T.water); d(B.LOG, T.log_side, T.log_top, T.log_top); d(B.LEAVES, T.leaves); d(B.PLANKS, T.planks);
  d(B.LABFLOOR, T.dirt, T.labfloor, T.dirt);
  d(B.STATION, T.station); d(B.ZUTAT, T.zutat); d(B.DONE, T.station_done); d(B.CAULDRON, T.caul_side, T.caul_empty, T.caul_side);
}
let world = new Uint8Array(W * H * D);
const wi = (x, y, z) => x + W * (z + D * y);
function getB(x, y, z){ x = Math.floor(x); y = Math.floor(y); z = Math.floor(z); if (x < 0 || z < 0 || x >= W || z >= D || y < 0) return B.STONE; if (y >= H) return B.AIR; return world[wi(x, y, z)]; }
function setB(x, y, z, v){ if (x < 0 || z < 0 || x >= W || z >= D || y < 0 || y >= H) return; world[wi(x, y, z)] = v; }
const opaque = id => id !== B.AIR && id !== B.WATER && id !== B.LEAVES && id !== B.PLACED && id !== B.DECOR;
const solid = id => id !== B.AIR && id !== B.WATER;

let G = null; // aktueller Spielzustand
let worldMesh = null, waterMesh = null;

function genWorld(level, floors = []){
  world.fill(0);
  const rnd = mulberry(level.id * 977 + 13);
  // Wertrauschen
  const N = 14, grid = []; for (let i = 0; i < N * N; i++) grid.push(rnd());
  const vn = (x, z) => { const fx = x / W * (N - 1), fz = z / D * (N - 1); const ix = Math.min(N - 2, Math.floor(fx)), iz = Math.min(N - 2, Math.floor(fz)); const tx = fx - ix, tz = fz - iz;
    const s = t => t * t * (3 - 2 * t); const a = grid[iz * N + ix], b = grid[iz * N + ix + 1], c = grid[(iz + 1) * N + ix], d = grid[(iz + 1) * N + ix + 1];
    return (a + (b - a) * s(tx)) * (1 - s(tz)) + (c + (d - c) * s(tx)) * s(tz); };
  // See zum Tauchen (nicht im Norden, dort kommt der Gegner)
  const la = (rnd() - 0.5) * 2.6;
  const lx = CX + 0.5 + Math.sin(la) * 17, lz = CZ + 0.5 + Math.cos(la) * 17;
  const lakeD = (x, z) => Math.hypot(x + 0.5 - lx, z + 0.5 - lz);
  const hm = [];
  for (let z = 0; z < D; z++) for (let x = 0; x < W; x++){
    const r = Math.hypot(x - CX + 0.5, z - CZ + 0.5);
    let h = 4 + Math.floor(vn(x, z) * 4.2);
    if (r > 25) h -= Math.round((r - 25) * 0.9);
    if (Math.max(Math.abs(x - CX), Math.abs(z - CZ)) <= 7) h = LH;
    const dl = lakeD(x, z);
    if (dl < LAKE_R) h = 1 + Math.floor((dl / LAKE_R) ** 2 * 4.5);
    else if (dl < LAKE_R + 2.5) h = Math.max(h, LAKE_Y);
    hm[z * W + x] = Math.max(1, Math.min(14, h));
  }
  // Stationen: Aufgabenblöcke (Laborteile) und Trankzutaten, 3 Zutaten liegen unter Wasser
  const n = level.tasks.length, m = zutCount(level), uw = 3;
  const land = [];
  let minD = 6.5;
  for (let k = 0; k < 6000 && land.length < n + m - uw; k++){
    if (k % 1000 === 999) minD -= 0.7;
    const a = rnd() * Math.PI * 2, r = 10 + rnd() * 13;
    const x = Math.round(CX + Math.sin(a) * r), z = Math.round(CZ + Math.cos(a) * r);
    if (x < 3 || z < 3 || x >= W - 3 || z >= D - 3) continue;
    if (Math.max(Math.abs(x - CX), Math.abs(z - CZ)) <= 9) continue;
    if (Math.abs(x - CX) < 4 && z < CZ) continue; // Weg des Gegners frei lassen
    if (lakeD(x, z) < LAKE_R + 4) continue;
    if (land.some(s => Math.hypot(s.x - x, s.z - z) < minD)) continue;
    const h = Math.max(WL + 1, hm[z * W + x]);
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) hm[(z + dz) * W + x + dx] = h;
    land.push({ x, z, y: h + 1, done: false });
  }
  // Umgebung der Blöcke abflachen, damit kein Hügel sie verdeckt (Plattformen anderer Blöcke und das Seeufer bleiben)
  const keep = new Set(); land.forEach(s => { for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) keep.add((s.z + dz) * W + s.x + dx); });
  land.forEach(s => { for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++){
    const k = Math.max(Math.abs(dx), Math.abs(dz)), x = s.x + dx, z = s.z + dz, i = z * W + x;
    if (k < 2 || keep.has(i) || lakeD(x, z) < LAKE_R + 2.5 || x < 0 || z < 0 || x >= W || z >= D) continue;
    hm[i] = Math.min(hm[i], s.y - 1 + (k - 2)); } });
  const stations = [];
  land.forEach((s, i) => stations.push(i < n ? Object.assign(s, { kind: "main", task: i }) : Object.assign(s, { kind: "zutat", task: -1, zi: i - n, uw: false })));
  for (let i = 0; i < uw; i++){
    const a = la + 0.6 + i * 2.1, x = Math.floor(lx + Math.sin(a) * 2.6), z = Math.floor(lz + Math.cos(a) * 2.6);
    stations.push({ x, z, y: hm[z * W + x] + 1, kind: "zutat", task: -1, zi: i, uw: true, done: false });
  }
  for (let z = 0; z < D; z++) for (let x = 0; x < W; x++){
    const h = hm[z * W + x];
    for (let y = 0; y <= h; y++){
      let b = y < h - 2 ? B.STONE : y < h ? B.DIRT : B.GRASS;
      if (y === h && (h <= WL + (level.theme.sandy ? 2 : 1))) b = B.SAND;
      if (y < h && h <= WL + 1 && y >= h - 1) b = B.SAND;
      setB(x, y, z, b);
    }
    for (let y = h + 1; y <= WL; y++) setB(x, y, z, B.WATER);
    if (lakeD(x, z) < LAKE_R) for (let y = h + 1; y <= LAKE_Y; y++) setB(x, y, z, B.WATER);
  }
  // Labor
  for (let dz = -5; dz <= 5; dz++) for (let dx = -5; dx <= 5; dx++) setB(CX + dx, LH, CZ + dz, B.LABFLOOR);
  for (let i = -5; i <= 5; i++){
    setB(CX + i, LH + 1, CZ - 5, B.PLANKS); setB(CX - 5, LH + 1, CZ + i, B.PLANKS); setB(CX + 5, LH + 1, CZ + i, B.PLANKS);
    if (Math.abs(i) > 1) setB(CX + i, LH + 1, CZ + 5, B.PLANKS);
  }
  for (const [x, z] of [[-5,-5],[5,-5],[-5,5],[5,5],[-2,5],[2,5]]) setB(CX + x, LH + 2, CZ + z, B.LOG);
  setB(CX, LH + 1, CZ, B.CAULDRON);
  stations.forEach(s => setB(s.x, s.y, s.z, s.kind === "zutat" ? B.ZUTAT : B.STATION));
  // Labor-Etagen: für jedes geschaffte Level eine Etage mit den Geräten aus diesem Level, Wendeltreppe außen
  const ring = [];
  for (let z = CZ + 5; z >= CZ - 6; z--) ring.push([CX + 6, z]);
  for (let x = CX + 5; x >= CX - 6; x--) ring.push([x, CZ - 6]);
  for (let z = CZ - 5; z <= CZ + 6; z++) ring.push([CX - 6, z]);
  for (let x = CX - 5; x <= CX + 5; x++) ring.push([x, CZ + 6]);
  for (let i = 0; i < floors.length * FLOOR_H; i++){ const [x, z] = ring[i]; setB(x, LH + 1 + i, z, B.PLANKS); }
  const decor = [], doors = [];
  const SLOTS = [[-3,-3],[0,-3],[3,-3],[-3,0],[3,0],[-3,3],[0,3],[3,3],[-1,-1],[1,1]];
  floors.forEach((f, k0) => {
    const k = k0 + 1, fy = LH + FLOOR_H * k;
    for (let dz = -5; dz <= 5; dz++) for (let dx = -5; dx <= 5; dx++) setB(CX + dx, fy, CZ + dz, B.LABFLOOR);
    for (let i = -5; i <= 5; i++){ setB(CX + i, fy + 1, CZ - 5, B.PLANKS); setB(CX + i, fy + 1, CZ + 5, B.PLANKS); setB(CX - 5, fy + 1, CZ + i, B.PLANKS); setB(CX + 5, fy + 1, CZ + i, B.PLANKS); }
    for (const [x, z] of [[-5,-5],[5,-5],[-5,5],[5,5]]) for (let y = fy - FLOOR_H + 1; y < fy; y++) setB(CX + x, y, CZ + z, B.LOG);
    const [rx, rz] = ring[FLOOR_H * k - 1];
    doors.push([rx - (Math.abs(rx - CX) === 6 ? Math.sign(rx - CX) : 0), fy, rz - (Math.abs(rz - CZ) === 6 ? Math.sign(rz - CZ) : 0)]);
    // Geräte des Levels: wie damals aufgestellt, sonst ordentlich in Reihen
    const used = new Set(["0,0"]), items = [];
    (f.placed || []).forEach(o => { const key = o.dx + "," + o.dz; if (!used.has(key) && !items.some(q => q.task === o.task)){ used.add(key); items.push(o); } });
    f.tiles.forEach((tile, task) => {
      if (items.some(q => q.task === task)) return;
      const sl = SLOTS.find(([dx, dz]) => !used.has(dx + "," + dz)); if (!sl) return;
      used.add(sl[0] + "," + sl[1]);
      items.push({ task, dx: sl[0], dz: sl[1], rot: Math.abs(sl[0]) > Math.abs(sl[1]) ? (sl[0] > 0 ? 3 : 1) : (sl[1] > 0 ? 2 : 0) });
    });
    items.forEach(o => { const x = CX + o.dx, z = CZ + o.dz; decor.push({ tile: f.tiles[o.task], task: o.task, lv: f.id, x, z, rot: o.rot, y: fy + 1 }); setB(x, fy + 1, z, B.DECOR); setB(x, fy + 2, z, B.DECOR); });
    setB(CX, fy + 1, CZ, B.LOG); // Sockel mit dem Trank dieses Levels
    decor.push({ trophy: true, color: f.color, x: CX, z: CZ, y: fy + 1, lv: f.id });
  });
  doors.forEach(([x, y, z]) => { for (let dy = 1; dy <= 3; dy++) setB(x, y + dy, z, B.AIR); });
  // Bäume
  let trees = 0;
  for (let k = 0; k < 900 && trees < 30; k++){
    const x = 2 + Math.floor(rnd() * (W - 4)), z = 2 + Math.floor(rnd() * (D - 4));
    if (Math.max(Math.abs(x - CX), Math.abs(z - CZ)) < 11) continue;
    if (Math.abs(x - CX) < 5 && z < CZ) continue;
    if (lakeD(x, z) < LAKE_R + 3) continue;
    if (stations.some(s => Math.hypot(s.x - x, s.z - z) < 3.5)) continue;
    const h = hm[z * W + x]; if (getB(x, h, z) !== B.GRASS) continue;
    const th = 3 + Math.floor(rnd() * 2);
    for (let y = 1; y <= th; y++) setB(x, h + y, z, B.LOG);
    for (let dy = th - 1; dy <= th + 1; dy++) for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++){
      const rr = Math.abs(dx) + Math.abs(dz) + (dy > th ? 1 : 0); if (rr > 3 || (dx === 0 && dz === 0 && dy <= th)) continue;
      if (getB(x + dx, h + dy, z + dz) === B.AIR) setB(x + dx, h + dy, z + dz, B.LEAVES);
    }
    trees++;
  }
  // Wolken
  const clouds = []; for (let i = 0; i < 14; i++) clouds.push({ x: rnd() * 110 - 23, z: rnd() * 110 - 23, w: 4 + rnd() * 6, d: 3 + rnd() * 5 });
  return { stations, clouds, decor, lake: { x: lx, z: lz }, floors: floors.length };
}

function buildWorldMesh(){
  const a = [], w = [];
  for (let y = 0; y < H; y++) for (let z = 0; z < D; z++) for (let x = 0; x < W; x++){
    const id = world[wi(x, y, z)]; if (!id || id === B.PLACED || id === B.DECOR) continue;
    if (id === B.WATER){ if (getB(x, y + 1, z) !== B.WATER){ pushFace(w, FACES[2], x, y - 0.15, z, T.water); pushFace(w, FACES[3], x, y + 0.85, z, T.water); } continue; } // Unterseite: von unten (beim Tauchen) sichtbar
    const def = BDEF[id];
    const cauldronTop = id === B.CAULDRON ? (G && brewReady() ? T.caul_full : T.caul_empty) : null;
    FACES.forEach((f, i) => {
      const nb = getB(x + f.n[0], y + f.n[1], z + f.n[2]);
      if (opaque(nb)) return;
      if (id === B.LEAVES && nb === B.LEAVES) return;
      const t = i === 2 ? (cauldronTop ?? def.top) : i === 3 ? def.bottom : def.side;
      pushFace(a, f, x, y, z, t);
    });
  }
  freeMesh(worldMesh); freeMesh(waterMesh);
  worldMesh = makeMesh(new Float32Array(a)); waterMesh = makeMesh(new Float32Array(w));
}

// ======================================================================
//  Laborgeräte als 3D-Modelle (aus Quadern, auf Labortischen)
// ======================================================================
// Ein Quader: p = Mittelpunkt (x, y, z) relativ zur Zellmitte am Boden, s = Größe, c = Farbe oder f = Kachel der Vorderseite
const TABLE = [
  { p: [0, 0.84, 0], s: [0.96, 0.08, 0.96], c: "#d8c7a6" },
  { p: [-0.42, 0.4, -0.42], s: [0.07, 0.8, 0.07], c: "#6b5a48" }, { p: [0.42, 0.4, -0.42], s: [0.07, 0.8, 0.07], c: "#6b5a48" },
  { p: [-0.42, 0.4, 0.42], s: [0.07, 0.8, 0.07], c: "#6b5a48" }, { p: [0.42, 0.4, 0.42], s: [0.07, 0.8, 0.07], c: "#6b5a48" }
];
const MODELS = {
  bench: [...TABLE,
    { p: [0, 0.9, 0], s: [0.8, 0.04, 0.6], c: "#b7894f" },
    { p: [0.25, 0.99, -0.1], s: [0.2, 0.14, 0.24], c: "#5f6b75" }, { p: [0.25, 1.08, -0.1], s: [0.06, 0.04, 0.3], c: "#3d4650" },
    { p: [-0.2, 0.94, 0.12], s: [0.32, 0.04, 0.05], c: "#e0452b" }, { p: [-0.02, 0.94, 0.12], s: [0.08, 0.03, 0.03], c: "#b5b5b5" },
    { p: [-0.22, 0.95, -0.15], s: [0.18, 0.06, 0.12], c: "#ffd23a" }],
  screen: [...TABLE,
    { p: [0, 0.9, -0.05], s: [0.34, 0.03, 0.22], c: "#2b3138" }, { p: [0, 0.98, -0.08], s: [0.07, 0.16, 0.05], c: "#2b3138" },
    { p: [0, 1.24, -0.06], s: [0.74, 0.44, 0.05], f: "screen" },
    { p: [0, 0.895, 0.25], s: [0.5, 0.03, 0.16], c: "#3d4650" }],
  gauge: [...TABLE,
    { p: [-0.08, 1.06, 0], s: [0.46, 0.36, 0.26], f: "gauge" },
    { p: [0.3, 1.1, 0.08], s: [0.04, 0.44, 0.04], c: "#e8f6ff" }, { p: [0.3, 0.9, 0.08], s: [0.07, 0.07, 0.07], c: "#d0302a" },
    { p: [0.3, 1.02, 0.08], s: [0.02, 0.2, 0.05], c: "#d0302a" },
    { p: [0.12, 0.895, 0.15], s: [0.3, 0.02, 0.02], c: "#222" }],
  lamp: [...TABLE,
    { p: [0, 0.905, 0], s: [0.92, 0.05, 0.12], c: "#5f6b75" },
    { p: [-0.28, 1.06, 0], s: [0.28, 0.24, 0.24], c: "#3d4650" }, { p: [-0.13, 1.06, 0], s: [0.03, 0.14, 0.14], c: "#ffe36a" },
    { p: [0.05, 1.0, 0], s: [0.04, 0.14, 0.04], c: "#5f6b75" }, { p: [0.05, 1.08, 0], s: [0.02, 0.1, 0.1], c: "#cfe8f0" },
    { p: [0.33, 1.03, 0], s: [0.04, 0.2, 0.22], c: "#f4f4f4" }],
  tank: [...TABLE,
    { p: [-0.1, 1.0, 0], s: [0.3, 0.22, 0.3], c: "#3aa0c8" },
    { p: [-0.25, 1.08, 0], s: [0.02, 0.38, 0.32], c: "#e2f6fb" }, { p: [0.05, 1.08, 0], s: [0.02, 0.38, 0.32], c: "#e2f6fb" },
    { p: [-0.1, 1.08, -0.16], s: [0.32, 0.38, 0.02], c: "#e2f6fb" }, { p: [-0.1, 1.08, 0.16], s: [0.32, 0.38, 0.02], c: "#e2f6fb" },
    { p: [0.27, 0.97, 0.12], s: [0.14, 0.14, 0.14], c: "#7cffb2" }, { p: [0.27, 1.09, 0.12], s: [0.06, 0.12, 0.06], c: "#e2f6fb" },
    { p: [0.27, 0.95, -0.18], s: [0.1, 0.1, 0.1], c: "#ff8a3d" }],
  crate: [...TABLE,
    { p: [0, 0.95, 0], s: [0.52, 0.14, 0.52], c: "#9aa3ad" }, { p: [0, 1.03, 0], s: [0.42, 0.02, 0.42], c: "#c0392b" },
    { p: [0, 0.95, 0.27], s: [0.08, 0.08, 0.04], c: "#222" },
    { p: [0, 1.13, 0], s: [0.24, 0.18, 0.24], c: "#e2f6fb" }, { p: [0, 1.1, 0], s: [0.2, 0.1, 0.2], c: "#3aa0c8" }],
  stativ: [...TABLE,
    { p: [0, 0.9, 0], s: [0.5, 0.04, 0.3], c: "#2b2b2b" },
    { p: [-0.17, 1.3, 0], s: [0.04, 0.8, 0.04], c: "#c9c9c9" },
    { p: [0.04, 1.62, 0], s: [0.42, 0.04, 0.04], c: "#555" }, { p: [-0.17, 1.62, 0], s: [0.08, 0.08, 0.08], c: "#3d4650" },
    { p: [0.2, 1.49, 0], s: [0.06, 0.06, 0.06], c: "#c8742e" }, { p: [0.2, 1.43, 0], s: [0.06, 0.06, 0.06], c: "#a85a20" },
    { p: [0.2, 1.37, 0], s: [0.06, 0.06, 0.06], c: "#c8742e" }, { p: [0.2, 1.31, 0], s: [0.06, 0.06, 0.06], c: "#a85a20" },
    { p: [0.2, 1.2, 0], s: [0.12, 0.14, 0.12], c: "#8c8c8c" }],
  coil: [...TABLE,
    { p: [0, 0.9, 0], s: [0.72, 0.04, 0.5], c: "#2f6b3c" },
    { p: [-0.15, 1.02, 0], s: [0.32, 0.2, 0.2], c: "#c8742e" }, { p: [-0.33, 1.02, 0], s: [0.04, 0.24, 0.24], c: "#5f6b75" }, { p: [0.03, 1.02, 0], s: [0.04, 0.24, 0.24], c: "#5f6b75" },
    { p: [0.22, 0.95, 0.1], s: [0.14, 0.06, 0.05], c: "#e8d9a8" }, { p: [0.22, 0.95, -0.1], s: [0.14, 0.06, 0.05], c: "#3b78d0" },
    { p: [0.1, 0.93, 0.18], s: [0.36, 0.02, 0.02], c: "#d0302a" }, { p: [0.1, 0.93, -0.18], s: [0.36, 0.02, 0.02], c: "#222" }],
  shelf: [
    { p: [-0.45, 0.9, 0], s: [0.06, 1.8, 0.46], c: "#9a7040" }, { p: [0.45, 0.9, 0], s: [0.06, 1.8, 0.46], c: "#9a7040" },
    { p: [0, 0.9, -0.21], s: [0.9, 1.8, 0.04], c: "#7f5a32" },
    { p: [0, 0.04, 0], s: [0.86, 0.06, 0.44], c: "#9a7040" }, { p: [0, 0.62, 0], s: [0.86, 0.05, 0.44], c: "#9a7040" },
    { p: [0, 1.2, 0], s: [0.86, 0.05, 0.44], c: "#9a7040" }, { p: [0, 1.78, 0], s: [0.9, 0.05, 0.46], c: "#9a7040" },
    { p: [-0.25, 0.74, 0.02], s: [0.12, 0.2, 0.12], c: "#6fe3ff" }, { p: [0, 0.72, 0.02], s: [0.14, 0.16, 0.14], c: "#ff7a7a" }, { p: [0.25, 0.76, 0.02], s: [0.1, 0.24, 0.1], c: "#a5ff7a" },
    { p: [-0.2, 1.32, 0.02], s: [0.16, 0.18, 0.14], c: "#ffe36a" }, { p: [0.18, 1.34, 0.02], s: [0.12, 0.22, 0.12], c: "#c7a3ff" },
    { p: [-0.2, 0.18, 0.02], s: [0.3, 0.22, 0.3], c: "#b7894f" }, { p: [0.2, 0.16, 0.02], s: [0.24, 0.18, 0.28], c: "#5f6b75" }],
  book: [
    { p: [-0.42, 0.55, 0], s: [0.06, 1.1, 0.06], c: "#6b5a48" }, { p: [0.42, 0.55, 0], s: [0.06, 1.1, 0.06], c: "#6b5a48" },
    { p: [-0.42, 0.03, 0], s: [0.1, 0.06, 0.5], c: "#6b5a48" }, { p: [0.42, 0.03, 0], s: [0.1, 0.06, 0.5], c: "#6b5a48" },
    { p: [0, 1.3, 0], s: [0.98, 0.76, 0.06], f: "book" }, { p: [0, 0.9, 0.05], s: [0.9, 0.04, 0.08], c: "#b7894f" }]
};
function drawModel(name, x, z, rot, tnt, y = LH + 1){
  const parts = MODELS[name] || MODELS.bench;
  const base = M4.chain(M4.tr(x + 0.5, y, z + 0.5), M4.ry(rot * Math.PI / 2));
  const white = T.particle, lt = T.labtop;
  parts.forEach(b => {
    const M = M4.chain(base, M4.tr(b.p[0], b.p[1], b.p[2]), M4.sc(b.s[0], b.s[1], b.s[2]));
    if (b.f) drawMesh(boxMesh([lt, lt, lt, lt, T[b.f], lt]), M, tnt || [1,1,1,1]);
    else { const c = tint(b.c); if (tnt) for (let i = 0; i < 3; i++) c[i] *= tnt[i]; drawMesh(boxMesh([white, white, white, white, white, white]), M, c); }
  });
}

// ======================================================================
//  Spielfigur, Kamera, Eingabe
// ======================================================================
const input = { mx: 0, mz: 0, keys: {}, jump: false, jumpHeld: false, joyId: null, joyX: 0, joyY: 0, lookId: null, lookX: 0, lookY: 0, mouse: false, taps: {} };
function resetPlayer(){
  G.p = { x: CX + 0.5, y: LH + 1, z: CZ + 3.5, ry: LH + 1, vy: 0, yaw: Math.PI, ground: true, walk: 0 };
  G.cam = { yaw: Math.PI, pitch: 0.5, dist: 6.5, cur: 6.5 };
}
const PR = 0.3;
function collides(x, y, z){
  for (const dy of [0.05, 0.9, 1.7]) for (const dx of [-PR, PR]) for (const dz of [-PR, PR]) if (solid(getB(x + dx, y + dy, z + dz))) return true;
  return false;
}
function floorBelow(x, y, z){ // steht unter den Füßen (Höhe y) ein fester Block?
  for (const dx of [-PR, PR]) for (const dz of [-PR, PR]) if (solid(getB(x + dx, y - 0.001, z + dz))) return true;
  return false;
}
function updatePlayer(dt){
  const p = G.p, c = G.cam;
  let mx = input.mx, mz = input.mz;
  if (input.keys.KeyW || input.keys.ArrowUp) mz += 1; if (input.keys.KeyS || input.keys.ArrowDown) mz -= 1;
  if (input.keys.KeyA || input.keys.ArrowLeft) mx -= 1; if (input.keys.KeyD || input.keys.ArrowRight) mx += 1;
  const len = Math.hypot(mx, mz); if (len > 1){ mx /= len; mz /= len; }
  const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), rx = -Math.cos(c.yaw), rz = Math.sin(c.yaw);
  const inWater = getB(p.x, p.y + 0.3, p.z) === B.WATER;
  const flo = hasItem("flossen");
  const sp = (inWater ? (flo ? 4.4 : 2.6) : (hasItem("schuhe") ? 5.8 : 4.6)) * dt;
  const vx = (fx * mz + rx * mx) * sp, vz = (fz * mz + rz * mx) * sp;
  if (Math.abs(vx) + Math.abs(vz) > 0.0001){
    p.yaw = Math.atan2(vx, vz); p.walk += dt * 10;
    for (const [ax, az] of [[vx, 0], [0, vz]]){
      const nx = p.x + ax, nz = p.z + az;
      if (!collides(nx, p.y, nz)){ p.x = nx; p.z = nz; }
      else if (p.ground && !collides(nx, p.y + 1.01, nz) && !collides(p.x, p.y + 1.01, p.z)){ p.y = Math.floor(p.y) + 1; p.x = nx; p.z = nz; }
    }
  } else p.walk *= 0.85;
  p.x = Math.max(0.5, Math.min(W - 0.5, p.x)); p.z = Math.max(0.5, Math.min(D - 0.5, p.z));
  // Springen; im Wasser: ⤒ antippen = kräftiger Schwimmzug, gedrückt halten = nach oben schwimmen, loslassen = abtauchen
  const held = input.jumpHeld || input.keys.Space;
  if (inWater){ if (input.jump) p.vy = Math.max(p.vy, 5.2); else if (held) p.vy = Math.max(p.vy, flo ? 4 : 3); }
  else if ((input.jump || input.keys.Space) && p.ground){ p.vy = hasItem("stiefel") ? 8.6 : 7.2; p.ground = false; }
  input.jump = false;
  // Senkrechte Bewegung: Boden wird erkannt, bevor die Füße einsinken (kein Zittern)
  if (p.vy <= 0 && floorBelow(p.x, p.y, p.z)){ p.vy = 0; p.ground = true; p.y = Math.round(p.y * 1000) / 1000; }
  else {
    p.vy -= (inWater ? 9 : 20) * dt; if (inWater) p.vy = Math.max(p.vy, flo ? -3.4 : -2.2);
    const ny = p.y + p.vy * dt;
    if (p.vy < 0 && floorBelow(p.x, ny, p.z)){ p.y = Math.floor(ny - 0.001) + 1; p.vy = 0; p.ground = true; }
    else if (p.vy > 0 && collides(p.x, ny + 0.1, p.z)){ p.vy = 0; p.ground = false; }
    else { p.y = ny; p.ground = false; }
  }
  // Darstellungshöhe: Stufen weich hochsteigen, sonst direkt folgen
  if (p.y > p.ry && p.vy <= 0) p.ry = Math.min(p.y, p.ry + dt * 7); else p.ry = p.y;
  if (p.y < -5) resetPlayer();
  // Luft beim Tauchen
  const head = getB(p.x, p.y + 1.55, p.z) === B.WATER;
  G.underwater = head;
  if (head){ G.air -= dt; if (Math.random() < dt * 3) G.parts.push({ x: p.x, y: p.y + 1.7, z: p.z, vx: 0, vy: 1.2, vz: 0, s: 0.1, r: 0, life: 1.2, c: [0.85, 0.95, 1, 1], float: true }); if (G.air <= 0) surfacePlayer(); }
  else G.air = Math.min(maxAir(), G.air + dt * 6);
}

function setupInput(){
  const TAP_PX = 12, TAP_MS = 450;
  canvas.addEventListener("touchstart", e => {
    if (!G || G.paused) return;
    for (const t of e.changedTouches){
      input.taps[t.identifier] = { x: t.clientX, y: t.clientY, t: performance.now(), moved: false };
      if (t.clientX < window.innerWidth * 0.45 && input.joyId === null){
        input.joyId = t.identifier; input.joyX = t.clientX; input.joyY = t.clientY;
        const j = $("joy"); j.style.display = "block"; j.style.left = t.clientX + "px"; j.style.top = t.clientY + "px"; $("joyKnob").style.transform = "";
        $("joyHint").classList.add("hidden");
      } else if (input.lookId === null){ input.lookId = t.identifier; input.lookX = t.clientX; input.lookY = t.clientY; }
    }
    e.preventDefault();
  }, { passive: false });
  canvas.addEventListener("touchmove", e => {
    for (const t of e.changedTouches){
      const tp = input.taps[t.identifier]; if (tp && Math.hypot(t.clientX - tp.x, t.clientY - tp.y) > TAP_PX) tp.moved = true;
      if (t.identifier === input.joyId){
        if (tp && !tp.moved) continue;
        let dx = t.clientX - input.joyX, dy = t.clientY - input.joyY; const l = Math.hypot(dx, dy), m = 55;
        if (l > m){ dx *= m / l; dy *= m / l; }
        $("joyKnob").style.transform = `translate(${dx}px,${dy}px)`;
        input.mx = dx / m; input.mz = -dy / m;
      } else if (t.identifier === input.lookId){ look(t.clientX - input.lookX, t.clientY - input.lookY); input.lookX = t.clientX; input.lookY = t.clientY; }
    }
    e.preventDefault();
  }, { passive: false });
  const end = e => {
    for (const t of e.changedTouches){
      const tp = input.taps[t.identifier]; delete input.taps[t.identifier];
      if (t.identifier === input.joyId){ input.joyId = null; input.mx = input.mz = 0; $("joy").style.display = "none"; }
      if (t.identifier === input.lookId) input.lookId = null;
      if (tp && !tp.moved && performance.now() - tp.t < TAP_MS && e.type === "touchend") handleTap(t.clientX, t.clientY);
    }
  };
  canvas.addEventListener("touchend", end); canvas.addEventListener("touchcancel", end);
  let down = null;
  canvas.addEventListener("mousedown", e => { input.mouse = true; input.lookX = e.clientX; input.lookY = e.clientY; down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  window.addEventListener("mousemove", e => { if (input.mouse){ look(e.clientX - input.lookX, e.clientY - input.lookY); input.lookX = e.clientX; input.lookY = e.clientY; } });
  window.addEventListener("mouseup", e => {
    input.mouse = false;
    if (down && e.target === canvas && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6 && performance.now() - down.t < TAP_MS) handleTap(e.clientX, e.clientY);
    down = null;
  });
  window.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT") return;
    input.keys[e.code] = true;
    if (e.code === "KeyE" && G && !G.paused && !$("bAct").classList.contains("hidden")) $("bAct").click();
    if (e.code === "Space") e.preventDefault();
  });
  window.addEventListener("keyup", e => input.keys[e.code] = false);
  $("bJump").addEventListener("touchstart", e => { input.jump = true; input.jumpHeld = true; e.preventDefault(); }, { passive: false });
  $("bJump").addEventListener("touchend", () => input.jumpHeld = false); $("bJump").addEventListener("touchcancel", () => input.jumpHeld = false);
  $("bJump").addEventListener("mousedown", () => { input.jump = true; input.jumpHeld = true; });
  window.addEventListener("mouseup", () => input.jumpHeld = false);
  document.addEventListener("gesturestart", e => e.preventDefault());
  document.addEventListener("dblclick", e => e.preventDefault());
}
function look(dx, dy){ if (!G) return; G.cam.yaw -= dx * 0.0085; G.cam.pitch = Math.max(0.05, Math.min(1.25, G.cam.pitch + dy * 0.006)); }

// --- Strahl vom Bildschirm in die Welt (zum Antippen) ---
let VP, invVP, camPos;
function screenRay(cx, cy){
  if (!invVP) return null;
  const nx = cx / window.innerWidth * 2 - 1, ny = 1 - cy / window.innerHeight * 2;
  const a = M4.xf(invVP, [nx, ny, -1, 1]), b = M4.xf(invVP, [nx, ny, 1, 1]);
  const o = [a[0] / a[3], a[1] / a[3], a[2] / a[3]], f = [b[0] / b[3], b[1] / b[3], b[2] / b[3]];
  const d = [f[0] - o[0], f[1] - o[1], f[2] - o[2]], l = Math.hypot(...d);
  return { o, d: d.map(v => v / l) };
}
function raycast(o, d, maxT = 40, minT = 0){ // Voxel-Durchlauf, liefert getroffenen Block und Fläche
  let x = Math.floor(o[0]), y = Math.floor(o[1]), z = Math.floor(o[2]);
  const st = d.map(v => v > 0 ? 1 : -1);
  const tD = d.map(v => v !== 0 ? Math.abs(1 / v) : 1e9);
  let tM = [0, 1, 2].map(i => { const p = [x, y, z][i]; return d[i] > 0 ? (p + 1 - o[i]) * tD[i] : d[i] < 0 ? (o[i] - p) * tD[i] : 1e9; });
  let n = [0, 0, 0], t = 0;
  while (t < maxT){
    const id = getB(x, y, z);
    if (t >= minT && id !== B.AIR && id !== B.WATER && id !== B.LEAVES && !(x < 0 || z < 0 || x >= W || z >= D || y < 0)) return { x, y, z, id, n, t };
    const i = tM[0] < tM[1] ? (tM[0] < tM[2] ? 0 : 2) : (tM[1] < tM[2] ? 1 : 2);
    t = tM[i]; tM[i] += tD[i];
    if (i === 0) x += st[0]; else if (i === 1) y += st[1]; else z += st[2];
    n = [0, 0, 0]; n[i] = -st[i];
  }
  return null;
}
function raySphere(o, d, c, r){
  const oc = [o[0] - c[0], o[1] - c[1], o[2] - c[2]];
  const b = oc[0] * d[0] + oc[1] * d[1] + oc[2] * d[2], cc = oc[0] ** 2 + oc[1] ** 2 + oc[2] ** 2 - r * r;
  const h = b * b - cc; if (h < 0) return null; const t = -b - Math.sqrt(h); return t > 0 ? t : null;
}

// ======================================================================
//  Rendern
// ======================================================================
function resize(){
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  canvas.width = Math.floor(window.innerWidth * dpr); canvas.height = Math.floor(window.innerHeight * dpr);
  gl.viewport(0, 0, canvas.width, canvas.height);
}
function drawBox(x, y, z, sx, sy, sz, tiles, yaw = 0, tnt){
  const M = M4.chain(M4.tr(x, y, z), M4.ry(yaw), M4.sc(sx, sy, sz));
  drawMesh(boxMesh(tiles), M, tnt);
}
function drawPlayer(){
  const p = G.p, moving = Math.abs(input.mx) + Math.abs(input.mz) > 0.05 || input.keys.KeyW || input.keys.KeyS || input.keys.KeyA || input.keys.KeyD || input.keys.ArrowUp || input.keys.ArrowDown || input.keys.ArrowLeft || input.keys.ArrowRight;
  const s = moving ? Math.sin(p.walk) * 0.7 : 0;
  const base = M4.chain(M4.tr(p.x, p.ry, p.z), M4.ry(p.yaw));
  const limb = (ox, oy, oz, w, h, d, ang, tiles) => {
    const M = M4.chain(base, M4.tr(ox, oy, oz), M4.rx(ang), M4.tr(0, -h / 2, 0), M4.sc(w, h, d));
    drawMesh(boxMesh(tiles), M);
  };
  const P = T.pants, C = T.coat, S = T.skin;
  limb(-0.12, 0.72, 0, 0.23, 0.72, 0.25, s, [P,P,P,P,P,P]);
  limb(0.12, 0.72, 0, 0.23, 0.72, 0.25, -s, [P,P,P,P,P,P]);
  drawMesh(boxMesh([C,C,C,C,C,C]), M4.chain(base, M4.tr(0, 1.07, 0), M4.sc(0.5, 0.7, 0.28)));
  limb(-0.34, 1.4, 0, 0.18, 0.68, 0.2, -s, [C,C,C,C,C,S]);
  limb(0.34, 1.4, 0, 0.18, 0.68, 0.2, s, [C,C,C,C,C,S]);
  drawMesh(boxMesh([T.hair_side, T.hair_side, T.hair, S, T.face, T.hair]), M4.chain(base, M4.tr(0, 1.68, 0), M4.sc(0.48, 0.48, 0.48)));
  // Frisur und Ausrüstung aus einfarbigen Quadern
  const L = playerLook(), Wt = T.particle, wb = [Wt, Wt, Wt, Wt, Wt, Wt];
  const box = (M, col) => drawMesh(boxMesh(wb), M, tint(col));
  const at = (...m) => M4.chain(base, ...m);
  if (L.hair === "lang") box(at(M4.tr(0, 1.5, -0.2), M4.sc(0.52, 0.58, 0.14)), L.hairColor);
  if (L.hair === "zopf") box(at(M4.tr(0, 1.45, -0.3), M4.sc(0.14, 0.44, 0.14)), L.hairColor);
  if (L.hair === "dutt") box(at(M4.tr(0, 1.98, -0.12), M4.sc(0.24, 0.22, 0.24)), L.hairColor);
  const foot = (ox, ang, dy, dz, sx, sy, sz, col) => box(at(M4.tr(ox, 0.72, 0), M4.rx(ang), M4.tr(0, dy, dz), M4.sc(sx, sy, sz)), col);
  const swim = getB(p.x, p.y + 0.3, p.z) === B.WATER;
  for (const [ox, ang] of [[-0.12, s], [0.12, -s]]){
    if (swim && hasItem("flossen")) foot(ox, ang, -0.7, 0.2, 0.3, 0.05, 0.55, "#2f7fd8");
    else if (hasItem("stiefel")) foot(ox, ang, -0.62, 0.02, 0.27, 0.2, 0.31, "#3fae5a");
    else if (hasItem("schuhe")) foot(ox, ang, -0.66, 0.03, 0.26, 0.12, 0.32, "#e0452b");
  }
  if (hasItem("helm")){ box(at(M4.tr(0, 1.95, 0), M4.sc(0.54, 0.14, 0.54)), "#ffd23a"); box(at(M4.tr(0, 1.9, 0.22), M4.sc(0.56, 0.04, 0.2)), "#e0b020"); }
  if (hasItem("lampe")){ if (!hasItem("helm")) box(at(M4.tr(0, 1.86, 0), M4.sc(0.5, 0.06, 0.5)), "#333333"); box(at(M4.tr(0, hasItem("helm") ? 1.96 : 1.86, 0.27), M4.sc(0.14, 0.1, 0.06)), "#fff7a0"); }
  if (hasItem("flasche")){ box(at(M4.tr(0, 1.12, -0.22), M4.sc(0.22, 0.5, 0.16)), "#9aa3ad"); box(at(M4.tr(0, 1.41, -0.22), M4.sc(0.08, 0.08, 0.08)), "#333333"); }
  if (hasItem("notizbuch")) box(at(M4.tr(0.3, 0.86, 0.02), M4.sc(0.06, 0.22, 0.18)), "#2f5d3a");
  if (hasItem("armband")) box(at(M4.tr(0.34, 1.4, 0), M4.rx(s), M4.tr(0, -0.55, 0), M4.sc(0.21, 0.08, 0.23)), "#ffd23a");
}
function render(t, dt){
  const th = G.level.theme;
  const enemyAlive = G.enemy && !G.enemy.gone;
  let fogFar = enemyAlive ? 52 : 90, fogNear = enemyAlive ? 14 : 40;
  let fogC = hexRgb(enemyAlive ? th.fog : th.sky).map(v => v / 255);
  const p = G.p, c = G.cam;
  const target = [p.x, p.ry + 1.5, p.z];
  const dir = [-Math.sin(c.yaw) * Math.cos(c.pitch), Math.sin(c.pitch), -Math.cos(c.yaw) * Math.cos(c.pitch)];
  let d = 1.0; while (d < c.dist){ const q = [target[0] + dir[0] * d, target[1] + dir[1] * d, target[2] + dir[2] * d]; if (solid(getB(q[0], q[1], q[2]))) break; d += 0.1; }
  d = Math.max(2.4, d - 0.3);
  c.cur += (d - c.cur) * Math.min(1, dt * (d < c.cur ? 12 : 4)); // Kamera rückt weich nach
  camPos = [target[0] + dir[0] * c.cur, target[1] + dir[1] * c.cur, target[2] + dir[2] * c.cur];
  if (getB(camPos[0], camPos[1], camPos[2]) === B.WATER){ fogC = [0.1, 0.33, 0.58]; fogNear = 1; fogFar = hasItem("lampe") ? 34 : 15; } // unter Wasser
  gl.clearColor(fogC[0], fogC[1], fogC[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  const P = M4.persp(1.05, canvas.width / canvas.height, 0.1, 160);
  VP = M4.mul(P, M4.look(camPos, target, [0, 1, 0])); invVP = M4.inv(VP);
  gl.useProgram(prog);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, atlasTex); gl.uniform1i(loc.uTex, 0);
  gl.uniformMatrix4fv(loc.uVP, false, VP); gl.uniform3fv(loc.uCam, camPos);
  gl.uniform3fv(loc.uFog, fogC); gl.uniform2f(loc.uFogR, fogNear, fogFar); gl.uniform1f(loc.uLight, th.light || 1);
  drawMesh(worldMesh, M4.ident());
  // Laborgeräte
  G.placed.forEach(o => drawModel(G.level.tasks[o.task].part.tile, o.x, o.z, o.rot, G.selObj === o ? [1.25, 1.25, 0.8, 1] : null));
  // Geräte und Tränke aus früheren Leveln in den oberen Etagen
  const wt = T.particle, wb = [wt, wt, wt, wt, wt, wt];
  G.decor.forEach(o => {
    if (!o.trophy) return drawModel(o.tile, o.x, o.z, o.rot, null, o.y);
    const by = o.y + 1.45 + Math.sin(t * 1.5 + o.y) * 0.1;
    drawBox(o.x + 0.5, by, o.z + 0.5, 0.36, 0.4, 0.36, wb, t, tint(o.color));
    drawBox(o.x + 0.5, by + 0.3, o.z + 0.5, 0.14, 0.2, 0.14, wb, t, [0.85, 0.95, 1, 1]);
  });
  // Wolken
  const cl = T.cloud;
  G.clouds.forEach(k => drawBox(((k.x + t * 0.4) % 110) - 23, 46, k.z, k.w, 1, k.d, [cl,cl,cl,cl,cl,cl], 0, [1,1,1,1]));
  drawPlayer();
  // Marker über offenen Aufgabenblöcken
  const mk = T.marker;
  G.stations.forEach(s => { if (!s.done) drawBox(s.x + 0.5, s.y + 1.9 + Math.sin(t * 2 + s.x) * 0.15, s.z + 0.5, 0.5, 0.5, 0.5, [mk,mk,mk,mk,mk,mk], t * 1.5); });
  if (brewReady() && !G.potion && !G.potionUsed){ drawBox(CX + 0.5, LH + 2.9 + Math.sin(t * 2) * 0.15, CZ + 0.5, 0.5, 0.5, 0.5, [mk,mk,mk,mk,mk,mk], t * 1.5); }
  // Gegner
  if (G.enemy && !G.enemy.gone){
    const e = G.enemy, E = T.enemy, F = T.enemy_face;
    const sc = e.dying ? Math.max(0, 1 - e.dying) : 1;
    const ang = Math.atan2(p.x - e.x, p.z - e.z);
    drawBox(e.x, e.y + Math.sin(t * 2.2) * 0.3, e.z, 2.2 * sc, 2.0 * sc, 2.2 * sc, [E,E,E,E,F,E], ang, e.dying ? [1.4,1.4,1.4,1] : [1,1,1,1]);
    for (let i = 0; i < 4; i++){ const a = t * 0.8 + i * Math.PI / 2; drawBox(e.x + Math.sin(a) * 1.7 * sc, e.y + 0.4 + Math.sin(t * 3 + i) * 0.4, e.z + Math.cos(a) * 1.7 * sc, 0.7 * sc, 0.7 * sc, 0.7 * sc, [E,E,E,E,E,E], a); }
  }
  // Wurf-Trank
  if (G.throwFx){ const f = G.throwFx, Pt = T.potion; drawBox(f.x, f.y, f.z, 0.45, 0.45, 0.45, [Pt,Pt,Pt,Pt,Pt,Pt], t * 8); }
  // Partikel
  const pt = T.particle;
  G.parts.forEach(q => drawBox(q.x, q.y, q.z, q.s, q.s, q.s, [pt,pt,pt,pt,pt,pt], q.r, q.c));
  // Wasser zuletzt
  gl.enable(gl.BLEND); gl.depthMask(false);
  drawMesh(waterMesh, M4.ident(), [1, 1, 1, 0.78]);
  gl.depthMask(true); gl.disable(gl.BLEND);
}
