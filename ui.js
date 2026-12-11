"use strict";
// ======================================================================
//  Spiel-Logik
// ======================================================================
const REACH = 7; // so nah muss man zum Antippen an Blöcken sein (in Blöcken)
function labReady(){ return G.collected.length === G.level.tasks.length && G.inv.length === 0; }
function zutLeft(){ return G.stations.filter(s => s.kind === "zutat" && !s.done).length; }
function brewReady(){ return labReady() && zutLeft() === 0; }
function inLab(x, z){ return Math.abs(x - CX) <= LAB_R && Math.abs(z - CZ) <= LAB_R; }

function startLevel(lv){
  const save = loadSave(lv), l0 = LEVELS.find(l => l.id === lv);
  if (save && hasProgress(save)){
    G = null;
    showModal(`<span class="tag">Gespeicherter Stand</span><h2>Level ${lv}</h2>
      <p class="q" style="font-weight:400">Auf diesem Gerät ist ein Zwischenstand von <b>${esc(Player.name)}</b> gespeichert: ${save.collected.length} von ${l0.tasks.length} Laborteilen${save.potionUsed ? ", Level geschafft" : ""}${save.expert ? ", Expertentrank gebraut" : ""}.</p>
      <div class="actions"><button class="btn" id="bFresh">Neu beginnen</button><button class="btn green" id="bResume">Weiterspielen</button></div>`);
    $("bResume").onclick = () => buildLevel(lv, save);
    $("bFresh").onclick = () => { clearSave(lv); buildLevel(lv, null); };
  } else buildLevel(lv, null);
}
function buildLevel(lv, save){
  const level = LEVELS.find(l => l.id === lv);
  G = { level, stations: [], parts: [], paused: true, mistakes: 0, used: {}, curTask: null, collected: [], inv: [], placed: [], sel: null, selObj: null,
        potion: false, potionUsed: false, enemy: null, throwFx: null, time: 0, streak: 0, bonus: 0, expert: false,
        bossHp: BOSS_HP, hearts: maxHearts(), bossCd: 3, invul: 0, defeatPending: false, shield: false, air: maxAir(), underwater: false, decor: [] };
  setupBlockDefs(); BDEF[B.BONUS] = { side: T.marker, top: T.marker, bottom: T.marker };
  const w = genWorld(level, floorData(lv)); Object.assign(G, w);
  uploadAtlas(buildAtlas(level.theme, level.potion.color, level.enemy.color));
  G.enemy = { x: CX + 0.5, y: LH + 9, z: CZ - 19, gone: false, dying: 0, active: false };
  if (save) applySave(save);
  buildWorldMesh(); resetPlayer();
  $("screen-levels").classList.add("hidden"); $("screen-start").classList.add("hidden"); $("hud").classList.remove("hidden");
  $("joyHint").classList.remove("hidden"); hideObjBar();
  updateHUD(); buildHotbar();
  if (save){
    showModal(`<span class="tag">${esc(level.klasse)}</span><h2>Willkommen zurück!</h2>
      <p class="q" style="font-weight:400">Du spielst Level ${level.id} dort weiter, wo du aufgehört hast.</p>
      <div class="actions"><button class="btn purple" onclick="openBook('K')">Kompetenzen ansehen</button><button class="btn green" onclick="closeModal()">Weiter geht’s!</button></div>`);
    return;
  }
  showModal(`<span class="tag">${esc(level.klasse)}</span><h2>Level ${level.id}: ${esc(level.title)}</h2>
    <p class="q" style="font-weight:400">${esc(level.intro)}</p>
    <p class="small"><b>So geht’s:</b> Tippe einen lila Aufgabenblock an, wenn du nah genug dran bist. Neue Laborteile landen unten in deiner Leiste: Tippe ein Teil an und dann auf einen freien Platz in deinem Labor. Aufgestellte Geräte kannst du antippen, um sie zu drehen oder wieder aufzuheben. An den türkisen Blöcken findest du <b>Trankzutaten</b> – ${zutCount(level) - 3} an Land und 3 unten im See. Erst wenn alles aufgestellt und gesammelt ist, kannst du brauen.</p>
    <p class="small"><b>Tauchen:</b> Im Wasser sinkst du langsam. ⤒ gedrückt halten = nach oben schwimmen, kurz antippen = kräftiger Schwimmzug. Achte auf deine Luft!</p>
    ${G.floors ? `<p class="small"><b>Dein Labor wächst:</b> Es hat jetzt ${G.floors + 1} Etagen. Über die Treppe außen kommst du zu deinen Geräten aus den früheren Leveln.</p>` : ""}
    <p class="small"><b>Expertentrank:</b> Beantworte ${STREAK_NEED} Fragen hintereinander richtig – dann erscheint ein goldener Expertenblock mit einer schwereren Aufgabe. Mit ${BONUS_NEED} Expertenzutaten braust du den Expertentrank. Sind alle Aufgabenblöcke gelöst, erscheinen neue Übungsblöcke, damit du weiter eine Serie sammeln kannst.</p>
    <p class="small"><b>Steuerung:</b> Links tippen und ziehen = laufen. Rechts wischen = umschauen. ⤒ = springen. Der gelbe Pfeil oben zeigt dir den Weg. Am Computer: WASD, Maus ziehen, klicken, Leertaste.</p>
    <div class="actions"><button class="btn purple" onclick="openBook('K')">Kompetenzen ansehen</button><button class="btn green" onclick="closeModal()">Los geht’s!</button></div>`);
}
function updateHUD(){
  const n = G.level.tasks.length, got = G.collected.length;
  let goal;
  const zs = G.stations.filter(s => s.kind === "zutat"), zg = zs.filter(s => s.done).length;
  if (got < n || zg < zs.length) goal = `Laborteile: <b>${got}/${n}</b> · Zutaten: <b>${zg}/${zs.length}</b>` + (G.inv.length ? ` · noch ${G.inv.length} aufstellen` : "");
  else if (G.inv.length) goal = `<b>Richte dein Labor ein:</b> noch ${G.inv.length} Teil${G.inv.length > 1 ? "e" : ""} aufstellen`;
  else if (!G.potion && !G.potionUsed) goal = "<b>Alles gesammelt!</b> Braue den Trank am Braukessel.";
  else if (G.potion && G.bossHp > 0) goal = `<b>Kampf!</b> Tippe ${derG("akk")} an und beantworte Fragen. Weich seinen Geschossen aus!`;
  else if (G.potion) goal = `${derG()} ist geschwächt – wirf den <b>${esc(G.level.potion.name)}</b>!`;
  else goal = "<b>Level geschafft!</b>";
  const dots = "●".repeat(Math.min(G.streak, STREAK_NEED)) + "○".repeat(Math.max(0, STREAK_NEED - G.streak));
  const extra = G.expert ? `<span style="color:#ffd23a;font-weight:800">★ Expertentrank gebraut</span>` : `Serie <span style="color:#ffd23a;font-weight:800">${dots}</span> · Expertenzutaten <span style="color:#ffd23a;font-weight:800">${G.bonus}/${BONUS_NEED}</span>`;
  const fight = G.enemy && G.enemy.active && !G.enemy.gone ? `<br>${esc(G.level.enemy.name)} <span style="color:#ff6b6b;font-weight:800;letter-spacing:1px">${"■".repeat(G.bossHp)}${"□".repeat(Math.max(0, BOSS_HP - G.bossHp))}</span> · Du <span style="color:#ff6b6b;font-weight:800">${"♥".repeat(Math.max(0, G.hearts))}${"♡".repeat(Math.max(0, maxHearts() - G.hearts))}</span>` : "";
  $("lvlinfo").innerHTML = `Level ${G.level.id} · ${esc(G.level.title)}<br>${goal}<br>${extra}${fight}`;
}
function buildHotbar(){
  const hb = $("hotbar"); hb.innerHTML = "";
  const url = atlasCanvas.toDataURL(); const size = 44;
  const icon = (el, tile) => { el.style.backgroundImage = `url(${url})`; el.style.backgroundSize = `${AT * size}px ${AT * size}px`; el.style.backgroundPosition = `-${(tile % AT) * size}px -${Math.floor(tile / AT) * size}px`; };
  G.level.tasks.forEach((tk, i) => {
    const s = document.createElement("button"); s.className = "slot"; s.title = tk.part.name; s.setAttribute("aria-label", tk.part.name);
    if (!G.collected.includes(i)) { s.classList.add("empty"); s.disabled = true; }
    else {
      icon(s, T[tk.part.tile]);
      if (G.placed.some(o => o.task === i)) { s.classList.add("placed"); s.onclick = () => toast(`${esc(tk.part.name)} steht schon in deinem Labor.`); }
      else { s.classList.add("ready"); if (G.sel === i) s.classList.add("sel"); s.onclick = () => selectItem(i); }
    }
    hb.appendChild(s);
  });
  const s = document.createElement("button"); s.className = "slot potion"; s.title = G.level.potion.name; s.disabled = true;
  if (G.potion) icon(s, T.potion); else s.classList.add("empty");
  hb.appendChild(s);
}
function selectItem(i){
  if (G.paused) return;
  hideObjBar();
  G.sel = G.sel === i ? null : i; buildHotbar();
  if (G.sel !== null) toast(`${esc(G.level.tasks[i].part.name)} ausgewählt.<br>Tippe auf einen freien Platz in deinem Labor.`, 3000);
}
let toastTimer;
function toast(msg, ms = 2600){ const el = $("toast"); el.innerHTML = msg; el.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), ms); }
function burst(x, y, z, color, n = 28){
  const c = tint(color);
  for (let i = 0; i < n; i++) G.parts.push({ x, y, z, vx: (Math.random() - 0.5) * 6, vy: Math.random() * 6 + 2, vz: (Math.random() - 0.5) * 6, s: 0.12 + Math.random() * 0.15, r: Math.random() * 6, life: 1 + Math.random() * 0.6, c });
}

