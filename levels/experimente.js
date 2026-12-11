// ================= DIGITALES EXPERIMENT AM BRAUKESSEL =================
// Mit den gesammelten Laborteilen wird ein echtes Experiment durchgeführt:
// 1 Aufbau (richtige Geräte wählen) · 2 Messen (Messgerät selbst ablesen) · 3 Auswerten (mit den eigenen Messwerten)
// 4 Fehlerbetrachtung (systematischen und zufälligen Fehler physikalisch korrekt formulieren)
// 5 Toleranz (Abweichung vom Sollwert berechnen und beurteilen). Erst dann ist der Trank fertig.
const rausch = a => (Math.random() * 2 - 1) * a;
const SYS_GAP = ["systematischer", "zufälliger", "grober"];

const EXPERIMENTE = {
  6: {
    title: "Wasser erwärmen", ziel: "Untersuche, wie sich die Temperatur von Wasser ändert, wenn du es mit der Kochplatte erwärmst. Lies jede Minute die Temperatur ab.",
    needed: ["Thermometer", "Stoppuhr", "Kochplatte", "Becherglas"], wrong: ["Experimentierleuchte", "Federwaage", "Regal mit Glasgeräten"],
    why: { "Thermometer": "Womit misst du die Temperatur?", "Stoppuhr": "Womit misst du die Zeit?", "Kochplatte": "Womit erwärmst du das Wasser?", "Becherglas": "Worin ist das Wasser?" },
    vars: [0, 1, 2, 3, 4, 5], varSym: "t", varUnit: "min", varFmt: v => `t = ${v} min`,
    mess: { sym: "ϑ", name: "Temperatur ϑ", unit: "°C", kind: "thermo", tick: 1, dec: 0, hint: "Jeder kleine Strich bedeutet 1 °C. Lies am oberen Ende der roten Säule ab und runde auf ganze Grad." },
    setup(){ const th0 = Z.int(18, 24), rate = Z.pick([6, 7, 8, 9]); return { rate, val: t => th0 + rate * t + 1 + rausch(0.3) }; },
    auswert(e){
      const a = e.rows[0], b = e.rows[5], X = Z.r((b - a) / 5, 1);
      return { X, dec: 1, unit: "°C pro min", task: { type: "num", title: "Auswertung", answer: X, tol: 0.06, unit: "°C pro min",
        q: `Um wie viel °C ist die Temperatur im Mittel pro Minute gestiegen? Rechne mit deinen Messwerten: (ϑ bei 5 min − ϑ bei 0 min) : 5.`,
        hint: "Temperaturunterschied zwischen Anfang und Ende, geteilt durch 5 Minuten.", explain: `Die Temperatur stieg im Mittel um ${Z.n(X)} °C pro Minute.`,
        steps: [`Temperaturunterschied: ${Z.n(b)} °C − ${Z.n(a)} °C = ${Z.n(b - a)} °C`, `Pro Minute: ${Z.n(b - a)} °C : 5 = ${Z.n(X)} °C`] } };
    },
    soll: r => ({ S: r.rate, typ: "abs", tol: 1, unit: "°C pro min", text: `Laut Versuchsanleitung steigt die Temperatur bei dieser Kochplatte um ${r.rate} °C pro Minute. Erlaubt ist eine Abweichung von ± 1 °C pro Minute.` }),
    sysKurz: "Das Thermometer steckte zu nah an der heißen Bodenplatte.",
    sys: { type: "cloze", title: "Systematischen Fehler formulieren",
      q: "Fülle die Lücken so aus, dass der Satz physikalisch richtig ist.",
      text: "Das Thermometer steckt fast am Boden des Becherglases, direkt über der Kochplatte. Dort ist das Wasser {0} als im Rest des Becherglases. Deshalb sind {1} gemessenen Temperaturen {2}. Das ist ein {3} Fehler.",
      gaps: [["wärmer", "kälter"], ["alle", "nur manche"], ["etwas zu hoch", "etwas zu niedrig", "mal zu hoch, mal zu niedrig"], SYS_GAP], answers: [0, 0, 0, 0],
      hint: "Ein systematischer Fehler verschiebt alle Messwerte in dieselbe Richtung.", explain: "Nahe der Kochplatte ist das Wasser wärmer. Alle Werte sind deshalb etwas zu hoch – immer in dieselbe Richtung: ein systematischer Fehler." },
    zuf: { type: "mc", title: "Zufälligen Fehler formulieren", q: "Welcher Satz beschreibt einen zufälligen Fehler bei diesem Experiment physikalisch richtig?",
      options: ["Beim Ablesen der Skala schätzt man die Temperatur mal etwas zu hoch und mal etwas zu niedrig.", "Das Thermometer steckt immer zu nah an der Kochplatte, deshalb ist es ein zufälliger Fehler.", "Die Kochplatte heizt das Wasser gleichmäßig, das ist ein zufälliger Fehler.", "Ich habe mich beim Rechnen vertan, das ist ein zufälliger Fehler."], correct: 0,
      hint: "Zufällig heißt: Die Abweichung ist mal größer, mal kleiner.", explain: "Zufällige Fehler schwanken von Messung zu Messung in beide Richtungen – zum Beispiel beim Ablesen." }
  },
  7: {
    title: "Wie stark dehnt sich eine Feder?", ziel: "Hänge nacheinander verschiedene Kräfte an die Feder und lies am Lineal ab, wie weit sie sich verlängert. Das Lineal ist am Stativ befestigt.",
    needed: ["Feder am Stativ", "Federkraftmesser"], wrong: ["Vielfachmessgerät", "Schaltbrett", "Messzylinder"],
    why: { "Feder am Stativ": "Was soll gedehnt werden?", "Federkraftmesser": "Womit stellst du die Kraft ein und misst sie?" },
    vars: [0.5, 1, 1.5, 2, 2.5], varSym: "F", varUnit: "N", varFmt: v => `F = ${Z.n(v, 1)} N`,
    mess: { sym: "Δl", name: "Verlängerung Δl", unit: "cm", kind: "ruler", tick: 0.1, dec: 1, hint: "Jeder kleine Strich ist 1 mm = 0,1 cm. Lies dort ab, wo der rote Zeiger am Federende steht." },
    setup(){ const D = Z.pick([0.4, 0.5]); return { D, val: F => F / D + 0.2 + rausch(0.03) }; },
    auswert(e){
      const l = e.rows[2.5], X = Z.r(2.5 / l, 2);
      return { X, dec: 2, unit: "N/cm", task: { type: "num", title: "Auswertung", answer: X, tol: Math.max(0.011, X * 0.02), unit: "N/cm",
        q: `Berechne mit deinem Messwert bei F = 2,5 N den Quotienten F : Δl (auf zwei Nachkommastellen).`,
        hint: "Kraft geteilt durch Verlängerung.", explain: `F : Δl ≈ ${Z.n(X)} N/cm – das ist die Federkonstante D.`,
        steps: [`Dein Messwert: Δl = ${Z.n(l, 1)} cm bei F = 2,5 N`, `F : Δl = 2,5 N : ${Z.n(l, 1)} cm ≈ ${Z.n(X)} N/cm`] } };
    },
    soll: r => ({ S: r.D, typ: "abs", tol: 0.05, unit: "N/cm", text: `Der Hersteller gibt für diese Feder D = ${Z.n(r.D, 2)} N/cm an. Erlaubt ist eine Abweichung von ± 0,05 N/cm.` }),
    sysKurz: "Das Lineal war nicht auf null gestellt, alle Verlängerungen sind 0,2 cm zu groß.",
    sys: { type: "cloze", title: "Systematischen Fehler formulieren", q: "Fülle die Lücken so aus, dass der Satz physikalisch richtig ist.",
      text: "Das Lineal wurde nicht auf null gestellt: Schon ohne Wägestück zeigt der Zeiger 0,2 cm an. Dadurch ist jede abgelesene Verlängerung um 0,2 cm {0}. Der Quotient F : Δl wird deshalb {1}. Weil der Fehler bei jeder Messung {2} wirkt, ist es ein {3} Fehler.",
      gaps: [["zu groß", "zu klein", "mal zu groß, mal zu klein"], ["etwas zu klein", "etwas zu groß", "nicht verändert"], ["gleich", "unterschiedlich"], SYS_GAP], answers: [0, 0, 0, 0],
      hint: "Wird Δl größer, wird der Quotient F : Δl kleiner.", explain: "Jede Verlängerung ist um denselben Betrag zu groß, der Quotient deshalb zu klein – ein systematischer Fehler." },
    zuf: { type: "mc", title: "Zufälligen Fehler formulieren", q: "Welcher Satz beschreibt einen zufälligen Fehler bei diesem Experiment physikalisch richtig?",
      options: ["Die Feder schwingt nach dem Anhängen leicht nach, deshalb liest man die Länge mal etwas zu groß und mal etwas zu klein ab.", "Das Lineal ist immer um 0,2 cm verschoben, das ist ein zufälliger Fehler.", "Die Feder ist zu weich, das ist ein zufälliger Fehler.", "Die Wägestücke wurden zufällig ausgewählt, das ist ein zufälliger Fehler."], correct: 0,
      hint: "Zufällig heißt: mal in die eine, mal in die andere Richtung.", explain: "Das Nachschwingen führt zu Ablesewerten, die mal zu groß und mal zu klein sind – ein zufälliger Fehler." }
  },
  8: {
    title: "Widerstand eines Drahtes", ziel: "Bestimme den Widerstand eines Konstantandrahtes. Stelle verschiedene Spannungen ein und lies jeweils die Stromstärke am Stromsensor ab.",
    needed: ["Bauteilkasten", "Messwerterfassung"], wrong: ["Temperatursensor", "Heizplatte", "Federstativ"],
    why: { "Bauteilkasten": "Wo sind Draht, Kabel und Netzgerät?", "Messwerterfassung": "Womit misst du Spannung und Stromstärke digital?" },
    vars: [1, 2, 3, 4, 5, 6], varSym: "U", varUnit: "V", varFmt: v => `U = ${v} V`,
    mess: { sym: "I", name: "Stromstärke I", unit: "mA", kind: "digital", dec: 0, label: "Stromsensor", hint: "Übernimm die Anzeige genau so, wie sie dasteht." },
    setup(){ const R = 20 * (1 + rausch(0.03)), Rk = 0.4 + Math.random() * 0.4; return { val: U => U / (R + Rk) * 1000 + rausch(0.7) }; },
    auswert(e){
      const I = e.rows[6], X = Z.r(6 / (I / 1000), 1);
      return { X, dec: 1, unit: "Ω", task: { type: "num", title: "Auswertung", answer: X, tol: 0.15, unit: "Ω",
        q: `Berechne mit deinem Messwert bei U = 6 V den Widerstand R = U : I (auf eine Nachkommastelle).`,
        hint: "Rechne die Stromstärke zuerst in Ampere um.", explain: `R ≈ ${Z.n(X)} Ω.`,
        steps: [`I = ${I} mA = ${Z.n(I / 1000)} A`, `R = 6 V : ${Z.n(I / 1000)} A ≈ ${Z.n(X)} Ω`] } };
    },
    soll: () => ({ S: 20, typ: "rel", tol: 5, unit: "Ω", text: "Laut Aufdruck hat der Draht einen Widerstand von 20 Ω mit einer Toleranz von ± 5 %." }),
    sysKurz: "Die Kabel haben selbst einen kleinen Widerstand, der mitgemessen wird.",
    sys: { type: "cloze", title: "Systematischen Fehler formulieren", q: "Fülle die Lücken so aus, dass der Satz physikalisch richtig ist.",
      text: "Die Kabel zwischen Netzgerät und Draht haben selbst einen kleinen Widerstand. Dadurch ist die Stromstärke bei jeder Spannung {0}, und der berechnete Widerstand wird {1}. Der Fehler verschiebt alle Werte in {2} Richtung – er ist {3}.",
      gaps: [["etwas zu klein", "etwas zu groß"], ["etwas zu groß", "etwas zu klein"], ["dieselbe", "eine zufällige"], ["systematisch", "zufällig"]], answers: [0, 0, 0, 0],
      hint: "Mehr Widerstand im Stromkreis bedeutet weniger Strom.", explain: "Der Kabelwiderstand verkleinert jede Stromstärke, U : I wird deshalb zu groß – immer in dieselbe Richtung: systematisch." },
    zuf: { type: "mc", title: "Zufälligen Fehler formulieren", q: "Welcher Satz beschreibt einen zufälligen Fehler bei diesem Experiment physikalisch richtig?",
      options: ["Die Anzeige der Stromstärke schwankt in der letzten Stelle, weil die Krokodilklemmen nicht immer gleich gut Kontakt haben.", "Die Kabel haben einen Widerstand, das ist ein zufälliger Fehler.", "Der Sensor ist nicht kalibriert und zeigt immer zu viel an, das ist ein zufälliger Fehler.", "Die Spannung wurde in 1-V-Schritten erhöht, das ist ein zufälliger Fehler."], correct: 0,
      hint: "Zufällig heißt: Die Abweichung ändert sich von Messung zu Messung.", explain: "Wechselnder Kontakt lässt die Anzeige mal etwas höher, mal etwas niedriger ausfallen – ein zufälliger Fehler." }
  },
  9: {
    title: "Fallbeschleunigung g bestimmen", ziel: "Lass eine Kugel aus verschiedenen Höhen fallen. Die Lichtschranke misst die Fallzeit. Bestimme daraus g.",
    needed: ["Fallgerät", "Lichtschranke", "Maßband-Station"], wrong: ["Diodenplatine"],
    why: { "Fallgerät": "Woran hängt die Kugel?", "Lichtschranke": "Womit misst du die Fallzeit?", "Maßband-Station": "Womit misst du die Fallhöhe?" },
    vars: [0.2, 0.4, 0.6, 0.8, 1.0], varSym: "h", varUnit: "m", varFmt: v => `h = ${Z.n(v, 1)} m`,
    mess: { sym: "t", name: "Fallzeit t", unit: "ms", kind: "digital", dec: 0, label: "Zeitmessgerät", hint: "Übernimm die Anzeige in Millisekunden genau so, wie sie dasteht." },
    setup(){ const d = Z.int(3, 9); return { val: h => Math.sqrt(2 * h / 9.81) * 1000 + d + rausch(1) }; },
    auswert(e){
      const t = e.rows[1], X = Z.r(2 * 1 / (t / 1000) ** 2, 2);
      return { X, dec: 2, unit: "m/s²", task: { type: "num", title: "Auswertung", answer: X, tol: 0.03, unit: "m/s²",
        q: `Berechne mit deinem Messwert bei h = 1,0 m die Fallbeschleunigung g = 2h : t² (auf zwei Nachkommastellen).`,
        hint: "t zuerst in Sekunden umrechnen.", explain: `g ≈ ${Z.n(X)} m/s².`,
        steps: [`t = ${t} ms = ${Z.n(t / 1000)} s`, `t² = ${Z.n(Z.r((t / 1000) ** 2, 5))} s²`, `g = 2 · 1,0 m : ${Z.n(Z.r((t / 1000) ** 2, 5))} s² ≈ ${Z.n(X)} m/s²`] } };
    },
    soll: () => ({ S: 9.81, typ: "rel", tol: 3, unit: "m/s²", text: "Der Literaturwert ist g = 9,81 m/s². Für dieses Schulexperiment ist eine Abweichung von ± 3 % in Ordnung." }),
    sysKurz: "Der Haltemagnet lässt die Kugel erst kurz nach dem Start der Zeitmessung los.",
    sys: { type: "cloze", title: "Systematischen Fehler formulieren", q: "Fülle die Lücken so aus, dass der Satz physikalisch richtig ist.",
      text: "Der Haltemagnet lässt die Kugel erst einige Millisekunden nach dem Start der Zeitmessung los. Dadurch ist jede gemessene Fallzeit {0}, und der berechnete Wert für g wird {1}. Weil die Verzögerung bei jeder Messung {2} ist, handelt es sich um einen {3} Fehler.",
      gaps: [["etwas zu groß", "etwas zu klein"], ["zu klein", "zu groß"], ["ungefähr gleich groß", "ganz unterschiedlich"], ["systematischen", "zufälligen", "groben"]], answers: [0, 0, 0, 0],
      hint: "t steht in g = 2h : t² im Nenner.", explain: "Die Zeit ist immer etwas zu lang, deshalb wird g zu klein – ein systematischer Fehler." },
    zuf: { type: "mc", title: "Zufälligen Fehler formulieren", q: "Welcher Satz beschreibt einen zufälligen Fehler bei diesem Experiment physikalisch richtig?",
      options: ["Die Kugel fällt nicht jedes Mal genau gleich durch die Lichtschranke, deshalb schwanken die gemessenen Zeiten um wenige Millisekunden.", "Der Luftwiderstand bremst die Kugel immer etwas, das ist ein zufälliger Fehler.", "Der Haltemagnet verzögert jeden Start gleich, das ist ein zufälliger Fehler.", "Die Erdbeschleunigung schwankt zufällig."], correct: 0,
      hint: "Ein zufälliger Fehler ist bei jeder Messung etwas anders.", explain: "Kleine Unterschiede beim Durchfallen der Lichtschranke streuen in beide Richtungen – zufällig. Luftwiderstand und Magnetverzögerung wirken immer gleich – systematisch." }
  },
  10: {
    title: "g mit dem Fadenpendel", ziel: "Miss für verschiedene Fadenlängen die Zeit für 10 Schwingungen. Die Fadenlänge l wird vom Aufhängepunkt bis zum oberen Rand der Kugel gemessen.",
    needed: ["Pendelstativ", "Präzisionsuhr"], wrong: ["Laser-Station", "Wellenwanne"],
    why: { "Pendelstativ": "Woran hängt das Pendel?", "Präzisionsuhr": "Womit stoppst du die Zeit?" },
    vars: [0.4, 0.6, 0.8, 1.0, 1.2], varSym: "l", varUnit: "m", varFmt: v => `l = ${Z.n(v, 1)} m`,
    mess: { sym: "t₁₀", name: "Zeit für 10 Schwingungen t₁₀", unit: "s", kind: "digital", dec: 2, label: "Stoppuhr", hint: "Übernimm die Anzeige mit zwei Nachkommastellen." },
    setup(){ return { val: l => 10 * 2 * Math.PI * Math.sqrt((l + 0.02) / 9.81) + rausch(0.12) }; },
    auswert(e){
      const t = e.rows[1.2], T = t / 10, X = Z.r(PI4 * 1.2 / T ** 2, 2);
      return { X, dec: 2, unit: "m/s²", task: { type: "num", title: "Auswertung", answer: X, tol: 0.04, unit: "m/s²",
        q: `Berechne mit deinem Messwert bei l = 1,2 m zuerst T = t₁₀ : 10 und dann g = 4π² · l : T² (auf zwei Nachkommastellen, 4π² ≈ 39,48).`,
        hint: "Erst durch 10 teilen, dann quadrieren.", explain: `g ≈ ${Z.n(X)} m/s².`,
        steps: [`T = ${Z.n(t, 2)} s : 10 = ${Z.n(T, 3)} s`, `T² = ${Z.n(Z.r(T * T, 4))} s²`, `g = 39,48 · 1,2 m : ${Z.n(Z.r(T * T, 4))} s² ≈ ${Z.n(X)} m/s²`] } };
    },
    soll: () => ({ S: 9.81, typ: "rel", tol: 2, unit: "m/s²", text: "Der Literaturwert ist g = 9,81 m/s². Für dieses Experiment ist eine Abweichung von ± 2 % in Ordnung." }),
    sysKurz: "Die Fadenlänge wurde nur bis zum Kugelrand statt bis zum Kugelmittelpunkt gemessen.",
    sys: { type: "cloze", title: "Systematischen Fehler formulieren", q: "Fülle die Lücken so aus, dass der Satz physikalisch richtig ist.",
      text: "Die Pendellänge wurde nur bis zum oberen Rand der Kugel gemessen, nicht bis zu ihrem Mittelpunkt. Die eingesetzte Länge ist deshalb {0}, und der berechnete Wert für g wird {1}. Das ist ein {2} Fehler, der sich {3} durch Mitteln vieler Messungen verringern lässt.",
      gaps: [["zu klein", "zu groß"], ["zu klein", "zu groß"], SYS_GAP, ["nicht", "gut"]], answers: [0, 0, 0, 0],
      hint: "l steht in g = 4π² · l : T² im Zähler.", explain: "Die eingesetzte Länge ist zu klein, also wird g zu klein. Mitteln hilft nicht, weil der Fehler immer gleich wirkt." },
    zuf: { type: "mc", title: "Zufälligen Fehler formulieren", q: "Welcher Satz beschreibt einen zufälligen Fehler bei diesem Experiment physikalisch richtig?",
      options: ["Die Reaktionszeit beim Starten und Stoppen der Uhr ist mal etwas länger, mal etwas kürzer; das Messen von 10 Schwingungen verkleinert ihren Einfluss.", "Die Reaktionszeit ist immer genau gleich groß, deshalb ist sie ein zufälliger Fehler.", "Die Länge wurde bis zum Kugelrand gemessen, das ist ein zufälliger Fehler.", "Die Kugel ist zu schwer, das ist ein zufälliger Fehler."], correct: 0,
      hint: "Zufällige Fehler schwanken – und lassen sich durch mehrere Perioden verkleinern.", explain: "Die Reaktionszeit schwankt von Messung zu Messung. Bei 10 Schwingungen verteilt sie sich auf 10 Perioden." }
  },
  11: {
    title: "Entladung eines Kondensators", ziel: "Ein Kondensator (470 µF) entlädt sich über einen Widerstand (47 kΩ). Lies alle 10 s die Entladestromstärke ab und bestimme die Zeitkonstante τ.",
    needed: ["Kondensatorbank", "Stromsensor", "Widerstandsdekade"], wrong: ["Lange Spule", "Teslameter"],
    why: { "Kondensatorbank": "Was wird entladen?", "Stromsensor": "Womit misst du die Stromstärke?", "Widerstandsdekade": "Worüber entlädt sich der Kondensator?" },
    vars: [0, 10, 20, 30, 40, 50], varSym: "t", varUnit: "s", varFmt: v => `t = ${v} s`,
    mess: { sym: "I", name: "Stromstärke I", unit: "µA", kind: "digital", dec: 0, label: "Stromsensor", hint: "Übernimm die Anzeige genau so, wie sie dasteht." },
    setup(){ const tau = 47000 * 470e-6 * (1.04 + Math.random() * 0.12), I0 = 10 / 47000 * 1e6; return { val: t => I0 * Math.exp(-t / tau) + rausch(0.8) }; },
    auswert(e){
      const a = e.rows[0], b = e.rows[30], X = Z.r(30 / Math.log(a / b), 1);
      return { X, dec: 1, unit: "s", task: { type: "num", title: "Auswertung", answer: X, tol: Math.max(0.2, X * 0.02), unit: "s",
        q: `Für die Entladung gilt I = I₀ · e^(−t/τ). Berechne mit deinen Messwerten bei 0 s und 30 s die Zeitkonstante τ = 30 s : ln(I₀ : I) (auf eine Nachkommastelle).`,
        hint: "Erst I₀ : I berechnen, dann den natürlichen Logarithmus.", explain: `τ ≈ ${Z.n(X)} s.`,
        steps: [`I₀ : I = ${a} µA : ${b} µA ≈ ${Z.n(Z.r(a / b, 3))}`, `ln(${Z.n(Z.r(a / b, 3))}) ≈ ${Z.n(Z.r(Math.log(a / b), 3))}`, `τ = 30 s : ${Z.n(Z.r(Math.log(a / b), 3))} ≈ ${Z.n(X)} s`] } };
    },
    soll: () => ({ S: 22.1, typ: "rel", tol: 10, unit: "s", text: "Aus den Aufdrucken folgt τ = R · C = 47 kΩ · 470 µF ≈ 22,1 s. Wegen der Bauteiltoleranzen ist eine Abweichung von ± 10 % zu erwarten." }),
    sysKurz: "Die tatsächliche Kapazität des Elektrolytkondensators ist größer als aufgedruckt (Bauteiltoleranz).",
    sys: { type: "cloze", title: "Systematischen Fehler formulieren", q: "Fülle die Lücken so aus, dass der Satz physikalisch richtig ist.",
      text: "Der Elektrolytkondensator hat laut Datenblatt eine Toleranz von −10 % bis +20 %. Ist seine tatsächliche Kapazität größer als aufgedruckt, dann ist die Zeitkonstante {0}, und der Strom fällt bei jeder Messung {1} ab. Diese Abweichung ist {2} und lässt sich {3} durch Wiederholen der Messung verringern.",
      gaps: [["größer", "kleiner"], ["langsamer", "schneller"], ["systematisch", "zufällig"], ["nicht", "gut"]], answers: [0, 0, 0, 0],
      hint: "τ = R · C: größeres C, größeres τ.", explain: "Ein größeres C ergibt ein größeres τ, der Strom fällt langsamer ab – bei jeder Messung gleich, also systematisch." },
    zuf: { type: "mc", title: "Zufälligen Fehler formulieren", q: "Welcher Satz beschreibt einen zufälligen Fehler bei diesem Experiment physikalisch richtig?",
      options: ["Das Messsignal des Stromsensors rauscht, deshalb liegen die einzelnen Messwerte um ein bis zwei Mikroampere mal über, mal unter der Entladekurve.", "Der Kondensator hat mehr Kapazität als aufgedruckt, das ist ein zufälliger Fehler.", "Der Strom nimmt exponentiell ab, das ist ein zufälliger Fehler.", "Der Widerstand wurde auf 47 kΩ eingestellt, das ist ein zufälliger Fehler."], correct: 0,
      hint: "Rauschen schwankt um den wahren Wert.", explain: "Rauschen streut in beide Richtungen um die Kurve – ein zufälliger Fehler." }
  },
  12: {
    title: "Federkonstante dynamisch bestimmen", ziel: "Hänge verschiedene Massen an die Feder und lass sie schwingen. Der Beschleunigungssensor liefert die Periodendauer T. Vergleiche D mit dem Wert aus der statischen Messung.",
    needed: ["Federstation", "Beschleunigungssensor"], wrong: ["Laser-Optikbank"],
    why: { "Federstation": "Woran schwingt die Masse?", "Beschleunigungssensor": "Womit misst du die Periodendauer?" },
    vars: [50, 100, 150, 200, 250], varSym: "m", varUnit: "g", varFmt: v => `m = ${v} g`,
    mess: { sym: "T", name: "Periodendauer T", unit: "s", kind: "digital", dec: 3, label: "Periodendauer aus dem Sensor", hint: "Übernimm die Anzeige mit drei Nachkommastellen." },
    setup(){ const D = Z.pick([20, 25, 30]), mF = Z.int(15, 30) / 1000; return { D, val: m => 2 * Math.PI * Math.sqrt((m / 1000 + mF / 3) / D) + rausch(0.002) }; },
    auswert(e){
      const T = e.rows[250], X = Z.r(PI4 * 0.25 / T ** 2, 1);
      return { X, dec: 1, unit: "N/m", task: { type: "num", title: "Auswertung", answer: X, tol: Math.max(0.15, X * 0.015), unit: "N/m",
        q: `Berechne mit deinem Messwert bei m = 250 g die Federkonstante D = 4π² · m : T² (auf eine Nachkommastelle, 4π² ≈ 39,48).`,
        hint: "Masse in kg einsetzen.", explain: `D ≈ ${Z.n(X)} N/m.`,
        steps: [`m = 250 g = 0,25 kg`, `T² = ${Z.n(Z.r(T * T, 5))} s²`, `D = 39,48 · 0,25 kg : ${Z.n(Z.r(T * T, 5))} s² ≈ ${Z.n(X)} N/m`] } };
    },
    soll: r => ({ S: r.D, typ: "rel", tol: 3, unit: "N/m", text: `Die statische Messung ergab D = ${Z.n(r.D, 1)} N/m. Beide Verfahren sollen um höchstens 3 % voneinander abweichen.` }),
    sysKurz: "Die Masse der Feder selbst schwingt mit, wurde aber nicht berücksichtigt.",
    sys: { type: "cloze", title: "Systematischen Fehler formulieren", q: "Fülle die Lücken so aus, dass der Satz physikalisch richtig ist.",
      text: "Die Feder selbst hat Masse und schwingt mit, das wurde aber nicht berücksichtigt. Die eingesetzte Masse ist deshalb {0}, und der berechnete Wert für D wird {1}. Bei kleinen Massestücken ist dieser Fehler {2}. Er ist {3}.",
      gaps: [["zu klein", "zu groß"], ["zu klein", "zu groß"], ["größer", "kleiner"], ["systematisch", "zufällig"]], answers: [0, 0, 0, 0],
      hint: "Die schwingende Masse ist größer als nur das Massestück.", explain: "Mit zu kleiner Masse wird D = 4π² m : T² zu klein. Bei kleinen Massestücken macht die Federmasse relativ mehr aus – ein systematischer Fehler." },
    zuf: { type: "mc", title: "Zufälligen Fehler formulieren", q: "Welcher Satz beschreibt einen zufälligen Fehler bei diesem Experiment physikalisch richtig?",
      options: ["Das Beschleunigungssignal rauscht, deshalb bestimmt man die Zeit zwischen zwei Maxima mal etwas zu lang und mal etwas zu kurz.", "Die Federmasse wird vernachlässigt, das ist ein zufälliger Fehler.", "Die Feder ist zu hart, das ist ein zufälliger Fehler.", "Ich habe die Masse falsch notiert, das ist ein zufälliger Fehler."], correct: 0,
      hint: "Zufällig = in beide Richtungen streuend.", explain: "Das Rauschen verschiebt die Maxima mal früher, mal später. Eine falsch notierte Masse wäre ein grober Fehler." }
  }
};

