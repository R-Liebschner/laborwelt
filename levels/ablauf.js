// ================= ANLEITUNG UND GERÄTE AUS FRÜHEREN LEVELN =================
// Wird nach ui.js geladen.
// 1. Übersichtliche Anleitung am Levelstart: Aufgabenblöcke finden → Labor bauen und experimentieren → Endgegner besiegen.
// 2. Ab Level 8 braucht das Brau-Experiment ein Gerät aus einem früheren Level. Es steht auf der Etage dieses Levels
//    im Labor und muss dort abgeholt werden (Treppe außen). Ohne diese Etage steht es schon unten bereit.

// Gerät aus einem früheren Level, das im Experiment gebraucht wird
const ALT_GERAET = {
  8: { name: "Vielfachmessgerät", lv: 7, why: "Womit misst du die Spannung direkt am Draht?" },
  9: { name: "Messwerterfassung", lv: 8, why: "Womit werden die Zeiten der Lichtschranke digital erfasst und gespeichert?" },
  10: { name: "Maßband-Station", lv: 9, why: "Womit misst du die Fadenlänge?" },
  11: { name: "Messwerterfassung", lv: 8, why: "Womit zeichnest du den Entladestrom über die Zeit auf?" },
  12: { name: "Federkraftmesser", lv: 7, why: "Womit machst du die statische Vergleichsmessung der Federkonstante?" }
};
function altGeraet(){ return G && ALT_GERAET[G.level.id] || null; }
function altTile(a){ const l = LEVELS.find(x => x.id === a.lv), t = l && l.tasks.find(t => t.part.name === a.name); return t ? t.part.tile : null; }
function altEtage(a){ return floorData(G.level.id).some(f => f.id === a.lv); } // gibt es die Etage dieses Levels?
function altKey(){ return saveKey(G.level.id) + ":geholt"; }
function altGeholt(){ const a = altGeraet(); return !!a && (G.geholt || !altEtage(a)); }

// Abgeholtes Gerät von der Etage entfernen (auch nach dem Neuladen)
function altVonEtageEntfernen(){
  const a = altGeraet(); if (!a || !G.geholt) return;
  const o = G.decor.find(d => !d.trophy && d.lv === a.lv && (decorName(d) || {}).name === a.name); if (!o) return;
  G.decor.splice(G.decor.indexOf(o), 1); setB(o.x, o.y, o.z, B.AIR); setB(o.x, o.y + 1, o.z, B.AIR); buildWorldMesh();
}
// Geräte auf den Etagen: Name ermitteln
function decorName(o){
  const l = LEVELS.find(x => x.id === o.lv), t = l && l.tasks[o.task];
  return t ? { name: t.part.name, lv: o.lv } : null;
}
function decorNahe(){
  const p = G.p; let best = null, bd = 2.4;
  G.decor.forEach(o => { if (o.trophy || Math.abs(p.y - o.y) > 1.6) return; const d = Math.hypot(o.x + 0.5 - p.x, o.z + 0.5 - p.z); if (d < bd){ bd = d; best = o; } });
  return best;
}
function geraetAnsehen(o){
  const info = decorName(o); if (!info) return;
  const a = altGeraet(), brauchbar = a && !G.geholt && info.name === a.name && info.lv === a.lv;
  if (brauchbar){
    G.geholt = true; try { localStorage.setItem(altKey(), "1"); } catch (e) {}
    altVonEtageEntfernen();
    toast(`<b>${esc(info.name)}</b> mitgenommen! Du kannst es jetzt beim Aufbau am Braukessel verwenden.`, 3800);
  } else toast(`${esc(info.name)} aus Level ${info.lv}.${a && !G.geholt ? " Das brauchst du für dieses Experiment nicht." : ""}`, 2600);
}
// Grüner Knopf: auf den Etagen kann man Geräte ansehen bzw. mitnehmen
const _updateInteraction = updateInteraction;
updateInteraction = function(){
  _updateInteraction();
  if (G.actFn || !G.decor || !G.decor.length) return;
  const o = decorNahe(); if (!o) return;
  const info = decorName(o); if (!info) return;
  const a = altGeraet(), b = $("bAct"), label = a && !G.geholt && info.name === a.name && info.lv === a.lv ? `Mitnehmen: ${info.name}` : `Ansehen: ${info.name}`;
  G.actFn = () => geraetAnsehen(o);
  if (b.textContent !== label) b.textContent = label; b.classList.remove("hidden");
};
// Abgeholt-Status speichern und beim Neubeginn löschen
const _clearSave = clearSave;
clearSave = function(lv){ _clearSave(lv); try { localStorage.removeItem(saveKey(lv) + ":geholt"); } catch (e) {} };

