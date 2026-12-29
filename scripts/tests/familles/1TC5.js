'use strict';
/** 1TC5 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (balayage, valeurs, comptage). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2');
const n = (s) => Number(String(s).replace(/\{,\}/g, '.').replace(/\\,/g, ''));
const pres = (u, v) => Math.abs(u - v) < 1e-6;
/** expression LaTeX d'un polynôme (somme de termes ou produit de parenthèses) calculée en x */
const val = (s, x) => {
  let t = s.replace(/\$|\s/g, '').replace(/\{,\}/g, '.').replace(/\\left|\\right/g, '');
  if (/\(/.test(t)) {
    let p = 1;
    t = t.replace(/\(([^()]*)\)/g, (_, e) => { p *= val(e, x); return ''; });
    if (/x/.test(t)) { p *= x; t = t.replace('x', ''); }
    return p * (t === '' ? 1 : t === '-' ? -1 : Number(t));
  }
  return (t.match(/[+-]?[^+-]+/g) || []).reduce((r, m) => {
    const [, c, l, e] = m.match(/^([+-]?[\d.]*)(x?)(?:\^(\d))?$/), k = c === '' || c === '+' ? 1 : c === '-' ? -1 : Number(c);
    return r + (l ? k * x ** (e ? Number(e) : 1) : k);
  }, 0);
};
/** abscisse et valeur du plus grand résultat de g sur [u ; v], par balayage */
const maxi = (g, u, v, pas) => { let b = u; for (let i = 0; u + i * pas <= v + 1e-9; i++) if (g(u + i * pas) > g(b) + 1e-9) b = u + i * pas; return [Math.round(b * 1e6) / 1e6, Math.round(g(b) * 1e6) / 1e6]; };
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');

module.exports = {
  // chaque expression est calculée aux deux points marqués
  "Reconnaître une fonction d'après sa parabole": (q) => { const P = [...label(q).matchAll(/\((-?[\d.]+) ; (-?[\d.]+)\)/g)].map((m) => [+m[1], +m[2]]); return q.options.map((t) => P.every(([x, y]) => pres(val(t.split('=')[1], x), y))); },
  // on teste les entiers : le milieu avec A doit être sur l'axe
  'Second point à la même hauteur': (q) => { const s = texte(q), al = +s.match(/x = (-?\d+)\$/)[1], p = +s.match(/A\((-?\d+) ;/)[1]; for (let b = -60; b <= 60; b++) if (b !== p && b + p === al * 2) return b; return NaN; },
  "Hauteur au départ d'une trajectoire": (q) => val(q.statement.match(/h\(x\) = ([^$]*)\$/)[1], 0),
  'Traduire une question par un élément de la parabole': (q) => {
    const s = q.statement, k = /retombe-t-il au sol|ne gagne-t-il rien|exactement \$0\$ degré|touche-t-elle le sol/.test(s) ? /racines/ : /De quelle hauteur|ne fabrique rien|à minuit \?|le support se trouve/.test(s) ? /image/
      : /Jusqu'à quelle hauteur|plus grand bénéfice possible|température la plus basse|altitude maximale/.test(s) ? /ordonnée/ : /signe/;
    return q.options.map((t) => (k.source === 'signe' && !/gagne-t-il de l'argent|est-elle négative/.test(s) ? /abscisse/ : k).test(t));
  },
  // interpolation par trois points, puis balayage de l'extremum
  'Axe trouvé dans un tableau de valeurs': (q) => {
    const [X, V] = ['x', 'f(x)'].map((t) => q.statement.split('\n').find((l) => l.replace(/[| ]/g, '').startsWith(`$${t}$`)).split('|').slice(2, -1).map((c) => n(c.replace(/[$\s]/g, ''))));
    const f = (x) => [0, 1, 2].reduce((r, i) => r + V[i] * [0, 1, 2].filter((j) => j !== i).reduce((p, j) => p * (x - X[j]) / (X[i] - X[j]), 1), 0);
    if (!X.every((x, i) => pres(f(x), V[i]))) return NaN;
    const s = f(1) + f(-1) - 2 * f(0) > 0 ? -1 : 1; return maxi((x) => s * f(x), -20, 20, 0.5)[0];
  },
  "Chute d'un objet": (q) => {
    const s = texte(q), H = +s.match(/= (\d+) - 5t/)[1], h = (t) => H - 5 * t * t, m = s.match(/au bout de \$(\d+)\$ seconde/);
    if (m) return h(+m[1]);
    const but = /à \$(\d+)\$ m du sol/.test(s) ? +s.match(/à \$(\d+)\$ m du sol/)[1] : 0; let t = 0; while (t < 20 && Math.abs(h(t) - but) > 1e-9) t += 0.5; return t;
  },
  // les trois coefficients viennent de trois images
  'Développer une forme factorisée': (q) => {
    const e = q.statement.match(/f\(x\) = ([^$]*)\$/)[1], c = val(e, 0), u = val(e, 1), v = val(e, -1), a = (u + v) / 2 - c, b = (u - v) / 2;
    const t = (k, l, deb) => (k === 0 ? '' : `${k < 0 ? '-' : deb ? '' : '+'}${l && Math.abs(k) === 1 ? '' : Math.abs(k)}${l}`);
    return t(a, 'x^2', true) + t(b, 'x') + t(c, '');
  },
  // la courbe est reconstruite à partir du sommet et d'une racine
  'Lire une parabole': (q, o) => {
    const l = label(q), [, p, r] = l.match(/abscisses en (-?[\d.]+) et en (-?[\d.]+)/).map(Number), [, al, be] = l.match(/point \((-?[\d.]+) ; (-?[\d.]+)\)/).map(Number), a = -be / ((r - al) * (r - al)), f = (x) => a * (x - al) * (x - al) + be;
    return o.multi(q, (t) => {
      let m;
      if (/coefficient de/.test(t)) return /positif/.test(t) === f(100) > 0;
      if (/Entre les racines/.test(t)) return /positif/.test(t) === f((p + r) / 2) > 0;
      if (/croissante/.test(t)) { const s = /-\\infty/.test(t) ? -1 : 1, b = +t.match(/left[[\]](?:-\\infty ; )?(-?\d+)/)[1]; if (b !== al) return false; const monte = s > 0 ? f(al + 2) > f(al + 1) : f(al - 1) > f(al - 2); return /décroissante/.test(t) ? !monte : monte; }
      if ((m = t.match(/f\(0\) = (-?\d+)/))) return pres(f(0), +m[1]);
      if ((m = t.match(/équation \$x = (-?\d+)/))) return pres(f(+m[1] + 1), f(+m[1] - 1));
      if ((m = t.match(/Le (minimum|maximum) de \$f\$ est \$(-?\d+)/))) { const s = m[1] === 'maximum' ? 1 : -1; return pres(s * maxi((x) => s * f(x), -10, 10, 0.5)[1], +m[2]); }
      m = t.match(/facteur \$(.*?)\$/)[1];
      return [p, r].some((z) => pres(val(m, z), 0));
    });
  },
  // le programme est exécuté
  'Programme qui cherche un extremum': (q) => {
    const s = q.statement.replace(/&lt;/g, '<').replace(/&gt;/g, '>'), m = s.match(/return (-?\d* ?\*? ?)\(x ([+-]) (\d+)\) \* \(x ([+-]) (\d+)\)/), k = m[1].replace(/[ *]/g, ''), f = (x) => (k === '' ? 1 : k === '-' ? -1 : Number(k)) * (x + Number(m[2] + m[3])) * (x + Number(m[4] + m[5]));
    const N = +s.match(/range\(1, (\d+)\)/)[1], moins = /if f\(x\) < m/.test(s); let [u, v] = [f(0), 0];
    for (let x = 1; x < N; x++) if (moins ? f(x) < u : f(x) > u) { u = f(x); v = x; }
    return /print\(s\)/.test(s) ? v : u;
  },
  'Trouver le sommet, étape par étape': (q, o) => o.ordre(q, [/^On cherche les nombres/, /^On factorise/, /^Ce produit est nul/, /même image/, /^Le sommet est sur cet axe/]),
  // la hauteur est recalculée de part et d'autre
  "Largeur d'une arche à une hauteur donnée": (q) => {
    const s = texte(q), D = +s.match(/large de \$(\d+)\$/)[1], [, p, h] = s.match(/À \$(\d+)\$ m du pied gauche, sa hauteur est \$([\d{},]+)\$/), k = n(h) / (p * (D - p)), X = [];
    for (let x = 0; x <= D; x++) if (pres(k * x * (D - x), n(h))) X.push(x);
    return X.length === 2 ? X[1] - X[0] : NaN;
  },
  // toutes les hausses ou baisses de centime en centime
  'Prix de la recette maximale': (q) => {
    const s = q.statement, [, Q, P] = s.match(/vend \$(\d+)\$ .*? à \$(\d+)\$ €/).map(Number), h = /hausse/.test(s) ? 1 : -1, k = +s.match(/en vend \$(\d+)\$/)[1];
    return P + h * maxi((x) => (P + h * x) * (Q - h * k * x), 0, h > 0 ? Q / k : P, 0.01)[0];
  },
  // la hauteur vient de la distance au sommet : M - M (écart / demi-portée)²
  "Passer au-dessus d'un obstacle": (q) => { const [D, M, x, o] = [...q.statement.matchAll(/\$([\d{},]+)\$ m/g)].map((m) => n(m[1])); return Math.round((M - M * ((x - D / 2) / (D / 2)) ** 2 - o) * 1e6) / 1e6; },
  // l'aire de chaque figure est recalculée d'après sa description, puis toutes les positions du point sont essayées
  'Deux figures sur un segment': (q) => {
    const s = texte(q), Lg = +s.match(/mesure \$(\d+)\$/)[1], [, f1, f2] = s.match(/on construit (un .*?) et (un .*?)\. On note/);
    const de = (f) => (c) => (/carré/.test(f) ? c * c : /triangle rectangle et isocèle/.test(f) ? c * c / 2 : /moins haut/.test(f) ? c * (c / 2) : /plus haut/.test(f) ? c * (2 * c) : NaN), S = (t) => de(f1)(t) + de(f2)(Lg - t);
    const [x, v] = maxi((t) => -S(t), 0, Lg, 0.25), dit = s.match(/Pour \$x = (\d+)\$, l'aire totale des deux figures est \$([^$]*)\$/);
    if (dit) { if (!pres(S(+dit[1]), n(dit[2]))) return NaN; const l = []; for (let t = 0; t <= Lg; t += 0.25) if (pres(S(t), S(+dit[1])) && t !== +dit[1]) l.push(t); return l.length === 1 ? l[0] : NaN; }
    if (/Exprimer \$S\(x\)\$/.test(s)) { const c = S(0), a = (S(1) + S(-1)) / 2 - c, b = (S(1) - S(-1)) / 2, w = (k) => String(Math.abs(k)).replace('.', ','); return `${a === 1 ? '' : w(a)}x^2${b < 0 ? '-' : '+'}${w(b)}x+${w(c)}`; }
    return /Pour quelle valeur/.test(s) ? x : -v;
  },
  'Enclos contre un mur trop court': (q) => { const s = q.statement, g = +s.match(/dispose de \$(\d+)\$/)[1], w = +s.match(/mur long de \$(\d+)\$/)[1]; return maxi((y) => y * (g - y) / 2, 0, w, 0.25)[1]; }
};
