"use strict";
// ======================================================================
//  Hilfsfunktionen
// ======================================================================
const $ = id => document.getElementById(id);
function mulberry(seed){ return function(){ seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hexRgb(h){ h = h.replace("#",""); return [parseInt(h.substr(0,2),16), parseInt(h.substr(2,2),16), parseInt(h.substr(4,2),16)]; }
function rgbStr(c){ return "rgb(" + c.map(v => Math.max(0, Math.min(255, Math.round(v)))).join(",") + ")"; }
function shade(hex, f){ return rgbStr(hexRgb(hex).map(v => v * f)); }
function shuffle(a, rnd = Math.random){ a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function esc(s){ return String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c])); }
function fmt(n){ return String(n).replace(".", ","); }

// ======================================================================
//  Level-Codes
// ======================================================================
const ALPH = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function normName(n){ return n.toLowerCase().normalize("NFC").replace(/[^a-zäöüß0-9]/g, ""); }
function fnv(str){ let h = 2166136261; for (let i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function makeCode(name, lvl){
  let h = fnv(normName(name) + "|" + lvl + "|" + CODE_SALT), s = "";
  for (let i = 0; i < 4; i++){ s += ALPH[h % 32]; h = Math.floor(h / 32) ^ fnv(s + h); h >>>= 0; }
  return "L" + lvl + "-" + s;
}
function parseCodes(name, text){
  const done = {}; let bad = 0;
  (text.toUpperCase().match(/L?\d{1,2}-[A-Z0-9]{4}/g) || []).forEach(c => {
    const m = c.match(/L?(\d{1,2})-([A-Z0-9]{4})/); const lvl = +m[1];
    if (makeCode(name, lvl) === "L" + lvl + "-" + m[2]) done[lvl] = true; else bad++;
  });
  return { done, bad };
}

// ======================================================================
//  Textur-Atlas (eigener Pixelstil, prozedural)
// ======================================================================
const TS = 16, AT = 8; // 8x8 Kacheln à 16 px
const TILE_NAMES = ["grass_top","grass_side","dirt","stone","sand","water","log_side","log_top",
  "leaves","planks","labfloor","slotfloor","station","station_done","labtop","cloud",
  "bench","shelf","screen","gauge","lamp","tank","crate","stativ",
  "coil","book","caul_side","caul_empty","caul_full","face","skin","coat",
  "pants","hair","goggles","enemy","enemy_face","marker","potion","particle"];
const T = {}; TILE_NAMES.forEach((n, i) => T[n] = i);
let atlasCanvas = null;

function buildAtlas(theme, potionColor, enemyColor){
  const c = document.createElement("canvas"); c.width = c.height = TS * AT;
  const g = c.getContext("2d"); const rnd = mulberry(42);
  const P = (t, x, y, col) => { g.fillStyle = col; g.fillRect((t % AT) * TS + x, Math.floor(t / AT) * TS + y, 1, 1); };
  const R = (t, x, y, w, h, col) => { g.fillStyle = col; g.fillRect((t % AT) * TS + x, Math.floor(t / AT) * TS + y, w, h); };
  const noise = (t, hex, v = 0.12) => { for (let y = 0; y < TS; y++) for (let x = 0; x < TS; x++) P(t, x, y, shade(hex, 1 - v + rnd() * 2 * v)); };
  const grass = theme.snow ? "#eef4f7" : theme.grass;
  noise(T.grass_top, grass, theme.snow ? 0.05 : 0.14);
  noise(T.dirt, "#8a5a35", 0.15);
  noise(T.grass_side, "#8a5a35", 0.15);
  for (let x = 0; x < TS; x++){ const d = 3 + Math.floor(rnd() * 3); for (let y = 0; y < d; y++) P(T.grass_side, x, y, shade(grass, 0.9 + rnd() * 0.2)); }
  noise(T.stone, "#8c8c8c", 0.1); for (let i = 0; i < 14; i++) R(T.stone, Math.floor(rnd() * 14), Math.floor(rnd() * 14), 2, 1, "#6a6a6a");
  noise(T.sand, "#e3d08c", 0.07);
  noise(T.water, "#3b78d0", 0.06); for (let i = 0; i < 6; i++) R(T.water, Math.floor(rnd() * 12), Math.floor(rnd() * 15), 4, 1, "#6aa0e8");
  const bark = theme.birch ? "#e9e4d8" : "#6b4a2b";
  noise(T.log_side, bark, 0.1);
  for (let x = 0; x < TS; x += 4) for (let y = 0; y < TS; y++) if (rnd() < 0.5) P(T.log_side, x, y, theme.birch ? "#2b2b2b" : "#4f361f");
  noise(T.log_top, "#b7894f", 0.08); g.strokeStyle = "#7a5530";
  for (let r = 2; r < 8; r += 2){ g.strokeRect((T.log_top % AT) * TS + 8 - r + .5, Math.floor(T.log_top / AT) * TS + 8 - r + .5, 2 * r - 1, 2 * r - 1); }
  for (let y = 0; y < TS; y++) for (let x = 0; x < TS; x++){ if (rnd() < 0.13) continue; P(T.leaves, x, y, shade(theme.leaves, 0.75 + rnd() * 0.45)); }
  noise(T.planks, "#b7894f", 0.08); for (let y = 3; y < TS; y += 4) R(T.planks, 0, y, 16, 1, "#7f5a32"); R(T.planks, 7, 0, 1, 3, "#7f5a32"); R(T.planks, 3, 4, 1, 3, "#7f5a32"); R(T.planks, 11, 8, 1, 3, "#7f5a32");
  for (const t of [T.labfloor, T.slotfloor]){ R(t, 0, 0, 16, 16, "#e8ecef"); R(t, 0, 0, 8, 8, "#d9dee3"); R(t, 8, 8, 8, 8, "#d9dee3"); }
  for (let i = 0; i < 16; i += 2){ R(T.slotfloor, i, 0, 1, 1, "#7b4fd6"); R(T.slotfloor, i, 15, 1, 1, "#7b4fd6"); R(T.slotfloor, 0, i, 1, 1, "#7b4fd6"); R(T.slotfloor, 15, i, 1, 1, "#7b4fd6"); }
  R(T.slotfloor, 6, 6, 4, 4, "#b9a3ee");
  const qmark = ["..XXXX..", ".XX..XX.", "......XX", ".....XX.", "....XX..", "....XX..", "........", "....XX.."];
  noise(T.station, "#7b4fd6", 0.08); R(T.station, 0, 0, 16, 1, "#4b2d93"); R(T.station, 0, 15, 16, 1, "#4b2d93"); R(T.station, 0, 0, 1, 16, "#4b2d93"); R(T.station, 15, 0, 1, 16, "#4b2d93");
  qmark.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === "X") R(T.station, 4 + x, 4 + y, 1, 1, "#ffe36a"); }));
  noise(T.station_done, "#3fae5a", 0.08); R(T.station_done, 0, 0, 16, 1, "#23743a"); R(T.station_done, 0, 15, 16, 1, "#23743a"); R(T.station_done, 0, 0, 1, 16, "#23743a"); R(T.station_done, 15, 0, 1, 16, "#23743a");
  [[4,8],[5,9],[6,10],[7,9],[8,8],[9,7],[10,6],[11,5]].forEach(([x, y]) => R(T.station_done, x, y, 2, 2, "#fff"));
  noise(T.labtop, "#3d4650", 0.05); R(T.labtop, 0, 0, 16, 1, "#59636e");
  R(T.cloud, 0, 0, 16, 16, "#ffffff");
  // Laborteile (Seitenansicht)
  const frame = (t, col) => { noise(t, col, 0.05); R(t, 0, 0, 16, 2, "#3d4650"); R(t, 0, 14, 16, 2, "#2b3138"); };
  frame(T.bench, "#b7894f"); R(T.bench, 1, 2, 2, 12, "#6b4a2b"); R(T.bench, 13, 2, 2, 12, "#6b4a2b"); R(T.bench, 4, 6, 8, 3, "#8a6a40"); R(T.bench, 7, 7, 2, 1, "#ddd");
  frame(T.shelf, "#9a7040"); R(T.shelf, 1, 7, 14, 1, "#5c3f22"); R(T.shelf, 3, 3, 2, 4, "#6fe3ff"); R(T.shelf, 7, 4, 3, 3, "#ff7a7a"); R(T.shelf, 12, 3, 2, 4, "#a5ff7a"); R(T.shelf, 3, 10, 3, 4, "#ffe36a"); R(T.shelf, 9, 9, 2, 5, "#c7a3ff");
  frame(T.screen, "#2b3138"); R(T.screen, 2, 3, 12, 9, "#16324f"); [[3,10],[4,9],[5,9],[6,8],[7,7],[8,7],[9,6],[10,5],[11,4],[12,4]].forEach(([x, y]) => R(T.screen, x, y, 1, 1, "#7cff7c")); R(T.screen, 3, 11, 10, 1, "#9fb3c8"); R(T.screen, 3, 4, 1, 7, "#9fb3c8");
  frame(T.gauge, "#d9dee3"); g.fillStyle = "#fff"; g.beginPath(); g.arc((T.gauge % AT) * TS + 8, Math.floor(T.gauge / AT) * TS + 8, 5, 0, 7); g.fill(); g.strokeStyle = "#222"; g.lineWidth = 1; g.stroke(); R(T.gauge, 8, 5, 1, 4, "#c0392b"); R(T.gauge, 9, 5, 1, 1, "#c0392b");
  frame(T.lamp, "#3d4650"); g.fillStyle = "#ffe36a"; g.beginPath(); g.arc((T.lamp % AT) * TS + 8, Math.floor(T.lamp / AT) * TS + 8, 4, 0, 7); g.fill(); R(T.lamp, 7, 7, 2, 2, "#fff");
  frame(T.tank, "#bfe9f2"); R(T.tank, 2, 9, 12, 5, "#3aa0c8"); R(T.tank, 3, 3, 1, 5, "#fff");
  frame(T.crate, "#9aa3ad"); for (let i = 0; i < 4; i++) R(T.crate, 3, 4 + i * 2, 10, 1, "#e0452b"); R(T.crate, 12, 4, 1, 7, "#e0452b"); R(T.crate, 3, 5, 1, 1, "#e0452b"); R(T.crate, 3, 9, 1, 1, "#e0452b");
  frame(T.stativ, "#e8ecef"); R(T.stativ, 4, 2, 2, 12, "#2b2b2b"); R(T.stativ, 2, 12, 10, 2, "#2b2b2b"); R(T.stativ, 6, 5, 6, 1, "#555"); for (let y = 6; y < 11; y++) R(T.stativ, 10 + (y % 2), y, 1, 1, "#9aa3ad");
  frame(T.coil, "#9aa3ad"); for (let x = 3; x < 13; x += 2) R(T.coil, x, 3, 1, 10, "#c8742e"); R(T.coil, 2, 7, 12, 2, "#5a3a1a");
  frame(T.book, "#2f5d3a"); for (let i = 0; i < 4; i++) R(T.book, 3, 4 + i * 2, 4 + Math.floor(rnd() * 7), 1, "#e8f0e8"); R(T.book, 10, 10, 3, 2, "#ffe36a");
  // Braukessel
  noise(T.caul_side, "#3a3f46", 0.08); R(T.caul_side, 0, 0, 16, 2, "#59636e"); R(T.caul_side, 2, 13, 3, 3, "#222"); R(T.caul_side, 11, 13, 3, 3, "#222");
  for (const t of [T.caul_empty, T.caul_full]){ R(t, 0, 0, 16, 16, "#59636e"); R(t, 2, 2, 12, 12, "#22262b"); }
  for (let y = 3; y < 13; y++) for (let x = 3; x < 13; x++) P(T.caul_full, x, y, shade(potionColor, 0.8 + rnd() * 0.3));
  // Spielfigur (Forscherin/Forscher mit Kittel und Schutzbrille)
  R(T.skin, 0, 0, 16, 16, "#e8b48e");
  R(T.face, 0, 0, 16, 16, "#e8b48e"); R(T.face, 0, 0, 16, 4, "#5a3a22"); R(T.face, 2, 6, 12, 3, "#3aa0c8"); R(T.face, 3, 7, 3, 1, "#d9f3ff"); R(T.face, 10, 7, 3, 1, "#d9f3ff"); R(T.face, 6, 12, 4, 1, "#a0523a");
  R(T.hair, 0, 0, 16, 16, "#5a3a22");
  R(T.goggles, 0, 0, 16, 16, "#5a3a22"); R(T.goggles, 0, 6, 16, 3, "#2b2b2b");
  noise(T.coat, "#f4f4f4", 0.03); R(T.coat, 7, 0, 2, 16, "#d0d0d0"); R(T.coat, 10, 4, 3, 2, "#7b4fd6");
  noise(T.pants, "#2d3d6b", 0.06);
  // Gegner (Nebelwesen)
  noise(T.enemy, enemyColor, 0.18);
  noise(T.enemy_face, enemyColor, 0.18); R(T.enemy_face, 3, 4, 4, 4, "#fff"); R(T.enemy_face, 9, 4, 4, 4, "#fff"); R(T.enemy_face, 5, 6, 2, 2, "#111"); R(T.enemy_face, 9, 6, 2, 2, "#111");
  [[3,12],[4,11],[5,11],[6,12],[7,12],[8,11],[9,11],[10,12],[11,12],[12,11]].forEach(([x, y]) => R(T.enemy_face, x, y, 1, 1, "#111"));
  // Marker über Aufgabenblöcken
  R(T.marker, 0, 0, 16, 16, "#ffd23a"); R(T.marker, 0, 0, 16, 1, "#b8860b"); R(T.marker, 0, 15, 16, 1, "#b8860b"); R(T.marker, 0, 0, 1, 16, "#b8860b"); R(T.marker, 15, 0, 1, 16, "#b8860b");
  qmark.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === "X") R(T.marker, 4 + x, 4 + y, 1, 1, "#5a3a00"); }));
  // Trank (Flasche, transparent außen)
  R(T.potion, 6, 1, 4, 2, "#8a5a35"); R(T.potion, 6, 3, 4, 3, "#cfe8f0"); R(T.potion, 3, 6, 10, 9, "#cfe8f0"); R(T.potion, 4, 8, 8, 6, potionColor); R(T.potion, 5, 7, 2, 2, "#fff");
  R(T.particle, 0, 0, 16, 16, "#ffffff");
  atlasCanvas = c;
  return c;
}
function tileUV(t){ const e = 0.02 / AT; const u = (t % AT) / AT, v = Math.floor(t / AT) / AT; return [u + e, v + e, u + 1 / AT - e, v + 1 / AT - e]; }

