// ================= LEVEL 10 =================
LEVELS.push(
{
  id: 10,
  klasse: "Klasse 10",
  title: "Selbstständig planen und quantitativ bewerten",
  theme: { sky: "#ffcf9e", grass: "#b9a44a", leaves: "#e0702a", fog: "#ffe3c4", autumn: true },
  intro: "Level 10: Du planst Experimente selbst, wählst Material aus, linearisierst Zusammenhänge und gibst Ergebnisse mit Messunsicherheit an. Das Pendelphantom bringt alle Uhren aus dem Takt – braue den Präzisions-Trank!",
  kompetenzen: [
    "Ich wähle aus einem Materialpool geeignete Geräte und plane selbst.",
    "Ich wähle eine sinnvolle Messstrategie (z. B. mehrere Perioden messen).",
    "Ich linearisiere Zusammenhänge (z. B. T² ~ l).",
    "Ich schätze Messunsicherheiten ab (M17) und gebe Ergebnisse als x = (Wert ± Unsicherheit) Einheit an."
  ],
  potion: { name: "Präzisions-Trank", color: "#ff5fa2" },
  enemy: { name: "Pendelphantom", color: "#7a5230" },
  tasks: [
    {
      title: "Materialpool",
      part: { name: "Pendelstativ", tile: "stativ" },
      variants: [
        { type: "multi", q: "Du willst mit einem Fadenpendel die Fallbeschleunigung g bestimmen. Wähle alles aus, was du brauchst.", options: ["Faden", "Stativmaterial", "Pendelkörper", "Maßband", "Stoppuhr oder Lichtschranke", "Spannungssensor", "Thermometer", "Gitter"], correct: [0, 1, 2, 3, 4], hint: "Du misst Länge und Zeit.", explain: "Für T = 2π·√(l/g) brauchst du die Länge l und die Periodendauer T." },
        { type: "multi", q: "Du willst mit einem Laser und einem Gitter die Wellenlänge von Laserlicht bestimmen. Wähle alles aus, was du brauchst.", options: ["Laser", "Gitter", "Schirm", "Maßband", "Stoppuhr", "Thermometer", "Kraftmesser"], correct: [0, 1, 2, 3], hint: "Du misst Abstände auf dem Schirm und zum Gitter.", explain: "Für λ = b·sin α brauchst du Laser, Gitter, Schirm und ein Maßband für die Abstände." },
        { type: "multi", q: "Du willst mit einem Federschwinger die Federkonstante D bestimmen. Wähle alles aus, was du brauchst.", options: ["Feder", "Massestücke", "Stativmaterial", "Stoppuhr oder Beschleunigungssensor", "Gitter", "Thermometer", "Spannungsmesser"], correct: [0, 1, 2, 3], hint: "T = 2π·√(m/D): Du misst Masse und Zeit.", explain: "Feder, Massestücke und Stativ für den Aufbau, Stoppuhr oder Sensor für die Periodendauer." }
      ]
    },
    {
      title: "Messstrategie",
      part: { name: "Präzisionsuhr", tile: "screen" },
      variants: [
        {
          type: "mc",
          q: "Warum misst man die Zeit für 10 Perioden statt für eine?",
          options: [
            "Der Auslösefehler von etwa ±0,25 s verteilt sich auf 10 Perioden – die Unsicherheit einer Periode wird kleiner.",
            "Weil das Pendel sonst stehen bleibt.",
            "Weil man dann weniger rechnen muss.",
            "Das macht keinen Unterschied."
          ],
          correct: 0,
          hint: "Denk an den Fehler beim Starten und Stoppen.",
          explain: "Der Auslösefehler bleibt gleich groß, ist aber auf viele Perioden verteilt – relativ viel kleiner."
        },
        {
          type: "mc",
          q: "Beim Gitterversuch willst du den Abstand s₁ zwischen Hauptmaximum und 1. Maximum messen. Wie gehst du am genauesten vor?",
          options: [
            "Den Abstand zwischen den beiden 1. Maxima (links und rechts) messen und halbieren",
            "Nur vom Hauptmaximum nach rechts messen",
            "Den Abstand schätzen",
            "Den Abstand zum 5. Maximum messen und durch 2 teilen"
          ],
          correct: 0,
          hint: "Wo genau die Mitte des Hauptmaximums liegt, ist schwer zu erkennen.",
          explain: "Der größere Abstand lässt sich genauer messen, und die unsichere Mitte des Hauptmaximums spielt keine Rolle."
        },
        {
          type: "mc",
          q: "Wie bestimmst du g mit dem Fadenpendel am zuverlässigsten?",
          options: [
            "T für mehrere Pendellängen messen und g aus dem Anstieg der Trendlinie im T²(l)-Diagramm bestimmen",
            "Eine einzige Periode bei einer Länge messen",
            "Nur die Pendellänge sehr genau messen",
            "Die Auslenkung möglichst groß wählen"
          ],
          correct: 0,
          hint: "Viele Messpunkte und eine Trendlinie gleichen Unsicherheiten aus.",
          explain: "Mehrere Längen und eine Regression über alle Punkte machen das Ergebnis zuverlässiger."
        }
      ]
    },
    {
      title: "Linearisieren",
      part: { name: "Diagrammtafel", tile: "book" },
      variants: [
        { type: "mc", q: "Für das Fadenpendel gilt T = 2π·√(l/g). Welches Diagramm ergibt eine Gerade durch den Ursprung?", options: ["T² über l", "T über l", "T über l²", "√T über l"], correct: 0, hint: "Quadriere die Gleichung.", explain: "T² = (4π²/g) · l – also ist T² direkt proportional zu l." },
        { type: "mc", q: "Für den Federschwinger gilt T = 2π·√(m/D). Welches Diagramm ergibt eine Gerade durch den Ursprung?", options: ["T² über m", "T über m", "T über m²", "√T über m"], correct: 0, hint: "Quadriere die Gleichung.", explain: "T² = (4π²/D) · m – also ist T² direkt proportional zu m." },
        { type: "mc", q: "Für den freien Fall gilt s = ½·g·t². Welches Diagramm ergibt eine Gerade durch den Ursprung?", options: ["s über t²", "s über t", "√s über t²", "t über s"], correct: 0, hint: "Welche Größe steht in der Gleichung neben s?", explain: "s ist direkt proportional zu t² – im s(t²)-Diagramm ergibt sich eine Gerade mit dem Anstieg g/2." }
      ]
    },
    {
      title: "Unsicherheit einer Periode",
      part: { name: "Lichtschranke", tile: "gauge" },
      variants: [
        { type: "num", q: "Du stoppst 10 Perioden mit der Hand (Auslösefehler ±0,25 s). Wie groß ist die Unsicherheit für eine Periode?", answer: 0.025, tol: 0.001, unit: "s", hint: "Teile den Auslösefehler durch die Zahl der Perioden.", explain: "0,25 s : 10 = 0,025 s." },
        { type: "num", q: "Du stoppst 20 Perioden mit der Hand (Auslösefehler ±0,25 s). Wie groß ist die Unsicherheit für eine Periode?", answer: 0.0125, tol: 0.0005, unit: "s", hint: "Teile den Auslösefehler durch die Zahl der Perioden.", explain: "0,25 s : 20 = 0,0125 s." },
        { type: "num", q: "Die Ablese-Unsicherheit beträgt etwa die Hälfte der kleinsten Skaleneinteilung. Wie groß ist sie bei einem Lineal mit mm-Teilung?", answer: 0.5, tol: 0.01, unit: "mm", hint: "Die kleinste Einteilung ist 1 mm.", explain: "Die Hälfte von 1 mm ist 0,5 mm." }
      ]
    },
    {
      title: "g aus dem Anstieg",
      part: { name: "Rechentafel", tile: "crate" },
      variants: [
        { type: "num", q: "Die Trendlinie im T²(l)-Diagramm hat den Anstieg 4,0 s²/m. Berechne g = 4π² : Anstieg (auf zwei Nachkommastellen).", answer: 9.87, tol: 0.03, unit: "m/s²", hint: "4π² ≈ 39,48", explain: "39,48 : 4,0 ≈ 9,87 m/s²." },
        { type: "num", q: "Die Trendlinie im T²(l)-Diagramm hat den Anstieg 4,1 s²/m. Berechne g = 4π² : Anstieg (auf zwei Nachkommastellen).", answer: 9.63, tol: 0.03, unit: "m/s²", hint: "4π² ≈ 39,48", explain: "39,48 : 4,1 ≈ 9,63 m/s²." },
        { type: "num", q: "Die Trendlinie im T²(m)-Diagramm eines Federschwingers hat den Anstieg 0,8 s²/kg. Berechne D = 4π² : Anstieg (auf eine Nachkommastelle).", answer: 49.3, tol: 0.15, unit: "N/m", hint: "4π² ≈ 39,48", explain: "39,48 : 0,8 ≈ 49,3 N/m." }
      ]
    },
    {
      title: "Ergebnis angeben",
      part: { name: "Protokollbuch", tile: "shelf" },
      variants: [
        { type: "mc", q: "Welche Ergebnisangabe ist richtig?", options: ["g = (9,9 ± 0,3) m/s²", "g = 9,8723 m/s² ± 0,3", "g = 9,9 ± 0,3", "g ≈ 10"], correct: 0, hint: "Wert und Unsicherheit mit gleicher Genauigkeit und mit Einheit.", explain: "Wert und Unsicherheit werden gleich gerundet, in Klammern gesetzt und mit Einheit angegeben." },
        { type: "mc", q: "Deine Auswertung ergibt λ = 636,24 nm, die Unsicherheit beträgt etwa 12 nm. Welche Ergebnisangabe ist richtig?", options: ["λ = (636 ± 12) nm", "λ = 636,24 nm ± 12", "λ = (636,24 ± 12) nm", "λ ≈ 600"], correct: 0, hint: "Wert und Unsicherheit mit gleicher Genauigkeit und mit Einheit.", explain: "Die Unsicherheit bestimmt die letzte angegebene Stelle des Werts." },
        { type: "mc", q: "Deine Auswertung ergibt T = 2,0134 s, die Unsicherheit beträgt etwa 0,03 s. Welche Ergebnisangabe ist richtig?", options: ["T = (2,01 ± 0,03) s", "T = 2,0134 s ± 0,03", "T = (2,0 ± 0,03) s", "T = 2,01 ± 0,03"], correct: 0, hint: "Wert und Unsicherheit mit gleicher Genauigkeit und mit Einheit.", explain: "Wert und Unsicherheit enden an derselben Stelle (Hundertstel) und die Einheit steht hinter der Klammer." }
      ]
    },
    {
      title: "Wellenlänge am Gitter",
      part: { name: "Laser-Station", tile: "lamp" },
      variants: [
        { type: "num", q: "Ein Gitter hat 300 Linien pro mm (b ≈ 3,33 µm). Das 1. Maximum liegt bei α = 11°. Berechne λ = b · sin α in nm (sin 11° ≈ 0,191).", answer: 636, tol: 6, unit: "nm", hint: "3,33 µm · 0,191 = … µm, dann in nm umrechnen.", explain: "3,33 µm · 0,191 ≈ 0,636 µm = 636 nm (rotes Laserlicht)." },
        { type: "num", q: "Ein Gitter hat 100 Linien pro mm (b = 10 µm). Für das 1. Maximum gilt sin α ≈ 0,0663. Berechne λ = b · sin α in nm.", answer: 663, tol: 6, unit: "nm", hint: "10 µm · 0,0663 = … µm, dann in nm umrechnen.", explain: "10 µm · 0,0663 = 0,663 µm = 663 nm." },
        { type: "num", q: "Am Doppelspalt (b = 0,25 mm) liegt das 1. Maximum s₁ = 5,2 mm neben dem Hauptmaximum, der Schirm ist e = 2,0 m entfernt. Berechne λ = b·s₁ : e in nm.", answer: 650, tol: 6, unit: "nm", hint: "0,25 · 10⁻³ m · 5,2 · 10⁻³ m : 2,0 m", explain: "0,25 mm · 5,2 mm : 2000 mm = 0,00065 mm = 650 nm." }
      ]
    }
  ],
  final: {
    intro: "Präzision ist gefragt! Braue den Präzisions-Trank.",
    steps: [
      {
        title: "Periodendauer",
        variants: [
          { type: "num", q: "10 Perioden dauern 20,1 s. Wie groß ist eine Periodendauer T?", answer: 2.01, tol: 0.005, unit: "s", hint: "Durch 10 teilen.", explain: "20,1 s : 10 = 2,01 s." },
          { type: "num", q: "20 Perioden dauern 35,6 s. Wie groß ist eine Periodendauer T?", answer: 1.78, tol: 0.005, unit: "s", hint: "Durch 20 teilen.", explain: "35,6 s : 20 = 1,78 s." }
        ]
      },
      {
        title: "g berechnen",
        variants: [
          { type: "num", q: "Für l = 1,00 m und T = 2,01 s gilt g = 4π²·l : T². Berechne g (auf zwei Nachkommastellen).", answer: 9.77, tol: 0.03, unit: "m/s²", hint: "39,48 · 1,00 : 2,01²", explain: "39,48 : 4,04 ≈ 9,77 m/s²." },
          { type: "num", q: "Für l = 0,80 m und T = 1,79 s gilt g = 4π²·l : T². Berechne g (auf zwei Nachkommastellen).", answer: 9.86, tol: 0.03, unit: "m/s²", hint: "39,48 · 0,80 : 1,79²", explain: "31,58 : 3,204 ≈ 9,86 m/s²." }
        ]
      },
      {
        title: "Ergebnis",
        variants: [
          { type: "mc", q: "Deine Unsicherheitsabschätzung ergibt Δg ≈ 0,2 m/s². Wie gibst du das Ergebnis an?", options: ["g = (9,8 ± 0,2) m/s²", "g = (9,77 ± 0,2) m/s²", "g = 9,77 m/s²", "g = (9,8 ± 0,2)"], correct: 0, hint: "Gleiche Stellenzahl bei Wert und Unsicherheit, Einheit nicht vergessen.", explain: "Die Unsicherheit bestimmt, wie genau der Wert angegeben wird." },
          { type: "mc", q: "Deine Messung ergibt λ = 643,7 nm, die Unsicherheitsabschätzung Δλ ≈ 8 nm. Wie gibst du das Ergebnis an?", options: ["λ = (644 ± 8) nm", "λ = (643,7 ± 8) nm", "λ = 643,7 nm", "λ = (644 ± 8)"], correct: 0, hint: "Gleiche Stellenzahl bei Wert und Unsicherheit, Einheit nicht vergessen.", explain: "Die Unsicherheit bestimmt, wie genau der Wert angegeben wird." }
        ]
      }
    ]
  }
}
);
