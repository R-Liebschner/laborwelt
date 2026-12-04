// ================= LEVEL 9 =================
LEVELS.push(
{
  id: 9, klasse: "Klasse 9", title: "Begründet vermuten, Teilexperimente planen",
  theme: { sky: "#d4e8ff", grass: "#f2f6f8", leaves: "#2f6b45", fog: "#e6f0ff", snow: true },
  intro: "Level 9: Du arbeitest mit der experimentellen Methode (M11), planst Teilexperimente und ordnest Messfehler ein (M17). Der Zufallsgeist hat alle Messwerte durcheinandergewirbelt – bring Ordnung ins Labor und braue den Ordnungs-Trank!",
  kompetenzen: [
    "Ich leite eine begründete Vermutung und eine prüfbare Folgerung ab (M11).",
    "Ich plane Teilexperimente: eine Größe verändern, alle anderen konstant halten.",
    "Ich erstelle Numbers-Tabellen mit Formeln selbst.",
    "Ich wähle passende Trendlinien und deute Anstieg und Fläche.",
    "Ich ordne Fehler als grob, systematisch oder zufällig ein (M17) und berechne die Abweichung vom Literaturwert in %."
  ],
  potion: { name: "Ordnungs-Trank", color: "#7cffb2" },
  enemy: { name: "Zufallsgeist", color: "#d0d8ff" },
  tasks: [
    { title: "Experimentelle Methode", part: { name: "Forschungstafel", tile: "book" }, variants: [
      { type: "order", q: "Bringe die Schritte der experimentellen Methode (M11) in die richtige Reihenfolge.",
        items: ["Frage formulieren", "Hypothese aufstellen", "Prüfbare Folgerung ableiten", "Experiment planen und durchführen", "Ergebnis mit der Hypothese vergleichen", "Falls nötig: neue Hypothese aufstellen"],
        hint: "Am Anfang steht eine Frage, am Ende der Vergleich.",
        explain: "Frage → Hypothese → Folgerung → Experiment → Vergleich → ggf. neue Hypothese." },
      { type: "mc", q: "Welcher Schritt der experimentellen Methode (M11) folgt direkt auf das Aufstellen der Hypothese?",
        options: ["Eine prüfbare Folgerung ableiten", "Das Ergebnis mit der Hypothese vergleichen", "Die Frage formulieren", "Eine neue Hypothese aufstellen"],
        correct: 0, hint: "Bevor du experimentierst, musst du wissen, was du im Experiment erwartest.",
        explain: "Aus der Hypothese folgt eine prüfbare Vorhersage: „Wenn …, dann müsste im Experiment …“" },
      { type: "mc", q: "Das Ergebnis deines Experiments widerspricht deiner Hypothese. Was tust du nach M11?",
        options: ["Eine neue Hypothese aufstellen und erneut prüfen", "Die Messwerte so ändern, dass sie passen", "Die Hypothese trotzdem als richtig aufschreiben", "Das Experiment abbrechen und nichts notieren"],
        correct: 0, hint: "M11 Schritt 6.",
        explain: "Widerspricht das Ergebnis, wird die Hypothese verworfen und eine neue aufgestellt und geprüft." }
    ] },
    { title: "Variablen kontrollieren", part: { name: "Fallgerät", tile: "stativ" }, variants: [
      { type: "mc", q: "Du willst prüfen, ob die Fallzeit einer Kugel von ihrer Masse abhängt. Was musst du konstant halten?",
        options: ["Die Fallhöhe und die Größe der Kugel", "Die Masse der Kugel", "Die Fallzeit", "Nichts, alles darf sich ändern"],
        correct: 0, hint: "Nur die Größe, die du untersuchst, darf sich ändern.",
        explain: "Nur die Masse wird verändert. Fallhöhe und Kugelgröße bleiben gleich, sonst weißt du nicht, was die Fallzeit beeinflusst." },
      { type: "mc", q: "Du willst prüfen, ob der Widerstand eines Drahtes von seiner Länge abhängt. Was hältst du konstant?",
        options: ["Material, Querschnitt und Temperatur des Drahtes", "Die Länge des Drahtes", "Den Widerstand", "Nichts"],
        correct: 0, hint: "Nur die Länge darf sich ändern.",
        explain: "Der Widerstand hängt von Länge, Querschnitt, Material und Temperatur ab – nur die Länge wird verändert." },
      { type: "mc", q: "Du willst prüfen, wie die Wärme Q von der Masse m des Wassers abhängt. Wie planst du das Teilexperiment?",
        options: ["m verändern, die Temperaturänderung ΔT immer gleich lassen (z. B. 10 K)", "m und ΔT gleichzeitig verändern", "m gleich lassen und ΔT verändern", "Einfach irgendwie erhitzen und messen"],
        correct: 0, hint: "Eine Größe verändern, alle anderen konstant halten.",
        explain: "Für Q(m) wird nur m verändert; ΔT bleibt in jedem Durchgang gleich." }
    ] },
    { title: "Formeln in Numbers", part: { name: "Rechenkern", tile: "screen" }, variants: [
      { type: "mc", q: "Welche Formel berechnet in Numbers den Mittelwert der Zellen B2 bis D2?",
        options: ["=MITTELWERT(B2:D2)", "=B2+C2+D2", "=SUMME(B2:D2)", "MITTELWERT B2 bis D2"],
        correct: 0, hint: "Die Funktion heißt so, wie das, was du berechnen willst.",
        explain: "=MITTELWERT(B2:D2) addiert die drei Zellen und teilt durch 3." },
      { type: "mc", q: "In Spalte B steht der Weg s, in Spalte C die Zeit t. Welche Formel berechnet in Zeile 2 die Geschwindigkeit v?",
        options: ["=B2/C2", "=C2/B2", "=B2*C2", "=B2+C2"],
        correct: 0, hint: "v = s : t",
        explain: "Geschwindigkeit ist Weg geteilt durch Zeit: =B2/C2." },
      { type: "mc", q: "In Zelle C2 steht die Zeit t. Welche Formel berechnet t²?",
        options: ["=C2^2", "=C2*2", "=C2+C2", "=WURZEL(C2)"],
        correct: 0, hint: "t² heißt t mal t.",
        explain: "=C2^2 quadriert den Wert (gleichwertig: =C2*C2). =C2*2 würde nur verdoppeln." }
    ] },
    { title: "Fehlerarten (M17)", part: { name: "Fehlerlupe", tile: "lamp" }, variants: [
      { type: "match", q: "Ordne jeden Fehler der richtigen Fehlerart zu.",
        categories: ["grob", "systematisch", "zufällig"],
        items: ["Ein Kabel ist falsch angeschlossen.", "Der Luftwiderstand bremst die Kugel bei jedem Fall etwas.", "Die Reaktionszeit beim Stoppen schwankt.", "Das Thermometer zeigt immer 1 °C zu viel an.", "Das Ablesen der Skala schwankt leicht."],
        answers: [0, 1, 2, 1, 2], hint: "Systematisch = immer in dieselbe Richtung. Zufällig = mal mehr, mal weniger.",
        explain: "Grobe Fehler vermeidet man und wiederholt die Messung. Systematische verschieben alle Werte in eine Richtung, zufällige streuen." },
      { type: "match", q: "Ordne jeden Fehler der richtigen Fehlerart zu.",
        categories: ["grob", "systematisch", "zufällig"],
        items: ["Ein Messwert wurde falsch abgeschrieben.", "Das Messgerät zeigt immer 2 % zu wenig an.", "Die Stoppuhr wird mal etwas zu früh, mal etwas zu spät gedrückt.", "Beim Erhitzen geht immer Wärme an die Umgebung verloren."],
        answers: [0, 1, 2, 1], hint: "Systematisch = immer in dieselbe Richtung. Zufällig = mal mehr, mal weniger.",
        explain: "Falsch abgeschrieben → grob. Immer zu wenig bzw. immer Verluste → systematisch. Mal zu früh, mal zu spät → zufällig." },
      { type: "mc", q: "Ein Fehler beeinflusst alle Messwerte in die gleiche Richtung. Wie heißt diese Fehlerart?",
        options: ["systematischer Fehler", "zufälliger Fehler", "grober Fehler", "Rundungsfehler"],
        correct: 0, hint: "M17, Fehlerarten.",
        explain: "Systematische Fehler verschieben alle Werte in dieselbe Richtung, z. B. Wärmeverluste oder ein falsch geeichtes Gerät." }
    ] },
    { title: "Abweichung in %", part: { name: "Lichtschranke", tile: "gauge" }, variants: [
      { type: "num", q: "Du hast g = 9,52 m/s² gemessen. Der Literaturwert ist 9,81 m/s². Berechne die prozentuale Abweichung (auf eine Nachkommastelle).",
        answer: 3.0, tol: 0.1, unit: "%", hint: "(Literaturwert − Messwert) : Literaturwert · 100 %",
        explain: "(9,81 − 9,52) : 9,81 · 100 % ≈ 3,0 %." },
      { type: "num", q: "Du hast für eine Silizium-Diode die Schwellspannung 0,66 V bestimmt. Der Literaturwert ist 0,70 V. Berechne die prozentuale Abweichung (auf eine Nachkommastelle).",
        answer: 5.7, tol: 0.1, unit: "%", hint: "(Literaturwert − Messwert) : Literaturwert · 100 %",
        explain: "(0,70 − 0,66) : 0,70 · 100 % ≈ 5,7 %." },
      { type: "num", q: "Du hast g = 10,1 m/s² gemessen. Der Literaturwert ist 9,81 m/s². Berechne die prozentuale Abweichung (auf eine Nachkommastelle).",
        answer: 3.0, tol: 0.1, unit: "%", hint: "|Literaturwert − Messwert| : Literaturwert · 100 %",
        explain: "(10,1 − 9,81) : 9,81 · 100 % ≈ 3,0 %." }
    ] },
    { title: "Diagramme auswerten", part: { name: "Maßband-Station", tile: "crate" }, variants: [
      { type: "mc", q: "Das s(t)-Diagramm einer Fallbewegung ist gekrümmt. Welche Trendlinie wählst du in Numbers?",
        chart: { x: { label: "t in s", min: 0, max: 0.5, step: 0.1 }, y: { label: "s in m", min: 0, max: 1.4, step: 0.2 },
          series: [{ pts: [[0.2,0.2],[0.25,0.31],[0.32,0.5],[0.36,0.64],[0.41,0.82],[0.45,1.0],[0.49,1.18]], line: false }],
          curves: [{ f: "4.9*x*x", from: 0, to: 0.5 }] },
        options: ["Polynomisch, Ordnung 2", "Linear", "Keine – man verbindet die Punkte mit dem Lineal", "Logarithmisch"],
        correct: 0, hint: "s ~ t² …", explain: "s = ½·g·t² ist eine quadratische Funktion – also Polynom 2. Ordnung." },
      { type: "mc", q: "Was gibt der Anstieg der Geraden im v(t)-Diagramm einer gleichmäßig beschleunigten Bewegung an?",
        chart: { x: { label: "t in s", min: 0, max: 5, step: 1 }, y: { label: "v in m/s", min: 0, max: 10, step: 2 },
          series: [{ pts: [[0,0],[1,2],[2,4],[3,6],[4,8],[5,10]], line: true }] },
        options: ["Die Beschleunigung a", "Den zurückgelegten Weg s", "Die Zeit t", "Die Masse des Körpers"],
        correct: 0, hint: "a = Δv : Δt",
        explain: "Der Anstieg ist Δv/Δt = a, hier 2 m/s²." },
      { type: "mc", q: "Was gibt die Fläche unter dem Graphen im v(t)-Diagramm an?",
        chart: { x: { label: "t in s", min: 0, max: 5, step: 1 }, y: { label: "v in m/s", min: 0, max: 10, step: 2 },
          series: [{ pts: [[0,0],[1,2],[2,4],[3,6],[4,8],[5,10]], line: true }] },
        options: ["Den zurückgelegten Weg", "Die Beschleunigung", "Die Endgeschwindigkeit", "Die Kraft"],
        correct: 0, hint: "Fläche = Geschwindigkeit · Zeit …",
        explain: "v · t ergibt einen Weg. Hier: ½ · 5 s · 10 m/s = 25 m." }
    ] },
    { title: "Halbleiterdiode", part: { name: "Diodenplatine", tile: "coil" }, variants: [
      { type: "mc", q: "Ab welcher Spannung leitet diese Silizium-Diode merklich?",
        chart: { x: { label: "U in V", min: 0, max: 1, step: 0.2 }, y: { label: "I in mA", min: 0, max: 100, step: 20 },
          series: [{ pts: [[0,0],[0.2,0],[0.4,0.2],[0.5,1],[0.6,6],[0.65,15],[0.7,32],[0.75,60],[0.8,95]], line: true }] },
        options: ["Bei etwa 0,7 V", "Bei 0 V", "Bei 0,2 V", "Sie leitet nie"],
        correct: 0, hint: "Wo knickt die Kennlinie steil nach oben?",
        explain: "Ab der Schwellspannung von etwa 0,7 V steigt die Stromstärke stark an." },
      { type: "mc", q: "Du misst die Diode in Sperrrichtung von 0 V bis −6 V. Was erwartest du?",
        options: ["Es fließt (fast) kein Strom.", "Die Stromstärke steigt ab −0,7 V stark an.", "Die Diode verhält sich wie ein ohmscher Widerstand.", "Die Diode leuchtet."],
        correct: 0, hint: "Eine Diode ist wie ein Ventil für den Strom.",
        explain: "In Sperrrichtung sperrt die Diode – es fließt praktisch kein Strom." },
      { type: "mc", q: "Warum schaltet man beim Messen der Diodenkennlinie einen Schutzwiderstand in Reihe?",
        options: ["Er begrenzt die Stromstärke, damit die Diode nicht zerstört wird.", "Er erhöht die Spannung an der Diode.", "Damit die Diode in beide Richtungen leitet.", "Er misst die Stromstärke."],
        correct: 0, hint: "Was passiert oberhalb der Schwellspannung mit der Stromstärke?",
        explain: "Oberhalb der Schwellspannung steigt I sehr stark an. Der Schutzwiderstand begrenzt den Strom." }
    ] }
  ],
  final: {
    intro: "Ordnung ist eingekehrt! Braue jetzt den Ordnungs-Trank.",
    steps: [
      { title: "Prüfbare Folgerung", variants: [
        { type: "mc", q: "Hypothese: „Die Fallzeit hängt nicht von der Masse ab.“ Welche prüfbare Folgerung passt?",
          options: ["Wenn das stimmt, müssen eine Stahl- und eine Holzkugel aus gleicher Höhe gleich lange fallen.", "Wenn das stimmt, fällt die Stahlkugel schneller.", "Wenn das stimmt, braucht man kein Experiment.", "Wenn das stimmt, fällt nichts."],
          correct: 0, hint: "Wenn …, dann müsste im Experiment …", explain: "Eine prüfbare Folgerung sagt ein konkretes Messergebnis voraus." },
        { type: "mc", q: "Hypothese: „Der Widerstand eines Drahtes ist proportional zu seiner Länge.“ Welche prüfbare Folgerung passt?",
          options: ["Wenn das stimmt, hat ein doppelt so langer Draht (gleiches Material, gleicher Querschnitt) den doppelten Widerstand.", "Wenn das stimmt, hat jeder Draht den gleichen Widerstand.", "Wenn das stimmt, leiten lange Drähte gar nicht.", "Wenn das stimmt, muss man nichts messen."],
          correct: 0, hint: "Wenn …, dann müsste im Experiment …", explain: "Die Folgerung nennt ein konkretes, messbares Ergebnis." }
      ] },
      { title: "g bestimmen", variants: [
        { type: "num", q: "Numbers zeigt die Trendlinie s = 4,85·t². Wegen s = ½·g·t² ist g das Doppelte des Faktors. Berechne g.",
          answer: 9.7, tol: 0.02, unit: "m/s²", hint: "2 · 4,85", explain: "g = 2 · 4,85 m/s² = 9,7 m/s²." },
        { type: "num", q: "Numbers zeigt die Trendlinie s = 4,95·t². Wegen s = ½·g·t² ist g das Doppelte des Faktors. Berechne g.",
          answer: 9.9, tol: 0.02, unit: "m/s²", hint: "2 · 4,95", explain: "g = 2 · 4,95 m/s² = 9,9 m/s²." }
      ] },
      { title: "Fehler einordnen", variants: [
        { type: "match", q: "Ordne die Fehler beim Fallexperiment ein.",
          categories: ["grob", "systematisch", "zufällig"],
          items: ["Die Fallhöhe wurde vom falschen Punkt aus gemessen und notiert.", "Der Haltemagnet lässt die Kugel immer etwas verzögert los.", "Die Zeitmessung schwankt von Versuch zu Versuch leicht."],
          answers: [0, 1, 2], hint: "Wiederholen, immer gleiche Richtung, schwankend.", explain: "Falsche Messung → grob; immer verzögert → systematisch; Schwanken → zufällig." },
        { type: "match", q: "Ordne die Fehler beim Messen eines Widerstands ein.",
          categories: ["grob", "systematisch", "zufällig"],
          items: ["Der Messbereich wurde falsch abgelesen.", "Die Kontakte erhöhen den gemessenen Widerstand immer etwas.", "Die Anzeige springt zwischen zwei Werten hin und her."],
          answers: [0, 1, 2], hint: "Wiederholen, immer gleiche Richtung, schwankend.", explain: "Falsch abgelesen → grob; immer etwas mehr → systematisch; springende Anzeige → zufällig." }
      ] }
    ]
  }
}
);
