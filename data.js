// ================= SPIELINHALTE =================
// Aufgabentypen: mc, multi, order, cloze, num, match
// Optional bei jeder Aufgabe: chart (Diagramm), table (Tabelle)

const LEHRKRAFT_HASH = 2606792981; // Prüfsumme des Lehrkraft-Codes (Code selbst steht nicht in der Datei)
const CODE_SALT = "laborwelt-gy-pieschen";

const LEVELS = [
// ---------------------------------------------------------------- LEVEL 6
{
  id: 6, klasse: "Klasse 6", title: "Experimentieren nach Anleitung",
  theme: { sky: "#8fd0ff", grass: "#5dbb4a", leaves: "#3f9a35", fog: "#bfe6ff" },
  intro: "Willkommen in der Laborwelt! Auf der Insel stehen Aufgabenblöcke mit einem Fragezeichen. Löse ihre Aufgaben – für jede richtige Lösung bekommst du ein Teil für dein Labor. Ist das Labor fertig, braust du am Braukessel den Klarblick-Trank und vertreibst damit den Nebelschleim.",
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
    { title: "Die drei Schritte", part: { name: "Werkbank", tile: "bench" }, type: "order",
      q: "Bringe die Arbeitsschritte eines Experiments in die richtige Reihenfolge (M4).",
      items: ["Vermutung lesen und Material bereitlegen", "Aufbau nach der Skizze aufbauen und abnehmen lassen", "Messen und Messwerte in die Tabelle eintragen", "Diagramm zeichnen", "Ergebnis mit der Vermutung vergleichen"],
      hint: "Erst vorbereiten, dann durchführen, dann auswerten.",
      explain: "Vorbereitung – Durchführung – Auswertung: Diese Reihenfolge gilt für jedes Experiment." },
    { title: "Thermometer ablesen", part: { name: "Thermometer", tile: "gauge" }, type: "mc",
      q: "Wie liest du ein Flüssigkeitsthermometer richtig ab?",
      options: ["Mit den Augen genau auf der Höhe der Flüssigkeitssäule", "Schräg von oben, damit man mehr sieht", "Nachdem man das Thermometer aus dem Wasser genommen hat", "Mit dem Finger an der Thermometerkugel"],
      correct: 0, hint: "Schaust du schräg auf die Skala, liest du einen falschen Wert ab.",
      explain: "Nur wenn deine Augen auf Höhe der Flüssigkeitssäule sind, liest du den richtigen Wert ab." },
    { title: "Material für die Lichtbrechung", part: { name: "Experimentierleuchte", tile: "lamp" }, type: "multi",
      q: "Du untersuchst, wie Licht beim Übergang von Luft in Glas gebrochen wird. Wähle alle Materialien aus, die du brauchst.",
      options: ["Experimentierleuchte mit Spaltblende", "Optische Scheibe mit Winkelskala", "Halbzylinder aus Glas", "Federkraftmesser", "Thermometer", "Magnet"],
      correct: [0, 1, 2], hint: "Du brauchst ein Lichtbündel, etwas zum Winkelmessen und einen Glaskörper.",
      explain: "Leuchte, optische Scheibe und Halbzylinder reichen. Kraftmesser, Thermometer und Magnet messen andere Größen." },
    { title: "Mittelwert bilden", part: { name: "Stoppuhr", tile: "screen" }, type: "num",
      q: "Ihr messt dreimal, wie lange ein Spielzeugauto für 2 m braucht: 12,4 s – 12,8 s – 12,6 s. Berechne den Mittelwert.",
      answer: 12.6, tol: 0.05, unit: "s",
      hint: "Addiere die drei Werte und teile durch 3.",
      explain: "(12,4 s + 12,8 s + 12,6 s) : 3 = 12,6 s. Der Mittelwert gleicht kleine Messungenauigkeiten aus." },
    { title: "Diagramm lesen", part: { name: "Kochplatte", tile: "crate" }, type: "mc",
      q: "Das Diagramm zeigt die Temperatur von Wasser beim Erhitzen. Was passiert ab der 8. Minute?",
      chart: { x: { label: "t in min", min: 0, max: 12, step: 2 }, y: { label: "ϑ in °C", min: 0, max: 110, step: 20 },
        series: [{ pts: [[0,20],[1,30],[2,40],[3,51],[4,61],[5,71],[6,81],[7,91],[8,99],[9,100],[10,100],[11,100],[12,100]], line: true }] },
      options: ["Die Temperatur bleibt bei etwa 100 °C gleich.", "Die Temperatur steigt immer schneller.", "Die Temperatur sinkt wieder.", "Das Thermometer ist kaputt."],
      correct: 0, hint: "Schau dir den Graphen rechts von t = 8 min an.",
      explain: "Das Wasser siedet. Beim Sieden bleibt die Temperatur gleich – die zugeführte Energie verdampft das Wasser." },
    { title: "Gut beschreiben", part: { name: "Regal mit Glasgeräten", tile: "shelf" }, type: "mc",
      q: "Welche Beobachtung ist nach M2 „Beschreiben“ gut formuliert?",
      options: ["Das Lichtbündel wird beim Übergang von Luft in Glas zum Lot hin abgeknickt.", "Das Licht macht da so einen Knick.", "Knick.", "Licht = gebrochen, irgendwie komisch."],
      correct: 0, hint: "M2: ganze Sätze, Fachbegriffe, für alle verständlich.",
      explain: "Ein ganzer Satz mit Fachbegriffen (Lichtbündel, Lot) beschreibt die Beobachtung so, dass alle sie verstehen." },
    { title: "Sicher erhitzen", part: { name: "Schutzbrillen-Station", tile: "tank" }, type: "multi",
      q: "Welche Regeln gelten, wenn du Wasser erhitzt?",
      options: ["Schutzbrille aufsetzen", "Aufbau von der Lehrkraft abnehmen lassen", "Heiße Geräte nach dem Ausschalten stehen lassen", "Mit dem Finger prüfen, ob das Wasser schon heiß ist", "Das Becherglas zum Abkühlen herumreichen"],
      correct: [0, 1, 2], hint: "Zwei Antworten sind gefährlich.",
      explain: "Schutzbrille, Abnahme durch die Lehrkraft und heiße Geräte stehen lassen schützen dich und andere." }
  ],
  final: {
    intro: "Dein Labor ist fertig! Braue jetzt den Klarblick-Trank. Löse dazu die drei Schritte des Brau-Protokolls.",
    steps: [
      { title: "Brauzeit", type: "num", q: "Du misst dreimal, wie lange der Trank bis zum Sieden braucht: 42 s – 44 s – 43 s. Welchen Wert trägst du ins Protokoll ein?",
        answer: 43, tol: 0.05, unit: "s", hint: "Bilde den Mittelwert.", explain: "(42 + 44 + 43) s : 3 = 43 s." },
      { title: "Temperaturverlauf", type: "mc", q: "So verändert sich die Temperatur des Tranks. Bei welcher Temperatur ist der Trank bereit?",
        chart: { x: { label: "t in min", min: 0, max: 10, step: 2 }, y: { label: "ϑ in °C", min: 0, max: 110, step: 20 },
          series: [{ pts: [[0,25],[1,38],[2,52],[3,66],[4,80],[5,93],[6,100],[7,100],[8,100],[9,100],[10,100]], line: true }] },
        options: ["Bei etwa 100 °C, wenn die Temperatur nicht mehr steigt", "Bei 25 °C", "Bei 50 °C", "Bei 200 °C"],
        correct: 0, hint: "Wo verläuft der Graph waagerecht?", explain: "Ab etwa 6 min bleibt die Temperatur bei 100 °C." },
      { title: "Vermutung prüfen", type: "mc", q: "Deine Vermutung war: „Je länger der Trank kocht, desto heißer wird er.“ Welcher Satz vergleicht richtig?",
        options: ["Die Vermutung stimmt nur zum Teil: Ab dem Sieden bleibt die Temperatur gleich.", "Die Vermutung stimmt vollständig.", "Die Vermutung ist egal, Hauptsache der Trank ist fertig.", "Die Vermutung ist falsch, weil die Temperatur sinkt."],
        correct: 0, hint: "Vergleiche die Vermutung mit dem Diagramm.", explain: "Bis zum Sieden stimmt die Vermutung, danach nicht mehr." }
    ]
  }
},
// ---------------------------------------------------------------- LEVEL 7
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
    { title: "Hypothese formulieren", part: { name: "Feder am Stativ", tile: "stativ" }, type: "mc",
      q: "Du untersuchst eine Schraubenfeder. Welche Hypothese ist prüfbar?",
      options: ["Je größer die Kraft an der Feder, desto größer ist ihre Verlängerung.", "Federn sind interessant.", "Die Feder ist blau.", "Vielleicht passiert etwas mit der Feder."],
      correct: 0, hint: "Eine gute Hypothese verbindet zwei Größen, die man messen kann.",
      explain: "Kraft und Verlängerung kann man messen – so lässt sich die Je-desto-Hypothese im Experiment prüfen." },
    { title: "Messgeräte schalten", part: { name: "Vielfachmessgerät", tile: "gauge" }, type: "cloze",
      q: "Vervollständige die Regeln.",
      text: "Der Strommesser wird {0} geschaltet, der Spannungsmesser {1} zum Bauteil. Am Anfang stellst du den {2} Messbereich ein.",
      gaps: [["in Reihe", "parallel"], ["parallel", "in Reihe"], ["größten", "kleinsten"]], answers: [0, 0, 0],
      hint: "Der Strom muss durch den Strommesser hindurchfließen.",
      explain: "Strommesser in Reihe, Spannungsmesser parallel – und mit dem größten Messbereich beginnen, damit das Gerät nicht überlastet wird." },
    { title: "Tabelle anlegen", part: { name: "Tafel", tile: "book" }, type: "mc",
      q: "Welcher Tabellenkopf passt zum Hooke’schen Gesetz?",
      options: ["F in N | Δl in cm | F/Δl in N/cm", "Kraft | Länge | Ergebnis", "F | Δl | F/Δl", "N | cm | N/cm"],
      correct: 0, hint: "Jede Spalte braucht Größe UND Einheit.",
      explain: "Der Tabellenkopf nennt die Größe mit Formelzeichen und ihre Einheit." },
    { title: "Proportional?", part: { name: "Diagrammtafel", tile: "screen" }, type: "mc",
      q: "Welche Aussage passt zu diesem F(Δl)-Diagramm (M5)?",
      chart: { x: { label: "Δl in cm", min: 0, max: 7, step: 1 }, y: { label: "F in N", min: 0, max: 3.5, step: 0.5 },
        series: [{ pts: [[0,0],[1.1,0.5],[1.9,1.0],[3.1,1.5],[4.0,2.0],[4.9,2.5],[6.1,3.0]] }], lines: [{ pts: [[0,0],[7,3.5]] }] },
      options: ["F und Δl sind direkt proportional: Die Ausgleichsgerade geht durch den Ursprung.", "Es gibt keinen Zusammenhang, weil nicht alle Punkte auf der Geraden liegen.", "Je größer Δl, desto kleiner F.", "F ist immer gleich groß."],
      correct: 0, hint: "Gerade durch den Ursprung bedeutet …",
      explain: "Eine Ausgleichsgerade durch den Ursprung zeigt direkte Proportionalität. Kleine Abweichungen der Punkte sind Messunsicherheiten." },
    { title: "Federkonstante", part: { name: "Federkraftmesser", tile: "stativ" }, type: "num",
      q: "Bei F = 1,5 N verlängert sich die Feder um Δl = 3,0 cm. Berechne den Quotienten F/Δl.",
      answer: 0.5, tol: 0.01, unit: "N/cm", hint: "Teile die Kraft durch die Verlängerung.",
      explain: "1,5 N : 3,0 cm = 0,5 N/cm. Das ist die Federkonstante D." },
    { title: "Warum nicht genau auf der Geraden?", part: { name: "Lupe", tile: "lamp" }, type: "multi",
      q: "Welche Ursachen erklären, dass Messpunkte nicht genau auf der Ausgleichsgeraden liegen?",
      options: ["Ablesefehler am Maßstab", "Die Feder schwingt beim Ablesen noch", "Die Hakenkörper wiegen nicht genau 50 g", "Das Gesetz gilt nur an manchen Tagen", "Die Ausgleichsgerade ist falsch, sobald ein Punkt daneben liegt"],
      correct: [0, 1, 2], hint: "Denk an dich, die Messgeräte und den Aufbau.",
      explain: "Ablesen, schwingende Feder und ungenaue Massen verursachen Messunsicherheiten. Die Ausgleichsgerade gleicht sie aus." },
    { title: "Reihe oder parallel? (M3)", part: { name: "Schaltbrett", tile: "coil" }, type: "match",
      q: "Ordne jede Aussage der passenden Schaltung zu.",
      categories: ["Reihenschaltung", "Parallelschaltung"],
      items: ["Die Stromstärke ist überall gleich.", "An allen Lampen liegt dieselbe Spannung.", "Die Teilspannungen ergeben zusammen die Gesamtspannung.", "Die Teilstromstärken ergeben zusammen die Gesamtstromstärke."],
      answers: [0, 1, 0, 1], hint: "In der Reihenschaltung gibt es nur einen Weg für den Strom.",
      explain: "Reihe: I überall gleich, U teilt sich auf. Parallel: U überall gleich, I teilt sich auf." }
  ],
  final: {
    intro: "Dein Labor ist fertig! Braue den Gleichgewichts-Trank mit dem Brau-Protokoll.",
    steps: [
      { title: "Quotienten vergleichen", type: "num",
        q: "Für die Trankfeder misst du: F = 1 N → Δl = 2,0 cm; F = 2 N → Δl = 4,0 cm; F = 3 N → Δl = 6,0 cm. Berechne den Quotienten F/Δl.",
        table: { head: ["F in N", "1", "2", "3"], rows: [["Δl in cm", "2,0", "4,0", "6,0"]] },
        answer: 0.5, tol: 0.01, unit: "N/cm", hint: "Alle drei Quotienten sind gleich.", explain: "1 N : 2,0 cm = 0,5 N/cm – bei allen drei Messungen." },
      { title: "Zusammenhang", type: "mc", q: "Alle Quotienten F/Δl sind gleich. Was folgt daraus (M14)?",
        options: ["F und Δl sind direkt proportional.", "F und Δl haben nichts miteinander zu tun.", "Je größer F, desto kleiner Δl.", "Die Feder ist kaputt."],
        correct: 0, hint: "Konstanter Quotient …", explain: "Ist der Quotient zweier Größen konstant, sind sie direkt proportional." },
      { title: "Hypothese prüfen", type: "mc", q: "Deine Hypothese: „Je größer die Kraft, desto größer die Verlängerung.“ Welcher Vergleich ist am genauesten?",
        options: ["Die Hypothese stimmt. Genauer: Doppelte Kraft bewirkt doppelte Verlängerung.", "Die Hypothese ist falsch.", "Man kann die Hypothese nicht prüfen.", "Die Hypothese stimmt nur für 1 N."],
        correct: 0, hint: "Was weißt du jetzt mehr als in der Hypothese?", explain: "Das Experiment bestätigt die Hypothese und zeigt sogar die genaue Proportionalität." }
    ]
  }
},
// ---------------------------------------------------------------- LEVEL 8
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
    { title: "Sensor verbinden", part: { name: "Temperatursensor", tile: "gauge" }, type: "order",
      q: "Bringe die Schritte in die richtige Reihenfolge, um mit dem Temperatursensor zu messen.",
      items: ["SparkVue öffnen", "„Sensor Data“ antippen", "Sensor einschalten", "Die Nummer deines Sensors auswählen", "„Table and Graph“ antippen", "„Start“ antippen"],
      hint: "Erst die App, dann den Sensor verbinden, dann messen.",
      explain: "App öffnen → Sensor Data → Sensor einschalten und auswählen → Tabelle und Graph → Start." },
    { title: "Achtung, Messung!", part: { name: "iPad-Halterung", tile: "screen" }, type: "mc",
      q: "Warum darfst du SparkVue während der Messung nicht minimieren?",
      options: ["Weil die Messung sonst stoppt.", "Weil der Sensor sonst heiß wird.", "Weil Numbers sich sonst öffnet.", "Das ist egal."],
      correct: 0, hint: "Was passiert mit einer App, die im Hintergrund ist?",
      explain: "Im Hintergrund unterbricht SparkVue die Aufzeichnung – deine Messreihe wäre unvollständig." },
    { title: "Diagramm in Numbers", part: { name: "Bildschirm", tile: "screen" }, type: "order",
      q: "So erstellst du in Numbers ein Diagramm mit Trendlinie. Bringe die Schritte in die richtige Reihenfolge.",
      items: ["Die beiden Spalten mit den Messwerten markieren", "„Diagramm“ antippen", "Unter „2D“ das Streudiagramm wählen", "Achsentitel mit Größe und Einheit beschriften", "Unter „Reihe“ eine Trendlinie hinzufügen"],
      hint: "Zuerst müssen die Daten ausgewählt sein.",
      explain: "Daten markieren → Diagramm → Streudiagramm → Achsen beschriften → Trendlinie." },
    { title: "Welches Bauteil ist ohmsch?", part: { name: "Bauteilkasten", tile: "coil" }, type: "mc",
      q: "Das Diagramm zeigt die I(U)-Kennlinien zweier Bauelemente. Welches ist ein Ohm’sches Bauelement?",
      chart: { x: { label: "U in V", min: 0, max: 6, step: 1 }, y: { label: "I in mA", min: 0, max: 300, step: 50 },
        series: [ { name: "A", pts: [[0,0],[1,40],[2,80],[3,121],[4,159],[5,200],[6,241]], color: "#2b6cb0" },
                  { name: "B", pts: [[0,0],[1,95],[2,150],[3,190],[4,222],[5,250],[6,274]], color: "#c05621" } ],
        lines: [{ pts: [[0,0],[6,240]], color: "#2b6cb0" }] },
      options: ["A – die Kennlinie ist eine Gerade durch den Ursprung", "B – die Kennlinie ist gekrümmt", "Beide", "Keines"],
      correct: 0, hint: "Ohm’sches Gesetz: I ~ U.",
      explain: "Bei A sind I und U proportional (Konstantandraht). B ist eine Glühlampe: Ihr Widerstand steigt mit der Temperatur." },
    { title: "Trendlinie deuten", part: { name: "Heizplatte", tile: "crate" }, type: "num",
      q: "Numbers zeigt für dein ϑ(t)-Diagramm die Trendlinie ϑ = 2,4·t + 21 (t in min, ϑ in °C). Um wie viel °C steigt die Temperatur pro Minute?",
      answer: 2.4, tol: 0.01, unit: "°C", hint: "Der Faktor vor t ist der Anstieg.",
      explain: "Der Anstieg 2,4 bedeutet: pro Minute 2,4 °C mehr. Die 21 ist die Starttemperatur." },
    { title: "Analog oder digital?", part: { name: "Messwerterfassung", tile: "tank" }, type: "match",
      q: "Ordne jeden Vorteil dem passenden Messgerät zu.",
      categories: ["Flüssigkeitsthermometer", "Digitaler Sensor"],
      items: ["Braucht keinen Akku", "Zeichnet automatisch viele Messwerte auf", "Zeigt die Messwerte sofort im Diagramm", "Einfach und robust"],
      answers: [0, 1, 1, 0], hint: "Welches Gerät braucht Strom und ein iPad?",
      explain: "Der Sensor misst schnell und automatisch, das Flüssigkeitsthermometer funktioniert immer und ohne Technik." }
  ],
  final: {
    intro: "Dein digitales Labor läuft! Braue den Funkentrank.",
    steps: [
      { title: "Diagrammtyp", type: "mc", q: "Du willst in Numbers zeigen, wie die Wärme Q von der Masse m abhängt. Welchen Diagrammtyp wählst du?",
        options: ["Streudiagramm", "Kreisdiagramm", "Balkendiagramm", "Gar keins, die Tabelle reicht"],
        correct: 0, hint: "Zwei Messgrößen gegeneinander …", explain: "Im Streudiagramm sieht man Wertepaare und kann eine Trendlinie einfügen." },
      { title: "Zusammenhang", type: "mc", q: "Welche Aussage passt zum Q(m)-Diagramm mit Trendlinie?",
        chart: { x: { label: "m in g", min: 0, max: 300, step: 50 }, y: { label: "Q in Q₁", min: 0, max: 7, step: 1 },
          series: [{ pts: [[100,2.0],[150,3.2],[200,4.1],[250,5.3]] }], lines: [{ pts: [[0,0],[300,6.3]] }] },
        options: ["Q ist direkt proportional zu m: doppelte Masse, doppelte Wärme.", "Q nimmt ab, wenn m zunimmt.", "Q hängt nicht von m ab.", "Q ist immer 2 Q₁."],
        correct: 0, hint: "Die Trendlinie geht durch den Ursprung.", explain: "Gerade durch den Ursprung: Q ~ m." },
      { title: "Vorhersage", type: "num", q: "Die Trendlinie lautet Q = 0,021·m (Q in Q₁, m in g). Wie viel Wärme (in Q₁) braucht man für 300 g Wasser?",
        answer: 6.3, tol: 0.05, unit: "Q₁", hint: "Setze m = 300 ein.", explain: "0,021 · 300 = 6,3 Q₁." }
    ]
  }
},
// ---------------------------------------------------------------- LEVEL 9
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
    { title: "Experimentelle Methode", part: { name: "Forschungstafel", tile: "book" }, type: "order",
      q: "Bringe die Schritte der experimentellen Methode (M11) in die richtige Reihenfolge.",
      items: ["Frage formulieren", "Hypothese aufstellen", "Prüfbare Folgerung ableiten", "Experiment planen und durchführen", "Ergebnis mit der Hypothese vergleichen", "Falls nötig: neue Hypothese aufstellen"],
      hint: "Am Anfang steht eine Frage, am Ende der Vergleich.",
      explain: "Frage → Hypothese → Folgerung → Experiment → Vergleich → ggf. neue Hypothese." },
    { title: "Variablen kontrollieren", part: { name: "Fallgerät", tile: "stativ" }, type: "mc",
      q: "Du willst prüfen, ob die Fallzeit einer Kugel von ihrer Masse abhängt. Was musst du konstant halten?",
      options: ["Die Fallhöhe und die Größe der Kugel", "Die Masse der Kugel", "Die Fallzeit", "Nichts, alles darf sich ändern"],
      correct: 0, hint: "Nur die Größe, die du untersuchst, darf sich ändern.",
      explain: "Nur die Masse wird verändert. Fallhöhe und Kugelgröße bleiben gleich, sonst weißt du nicht, was die Fallzeit beeinflusst." },
    { title: "Formel in Numbers", part: { name: "Rechenkern", tile: "screen" }, type: "mc",
      q: "Welche Formel berechnet in Numbers den Mittelwert der Zellen B2 bis D2?",
      options: ["=MITTELWERT(B2:D2)", "=B2+C2+D2", "=SUMME(B2:D2)", "MITTELWERT B2 bis D2"],
      correct: 0, hint: "Die Funktion heißt so, wie das, was du berechnen willst.",
      explain: "=MITTELWERT(B2:D2) addiert die drei Zellen und teilt durch 3." },
    { title: "Fehlerarten (M17)", part: { name: "Fehlerlupe", tile: "lamp" }, type: "match",
      q: "Ordne jeden Fehler der richtigen Fehlerart zu.",
      categories: ["grob", "systematisch", "zufällig"],
      items: ["Ein Kabel ist falsch angeschlossen.", "Der Luftwiderstand bremst die Kugel bei jedem Fall etwas.", "Die Reaktionszeit beim Stoppen schwankt.", "Das Thermometer zeigt immer 1 °C zu viel an.", "Das Ablesen der Skala schwankt leicht."],
      answers: [0, 1, 2, 1, 2], hint: "Systematisch = immer in dieselbe Richtung. Zufällig = mal mehr, mal weniger.",
      explain: "Grobe Fehler vermeidet man und wiederholt die Messung. Systematische verschieben alle Werte in eine Richtung, zufällige streuen." },
    { title: "Abweichung in %", part: { name: "Lichtschranke", tile: "gauge" }, type: "num",
      q: "Du hast g = 9,52 m/s² gemessen. Der Literaturwert ist 9,81 m/s². Berechne die prozentuale Abweichung (auf eine Nachkommastelle).",
      answer: 3.0, tol: 0.1, unit: "%", hint: "(Literaturwert − Messwert) : Literaturwert · 100 %",
      explain: "(9,81 − 9,52) : 9,81 · 100 % ≈ 3,0 %." },
    { title: "Passende Trendlinie", part: { name: "Maßband-Station", tile: "crate" }, type: "mc",
      q: "Das s(t)-Diagramm einer Fallbewegung ist gekrümmt. Welche Trendlinie wählst du in Numbers?",
      chart: { x: { label: "t in s", min: 0, max: 0.5, step: 0.1 }, y: { label: "s in m", min: 0, max: 1.4, step: 0.2 },
        series: [{ pts: [[0.2,0.2],[0.25,0.31],[0.32,0.5],[0.36,0.64],[0.41,0.82],[0.45,1.0],[0.49,1.18]], line: false }],
        curves: [{ f: "4.9*x*x", from: 0, to: 0.5 }] },
      options: ["Polynomisch, Ordnung 2", "Linear", "Keine – man verbindet die Punkte mit dem Lineal", "Logarithmisch"],
      correct: 0, hint: "s ~ t² …", explain: "s = ½·g·t² ist eine quadratische Funktion – also Polynom 2. Ordnung." },
    { title: "Diode untersuchen", part: { name: "Diodenplatine", tile: "coil" }, type: "mc",
      q: "Ab welcher Spannung leitet diese Silizium-Diode merklich?",
      chart: { x: { label: "U in V", min: 0, max: 1, step: 0.2 }, y: { label: "I in mA", min: 0, max: 100, step: 20 },
        series: [{ pts: [[0,0],[0.2,0],[0.4,0.2],[0.5,1],[0.6,6],[0.65,15],[0.7,32],[0.75,60],[0.8,95]], line: true }] },
      options: ["Bei etwa 0,7 V", "Bei 0 V", "Bei 0,2 V", "Sie leitet nie"],
      correct: 0, hint: "Wo knickt die Kennlinie steil nach oben?",
      explain: "Ab der Schwellspannung von etwa 0,7 V steigt die Stromstärke stark an." }
  ],
  final: {
    intro: "Ordnung ist eingekehrt! Braue jetzt den Ordnungs-Trank.",
    steps: [
      { title: "Prüfbare Folgerung", type: "mc", q: "Hypothese: „Die Fallzeit hängt nicht von der Masse ab.“ Welche prüfbare Folgerung passt?",
        options: ["Wenn das stimmt, müssen eine Stahl- und eine Holzkugel aus gleicher Höhe gleich lange fallen.", "Wenn das stimmt, fällt die Stahlkugel schneller.", "Wenn das stimmt, braucht man kein Experiment.", "Wenn das stimmt, fällt nichts."],
        correct: 0, hint: "Wenn …, dann müsste im Experiment …", explain: "Eine prüfbare Folgerung sagt ein konkretes Messergebnis voraus." },
      { title: "g bestimmen", type: "num", q: "Numbers zeigt die Trendlinie s = 4,85·t². Wegen s = ½·g·t² ist g das Doppelte des Faktors. Berechne g.",
        answer: 9.7, tol: 0.02, unit: "m/s²", hint: "2 · 4,85", explain: "g = 2 · 4,85 m/s² = 9,7 m/s²." },
      { title: "Fehler einordnen", type: "match", q: "Ordne die Fehler beim Fallexperiment ein.",
        categories: ["grob", "systematisch", "zufällig"],
        items: ["Die Fallhöhe wurde vom falschen Punkt aus gemessen und notiert.", "Der Haltemagnet lässt die Kugel immer etwas verzögert los.", "Die Zeitmessung schwankt von Versuch zu Versuch leicht."],
        answers: [0, 1, 2], hint: "Wiederholen, immer gleiche Richtung, schwankend.", explain: "Falsche Messung → grob; immer verzögert → systematisch; Schwanken → zufällig." }
    ]
  }
},
// ---------------------------------------------------------------- LEVEL 10
{
  id: 10, klasse: "Klasse 10", title: "Selbstständig planen und quantitativ bewerten",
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
    { title: "Materialpool", part: { name: "Pendelstativ", tile: "stativ" }, type: "multi",
      q: "Du willst mit einem Fadenpendel die Fallbeschleunigung g bestimmen. Wähle alles aus, was du brauchst.",
      options: ["Faden", "Stativmaterial", "Pendelkörper", "Maßband", "Stoppuhr oder Lichtschranke", "Spannungssensor", "Thermometer", "Gitter"],
      correct: [0, 1, 2, 3, 4], hint: "Du misst Länge und Zeit.",
      explain: "Für T = 2π·√(l/g) brauchst du die Länge l und die Periodendauer T." },
    { title: "Messstrategie", part: { name: "Präzisionsuhr", tile: "screen" }, type: "mc",
      q: "Warum misst man die Zeit für 10 Perioden statt für eine?",
      options: ["Der Auslösefehler von etwa ±0,25 s verteilt sich auf 10 Perioden – die Unsicherheit einer Periode wird kleiner.", "Weil das Pendel sonst stehen bleibt.", "Weil man dann weniger rechnen muss.", "Das macht keinen Unterschied."],
      correct: 0, hint: "Denk an den Fehler beim Starten und Stoppen.",
      explain: "Der Auslösefehler bleibt gleich groß, ist aber auf viele Perioden verteilt – relativ viel kleiner." },
    { title: "Linearisieren", part: { name: "Diagrammtafel", tile: "book" }, type: "mc",
      q: "Für das Fadenpendel gilt T = 2π·√(l/g). Welches Diagramm ergibt eine Gerade durch den Ursprung?",
      options: ["T² über l", "T über l", "T über l²", "√T über l"],
      correct: 0, hint: "Quadriere die Gleichung.",
      explain: "T² = (4π²/g) · l – also ist T² direkt proportional zu l." },
    { title: "Unsicherheit einer Periode", part: { name: "Lichtschranke", tile: "gauge" }, type: "num",
      q: "Du stoppst 10 Perioden mit der Hand (Auslösefehler ±0,25 s). Wie groß ist die Unsicherheit für eine Periode?",
      answer: 0.025, tol: 0.001, unit: "s", hint: "Teile den Auslösefehler durch die Zahl der Perioden.",
      explain: "0,25 s : 10 = 0,025 s." },
    { title: "g aus dem Anstieg", part: { name: "Rechentafel", tile: "crate" }, type: "num",
      q: "Die Trendlinie im T²(l)-Diagramm hat den Anstieg 4,0 s²/m. Berechne g = 4π² : Anstieg (auf zwei Nachkommastellen).",
      answer: 9.87, tol: 0.03, unit: "m/s²", hint: "4π² ≈ 39,48",
      explain: "39,48 : 4,0 ≈ 9,87 m/s²." },
    { title: "Ergebnis angeben", part: { name: "Protokollbuch", tile: "shelf" }, type: "mc",
      q: "Welche Ergebnisangabe ist richtig?",
      options: ["g = (9,9 ± 0,3) m/s²", "g = 9,8723 m/s² ± 0,3", "g = 9,9 ± 0,3", "g ≈ 10"],
      correct: 0, hint: "Wert und Unsicherheit mit gleicher Genauigkeit und mit Einheit.",
      explain: "Wert und Unsicherheit werden gleich gerundet, in Klammern gesetzt und mit Einheit angegeben." },
    { title: "Wellenlänge am Gitter", part: { name: "Laser-Station", tile: "lamp" }, type: "num",
      q: "Ein Gitter hat 300 Linien pro mm (b ≈ 3,33 µm). Das 1. Maximum liegt bei α = 11°. Berechne λ = b · sin α in nm (sin 11° ≈ 0,191).",
      answer: 636, tol: 6, unit: "nm", hint: "3,33 µm · 0,191 = … µm, dann in nm umrechnen.",
      explain: "3,33 µm · 0,191 ≈ 0,636 µm = 636 nm (rotes Laserlicht)." }
  ],
  final: {
    intro: "Präzision ist gefragt! Braue den Präzisions-Trank.",
    steps: [
      { title: "Periodendauer", type: "num", q: "10 Perioden dauern 20,1 s. Wie groß ist eine Periodendauer T?",
        answer: 2.01, tol: 0.005, unit: "s", hint: "Durch 10 teilen.", explain: "20,1 s : 10 = 2,01 s." },
      { title: "g berechnen", type: "num", q: "Für l = 1,00 m und T = 2,01 s gilt g = 4π²·l : T². Berechne g (auf zwei Nachkommastellen).",
        answer: 9.77, tol: 0.03, unit: "m/s²", hint: "39,48 · 1,00 : 2,01²", explain: "39,48 : 4,04 ≈ 9,77 m/s²." },
      { title: "Ergebnis", type: "mc", q: "Deine Unsicherheitsabschätzung ergibt Δg ≈ 0,2 m/s². Wie gibst du das Ergebnis an?",
        options: ["g = (9,8 ± 0,2) m/s²", "g = (9,77 ± 0,2) m/s²", "g = 9,77 m/s²", "g = (9,8 ± 0,2)"],
        correct: 0, hint: "Gleiche Stellenzahl bei Wert und Unsicherheit, Einheit nicht vergessen.", explain: "Die Unsicherheit bestimmt, wie genau der Wert angegeben wird." }
    ]
  }
},
// ---------------------------------------------------------------- LEVEL 11
{
  id: 11, klasse: "Jahrgang 11", title: "Methode wählen, Unsicherheiten klassifizieren",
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
    { title: "Parameter wählen", part: { name: "Kondensatorbank", tile: "coil" }, type: "mc",
      q: "Das Entladen soll 5 s bis 60 s dauern (τ = R·C). Welche Kombination ist am besten geeignet?",
      options: ["C = 100 µF, R = 100 kΩ (τ = 10 s)", "C = 100 µF, R = 10 kΩ (τ = 1 s)", "C = 1000 µF, R = 100 kΩ (τ = 100 s)", "C = 10 µF, R = 10 kΩ (τ = 0,1 s)"],
      correct: 0, hint: "Rechne τ = R·C aus und vergleiche mit 5 s bis 60 s.",
      explain: "τ = 10 s liegt im gut messbaren Bereich." },
    { title: "Regression wählen", part: { name: "Stromsensor", tile: "gauge" }, type: "mc",
      q: "Welche Regression passt zur gemessenen Entladekurve I(t)?",
      chart: { x: { label: "t in s", min: 0, max: 60, step: 10 }, y: { label: "I in mA", min: 0, max: 0.5, step: 0.1 },
        series: [{ pts: [[0,0.48],[5,0.38],[10,0.3],[15,0.24],[20,0.19],[30,0.12],[40,0.08],[50,0.05],[60,0.03]], line: false }],
        curves: [{ f: "0.48*Math.exp(-x/22)", from: 0, to: 60 }] },
      options: ["Exponentiell", "Linear", "Polynomisch, Ordnung 2", "Logarithmisch"],
      correct: 0, hint: "I(t) = I₀ · e^(−t/τ)", explain: "Die Entladekurve ist eine Exponentialfunktion." },
    { title: "Zeitkonstante", part: { name: "Widerstandsdekade", tile: "crate" }, type: "num",
      q: "Berechne τ = R·C für R = 47 kΩ und C = 470 µF (auf eine Nachkommastelle).",
      answer: 22.1, tol: 0.1, unit: "s", hint: "47 000 Ω · 0,000470 F", explain: "47 000 Ω · 0,000470 F ≈ 22,1 s." },
    { title: "Unsicherheiten klassifizieren", part: { name: "Messprotokoll-Pult", tile: "book" }, type: "match",
      q: "Ordne jede Messunsicherheit ein.",
      categories: ["systematisch", "zufällig"],
      items: ["Die Kapazität weicht laut Hersteller bis zu 20 % ab.", "Das Stromsignal rauscht.", "Der Sensor hat einen Innenwiderstand.", "Der Startzeitpunkt wird ungenau getroffen.", "Das Erdmagnetfeld wurde nicht abgeglichen."],
      answers: [0, 1, 0, 1, 0], hint: "Wirkt es immer in dieselbe Richtung?",
      explain: "Toleranzen, Innenwiderstand und Erdfeld verschieben das Ergebnis immer gleich (systematisch); Rauschen und Startzeitpunkt streuen (zufällig)." },
    { title: "µ₀ bestimmen", part: { name: "Lange Spule", tile: "coil" }, type: "num",
      q: "In einer langen Spule (N/l = 1000 1/m) misst du bei I = 2,0 A die Flussdichte B = 2,5 mT. Berechne µ₀ = B : (I · N/l). Gib das Ergebnis in 10⁻⁶ T·m/A an.",
      answer: 1.25, tol: 0.01, unit: "· 10⁻⁶ T·m/A", hint: "0,0025 T : (2,0 A · 1000 1/m)",
      explain: "0,0025 : 2000 = 1,25 · 10⁻⁶ T·m/A (Literaturwert 1,257 · 10⁻⁶)." },
    { title: "Einfluss beurteilen", part: { name: "Teslameter", tile: "screen" }, type: "mc",
      q: "Du misst τ = 20 s, berechnet ist R·C = 23,5 s. Der Elko hat eine Toleranz von ±20 %. Welche Beurteilung ist richtig?",
      options: ["Die Abweichung (ca. 15 %) lässt sich allein durch die Toleranz des Kondensators erklären.", "Das Experiment ist gescheitert.", "Die Gleichung τ = R·C ist widerlegt.", "Die Abweichung kommt nur vom Rauschen."],
      correct: 0, hint: "Vergleiche die Abweichung mit der Toleranz.",
      explain: "Eine Abweichung unter 20 % liegt innerhalb der Herstellertoleranz – ein systematischer Einfluss." }
  ],
  final: {
    intro: "Alle Signale sind klar! Braue den Glättungs-Trank.",
    steps: [
      { title: "Regression", type: "mc", q: "Die Messkurve fällt erst steil, dann immer flacher ab und nähert sich null. Welche Regression wählst du?",
        options: ["Exponentiell", "Linear", "Polynomisch, Ordnung 2", "Potenz"], correct: 0,
        hint: "Entladekurve …", explain: "Abklingvorgänge werden exponentiell beschrieben." },
      { title: "τ aus der Regression", type: "num", q: "Die Regression liefert I = 0,48 · e^(−0,045·t) (t in s). Berechne τ = 1 : 0,045 (auf eine Nachkommastelle).",
        answer: 22.2, tol: 0.1, unit: "s", hint: "1 : 0,045", explain: "τ = 1 : 0,045 s⁻¹ ≈ 22,2 s." },
      { title: "Beurteilen", type: "mc", q: "τ aus der Messung: 22,2 s. R·C mit Nennwerten: 23,5 s. Was schreibst du in die Fehlerbetrachtung?",
        options: ["Die Abweichung von etwa 6 % ist durch die Bauteiltoleranzen (systematisch) erklärbar.", "Die Messung ist falsch, weil die Werte nicht gleich sind.", "Die Abweichung ist ein grober Fehler.", "Man muss nichts schreiben."],
        correct: 0, hint: "Berechne die Abweichung und denk an die Toleranz.", explain: "(23,5 − 22,2) : 23,5 ≈ 6 % – deutlich unter der Toleranz von 20 %." }
    ]
  }
},
// ---------------------------------------------------------------- LEVEL 12
{
  id: 12, klasse: "Jahrgang 12", title: "Experimente vollständig selbst entwickeln",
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
    { title: "Zwei Verfahren", part: { name: "Federstation", tile: "stativ" }, type: "multi",
      q: "Welche Verfahren bestimmen die Federkonstante D unabhängig voneinander?",
      options: ["Statisch: Kraft und Verlängerung messen (F = D·s)", "Dynamisch: Periodendauer des Federschwingers messen (T = 2π·√(m/D))", "Dieselbe Messung zweimal wiederholen", "D aus der Farbe der Feder ablesen"],
      correct: [0, 1], hint: "Unabhängig heißt: andere Messgrößen, andere Gleichung.",
      explain: "Statisch misst man F und s, dynamisch T und m – zwei unabhängige Wege zu D." },
    { title: "Dynamisch auswerten", part: { name: "Beschleunigungssensor", tile: "gauge" }, type: "num",
      q: "Das T²(m)-Diagramm hat den Anstieg 1,6 s²/kg. Berechne D = 4π² : Anstieg (auf eine Nachkommastelle).",
      answer: 24.7, tol: 0.1, unit: "N/m", hint: "39,48 : 1,6", explain: "39,48 : 1,6 ≈ 24,7 N/m." },
    { title: "Verfahren vergleichen", part: { name: "Vergleichspult", tile: "screen" }, type: "mc",
      q: "Statisch: D = (24,0 ± 1,5) N/m. Dynamisch: D = (24,7 ± 0,4) N/m. Welche Beurteilung ist richtig?",
      options: ["Beide stimmen im Rahmen der Unsicherheiten überein; das dynamische Verfahren ist genauer.", "Die Ergebnisse widersprechen sich, weil 24,0 ≠ 24,7.", "Das statische Verfahren ist genauer, weil der Wert kleiner ist.", "Man kann Verfahren nicht vergleichen."],
      correct: 0, hint: "Überlappen sich die Bereiche? Welche Unsicherheit ist kleiner?",
      explain: "Die Bereiche 22,5–25,5 und 24,3–25,1 überlappen; die kleinere Unsicherheit zeigt das genauere Verfahren." },
    { title: "Verbesserungsvorschläge", part: { name: "Ideenwand", tile: "book" }, type: "multi",
      q: "Welche Verbesserungsvorschläge sind konkret und sinnvoll?",
      options: ["Die Zeit über 20 Perioden mit einer Lichtschranke messen", "Mehr Massen in einem größeren Bereich messen", "Die Masse der Feder berücksichtigen", "Sorgfältiger arbeiten", "Das Experiment einfach nochmal machen"],
      correct: [0, 1, 2], hint: "Ein guter Vorschlag sagt genau, WAS man WIE ändert.",
      explain: "Konkrete Vorschläge nennen eine Änderung am Aufbau oder an der Messung. „Sorgfältiger“ sagt nicht, was zu tun ist." },
    { title: "Versuchsbericht", part: { name: "Bibliothek", tile: "shelf" }, type: "order",
      q: "Bringe die Teile eines wissenschaftlichen Versuchsberichts in die übliche Reihenfolge.",
      items: ["Fragestellung und Hypothese", "Physikalische Grundlagen", "Planung und Aufbau", "Messwerte", "Auswertung", "Unsicherheitsbetrachtung", "Diskussion und Verbesserungsvorschläge"],
      hint: "Von der Frage über die Messung zur Bewertung.",
      explain: "Frage → Grundlagen → Planung → Messwerte → Auswertung → Unsicherheiten → Diskussion." },
    { title: "Spurabstand einer CD", part: { name: "Laser-Optikbank", tile: "lamp" }, type: "num",
      q: "Ein Laser (λ = 650 nm) wird an einer CD reflektiert. Das 1. Maximum liegt bei α = 24° (sin 24° ≈ 0,407). Berechne den Spurabstand d = λ : sin α in µm (auf zwei Nachkommastellen).",
      answer: 1.6, tol: 0.03, unit: "µm", hint: "0,650 µm : 0,407", explain: "0,650 µm : 0,407 ≈ 1,60 µm – das ist der Spurabstand einer CD." }
  ],
  final: {
    intro: "Du hast alles für das Erkenntnis-Elixier! Braue es mit deinem Bericht.",
    steps: [
      { title: "Methodenkritik", type: "multi", q: "Was gehört in die Methodenkritik deines Berichts?",
        options: ["Grenzen des Verfahrens benennen", "Hauptfehlerquelle begründen", "Konkrete Verbesserungen vorschlagen", "Wie viel Spaß das Experiment gemacht hat"],
        correct: [0, 1, 2], hint: "Es geht um die Qualität des Verfahrens.", explain: "Grenzen, Hauptfehlerquelle und Verbesserungen bewerten das Verfahren." },
      { title: "Abweichung", type: "num", q: "Du misst den Spurabstand einer CD mit 1,55 µm. Der Sollwert ist 1,60 µm. Berechne die Abweichung in % (auf eine Nachkommastelle).",
        answer: 3.1, tol: 0.1, unit: "%", hint: "(1,60 − 1,55) : 1,60 · 100 %", explain: "0,05 : 1,60 · 100 % ≈ 3,1 %." },
      { title: "Fazit", type: "mc", q: "Welches Fazit ist wissenschaftlich formuliert?",
        options: ["Der Spurabstand beträgt d = (1,55 ± 0,06) µm und stimmt im Rahmen der Unsicherheit mit dem Sollwert 1,60 µm überein.", "Das Experiment hat gut geklappt.", "Der Wert ist fast richtig.", "d = 1,55"],
        correct: 0, hint: "Ergebnis mit Unsicherheit und Vergleich mit dem Sollwert.", explain: "Ein wissenschaftliches Fazit nennt das Ergebnis mit Unsicherheit und ordnet es ein." }
    ]
  }
}
];