// ---------------- Ablauf ----------------
function openExperiment(){
  if (G.expDone){ openBrew(); return; } // nach einer Niederlage: Trank mit dem kurzen Brau-Protokoll neu brauen
  if (G.exp){ ({ aufbau: expAufbau, messen: expMessen, auswert: expAuswerten, fehler: expFehler, tol: expToleranz })[G.exp.stage](); return; } // dort weiter, wo man aufgehört hat
  const ex = EXPERIMENTE[G.level.id];
  G.exp = { ex, run: ex.setup(), rows: {}, cache: {}, cur: null, wrongNow: 0, stage: "aufbau" };
  expAufbau();
}
function expTag(n, txt){ return `<span class="tag">Brau-Experiment · Schritt ${n} von 5: ${txt}</span>`; }
function expIcon(tile){ const u = atlasCanvas.toDataURL(), s = 34; return `background-image:url(${u});background-size:${AT * s}px ${AT * s}px;background-position:-${(T[tile] % AT) * s}px -${Math.floor(T[tile] / AT) * s}px`; }
function expAufbau(){
  G.exp.stage = "aufbau";
  const e = G.exp, ex = e.ex, sel = new Set();
  const names = [...new Set(G.level.tasks.map(t => t.part.name))];
  const tileOf = n => G.level.tasks.find(t => t.part.name === n).part.tile;
  showModal(`${expTag(1, "Aufbau")}<h2>${esc(ex.title)}</h2><p class="q" style="font-weight:400">${esc(ex.ziel)}</p>
    <p><b>Wähle aus deinem Labor die Geräte aus, die du für dieses Experiment brauchst.</b></p>
    <div class="devs">${names.map(n => `<button class="dev" data-n="${esc(n)}"><span class="ico" style="${expIcon(tileOf(n))}"></span>${esc(n)}</button>`).join("")}</div>
    <div id="eFb"></div><div class="actions"><button class="btn" onclick="closeModal()">Später</button><button class="btn blue" id="eChk">Aufbauen</button></div>`);
  document.querySelectorAll(".dev").forEach(b => b.onclick = () => { const n = b.dataset.n; sel.has(n) ? sel.delete(n) : sel.add(n); b.classList.toggle("sel", sel.has(n)); });
  $("eChk").onclick = () => {
    const miss = ex.needed.filter(n => !sel.has(n)), wrong = ex.wrong.filter(n => sel.has(n));
    if (!miss.length && !wrong.length){ expMessen(); return; }
    G.mistakes++;
    $("eFb").innerHTML = `<div class="fb bad"><b>So funktioniert der Aufbau noch nicht.</b><ul>${miss.map(n => `<li>Es fehlt noch ein Gerät. ${esc(ex.why[n])}</li>`).join("")}${wrong.map(n => `<li>${esc(n)} brauchst du für dieses Experiment nicht.</li>`).join("")}</ul></div>`;
  };
}
// Messgeräte zeichnen: Thermometer und Lineal als vergrößerter Skalenausschnitt, sonst Digitalanzeige
function instrumentSVG(m, d){
  if (d === null) return `<svg class="inst" viewBox="0 0 220 300"><text x="110" y="150" text-anchor="middle" font-size="15" fill="#555">Wähle links eine Einstellung.</text></svg>`;
  if (m.kind === "thermo"){
    const lo = Math.floor(d) - 7, y = v => 262 - (v - lo) * 15;
    let s = `<svg class="inst" viewBox="0 0 220 300"><rect x="0" y="0" width="220" height="300" fill="#fff"/><text x="110" y="18" text-anchor="middle" font-size="12" fill="#555">Lupe: Ausschnitt der Skala (°C)</text>
      <rect x="80" y="${y(lo + 15) - 6}" width="18" height="${262 - y(lo + 15) + 22}" rx="9" fill="#eef6fb" stroke="#888"/><circle cx="89" cy="286" r="12" fill="#d0302a"/>
      <rect x="85" y="${y(d)}" width="8" height="${286 - y(d)}" fill="#d0302a"/>`;
    for (let v = lo; v <= lo + 15; v++){ const big = v % 5 === 0; s += `<line x1="100" y1="${y(v)}" x2="${big ? 122 : 112}" y2="${y(v)}" stroke="#222" stroke-width="${big ? 2 : 1}"/>`; if (big) s += `<text x="126" y="${y(v) + 5}" font-size="14" font-weight="700">${v}</text>`; }
    return s + "</svg>";
  }
  if (m.kind === "ruler"){
    const lo = Math.max(0, Math.floor(d) - 1), y = v => 40 + (v - lo) * 75;
    let s = `<svg class="inst" viewBox="0 0 220 300"><rect x="0" y="0" width="220" height="300" fill="#fff"/><text x="110" y="18" text-anchor="middle" font-size="12" fill="#555">Lupe: Lineal in cm (null oben)</text>
      <rect x="60" y="30" width="70" height="262" fill="#f6e7b8" stroke="#a0843c"/>`;
    for (let k = 0; k <= 34; k++){ const v = lo + k / 10, yy = y(v); if (yy > 290) break; const len = k % 10 === 0 ? 30 : k % 5 === 0 ? 20 : 11;
      s += `<line x1="60" y1="${yy}" x2="${60 + len}" y2="${yy}" stroke="#222" stroke-width="${k % 10 === 0 ? 2 : 1}"/>`; if (k % 10 === 0) s += `<text x="${96}" y="${yy + 5}" font-size="15" font-weight="700">${lo + k / 10}</text>`; }
    s += `<line x1="30" y1="${y(d)}" x2="132" y2="${y(d)}" stroke="#d0302a" stroke-width="2"/><polygon points="${132},${y(d)} ${146},${y(d) - 7} ${146},${y(d) + 7}" fill="#d0302a"/><text x="150" y="${y(d) + 4}" font-size="11" fill="#d0302a">Federende</text>`;
    return s + "</svg>";
  }
  const txt = (+d).toFixed(m.dec).replace(".", ",");
  return `<svg class="inst" viewBox="0 0 220 300"><rect x="10" y="90" width="200" height="110" rx="10" fill="#22303a"/><text x="110" y="115" text-anchor="middle" font-size="13" fill="#9fb3c8">${esc(m.label)}</text>
    <rect x="24" y="124" width="172" height="62" rx="4" fill="#0f1a12"/><text x="182" y="168" text-anchor="end" font-size="34" font-family="ui-monospace,Menlo,monospace" fill="#7cff7c">${txt}</text>
    <text x="110" y="226" text-anchor="middle" font-size="16" font-weight="700">${esc(m.unit)}</text></svg>`;
}
function expDisp(v){ // angezeigter Wert (Digitalanzeige: gerundet), bleibt pro Einstellung gleich
  const e = G.exp, m = e.ex.mess;
  if (!(v in e.cache)){ const raw = e.run.val(v); e.cache[v] = m.kind === "digital" ? Z.r(raw, m.dec) : raw; }
  return e.cache[v];
}
function expMessen(msg = ""){
  G.exp.stage = "messen";
  const e = G.exp, ex = e.ex, m = ex.mess, cur = e.cur, d = cur === null ? null : expDisp(cur);
  const done = ex.vars.filter(v => v in e.rows).length, all = done === ex.vars.length;
  showModal(`${expTag(2, "Messen")}<h2>${esc(ex.title)}</h2>
    <p class="small">Stelle nacheinander alle Werte ein. Lies das Messgerät selbst ab und trage den Wert ein. ${esc(m.hint)}</p>
    <div class="exgrid"><div><div class="small"><b>Einstellung (${esc(ex.varSym)}):</b></div><div class="setv">${ex.vars.map(v => `<button class="btn sm ${v === cur ? "blue" : ""}" data-v="${v}">${esc(ex.varFmt(v))}${v in e.rows ? " ✓" : ""}</button>`).join("")}</div></div>
      <div>${instrumentSVG(m, d)}</div></div>
    ${cur !== null && !(cur in e.rows) ? `<div class="numrow" style="justify-content:center;margin-top:8px"><b>${esc(m.sym)} =</b><input class="inp" id="eVal" inputmode="decimal" autocomplete="off" placeholder="ablesen"><b>${esc(m.unit)}</b><button class="btn green" id="eIn">Eintragen</button></div>` : ""}
    <div id="eFb">${msg}</div>
    <table class="dt" style="margin:10px auto"><tr><th>${esc(ex.varSym)} in ${esc(ex.varUnit)}</th>${ex.vars.map(v => `<td>${esc(ex.varFmt(v).split("= ")[1].replace(" " + ex.varUnit, ""))}</td>`).join("")}</tr>
      <tr><th>${esc(m.sym)} in ${esc(m.unit)}</th>${ex.vars.map(v => `<td>${v in e.rows ? Z.n(e.rows[v], m.dec) : ""}</td>`).join("")}</tr></table>
    <div class="actions"><button class="btn" onclick="closeModal()">Später</button>${all ? `<button class="btn green" id="eNext">Weiter zur Auswertung</button>` : ""}</div>`);
  document.querySelectorAll(".setv [data-v]").forEach(b => b.onclick = () => { e.cur = +b.dataset.v; e.wrongNow = 0; expMessen(); });
  if ($("eVal")){
    const enter = () => {
      const val = parseFloat($("eVal").value.replace(",", ".").replace(/\s/g, ""));
      if (isNaN(val)){ $("eFb").innerHTML = `<div class="fb bad">Gib eine Zahl ein.</div>`; return; }
      const ok = m.kind === "digital" ? Math.abs(val - d) <= 0.5 * Math.pow(10, -m.dec) + 1e-9 : Math.abs(val - d) <= 0.6 * m.tick + 1e-9;
      if (ok){ e.rows[cur] = val; e.cur = null; expMessen(`<div class="fb ok">Eingetragen!</div>`); return; }
      G.mistakes++; e.wrongNow++;
      if (e.wrongNow >= 2){ const right = m.kind === "digital" ? d : Z.r(Math.round(d / m.tick) * m.tick, m.dec); e.rows[cur] = right; e.cur = null;
        expMessen(`<div class="fb bad">Richtig abgelesen wäre <b>${Z.n(right, m.dec)} ${esc(m.unit)}</b>. ${esc(m.hint)} Der Wert wurde eingetragen.</div>`); return; }
      $("eFb").innerHTML = `<div class="fb bad">Lies noch einmal genau ab. ${esc(m.hint)}</div>`;
    };
    $("eIn").onclick = enter; $("eVal").addEventListener("keydown", ev => { if (ev.key === "Enter") enter(); });
  }
  if ($("eNext")) $("eNext").onclick = () => { closeModal(); expAuswerten(); };
}
function expTable(){ // deine Messwerte, damit du sie beim Auswerten vor dir hast
  const e = G.exp, ex = e.ex, m = ex.mess;
  return { head: [`${ex.varSym} in ${ex.varUnit}`].concat(ex.vars.map(v => ex.varFmt(v).split("= ")[1].replace(" " + ex.varUnit, ""))),
    rows: [[`${m.sym} in ${m.unit}`].concat(ex.vars.map(v => Z.n(e.rows[v], m.dec)))] };
}
function expRun(tk, step, txt, next){ runTask(Object.assign({ table: expTable() }, tk), `Brau-Experiment · Schritt ${step} von 5: ${txt}`, next, null, true, null, { noStreak: true, failNext: next, failMsg: "Präge dir die Beispiellösung ein – es geht mit dem richtigen Ergebnis weiter." }); }
function expAuswerten(){
  const e = G.exp, a = e.ex.auswert(e); e.res = a; e.stage = "auswert";
  expRun(a.task, 3, "Auswertung", expFehler);
}
function expFehler(){
  G.exp.stage = "fehler";
  const ex = G.exp.ex;
  expRun(ex.sys, 4, "Fehlerbetrachtung", () => expRun(ex.zuf, 4, "Fehlerbetrachtung", expToleranz));
}
function expToleranz(){
  G.exp.stage = "tol";
  const e = G.exp, a = e.res, s = e.ex.soll(e.run), X = a.X, diff = Math.abs(X - s.S);
  const rel = diff / s.S * 100, dev = s.typ === "abs" ? Z.r(diff, a.dec) : Z.r(rel, 1), inside = dev <= s.tol + 1e-9; // mit dem gerundeten Wert vergleichen, den die Schüler sehen
  e.dev = dev; e.inside = inside; e.soll = s;
  const t1 = s.typ === "abs"
    ? { type: "num", title: "Abweichung vom Sollwert", answer: dev, tol: Math.pow(10, -a.dec) * 0.6, unit: s.unit,
        q: `${s.text} Dein Ergebnis: ${Z.n(X, a.dec)} ${s.unit}. Berechne die Abweichung |dein Wert − Sollwert|.`, hint: "Größerer Wert minus kleinerer Wert.",
        explain: `Die Abweichung beträgt ${Z.n(dev, a.dec)} ${s.unit}.`, steps: [`|${Z.n(X, a.dec)} − ${Z.n(s.S)}| = ${Z.n(dev, a.dec)} ${s.unit}`] }
    : { type: "num", title: "Relative Abweichung", answer: dev, tol: 0.15, unit: "%",
        q: `${s.text} Dein Ergebnis: ${Z.n(X, a.dec)} ${s.unit}. Berechne die relative Abweichung |dein Wert − Sollwert| : Sollwert · 100 % (eine Nachkommastelle).`, hint: "Erst den Unterschied, dann durch den Sollwert teilen, dann mal 100 %.",
        explain: `Die relative Abweichung beträgt etwa ${Z.n(dev, 1)} %.`,
        steps: [`Unterschied: |${Z.n(X, a.dec)} − ${Z.n(s.S)}| = ${Z.n(Z.r(diff, a.dec + 1))} ${s.unit}`, `Durch den Sollwert: ${Z.n(Z.r(diff, a.dec + 1))} : ${Z.n(s.S)} ≈ ${Z.n(Z.r(diff / s.S, 4))}`, `Mal 100 %: ≈ ${Z.n(dev, 1)} %`] };
  const tolTxt = s.typ === "abs" ? `± ${Z.n(s.tol)} ${s.unit}` : `± ${Z.n(s.tol)} %`;
  const t2 = { type: "mc", title: "Toleranz beurteilen", q: `Die Abweichung beträgt ${Z.n(dev, s.typ === "abs" ? a.dec : 1)} ${s.typ === "abs" ? s.unit : "%"}, erlaubt sind ${tolTxt}. Wie beurteilst du dein Ergebnis?`,
    options: ["Die Abweichung liegt innerhalb der Toleranz – das Ergebnis stimmt im Rahmen der Toleranz mit dem Sollwert überein.", "Die Abweichung ist größer als die Toleranz – das Ergebnis stimmt nicht mit dem Sollwert überein."], correct: inside ? 0 : 1,
    hint: "Vergleiche die Abweichung mit der erlaubten Toleranz.",
    explain: inside ? "Die Abweichung ist kleiner als die erlaubte Toleranz." : `Die Abweichung ist größer als erlaubt. Vermutete Ursache: ${e.ex.sysKurz}` };
  expRun(t1, 5, "Toleranz", () => expRun(t2, 5, "Toleranz", expFertig));
}
function expFertig(){
  const e = G.exp, ex = e.ex, m = ex.mess, a = e.res, s = e.soll;
  G.potion = true; burst(CX + 0.5, LH + 2, CZ + 0.5, G.level.potion.color, 40);
  startBoss(); buildHotbar(); updateHUD(); saveGame();
  showModal(`<span class="tag">Brau-Experiment abgeschlossen</span><h2>${esc(G.level.potion.name)} ist fertig!</h2>
    <p class="small"><b>Dein Protokoll: ${esc(ex.title)}</b></p>
    <table class="dt" style="margin:6px auto"><tr><th>${esc(ex.varSym)} in ${esc(ex.varUnit)}</th>${ex.vars.map(v => `<td>${esc(ex.varFmt(v).split("= ")[1].replace(" " + ex.varUnit, ""))}</td>`).join("")}</tr>
      <tr><th>${esc(m.sym)} in ${esc(m.unit)}</th>${ex.vars.map(v => `<td>${Z.n(e.rows[v], m.dec)}</td>`).join("")}</tr></table>
    <ul><li><b>Ergebnis:</b> ${Z.n(a.X, a.dec)} ${esc(a.unit)} (Sollwert ${Z.n(s.S, a.dec)} ${esc(s.unit)})</li>
      <li><b>Abweichung:</b> ${s.typ === "abs" ? `${Z.n(e.dev, a.dec)} ${esc(s.unit)}` : `${Z.n(e.dev, 1)} %`} – ${e.inside ? "innerhalb der Toleranz" : "größer als die Toleranz"}</li>
      <li><b>Systematischer Fehler:</b> ${esc(ex.sysKurz)}</li></ul>
    <p>${derG()} greift an! Geh hin und tippe ihn an – jede richtige Antwort kostet ein Leben.</p>
    <div class="actions"><button class="btn green" onclick="closeModal()">Zum Kampf!</button></div>`);
  G.exp = null; G.expDone = true;
}
// Darstellung des Experiments (eigene Stile, damit style.css unverändert bleibt)
(() => {
  const st = document.createElement("style");
  st.textContent = `.devs{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px;margin:8px 0}
.dev{display:flex;align-items:center;gap:8px;text-align:left;padding:8px;border:3px solid #444;background:#f2f2f2;border-radius:4px;min-height:52px;font-size:15px;color:#222}
.dev .ico{width:34px;height:34px;flex:none;image-rendering:pixelated;background-repeat:no-repeat;border:1px solid #555}
.dev.sel{background:#cfe3ff;border-color:#2b6cb0}
.exgrid{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;align-items:flex-start}
.setv{display:flex;flex-direction:column;gap:6px;margin-top:6px}
.inst{width:220px;height:300px;border:3px solid #555;border-radius:4px;background:#fff}`;
  document.head.appendChild(st);
})();
