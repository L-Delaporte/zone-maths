'use strict';
/** 4N1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const ints = (s) => (s.match(/-?\d+/g) || []).map(Number);
/** Valeur d'un calcul écrit en LaTeX : +, -, \times, \div, carré, parenthèses */
const calc = (tex) => {
  const t = tex.replace(/\$|\\left|\\right|\\,|\s|^=/g, '').replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/\\div/g, '/').replace(/−/g, '-');
  let i = 0;
  const atome = () => {
    let v;
    if (t[i] === '(') { i++; v = somme(); if (t[i++] !== ')') throw new Error('parenthèse : ' + tex); } else { const m = t.slice(i).match(/^\d+(\.\d+)?/); if (!m) throw new Error('illisible : ' + tex); i += m[0].length; v = +m[0]; }
    if (t[i] === '^') { v = v ** +t[i + 1]; i += 2; }
    return v;
  };
  const produit = () => { let v = atome(); while (t[i] === '*' || t[i] === '/') v = t[i++] === '*' ? v * atome() : v / atome(); return v; };
  const somme = () => { let v = t[i] === '-' ? (i++, -produit()) : produit(); while (t[i] === '+' || t[i] === '-') v = t[i++] === '+' ? v + produit() : v - produit(); return v; };
  const v = somme();
  if (i < t.length) throw new Error('reste : ' + t.slice(i));
  return v;
};
const proche = (a, b) => Math.abs(a - b) < 1e-9;