// ================= FORSCHERBUCH =================
const BOOK = [
  { id: "M1", title: "M1 Beobachten", level: 6, html: `
<ol><li><b>Klären, was beobachtet werden soll</b> und worauf du besonders achten musst.</li>
<li><b>Hilfsmittel wählen:</b> deine Sinne, aber auch Lupe, Mikroskop oder Messgeräte.</li>
<li><b>Festhalten:</b> Notiz, Skizze oder Foto.</li></ol>` },
  { id: "M2", title: "M2 Beschreiben", level: 6, html: `
<ol><li><b>Sachverhalt nennen:</b> Was soll beschrieben werden? (steht meist in der Aufgabe)</li>
<li><b>Beschreiben:</b> typische Merkmale nennen, in ganzen Sätzen, in sinnvoller Reihenfolge, für alle verständlich.</li></ol>
<p class="ex">Beispiel: „Das Lichtbündel wird beim Übergang von Luft in Glas zum Lot hin gebrochen.“</p>` },
  { id: "M3", title: "M3 Vergleichen", level: 7, html: `
<ol><li><b>Objekte festlegen,</b> die verglichen werden.</li>
<li><b>Merkmale auswählen,</b> nach denen verglichen wird.</li>
<li><b>Vergleich durchführen:</b> Gemeinsamkeiten und Unterschiede übersichtlich darstellen, z. B. in einer Tabelle.</li></ol>` },
  { id: "M4", title: "M4 Experimentieren und Protokollieren", level: 6, html: `
<h4>1. Vorbereitung</h4><ul><li>Muss beobachtet oder auch gemessen werden?</li><li>Hypothese aufstellen.</li><li>Aufbau überlegen, ggf. Skizze anfertigen.</li><li>Welche Geräte und Hilfsmittel brauchst du?</li></ul>
<h4>2. Durchführung</h4><ul><li>Sorgfältig mit den Geräten umgehen, Sicherheitsregeln einhalten.</li><li>Alle Beobachtungen notieren.</li><li>Messwerte in Messwerttabellen festhalten.</li></ul>
<h4>3. Auswertung</h4><ul><li>Beobachtungen deuten, Ergebnisse mit der Hypothese vergleichen.</li><li>Messwerte grafisch oder rechnerisch auswerten.</li><li>Fehlerbetrachtung durchführen.</li></ul>
<h4>Protokoll</h4><p>Kopf (Name, Partner, Datum, Klasse) · Aufgabe · Hypothese · Skizze · Messwerte · Auswertung · Ergebnis · Fehlerbetrachtung</p>` },
  { id: "M5", title: "M5 Diagramme interpretieren", level: 7, html: `
<ol><li><b>Größen nennen,</b> die auf den Achsen aufgetragen sind.</li>
<li><b>Zusammenhang beschreiben:</b> Wie ändert sich die eine Größe, wenn sich die andere ändert?</li>
<li><b>Charakteristische Werte nennen:</b> Wertepaare, die den Zusammenhang verdeutlichen.</li></ol>
<p class="ex">Gerade durch den Ursprung → direkt proportional. Waagerechter Verlauf → Größe bleibt gleich.</p>` },
  { id: "M6", title: "M6 Diagramme zeichnen", level: 6, html: `
<ol><li><b>Koordinatensystem zeichnen:</b> an jede Achse Größe und Einheit schreiben.</li>
<li><b>Messwerte eintragen:</b> zusammengehörige Wertepaare mit Bleistift als Punkte.</li>
<li><b>Graph zeichnen:</b> Ausgleichsgerade oder -kurve. Nicht alle Punkte müssen darauf liegen – Abweichungen sind Messunsicherheiten.</li>
<li><b>Auswerten:</b> Zusammenhang der beiden Größen beschreiben.</li></ol>` },
  { id: "M8", title: "M8 Computergestützt auswerten", level: 8, html: `
<ol><li>Messwerte in einer Tabelle darstellen.</li><li>Messwerte im Programm als Diagramm darstellen.</li><li>Diagramm auswerten: Welcher Zusammenhang besteht?</li></ol>
<h4>Numbers: Diagramm mit Trendlinie</h4><ol><li>Beide Spalten mit Messwerten markieren.</li><li>„Diagramm“ antippen, unter „2D“ das Streudiagramm wählen.</li><li>Pinsel („Format“) → „Achse“: Achsentitel einschalten, mit Größe und Einheit beschriften.</li><li>„Reihe“ → „Trendlinien“: passende Trendlinie wählen, ggf. „Gleichung anzeigen“.</li></ol>
<h4>Numbers: Formeln</h4><ul><li>Mittelwert: <code>=MITTELWERT(B2:D2)</code></li><li>Rechnen mit Zellen: <code>=B2/C2</code>, <code>=B2^2</code></li><li>Formel nach unten ziehen, um sie für alle Zeilen zu übernehmen.</li></ul>` },
  { id: "SV", title: "SparkVue: Sensor verbinden", level: 8, html: `
<ol><li>Am iPad anmelden und SparkVue öffnen.</li><li>„Sensor Data“ antippen.</li><li>Sensor einschalten und unter „select a wireless device to connect“ die Nummer deines Sensors wählen.</li><li>„Table and Graph“ antippen.</li><li>„Start“ antippen. <b>App nicht minimieren</b> – sonst stoppt die Messung.</li><li>Nach der Messung den Sensor ausschalten.</li></ol>` },
  { id: "M11", title: "M11 Experimentelle Methode", level: 9, html: `
<ol><li><b>Frage formulieren:</b> Welche Frage ergibt sich aus Beobachtungen?</li><li><b>Hypothese aufstellen:</b> Was könnte die Ursache sein? (begründet)</li><li><b>Prüfbare Folgerung ableiten:</b> „Wenn …, dann müsste im Experiment …“</li><li><b>Experiment planen und durchführen,</b> Ergebnisse protokollieren.</li><li><b>Ergebnis mit der Hypothese vergleichen.</b></li><li><b>Falls nötig:</b> neue Hypothese aufstellen und bei Schritt 2 neu beginnen.</li></ol>
<h4>Teilexperimente planen</h4><p>Hängt eine Größe von mehreren Größen ab, veränderst du in jedem Teilexperiment <b>nur eine</b> Größe und hältst alle anderen konstant.</p>` },
  { id: "M14", title: "M14 Gleichungen interpretieren", level: 7, html: `
<ol><li><b>Größen nennen,</b> die in der Gleichung vorkommen.</li><li><b>Zusammenhänge ableiten:</b> z. B. direkt oder indirekt proportional.</li><li><b>Folgerungen ziehen.</b></li><li><b>Gültigkeitsbedingungen nennen:</b> Wann gilt die Gleichung?</li></ol>
<p class="ex">Quotientenvergleich: Ist y/x bei allen Messungen (fast) gleich, sind y und x direkt proportional.</p>` },
  { id: "M17", title: "M17 Messunsicherheit", level: 9, html: `
<h4>Fehlerarten</h4><ul><li><b>Grobe Fehler</b> (vermeidbar): falscher Aufbau, falsches Ablesen, defekte Geräte → Messung wiederholen, nicht in die Fehlerbetrachtung.</li>
<li><b>Systematische Fehler:</b> verschieben alle Werte in <b>dieselbe Richtung</b>, z. B. Wärmeverluste, Reibung, Genauigkeitsklasse der Messgeräte, Bauteiltoleranzen.</li>
<li><b>Zufällige Fehler:</b> <b>schwanken</b> von Messung zu Messung, z. B. Ablesen, Auslösen der Stoppuhr, unsaubere Kontakte.</li></ul>
<h4>Größe der Fehler (ab Level 10)</h4><ul><li>Messgerät mit Genauigkeitsklasse 2,5: ±2,5 % vom Messbereich (10-V-Bereich → ±0,25 V).</li><li>Thermometer mit 1°-Teilung: ±1 °C. Lineal: etwa ±1 %.</li><li>Analoge Skala ablesen: ± halber kleinster Skalenwert (mm-Teilung → ±0,5 mm).</li><li>Digitale Anzeige: ±1 in der letzten Stelle.</li><li>Zeit mit der Hand stoppen: ±0,25 s.</li></ul>
<h4>Ergebnis angeben</h4><p><code>x = (Wert ± Unsicherheit) Einheit</code>, z. B. g = (9,8 ± 0,2) m/s². Wert und Unsicherheit gleich runden.</p>` },
  { id: "F", title: "Formeln zum Auswerten", level: 6, html: `
<ul><li><b>Mittelwert:</b> Summe aller Messwerte : Anzahl der Messwerte (ab Level 6)</li>
<li><b>Quotientenvergleich:</b> y/x für jede Messung berechnen und vergleichen (ab Level 7)</li>
<li><b>Prozentuale Abweichung:</b> |Literaturwert − Messwert| : Literaturwert · 100 % (ab Level 9)</li>
<li><b>Linearisieren:</b> Bei T = 2π·√(l/g) ist T² ~ l, Anstieg = 4π²/g (ab Level 10)</li>
<li><b>Unsicherheit bei n Perioden:</b> ΔT = Δt_gesamt : n (ab Level 10)</li></ul>` }
];
