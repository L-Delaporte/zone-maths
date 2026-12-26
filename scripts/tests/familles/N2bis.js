'use strict';
/** N2bis : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (essais sur des nombres, énumération, mesure de la figure). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/²/g, '^2');

/** Valeur d'une expression LaTeX quand sa lettre vaut v (produits sous-entendus compris), et sa dernière opération : « + » ou « × » */
const lire = (s, v) => {
  const J = s.replace(/\\times/g, '*').replace(/\\,|[${}\s]/g, '').match(/\d+|./g) || []; let i = 0, derniere = '';
  const base = () => {
    const t = J[i++];
    if (t === '(' || t === '[') { const r = somme(); if (!/[)\]]/.test(J[i++] || '')) throw new Error('parenthèse : ' + s); return r; }
    if (/^[a-z]$/.test(t || '')) return v;
    if (!/^\d+$/.test(t || '')) throw new Error(`expression non lue : ${s}`);
    return +t;
  };
  const puissance = () => { const b = base(); if (J[i] !== '^') return b; i++; derniere = '×'; return b ** +J[i++]; };
  const produit = () => { let r = puissance(); while (i < J.length && !/[-+)\]]/.test(J[i])) { if (J[i] === '*') i++; r *= puissance(); derniere = '×'; } return r; };
  const somme = () => { let signe = 1; if (/[-+]/.test(J[i])) signe = J[i++] === '-' ? -1 : 1; let r = signe * produit(); while (/[-+]/.test(J[i] || '')) { signe = J[i++] === '-' ? -1 : 1; r += signe * produit(); derniere = '+'; } return r; };
  const valeur = somme();
  if (i !== J.length) throw new Error(`expression non lue : ${s}`);
  return { valeur, derniere };
};
const val = (s, v) => lire(s, v).valeur;

/** Expression ax + b qui prend les valeurs de f en 1 et en 2, contrôlée ailleurs, écrite comme l'élève : « 2x+5 » */
const affine = (f) => {
  const a = f(2) - f(1), b = f(1) - a;
  if ([5, 11, 40].some((x) => Math.abs(f(x) - a * x - b) > 1e-9)) throw new Error('ce n\'est pas une expression du premier degré');
  return `${a === 1 ? '' : a === -1 ? '-' : a}x${b > 0 ? '+' : ''}${b || ''}`;
};

