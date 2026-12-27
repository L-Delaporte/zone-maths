'use strict';
/** 4D2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par énumération des issues ou par essais. */
const FR = /\\dfrac\{(\d+)\}\{(\d+)\}/g;
const frs = (s) => [...s.matchAll(FR)].map((m) => [+m[1], +m[2]]);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const DE = [1, 2, 3, 4, 5, 6], COUPLES = DE.flatMap((i) => DE.map((j) => [i, j]));
const arrondi = (x) => Math.round(x * 1e6) / 1e6;

/** Une phrase devient un test sur une issue : nombre du dé, couleur, ou nombre de succès parmi n */
const phrase = (t, n) => {
  const k = +(t.match(/\$(\d+)\$/) || [])[1];
  if (/^tirer/.test(t)) { const l = [...t.matchAll(/boule (\w+)/g)].map((m) => m[1]); return (x) => l.includes(x); }
  if (/^au moins une/.test(t)) return /manque|ne germe pas|en panne/.test(t) ? (x) => n - x >= 1 : (x) => x >= 1;
  if (/^aucune/.test(t)) return (x) => x === 0;
  if (/^toutes/.test(t)) return (x) => x === n;
  if (/^une seule/.test(t)) return (x) => x === 1;
  if (/n'est pas un multiple/.test(t)) return (x) => x % 3 > 0;
  if (/multiple de/.test(t)) return (x) => x % 3 === 0;
  if (/impair/.test(t)) return (x) => x % 2 === 1;
  if (/pair/.test(t)) return (x) => x % 2 === 0;
  if (/différent/.test(t)) return (x) => x !== k;
  if (/ou moins/.test(t)) return (x) => x <= k;
  if (/ou plus/.test(t)) return (x) => x >= k;
  if (/plus de/.test(t)) return (x) => x > k;
  if (/moins de/.test(t)) return (x) => x < k;
  if (/\$ ou \$/.test(t)) return (x) => x === 1 || x === 2;
  if (/^obtenir \$\d+\$$/.test(t)) return (x) => x === k;
  throw new Error(`phrase non lue : ${t}`);
};

/** Pari sur deux dés : test sur un couple */
const pari = (t) => {
  const k = +(t.match(/\$(\d+)\$/) || [])[1];
  if (/^La somme/.test(t)) return ([i, j]) => (/ou plus/.test(t) ? i + j >= k : /ou moins/.test(t) ? i + j <= k : i + j === k);
  if (/double/.test(t)) return ([i, j]) => i === j;
  if (/écart/.test(t)) return ([i, j]) => i - j === k || j - i === k;
  if (/impairs/.test(t)) return ([i, j]) => (i * j) % 2 === 1;
  if (/au moins un/.test(t)) return (c) => c.includes(k);
  if (/exactement un/.test(t)) return (c) => c.filter((x) => x === k).length === 1;
  if (/plus petits que/.test(t)) return (c) => Math.max(...c) < k;
  throw new Error(`pari non lu : ${t}`);
};

module.exports = {
  // le contraire : pour chaque issue, exactement une des deux phrases est vraie
  'Dire l\'événement contraire en français': (q) => {
    const s = q.statement, de = s.match(/dé équilibré à \$(\d+)\$/), n = +(s.match(/\$(\d+)\$/) || [])[1];
    const U = de ? Array.from({ length: n }, (_, i) => i + 1) : /^Un sac/.test(s) ? s.match(/boules (.*?)\. On/)[1].split(/, | et /).map((c) => c.replace(/s$/, '')) : Array.from({ length: n + 1 }, (_, i) => i);
    const A = phrase(s.match(/contraire de « (.*?) » \?/)[1], n);
    return q.options.map((t) => { const B = phrase(t.replace(/^«\s|\s»$/g, ''), n); return U.every((x) => A(x) !== B(x)); });
  },
  'Nombres qui peuvent être une probabilité': (q, o) => o.multi(q, (t) => { const f = frs(t)[0], v = f ? f[0] / f[1] : o.num(t.replace(/\\,\\%/, '')) / (/%/.test(t) ? 100 : 1); return v >= 0 && v <= 1; }),
  'Boules numérotées : lire et compter': (q) => {
    const L = [...label(q).matchAll(/(\d+) (bleue|orange|verte)/g)].map((m) => [+m[1], m[2]]), s = q.statement.split('</svg>')[1];
    const c = (s.match(/(?:soit|soit pas) (bleue|orange|verte)/) || [])[1], k = +(s.match(/plus grand que \$(\d+)\$/) || [])[1];
    const ok = ([i, x]) => (k ? i > k : /ne soit pas/.test(s) ? x !== c : /nombre pair/.test(s) ? x === c && !(i & 1) : x === c);
    return irr(L.filter(ok).length, L.length);
  },
  // angle : on ajoute degré par degré jusqu'à la bonne part du tour
  'Fabriquer une roue : retrouver un angle': (q, o) => { const m = o.grab(q.statement, /doit être égale à \$([\d{},]+)(\\,\\%)?\$/), p = o.num(m[1]) / (m[2] ? 100 : 1); let a = 0; while (a / 360 < p - 1e-9) a++; return /secteur « perdu » \?/.test(q.statement) ? 360 - a : a; },
  'Tirer au sort un élève dans un diagramme': (q, o) => {
    const eleves = [...label(q).split(' : ').slice(1).join(' : ').matchAll(/(\d) : (\d+)/g)].flatMap((m) => Array(+m[2]).fill(+m[1])), [, t, k] = o.grab(q.statement, /qu'il ait (au moins|au plus|plus de) \$(\d)\$/);
    return irr(eleves.filter((x) => (t === 'au moins' ? x >= +k : t === 'au plus' ? x <= +k : x > +k)).length, eleves.length);
  },
  // comparaison par produits en croix
  'Quel sac choisir pour gagner ?': (q, o) => {
    const l = (n) => [...o.grab(q.statement, new RegExp(`\\| jetons ${n} \\|(.*)`))[1].matchAll(/\$(\d+)\$/g)].map((m) => +m[1]), g = l('gagnants'), p = l('perdants'), N = ['bleu', 'rouge', 'vert'];
    const mieux = (i, j) => g[i] * p[j] - g[j] * p[i], egal = mieux(0, 1) === 0 && mieux(1, 2) === 0;
    return q.options.map((t) => (/même chance/.test(t) ? egal : [0, 1, 2].every((j) => j === N.findIndex((n) => t.includes(n)) || mieux(N.findIndex((n) => t.includes(n)), j) > 0)));
  },
  // chaque ligne est jugée seule, puis on garde la première fausse
  'Pour aller plus loin : la première ligne fausse': (q) => {
    const s = q.statement, L = [1, 2, 3].map((i) => s.split(`**Ligne ${i}** : `)[1].split('\n')[0]);
    let ok;
    if (/deux dés/.test(s)) {
      const k = +s.match(/la somme soit \$(\d+)\$/)[1], bons = COUPLES.filter(([i, j]) => i + j === k), cites = [...L[1].matchAll(/\((\d) ; (\d)\)/g)].length, f = frs(L[2])[0];
      ok = [/36\$ issues/.test(L[0]), cites === bons.length, f[0] * 36 === f[1] * bons.length];
    } else if (/au moins une fois \?/.test(s)) {
      const n = +s.match(/a \$(\d+)\$ secteurs/)[1], J = Array.from({ length: n * n }, (_, i) => [i % n, Math.floor(i / n)]), g = J.filter((c) => c.includes(0)).length, f = frs(L[2]).pop();
      ok = [/est « perdre les deux fois »/.test(L[0]), frs(L[1]).pop().join() === (/deux fois/.test(L[1]) ? [n * n - g, n * n] : [n - 1, n]).join(), f[0] * n * n === f[1] * g];
    } else if (/deux fois rouge/.test(s)) {
      const [, n, a] = s.match(/a \$(\d+)\$ secteurs égaux, dont \$(\d+)\$/).map(Number), f = frs(L[2])[0];
      ok = [frs(L[0])[0].join() === [a, n].join(), /\\times/.test(L[1]), f[0] * n * n === f[1] * a * a];
    } else {
      const [a, b] = [...s.matchAll(/\$(\d+)\$ boules? (?:rouge|noire)/g)].map((m) => +m[1]), n = a + b, juste = ([x, y]) => x * n * n === y * a * b;
      ok = [juste(frs(L[0]).pop()), juste(frs(L[1]).pop()), /\} \+ \\dfrac/.test(L[2])];
    }
    return ok.indexOf(false) + 1;
  },
  // on essaie toutes les compositions possibles du sac
  'Retrouver les boules d\'une couleur': (q, o) => {
    const n = +o.grab(q.statement, /contient \$(\d+)\$ boules/)[1], [[a, b], [c, d]] = frs(q.statement), S = [];
    for (let r = 0; r <= n; r++) for (let v = 0; r + v <= n; v++) if (r * b === n * a && (r + v) * d === n * c) S.push(v);
    if (S.length !== 1) throw new Error('composition non unique');
    return S[0];
  },
  // cent couples (dixièmes de la première roue ; dixièmes de la seconde)
  'Pour aller plus loin : compléter et lire un arbre': (q, o) => {
    const m = o.grab(label(q), /Première roue : G, ([\d,]+) ; P, .*? : G, ([\d,]+) ;/), a = Math.round(10 * o.num(m[1])), b = Math.round(10 * o.num(m[2])), t = q.statement.split('</svg>')[1];
    let c = 0;
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) { const x = i < a, y = j < b; if (/gagner à la première/.test(t) ? x && !y : /perdre à la première/.test(t) ? !x && y : /perdre deux fois/.test(t) ? !x && !y : x === y) c++; }
    return c / 100;
  },
  'Combien de boules faut-il ajouter ?': (q, o) => { const [, r, b] = o.grab(q.statement, /contient \$(\d+)\$ .*? et \$(\d+)\$/).map(Number), [[u, w]] = frs(q.statement); for (let x = 0; x < 500; x++) if ((r + x) * w === u * (r + b + x)) return x; throw new Error('aucune solution'); },
  'Régler une cible pour une probabilité donnée': (q, o) => {
    const c = +o.grab(q.statement, /de \$(\d+)\$ cm/)[1], p0 = o.num(o.grab(q.statement, /doit être égale à \$([\d{},]+)\$/)[1]), p = /ne pas atteindre/.test(q.statement) ? 1 - p0 : p0;
    for (let x = 1; x < 10 * c; x++) if (Math.abs((x / 10 / c) ** 2 - p) < 1e-9) return x / 10;
    throw new Error('aucune longueur');
  },
  'Pour aller plus loin : deux chances différentes': (q, o) => {
    const [a, b] = [...q.statement.matchAll(/probabilité \$([\d{},]+)\$/g)].map((m) => Math.round(10 * o.num(m[1]))), seul = /une seule|un seul/.test(q.statement.split('Quelle est')[1]);
    let c = 0; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) { const k = (i < a) + (j < b); if (seul ? k === 1 : k > 0) c++; }
    return arrondi(c / 100);
  },
  'Pour aller plus loin : choisir le meilleur pari': (q) => { const P = Object.fromEntries([...q.statement.matchAll(/• (.*?) : « (.*?) »/g)].map((m) => [m[1], COUPLES.filter(pari(m[2])).length])), n = q.options.map((t) => P[t]), m = Math.max(...n); return n.map((x) => x === m); }
};
