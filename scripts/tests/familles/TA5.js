'use strict';
/** TA5 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (valeurs approchées, balayage, essais successifs). */

const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const sansFigure = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, '');
const N = (s) => +String(s).replace(/\{,\}/g, '.').replace(/\\,/g, '').replace(',', '.').replace(/\s/g, '');

/** Expression LaTeX en x (ou n, h) -> fonction numérique */
const calcul = (t, v = 'x') => {
  let s = t.replace(/\{,\}/g, '.').replace(/\\left|\\right|\\,/g, '').replace(/\\ln ([a-zA-Z])/g, '\\ln($1)');
  for (let i = 0; i < 3; i++) s = s.replace(/\\[dt]?frac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, '(($1)/($2))');
  s = s.replace(/\\times/g, '*').replace(/\^\{([^}]*)\}/g, '^($1)').replace(/\^([\dxn])/g, '^($1)').replace(/\\ln/g, 'L').replace(/\s+/g, '');
  s = s.replace(/([\d)xne])(?=[(Lxne])/g, '$1*').replace(/\^/g, '**').replace(/(^|[^\d)xne*])-(?=\S)/g, '$1(-1)*').replace(/\*\*\*/g, '**').replace(/L\*/g, 'L');
  return new Function(v, 'e', `const L = Math.log; return ${s};`);
};
const f = (t, v) => { const g = calcul(t, v); return (x) => g(x, Math.E); };
const dansDollars = (c) => c.replace(/^\$|\$$/g, '');
const irr = (x, max = 60) => { for (let d = 1; d <= max; d++) if (Math.abs(x * d - Math.round(x * d)) < 1e-4) return d === 1 ? String(Math.round(x)) : `${Math.round(x * d)}/${d}`; return null; };
/** Abscisse du maximum de g sur ]a ; b[, par trisection en échelle logarithmique */
const sommet = (g, a, b) => { let [u, v] = [Math.log(a), Math.log(b)]; for (let i = 0; i < 200; i++) { const p = u + (v - u) / 3, q = v - (v - u) / 3; if (g(Math.exp(p)) < g(Math.exp(q))) u = p; else v = q; } return Math.exp((u + v) / 2); };

