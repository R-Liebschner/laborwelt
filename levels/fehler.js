// ================= FEHLERBETRACHTUNG: eine Station pro Level, aufbauend von Klasse 6 bis 12 =================
// Kl. 6 Fehlerquellen benennen · Kl. 7 Ausreißer · Kl. 8 systematisch/zufällig, Digitalanzeige
// Kl. 9 Spannweite, Umgang mit Fehlern · Kl. 10 Gerätefehler, Größtfehler · Kl. 11 Standardabweichung, Multimeter
// Kl. 12 Fortpflanzung mit Potenzen, Ergebnis bewerten. Rechenaufgaben mit Zufallszahlen und Lösungsweg (Z aus generatoren.js).
const F_PART = { name: "Fehlerprotokoll", tile: "book" };

// Messreihe um einen Mittelwert m: Abweichungen in Vielfachen der letzten Stelle, Summe 0 -> Mittelwert genau m
function reihe(m, dec, offs){ const st = Math.pow(10, -dec); return shuffle(offs.map(o => Z.r(m + o * st, dec))); }
const KONTEXTE = {
  pendel: { was: "die Dauer von 10 Pendelschwingungen", u: "s", dec: 1, m: () => Z.int(150, 210) / 10 },
  fall: { was: "die Fallzeit einer Kugel", u: "s", dec: 2, m: () => Z.int(55, 70) / 100 },
  laenge: { was: "die Länge eines Tisches", u: "cm", dec: 1, m: () => Z.int(1180, 1220) / 10 },
  masse: { was: "die Masse eines Steins", u: "g", dec: 0, m: () => Z.int(40, 90) },
  diode: { was: "die Schwellspannung einer Diode", u: "V", dec: 2, m: () => Z.int(62, 72) / 100 },
  temp: { was: "die Temperatur von Wasser", u: "°C", dec: 1, m: () => Z.int(400, 600) / 10 }
};

