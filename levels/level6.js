// ================= LEVEL 6 =================
// Jede Station prüft eine Kompetenz mit mehreren gleichwertigen Fragen (variants).
LEVELS.push(
{
  id: 6, klasse: "Klasse 6", title: "Experimentieren nach Anleitung",
  theme: { sky: "#8fd0ff", grass: "#5dbb4a", leaves: "#3f9a35", fog: "#bfe6ff" },
  intro: "Willkommen in der Laborwelt! Auf der Insel stehen Aufgabenblöcke mit einem Fragezeichen. Löse ihre Aufgaben – für jede richtige Lösung bekommst du ein Teil für dein Labor. Ist das Labor fertig eingerichtet, braust du am Braukessel den Klarblick-Trank und vertreibst damit den Nebelschleim.",
  kompetenzen: [
    "Ich kenne die drei Schritte eines Experiments: Vorbereitung, Durchführung, Auswertung (M4).",
    "Ich baue nach Anleitung auf und halte Sicherheitsregeln ein.",
    "Ich lese Messgeräte richtig ab und gebe Messwerte mit Zahlenwert und Einheit an.",
    "Ich trage Messwerte in eine vorgegebene Tabelle ein und beschreibe Beobachtungen in ganzen Sätzen (M1, M2).",
    "Ich zeichne ein Diagramm von Hand (M6).",
    "Ich bilde Mittelwerte, weil jede Messung ungenau ist."
  ],
  potion: { name: "Klarblick-Trank", color: "#6fe3ff" },
  enemy: { name: "Nebelschleim", color: "#9aa7b4" },
  tasks: [
    { title: "Die drei Schritte", part: { name: "Werkbank", tile: "bench" }, variants: [
      { type: "order", q: "Bringe die Arbeitsschritte eines Experiments in die richtige Reihenfolge (M4).",
        items: ["Hypothese erstellen und Material bereitlegen", "Aufbau nach der Skizze aufbauen und abnehmen lassen", "Messen und Messwerte in die Tabelle eintragen", "Diagramm zeichnen", "Ergebnis mit der Hypothese vergleichen"],
        hint: "Erst vorbereiten, dann durchführen, dann auswerten.",
        explain: "Vorbereitung – Durchführung – Auswertung: Diese Reihenfolge gilt für jedes Experiment." },
      { type: "mc", q: "Zu welchem Schritt eines Experiments gehört es, das Ergebnis mit der Hypothese zu vergleichen?",
        options: ["Auswertung", "Vorbereitung", "Durchführung", "Aufbau"], correct: 0,
        hint: "Vergleichen kannst du erst, wenn du Ergebnisse hast.",
        explain: "Der Vergleich mit der Hypothese gehört zur Auswertung – nach dem Messen." },
      { type: "match", q: "Ordne jede Tätigkeit dem passenden Schritt zu (M4).",
        categories: ["Vorbereitung", "Durchführung", "Auswertung"],
        items: ["Hypothese erstellen", "Material bereitlegen", "Messwerte in die Tabelle eintragen", "Diagramm zeichnen", "Ergebnissatz formulieren"],
        answers: [0, 0, 1, 2, 2], hint: "Was machst du vor, während und nach dem Messen?",
        explain: "Vorbereitung: Hypothese erstellen, Material bereitlegen. Durchführung: Messen und Eintragen. Auswertung: Diagramm und Ergebnis." }
    ] },
    { title: "Messgeräte ablesen", part: { name: "Thermometer", tile: "gauge" }, variants: [
      { type: "mc", q: "Wie liest du ein Flüssigkeitsthermometer richtig ab?",
        options: ["Mit den Augen genau auf der Höhe der Flüssigkeitssäule", "Schräg von oben, damit man mehr sieht", "Nachdem man das Thermometer aus dem Wasser genommen hat", "Mit dem Finger an der Thermometerkugel"],
        correct: 0, hint: "Schaust du schräg auf die Skala, liest du einen falschen Wert ab.",
        explain: "Nur wenn deine Augen auf Höhe der Flüssigkeitssäule sind, liest du den richtigen Wert ab." },
      { type: "mc", q: "Wie misst du die Länge eines Bleistifts richtig mit dem Lineal?",
        options: ["Bleistift bei der 0 anlegen und senkrecht von oben auf die Skala schauen", "Bleistift am Rand des Lineals anlegen, egal wo die 0 ist", "Schräg von der Seite auf die Skala schauen", "Die Länge schätzen und dann aufrunden"],
        correct: 0, hint: "Wo beginnt die Skala, und wie schaust du darauf?",
        explain: "Der Gegenstand beginnt bei der 0, und du schaust senkrecht auf die Skala – so vermeidest du Ablesefehler." },
      { type: "mc", q: "Welche Angabe eines Messwerts ist vollständig?",
        options: ["23 °C", "23", "Grad Celsius", "ziemlich warm"],
        correct: 0, hint: "Eine physikalische Größe besteht aus Zahlenwert und Einheit.",
        explain: "Ein Messwert braucht immer Zahlenwert und Einheit: 23 °C." }
    ] },
    { title: "Material auswählen", part: { name: "Experimentierleuchte", tile: "lamp" }, variants: [
      { type: "multi", q: "Du untersuchst, wie Licht beim Übergang von Luft in Glas gebrochen wird. Wähle alle Materialien aus, die du brauchst.",
        options: ["Experimentierleuchte mit Spaltblende", "Optische Scheibe mit Winkelskala", "Halbzylinder aus Glas", "Federkraftmesser", "Thermometer", "Magnet"],
        correct: [0, 1, 2], hint: "Du brauchst ein Lichtbündel, etwas zum Winkelmessen und einen Glaskörper.",
        explain: "Leuchte, optische Scheibe und Halbzylinder reichen. Kraftmesser, Thermometer und Magnet messen andere Größen." },
      { type: "multi", q: "Du bestimmst die Dichte eines kleinen Steins. Wähle alle Materialien aus, die du brauchst.",
        options: ["Waage", "Messzylinder mit Wasser", "Faden", "Thermometer", "Stoppuhr", "Magnet"],
        correct: [0, 1, 2], hint: "Für die Dichte brauchst du Masse und Volumen.",
        explain: "Mit der Waage bestimmst du die Masse, mit Messzylinder und Faden das Volumen (Differenzmethode)." },
      { type: "multi", q: "Du misst den Temperaturverlauf beim Erhitzen von Wasser. Wähle alle Materialien aus, die du brauchst.",
        options: ["Kochplatte", "Becherglas mit Wasser", "Thermometer", "Stoppuhr", "Federkraftmesser", "Spiegel"],
        correct: [0, 1, 2, 3], hint: "Du misst die Temperatur zu bestimmten Zeiten.",
        explain: "Kochplatte, Becherglas, Thermometer und Stoppuhr – damit misst du die Temperatur in Abhängigkeit von der Zeit." }
    ] },
    { title: "Mittelwert bilden", part: { name: "Stoppuhr", tile: "screen" }, variants: [
      { type: "num", q: "Ihr messt dreimal, wie lange ein Spielzeugauto für 2 m braucht: 12,4 s – 12,8 s – 12,6 s. Berechne den Mittelwert.",
        answer: 12.6, tol: 0.05, unit: "s", hint: "Addiere die drei Werte und teile durch 3.",
        explain: "(12,4 s + 12,8 s + 12,6 s) : 3 = 12,6 s. Der Mittelwert gleicht kleine Messungenauigkeiten aus." },
      { type: "num", q: "Ihr wiegt einen Stein dreimal: 24 g – 26 g – 25 g. Berechne den Mittelwert.",
        answer: 25, tol: 0.05, unit: "g", hint: "Addiere die drei Werte und teile durch 3.",
        explain: "(24 g + 26 g + 25 g) : 3 = 25 g." },
      { type: "num", q: "Ihr messt dreimal, wie lange das Wasser bis zum Sieden braucht: 4,2 min – 4,6 min – 4,4 min. Berechne den Mittelwert.",
        answer: 4.4, tol: 0.05, unit: "min", hint: "Addiere die drei Werte und teile durch 3.",
        explain: "(4,2 min + 4,6 min + 4,4 min) : 3 = 4,4 min." }
    ] },
    { title: "Diagramm lesen", part: { name: "Kochplatte", tile: "crate" }, variants: [
      { type: "mc", q: "Das Diagramm zeigt die Temperatur von Wasser beim Erhitzen. Was passiert ab der 8. Minute?",
        chart: { x: { label: "t in min", min: 0, max: 12, step: 2 }, y: { label: "ϑ in °C", min: 0, max: 110, step: 20 },
          series: [{ pts: [[0,20],[1,30],[2,40],[3,51],[4,61],[5,71],[6,81],[7,91],[8,99],[9,100],[10,100],[11,100],[12,100]], line: true }] },
        options: ["Die Temperatur bleibt bei etwa 100 °C gleich.", "Die Temperatur steigt immer schneller.", "Die Temperatur sinkt wieder.", "Das Thermometer ist kaputt."],
        correct: 0, hint: "Schau dir den Graphen rechts von t = 8 min an.",
        explain: "Das Wasser siedet. Beim Sieden bleibt die Temperatur gleich – die zugeführte Energie verdampft das Wasser." },
      { type: "mc", q: "Das Diagramm zeigt den Weg eines Spielzeugautos. Welche Aussage passt?",
        chart: { x: { label: "t in s", min: 0, max: 5, step: 1 }, y: { label: "s in m", min: 0, max: 2.5, step: 0.5 },
          series: [{ pts: [[0,0],[1,0.4],[2,0.8],[3,1.2],[4,1.6],[5,2.0]], line: true }] },
        options: ["Das Auto legt in jeder Sekunde den gleichen Weg zurück.", "Das Auto wird immer schneller.", "Das Auto steht still.", "Das Auto fährt rückwärts."],
        correct: 0, hint: "Wie viel Weg kommt pro Sekunde dazu?",
        explain: "Pro Sekunde kommen immer 0,4 m dazu – das Auto bewegt sich gleichförmig." },
      { type: "mc", q: "Das Diagramm zeigt die Temperatur von heißem Tee, der auf dem Tisch steht. Was zeigt es?",
        chart: { x: { label: "t in min", min: 0, max: 30, step: 5 }, y: { label: "ϑ in °C", min: 0, max: 100, step: 20 },
          series: [{ pts: [[0,90],[5,70],[10,56],[15,46],[20,39],[25,34],[30,30]], line: true }] },
        options: ["Der Tee kühlt ab – erst schnell, dann immer langsamer.", "Der Tee kühlt gleichmäßig ab.", "Der Tee wird wärmer.", "Die Temperatur bleibt gleich."],
        correct: 0, hint: "Vergleiche, wie stark die Temperatur am Anfang und am Ende pro 5 Minuten sinkt.",
        explain: "Am Anfang sinkt die Temperatur um 20 °C in 5 Minuten, am Ende nur noch um 4 °C." }
    ] },
    { title: "Beobachten und beschreiben", part: { name: "Regal mit Glasgeräten", tile: "shelf" }, variants: [
      { type: "mc", q: "Welche Beobachtung ist nach M2 „Beschreiben“ gut formuliert?",
        options: ["Das Lichtbündel wird beim Übergang von Luft in Glas zum Lot hin abgeknickt.", "Das Licht macht da so einen Knick.", "Knick.", "Licht = gebrochen, irgendwie komisch."],
        correct: 0, hint: "M2: ganze Sätze, Fachbegriffe, für alle verständlich.",
        explain: "Ein ganzer Satz mit Fachbegriffen (Lichtbündel, Lot) beschreibt die Beobachtung so, dass alle sie verstehen." },
      { type: "mc", q: "Welcher Satz beschreibt die Beobachtung beim Schattenexperiment gut?",
        options: ["Hinter dem Gegenstand entsteht auf dem Schirm ein dunkler Bereich mit der Form des Gegenstands.", "Da ist was dunkel.", "Schatten!", "Es sieht komisch aus."],
        correct: 0, hint: "M2: ganze Sätze, typische Merkmale, für alle verständlich.",
        explain: "Der Satz nennt, wo der Schatten entsteht und welche Form er hat – das sind die typischen Merkmale." },
      { type: "mc", q: "Was gehört zum Beobachten nach M1?",
        options: ["Vorher klären, worauf du achten sollst, und das Beobachtete festhalten", "Einfach zuschauen und nichts aufschreiben", "Nur das notieren, was man erwartet hat", "Gleich das Ergebnis vom Nachbarn übernehmen"],
        correct: 0, hint: "M1 hat drei Schritte: Aufgabe klären, Hilfsmittel wählen, festhalten.",
        explain: "Beim Beobachten klärst du zuerst die Aufgabe, nutzt geeignete Hilfsmittel und hältst alles fest." }
    ] },
    { title: "Sicher experimentieren", part: { name: "Becherglas", tile: "tank" }, variants: [
      { type: "multi", q: "Welche Regeln gelten, wenn du Wasser erhitzt?",
        options: ["Kabel der Kochplatte so legen, dass niemand hängen bleibt", "Aufbau von der Lehrkraft abnehmen lassen", "Heiße Geräte nach dem Ausschalten stehen lassen", "Mit dem Finger prüfen, ob das Wasser schon heiß ist", "Das Becherglas zum Abkühlen herumreichen"],
        correct: [0, 1, 2], hint: "Zwei Antworten sind gefährlich.",
        explain: "Sicher verlegte Kabel, die Abnahme durch die Lehrkraft und heiße Geräte stehen lassen schützen dich und andere." },
      { type: "multi", q: "Was ist beim Experimentieren mit elektrischem Strom richtig?",
        options: ["Schaltung vor dem Einschalten von der Lehrkraft abnehmen lassen", "Vor jedem Umbau ausschalten", "Nur mit der Spannung aus dem Netzgerät oder der Batterie experimentieren", "Kabel direkt in die Steckdose stecken", "Mit nassen Händen umbauen"],
        correct: [0, 1, 2], hint: "Zwei Antworten sind lebensgefährlich.",
        explain: "Abnahme, Ausschalten vor dem Umbau und Kleinspannung schützen dich. Steckdose und nasse Hände sind gefährlich." },
      { type: "mc", q: "Das Wasser im Becherglas hat gekocht. Du hast die Kochplatte ausgeschaltet. Was tust du jetzt?",
        options: ["Becherglas und Platte stehen lassen, bis sie abgekühlt sind", "Das Becherglas sofort zum Waschbecken tragen", "Die Platte anfassen, um zu prüfen, ob sie noch heiß ist", "Kaltes Wasser auf die heiße Platte gießen"],
        correct: 0, hint: "Heiße Geräte sehen oft nicht heiß aus.",
        explain: "Heiße Geräte bleiben stehen, bis sie abgekühlt sind – so verbrennt sich niemand." }
    ] }
  ],
  final: {
    intro: "Dein Labor ist eingerichtet! Braue jetzt den Klarblick-Trank. Löse dazu die drei Schritte des Brau-Protokolls.",
    steps: [
      { title: "Mittelwert", variants: [
        { type: "num", q: "Du misst dreimal, wie lange der Trank bis zum Sieden braucht: 42 s – 44 s – 43 s. Welchen Wert trägst du ins Protokoll ein?",
          answer: 43, tol: 0.05, unit: "s", hint: "Bilde den Mittelwert.", explain: "(42 + 44 + 43) s : 3 = 43 s." },
        { type: "num", q: "Du wiegst die Trankzutaten dreimal: 118 g – 122 g – 120 g. Welchen Wert trägst du ins Protokoll ein?",
          answer: 120, tol: 0.05, unit: "g", hint: "Bilde den Mittelwert.", explain: "(118 + 122 + 120) g : 3 = 120 g." }
      ] },
      { title: "Temperaturverlauf", variants: [
        { type: "mc", q: "So verändert sich die Temperatur des Tranks. Bei welcher Temperatur ist der Trank bereit?",
          chart: { x: { label: "t in min", min: 0, max: 10, step: 2 }, y: { label: "ϑ in °C", min: 0, max: 110, step: 20 },
            series: [{ pts: [[0,25],[1,38],[2,52],[3,66],[4,80],[5,93],[6,100],[7,100],[8,100],[9,100],[10,100]], line: true }] },
          options: ["Bei etwa 100 °C, wenn die Temperatur nicht mehr steigt", "Bei 25 °C", "Bei 50 °C", "Bei 200 °C"],
          correct: 0, hint: "Wo verläuft der Graph waagerecht?", explain: "Ab etwa 6 min bleibt die Temperatur bei 100 °C." },
        { type: "mc", q: "Für den Trank wird Eis erwärmt. Bei welcher Temperatur bleibt die Temperatur eine Weile gleich?",
          chart: { x: { label: "t in min", min: 0, max: 10, step: 2 }, y: { label: "ϑ in °C", min: -20, max: 30, step: 10 },
            series: [{ pts: [[0,-15],[1,-8],[2,-2],[3,0],[4,0],[5,0],[6,0],[7,4],[8,9],[9,14],[10,19]], line: true }] },
          options: ["Bei 0 °C – dann schmilzt das Eis.", "Bei −15 °C", "Bei 19 °C", "Die Temperatur steigt immer gleichmäßig."],
          correct: 0, hint: "Wo verläuft der Graph waagerecht?", explain: "Beim Schmelzen bleibt die Temperatur bei 0 °C, bis alles Eis geschmolzen ist." }
      ] },
      { title: "Hypothese prüfen", variants: [
        { type: "mc", q: "Deine Hypothese war: „Je länger der Trank kocht, desto heißer wird er.“ Welcher Satz vergleicht richtig?",
          options: ["Die Hypothese stimmt nur zum Teil: Ab dem Sieden bleibt die Temperatur gleich.", "Die Hypothese stimmt vollständig.", "Die Hypothese ist egal, Hauptsache der Trank ist fertig.", "Die Hypothese ist falsch, weil die Temperatur sinkt."],
          correct: 0, hint: "Vergleiche die Hypothese mit dem Diagramm.", explain: "Bis zum Sieden stimmt die Hypothese, danach nicht mehr." },
        { type: "mc", q: "Deine Hypothese war: „Wenn der Trank kocht, wird er leichter.“ Du misst vorher 200 g und nach 10 Minuten Kochen 185 g. Welcher Satz vergleicht richtig?",
          options: ["Die Hypothese stimmt: Die Masse hat um 15 g abgenommen, weil Wasser verdampft ist.", "Die Hypothese ist falsch, weil 185 g eine große Zahl ist.", "Man kann die Hypothese nicht prüfen.", "Die Hypothese stimmt nicht, weil der Trank heiß ist."],
          correct: 0, hint: "Vergleiche die beiden Messwerte mit der Hypothese.", explain: "Die Messwerte bestätigen die Hypothese: Beim Kochen verdampft Wasser." }
      ] }
    ]
  }
}
);