// --- Labor einrichten ---
function placeAt(x, z){
  const i = G.sel, p = G.p;
  if (!inLab(x, z)) { toast("Stell das Gerät in dein Labor (die weiße Fläche)."); return; }
  if (getB(x, LH + 1, z) !== B.AIR || getB(x, LH + 2, z) !== B.AIR) { toast("Dieser Platz ist schon belegt."); return; }
  if (Math.floor(p.x) === x && Math.floor(p.z) === z) { toast("Dort stehst du gerade selbst."); return; }
  const rot = ((Math.round((Math.atan2(p.x - (x + 0.5), p.z - (z + 0.5))) / (Math.PI / 2)) % 4) + 4) % 4; // Vorderseite zur Spielfigur
  G.placed.push({ task: i, x, z, rot });
  setB(x, LH + 1, z, B.PLACED); setB(x, LH + 2, z, B.PLACED);
  G.inv = G.inv.filter(k => k !== i); G.sel = null;
  if (brewReady()) buildWorldMesh();
  burst(x + 0.5, LH + 1.5, z + 0.5, "#7b4fd6", 14);
  buildHotbar(); updateHUD();
  if (brewReady()) toast("Dein Labor ist eingerichtet!<br>Geh zum Braukessel und braue den Trank.", 3500);
  else if (labReady() && G.collected.length === G.level.tasks.length) toast(`Dein Labor ist eingerichtet!<br>Sammle noch ${zutLeft()} Trankzutat${zutLeft() > 1 ? "en" : ""}.`, 3500);
  saveGame();
}
function showObjBar(o){
  G.sel = null; G.selObj = o; buildHotbar();
  $("objName").textContent = G.level.tasks[o.task].part.name;
  $("objBar").classList.remove("hidden");
}
function hideObjBar(){ if (G) G.selObj = null; $("objBar").classList.add("hidden"); }
function rotateObj(){ const o = G.selObj; if (o){ o.rot = (o.rot + 1) % 4; saveGame(); } }
function pickUpObj(){
  const o = G.selObj; if (!o) return;
  G.placed = G.placed.filter(q => q !== o);
  setB(o.x, LH + 1, o.z, B.AIR); setB(o.x, LH + 2, o.z, B.AIR);
  G.inv.push(o.task); hideObjBar();
  buildWorldMesh(); buildHotbar(); updateHUD();
  toast(`${esc(G.level.tasks[o.task].part.name)} ist wieder in deiner Leiste.`);
  saveGame();
}

// --- Antippen in der 3D-Welt ---
function handleTap(cx, cy){
  if (!G || G.paused) return;
  const ray = screenRay(cx, cy); if (!ray) return;
  const p = G.p, dist = (x, z) => Math.hypot(x - p.x, z - p.z);
  // Blöcke zwischen Kamera und Spielfigur (z. B. Baumstämme hinter dir) ignorieren
  const camD = Math.hypot(ray.o[0] - G.p.x, ray.o[1] - (G.p.ry + 1.2), ray.o[2] - G.p.z);
  const hit = raycast(ray.o, ray.d, 40, Math.max(0, camD - 1.2));
  // Gegner
  if (G.potion && G.enemy.active && !G.enemy.dying){
    const te = raySphere(ray.o, ray.d, [G.enemy.x, G.enemy.y, G.enemy.z], 1.9);
    if (te !== null && (!hit || te < hit.t)){ if (dist(G.enemy.x, G.enemy.z) < 14) (G.bossHp > 0 ? bossQuestion() : throwPotion()); else toast("Geh näher an " + derG("akk") + " heran."); return; }
  }
  // Aufgaben- und Zutatenblöcke großzügig erkennen: Block oder schwebendes Fragezeichen nahe am Strahl, auch wenn ein Hügel davor liegt
  if (G.sel === null){
    let best = null, bd = 1.15;
    G.stations.forEach(s => {
      if (s.done || dist(s.x + 0.5, s.z + 0.5) > REACH + 3) return;
      for (const yy of [s.y + 0.5, s.y + 1.2, s.y + 1.9]){
        const v = [s.x + 0.5 - ray.o[0], yy - ray.o[1], s.z + 0.5 - ray.o[2]], t = v[0] * ray.d[0] + v[1] * ray.d[1] + v[2] * ray.d[2];
        if (t <= 0) continue;
        const dd = Math.hypot(v[0] - t * ray.d[0], v[1] - t * ray.d[1], v[2] - t * ray.d[2]);
        if (dd < bd){ bd = dd; best = s; }
      }
    });
    if (best){
      hideObjBar();
      if (dist(best.x + 0.5, best.z + 0.5) <= REACH) openAny(best);
      else toast(`Geh näher an den ${best.kind === "bonus" ? "Expertenblock" : best.kind === "zutat" ? "Zutatenblock" : "Aufgabenblock"} heran (noch ${Math.round(dist(best.x + 0.5, best.z + 0.5) - REACH + 1)} m).`);
      return;
    }
  }
  if (!hit) return;
  // Gerät aufstellen
  if (G.sel !== null){
    if (hit.id === B.PLACED){ toast("Dieser Platz ist schon belegt."); return; }
    if (hit.y > LH + 1){ toast("Neue Geräte stellst du im Erdgeschoss deines Labors auf."); return; }
    let x = hit.x, z = hit.z;
    if (!(hit.n[1] === 1 && hit.y === LH)) { x += hit.n[0]; z += hit.n[2]; }
    placeAt(x, z); return;
  }
  if (hit.id === B.PLACED){
    const o = G.placed.find(q => q.x === hit.x && q.z === hit.z);
    if (o){ if (dist(o.x + 0.5, o.z + 0.5) <= REACH + 3) showObjBar(o); else toast("Geh näher an dein Labor heran."); }
    return;
  }
  hideObjBar();
  if (hit.id === B.STATION || hit.id === B.BONUS || hit.id === B.ZUTAT){
    const s = G.stations.find(q => q.x === hit.x && q.z === hit.z && q.y === hit.y);
    if (s && !s.done){ if (dist(s.x + 0.5, s.z + 0.5) <= REACH) openAny(s); else toast(`Geh näher an den ${s.kind === "bonus" ? "Expertenblock" : s.kind === "zutat" ? "Zutatenblock" : "Aufgabenblock"} heran (noch ${Math.round(dist(s.x + 0.5, s.z + 0.5) - REACH + 1)} m).`); }
    return;
  }
  if (hit.id === B.DONE){ toast("Diese Aufgabe hast du schon gelöst."); return; }
  if (hit.id === B.DECOR){ toast("Dieses Gerät stammt aus einem früheren Level."); return; }
  if (hit.id === B.CAULDRON){ if (dist(CX + 0.5, CZ + 0.5) <= REACH) cauldronAct(); else toast("Geh näher an den Braukessel heran."); return; }
}
function cauldronAct(){
  const missing = G.level.tasks.length - G.collected.length;
  const zm = zutLeft();
  if (missing) toast(`Dir fehlen noch ${missing} Laborteil${missing > 1 ? "e" : ""}` + (zm ? ` und ${zm} Trankzutat${zm > 1 ? "en" : ""}.` : "."));
  else if (zm) toast(`Dir fehlen noch ${zm} Trankzutat${zm > 1 ? "en" : ""}.<br>Einige liegen unten im See – tauch hin!`, 3500);
  else if (G.inv.length) toast(`Richte zuerst dein Labor ein: Stelle noch ${G.inv.length} Teil${G.inv.length > 1 ? "e" : ""} aus deiner Leiste auf.`, 3200);
  else if (!G.potion && !G.potionUsed) (typeof openExperiment === "function" && EXPERIMENTE[G.level.id] ? openExperiment() : openBrew());
  else if (expertReady()) brewExpert();
  else if (!G.expert) toast(`Für den Expertentrank brauchst du ${BONUS_NEED} Expertenzutaten (du hast ${G.bonus}).<br>${STREAK_NEED} richtige Antworten in Folge lassen einen goldenen Expertenblock erscheinen.`, 4200);
}

