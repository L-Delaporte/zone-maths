'use strict';
/** N2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (essais sur des nombres, énumération). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');

/** Valeur d'une expression LaTeX quand sa lettre vaut v ; w remplace \square. Produits sous-entendus compris. */
const val = (s, v, w) => {
  const J = s.replace(/\\times/g, '*').replace(/\\square/g, '#').replace(/\\,|\$|\s/g, '').match(/\d+|./g) || []; let i = 0;
  const base = () => {
    const t = J[i++];
    if (t === '(') { const r = somme(); if (J[i++] !== ')') throw new Error('parenthèse : ' + s); return r; }
    if (t === '#') return w;
    if (/^[a-z]$/.test(t)) return v;
    if (!/^\d+$/.test(t)) throw new Error(`expression non lue : ${s}`);
    return +t;
  };
  const puissance = () => { const b = base(); return J[i] === '^' ? (i++, b ** +J[i++]) : b; };
  const produit = () => { let r = puissance(); while (i < J.length && !/[-+)]/.test(J[i])) { if (J[i] === '*') i++; r *= puissance(); } return r; };
  const somme = () => { let r = 0, signe = 1; if (/[-+]/.test(J[i])) signe = J[i++] === '-' ? -1 : 1; r = signe * produit(); while (/[-+]/.test(J[i] || '')) { signe = J[i++] === '-' ? -1 : 1; r += signe * produit(); } return r; };
  const r = somme();
  if (i !== J.length) throw new Error(`expression non lue : ${s}`);
  return r;
};
const ESSAIS = [1, 2, 3, 7, 12];
/** Deux expressions de même valeur pour tous les essais */
const memes = (f, g) => ESSAIS.every((x) => f(x) === g(x));

/** Calcul décrit par une phrase, pour x = v */
const phrase = (s, v) => {
  const t = s.replace(/\$|«|»/g, '').trim(), n = (x) => (x === 'x' ? v : +x), K = { double: 2, triple: 3, quadruple: 4 };
  const lire = (u) => {
    let m;
    if ((m = u.match(/^le carré d(?:e la|u) (.*)$/))) return lire((/^le carré de la/.test(u) ? 'la ' : 'le ') + m[1]) ** 2;
    if ((m = u.match(/^le carré de (\w+)$/))) return n(m[1]) ** 2;
    if ((m = u.match(/^le (double|triple|quadruple) de (\w+)$/))) return K[m[1]] * n(m[2]);
    if ((m = u.match(/^le (double|triple|quadruple) d(e la|u) (.*)$/))) return K[m[1]] * lire((m[2] === 'u' ? 'le ' : 'la ') + m[3]);
    if ((m = u.match(/^le produit de (\w+) par (.*)$/))) return n(m[1]) * lire(m[2]);
    if ((m = u.match(/^la somme d(?:e (\w+)|u (.*?)) et d(?:e (\w+)|u (.*))$/))) return (m[1] ? n(m[1]) : lire('le ' + m[2])) + (m[3] ? n(m[3]) : lire('le ' + m[4]));
    if ((m = u.match(/^la différence entre (?:(\w+)|(le .*?)) et (?:(\w+)|(le .*))$/))) return (m[1] ? n(m[1]) : lire(m[2])) - (m[3] ? n(m[3]) : lire(m[4]));
    throw new Error('phrase non lue : ' + u);
  };
  return lire(t);
};

/** Polynôme de degré 2 au plus qui prend les valeurs de f en 0, 1 et 2, écrit comme l'élève : « x^2-3x+5 » */
const polynome = (f) => {
  const p = f(0), q = f(1), s = f(2), a = (s - 2 * q + p) / 2, b = q - p - a;
  if (f(5) !== 25 * a + 5 * b + p) throw new Error('ce n\'est pas un polynôme de degré 2');
  return [[a, 'x^2'], [b, 'x'], [p, '']].filter(([k]) => k).map(([k, t]) => (k > 0 ? '+' : '-') + (Math.abs(k) === 1 && t ? '' : Math.abs(k)) + t).join('').replace(/^\+/, '') || '0';
};
/** Programme de calcul exécuté ligne par ligne pour un nombre donné ; w remplace \square */
const executer = (lignes, x, w) => lignes.reduce((s, l) => {
  const N = [...l.matchAll(/\$(\d+|\\square)\$/g)].map((m) => (m[1] === '\\square' ? w : +m[1])), n = N.length ? N[0] : x;
  if (/^multiplier le nombre augmenté/.test(l)) return (x + N[0]) * (/diminué/.test(l) ? x - N[1] : x + N[1]);
  if (/^élever .*au carré$/i.test(l)) return s * s;
  if (/^soustraire le carré/i.test(l)) return s - x * x;
  if (/^ajouter/i.test(l)) return s + n;
  if (/^soustraire/i.test(l)) return s - n;
  if (/^multiplier/i.test(l)) return s * n;
  throw new Error('ligne non lue : ' + l);
}, x);