// ======================================================================
//  WebGL
// ======================================================================
const canvas = $("gl");
const gl = canvas.getContext("webgl", { antialias: false, alpha: false }) || canvas.getContext("experimental-webgl");
let prog, loc, atlasTex;
function initGL(){
  const vs = `attribute vec3 aPos;attribute vec2 aUV;attribute float aShade;
  uniform mat4 uVP;uniform mat4 uM;uniform vec3 uCam;
  varying vec2 vUV;varying float vShade;varying float vDist;
  void main(){vec4 w=uM*vec4(aPos,1.0);gl_Position=uVP*w;vUV=aUV;vShade=aShade;vDist=distance(w.xyz,uCam);}`;
  const fs = `precision mediump float;uniform sampler2D uTex;uniform vec3 uFog;uniform vec2 uFogR;uniform vec4 uTint;uniform float uLight;
  varying vec2 vUV;varying float vShade;varying float vDist;
  void main(){vec4 c=texture2D(uTex,vUV);if(c.a<0.5)discard;vec3 col=c.rgb*vShade*uTint.rgb*uLight;
  float f=clamp((vDist-uFogR.x)/(uFogR.y-uFogR.x),0.0,1.0);gl_FragColor=vec4(mix(col,uFog,f),uTint.a);}`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); return s; };
  prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog); gl.useProgram(prog);
  loc = {}; ["aPos","aUV","aShade"].forEach(n => loc[n] = gl.getAttribLocation(prog, n));
  ["uVP","uM","uCam","uTex","uFog","uFogR","uTint","uLight"].forEach(n => loc[n] = gl.getUniformLocation(prog, n));
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  atlasTex = gl.createTexture();
}
function uploadAtlas(c){
  gl.bindTexture(gl.TEXTURE_2D, atlasTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
}
function makeMesh(data){ // data: Float32Array mit x,y,z,u,v,shade
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  return { buf: b, count: data.length / 6 };
}
function freeMesh(m){ if (m) gl.deleteBuffer(m.buf); }
function drawMesh(m, M, tint = [1,1,1,1]){
  if (!m || !m.count) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, m.buf);
  gl.enableVertexAttribArray(loc.aPos); gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(loc.aUV); gl.vertexAttribPointer(loc.aUV, 2, gl.FLOAT, false, 24, 12);
  gl.enableVertexAttribArray(loc.aShade); gl.vertexAttribPointer(loc.aShade, 1, gl.FLOAT, false, 24, 20);
  gl.uniformMatrix4fv(loc.uM, false, M); gl.uniform4fv(loc.uTint, tint);
  gl.drawArrays(gl.TRIANGLES, 0, m.count);
}

