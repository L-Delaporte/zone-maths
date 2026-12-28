'use strict';
/** 6M2 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et figure), par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const dec = (s) => Number(String(s).replace(/\\,|[\s\u202f\u00a0]/g, '').replace(/\{,\}|,/g, '.'));
const net = (x) => Math.round(x * 1e6) / 1e6;
const ENCM2 = { 'mm²': 0.01, 'cm²': 1, 'dm²': 100, 'm²': 10000, 'km²': 1e10 };
/** « $0{,}47$ m² » en cm² */
const aire = (t) => { const m = t.match(/\$([\d\\{},]+)\$ ([a-z]+²)/); return net(dec(m[1]) * ENCM2[m[2]]); };
/** Aires possibles, en cm² */
const TAILLES = [[/porte/, 12000, 25000], [/feuille/, 500, 700], [/téléphone/, 60, 180], [/timbre/, 3, 15], [/football/, 5e7, 9e7], [/salle de classe/, 4e5, 8e5], [/euro/, 3, 5.5], [/ping-pong/, 35000, 50000], [/livre de poche/, 150, 260], [/Paris/, 9e11, 1.2e12],
  [/bancaire/, 40, 52], [/tennis/, 2.4e6, 2.8e6], [/piscine/, 1.1e7, 1.4e7], [/photo/, 100, 220], [/confetti/, 0.1, 0.5], [/France/, 5.2e15, 5.8e15]];
/** Aire enfermée par une ligne brisée (formule des arpenteurs) */
const surface = (P) => Math.abs(P.reduce((s, [x, y], i) => { const [a, b] = P[(i + 1) % P.length]; return s + x * b - a * y; }, 0)) / 2;
const polygones = (s) => [...s.matchAll(/<polygon points="([^"]*)"/g)].map((m) => m[1].split(' ').map((p) => p.split(',').map(Number)));
/** Périmètre d'un ensemble de carreaux donné par colonnes : côtés sans voisin */
const contour = (H) => { const K = new Set(H.flatMap((h, x) => [...Array(h).keys()].map((y) => `${x},${y}`))); let n = 0; for (const c of K) { const [x, y] = c.split(',').map(Number); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!K.has(`${x + a},${y + b}`)) n++; } return n; };

/** Valeur d'un calcul avec +, -, × et parenthèses */
const valeur = (t) => {
  const x = t.replace(/\\times/g, '*').replace(/[$\s]/g, '').match(/\d+|[-+*()]/g); let i = 0;
  const atome = () => { if (x[i] === '(') { i++; const v = expr(); i++; return v; } return Number(x[i++]); };
  const terme = () => { let v = atome(); while (x[i] === '*') { i++; v *= atome(); } return v; };
  const expr = () => { let v = terme(); while (x[i] === '+' || x[i] === '-') v = x[i++] === '+' ? v + terme() : v - terme(); return v; };
  return expr();
};
const lit = (q, o, re) => o.grab(q.statement, re).slice(1).map(Number);