// --- Interaktion über den grünen Knopf und Wegweiser ---
function nearest(){
  const p = G.p; let best = null, bd = 1e9;
  G.stations.forEach(s => { if (s.done) return; const d = Math.hypot(s.x + 0.5 - p.x, s.z + 0.5 - p.z); if (d < bd){ bd = d; best = { s, d, x: s.x + 0.5, z: s.z + 0.5 }; } });
  return best;
}
function updateInteraction(){
  ensureChance();
  const p = G.p, b = $("bAct");
  let act = null;
  const st = nearest();
  if (st && st.d < 3.5 && Math.abs(p.y - st.s.y) < (st.s.uw ? 5 : 2.5)) act = { label: st.s.kind === "bonus" ? "Expertenaufgabe" : st.s.kind === "zutat" ? "Zutat sammeln" : "Aufgabe lösen", fn: () => openAny(st.s) };
  const dc = Math.hypot(CX + 0.5 - p.x, CZ + 0.5 - p.z);
  if (!act && dc < 3 && Math.abs(p.y - LH - 1) < 1 && G.sel === null && ((!G.potionUsed && !G.potion) || expertReady())) act = { label: expertReady() && (G.potion || G.potionUsed) ? "Expertentrank brauen" : brewReady() ? "Trank brauen" : "Braukessel", fn: cauldronAct };
  if (!act && G.potion && G.enemy.active){ const de = Math.hypot(G.enemy.x - p.x, G.enemy.z - p.z); if (de < 12) act = G.bossHp > 0 ? { label: "Angreifen: Frage!", fn: bossQuestion } : { label: "Trank werfen!", fn: throwPotion }; }
  G.actFn = act ? act.fn : null; // Knopf-Handler wird nur einmal gesetzt (boot), Text nur bei Änderung – sonst verschluckt Safari Klicks
  if (act){ if (b.textContent !== act.label) b.textContent = act.label; b.classList.remove("hidden"); } else b.classList.add("hidden");
  // Wegweiser
  let tx, tz, txt;
  if (expertReady() && G.potionUsed){ tx = CX + 0.5; tz = CZ + 0.5; txt = `Expertentrank brauen · ${Math.round(dc)} m`; }
  else if (st){ tx = st.x; tz = st.z; txt = `${st.s.kind === "bonus" ? "★ Expertenblock" : st.s.kind === "practice" ? "Übungsblock" : st.s.kind === "zutat" ? (st.s.uw ? "Zutat im See" : "Trankzutat") : "Aufgabenblock"} · ${Math.round(st.d)} m`; }
  else if (G.inv.length){ tx = CX + 0.5; tz = CZ + 0.5; txt = `Labor einrichten · ${G.inv.length} Teil${G.inv.length > 1 ? "e" : ""}`; }
  else if (!G.potion && !G.potionUsed){ tx = CX + 0.5; tz = CZ + 0.5; txt = `Braukessel · ${Math.round(dc)} m`; }
  else if (G.potion){ tx = G.enemy.x; tz = G.enemy.z; txt = `${G.level.enemy.name} · ${Math.round(Math.hypot(tx - p.x, tz - p.z))} m`; }
  if (tx !== undefined){
    const ang = Math.atan2(tx - p.x, tz - p.z) - G.cam.yaw;
    $("arrow").style.transform = `rotate(${-ang * 180 / Math.PI}deg)`; $("ctext").textContent = txt; $("compass").classList.remove("hidden");
  } else $("compass").classList.add("hidden");
  // Luftanzeige
  const ma = maxAir(), air = $("air");
  if (G.underwater || G.air < ma - 0.05){
    const k = Math.max(0, Math.ceil(G.air / ma * 10));
    air.textContent = "Luft " + "●".repeat(k) + "○".repeat(10 - k);
    air.classList.toggle("low", G.air < ma * 0.3); air.classList.remove("hidden");
  } else air.classList.add("hidden");
}
function surfacePlayer(){ // Luft aufgebraucht: zurück ans Ufer
  const lk = G.lake, dx = CX + 0.5 - lk.x, dz = CZ + 0.5 - lk.z, l = Math.hypot(dx, dz);
  const x = lk.x + dx / l * (LAKE_R + 1.6), z = lk.z + dz / l * (LAKE_R + 1.6);
  let y = H - 1; while (y > 0 && getB(x, y, z) === B.AIR) y--;
  Object.assign(G.p, { x, z, y: y + 1, ry: y + 1, vy: 0 });
  G.air = maxAir(); G.underwater = false;
  toast("Puh – die Luft ist ausgegangen!<br>Du bist zurück am Ufer. Tauch wieder, wenn du bereit bist.", 3800);
}
// ======================================================================
//  Differenzierung: Serie, Übungsblöcke, Expertenblöcke, Expertentrank
// ======================================================================
B.BONUS = 14;
const STREAK_NEED = 3, BONUS_NEED = 2, EXPERT_COLOR = "#ffc531";
const BOSS_HP = 5, PLAYER_HEARTS = 3;
const ZUT_LAND = ["Glühmoos", "Funkenkristall", "Nebelblüte", "Sternsalz", "Mondtau", "Blitzbeere"];
const ZUT_UW = ["Leuchtalge", "Perlmuschel", "Tiefseekristall"];
// Ausrüstung: nach jedem geschafften Level 1 von 3 zur Wahl. Aussehen + kleiner Vorteil.
const ITEMS = {
  flossen:   { name: "Schwimmflossen",     icon: "🩴", desc: "Du schwimmst und tauchst viel schneller." },
  flasche:   { name: "Sauerstoffflasche",  icon: "🫧", desc: "Du kannst doppelt so lange tauchen." },
  helm:      { name: "Laborhelm",          icon: "⛑️", desc: "+1 Herz im Kampf gegen den Endgegner." },
  schuhe:    { name: "Sprintschuhe",       icon: "👟", desc: "Du läufst schneller." },
  stiefel:   { name: "Sprungstiefel",      icon: "🥾", desc: "Du springst höher." },
  lampe:     { name: "Stirnlampe",         icon: "🔦", desc: "Unter Wasser siehst du viel weiter." },
  notizbuch: { name: "Forscher-Notizbuch", icon: "📓", desc: "Bei jeder Frage kannst du dir einen Tipp ansehen." },
  armband:   { name: "Schutzarmband",      icon: "🛡️", desc: "Wehrt im Kampf den ersten Treffer ab." }
};
function hasItem(id){ return !!(Player.items && Player.items.includes(id)); }
function maxAir(){ return hasItem("flasche") ? 30 : 15; }
function maxHearts(){ return PLAYER_HEARTS + (hasItem("helm") ? 1 : 0); }
const LOOK_DEFAULT = { skin: "#e8b48e", hair: "kurz", hairColor: "#5a3a22", pants: "#2d3d6b" };
function playerLook(){ return Object.assign({}, LOOK_DEFAULT, Player.look || {}); }
function profKey(){ return "laborwelt:profil:" + normName(Player.name || "gast"); }
function loadProfile(){
  let p = null; try { p = JSON.parse(localStorage.getItem(profKey()) || "null"); } catch (e) {}
  Player.look = p && p.look ? p.look : null; Player.items = p && p.items ? p.items.filter(id => ITEMS[id]) : []; Player.rewards = p && p.rewards ? p.rewards : {};
}
function saveProfile(){ try { localStorage.setItem(profKey(), JSON.stringify({ look: Player.look, items: Player.items, rewards: Player.rewards })); } catch (e) {} }
// Etagen: für jedes geschaffte frühere Level eine, mit den Geräten so, wie sie damals aufgestellt waren
function floorData(lv){
  return LEVELS.filter(l => l.id < lv && (Player.teacher || Player.done[l.id])).map(l => {
    let placed = null;
    try {
      const s = JSON.parse(localStorage.getItem(saveKey(l.id)) || "null");
      if (s && s.placed && s.placed.length){ const o0 = s.v === 2 ? CX : 22; // ältere Speicherstände: Labormitte lag bei 22
        placed = s.placed.map(o => ({ task: o.task, dx: o.x - o0, dz: o.z - o0, rot: o.rot })).filter(o => Math.abs(o.dx) <= 4 && Math.abs(o.dz) <= 4 && (o.dx || o.dz) && o.task < l.tasks.length); }
    } catch (e) {}
    return { id: l.id, tiles: l.tasks.map(t => t.part.tile), color: l.potion.color, placed };
  });
}
// Artikel für den Gegner (der/das/die), damit die Sätze stimmen
const GENUS = { "Kabelwirrwarr": "n", "Pendelphantom": "n", "Rauschwolke": "f" };
function derG(c){ const g = GENUS[G.level.enemy.name] || "m"; const a = { m: ["Der", "den"], n: ["Das", "das"], f: ["Die", "die"] }[g]; return (c === "akk" ? a[1] : a[0]) + " " + esc(G.level.enemy.name); }
function expertReady(){ return !G.expert && G.bonus >= BONUS_NEED && labReady(); }
function canEarnBonus(){ return !G.expert && G.bonus + G.stations.filter(s => s.kind === "bonus" && !s.done).length < BONUS_NEED; }
function streakHit(ok){
  if (!ok){ G.streak = 0; updateHUD(); return ""; }
  G.streak = Math.min(STREAK_NEED, G.streak + 1);
  let msg = "";
  if (G.streak >= STREAK_NEED && canEarnBonus() && !G.stations.some(s => s.kind === "bonus" && !s.done) && spawnExtra("bonus")){
    G.streak = 0;
    msg = `<br>⭐ <b>${STREAK_NEED} richtige in Folge!</b> Auf der Insel ist ein goldener Expertenblock erschienen. Der Pfeil oben zeigt dir den Weg.`;
  }
  updateHUD(); return msg;
}
function ensureChance(){ // Sind alle Blöcke gelöst, erscheint ein neuer Übungsblock – so kann jede/r noch eine Serie schaffen
  if (!canEarnBonus() || G.stations.some(s => !s.done)) return;
  if (spawnExtra("practice")) toast(`Ein neuer Übungsblock ist erschienen.<br>${STREAK_NEED} richtige in Folge = Expertenblock!`, 3500);
}
function spawnExtra(kind){
  for (let k = 0; k < 400; k++){
    const a = Math.random() * Math.PI * 2, r = 10 + Math.random() * 12;
    const x = Math.floor(CX + 0.5 + Math.sin(a) * r), z = Math.floor(CZ + 0.5 + Math.cos(a) * r);
    if (x < 2 || z < 2 || x >= W - 2 || z >= D - 2 || Math.max(Math.abs(x - CX), Math.abs(z - CZ)) <= 8) continue;
    if (Math.hypot(x + 0.5 - G.lake.x, z + 0.5 - G.lake.z) < LAKE_R + 2) continue;
    if (G.stations.some(s => Math.hypot(s.x - x, s.z - z) < 3)) continue;
    let y = H - 1; while (y > 0 && getB(x, y, z) === B.AIR) y--;
    const top = getB(x, y, z);
    if (top !== B.GRASS && top !== B.SAND && top !== B.DIRT) continue;
    if (getB(x, y + 1, z) !== B.AIR || getB(x, y + 2, z) !== B.AIR) continue;
    addExtra(kind, x, y + 1, z, kind === "practice" ? Math.floor(Math.random() * G.level.tasks.length) : -1);
    buildWorldMesh(); saveGame(); return true;
  }
  return false;
}
function addExtra(kind, x, y, z, task){ setB(x, y, z, kind === "bonus" ? B.BONUS : B.STATION); G.stations.push({ x, y, z, task, kind, done: false }); }
function removeExtra(s){ s.done = true; setB(s.x, s.y, s.z, B.AIR); G.stations = G.stations.filter(q => q !== s); buildWorldMesh(); }
function openAny(s){ if (s.kind === "main") openStation(s); else if (s.kind === "zutat") openZutat(s); else openExtra(s); }
function openZutat(s){
  hideObjBar();
  const i = Math.floor(Math.random() * G.level.tasks.length), tk = pickVariant("s" + i, G.level.tasks[i]);
  const name = s.uw ? ZUT_UW[s.zi % ZUT_UW.length] : ZUT_LAND[s.zi % ZUT_LAND.length];
  runTask(tk, `${s.uw ? "Zutat im See" : "Trankzutat"}: ${name}`, () => {
    s.done = true; setB(s.x, s.y, s.z, B.DONE); buildWorldMesh(); updateHUD();
    burst(s.x + 0.5, s.y + 1, s.z + 0.5, "#5fe3c0");
    const left = zutLeft();
    toast(`Zutat gefunden: ${esc(name)}!<br>` + (left ? `Noch ${left} Zutat${left > 1 ? "en" : ""}.` : "Alle Trankzutaten gesammelt!"), 3200);
  }, `Belohnung: <b>${esc(name)}</b>`, false, () => openZutat(s));
}
function openExtra(s){
  hideObjBar();
  if (s.kind === "practice"){
    const tk = pickVariant("s" + s.task, G.level.tasks[s.task]);
    runTask(tk, `Übungsblock · Serie ${G.streak}/${STREAK_NEED}`, () => {
      burst(s.x + 0.5, s.y + 1, s.z + 0.5, "#7b4fd6"); removeExtra(s); updateHUD();
    }, null, false, () => openExtra(s));
    return;
  }
  const tk = pickVariant("b", { title: "Expertenaufgabe", variants: G.level.experten });
  runTask(tk, `★ Expertenblock · Zutat ${G.bonus + 1} von ${BONUS_NEED}`, () => {
    G.bonus++; burst(s.x + 0.5, s.y + 1, s.z + 0.5, EXPERT_COLOR, 50); removeExtra(s); updateHUD();
    toast(G.bonus >= BONUS_NEED ? (labReady() && (G.potion || G.potionUsed) ? "Alle Expertenzutaten gesammelt!<br>Braue den Expertentrank am Braukessel." : "Alle Expertenzutaten gesammelt!<br>Den Expertentrank braust du, nachdem du den normalen Trank gebraut hast.")
      : `Expertenzutat ${G.bonus}/${BONUS_NEED}!<br>Schaffe wieder ${STREAK_NEED} richtige in Folge für den nächsten Expertenblock.`, 4200);
  }, `Belohnung: <b>Expertenzutat ✦</b>`, false, null,
  { noStreak: true, onFail: () => removeExtra(s), failMsg: `Der Expertenblock ist verschwunden. Schaffe wieder ${STREAK_NEED} richtige Antworten in Folge, dann erscheint ein neuer.` });
}
function makeExpertCode(name, lvl){ return "E" + lvl + "-" + makeCode(name, "E" + lvl).split("-")[1]; }
function expertBox(){
  const code = makeExpertCode(Player.name, G.level.id);
  return `<div class="px" style="background:#fff7dc;text-align:center;padding:12px;margin:10px 0;border-color:#b8860b"><div class="small">★ Expertencode</div><div class="code" style="font-size:28px;color:#8a6200">${code}</div><div class="small">gilt für: ${esc(Player.name)}</div></div>`;
}
function brewExpert(){
  G.expert = true; Player.expert[G.level.id] = true;
  burst(CX + 0.5, LH + 2, CZ + 0.5, EXPERT_COLOR, 70); burst(CX + 0.5, LH + 2.5, CZ + 0.5, "#ffffff", 30);
  updateHUD(); saveGame();
  showModal(`<span class="tag" style="background:#b8860b">Expertentrank</span><h2>★ Expertentrank gebraut!</h2>
    <p class="q" style="font-weight:400">Stark! Du hast zwei schwere Expertenaufgaben gelöst und den goldenen Expertentrank gebraut.</p>
    ${expertBox()}
    <p class="small">Notiere den Expertencode zusätzlich zu deinem Level-Code und zeig ihn deiner Lehrkraft.</p>
    <div class="actions">${G.potionUsed ? `<button class="btn" onclick="toLevels()">Zur Levelauswahl</button>` : ""}<button class="btn green" onclick="closeModal()">Weiter</button></div>`);
}

