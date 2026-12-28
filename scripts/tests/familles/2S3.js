'use strict';
/** 2S3 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const num = (t) => Number(String(t).replace(/\\,|[\s\u202f\u00a0]/g, '').replace(/\{,\}|,/, '.'));
const lu = (q, re) => { const m = q.statement.match(re); if (!m) throw new Error(`2S3 : ${re} introuvable`); return m.slice(1).map(num); };
const code = (q) => q.statement.match(/```python\n([\s\S]*?)```/)[1];
const ar = (x) => Math.round(x * 1e9) / 1e9;
/** Part des tirages, sur une grille fine et régulière, qui rendent vraie une condition Python simple */
const part = (c) => {
  const m = c.match(/(random\(\)|randint\((\d+), (\d+)\)) (<=|>=|==|<|>) ([\d.]+)/), v = +m[5];
  const l = m[2] ? Array.from({ length: m[3] - m[2] + 1 }, (_, i) => +m[2] + i) : Array.from({ length: 10000 }, (_, i) => (i + 0.5) / 10000);
  return l.filter((x) => ({ '<=': x <= v, '>=': x >= v, '==': x === v, '<': x < v, '>': x > v })[m[4]]).length / l.length;
};
/** Exécute la fonction simule(n) avec des résultats de test imposés ; renvoie null en cas d'erreur Python */
const simule = (L, n, R) => {
  const v = { n }, val = (e) => { const [a, op, b] = e.trim().split(' '), x = (t) => { const r = /^[\d.]+$/.test(t) ? +t : v[t]; if (r === undefined) throw new Error(t); return r; }; return op === '+' ? x(a) + x(b) : op === '-' ? x(a) - x(b) : op === '/' ? x(a) / x(b) : x(a); };
  const aff = (t) => { const [a, e] = t.trim().split(' = '); v[a] = val(e); };
  try {
    aff(L[1]); let k = 0; const b = L[2].match(/range\((?:(\d+), )?(\w+|[\d.]+)\)/), tour = () => { if (k > 50) throw new Error('sans fin'); if (R[k++ % R.length]) aff(L[4]); };
    if (b) { const fin = val(b[2]); if (!Number.isInteger(fin)) return null; for (let i = +(b[1] || 0); i < fin; i++) { v.i = i; tour(); } } else while (v.c < v.n) tour();
    return val(L[5].replace('return', ''));
  } catch (e) { return null; }
};
const ESSAIS = [[4, [1, 0, 1, 1]], [3, [0, 1, 1]], [5, [1, 0, 0, 1, 0]], [2, [1, 1]], [6, [0, 0, 1, 1, 0, 1]]];
const juste = (L, freq) => ESSAIS.every(([n, R]) => { const s = R.filter(Boolean).length; return simule(L, n, R) === (freq ? s / n : s); });