const FEHLER = {
  6: { title: "Fehler finden", variants: [
    { type: "match", q: "Beim Messen kann einiges schiefgehen. Ordne jedem Beispiel zu, woher der Fehler kommt.",
      categories: ["vom Messgerät", "von dir beim Messen", "von der Umgebung"],
      items: ["Die Batterie des Thermometers ist fast leer.", "Du schaust schräg auf die Skala.", "Ein Luftzug bewegt das Pendel.", "Du drückst die Stoppuhr zu spät."], answers: [0, 1, 2, 1],
      hint: "Liegt es am Gerät, an dir oder an dem, was um den Versuch herum passiert?", explain: "Fehler können vom Messgerät, von dir beim Messen oder von der Umgebung kommen. Wenn du die Quelle kennst, kannst du den Fehler oft vermeiden." },
    { type: "mc", q: "Mia liest das Thermometer schräg von oben ab. Wie nennt man diesen Fehler?", options: ["Ablesefehler", "Gerätefehler", "Rechenfehler", "Das ist kein Fehler."], correct: 0,
      hint: "Das Gerät ist in Ordnung – es liegt am Hinschauen.", explain: "Wer schräg auf eine Skala schaut, liest einen falschen Wert ab. Richtig: auf Augenhöhe ablesen." },
    { type: "multi", q: "Woher können Fehler beim Messen kommen? Wähle alle passenden aus.", options: ["vom Messgerät", "von der Person, die misst", "von der Umgebung (z. B. Wind, Wärme)", "vom Versuchsaufbau", "von der Farbe deines Hefts"], correct: [0, 1, 2, 3],
      hint: "Vier Antworten sind richtig.", explain: "Fehlerquellen sind das Messgerät, die messende Person, die Umgebung und der Aufbau." },
    { type: "mc", q: "Du misst die Länge eines Bleistifts, legst das Lineal aber bei 1 cm statt bei 0 cm an. Was passiert?", options: ["Der Messwert ist 1 cm zu groß.", "Der Messwert ist 1 cm zu klein.", "Der Messwert stimmt trotzdem.", "Der Messwert schwankt zufällig."], correct: 0,
      hint: "Rechne nach: Wo endet der Bleistift auf der Skala?", explain: "Das Lineal beginnt 1 cm zu spät, deshalb liest du am Ende 1 cm zu viel ab. Immer bei 0 anlegen!" },
    { type: "mc", q: "Warum misst man in der Physik oft mehrmals und bildet den Mittelwert?", options: ["Weil kleine Messfehler sich dann zum Teil ausgleichen.", "Weil eine Messung verboten ist.", "Damit das Experiment länger dauert.", "Damit man sich einen Wert aussuchen kann."], correct: 0,
      hint: "Mal misst man etwas zu viel, mal etwas zu wenig …", explain: "Kleine Abweichungen nach oben und unten gleichen sich im Mittelwert zum Teil aus." }
  ] },
  7: { title: "Ausreißer erkennen", variants: [
    { gen: () => {
      const k = Z.pick(["fall", "laenge", "masse"]), c = KONTEXTE[k], m = c.m(), st = Math.pow(10, -c.dec);
      const offs = Z.pick([[-2, -1, 1, 2], [-1, -1, 1, 1], [-2, 0, 1, 1], [-1, 0, 0, 1]]);
      const sign = Math.random() < 0.5 ? -1 : 1, out = Z.r(m + sign * Z.int(12, 20) * st, c.dec);
      const good = offs.map(o => Z.r(m + o * st, c.dec)), all = shuffle(good.concat([out]));
      const S = good.reduce((a, b) => a + b, 0);
      return { type: "num", q: `Ihr messt fünfmal ${c.was}: ${all.map(v => Z.n(v, c.dec) + " " + c.u).join(" – ")}. Ein Wert ist ein Ausreißer. Berechne den Mittelwert ohne den Ausreißer.`,
        answer: Z.r(m, c.dec), tol: Z.tol(c.dec), unit: c.u, hint: "Welcher Wert passt gar nicht zu den anderen? Lass ihn weg und teile durch 4.",
        explain: `Ohne den Ausreißer ist der Mittelwert ${Z.n(m, c.dec)} ${c.u}.`,
        steps: [`${Z.n(out, c.dec)} ${c.u} weicht stark von den anderen Werten ab – das ist ein Ausreißer. Streiche ihn im Protokoll lesbar durch und notiere den Grund.`,
                `Summe der übrigen 4 Werte: ${good.map(v => Z.n(v, c.dec)).join(" + ")} = ${Z.n(S, c.dec)} (${c.u})`,
                `Mittelwert: ${Z.n(S, c.dec)} ${c.u} : 4 = ${Z.n(m, c.dec)} ${c.u}`] }; } },
    { type: "mc", q: "Ihr messt fünfmal die Fallzeit: 0,61 s – 0,63 s – 0,62 s – 1,62 s – 0,60 s. Was macht ihr mit 1,62 s?", options: ["Prüfen, woher er kommt, lesbar durchstreichen, Grund notieren und nicht in den Mittelwert nehmen", "Einfach weglassen und nichts dazu schreiben", "Mitrechnen, weil jeder Messwert zählt", "Alle Werte löschen und neu anfangen"], correct: 0,
      hint: "Ehrlich bleiben: Auch gestrichene Werte bleiben im Protokoll sichtbar.", explain: "Ein Ausreißer entsteht meist durch einen groben Fehler (z. B. vertippt). Man streicht ihn lesbar durch, notiert den Grund und rechnet ohne ihn." },
    { type: "mc", q: "Woran erkennst du einen Ausreißer in einer Messreihe?", options: ["Er weicht viel stärker ab als alle anderen Werte.", "Er ist immer der größte Wert.", "Er ist immer der erste Wert.", "Er hat die meisten Nachkommastellen."], correct: 0,
      hint: "Vergleiche die Abstände zwischen den Werten.", explain: "Ein Ausreißer liegt deutlich weiter weg von den anderen Werten, als diese untereinander streuen." },
    { type: "match", q: "Ordne jede Ursache der passenden Fehlerquelle zu.", categories: ["Messgerät", "Beobachter", "Umgebung", "Aufbau / Methode"],
      items: ["Der Kraftmesser ist nicht auf null gestellt.", "Der Wert wird falsch abgeschrieben.", "Die Sonne erwärmt den Versuch.", "Die Feder hängt schräg am Stativ."], answers: [0, 1, 2, 3],
      hint: "Gerät – Person – Umwelt – wie der Versuch aufgebaut ist.", explain: "Wer die Fehlerquelle benennt, kann gezielt etwas verbessern." }
  ] },
  8: { title: "Systematisch oder zufällig?", variants: [
    { type: "match", q: "Ordne zu: Wirkt der Fehler bei jeder Messung gleich – oder schwankt er?", categories: ["immer gleich (systematisch)", "schwankt (zufällig)"],
      items: ["Der Temperatursensor zeigt immer 0,5 °C zu viel an.", "Beim Ablesen liegt man mal etwas drüber, mal drunter.", "Die Waage ist nicht auf null gestellt.", "Die Reaktionszeit beim Stoppen ist mal länger, mal kürzer."], answers: [0, 1, 0, 1],
      hint: "Systematisch = alle Werte in dieselbe Richtung verschoben.", explain: "Systematische Fehler verschieben alle Werte gleich, zufällige Fehler schwanken von Messung zu Messung." },
    { type: "mc", q: "Ein digitales Thermometer zeigt 23,4 °C an. Wie groß ist die Unsicherheit der Anzeige mindestens?", options: ["± 0,1 °C", "± 1 °C", "± 0,01 °C", "Es gibt keine – digital ist genau."], correct: 0,
      hint: "Bei Digitalanzeigen: ± 1 in der letzten angezeigten Stelle.", explain: "Die letzte Stelle ist gerundet, deshalb gilt mindestens ± 1 in der letzten Stelle: ± 0,1 °C." },
    { type: "mc", q: "Alle Werte deines Temperatursensors sind 0,5 °C zu hoch, weil er nicht kalibriert ist. Was hilft?", options: ["Sensor kalibrieren oder alle Werte um 0,5 °C korrigieren", "Öfter messen und den Mittelwert bilden", "Schneller messen", "Nichts – das gleicht sich aus."], correct: 0,
      hint: "Der Fehler ist systematisch – mitteln hilft da nicht.", explain: "Systematische Fehler gleichen sich beim Mitteln nicht aus. Man muss die Ursache beseitigen oder die Werte korrigieren." },
    { type: "mc", q: "In Numbers liegt ein Messpunkt weit weg von der Trendlinie, alle anderen liegen fast darauf. Was tust du?", options: ["Prüfen, ob es ein grober Fehler war; dann den Punkt markieren, aus der Trendlinie nehmen und das notieren", "Die Trendlinie so ändern, dass sie durch den Punkt geht", "Den Punkt heimlich löschen", "Alle Punkte löschen"], correct: 0,
      hint: "Ausreißer werden begründet und sichtbar behandelt.", explain: "Ein einzelner weit entfernter Punkt ist meist ein Ausreißer. Er wird geprüft, begründet aus der Auswertung genommen und im Protokoll erwähnt." },
    { type: "mc", q: "Warum hilft es gegen zufällige Fehler, viele Messwerte aufzunehmen?", options: ["Zufällige Abweichungen nach oben und unten gleichen sich aus.", "Viele Werte machen das Messgerät genauer.", "Systematische Fehler verschwinden dadurch.", "Es hilft nicht."], correct: 0,
      hint: "Denk an den Mittelwert bzw. die Trendlinie.", explain: "Zufällige Fehler streuen in beide Richtungen und mitteln sich heraus – systematische Fehler nicht." }
  ] },
  9: { title: "Unsicherheit einer Messreihe", variants: [
    { gen: () => {
      const k = Z.pick(["pendel", "fall", "diode", "temp"]), c = KONTEXTE[k], m = c.m(), st = Math.pow(10, -c.dec);
      const offs = Z.pick([[-2, -1, 0, 1, 2], [-3, -1, 0, 1, 3], [-2, -2, 0, 2, 2], [-1, 0, 0, 0, 1], [-3, 0, 1, 1, 1]]);
      const v = reihe(m, c.dec, offs), mx = Math.max(...v), mn = Math.min(...v), d = Z.r((mx - mn) / 2, c.dec + 1);
      return { type: "num", q: `Fünf Messungen für ${c.was}: ${v.map(x => Z.n(x, c.dec) + " " + c.u).join(" – ")}. Der Mittelwert ist ${Z.n(m, c.dec)} ${c.u}. Berechne die Unsicherheit Δ = (größter Wert − kleinster Wert) : 2.`,
        answer: d, tol: Z.tol(c.dec + 1), unit: c.u, hint: "Halbe Spannweite: Suche den größten und den kleinsten Wert.",
        explain: `Δ = ${Z.n(d)} ${c.u}, also Ergebnis (${Z.n(m, c.dec)} ± ${Z.n(d)}) ${c.u}.`,
        steps: [`Größter Wert: ${Z.n(mx, c.dec)} ${c.u}, kleinster Wert: ${Z.n(mn, c.dec)} ${c.u}`,
                `Spannweite: ${Z.n(mx, c.dec)} − ${Z.n(mn, c.dec)} = ${Z.n(Z.r(mx - mn, c.dec), c.dec)} ${c.u}`,
                `Halbe Spannweite: ${Z.n(Z.r(mx - mn, c.dec), c.dec)} : 2 = ${Z.n(d)} ${c.u}`,
                `Ergebnis: (${Z.n(m, c.dec)} ± ${Z.n(d)}) ${c.u}`] }; } },
    { gen: () => {
      const k = Z.pick(["pendel", "laenge", "temp"]), c = KONTEXTE[k], m = c.m(), d = Z.pick([0.2, 0.3, 0.4, 0.5, 0.6]), p = Z.r(d / m * 100, 1);
      return { type: "num", q: `Ergebnis für ${c.was}: (${Z.n(m, c.dec)} ± ${Z.n(d)}) ${c.u}. Berechne die relative Unsicherheit in % (eine Nachkommastelle).`,
        answer: p, tol: 0.11, unit: "%", hint: "Δ : Mittelwert · 100 %", explain: `Die relative Unsicherheit beträgt etwa ${Z.n(p, 1)} %.`,
        steps: [`Relative Unsicherheit = Δ : Mittelwert`, `${Z.n(d)} : ${Z.n(m, c.dec)} ≈ ${Z.n(d / m, 4)}`, `Mal 100 %: ≈ ${Z.n(p, 1)} %`] }; } },
    { type: "match", q: "Wie gehst du mit den drei Fehlerarten um? Ordne zu.", categories: ["grober Fehler", "systematischer Fehler", "zufälliger Fehler"],
      items: ["Wert lesbar streichen, Grund notieren, Messung wiederholen", "Ursache suchen und beseitigen oder alle Werte korrigieren", "Mehrmals messen, Mittelwert und Unsicherheit angeben"], answers: [0, 1, 2],
      hint: "Grob = Versehen, systematisch = immer gleiche Richtung, zufällig = Schwanken.", explain: "Grobe Fehler gehören nicht in die Auswertung, systematische muss man finden und korrigieren, zufällige gibt man als Unsicherheit an." },
    { type: "mc", q: "Gehört ein grober Fehler in die Fehlerbetrachtung (in die Unsicherheit)?", options: ["Nein – er wird gestrichen und die Messung wiederholt.", "Ja, er macht die Unsicherheit größer.", "Ja, man rechnet ihn in den Mittelwert ein.", "Nur, wenn er klein ist."], correct: 0,
      hint: "Grobe Fehler sind vermeidbare Versehen.", explain: "Grobe Fehler sind Versehen (falsch abgelesen, falscher Messbereich). Sie werden beseitigt, nicht in die Unsicherheit eingerechnet." }
  ] },
  10: { title: "Gerätefehler und Größtfehler", variants: [
    { gen: () => {
      const kl = Z.pick([1, 1.5, 2.5]), mb = Z.pick([3, 10, 30]), dU = Z.r(kl / 100 * mb, 3);
      return { type: "num", q: `Ein analoges Voltmeter hat die Genauigkeitsklasse ${Z.n(kl)} und ist auf den Messbereich ${mb} V eingestellt. Wie groß ist die Unsicherheit ΔU (in V)?`,
        answer: dU, tol: 0.0006, unit: "V", hint: "Klasse k bedeutet ± k % vom Messbereich (Endwert der Skala).", explain: `ΔU = ${Z.n(dU)} V – unabhängig davon, wo der Zeiger steht.`,
        steps: [`Klasse ${Z.n(kl)} bedeutet ± ${Z.n(kl)} % vom Messbereich.`, `ΔU = ${Z.n(kl)} % · ${mb} V = ${Z.n(kl / 100)} · ${mb} V = ${Z.n(dU)} V`] }; } },
    { gen: () => {
      const kl = Z.pick([1.5, 2.5]), mb = 10, U = Z.pick([2, 2.5, 4, 5, 8]), dU = kl / 100 * mb, p = Z.r(dU / U * 100, 1);
      return { type: "num", q: `Voltmeter Klasse ${Z.n(kl)}, Messbereich ${mb} V (ΔU = ${Z.n(dU)} V). Du misst U = ${Z.n(U)} V. Berechne die relative Unsicherheit in % (eine Nachkommastelle).`,
        answer: p, tol: 0.11, unit: "%", hint: "ΔU : U · 100 %", explain: `Etwa ${Z.n(p, 1)} %. Tipp: Messbereich so wählen, dass der Zeiger möglichst weit ausschlägt – dann wird die relative Unsicherheit kleiner.`,
        steps: [`Relative Unsicherheit = ΔU : U`, `${Z.n(dU)} V : ${Z.n(U)} V = ${Z.n(dU / U, 4)}`, `Mal 100 %: ≈ ${Z.n(p, 1)} %`] }; } },
    { gen: () => {
      const U = Z.pick([4, 5, 6, 8, 10]), dU = Z.pick([0.1, 0.2]), I = Z.pick([0.2, 0.25, 0.4, 0.5]), dI = 0.01;
      const R = Z.r(U / I, 2), ru = dU / U, ri = dI / I, p = Z.r((ru + ri) * 100, 1);
      return { type: "num", q: `Du bestimmst R = U : I mit U = (${Z.n(U)} ± ${Z.n(dU)}) V und I = (${Z.n(I, 2)} ± ${Z.n(dI)}) A. Berechne den Größtfehler von R als relative Unsicherheit in % (eine Nachkommastelle).`,
        answer: p, tol: 0.15, unit: "%", hint: "Bei Produkt und Quotient addieren sich die relativen Unsicherheiten.", explain: `ΔR/R ≈ ${Z.n(p, 1)} %, also ΔR ≈ ${Z.n(Z.r(R * p / 100, 1))} Ω bei R = ${Z.n(R)} Ω.`,
        steps: [`Relative Unsicherheit von U: ${Z.n(dU)} : ${Z.n(U)} = ${Z.n(ru, 4)} (${Z.n(Z.r(ru * 100, 2))} %)`,
                `Relative Unsicherheit von I: ${Z.n(dI)} : ${Z.n(I, 2)} = ${Z.n(ri, 4)} (${Z.n(Z.r(ri * 100, 2))} %)`,
                `Quotient: relative Unsicherheiten addieren: ${Z.n(Z.r(ru * 100, 2))} % + ${Z.n(Z.r(ri * 100, 2))} % ≈ ${Z.n(p, 1)} %`] }; } },
    { gen: () => {
      const s = Z.pick([1, 1.5, 2, 2.5]), ds = 0.01, t = Z.pick([2, 2.5, 4, 5]), dt = 0.25, v = Z.r(s / t, 3), p = Z.r((ds / s + dt / t) * 100, 1);
      return { type: "num", q: `Ein Wagen fährt s = (${Z.n(s, 2)} ± ${Z.n(ds)}) m in t = (${Z.n(t, 1)} ± ${Z.n(dt)}) s (Handstoppuhr). Berechne die relative Unsicherheit von v = s : t in % (eine Nachkommastelle).`,
        answer: p, tol: 0.15, unit: "%", hint: "Relative Unsicherheiten von s und t addieren.", explain: `Etwa ${Z.n(p, 1)} % – fast alles kommt von der Zeitmessung. Lichtschranken würden viel helfen.`,
        steps: [`s: ${Z.n(ds)} : ${Z.n(s, 2)} = ${Z.n(Z.r(ds / s * 100, 2))} %`, `t: ${Z.n(dt)} : ${Z.n(t, 1)} = ${Z.n(Z.r(dt / t * 100, 2))} %`, `Summe: ≈ ${Z.n(p, 1)} %`] }; } },
    { type: "mc", q: "Bei v = s : t ist die relative Unsicherheit von s 0,5 % und die von t 6 %. Was verbesserst du zuerst?", options: ["Die Zeitmessung, denn sie trägt am meisten bei", "Die Wegmessung", "Beide gleich viel", "Nichts – die Unsicherheiten heben sich auf."], correct: 0,
      hint: "Welcher Summand ist größer?", explain: "Der größte Beitrag zur Gesamtunsicherheit lohnt sich am meisten zu verringern – hier die Zeit." }
  ] },
  11: { title: "Standardabweichung und Multimeter", variants: [
    { gen: () => {
      const n = Z.pick([4, 9, 16, 25]), s = Z.pick([0.02, 0.04, 0.06, 0.08, 0.12]), dm = Z.r(s / Math.sqrt(n), 4);
      return { type: "num", q: `Numbers liefert für ${n} Messungen der Periodendauer die Standardabweichung s = ${Z.n(s)} s. Berechne die Unsicherheit des Mittelwerts Δx̄ = s : √n.`,
        answer: dm, tol: 0.0006, unit: "s", hint: `√${n} = ${Math.sqrt(n)}`, explain: `Δx̄ = ${Z.n(dm)} s. Mehr Messungen machen den Mittelwert genauer – aber nur mit √n.`,
        steps: [`√${n} = ${Math.sqrt(n)}`, `Δx̄ = ${Z.n(s)} s : ${Math.sqrt(n)} = ${Z.n(dm)} s`] }; } },
    { gen: () => {
      const c = KONTEXTE[Z.pick(["pendel", "temp", "laenge"])], m = c.m(), st = Z.pick([0.1, 0.2, 0.3]), off = [-2, -1, 0, 1, 2];
      const v = shuffle(off.map(o => Z.r(m + o * st, 1))), sq = off.map(o => Z.r((o * st) ** 2, 4)), S = Z.r(sq.reduce((a, b) => a + b, 0), 4), sd = Z.r(Math.sqrt(S / 4), 3);
      return { type: "num", q: `Fünf Messwerte für ${c.was}: ${v.map(x => Z.n(x, 1) + " " + c.u).join(" – ")} (Mittelwert ${Z.n(m, 1)} ${c.u}). Berechne die Standardabweichung s = √( Σ(xᵢ − x̄)² : (n − 1) ) auf zwei Nachkommastellen.`,
        answer: Z.r(sd, 2), tol: 0.011, unit: c.u, hint: "Abweichungen vom Mittelwert quadrieren, addieren, durch 4 teilen, Wurzel ziehen.", explain: `s ≈ ${Z.n(Z.r(sd, 2))} ${c.u}. In Numbers: =STABW(…).`,
        steps: [`Abweichungen vom Mittelwert: ${off.map(o => Z.n(Z.r(o * st, 1))).join("; ")}`, `Quadrate: ${sq.map(q => Z.n(q)).join(" + ")} = ${Z.n(S)}`,
                `Durch n − 1 = 4: ${Z.n(S)} : 4 = ${Z.n(Z.r(S / 4, 4))}`, `Wurzel: s = √${Z.n(Z.r(S / 4, 4))} ≈ ${Z.n(Z.r(sd, 2))} ${c.u}`] }; } },
    { gen: () => {
      const U = Z.int(150, 900) / 100, p = Z.pick([0.5, 0.8, 1]), k = Z.pick([2, 3]), dU = Z.r(p / 100 * U + k * 0.01, 4);
      return { type: "num", q: `Ein Digitalmultimeter zeigt ${Z.n(U, 2)} V. Laut Datenblatt gilt ± (${Z.n(p)} % vom Messwert + ${k} Digits), ein Digit ist hier 0,01 V. Berechne ΔU auf drei Nachkommastellen.`,
        answer: Z.r(dU, 3), tol: 0.0015, unit: "V", hint: "Prozentanteil vom angezeigten Wert plus k mal die letzte Stelle.", explain: `ΔU ≈ ${Z.n(Z.r(dU, 3))} V. Diese Gerätegenauigkeit ist ein systematischer Beitrag – mehrmals messen verkleinert sie nicht.`,
        steps: [`${Z.n(p)} % von ${Z.n(U, 2)} V = ${Z.n(Z.r(p / 100 * U, 4))} V`, `${k} Digits = ${k} · 0,01 V = ${Z.n(k * 0.01)} V`, `ΔU = ${Z.n(Z.r(p / 100 * U, 4))} V + ${Z.n(k * 0.01)} V ≈ ${Z.n(Z.r(dU, 3))} V`] }; } },
    { type: "mc", q: "Wann gibst du die Unsicherheit besser mit der Standardabweichung als mit der halben Spannweite an?", options: ["Bei vielen Messwerten – dann beschreibt s die Streuung zuverlässiger", "Bei nur zwei Messwerten", "Immer, wenn ein Ausreißer dabei ist, ohne ihn zu streichen", "Nie"], correct: 0,
      hint: "Die Spannweite hängt nur von zwei Werten ab.", explain: "Die halbe Spannweite nutzt nur den größten und kleinsten Wert. Bei vielen Messwerten berücksichtigt die Standardabweichung alle Werte." },
    { type: "mc", q: "Du hast eine zufällige Unsicherheit Δx̄ = 0,02 s und eine Geräteunsicherheit von 0,01 s. Wie gibst du die Gesamtunsicherheit als Größtfehler an?", options: ["0,03 s – beide Beiträge addieren", "0,02 s – nur der größere zählt", "0,01 s – nur das Gerät zählt", "0,0002 s – multiplizieren"], correct: 0,
      hint: "Beim Größtfehler werden die Beiträge addiert.", explain: "Als Größtfehler addiert man die Beiträge: 0,02 s + 0,01 s = 0,03 s." }
  ] },
  12: { title: "Fehlerfortpflanzung und Bewertung", variants: [
    { gen: () => {
      const l = Z.pick([0.5, 0.6, 0.8, 1, 1.2]), dl = Z.pick([0.002, 0.005]), T = Z.r(2 * Math.PI * Math.sqrt(l / 9.81), 2), dT = Z.pick([0.01, 0.02]);
      const rl = dl / l, rT = dT / T, p = Z.r((rl + 2 * rT) * 100, 1);
      return { type: "num", q: `Fadenpendel: l = (${Z.n(l, 3)} ± ${Z.n(dl)}) m, T = (${Z.n(T, 2)} ± ${Z.n(dT)}) s. Es gilt g = 4π² · l : T². Berechne die relative Unsicherheit von g in % (eine Nachkommastelle).`,
        answer: p, tol: 0.15, unit: "%", hint: "Δg/g = Δl/l + 2 · ΔT/T – der Exponent 2 wird zum Faktor.", explain: `Δg/g ≈ ${Z.n(p, 1)} %. Die Zeit geht doppelt ein, weil T im Quadrat steht.`,
        steps: [`Δl/l = ${Z.n(dl)} : ${Z.n(l, 3)} = ${Z.n(Z.r(rl * 100, 2))} %`, `ΔT/T = ${Z.n(dT)} : ${Z.n(T, 2)} = ${Z.n(Z.r(rT * 100, 2))} %`,
                `T steht im Quadrat: 2 · ${Z.n(Z.r(rT * 100, 2))} % = ${Z.n(Z.r(2 * rT * 100, 2))} %`, `Δg/g = ${Z.n(Z.r(rl * 100, 2))} % + ${Z.n(Z.r(2 * rT * 100, 2))} % ≈ ${Z.n(p, 1)} %`] }; } },
    { gen: () => {
      const g = Z.int(955, 1005) / 100, p = Z.pick([1, 1.5, 2, 2.5, 3]), dg = Z.r(g * p / 100, 2);
      return { type: "num", q: `Du hast g = ${Z.n(g, 2)} m/s² mit einer relativen Unsicherheit von ${Z.n(p)} % bestimmt. Berechne die absolute Unsicherheit Δg (zwei Nachkommastellen).`,
        answer: dg, tol: 0.011, unit: "m/s²", hint: "Δg = g · relative Unsicherheit", explain: `Δg ≈ ${Z.n(dg, 2)} m/s², also g = (${Z.n(g, 2)} ± ${Z.n(dg, 2)}) m/s².`,
        steps: [`Δg = ${Z.n(g, 2)} m/s² · ${Z.n(p / 100)} = ${Z.n(dg, 2)} m/s²`, `Ergebnis: g = (${Z.n(g, 2)} ± ${Z.n(dg, 2)}) m/s²`] }; } },
    { gen: () => {
      const ok = Math.random() < 0.5, d = Z.pick([0.1, 0.15, 0.2]), g = ok ? Z.r(9.81 + Z.pick([-1, 1]) * Z.r(d * 0.6, 2), 2) : Z.r(9.81 + Z.pick([-1, 1]) * Z.r(d + Z.pick([0.1, 0.15, 0.2]), 2), 2);
      const lo = Z.r(g - d, 2), hi = Z.r(g + d, 2);
      return { type: "mc", q: `Dein Ergebnis: g = (${Z.n(g, 2)} ± ${Z.n(d, 2)}) m/s². Der Literaturwert ist 9,81 m/s². Wie bewertest du das?`,
        options: ["Stimmt im Rahmen der Unsicherheit mit dem Literaturwert überein.", "Weicht mehr ab als die Unsicherheit – ein systematischer Fehler ist zu vermuten.", "Man kann es nicht bewerten.", "Das Ergebnis ist falsch, weil es nicht genau 9,81 ist."],
        correct: ok ? 0 : 1, hint: `Liegt 9,81 im Bereich von ${Z.n(lo, 2)} bis ${Z.n(hi, 2)}?`,
        explain: ok ? `9,81 liegt zwischen ${Z.n(lo, 2)} und ${Z.n(hi, 2)} – das Ergebnis stimmt überein.` : `9,81 liegt nicht zwischen ${Z.n(lo, 2)} und ${Z.n(hi, 2)}. Die Abweichung ist größer als die Unsicherheit – suche nach systematischen Fehlern (z. B. Länge bis zum Schwerpunkt, Luftwiderstand).`,
        steps: [`Unsicherheitsbereich: ${Z.n(g, 2)} − ${Z.n(d, 2)} = ${Z.n(lo, 2)} bis ${Z.n(g, 2)} + ${Z.n(d, 2)} = ${Z.n(hi, 2)} m/s²`, ok ? "9,81 liegt in diesem Bereich → Übereinstimmung." : "9,81 liegt außerhalb → systematischer Fehler wahrscheinlich."] }; } },
    { type: "mc", q: "Für die Federkonstante gilt D = 4π² · m : T². Welche Größe solltest du besonders genau messen?", options: ["T, weil es im Quadrat steht und doppelt in die Unsicherheit eingeht", "m, weil es im Zähler steht", "4π², weil es eine Konstante ist", "Alle gleich – Exponenten spielen keine Rolle."], correct: 0,
      hint: "Exponent n → n-fache relative Unsicherheit.", explain: "ΔD/D = Δm/m + 2 · ΔT/T. Die Periodendauer geht doppelt ein – deshalb viele Perioden messen." }
  ] }
};
LEVELS.forEach(l => {
  const f = FEHLER[l.id]; if (!f) return;
  l.tasks.push({ title: f.title, part: F_PART, variants: f.variants });
  l.kompetenzen.push({ 6: "Fehlerquellen benennen: Messgerät, du selbst, Umgebung", 7: "Ausreißer erkennen und begründet streichen", 8: "Systematische und zufällige Fehler unterscheiden",
    9: "Unsicherheit einer Messreihe (halbe Spannweite) angeben, mit Fehlerarten umgehen", 10: "Gerätefehler und Größtfehler (relative Unsicherheiten addieren) berechnen",
    11: "Standardabweichung, Unsicherheit des Mittelwerts und Multimeter-Genauigkeit berechnen", 12: "Fehlerfortpflanzung mit Potenzen, Ergebnis mit Unsicherheit bewerten" }[l.id]);
});
// Forscherbuch: M17 ab Level 6, mit Teilen für jede Klassenstufe
(() => {
  const m = BOOK.find(b => b.id === "M17"); if (!m) return;
  m.level = 6; m.title = "M17 Fehlerbetrachtung";
  m.html = `
<h4>Woher kommen Fehler? (ab Level 6)</h4><ul><li><b>Messgerät:</b> ungenau, nicht genullt, Batterie schwach</li><li><b>Du beim Messen:</b> schräg abgelesen, zu spät gestoppt, falsch abgeschrieben</li><li><b>Umgebung:</b> Wind, Wärme, Erschütterung</li><li><b>Aufbau / Methode:</b> Lineal nicht bei 0, Feder hängt schräg, Wärmeverluste</li></ul>
<h4>Ausreißer (ab Level 7)</h4><p>Ein Wert, der viel stärker abweicht als alle anderen. Prüfen → lesbar durchstreichen → Grund notieren → nicht in den Mittelwert → Messung wiederholen.</p>
<h4>Fehlerarten und was du tust (ab Level 8)</h4>
<table class="dt"><tr><th></th><th>Erkennen</th><th>Was tun?</th></tr>
<tr><th>grob</th><td>Versehen, einzelner Ausreißer</td><td>streichen, wiederholen – nicht in die Unsicherheit</td></tr>
<tr><th>systematisch</th><td>alle Werte in dieselbe Richtung verschoben</td><td>Ursache finden, kalibrieren, korrigieren – Mitteln hilft nicht</td></tr>
<tr><th>zufällig</th><td>Werte schwanken nach oben und unten</td><td>mehrmals messen, Mittelwert und Unsicherheit angeben</td></tr></table>
<h4>Wie groß? (ab Level 8–11)</h4><ul><li>Analoge Skala: ± halber kleinster Skalenwert. Digitalanzeige: ± 1 in der letzten Stelle.</li><li>Zeit mit der Hand gestoppt: ± 0,25 s (bei n Perioden: 0,25 s : n).</li><li>Genauigkeitsklasse k: ± k % vom <b>Messbereich</b> (Klasse 2,5, 10 V → ± 0,25 V).</li><li>Digitalmultimeter: ± (p % vom Messwert + k Digits).</li></ul>
<h4>Messreihe auswerten (ab Level 9)</h4><ul><li>Mittelwert x̄; Unsicherheit Δx = (x<sub>max</sub> − x<sub>min</sub>) : 2</li><li>Relative Unsicherheit: Δx : x̄ · 100 %</li><li>Ab Level 11: Standardabweichung s = √( Σ(xᵢ − x̄)² : (n − 1) ) (Numbers: STABW), Unsicherheit des Mittelwerts s : √n</li></ul>
<h4>Größtfehler (ab Level 10)</h4><ul><li>Summe/Differenz: absolute Unsicherheiten addieren.</li><li>Produkt/Quotient: relative Unsicherheiten addieren (R = U/I: ΔR/R = ΔU/U + ΔI/I).</li><li>Potenz (ab Level 12): Exponent mal relative Unsicherheit (g = 4π²l/T²: Δg/g = Δl/l + 2·ΔT/T).</li><li>Mehrere Beiträge (zufällig + Gerät): addieren.</li></ul>
<h4>Ergebnis angeben und bewerten</h4><p><code>x = (Wert ± Unsicherheit) Einheit</code>, gleich gerundet, z. B. g = (9,8 ± 0,2) m/s². Liegt der Literaturwert im Bereich → Übereinstimmung. Sonst: systematischen Fehler suchen und Verbesserungen vorschlagen (beim größten Beitrag anfangen).</p>`;
})();