// --- Matrizen (spaltenweise) ---
const M4 = {
  ident(){ const m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; },
  mul(a, b){ const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++){ let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; },
  persp(fov, asp, n, f){ const t = 1 / Math.tan(fov / 2), m = new Float32Array(16); m[0] = t / asp; m[5] = t; m[10] = (f + n) / (n - f); m[11] = -1; m[14] = 2 * f * n / (n - f); return m; },
  look(e, c, u){ let z = [e[0]-c[0], e[1]-c[1], e[2]-c[2]]; let l = Math.hypot(...z); z = z.map(v => v / l);
    let x = [u[1]*z[2]-u[2]*z[1], u[2]*z[0]-u[0]*z[2], u[0]*z[1]-u[1]*z[0]]; l = Math.hypot(...x); x = x.map(v => v / l);
    const y = [z[1]*x[2]-z[2]*x[1], z[2]*x[0]-z[0]*x[2], z[0]*x[1]-z[1]*x[0]];
    return new Float32Array([x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]), -(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]), -(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]), 1]); },
  tr(x, y, z){ const m = M4.ident(); m[12] = x; m[13] = y; m[14] = z; return m; },
  sc(x, y, z){ const m = M4.ident(); m[0] = x; m[5] = y; m[10] = z; return m; },
  ry(a){ const m = M4.ident(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[2] = -s; m[8] = s; m[10] = c; return m; },
  rx(a){ const m = M4.ident(), c = Math.cos(a), s = Math.sin(a); m[5] = c; m[6] = s; m[9] = -s; m[10] = c; return m; },
  chain(...ms){ return ms.reduce((a, b) => M4.mul(a, b)); }
};

// --- Würfel-Flächen ---
// Reihenfolge: +x, -x, +y, -y, +z, -z
const FACES = [
  { n:[1,0,0],  s:0.8,  v:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]] },
  { n:[-1,0,0], s:0.8,  v:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]] },
  { n:[0,1,0],  s:1.0,  v:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]] },
  { n:[0,-1,0], s:0.5,  v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]] },
  { n:[0,0,1],  s:0.65, v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]] },
  { n:[0,0,-1], s:0.65, v:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]] }
];
function pushFace(arr, f, ox, oy, oz, tile, sx = 1, sy = 1, sz = 1, yTop = 1){
  const [u0, v0, u1, v1] = tileUV(tile);
  const uv = [[u0, v1], [u1, v1], [u1, v0], [u0, v0]];
  const idx = [0, 1, 2, 0, 2, 3];
  for (const i of idx){ const p = f.v[i]; arr.push(ox + p[0] * sx, oy + Math.min(p[1], yTop) * sy, oz + p[2] * sz, uv[i][0], uv[i][1], f.s); }
}
const boxCache = {};
function boxMesh(tiles){ // tiles: [px,nx,py,ny,pz,nz] – Einheitswürfel zentriert
  const key = tiles.join(","); if (boxCache[key]) return boxCache[key];
  const a = []; FACES.forEach((f, i) => pushFace(a, f, -0.5, -0.5, -0.5, tiles[i]));
  return boxCache[key] = makeMesh(new Float32Array(a));
}

// ======================================================================
//  Welt
// ======================================================================
const W = 44, H = 18, D = 44, WL = 3, CX = 22, CZ = 22, LH = 5;
const B = { AIR:0, GRASS:1, DIRT:2, STONE:3, SAND:4, WATER:5, LOG:6, LEAVES:7, PLANKS:8, LABFLOOR:9, SLOT:10, STATION:11, DONE:12, CAULDRON:13, PART:20 };
let BDEF = {};
function setupBlockDefs(){
  BDEF = {};
  const d = (id, side, top = side, bottom = side) => BDEF[id] = { side, top, bottom };
  d(B.GRASS, T.grass_side, T.grass_top, T.dirt); d(B.DIRT, T.dirt); d(B.STONE, T.stone); d(B.SAND, T.sand);
  d(B.WATER, T.water); d(B.LOG, T.log_side, T.log_top, T.log_top); d(B.LEAVES, T.leaves); d(B.PLANKS, T.planks);
  d(B.LABFLOOR, T.dirt, T.labfloor, T.dirt); d(B.SLOT, T.dirt, T.slotfloor, T.dirt);
  d(B.STATION, T.station); d(B.DONE, T.station_done); d(B.CAULDRON, T.caul_side, T.caul_empty, T.caul_side);
  ["bench","shelf","screen","gauge","lamp","tank","crate","stativ","coil","book"].forEach((n, i) => d(B.PART + i, T[n], T.labtop, T.labtop));
}
const PART_ID = n => B.PART + ["bench","shelf","screen","gauge","lamp","tank","crate","stativ","coil","book"].indexOf(n);
let world = new Uint8Array(W * H * D);
const wi = (x, y, z) => x + W * (z + D * y);
function getB(x, y, z){ x = Math.floor(x); y = Math.floor(y); z = Math.floor(z); if (x < 0 || z < 0 || x >= W || z >= D || y < 0) return B.STONE; if (y >= H) return B.AIR; return world[wi(x, y, z)]; }
function setB(x, y, z, v){ if (x < 0 || z < 0 || x >= W || z >= D || y < 0 || y >= H) return; world[wi(x, y, z)] = v; }
const opaque = id => id !== B.AIR && id !== B.WATER && id !== B.LEAVES;
const solid = id => id !== B.AIR && id !== B.WATER;

let G = null; // aktueller Spielzustand
let worldMesh = null, waterMesh = null;

function genWorld(level){
  world.fill(0);
  const rnd = mulberry(level.id * 977 + 13);
  // Wertrauschen
  const N = 12, grid = []; for (let i = 0; i < N * N; i++) grid.push(rnd());
  const vn = (x, z) => { const fx = x / W * (N - 1), fz = z / D * (N - 1); const ix = Math.floor(fx), iz = Math.floor(fz); const tx = fx - ix, tz = fz - iz;
    const s = t => t * t * (3 - 2 * t); const a = grid[iz * N + ix], b = grid[iz * N + ix + 1], c = grid[(iz + 1) * N + ix], d = grid[(iz + 1) * N + ix + 1];
    return (a + (b - a) * s(tx)) * (1 - s(tz)) + (c + (d - c) * s(tx)) * s(tz); };
  const hm = [];
  for (let z = 0; z < D; z++) for (let x = 0; x < W; x++){
    const r = Math.hypot(x - CX + 0.5, z - CZ + 0.5);
    let h = 4 + Math.floor(vn(x, z) * 4.2);
    if (r > 15) h -= Math.round((r - 15) * 0.9);
    if (Math.max(Math.abs(x - CX), Math.abs(z - CZ)) <= 6) h = LH;
    hm[z * W + x] = Math.max(1, Math.min(H - 6, h));
  }
  // Aufgabenblöcke
  const n = level.tasks.length; const stations = [];
  const off = rnd() * Math.PI * 2;
  for (let i = 0; i < n; i++){
    const a = off + i / n * Math.PI * 2; const r = 10.5 + rnd() * 3;
    const x = Math.round(CX + Math.sin(a) * r), z = Math.round(CZ + Math.cos(a) * r);
    let h = Math.max(WL + 1, hm[z * W + x]);
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) hm[(z + dz) * W + x + dx] = h;
    stations.push({ x, z, y: h + 1, task: i, done: false });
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
  }
  // Labor
  for (let dz = -5; dz <= 5; dz++) for (let dx = -5; dx <= 5; dx++) setB(CX + dx, LH, CZ + dz, B.LABFLOOR);
  for (let i = -5; i <= 5; i++){
    setB(CX + i, LH + 1, CZ - 5, B.PLANKS); setB(CX - 5, LH + 1, CZ + i, B.PLANKS); setB(CX + 5, LH + 1, CZ + i, B.PLANKS);
    if (Math.abs(i) > 1) setB(CX + i, LH + 1, CZ + 5, B.PLANKS);
  }
  for (const [x, z] of [[-5,-5],[5,-5],[-5,5],[5,5],[-2,5],[2,5]]) setB(CX + x, LH + 2, CZ + z, B.LOG);
  const slots = [[-3,-4],[-1,-4],[1,-4],[3,-4],[-4,-2],[4,-2],[-4,1],[4,1]].slice(0, n).map(([x, z]) => ({ x: CX + x, z: CZ + z, y: LH + 1, filled: false }));
  slots.forEach(s => setB(s.x, LH, s.z, B.SLOT));
  setB(CX, LH + 1, CZ, B.CAULDRON);
  stations.forEach(s => setB(s.x, s.y, s.z, B.STATION));
  // Bäume
  let trees = 0;
  for (let k = 0; k < 400 && trees < 16; k++){
    const x = 2 + Math.floor(rnd() * (W - 4)), z = 2 + Math.floor(rnd() * (D - 4));
    if (Math.max(Math.abs(x - CX), Math.abs(z - CZ)) < 11) continue;
    if (Math.abs(x - CX) < 5 && z < CZ) continue;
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
  const clouds = []; for (let i = 0; i < 9; i++) clouds.push({ x: rnd() * 70 - 13, z: rnd() * 70 - 13, w: 4 + rnd() * 6, d: 3 + rnd() * 5 });
  return { stations, slots, clouds };
}