// ======================================================================
//  Zwischenstand speichern (pro Name und Level, nur auf diesem Gerät)
// ======================================================================
function saveKey(lv){ return "laborwelt:" + normName(Player.name || "gast") + ":" + lv; }
function saveGame(){
  if (!G || !G.level) return;
  const fixed = G.stations.filter(s => s.kind === "main" || s.kind === "zutat");
  const data = { v: 2, n: fixed.length,
    done: fixed.map(s => s.done),
    extras: G.stations.filter(s => (s.kind === "bonus" || s.kind === "practice") && !s.done).map(s => ({ kind: s.kind, x: s.x, y: s.y, z: s.z, task: s.task })),
    collected: G.collected, inv: G.inv, placed: G.placed.map(o => ({ task: o.task, x: o.x, z: o.z, rot: o.rot })),
    used: G.used, mistakes: G.mistakes, streak: G.streak, bonus: G.bonus, expert: G.expert, potion: G.potion, potionUsed: G.potionUsed,
    bossHp: G.bossHp, hearts: G.hearts };
  try { localStorage.setItem(saveKey(G.level.id), JSON.stringify(data)); } catch (e) {}
}
function loadSave(lv){
  try {
    const s = JSON.parse(localStorage.getItem(saveKey(lv)) || "null"), l = LEVELS.find(x => x.id === lv);
    return s && s.v === 2 && l && s.n === l.tasks.length + zutCount(l) ? s : null;
  } catch (e) { return null; }
}
function clearSave(lv){ try { localStorage.removeItem(saveKey(lv)); } catch (e) {} }
function hasProgress(s){ return s.collected.length || s.done.some(Boolean) || s.bonus || s.streak || s.potionUsed || (s.extras || []).length; }
function applySave(s){
  Object.assign(G, { collected: s.collected.slice(), inv: s.inv.slice(), used: s.used || {}, mistakes: s.mistakes || 0, streak: s.streak || 0,
    bonus: s.bonus || 0, expert: !!s.expert, potion: !!s.potion, potionUsed: !!s.potionUsed });
  G.stations.forEach((st, i) => { if (s.done[i]){ st.done = true; setB(st.x, st.y, st.z, B.DONE); } });
  s.placed.forEach(o => { G.placed.push(Object.assign({}, o)); setB(o.x, LH + 1, o.z, B.PLACED); setB(o.x, LH + 2, o.z, B.PLACED); });
  (s.extras || []).forEach(e => addExtra(e.kind, e.x, e.y, e.z, e.task));
  if (G.expert) Player.expert[G.level.id] = true;
  if (G.potion){ startBoss(); G.bossHp = s.bossHp > 0 ? s.bossHp : BOSS_HP; G.hearts = s.hearts > 0 ? Math.min(s.hearts, maxHearts()) : maxHearts(); }
  if (G.potionUsed){ G.enemy.gone = true; G.enemy.active = false; }
}

