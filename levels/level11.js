// ================= LEVEL 11 =================
LEVELS.push(
{
  id: 11,
  klasse: "Jahrgang 11",
  title: "Methode wählen, Unsicherheiten klassifizieren",
  theme: { sky: "#7f8fd6", grass: "#4f9a5a", leaves: "#2e6b3c", fog: "#a9b4e8" },
  intro: "Level 11: Du wählst Parameter und Methoden selbst, wertest mit nichtlinearen Regressionen aus und beurteilst Messunsicherheiten. Die Rauschwolke verrauscht alle Signale – braue den Glättungs-Trank!",
  kompetenzen: [
    "Ich wähle Parameter so, dass ein Vorgang gut messbar ist, und begründe die Wahl.",
    "Ich experimentiere rechnergestützt und nutze nichtlineare Regressionen.",
    "Ich leite Kenngrößen ab (z. B. τ = R·C, µ₀).",
    "Ich klassifiziere Messunsicherheiten und beurteile ihren Einfluss auf das Ergebnis."
  ],
  potion: { name: "Glättungs-Trank", color: "#b07cff" },
  enemy: { name: "Rauschwolke", color: "#6b6f80" },
  tasks: [
    {
      title: "Parameter wählen",
      part: { name: "Kondensatorbank", tile: "coil" },
      variants: [
        { type: "mc", q: "Das Entladen soll 5 s bis 60 s dauern (τ = R·C). Welche Kombination ist am besten geeignet?", options: ["C = 100 µF, R = 100 kΩ (τ = 10 s)", "C = 100 µF, R = 10 kΩ (τ = 1 s)", "C = 1000 µF, R = 100 kΩ (τ = 100 s)", "C = 10 µF, R = 10 kΩ (τ = 0,1 s)"], correct: 0, hint: "Rechne τ = R·C aus und vergleiche mit 5 s bis 60 s.", explain: "τ = 10 s liegt im gut messbaren Bereich." },
        { type: "mc", q: "Du hast einen Kondensator mit C = 470 µF. Die Zeitkonstante τ = R·C soll etwa 20 s betragen. Welchen Widerstand wählst du?", options: ["R = 47 kΩ (τ ≈ 22 s)", "R = 4,7 kΩ (τ ≈ 2,2 s)", "R = 470 kΩ (τ ≈ 221 s)", "R = 470 Ω (τ ≈ 0,22 s)"], correct: 0, hint: "τ = R·C – rechne nach.", explain: "47 000 Ω · 0,000470 F ≈ 22 s." },
        { type: "mc", q: "Du willst µ₀ mit B = µ₀·N·I : l bestimmen. Welche Spule ist am besten geeignet?", options: ["Eine lange, schlanke Spule (Länge viel größer als Durchmesser)", "Eine kurze, dicke Spule", "Eine einzelne Leiterschleife", "Das ist egal"], correct: 0, hint: "Für welche Spule gilt die Formel?", explain: "Die Formel gilt für lange Spulen – dort ist das Feld innen nahezu homogen." }
      ]
    },
    {
      title: "Regression wählen",
      part: { name: "Stromsensor", tile: "gauge" },
      variants: [
        {
          type: "mc",
          q: "Welche Regression passt zur gemessenen Entladekurve I(t)?",
          chart: {
            x: { label: "t in s", min: 0, max: 60, step: 10 },
            y: { label: "I in mA", min: 0, max: 0.5, step: 0.1 },
            series: [
              { pts: [[0,0.48], [5,0.38], [10,0.3], [15,0.24], [20,0.19], [30,0.12], [40,0.08], [50,0.05], [60,0.03]], line: false }
            ],
            curves: [
              { f: "0.48*Math.exp(-x/22)", from: 0, to: 60 }
            ]
          },
          options: ["Exponentiell", "Linear", "Polynomisch, Ordnung 2", "Logarithmisch"],
          correct: 0,
          hint: "I(t) = I₀ · e^(−t/τ)",
          explain: "Die Entladekurve ist eine Exponentialfunktion."
        },
        {
          type: "mc",
          q: "Welche Regression passt zu den Messwerten B(I) einer Spule?",
          chart: {
            x: { label: "I in A", min: 0, max: 3.5, step: 0.5 },
            y: { label: "B in mT", min: 0, max: 4.5, step: 0.5 },
            series: [
              { pts: [[0.5,0.62], [1,1.27], [1.5,1.88], [2,2.5], [2.5,3.15], [3,3.76]], line: false }
            ]
          },
          options: ["Linear (Gerade durch den Ursprung)", "Exponentiell", "Polynomisch, Ordnung 2", "Logarithmisch"],
          correct: 0,
          hint: "B = µ₀·N·I : l",
          explain: "B ist proportional zu I – also lineare Regression."
        },
        {
          type: "mc",
          q: "Welche Regression passt zur gemessenen Aufladekurve U(t) eines Kondensators?",
          chart: {
            x: { label: "t in s", min: 0, max: 100, step: 20 },
            y: { label: "U in V", min: 0, max: 7, step: 1 },
            series: [
              { pts: [[0,0], [10,2.4], [20,3.8], [30,4.7], [40,5.2], [60,5.7], [80,5.9], [100,6]], line: false }
            ],
            curves: [
              { f: "6*(1-Math.exp(-x/20))", from: 0, to: 100 }
            ]
          },
          options: ["Exponentiell: U = U₀·(1 − e^(−t/τ))", "Linear", "Polynomisch, Ordnung 2", "Logarithmisch"],
          correct: 0,
          hint: "Die Kurve nähert sich einem Grenzwert.",
          explain: "Beim Aufladen nähert sich U exponentiell der Ladespannung U₀."
        }
      ]
    },
    {
      title: "Zeitkonstante",
      part: { name: "Widerstandsdekade", tile: "crate" },
      variants: [
        { type: "num", q: "Berechne τ = R·C für R = 47 kΩ und C = 470 µF (auf eine Nachkommastelle).", answer: 22.1, tol: 0.1, unit: "s", hint: "47 000 Ω · 0,000470 F", explain: "47 000 Ω · 0,000470 F ≈ 22,1 s." },
        { type: "num", q: "Berechne τ = R·C für R = 100 kΩ und C = 220 µF (auf eine Nachkommastelle).", answer: 22, tol: 0.1, unit: "s", hint: "100 000 Ω · 0,000220 F", explain: "100 000 Ω · 0,000220 F = 22,0 s." },
        { type: "num", q: "Beim Entladen ist die Stromstärke nach 15 s auf 37 % ihres Anfangswertes gefallen. Wie groß ist τ?", answer: 15, tol: 0.1, unit: "s", hint: "Nach t = τ ist I auf 1/e ≈ 37 % gefallen.", explain: "Nach genau einer Zeitkonstante sind noch etwa 37 % übrig – also τ = 15 s." }
      ]
    },
    {
      title: "Unsicherheiten klassifizieren",
      part: { name: "Messprotokoll-Pult", tile: "book" },
      variants: [
        {
          type: "match",
          q: "Ordne jede Messunsicherheit ein.",
          categories: ["systematisch", "zufällig"],
          items: [
            "Die Kapazität weicht laut Hersteller bis zu 20 % ab.",
            "Das Stromsignal rauscht.",
            "Der Sensor hat einen Innenwiderstand.",
            "Der Startzeitpunkt wird ungenau getroffen.",
            "Das Erdmagnetfeld wurde nicht abgeglichen."
          ],
          answers: [0, 1, 0, 1, 0],
          hint: "Wirkt es immer in dieselbe Richtung?",
          explain: "Toleranzen, Innenwiderstand und Erdfeld verschieben das Ergebnis immer gleich (systematisch); Rauschen und Startzeitpunkt streuen (zufällig)."
        },
        {
          type: "match",
          q: "Ordne jede Messunsicherheit beim Messen des Spulenfeldes ein.",
          categories: ["systematisch", "zufällig"],
          items: [
            "Das Teslameter wurde vor der Messung nicht genullt.",
            "Die Hall-Sonde wird bei jeder Messung etwas anders gehalten.",
            "Die Spule ist nicht unendlich lang.",
            "Die Stromstärke des Netzgeräts schwankt leicht."
          ],
          answers: [0, 1, 0, 1],
          hint: "Wirkt es immer in dieselbe Richtung?",
          explain: "Fehlender Nullabgleich und endliche Spulenlänge verschieben immer gleich; Sondenhaltung und Schwankungen streuen."
        },
        {
          type: "mc",
          q: "Wie verringerst du den Einfluss zufälliger Messunsicherheiten auf das Ergebnis?",
          options: [
            "Viele Messwerte aufnehmen und eine Regression bzw. Mittelwerte nutzen",
            "Nur einen einzigen, sehr sorgfältigen Messwert aufnehmen",
            "Die Messwerte auf ganze Zahlen runden",
            "Das Messgerät öfter aus- und einschalten"
          ],
          correct: 0,
          hint: "Zufällige Abweichungen gleichen sich aus, wenn …",
          explain: "Bei vielen Werten gleichen sich zufällige Abweichungen nach oben und unten aus."
        }
      ]
    },
    {
      title: "µ₀ bestimmen",
      part: { name: "Lange Spule", tile: "coil" },
      variants: [
        { type: "num", q: "In einer langen Spule (N/l = 1000 1/m) misst du bei I = 2,0 A die Flussdichte B = 2,5 mT. Berechne µ₀ = B : (I · N/l). Gib das Ergebnis in 10⁻⁶ T·m/A an.", answer: 1.25, tol: 0.01, unit: "· 10⁻⁶ T·m/A", hint: "0,0025 T : (2,0 A · 1000 1/m)", explain: "0,0025 : 2000 = 1,25 · 10⁻⁶ T·m/A (Literaturwert 1,257 · 10⁻⁶)." },
        { type: "num", q: "In einer langen Spule (N/l = 500 1/m) misst du bei I = 3,0 A die Flussdichte B = 1,9 mT. Berechne µ₀ = B : (I · N/l) in 10⁻⁶ T·m/A (auf zwei Nachkommastellen).", answer: 1.27, tol: 0.01, unit: "· 10⁻⁶ T·m/A", hint: "0,0019 T : (3,0 A · 500 1/m)", explain: "0,0019 : 1500 ≈ 1,27 · 10⁻⁶ T·m/A." },
        { type: "num", q: "Im B(I)-Diagramm einer langen Spule (N/l = 1000 1/m) hat die Trendlinie den Anstieg 1,26 mT/A. Berechne µ₀ = Anstieg : (N/l) in 10⁻⁶ T·m/A.", answer: 1.26, tol: 0.01, unit: "· 10⁻⁶ T·m/A", hint: "0,00126 T/A : 1000 1/m", explain: "0,00126 : 1000 = 1,26 · 10⁻⁶ T·m/A." }
      ]
    },
    {
      title: "Einfluss beurteilen",
      part: { name: "Teslameter", tile: "screen" },
      variants: [
        {
          type: "mc",
          q: "Du misst τ = 20 s, berechnet ist R·C = 23,5 s. Der Elko hat eine Toleranz von ±20 %. Welche Beurteilung ist richtig?",
          options: [
            "Die Abweichung (ca. 15 %) lässt sich allein durch die Toleranz des Kondensators erklären.",
            "Das Experiment ist gescheitert.",
            "Die Gleichung τ = R·C ist widerlegt.",
            "Die Abweichung kommt nur vom Rauschen."
          ],
          correct: 0,
          hint: "Vergleiche die Abweichung mit der Toleranz.",
          explain: "Eine Abweichung unter 20 % liegt innerhalb der Herstellertoleranz – ein systematischer Einfluss."
        },
        {
          type: "mc",
          q: "Deine Spule ist nur etwa doppelt so lang wie dick. Wie wirkt sich das auf das bestimmte µ₀ aus?",
          options: [
            "Das Feld innen ist kleiner als nach der Formel für lange Spulen – µ₀ wird systematisch zu klein bestimmt.",
            "µ₀ wird zufällig mal größer, mal kleiner.",
            "Das hat keinen Einfluss.",
            "µ₀ wird systematisch zu groß bestimmt."
          ],
          correct: 0,
          hint: "Bei kurzen Spulen „verliert“ das Feld an den Enden an Stärke.",
          explain: "Die Formel überschätzt das Feld kurzer Spulen; das gemessene B ist kleiner, also µ₀ zu klein."
        },
        {
          type: "mc",
          q: "Das Stromsignal beim Entladen rauscht leicht. Welchen Einfluss hat das auf τ, wenn du eine Regression über viele Messpunkte machst?",
          options: [
            "Nur einen kleinen Einfluss, weil die Regression das zufällige Rauschen ausgleicht.",
            "τ wird dadurch immer zu groß.",
            "Die Messung ist unbrauchbar.",
            "τ wird dadurch immer zu klein."
          ],
          correct: 0,
          hint: "Rauschen ist eine zufällige Unsicherheit.",
          explain: "Zufällige Schwankungen mitteln sich in der Regression über viele Punkte weitgehend heraus."
        }
      ]
    }
  ],
  final: {
    intro: "Alle Signale sind klar! Braue den Glättungs-Trank.",
    steps: [
      {
        title: "Regression",
        variants: [
          { type: "mc", q: "Die Messkurve fällt erst steil, dann immer flacher ab und nähert sich null. Welche Regression wählst du?", options: ["Exponentiell", "Linear", "Polynomisch, Ordnung 2", "Potenz"], correct: 0, hint: "Entladekurve …", explain: "Abklingvorgänge werden exponentiell beschrieben." },
          { type: "mc", q: "Die Flussdichte B in einer Spule steigt gleichmäßig mit der Stromstärke I; die Punkte liegen auf einer Geraden durch den Ursprung. Welche Regression wählst du?", options: ["Linear", "Exponentiell", "Polynomisch, Ordnung 2", "Logarithmisch"], correct: 0, hint: "Gerade durch den Ursprung …", explain: "Ein proportionaler Zusammenhang wird linear beschrieben." }
        ]
      },
      {
        title: "τ aus der Regression",
        variants: [
          { type: "num", q: "Die Regression liefert I = 0,48 · e^(−0,045·t) (t in s). Berechne τ = 1 : 0,045 (auf eine Nachkommastelle).", answer: 22.2, tol: 0.1, unit: "s", hint: "1 : 0,045", explain: "τ = 1 : 0,045 s⁻¹ ≈ 22,2 s." },
          { type: "num", q: "Die Regression liefert I = 0,50 · e^(−0,040·t) (t in s). Berechne τ = 1 : 0,040 (auf eine Nachkommastelle).", answer: 25, tol: 0.1, unit: "s", hint: "1 : 0,040", explain: "τ = 1 : 0,040 s⁻¹ = 25,0 s." }
        ]
      },
      {
        title: "Beurteilen",
        variants: [
          {
            type: "mc",
            q: "τ aus der Messung: 22,2 s. R·C mit Nennwerten: 23,5 s. Was schreibst du in die Fehlerbetrachtung?",
            options: [
              "Die Abweichung von etwa 6 % ist durch die Bauteiltoleranzen (systematisch) erklärbar.",
              "Die Messung ist falsch, weil die Werte nicht gleich sind.",
              "Die Abweichung ist ein grober Fehler.",
              "Man muss nichts schreiben."
            ],
            correct: 0,
            hint: "Berechne die Abweichung und denk an die Toleranz.",
            explain: "(23,5 − 22,2) : 23,5 ≈ 6 % – deutlich unter der Toleranz von 20 %."
          },
          {
            type: "mc",
            q: "τ aus der Messung: 30 s. R·C mit Nennwerten: 22 s. Der Kondensator hat ±20 % Toleranz. Was schreibst du in die Fehlerbetrachtung?",
            options: [
              "Die Abweichung von etwa 36 % ist größer als die Toleranz – es muss eine weitere Fehlerquelle geben.",
              "Die Abweichung ist durch die Toleranz vollständig erklärt.",
              "Die Gleichung τ = R·C ist widerlegt.",
              "Man muss nichts schreiben."
            ],
            correct: 0,
            hint: "Berechne die Abweichung und vergleiche mit der Toleranz.",
            explain: "(30 − 22) : 22 ≈ 36 % – mehr als 20 %, also reicht die Toleranz als Erklärung nicht."
          }
        ]
      }
    ]
  }
}
);
