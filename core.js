"use strict";
// ======================================================================
//  Hilfsfunktionen
// ======================================================================
const $ = id => document.getElementById(id);
function mulberry(seed){ return function(){ seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hexRgb(h){ h = h.replace("#",""); return [parseInt(h.substr(0,2),16), parseInt(h.substr(2,2),16), parseInt(h.substr(4,2),16)]; }
function rgbStr(c){ return "rgb(" + c.map(v => Math.max(0, Math.min(255, Math.round(v)))).join(",") + ")"; }
function shade(hex, f){ return rgbStr(hexRgb(hex).map(v => v * f)); }
function tint(hex){ return hexRgb(hex).map(v => v / 255).concat([1]); }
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
  "pants","hair","hair_side","enemy","enemy_face","marker","potion","particle","zutat"];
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
  const qmark = ["..XXXX..", ".XX..XX.", "......XX", ".....XX.", "....XX..", "....XX..", "........", "....XX.."];
  noise(T.station, "#7b4fd6", 0.08); R(T.station, 0, 0, 16, 1, "#4b2d93"); R(T.station, 0, 15, 16, 1, "#4b2d93"); R(T.station, 0, 0, 1, 16, "#4b2d93"); R(T.station, 15, 0, 1, 16, "#4b2d93");
  qmark.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === "X") R(T.station, 4 + x, 4 + y, 1, 1, "#ffe36a"); }));
  noise(T.station_done, "#3fae5a", 0.08); R(T.station_done, 0, 0, 16, 1, "#23743a"); R(T.station_done, 0, 15, 16, 1, "#23743a"); R(T.station_done, 0, 0, 1, 16, "#23743a"); R(T.station_done, 15, 0, 1, 16, "#23743a");
  [[4,8],[5,9],[6,10],[7,9],[8,8],[9,7],[10,6],[11,5]].forEach(([x, y]) => R(T.station_done, x, y, 2, 2, "#fff"));
  noise(T.labtop, "#3d4650", 0.05); R(T.labtop, 0, 0, 16, 1, "#59636e");
  R(T.cloud, 0, 0, 16, 16, "#ffffff");
  // Detailflächen der Laborgeräte (Symbole für die Leiste und Gerätevorderseiten)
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
  // Trankzutat (türkiser Block mit Blatt)
  noise(T.zutat, "#2fb59a", 0.08); R(T.zutat, 0, 0, 16, 1, "#16705c"); R(T.zutat, 0, 15, 16, 1, "#16705c"); R(T.zutat, 0, 0, 1, 16, "#16705c"); R(T.zutat, 15, 0, 1, 16, "#16705c");
  [[7,3],[6,4],[8,4],[5,5],[9,5],[5,6],[9,6],[5,7],[9,7],[6,8],[8,8],[7,9]].forEach(([x, y]) => R(T.zutat, x, y, 2, 1, "#c8ff7a")); R(T.zutat, 7, 4, 2, 6, "#8fe04a"); R(T.zutat, 7, 10, 2, 3, "#6b4a2b");
  // Spielfigur (Forscherin/Forscher im Laborkittel), Farben aus dem Charakter-Editor
  const LK = typeof playerLook === "function" ? playerLook() : { skin: "#e8b48e", hairColor: "#5a3a22", pants: "#2d3d6b" };
  R(T.skin, 0, 0, 16, 16, LK.skin);
  R(T.face, 0, 0, 16, 16, LK.skin); R(T.face, 0, 0, 16, 4, LK.hairColor); R(T.face, 3, 7, 3, 2, "#ffffff"); R(T.face, 10, 7, 3, 2, "#ffffff"); R(T.face, 4, 7, 2, 2, "#3b2a1a"); R(T.face, 11, 7, 2, 2, "#3b2a1a"); R(T.face, 6, 12, 4, 1, "#a0523a");
  R(T.hair, 0, 0, 16, 16, LK.hairColor);
  R(T.hair_side, 0, 0, 16, 16, LK.skin); R(T.hair_side, 0, 0, 16, 5, LK.hairColor); R(T.hair_side, 0, 0, 4, 10, LK.hairColor);
  noise(T.coat, "#f4f4f4", 0.03); R(T.coat, 7, 0, 2, 16, "#d0d0d0"); R(T.coat, 10, 4, 3, 2, "#7b4fd6");
  noise(T.pants, LK.pants, 0.06);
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
function drawMesh(m, M, tnt = [1,1,1,1]){
  if (!m || !m.count) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, m.buf);
  gl.enableVertexAttribArray(loc.aPos); gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(loc.aUV); gl.vertexAttribPointer(loc.aUV, 2, gl.FLOAT, false, 24, 12);
  gl.enableVertexAttribArray(loc.aShade); gl.vertexAttribPointer(loc.aShade, 1, gl.FLOAT, false, 24, 20);
  gl.uniformMatrix4fv(loc.uM, false, M); gl.uniform4fv(loc.uTint, tnt);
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
  chain(...ms){ return ms.reduce((a, b) => M4.mul(a, b)); },
  inv(m){
    const a = m, o = new Float32Array(16);
    const b00 = a[0]*a[5]-a[1]*a[4], b01 = a[0]*a[6]-a[2]*a[4], b02 = a[0]*a[7]-a[3]*a[4], b03 = a[1]*a[6]-a[2]*a[5], b04 = a[1]*a[7]-a[3]*a[5], b05 = a[2]*a[7]-a[3]*a[6];
    const b06 = a[8]*a[13]-a[9]*a[12], b07 = a[8]*a[14]-a[10]*a[12], b08 = a[8]*a[15]-a[11]*a[12], b09 = a[9]*a[14]-a[10]*a[13], b10 = a[9]*a[15]-a[11]*a[13], b11 = a[10]*a[15]-a[11]*a[14];
    const det = b00*b11 - b01*b10 + b02*b09 + b03*b08 - b04*b07 + b05*b06; if (!det) return null; const d = 1 / det;
    o[0] = (a[5]*b11 - a[6]*b10 + a[7]*b09) * d; o[1] = (a[2]*b10 - a[1]*b11 - a[3]*b09) * d; o[2] = (a[13]*b05 - a[14]*b04 + a[15]*b03) * d; o[3] = (a[10]*b04 - a[9]*b05 - a[11]*b03) * d;
    o[4] = (a[6]*b08 - a[4]*b11 - a[7]*b07) * d; o[5] = (a[0]*b11 - a[2]*b08 + a[3]*b07) * d; o[6] = (a[14]*b02 - a[12]*b05 - a[15]*b01) * d; o[7] = (a[8]*b05 - a[10]*b02 + a[11]*b01) * d;
    o[8] = (a[4]*b10 - a[5]*b08 + a[7]*b06) * d; o[9] = (a[1]*b08 - a[0]*b10 - a[3]*b06) * d; o[10] = (a[12]*b04 - a[13]*b02 + a[15]*b00) * d; o[11] = (a[9]*b02 - a[8]*b04 - a[11]*b00) * d;
    o[12] = (a[5]*b07 - a[4]*b09 - a[6]*b06) * d; o[13] = (a[0]*b09 - a[1]*b07 + a[2]*b06) * d; o[14] = (a[13]*b01 - a[12]*b03 - a[14]*b00) * d; o[15] = (a[8]*b03 - a[9]*b01 + a[10]*b00) * d;
    return o;
  },
  xf(m, v){ const o = [0, 0, 0, 0]; for (let r = 0; r < 4; r++) o[r] = m[r]*v[0] + m[4+r]*v[1] + m[8+r]*v[2] + m[12+r]*v[3]; return o; }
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
function pushFace(arr, f, ox, oy, oz, tile){
  const [u0, v0, u1, v1] = tileUV(tile);
  const uv = [[u0, v1], [u1, v1], [u1, v0], [u0, v0]];
  const idx = [0, 1, 2, 0, 2, 3];
  for (const i of idx){ const p = f.v[i]; arr.push(ox + p[0], oy + p[1], oz + p[2], uv[i][0], uv[i][1], f.s); }
}
const boxCache = {};
function boxMesh(tiles){ // tiles: [px,nx,py,ny,pz,nz] – Einheitswürfel zentriert
  const key = tiles.join(","); if (boxCache[key]) return boxCache[key];
  const a = []; FACES.forEach((f, i) => pushFace(a, f, -0.5, -0.5, -0.5, tiles[i]));
  return boxCache[key] = makeMesh(new Float32Array(a));
}