function buildWorldMesh(){
  const a = [], w = [];
  for (let y = 0; y < H; y++) for (let z = 0; z < D; z++) for (let x = 0; x < W; x++){
    const id = world[wi(x, y, z)]; if (!id) continue;
    if (id === B.WATER){ if (getB(x, y + 1, z) !== B.WATER) pushFace(w, FACES[2], x, y - 0.15, z, T.water); continue; }
    const def = BDEF[id];
    const cauldronTop = id === B.CAULDRON ? (G && G.allParts ? T.caul_full : T.caul_empty) : null;
    FACES.forEach((f, i) => {
      const nb = getB(x + f.n[0], y + f.n[1], z + f.n[2]);
      if (opaque(nb) && !(id === B.LEAVES && nb === B.LEAVES && false)) return;
      if (id === B.LEAVES && nb === B.LEAVES) return;
      const t = i === 2 ? (cauldronTop ?? def.top) : i === 3 ? def.bottom : def.side;
      pushFace(a, f, x, y, z, t);
    });
  }
  freeMesh(worldMesh); freeMesh(waterMesh);
  worldMesh = makeMesh(new Float32Array(a)); waterMesh = makeMesh(new Float32Array(w));
}

// ======================================================================
//  Spielfigur, Kamera, Eingabe
// ======================================================================
const input = { mx: 0, mz: 0, keys: {}, jump: false, joyId: null, joyX: 0, joyY: 0, lookId: null, lookX: 0, lookY: 0, mouse: false };
function resetPlayer(){
  G.p = { x: CX + 0.5, y: LH + 1, z: CZ + 3.5, vy: 0, yaw: Math.PI, ground: false, walk: 0 };
  G.cam = { yaw: Math.PI, pitch: 0.5, dist: 6.5 };
}
function collides(x, y, z){
  const r = 0.3;
  for (const dy of [0.05, 0.9, 1.7]) for (const dx of [-r, r]) for (const dz of [-r, r]) if (solid(getB(x + dx, y + dy, z + dz))) return true;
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
  const sp = (inWater ? 2.4 : 4.6) * dt;
  const vx = (fx * mz + rx * mx) * sp, vz = (fz * mz + rz * mx) * sp;
  if (Math.abs(vx) + Math.abs(vz) > 0.0001){
    p.yaw = Math.atan2(vx, vz); p.walk += dt * 10;
    for (const [ax, az] of [[vx, 0], [0, vz]]){
      const nx = p.x + ax, nz = p.z + az;
      if (!collides(nx, p.y, nz)){ p.x = nx; p.z = nz; }
      else if (p.ground && !collides(nx, p.y + 1.01, nz) && !collides(p.x, p.y + 1.01, p.z)){ p.y += 1.01; p.x = nx; p.z = nz; }
    }
  } else p.walk *= 0.85;
  p.x = Math.max(0.5, Math.min(W - 0.5, p.x)); p.z = Math.max(0.5, Math.min(D - 0.5, p.z));
  if ((input.jump || input.keys.Space) && (p.ground || inWater)){ p.vy = inWater ? 4 : 7.2; p.ground = false; }
  input.jump = false;
  p.vy -= 20 * dt; if (inWater) p.vy = Math.max(p.vy, -2.5);
  let ny = p.y + p.vy * dt;
  if (p.vy < 0 && collides(p.x, ny, p.z)){ p.y = Math.floor(ny) + 1; p.vy = 0; p.ground = true; }
  else if (p.vy > 0 && collides(p.x, ny + 0.1, p.z)){ p.vy = 0; }
  else { p.y = ny; p.ground = false; }
  if (p.y < -5) resetPlayer();
}

function setupInput(){
  const isUI = e => e.target !== canvas;
  canvas.addEventListener("touchstart", e => {
    if (!G || G.paused) return;
    for (const t of e.changedTouches){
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
      if (t.identifier === input.joyId){
        let dx = t.clientX - input.joyX, dy = t.clientY - input.joyY; const l = Math.hypot(dx, dy), m = 55;
        if (l > m){ dx *= m / l; dy *= m / l; }
        $("joyKnob").style.transform = `translate(${dx}px,${dy}px)`;
        input.mx = dx / m; input.mz = -dy / m;
      } else if (t.identifier === input.lookId){ look(t.clientX - input.lookX, t.clientY - input.lookY); input.lookX = t.clientX; input.lookY = t.clientY; }
    }
    e.preventDefault();
  }, { passive: false });
  const end = e => { for (const t of e.changedTouches){ if (t.identifier === input.joyId){ input.joyId = null; input.mx = input.mz = 0; $("joy").style.display = "none"; } if (t.identifier === input.lookId) input.lookId = null; } };
  canvas.addEventListener("touchend", end); canvas.addEventListener("touchcancel", end);
  canvas.addEventListener("mousedown", e => { input.mouse = true; input.lookX = e.clientX; input.lookY = e.clientY; });
  window.addEventListener("mousemove", e => { if (input.mouse){ look(e.clientX - input.lookX, e.clientY - input.lookY); input.lookX = e.clientX; input.lookY = e.clientY; } });
  window.addEventListener("mouseup", () => input.mouse = false);
  window.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT") return;
    input.keys[e.code] = true;
    if (e.code === "KeyE" && G && !G.paused && !$("bAct").classList.contains("hidden")) $("bAct").click();
    if (e.code === "Space") e.preventDefault();
  });
  window.addEventListener("keyup", e => input.keys[e.code] = false);
  $("bJump").addEventListener("touchstart", e => { input.jump = true; e.preventDefault(); }, { passive: false });
  $("bJump").addEventListener("mousedown", () => input.jump = true);
  document.addEventListener("gesturestart", e => e.preventDefault());
  document.addEventListener("dblclick", e => e.preventDefault());
}
function look(dx, dy){ if (!G) return; G.cam.yaw -= dx * 0.0085; G.cam.pitch = Math.max(0.05, Math.min(1.25, G.cam.pitch + dy * 0.006)); }

