'use strict';
/** 2S2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (énumération, essais). */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const v = (s) => Number(String(s).replace(/[$\s]|\\,/g, '').replace(/\{,\}/g, '.').replace(',', '.'));
const ar = (x) => Math.round(x * 1e6) / 1e6;
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
/** Cases chiffrées des lignes d'un tableau Markdown */
const rangs = (q) => q.statement.split('\n').filter((l) => /^\|/.test(l) && !/-{3}/.test(l)).map((l) => l.split('|').slice(1, -1).map((x) => x.trim()));
/** Arbre à deux niveaux d'après la description : { X: '0,3', 'X>Y': '?' }, « !X » pour le contraire */
const arbre = (q) => Object.fromEntries(label(q).replace(/^Arbre pondéré\. /, '').replace(/\.$/, '').split(' ; ').map((s) => { const [n, p] = s.split(' : '); return [n.replace(/contraire de /g, '!').replace(' puis ', '>'), p]; }));
const frLat = (t) => t.match(/\\dfrac\{(\d+)\}\{(\d+)\}/).slice(1).map(Number);

module.exports = {
  'De la phrase à la notation': (q) => {
    const s = q.statement, [, X, dx, Y] = s.match(/On note \$([A-Z])\$ : « il (.*?) » et \$([A-Z])\$/), p = s.split('\n\n')[1];
    const attendu = /\*\*parmi/.test(p) || /on apprend/.test(p) ? `P_{${X}}(${Y})` : / ou qu'il /.test(p) ? `P(${X} \\cup ${Y})` : / et qu'il (ne |n'ait |ait 18 ans ou plus)/.test(p) ? `P(\\overline{${X}} \\cap ${Y})` : `P(${X} \\cap ${Y})`;
    if (/on apprend/.test(p) && !p.includes(`qu'il ${dx}`)) throw new Error('groupe connu inattendu');
    return q.options.map((o) => o === `$${attendu}$`);
  },
  // On fabrique la population, personne par personne, puis on compte
  'Lire un diagramme de Venn': (q) => {
    const [a, i, b, o] = label(q).match(/\d+/g).map(Number), gens = [];
    for (const [n, x, y] of [[a, 1, 0], [i, 1, 1], [b, 0, 1], [o, 0, 0]]) for (let k = 0; k < n; k++) gens.push([x, y]);
    const f = q.statement.match(/Calculer \$P\((.*?)\)\$/)[1], t = /overline/.test(f) ? ([x, y]) => x && !y : /cap/.test(f) ? ([x, y]) => x && y : /cup/.test(f) ? ([x, y]) => x || y : f === 'N' ? ([x, y]) => !x && !y : ([x]) => x;
    return irr(gens.filter(t).length, gens.length);
  },
  // Chaque phrase est calculée sur 1 000 000 d'éléments répartis d'après l'arbre
  'Ce que dit un nombre sur l\'arbre': (q) => {
    const A = arbre(q), t = texte(q), [, X, gx, Y, gy] = t.match(/arbre, \$([A-Z])\$ correspond aux (.*?) et \$([A-Z])\$ aux (.*?)\./), n = (k) => v(A[k]);
    const e = { xy: n(X) * n(`${X}>${Y}`), xn: n(X) * n(`${X}>!${Y}`), ny: n(`!${X}`) * n(`!${X}>${Y}`), nn: n(`!${X}`) * n(`!${X}>!${Y}`) };
    const G = (s) => { const g = s.trim(); if (g === gx) return ['xy', 'xn']; if (g === gy) return ['xy', 'ny']; return /beau|difficile|magasin|adultes/.test(g) ? ['ny', 'nn'] : ['xn', 'nn']; };
    const S = (l) => l.reduce((s, k) => s + e[k], 0);
    return q.options.map((o) => {
      const p = v(o.match(/\$([\d.]+)\\,\\%\$/)[1]) / 100, c = o.match(/^Parmi les (.*?), .*? sont des (.*)\.$/), d = o.match(/sont à la fois des (.*?) et des (.*)\.$/), m = o.match(/sont des (.*)\.$/);
      const x = c ? S(G(c[1]).filter((k) => G(c[2]).includes(k))) / S(G(c[1])) : d ? S(G(d[1]).filter((k) => G(d[2]).includes(k))) : S(G(m[1]));
      return Math.abs(x - p) < 1e-9;
    });
  },
  'Calculer avec une loi donnée': (q) => {
    const [x, p] = rangs(q).map((l) => l.slice(1).map(v)), [, m, k] = q.statement.match(/\*\*(au moins|au plus)\*\* \$(\d+)\$/);
    return ar(1 - x.reduce((s, y, i) => s + ((m === 'au moins' ? y < +k : y > +k) ? p[i] : 0), 0));
  },
  'Deux dés et un tableau': (q) => {
    const f = +q.statement.match(/à \$(\d+)\$ faces/)[1], [, e, k] = q.statement.match(/\*\*(.*?) \$(\d+)\$\*\*/), sup = /au moins/.test(e); let n = 0;
    for (let a = 1; a <= f; a++) for (let b = 1; b <= f; b++) { const x = (/écart/.test(e) ? Math.max(a, b) - Math.min(a, b) : /grand/.test(e) ? (a > b ? a : b) : /petit/.test(e) ? (a < b ? a : b) : a * b); if (sup ? x >= +k : x === +k) n++; }
    return irr(n, f * f);
  },
  'Une part d\'une part': (q) => { // effectifs sur 10 000 personnes
    const [s, t] = [...q.statement.matchAll(/\$(\d+)\\,\\%\$/g)].map((m) => +m[1]), groupe = 10000 / 100 * s, oui = groupe / 100 * t;
    return ar((/sans/.test(q.statement.split('Quelle est')[1].split('?')[0]) ? groupe - oui : oui) / 10000);
  },
  'Quel total au dénominateur ?': (q, o) => {
    const [, l1, l2] = rangs(q).map((l) => l.slice(1).map(v)), [, X, Y] = q.statement.match(/On note \$([A-Z])\$ : .*? et \$([A-Z])\$ :/), gens = [];
    [[l1[0], 1, 1], [l1[1], 1, 0], [l2[0], 0, 1], [l2[1], 0, 0]].forEach(([n, x, y]) => { for (let k = 0; k < n; k++) gens.push({ [X]: x, [Y]: y }); });
    const f = (s) => s.split('\\cap').map((e) => { const L = e.match(/[A-Z]/)[0]; return /overline/.test(e) ? (g) => !g[L] : (g) => g[L]; }), ok = (s, g) => f(s).every((h) => h(g));
    return o.multi(q, (t) => { const [n, d] = frLat(t), m = t.match(/P(?:_\{((?:[^{}]|\{[^}]*\})*)\})?\((.*?)\) =/), G = m[1] ? gens.filter((g) => ok(m[1], g)) : gens; return Math.abs(G.filter((g) => ok(m[2], g)).length / G.length - n / d) < 1e-9; });
  },
  'Retrouver une branche avec un chemin': (q) => { // on essaie toutes les valeurs, de 0,01 à 0,99
    const A = arbre(q), X = Object.keys(A)[0], [, y, c] = q.statement.match(/\\cap (.*?)\) = ([\d{},]+)\$/), Y = y.match(/[A-Z]/)[0], k = `${X}>${/overline/.test(y) ? '!' : ''}${Y}`;
    if ((A[X] === '?') === (A[k] === '?')) throw new Error('un seul « ? » attendu sur le chemin');
    for (let i = 1; i < 100; i++) if (Math.abs((A[X] === '?' ? i / 100 : v(A[X])) * (A[k] === '?' ? i / 100 : v(A[k])) - v(c)) < 1e-9) return i / 100;
    throw new Error('aucune valeur');
  },
  'Une information cachée': (q) => { // on essaie tous les effectifs communs
    const [N, a, b, o] = [...texte(q).matchAll(/\$(\d+)\$/g)].map((m) => +m[1]);
    for (let i = 0; i <= Math.min(a, b); i++) if ((a - i) + i + (b - i) + o === N) return irr(i, a);
    throw new Error('aucun effectif commun');
  },
  'Un pourcentage, quatre titres de journal': (q) => {
    const [, l1, l2] = rangs(q).map((l) => l.slice(1).map(v)), gens = [[l1[0], 'x', 'y'], [l1[1], 'x', ''], [l2[0], '', 'y'], [l2[1], '', '']];
    const X = /moins de 30 ans|livrés|débutants/, NX = /30 ans ou plus|servis en magasin|confirmés/, Y = /favorables|satisfaits|blessés/;
    const S = (f) => gens.filter(f).reduce((s, g) => s + g[0], 0), lire = (t) => (g) => (!X.test(t) || g[1] === 'x') && (!NX.test(t) || g[1] === '') && (!Y.test(t) || g[2] === 'y');
    return q.options.map((o) => { const [, p, , groupe, dit] = o.match(/\$([\d.]+)\\,\\%\$ (des) (.*?) ((?:ont|sont|se sont) .*) »/), g = lire(groupe), d = lire(dit); return Math.abs(S((x) => g(x) && d(x)) / S(g) - +p / 100) < 1e-9; });
  },
  'Combien de boules vertes ?': (q) => { // on tire réellement toutes les paires
    const r = +q.statement.match(/contient \$(\d+)\$ boules rouges/)[1], m = q.statement.match(/deux rouges est \$\\dfrac\{(\d+)\}\{(\d+)\}\$/).slice(1).map(Number);
    for (let g = 1; g < 60; g++) { let ok = 0, tot = 0; for (let i = 0; i < r + g; i++) for (let j = 0; j < r + g; j++) if (i !== j) { tot++; if (i < r && j < r) ok++; } if (ok * m[1] === tot * m[0]) return g; }
    throw new Error('aucune urne');
  },
  'Réussir en trois essais au plus': (q) => { // somme des chemins de réussite
    const [a, b, c] = [...q.statement.matchAll(/\$(0\{,\}\d+)\$/g)].map((m) => v(m[1])), [, fin] = q.statement.split('Quelle est'), l = [a, (1 - a) * b, (1 - a) * (1 - b) * c];
    return ar(/troisième/.test(fin) ? l[2] : l[0] + l[1] + l[2]);
  },
  'La probabilité estimée par un programme': (q) => {
    const t = q.statement.replace(/&gt;/g, '>').replace(/&lt;/g, '<'), [c1, c2] = [...t.matchAll(/if (a.*?|b.*?):/g)].map((m) => m[1]);
    const teste = (s, a, b) => { const [, g, op, d] = s.match(/^(.*?) (>=|<=|==|!=|>) (.*)$/), x = (e) => (e === 'a + b' ? a + b : e === 'a * b' ? a * b : e === 'a' ? a : e === 'b' ? b : +e), [L, R] = [x(g), x(d)]; return { '>=': L >= R, '<=': L <= R, '==': L === R, '!=': L !== R, '>': L > R }[op]; };
    let n = 0, k = 0; for (let a = 1; a < 7; a++) for (let b = 1; b < 7; b++) if (teste(c1, a, b)) { n++; if (teste(c2, a, b)) k++; }
    return irr(k, n);
  },
  'La valeur extrême d\'une probabilité': (q) => { // population de 100 personnes : tous les recouvrements possibles
    const [a, b] = [...q.statement.split('On sait seulement')[1].matchAll(/= (0\{,\}\d+)\$/g)].map((m) => Math.round(100 * v(m[1]))), petit = /plus petite/.test(q.statement), N = /possible de \$P\(N\)\$/.test(q.statement), l = [];
    for (let i = 0; i <= Math.min(a, b); i++) { const o = 100 - a - b + i; if (o >= 0) l.push(N ? o : i); }
    return (petit ? Math.min(...l) : Math.max(...l)) / 100;
  }
};
