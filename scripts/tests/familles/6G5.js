'use strict';
/** 6G5 : chaque réponse est retrouvée d'après l'énoncé affiché et la description des figures, par une autre voie que le générateur. */
const labels = (q) => [...q.statement.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]);
const piles = (t) => t.match(/rangée de gauche à droite : ([\d, ;]+)/)[1].split(';').map((l) => l.split(',').map(Number));
/** Liste des cubes [colonne, rangée, étage] : tout se compte ensuite cube par cube */
const cubes = (h) => { const l = []; h.forEach((r, i) => r.forEach((n, c) => { for (let k = 1; k <= n; k++) l.push([c, i, k]); })); return l; };
const distinct = (l) => new Set(l.map(String)).size;
/** Hauteurs d'une vue : cubes projetés, comptés par abscisse */
const vue = (l, axe, large) => { const s = new Set(l.map((c) => `${c[axe]},${c[2]}`)); return Array.from({ length: large }, (_, i) => [...s].filter((x) => +x.split(',')[0] === i).length); };
/** Un cube que l'on fait rouler sur le patron : l'empreinte de chaque case est la face posée dessus */
const roule = (cases) => {
  const cle = (x, y) => `${x},${y}`, tout = new Set(cases.map((c) => cle(...c))), vu = {}, file = [[cases[0][0], cases[0][1], { bas: 0, haut: 1, nord: 2, sud: 3, est: 4, ouest: 5 }]];
  while (file.length) {
    const [x, y, d] = file.shift(), k = cle(x, y);
    if (!tout.has(k) || vu[k] !== undefined) continue;
    vu[k] = d.bas;
    file.push([x + 1, y, { bas: d.est, est: d.haut, haut: d.ouest, ouest: d.bas, nord: d.nord, sud: d.sud }], [x - 1, y, { bas: d.ouest, ouest: d.haut, haut: d.est, est: d.bas, nord: d.nord, sud: d.sud }],
      [x, y + 1, { bas: d.sud, sud: d.haut, haut: d.nord, nord: d.bas, est: d.est, ouest: d.ouest }], [x, y - 1, { bas: d.nord, nord: d.haut, haut: d.sud, sud: d.bas, est: d.est, ouest: d.ouest }]);
  }
  return cases.map((c) => vu[cle(...c)]);
};
/** Cases d'un patron décrit ligne par ligne : [colonne, ligne, nom] */
const lire = (t) => [...t.matchAll(/ligne (\d+) : ([^;.]*)/g)].flatMap((m) => [...m[2].matchAll(/colonne (\d+)(?: \((\w)\))?/g)].map((c) => [+c[1], +m[1], c[2]]));