module.exports = {
  'Fréquence lue au fil des essais': (q) => {
    const P = [...label(q).matchAll(/près (\d+) : (\d(?:,\d+)?)/g)].map((m) => [+m[1], num(m[2])]);
    if (/vaut-elle/.test(q.statement)) { const [f] = lu(q, /vaut-elle \$([\d{},]+)\$/), l = P.filter((p) => p[1] === f); return l.length === 1 ? l[0][0] : NaN; }
    const [n] = lu(q, /observée après \$(\d+)\$/); return P.find((p) => p[0] === n)[1];
  },
  'Fréquence, probabilité ou effectif ?': (q) => {
    const v = q.statement.match(/le nombre \$(.*?)\$/)[1], [n] = lu(q, /On lance \$(\d+)\$/), [k] = lu(q, /On obtient \$(\d+)\$/);
    const f = v.match(/\{(\d+)\}\{(\d+)\}/);
    return q.options.map((o) => (f ? (+f[1] === k && +f[2] === n ? /fréquence/ : /probabilité/) : +v === k ? /nombre de succès/ : /taille/).test(o));
  },
  'Quelle condition simule ce hasard ?': (q) => { const [p] = lu(q, /probabilité \$([\d{},]+)\$/); return q.options.map((c) => Math.abs(part(c) - p) < 1e-6); },
  'Prévoir un nombre de succès': (q) => {
    const s = q.statement, [n] = lu(q, /\$([\d\\,]+)\$ fois/); let U;
    if (/dé équilibré/.test(s)) U = [1, 2, 3, 4, 5, 6].map((x) => (/pas \$1\$/.test(s) ? x !== 1 : /ou \$6\$/.test(s) ? x > 4 : x === 6));
    else if (/roue/.test(s)) { const [t, g] = lu(q, /à \$(\d+)\$ secteurs égaux, dont \$(\d+)\$/); U = Array.from({ length: t }, (_, i) => i < g); }
    else { const [a, b] = lu(q, /contient \$(\d+)\$ boules rouges et \$(\d+)\$/); U = Array.from({ length: a + b }, (_, i) => i < a); }
    let r = 0; for (let i = 0; i < n; i++) if (U[i % U.length]) r++; return r;
  },
  'Dérouler une simulation à la main': (q) => {
    const c = code(q), l = q.statement.split("dans l'ordre :")[1].split('Quel nombre')[0].match(/\d+(?:\{,\}\d+)?/g).map(num), m = c.match(/if .*? (<|>=) ([\d.]+):/);
    if (l.length !== +c.match(/range\((\d+)\)/)[1]) return NaN;
    let k = 0; for (const v of l) if (m[1] === '<' ? v < +m[2] : v >= +m[2]) k++;
    const d = c.match(/print\(c \/ (\d+)\)/); return ar(d ? k / d[1] : k);
  },
  // les nuages sont rangés par étendue ; on compte combien de tailles sont plus petites
  "Reconnaître la taille d'un échantillon": (q) => {
    const E = [...label(q).matchAll(/Nuage (\d) : de (\d(?:,\d+)?) à (\d(?:,\d+)?)/g)].map((m) => [+m[1], num(m[3]) - num(m[2])]).sort((a, b) => b[1] - a[1]);
    const [n] = lu(q, /de taille \$([\d\\,]+)\$ \?/), rang = [10, 60, 400, 2500].filter((x) => x < n).length;
    return q.options.map((o) => o === `Le nuage ${E[rang][0]}`);
  },
  // chaque choix est placé dans la fonction, qui est exécutée
  'Compléter une fonction de simulation': (q) => {
    const L = code(q).trimEnd().split('\n'), j = L.findIndex((t) => /\.\.\.$/.test(t)), freq = /\*\*la fréquence\*\*/.test(q.statement);
    return q.options.map((o) => juste(L.map((t, i) => (i === j ? o.replace(/`/g, '') : t)), freq));
  },
  'Estimer un effectif dans une population': (q) => { const l = [...q.statement.matchAll(/\$([\d\\,]+)\$/g)].map((m) => num(m[1])); let r = 0; while (r * l[1] < l[2] * l[0]) r++; return r * l[1] === l[2] * l[0] ? r : NaN; },
  'Après un début exceptionnel': (q) => {
    const s = q.statement, [n1] = lu(q, /On lance \$(\d+)\$/), [k] = lu(q, /on obtient \$(\d+)\$/), [n2] = lu(q, /encore \$(\d+)\$/), [N] = lu(q, /Sur les \$(\d+)\$/);
    const f = /pièce/.test(s) ? 2 : /à \$(\d+)\$ faces/.test(s) ? lu(q, /à \$(\d+)\$ faces/)[0] : 6;
    let c = k; for (let i = 0; i < n2; i++) if (i % f === 0) c++; return n1 + n2 === N && n2 % f === 0 ? c : NaN;
  },
  'Part des échantillons proches de p': (q) => {
    const F = label(q).split(' : ')[1].replace(/\.$/, '').split(' ; ').map(num), [n] = lu(q, /n = (\d+)\$/), [p] = lu(q, /p = ([\d{},]+)\$/), [N] = lu(q, /simulé \$(\d+)\$/);
    return F.length === N ? ar(100 * F.filter((f) => n * (f - p) * (f - p) <= 1 + 1e-9).length / N) : NaN; // écart au carré : au plus 1/n
  },
  "La ligne fausse d'une simulation": (q) => {
    const L = code(q).trimEnd().split('\n').map((t) => t.replace(/\s*# \d$/, '')), s = q.statement;
    const p = /du \$6\$/.test(s) ? 1 / 6 : /au moins égal à \$5\$/.test(s) ? 1 / 3 : lu(q, /probabilité \$([\d{},]+)\$/)[0], bonnes = ['', 'c = 0', 'for i in range(n):', '', 'c = c + 1', 'return c / n'];
    if (Math.abs(part(L[3]) - p) > 1e-6) return juste(L, true) ? 4 : NaN;
    const l = [2, 3, 5, 6].filter((j) => juste(L.map((t, i) => (i === j - 1 ? bonnes[i] : t)), true)); return juste(L, true) || l.length !== 1 ? NaN : l[0];
  },
  'Une aire mesurée au hasard': (q) => { const [l, h] = lu(q, /de \$(\d+)\$ \S+ sur \$(\d+)\$/), [n] = lu(q, /place \$([\d\\,]+)\$/), [k] = lu(q, /hasard sur ce rectangle : \$([\d\\,]+)\$/); return ar(l * h / n * k); },
  // on essaie tous les nombres de succès possibles
  "Passer d'une fréquence à une autre": (q) => {
    const D = [...q.statement.matchAll(/\$([\d{},]+)\$/g)].map((m) => num(m[1])), [f, n, F, N] = /Elle vaut/.test(q.statement) ? D : [D[1], D[0], D[3], D[2]], l = [];
    for (let k = 0; k <= n; k++) if (Math.abs(k / n - f) < 1e-9) for (let x = 0; x <= N - n; x++) if (Math.abs((k + x) / N - F) < 1e-9) l.push(x);
    return l.length === 1 ? l[0] : NaN;
  },
  // toutes les séries possibles sont écrites une fois
  'Après une série de résultats identiques': (q) => {
    const s = q.statement, [N, L] = lu(q, /simule \$([\d\\,]+)\$ séries de \$(\d+)\$/), d = /pièce/.test(s) ? 2 : /à \$\d+\$ faces/.test(s) ? lu(q, /à \$(\d+)\$ faces/)[0] : 6, l = ['', '', 'deux', 'trois', 'quatre', 'cinq'].indexOf(s.match(/commencent par (\S+) fois/)[1]), pareil = /une fois de plus/.test(s);
    let c = 0; for (let i = 0; i < d ** L; i++) { const t = i.toString(d).padStart(L, '0'); if (/^0*$/.test(t.slice(0, l)) && (t[L - 1] === '0') === pareil) c++; }
    return L === l + 1 ? N * c / d ** L : NaN;
  },
  'Retrouver le contenu le plus plausible': (q) => {
    const [R] = lu(q, /contient \$(\d+)\$/), [n] = lu(q, /On tire \$([\d\\,]+)\$/), [k] = lu(q, /On obtient \$([\d\\,]+)\$/);
    return Array.from({ length: 60 }, (_, i) => i + 1).reduce((m, v) => (k * Math.log(R / (R + v)) + (n - k) * Math.log(v / (R + v)) > k * Math.log(R / (R + m)) + (n - k) * Math.log(m / (R + m)) ? v : m), 1); // vraisemblance la plus grande
  },
  'Remplacer deux dés par un seul tirage': (q) => {
    const t = code(q).match(/gagne = (.*)/)[1], six = [1, 2, 3, 4, 5, 6], c = (x, o, y) => ({ '>=': x >= y, '<=': x <= y, '==': x === y, '<': x < y })[o];
    const vrai = (a, b) => { const m = t.match(/^(a \+ b|abs\(a - b\)|max\(a, b\)) (\S+) (\d+)$/); if (m) return c(m[1] === 'a + b' ? a + b : m[1][0] === 'a' ? Math.abs(a - b) : Math.max(a, b), m[2], +m[3]); const w = +t.match(/^a == (\d) or b == \1$/)[1]; return a === w || b === w; };
    const p = six.flatMap((a) => six.map((b) => vrai(a, b))).filter(Boolean).length / 36;
    return q.options.map((x) => { const m = x.match(/^`(2 \* )?randint\((\d+), (\d+)\) (\S+) (\d+)`$/), l = Array.from({ length: m[3] - m[2] + 1 }, (_, i) => (+m[2] + i) * (m[1] ? 2 : 1)); return Math.abs(l.filter((y) => c(y, m[4], +m[5])).length / l.length - p) < 1e-9; });
  },
  'Réussir à la suite pour remonter': (q) => { const [k, n] = lu(q, /réussi \$(\d+)\$ de ses \$(\d+)\$/), [t] = lu(q, /atteigne \$([\d{},]+)\$/); let x = 0; while ((k + x) / (n + x) < t - 1e-12) x++; return x; },
  'Une observation face aux simulations': (q) => {
    const B = [...label(q).split('simulations : ')[1].matchAll(/(\d+) : (\d+)/g)].map((m) => [+m[1], +m[2]]), [v] = lu(q, /en gagne \$(\d+)\$/), [N] = lu(q, /On simule \$(\d+)\$/), moins = /\*\*au moins\*\*/.test(q.statement);
    return B.reduce((s, b) => s + b[1], 0) === N ? ar(100 - 100 * B.filter((b) => (moins ? b[0] < v : b[0] > v)).reduce((s, b) => s + b[1], 0) / N) : NaN;
  },
  // on essaie toutes les proportions : combien de « oui » chacune donnerait-elle ?
  'Un sondage qui garde le secret': (q) => { const [N] = lu(q, /question à \$([\d\\,]+)\$/), [k] = lu(q, /recueille \$([\d\\,]+)\$/), a = /pièce/.test(q.statement) ? 1 / 2 : 2 / 6; for (let t = 0; t <= 100; t++) if (Math.abs(N * (a + (1 - a) * t / 100) - k) < 1e-6) return t; return NaN; },
  'Compter des animaux sans les voir tous': (q) => { const [M] = lu(q, /On attrape \$(\d+)\$/), [n, m] = lu(q, /au hasard \$(\d+)\$ \S+ : \$(\d+)\$/); let N = M; while (M / N > m / n + 1e-12) N++; return N; },
  'Deux contrôles, deux verdicts ?': (q) => {
    const D = [...q.statement.matchAll(/\| (?:1er|2e) \| \$([\d\\,]+)\$ \| \$\[([\d{},]+) ; ([\d{},]+)\]\$ \| \$([\d\\,]+)\$/g)].map((m) => { const [n, a, b, k] = m.slice(1).map(num); return k < a * n || k > b * n; });
    const bon = D[0] ? (D[1] ? 'Les deux' : 'Le premier seulement') : D[1] ? 'Le second seulement' : 'Aucun des deux'; return q.options.map((o) => o === bon);
  }
};