module.exports = {
  // P1
  'Somme ou produit ?': (q, o) => o.multi(q, (t) => lire(t, 10).derniere === '×'),
  'La largeur cachée d\'un rectangle': (q) => { // largeur = aire totale divisée par la hauteur, mesurée pour plusieurs valeurs de x
    const [, h, a, b] = label(q).match(/hauteur (\S+) cm, .* bleu : (\S+) cm\^2\. .* orange : (\S+) cm\^2\. /);
    return affine((x) => (val(a, x) + val(b, x)) / val(h, x));
  },
  'Calculer de tête avec un facteur commun': (q, o) => val(o.grab(q.statement, /\$\$(.+?)\$\$/)[1], 0),

  // P2
  'Différence de deux carrés, ou non ?': (q, o) => o.multi(q, (t) => { // l'un des deux termes est le carré d'une expression entière, l'autre l'opposé d'un carré
    const m = t.replace(/\$/g, '').match(/^(-)?(\(.+?\)\^2|\d*x\^2|\d+x?)(?: ([-+]) (\d*x\^2|\d+x?))?$/), carre = (u) => /^\(/.test(u) || (!/x$/.test(u) && Number.isInteger(Math.sqrt(parseInt(u, 10) || 1)));
    if (!m) throw new Error('proposition non lue : ' + t);
    return !!m[4] && !!m[1] === (m[3] === '+') && carre(m[2]) && carre(m[4]);
  }),
  'Quelle écriture pour l\'aire bleue ?': (q) => {
    const d = label(q), b = +d.match(/(?:côté|largeur) (\d+)/)[1];
    const aire = (x) => (/est enlevé/.test(d) ? x * x - b * b : /À droite et en bas/.test(d) ? x * x - 2 * b * x + b * b : /prolongé/.test(d) ? x * x + b * x : x * x - b * x);
    return q.options.map((t) => [20, 31, 57].every((x) => val(t, x) === aire(x)));
  },
  'Remettre dans l\'ordre une factorisation': (q, o) => {
    const debut = o.grab(q.statement, /\$\$([\s\S]+?)\$\$/)[1].replace(/\\(?:begin|end)\{aligned\}|&|\\\\|\{\}/g, '').replace(/^\s*A =/, '');
    const rang = (t) => { // forme de la ligne : elle dit à quel moment du calcul on se trouve
      if (/on reconnaît|facteur des deux termes/.test(t)) return 0; // la seule ligne sans calcul justifie la suivante
      const f = t.replace(/[${}\s]/g, '').replace(/^A=/, '');
      if (![0, 1, 2, 7].every((x) => val(f, x) === val(debut, x))) throw new Error('ligne fausse : ' + t);
      if (/\^2/.test(debut)) return /\[/.test(f) ? 1 : /times/.test(f) ? 3 : /^\d/.test(f) ? 4 : 2;
      return /\[\(/.test(f) ? 1 : /\[/.test(f) ? 2 : /^\d/.test(f) ? 4 : 3;
    };
    const lignes = o.propositions(q).map(([l, t]) => [l, rang(t)]);
    if (new Set(lignes.map((x) => x[1])).size !== lignes.length) throw new Error('deux lignes de même rang');
    return lignes.sort((x, y) => x[1] - y[1]).map((x) => x[0]).join('');
  },

  // P3
  'Choisir l\'écriture la plus pratique': (q, o) => { // les trois écritures sont comparées en plusieurs points, puis la forme développée est calculée pour le x demandé
    const formes = [...q.statement.matchAll(/A &= (.+?) (?=\\\\|\\end)/g)].map((m) => m[1]), x = o.num(o.grab(q.statement, /pour \$x = ([^$]+)\$/)[1]);
    if (formes.length !== 3 || [0, 1, 5, 30].some((v) => new Set(formes.map((f) => val(f, v))).size > 1)) throw new Error('les trois écritures ne sont pas égales');
    return val(formes[0], x);
  },
  'L\'aire entre deux cercles': (q) => {
    const d = label(q), r = +d.match(/petit cercle : (\d+)/)[1], g = d.match(/grand cercle : (\d+)/), e = d.match(/partie bleue : (\d+)/), R = g ? +g[1] : r + +e[1];
    if (q.statement.replace(/<svg[\s\S]*<\/svg>/, '').match(/\d+/g).map(Number).sort().join() !== [r, g ? R : +e[1]].sort().join()) throw new Error('énoncé et figure différents');
    return `${R * R - r * r}π`;
  },
  'Factorisation terminée ?': (q, o) => o.multi(q, (t) => [...t.matchAll(/\(([^()]*)\)/g)].every(([, p]) => { // chaque parenthèse : coefficients, facteur commun, racines
    const c = val(p, 0), s = val(p, 1), d = val(p, 2), a = (d - 2 * s + c) / 2, b = s - c - a;
    return a ? !Number.isInteger(Math.sqrt(b * b - 4 * a * c)) : o.pgcd(b, c) === 1;
  })),

  // P4
  'Défi : une longue suite de carrés': (q, o) => { // calcul terme par terme, du premier au dernier nombre affiché
    const N = [...o.grab(q.statement, /\$\$([\s\S]+?)\$\$/)[1].matchAll(/(\d+)\^2/g)].map((m) => +m[1]), n = N[0], m = N[N.length - 1];
    if (N.length !== 6 || N[1] !== n - 1 || N[2] !== n - 2 || N[3] !== n - 3 || N[4] !== m + 1 || (n - m) % 2 === 0) throw new Error('suite mal écrite');
    let s = 0; for (let k = n, signe = 1; k >= m; k--, signe = -signe) s += signe * k * k;
    return s;
  },
  'Défi : un nombre premier, différence de deux carrés': (q, o) => { // essai de tous les couples
    const p = +o.grab(q.statement, /Le nombre \$(\d+)\$/)[1], l = [];
    for (let a = 1; a <= p; a++) for (let b = 1; b < a; b++) if (a * a - b * b === p) l.push(`(${a};${b})`);
    if (l.length !== 1) throw new Error(`${l.length} couples`);
    return l[0];
  },
  'Défi : cassé par le vent': (q) => { // la hauteur est cherchée par essais, en resserrant l'intervalle
    const [, H, d] = label(q).match(/verticale de (\d+) m .* pointe est (\d+) m/).map(Number); let a = 0, b = H;
    if (q.statement.replace(/<svg[\s\S]*<\/svg>/, '').match(/\$(\d+)\$/g).join() !== `$${H}$,$${d}$`) throw new Error('énoncé et figure différents');
    for (let i = 0; i < 80; i++) { const h = (a + b) / 2; if (h + Math.hypot(h, d) > H) b = h; else a = h; }
    return Math.round(a * 1e6) / 1e6;
  },
  'Défi : toujours un multiple ?': (q, o) => o.multi(q, (t) => { // essai des soixante premiers entiers
    const [, e, suite] = t.match(/^\$([^$]+)\$ est un (.+)\.$/), mult = suite.match(/^multiple de \$([^$]+)\$$/), premier = (x) => { for (let k = 2; k * k <= x; k++) if (x % k === 0) return false; return x > 1; };
    if (!mult && !/^nombre (?:pair|premier)$/.test(suite)) throw new Error('affirmation non lue : ' + t);
    for (let n = 1; n <= 60; n++) { const x = val(e, n); if (mult ? x % val(mult[1], n) : /pair/.test(suite) ? x % 2 : !premier(x)) return false; }
    return true;
  })
};
