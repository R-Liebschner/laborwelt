// ================= GENERATOREN: Rechenaufgaben mit Zufallszahlen =================
// Jeder Eintrag erzeugt bei jedem Aufruf eine neue Aufgabe mit gut rechenbaren Zahlen.
// gen() liefert eine normale Aufgabe (type "num") plus "steps" = Lösungsweg mit genau diesen Zahlen.
// Die Generatoren ersetzen in der genannten Station bzw. im Brau-Schritt alle festen Rechenaufgaben.
const Z = {
  int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pick: a => a[Math.floor(Math.random() * a.length)],
  n: (x, d) => (d === undefined ? String(+(+x).toFixed(6)) : (+x).toFixed(d)).replace(".", ","), // deutsche Schreibweise
  r: (x, d) => +(+x).toFixed(d),
  tol: d => 0.6 * Math.pow(10, -d), // akzeptiert Rundung in der letzten Stelle
  three: (m, d) => [m - d, m, m + d].sort(() => Math.random() - 0.5)
};
const PI4 = 39.48; // 4π² (gerundet, wie im Forscherbuch)

// Mittelwert aus drei Messwerten
function genMittel(ctx){
  return { gen: () => {
    const c = typeof ctx === "function" ? ctx() : ctx;
    const m = c.mean(), d = Z.pick(c.d), v = Z.three(m, d), dec = c.dec;
    const S = v[0] + v[1] + v[2];
    return { type: "num", q: c.q(v.map(x => Z.n(x, dec) + " " + c.unit).join(" – ")),
      answer: Z.r(m, dec), tol: Z.tol(dec), unit: c.unit, hint: "Addiere die drei Werte und teile durch 3.",
      explain: `Der Mittelwert ist ${Z.n(m, dec)} ${c.unit}. Er gleicht kleine Messungenauigkeiten aus.`,
      steps: [`Addiere alle Messwerte: ${v.map(x => Z.n(x, dec)).join(" + ")} = ${Z.n(S, dec)} (${c.unit})`,
              `Teile durch die Anzahl der Messungen: ${Z.n(S, dec)} ${c.unit} : 3 = ${Z.n(m, dec)} ${c.unit}`] };
  } };
}
// Prozentuale Abweichung
function genAbw(c){
  return { gen: () => {
    const lit = c.lit, meas = c.meas(), dlt = Math.abs(lit - meas), p = dlt / lit * 100;
    return { type: "num", q: c.q(Z.n(meas, c.dec), Z.n(lit, c.dec)), answer: Z.r(p, 1), tol: 0.11, unit: "%",
      hint: "|Literaturwert − Messwert| : Literaturwert · 100 %",
      explain: `Die Abweichung beträgt etwa ${Z.n(p, 1)} %.`,
      steps: [`Unterschied: |${Z.n(lit, c.dec)} − ${Z.n(meas, c.dec)}| = ${Z.n(dlt, c.dec)} ${c.unit}`,
              `Teile durch den Literaturwert: ${Z.n(dlt, c.dec)} : ${Z.n(lit, c.dec)} ≈ ${Z.n(dlt / lit, 4)}`,
              `Mal 100 %: ≈ ${Z.n(p, 1)} %`] };
  } };
}

