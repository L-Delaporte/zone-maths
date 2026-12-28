'use strict';
/** 1A4 : chaque réponse est retrouvée d'après le seul énoncé affiché (ou la description de la figure), par une autre voie que le générateur. */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d) * (d < 0 ? -1 : 1); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2');
const points = (s) => [...s.matchAll(/\((-?[\d.]+) ; (-?[\d.]+)\)/g)].map((m) => [+m[1], +m[2]]);
/** Énoncé sans la figure */
const texte = (q) => q.statement.replace(/<[^>]*>/g, ' ');
/** Fonction de la variable, d'après une formule LaTeX : nombres, e, puissances, fractions, sommes et produits */
const fonction = (tex, lettre = 't') => {
  const s = tex.replace(/\\[,;!]|\\left|\\right|\s/g, '').replace(/\{,\}/g, '.').replace(/\\dfrac/g, '\\frac').replace(/\\times/g, '*');
  let i = 0;
  const groupe = (x) => { if (s[i] !== '{') return atome(x); i++; const v = somme(x); i++; return v; };
  const atome = (x) => {
    let v;
    if (s.startsWith('\\frac', i)) { i += 5; const n = groupe(x); v = n / groupe(x); }
    else if (s[i] === '(') { i++; v = somme(x); i++; }
    else if (s[i] === 'e') { i++; v = Math.E; }
    else if (s[i] === lettre) { i++; v = x; }
    else { const m = s.slice(i).match(/^[\d.]+/); if (!m) throw new Error(`formule illisible : ${tex}`); i += m[0].length; v = +m[0]; }
    if (s[i] === '^') { i++; v = v ** groupe(x); }
    return v;
  };
  const produit = (x) => { let v = atome(x); while (i < s.length && !/[+\-})]/.test(s[i])) { if (s[i] === '/') { i++; v /= atome(x); continue; } if (s[i] === '*') i++; v *= atome(x); } return v; };
  const somme = (x) => { let g = 1; if (s[i] === '-') { g = -1; i++; } let v = g * produit(x); while (s[i] === '+' || s[i] === '-') { const h = s[i++] === '+' ? 1 : -1; v += h * produit(x); } return v; };
  return (x) => { i = 0; const v = somme(x); if (i < s.length) throw new Error(`formule illisible : ${tex}`); return v; };
};
const pente = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const arrondi = (x, n = 1e4) => Math.round(x * n) / n;
const formule = (q, o) => o.grab(texte(q), /\$[A-Za-z]\(([tx])\) = ([^$]*)\$/);
/** Un seul élément du rangement attendu à chaque place */
const proche = (a, b, t = 1e-6) => Math.abs(a - b) <= t * Math.max(1, Math.abs(a), Math.abs(b));