// ======================================================================
//  Rendern
// ======================================================================
let VP, camPos;
function resize(){
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  canvas.width = Math.floor(window.innerWidth * dpr); canvas.height = Math.floor(window.innerHeight * dpr);
  gl.viewport(0, 0, canvas.width, canvas.height);
}
function drawBox(x, y, z, sx, sy, sz, tiles, yaw = 0, pre = null, tint){
  let M = M4.chain(M4.tr(x, y, z), M4.ry(yaw));
  if (pre) M = M4.mul(M, pre);
  M = M4.mul(M, M4.sc(sx, sy, sz));
  drawMesh(boxMesh(tiles), M, tint);
}
function drawPlayer(){
  const p = G.p, s = Math.sin(p.walk) * 0.7 * Math.min(1, Math.abs(input.mx) + Math.abs(input.mz) + (input.keys.KeyW || input.keys.KeyS || input.keys.KeyA || input.keys.KeyD ? 1 : 0) + 0.0001);
  const base = M4.chain(M4.tr(p.x, p.y, p.z), M4.ry(p.yaw));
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
  drawMesh(boxMesh([T.goggles, T.goggles, T.hair, S, T.face, T.hair]), M4.chain(base, M4.tr(0, 1.68, 0), M4.sc(0.48, 0.48, 0.48)));
}
function render(t){
  const th = G.level.theme;
  const sky = hexRgb(th.sky).map(v => v / 255);
  const enemyAlive = G.enemy && !G.enemy.gone;
  const fogFar = enemyAlive ? 52 : 90, fogNear = enemyAlive ? 14 : 40;
  const fogC = hexRgb(enemyAlive ? th.fog : th.sky).map(v => v / 255);
  gl.clearColor(fogC[0], fogC[1], fogC[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  const p = G.p, c = G.cam;
  const target = [p.x, p.y + 1.5, p.z];
  const dir = [-Math.sin(c.yaw) * Math.cos(c.pitch), Math.sin(c.pitch), -Math.cos(c.yaw) * Math.cos(c.pitch)];
  let d = 1.0; while (d < c.dist){ const q = [target[0] + dir[0] * d, target[1] + dir[1] * d, target[2] + dir[2] * d]; if (solid(getB(q[0], q[1], q[2]))) break; d += 0.2; }
  d = Math.max(2.4, d - 0.3);
  camPos = [target[0] + dir[0] * d, target[1] + dir[1] * d, target[2] + dir[2] * d];
  const P = M4.persp(1.05, canvas.width / canvas.height, 0.1, 160);
  VP = M4.mul(P, M4.look(camPos, target, [0, 1, 0]));
  gl.useProgram(prog);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, atlasTex); gl.uniform1i(loc.uTex, 0);
  gl.uniformMatrix4fv(loc.uVP, false, VP); gl.uniform3fv(loc.uCam, camPos);
  gl.uniform3fv(loc.uFog, fogC); gl.uniform2f(loc.uFogR, fogNear, fogFar); gl.uniform1f(loc.uLight, th.light || 1);
  drawMesh(worldMesh, M4.ident());
  // Wolken
  const cl = T.cloud;
  G.clouds.forEach(k => drawBox(((k.x + t * 0.4) % 80) - 18, 24, k.z, k.w, 1, k.d, [cl,cl,cl,cl,cl,cl], 0, null, [1,1,1,1]));
  drawPlayer();
  // Marker über offenen Aufgabenblöcken
  const mk = T.marker;
  G.stations.forEach(s => { if (!s.done) drawBox(s.x + 0.5, s.y + 1.9 + Math.sin(t * 2 + s.x) * 0.15, s.z + 0.5, 0.5, 0.5, 0.5, [mk,mk,mk,mk,mk,mk], t * 1.5); });
  if (G.allParts && !G.potion && !G.potionUsed){ drawBox(CX + 0.5, LH + 2.9 + Math.sin(t * 2) * 0.15, CZ + 0.5, 0.5, 0.5, 0.5, [mk,mk,mk,mk,mk,mk], t * 1.5); }
  // Gegner
  if (G.enemy && !G.enemy.gone){
    const e = G.enemy, E = T.enemy, F = T.enemy_face;
    const sc = e.dying ? Math.max(0, 1 - e.dying) : 1;
    const ang = Math.atan2(p.x - e.x, p.z - e.z);
    drawBox(e.x, e.y + Math.sin(t * 2.2) * 0.3, e.z, 2.2 * sc, 2.0 * sc, 2.2 * sc, [E,E,E,E,F,E], ang, null, e.dying ? [1.4,1.4,1.4,1] : [1,1,1,1]);
    for (let i = 0; i < 4; i++){ const a = t * 0.8 + i * Math.PI / 2; drawBox(e.x + Math.sin(a) * 1.7 * sc, e.y + 0.4 + Math.sin(t * 3 + i) * 0.4, e.z + Math.cos(a) * 1.7 * sc, 0.7 * sc, 0.7 * sc, 0.7 * sc, [E,E,E,E,E,E], a); }
  }
  // Wurf-Trank
  if (G.throwFx){ const f = G.throwFx, Pt = T.potion; drawBox(f.x, f.y, f.z, 0.45, 0.45, 0.45, [Pt,Pt,Pt,Pt,Pt,Pt], t * 8); }
  // Partikel
  const pt = T.particle;
  G.parts.forEach(q => drawBox(q.x, q.y, q.z, q.s, q.s, q.s, [pt,pt,pt,pt,pt,pt], q.r, null, q.c));
  // Wasser zuletzt
  gl.enable(gl.BLEND); gl.depthMask(false);
  drawMesh(waterMesh, M4.ident(), [1, 1, 1, 0.78]);
  gl.depthMask(true); gl.disable(gl.BLEND);
}

// ======================================================================
//  Spiel-Logik
// ======================================================================
function startLevel(lv){
  const level = LEVELS.find(l => l.id === lv);
  G = { level, stations: [], slots: [], parts: [], paused: true, mistakes: 0, collected: [], allParts: false, potion: false, potionUsed: false, enemy: null, throwFx: null, time: 0 };
  setupBlockDefs();
  const w = genWorld(level); Object.assign(G, w);
  uploadAtlas(buildAtlas(level.theme, level.potion.color, level.enemy.color));
  buildWorldMesh(); resetPlayer();
  G.enemy = { x: CX + 0.5, y: LH + 9, z: CZ - 19, gone: false, dying: 0, active: false };
  $("screen-levels").classList.add("hidden"); $("screen-start").classList.add("hidden"); $("hud").classList.remove("hidden");
  $("joyHint").classList.remove("hidden");
  updateHUD(); buildHotbar();
  showModal(`<span class="tag">${esc(level.klasse)}</span><h2>Level ${level.id}: ${esc(level.title)}</h2>
    <p class="q" style="font-weight:400">${esc(level.intro)}</p>
    <p class="small"><b>Steuerung:</b> Links auf den Bildschirm tippen und ziehen = laufen. Rechts wischen = umschauen. ⤒ = springen. Der gelbe Pfeil oben zeigt dir den Weg. Am Computer: WASD, Maus ziehen, Leertaste, E.</p>
    <div class="actions"><button class="btn purple" onclick="openBook('K')">Kompetenzen ansehen</button><button class="btn green" onclick="closeModal()">Los geht’s!</button></div>`);
}
function updateHUD(){
  const n = G.level.tasks.length, got = G.collected.length;
  let goal = got < n ? `Laborteile: <b>${got}/${n}</b>` : !G.potion && !G.potionUsed ? "<b>Labor komplett!</b> Braue den Trank am Braukessel." : G.potion ? `Wirf den <b>${esc(G.level.potion.name)}</b> auf den ${esc(G.level.enemy.name)}!` : "<b>Level geschafft!</b>";
  $("lvlinfo").innerHTML = `Level ${G.level.id} · ${esc(G.level.title)}<br>${goal}`;
}
function buildHotbar(){
  const hb = $("hotbar"); hb.innerHTML = "";
  const url = atlasCanvas.toDataURL(); const size = 44;
  const icon = (el, tile) => { el.style.backgroundImage = `url(${url})`; el.style.backgroundSize = `${AT * size}px ${AT * size}px`; el.style.backgroundPosition = `-${(tile % AT) * size}px -${Math.floor(tile / AT) * size}px`; };
  G.level.tasks.forEach((tk, i) => {
    const s = document.createElement("div"); s.className = "slot"; s.title = tk.part.name;
    if (G.collected.includes(i)) icon(s, T[tk.part.tile]); else s.classList.add("empty");
    hb.appendChild(s);
  });
  const s = document.createElement("div"); s.className = "slot potion"; s.title = G.level.potion.name;
  if (G.potion) icon(s, T.potion); else s.classList.add("empty");
  hb.appendChild(s);
}
let toastTimer;
function toast(msg, ms = 2600){ const el = $("toast"); el.innerHTML = msg; el.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), ms); }
function burst(x, y, z, color, n = 28){
  const c = hexRgb(color).map(v => v / 255).concat([1]);
  for (let i = 0; i < n; i++) G.parts.push({ x, y, z, vx: (Math.random() - 0.5) * 6, vy: Math.random() * 6 + 2, vz: (Math.random() - 0.5) * 6, s: 0.12 + Math.random() * 0.15, r: Math.random() * 6, life: 1 + Math.random() * 0.6, c });
}

