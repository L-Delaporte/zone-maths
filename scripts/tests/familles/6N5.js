'use strict';
/** 6N5 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (soustractions répétées, essais, énumération). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
/** Nombres d'un texte, en LaTeX ou en français */
const nums = (s) => (String(s).replace(/(\d)\\,(?=\d{3})/g, '$1').replace(/(\d)[\u202f\u00a0](?=\d{3})/g, '$1').replace(/\{,\}/g, '.').replace(/(\d),(\d)/g, '$1.$2').match(/\d+(?:\.\d+)?/g) || []).map(Number);
const sansFigure = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
/** Division euclidienne par soustractions répétées : [quotient, reste] */
const partage = (n, d) => { let q = 0; while (n >= d) { n -= d; q++; } return [q, n]; };
const juste = (n, d) => partage(n, d)[1] === 0;

module.exports = {
  'Lire une division sur une demi-droite': (q) => {
    const l = label(q), n = +l.match(/nombre (\d+)/)[1], arrivees = nums(l.match(/arrivent à ([\d, ]+)\./)[1].replace(/, /g, ' ; '));
    return /\*\*quotient\*\*/.test(q.statement) ? arrivees.length : n - Math.max(...arrivees);
  },
  'Reconnaître une division euclidienne': (q) => {
    const [n, d] = nums(q.statement), [Q, r] = partage(n, d);
    return q.options.map((t) => { const [a, b, c, e] = nums(t); return / \+ /.test(t) && a === n && b === d && c === Q && e === r; });
  },
  'Multiple ou diviseur : la phrase juste': (q) => q.options.map((t) => { const [x, y] = nums(t); return /diviseur/.test(t) ? juste(y, x) : x >= y && juste(x, y); }),
  // on ajoute un objet à la fois jusqu'à ce que tout soit plein
  'Compléter la dernière boîte': (q) => { const [n, b] = nums(q.statement); let k = 0; while (!juste(n + k, b)) k++; return k; },
  'Choisir la division et utiliser le résultat': (q) => {
    const s = q.statement, c = /même (somme|longueur|quantité)/.test(s) ? /virgule/ : /au minimum|toutes les coller/.test(s) ? /plus/ : /ne sont pas|ne servent pas/.test(s) ? /reste$/ : /quotient$/;
    return q.options.map((t) => c.test(t));
  },
  'Encadrer un quotient sans poser la division': (q) => { const [n, d] = nums(q.statement), Q = n / d; return q.options.map((t) => { const [x, y] = nums(t); return x < Q && Q < y; }); },
  // on refait la division pour chaque valeur possible du nombre caché
  'Un nombre caché dans une division posée': (q) => {
    const l = label(q), n = +l.match(/posée de (\d+)/)[1], quot = l.match(/Quotient : (.*?)\. Sous/)[1], r = +l.match(/dernier reste, (\d+)/)[1], n2 = +l.match(/en bas : (\d+)/)[1], n3 = l.match(/puis (\d+|un nombre caché)/)[1], d = l.match(/ par (\d+|un diviseur caché)/)[1];
    const S = [];
    for (let x = 2; x < 10; x++) {
      if (d !== 'un diviseur caché' && +d !== x) continue;
      const [a, b, c] = String(n), [q1, r1] = partage(+a, x), m2 = +(r1 + b), [q2, r2] = partage(m2, x), m3 = +(r2 + c), [q3, r3] = partage(m3, x), Q = `${q1}${q2}${q3}`;
      const motif = /caché/.test(quot) ? quot.split(', ').map((t) => (/caché/.test(t) ? '.' : t)).join('') : quot;
      if (m2 !== n2 || r3 !== r || (!/caché/.test(n3) && +n3 !== m3) || !new RegExp(`^${motif}$`).test(Q)) continue;
      S.push(/caché/.test(d) ? x : /caché/.test(n3) ? m3 : +Q[motif.indexOf('.')]);
    }
    return new Set(S).size === 1 ? S[0] : 'plusieurs réponses';
  },
  'Une égalité, deux divisions': (q, o) => o.multi(q, (t) => {
    const N = nums(t);
    if (/euclidienne/.test(t)) return partage(N[0], N[1])[/le quotient est/.test(t) ? 0 : 1] === N[2];
    return / diviseur /.test(t) ? juste(N[1], N[0]) : N[0] >= N[1] && juste(N[0], N[1]);
  }),
  // on essaie tous les prix, centime par centime
  'Comparer deux lots': (q) => {
    const L = [...sansFigure(q).matchAll(/un lot de \$(\d+)\$, à (\d+),(\d\d) €/g)].map((m) => [+m[1], +m[2] * 100 + +m[3]]); let c = 1;
    while (!L.some(([n, p]) => n * c === p)) c++;
    return c / 100;
  },
  // on enfile les perles une à une
  'Défi : compter dans un motif': (q) => {
    const M = label(q).match(/ordre : (.*)\./)[1].split(', ').map((x) => x.replace('une ', '')), s = sansFigure(q), n = nums(s)[0], f = s.match(/perles (\w+?)s y a-t-il/u) || s.match(/perles (\S+?)s y a-t-il/); let c = 0;
    for (let i = 0; i < n; i++) if (M[i % M.length] === f[1]) c++;
    return c;
  },
  'Défi : des lots identiques': (q) => { const [a, b] = nums(q.statement); let k = Math.min(a, b); while (!juste(a, k) || !juste(b, k)) k--; return /y a-t-il dans chaque/.test(q.statement) ? partage(a, k)[0] : k; },
  // on essaie tous les dividendes
  'Défi : le plus grand dividende': (q) => {
    const s = q.statement, [b, k] = nums(s); let z = 0;
    for (let n = 0; n < 2000; n++) { const [Q, r] = partage(n, b); if (/égaux/.test(s) ? Q === r : /fois le reste/.test(s) ? Q === k * r : Q === k) z = n; }
    return z;
  },
  'Défi : un multiple avec des cartes': (q) => {
    const c = nums(label(q)).slice(-4), m = q.statement.match(/plus (grand|petit) multiple de \$(\d+)\$/), l = [];
    for (let n = 100; n < 1000; n++) { const d = [...String(n)].map(Number); if (new Set(d).size === 3 && d.every((x) => c.includes(x)) && juste(n, +m[2])) l.push(n); }
    return m[1] === 'grand' ? Math.max(...l) : Math.min(...l);
  }
};