// --- Fragenpool: zufällige, noch nicht gestellte Variante wählen ---
function pickVariant(key, item){
  const vs = item.variants || [item];
  const used = G.used[key] || (G.used[key] = []);
  const all = vs.map((_, i) => i);
  let free = all.filter(i => !used.includes(i));
  if (!free.length){ // alle schon gestellt: von vorn, aber nicht direkt dieselbe Frage
    const last = used[used.length - 1]; used.length = 0;
    free = vs.length > 1 ? all.filter(i => i !== last) : all;
  }
  const j = free[Math.floor(Math.random() * free.length)]; used.push(j);
  return Object.assign({ title: item.title }, vs[j].gen ? vs[j].gen() : vs[j]); // gen(): Aufgabe mit neuen Zufallszahlen
}
function openStation(s){
  const item = G.level.tasks[s.task], tk = Object.assign(pickVariant("s" + s.task, item), { part: item.part });
  hideObjBar();
  runTask(tk, `Aufgabe ${s.task + 1} von ${G.level.tasks.length}`, () => {
    s.done = true; setB(s.x, s.y, s.z, B.DONE);
    G.collected.push(s.task); G.inv.push(s.task); G.sel = s.task;
    buildWorldMesh(); buildHotbar(); updateHUD();
    burst(s.x + 0.5, s.y + 1, s.z + 0.5, "#ffe36a");
    toast(`Neues Laborteil: ${esc(tk.part.name)}<br>Es ist ausgewählt – tippe auf einen freien Platz in deinem Labor.`, 4000);
  }, `Belohnung: <b>${esc(tk.part.name)}</b>`, false, () => openStation(s));
}
function openBrew(){
  const fin = G.level.final; let i = 0;
  showModal(`<span class="tag">Brau-Protokoll</span><h2>${esc(G.level.potion.name)}</h2><p class="q" style="font-weight:400">${esc(fin.intro)}</p>
    <div class="actions"><button class="btn" onclick="closeModal()">Später</button><button class="btn green" id="bBrewGo">Brauen beginnen</button></div>`);
  $("bBrewGo").onclick = function next(){
    if (i >= fin.steps.length){
      G.potion = true; burst(CX + 0.5, LH + 2, CZ + 0.5, G.level.potion.color, 40);
      startBoss(); buildHotbar(); updateHUD();
      closeModal(); toast(`Du hast den ${esc(G.level.potion.name)} gebraut!<br>${derG()} greift an! Geh hin und tippe ihn an – jede richtige Antwort kostet ein Leben.`, 5000);
      return;
    }
    const st = pickVariant("f" + i, fin.steps[i]);
    runTask(st, `Brau-Schritt ${i + 1} von ${fin.steps.length}`, () => { i++; next(); }, null, true, next);
  };
}
// ======================================================================
//  Bosskampf: Fragen schwächen den Gegner, der Gegner wirft Geschosse
// ======================================================================
function startBoss(){
  G.enemy.active = true; G.bossHp = BOSS_HP; G.hearts = maxHearts(); G.bossCd = 3; G.invul = 0; G.defeatPending = false; G.shield = hasItem("armband");
}
function bossQuestion(){
  if (!G.potion || G.bossHp <= 0) return;
  hideObjBar();
  const i = Math.floor(Math.random() * G.level.tasks.length);
  const tk = pickVariant("s" + i, G.level.tasks[i]);
  const name = G.level.enemy.name;
  runTask(tk, `Kampf gegen ${derG("akk")} · noch ${G.bossHp} Leben`, () => {
    G.bossHp--; const e = G.enemy;
    burst(e.x, e.y, e.z, G.level.potion.color, 40); e.y += 1.5; G.bossCd = Math.max(G.bossCd, 2.5);
    updateHUD();
    toast(G.bossHp > 0 ? `Treffer! ${derG()} hat noch ${G.bossHp} Leben.` : `${derG()} ist geschwächt!<br>Wirf jetzt den ${esc(G.level.potion.name)}!`, 3500);
  }, `<b>Treffer!</b> ${derG()} verliert ein Leben.`, false, null,
  { onFail: () => playerHit(), failTitle: `${derG()} nutzt deinen Fehler und trifft dich (−1 ♥). `, failMsg: "Lies die Beispiellösung – dann greif wieder an!" });
}
function playerHit(){
  if (G.hearts <= 0) return;
  if (G.shield){ G.shield = false; G.invul = 1.5; burst(G.p.x, G.p.ry + 1.2, G.p.z, "#ffd23a", 20); if (!G.paused) toast("Dein Schutzarmband hat den Treffer abgewehrt!", 2200); return; }
  G.hearts--; G.invul = 1.5;
  burst(G.p.x, G.p.ry + 1.2, G.p.z, "#ff4d4d", 24);
  updateHUD();
  if (G.hearts <= 0) G.defeatPending = true;
  else if (!G.paused) toast(`Getroffen! Noch ${G.hearts} ♥`, 1800);
}
function bossUpdate(dt){
  const e = G.enemy, p = G.p;
  if (G.invul > 0) G.invul -= dt;
  if (G.defeatPending && !G.paused){ bossDefeat(); return; }
  if (!e.active || e.dying || e.gone || !(G.bossHp > 0) || G.paused) return;
  // Geschosse treffen?
  G.parts.forEach(q => {
    if (!q.shot || q.life <= 0) return;
    if (Math.hypot(q.x - p.x, q.y - (p.ry + 0.9), q.z - p.z) < 0.85 && G.invul <= 0){ q.life = 0; playerHit(); }
    else if (q.life < 0.05 && !q.popped){ q.popped = true; burst(q.x, q.y, q.z, G.level.enemy.color, 6); }
  });
  // neues Geschoss
  G.bossCd -= dt;
  const d = Math.hypot(e.x - p.x, e.z - p.z);
  if (G.bossCd <= 0 && d < 24){
    G.bossCd = 4 + Math.random() * 2.5;
    const T = 1.5, tx = p.x, ty = p.ry + 0.9, tz = p.z;
    G.parts.push({ shot: true, x: e.x, y: e.y, z: e.z, vx: (tx - e.x) / T, vy: (ty - e.y + 0.5 * 12 * T * T) / T, vz: (tz - e.z) / T,
      s: 0.5, r: 0, life: T + 0.25, c: tint(G.level.enemy.color) });
  }
}
function bossDefeat(){
  G.defeatPending = false;
  G.parts = G.parts.filter(q => !q.shot);
  G.potion = false; G.enemy.active = false;
  Object.assign(G.enemy, { x: CX + 0.5, y: LH + 9, z: CZ - 19 });
  G.bossHp = BOSS_HP; G.hearts = maxHearts(); G.air = maxAir();
  resetPlayer(); buildHotbar(); updateHUD(); saveGame();
  showModal(`<span class="tag" style="background:#c0392b">Besiegt</span><h2>${derG()} war stärker …</h2>
    <p class="q" style="font-weight:400">Du hast alle Herzen verloren und bist zurück in deinem Labor. Dein Trank ist dabei zerbrochen.</p>
    <p>Braue den <b>${esc(G.level.potion.name)}</b> am Braukessel neu und versuche es noch einmal. Tipp: Bleib in Bewegung, dann treffen dich die Geschosse seltener.</p>
    <div class="actions"><button class="btn green" onclick="closeModal()">Zurück ins Labor</button></div>`);
}
function throwPotion(){
  if (G.bossHp > 0){ bossQuestion(); return; }
  if (!G.potion) return;
  const p = G.p; G.potion = false; buildHotbar();
  G.throwFx = { x: p.x, y: p.y + 1.6, z: p.z, sx: p.x, sy: p.y + 1.6, sz: p.z, t: 0 };
  $("bAct").classList.add("hidden");
}
function updateFx(dt){
  G.parts.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (!q.float) q.vy -= 12 * dt; q.r += dt * 4; q.life -= dt; });
  bossUpdate(dt);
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
    <p class="q" style="font-weight:400">${derG()} hat sich aufgelöst – dein ${esc(G.level.potion.name)} hat gewirkt!</p>
    <p>Fehlversuche in diesem Level: <b>${G.mistakes}</b></p>
    <div class="px" style="background:#fff;text-align:center;padding:14px;margin:10px 0"><div class="small">Dein Level-Code</div><div class="code" style="font-size:34px">${code}</div><div class="small">gilt für: ${esc(Player.name)}</div></div>
    ${G.expert ? expertBox() : ""}
    <p class="small">Schreib dir den Code auf oder mach ein Foto. Damit kannst du auf jedem iPad weiterspielen, und deine Lehrkraft sieht, dass du das Level geschafft hast.</p>
    ${rewardHTML(lv)}
    ${G.expert ? "" : `<p class="small"><b>Noch eine Herausforderung?</b> Bleib im Level und sammle ${BONUS_NEED} Expertenzutaten (du hast ${G.bonus}). Dann braust du den Expertentrank und bekommst einen Expertencode.</p>`}
    <div class="actions">${G.expert ? "" : `<button class="btn" onclick="closeModal()">Weiterspielen: Expertentrank</button>`}<button class="btn green" onclick="toLevels()">Zur Levelauswahl</button></div>`);
  bindReward(lv);
}
// --- Belohnung: 1 von 3 Ausrüstungsteilen (pro Level einmal, Auswahl bleibt für den Namen gleich) ---
function rewardOffer(lv){
  if (Player.rewards[lv]) return null;
  const pool = Object.keys(ITEMS).filter(id => !hasItem(id)); if (!pool.length) return null;
  return shuffle(pool, mulberry(fnv(normName(Player.name) + ":" + lv))).slice(0, 3);
}
function itemCard(id, cls = "", tag = "div"){ const it = ITEMS[id]; return `<${tag} class="item ${cls}" data-item="${id}"><span class="ic">${it.icon}</span><b>${esc(it.name)}</b><span class="small">${esc(it.desc)}</span></${tag}>`; }
function rewardHTML(lv){
  const off = rewardOffer(lv); if (!off) return "";
  return `<div id="rewBox"><h3 style="margin:12px 0 6px">Belohnung: Such dir ein Ausrüstungsteil aus!</h3><div class="items">${off.map(id => itemCard(id, "", "button")).join("")}</div></div>`;
}
function bindReward(lv){
  const box = $("rewBox"); if (!box) return;
  box.querySelectorAll("[data-item]").forEach(b => b.onclick = () => {
    const id = b.dataset.item; if (Player.rewards[lv]) return;
    Player.rewards[lv] = id; Player.items.push(id); saveProfile();
    box.innerHTML = `<h3 style="margin:12px 0 6px">Neue Ausrüstung!</h3><div class="items">${itemCard(id, "sel")}</div><p class="small">Du trägst es ab jetzt in jedem Level. Unter „Meine Figur“ siehst du deine ganze Ausrüstung.</p>`;
    if (G){ updateHUD(); }
  });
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

// Beispiellösung: die richtige Antwort vollständig, bei Rechenaufgaben mit Lösungsweg
function solutionHTML(tk){
  const li = a => a.map(x => `<li>${esc(x)}</li>`).join("");
  let h = "";
  if (tk.type === "mc") h = `<p><b>Richtige Antwort:</b> ${esc(tk.options[tk.correct])}</p>`;
  if (tk.type === "multi") h = `<p><b>Richtig sind:</b></p><ul>${li(tk.correct.map(i => tk.options[i]))}</ul>`;
  if (tk.type === "order") h = `<p><b>Richtige Reihenfolge:</b></p><ol>${li(tk.items)}</ol>`;
  if (tk.type === "cloze"){ let t = esc(tk.text); tk.gaps.forEach((g, k) => { t = t.replace(`{${k}}`, `<b><u>${esc(g[tk.answers[k]])}</u></b>`); }); h = `<p>${t}</p>`; }
  if (tk.type === "match") h = `<table class="dt">${tk.items.map((it, i) => `<tr><td style="text-align:left">${esc(it)}</td><th>${esc(tk.categories[tk.answers[i]])}</th></tr>`).join("")}</table>`;
  if (tk.type === "num") h = `${tk.steps ? `<p><b>Lösungsweg:</b></p><ol>${li(tk.steps)}</ol>` : ""}<p><b>Ergebnis:</b> ${fmt(+(+tk.answer).toFixed(6))} ${esc(tk.unit)}</p>`;
  else if (tk.steps) h += `<ol>${li(tk.steps)}</ol>`;
  const why = tk.type === "num" && tk.steps ? "" : `<p style="margin:6px 0 0"><b>Warum?</b> ${esc(tk.explain)}</p>`; // beim Lösungsweg steckt das Warum in den Schritten
  return `<div class="fb" style="background:#eaf3ff;border:3px solid #2b6cb0"><b>Beispiellösung</b>${h}${why}</div>`;
}
function runTask(tk, tag, onSuccess, reward, isBrew, onRetry, opts = {}){
  G.paused = true; G.curTask = tk;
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
    const streakMsg = opts.noStreak ? "" : streakHit(true);
    fb.innerHTML = `<div class="fb ok"><b>Richtig!</b> ${esc(tk.explain)}${reward ? `<br>${reward}` : ""}${streakMsg}</div>`;
    act.innerHTML = ""; area.querySelectorAll("button,input,select").forEach(e => e.disabled = true);
    btn(isBrew ? "Weiter brauen" : "Weiter", "green", () => { closeModal(); onSuccess(); saveGame(); });
    fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
  const fail = (extra = "") => {
    // Falsch: kein Laborteil. Lösung zeigen, danach kommt eine NEUE Frage zur selben Kompetenz.
    G.mistakes++;
    const hadStreak = G.streak > 0 && canEarnBonus();
    if (!opts.noStreak) streakHit(false);
    if (opts.onFail) opts.onFail();
    area.querySelectorAll("button,input,select").forEach(e => e.disabled = true);
    if (tk.type === "mc") area.querySelectorAll(".opt").forEach(x => { if (+x.dataset.i === tk.correct) x.classList.add("ok"); });
    if (tk.type === "multi") area.querySelectorAll(".opt").forEach(x => { if (tk.correct.includes(+x.dataset.i)) x.classList.add("ok"); });
    fb.innerHTML = `<div class="fb bad"><b>Noch nicht ganz${opts.failTitle ? "" : isBrew ? "" : " – dafür gibt es noch kein Laborteil"}.</b> ${opts.failTitle || ""}${extra}</div>
      ${solutionHTML(tk)}
      <p class="small">${opts.failMsg || "Lies die Beispiellösung genau. Danach bekommst du eine neue Frage zum gleichen Thema."}${hadStreak && !opts.noStreak ? " Deine Serie beginnt von vorn." : ""}</p>`;
    act.innerHTML = "";
    if (opts.failNext) btn("Weiter", "green", () => { closeModal(); setTimeout(opts.failNext, 0); }).id = "bNewQ";
    else if (onRetry){
      btn(isBrew ? "Brauen unterbrechen" : "Später", "", () => closeModal());
      btn("Neue Frage", "blue", () => { closeModal(); setTimeout(onRetry, 0); }).id = "bNewQ";
    } else btn("OK", "green", () => closeModal()).id = "bNewQ";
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
  if (hasItem("notizbuch") && tk.hint) btn("Tipp 📓", "purple", () => { fb.innerHTML = `<div class="fb" style="background:#efe6ff;border:3px solid #7b4fd6"><b>Tipp aus deinem Forscher-Notizbuch:</b> ${esc(tk.hint)}</div>`; });
  if (check) btn("Prüfen", "blue", () => check());
}

// ======================================================================
//  Modale Fenster, Forscherbuch, Bildschirme
// ======================================================================
function showModal(html){ if (G) G.paused = true; $("modalCard").innerHTML = html; $("modal").classList.remove("hidden"); $("modalCard").scrollTop = 0; }
function closeModal(){ $("modal").classList.add("hidden"); if (G){ G.paused = false; saveGame(); } }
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

const Player = { name: "", done: {}, codes: {}, expert: {}, teacher: false, look: null, items: [], rewards: {} };
function maxUnlocked(){ if (Player.teacher) return 12; let m = 6; LEVELS.forEach(l => { if (Player.done[l.id]) m = Math.max(m, l.id + 1); }); return Math.min(12, m); }
function toLevels(){
  closeModal(); hideObjBar(); $("hud").classList.add("hidden"); G = null;
  $("screen-start").classList.add("hidden"); $("screen-levels").classList.remove("hidden");
  $("lvHello").textContent = `Hallo ${Player.name}!` + (Player.teacher ? " (Lehrkraft-Modus: alle Level offen)" : " Wähle ein Level.");
  const mu = maxUnlocked();
  $("lvGrid").innerHTML = LEVELS.map(l => {
    const done = Player.done[l.id], open = l.id <= mu;
    return `<button class="lvl ${done ? "done" : open ? "open" : "locked"}" data-l="${l.id}" ${open ? "" : "disabled"}><b>Level ${l.id}</b><span>${esc(l.klasse)}</span><span>${esc(l.title)}</span><span>${done ? "✔ geschafft · " + (Player.codes[l.id] || "") : open ? "▶ spielbar" : "🔒 erst Level " + (l.id - 1) + " schaffen"}</span>${Player.expert[l.id] ? `<span style="color:#ffd23a;font-weight:800">★ Expertentrank · ${makeExpertCode(Player.name, l.id)}</span>` : ""}</button>`;
  }).join("");
  $("lvGrid").querySelectorAll(".lvl").forEach(b => b.onclick = () => startLevel(+b.dataset.l));
  const codes = Object.keys(Player.codes).sort((a, b) => a - b).map(k => Player.codes[k]).concat(Object.keys(Player.expert).sort((a, b) => a - b).map(k => makeExpertCode(Player.name, +k)));
  $("lvCodes").innerHTML = codes.length ? `Deine Codes: <span class="code">${codes.join("  ")}</span> – notiere sie dir!` : "";
}
function login(){
  const name = $("inName").value.trim().replace(/\s+/g, " ");
  const codes = $("inCodes").value.trim();
  if (fnv(codes.toUpperCase().replace(/\s/g, "")) === LEHRKRAFT_HASH){ Player.name = name || "Lehrkraft"; Player.teacher = true; Player.done = {}; Player.codes = {}; Player.expert = {}; loadProfile(); toLevels(); return; }
  if (name.length < 3 || !/\s/.test(name)){ $("startMsg").textContent = "Bitte gib deinen Vor- und Nachnamen ein."; return; }
  const ex = {}; let ebad = 0;
  const rest = codes.toUpperCase().replace(/E(\d{1,2})-([A-Z0-9]{4})/g, m => { const l = +m.match(/E(\d{1,2})/)[1]; if (makeExpertCode(name, l) === m) ex[l] = true; else ebad++; return " "; });
  const r = parseCodes(name, rest); r.bad += ebad;
  Player.name = name; Player.teacher = false; Player.done = r.done; Player.codes = {}; Player.expert = ex;
  Object.keys(r.done).forEach(l => Player.codes[l] = makeCode(name, +l));
  if (r.bad){ $("startMsg").textContent = `${r.bad} Code(s) passen nicht zu diesem Namen. Prüfe die Schreibweise.`; if (!Object.keys(r.done).length) return; }
  loadProfile();
  if (!Player.look) openCharacter(true); else toLevels();
}
// ======================================================================
//  Charakter-Editor
// ======================================================================
const SKINS = ["#f3d2b5", "#e8b48e", "#c98e62", "#8d5a3b", "#5e3a24"];
const HAIRS = [["kurz", "Kurz"], ["lang", "Lang"], ["zopf", "Zopf"], ["dutt", "Dutt"]];
const HAIRCOL = ["#2b1b10", "#5a3a22", "#a8642c", "#e3c16f", "#c0392b", "#7b4fd6"];
const PANTS = ["#2d3d6b", "#3f7a3a", "#7a2d4a", "#4a4a4a", "#b0702a"];
function openCharacter(first){
  const L = playerLook();
  const sw = (key, arr) => arr.map(c => `<button class="sw ${L[key] === c ? "sel" : ""}" data-k="${key}" data-v="${c}" style="background:${c}" aria-label="Farbe"></button>`).join("");
  showModal(`<span class="tag">Deine Figur</span><h2>${first ? "Gestalte deine Forscherfigur" : "Meine Figur"}</h2>
    <div class="charwrap"><canvas id="charPrev" width="96" height="168"></canvas><div style="flex:1;min-width:240px">
      <label>Hautfarbe</label><div class="sws">${sw("skin", SKINS)}</div>
      <label>Frisur</label><div class="sws">${HAIRS.map(([v, n]) => `<button class="btn sm ${L.hair === v ? "blue" : ""}" data-k="hair" data-v="${v}">${n}</button>`).join("")}</div>
      <label>Haarfarbe</label><div class="sws">${sw("hairColor", HAIRCOL)}</div>
      <label>Hosenfarbe</label><div class="sws">${sw("pants", PANTS)}</div>
    </div></div>
    <h3 style="margin:14px 0 6px">Deine Ausrüstung</h3>
    ${Player.items.length ? `<div class="items">${Player.items.map(id => itemCard(id)).join("")}</div>` : `<p class="small">Noch keine. Nach jedem geschafften Level darfst du dir ein Ausrüstungsteil aussuchen.</p>`}
    <p class="small">Figur und Ausrüstung werden auf diesem Gerät unter deinem Namen gespeichert.</p>
    <div class="actions"><button class="btn green" id="bCharOk">${first ? "Fertig – los geht’s!" : "Fertig"}</button></div>`);
  $("modalCard").querySelectorAll("[data-k]").forEach(b => b.onclick = () => { L[b.dataset.k] = b.dataset.v; Player.look = L; saveProfile(); const sc = $("modalCard").scrollTop; openCharacter(first); $("modalCard").scrollTop = sc; });
  drawCharPreview($("charPrev"), L);
  $("bCharOk").onclick = () => { Player.look = L; saveProfile(); toLevels(); };
}
function drawCharPreview(cv, L){ // Vorderansicht in Pixeln (16 × 28 Einheiten)
  const g = cv.getContext("2d"), u = 6, R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x * u, y * u, w * u, h * u); };
  g.clearRect(0, 0, cv.width, cv.height);
  if (L.hair === "lang") R(3, 4, 10, 10, L.hairColor);
  if (L.hair === "zopf") R(12, 6, 2, 8, L.hairColor);
  if (L.hair === "dutt") R(6, 0, 4, 2, L.hairColor);
  if (hasItem("flasche")) R(13, 11, 2, 6, "#9aa3ad");
  R(4, 2, 8, 8, L.skin); R(4, 2, 8, 2, L.hairColor); R(4, 4, 1, 3, L.hairColor); R(11, 4, 1, 3, L.hairColor);
  R(5.5, 5.5, 2, 1.2, "#fff"); R(8.5, 5.5, 2, 1.2, "#fff"); R(6.3, 5.5, 1.2, 1.2, "#3b2a1a"); R(9.3, 5.5, 1.2, 1.2, "#3b2a1a"); R(6.8, 8, 2.4, 0.6, "#a0523a");
  if (hasItem("helm")){ R(3.5, 1, 9, 2, "#ffd23a"); R(3, 2.6, 10, 0.6, "#e0b020"); }
  if (hasItem("lampe")){ if (!hasItem("helm")) R(4, 3.3, 8, 0.6, "#333"); R(7.2, 2.6, 1.6, 1.2, "#fff7a0"); }
  R(4, 10, 8, 8, "#f4f4f4"); R(7.7, 10, 0.6, 8, "#d0d0d0"); R(9.5, 11.5, 1.5, 1, "#7b4fd6");
  R(2, 10, 2, 7, "#f4f4f4"); R(12, 10, 2, 7, "#f4f4f4"); R(2, 17, 2, 1, L.skin); R(12, 17, 2, 1, L.skin);
  if (hasItem("armband")) R(12, 16, 2, 0.8, "#ffd23a");
  if (hasItem("notizbuch")) R(11.5, 18, 1.2, 2.4, "#2f5d3a");
  R(4, 18, 3.8, 8, L.pants); R(8.2, 18, 3.8, 8, L.pants);
  if (hasItem("stiefel")){ R(4, 24, 3.8, 2.5, "#3fae5a"); R(8.2, 24, 3.8, 2.5, "#3fae5a"); }
  else if (hasItem("schuhe")){ R(4, 25, 3.8, 1.5, "#e0452b"); R(8.2, 25, 3.8, 1.5, "#e0452b"); }
  if (hasItem("flossen")){ R(3, 26.5, 5, 1, "#2f7fd8"); R(8, 26.5, 5, 1, "#2f7fd8"); }
}
function menu(){
  hideObjBar();
  showModal(`<h2>Menü</h2>
    <p class="small"><b>Steuerung iPad:</b> links tippen und ziehen = laufen, rechts wischen = umschauen, Blöcke und Geräte antippen, ⤒ = springen.<br><b>Im Wasser:</b> ⤒ gedrückt halten = nach oben schwimmen, loslassen = abtauchen. Achte auf die Luftanzeige.<br><b>Computer:</b> WASD oder Pfeiltasten, Maus ziehen, klicken, Leertaste, E.</p>
    <p class="small">Dein Zwischenstand wird auf diesem Gerät automatisch gespeichert. Wenn du das Level verlässt, kannst du es später mit demselben Namen weiterspielen – aber nur auf diesem iPad und in diesem Browser. Nur geschaffte Level bekommen einen Code.</p>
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
    render(G.time, dt);
  }
  requestAnimationFrame(loop);
}
function boot(){
  if (!gl){ document.body.innerHTML = "<p style='color:#fff;padding:20px'>Dieses Gerät unterstützt kein WebGL. Bitte öffne das Spiel in Safari oder Chrome.</p>"; return; }
  LEVELS.sort((a, b) => a.id - b.id);
  initGL(); resize(); window.addEventListener("resize", resize); setupInput();
  $("bStart").onclick = login;
  $("inCodes").addEventListener("keydown", e => { if (e.key === "Enter") login(); });
  $("bTeacher").onclick = () => $("teacherBox").classList.toggle("hidden");
  $("bCheck").onclick = () => {
    const n = $("tName").value.trim().replace(/\s+/g, " "), c = $("tCode").value.trim().toUpperCase();
    const m = c.match(/([LE]?)(\d{1,2})-([A-Z0-9]{4})/);
    if (!m){ $("tMsg").textContent = "Format: L6-ABCD oder E6-ABCD"; return; }
    const isE = m[1] === "E";
    const ok = isE ? makeExpertCode(n, +m[2]) === "E" + m[2] + "-" + m[3] : makeCode(n, +m[2]) === "L" + m[2] + "-" + m[3];
    $("tMsg").innerHTML = ok ? `<span style="color:#2f8a2a">✔ Gültig: ${isE ? "Expertentrank in Level " + m[2] : "Level " + m[2] + " geschafft"}</span>` : `<span style="color:#c0392b">✘ Passt nicht zu diesem Namen</span>`;
  };
  $("bLogout").onclick = () => { $("screen-levels").classList.add("hidden"); $("screen-start").classList.remove("hidden"); $("startMsg").textContent = ""; };
  $("bBook").onclick = () => openBook(); $("bBook2").onclick = () => openBook(); $("bBookClose").onclick = closeBook;
  $("bMenu").onclick = menu; $("bChar").onclick = () => openCharacter(false);
  const act = () => { if (G && !G.paused && G.actFn) G.actFn(); };
  $("bAct").addEventListener("touchend", e => { e.preventDefault(); act(); }); $("bAct").addEventListener("click", act);
  $("bRot").onclick = rotateObj; $("bPick").onclick = pickUpObj; $("bObjDone").onclick = hideObjBar;
  requestAnimationFrame(loop);
}
window.openBook = openBook; window.closeModal = closeModal; window.toLevels = toLevels;
boot();