module.exports = {
  // on remplit le rectangle carreau par carreau
  'Un pavage à terminer': (q, o) => { const [, l] = o.grab(label(q), /contient (\d+) carreaux\. La colonne/), [, h] = o.grab(label(q), /complète, contient (\d+) carreaux\. Le carreau/); let n = 0; for (let i = 0; i < l; i++) for (let j = 0; j < h; j++) n++; return n; },
  // part de la surface dessinée en bleu
  'Une partie du grand carré': (q) => { const R = [...q.statement.matchAll(/<rect x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)" fill="([^"]+)"/g)], S = (l) => l.reduce((s, m) => s + m[1] * m[2], 0), b = R.filter((m) => /fig-bleu/.test(m[3])), g = R.filter((m) => m[3] === 'none'); return net(S(b) / S(g)); },
  'A-t-on besoin d\'une aire ?': (q, o) => o.multi(q, (t) => !/^la (longueur|distance)/.test(t.trim())),
  'Des moitiés de carreaux': (q) => net(surface(polygones(q.statement)[0]) / 900),
  'Quelle aire est possible ?': (q) => { const [, a, b] = TAILLES.find(([re]) => re.test(q.statement)); return q.options.map((t) => { const x = aire(t); return x >= a && x <= b; }); },
  'Comparer des aires': (q) => { const v = q.options.map((t) => aire(q.statement.split('\n').find((l) => l.startsWith(`• ${t} :`)))), c = /plus \*\*grande/.test(q.statement) ? Math.max(...v) : Math.min(...v); return v.map((x) => x === c); },
  'Un carreau de plus ou de moins': (q, o) => {
    const H = o.grab(label(q), /à droite : ([\d, ]+)\./)[1].split(', ').map(Number), [, c] = o.grab(label(q), /colonne (\d+)/), A = H.slice(); A[c - 1] += /ajoute/.test(label(q)) ? 1 : -1;
    const mot = (x) => (x > 0 ? 'augmente' : x < 0 ? 'diminue' : 'ne change pas'), S = (l) => l.reduce((s, x) => s + x, 0);
    return q.options.map((t) => t.includes(`l'aire ${mot(S(A) - S(H))}, le périmètre ${mot(contour(A) - contour(H))}`));
  },
  // aire bleue mesurée sur le dessin : la largeur totale, en cm, donne l'échelle
  'Quel calcul pour cette aire ?': (q) => {
    const P = polygones(q.statement), X = P[0].map((p) => p[0]), d = label(q), n = d.match(/\d+(?= cm)/g).map(Number), large = /^Deux rectangles/.test(d) ? n[0] + n[2] : n[0], u = (Math.max(...X) - Math.min(...X)) / large, A = (surface(P[0]) - (P[1] ? surface(P[1]) : 0)) / (u * u);
    return q.options.map((t) => Math.abs(valeur(t) - A) < 0.8);
  },
  // essais successifs
  'Même aire, autre forme': (q, o) => { const [a, b] = lit(q, o, /mesure \$(\d+)\$ m sur \$(\d+)\$ m/), c = q.statement.match(/longueur de \$(\d+)\$/); let x = 1; while ((c ? c[1] * x : x * x) < a * b) x++; if ((c ? c[1] * x : x * x) !== a * b) throw new Error('aire impossible'); return x; },
  // on ajoute les copies une à une
  'Agrandir un rectangle': (q, o) => {
    const [A] = lit(q, o, /aire de \$(\d+)\$/), t = q.statement, un = (re) => { const m = t.match(re); return m ? Number(m[1]) : 0; }, M = /double/.test(t) ? 2 : /triple/.test(t) ? 3 : 0;
    const p = un(/longueur par \$(\d+)\$/) || un(/côté par \$(\d+)\$/) || un(/largeur par \$(\d+)\$/) || M, r = un(/largeur par \$(\d+)\$/) || p; let S = 0; for (let i = 0; i < p; i++) for (let j = 0; j < r; j++) S += A; return S;
  },
  // deux bandes sur toute la longueur, deux bandes le long du bassin
  'Défi : l\'allée autour du bassin': (q, o) => { const [a, b, k] = lit(q, o, /mesure \$(\d+)\$ m sur \$(\d+)\$ m\. Une allée de \$(\d+)\$/); return 2 * k * (a + 2 * k) + 2 * k * b; },
  'Défi : l\'enclos contre le mur': (q, o) => { const [F] = lit(q, o, /a \$(\d+)\$ m de grillage/); let m = 0; for (let L = 1; L < F; L++) for (let l = 1; l < F; l++) if (L + l + l === F) m = Math.max(m, L * l); return m; },
  // rapport entre l'aire dessinée en orange et celle du carré bleu
  'Défi : le rectangle complété': (q, o) => { const [A] = o.grab(label(q), /bleu d'aire (\d+)/).slice(1).map(Number), R = [...q.statement.matchAll(/<rect x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)" fill="var\(--fig-(\w+)/g)], S = (c) => { const m = R.find((x) => x[3] === c); return m[1] * m[2]; }; const x = A * S('orange') / S('bleu'); if (Math.abs(x - Math.round(x)) > 0.35) throw new Error('figure infidèle'); return Math.round(x); },
  // proportionnalité entre les deux lignes
  'Défi : l\'aire qui manque': (q, o) => { const v = (i, j) => { const m = label(q).match(new RegExp(`${i} à ${j}, (\\d+) cm²`)); return m && Number(m[1]); }, a = v('en haut', 'gauche'), b = v('en haut', 'droite'), c = v('en bas', 'gauche'), d = v('en bas', 'droite'); return !a ? b * c / d : !b ? a * d / c : !c ? a * d / b : b * c / a; },
  'Défi : un morceau manque, un morceau dépasse': (q, o) => { const [t] = lit(q, o, /longueur totale est \$(\d+)\$/), P = polygones(q.statement)[0], X = P.map((p) => p[0]), u = (Math.max(...X) - Math.min(...X)) / t; return Math.round(surface(P) / (u * u)); }
};