module.exports = {
  'Nommer un solide dessiné': (q) => {
    const t = labels(q)[0];
    const nom = /six faces carrées/.test(t) ? 'un cube' : /six faces rect/.test(t) ? 'un pavé droit' : /deux bases/.test(t) ? 'un prisme droit' : /une seule base/.test(t) ? 'une pyramide' : /deux disques/.test(t) ? 'un cylindre' : /un disque/.test(t) ? 'un cône' : 'une boule';
    return q.options.map((o) => o === nom);
  },
  'Choisir la vue de dessus': (q) => {
    const [a, b] = labels(q), sol = new Set(cubes(piles(a)).map((c) => `${c[1]},${c[0]}`));
    const D = [...b.matchAll(/Dessin (\d), carrés présents[^:]*: ([\d, ;]+)\./g)].map((m) => [m[1], m[2].split(';').flatMap((l, i) => l.split(',').map((v, j) => (+v ? `${i},${j}` : null)).filter(Boolean))]);
    return q.options.map((o) => { const d = D.find((x) => o === `le dessin ${x[0]}`)[1]; return d.length === sol.size && d.every((x) => sol.has(x)); });
  },
  'Les cubes d\'un seul étage': (q) => { const k = 1 + ['premier', 'deuxième', 'troisième'].indexOf(q.statement.match(/au \*\*(\S+) étage/)[1]); return cubes(piles(labels(q)[0])).filter((c) => c[2] === k).length; },
  // solide construit pour de bon : sommets, puis arêtes ; les faces par la relation d'Euler
  'Compter sur un solide dessiné': (q) => {
    const t = labels(q)[0], n = +t.match(/a (\d) côtés/)[1], S = [], A = [];
    if (/^Pyramide/.test(t)) { for (let i = 0; i < n; i++) { S.push(i); A.push([i, (i + 1) % n], [i, 's']); } S.push('s'); } else for (let i = 0; i < n; i++) { S.push(`b${i}`, `h${i}`); A.push([`b${i}`, `b${(i + 1) % n}`], [`h${i}`, `h${(i + 1) % n}`], [`b${i}`, `h${i}`]); }
    const quoi = q.statement.match(/Combien (?:de |d')(faces|arêtes|sommets)/)[1];
    return quoi === 'sommets' ? S.length : quoi === 'arêtes' ? A.length : A.length - S.length + 2;
  },
  // coordonnées réelles des huit sommets, puis distances
  'Un trajet sur les arêtes d\'un pavé': (q) => {
    const [, a, b, c] = q.statement.match(/AB = (\d+)\$ cm, \$BC = (\d+)\$ cm et \$BF = (\d+)\$/).map(Number), P = { A: [0, 0, 0], B: [a, 0, 0], C: [a, 0, b], D: [0, 0, b], E: [0, c, 0], F: [a, c, 0], G: [a, c, b], H: [0, c, b] };
    const m = q.statement.match(/part de \$(\w)\$, passe par (.*?) et s'arrête en \$(\w)\$/), ch = [m[1], ...m[2].match(/[A-H]/g), m[3]];
    return ch.slice(1).reduce((s, x, i) => { const d = P[x].map((v, j) => Math.abs(v - P[ch[i]][j])); if (d.filter((v) => v).length !== 1) throw new Error('pas une arête'); return s + Math.hypot(...d); }, 0);
  },
  'Du plan au dessin': (q) => {
    const [a, b] = labels(q), V = cubes(piles(a)).map(String).sort().join('|');
    const D = [...b.matchAll(/Dessin (\d), (hauteurs[^.]*)\./g)].map((m) => [m[1], cubes(piles(m[2])).map(String).sort().join('|')]);
    return q.options.map((o) => D.find((x) => o === `le dessin ${x[0]}`)[1] === V);
  },
  'Le carré qui manque au patron': (q) => {
    const [a, b] = labels(q)[0].split('Quatre cases en pointillés'), N = lire(a).map((c) => c.slice(0, 2)), K = [...b.matchAll(/case (\d) en ligne (\d+), colonne (\d+)/g)].map((m) => [m[1], [+m[3], +m[2]]]);
    return q.options.map((o) => new Set(roule(N.concat([K.find((x) => o === `la case ${x[0]}`)[1]]))).size === 6);
  },
  'Faces opposées sur un patron de cube': (q) => {
    const N = lire(labels(q)[0]), r = roule(N.map((c) => c.slice(0, 2))), x = q.statement.match(/à la face (\w) \?/)[1], v = r[N.findIndex((c) => c[2] === x)], opp = v % 2 ? v - 1 : v + 1;
    if (new Set(r).size !== 6) throw new Error('ce n\'est pas un patron');
    return q.options.map((o) => o === `la face ${N[r.indexOf(opp)][2]}`);
  },
  // deux boucles : le tour de deux rectangles
  'Le ruban du paquet': (q) => { const [, a, b, c] = labels(q)[0].match(/longueur (\d+) cm, largeur (\d+) cm, hauteur (\d+) cm/).map(Number), tour = (x, y) => x + y + x + y; return tour(a, c) + tour(b, c) + +q.statement.match(/faut \$(\d+)\$ cm de ruban en plus/)[1]; },
  'Vrai ou faux sur un assemblage': (q, o) => {
    const h = piles(labels(q)[0]), l = cubes(h), nl = h.length, F = vue(l, 0, 3), Gau = vue(l, 1, nl), nombres = (t) => [...t.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]), haut = Math.max(...l.map((c) => c[2]));
    return o.multi(q, (t) => {
      const n = nombres(t);
      if (/^L'assemblage/.test(t)) return n[0] === l.length;
      if (/vue de face/.test(t)) return n.join() === F.join();
      if (/vue de gauche/.test(t)) return n.join() === Gau.join();
      if (/vue de droite/.test(t)) return n.join() === Gau.slice().reverse().join();
      if (/vue de dessus/.test(t)) return n[0] === distinct(l.map((c) => [c[0], c[1]]));
      if (/deuxième étage/.test(t)) return n[0] === l.filter((c) => c[2] === 2).length;
      let vide = 0; for (let c = 0; c < 3; c++) for (let i = 0; i < nl; i++) for (let k = 1; k <= haut; k++) if (h[i][c] < k) vide++;
      return n[0] === vide;
    });
  },
  // on retire réellement les cubes un par un, tant que les deux vues ne changent pas
  'Retirer des cubes sans changer deux vues': (q) => {
    const h = piles(labels(q)[0]), nc = h[0].length, vues = () => { const l = cubes(h); return `${vue(l, 0, nc)}|${[...new Set(l.map((c) => `${c[0]},${c[1]}`))].sort()}`; }, but = vues();
    let r = 0, encore = true;
    while (encore) { encore = false; for (let i = 0; i < h.length; i++) for (let c = 0; c < nc; c++) if (h[i][c]) { h[i][c]--; if (vues() === but) { r++; encore = true; } else h[i][c]++; } }
    return r;
  },
  'Un cube percé': (q) => {
    const t = labels(q)[0], n = +t.match(/cube de (\d)/)[1], R = ['première', 'deuxième', 'troisième', 'quatrième', 'cinquième'], vide = new Set();
    [...t.matchAll(/(face de devant|face de droite|le dessus), case de la (\S+) colonne à partir (?:de la gauche|du fond), (\S+) (?:ligne|rangée)/g)].forEach((m) => { const a = R.indexOf(m[2]), b = R.indexOf(m[3]); for (let i = 0; i < n; i++) vide.add(String(m[1] === 'face de devant' ? [a, i, b] : m[1] === 'face de droite' ? [i, a, b] : [a, b, i])); });
    let k = 0; for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) if (!vide.has(String([x, y, z]))) k++;
    return k;
  },
  // des dés tirés au hasard : seule la face du haut de la tour est imposée
  'Une tour de dés': (q) => { const [, n, t] = labels(q)[0].match(/Tour de (\d+) dés.*nombre (\d)/).map(Number); let s = 7 - t; for (let i = 1; i < n; i++) { const x = 1 + (i * 5) % 6; s += x + (7 - x); } return s; }
};
