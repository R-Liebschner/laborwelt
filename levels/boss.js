// ================= FRAGENPOOL FÜR DEN ENDGEGNER =================
// Eigene Fragen je Level, die an den Stationen nicht vorkommen. Gleiche Kompetenzen, andere Situationen.
// Jede Frage kommt erst wieder, wenn alle anderen gestellt wurden.
// Diese Datei wird nach ui.js geladen und ersetzt dort bossQuestion().
const BOSS = {
  6: [
    { type: "mc", title: "Die drei Schritte", q: "Lena hat ihre Messwerte in eine Tabelle geschrieben und daraus ein Diagramm gezeichnet. Zu welchem Schritt des Experimentierens gehört das?",
      options: ["Auswertung", "Vorbereitung", "Durchführung", "Hypothese"], correct: 0, hint: "Was macht man, nachdem gemessen wurde?", explain: "Tabelle und Diagramm aus fertigen Messwerten gehören zur Auswertung." },
    { type: "mc", title: "Messzylinder ablesen", q: "Wasser bildet im Messzylinder eine nach unten gewölbte Oberfläche. Wo liest du das Volumen richtig ab?",
      options: ["Am tiefsten Punkt der Wölbung, mit den Augen auf gleicher Höhe", "Am höchsten Punkt am Glasrand", "Von schräg oben, damit man mehr sieht", "Irgendwo dazwischen – das ist egal"], correct: 0,
      hint: "Augenhöhe und die Mitte der Wölbung.", explain: "Man liest am tiefsten Punkt der Wölbung ab und schaut dabei waagerecht auf die Skala." },
    { type: "mc", title: "Material auswählen", q: "Du willst herausfinden, wie lange ein Eiswürfel auf dem Tisch zum Schmelzen braucht. Welches Messgerät brauchst du unbedingt?",
      options: ["Stoppuhr", "Federkraftmesser", "Lineal", "Strommesser"], correct: 0, hint: "Was willst du messen?", explain: "Gefragt ist eine Zeit – dafür brauchst du eine Stoppuhr." },
    { type: "mc", title: "Beobachten", q: "Welcher Satz ist eine reine Beobachtung (ohne Erklärung)?",
      options: ["An der Außenseite des kalten Glases bilden sich Wassertropfen.", "Das Glas ist undicht, deshalb kommt Wasser heraus.", "Die Luft enthält Wasserdampf, der am Glas kondensiert.", "Das Glas schwitzt, weil es kalt ist."], correct: 0,
      hint: "Eine Beobachtung beschreibt nur, was man sieht – ohne „weil“.", explain: "Beobachten heißt beschreiben, was man wahrnimmt. Die Erklärung gehört erst in die Auswertung." },
    { type: "mc", title: "Sicher experimentieren", q: "Nach dem Versuch ist die Kochplatte ausgeschaltet, aber noch heiß. Was machst du?",
      options: ["Ich lasse sie abkühlen und räume sie erst dann weg.", "Ich kühle sie mit kaltem Wasser ab.", "Ich trage sie gleich zurück ins Regal.", "Ich lege ein Heft darauf, damit niemand sie anfasst."], correct: 0,
      hint: "Heiße Geräte brauchen Zeit.", explain: "Heiße Geräte lässt man an ihrem Platz abkühlen. Wasser darauf oder Papier darauf ist gefährlich." },
    { title: "Mittelwert", gen: () => {
      const m = Z.int(150, 190), v = Z.three(m, Z.int(1, 3)).concat([m + 1]), s = v.reduce((x, y) => x + y, 0), X = s / 4;
      return { type: "num", title: "Mittelwert", q: `Vier Kinder messen die Länge eines Tisches: ${v.map(x => x + " cm").join("; ")}. Berechne den Mittelwert.`,
        answer: X, tol: 0.06, unit: "cm", hint: "Alle Werte addieren, dann durch die Anzahl teilen.", explain: `Der Mittelwert ist ${Z.n(X)} cm.`,
        steps: [`Summe: ${v.join(" + ")} = ${s} cm`, `Mittelwert: ${s} cm : 4 = ${Z.n(X)} cm`] }; } },
    { title: "Temperaturverlauf", gen: () => {
      const a = Z.int(70, 85), r = Z.pick([2, 3, 4]), b = a - 5 * r;
      return { type: "num", title: "Temperaturverlauf", q: `Ein Tee hat am Anfang ${a} °C. Nach 5 Minuten zeigt das Thermometer ${b} °C. Um wie viel °C hat sich der Tee im Mittel pro Minute abgekühlt?`,
        answer: r, tol: 0.06, unit: "°C pro min", hint: "Temperaturunterschied durch die Zeit teilen.", explain: `Der Tee kühlt im Mittel um ${r} °C pro Minute ab.`,
        steps: [`Unterschied: ${a} °C − ${b} °C = ${a - b} °C`, `Pro Minute: ${a - b} °C : 5 = ${r} °C`] }; } },
    { type: "mc", title: "Hypothese prüfen", q: "Tom vermutet: „In einem dunklen Becher wird Wasser in der Sonne schneller warm als in einem hellen.“ Welches Experiment prüft das fair?",
      options: ["Zwei gleiche Becher, einer dunkel, einer hell, gleich viel Wasser, gleich lange nebeneinander in die Sonne", "Der dunkle Becher in die Sonne, der helle in den Schatten", "Im dunklen Becher wenig Wasser, im hellen viel Wasser", "Nur den dunklen Becher messen und schauen, ob er warm wird"], correct: 0,
      hint: "Nur eine Sache darf sich unterscheiden.", explain: "Fair ist der Vergleich nur, wenn sich die Becher allein in der Farbe unterscheiden." }
  ],
  7: [
    { type: "mc", title: "Strommesser schalten", q: "Wie wird ein Strommesser in einen Stromkreis geschaltet?",
      options: ["In Reihe zum Bauteil", "Parallel zum Bauteil", "Direkt an die Pole der Batterie, ohne Bauteil", "Egal, Hauptsache er ist angeschlossen"], correct: 0,
      hint: "Der Strom muss durch das Messgerät fließen.", explain: "Der Strom soll durch den Strommesser fließen – deshalb wird er in Reihe geschaltet." },
    { type: "mc", title: "Spannungsmesser schalten", q: "Wie wird ein Spannungsmesser geschaltet, um die Spannung an einer Lampe zu messen?",
      options: ["Parallel zur Lampe", "In Reihe zur Lampe", "Statt der Lampe", "Nur an einen Anschluss der Lampe"], correct: 0,
      hint: "Die Spannung liegt zwischen zwei Punkten an.", explain: "Die Spannung wird zwischen den beiden Anschlüssen der Lampe gemessen – also parallel." },
    { title: "Quotient berechnen", gen: () => {
      const t = Z.pick([2, 4, 5]), v = Z.pick([0.4, 0.5, 0.6, 0.8]), s = Z.r(v * t, 1);
      return { type: "num", title: "Quotient berechnen", q: `Ein Spielzeugauto fährt in ${t} s eine Strecke von ${Z.n(s)} m. Berechne den Quotienten s : t.`,
        answer: v, tol: 0.011, unit: "m/s", hint: "Strecke durch Zeit.", explain: `s : t = ${Z.n(v)} m/s.`, steps: [`s : t = ${Z.n(s)} m : ${t} s = ${Z.n(v)} m/s`] }; } },
    { type: "mc", title: "Proportionalität erkennen", q: "Woran erkennst du in einer Messreihe, dass zwei Größen zueinander proportional sind?",
      options: ["Der Quotient der beiden Größen ist (fast) immer gleich.", "Beide Größen werden größer.", "Die Differenz der Größen ist immer gleich.", "Das Diagramm ist eine Gerade, die nicht durch den Ursprung geht."], correct: 0,
      hint: "Denk an die Quotientengleichheit.", explain: "Proportional heißt: Der Quotient ist konstant, im Diagramm eine Gerade durch den Ursprung." },
    { type: "mc", title: "Tabelle anlegen", q: "Du untersuchst, wie die Verlängerung eines Gummibandes von der angehängten Kraft abhängt. Welche Größe gehört in die erste Zeile der Tabelle?",
      options: ["Die Kraft F, denn sie stellst du ein.", "Die Verlängerung Δl, denn sie misst du.", "Die Länge des Tisches.", "Die Uhrzeit."], correct: 0,
      hint: "Zuerst steht die Größe, die du selbst veränderst.", explain: "Zuerst kommt die Größe, die man einstellt (unabhängige Größe), danach die gemessene Größe." },
    { type: "mc", title: "Hypothese formulieren", q: "Welche Hypothese ist so formuliert, dass man sie mit einem Experiment prüfen kann?",
      options: ["Je größer die Spannung an einem Draht ist, desto größer ist die Stromstärke.", "Strom ist interessant.", "Drähte mögen hohe Spannungen.", "Vielleicht passiert irgendetwas mit dem Strom."], correct: 0,
      hint: "Je … desto … mit messbaren Größen.", explain: "Eine prüfbare Hypothese nennt messbare Größen und einen Zusammenhang, zum Beispiel „Je …, desto …“." },
    { type: "mc", title: "Ausreißer erkennen", q: "Bei vier Messungen derselben Länge ergaben sich: 2,4 cm; 2,5 cm; 3,9 cm; 2,4 cm. Welcher Wert ist vermutlich ein grober Fehler?",
      options: ["3,9 cm", "2,5 cm", "2,4 cm", "Keiner, alle sind gleich gut"], correct: 0,
      hint: "Welcher Wert passt gar nicht zu den anderen?", explain: "3,9 cm weicht viel zu stark ab – vermutlich ein Versehen. Man lässt den Wert weg und misst noch einmal." },
    { title: "Quotienten vergleichen", gen: () => {
      const R = Z.pick([10, 20, 25, 40]), U1 = Z.pick([2, 3, 4]), U2 = U1 * 2, I1 = Z.r(U1 / R, 3), I2 = Z.r(U2 / R, 3);
      return { type: "num", title: "Quotienten vergleichen", q: `An einem Draht misst du: bei ${U1} V fließen ${Z.n(I1)} A, bei ${U2} V fließen ${Z.n(I2)} A. Berechne den Quotienten U : I. (Er ist bei beiden Messungen gleich.)`,
        answer: R, tol: 0.1, unit: "V/A", hint: "Spannung durch Stromstärke.", explain: `U : I = ${R} V/A bei beiden Messungen – U und I sind proportional.`,
        steps: [`${U1} V : ${Z.n(I1)} A = ${R} V/A`, `${U2} V : ${Z.n(I2)} A = ${R} V/A`] }; } }
  ],
  8: [
    { type: "mc", title: "Messrate wählen", q: "Du willst mit einem Sensor messen, wie sich die Geschwindigkeit eines fallenden Balls in einer halben Sekunde ändert. Welche Messrate ist sinnvoll?",
      options: ["100 Messwerte pro Sekunde", "1 Messwert pro Sekunde", "1 Messwert pro Minute", "Die Messrate spielt keine Rolle."], correct: 0,
      hint: "In einer halben Sekunde brauchst du viele Werte.", explain: "Bei schnellen Vorgängen braucht man eine hohe Messrate, sonst hat man kaum Messwerte." },
    { type: "mc", title: "Auflösung", q: "Ein Stromsensor zeigt 0,236 A an. Wie groß ist der kleinste Schritt, den diese Anzeige darstellen kann?",
      options: ["0,001 A", "0,01 A", "0,1 A", "1 A"], correct: 0, hint: "Schau auf die letzte Stelle.", explain: "Die letzte Stelle steht für Tausendstel – die Auflösung ist 0,001 A." },
    { type: "mc", title: "Trendlinie deuten", q: "Für eine Fahrt zeigt Numbers die Trendlinie s = 2,5 · t (s in m, t in s). Was bedeutet die Zahl 2,5?",
      options: ["Das Fahrzeug legt pro Sekunde 2,5 m zurück.", "Das Fahrzeug fährt 2,5 s lang.", "Die Strecke beträgt immer 2,5 m.", "Es wurden 2,5 Messwerte aufgenommen."], correct: 0,
      hint: "Der Faktor vor t ist der Anstieg.", explain: "Der Anstieg 2,5 m/s gibt an, wie viele Meter pro Sekunde zurückgelegt werden – die Geschwindigkeit." },
    { title: "Vorhersage", gen: () => {
      const a = Z.pick([1.5, 2.5, 3.2, 4.5]), x = Z.pick([6, 8, 12, 15]), y = Z.r(a * x, 1);
      return { type: "num", title: "Vorhersage", q: `Die Trendlinie einer Messreihe lautet U = ${Z.n(a)} · I (U in V, I in A). Welche Spannung erwartest du bei I = ${x} A?`,
        answer: y, tol: 0.06, unit: "V", hint: "Setze den Wert in die Gleichung ein.", explain: `U = ${Z.n(a)} · ${x} = ${Z.n(y)} V.`, steps: [`U = ${Z.n(a)} V/A · ${x} A = ${Z.n(y)} V`] }; } },
    { type: "mc", title: "Kennlinie deuten", q: "Die U-I-Kennlinie einer Glühlampe ist keine Gerade, sondern wird immer flacher. Warum?",
      options: ["Der Glühdraht wird heißer, dadurch steigt sein Widerstand.", "Die Lampe verbraucht den Strom.", "Der Sensor ist kaputt.", "Bei hoher Spannung fließt gar kein Strom mehr."], correct: 0,
      hint: "Was passiert mit dem Draht, wenn mehr Strom fließt?", explain: "Mit der Temperatur steigt der Widerstand des Glühdrahtes – die Stromstärke wächst deshalb immer langsamer." },
    { type: "mc", title: "Diagrammtyp", q: "Welchen Diagrammtyp wählst du in Numbers für eine Messreihe (zum Beispiel Stromstärke über Spannung)?",
      options: ["Punktdiagramm (x-y-Diagramm)", "Kreisdiagramm", "Balkendiagramm mit Kategorien", "Gar kein Diagramm, nur die Tabelle"], correct: 0,
      hint: "Beide Achsen tragen Messgrößen.", explain: "Für Messreihen mit zwei Größen nimmt man ein Punktdiagramm – dann lässt sich auch eine Trendlinie einfügen." },
    { type: "mc", title: "Analog oder digital?", q: "Was ist ein Vorteil der digitalen Messwerterfassung gegenüber dem Ablesen per Hand?",
      options: ["Viele Messwerte werden schnell und automatisch gespeichert.", "Digitale Werte sind immer fehlerfrei.", "Man muss nicht mehr nachdenken.", "Man braucht keine Einheiten mehr."], correct: 0,
      hint: "Denk an Tempo und Menge.", explain: "Sensoren nehmen schnell viele Werte auf und speichern sie. Fehlerfrei sind sie aber nicht." },
    { type: "mc", title: "Sensor vorbereiten", q: "Ein Kraftsensor zeigt ohne angehängte Masse 0,12 N an. Was tust du vor der Messung?",
      options: ["Den Sensor auf null setzen (tarieren).", "Die 0,12 N später zu jedem Wert addieren.", "Nichts, das ist normal.", "Eine schwerere Masse nehmen."], correct: 0,
      hint: "Ohne Last soll null angezeigt werden.", explain: "Ohne Last muss der Sensor null anzeigen. Sonst sind alle Werte um 0,12 N verschoben – ein systematischer Fehler." }
  ],
  9: [
    { type: "mc", title: "Variablen kontrollieren", q: "Du untersuchst, ob der Widerstand eines Drahtes von seiner Länge abhängt. Welche Größen musst du dabei konstant halten?",
      options: ["Material, Querschnitt und Temperatur des Drahtes", "Die Länge des Drahtes", "Nur die Farbe der Kabel", "Gar keine"], correct: 0,
      hint: "Nur die Länge darf sich ändern.", explain: "Man verändert nur die Länge. Material, Querschnitt und Temperatur bleiben gleich, sonst weiß man nicht, wovon die Änderung kommt." },
    { type: "mc", title: "Formel in Numbers", q: "In Spalte B steht die Spannung U, in Spalte C die Stromstärke I. Welche Formel berechnet in D2 den Widerstand R?",
      options: ["=B2/C2", "=C2/B2", "=B2*C2", "=B2-C2"], correct: 0, hint: "R = U : I", explain: "R = U : I – in Numbers also =B2/C2." },
    { title: "Abweichung in %", gen: () => {
      const v = Z.pick([328, 331, 335, 338, 347, 350, 354]), d = Z.r(Math.abs(v - 343) / 343 * 100, 1);
      return { type: "num", title: "Abweichung in %", q: `Eine Gruppe bestimmt die Schallgeschwindigkeit in Luft zu ${v} m/s. Der Tabellenwert ist 343 m/s. Berechne die relative Abweichung (eine Nachkommastelle).`,
        answer: d, tol: 0.15, unit: "%", hint: "|Messwert − Tabellenwert| : Tabellenwert · 100 %", explain: `Die relative Abweichung beträgt etwa ${Z.n(d, 1)} %.`,
        steps: [`|${v} − 343| = ${Math.abs(v - 343)} m/s`, `${Math.abs(v - 343)} : 343 · 100 % ≈ ${Z.n(d, 1)} %`] }; } },
    { type: "mc", title: "Fehlerart", q: "Eine Waage zeigt schon ohne Gegenstand 2 g an. Welche Fehlerart entsteht, wenn man damit misst?",
      options: ["Ein systematischer Fehler", "Ein zufälliger Fehler", "Ein grober Fehler", "Gar kein Fehler"], correct: 0,
      hint: "Alle Werte sind gleich verschoben.", explain: "Jeder Wert ist um 2 g zu groß – immer in dieselbe Richtung: ein systematischer Fehler." },
    { type: "mc", title: "Fehlerart", q: "Beim Stoppen einer Laufzeit drückt man die Uhr mal etwas zu früh, mal etwas zu spät. Welche Fehlerart ist das?",
      options: ["Ein zufälliger Fehler", "Ein systematischer Fehler", "Ein grober Fehler", "Ein Gerätefehler"], correct: 0,
      hint: "Mal so, mal so.", explain: "Die Abweichungen streuen in beide Richtungen – ein zufälliger Fehler, der sich durch Mitteln verkleinern lässt." },
    { type: "mc", title: "Prüfbare Folgerung", q: "Hypothese: „Die Fallzeit hängt nicht von der Masse ab.“ Welche Folgerung kannst du im Experiment prüfen (ohne Luftwiderstand)?",
      options: ["Eine schwere und eine leichte Stahlkugel brauchen für dieselbe Höhe gleich lange.", "Die schwere Kugel fällt doppelt so schnell.", "Kugeln fallen gar nicht.", "Die Fallzeit hängt nur von der Farbe ab."], correct: 0,
      hint: "Was müsste passieren, wenn die Hypothese stimmt?", explain: "Wenn die Hypothese stimmt, müssen beide Kugeln aus gleicher Höhe gleich lange fallen – das kann man messen." },
    { type: "mc", title: "Halbleiterdiode", q: "Eine Siliziumdiode ist in Durchlassrichtung geschaltet. Ab etwa welcher Spannung fließt ein merklicher Strom?",
      options: ["Ab etwa 0,7 V", "Schon ab 0 V", "Erst ab etwa 7 V", "Nie"], correct: 0,
      hint: "Die Schwellenspannung von Silizium.", explain: "Unterhalb der Schwellenspannung von etwa 0,7 V fließt kaum Strom, danach steigt er steil an." },
    { title: "Schallgeschwindigkeit", gen: () => {
      const d = Z.pick([68, 85, 102, 170]), v = Z.pick([340, 343]), t = Z.r(2 * d / v, 3), X = Z.r(2 * d / t, 0);
      return { type: "num", title: "Schallgeschwindigkeit", q: `Du klatschst ${d} m vor einer Wand. Das Echo kommt nach ${Z.n(t)} s zurück. Berechne die Schallgeschwindigkeit (ganze Zahl).`,
        answer: X, tol: 1.1, unit: "m/s", hint: "Der Schall läuft hin und zurück.", explain: `v ≈ ${X} m/s.`, steps: [`Weg: 2 · ${d} m = ${2 * d} m`, `v = ${2 * d} m : ${Z.n(t)} s ≈ ${X} m/s`] }; } }
  ],
  10: [
    { type: "mc", title: "Linearisieren", q: "Beim Fadenpendel gilt T = 2π · √(l : g). Welche Auftragung ergibt eine Gerade durch den Ursprung?",
      options: ["T² über l", "T über l", "T über l²", "√T über l"], correct: 0,
      hint: "Quadriere die Gleichung.", explain: "Quadrieren ergibt T² = (4π² : g) · l – also ist T² proportional zu l." },
    { title: "g aus dem Anstieg", gen: () => {
      const m = Z.pick([4.00, 4.05, 4.10, 3.95]), g = Z.r(PI4 / m, 2);
      return { type: "num", title: "g aus dem Anstieg", q: `Die Trendlinie im T²-l-Diagramm hat den Anstieg ${Z.n(m, 2)} s²/m. Berechne g = 4π² : Anstieg (zwei Nachkommastellen, 4π² ≈ 39,48).`,
        answer: g, tol: 0.02, unit: "m/s²", hint: "39,48 durch den Anstieg.", explain: `g ≈ ${Z.n(g)} m/s².`, steps: [`g = 39,48 : ${Z.n(m, 2)} s²/m ≈ ${Z.n(g)} m/s²`] }; } },
    { type: "mc", title: "Ergebnis angeben", q: "Welche Angabe eines Messergebnisses ist sinnvoll?",
      options: ["g = (9,8 ± 0,2) m/s²", "g = 9,8143 m/s² ± 0,2", "g = 9,8 ± 0,2", "g = (9,81437 ± 0,2) m/s²"], correct: 0,
      hint: "Einheit, Unsicherheit und passende Stellenzahl.", explain: "Messwert und Unsicherheit haben dieselbe letzte Stelle und eine gemeinsame Einheit." },
    { title: "Unsicherheit einer Periode", gen: () => {
      const n = Z.pick([10, 20, 25]), dt = Z.pick([0.2, 0.3]), X = Z.r(dt / n, 3);
      return { type: "num", title: "Unsicherheit einer Periode", q: `Du stoppst ${n} Perioden. Die Unsicherheit der Zeitmessung beträgt ${Z.n(dt)} s. Wie groß ist die Unsicherheit einer einzelnen Periode?`,
        answer: X, tol: 0.0006, unit: "s", hint: "Die Unsicherheit verteilt sich auf alle Perioden.", explain: `ΔT = ${Z.n(dt)} s : ${n} = ${Z.n(X)} s.`, steps: [`ΔT = ${Z.n(dt)} s : ${n} = ${Z.n(X)} s`] }; } },
    { type: "mc", title: "Messstrategie", q: "Warum misst man beim Pendel die Zeit für 10 oder 20 Schwingungen statt für eine?",
      options: ["Die Reaktionszeit fällt dann im Verhältnis zur gemessenen Zeit kaum ins Gewicht.", "Damit das Pendel warm wird.", "Weil eine Schwingung nicht messbar ist.", "Damit sich systematische Fehler aufheben."], correct: 0,
      hint: "Der Fehler beim Starten und Stoppen bleibt gleich groß.", explain: "Die Reaktionszeit ist bei einer und bei 20 Schwingungen etwa gleich – bei 20 ist ihr Anteil viel kleiner." },
    { title: "Wellenlänge am Gitter", gen: () => {
      const N = Z.pick([300, 500, 600]), b = 1000 / N, l0 = Z.pick([532, 650]), a = Math.round(100 * Math.tan(Math.asin(l0 / 1000 / b)));
      const w = Math.sqrt(1 + (a / 100) ** 2), lam = Z.r(b * (a / 100) / w * 1000, 0);
      return { type: "num", title: "Wellenlänge am Gitter", q: `Ein Gitter hat ${N} Linien pro mm (Gitterkonstante b = ${Z.n(Z.r(b, 2))} µm). Auf einem Schirm im Abstand e = 1,00 m liegt das 1. Maximum a = ${a} cm neben der Mitte. Berechne λ = b · a : √(a² + e²) in nm (ganze Zahl).`,
        answer: lam, tol: 3, unit: "nm", hint: "Erst √(a² + e²) mit a und e in Metern, dann b · a durch diesen Wert. 1 µm = 1000 nm.", explain: `λ ≈ ${lam} nm.`,
        steps: [`√(${Z.n(a / 100)}² + 1²) m ≈ ${Z.n(Z.r(w, 4))} m`, `λ = ${Z.n(Z.r(b, 2))} µm · ${Z.n(a / 100)} m : ${Z.n(Z.r(w, 4))} m ≈ ${Z.n(Z.r(lam / 1000, 3))} µm ≈ ${lam} nm`] }; } },
    { type: "mc", title: "Materialpool", q: "Du willst die Federkonstante einer Feder dynamisch (über Schwingungen) bestimmen. Was brauchst du dafür NICHT?",
      options: ["Ein Thermometer", "Massestücke", "Eine Stoppuhr", "Ein Stativ"], correct: 0,
      hint: "Welche Größe kommt in T = 2π · √(m : D) nicht vor?", explain: "Gebraucht werden Masse und Periodendauer. Eine Temperatur kommt nicht vor." },
    { title: "Spannweite", gen: () => {
      const m = Z.pick([1.50, 1.62, 1.75]), d = [Z.int(1, 4), -Z.int(1, 4), Z.int(0, 3), -Z.int(0, 3)].map(x => Z.r(m + x / 100, 2)), u = Z.r((Math.max(...d) - Math.min(...d)) / 2, 3);
      return { type: "num", title: "Unsicherheit aus der Spannweite", q: `Vier Messungen der Periodendauer: ${d.map(x => Z.n(x, 2) + " s").join("; ")}. Schätze die Unsicherheit mit der halben Spannweite ab.`,
        answer: u, tol: 0.0006, unit: "s", hint: "(größter Wert − kleinster Wert) : 2", explain: `Die Unsicherheit ist etwa ${Z.n(u)} s.`,
        steps: [`Spannweite: ${Z.n(Math.max(...d), 2)} s − ${Z.n(Math.min(...d), 2)} s = ${Z.n(Z.r(Math.max(...d) - Math.min(...d), 2))} s`, `Halbe Spannweite: ${Z.n(u)} s`] }; } }
  ],
  11: [
    { type: "mc", title: "Regression wählen", q: "Welche Regression passt zur Entladekurve I(t) eines Kondensators?",
      options: ["Exponentielle Regression", "Lineare Regression durch den Ursprung", "Quadratische Regression", "Gar keine, man liest nur ab"], correct: 0,
      hint: "I = I₀ · e^(−t/τ)", explain: "Der Strom nimmt exponentiell ab – deshalb passt eine exponentielle Regression." },
    { type: "mc", title: "Regression wählen", q: "Du misst die Flussdichte B im Innern einer langen Spule für verschiedene Stromstärken I. Welche Regression erwartest du?",
      options: ["Linear durch den Ursprung (B ~ I)", "Exponentiell", "Quadratisch", "Eine waagerechte Gerade"], correct: 0,
      hint: "B = µ₀ · N · I : l", explain: "B ist proportional zu I – also eine Gerade durch den Ursprung." },
    { title: "Halbwertszeit", gen: () => {
      const tau = Z.pick([4.7, 10.0, 22.1, 47.0]), X = Z.r(tau * Math.LN2, 1);
      return { type: "num", title: "Halbwertszeit", q: `Ein Kondensator entlädt sich mit der Zeitkonstante τ = ${Z.n(tau)} s. Nach welcher Zeit ist die Stromstärke auf die Hälfte gesunken? (t½ = τ · ln 2, eine Nachkommastelle)`,
        answer: X, tol: 0.06, unit: "s", hint: "ln 2 ≈ 0,693", explain: `t½ ≈ ${Z.n(X)} s.`, steps: [`t½ = ${Z.n(tau)} s · 0,693 ≈ ${Z.n(X)} s`] }; } },
    { title: "µ₀ bestimmen", gen: () => {
      const N = Z.pick([300, 500, 600]), l = Z.pick([0.3, 0.4, 0.5]), k = Z.r(4 * Math.PI * 1e-7 * N / l * 1000 * (0.97 + Math.random() * 0.06), 3), mu = Z.r(k / 1000 * l / N * 1e6, 2);
      return { type: "num", title: "µ₀ bestimmen", q: `Für eine Spule mit N = ${N} Windungen und l = ${Z.n(l)} m ergibt die Regression B = ${Z.n(k)} mT/A · I. Berechne µ₀ = Anstieg · l : N in 10⁻⁶ Vs/(Am) (zwei Nachkommastellen).`,
        answer: mu, tol: 0.011, unit: "· 10⁻⁶ Vs/(Am)", hint: "Anstieg erst in T/A umrechnen: 1 mT = 0,001 T.", explain: `µ₀ ≈ ${Z.n(mu)} · 10⁻⁶ Vs/(Am).`,
        steps: [`Anstieg: ${Z.n(k)} mT/A = ${Z.n(Z.r(k / 1000, 6))} T/A`, `µ₀ = ${Z.n(Z.r(k / 1000, 6))} T/A · ${Z.n(l)} m : ${N} ≈ ${Z.n(mu)} · 10⁻⁶ Vs/(Am)`] }; } },
    { type: "mc", title: "Parameter wählen", q: "Du willst die Entladekurve eines Kondensators bequem mit einem einfachen Sensor (10 Werte pro Sekunde) aufnehmen. Welche Kombination ist geeignet?",
      options: ["R = 100 kΩ, C = 100 µF (τ = 10 s)", "R = 1 kΩ, C = 1 µF (τ = 1 ms)", "R = 10 Ω, C = 10 µF (τ = 0,1 ms)", "R = 1 Ω, C = 1 µF"], correct: 0,
      hint: "τ = R · C muss deutlich länger sein als der Abstand zwischen zwei Messwerten.", explain: "Bei τ = 10 s liegen viele Messwerte auf der Kurve. Bei τ = 1 ms ist alles vorbei, bevor der Sensor misst." },
    { type: "mc", title: "Unsicherheiten klassifizieren", q: "Bei der Messung des Spulenfeldes überlagert sich das Magnetfeld der Erde. Der Sensor zeigt deshalb ohne Strom schon einen Wert an. Wie ist dieser Fehler einzuordnen?",
      options: ["Systematisch – er lässt sich durch Nullabgleich ohne Strom beseitigen.", "Zufällig – er mittelt sich weg.", "Grob – die Messung ist unbrauchbar.", "Gar nicht, er ist unwichtig."], correct: 0,
      hint: "Das Erdfeld ist bei jeder Messung gleich.", explain: "Das Erdfeld verschiebt alle Werte gleich – systematisch. Ein Nullabgleich ohne Strom beseitigt ihn." },
    { type: "mc", title: "Einfluss beurteilen", q: "Für µ₀ = B · l : (N · I) betragen die relativen Unsicherheiten: B 3 %, l 0,5 %, N 0 %, I 1 %. Welche Größe bestimmt die Unsicherheit des Ergebnisses am stärksten?",
      options: ["Die Flussdichte B", "Die Länge l", "Die Windungszahl N", "Die Stromstärke I"], correct: 0,
      hint: "Die größte relative Unsicherheit dominiert.", explain: "B hat mit 3 % die größte relative Unsicherheit – hier lohnt es sich am meisten, genauer zu messen." },
    { title: "Zeitkonstante", gen: () => {
      const I0 = Z.int(180, 240), tau = Z.pick([8, 12, 15, 20]), t = Z.pick([10, 20]), I = Z.r(I0 * Math.exp(-t / tau), 0), X = Z.r(t / Math.log(I0 / I), 1);
      return { type: "num", title: "Zeitkonstante", q: `Bei einer Entladung fließen am Anfang ${I0} µA, nach ${t} s noch ${I} µA. Berechne τ = t : ln(I₀ : I) (eine Nachkommastelle).`,
        answer: X, tol: Math.max(0.15, X * 0.015), unit: "s", hint: "Erst den Quotienten, dann ln.", explain: `τ ≈ ${Z.n(X)} s.`,
        steps: [`I₀ : I = ${I0} : ${I} ≈ ${Z.n(Z.r(I0 / I, 3))}`, `ln(${Z.n(Z.r(I0 / I, 3))}) ≈ ${Z.n(Z.r(Math.log(I0 / I), 3))}`, `τ = ${t} s : ${Z.n(Z.r(Math.log(I0 / I), 3))} ≈ ${Z.n(X)} s`] }; } }
  ],
  12: [
    { type: "mc", title: "Verbesserungsvorschlag", q: "Bei der dynamischen Bestimmung von D ist das Ergebnis immer etwas zu klein, besonders bei kleinen Massen. Welcher Verbesserungsvorschlag passt?",
      options: ["Ein Drittel der Federmasse zur schwingenden Masse addieren.", "Öfter messen und mitteln.", "Eine andere Farbe für die Feder wählen.", "Die Stoppuhr früher drücken."], correct: 0,
      hint: "Systematischer Fehler – die Ursache muss behoben werden.", explain: "Die Feder schwingt mit. Rechnet man etwa ein Drittel ihrer Masse dazu, verschwindet der systematische Fehler weitgehend." },
    { type: "mc", title: "Versuchsbericht", q: "Was gehört in einem Versuchsbericht in die Fehlerdiskussion?",
      options: ["Fehlerquellen, ihre Richtung und ihr Einfluss auf das Ergebnis", "Die Liste der Geräte", "Die Aufgabenstellung", "Die Rohdaten ohne Kommentar"], correct: 0,
      hint: "Hier wird das Ergebnis kritisch bewertet.", explain: "In der Fehlerdiskussion werden Fehlerquellen benannt, eingeordnet und in ihrer Wirkung auf das Ergebnis bewertet." },
    { title: "Spurabstand einer CD", gen: () => {
      const lam = Z.pick([532, 650]), d = Z.pick([1.5, 1.6]), sa = lam / 1000 / d, al = Z.r(Math.asin(sa) * 180 / Math.PI, 1), X = Z.r(lam / 1000 / Math.sin(al * Math.PI / 180), 2);
      return { type: "num", title: "Spurabstand einer CD", q: `Ein Laser mit λ = ${lam} nm wird an einer CD gebeugt. Das 1. Maximum erscheint unter dem Winkel α = ${Z.n(al)}°. Berechne den Spurabstand d = λ : sin α in µm (zwei Nachkommastellen).`,
        answer: X, tol: 0.02, unit: "µm", hint: "λ in µm einsetzen: 1 nm = 0,001 µm.", explain: `d ≈ ${Z.n(X)} µm.`,
        steps: [`sin ${Z.n(al)}° ≈ ${Z.n(Z.r(Math.sin(al * Math.PI / 180), 4))}`, `d = ${Z.n(lam / 1000)} µm : ${Z.n(Z.r(Math.sin(al * Math.PI / 180), 4))} ≈ ${Z.n(X)} µm`] }; } },
    { type: "mc", title: "Verfahren vergleichen", q: "Statisch ergibt sich D = (24,6 ± 0,5) N/m, dynamisch D = (25,3 ± 0,4) N/m. Wie beurteilst du das?",
      options: ["Die Unsicherheitsbereiche überlappen – die Verfahren stimmen überein.", "Die Werte sind verschieden – ein Verfahren ist falsch.", "Man kann nichts sagen, weil die Werte nicht gleich sind.", "Das dynamische Verfahren ist immer besser."], correct: 0,
      hint: "Prüfe die Bereiche 24,1 … 25,1 und 24,9 … 25,7.", explain: "Die Bereiche 24,1–25,1 N/m und 24,9–25,7 N/m überlappen – im Rahmen der Unsicherheit stimmen beide überein." },
    { title: "Verfahren vergleichen", gen: () => {
      const a = Z.r(Z.int(240, 260) / 10, 1), b = Z.r(a * (1 + Z.pick([-1, 1]) * Z.int(10, 45) / 1000), 1), X = Z.r(Math.abs(b - a) / a * 100, 1);
      return { type: "num", title: "Abweichung zweier Verfahren", q: `Statisch ergibt sich D = ${Z.n(a, 1)} N/m, dynamisch D = ${Z.n(b, 1)} N/m. Berechne die relative Abweichung des dynamischen Werts vom statischen (eine Nachkommastelle).`,
        answer: X, tol: 0.15, unit: "%", hint: "|dynamisch − statisch| : statisch · 100 %", explain: `Die relative Abweichung beträgt etwa ${Z.n(X, 1)} %.`,
        steps: [`|${Z.n(b, 1)} − ${Z.n(a, 1)}| = ${Z.n(Z.r(Math.abs(b - a), 1), 1)} N/m`, `${Z.n(Z.r(Math.abs(b - a), 1), 1)} : ${Z.n(a, 1)} · 100 % ≈ ${Z.n(X, 1)} %`] }; } },
    { type: "mc", title: "Methodenkritik", q: "Eine Gruppe bestimmt g mit einer einzigen Fallmessung und erhält 9,79 m/s². Was ist der wichtigste Kritikpunkt?",
      options: ["Ohne Wiederholungen lässt sich die Streuung nicht abschätzen.", "Der Wert ist zu genau.", "Fallmessungen sind grundsätzlich ungeeignet.", "Man hätte das Ergebnis runden müssen, sonst nichts."], correct: 0,
      hint: "Wie sicher ist ein einzelner Wert?", explain: "Mit einer einzigen Messung kennt man die zufällige Streuung nicht – das Ergebnis kann nicht bewertet werden." },
    { type: "mc", title: "Fazit formulieren", q: "Welches Fazit ist physikalisch sauber formuliert?",
      options: ["Im Rahmen der Messunsicherheit stimmt der Messwert mit dem Literaturwert überein.", "Wir haben den exakten Wert gemessen.", "Der Literaturwert ist falsch, weil wir etwas anderes gemessen haben.", "Das Experiment hat irgendwie geklappt."], correct: 0,
      hint: "Ein Messwert ist nie exakt.", explain: "Ein Fazit bezieht sich auf die Messunsicherheit – kein Messwert ist exakt." },
    { type: "mc", title: "Experiment entwickeln", q: "Du hast eine Hypothese aufgestellt und ein Experiment geplant. Was ist ein Zeichen für ein gut geplantes Experiment?",
      options: ["Das Ergebnis könnte die Hypothese auch widerlegen.", "Das Ergebnis bestätigt die Hypothese auf jeden Fall.", "Man misst nur so lange, bis es passt.", "Unpassende Messwerte werden einfach gestrichen."], correct: 0,
      hint: "Eine Prüfung muss scheitern können.", explain: "Nur ein Experiment, das die Hypothese auch widerlegen kann, prüft sie wirklich." }
  ]
};

function bossQuestion(){
  if (!G.potion || G.bossHp <= 0) return;
  hideObjBar();
  const tk = pickVariant("boss" + G.level.id, { title: "Kampffrage", variants: BOSS[G.level.id] });
  runTask(tk, `Kampf gegen ${derG("akk")} · noch ${G.bossHp} Leben`, () => {
    G.bossHp--; const e = G.enemy;
    burst(e.x, e.y, e.z, G.level.potion.color, 40); e.y += 1.5; G.bossCd = Math.max(G.bossCd, 2.5);
    updateHUD();
    toast(G.bossHp > 0 ? `Treffer! ${derG()} hat noch ${G.bossHp} Leben.` : `${derG()} ist geschwächt!<br>Wirf jetzt den ${esc(G.level.potion.name)}!`, 3500);
  }, `<b>Treffer!</b> ${derG()} verliert ein Leben.`, false, null,
  { onFail: () => playerHit(), failTitle: `${derG()} nutzt deinen Fehler und trifft dich (−1 ♥). `, failMsg: "Lies die Beispiellösung – beim nächsten Angriff bekommst du eine neue Frage." });
}