module.exports = {
  // on prolonge la suite des résultats affichés, écart par écart
  'Suite de produits à prolonger': (q, o) => {
    const l = [...q.statement.matchAll(/&= (-?\d+)/g)].map((m) => +m[1]), n = +o.grab(q.statement, /pour \$\((-\d+)\)/)[1];
    let v = l[3]; for (let i = 0; i > n; i--) v += l[3] - l[2]; return v;
  },
  'Sauts réguliers sur une droite': (q, o) => {
    const t = label(q);
    if (/arrivée est inconnue/.test(t)) { const [, n, p] = o.grab(t, /Il y a (\d+) sauts de (-\d+)/).map(Number); let v = 0; for (let i = 0; i < n; i++) v += p; return v; }
    const A = +o.grab(t, /arrivée est en (-\d+)/)[1];
    if (/valeur est inconnue/.test(t)) { const n = +o.grab(t, /Il y a (\d+) sauts/)[1]; let p = 0; while (p * n > A) p--; return p; }
    const p = +o.grab(t, /il vaut (-\d+)/)[1]; let k = 0; for (let v = 0; v > A; v += p) k++; return k;
  },
  'Reconnaître le signe d\'un résultat': (q) => { const s = /résultat \*\*positif/.test(q.statement) ? 1 : -1; return q.options.map((t) => Math.sign(calc(t)) === s); },
  'Carré et signe moins': (q, o) => { const v = +o.grab(q.statement, /pour résultat \$(-?\d+)\$/)[1]; return o.multi(q, (t) => calc(t) === v); },
  // on essaie des valeurs de x
  'Signe d\'un facteur inconnu': (q, o) => {
    const e = o.grab(q.statement, /\$\$([\s\S]*?)\$\$/)[1], s = /\*\*positif/.test(q.statement) ? 1 : /\*\*négatif/.test(q.statement) ? -1 : 0;
    const ok = [-3, -1, 0, 1, 3].filter((x) => Math.sign(calc(e.replace(/x/g, `(${x})`))) === s), p = ok.some((x) => x > 0), n = ok.some((x) => x < 0);
    return q.options.map((t) => (/savoir/.test(t) ? p && n : /positif/.test(t) ? p && !n : /négatif/.test(t) ? n && !p : !p && !n && ok.length === 1));
  },
  'Repérer le bon résultat sans poser l\'opération': (q, o) => { const v = calc(o.grab(q.statement, /\$\$([\s\S]*?)\$\$/)[1]); return q.options.map((t) => Math.abs(calc(t) - v) < 1e-6); },
  'Opposé ou inverse d\'un nombre': (q, o) => {
    const t = o.grab(q.statement, /L'un des deux est \$(.*?)\$/)[1], f = t.match(/^(-?)\\dfrac\{(\d+)\}\{(\d+)\}/), n = f ? (f[1] ? -1 : 1) * f[2] : o.num(t), d = f ? +f[3] : 1;
    const [N, M] = /somme/.test(q.statement) ? [-n, d] : [d, n], p = Math.round(N * 1000), m = Math.round(M * 1000), g = o.pgcd(p, m) * Math.sign(m);
    if (Math.abs(/somme/.test(q.statement) ? n / d + p / m : n / d * p / m - 1) > 1e-9) throw new Error('contrôle');
    return m / g === 1 ? String(p / g) : `${p / g}/${m / g}`;
  },
  'Où placer les parenthèses ?': (q, o) => { const v = +o.grab(q.statement, /pour résultat \$(-?\d+)\$/)[1]; return q.options.map((t) => calc(t) === v); },
  // on exécute le programme
  'Une boucle qui multiplie par un nombre négatif': (q, o) => {
    let x = +o.grab(q.statement, /mettre x à (-?\d+)\n/)[1];
    const n = +o.grab(q.statement, /répéter (\d+) fois/)[1], k = +o.grab(q.statement, /x \* \((-\d+)\)/)[1], b = q.statement.match(/ajouter (\d+) à x/);
    for (let i = 0; i < n; i++) { x *= k; if (b) x += +b[1]; } return x;
  },
  // on écrit les 18 trous un par un
  'Score au golf': (q, o) => {
    const t = o.grab(q.statement, /trous, \S+ fait ([\s\S]*)/)[1], lu = (re) => { const m = t.match(re); return m ? +m[1] : 0; };
    const trous = [...Array(lu(/\$(\d+)\$ eagles?/)).fill(-2), ...Array(lu(/\$(\d+)\$ bogeys?/)).fill(1), ...Array(lu(/\$(\d+)\$ doubles? bogeys?/)).fill(2), ...Array(lu(/\$(\d+)\$ birdies?/)).fill(-1)], total = (l) => l.reduce((s, x) => s + x, 0);
    if (!/Combien de \*\*birdies/.test(t)) return total(trous);
    const but = +o.grab(t, /total est \$([+-]?\d+)\$/)[1]; let k = 0; while (total(trous) > but) { trous.push(-1); k++; }
    if (trous.length > 18) throw new Error('trop de trous'); return k;
  },
  'Vérifier un calcul ligne par ligne': (q) => { const l = [...q.statement.matchAll(/\*\*Ligne \d\*\* : \$(.*?)\$/g)].map((m) => calc(m[1])); if (l.length !== 4) throw new Error('lignes'); return l.findIndex((v) => v !== l[0]) + 1; },
  'Choisir trois cartes pour un produit record': (q, o) => {
    const l = ints(label(q)), r = []; for (const a of l) for (const b of l) for (const c of l) if (new Set([a, b, c]).size === 3) r.push(a * b * c);
    return /\*\*grand/.test(q.statement) ? Math.max(...r) : Math.min(...r);
  },
  // on essaie toutes les valeurs des trois cases cachées
  'Une grille de produits': (q) => {
    const t = label(q), L = [...t.matchAll(/Ligne \d : (.*?) ; (.*?) ; (.*?), produit (-?\d+)/g)].map((m) => m.slice(1)), C = ints(t.split('colonnes : ')[1]), S = new Set();
    for (let a = -9; a <= 9; a++) for (let b = -9; b <= 9; b++) for (let c = -9; c <= 9; c++) {
      const g = L.map((r) => r.slice(0, 3).map(Number)); g[0][0] = a; g[0][1] = b; g[1][0] = c;
      if (g.every((r, i) => r[0] * r[1] * r[2] === +L[i][3]) && C.every((p, j) => g[0][j] * g[1][j] * g[2][j] === p)) S.add(a);
    }
    if (S.size !== 1) throw new Error('solutions : ' + [...S]); return [...S][0];
  },
  'Deux nombres cachés': (q, o) => { const [, s, p] = o.grab(q.statement, /\*\*somme\*\* \$(-?\d+)\$ et pour \*\*produit\*\* \$(-?\d+)\$/).map(Number), l = []; for (let x = -200; x <= 200; x++) if (x * (s - x) === p) l.push(x); return Math.min(...l); },
  'Un relevé effacé': (q, o) => {
    const l = o.grab(q.statement, /\| °C \|(.*)\|/)[1].split('|').map((x) => x.trim()), m = +o.grab(q.statement, /est \$(-?\d+)\$ °C/)[1];
    for (let x = -60; x <= 60; x++) if (proche(l.reduce((s, z) => s + (z === '?' ? x : +z.replace(/\$/g, '')), 0) / l.length, m)) return x;
    throw new Error('aucune valeur');
  },
  // chaque affirmation est essayée sur beaucoup de couples
  'Des signes sans connaître les nombres': (q, o) => {
    const deux = /tous les deux/.test(q.statement), V = [0.5, 1, 2, 3, 7, 20];
    return o.multi(q, (t) => {
      const [, e, s] = t.match(/^\$(.*?)\$ est (positif|négatif)/), f = e.replace(/\\dfrac\{a\}\{b\}/, 'a \\div b');
      return V.every((x) => V.every((y) => { const v = calc(f.replace(/a/g, `(-${x})`).replace(/b/g, deux ? `(-${y})` : `${y}`)); return s === 'positif' ? v > 0 : v < 0; }));
    });
  }
};