// --- Interaktion ---
function nearest(){
  const p = G.p; let best = null, bd = 1e9;
  G.stations.forEach(s => { if (s.done) return; const d = Math.hypot(s.x + 0.5 - p.x, s.z + 0.5 - p.z); if (d < bd){ bd = d; best = { kind: "station", s, d, x: s.x + 0.5, z: s.z + 0.5 }; } });
  return best;
}
function updateInteraction(){
  const p = G.p, b = $("bAct");
  let act = null;
  const st = nearest();
  if (st && st.d < 2.6 && Math.abs(p.y - st.s.y) < 2.5) act = { label: "Aufgabe lösen", fn: () => openStation(st.s) };
  const dc = Math.hypot(CX + 0.5 - p.x, CZ + 0.5 - p.z);
  if (!act && dc < 2.4 && !G.potionUsed && !G.potion) act = { label: G.allParts ? "Trank brauen" : "Braukessel", fn: () => G.allParts ? openBrew() : toast(`Dir fehlen noch ${G.level.tasks.length - G.collected.length} Laborteile.`) };
  if (!act && G.potion && G.enemy.active){ const de = Math.hypot(G.enemy.x - p.x, G.enemy.z - p.z); if (de < 11) act = { label: "Trank werfen!", fn: throwPotion }; }
  if (act){ b.textContent = act.label; b.onclick = () => { if (!G.paused) act.fn(); }; b.classList.remove("hidden"); } else b.classList.add("hidden");
  // Kompass
  let tx, tz, txt;
  if (st){ tx = st.x; tz = st.z; txt = `Aufgabenblock · ${Math.round(st.d)} m`; }
  else if (!G.potion && !G.potionUsed){ tx = CX + 0.5; tz = CZ + 0.5; txt = `Braukessel · ${Math.round(dc)} m`; }
  else if (G.potion){ tx = G.enemy.x; tz = G.enemy.z; txt = `${G.level.enemy.name} · ${Math.round(Math.hypot(tx - p.x, tz - p.z))} m`; }
  if (tx !== undefined){
    const ang = Math.atan2(tx - p.x, tz - p.z) - G.cam.yaw;
    $("arrow").style.transform = `rotate(${-ang * 180 / Math.PI}deg)`; $("ctext").textContent = txt; $("compass").classList.remove("hidden");
  } else $("compass").classList.add("hidden");
}
function openStation(s){
  const tk = G.level.tasks[s.task];
  runTask(tk, `Aufgabe ${s.task + 1} von ${G.level.tasks.length}`, () => {
    s.done = true; setB(s.x, s.y, s.z, B.DONE);
    const slot = G.slots.find(q => !q.filled); slot.filled = true;
    setB(slot.x, slot.y, slot.z, PART_ID(tk.part.tile)); setB(slot.x, LH, slot.z, B.LABFLOOR);
    G.collected.push(s.task);
    if (G.collected.length === G.level.tasks.length) G.allParts = true;
    buildWorldMesh(); buildHotbar(); updateHUD();
    burst(s.x + 0.5, s.y + 1, s.z + 0.5, "#ffe36a"); burst(slot.x + 0.5, slot.y + 0.8, slot.z + 0.5, "#7b4fd6", 18);
    toast(G.allParts ? `Neues Laborteil: ${esc(tk.part.name)}<br>Dein Labor ist komplett! Geh zum Braukessel.` : `Neues Laborteil: ${esc(tk.part.name)}<br>Es steht jetzt in deinem Labor.`, 3500);
  }, `Belohnung: <b>${esc(tk.part.name)}</b>`);
}
function openBrew(){
  const fin = G.level.final; let i = 0;
  showModal(`<span class="tag">Brau-Protokoll</span><h2>${esc(G.level.potion.name)}</h2><p class="q" style="font-weight:400">${esc(fin.intro)}</p>
    <div class="actions"><button class="btn" onclick="closeModal()">Später</button><button class="btn green" id="bBrewGo">Brauen beginnen</button></div>`);
  $("bBrewGo").onclick = function next(){
    if (i >= fin.steps.length){
      G.potion = true; buildHotbar(); updateHUD(); burst(CX + 0.5, LH + 2, CZ + 0.5, G.level.potion.color, 40);
      G.enemy.active = true;
      closeModal(); toast(`Du hast den ${esc(G.level.potion.name)} gebraut!<br>Der ${esc(G.level.enemy.name)} kommt näher …`, 3800);
      return;
    }
    const st = fin.steps[i];
    runTask(st, `Brau-Schritt ${i + 1} von ${fin.steps.length}`, () => { i++; next(); }, null, true);
  };
}
function throwPotion(){
  const p = G.p, e = G.enemy; G.potion = false; buildHotbar();
  G.throwFx = { x: p.x, y: p.y + 1.6, z: p.z, sx: p.x, sy: p.y + 1.6, sz: p.z, t: 0 };
  $("bAct").classList.add("hidden");
}
function updateFx(dt){
  G.parts.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.vy -= 12 * dt; q.r += dt * 4; q.life -= dt; });
  G.parts = G.parts.filter(q => q.life > 0);
  const e = G.enemy;
  if (e.active && !e.dying){
    const tx = CX + 0.5, tz = CZ - 13; const dx = tx - e.x, dz = tz - e.z, dy = (LH + 3) - e.y, l = Math.hypot(dx, dz);
    if (l > 0.3){ e.x += dx / l * dt * 2.2; e.z += dz / l * dt * 2.2; } e.y += dy * dt * 0.8;
  }
  if (G.throwFx){
    const f = G.throwFx; f.t += dt / 0.9; const k = Math.min(1, f.t);
    f.x = f.sx + (e.x - f.sx) * k; f.z = f.sz + (e.z - f.sz) * k; f.y = f.sy + (e.y - f.sy) * k + Math.sin(k * Math.PI) * 3;
    if (k >= 1){ G.throwFx = null; e.dying = 0.001; burst(e.x, e.y, e.z, G.level.potion.color, 60); burst(e.x, e.y, e.z, G.level.enemy.color, 40); }
  }
  if (e.dying){ e.dying += dt / 1.6; if (e.dying >= 1 && !e.gone){ e.gone = true; G.potionUsed = true; updateHUD(); setTimeout(levelDone, 900); } }
}
function levelDone(){
  const lv = G.level.id, code = makeCode(Player.name, lv);
  Player.done[lv] = true; Player.codes[lv] = code;
  showModal(`<span class="tag">Geschafft!</span><h2>Level ${lv} abgeschlossen</h2>
    <p class="q" style="font-weight:400">Der ${esc(G.level.enemy.name)} hat sich aufgelöst – dein ${esc(G.level.potion.name)} hat gewirkt!</p>
    <p>Fehlversuche in diesem Level: <b>${G.mistakes}</b></p>
    <div class="px" style="background:#fff;text-align:center;padding:14px;margin:10px 0"><div class="small">Dein Level-Code</div><div class="code" style="font-size:34px">${code}</div><div class="small">gilt für: ${esc(Player.name)}</div></div>
    <p class="small">Schreib dir den Code auf oder mach ein Foto. Damit kannst du auf jedem iPad weiterspielen, und deine Lehrkraft sieht, dass du das Level geschafft hast.</p>
    <div class="actions"><button class="btn green" onclick="toLevels()">Zur Levelauswahl</button></div>`);
}