// ---------------- Anleitung ----------------
function anleitungHTML(kurz){
  const l = G.level, a = altGeraet(), ad = a && altEtage(a);
  const schritt = (n, farbe, titel, text) => `<div style="display:flex;gap:12px;align-items:flex-start;margin:10px 0;padding:10px 12px;border:3px solid #444;border-radius:6px;background:#f6f6f6">
    <div style="flex:none;width:38px;height:38px;border:3px solid #222;background:${farbe};color:#fff;font-weight:800;font-size:20px;display:flex;align-items:center;justify-content:center;text-shadow:1px 1px 0 #000">${n}</div>
    <div><b style="font-size:17px">${titel}</b><div style="margin-top:3px">${text}</div></div></div>`;
  return `<p style="font-weight:700;margin:8px 0 2px">${kurz ? "Zur Erinnerung – dein Auftrag:" : "Dein Auftrag in 3 Schritten:"}</p>
    ${schritt(1, "#8e44ad", "Aufgabenblöcke finden", `Lauf zu den <b>lila Blöcken</b> mit Fragezeichen und tippe sie an. Für jede richtige Lösung bekommst du ein <b>Laborteil</b>. An den <b>türkisen Blöcken</b> sammelst du <b>Trankzutaten</b> – ${zutCount(l) - 3} an Land und 3 unten im See.`)}
    ${schritt(2, "#2b8a3e", "Labor bauen und experimentieren", `Tippe ein Laborteil unten in deiner Leiste an und dann einen freien Platz in deinem Labor. Steht alles und hast du alle Zutaten, führst du am <b>Braukessel</b> ein Experiment durch: aufbauen, messen, auswerten, Fehler beschreiben, mit dem Sollwert vergleichen.${a ? ` <b>Achtung:</b> ${ad ? `Ein Gerät dafür stammt aus einem früheren Level. Es steht oben auf einer Etage deines Labors – hol es über die Treppe außen.` : `Du brauchst dafür auch ein Gerät aus einem früheren Level. Es steht schon für dich bereit.`}` : ""}`)}
    ${schritt(3, "#c0392b", "Endgegner besiegen", `Danach greift ${derG().replace(/^D/, "d")} an. Tippe ${derG("akk")} an und beantworte die Fragen: Jede richtige Antwort kostet ein Leben (${BOSS_HP} insgesamt). Weich den Geschossen aus – du hast ${maxHearts()} ♥. Zum Schluss wirfst du deinen Trank.`)}
    <p class="small">Der <b>gelbe Pfeil</b> oben zeigt dir immer, wohin du als Nächstes musst.</p>`;
}
function anleitungMehr(){
  return `<details style="margin-top:6px"><summary style="font-weight:700;cursor:pointer">Mehr Infos: Steuerung, Tauchen, Expertentrank</summary>
    <p class="small"><b>Steuerung:</b> Links tippen und ziehen = laufen. Rechts wischen = umschauen. ⤒ = springen. Der grüne Knopf erscheint, wenn du nah genug an etwas bist. Am Computer: WASD, Maus ziehen, klicken, Leertaste.</p>
    <p class="small"><b>Tauchen:</b> Im Wasser sinkst du langsam. ⤒ gedrückt halten = nach oben schwimmen, kurz antippen = kräftiger Schwimmzug. Achte auf deine Luft!</p>
    <p class="small"><b>Laborgeräte:</b> Aufgestellte Geräte kannst du antippen, um sie zu drehen oder wieder aufzuheben.</p>
    ${G.floors ? `<p class="small"><b>Dein Labor wächst:</b> Es hat jetzt ${G.floors + 1} Etagen. Über die Treppe außen kommst du zu deinen Geräten aus den früheren Leveln.</p>` : ""}
    <p class="small"><b>Expertentrank:</b> Beantworte ${STREAK_NEED} Fragen hintereinander richtig – dann erscheint ein goldener Expertenblock mit einer schwereren Aufgabe. Mit ${BONUS_NEED} Expertenzutaten braust du den Expertentrank.</p></details>`;
}
function anleitungZeigen(){
  showModal(`<span class="tag">Anleitung</span><h2>Level ${G.level.id}: ${esc(G.level.title)}</h2>${anleitungHTML(false)}${anleitungMehr()}
    <div class="actions"><button class="btn green" onclick="closeModal()">Weiter</button></div>`);
}
const _buildLevel = buildLevel;
buildLevel = function(lv, save){
  _buildLevel(lv, save);
  $("bAct").classList.add("hidden"); G.actFn = null; // Knopf aus dem vorigen Level nicht stehen lassen
  try { G.geholt = !!localStorage.getItem(altKey()); } catch (e) { G.geholt = false; }
  altVonEtageEntfernen();
  const l = G.level;
  if (save){
    showModal(`<span class="tag">${esc(l.klasse)}</span><h2>Willkommen zurück!</h2>
      <p class="q" style="font-weight:400">Du spielst Level ${l.id} dort weiter, wo du aufgehört hast.</p>${anleitungHTML(true)}
      <div class="actions"><button class="btn purple" onclick="openBook('K')">Kompetenzen ansehen</button><button class="btn green" onclick="closeModal()">Weiter geht’s!</button></div>`);
    return;
  }
  showModal(`<span class="tag">${esc(l.klasse)}</span><h2>Level ${l.id}: ${esc(l.title)}</h2>
    <p class="q" style="font-weight:400">${esc(l.intro)}</p>${anleitungHTML(false)}${anleitungMehr()}
    <div class="actions"><button class="btn purple" onclick="openBook('K')">Kompetenzen ansehen</button><button class="btn green" onclick="closeModal()">Los geht’s!</button></div>`);
};
// Anleitung jederzeit über das Menü erreichbar
window.addEventListener("load", () => {
  $("bMenu").onclick = () => { menu(); const act = document.querySelector("#modalCard .actions"); if (act) act.insertAdjacentHTML("afterbegin", `<button class="btn blue" onclick="anleitungZeigen()">Anleitung</button>`); };
});
