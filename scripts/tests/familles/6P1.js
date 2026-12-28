'use strict';
/** 6P1 : chaque réponse est retrouvée d'après le seul énoncé affiché (et la description des figures), par une autre voie que le générateur. */
const num = (s) => Number(String(s).replace(/\\,|[\s\u202f\u00a0{}]/g, '').replace(',', '.'));
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const sans = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
/** Nombres écrits entre dollars dans un texte */
const nombres = (s) => [...s.matchAll(/\$(-?\d[\d\\,{}]*)\$/g)].map((m) => num(m[1]));
const arrondi = (x) => Math.round(x * 1e6) / 1e6;
/** Valeur d'un calcul écrit en LaTeX : + - × ÷ et une parenthèse en tête */
const calcul = (t) => {
  const s = t.replace(/\$/g, '').replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/\\div/g, '/').replace(/\\,|\s/g, '');
  const terme = (u) => { const j = u.split(/([*/])/); return j.slice(1).reduce((v, op, i, l) => (i % 2 ? v : op === '*' ? v * l[i + 1] : v / l[i + 1]), Number(j[0])); };
  const somme = (u) => { const j = u.split(/([+-])/); return j.slice(1).reduce((v, op, i, l) => (i % 2 ? v : op === '+' ? v + terme(l[i + 1]) : v - terme(l[i + 1])), terme(j[0])); };
  return somme(s.replace(/\(([^)]*)\)/, (m, u) => String(somme(u))));
};
// Situations : deux relevés plausibles (première grandeur, seconde grandeur) quand la première est ce qu'on obtient à partir de la seconde
const VRAIES = [/nombre d'entrées/, /périmètre d'un carré/, /vitesse constante/, /boîtes, avec \$6\$/, /même recette/, /sur un plan/, /pas tous de même longueur/];
const FAUSSES = [/patins/, /aire d'un carré/, /ralentit/, /petit frère/, /cuisson/, /arbre/, /livre/, /remise/];

module.exports = {
  'Lire une double règle graduée': (q) => { // on avance de graduation en graduation
    const [, h, y, x, z] = label(q).match(/en? haut, [^:]*: ([\d, ]+)\. .*?: ([\d\s\u202f\u00a0]+) est placé sous (\d+)\. .*?sous (\d+)/i) || label(q).match(/haut, [^:]*: ([\d, ]+)\. .*?: ([\d\s\u202f\u00a0]+) est placé sous (\d+)\. .*?sous (\d+)/);
    const H = h.split(', ').map(Number), saut = num(y) / H.indexOf(+x); let v = 0;
    for (let i = 0; H[i] < +z; i++) v += saut;
    return arrondi(v);
  },
  'Calculer, ou impossible à savoir ?': (q) => {
    const s = q.statement;
    if (!/vendues au poids|même rythme|même nombre/.test(s)) return q.options.map((t) => /ne peut pas/.test(t));
    const [a, b, c] = nombres(s), [x, y] = /billes|poids/.test(s) || /en \$\d+\$ min\. /.test(s) === false ? [a, b] : [b, a]; // quantité, valeur
    let v = 0; for (let k = 0; k < c; k += x) v += y;
    return q.options.map((t) => nombres(t)[0] === v);
  },
  'Utiliser « par minute » ou « le kilogramme »': (q) => {
    const [u, n] = nombres(sans(q)); let v = 0, k = 0;
    if (/Combien de (minutes|kilogrammes|paquets)/.test(q.statement)) { while (v < n) { v += u; k++; } return k; }
    for (; k < n; k++) v += u;
    return v;
  },
  'Repérer les situations de proportionnalité': (q, o) => o.multi(q, (t) => { const v = VRAIES.some((r) => r.test(t)), f = FAUSSES.some((r) => r.test(t)); if (v === f) throw new Error('situation inconnue : ' + t); return v; }),
  'Quel calcul donne le prix ?': (q) => { // chaque calcul est effectué, puis comparé au prix juste
    const [n, P, m] = nombres(q.statement);
    return q.options.map((t) => Math.abs(calcul(t) * n - P * m) < 1e-6);
  },
  'Lire un plan à l\'échelle': (q) => {
    const [, a, b, e, R] = label(q).match(/de (\d+) carreaux de long sur (\d+) carreaux de large.*segment de (\d+) carreaux? représente ([\d,\s\u202f\u00a0]+) m/);
    return arrondi((/\*\*longueur\*\*/.test(q.statement) ? +a : +b) / +e * num(R));
  },
  'Corriger l\'étiquette fausse': (q) => {
    const [X, Y] = q.statement.split('\n').filter((l) => /^\|.*\$/.test(l)).map(nombres);
    const i = X.findIndex((x, k) => X.filter((z, j) => j !== k && Math.abs(Y[j] * x - Y[k] * z) < 1e-6).length === 0), j = i ? 0 : 1;
    if (X.some((x, k) => k !== i && Math.abs(Y[k] * X[j] - Y[j] * x) > 1e-6)) throw new Error('plusieurs prix faux');
    return arrondi(Y[j] * X[i] / X[j]);
  },
  'Un parcours sur une carte': (q) => {
    const [, x, y, z, e, R] = label(q).match(/D : (\d+) carreaux.*?, (\d+) carreaux.*?puis (\d+) carreaux.*segment de (\d+) carreaux? représente ([\d,\s\u202f\u00a0]+) m/);
    return arrondi((+x + +y + +z) * (num(R) / 1000) / +e);
  },
  'Compter sans tout compter': (q) => { const N = nombres(sans(q)).filter((x, i) => !(/pièces/.test(q.statement) && x === 1)), [a, m, M] = N; return arrondi(M / (m / a)); },
  'Défi : une somme fixe à démasquer': (q) => { // essais : somme fixe entière et prix entier
    const [A, a, B, b, c] = nombres(q.statement), S = [];
    for (let f = 1; f < A; f++) for (let u = 1; u < A; u++) if (f + a * u === A && f + b * u === B) S.push([f, u]);
    if (S.length !== 1) throw new Error('plusieurs tarifs possibles');
    return /somme fixe, en euros/.test(q.statement) ? S[0][0] : S[0][0] + c * S[0][1];
  },
  'Défi : agrandir une pièce de puzzle': (q) => {
    const [, a, g, b, d] = label(q).match(/haut : (\d+) cm.*gauche : (\d+) cm.*bas : (\d+) cm.*droite : (\d+) cm/).map(Number), [, grand] = nombres(sans(q));
    const x = /\*\*du bas/.test(q.statement) ? b : /\*\*de gauche/.test(q.statement) ? g : d;
    return arrondi(x * grand / a);
  },
  'Défi : prévoir la durée d\'une marche': (q) => { const [e, R, n, , t] = nombres(sans(q)); return arrondi(n * t * R / (1000 * e)); },
  'Défi : retrouver le total': (q) => { // on essaie tous les totaux
    const [, p] = q.statement.match(/\$(\d+)\\,\\%\$/), partie = nombres(q.statement)[0];
    for (let n = 1; n < 1000; n++) if (n * p === partie * 100) return n;
    return null;
  }
};