// ======================================================================
//  Aufgaben-Dialog
// ======================================================================
function chartSVG(c){
  const Wd = 420, Ht = 260, L = 56, Rm = 14, Tp = 14, Bm = 46;
  const X = v => L + (v - c.x.min) / (c.x.max - c.x.min) * (Wd - L - Rm);
  const Y = v => Ht - Bm - (v - c.y.min) / (c.y.max - c.y.min) * (Ht - Tp - Bm);
  let s = `<svg class="chart" viewBox="0 0 ${Wd} ${Ht}" width="${Wd}" height="${Ht}" font-family="system-ui,sans-serif" font-size="12">`;
  const steps = (a) => { const out = []; for (let v = a.min; v <= a.max + 1e-9; v += a.step) out.push(+v.toFixed(6)); return out; };
  steps(c.x).forEach(v => { s += `<line x1="${X(v)}" y1="${Tp}" x2="${X(v)}" y2="${Ht - Bm}" stroke="#e3e3e3"/><text x="${X(v)}" y="${Ht - Bm + 16}" text-anchor="middle">${fmt(v)}</text>`; });
  steps(c.y).forEach(v => { s += `<line x1="${L}" y1="${Y(v)}" x2="${Wd - Rm}" y2="${Y(v)}" stroke="#e3e3e3"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${fmt(v)}</text>`; });
  s += `<line x1="${L}" y1="${Ht - Bm}" x2="${Wd - Rm}" y2="${Ht - Bm}" stroke="#222" stroke-width="2"/><line x1="${L}" y1="${Tp}" x2="${L}" y2="${Ht - Bm}" stroke="#222" stroke-width="2"/>`;
  s += `<text x="${(L + Wd - Rm) / 2}" y="${Ht - 8}" text-anchor="middle" font-weight="700">${esc(c.x.label)}</text>`;
  s += `<text transform="translate(14 ${(Tp + Ht - Bm) / 2}) rotate(-90)" text-anchor="middle" font-weight="700">${esc(c.y.label)}</text>`;
  (c.lines || []).forEach(l => { s += `<polyline fill="none" stroke="${l.color || "#c0392b"}" stroke-width="2" stroke-dasharray="6 4" points="${l.pts.map(q => X(q[0]) + "," + Y(q[1])).join(" ")}"/>`; });
  (c.curves || []).forEach(cv => { const f = new Function("x", "return " + cv.f); const pts = []; for (let i = 0; i <= 60; i++){ const x = cv.from + (cv.to - cv.from) * i / 60; const y = f(x); if (y <= c.y.max) pts.push(X(x) + "," + Y(y)); } s += `<polyline fill="none" stroke="#c0392b" stroke-width="2" stroke-dasharray="6 4" points="${pts.join(" ")}"/>`; });
  c.series.forEach((se, k) => {
    const col = se.color || "#2b6cb0";
    if (se.line) s += `<polyline fill="none" stroke="${col}" stroke-width="2" points="${se.pts.map(q => X(q[0]) + "," + Y(q[1])).join(" ")}"/>`;
    se.pts.forEach(q => s += `<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="4.5" fill="${col}"/>`);
    if (se.name){ const lx = L + 14 + k * 70; s += `<circle cx="${lx}" cy="${Tp + 10}" r="5" fill="${col}"/><text x="${lx + 9}" y="${Tp + 14}" font-weight="700">${esc(se.name)}</text>`; }
  });
  return s + "</svg>";
}
function tableHTML(t){ return `<table class="dt"><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr>${t.rows.map(r => `<tr>${r.map((v, i) => i ? `<td>${esc(v)}</td>` : `<th>${esc(v)}</th>`).join("")}</tr>`).join("")}</table>`; }

function runTask(tk, tag, onSuccess, reward, isBrew){
  G.paused = true;
  const card = $("modalCard");
  let html = `<span class="tag">${esc(tag)}</span><h2>${esc(tk.title)}</h2><div class="q">${esc(tk.q)}</div>`;
  if (tk.chart) html += chartSVG(tk.chart);
  if (tk.table) html += tableHTML(tk.table);
  html += `<div id="tArea"></div><div id="tFb"></div><div class="actions" id="tAct"></div>`;
  card.innerHTML = html; $("modal").classList.remove("hidden"); card.scrollTop = 0;
  const area = $("tArea"), act = $("tAct"), fb = $("tFb");
  let check = null;
  const btn = (label, cls, fn) => { const b = document.createElement("button"); b.className = "btn " + cls; b.innerHTML = label; b.onclick = fn; act.appendChild(b); return b; };
  const success = () => {
    fb.innerHTML = `<div class="fb ok"><b>Richtig!</b> ${esc(tk.explain)}${reward ? `<br>${reward}` : ""}</div>`;
    act.innerHTML = ""; area.querySelectorAll("button,input,select").forEach(e => e.disabled = true);
    btn(isBrew ? "Weiter brauen" : "Weiter", "green", () => { closeModal(); onSuccess(); });
    fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
  const fail = (extra = "") => {
    G.mistakes++;
    fb.innerHTML = `<div class="fb bad"><b>Noch nicht ganz.</b> ${extra}Tipp: ${esc(tk.hint)}</div>`;
    fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
  if (tk.type === "mc"){
    const order = shuffle(tk.options.map((_, i) => i));
    area.innerHTML = `<div class="opts">${order.map(i => `<button class="opt" data-i="${i}">${esc(tk.options[i])}</button>`).join("")}</div>`;
    area.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      area.querySelectorAll(".opt").forEach(x => x.classList.remove("bad"));
      if (+b.dataset.i === tk.correct){ b.classList.add("ok"); success(); } else { b.classList.add("bad"); fail(); }
    });
  }
  if (tk.type === "multi"){
    const order = shuffle(tk.options.map((_, i) => i)); const sel = new Set();
    area.innerHTML = `<p class="small">Mehrere Antworten können richtig sein.</p><div class="opts">${order.map(i => `<button class="opt" data-i="${i}">☐ ${esc(tk.options[i])}</button>`).join("")}</div>`;
    area.querySelectorAll(".opt").forEach(b => b.onclick = () => { const i = +b.dataset.i; sel.has(i) ? sel.delete(i) : sel.add(i); b.classList.toggle("sel"); b.innerHTML = (sel.has(i) ? "☑ " : "☐ ") + esc(tk.options[i]); });
    check = () => { const ok = sel.size === tk.correct.length && tk.correct.every(i => sel.has(i)); ok ? success() : fail(sel.size < tk.correct.length ? "Es fehlt noch etwas oder etwas ist falsch. " : "Mindestens eine Auswahl passt nicht. "); };
  }
  if (tk.type === "order"){
    let pool = shuffle(tk.items.map((_, i) => i)); const chosen = [];
    while (pool.every((v, i) => v === i) && pool.length > 1) pool = shuffle(pool);
    const draw = () => {
      area.innerHTML = `<div class="ordwrap"><div class="ordcol"><h4>Tippe die Schritte der Reihe nach an:</h4>${pool.map(i => `<button class="opt" data-p="${i}">${esc(tk.items[i])}</button>`).join("") || "<p class='small'>Alle eingeordnet.</p>"}</div>
        <div class="ordcol"><h4>Deine Reihenfolge (antippen zum Zurücklegen):</h4>${chosen.map((i, k) => `<button class="opt sel" data-c="${i}"><span class="num">${k + 1}</span>${esc(tk.items[i])}</button>`).join("")}</div></div>`;
      area.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { const i = +b.dataset.p; pool = pool.filter(x => x !== i); chosen.push(i); draw(); });
      area.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { const i = +b.dataset.c; chosen.splice(chosen.indexOf(i), 1); pool.push(i); draw(); });
    };
    draw();
    check = () => { if (pool.length) { fb.innerHTML = `<div class="fb bad">Ordne zuerst alle Schritte ein.</div>`; return; } chosen.every((v, i) => v === i) ? success() : fail(`${chosen.filter((v, i) => v === i).length} von ${chosen.length} stehen an der richtigen Stelle. `); };
  }
  if (tk.type === "cloze"){
    let t = esc(tk.text);
    tk.gaps.forEach((g, k) => { const o = shuffle(g.map((_, i) => i)); t = t.replace(`{${k}}`, `<select data-g="${k}"><option value="">…</option>${o.map(i => `<option value="${i}">${esc(g[i])}</option>`).join("")}</select>`); });
    area.innerHTML = `<div class="cloze">${t}</div>`;
    check = () => { const s = [...area.querySelectorAll("select")]; if (s.some(x => x.value === "")){ fb.innerHTML = `<div class="fb bad">Fülle zuerst alle Lücken aus.</div>`; return; } s.every(x => +x.value === tk.answers[+x.dataset.g]) ? success() : fail(); };
  }
  if (tk.type === "num"){
    area.innerHTML = `<div class="numrow"><input class="inp" id="tNum" inputmode="decimal" autocomplete="off" placeholder="Zahl eingeben"><b>${esc(tk.unit)}</b></div><p class="small">Komma oder Punkt sind beide erlaubt.</p>`;
    const inp = $("tNum"); inp.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    check = () => { const v = parseFloat(inp.value.replace(",", ".").replace(/\s/g, "")); if (isNaN(v)){ fb.innerHTML = `<div class="fb bad">Gib eine Zahl ein.</div>`; return; } Math.abs(v - tk.answer) <= tk.tol + 1e-9 ? success() : fail(); };
  }
  if (tk.type === "match"){
    const order = shuffle(tk.items.map((_, i) => i)); const ch = {};
    area.innerHTML = order.map(i => `<div class="mrow" data-r="${i}"><div class="mtext">${esc(tk.items[i])}</div>${tk.categories.map((c, k) => `<button class="mbtn" data-i="${i}" data-k="${k}">${esc(c)}</button>`).join("")}</div>`).join("");
    area.querySelectorAll(".mbtn").forEach(b => b.onclick = () => { const i = +b.dataset.i; ch[i] = +b.dataset.k; area.querySelectorAll(`.mbtn[data-i="${i}"]`).forEach(x => x.classList.toggle("sel", x === b)); area.querySelector(`.mrow[data-r="${i}"]`).classList.remove("bad"); });
    check = () => {
      if (Object.keys(ch).length < tk.items.length){ fb.innerHTML = `<div class="fb bad">Ordne zuerst alle Aussagen zu.</div>`; return; }
      let wrong = 0; tk.items.forEach((_, i) => { const bad = ch[i] !== tk.answers[i]; if (bad) wrong++; area.querySelector(`.mrow[data-r="${i}"]`).classList.toggle("bad", bad); });
      wrong ? fail(`${wrong} Zuordnung${wrong > 1 ? "en sind" : " ist"} rot markiert. `) : success();
    };
  }
  btn("Abbrechen", "", () => closeModal());
  if (check) btn("Prüfen", "blue", () => check());
}

