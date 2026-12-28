'use strict';
/** 6D2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (listes d'issues, essais, comptage case par case). */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const suite = (n) => Array.from({ length: n }, (_, i) => i + 1);
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const FR = /\\dfrac\{(\d+)\}\{(\d+)\}/g;
const frs = (s) => [...s.matchAll(FR)].map((m) => [+m[1], +m[2]]);
const net = (s) => s.replace(/\*\*|\$/g, '').replace(/\\,(?=\d{3})/g, '').replace(/\{,\}/g, ',');
const dec = (s) => Number(s.replace(',', '.'));
/** Numéros d'une liste qui réalisent la condition lue dans la phrase */
const garde = (t, L) => {
  const m = +(net(t).match(/(\d+)\s*\??$/) || [])[1];
  if (/impair/.test(t)) return L.filter((x) => /[13579]$/.test(x));
  if (/pair/.test(t)) return L.filter((x) => /[02468]$/.test(x));
  if (/multiple/.test(t)) return L.filter((x) => Number.isInteger(x / m));
  if (/plus grand que celui/.test(t)) return L.filter((x) => String(x)[1] > String(x)[0]);
  if (/plus grand que/.test(t)) return L.filter((x) => x - m > 0);
  if (/supérieure? ou égale?/.test(t)) return L.filter((x) => x - m >= 0);
  if (/strictement inférieure?/.test(t)) return L.filter((x) => m - x > 0);
  if (/égale? à/.test(t)) return L.filter((x) => x === m);
  throw new Error(`événement non lu : ${t}`);
};
/** Chances d'une situation « réussir ou non » : [favorables, total] */
const chances = (t) => {
  const N = net(t).match(/\d+/g).map(Number);
  if (/Tirer une bille/.test(t)) return [N[0], N[0] + N[1]];
  if (/ou moins/.test(t)) return [suite(N[1]).filter((f) => f <= N[0]).length, N[1]];
  if (/roue|ticket/.test(t)) return [N[1], N[0]];
  throw new Error(`situation non lue : ${t}`);
};

