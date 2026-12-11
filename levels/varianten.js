// ================= WEITERE VARIANTEN: andere Experimente, gleiche Kompetenz =================
// Werden an die gleichnamige Station angehängt (je 2 zusätzliche Fragen).
const VARIANTEN = {
  6: {
    "Die drei Schritte": [
      { type: "mc", q: "Zu welchem Schritt eines Experiments gehört es, das Material bereitzulegen?", options: ["Vorbereitung", "Durchführung", "Auswertung", "Protokoll-Kopf"], correct: 0,
        hint: "Bevor du misst, muss alles bereitliegen.", explain: "Material bereitlegen gehört zur Vorbereitung – zusammen mit der Hypothese und der Skizze." },
      { type: "mc", q: "Was gehört zur Durchführung eines Experiments?", options: ["Messwerte ablesen und in die Tabelle eintragen", "Das Ergebnis mit der Hypothese vergleichen", "Die Hypothese aufschreiben", "Das Diagramm auswerten"], correct: 0,
        hint: "Durchführung heißt: Jetzt wird gemessen.", explain: "Bei der Durchführung misst du und trägst die Messwerte ein. Vergleichen und Auswerten kommen danach." }
    ],
    "Messgeräte ablesen": [
      { type: "mc", q: "Wie liest du das Volumen in einem Messzylinder richtig ab?", options: ["Auf Augenhöhe am tiefsten Punkt der gewölbten Wasseroberfläche", "Von oben auf den Rand des Wassers schauen", "Am höchsten Punkt am Glasrand", "Schätzen, das ist genau genug"], correct: 0,
        hint: "Die Wasseroberfläche ist leicht nach unten gewölbt.", explain: "Man liest auf Augenhöhe am tiefsten Punkt der Wölbung ab – sonst entsteht ein Ablesefehler." },
      { type: "mc", q: "Beim Brechungsexperiment: Zwischen welchen Linien liest du den Brechungswinkel ab?", options: ["Zwischen dem Lichtbündel im Glas und dem Lot", "Zwischen dem Lichtbündel und der Glasoberfläche", "Zwischen einfallendem und gebrochenem Lichtbündel", "Zwischen Lot und Tischkante"], correct: 0,
        hint: "Winkel in der Optik werden immer zum Lot gemessen.", explain: "Einfalls- und Brechungswinkel misst man zwischen Lichtbündel und Lot (Senkrechte zur Oberfläche)." }
    ],
    "Material auswählen": [
      { type: "multi", q: "Du untersuchst, wie groß der Schatten eines Gegenstands ist. Wähle alle Materialien aus, die du brauchst.", options: ["Lampe", "Gegenstand (z. B. Holzklotz)", "Schirm", "Lineal", "Thermometer", "Magnet"], correct: [0, 1, 2, 3],
        hint: "Lichtquelle, Gegenstand, Auffangfläche – und etwas zum Messen.", explain: "Lampe, Gegenstand und Schirm erzeugen den Schatten, mit dem Lineal misst du seine Größe." },
      { type: "multi", q: "Du misst, wie lang eine Feder ohne und mit Wägestücken ist. Wähle alle Materialien aus, die du brauchst.", options: ["Stativ", "Feder", "Wägestücke", "Lineal", "Kochplatte", "Thermometer"], correct: [0, 1, 2, 3],
        hint: "Woran hängt die Feder, was zieht an ihr, womit misst du?", explain: "Stativ, Feder, Wägestücke und Lineal reichen. Kochplatte und Thermometer gehören zu einem anderen Experiment." }
    ],
    "Diagramm lesen": [
      { type: "mc", q: "Das Diagramm zeigt die Länge einer brennenden Kerze. Welche Aussage passt?",
        chart: { x: { label: "t in min", min: 0, max: 50, step: 10 }, y: { label: "l in cm", min: 0, max: 12, step: 2 }, series: [{ pts: [[0,10],[10,8.5],[20,7],[30,5.5],[40,4],[50,2.5]], line: true }] },
        options: ["Die Kerze wird in jeder Minute um gleich viel kürzer.", "Die Kerze brennt immer schneller ab.", "Die Kerze wird länger.", "Die Kerze brennt nach 10 Minuten nicht mehr."], correct: 0,
        hint: "Wie viel cm verliert die Kerze in jeweils 10 Minuten?", explain: "In jeweils 10 Minuten wird die Kerze 1,5 cm kürzer – gleichmäßig." },
      { type: "mc", q: "Heißes Wasser kühlt im Raum ab. Bei welcher Temperatur bleibt es am Ende?",
        chart: { x: { label: "t in min", min: 0, max: 60, step: 10 }, y: { label: "ϑ in °C", min: 0, max: 80, step: 20 }, series: [{ pts: [[0,75],[10,50],[20,36],[30,28],[40,24],[50,22],[60,21]], line: true }] },
        options: ["Bei etwa 20 °C – der Raumtemperatur", "Bei 0 °C", "Bei 75 °C", "Es kühlt immer weiter ab"], correct: 0,
        hint: "Wo wird der Graph waagerecht?", explain: "Das Wasser kühlt bis auf die Temperatur der Umgebung ab, hier etwa 20 °C." }
    ],
    "Beobachten und beschreiben": [
      { type: "mc", q: "Welcher Satz ist eine Beobachtung und noch keine Erklärung?", options: ["Im Wasser steigen große Blasen auf und es brodelt.", "Das Wasser kocht, weil ihm Energie zugeführt wird.", "Die Teilchen bewegen sich schneller.", "Das passiert, weil es heiß ist."], correct: 0,
        hint: "Eine Beobachtung beschreibt nur, was man sieht, hört oder misst.", explain: "Beobachten heißt beschreiben, was man wahrnimmt. Das Warum kommt erst bei der Auswertung." },
      { type: "mc", q: "Welcher Satz beschreibt das Magnet-Experiment gut (M2)?", options: ["Der Magnet zieht die Büroklammer aus Eisen an, das Kupferstück aber nicht.", "Magnet macht was.", "Eisen ja, Kupfer nein.", "Es klappt nur manchmal."], correct: 0,
        hint: "Ganzer Satz, alle beteiligten Gegenstände, genaue Beschreibung.", explain: "Der Satz nennt beide Gegenstände, ihr Material und was genau passiert." }
    ],
    "Sicher experimentieren": [
      { type: "mc", q: "Du bemerkst, dass ein Kabel beschädigt ist. Was tust du?", options: ["Kabel nicht benutzen und der Lehrkraft zeigen", "Mit Klebeband umwickeln und weiterarbeiten", "Vorsichtig weiterbenutzen", "In den Mülleimer werfen, ohne etwas zu sagen"], correct: 0,
        hint: "Kaputte Geräte sind gefährlich – und die Lehrkraft muss Bescheid wissen.", explain: "Beschädigte Geräte werden nicht benutzt und der Lehrkraft gezeigt, damit sie aussortiert werden." },
      { type: "multi", q: "Was gehört zu einem sicheren Arbeitsplatz?", options: ["Taschen und Jacken weg vom Experimentiertisch", "Nur das benötigte Material auf dem Tisch", "Getränke und Essen bleiben in der Tasche", "Die Jacke über die heiße Kochplatte legen", "Nebenbei am Platz frühstücken"], correct: [0, 1, 2],
        hint: "Ordnung schützt vor Unfällen.", explain: "Ein aufgeräumter Tisch ohne Taschen, Essen und Getränke verhindert Unfälle." }
    ]
  },
  7: {
    "Hypothese formulieren": [
      { type: "mc", q: "Du untersuchst einen Draht. Welche Hypothese ist prüfbar?", options: ["Je größer die Spannung am Draht, desto größer ist die Stromstärke.", "Drähte sind aus Metall.", "Strom ist gefährlich.", "Vielleicht passiert etwas, wenn man einschaltet."], correct: 0,
        hint: "Zwei messbare Größen im Je-desto-Satz.", explain: "Spannung und Stromstärke lassen sich messen – die Hypothese ist prüfbar." },
      { type: "mc", q: "Du untersuchst die Lichtbrechung am Halbzylinder. Welche Hypothese ist prüfbar?", options: ["Je größer der Einfallswinkel, desto größer ist der Brechungswinkel.", "Licht ist schnell.", "Glas ist durchsichtig.", "Das Licht macht einen Knick, weil es Lust dazu hat."], correct: 0,
        hint: "Zwei messbare Größen im Je-desto-Satz.", explain: "Beide Winkel kann man an der optischen Scheibe messen." }
    ],
    "Messgeräte schalten": [
      { type: "mc", q: "Was passiert, wenn du einen Strommesser parallel zu einer Lampe schaltest?", options: ["Es entsteht fast ein Kurzschluss – das Messgerät kann beschädigt werden.", "Die Lampe leuchtet heller und alles ist in Ordnung.", "Man misst die Spannung.", "Gar nichts."], correct: 0,
        hint: "Ein Strommesser hat einen sehr kleinen Widerstand.", explain: "Der Strom fließt fast ungehindert durch den Strommesser – wie bei einem Kurzschluss." },
      { type: "mc", q: "Was tust du vor dem Messen mit einem Federkraftmesser?", options: ["In Messrichtung halten und auf null stellen", "Kräftig schütteln", "Die Skala abwischen, mehr nicht", "Den größten Kraftmesser nehmen, egal wie groß die Kraft ist"], correct: 0,
        hint: "Ohne Last muss der Kraftmesser 0 N anzeigen.", explain: "Der Kraftmesser wird in der Richtung genullt, in der gemessen wird – sonst stimmen alle Werte nicht." }
    ],
    "Tabelle anlegen": [
      { type: "mc", q: "Welcher Tabellenkopf passt zur Untersuchung der Reibung eines Holzklotzes?", options: ["F_G in N | F_R in N", "Gewicht | Reibung", "F_G | F_R", "kg | N"], correct: 0,
        hint: "Jede Spalte braucht Größe UND Einheit.", explain: "Gewichtskraft und Reibungskraft – jeweils mit Formelzeichen und Einheit." },
      { type: "mc", q: "Wie viele Messwerte brauchst du mindestens für eine sinnvolle Ausgleichsgerade?", options: ["Etwa 5 oder mehr, über den ganzen Messbereich verteilt", "2 Messwerte reichen immer", "1 Messwert", "So viele, wie auf das Blatt passen, alle bei kleinen Werten"], correct: 0,
        hint: "Mit 2 Punkten erkennt man nicht, ob es wirklich eine Gerade ist.", explain: "Erst mit mehreren gut verteilten Messwerten sieht man, ob die Punkte auf einer Geraden liegen." }
    ],
    "Diagramme interpretieren": [
      { type: "mc", q: "Welche Aussage passt zum F_R(F_G)-Diagramm der Reibung (M5)?",
        chart: { x: { label: "F_G in N", min: 0, max: 6, step: 1 }, y: { label: "F_R in N", min: 0, max: 3, step: 0.5 }, series: [{ pts: [[1,0.42],[2,0.78],[3,1.22],[4,1.6],[5,1.98]] }], lines: [{ pts: [[0,0],[6,2.4]] }] },
        options: ["Die Reibungskraft ist direkt proportional zur Gewichtskraft.", "Die Reibungskraft hängt nicht von der Gewichtskraft ab.", "Je größer F_G, desto kleiner F_R.", "Die Reibungskraft ist immer 0,4 N."], correct: 0,
        hint: "Ausgleichsgerade durch den Ursprung …", explain: "Die Ausgleichsgerade geht durch den Ursprung: doppelte Gewichtskraft, doppelte Reibungskraft." },
      { type: "mc", q: "Das Diagramm zeigt Brechungswinkel β über Einfallswinkel α (Luft → Glas). Welche Aussage passt (M5)?",
        chart: { x: { label: "α in °", min: 0, max: 80, step: 10 }, y: { label: "β in °", min: 0, max: 45, step: 10 }, series: [{ pts: [[0,0],[10,6.6],[20,13.2],[30,19.5],[40,25.4],[50,30.7],[60,35.3],[70,38.8],[80,41]], line: true }] },
        options: ["β wird mit α größer, aber nicht proportional – die Kurve wird flacher.", "β ist direkt proportional zu α.", "β ist immer größer als α.", "β bleibt gleich."], correct: 0,
        hint: "Ist der Graph eine Gerade?", explain: "Der Graph steigt, wird aber immer flacher. Das ist keine direkte Proportionalität." }
    ],
    "Messunsicherheiten erkennen": [
      { type: "multi", q: "Beim Reibungsversuch schwanken die Messwerte. Welche Ursachen sind möglich?", options: ["Der Klotz wird nicht gleichmäßig gezogen", "Der Kraftmesser wird schräg gehalten", "Die Unterlage ist nicht überall gleich rau", "Reibung gibt es nur manchmal", "Holz ist zu schwer zum Messen"], correct: [0, 1, 2],
        hint: "Denk an dich, die Messgeräte und den Aufbau.", explain: "Ungleichmäßiges Ziehen, schräges Halten und die Unterlage verursachen Messunsicherheiten." },
      { type: "multi", q: "Beim Brechungsversuch passen die Winkel nicht genau zur Erwartung. Welche Ursachen sind möglich?", options: ["Die Winkel wurden ungenau abgelesen", "Das Lichtbündel ist zu breit", "Der Halbzylinder liegt nicht genau in der Mitte der Scheibe", "Licht wird an manchen Tagen anders gebrochen", "Glas ist immer ungenau"], correct: [0, 1, 2],
        hint: "Denk an dich, die Messgeräte und den Aufbau.", explain: "Ablesen, Bündelbreite und Lage des Halbzylinders verursachen Messunsicherheiten." }
    ],
    "Vergleichen (M3)": [
      { type: "match", q: "Vergleiche Masse und Gewichtskraft: Ordne jede Aussage zu.", categories: ["Masse", "Gewichtskraft"],
        items: ["Wird in Kilogramm angegeben.", "Wird mit dem Kraftmesser gemessen.", "Ist überall gleich groß.", "Ist auf dem Mond kleiner als auf der Erde."], answers: [0, 1, 0, 1],
        hint: "Die Masse ändert sich nicht, wenn man den Ort wechselt.", explain: "Masse (kg) ist überall gleich. Die Gewichtskraft (N) hängt vom Ort ab und wird mit dem Kraftmesser gemessen." },
      { type: "match", q: "Ordne jedes Beispiel der passenden Schaltung zu.", categories: ["Reihenschaltung", "Parallelschaltung"],
        items: ["Fällt eine Lampe aus, gehen alle anderen auch aus.", "Jedes Gerät kann einzeln ein- und ausgeschaltet werden.", "Steckdosen im Haushalt", "Einfache alte Lichterkette"], answers: [0, 1, 1, 0],
        hint: "In der Reihenschaltung gibt es nur einen Weg für den Strom.", explain: "Reihe: ein Stromweg, alles aus, wenn er unterbrochen ist. Parallel: jedes Gerät hat seinen eigenen Zweig." }
    ]
  },
  8: {
    "Sensor verbinden": [
      { type: "mc", q: "Was tust du nach der Messung mit dem Temperatursensor?", options: ["Ausschalten und abtrocknen", "Eingeschaltet in die Kiste legen", "Im Wasser liegen lassen", "Die Nummer abkratzen"], correct: 0,
        hint: "Der Akku und der Sensor sollen geschont werden.", explain: "Sensor ausschalten (Akku) und abtrocknen, damit er für die nächste Gruppe funktioniert." },
      { type: "mc", q: "SparkVue zeigt Temperaturen, die überhaupt nicht zu deinem Wasser passen. Woran kann das liegen?", options: ["Du bist mit dem Sensor eines anderen Tisches verbunden.", "Das Wasser ist kaputt.", "Numbers ist nicht geöffnet.", "Das iPad ist zu warm."], correct: 0,
        hint: "Jeder Sensor hat eine eigene Nummer.", explain: "Wählt man die falsche Sensornummer, misst man die Werte eines fremden Sensors." }
    ],
    "Sauber digital messen": [
      { type: "mc", q: "Der Stromsensor zeigt negative Werte an. Was ist die wahrscheinlichste Ursache?", options: ["Der Sensor ist falsch herum angeschlossen.", "Der Strom fließt rückwärts in der Zeit.", "Die Batterie ist leer.", "Der Sensor misst Spannung."], correct: 0,
        hint: "Bei Strom- und Spannungssensoren kommt es auf die Polung an.", explain: "Ist der Sensor verpolt, zeigt er negative Werte. Anschlüsse tauschen hilft." },
      { type: "mc", q: "Warum rührst du beim Erwärmen das Wasser ständig um?", options: ["Damit die Temperatur überall gleich ist und der Sensor einen passenden Wert misst", "Damit das Wasser schneller verdampft", "Damit der Sensor nicht nass wird", "Das ist nicht nötig"], correct: 0,
        hint: "Unten an der Platte ist das Wasser wärmer als oben.", explain: "Ohne Rühren entstehen warme und kalte Bereiche – der Sensor misst dann nur einen davon." }
    ],
    "Diagramm in Numbers": [
      { type: "mc", q: "Warum wählst du in Numbers ein Streudiagramm und kein Liniendiagramm?", options: ["Im Streudiagramm stehen die x-Werte an der richtigen Stelle, auch bei ungleichen Abständen.", "Streudiagramme sind bunter.", "Liniendiagramme gibt es in Numbers nicht.", "Das ist egal."], correct: 0,
        hint: "Im Liniendiagramm stehen die x-Werte gleichmäßig nebeneinander wie Beschriftungen.", explain: "Nur das Streudiagramm trägt beide Größen als Zahlen auf – Voraussetzung für eine sinnvolle Trendlinie." },
      { type: "mc", q: "Die Punkte im Q(m)-Diagramm liegen fast auf einer Geraden durch den Ursprung. Welche Trendlinie wählst du?", options: ["Linear", "Exponentiell", "Logarithmisch", "Gleitender Durchschnitt"], correct: 0,
        hint: "Gerade durch den Ursprung …", explain: "Für einen proportionalen Zusammenhang wählst du eine lineare Trendlinie." }
    ],
    "Kennlinien deuten": [
      { type: "mc", q: "Zwei Konstantandrähte A und B: Welcher hat den kleineren Widerstand?",
        chart: { x: { label: "U in V", min: 0, max: 6, step: 1 }, y: { label: "I in mA", min: 0, max: 300, step: 50 },
          series: [ { name: "A", pts: [[0,0],[2,100],[4,200],[6,300]], line: true, color: "#2b6cb0" }, { name: "B", pts: [[0,0],[2,40],[4,80],[6,120]], line: true, color: "#c05621" } ] },
        options: ["A – bei gleicher Spannung fließt mehr Strom", "B – die Gerade ist flacher", "Beide gleich", "Man kann es nicht sagen"], correct: 0,
        hint: "R = U : I. Vergleiche I bei 6 V.", explain: "Bei 6 V fließen durch A 300 mA (R = 20 Ω), durch B 120 mA (R = 50 Ω). A hat den kleineren Widerstand." },
      { type: "mc", q: "Bei einer Glühlampe misst du: 2 V → 0,15 A; 4 V → 0,22 A; 6 V → 0,27 A. Was folgt daraus?",
        table: { head: ["U in V", "2", "4", "6"], rows: [["I in A", "0,15", "0,22", "0,27"]] },
        options: ["Der Widerstand steigt (13 Ω, 18 Ω, 22 Ω) – kein Ohm’sches Bauelement.", "I ist proportional zu U.", "Der Widerstand sinkt.", "Der Widerstand ist konstant."], correct: 0,
        hint: "Berechne U : I für jede Messung.", explain: "U/I steigt mit der Spannung, weil der Glühdraht heißer wird." }
    ],
    "Analog oder digital?": [
      { type: "mc", q: "Wann ist ein Flüssigkeitsthermometer die bessere Wahl?", options: ["Wenn du schnell einen einzelnen Wert brauchst und kein iPad zur Hand ist", "Wenn du jede Sekunde einen Wert aufzeichnen willst", "Wenn du sofort ein Diagramm brauchst", "Nie"], correct: 0,
        hint: "Wofür braucht man keine Technik?", explain: "Für einen einzelnen Wert ist das Thermometer schnell und unkompliziert." },
      { type: "match", q: "Ordne jede Aussage zu.", categories: ["analoge Messung", "digitale Messung"],
        items: ["Messwerte müssen abgelesen und notiert werden.", "Messwerte werden automatisch mit der Zeit gespeichert.", "Funktioniert nicht, wenn der Akku leer ist.", "Schräges Draufschauen führt zu Ablesefehlern."], answers: [0, 1, 1, 0],
        hint: "Wo braucht man Strom, wo die eigenen Augen?", explain: "Analog liest man selbst ab (Ablesefehler möglich). Digital speichert automatisch, braucht aber Strom." }
    ]
  },
  9: {
    "Experimentelle Methode": [
      { type: "mc", q: "Hypothese: „Die Diode leitet nur in eine Richtung.“ Welche prüfbare Folgerung passt?", options: ["Wenn ich die Diode umpole, fließt (fast) kein Strom mehr.", "Die Diode ist aus Silizium.", "Dioden sind klein.", "Die Diode leuchtet immer."], correct: 0,
        hint: "Wenn …, dann müsste im Experiment …", explain: "Die Folgerung sagt ein konkretes Messergebnis voraus, das man prüfen kann." },
      { type: "mc", q: "Galilei ließ Kugeln unterschiedlicher Masse fallen. Welche Hypothese wollte er prüfen?", options: ["Die Fallzeit hängt nicht von der Masse ab.", "Schwere Körper fallen schneller.", "Kugeln fallen nicht.", "Die Fallzeit hängt von der Farbe ab."], correct: 0,
        hint: "Er widersprach der damals verbreiteten Meinung.", explain: "Galilei vermutete, dass alle Körper (ohne Luftwiderstand) gleich schnell fallen." }
    ],
    "Variablen kontrollieren": [
      { type: "mc", q: "Du willst prüfen, ob die Periodendauer eines Fadenpendels von der Masse abhängt. Was hältst du konstant?", options: ["Fadenlänge und Auslenkung", "Die Masse", "Die Periodendauer", "Nichts"], correct: 0,
        hint: "Nur die Masse darf sich ändern.", explain: "Fadenlänge und Auslenkung bleiben gleich, nur die Masse wird verändert." },
      { type: "mc", q: "Du willst prüfen, wie die Stromstärke einer Solarzelle von der Beleuchtungsstärke abhängt. Wie gehst du vor?", options: ["Abstand der Lampe verändern; Neigung der Zelle, Lampe und Last gleich lassen", "Lampe, Abstand und Neigung gleichzeitig ändern", "Nur einmal messen", "Die Solarzelle in den Schatten legen und fertig"], correct: 0,
        hint: "Eine Größe verändern, alle anderen konstant halten.", explain: "Nur die Beleuchtung wird verändert, alle anderen Einflussgrößen bleiben gleich." }
    ],
    "Formeln in Numbers": [
      { type: "mc", q: "Wie übernimmst du eine Formel in Numbers für alle Zeilen darunter?", options: ["Zelle mit der Formel auswählen und am gelben Punkt nach unten ziehen", "Die Formel in jede Zeile neu abtippen", "Die Tabelle ausdrucken", "Das geht nicht"], correct: 0,
        hint: "Numbers passt die Zellbezüge beim Ziehen automatisch an.", explain: "Beim Ziehen wird aus =B2/C2 automatisch =B3/C3, =B4/C4 …" },
      { type: "mc", q: "In B2 steht dein Messwert, in C2 der Literaturwert. Welche Formel berechnet die prozentuale Abweichung?", options: ["=ABS(C2−B2)/C2*100", "=B2/C2", "=C2−B2", "=B2*100"], correct: 0,
        hint: "|Literaturwert − Messwert| : Literaturwert · 100", explain: "ABS liefert den Betrag der Differenz, geteilt durch den Literaturwert, mal 100." }
    ],
    "Fehlerarten (M17)": [
      { type: "match", q: "Ordne die Fehler beim Messen der Diodenkennlinie ein.", categories: ["grob", "systematisch", "zufällig"],
        items: ["Der Messbereich wurde falsch abgelesen.", "Die Diode erwärmt sich bei großen Strömen und leitet dadurch besser.", "Die Anzeige schwankt leicht."], answers: [0, 1, 2],
        hint: "Wiederholen, immer gleiche Richtung, schwankend.", explain: "Falsch abgelesen → grob; Erwärmung wirkt immer gleich → systematisch; Schwanken → zufällig." },
      { type: "mc", q: "Wie verringerst du den Einfluss zufälliger Fehler?", options: ["Messung mehrmals wiederholen und den Mittelwert bilden", "Nur einmal ganz genau messen", "Ein anderes Thema wählen", "Den größten Wert nehmen"], correct: 0,
        hint: "Zufällige Fehler streuen in beide Richtungen.", explain: "Beim Mitteln gleichen sich zufällige Abweichungen nach oben und unten aus." }
    ],
    "Diagramme auswerten": [
      { type: "mc", q: "Das v(t)-Diagramm einer fallenden Kugel ist eine Gerade. Wie groß ist die Fallbeschleunigung?",
        chart: { x: { label: "t in s", min: 0, max: 0.5, step: 0.1 }, y: { label: "v in m/s", min: 0, max: 5, step: 1 }, series: [{ pts: [[0,0],[0.1,0.98],[0.2,1.96],[0.3,2.94],[0.4,3.92],[0.5,4.9]], line: true }] },
        options: ["Etwa 9,8 m/s²", "Etwa 4,9 m/s²", "Etwa 0,5 m/s²", "Etwa 98 m/s²"], correct: 0,
        hint: "Anstieg = Δv : Δt, z. B. von 0 s bis 0,5 s.", explain: "Δv : Δt = 4,9 m/s : 0,5 s = 9,8 m/s²." },
      { type: "mc", q: "Welche Trendlinie passt in Numbers am besten zur I(U)-Kennlinie einer Diode in Durchlassrichtung?", options: ["Exponentiell", "Linear", "Keine – Diodenkennlinien kann man nicht auswerten", "Logarithmisch"], correct: 0,
        hint: "Ab der Schwellspannung steigt I immer steiler an.", explain: "Die Stromstärke wächst nach der Schwellspannung sehr schnell – annähernd exponentiell." }
    ],
    "Halbleiterdiode": [
      { type: "mc", q: "Wovon hängt die Stromstärke einer Solarzelle vor allem ab?", options: ["Von der Beleuchtungsstärke", "Von der Farbe des Tisches", "Von der Länge der Kabel allein", "Von der Uhrzeit"], correct: 0,
        hint: "Eine Solarzelle wandelt Licht um.", explain: "Je mehr Licht auf die Zelle fällt, desto größer ist die Stromstärke." },
      { type: "mc", q: "Eine LED in deiner Schaltung leuchtet nicht. Was prüfst du zuerst?", options: ["Ob sie in Durchlassrichtung eingebaut ist", "Ob sie die richtige Farbe hat", "Ob das iPad geladen ist", "Ob der Tisch eben ist"], correct: 0,
        hint: "Eine LED ist eine Diode.", explain: "In Sperrrichtung fließt kein Strom, die LED bleibt dunkel." }
    ]
  },
  10: {
    "Materialpool": [
      { type: "multi", q: "Du willst die Wellenlänge von Schall bestimmen. Wähle alles aus, was du brauchst.", options: ["Frequenzgenerator mit Lautsprecher", "Mikrofon mit Messwerterfassung", "Maßband", "Thermometer", "Federkraftmesser", "Gitter"], correct: [0, 1, 2],
        hint: "Du erzeugst einen Ton bekannter Frequenz und misst Abstände.", explain: "Lautsprecher mit bekannter Frequenz, Mikrofon zum Finden der Maxima und ein Maßband für die Abstände." },
      { type: "multi", q: "Du prüfst das Hooke’sche Gesetz für ein Gummiband. Wähle alles aus, was du brauchst.", options: ["Gummiband", "Stativ", "Massestücke", "Maßband", "Laser", "Stromsensor"], correct: [0, 1, 2, 3],
        hint: "Wie bei der Feder in Klasse 7.", explain: "Gummiband am Stativ, Massestücke als Kraft, Maßband für die Verlängerung." }
    ],
    "Messstrategie": [
      { type: "mc", q: "Wie viele Pendellängen brauchst du für eine zuverlässige T²(l)-Auswertung?", options: ["Mindestens 5 Längen über einen großen Bereich, z. B. 0,2 m bis 1,2 m", "2 Längen, die dicht beieinander liegen", "1 Länge reicht", "So viele wie möglich, alle zwischen 0,50 m und 0,55 m"], correct: 0,
        hint: "Für eine Trendlinie braucht man viele, gut verteilte Punkte.", explain: "Viele Längen über einen großen Bereich machen den Anstieg zuverlässig." },
      { type: "mc", q: "Mit dem Beschleunigungssensor zeichnest du a(t) beim Federschwinger auf. Wie bestimmst du T am genauesten?", options: ["Zeit zwischen dem 1. und dem 11. Maximum messen und durch 10 teilen", "Zeit zwischen zwei benachbarten Maxima ablesen", "T schätzen", "Die größte Beschleunigung ablesen"], correct: 0,
        hint: "Wie beim Stoppen mehrerer Perioden.", explain: "Über viele Perioden verteilt sich die Ableseunsicherheit – T wird genauer." }
    ],
    "Linearisieren": [
      { type: "mc", q: "Warum linearisiert man Zusammenhänge?", options: ["Eine Gerade kann man leicht prüfen und aus ihrem Anstieg Größen bestimmen.", "Weil Kurven verboten sind.", "Damit das Diagramm kleiner wird.", "Um Messwerte zu verändern."], correct: 0,
        hint: "Was liefert der Anstieg einer Geraden?", explain: "Liegen die Punkte auf einer Geraden, ist der Zusammenhang bestätigt – und der Anstieg liefert z. B. g oder D." },
      { type: "mc", q: "Es gilt T ~ √l. Welches Diagramm ergibt ebenfalls eine Gerade durch den Ursprung?", options: ["T über √l", "T über l", "T² über √l", "√T über l"], correct: 0,
        hint: "T ist proportional zu …", explain: "T ist proportional zu √l – also liegt T über √l auf einer Geraden (ebenso T² über l)." }
    ],
    "Ergebnis angeben": [
      { type: "mc", q: "Du erhältst D = 24,73 N/m mit einer Unsicherheit von etwa 0,4 N/m. Welche Angabe ist richtig?", options: ["D = (24,7 ± 0,4) N/m", "D = 24,73 N/m ± 0,4", "D = (24,73 ± 0,4) N/m", "D ≈ 25"], correct: 0,
        hint: "Wert und Unsicherheit mit gleicher Genauigkeit und Einheit.", explain: "Die Unsicherheit bestimmt die letzte Stelle: Zehntel." },
      { type: "mc", q: "Was bedeutet g = (9,7 ± 0,2) m/s²?", options: ["Der wahre Wert liegt sehr wahrscheinlich zwischen 9,5 m/s² und 9,9 m/s².", "g ist genau 9,7 m/s².", "Die Messung ist um 0,2 % falsch.", "g liegt zwischen 9,7 und 9,9 m/s²."], correct: 0,
        hint: "± bedeutet nach oben UND nach unten.", explain: "Der Bereich reicht von 9,7 − 0,2 bis 9,7 + 0,2 m/s²." }
    ]
  },
  11: {
    "Parameter wählen": [
      { type: "mc", q: "Du erwartest beim Entladen τ ≈ 20 s. Welche Einstellung des Stromsensors ist sinnvoll?", options: ["10 Messwerte pro Sekunde über etwa 100 s", "1 Messwert pro Minute über 2 Minuten", "1000 Messwerte pro Sekunde über 1 s", "1 Messwert insgesamt"], correct: 0,
        hint: "Die Messung sollte mehrere τ lang dauern und genug Punkte liefern.", explain: "Etwa 5τ Messdauer zeigt den ganzen Abfall, 10 Werte pro Sekunde reichen für eine gute Regression." },
      { type: "mc", q: "Was tust du mit dem Teslameter, bevor du das Spulenfeld misst?", options: ["Nullabgleich ohne Strom durch die Spule", "Die Sonde an einen Magneten halten", "Den größten Messbereich wählen und nie verändern", "Nichts"], correct: 0,
        hint: "Auch ohne Spulenstrom gibt es Magnetfelder im Raum.", explain: "Der Nullabgleich zieht Erdfeld und Störfelder ab – sonst misst man systematisch falsch." }
    ],
    "Regression wählen": [
      { type: "mc", q: "Welche Regression passt zu B in Abhängigkeit von der Windungsdichte N/l bei konstantem Strom?",
        chart: { x: { label: "N/l in 1/m", min: 0, max: 1600, step: 400 }, y: { label: "B in mT", min: 0, max: 5, step: 1 }, series: [{ pts: [[400,1.0],[800,2.0],[1200,3.05],[1600,4.0]] }] },
        options: ["Linear (Gerade durch den Ursprung)", "Exponentiell", "Polynomisch, Ordnung 2", "Logarithmisch"], correct: 0,
        hint: "B = µ₀·(N/l)·I", explain: "Bei festem I ist B proportional zu N/l – lineare Regression." },
      { type: "mc", q: "Die Exponentialregression liefert y = 5,2 · e^(−0,05·x). Was gibt 5,2 an?", options: ["Den Anfangswert bei x = 0", "Die Zeitkonstante", "Den Wert nach unendlich langer Zeit", "Die Steigung"], correct: 0,
        hint: "Setze x = 0 ein.", explain: "Bei x = 0 ist e⁰ = 1, also y = 5,2 – der Anfangswert." }
    ],
    "Unsicherheiten klassifizieren": [
      { type: "match", q: "Ordne jede Messunsicherheit beim Entladeversuch ein.", categories: ["systematisch", "zufällig"],
        items: ["Der Widerstand hat ±5 % Toleranz.", "Der Startzeitpunkt der Messung ist ungenau.", "Der Stromsensor hat einen Innenwiderstand.", "Das Messsignal rauscht."], answers: [0, 1, 0, 1],
        hint: "Wirkt es immer in dieselbe Richtung?", explain: "Toleranz und Innenwiderstand wirken immer gleich (systematisch); Startzeit und Rauschen streuen (zufällig)." },
      { type: "mc", q: "Welcher Einfluss beim Messen des Spulenfeldes ist systematisch?", options: ["Das Erdmagnetfeld wurde nicht abgeglichen.", "Die Anzeige schwankt leicht.", "Die Sonde zittert in der Hand.", "Man liest einmal etwas zu früh ab."], correct: 0,
        hint: "Systematisch = immer in die gleiche Richtung.", explain: "Das Erdfeld verschiebt alle Messwerte gleich – ein systematischer Einfluss." }
    ],
    "Einfluss beurteilen": [
      { type: "mc", q: "Die Hall-Sonde steckt nicht in der Mitte, sondern am Ende der Spule. Wie wirkt sich das aus?", options: ["B wird zu klein gemessen, weil das Feld an den Enden schwächer ist.", "B wird zu groß gemessen.", "Das hat keinen Einfluss.", "B schwankt zufällig."], correct: 0,
        hint: "An den Spulenenden ist das Feld nur etwa halb so stark.", explain: "Am Rand ist das Feld schwächer – µ₀ würde systematisch zu klein bestimmt." },
      { type: "mc", q: "Der Elektrolytkondensator hat einen Leckstrom. Wie wirkt sich das auf das gemessene τ aus?", options: ["Der Kondensator entlädt sich zusätzlich – τ wird zu klein gemessen.", "τ wird zu groß gemessen.", "Kein Einfluss.", "τ schwankt zufällig."], correct: 0,
        hint: "Die Ladung fließt auf zwei Wegen ab.", explain: "Ein zusätzlicher Entladeweg beschleunigt das Entladen – τ erscheint kleiner." }
    ]
  },
  12: {
    "Zwei Verfahren": [
      { type: "multi", q: "Welche Verfahren bestimmen die Schallgeschwindigkeit unabhängig voneinander?", options: ["Laufzeit über eine bekannte Strecke messen", "Wellenlänge und Frequenz messen (c = λ·f)", "Dieselbe Laufzeitmessung wiederholen", "Im Tafelwerk nachschlagen"], correct: [0, 1],
        hint: "Unabhängig heißt: andere Messgrößen, andere Gleichung.", explain: "Laufzeit und Wellenlänge/Frequenz sind zwei verschiedene Wege zu c." },
      { type: "multi", q: "Welche Verfahren bestimmen einen Widerstand R unabhängig voneinander?", options: ["U und I messen (R = U/I)", "Entladezeit eines Kondensators bekannter Kapazität messen (τ = R·C)", "Dieselbe U-I-Messung zweimal machen", "Die Farbringe schätzen"], correct: [0, 1],
        hint: "Unabhängig heißt: andere Messgrößen, andere Gleichung.", explain: "Ohm’sches Gesetz und Entladekurve nutzen verschiedene Messungen." }
    ],
    "Verfahren vergleichen": [
      { type: "mc", q: "Schallgeschwindigkeit: Verfahren A (338 ± 5) m/s, Verfahren B (352 ± 4) m/s, Literaturwert 343 m/s. Welche Beurteilung ist richtig?", options: ["A stimmt im Rahmen der Unsicherheit überein, B nicht – bei B ist ein systematischer Fehler zu vermuten.", "Beide stimmen überein.", "B ist genauer, weil die Unsicherheit kleiner ist, also richtig.", "Beide sind unbrauchbar."], correct: 0,
        hint: "Liegt 343 in 333–343 bzw. 348–356?", explain: "343 m/s liegt im Bereich von A, aber nicht von B. Eine kleine Unsicherheit schützt nicht vor systematischen Fehlern." },
      { type: "mc", q: "Zwei Verfahren liefern D = (24,7 ± 0,4) N/m und D = (24,9 ± 0,3) N/m. Was folgt daraus?", options: ["Die Ergebnisse stimmen überein; das Ergebnis ist gut abgesichert.", "Die Ergebnisse widersprechen sich.", "Eines der Verfahren ist falsch.", "Man muss eine dritte Messung machen, sonst gilt nichts."], correct: 0,
        hint: "Überlappen sich die Bereiche?", explain: "24,3–25,1 und 24,6–25,2 überlappen – zwei unabhängige Wege bestätigen das Ergebnis." }
    ],
    "Verbesserungsvorschläge": [
      { type: "multi", q: "Beim freien Fall ist g systematisch zu klein. Welche Verbesserungen sind konkret und sinnvoll?", options: ["Lichtschranken statt Stoppuhr", "Eine kompaktere, schwerere Kugel (weniger Luftwiderstand)", "Fallhöhe genau ab Unterkante der Kugel messen", "Schneller arbeiten", "Die Kugel werfen statt fallen lassen"], correct: [0, 1, 2],
        hint: "Was verursacht den systematischen Fehler?", explain: "Reaktionszeit, Luftwiderstand und falsche Höhenmessung sind typische systematische Ursachen." },
      { type: "mc", q: "Beim Federschwinger schwanken die gestoppten Periodendauern stark. Welcher Vorschlag ist am besten?", options: ["Über 10 Perioden stoppen oder einen Beschleunigungssensor nutzen", "Sorgfältiger arbeiten", "Eine andere Feder nehmen", "Weniger Messungen machen"], correct: 0,
        hint: "Wie verringert man den Einfluss der Reaktionszeit?", explain: "Viele Perioden oder ein Sensor verringern die Unsicherheit durch die Reaktionszeit." }
    ],
    "Versuchsbericht": [
      { type: "mc", q: "In welchem Teil des Berichts steht die Herleitung der Gleichung, die du zur Auswertung nutzt?", options: ["Physikalische Grundlagen", "Messwerte", "Unsicherheitsbetrachtung", "Fazit"], correct: 0,
        hint: "Vor der Messung wird erklärt, worauf sie beruht.", explain: "Theorie und Herleitung gehören in die physikalischen Grundlagen." },
      { type: "mc", q: "Wie formulierst du das Ergebnis im Bericht am besten?", options: ["Mit Wert, Unsicherheit, Einheit und Vergleich mit dem Erwartungswert", "Nur mit dem Wert", "Mit dem Wert und dem Satz „hat gut geklappt“", "Mit allen Nachkommastellen des Taschenrechners"], correct: 0,
        hint: "Ein Leser soll das Ergebnis einordnen können.", explain: "Ein vollständiges Ergebnis nennt Wert ± Unsicherheit mit Einheit und ordnet es ein." }
    ]
  }
};
LEVELS.forEach(l => {
  const v = VARIANTEN[l.id]; if (!v) return;
  Object.keys(v).forEach(title => {
    const item = l.tasks.find(t => t.title === title);
    if (!item){ console.warn("Varianten ohne Station:", l.id, title); return; }
    item.variants.push(...v[title]);
  });
});