// ======================================================================
//  Modale Fenster, Forscherbuch, Bildschirme
// ======================================================================
function showModal(html){ if (G) G.paused = true; $("modalCard").innerHTML = html; $("modal").classList.remove("hidden"); $("modalCard").scrollTop = 0; }
function closeModal(){ $("modal").classList.add("hidden"); if (G) G.paused = false; }
let bookSel = "K";
function openBook(sel){
  if (G) G.paused = true;
  if (sel) bookSel = sel;
  const lvl = G ? G.level : null;
  const entries = [];
  if (lvl) entries.push({ id: "K", title: `Kompetenzen Level ${lvl.id}`, sub: lvl.klasse, html: `<h3>Das lernst du in Level ${lvl.id}</h3><ul>${lvl.kompetenzen.map(k => `<li>${esc(k)}</li>`).join("")}</ul>` });
  BOOK.forEach(b => entries.push({ id: b.id, title: b.title, sub: `ab Level ${b.level}` + (lvl && b.level === lvl.id ? " · NEU" : ""), html: `<h3>${esc(b.title)}</h3>` + b.html }));
  entries.push({ id: "ALL", title: "Alle Level im Überblick", sub: "Kompetenzen 6–12", html: LEVELS.map(l => `<h4>Level ${l.id} (${esc(l.klasse)}): ${esc(l.title)}</h4><ul>${l.kompetenzen.map(k => `<li>${esc(k)}</li>`).join("")}</ul>`).join("") });
  if (!entries.find(e => e.id === bookSel)) bookSel = entries[0].id;
  $("toc").innerHTML = entries.map(e => `<button data-id="${e.id}" class="${e.id === bookSel ? "sel" : ""}">${esc(e.title)}<small>${esc(e.sub)}</small></button>`).join("");
  $("page").innerHTML = entries.find(e => e.id === bookSel).html; $("page").scrollTop = 0;
  $("toc").querySelectorAll("button").forEach(b => b.onclick = () => openBook(b.dataset.id));
  $("bookModal").classList.remove("hidden");
}
function closeBook(){ $("bookModal").classList.add("hidden"); if (G && $("modal").classList.contains("hidden")) G.paused = false; }

const Player = { name: "", done: {}, codes: {}, teacher: false };
function maxUnlocked(){ if (Player.teacher) return 12; let m = 6; LEVELS.forEach(l => { if (Player.done[l.id]) m = Math.max(m, l.id + 1); }); return Math.min(12, m); }
function toLevels(){
  closeModal(); $("hud").classList.add("hidden"); G = null;
  $("screen-start").classList.add("hidden"); $("screen-levels").classList.remove("hidden");
  $("lvHello").textContent = `Hallo ${Player.name}!` + (Player.teacher ? " (Lehrkraft-Modus: alle Level offen)" : " Wähle ein Level.");
  const mu = maxUnlocked();
  $("lvGrid").innerHTML = LEVELS.map(l => {
    const done = Player.done[l.id], open = l.id <= mu;
    return `<button class="lvl ${done ? "done" : open ? "open" : "locked"}" data-l="${l.id}" ${open ? "" : "disabled"}><b>Level ${l.id}</b><span>${esc(l.klasse)}</span><span>${esc(l.title)}</span><span>${done ? "✔ geschafft · " + (Player.codes[l.id] || "") : open ? "▶ spielbar" : "🔒 erst Level " + (l.id - 1) + " schaffen"}</span></button>`;
  }).join("");
  $("lvGrid").querySelectorAll(".lvl").forEach(b => b.onclick = () => startLevel(+b.dataset.l));
  const codes = Object.keys(Player.codes).sort((a, b) => a - b).map(k => Player.codes[k]);
  $("lvCodes").innerHTML = codes.length ? `Deine Codes: <span class="code">${codes.join("  ")}</span> – notiere sie dir!` : "";
}
function login(){
  const name = $("inName").value.trim().replace(/\s+/g, " ");
  const codes = $("inCodes").value.trim();
  if (fnv(codes.toUpperCase().replace(/\s/g, "")) === LEHRKRAFT_HASH){ Player.name = name || "Lehrkraft"; Player.teacher = true; Player.done = {}; Player.codes = {}; toLevels(); return; }
  if (name.length < 3 || !/\s/.test(name)){ $("startMsg").textContent = "Bitte gib deinen Vor- und Nachnamen ein."; return; }
  const r = parseCodes(name, codes);
  Player.name = name; Player.teacher = false; Player.done = r.done; Player.codes = {};
  Object.keys(r.done).forEach(l => Player.codes[l] = makeCode(name, +l));
  if (r.bad){ $("startMsg").textContent = `${r.bad} Code(s) passen nicht zu diesem Namen. Prüfe die Schreibweise.`; if (!Object.keys(r.done).length) return; }
  toLevels();
}
function menu(){
  showModal(`<h2>Menü</h2>
    <p class="small"><b>Steuerung iPad:</b> links tippen und ziehen = laufen, rechts wischen = umschauen, ⤒ = springen.<br><b>Computer:</b> WASD oder Pfeiltasten, Maus ziehen, Leertaste, E.</p>
    <p class="small">Achtung: Wenn du das Level verlässt, beginnt es beim nächsten Mal von vorn. Nur geschaffte Level bekommen einen Code.</p>
    <div class="actions"><button class="btn" onclick="toLevels()">Level verlassen</button><button class="btn green" onclick="closeModal()">Weiterspielen</button></div>`);
}

// ======================================================================
//  Hauptschleife & Start
// ======================================================================
let last = performance.now();
function loop(now){
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (G){
    G.time += dt;
    if (!G.paused){ updatePlayer(dt); updateInteraction(); }
    updateFx(dt);
    render(G.time);
  }
  requestAnimationFrame(loop);
}
function boot(){
  if (!gl){ document.body.innerHTML = "<p style='color:#fff;padding:20px'>Dieses Gerät unterstützt kein WebGL. Bitte öffne das Spiel in Safari oder Chrome.</p>"; return; }
  initGL(); resize(); window.addEventListener("resize", resize); setupInput();
  $("bStart").onclick = login;
  $("inCodes").addEventListener("keydown", e => { if (e.key === "Enter") login(); });
  $("bTeacher").onclick = () => $("teacherBox").classList.toggle("hidden");
  $("bCheck").onclick = () => {
    const n = $("tName").value.trim().replace(/\s+/g, " "), c = $("tCode").value.trim().toUpperCase();
    const m = c.match(/L?(\d{1,2})-([A-Z0-9]{4})/);
    if (!m){ $("tMsg").textContent = "Format: L6-ABCD"; return; }
    const ok = makeCode(n, +m[1]) === "L" + m[1] + "-" + m[2];
    $("tMsg").innerHTML = ok ? `<span style="color:#2f8a2a">✔ Gültig: Level ${m[1]} geschafft</span>` : `<span style="color:#c0392b">✘ Passt nicht zu diesem Namen</span>`;
  };
  $("bLogout").onclick = () => { $("screen-levels").classList.add("hidden"); $("screen-start").classList.remove("hidden"); $("startMsg").textContent = ""; };
  $("bBook").onclick = () => openBook(); $("bBook2").onclick = () => openBook(); $("bBookClose").onclick = closeBook;
  $("bMenu").onclick = menu;
  requestAnimationFrame(loop);
}
window.openBook = openBook; window.closeModal = closeModal; window.toLevels = toLevels;
boot();