/** Preuves à remettre dans l'ordre : entre la première étape (on nomme) et la dernière (on conclut) */
const PREUVES = [
  [/^Le produit de deux nombres pairs est/, [/^Leur produit/, /^On regroupe/, /^Comme/]],
  [/^La somme de deux nombres impairs qui se suivent/, [/^Le nombre impair qui le suit/, /^La somme des deux/, /^On factorise/]],
  [/^La somme de deux nombres impairs est/, [/^Leur somme/, /^On réduit/, /^On factorise/]],
  [/^La somme de cinq entiers/, [/^Les cinq/, /^Quand/, /^Comme/]],
  [/^Le produit d'un nombre pair par/, [/^Leur produit/, /^On l'écrit/, /^Comme/]],
  [/^La différence entre les carrés/, [/^La différence de leurs carrés/, /^On développe/, /^On réduit/, /^On factorise/]],
  [/^Le produit de deux nombres pairs qui se suivent/, [/^Leur produit/, /^On développe/, /^Or/]],
  [/^Le carré d'un multiple/, [/^Son carré/, /^On regroupe/, /^Comme/]]
];

/** Entiers désignés par une phrase, trouvés en comptant de 1 en 1 */
const apres = (n, convient = () => true) => { let k = n + 1; while (!convient(k)) k++; return k; };
const avant = (n) => { let k = 0; while (k + 1 < n) k++; return k; };
const pair = (k) => k % 2 === 0, impair = (k) => k % 2 === 1;
const QUOI = [
  [/^le carré de l'entier qui suit \$n\$$/, (n) => apres(n) * apres(n)],
  [/^la somme de \$n\$ et de l'entier qui le suit$/, (n) => n + apres(n)],
  [/^le produit de \$n\$ par l'entier qui le suit$/, (n) => n * apres(n)],
  [/^la somme de trois entiers qui se suivent, le plus petit étant \$n\$$/, (n) => n + apres(n) + apres(apres(n))],
  [/^l'entier qui précède le double de \$n\$$/, (n) => avant(n + n)],
  [/^le double de l'entier qui précède \$n\$$/, (n) => avant(n) + avant(n)],
  [/^le nombre impair qui suit \$2n \+ 1\$$/, (n) => apres(2 * n + 1, impair)],
  [/^la somme de deux nombres pairs qui se suivent, le plus petit étant \$2n\$$/, (n) => 2 * n + apres(2 * n, pair)]
];

module.exports = {
  'Associer une phrase et une expression': (q, o) => {
    if (/Quelle expression/.test(q.statement)) { const p = o.grab(q.statement, /« (.*) »/)[1]; return q.options.map((t) => memes((x) => phrase(p, x), (x) => val(t, x))); }
    const e = o.grab(q.statement, /\$\$(.*)\$\$/)[1]; return q.options.map((t) => memes((x) => phrase(t, x), (x) => val(e, x)));
  },
  'Tester une égalité avec un nombre': (q, o) => { const [, g, d] = o.grab(q.statement, /\$\$(.*) = (.*)\$\$/), x = +o.grab(q.statement, /avec \$x = (\d+)\$/)[1]; return Math.abs(val(g, x) - val(d, x)); },
  'Deux façons d\'écrire une aire': (q, o) => {
    const t = label(q), n = (s, x) => val(s, x), blanc = t.match(/hauteur (\w+) et de largeur totale (\w+)\. .* largeur (\w+), en/);
    const [h, a, b] = blanc ? blanc.slice(1) : o.grab(t, /hauteur (\w+) partagé .* largeur (\w+), et l'orange, de largeur (\w+)/).slice(1);
    return o.multi(q, (p) => memes((x) => n(p, x), (x) => n(h, x) * n(a, x) + (blanc ? -1 : 1) * n(h, x) * n(b, x)));
  },
  'Un nombre caché dans une parenthèse': (q, o) => {
    const [, g, d] = o.grab(q.statement, /\$\$(.*) = (.*)\$\$/), bons = [];
    for (let k = 1; k <= 400; k++) if (memes((x) => val(g, x, k), (x) => val(d, x))) bons.push(k);
    if (bons.length !== 1) throw new Error(`${bons.length} nombres conviennent`);
    return bons[0];
  },
  'Écrire un entier avec une lettre': (q, o) => {
    const N = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], m = q.statement.match(/\*\*toujours\*\* un (nombre pair|nombre impair|multiple de \$(\d+)\$)/);
    if (m) { const ok = (v) => (m[2] ? v % +m[2] === 0 : m[1] === 'nombre pair' ? pair(v) : impair(v)); return q.options.map((t) => N.every((n) => ok(val(t, n)))); }
    const quoi = o.grab(q.statement, /désigne \*\*(.*)\*\* \?/)[1], f = QUOI.filter(([re]) => re.test(quoi))[0][1];
    return q.options.map((t) => N.every((n) => val(t, n) === f(n)));
  },
  'Du programme de calcul à l\'expression': (q) => { const L = [...q.statement.matchAll(/^- (.*)\.$/gm)].map((m) => m[1]).slice(1); return polynome((x) => executer(L, x)); },
  'Remettre dans l\'ordre une preuve sur les entiers': (q, o) => { const p = o.grab(q.statement, /« (.*) »/)[1]; return o.ordre(q, [/^On (prend|note)/, ...PREUVES.filter(([re]) => re.test(p))[0][1], /^Donc/]); },
  'Vraie pour tous les nombres ?': (q, o) => o.multi(q, (t) => { const [g, d] = t.split(' = '); return memes((x) => val(g, x), (x) => val(d, x)); }),
  // on compte les carrés de 1 m de côté qui ne sont dans aucune allée
  'La pelouse entre les allées': (q, o) => {
    const [, L, l, v] = o.grab(label(q), /de (\d+) m sur (\d+) m .* : (\d) dans le sens de la hauteur/).map(Number);
    return polynome((x) => { let n = 0; for (let i = 0; i < L; i++) for (let j = 0; j < l; j++) if (!(i >= 3 && i < 3 + x) && !(v === 2 && i >= 5 + x && i < 5 + 2 * x) && !(j >= 2 && j < 2 + x)) n++; return n; });
  },
  'Deux programmes toujours d\'accord': (q) => {
    const [A, B] = [...q.statement.matchAll(/\*\*Programme .*?\*\* : (.*)\./g)].map((m) => m[1].split(', ')), bons = [];
    for (let k = 0; k <= 300; k++) if (memes((x) => executer(A, x, k), (x) => executer(B, x, k))) bons.push(k);
    if (bons.length !== 1) throw new Error(`${bons.length} nombres conviennent`);
    return bons[0];
  },
  // on écrit le tableau et on calcule la différence à plusieurs endroits
  'Deux produits dans un tableau de nombres': (q, o) => {
    const [, l, c] = o.grab(q.statement, /rectangle de \$(\d+)\$ lignes et \$(\d+)\$ colonnes/).map(Number);
    const ecart = (w) => {
      const T = Array.from({ length: 12 }, (_, i) => Array.from({ length: w }, (_, j) => i * w + j + 1)), E = new Set();
      for (let i = 0; i + l <= 12; i++) for (let j = 0; j + c <= w; j++) E.add(T[i][j + c - 1] * T[i + l - 1][j] - T[i][j] * T[i + l - 1][j + c - 1]);
      return E.size === 1 ? [...E][0] : NaN;
    };
    const m = q.statement.match(/sur \$(\d+)\$ colonnes\. On y/);
    if (m) return ecart(+m[1]);
    const D = +o.grab(q.statement, /vaut toujours \$(\d+)\$/)[1], bons = []; for (let w = c; w <= 80; w++) if (ecart(w) === D) bons.push(w);
    if (bons.length !== 1) throw new Error(`${bons.length} tableaux conviennent`);
    return bons[0];
  },
  'Un nombre dont on échange les chiffres': (q) => {
    const s = q.statement, diff = s.match(/vaut \$(\d+)\$ de (moins|plus) que le premier/), sch = s.match(/somme des deux chiffres est \$(\d+)\$/), snb = s.match(/somme des deux nombres est \$(\d+)\$/), diz = s.match(/le chiffre des (dizaines|unités) dépasse de \$(\d+)\$ celui/), bons = [];
    for (let k = 10; k < 100; k++) {
      const [a, b] = String(k).split('').map(Number), r = Number(`${b}${a}`);
      if (diff && (diff[2] === 'moins' ? k - r : r - k) !== +diff[1]) continue;
      if (sch && a + b !== +sch[1]) continue;
      if (snb && k + r !== +snb[1]) continue;
      if (diz && (diz[1] === 'dizaines' ? a - b : b - a) !== +diz[2]) continue;
      bons.push(k);
    }
    if (bons.length !== 1 || !(diff && sch) === !(snb && diz)) throw new Error(`${bons.length} nombres conviennent`);
    return bons[0];
  },
  'Un carré de jetons incomplet': (q, o) => {
    const r = +o.grab(q.statement, /en reste \$(\d+)\$/)[1], m = +o.grab(q.statement, /en manque \$(\d+)\$/)[1], k = /deux lignes et deux colonnes/.test(q.statement) ? 2 : 1, bons = [];
    for (let n = 1; n <= 200; n++) if (n * n + r === (n + k) * (n + k) - m) bons.push(n * n + r);
    if (bons.length !== 1) throw new Error(`${bons.length} nombres conviennent`);
    return bons[0];
  },
  // on compte les dalles une par une pour plusieurs bassins
  'La bordure d\'un bassin': (q, o) => {
    const w = /entoure de deux rangées/.test(q.statement) ? 2 : 1, m = q.statement.match(/mesure \$n\$ carreaux sur \$(.*?)\$\./), l = (n) => (m ? val(m[1], n) : n);
    const dalles = (n) => { let t = 0; for (let i = 0; i < n + 2 * w; i++) for (let j = 0; j < l(n) + 2 * w; j++) if (i < w || i >= n + w || j < w || j >= l(n) + w) t++; return t; };
    const [, a, b] = o.grab(label(q), /Bassin de (\d+) carreaux sur (\d+)/).map(Number); if (l(a) !== b) throw new Error('figure et énoncé différents');
    return o.multi(q, (t) => memes((n) => val(t, n), dalles));
  }
};
