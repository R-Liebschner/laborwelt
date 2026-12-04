// ================= LEVEL 12 =================
LEVELS.push(
{
  id: 12,
  klasse: "Jahrgang 12",
  title: "Experimente vollständig selbst entwickeln",
  theme: { sky: "#c6b3ff", grass: "#5fb59a", leaves: "#8a5cd6", fog: "#e2d8ff", crystal: true },
  intro: "Level 12: Jetzt hast du nur noch die Aufgabenstellung. Du vergleichst Verfahren, bewertest Methoden kritisch und schreibst einen wissenschaftlichen Bericht. Der Chaos-Kristall stört alle Wellen – braue das Erkenntnis-Elixier!",
  kompetenzen: [
    "Ich leite aus einer offenen Aufgabe Fragestellung, Hypothese und Messgrößen ab.",
    "Ich entwickle Aufbau und Ablauf selbst und begründe die Wahl.",
    "Ich bestimme eine Größe mit zwei unabhängigen Verfahren und vergleiche sie.",
    "Ich bewerte Verfahren kritisch und mache konkrete Verbesserungsvorschläge.",
    "Ich schreibe einen Versuchsbericht in wissenschaftlicher Form."
  ],
  potion: { name: "Erkenntnis-Elixier", color: "#ffffff" },
  enemy: { name: "Chaos-Kristall", color: "#c04080" },
  tasks: [
    {
      title: "Zwei Verfahren",
      part: { name: "Federstation", tile: "stativ" },
      variants: [
        {
          type: "multi",
          q: "Welche Verfahren bestimmen die Federkonstante D unabhängig voneinander?",
          options: [
            "Statisch: Kraft und Verlängerung messen (F = D·s)",
            "Dynamisch: Periodendauer des Federschwingers messen (T = 2π·√(m/D))",
            "Dieselbe Messung zweimal wiederholen",
            "D aus der Farbe der Feder ablesen"
          ],
          correct: [0, 1],
          hint: "Unabhängig heißt: andere Messgrößen, andere Gleichung.",
          explain: "Statisch misst man F und s, dynamisch T und m – zwei unabhängige Wege zu D."
        },
        {
          type: "multi",
          q: "Welche Verfahren bestimmen die Fallbeschleunigung g unabhängig voneinander?",
          options: [
            "Freier Fall: Fallzeit und Fallhöhe messen (s = ½·g·t²)",
            "Fadenpendel: Periodendauer und Länge messen (T = 2π·√(l/g))",
            "Dieselbe Fallmessung zehnmal wiederholen",
            "g im Tafelwerk nachschlagen"
          ],
          correct: [0, 1],
          hint: "Unabhängig heißt: andere Messgrößen, andere Gleichung.",
          explain: "Fall und Pendel nutzen verschiedene Messgrößen und Gleichungen – zwei unabhängige Wege zu g."
        },
        {
          type: "multi",
          q: "Welche Verfahren bestimmen die Wellenlänge eines Lasers unabhängig voneinander?",
          options: [
            "Gitter: Lage der Maxima messen (λ = b·sin α)",
            "Doppelspalt: Abstand der Interferenzstreifen messen (λ = b·s₁ : e)",
            "Den Laser zweimal einschalten und gleich messen",
            "λ anhand der Farbe schätzen"
          ],
          correct: [0, 1],
          hint: "Unabhängig heißt: anderer Aufbau, andere Messgrößen.",
          explain: "Gitter und Doppelspalt sind zwei verschiedene Aufbauten mit eigenen Messgrößen."
        }
      ]
    },
    {
      title: "Dynamisch auswerten",
      part: { name: "Beschleunigungssensor", tile: "gauge" },
      variants: [
        { type: "num", q: "Das T²(m)-Diagramm hat den Anstieg 1,6 s²/kg. Berechne D = 4π² : Anstieg (auf eine Nachkommastelle).", answer: 24.7, tol: 0.1, unit: "N/m", hint: "39,48 : 1,6", explain: "39,48 : 1,6 ≈ 24,7 N/m." },
        { type: "num", q: "Das T²(m)-Diagramm hat den Anstieg 2,0 s²/kg. Berechne D = 4π² : Anstieg (auf eine Nachkommastelle).", answer: 19.7, tol: 0.1, unit: "N/m", hint: "39,48 : 2,0", explain: "39,48 : 2,0 ≈ 19,7 N/m." },
        { type: "num", q: "Statische Messung: Im F(s)-Diagramm hat die Trendlinie den Anstieg 0,245 N/cm. Gib die Federkonstante D in N/m an.", answer: 24.5, tol: 0.1, unit: "N/m", hint: "1 m = 100 cm", explain: "0,245 N/cm · 100 = 24,5 N/m." }
      ]
    },
    {
      title: "Verfahren vergleichen",
      part: { name: "Vergleichspult", tile: "screen" },
      variants: [
        {
          type: "mc",
          q: "Statisch: D = (24,0 ± 1,5) N/m. Dynamisch: D = (24,7 ± 0,4) N/m. Welche Beurteilung ist richtig?",
          options: [
            "Beide stimmen im Rahmen der Unsicherheiten überein; das dynamische Verfahren ist genauer.",
            "Die Ergebnisse widersprechen sich, weil 24,0 ≠ 24,7.",
            "Das statische Verfahren ist genauer, weil der Wert kleiner ist.",
            "Man kann Verfahren nicht vergleichen."
          ],
          correct: 0,
          hint: "Überlappen sich die Bereiche? Welche Unsicherheit ist kleiner?",
          explain: "Die Bereiche 22,5–25,5 und 24,3–25,1 überlappen; die kleinere Unsicherheit zeigt das genauere Verfahren."
        },
        {
          type: "mc",
          q: "Gitter: λ = (632 ± 5) nm. Doppelspalt: λ = (655 ± 20) nm. Herstellerangabe: 635 nm. Welche Beurteilung ist richtig?",
          options: [
            "Beide stimmen im Rahmen ihrer Unsicherheiten mit 635 nm überein; das Gitterverfahren ist deutlich genauer.",
            "Der Doppelspalt ist genauer, weil der Wert größer ist.",
            "Beide Messungen sind falsch, weil keiner genau 635 nm ergibt.",
            "Die Herstellerangabe ist falsch."
          ],
          correct: 0,
          hint: "Liegt 635 nm in beiden Bereichen? Welche Unsicherheit ist kleiner?",
          explain: "627–637 nm und 635–675 nm enthalten beide 635 nm; die Unsicherheit beim Gitter ist viermal kleiner."
        },
        {
          type: "mc",
          q: "Verfahren A: g = (9,6 ± 0,1) m/s². Verfahren B: g = (9,85 ± 0,05) m/s². Literaturwert: 9,81 m/s². Welche Beurteilung ist richtig?",
          options: [
            "B stimmt mit dem Literaturwert überein; A weicht über seine Unsicherheit hinaus ab – bei A ist ein systematischer Fehler zu vermuten.",
            "Beide stimmen mit dem Literaturwert überein.",
            "A ist besser, weil der Wert runder ist.",
            "Beide Verfahren sind unbrauchbar."
          ],
          correct: 0,
          hint: "Liegt 9,81 im Bereich 9,5 bis 9,7?",
          explain: "9,81 liegt nur im Bereich von B (9,80–9,90). A liegt zu tief – das deutet auf einen systematischen Fehler."
        }
      ]
    },
    {
      title: "Verbesserungsvorschläge",
      part: { name: "Ideenwand", tile: "book" },
      variants: [
        {
          type: "multi",
          q: "Welche Verbesserungsvorschläge sind konkret und sinnvoll?",
          options: [
            "Die Zeit über 20 Perioden mit einer Lichtschranke messen",
            "Mehr Massen in einem größeren Bereich messen",
            "Die Masse der Feder berücksichtigen",
            "Sorgfältiger arbeiten",
            "Das Experiment einfach nochmal machen"
          ],
          correct: [0, 1, 2],
          hint: "Ein guter Vorschlag sagt genau, WAS man WIE ändert.",
          explain: "Konkrete Vorschläge nennen eine Änderung am Aufbau oder an der Messung. „Sorgfältiger“ sagt nicht, was zu tun ist."
        },
        {
          type: "multi",
          q: "Beim Gitterversuch ist die Unsicherheit der Wellenlänge zu groß. Welche Verbesserungen sind konkret und sinnvoll?",
          options: [
            "Den Abstand zwischen Gitter und Schirm vergrößern",
            "Mehrere Beugungsordnungen auswerten",
            "Den Raum abdunkeln, damit die Maxima schärfer erkennbar sind",
            "Genauer hinschauen",
            "Hoffen, dass es beim nächsten Mal besser klappt"
          ],
          correct: [0, 1, 2],
          hint: "Ein guter Vorschlag sagt genau, WAS man WIE ändert.",
          explain: "Größere Abstände, mehr Ordnungen und bessere Sichtbarkeit verringern die Unsicherheit messbar."
        },
        {
          type: "mc",
          q: "Die größte Unsicherheit beim Pendelversuch kommt von der Pendellänge, die mit einem Zollstock (±1 cm) gemessen wurde. Welcher Vorschlag ist am besten?",
          options: [
            "Die Länge mit einem Maßband mit mm-Teilung bis zum Schwerpunkt des Pendelkörpers messen",
            "Mehr Perioden stoppen",
            "Sorgfältiger arbeiten",
            "Einen schwereren Pendelkörper verwenden"
          ],
          correct: 0,
          hint: "Verbessere die Messung mit der größten Unsicherheit.",
          explain: "Die Verbesserung muss bei der Hauptfehlerquelle ansetzen – hier bei der Längenmessung."
        }
      ]
    },
    {
      title: "Versuchsbericht",
      part: { name: "Bibliothek", tile: "shelf" },
      variants: [
        {
          type: "order",
          q: "Bringe die Teile eines wissenschaftlichen Versuchsberichts in die übliche Reihenfolge.",
          items: [
            "Fragestellung und Hypothese",
            "Physikalische Grundlagen",
            "Planung und Aufbau",
            "Messwerte",
            "Auswertung",
            "Unsicherheitsbetrachtung",
            "Diskussion und Verbesserungsvorschläge"
          ],
          hint: "Von der Frage über die Messung zur Bewertung.",
          explain: "Frage → Grundlagen → Planung → Messwerte → Auswertung → Unsicherheiten → Diskussion."
        },
        { type: "mc", q: "In welchem Teil des Versuchsberichts begründest du, was die Hauptfehlerquelle war?", options: ["Unsicherheitsbetrachtung", "Physikalische Grundlagen", "Planung und Aufbau", "Fragestellung und Hypothese"], correct: 0, hint: "Wo geht es um Messunsicherheiten?", explain: "In der Unsicherheitsbetrachtung werden die Fehlerquellen abgeschätzt und die wichtigste begründet." },
        { type: "mc", q: "Was gehört NICHT in einen wissenschaftlichen Versuchsbericht?", options: ["Ob das Experiment Spaß gemacht hat", "Messwerte mit Einheiten", "Eine Unsicherheitsbetrachtung", "Verbesserungsvorschläge"], correct: 0, hint: "Ein Bericht ist sachlich.", explain: "Persönliche Eindrücke gehören nicht in einen wissenschaftlichen Bericht." }
      ]
    },
    {
      title: "Spurabstand einer CD",
      part: { name: "Laser-Optikbank", tile: "lamp" },
      variants: [
        { type: "num", q: "Ein Laser (λ = 650 nm) wird an einer CD reflektiert. Das 1. Maximum liegt bei α = 24° (sin 24° ≈ 0,407). Berechne den Spurabstand d = λ : sin α in µm (auf zwei Nachkommastellen).", answer: 1.6, tol: 0.03, unit: "µm", hint: "0,650 µm : 0,407", explain: "0,650 µm : 0,407 ≈ 1,60 µm – das ist der Spurabstand einer CD." },
        { type: "num", q: "Ein Laser (λ = 650 nm) wird an einer DVD reflektiert; für das 1. Maximum gilt sin α ≈ 0,878. Berechne den Spurabstand d = λ : sin α in µm (auf zwei Nachkommastellen).", answer: 0.74, tol: 0.01, unit: "µm", hint: "0,650 µm : 0,878", explain: "0,650 µm : 0,878 ≈ 0,74 µm – der Spurabstand einer DVD." },
        { type: "num", q: "Ein grüner Laser (λ = 532 nm) wird an einer CD reflektiert; für das 1. Maximum gilt sin α ≈ 0,319. Berechne den Spurabstand d = λ : sin α in µm (auf zwei Nachkommastellen).", answer: 1.67, tol: 0.03, unit: "µm", hint: "0,532 µm : 0,319", explain: "0,532 µm : 0,319 ≈ 1,67 µm." }
      ]
    }
  ],
  final: {
    intro: "Du hast alles für das Erkenntnis-Elixier! Braue es mit deinem Bericht.",
    steps: [
      {
        title: "Methodenkritik",
        variants: [
          { type: "multi", q: "Was gehört in die Methodenkritik deines Berichts?", options: ["Grenzen des Verfahrens benennen", "Hauptfehlerquelle begründen", "Konkrete Verbesserungen vorschlagen", "Wie viel Spaß das Experiment gemacht hat"], correct: [0, 1, 2], hint: "Es geht um die Qualität des Verfahrens.", explain: "Grenzen, Hauptfehlerquelle und Verbesserungen bewerten das Verfahren." },
          {
            type: "multi",
            q: "Was gehört in die Unsicherheitsbetrachtung deines Berichts?",
            options: [
              "Die wichtigsten Unsicherheiten abschätzen",
              "Zwischen systematischen und zufälligen Einflüssen unterscheiden",
              "Die Unsicherheit des Endergebnisses angeben",
              "Die Lieblingsfarbe des Laserlichts"
            ],
            correct: [0, 1, 2],
            hint: "Es geht um die Qualität der Messung.",
            explain: "Abschätzen, einordnen und die Unsicherheit des Ergebnisses angeben."
          }
        ]
      },
      {
        title: "Abweichung",
        variants: [
          { type: "num", q: "Du misst den Spurabstand einer CD mit 1,55 µm. Der Sollwert ist 1,60 µm. Berechne die Abweichung in % (auf eine Nachkommastelle).", answer: 3.1, tol: 0.1, unit: "%", hint: "(1,60 − 1,55) : 1,60 · 100 %", explain: "0,05 : 1,60 · 100 % ≈ 3,1 %." },
          { type: "num", q: "Du misst die Wellenlänge eines Lasers mit 641 nm. Die Herstellerangabe ist 635 nm. Berechne die Abweichung in % (auf eine Nachkommastelle).", answer: 0.9, tol: 0.1, unit: "%", hint: "(641 − 635) : 635 · 100 %", explain: "6 : 635 · 100 % ≈ 0,9 %." }
        ]
      },
      {
        title: "Fazit",
        variants: [
          {
            type: "mc",
            q: "Welches Fazit ist wissenschaftlich formuliert?",
            options: [
              "Der Spurabstand beträgt d = (1,55 ± 0,06) µm und stimmt im Rahmen der Unsicherheit mit dem Sollwert 1,60 µm überein.",
              "Das Experiment hat gut geklappt.",
              "Der Wert ist fast richtig.",
              "d = 1,55"
            ],
            correct: 0,
            hint: "Ergebnis mit Unsicherheit und Vergleich mit dem Sollwert.",
            explain: "Ein wissenschaftliches Fazit nennt das Ergebnis mit Unsicherheit und ordnet es ein."
          },
          {
            type: "mc",
            q: "Welches Fazit zur Federkonstante ist wissenschaftlich formuliert?",
            options: [
              "Die Federkonstante beträgt D = (24,7 ± 0,4) N/m; statisches und dynamisches Verfahren stimmen im Rahmen ihrer Unsicherheiten überein.",
              "D ist ungefähr 25.",
              "Das Experiment war ein Erfolg.",
              "D = 24,7"
            ],
            correct: 0,
            hint: "Ergebnis mit Unsicherheit und Einordnung.",
            explain: "Ein wissenschaftliches Fazit nennt das Ergebnis mit Unsicherheit und ordnet es ein."
          }
        ]
      }
    ]
  }
}
);