module.exports = {
  'Compter les issues sur un dessin': (q) => {
    const [R, K] = [/ronds : ([\d, ]+)/, /carrés : ([\d, ]+)/].map((re) => label(q).match(re)[1].split(', ').map(Number)), e = q.statement.match(/probabilité de tirer (.*?) \?/)[1];
    return irr((/carré/.test(e) ? K : /rond/.test(e) ? R : garde(e, [...R, ...K])).length, R.length + K.length);
  },
  'Lire une probabilité sur l\'échelle': (q) => {
    const n = +label(q).match(/en (\d+) parts/)[1], k = +label(q).match(/placé (\d+) grad/)[1];
    let v = 0; for (let i = 0; i < k; i++) v += (/pourcentage/.test(q.statement) ? 100 : 1) / n;
    return Math.round(v * 1e6) / 1e6;
  },
  'Deux possibilités, une chance sur deux ?': (q) => { const s = q.statement; return q.options.map((c) => { const [k, n] = chances(c), e = k - (n - k); return /\*\*moins/.test(s) ? e < 0 : /\*\*plus/.test(s) ? e > 0 : e === 0; }); },
  'Une roue à compléter': (q) => {
    const n = +label(q).match(/en (\d+) secteurs/)[1], deja = +(label(q).match(/(\d+) secteurs? (?:est|sont) colorié/) || [0, 0])[1], [[p, d]] = frs(q.statement);
    let k = 0; while ((deja + k) * d < p * n) k++;
    if ((deja + k) * d !== p * n) throw new Error('roue impossible');
    return k;
  },
  'Une même probabilité, plusieurs écritures': (q, o) => {
    const [, k, n] = q.statement.match(/a \$(\d+)\$ chances? sur \$(\d+)\$/).map(Number);
    return o.multi(q, (t) => { const s = net(t), [f] = frs(t); const v = f ? f[0] / f[1] : /chances?/.test(s) ? s.match(/\d+/g).map(Number).reduce((a, b) => a / b) : /%/.test(s) ? dec(s.match(/[\d,]+/)[0]) / 100 : dec(s.match(/[\d,]+/)[0]); return Math.abs(v * n - k) < 1e-9; });
  },
  'Après une longue série': (q) => {
    const s = net(q.statement), e = s.match(/Quelle est la probabilité (.*?) la fois/)[1];
    if (/pièce/.test(s)) return '1/2';
    if (/dé équilibré/.test(s)) { const n = +s.match(/à (\d+) faces/)[1], f = +e.match(/\d+/)[0]; return irr(suite(n).filter((x) => x === f).length, n); }
    if (/Un sac/.test(s)) { const [, a, b] = s.match(/contient (\d+) jetons gagnants et (\d+) jetons perdants/), S = [...Array(+a).fill('gagnant'), ...Array(+b).fill('perdant')]; return irr(S.filter((x) => e.includes(x)).length, S.length); }
    const [, n, k] = s.match(/a (\d+) secteurs égaux, dont (\d+)/).map(Number);
    return irr(k, n);
  },
  'Fréquence lue sur un diagramme': (q) => {
    const V = [...label(q).matchAll(/(rouge|bleu|vert|jaune)\D+?(\d+)/g)].map((m) => [m[1], +m[2]]), c = q.statement.match(/couleur \*\*(\S+)\*\*/)[1];
    const tours = V.flatMap(([n, e]) => Array(e).fill(n));
    return tours.filter((x) => x === c).length / tours.length;
  },
  'Deux roues et un tableau': (q) => {
    const s = net(q.statement), m = +s.match(/première roue a (\d+)/)[1], n = +s.match(/deuxième a (\d+)/)[1], L = [];
    for (let a = 1; a <= m; a++) for (let b = 1; b <= n; b++) L.push(/on multiplie/.test(s) ? a * b : a + b);
    return irr(garde(q.statement.match(/obtenir une? (?:somme|produit) (.*?) \?/)[1], L).length, L.length);
  },
  // on attend de chaque sac ses fréquences ; le bon est le plus proche des résultats
  'Quel sac a servi ?': (q) => {
    const B = net(q.statement).match(/Sorties([^\n]*)/)[1].replace(/<[^>]*>/g, ' ').match(/\d+/g).map(Number), N = B.reduce((a, b) => a + b);
    const E = q.options.map((c) => { const l = net(c).match(/\d+/g).map(Number), t = l.reduce((a, b) => a + b); return l.reduce((s, k, i) => s + Math.abs(k / t - B[i] / N), 0); }), min = Math.min(...E);
    if (min > 0.06 || E.filter((e) => e < 0.2).length > 1) throw new Error('choix trop proches');
    return E.map((e) => e === min);
  },
  'Défi : le stand de la kermesse': (q) => {
    const s = net(q.statement), [, n, k] = s.match(/à (\d+) secteurs égaux, dont (\d+)/).map(Number), m = +s.match(/partie coûte (\d+)/)[1], l = +s.match(/lot gagné coûte (\d+)/)[1], J = +s.match(/prévoit (\d+) parties/)[1];
    let caisse = 0; // chaque secteur sort aussi souvent que les autres
    for (let i = 0; i < J; i++) { caisse += m; if (i % n < k) caisse -= l; }
    return caisse;
  },
  'Défi : le sac mystère': (q) => {
    const [, lo, hi] = net(q.statement).match(/entre (\d+) et (\d+) boules/).map(Number), [[a, b], [c, d]] = frs(q.statement), S = [];
    for (let t = lo; t <= hi; t++) for (let r = 1; r < t; r++) for (let e = 1; r + e < t; e++) if (r * b === a * t && e * d === c * t) S.push(t - r - e);
    if (S.length !== 1) throw new Error('plusieurs sacs');
    return S[0];
  },
  'Défi : un nombre tiré en deux fois': (q) => {
    const s = net(q.statement), lit = (re) => s.match(re)[1].match(/\d/g), L = [];
    for (const d of lit(/dizaines parmi les cartons ([\d, et]+)/)) for (const u of lit(/unités parmi les cartons ([\d, et]+)/)) L.push(Number(d + u));
    return irr(garde(q.statement.match(/probabilité d'obtenir (.*?) \?/)[1], L).length, L.length);
  },
  'Défi : que dit cette série de lancers ?': (q, o) => {
    const [, N, n] = net(q.statement).match(/lance (\d+) fois un dé équilibré à (\d+) faces/).map(Number), c = +net(q.statement).match(/sort (\d+) fois/)[1];
    return o.multi(q, (t) => {
      const s = net(t);
      if (/plus (grande|petite) que sa/.test(s)) return /grande/.test(s) === c * n > N;
      if (/La fréquence/.test(s)) return Math.abs(dec(s.match(/est ([\d,]+)/)[1].replace(/,$/, '')) * N - c) < 1e-9;
      if (/Au lancer suivant/.test(s)) return /toujours une chance/.test(s) && +s.match(/sur (\d+)/)[1] === n;
      if (/nouveaux lancers/.test(s)) { const J = +s.match(/Sur (\d+)/)[1], a = +s.match(/environ (\d+)/)[1]; return a * n === J; }
      if (/En \d+ lancers/.test(s)) return /possible de ne jamais/.test(s);
      throw new Error(`affirmation non lue : ${t}`);
    });
  }
};
