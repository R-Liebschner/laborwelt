// ================= ZUSATZ: Funktionale Zusammenhänge und Expertenaufgaben =================
// stationen: zusätzliche Stationen je Level (werden hinten an die Level-Stationen angehängt)
// kompetenz: zusätzliche Kompetenz-Zeile für das Forscherbuch
// experten:  schwerere Aufgaben für die goldenen Expertenblöcke (Differenzierung)
const ZUSATZ = {
  6: {
    kompetenz: "Ich erkenne direkte Proportionalität: doppelt so viel – doppelt so viel.",
    stationen: [
      { title: "Direkt proportional", part: { name: "Federwaage", tile: "stativ" }, variants: [
        { type: "num", q: "Hängst du 1 Wägestück an eine Feder, wird sie 2 cm länger. Mit 2 Wägestücken wird sie 4 cm länger. Um wie viel cm wird sie mit 3 Wägestücken länger?",
          answer: 6, tol: 0.05, unit: "cm", hint: "Doppelt so viele Wägestücke – doppelt so lang. Dreimal so viele …",
          explain: "Die Verlängerung ist direkt proportional zur Anzahl der Wägestücke: 3 · 2 cm = 6 cm." },
        { type: "mc", q: "Du misst Volumen und Masse von Wasser. Welche Aussage passt zur Tabelle?",
          table: { head: ["V in ml", "100", "200", "300"], rows: [["m in g", "100", "200", "300"]] },
          options: ["Masse und Volumen sind direkt proportional: doppeltes Volumen, doppelte Masse.", "Die Masse bleibt immer gleich.", "Je größer das Volumen, desto kleiner die Masse.", "Es gibt keinen Zusammenhang."],
          correct: 0, hint: "Was passiert mit der Masse, wenn das Volumen doppelt so groß wird?",
          explain: "Verdoppelt sich das Volumen, verdoppelt sich auch die Masse – das heißt direkt proportional." },
        { type: "mc", q: "Welcher Graph zeigt einen direkt proportionalen Zusammenhang?",
          chart: { x: { label: "x", min: 0, max: 5, step: 1 }, y: { label: "y", min: 0, max: 10, step: 2 },
            series: [ { name: "A", pts: [[0,0],[1,2],[2,4],[3,6],[4,8],[5,10]], line: true, color: "#2b6cb0" },
                      { name: "B", pts: [[0,4],[1,5],[2,6],[3,7],[4,8],[5,9]], line: true, color: "#c05621" } ] },
          options: ["A – eine Gerade durch den Ursprung", "B – eine Gerade, die bei 4 beginnt", "Beide", "Keiner"],
          correct: 0, hint: "Wo beginnt der Graph, wenn x = 0 ist?",
          explain: "Direkt proportional heißt: Gerade durch den Ursprung. Bei B ist y schon bei x = 0 gleich 4." }
      ] }
    ],
    experten: [
      { type: "num", q: "Ein Becherglas mit 150 ml Wasser wiegt 230 g, mit 250 ml Wasser wiegt es 330 g. Wie viel wiegt das leere Becherglas?",
        answer: 80, tol: 0.5, unit: "g", hint: "100 ml Wasser mehr wiegen 100 g mehr. Wie viel wiegen also 150 ml Wasser?",
        explain: "150 ml Wasser wiegen 150 g. 230 g − 150 g = 80 g für das leere Glas." },
      { type: "mc", q: "Ihr messt viermal die Zeit: 12,4 s – 12,6 s – 15,9 s – 12,5 s. Was ist am sinnvollsten?",
        options: ["Den Wert 15,9 s prüfen: War es ein Messfehler, nicht mitrechnen. Mittelwert dann 12,5 s.", "Alle vier Werte mitteln: 13,35 s.", "Nur den größten Wert nehmen.", "Die Messung abbrechen, weil sie ungenau ist."],
        correct: 0, hint: "Ein Wert passt überhaupt nicht zu den anderen.",
        explain: "Ein Ausreißer entsteht meist durch einen Fehler beim Messen. Ohne ihn ist der Mittelwert (12,4 + 12,6 + 12,5) s : 3 = 12,5 s." },
      { type: "mc", q: "Eis wird gleichmäßig erwärmt. Eine Zeit lang bleibt die Temperatur bei 0 °C, obwohl weiter geheizt wird. Warum?",
        options: ["Die zugeführte Energie wird zum Schmelzen des Eises gebraucht.", "Das Thermometer ist kaputt.", "Die Kochplatte ist in dieser Zeit aus.", "Eis kann nicht wärmer als 0 °C werden."],
        correct: 0, hint: "Was passiert mit dem Eis in dieser Zeit?",
        explain: "Beim Schmelzen wird Energie gebraucht, um das Eis flüssig zu machen. Erst wenn alles geschmolzen ist, steigt die Temperatur wieder." }
    ]
  },
  7: {
    kompetenz: "Ich nutze direkte Proportionalität für Vorhersagen und weise sie mit dem Quotienten nach.",
    stationen: [
      { title: "Proportionalität nachweisen", part: { name: "Messzylinder", tile: "tank" }, variants: [
        { type: "mc", q: "Du misst Volumen und Masse von Aluminiumstücken. Was zeigt der Quotientenvergleich?",
          table: { head: ["V in cm³", "10", "20", "30"], rows: [["m in g", "27", "54", "81"]] },
          options: ["m/V ist immer 2,7 g/cm³ – Masse und Volumen sind direkt proportional.", "Die Quotienten sind verschieden – nicht proportional.", "Je größer das Volumen, desto kleiner die Masse.", "Man kann es ohne Diagramm nicht sagen."],
          correct: 0, hint: "Berechne m : V für jede Spalte.",
          explain: "27 : 10 = 54 : 20 = 81 : 30 = 2,7 g/cm³. Gleicher Quotient bedeutet direkte Proportionalität." },
        { type: "num", q: "Eine Feder verlängert sich bei 4,0 N um 10 cm. Kraft und Verlängerung sind direkt proportional. Um wie viel cm verlängert sie sich bei 6,0 N?",
          answer: 15, tol: 0.1, unit: "cm", hint: "Wie viel cm pro Newton?",
          explain: "10 cm : 4,0 N = 2,5 cm pro N. 6,0 N · 2,5 cm/N = 15 cm." },
        { type: "mc", q: "An einer Glühlampe misst du: 2 V → 0,20 A; 4 V → 0,30 A; 6 V → 0,35 A. Sind U und I direkt proportional?",
          table: { head: ["U in V", "2", "4", "6"], rows: [["I in A", "0,20", "0,30", "0,35"]] },
          options: ["Nein – die Quotienten U/I sind verschieden (10, 13, 17 V/A).", "Ja – beide Größen werden größer.", "Ja – das sieht man an den Einheiten.", "Nein – weil die Spannung zu klein ist."],
          correct: 0, hint: "„Beide werden größer“ reicht nicht. Berechne U : I.",
          explain: "Je-desto allein ist noch keine Proportionalität. Erst gleiche Quotienten zeigen direkte Proportionalität." }
      ] }
    ],
    experten: [
      { type: "num", q: "Am Hebel hängen links 2,0 N im Abstand 15 cm vom Drehpunkt. Welche Kraft brauchst du rechts im Abstand 10 cm für das Gleichgewicht?",
        answer: 3, tol: 0.05, unit: "N", hint: "F₁ · l₁ = F₂ · l₂",
        explain: "2,0 N · 15 cm = 30 N·cm. 30 N·cm : 10 cm = 3,0 N." },
      { type: "num", q: "Feder B hat die Federkonstante D = 0,2 N/cm. Um wie viel cm verlängert sie sich bei 1,5 N?",
        answer: 7.5, tol: 0.05, unit: "cm", hint: "Δl = F : D",
        explain: "1,5 N : 0,2 N/cm = 7,5 cm." },
      { type: "num", q: "Zwei Lampen sind in Reihe an 6,0 V angeschlossen. An Lampe 1 misst du 2,5 V. Welche Spannung liegt an Lampe 2?",
        answer: 3.5, tol: 0.05, unit: "V", hint: "In der Reihenschaltung teilt sich die Spannung auf.",
        explain: "U₂ = U_ges − U₁ = 6,0 V − 2,5 V = 3,5 V." }
    ]
  },
  8: {
    kompetenz: "Ich unterscheide linearen und direkt proportionalen Zusammenhang (y = m·x + n) und deute Anstieg und Achsenabschnitt.",
    stationen: [
      { title: "Linearer Zusammenhang", part: { name: "Federstativ", tile: "stativ" }, variants: [
        { type: "mc", q: "Wasser wird erhitzt. Welche Aussage passt zum ϑ(t)-Diagramm?",
          chart: { x: { label: "t in min", min: 0, max: 5, step: 1 }, y: { label: "ϑ in °C", min: 0, max: 40, step: 10 },
            series: [{ pts: [[0,20],[1,23],[2,26],[3,29],[4,32],[5,35]], line: true }] },
          options: ["Linearer Zusammenhang, aber nicht proportional: Die Gerade beginnt bei 20 °C.", "Direkt proportional, weil es eine Gerade ist.", "Kein Zusammenhang.", "Die Temperatur sinkt."],
          correct: 0, hint: "Geht die Gerade durch den Ursprung?",
          explain: "Eine Gerade bedeutet linearer Zusammenhang (ϑ = 3 °C/min · t + 20 °C). Proportional wäre er nur, wenn die Gerade durch den Ursprung ginge." },
        { type: "num", q: "Für die Gesamtlänge einer Feder zeigt Numbers die Trendlinie l = 2,5·F + 12 (l in cm, F in N). Wie lang ist die Feder bei F = 4 N?",
          answer: 22, tol: 0.05, unit: "cm", hint: "Setze F = 4 ein.",
          explain: "l = 2,5 · 4 + 12 = 22 cm. Die 12 cm sind die Länge ohne Kraft (Achsenabschnitt)." },
        { type: "mc", q: "Welche Gleichung beschreibt einen direkt proportionalen Zusammenhang?",
          options: ["y = 3·x", "y = 3·x + 2", "y = x²", "y = 3 : x"],
          correct: 0, hint: "Proportional: Gerade durch den Ursprung.",
          explain: "y = 3·x ist proportional. y = 3·x + 2 ist linear, aber nicht proportional, weil bei x = 0 schon y = 2 ist." }
      ] }
    ],
    experten: [
      { type: "num", q: "Die Trendlinie lautet ϑ = 2,4·t + 21 (t in min, ϑ in °C). Nach wie vielen Minuten erreicht das Wasser 93 °C?",
        answer: 30, tol: 0.1, unit: "min", hint: "93 = 2,4·t + 21 nach t auflösen.",
        explain: "(93 − 21) : 2,4 = 72 : 2,4 = 30 min." },
      { type: "num", q: "Für einen Konstantandraht zeigt Numbers die Trendlinie I = 0,025·U (I in A, U in V). Wie groß ist sein Widerstand?",
        answer: 40, tol: 0.2, unit: "Ω", hint: "R = U : I – also der Kehrwert des Anstiegs.",
        explain: "R = 1 : 0,025 = 40 Ω." },
      { type: "mc", q: "Mit derselben Heizplatte erwärmst du 200 g Wasser (Anstieg 2,4 °C/min) und 400 g Wasser. Welchen Anstieg erwartest du für 400 g?",
        options: ["Etwa 1,2 °C/min – doppelte Masse, halber Anstieg", "Etwa 4,8 °C/min", "Wieder 2,4 °C/min", "0 °C/min"],
        correct: 0, hint: "Die Platte gibt pro Minute gleich viel Wärme ab.",
        explain: "Gleiche Wärme verteilt sich auf doppelt so viel Wasser – die Temperatur steigt halb so schnell." }
    ]
  },
  9: {
    kompetenz: "Ich erkenne quadratische Zusammenhänge (z. B. s ~ t²) und nutze sie für Vorhersagen.",
    stationen: [
      { title: "Quadratischer Zusammenhang", part: { name: "Messmittelregal", tile: "shelf" }, variants: [
        { type: "num", q: "Eine Kugel rollt gleichmäßig beschleunigt (s ~ t²). Nach 2 s hat sie 4 m zurückgelegt. Wie weit kommt sie in 4 s?",
          answer: 16, tol: 0.1, unit: "m", hint: "Doppelte Zeit – wie viel mehr Weg bei s ~ t²?",
          explain: "Doppelte Zeit bedeutet vierfacher Weg: 4 · 4 m = 16 m." },
        { type: "mc", q: "Beim freien Fall gilt s ~ t². Die Fallzeit wird verdreifacht. Wie ändert sich der Fallweg?",
          options: ["Er wird 9-mal so groß.", "Er wird 3-mal so groß.", "Er wird 6-mal so groß.", "Er bleibt gleich."],
          correct: 0, hint: "3² = …",
          explain: "Bei s ~ t² wächst der Weg mit dem Quadrat: 3² = 9." },
        { type: "mc", q: "Welcher Zusammenhang passt zu dieser Messung?",
          table: { head: ["t in s", "1", "2", "3"], rows: [["s in m", "0,5", "2,0", "4,5"]] },
          options: ["s ist proportional zu t² (s : t² = 0,5 m/s²)", "s ist proportional zu t", "s hängt linear von t ab", "Es gibt keinen Zusammenhang"],
          correct: 0, hint: "Teste s : t und s : t².",
          explain: "s : t ändert sich (0,5; 1,0; 1,5), aber s : t² ist immer 0,5 m/s² – also s ~ t²." }
      ] }
    ],
    experten: [
      { type: "num", q: "Drei Messungen von g ergeben 9,62 m/s², 9,58 m/s² und 9,65 m/s². Berechne die prozentuale Abweichung des Mittelwerts vom Literaturwert 9,81 m/s² (auf eine Nachkommastelle).",
        answer: 2.0, tol: 0.1, unit: "%", hint: "Erst den Mittelwert bilden, dann (9,81 − Mittelwert) : 9,81 · 100 %.",
        explain: "Mittelwert ≈ 9,617 m/s². (9,81 − 9,617) : 9,81 · 100 % ≈ 2,0 %." },
      { type: "mc", q: "Es gilt Q ~ m und Q ~ ΔT. Du nimmst die doppelte Masse und die dreifache Temperaturänderung. Wie ändert sich Q?",
        options: ["6-mal so groß", "5-mal so groß", "3-mal so groß", "1,5-mal so groß"],
        correct: 0, hint: "Beide Faktoren wirken zusammen: Q ~ m · ΔT.",
        explain: "Q ~ m · ΔT, also 2 · 3 = 6-mal so viel Wärme." },
      { type: "num", q: "Ein Wagen startet aus der Ruhe mit a = 2 m/s². Welchen Weg legt er in 6 s zurück?",
        answer: 36, tol: 0.1, unit: "m", hint: "s = ½ · a · t²",
        explain: "s = ½ · 2 m/s² · (6 s)² = 36 m." }
    ]
  },
  10: {
    kompetenz: "Ich erkenne weitere funktionale Zusammenhänge (Wurzel, indirekte Proportionalität) und linearisiere sie.",
    stationen: [
      { title: "Wurzel und Kehrwert", part: { name: "Wellenwanne", tile: "tank" }, variants: [
        { type: "mc", q: "Für das Fadenpendel gilt T = 2π·√(l/g). Die Pendellänge wird vervierfacht. Wie ändert sich die Periodendauer?",
          options: ["Sie wird doppelt so groß.", "Sie wird viermal so groß.", "Sie wird halb so groß.", "Sie bleibt gleich."],
          correct: 0, hint: "√4 = …",
          explain: "T ~ √l: Vierfache Länge ergibt √4 = 2, also doppelte Periodendauer." },
        { type: "num", q: "Für Schall gilt c = f · λ mit c = 340 m/s. Berechne die Wellenlänge für f = 680 Hz.",
          answer: 0.5, tol: 0.005, unit: "m", hint: "λ = c : f",
          explain: "λ = 340 m/s : 680 Hz = 0,5 m. λ und f sind indirekt proportional: doppelte Frequenz, halbe Wellenlänge." },
        { type: "mc", q: "Es gilt λ = c : f. Welches Diagramm ergibt eine Gerade durch den Ursprung?",
          options: ["λ über 1/f", "λ über f", "λ über f²", "λ² über f"],
          correct: 0, hint: "λ ist direkt proportional zu …",
          explain: "λ = c · (1/f): λ ist proportional zu 1/f, der Anstieg ist c." }
      ] }
    ],
    experten: [
      { type: "num", q: "Fadenpendel: l = (1,00 ± 0,005) m und T = (2,00 ± 0,01) s. Für g = 4π²·l : T² gilt Δg/g = Δl/l + 2·ΔT/T. Wie groß ist die relative Unsicherheit von g in %?",
        answer: 1.5, tol: 0.05, unit: "%", hint: "0,5 % + 2 · 0,5 %",
        explain: "Δl/l = 0,5 %, ΔT/T = 0,5 %. Δg/g = 0,5 % + 2 · 0,5 % = 1,5 %." },
      { type: "mc", q: "Beim Gitterversuch liest du alle Abstände gleich genau ab. Welche Maxima liefern den genauesten Wert für λ?",
        options: ["Höhere Ordnungen – der größere Abstand macht die Ableseunsicherheit relativ kleiner.", "Nur das Hauptmaximum.", "Alle Ordnungen sind gleich genau.", "Die 1. Ordnung, weil sie am hellsten ist."],
        correct: 0, hint: "Denk an die relative Unsicherheit.",
        explain: "Die absolute Ableseunsicherheit bleibt gleich, der gemessene Abstand wird größer – relativ also genauer." },
      { type: "num", q: "Federschwinger: Numbers zeigt T² = 0,16·m + 0,02 (T² in s², m in kg). Berechne D = 4π² : Anstieg (auf ganze N/m).",
        answer: 247, tol: 1, unit: "N/m", hint: "Nur der Anstieg zählt, nicht der Achsenabschnitt.",
        explain: "D = 39,48 : 0,16 ≈ 247 N/m. Der Achsenabschnitt kommt von der Masse der Feder selbst." }
    ]
  },
  11: {
    experten: [
      { type: "num", q: "Die Zeitkonstante beim Entladen ist τ = 22 s. Berechne die Halbwertszeit t½ = τ · ln 2 (auf eine Nachkommastelle).",
        answer: 15.2, tol: 0.1, unit: "s", hint: "ln 2 ≈ 0,693",
        explain: "22 s · 0,693 ≈ 15,2 s." },
      { type: "num", q: "Wie viel Prozent der Anfangsspannung sind beim Entladen nach 3τ noch übrig (auf eine Nachkommastelle)?",
        answer: 5.0, tol: 0.2, unit: "%", hint: "e^(−3) ≈ …",
        explain: "e^(−3) ≈ 0,0498, also etwa 5,0 %." },
      { type: "mc", q: "Wie kannst du die Entladekurve I = I₀·e^(−t/τ) linearisieren?",
        options: ["ln(I) über t auftragen – Gerade mit Anstieg −1/τ", "I über t² auftragen", "I² über t auftragen", "1/I über t auftragen"],
        correct: 0, hint: "Logarithmiere beide Seiten.",
        explain: "ln I = ln I₀ − t/τ ist eine Gerade in t mit dem Anstieg −1/τ." }
    ]
  },
  12: {
    experten: [
      { type: "num", q: "Für λ = b · sin α ist b auf ±1 % und sin α auf ±3 % genau. Wie groß ist die relative Unsicherheit von λ in % (Größtfehler)?",
        answer: 4, tol: 0.05, unit: "%", hint: "Bei einem Produkt addieren sich die relativen Unsicherheiten.",
        explain: "1 % + 3 % = 4 %." },
      { type: "mc", q: "Statisch: D = (24,0 ± 1,5) N/m. Dynamisch: D = (26,5 ± 0,4) N/m. Welche Beurteilung ist richtig?",
        options: ["Die Bereiche überlappen nicht – es gibt einen systematischen Fehler, z. B. weil die Federmasse dynamisch nicht berücksichtigt wurde.", "Beide stimmen überein.", "Das dynamische Verfahren ist falsch, weil der Wert größer ist.", "Man muss den Mittelwert 25,25 N/m angeben und fertig."],
        correct: 0, hint: "22,5–25,5 und 26,1–26,9 …",
        explain: "Die Bereiche überlappen nicht. Das deutet auf einen systematischen Einfluss in einem Verfahren hin." },
      { type: "num", q: "Doppelspalt (b = 0,40 mm), Schirmabstand e = 2,0 m. 10 Streifenabstände sind zusammen 32 mm lang. Berechne λ = b · s₁ : e in nm.",
        answer: 640, tol: 5, unit: "nm", hint: "Erst den Abstand für einen Streifen bestimmen: s₁ = 3,2 mm.",
        explain: "s₁ = 3,2 mm. λ = 0,40 mm · 3,2 mm : 2000 mm = 0,00064 mm = 640 nm." }
    ]
  }
};
// Zusatz an die Level anhängen
LEVELS.forEach(l => {
  const z = ZUSATZ[l.id]; if (!z) return;
  if (z.stationen) l.tasks.push(...z.stationen);
  if (z.kompetenz) l.kompetenzen.push(z.kompetenz);
  l.experten = z.experten || [];
});
