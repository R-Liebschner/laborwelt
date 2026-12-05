// ================= SPIELINHALTE =================
// Aufgabentypen: mc, multi, order, cloze, num, match
// Optional bei jeder Aufgabe: chart (Diagramm), table (Tabelle)

const LEHRKRAFT_HASH = 2606792981; // Prüfsumme des Lehrkraft-Codes (Code selbst steht nicht in der Datei)
const CODE_SALT = "laborwelt-gy-pieschen";

const LEVELS = [];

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
