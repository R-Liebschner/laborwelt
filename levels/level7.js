// ================= LEVEL 7 =================
LEVELS.push(
{
  id: 7, klasse: "Klasse 7", title: "Gesetze aus Messwerten finden",
  theme: { sky: "#9cc6ff", grass: "#6fbf52", leaves: "#e8f0d0", fog: "#cfe2ff", birch: true },
  intro: "Level 7: Jetzt formulierst du selbst Vermutungen, legst Tabellen an und findest Gesetze aus deinen Messwerten. Der Krakel-Klecks hat alle Diagramme verschmiert – baue dein Labor und braue den Gleichgewichts-Trank!",
  kompetenzen: [
    "Ich formuliere vor dem Experiment eine Hypothese als Je-desto-Satz.",
    "Ich lege eine Messwerttabelle an (Größen und Einheiten).",
    "Ich schalte Strom- und Spannungsmesser richtig.",
    "Ich zeichne eine Ausgleichsgerade und weise Proportionalität mit dem Quotientenvergleich nach (M5, M6, M14).",
    "Ich nenne Ursachen, warum Messpunkte nicht genau auf der Geraden liegen.",
    "Ich vergleiche zwei Dinge nach festen Merkmalen (M3)."
  ],
  potion: { name: "Gleichgewichts-Trank", color: "#ffd24d" },
  enemy: { name: "Krakel-Klecks", color: "#5a4a8a" },
  tasks: [
    { title: "Hypothese formulieren", part: { name: "Feder am Stativ", tile: "stativ" }, variants: [
      { type: "mc", q: "Du untersuchst eine Schraubenfeder. Welche Hypothese ist prüfbar?",
        options: ["Je größer die Kraft an der Feder, desto größer ist ihre Verlängerung.", "Federn sind interessant.", "Die Feder ist blau.", "Vielleicht passiert etwas mit der Feder."],
        correct: 0, hint: "Eine gute Hypothese verbindet zwei Größen, die man messen kann.",
        explain: "Kraft und Verlängerung kann man messen – so lässt sich die Je-desto-Hypothese im Experiment prüfen." },
      { type: "mc", q: "Du untersuchst einen Hebel. Welche Hypothese ist prüfbar?",
        options: ["Je weiter ein Massestück vom Drehpunkt entfernt hängt, desto kleiner ist die Kraft, die man zum Ausgleich braucht.", "Hebel sind praktisch.", "Der Hebel funktioniert irgendwie.", "Ein Hebel ist aus Metall."],
        correct: 0, hint: "Eine gute Hypothese verbindet zwei Größen, die man messen kann.",
        explain: "Abstand und Kraft kann man messen – die Je-desto-Hypothese lässt sich also prüfen." },
      { type: "mc", q: "Du untersuchst die Reibung eines Holzklotzes. Welche Hypothese ist prüfbar?",
        options: ["Je größer die Gewichtskraft des Klotzes, desto größer ist die Reibungskraft.", "Reibung ist manchmal störend.", "Der Klotz ist aus Holz.", "Reibung gibt es."],
        correct: 0, hint: "Eine gute Hypothese verbindet zwei Größen, die man messen kann.",
        explain: "Gewichtskraft und Reibungskraft kann man mit dem Kraftmesser messen." }
    ] },
    { title: "Messgeräte schalten", part: { name: "Vielfachmessgerät", tile: "gauge" }, variants: [
      { type: "cloze", q: "Vervollständige die Regeln.",
        text: "Der Strommesser wird {0} geschaltet, der Spannungsmesser {1} zum Bauteil. Am Anfang stellst du den {2} Messbereich ein.",
        gaps: [["in Reihe", "parallel"], ["parallel", "in Reihe"], ["größten", "kleinsten"]], answers: [0, 0, 0],
        hint: "Der Strom muss durch den Strommesser hindurchfließen.",
        explain: "Strommesser in Reihe, Spannungsmesser parallel – und mit dem größten Messbereich beginnen, damit das Gerät nicht überlastet wird." },
      { type: "mc", q: "Du willst die Spannung an einer Lampe messen. Wie schaltest du den Spannungsmesser?",
        options: ["Parallel zur Lampe", "In Reihe mit der Lampe", "Direkt an die Steckdose", "Gar nicht, die Spannung sieht man an der Helligkeit"],
        correct: 0, hint: "Die Spannung liegt zwischen den beiden Anschlüssen der Lampe an.",
        explain: "Der Spannungsmesser wird an die beiden Anschlüsse der Lampe angeschlossen – also parallel." },
      { type: "mc", q: "Dein Strommesser zeigt im größten Messbereich nur 0,02 A an. Was tust du?",
        options: ["Schrittweise einen kleineren Messbereich wählen, um genauer abzulesen", "Den Messwert so lassen, genauer geht es nicht", "Das Messgerät parallel schalten", "Die Spannung stark erhöhen"],
        correct: 0, hint: "Ein kleinerer Messbereich zeigt kleine Werte genauer an.",
        explain: "Vom größten Messbereich aus schaltest du schrittweise herunter, bis du genau ablesen kannst." }
    ] },
    { title: "Tabelle anlegen", part: { name: "Tafel", tile: "book" }, variants: [
      { type: "mc", q: "Welcher Tabellenkopf passt zum Hooke’schen Gesetz?",
        options: ["F in N | Δl in cm | F/Δl in N/cm", "Kraft | Länge | Ergebnis", "F | Δl | F/Δl", "N | cm | N/cm"],
        correct: 0, hint: "Jede Spalte braucht Größe UND Einheit.",
        explain: "Der Tabellenkopf nennt die Größe mit Formelzeichen und ihre Einheit." },
      { type: "mc", q: "Welcher Tabellenkopf passt, wenn du die Spannungen in einer Reihenschaltung zweier Lampen misst?",
        options: ["U₁ in V | U₂ in V | U_ges in V", "Lampe 1 | Lampe 2 | alles", "U₁ | U₂ | U_ges", "V | V | V"],
        correct: 0, hint: "Jede Spalte braucht Größe UND Einheit.",
        explain: "Formelzeichen und Einheit gehören in jeden Spaltenkopf." },
      { type: "mc", q: "Welcher Tabellenkopf passt zum Hebelgesetz?",
        options: ["F₁ in N | l₁ in cm | F₂ in N | l₂ in cm", "Kraft links | Kraft rechts", "F₁ | l₁ | F₂ | l₂", "N | cm | N | cm"],
        correct: 0, hint: "Jede Spalte braucht Größe UND Einheit.",
        explain: "Kräfte und Abstände auf beiden Seiten – jeweils mit Formelzeichen und Einheit." }
    ] },
    { title: "Diagramme interpretieren", part: { name: "Diagrammtafel", tile: "screen" }, variants: [
      { type: "mc", q: "Welche Aussage passt zu diesem F(Δl)-Diagramm (M5)?",
        chart: { x: { label: "Δl in cm", min: 0, max: 7, step: 1 }, y: { label: "F in N", min: 0, max: 3.5, step: 0.5 },
          series: [{ pts: [[0,0],[1.1,0.5],[1.9,1.0],[3.1,1.5],[4.0,2.0],[4.9,2.5],[6.1,3.0]] }], lines: [{ pts: [[0,0],[7,3.5]] }] },
        options: ["F und Δl sind direkt proportional: Die Ausgleichsgerade geht durch den Ursprung.", "Es gibt keinen Zusammenhang, weil nicht alle Punkte auf der Geraden liegen.", "Je größer Δl, desto kleiner F.", "F ist immer gleich groß."],
        correct: 0, hint: "Gerade durch den Ursprung bedeutet …",
        explain: "Eine Ausgleichsgerade durch den Ursprung zeigt direkte Proportionalität. Kleine Abweichungen der Punkte sind Messunsicherheiten." },
      { type: "mc", q: "Hier ist die Gesamtlänge l der Feder über der Kraft F aufgetragen. Welche Aussage passt (M5)?",
        chart: { x: { label: "F in N", min: 0, max: 3, step: 0.5 }, y: { label: "l in cm", min: 0, max: 16, step: 2 },
          series: [{ pts: [[0,8],[0.5,9],[1,10.1],[1.5,10.9],[2,12],[2.5,13.1],[3,14]] }], lines: [{ pts: [[0,8],[3,14]] }] },
        options: ["l nimmt gleichmäßig zu, ist aber nicht proportional zu F, weil die Gerade nicht durch den Ursprung geht.", "l ist direkt proportional zu F.", "l nimmt ab, wenn F zunimmt.", "Es gibt keinen Zusammenhang."],
        correct: 0, hint: "Wo schneidet die Gerade die y-Achse?",
        explain: "Die Feder ist schon ohne Kraft 8 cm lang. Proportional zu F ist nur die Verlängerung Δl, nicht die Gesamtlänge." },
      { type: "mc", q: "Am Hebel wird gemessen, welche Kraft F bei verschiedenen Abständen l zum Ausgleich nötig ist. Welche Aussage passt (M5)?",
        chart: { x: { label: "l in cm", min: 0, max: 30, step: 5 }, y: { label: "F in N", min: 0, max: 6, step: 1 },
          series: [{ pts: [[5,6],[10,3],[15,2],[20,1.5],[25,1.2],[30,1]], line: true }] },
        options: ["Je größer l, desto kleiner F – F und l sind nicht direkt proportional.", "F und l sind direkt proportional.", "F bleibt immer gleich.", "Je größer l, desto größer F."],
        correct: 0, hint: "Wie verändert sich F, wenn l doppelt so groß wird?",
        explain: "Bei doppeltem Abstand braucht man nur die halbe Kraft – der Graph ist keine Gerade durch den Ursprung." }
    ] },
    { title: "Quotienten berechnen", part: { name: "Federkraftmesser", tile: "stativ" }, variants: [
      { type: "num", q: "Bei F = 1,5 N verlängert sich die Feder um Δl = 3,0 cm. Berechne den Quotienten F/Δl.",
        answer: 0.5, tol: 0.01, unit: "N/cm", hint: "Teile die Kraft durch die Verlängerung.",
        explain: "1,5 N : 3,0 cm = 0,5 N/cm. Das ist die Federkonstante D." },
      { type: "num", q: "Bei F = 2,4 N verlängert sich eine andere Feder um Δl = 4,0 cm. Berechne den Quotienten F/Δl.",
        answer: 0.6, tol: 0.01, unit: "N/cm", hint: "Teile die Kraft durch die Verlängerung.",
        explain: "2,4 N : 4,0 cm = 0,6 N/cm." },
      { type: "num", q: "An einem Bauteil liegt die Spannung U = 6,0 V, es fließt I = 0,30 A. Berechne den Quotienten U/I.",
        answer: 20, tol: 0.1, unit: "V/A", hint: "Teile die Spannung durch die Stromstärke.",
        explain: "6,0 V : 0,30 A = 20 V/A." }
    ] },
    { title: "Messunsicherheiten erkennen", part: { name: "Lupe", tile: "lamp" }, variants: [
      { type: "multi", q: "Welche Ursachen erklären, dass Messpunkte nicht genau auf der Ausgleichsgeraden liegen?",
        options: ["Ablesefehler am Maßstab", "Die Feder schwingt beim Ablesen noch", "Die Hakenkörper wiegen nicht genau 50 g", "Das Gesetz gilt nur an manchen Tagen", "Die Ausgleichsgerade ist falsch, sobald ein Punkt daneben liegt"],
        correct: [0, 1, 2], hint: "Denk an dich, die Messgeräte und den Aufbau.",
        explain: "Ablesen, schwingende Feder und ungenaue Massen verursachen Messunsicherheiten. Die Ausgleichsgerade gleicht sie aus." },
      { type: "multi", q: "In der Reihenschaltung misst du U₁ + U₂ = 5,9 V, aber U_ges = 6,0 V. Welche Ursachen sind möglich?",
        options: ["Ablesefehler am Messgerät", "Messgeräte haben eine begrenzte Genauigkeit", "Ein kleiner Teil der Spannung fällt an Kabeln und Kontakten ab", "Das Gesetz U_ges = U₁ + U₂ gilt nicht", "Die Lampen sind unterschiedlich hell"],
        correct: [0, 1, 2], hint: "Denk an dich, die Messgeräte und den Aufbau.",
        explain: "Kleine Abweichungen kommen vom Ablesen, von der Genauigkeit der Messgeräte und von Kabeln und Kontakten." },
      { type: "multi", q: "Beim Hebelversuch sind die Produkte F₁·l₁ und F₂·l₂ nicht genau gleich. Welche Ursachen sind möglich?",
        options: ["Der Hebel war nicht ganz waagerecht", "Die Abstände wurden ungenau abgelesen", "Die Massestücke wiegen nicht genau so viel wie angegeben", "Das Hebelgesetz gilt nur für Metallhebel", "Die Schwerkraft ändert sich ständig"],
        correct: [0, 1, 2], hint: "Denk an dich, die Messgeräte und den Aufbau.",
        explain: "Aufbau, Ablesen und Toleranzen der Massestücke verursachen kleine Abweichungen." }
    ] },
    { title: "Vergleichen (M3)", part: { name: "Schaltbrett", tile: "coil" }, variants: [
      { type: "match", q: "Ordne jede Aussage der passenden Schaltung zu.",
        categories: ["Reihenschaltung", "Parallelschaltung"],
        items: ["Die Stromstärke ist überall gleich.", "An allen Lampen liegt dieselbe Spannung.", "Die Teilspannungen ergeben zusammen die Gesamtspannung.", "Die Teilstromstärken ergeben zusammen die Gesamtstromstärke."],
        answers: [0, 1, 0, 1], hint: "In der Reihenschaltung gibt es nur einen Weg für den Strom.",
        explain: "Reihe: I überall gleich, U teilt sich auf. Parallel: U überall gleich, I teilt sich auf." },
      { type: "match", q: "Vergleiche Dauermagnet und Elektromagnet: Ordne jede Eigenschaft zu.",
        categories: ["Dauermagnet", "Elektromagnet"],
        items: ["Kann ein- und ausgeschaltet werden.", "Wirkt ohne Stromquelle.", "Seine Stärke lässt sich über die Stromstärke ändern.", "Hält Zettel am Kühlschrank fest."],
        answers: [1, 0, 1, 0], hint: "Welcher Magnet braucht Strom?",
        explain: "Der Elektromagnet wirkt nur mit Strom und lässt sich steuern. Der Dauermagnet wirkt immer." },
      { type: "match", q: "Ordne jeden Stoff zu.",
        categories: ["elektrischer Leiter", "Isolator"],
        items: ["Kupfer", "Kunststoff", "Eisen", "Glas", "Graphit (Bleistiftmine)"],
        answers: [0, 1, 0, 1, 0], hint: "Metalle und Graphit leiten den Strom.",
        explain: "Kupfer, Eisen und Graphit leiten den Strom, Kunststoff und Glas isolieren." }
    ] }
  ],
  final: {
    intro: "Dein Labor ist eingerichtet! Braue den Gleichgewichts-Trank mit dem Brau-Protokoll.",
    steps: [
      { title: "Quotienten vergleichen", variants: [
        { type: "num", q: "Für die Trankfeder misst du: F = 1 N → Δl = 2,0 cm; F = 2 N → Δl = 4,0 cm; F = 3 N → Δl = 6,0 cm. Berechne den Quotienten F/Δl.",
          table: { head: ["F in N", "1", "2", "3"], rows: [["Δl in cm", "2,0", "4,0", "6,0"]] },
          answer: 0.5, tol: 0.01, unit: "N/cm", hint: "Alle drei Quotienten sind gleich.", explain: "1 N : 2,0 cm = 0,5 N/cm – bei allen drei Messungen." },
        { type: "num", q: "Für eine zweite Trankfeder misst du: F = 1,5 N → Δl = 5,0 cm; F = 3,0 N → Δl = 10,0 cm; F = 4,5 N → Δl = 15,0 cm. Berechne den Quotienten F/Δl.",
          table: { head: ["F in N", "1,5", "3,0", "4,5"], rows: [["Δl in cm", "5,0", "10,0", "15,0"]] },
          answer: 0.3, tol: 0.01, unit: "N/cm", hint: "Alle drei Quotienten sind gleich.", explain: "1,5 N : 5,0 cm = 0,3 N/cm – bei allen drei Messungen." }
      ] },
      { title: "Zusammenhang", variants: [
        { type: "mc", q: "Alle Quotienten F/Δl sind gleich. Was folgt daraus (M14)?",
          options: ["F und Δl sind direkt proportional.", "F und Δl haben nichts miteinander zu tun.", "Je größer F, desto kleiner Δl.", "Die Feder ist kaputt."],
          correct: 0, hint: "Konstanter Quotient …", explain: "Ist der Quotient zweier Größen konstant, sind sie direkt proportional." },
        { type: "mc", q: "Bei einem Gummiband ergeben sich die Quotienten F/Δl = 0,30 N/cm, 0,52 N/cm und 0,71 N/cm. Was folgt daraus (M14)?",
          options: ["F und Δl sind beim Gummiband nicht direkt proportional.", "F und Δl sind direkt proportional.", "Je größer F, desto kleiner Δl.", "Man hat sich verrechnet, Quotienten sind immer gleich."],
          correct: 0, hint: "Sind die Quotienten gleich?", explain: "Die Quotienten ändern sich deutlich – also liegt keine direkte Proportionalität vor." }
      ] },
      { title: "Hypothese prüfen", variants: [
        { type: "mc", q: "Deine Hypothese: „Je größer die Kraft, desto größer die Verlängerung.“ Welcher Vergleich ist am genauesten?",
          options: ["Die Hypothese stimmt. Genauer: Doppelte Kraft bewirkt doppelte Verlängerung.", "Die Hypothese ist falsch.", "Man kann die Hypothese nicht prüfen.", "Die Hypothese stimmt nur für 1 N."],
          correct: 0, hint: "Was weißt du jetzt mehr als in der Hypothese?", explain: "Das Experiment bestätigt die Hypothese und zeigt sogar die genaue Proportionalität." },
        { type: "mc", q: "Hypothese: „Je größer die Spannung an einer Lampe, desto größer die Stromstärke.“ Messung: Bei 2 V fließen 0,10 A, bei 4 V fließen 0,15 A. Welcher Vergleich ist richtig?",
          options: ["Die Hypothese stimmt: I wird größer. Proportional sind U und I hier aber nicht.", "Die Hypothese ist falsch.", "U und I sind direkt proportional.", "Man kann nichts sagen."],
          correct: 0, hint: "Wird I größer? Verdoppelt sich I bei doppelter Spannung?", explain: "I steigt zwar, aber nicht auf das Doppelte – die Je-desto-Hypothese stimmt, Proportionalität liegt nicht vor." }
      ] }
    ]
  }
}
);