module.exports = {
  'Encadrer un logarithme entre deux entiers': (q) => { const c = N(q.statement.match(/n < \\ln\((.*?)\) </)[1]); let n = -8; while (Math.exp(n + 1) <= c) n++; return n; },
  'Signe d\'un nombre écrit avec un logarithme': (q, o) => o.multi(q, (t) => f(t.match(/\$(.*?)\$/)[1])(1) < 0),
  'Équation avec un logarithme ou une exponentielle': (q) => {
    const [, g, d] = q.statement.match(/l'équation \$(.*?) = (.*?)\$/), h = f(g), k = N(d);
    return q.options.map((c) => { if (!/x = /.test(c)) return /e\^/.test(g) && k <= 0; const x = f(dansDollars(c).replace('x = ', ''))(0); return Number.isFinite(x) && Math.abs(h(x) - k) < 1e-9; });
  },
  'Symétrie des courbes de ln et de exp': (q) => {
    const s = sansFigure(q.statement), [a, b] = s.match(/au dixième, sont \$\((.*?) ; (.*?)\)\$/).slice(1).map(N), surLn = !/A\$ est sur la courbe de \$\\ln\$/.test(s);
    return q.options.map((c) => {
      const t = dansDollars(c), p = t.match(/^\((.*?) ; (.*?)\)$/), l = t.match(/^\\ln\((.*?)\) \\approx (.*)$/), e = t.match(/^e\^\{(.*?)\} \\approx (.*)$/), pres = (x, y) => Math.abs(x - y) < 0.051;
      const [x, y] = (p || l || e).slice(1).map(N);
      return p ? (surLn ? x > 0 && pres(Math.log(x), y) : pres(Math.exp(x), y)) : l ? pres(Math.log(x), y) : pres(Math.exp(x), y);
    });
  },
  // recherche du seul couple d'entiers qui convient
  'Décomposer un logarithme': (q) => {
    const [, g, p, r] = q.statement.match(/Écrire \$(.*?)\$ sous la forme \$a\\ln\((\d)\) \+ b\\ln\((\d)\)/), v = f(g)(0);
    for (let a = -9; a <= 9; a++) for (let b = -9; b <= 9; b++) if (Math.abs(a * Math.log(p) + b * Math.log(r) - v) < 1e-9) return `(${a};${b})`;
    return null;
  },
  // on teste les demi-entiers
  'Ensemble de définition d\'une somme de logarithmes': (q) => {
    const [u, v] = q.statement.match(/f\(x\) = \\ln\((.*?)\) \+ \\ln\((.*?)\)\$/).slice(1).map((t) => f(t)), ok = [];
    for (let x = -40; x <= 40; x++) if (u(x + 0.5) > 0 && v(x + 0.5) > 0) ok.push(x);
    const a = ok[0], b = ok[ok.length - 1] + 1;
    return `]${a === -40 ? '-∞' : a};${b === 41 ? '+∞' : b}[`;
  },
  'Décibels et pH': (q) => {
    const s = q.statement, son = /dB/.test(s), n = (r) => { const m = s.match(r); return m && N(m[1]); };
    const niveau = son ? (i) => 10 * Math.log10(i) : (c) => -Math.log10(c), inverse = son ? (l) => 10 ** (l / 10) : (p) => 10 ** -p;
    const [, a, b] = s.match(/passe de \$(\d+)\$(?: dB)? à \$(\d+)\$/) || [];
    if (a) return Math.round(inverse(+b) / inverse(+a));
    const m = n(/par \$([\d\\,]+)\$/), l = n(/(?:était de|est de|égal à) \$(\d+)\$/);
    return Math.round(niveau(/divis/.test(s) ? inverse(l) / m : inverse(l) * m) * 1e6) / 1e6;
  },
  // valeurs de plus en plus proches de la borne
  'Limite avec un logarithme': (q) => {
    const [, ou, e] = q.statement.match(/\\lim\\limits_\{x \\to (.*?)\} (.*?)\$\./), h = f(e), X = ou.includes('infty') ? [1e6, 1e10] : [1e-5, 1e-8], [u, v] = X.map(h), k = Math.abs(v) > 1e3 && Math.abs(v) > Math.abs(u) ? (v > 0 ? 'inf' : '-inf') : v;
    return q.options.map((c) => { const t = dansDollars(c); return /infty/.test(t) ? (/^-/.test(t) ? '-inf' : 'inf') === k : typeof k === 'number' && Math.abs(f(t)(0) - k) < 1e-3; });
  },
  'Extremum d\'une fonction avec un logarithme': (q) => { const h = f(q.statement.match(/f\(x\) = (.*?)\$/)[1]), s = /admet un minimum/.test(q.statement) ? -1 : 1; return irr(sommet((x) => s * h(x), 1e-3, 1e3)); },
  'Changer d\'inconnue avec ln ou exp': (q) => {
    const h = f(q.statement.match(/équation \$(.*?) = 0\$/)[1]);
    if (/couple/.test(q.statement)) { const R = []; for (let p = -12; p <= 12; p++) if (Math.abs(h(Math.exp(p))) < 1e-6) R.push(p); return `(${R.join(';')})`; }
    for (let k = 1; k < 60; k++) if (Math.abs(h(Math.log(k))) < 1e-6) return k;
    return null;
  },
  // chaque ligne est contrôlée à partir de l'énoncé et de la ligne précédente
  'Trouver l\'erreur : équation ou inéquation avec ln': (q) => {
    const s = q.statement, l = (i) => s.match(new RegExp(`Ligne ${i}\\*\\* : (.*)`))[1], eq = s.match(/\\ln\(x\) \+ \\ln\(x \+ (\d+)\) = \\ln\((\d+)\)/);
    if (eq) {
      const [a, b] = eq.slice(1).map(Number), R = []; for (let x = -60; x <= 60; x++) if (x * (x + a) === b) R.push(x);
      if (+l(1).match(/donc \$x > (-?\d+)\$/)[1] !== 0) return 1;
      const g = f(l(2).match(/\\ln\((.*)\)\$/)[1]); if (Math.abs(g(3) - 3 * (3 + a)) > 1e-9) return 2;
      if ([...l(3).split('solution')[1].matchAll(/x = (-?\d+)\$/g)].some((m) => !R.includes(+m[1]))) return 3;
      return l(4).match(/\\\{(.*)\\\}/)[1] === String(R.filter((x) => x > 0)[0]) ? 0 : 4;
    }
    const [k, A] = s.match(/que \$(.*?)\^n \\le (.*?)\$/).slice(1).map(N);
    if (!/\\le \\ln\([^)]*\)\$\.$/.test(l(1))) return 1;
    if (!/est négatif/.test(l(2)) || !/n \\ge/.test(l(2))) return 2;
    if (Math.abs(N(l(3).match(/approx (.*?)\$/)[1]) - Math.log(A) / Math.log(k)) > 0.006) return 3;
    let n = 0; while (k ** n > A) n++;
    return +l(4).match(/ge (\d+)/)[1] === n ? 0 : 4;
  },
  // on avance d'une unité de temps à la fois
  'Demi-vie et temps d\'attente': (q) => { const T = N(q.statement.match(/est de \$(.*?)\$/)[1]), p = N(q.statement.match(/moins de \$(\d+)/)[1]) / 100; let n = 0; while (0.5 ** (n / T) >= p) n++; return n; },
  // changements de signe sur une échelle logarithmique ; une valeur atteinte sans changement de signe est un extremum
  'Nombre de solutions d\'une équation avec ln': (q) => {
    const [, g, d] = q.statement.match(/l'équation \$(.*) = (-?\d+)\$/), h = f(g), k = +d, v = (i) => h(Math.exp(i / 400 + 0.000713)) - k; let c = 0;
    for (let i = -16000; i < 6000; i++) if (v(i) * v(i + 1) < 0) c++;
    if (c) return c;
    let m = Infinity; for (let i = -16000; i < 6000; i++) m = Math.min(m, Math.abs(v(i)));
    return m < 1e-3 ? 1 : 0;
  },
  // on ajoute les intensités une par une
  'Combien de machines sans dépasser le seuil ?': (q) => { const [, a] = q.statement.match(/bruit de \$(\d+)\$/), [, b] = q.statement.match(/dépasser \$(\d+)\$/), I = 10 ** (a / 10), M = 10 ** (b / 10); let n = 0, s = 0; while (s + I <= M) { s += I; n++; } return n; },
  'Rectangle d\'aire maximale sous une courbe': (q) => { const h = f(q.statement.match(/d'équation \$y = (.*?)\$/)[1]); return irr(Math.log(sommet((x) => x * h(x), 1e-3, 1e3)), 9); },
  // place de chaque étape dans le raisonnement, reconnue à son contenu
  'Démonstration du cours à reconstituer': (q) => {
    const P = [...q.statement.matchAll(/\*\*([A-F])\.\*\* (.*)/g)].map((m) => [m[1], m[2]]), rang = [[/Par définition du logarithme/, 1], [/On dérive les deux membres/, 2], [/Dans ce résultat/, 3], [/on divise par/, 4], [/on pose/, 1], [/On remplace dans/, 2], [/Dans cette nouvelle/, 3], [/limite connue/, 4], [/On définit/, 1], [/On dérive cette/, 2], [/Cette dérivée a le signe/, 3], [/D'après ces variations/, 4], [/Ce minimum/, 5], [/réel quelconque/, 1], [/équivaut à/, 2], [/D'après cette équivalence/, 3], [/Tout intervalle/, 4]];
    return P.map(([l, t]) => [l, rang.find(([r]) => r.test(t))[1]]).sort((a, b) => a[1] - b[1]).map(([l]) => l).join('');
  }
};