const GENERATOREN = {
  6: {
    "Mittelwert bilden": [
      genMittel({ q: w => `Ihr messt dreimal, wie lange ein Spielzeugauto für 2 m braucht: ${w}. Berechne den Mittelwert.`, mean: () => Z.int(110, 150) / 10, d: [0.1, 0.2, 0.3], dec: 1, unit: "s" }),
      genMittel({ q: w => `Ihr wiegt einen Stein dreimal: ${w}. Berechne den Mittelwert.`, mean: () => Z.int(20, 90), d: [1, 2, 3], dec: 0, unit: "g" }),
      genMittel({ q: w => `Ihr messt dreimal, wie lange das Wasser bis zum Sieden braucht: ${w}. Berechne den Mittelwert.`, mean: () => Z.int(35, 70) / 10, d: [0.1, 0.2], dec: 1, unit: "min" }),
      genMittel({ q: w => `Ihr messt dreimal die Länge eines Bleistifts: ${w}. Berechne den Mittelwert.`, mean: () => Z.int(120, 180) / 10, d: [0.1, 0.2], dec: 1, unit: "cm" })
    ],
    "Direkt proportional": [
      { gen: () => { const a = Z.pick([1, 1.5, 2, 2.5, 3]), k = Z.int(3, 6);
        return { type: "num", q: `Hängst du 1 Wägestück an eine Feder, wird sie ${Z.n(a)} cm länger. Mit 2 Wägestücken wird sie ${Z.n(2 * a)} cm länger. Um wie viel cm wird sie mit ${k} Wägestücken länger?`,
          answer: k * a, tol: 0.05, unit: "cm", hint: "Doppelt so viele Wägestücke – doppelt so lang.",
          explain: "Die Verlängerung ist direkt proportional zur Anzahl der Wägestücke.",
          steps: [`Pro Wägestück wird die Feder ${Z.n(a)} cm länger.`, `${k} Wägestücke: ${k} · ${Z.n(a)} cm = ${Z.n(k * a)} cm`] }; } },
      { gen: () => { const p = Z.pick([150, 200, 250, 300]), n1 = Z.int(2, 5); let n2 = Z.int(2, 8); if (n2 === n1) n2 = n1 + 1;
        return { type: "num", q: `${n1} gleich volle Becher Wasser wiegen zusammen ${n1 * p} g. Wie viel wiegen ${n2} solche Becher?`,
          answer: n2 * p, tol: 0.5, unit: "g", hint: "Wie viel wiegt ein Becher?",
          explain: "Masse und Anzahl der Becher sind direkt proportional.",
          steps: [`Ein Becher: ${n1 * p} g : ${n1} = ${p} g`, `${n2} Becher: ${n2} · ${p} g = ${n2 * p} g`] }; } }
    ],
    "final:Mittelwert": [
      genMittel({ q: w => `Du misst dreimal, wie lange der Trank bis zum Sieden braucht: ${w}. Welchen Wert trägst du ins Protokoll ein?`, mean: () => Z.int(38, 60), d: [1, 2], dec: 0, unit: "s" }),
      genMittel({ q: w => `Du wiegst die Trankzutaten dreimal: ${w}. Welchen Wert trägst du ins Protokoll ein?`, mean: () => Z.int(100, 160), d: [1, 2, 3], dec: 0, unit: "g" })
    ]
  },
  7: {
    "Quotienten berechnen": [
      { gen: () => { const D = Z.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.8]), l = Z.int(2, 8), F = D * l;
        return { type: "num", q: `Bei F = ${Z.n(F)} N verlängert sich eine Feder um Δl = ${Z.n(l, 1)} cm. Berechne den Quotienten F/Δl.`,
          answer: D, tol: 0.006, unit: "N/cm", hint: "Teile die Kraft durch die Verlängerung.", explain: `F/Δl = ${Z.n(D)} N/cm – das ist die Federkonstante D.`,
          steps: [`Quotient bilden: F : Δl`, `${Z.n(F)} N : ${Z.n(l, 1)} cm = ${Z.n(D)} N/cm`] }; } },
      { gen: () => { const R = Z.pick([10, 12, 15, 20, 25, 30, 40, 50]), I = Z.pick([0.1, 0.2, 0.25, 0.3, 0.4]), U = R * I;
        return { type: "num", q: `An einem Bauteil liegt die Spannung U = ${Z.n(U)} V, es fließt I = ${Z.n(I, 2)} A. Berechne den Quotienten U/I.`,
          answer: R, tol: 0.1, unit: "V/A", hint: "Teile die Spannung durch die Stromstärke.", explain: `U/I = ${R} V/A.`,
          steps: [`Quotient bilden: U : I`, `${Z.n(U)} V : ${Z.n(I, 2)} A = ${R} V/A`] }; } },
      { gen: () => { const rho = Z.pick([2.7, 7.9, 8.9]), V = Z.int(4, 20), m = Z.r(rho * V, 1);
        return { type: "num", q: `Ein Metallstück hat das Volumen V = ${V} cm³ und die Masse m = ${Z.n(m, 1)} g. Berechne den Quotienten m/V.`,
          answer: rho, tol: 0.06, unit: "g/cm³", hint: "Teile die Masse durch das Volumen.", explain: `m/V = ${Z.n(rho)} g/cm³ – das ist die Dichte des Metalls.`,
          steps: [`Quotient bilden: m : V`, `${Z.n(m, 1)} g : ${V} cm³ = ${Z.n(rho)} g/cm³`] }; } }
    ],
    "Proportionalität nachweisen": [
      { gen: () => { const k = Z.pick([2, 2.5, 4, 5]), F1 = Z.pick([2, 4, 5]); let F2 = Z.pick([3, 6, 8]);
        return { type: "num", q: `Eine Feder verlängert sich bei ${Z.n(F1, 1)} N um ${Z.n(k * F1)} cm. Kraft und Verlängerung sind direkt proportional. Um wie viel cm verlängert sie sich bei ${Z.n(F2, 1)} N?`,
          answer: k * F2, tol: 0.06, unit: "cm", hint: "Wie viel cm pro Newton?", explain: "Bei direkter Proportionalität ist die Verlängerung pro Newton immer gleich.",
          steps: [`Pro Newton: ${Z.n(k * F1)} cm : ${Z.n(F1, 1)} N = ${Z.n(k)} cm/N`, `Bei ${Z.n(F2, 1)} N: ${Z.n(F2, 1)} · ${Z.n(k)} cm = ${Z.n(k * F2)} cm`] }; } }
    ],
    "final:Quotienten vergleichen": [
      { gen: () => { const D = Z.pick([0.2, 0.25, 0.4, 0.5]), Fs = Z.pick([[1, 2, 3], [1.5, 3, 4.5], [2, 4, 6]]), ls = Fs.map(F => F / D);
        return { type: "num", q: `Für die Trankfeder misst du die Werte in der Tabelle. Berechne den Quotienten F/Δl.`,
          table: { head: ["F in N"].concat(Fs.map(F => Z.n(F, 1))), rows: [["Δl in cm"].concat(ls.map(l => Z.n(l)))] },
          answer: D, tol: 0.006, unit: "N/cm", hint: "Alle drei Quotienten sind gleich.", explain: `F/Δl = ${Z.n(D)} N/cm bei allen drei Messungen.`,
          steps: Fs.map((F, i) => `${Z.n(F, 1)} N : ${Z.n(ls[i])} cm = ${Z.n(D)} N/cm`).concat(["Alle Quotienten sind gleich – F und Δl sind direkt proportional."]) }; } }
    ]
  },
  8: {
    "Trendlinie auswerten": [
      { gen: () => { const m = Z.pick([1.5, 1.8, 2, 2.4, 3]), n = Z.int(15, 24), kind = Z.pick(["a", "n", "w"]), t = Z.int(3, 10);
        const base = `Numbers zeigt für dein ϑ(t)-Diagramm die Trendlinie ϑ = ${Z.n(m)}·t + ${n} (t in min, ϑ in °C). `;
        if (kind === "a") return { type: "num", q: base + "Um wie viel °C steigt die Temperatur pro Minute?", answer: m, tol: 0.01, unit: "°C",
          hint: "Der Faktor vor t ist der Anstieg.", explain: `Der Anstieg ${Z.n(m)} bedeutet ${Z.n(m)} °C mehr pro Minute.`,
          steps: [`Die Trendlinie hat die Form ϑ = m·t + n.`, `Der Anstieg m steht vor t: m = ${Z.n(m)} °C pro Minute.`] };
        if (kind === "n") return { type: "num", q: base + "Welche Starttemperatur hatte das Wasser?", answer: n, tol: 0.05, unit: "°C",
          hint: "Setze t = 0 ein.", explain: `Bei t = 0 ist ϑ = ${n} °C.`, steps: [`Start bedeutet t = 0.`, `ϑ = ${Z.n(m)} · 0 + ${n} = ${n} °C`] };
        const w = Z.r(m * t + n, 1);
        return { type: "num", q: base + `Welche Temperatur erwartest du nach ${t} min?`, answer: w, tol: 0.06, unit: "°C",
          hint: `Setze t = ${t} ein.`, explain: `Nach ${t} min sind es ${Z.n(w)} °C.`, steps: [`Setze t = ${t} ein: ϑ = ${Z.n(m)} · ${t} + ${n}`, `${Z.n(m * t)} + ${n} = ${Z.n(w)} °C`] }; } },
      { gen: () => { const a = Z.pick([0.02, 0.025, 0.04, 0.05, 0.1]), U = Z.pick([3, 4, 6, 8, 10]), I = Z.r(a * U, 3);
        return { type: "num", q: `Für einen Konstantandraht zeigt Numbers die Trendlinie I = ${Z.n(a)}·U (I in A, U in V). Welche Stromstärke erwartest du bei U = ${U} V?`,
          answer: I, tol: 0.002, unit: "A", hint: `Setze U = ${U} in die Gleichung ein.`, explain: `I = ${Z.n(I)} A.`,
          steps: [`Setze U = ${U} V ein: I = ${Z.n(a)} · ${U}`, `I = ${Z.n(I)} A`] }; } }
    ],
    "Linearer Zusammenhang": [
      { gen: () => { const a = Z.pick([1.5, 2, 2.5, 3]), b = Z.int(8, 15), F = Z.int(2, 6), l = a * F + b;
        return { type: "num", q: `Für die Gesamtlänge einer Feder zeigt Numbers die Trendlinie l = ${Z.n(a)}·F + ${b} (l in cm, F in N). Wie lang ist die Feder bei F = ${F} N?`,
          answer: l, tol: 0.06, unit: "cm", hint: `Setze F = ${F} ein.`, explain: `l = ${Z.n(l)} cm. Die ${b} cm sind die Länge ohne Kraft (Achsenabschnitt).`,
          steps: [`Setze F = ${F} N ein: l = ${Z.n(a)} · ${F} + ${b}`, `${Z.n(a * F)} + ${b} = ${Z.n(l)} cm`] }; } }
    ],
    "final:Vorhersage": [
      { gen: () => { const k = Z.pick([0.02, 0.021, 0.025]), m = Z.pick([200, 250, 300, 400]), Q = Z.r(k * m, 2);
        return { type: "num", q: `Die Trendlinie lautet Q = ${Z.n(k)}·m (Q in Q₁, m in g). Wie viel Wärme (in Q₁) braucht man für ${m} g Wasser?`,
          answer: Q, tol: 0.06, unit: "Q₁", hint: `Setze m = ${m} ein.`, explain: `Q = ${Z.n(Q)} Q₁.`, steps: [`Setze m = ${m} ein: Q = ${Z.n(k)} · ${m}`, `Q = ${Z.n(Q)} Q₁`] }; } },
      { gen: () => { const k = Z.pick([0.2, 0.4, 0.5]), T = Z.pick([10, 15, 20, 25, 30]), Q = Z.r(k * T, 1);
        return { type: "num", q: `Die Trendlinie lautet Q = ${Z.n(k)}·ΔT (Q in Q₁, ΔT in K). Wie viel Wärme (in Q₁) braucht man für ΔT = ${T} K?`,
          answer: Q, tol: 0.06, unit: "Q₁", hint: `Setze ΔT = ${T} ein.`, explain: `Q = ${Z.n(Q)} Q₁.`, steps: [`Setze ΔT = ${T} ein: Q = ${Z.n(k)} · ${T}`, `Q = ${Z.n(Q)} Q₁`] }; } }
    ]
  },
  9: {
    "Abweichung in %": [
      genAbw({ lit: 9.81, dec: 2, unit: "m/s²", meas: () => Z.pick([Z.int(940, 975), Z.int(985, 1020)]) / 100,
        q: (m, l) => `Du hast g = ${m} m/s² gemessen. Der Literaturwert ist ${l} m/s². Berechne die prozentuale Abweichung (auf eine Nachkommastelle).` }),
      genAbw({ lit: 0.7, dec: 2, unit: "V", meas: () => Z.pick([0.62, 0.64, 0.65, 0.66, 0.67, 0.73, 0.74, 0.75, 0.76]),
        q: (m, l) => `Du hast für eine Silizium-Diode die Schwellspannung ${m} V bestimmt. Der Literaturwert ist ${l} V. Berechne die prozentuale Abweichung (auf eine Nachkommastelle).` }),
      genAbw({ lit: 343, dec: 0, unit: "m/s", meas: () => Z.pick([Z.int(325, 338), Z.int(348, 360)]),
        q: (m, l) => `Du hast die Schallgeschwindigkeit zu ${m} m/s bestimmt. Der Literaturwert ist ${l} m/s. Berechne die prozentuale Abweichung (auf eine Nachkommastelle).` })
    ],
    "Quadratischer Zusammenhang": [
      { gen: () => { const t1 = Z.pick([1, 2]), s1 = Z.pick([1, 2, 3, 4, 5]), f = Z.pick([2, 3]), s2 = s1 * f * f;
        return { type: "num", q: `Eine Kugel rollt gleichmäßig beschleunigt (s ~ t²). Nach ${t1} s hat sie ${s1} m zurückgelegt. Wie weit kommt sie in ${t1 * f} s?`,
          answer: s2, tol: 0.06, unit: "m", hint: `Die Zeit wird ${f}-mal so groß – wie viel mehr Weg bei s ~ t²?`, explain: `${f}-fache Zeit bedeutet ${f * f}-fachen Weg.`,
          steps: [`Die Zeit wächst um den Faktor ${t1 * f} s : ${t1} s = ${f}.`, `Bei s ~ t² wächst der Weg um ${f}² = ${f * f}.`, `${f * f} · ${s1} m = ${s2} m`] }; } }
    ],
    "final:g bestimmen": [
      { gen: () => { const k = Z.int(470, 505) / 100, g = Z.r(2 * k, 2);
        return { type: "num", q: `Numbers zeigt die Trendlinie s = ${Z.n(k, 2)}·t². Wegen s = ½·g·t² ist g das Doppelte des Faktors. Berechne g.`,
          answer: g, tol: 0.02, unit: "m/s²", hint: `2 · ${Z.n(k, 2)}`, explain: `g = ${Z.n(g, 2)} m/s².`,
          steps: [`Vergleiche s = ${Z.n(k, 2)}·t² mit s = ½·g·t²: ½·g = ${Z.n(k, 2)}`, `g = 2 · ${Z.n(k, 2)} m/s² = ${Z.n(g, 2)} m/s²`] }; } }
    ]
  },
  10: {
    "Unsicherheit einer Periode": [
      { gen: () => { const n = Z.pick([5, 10, 20, 25, 50]), dt = Z.pick([0.2, 0.25, 0.3]), u = dt / n;
        return { type: "num", q: `Du stoppst ${n} Perioden mit der Hand (Auslösefehler ±${Z.n(dt)} s). Wie groß ist die Unsicherheit für eine Periode?`,
          answer: u, tol: u * 0.03 + 0.00005, unit: "s", hint: "Teile den Auslösefehler durch die Zahl der Perioden.", explain: `±${Z.n(dt)} s : ${n} = ±${Z.n(u)} s.`,
          steps: [`Der Auslösefehler betrifft nur Start und Stopp, also die gesamte Messung.`, `Auf eine Periode verteilt: ${Z.n(dt)} s : ${n} = ${Z.n(u)} s`] }; } },
      { gen: () => { const c = Z.pick([["einem Lineal mit mm-Teilung", 1, "mm"], ["einem Thermometer mit 1-°C-Teilung", 1, "°C"], ["einem Kraftmesser mit 0,2-N-Teilung", 0.2, "N"], ["einem Messzylinder mit 2-ml-Teilung", 2, "ml"]]);
        return { type: "num", q: `Die Ablese-Unsicherheit beträgt etwa die Hälfte der kleinsten Skaleneinteilung. Wie groß ist sie bei ${c[0]}?`,
          answer: c[1] / 2, tol: 0.006, unit: c[2], hint: `Die kleinste Einteilung ist ${Z.n(c[1])} ${c[2]}.`, explain: `Die Hälfte von ${Z.n(c[1])} ${c[2]} ist ${Z.n(c[1] / 2)} ${c[2]}.`,
          steps: [`Kleinste Einteilung: ${Z.n(c[1])} ${c[2]}`, `Halbe Einteilung: ${Z.n(c[1])} : 2 = ${Z.n(c[1] / 2)} ${c[2]}`] }; } }
    ],
    "g aus dem Anstieg": [
      { gen: () => { const a = Z.int(395, 415) / 100, g = Z.r(PI4 / a, 2);
        return { type: "num", q: `Die Trendlinie im T²(l)-Diagramm hat den Anstieg ${Z.n(a, 2)} s²/m. Berechne g = 4π² : Anstieg (auf zwei Nachkommastellen).`,
          answer: g, tol: 0.03, unit: "m/s²", hint: "4π² ≈ 39,48", explain: `g ≈ ${Z.n(g, 2)} m/s².`,
          steps: [`Aus T² = (4π²/g)·l folgt: Anstieg = 4π²/g, also g = 4π² : Anstieg.`, `g = 39,48 : ${Z.n(a, 2)} ≈ ${Z.n(g, 2)} m/s²`] }; } },
      { gen: () => { const a = Z.pick([0.4, 0.5, 0.8, 1, 1.6, 2]), D = Z.r(PI4 / a, 1);
        return { type: "num", q: `Die Trendlinie im T²(m)-Diagramm eines Federschwingers hat den Anstieg ${Z.n(a)} s²/kg. Berechne D = 4π² : Anstieg (auf eine Nachkommastelle).`,
          answer: D, tol: 0.15, unit: "N/m", hint: "4π² ≈ 39,48", explain: `D ≈ ${Z.n(D, 1)} N/m.`,
          steps: [`Aus T² = (4π²/D)·m folgt: D = 4π² : Anstieg.`, `D = 39,48 : ${Z.n(a)} ≈ ${Z.n(D, 1)} N/m`] }; } }
    ],
    "Wellenlänge am Gitter": [
      { gen: () => { const N = Z.pick([100, 200, 300, 500]), b = 1000 / N, lam = Z.pick([532, 633, 650]), s = Z.r(lam / 1000 / b, 4), L = Z.r(b * s * 1000, 0);
        return { type: "num", q: `Ein Gitter hat ${N} Linien pro mm (b = ${Z.n(b, 2)} µm). Für das 1. Maximum gilt sin α ≈ ${Z.n(s, 4)}. Berechne λ = b · sin α in nm.`,
          answer: L, tol: 4, unit: "nm", hint: "Erst in µm rechnen, dann mal 1000.", explain: `λ ≈ ${L} nm.`,
          steps: [`Gitterkonstante: b = 1 mm : ${N} = ${Z.n(b, 2)} µm`, `λ = ${Z.n(b, 2)} µm · ${Z.n(s, 4)} ≈ ${Z.n(L / 1000, 3)} µm`, `${Z.n(L / 1000, 3)} µm = ${L} nm`] }; } },
      { gen: () => { const b = Z.pick([0.2, 0.25, 0.4, 0.5]), e = Z.pick([1.5, 2, 2.5]), lam = Z.pick([532, 633, 650]), s1 = Z.r(lam * 1e-6 * e * 1000 / b, 1), L = Z.r(b * s1 / (e * 1000) * 1e6, 0);
        return { type: "num", q: `Am Doppelspalt (b = ${Z.n(b, 2)} mm) liegt das 1. Maximum s₁ = ${Z.n(s1, 1)} mm neben dem Hauptmaximum, der Schirm ist e = ${Z.n(e, 1)} m entfernt. Berechne λ = b·s₁ : e in nm.`,
          answer: L, tol: 6, unit: "nm", hint: "Alle Längen in mm umrechnen.", explain: `λ ≈ ${L} nm.`,
          steps: [`e = ${Z.n(e, 1)} m = ${Z.n(e * 1000)} mm`, `λ = ${Z.n(b, 2)} mm · ${Z.n(s1, 1)} mm : ${Z.n(e * 1000)} mm ≈ ${Z.n(L / 1e6, 6)} mm`, `${Z.n(L / 1e6, 6)} mm = ${L} nm`] }; } }
    ],
    "Wurzel und Kehrwert": [
      { gen: () => { const f = Z.pick([170, 340, 425, 680, 850, 1360]), l = Z.r(340 / f, 3);
        return { type: "num", q: `Für Schall gilt c = f · λ mit c = 340 m/s. Berechne die Wellenlänge für f = ${f} Hz.`,
          answer: l, tol: 0.006, unit: "m", hint: "λ = c : f", explain: `λ = ${Z.n(l)} m. λ und f sind indirekt proportional.`,
          steps: [`Umstellen: λ = c : f`, `λ = 340 m/s : ${f} Hz = ${Z.n(l)} m`] }; } }
    ],
    "final:Periodendauer": [
      { gen: () => { const n = Z.pick([10, 20]), T = Z.int(150, 220) / 100, tot = Z.r(n * T, 1), Tm = Z.r(tot / n, 2);
        return { type: "num", q: `${n} Perioden dauern ${Z.n(tot, 1)} s. Wie groß ist eine Periodendauer T?`, answer: Tm, tol: 0.006, unit: "s",
          hint: `Durch ${n} teilen.`, explain: `T = ${Z.n(Tm, 2)} s.`, steps: [`T = Gesamtzeit : Anzahl der Perioden`, `T = ${Z.n(tot, 1)} s : ${n} = ${Z.n(Tm, 2)} s`] }; } }
    ],
    "final:g berechnen": [
      { gen: () => { const l = Z.pick([0.5, 0.6, 0.8, 1, 1.2]), gt = 9.81 * (0.985 + Math.random() * 0.03), T = Z.r(2 * Math.PI * Math.sqrt(l / gt), 2), g = Z.r(PI4 * l / (T * T), 2);
        return { type: "num", q: `Für l = ${Z.n(l, 2)} m und T = ${Z.n(T, 2)} s gilt g = 4π²·l : T². Berechne g (auf zwei Nachkommastellen).`,
          answer: g, tol: 0.03, unit: "m/s²", hint: `39,48 · ${Z.n(l, 2)} : ${Z.n(T, 2)}²`, explain: `g ≈ ${Z.n(g, 2)} m/s².`,
          steps: [`Zähler: 39,48 · ${Z.n(l, 2)} m = ${Z.n(PI4 * l, 2)}`, `Nenner: (${Z.n(T, 2)} s)² = ${Z.n(T * T, 3)} s²`, `g = ${Z.n(PI4 * l, 2)} : ${Z.n(T * T, 3)} ≈ ${Z.n(g, 2)} m/s²`] }; } }
    ]
  },
  11: {
    "Zeitkonstante": [
      { gen: () => { let R, C, t; do { R = Z.pick([10, 22, 47, 100]); C = Z.pick([100, 220, 470, 1000]); t = R * C / 1000; } while (t < 2 || t > 100);
        const tr = Z.r(t, 1);
        return { type: "num", q: `Berechne τ = R·C für R = ${R} kΩ und C = ${C} µF (auf eine Nachkommastelle).`, answer: tr, tol: 0.11, unit: "s",
          hint: "kΩ · µF ergibt Millisekunden.", explain: `τ ≈ ${Z.n(tr, 1)} s.`,
          steps: [`In Grundeinheiten: R = ${R * 1000} Ω, C = ${Z.n(C / 1e6)} F`, `τ = ${R * 1000} Ω · ${Z.n(C / 1e6)} F ≈ ${Z.n(tr, 1)} s`] }; } },
      { gen: () => { const t = Z.int(8, 40);
        return { type: "num", q: `Beim Entladen ist die Stromstärke nach ${t} s auf 37 % ihres Anfangswertes gefallen. Wie groß ist τ?`, answer: t, tol: 0.1, unit: "s",
          hint: "Nach t = τ ist I auf 1/e ≈ 37 % gefallen.", explain: `τ = ${t} s.`,
          steps: [`Nach einer Zeitkonstante gilt I = I₀ · e⁻¹ ≈ 0,37 · I₀.`, `Also ist τ genau die Zeit bis 37 %: τ = ${t} s`] }; } }
    ],
    "µ₀ bestimmen": [
      { gen: () => { const nl = Z.pick([500, 800, 1000, 1500]), I = Z.pick([1, 1.5, 2, 2.5, 3]), mu = 1.257e-6 * (0.97 + Math.random() * 0.06), B = Z.r(mu * nl * I * 1000, 2), m = Z.r(B / 1000 / (I * nl) * 1e6, 2);
        return { type: "num", q: `In einer langen Spule (N/l = ${nl} 1/m) misst du bei I = ${Z.n(I, 1)} A die Flussdichte B = ${Z.n(B, 2)} mT. Berechne µ₀ = B : (I · N/l) in 10⁻⁶ T·m/A (auf zwei Nachkommastellen).`,
          answer: m, tol: 0.011, unit: "· 10⁻⁶ T·m/A", hint: "mT in T umrechnen.", explain: `µ₀ ≈ ${Z.n(m, 2)} · 10⁻⁶ T·m/A (Literaturwert 1,26).`,
          steps: [`B = ${Z.n(B, 2)} mT = ${Z.n(B / 1000, 5)} T`, `I · N/l = ${Z.n(I, 1)} A · ${nl} 1/m = ${Z.n(I * nl)} A/m`, `µ₀ = ${Z.n(B / 1000, 5)} : ${Z.n(I * nl)} ≈ ${Z.n(m, 2)} · 10⁻⁶ T·m/A`] }; } },
      { gen: () => { const nl = Z.pick([500, 800, 1000, 1500]), mu = 1.257e-6 * (0.97 + Math.random() * 0.06), a = Z.r(mu * nl * 1000, 2), m = Z.r(a / nl * 1000, 2);
        return { type: "num", q: `Im B(I)-Diagramm einer langen Spule (N/l = ${nl} 1/m) hat die Trendlinie den Anstieg ${Z.n(a, 2)} mT/A. Berechne µ₀ = Anstieg : (N/l) in 10⁻⁶ T·m/A (auf zwei Nachkommastellen).`,
          answer: m, tol: 0.011, unit: "· 10⁻⁶ T·m/A", hint: "mT/A in T/A umrechnen.", explain: `µ₀ ≈ ${Z.n(m, 2)} · 10⁻⁶ T·m/A.`,
          steps: [`Anstieg = ${Z.n(a, 2)} mT/A = ${Z.n(a / 1000, 5)} T/A`, `µ₀ = ${Z.n(a / 1000, 5)} : ${nl} ≈ ${Z.n(m, 2)} · 10⁻⁶ T·m/A`] }; } }
    ],
    "final:τ aus der Regression": [
      { gen: () => { const k = Z.pick([0.02, 0.025, 0.04, 0.05, 0.08]), I0 = Z.pick([0.4, 0.48, 0.5, 0.6]), t = Z.r(1 / k, 1);
        return { type: "num", q: `Die Regression liefert I = ${Z.n(I0, 2)} · e^(−${Z.n(k, 3)}·t) (t in s). Berechne τ = 1 : ${Z.n(k, 3)} (auf eine Nachkommastelle).`,
          answer: t, tol: 0.11, unit: "s", hint: `1 : ${Z.n(k, 3)}`, explain: `τ = ${Z.n(t, 1)} s.`,
          steps: [`Vergleiche mit I = I₀ · e^(−t/τ): 1/τ = ${Z.n(k, 3)} s⁻¹`, `τ = 1 : ${Z.n(k, 3)} s⁻¹ = ${Z.n(t, 1)} s`] }; } }
    ]
  },
  12: {
    "Dynamisch auswerten": [
      { gen: () => { const a = Z.pick([0.8, 1.2, 1.6, 2, 2.5]), D = Z.r(PI4 / a, 1);
        return { type: "num", q: `Das T²(m)-Diagramm hat den Anstieg ${Z.n(a, 1)} s²/kg. Berechne D = 4π² : Anstieg (auf eine Nachkommastelle).`,
          answer: D, tol: 0.11, unit: "N/m", hint: `39,48 : ${Z.n(a, 1)}`, explain: `D ≈ ${Z.n(D, 1)} N/m.`,
          steps: [`T² = (4π²/D) · m, also Anstieg = 4π²/D`, `D = 39,48 : ${Z.n(a, 1)} ≈ ${Z.n(D, 1)} N/m`] }; } },
      { gen: () => { const a = Z.int(180, 320) / 1000, D = Z.r(a * 100, 1);
        return { type: "num", q: `Statische Messung: Im F(s)-Diagramm hat die Trendlinie den Anstieg ${Z.n(a, 3)} N/cm. Gib die Federkonstante D in N/m an.`,
          answer: D, tol: 0.11, unit: "N/m", hint: "1 m = 100 cm", explain: `D = ${Z.n(D, 1)} N/m.`,
          steps: [`Der Anstieg ist D in N/cm.`, `${Z.n(a, 3)} N/cm · 100 cm/m = ${Z.n(D, 1)} N/m`] }; } }
    ],
    "Spurabstand einer CD": [
      { gen: () => { const disc = Z.pick([["CD", 1.6], ["DVD", 0.74]]), lam = Z.pick(disc[0] === "CD" ? [405, 532, 650] : [405, 532, 650]), s = Z.r(lam / 1000 / disc[1], 3), d = Z.r(lam / 1000 / s, 2);
        return { type: "num", q: `Ein Laser (λ = ${lam} nm) wird an einer ${disc[0]} reflektiert; für das 1. Maximum gilt sin α ≈ ${Z.n(s, 3)}. Berechne den Spurabstand d = λ : sin α in µm (auf zwei Nachkommastellen).`,
          answer: d, tol: 0.02, unit: "µm", hint: `${Z.n(lam / 1000, 3)} µm : ${Z.n(s, 3)}`, explain: `d ≈ ${Z.n(d, 2)} µm.`,
          steps: [`λ = ${lam} nm = ${Z.n(lam / 1000, 3)} µm`, `d = ${Z.n(lam / 1000, 3)} µm : ${Z.n(s, 3)} ≈ ${Z.n(d, 2)} µm`] }; } }
    ],
    "final:Abweichung": [
      genAbw({ lit: 1.6, dec: 2, unit: "µm", meas: () => Z.pick([1.52, 1.54, 1.55, 1.57, 1.63, 1.65, 1.66, 1.68]),
        q: (m, l) => `Du misst den Spurabstand einer CD mit ${m} µm. Der Sollwert ist ${l} µm. Berechne die Abweichung in % (auf eine Nachkommastelle).` }),
      genAbw({ lit: 635, dec: 0, unit: "nm", meas: () => Z.pick([Z.int(622, 631), Z.int(639, 648)]),
        q: (m, l) => `Du misst die Wellenlänge eines Lasers mit ${m} nm. Die Herstellerangabe ist ${l} nm. Berechne die Abweichung in % (auf eine Nachkommastelle).` })
    ]
  }
};
// In die Level einbauen: feste Rechenaufgaben der Station werden durch die Generatoren ersetzt
LEVELS.forEach(l => {
  const g = GENERATOREN[l.id]; if (!g) return;
  Object.keys(g).forEach(key => {
    const fin = key.startsWith("final:"), title = fin ? key.slice(6) : key;
    const item = (fin ? l.final.steps : l.tasks).find(t => t.title === title);
    if (!item){ console.warn("Generator ohne Station:", l.id, key); return; }
    item.variants = item.variants.filter(v => v.type !== "num").concat(g[key]);
  });
});