module.exports = {
  // chaque membre est calculé
  "Égalités justes avec l'exponentielle": (q, o) => o.multi(q, (t) => { const [a, b] = t.replace(/\$/g, '').split(' = '); return proche(fonction(a)(0), fonction(b)(0), 1e-9); }),
  'Ranger des nombres écrits avec e': (q) => q.options.map((t) => { const v = t.replace(/\$/g, '').split(' < ').map((x) => fonction(x)(0)); return v.every((x, i) => !i || v[i - 1] < x); }),
  // ordonnée de chaque courbe en t = 1, d'après la description
  'Reconnaître une courbe exponentielle': (q, o) => {
    const y = fonction(o.grab(texte(q), /mapsto (e\^\{[^$]*\})\$/)[1])(1), P = points(label(q)).slice(1).map((p) => Math.abs(p[1] - y)), i = P.indexOf(Math.min(...P));
    if (P[i] > 0.006 || P.filter((d) => d < 0.05).length > 1) throw new Error('figure ambiguë');
    return q.options.map((t) => t === `La courbe $C_${i + 1}$`);
  },
  // rapport entre la pente mesurée et l'exponentielle
  "Coefficient d'une dérivée": (q, o) => { const [, v, f] = formule(q, o), E = o.grab(q.statement, /= m\\,(e[^$]*)\$/)[1]; return arrondi(pente(fonction(f, v), 0.3) / fonction(E, v)(0.3)); },
  "Valeur de départ d'un modèle": (q, o) => { const [, v, f] = formule(q, o); return arrondi(fonction(f, v)(0)); },
  // toutes les combinaisons des trois exposants donnés : une seule valeur possible, proche de la vraie
  'Estimer une exponentielle avec des valeurs connues': (q, o) => {
    const f = o.grab(q.statement, /A = ([^$]*)\$/)[1], [, c, e] = f.match(/^(\d*)e\^\{([^]*)\}$/), x = o.num(e), R = new Set();
    for (let i = -3; i < 4; i++) for (let j = -2; j < 3; j++) for (let l = -2; l < 3; l++) if (Math.abs(0.7 * i + 1.1 * j + 1.6 * l - x) < 1e-9 && Math.abs(i) + Math.abs(j) + Math.abs(l) < 4) R.add(arrondi(2 ** i * 3 ** j * 5 ** l, 1e6));
    const [r] = R;
    if (R.size !== 1 || !proche(r, Math.exp(x), 0.1)) throw new Error(`estimation ambiguë pour ${x} : ${[...R]}`);
    return arrondi(r * (c ? +c : 1), 1e6);
  },
  // quotient de deux valeurs de la fonction, à des instants quelconques
  'Durée et multiplicateur': (q, o) => {
    const [, v, f] = formule(q, o), g = fonction(f, v), t = texte(q), rap = (T) => g(3 + T) / g(3);
    if (/quelle durée/.test(t)) { const m = fonction(o.grab(t, /par \$(e\^\{[^$]*\})\$/)[1])(0); for (let T = 1; T < 60; T++) if (proche(rap(T), m, 1e-7)) return T; throw new Error('durée non trouvée'); }
    return arrondi(Math.log(rap(+o.grab(t, /Toutes les \$(\d+)\$/)[1])));
  },
  // la fonction A e^{kx} dont la pente en 0 est celle de la droite (MN)
  "Retrouver l'exposant grâce à une tangente": (q) => {
    const [[, A], [u, v]] = points(label(q));
    for (let d = 1; d < 17; d++) for (let n = -30; n < 31; n++) if (pgcd(n, d) === 1 && Math.abs(A + pente((x) => A * Math.exp(n / d * x), 0) * u - v) < 1e-6) return irr(n, d);
    throw new Error('exposant non trouvé');
  },
  // le programme est exécuté ligne à ligne
  "Programme de la méthode d'Euler": (q, o) => {
    let y = +o.grab(q.statement, /\n {4}y = (\d+)\n/)[1]; const g = o.grab(q.statement, /y = y ([+-]) h \* y/)[1], [, h, n] = o.grab(q.statement, /euler\(([\d.]+), (\d+)\)/);
    for (let k = 0; k < +n; k++) y = g === '+' ? y + +h * y : y - +h * y;
    return arrondi(y, 1e8);
  },
  // minute par minute avec la vraie exponentielle ; la table arrondie doit mener au même résultat
  'Seuil lu dans une table de valeurs': (q, o) => {
    const [, v, f] = formule(q, o), g = fonction(f, v), t = texte(q), [, sens, S] = o.grab(t, /(inférieure à|dépassera) \$([\d\\,]+)\$/), s = o.num(S), ok = (x) => (sens === 'dépassera' ? x > s : x < s);
    let n = 0; while (!ok(g(n))) n++;
    const L = t.split('\n').filter((l) => l.startsWith('|')), T = L[0].match(/\d+/g).map(Number), E = [...L[2].matchAll(/\$([\d{},]+)\$/g)].map((m) => o.num(m[1])), [, A, B] = f.match(/^(?:(\d+) \+ )?([\d\\,]+)e/);
    if (T[E.findIndex((e) => ok((A ? +A : 0) + o.num(B) * e))] !== n) throw new Error('la table arrondie donne un autre résultat');
    return n;
  },
  "Démonstration sur l'exponentielle à remettre dans l'ordre": (q, o) => {
    const s = q.statement;
    if (/geqslant/.test(s.split('**A.**')[0])) {
      const [, g] = o.grab(s, /on pose \$g\(x\) = ([^$]*)\$/), [, d] = o.grab(s, /soit \$g'\(x\) = ([^$]*)\$/), G = fonction(g, 'x'), D = fonction(d, 'x');
      if ([-1.2, 0.4, 0.9].some((x) => !proche(pente(G, x), D(x), 1e-5) || G(x) <= 0 || Math.sign(D(x)) !== Math.sign(x)) || G(0) !== 0) throw new Error('étape fausse');
      return o.ordre(q, [/on pose/, /On dérive/, /Cette dérivée est/, /D'après ces signes/, /Ce minimum/]);
    }
    if (/par l'absurde/.test(s)) return o.ordre(q, [/On suppose/, /On multiplie/, /même produit/, /On a donc/, /La supposition/]);
    if (/u_n/.test(s)) {
      const F = [...s.matchAll(/u_\{n\+1\} = (\d+e\^[^$]*)\$/g)].map((m) => fonction(m[1], 'n'));
      if (F.length !== 3 || F.some((f) => !proche(f(2), F[0](2)))) throw new Error('étape fausse');
      return o.ordre(q, [/On remplace/, /On développe/, /devient un produit/, /On reconnaît/, /ne dépend pas/]);
    }
    const f = fonction(o.grab(s, /f\(x\) = ([^$]*)\$/)[1], 'x'), D = [...s.matchAll(/f'\(x\) = ([^$]*)\$/g)].map((m) => fonction(m[1], 'x')), [, z, val] = o.grab(s, /vaut \$f\((-?\d+)\) = ([^$=]*)/);
    if (D.length !== 2 || D.some((d) => !proche(d(0.7), pente(f, 0.7), 1e-5)) || Math.abs(pente(f, +z)) > 1e-5 || !proche(f(+z), fonction(val)(0))) throw new Error('étape fausse');
    return o.ordre(q, [/On dérive/, /On factorise/, /a le signe/, /est décroissante jusqu/, /Ce minimum/]);
  },
  // tous les couples d'entiers : la pente en 0 doit être celle de (MN)
  'Retrouver une fonction grâce à sa tangente': (q, o) => {
    const [[, y], [u, v]] = points(label(q)), E = fonction(o.grab(texte(q), /\(ax \+ b\)(e[^$]*)\$/)[1], 'x'), R = [];
    for (let a = -12; a < 13; a++) for (let b = -6; b < 7; b++) { const f = (x) => (a * x + b) * E(x); if (Math.abs(f(0) - y) < 1e-9 && Math.abs(y + pente(f, 0) * u - v) < 1e-5) R.push(`(${a};${b})`); }
    if (R.length !== 1) throw new Error(`${R.length} fonctions possibles`);
    return R[0];
  },
  // aire calculée de proche en proche
  "Rectangle d'aire maximale sous une exponentielle": (q, o) => {
    const t = texte(q), f = fonction(o.grab(t, /y = ([^$]*)\$/)[1], 'x'), fin = +o.grab(t, /entre \$0\$ et \$(\d+)\$/)[1], K = t.match(/K\((\d+) ; 0\)/), S = (x) => (K ? +K[1] - x : x) * f(x);
    let m = 0; for (let x = 0; x <= fin * 100; x++) if (S(x / 100) > S(m)) m = x / 100;
    if (m === 0 || m === fin) throw new Error('maximum au bord');
    return m;
  },
  // on retrouve k avec un logarithme, puis on calcule la quantité
  "Évolution sans connaître l'exposant": (q, o) => {
    const t = texte(q), plus = /augment/.test(t), [, T] = o.grab(t, /(?:Au bout de|À) \$(\d+)\$/), [, U] = o.grab(t, /-t-(?:elle|il)[^$]*\$(\d+)\$/), r = o.num(o.grab(t, /\$([\d{},]+)\\,\\%\$/)[1]);
    const k = Math.log(plus ? 1 + r / 100 : r / 100) / T, x = 100 * Math.exp(k * U);
    return arrondi(plus ? x - 100 : x);
  },
  // toutes les abscisses simples : la tangente doit passer par P
  "Tangente menée depuis un point de l'axe": (q, o) => {
    const t = texte(q), f = fonction(o.grab(t, /mapsto ([^$]*)\$/)[1], 'x'), p = +o.grab(t, /P\((-?\d+) ; 0\)/)[1], R = [];
    for (let d = 1; d < 5; d++) for (let n = -48; n < 49; n++) if (pgcd(n, d) === 1 && Math.abs(1 + pente(f, n / d) / f(n / d) * (p - n / d)) < 1e-6) R.push(irr(n, d));
    if (R.length !== 1) throw new Error(`${R.length} points de contact`);
    return R[0];
  }
};
