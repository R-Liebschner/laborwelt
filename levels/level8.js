// ================= LEVEL 8 =================
LEVELS.push(
{
  id: 8, klasse: "Klasse 8", title: "Digital messen, in Numbers auswerten",
  theme: { sky: "#ffd7a8", grass: "#a8c24e", leaves: "#6f9a32", fog: "#ffe8c8", sandy: true },
  intro: "Level 8: Neu ist die digitale Messwerterfassung mit Sensoren und die Auswertung in Numbers. Das Kabelwirrwarr hat alle Leitungen verknotet – bring dein digitales Labor zum Laufen und braue den Funkentrank!",
  kompetenzen: [
    "Ich schließe Sensoren an und richte SparkVue nach Anleitung ein.",
    "Ich übertrage Messwerte in eine vorgegebene Numbers-Tabelle (M8).",
    "Ich erstelle in Numbers ein Streudiagramm mit Achsentiteln und Trendlinie.",
    "Ich lese aus Diagramm und Trendlinie den Zusammenhang und den Anstieg ab (M5).",
    "Ich vergleiche digitale und analoge Messung."
  ],
  potion: { name: "Funkentrank", color: "#ff8a3d" },
  enemy: { name: "Kabelwirrwarr", color: "#3a3a3a" },
  tasks: [
    { title: "Sensor verbinden", part: { name: "Temperatursensor", tile: "gauge" }, variants: [
      { type: "order", q: "Bringe die Schritte in die richtige Reihenfolge, um mit dem Temperatursensor zu messen.",
        items: ["SparkVue öffnen", "„Sensor Data“ antippen", "Sensor einschalten", "Die Nummer deines Sensors auswählen", "„Table and Graph“ antippen", "„Start“ antippen"],
        hint: "Erst die App, dann den Sensor verbinden, dann messen.",
        explain: "App öffnen → Sensor Data → Sensor einschalten und auswählen → Tabelle und Graph → Start." },
      { type: "mc", q: "Du hast den Sensor eingeschaltet, aber SparkVue zeigt keine Messwerte. Was prüfst du zuerst?",
        options: ["Ob du in SparkVue die richtige Sensornummer ausgewählt hast", "Ob das iPad aufgeladen ist", "Ob Numbers geöffnet ist", "Ob das Wasser warm genug ist"],
        correct: 0, hint: "Der Sensor muss mit der App verbunden sein.",
        explain: "Die Nummer vorne auf dem Sensor muss in SparkVue ausgewählt sein – sonst ist er nicht verbunden." },
      { type: "mc", q: "Wann tippst du in SparkVue auf „Start“?",
        options: ["Wenn der Sensor im Wasser ist und du gleichzeitig die Kochplatte einschaltest", "Bevor du den Sensor einschaltest", "Wenn das Wasser schon kocht", "Erst nach dem Experiment"],
        correct: 0, hint: "Die Messung soll den ganzen Vorgang von Anfang an erfassen.",
        explain: "Die Messung startet zusammen mit dem Experiment – so wird der ganze Temperaturverlauf aufgezeichnet." }
    ] },
    { title: "Sauber digital messen", part: { name: "iPad-Halterung", tile: "screen" }, variants: [
      { type: "mc", q: "Warum darfst du SparkVue während der Messung nicht minimieren?",
        options: ["Weil die Messung sonst stoppt.", "Weil der Sensor sonst heiß wird.", "Weil Numbers sich sonst öffnet.", "Das ist egal."],
        correct: 0, hint: "Was passiert mit einer App, die im Hintergrund ist?",
        explain: "Im Hintergrund unterbricht SparkVue die Aufzeichnung – deine Messreihe wäre unvollständig." },
      { type: "mc", q: "Welche Messrate passt, um die Erwärmung von Wasser über 5 Minuten aufzuzeichnen?",
        options: ["1 Messwert pro Sekunde", "1000 Messwerte pro Sekunde", "1 Messwert pro Stunde", "1 Messwert insgesamt"],
        correct: 0, hint: "Die Temperatur ändert sich langsam – aber du willst genug Punkte für ein Diagramm.",
        explain: "Ein Messwert pro Sekunde ergibt 300 Punkte in 5 Minuten – mehr als genug für einen schönen Verlauf." },
      { type: "mc", q: "Der Graph in SparkVue springt plötzlich auf 80 °C, obwohl das Wasser erst 25 °C hat. Was ist die wahrscheinlichste Ursache?",
        options: ["Der Sensor hat kurz die heiße Kochplatte oder den Glasboden berührt.", "Das Wasser hat sich plötzlich erhitzt.", "SparkVue rechnet falsch.", "Die Messrate ist zu hoch."],
        correct: 0, hint: "Wo ist es im Aufbau viel heißer als im Wasser?",
        explain: "Berührt der Sensor die heiße Platte oder den Boden, misst er deren Temperatur. Er gehört frei ins Wasser." }
    ] },
    { title: "Diagramm in Numbers", part: { name: "Bildschirm", tile: "screen" }, variants: [
      { type: "order", q: "So erstellst du in Numbers ein Diagramm mit Trendlinie. Bringe die Schritte in die richtige Reihenfolge.",
        items: ["Die beiden Spalten mit den Messwerten markieren", "„Diagramm“ antippen", "Unter „2D“ das Streudiagramm wählen", "Achsentitel mit Größe und Einheit beschriften", "Unter „Reihe“ eine Trendlinie hinzufügen"],
        hint: "Zuerst müssen die Daten ausgewählt sein.",
        explain: "Daten markieren → Diagramm → Streudiagramm → Achsen beschriften → Trendlinie." },
      { type: "mc", q: "Wo trägst du in Numbers die Einheit der Messgröße ein?",
        options: ["Im Achsentitel, z. B. „t in s“", "Gar nicht, das Diagramm braucht keine Einheit", "Im Titel der Datei", "Nur in die Tabelle, nicht ins Diagramm"],
        correct: 0, hint: "Wie beschriftest du beim Zeichnen von Hand die Achsen (M6)?",
        explain: "Jede Achse braucht Größe und Einheit – in Numbers über die Achsentitel." },
      { type: "mc", q: "Wozu fügst du in Numbers eine Trendlinie ein?",
        options: ["Um den Zusammenhang der Messwerte zu erkennen und kleine Messunsicherheiten auszugleichen", "Damit das Diagramm bunter aussieht", "Um falsche Messwerte zu löschen", "Damit alle Punkte genau auf einer Linie liegen"],
        correct: 0, hint: "Denk an die Ausgleichsgerade, die du in Klasse 7 von Hand gezeichnet hast.",
        explain: "Die Trendlinie ist die digitale Ausgleichsgerade bzw. -kurve: Sie zeigt den Zusammenhang trotz Messunsicherheiten." }
    ] },
    { title: "Kennlinien deuten", part: { name: "Bauteilkasten", tile: "coil" }, variants: [
      { type: "mc", q: "Das Diagramm zeigt die I(U)-Kennlinien zweier Bauelemente. Welches ist ein Ohm’sches Bauelement?",
        chart: { x: { label: "U in V", min: 0, max: 6, step: 1 }, y: { label: "I in mA", min: 0, max: 300, step: 50 },
          series: [ { name: "A", pts: [[0,0],[1,40],[2,80],[3,121],[4,159],[5,200],[6,241]], color: "#2b6cb0" },
                    { name: "B", pts: [[0,0],[1,95],[2,150],[3,190],[4,222],[5,250],[6,274]], color: "#c05621" } ],
          lines: [{ pts: [[0,0],[6,240]], color: "#2b6cb0" }] },
        options: ["A – die Kennlinie ist eine Gerade durch den Ursprung", "B – die Kennlinie ist gekrümmt", "Beide", "Keines"],
        correct: 0, hint: "Ohm’sches Gesetz: I ~ U.",
        explain: "Bei A sind I und U proportional (Konstantandraht). B ist eine Glühlampe: Ihr Widerstand steigt mit der Temperatur." },
      { type: "mc", q: "Das Diagramm zeigt die I(U)-Kennlinie einer Glühlampe. Wie ändert sich ihr Widerstand mit steigender Spannung?",
        chart: { x: { label: "U in V", min: 0, max: 6, step: 1 }, y: { label: "I in mA", min: 0, max: 300, step: 50 },
          series: [{ pts: [[0,0],[1,95],[2,150],[3,190],[4,222],[5,250],[6,274]], line: true, color: "#c05621" }] },
        options: ["Er wird größer, weil der Glühdraht heißer wird.", "Er wird kleiner.", "Er bleibt gleich.", "Die Lampe hat keinen Widerstand."],
        correct: 0, hint: "R = U/I: Berechne R bei 1 V und bei 6 V.",
        explain: "Bei 1 V ist R ≈ 10,5 Ω, bei 6 V ≈ 22 Ω. Der heißere Draht hat einen größeren Widerstand." },
      { type: "mc", q: "Am Konstantandraht misst du: U = 2 V → I = 0,10 A; U = 4 V → I = 0,20 A; U = 6 V → I = 0,30 A. Was folgt daraus?",
        table: { head: ["U in V", "2", "4", "6"], rows: [["I in A", "0,10", "0,20", "0,30"]] },
        options: ["I ist proportional zu U, der Widerstand ist konstant 20 Ω.", "Der Widerstand steigt mit der Spannung.", "I ist unabhängig von U.", "Der Widerstand sinkt mit der Spannung."],
        correct: 0, hint: "Berechne U/I für jede Messung.",
        explain: "U/I = 20 Ω bei allen Messungen – ein Ohm’sches Bauelement." }
    ] },
    { title: "Trendlinie auswerten", part: { name: "Heizplatte", tile: "crate" }, variants: [
      { type: "num", q: "Numbers zeigt für dein ϑ(t)-Diagramm die Trendlinie ϑ = 2,4·t + 21 (t in min, ϑ in °C). Um wie viel °C steigt die Temperatur pro Minute?",
        answer: 2.4, tol: 0.01, unit: "°C", hint: "Der Faktor vor t ist der Anstieg.",
        explain: "Der Anstieg 2,4 bedeutet: pro Minute 2,4 °C mehr. Die 21 ist die Starttemperatur." },
      { type: "num", q: "Numbers zeigt die Trendlinie ϑ = 1,8·t + 20 (t in min, ϑ in °C). Welche Starttemperatur hatte das Wasser?",
        answer: 20, tol: 0.05, unit: "°C", hint: "Setze t = 0 ein.",
        explain: "Bei t = 0 ist ϑ = 20 °C – das ist die Starttemperatur." },
      { type: "num", q: "Für einen Konstantandraht zeigt Numbers die Trendlinie I = 0,05·U (I in A, U in V). Welche Stromstärke erwartest du bei U = 6 V?",
        answer: 0.3, tol: 0.005, unit: "A", hint: "Setze U = 6 in die Gleichung ein.",
        explain: "I = 0,05 · 6 = 0,3 A." }
    ] },
    { title: "Analog oder digital?", part: { name: "Messwerterfassung", tile: "tank" }, variants: [
      { type: "match", q: "Ordne jeden Vorteil dem passenden Messgerät zu.",
        categories: ["Flüssigkeitsthermometer", "Digitaler Sensor"],
        items: ["Braucht keinen Akku", "Zeichnet automatisch viele Messwerte auf", "Zeigt die Messwerte sofort im Diagramm", "Einfach und robust"],
        answers: [0, 1, 1, 0], hint: "Welches Gerät braucht Strom und ein iPad?",
        explain: "Der Sensor misst schnell und automatisch, das Flüssigkeitsthermometer funktioniert immer und ohne Technik." },
      { type: "mc", q: "Welcher Vorteil der digitalen Messung zeigt sich beim Erwärmen von Wasser besonders?",
        options: ["Viele Messwerte in kurzer Zeit, automatisch mit der Zeit gespeichert", "Der Sensor macht das Wasser schneller warm", "Digitale Messwerte haben keine Messunsicherheit", "Man braucht kein Protokoll mehr"],
        correct: 0, hint: "Was müsstest du beim Thermometer alles selbst machen?",
        explain: "Der Sensor erfasst automatisch viele Wertepaare (Zeit, Temperatur) – ohne Ablesen und Mitschreiben." },
      { type: "multi", q: "Welche Aussagen über analoge und digitale Messgeräte stimmen?",
        options: ["Ein Sensor kann jede Sekunde einen Messwert aufnehmen", "Auch digitale Messgeräte haben Messunsicherheiten", "Ein Flüssigkeitsthermometer braucht keinen Strom", "Digitale Messwerte sind immer fehlerfrei"],
        correct: [0, 1, 2], hint: "Eine Aussage ist zu schön, um wahr zu sein.",
        explain: "Jedes Messgerät hat Messunsicherheiten – auch ein digitaler Sensor." }
    ] }
  ],
  final: {
    intro: "Dein digitales Labor läuft! Braue den Funkentrank.",
    steps: [
      { title: "Diagramm anlegen", variants: [
        { type: "mc", q: "Du willst in Numbers zeigen, wie die Wärme Q von der Masse m abhängt. Welchen Diagrammtyp wählst du?",
          options: ["Streudiagramm", "Kreisdiagramm", "Balkendiagramm", "Gar keins, die Tabelle reicht"],
          correct: 0, hint: "Zwei Messgrößen gegeneinander …", explain: "Im Streudiagramm sieht man Wertepaare und kann eine Trendlinie einfügen." },
        { type: "mc", q: "Du willst ein Q(m)-Diagramm erstellen. Welche Größe gehört auf welche Achse?",
          options: ["m auf die x-Achse, Q auf die y-Achse", "Q auf die x-Achse, m auf die y-Achse", "Beide auf die y-Achse", "Das ist egal und wird nicht beschriftet"],
          correct: 0, hint: "Q(m) bedeutet: Q in Abhängigkeit von m.", explain: "Die veränderte Größe (m) kommt auf die x-Achse, die abhängige Größe (Q) auf die y-Achse." }
      ] },
      { title: "Zusammenhang", variants: [
        { type: "mc", q: "Welche Aussage passt zum Q(m)-Diagramm mit Trendlinie?",
          chart: { x: { label: "m in g", min: 0, max: 300, step: 50 }, y: { label: "Q in Q₁", min: 0, max: 7, step: 1 },
            series: [{ pts: [[100,2.0],[150,3.2],[200,4.1],[250,5.3]] }], lines: [{ pts: [[0,0],[300,6.3]] }] },
          options: ["Q ist direkt proportional zu m: doppelte Masse, doppelte Wärme.", "Q nimmt ab, wenn m zunimmt.", "Q hängt nicht von m ab.", "Q ist immer 2 Q₁."],
          correct: 0, hint: "Die Trendlinie geht durch den Ursprung.", explain: "Gerade durch den Ursprung: Q ~ m." },
        { type: "mc", q: "Welche Aussage passt zum Q(ΔT)-Diagramm mit Trendlinie?",
          chart: { x: { label: "ΔT in K", min: 0, max: 30, step: 5 }, y: { label: "Q in Q₁", min: 0, max: 12, step: 2 },
            series: [{ pts: [[5,2.1],[10,3.9],[15,6.1],[20,8.0],[25,9.9]] }], lines: [{ pts: [[0,0],[30,12]] }] },
          options: ["Q ist direkt proportional zu ΔT.", "Q nimmt ab, wenn ΔT zunimmt.", "Q hängt nicht von ΔT ab.", "Q ist bei jeder Messung gleich."],
          correct: 0, hint: "Wohin zeigt die Trendlinie bei ΔT = 0?", explain: "Die Trendlinie ist eine Gerade durch den Ursprung: Q ~ ΔT." }
      ] },
      { title: "Vorhersage", variants: [
        { type: "num", q: "Die Trendlinie lautet Q = 0,021·m (Q in Q₁, m in g). Wie viel Wärme (in Q₁) braucht man für 300 g Wasser?",
          answer: 6.3, tol: 0.05, unit: "Q₁", hint: "Setze m = 300 ein.", explain: "0,021 · 300 = 6,3 Q₁." },
        { type: "num", q: "Die Trendlinie lautet Q = 0,4·ΔT (Q in Q₁, ΔT in K). Wie viel Wärme (in Q₁) braucht man für ΔT = 25 K?",
          answer: 10, tol: 0.05, unit: "Q₁", hint: "Setze ΔT = 25 ein.", explain: "0,4 · 25 = 10 Q₁." }
      ] }
    ]
  }
}
);
