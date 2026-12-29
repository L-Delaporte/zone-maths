/** 6G5 (6e, vision dans l'espace) : erreurs reconnues, ['fautes_' + id], et exercices propres au chapitre, ['familles_' + id]. Recalcul : scripts/tests/familles/6G5.js. */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, liste, exo, qcm, multi } = G.atelier;
  const { C, fig, T, L, rect, polygone, ligne, cercle, fleche, point } = G.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  const somme = (l) => l.reduce((s, x) => s + x, 0);
  const pi = Math.PI, CACHE = { d: '5 4', w: 1.5, c: C.gris };

  // ----- Assemblages : h[rangée][colonne], rangée 0 au fond, colonne 0 à gauche
  const P3 = (x, y, u) => (c, l, k) => [x + (c - l) * u * 0.866, y + (c + l) * u / 2 - k * u];
  const face = (P, [c, f]) => polygone(P, { fond: C.fond, f: 1, w: 1.1 }) + polygone(P, { fond: c, f, w: 1.1 });
  /** teinte(c, l, k, côté) = [couleur, opacité] ; côté 0 : dessus, 1 : devant, 2 : à droite */
  const BLEU = (c, l, k, s) => [C.bleu, [0.14, 0.36, 0.62][s]];
  const cubes = (h, x, y, u, teinte = BLEU) => {
    const p = P3(x, y, u), H = (c, l) => (h[l] && h[l][c]) || 0, tout = [];
    h.forEach((li, l) => li.forEach((n, c) => range(n).forEach((k) => tout.push([c, l, k]))));
    return tout.sort((a, b) => somme(a) - somme(b)).map(([c, l, k]) => (H(c, l) === k + 1 ? face([p(c, l, k + 1), p(c + 1, l, k + 1), p(c + 1, l + 1, k + 1), p(c, l + 1, k + 1)], teinte(c, l, k, 0)) : '')
      + (H(c, l + 1) <= k ? face([p(c, l + 1, k), p(c + 1, l + 1, k), p(c + 1, l + 1, k + 1), p(c, l + 1, k + 1)], teinte(c, l, k, 1)) : '')
      + (H(c + 1, l) <= k ? face([p(c + 1, l, k), p(c + 1, l + 1, k), p(c + 1, l + 1, k + 1), p(c + 1, l, k + 1)], teinte(c, l, k, 2)) : '')).join('');
  };
  const dites = (h) => `rangée du fond d'abord, chaque rangée de gauche à droite : ${h.map((l) => l.join(', ')).join(' ; ')}`;
  /** Assemblage seul, avec la flèche qui montre le devant */
  const dessin = (h, u = 26) => {
    const p = P3(0, 0, u), nl = h.length, nc = h[0].length, M = p(nc / 2, nl, 0);
    return fig(`Assemblage de cubes en perspective. Hauteurs des piles, ${dites(h)}.`, cubes(h, 0, 0, u) + fleche([M[0] - 34, M[1] + 22], [M[0] - 10, M[1] + 7], { c: C.rouge, w: 2.2 }) + T(M[0] - 40, M[1] + 38, 'devant', { c: C.rouge, t: 13 }));
  };
  /** Vue de dessus, avec les hauteurs si code est vrai */
  const cases = (h, x, y, u, code) => h.map((l, i) => l.map((n, c) => (code ? rect(x + c * u, y + i * u, u, u, { fond: C.bleu, f: 0.12, w: 1.4 }) + T(x + (c + 0.5) * u, y + (i + 0.5) * u + 5, n, { t: 15, g: 700 }) : n ? rect(x + c * u, y + i * u, u, u, { fond: C.bleu, f: 0.3, w: 1.4 }) : '')).join('')).join('');
  const code = (h) => fig(`Vue de dessus codée : hauteurs des piles, ${dites(h)}.`, cases(h, 0, 0, 34, true) + fleche([h[0].length * 17, h.length * 34 + 24], [h[0].length * 17, h.length * 34 + 5], { c: C.rouge, w: 2.2 }) + T(h[0].length * 17, h.length * 34 + 40, 'devant', { c: C.rouge, t: 13 }));
  /** Hauteurs qui diminuent vers la droite et vers le devant : toutes les piles se voient */
  const tas = (nl, nc, hm) => { const h = []; range(nl).forEach((l) => { h.push([]); range(nc).forEach((c) => { const m = Math.min(l ? h[l - 1][c] : hm, c ? h[l][c - 1] : hm); h[l].push(l + c ? rnd(0, m) : m); }); }); return h; };
  const total = (h) => somme(h.map(somme));
  const auSol = (h) => h.flat().filter((x) => x > 0).length;
  const etage = (h, k) => h.flat().filter((x) => x >= k).length;
  const descend = (h) => h.every((l, i) => l.every((n, c) => n >= 0 && (!i || h[i - 1][c] >= n) && (!c || l[c - 1] >= n)));
  const visible = (h, c, l, k) => { const H = (a, b) => (h[b] && h[b][a]) || 0; return H(c, l) === k + 1 || H(c + 1, l) <= k || H(c, l + 1) <= k; };
  const vus = (h, garde = () => true) => { let n = 0; h.forEach((li, l) => li.forEach((m, c) => range(m).forEach((k) => { if (garde(k) && visible(h, c, l, k)) n++; }))); return n; };
  const facade = (h) => h[0].map((_, c) => Math.max(...h.map((l) => l[c])));
  const cote = (h) => h.map((l) => Math.max(...l));
  const memes = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const plein = (a, b, c) => range(b).map(() => Array(a).fill(c));

  // ----- Patrons du cube : liste de cases [colonne, ligne]
  const PATRONS = [
    [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [0, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [1, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [2, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 2]],
    [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 2]],
    [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]],
    [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]];
  const cale = (n) => { const a = Math.min(...n.map((p) => p[0])), b = Math.min(...n.map((p) => p[1])); return n.map(([x, y]) => [x - a, y - b]); };
  const tourne = (n) => { let c = n, k = rnd(0, 3); if (rnd(0, 1)) c = c.map(([x, y]) => [-x, y]); while (k--) c = c.map(([x, y]) => [-y, x]); return cale(c); };
  /** Direction de chaque case une fois pliée : [axe signé], de 1 à 3 ou de -1 à -3 ; la première case est le fond du cube */
  const plie = (n) => {
    const r = Array(n.length).fill(null), file = [[0, 1, 2, 3]];
    while (file.length) {
      const [i, u, v, w] = file.shift(); if (r[i]) continue; r[i] = w;
      n.forEach(([x, y], j) => { const a = x - n[i][0], b = y - n[i][1]; if (Math.abs(a) + Math.abs(b) !== 1) return; file.push(a === 1 ? [j, w, v, -u] : a === -1 ? [j, -w, v, u] : b === 1 ? [j, u, w, -v] : [j, u, -w, v]); });
    }
    return r;
  };
  const bon = (n) => { const r = plie(n); return r.every((x) => x) && new Set(r).size === n.length; };
  const voisins = ([x, y]) => [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]];
  const PAIRE = [C.bleu, C.orange, C.vert];
  /** Description d'un patron : cases ligne par ligne, noms facultatifs */
  const ditPatron = (n, noms) => [...new Set(n.map((p) => p[1]))].sort((a, b) => a - b).map((y) => `ligne ${y + 1} : ${n.map((p, i) => [p, noms && noms[i]]).filter(([p]) => p[1] === y).sort((a, b) => a[0][0] - b[0][0]).map(([p, s]) => `colonne ${p[0] + 1}${s ? ` (${s})` : ''}`).join(', ')}`).join(' ; ');
  const patron = (n, u, noms, couleur = () => C.bleu) => n.map(([x, y], i) => rect(x * u, y * u, u, u, { fond: couleur(i), f: 0.28, w: 1.6 }) + (noms ? T((x + 0.5) * u, (y + 0.5) * u + 5, noms[i], { t: 15, g: 700 }) : '')).join('');

  // ----- Solides à faces planes (base régulière à n côtés) : arêtes cachées en pointillés
  const polyedre = (n, pyr, l = 58, H = 88) => {
    const f0 = { 3: 0.25, 4: 0.5, 5: 0.2, 6: 0.3 }[n], B = range(n).map((i) => { const t = f0 + 2 * pi * i / n; return [l * Math.cos(t), l * 0.36 * Math.sin(t)]; });
    const haut = pyr ? B.map(() => [0, -H]) : B.map(([x, y]) => [x, y - H]), sv = (i) => (i + 1) % n;
    const vu = range(n).map((i) => { const [a, b, c] = [B[i], B[sv(i)], haut[i]]; return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0; });
    const t = (a, b, v) => L(...a, ...b, v ? { w: 2 } : CACHE);
    return range(n).filter((i) => vu[i]).map((i) => polygone(pyr ? [B[i], B[sv(i)], haut[i]] : [B[i], B[sv(i)], haut[sv(i)], haut[i]], { fond: C.bleu, f: 0.14, w: 0 })).join('') + (pyr ? '' : polygone(haut, { fond: C.bleu, f: 0.08 }))
      + range(n).map((i) => t(B[i], B[sv(i)], vu[i]) + t(B[i], haut[i], vu[i] || vu[(i + n - 1) % n])).join('');
  };
  const NOMS_BASE = { 3: 'un triangle', 4: 'un carré', 5: 'un pentagone, à 5 côtés', 6: 'un hexagone, à 6 côtés' };

  const arc = (x, y, a, e, de, fin, o) => ligne(range(25).map((i) => { const t = de + (fin - de) * i / 24; return [x + a * Math.cos(t), y + e * Math.sin(t)]; }), o);
  const rond = (x, y, a, e) => arc(x, y, a, e, 0, pi) + arc(x, y, a, e, pi, 2 * pi, CACHE);
  const boite = (w, h, d) => polygone([[0, 0], [w, 0], [w, h], [0, h]], { fond: C.bleu, f: 0.12 }) + polygone([[0, 0], [d, -d / 2], [w + d, -d / 2], [w, 0]], { fond: C.bleu, f: 0.06 }) + polygone([[w, 0], [w + d, -d / 2], [w + d, h - d / 2], [w, h]], { fond: C.bleu, f: 0.22 })
    + ligne([[0, h], [d, h - d / 2], [d, -d / 2]], CACHE) + L(d, h - d / 2, w + d, h - d / 2, CACHE);
  /** [nom, description sans le nom, dessin] */
  const SOLIDES = [
    () => { const a = rnd(64, 92); return ['un cube', 'six faces carrées', boite(a, a, a / 2)]; },
    () => { const [w, h, d] = pick([[130, 46, 44], [54, 104, 34], [110, 66, 60], [70, 40, 74]]), k = rnd(90, 110) / 100; return ['un pavé droit', 'six faces rectangulaires, qui ne sont pas toutes des carrés', boite(w * k, h * k, d * k)]; },
    () => { const n = pick([3, 5, 6]), k = rnd(50, 64); return ['un prisme droit', `deux bases superposables, chacune est ${NOMS_BASE[n]}, reliées par des rectangles`, polyedre(n, false, k, rnd(60, 100))]; },
    () => { const k = rnd(90, 115) / 100, p = (x, y) => [x * k, y * k], [A, B, S, D, E, U] = [p(0, 74), p(64, 74), p(32, 18), p(66, 44), p(130, 44), p(98, -12)]; return ['un prisme droit', 'deux bases triangulaires superposables, reliées par trois rectangles', polygone([A, B, S], { fond: C.bleu, f: 0.12 }) + polygone([S, U, E, B], { fond: C.bleu, f: 0.2 }) + ligne([A, D, E], CACHE) + L(...D, ...U, CACHE)]; },
    () => { const n = pick([3, 4, 5, 6]); return ['une pyramide', `une seule base, qui est ${NOMS_BASE[n]}, et des faces triangulaires qui se rejoignent en un point`, polyedre(n, true, rnd(54, 66), rnd(80, 115))]; },
    () => { const a = rnd(34, 56), h = pick([18, 70, 96]); return ['un cylindre', 'deux disques superposables reliés par une surface courbe', rect(-a, 0, 2 * a, h, { fond: C.bleu, f: 0.12, w: 0 }) + arc(0, 0, a, a * 0.3, 0, 2 * pi) + rond(0, h, a, a * 0.3) + L(-a, 0, -a, h) + L(a, 0, a, h)]; },
    () => { const a = rnd(28, 40), l = rnd(80, 120); return ['un cylindre', 'deux disques superposables reliés par une surface courbe, posé sur le côté', rect(0, -a, l, 2 * a, { fond: C.bleu, f: 0.12, w: 0 }) + arc(l, 0, a * 0.3, a, 0, 2 * pi) + arc(0, 0, a * 0.3, a, pi / 2, 3 * pi / 2) + arc(0, 0, a * 0.3, a, -pi / 2, pi / 2, CACHE) + L(0, -a, l, -a) + L(0, a, l, a)]; },
    () => { const a = rnd(36, 54), h = rnd(74, 110); return ['un cône', 'un disque et une surface courbe qui se termine en pointe', polygone([[-a, h], [0, 0], [a, h]], { fond: C.bleu, f: 0.12, w: 0 }) + rond(0, h, a, a * 0.28) + L(0, 0, -a, h) + L(0, 0, a, h)]; },
    () => { const a = rnd(34, 48), h = rnd(80, 110); return ['un cône', 'un disque en haut et une surface courbe qui se termine en pointe, vers le bas', polygone([[-a, 0], [0, h], [a, 0]], { fond: C.bleu, f: 0.12, w: 0 }) + arc(0, 0, a, a * 0.28, 0, 2 * pi) + L(-a, 0, 0, h) + L(a, 0, 0, h)]; },
    () => { const a = rnd(38, 56); return ['une boule', 'une seule surface courbe, sans arête ni sommet', cercle(0, 0, a, { fond: C.bleu, f: 0.12 }) + rond(0, 0, a, a * 0.28)]; }
  ];
  const TRAITS = {
    'un cube': 'Un cube a six faces, toutes carrées. Regarde les faces de ce solide.',
    'un pavé droit': 'Un pavé droit a six faces rectangulaires. Regarde la forme de chaque face de ce solide.',
    'un prisme droit': 'Un prisme droit n\'a que des faces planes : deux bases superposables, reliées par des rectangles. Compare avec ce solide.',
    'une pyramide': 'Une pyramide a une seule base, et des faces triangulaires qui se rejoignent en un point. Vois-tu ici de telles faces ?',
    'un cylindre': 'Un cylindre a deux disques superposables et une surface courbe. Combien de disques vois-tu ici ?',
    'un cône': 'Un cône a un disque et une surface courbe qui finit en pointe. Cherche ces deux éléments sur le dessin.',
    'une boule': 'Une boule n\'a aucune face plane. Ce solide en a-t-il une ?'
  };
  const PROCHES = { 'un cube': ['une pyramide', 'un cylindre', 'une boule'], 'un pavé droit': ['un cube', 'une pyramide', 'un cylindre'], 'un prisme droit': ['une pyramide', 'un cône', 'un cube', 'un cylindre'], 'une pyramide': ['un cône', 'un prisme droit', 'un cube'], 'un cylindre': ['un cône', 'un prisme droit', 'une boule'], 'un cône': ['une pyramide', 'un cylindre', 'une boule'], 'une boule': ['un cylindre', 'un cône', 'un cube'] };

  // ----- Pavé droit ABCDEFGH : direction de chaque arête
  const CO = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 0, 1], D: [0, 0, 1], E: [0, 1, 0], F: [1, 1, 0], G: [1, 1, 1], H: [0, 1, 1] };
  const dir = (s, t) => { const d = [0, 1, 2].filter((i) => CO[s][i] !== CO[t][i]); return d.length === 1 ? d[0] : -1; };

  // ----- Messages communs
  const VUS = 'As-tu compté seulement les cubes que l\'on voit ? Sous un cube posé en hauteur, il y a d\'autres cubes.';
  const PILES = 'C\'est le nombre de piles. Une pile peut avoir plusieurs cubes : regarde sa hauteur.';
  const CARRES = 'As-tu compté des petits carrés sur les faces ? Un même cube peut en montrer plusieurs. Compte les cubes.';

  const reconnues = (q, o) => {
    const dit = [...q.statement.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]).join(' '), s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\\,/g, '');
    const titre = q.title.replace(/^Défi : /, '').replace(/’/g, '\''), n = (re, t = s) => { const m = t.match(re); return m ? m.slice(1).map((x) => +x.replace('{,}', '.')) : []; };
    const nb = [...s.matchAll(/\$(\d+(?:\{,\}\d+)?)\$/g)].map((m) => +m[1].replace('{,}', '.'));
    const grille = (re) => { const m = dit.match(re); return m && m[1].split(';').map((l) => l.split(',').map(Number)); };
    // figure en perspective : listes de l'arrière vers l'avant droit ; tr remet les rangées du fond vers le devant
    const g = grille(/Hauteurs des piles, de l'arrière vers l'avant droit : ([\d, ;]+)/), h = g && g[0].map((_, j) => g.map((l) => l[j]));
    const c = grille(/hauteurs des piles, rangée du fond d'abord : ([\d, ;]+)/);
    const D = (x) => o.decimal(x);
    const bons = q.options && q.options[q.correctIndex];
    switch (titre) {
      case 'Reconnaître un solide d\'après sa description':
        return Object.keys(TRAITS).map((k) => ({ a: k, m: { 'un cube': 'Un cube a six faces, toutes carrées. Relis la description : est-ce bien cela ?', 'un pavé droit': 'Un pavé droit a six faces rectangulaires et aucune surface courbe. Compare avec la description.', 'un prisme droit': 'Un prisme droit a deux bases superposables, reliées par des rectangles. Compare avec la description.', 'une pyramide': 'Une pyramide a une seule base, et des faces triangulaires qui se rejoignent en un point. Compare avec la description.', 'un cylindre': 'Un cylindre a deux disques et une surface courbe. Compare avec la description.', 'un cône': 'Un cône a un seul disque et une surface courbe qui finit en pointe. Compare avec la description.', 'une boule': 'Une boule n\'a aucune face plane et aucune pointe. Compare avec la description.' }[k] }));
      case 'Compter les cubes d\'un pavé': case 'Compter les cubes d\'un assemblage':
        if (!h) return [];
        return [{ a: vus(h), m: VUS }, { a: auSol(h), m: PILES }, { a: somme(facade(h)) + somme(cote(h)) + auSol(h), m: CARRES }]
          .concat(/pavé/.test(titre) ? [{ a: h.length + h[0].length + h[0][0], m: 'Tu as additionné les trois dimensions. Compte les cubes d\'une couche, puis multiplie par le nombre de couches.' }] : []);
      case 'Longueur totale des arêtes d\'un cube':
        return [{ a: D(6 * nb[0]), m: '$6$, c\'est le nombre de faces d\'un cube. Combien a-t-il d\'arêtes ?' }, { a: D(8 * nb[0]), m: '$8$, c\'est le nombre de sommets d\'un cube. Combien a-t-il d\'arêtes ?' }, { a: D(9 * nb[0]), m: 'Tu as compté seulement les arêtes visibles sur un dessin. Il y en a trois autres, cachées.' }, { a: D(4 * nb[0]), m: 'C\'est le tour d\'une seule face. Il faut toutes les arêtes du cube.' }, { a: D(12 + nb[0]), m: 'Tu as additionné. Chaque arête a la même longueur : c\'est une multiplication.' }];
      case 'Faces, arêtes et sommets': case 'Éléments du cube': {
        const quoi = (s.match(/(faces|arêtes|sommets)/) || [])[1], R = { faces: 6, 'arêtes': 12, sommets: 8 };
        return Object.keys(R).filter((k) => k !== quoi).map((k) => ({ a: R[k], m: `C'est le nombre ${k === 'arêtes' ? 'd\'arêtes' : `de ${k}`}. On demande le nombre ${quoi === 'arêtes' ? 'd\'arêtes' : `de ${quoi}`}.` }))
          .concat([{ a: { faces: 3, 'arêtes': 9, sommets: 7 }[quoi], m: 'Sur un dessin en perspective, une partie du solide est cachée. As-tu compté aussi ce que l\'on ne voit pas ?' }, { a: 4, m: 'As-tu regardé une seule face ? Compte sur tout le solide : en haut, en bas, puis sur les côtés.' }]);
      }
      case 'Vue de dessus d\'un assemblage':
        return h ? [{ a: total(h), m: 'C\'est le nombre de cubes. Vue de dessus, une pile de plusieurs cubes montre un seul carré.' }, { a: vus(h), m: 'As-tu compté des cubes ? Vue de dessus, une pile montre un seul carré, quelle que soit sa hauteur.' }, { a: h.length * h[0].length, m: 'As-tu compté des places vides ? Un carré correspond à une pile d\'au moins un cube.' }, { a: somme(facade(h)), m: 'C\'est la vue de face. On regarde ici depuis le dessus.' }, { a: somme(cote(h)), m: 'C\'est la vue de côté. On regarde ici depuis le dessus.' }] : [];
      case 'Vue de face d\'un assemblage':
        return h ? [{ a: total(h), m: 'C\'est le nombre de cubes de l\'assemblage. De face, des cubes sont cachés derrière d\'autres.' }, { a: auSol(h), m: 'C\'est le nombre de piles, donc la vue de dessus. On regarde ici de face.' }, { a: somme(cote(h)), m: 'C\'est ce que l\'on voit de l\'autre côté. Place-toi du côté marqué FACE.' }, { a: somme(h[h.length - 1]), m: 'Tu as compté seulement la rangée de devant. Derrière, des piles plus hautes dépassent.' }, { a: h[0].length, m: 'C\'est le nombre de colonnes. Compte tous les carrés, jusqu\'en haut de chaque colonne.' }] : [];
      case 'Vue de dessus codée : vue de face':
        return c ? [{ a: total(c), m: 'C\'est le nombre de cubes de l\'assemblage. De face, une pile cache celles qui sont derrière elle si elles ne sont pas plus hautes.' }, { a: somme(c[c.length - 1]), m: 'Tu as compté seulement la rangée de devant. Derrière, des piles plus hautes dépassent.' }, { a: somme(cote(c)), m: 'Tu as gardé la plus haute pile de chaque rangée : c\'est une vue de côté. De face, on regarde chaque colonne.' }, { a: c[0].length, m: 'C\'est le nombre de colonnes. Chaque colonne montre autant de carrés que sa plus haute pile.' }] : [];
      case 'Vue de dessus codée : compter les cubes':
        return c ? [{ a: c.length * c[0].length, m: 'C\'est le nombre de piles. Le nombre écrit dans une case dit combien de cubes il y a dans la pile.' }, { a: somme(facade(c)), m: 'C\'est le nombre de carrés de la vue de face. Des cubes sont cachés : additionne toutes les piles.' }, { a: c.map((l) => total([l])), m: 'C\'est le total d\'une seule rangée. Additionne toutes les piles.' }] : [];
      case 'Grand cube formé de petits cubes': {
        const [, a] = nb;
        return /Combien de petits cubes faut-il/.test(s)
          ? [{ a: a * a, m: 'C\'est le nombre de petits cubes d\'une seule couche. Combien y a-t-il de couches ?' }, { a: 3 * a, m: 'Tu as additionné les trois dimensions. Compte une couche, puis multiplie par le nombre de couches.' }, { a: 6 * a * a, m: 'Tu as compté les carrés des six faces. Il faut compter des cubes, ceux de l\'intérieur aussi.' }, { a: 12 * a, m: 'Tu as multiplié la longueur par le nombre d\'arêtes. Il faut compter des cubes, couche par couche.' }]
          : [{ a: a * a * a, m: 'C\'est le nombre de petits cubes de tout le grand cube. On demande une seule face.' }, { a: 6 * a * a, m: 'Tu as compté les six faces. On en demande une seule.' }, { a: [a, 2 * a, 4 * a], m: 'Une face est un carré formé de plusieurs rangées. Compte les cubes d\'une rangée, puis le nombre de rangées.' }];
      }
      case 'Transformer un pavé en cube': {
        if (!h) return [];
        const m = Math.max(h.length, h[0].length, h[0][0]);
        return [{ a: m * m * m, m: 'C\'est le nombre de cubes du grand cube complet. Certains sont déjà là.' }, { a: total(h), m: 'C\'est le nombre de cubes du pavé. On demande combien il en manque.' }, { a: m * m * m - vus(h), m: 'As-tu compté tous les cubes du pavé ? Certains sont cachés derrière ou dessous.' }];
      }
      case 'Compléter un assemblage en pavé': {
        if (!h) return [];
        const p = h.length * h[0].length * Math.max(...h.flat());
        return [{ a: p, m: 'C\'est le nombre de cubes du pavé complet. Certains sont déjà posés.' }, { a: total(h), m: 'C\'est le nombre de cubes déjà posés. On demande ceux qui manquent.' }, { a: p - vus(h), m: 'As-tu compté tous les cubes déjà posés ? Certains sont cachés sous ceux du haut.' }, { a: p - auSol(h), m: 'Tu as retiré le nombre de piles. Une pile peut avoir plusieurs cubes.' }];
      }
      case 'Compléter en grand cube':
        return [{ a: 27, m: 'C\'est le nombre de petits cubes du grand cube complet. Certains sont déjà là.' }, { a: 12, m: 'C\'est le nombre de petits cubes du pavé. On demande ceux qui manquent.' }, { a: 52, m: 'Un cube plus petit suffit : regarde la plus grande dimension du pavé.' }];
      case 'Compter par colonnes':
        return [{ a: 6, m: PILES }, { a: 48, m: 'Tu as multiplié les hauteurs. Pour réunir les cubes de plusieurs piles, on additionne.' }];
      case 'Pavé de cubes':
        return [{ a: 60, m: 'C\'est le nombre de cubes de tout le pavé. On demande seulement ceux de l\'intérieur.' }, { a: 24, m: 'Tu as enlevé une seule couche dans chaque direction. Il y en a une de chaque côté.' }, { a: 54, m: 'C\'est le nombre de cubes que l\'on peut voir. On demande les autres.' }];
      case 'Patron de cube':
        return [{ a: /alignés/, m: 'En pliant, les quatre premiers carrés font le tour du cube. Où vont se placer les suivants ?' }, { a: /rectangle/, m: 'Quatre carrés en bloc se partagent un même coin. Sur un cube, un sommet touche seulement trois faces.' }, { a: /5 carrés/, m: 'Quatre carrés alignés font déjà le tour du cube. Où se place le cinquième ?' }];
      case 'Reconnaître un patron de cube': {
        const F = [...dit.matchAll(/Figure (\d) : ([\d,; ]+)/g)].map((m) => [m[1], m[2].split(';').map((p) => p.split(',').map(Number))]);
        return F.length ? F.map(([k, f]) => {
          const la = (x, y) => f.some((p) => p[0] === x && p[1] === y), bloc = f.some(([x, y]) => la(x + 1, y) && la(x, y + 1) && la(x + 1, y + 1)), cinq = f.some(([x, y]) => range(5).every((i) => la(x + i, y)) || range(5).every((i) => la(x, y + i)));
          return { a: `la figure ${k}`, m: bloc ? 'Quatre carrés de cette figure sont en bloc : ils ont un coin commun. Sur un cube, un sommet touche seulement trois faces.' : cinq ? 'Cette figure a cinq carrés alignés. Quatre font déjà le tour du cube : où va le cinquième ?' : 'Suis le pliage de cette figure carré par carré : deux carrés arrivent sur la même face.' };
        }) : [{ a: /figure/, m: 'Suis le pliage de cette figure carré par carré : deux carrés arrivent sur la même face.' }];
      }
      case 'Perspective cavalière : terminer un dessin': {
        const seg = (t) => (t.match(/\[(\w\w)\]/) || [])[1];
        return q.options.filter((t) => t !== bons).map((t) => ({ a: t, m: seg(t) === seg(bons) ? 'Regarde si cette arête part du sommet caché. Les arêtes qui en partent sont en pointillés, les autres en trait plein.' : 'Vérifie que ce segment est une arête du pavé, et qu\'il n\'est pas déjà tracé.' }));
      }
      case 'Perspective cavalière : arêtes cachées': case 'Perspective cavalière : arêtes à tracer': {
        const t = (dit.match(/Arêtes tracées : ([^.]*)/) || ['', ''])[1].split(',').filter((x) => x.trim()).length;
        if (/cachées/.test(titre)) return [{ a: 3, m: 'Un pavé droit a bien trois arêtes cachées sur un tel dessin. Mais certaines sont peut-être déjà tracées.' }].concat(t ? [{ a: 12 - t, m: 'C\'est le nombre de toutes les arêtes qui manquent. Lesquelles partent du sommet caché ?' }, { a: t, m: 'C\'est le nombre d\'arêtes déjà tracées. On demande des arêtes qui restent à tracer.' }] : []);
        return (t ? [{ a: t, m: 'C\'est le nombre d\'arêtes déjà tracées. On demande celles qui manquent.' }, { a: 9 - t, m: 'Les arêtes cachées sont aussi à tracer, en pointillés. Combien un pavé droit a-t-il d\'arêtes en tout ?' }] : []).concat([{ a: 12, m: 'C\'est le nombre d\'arêtes d\'un pavé droit. Certaines sont déjà tracées.' }]);
      }
      case 'Trouver l\'erreur : arêtes d\'un cube':
        return [{ a: ['1', '2', '3'].filter((x) => x !== String(q.answer)), m: 'Relis les lignes dans l\'ordre et arrête-toi à la première qui est fausse. Combien d\'arêtes a un cube, et que fait-on de leur longueur ?' }];
      case 'Corriger l\'erreur : arêtes d\'un cube': {
        const a = n(/d'arête \$(\d+)\$/)[0], e = n(/\$(\d+)\$ cm de fil en plus/)[0] || 0, l = [...s.matchAll(/= (\d+)\$ cm/g)].map((m) => +m[1]).pop();
        return [{ a: l, m: 'C\'est le résultat du travail qui contient l\'erreur. Cherche la ligne fausse, puis refais la suite.' }, { a: [6 * a + e, 8 * a + e, 6 * a, 8 * a], m: 'Combien un cube a-t-il d\'arêtes ? Ne les confonds pas avec les faces ni avec les sommets.' }].concat(e ? [{ a: 12 * a, m: 'Le fil des arêtes est bon. Relis l\'énoncé : il faut aussi du fil pour les attaches.' }] : []);
      }
      case 'Longueur totale des arêtes d\'un pavé': {
        const [a, b, d] = nb, S = a + b + d;
        return [{ a: S, m: 'Tu as pris une arête de chaque sorte. Combien y a-t-il d\'arêtes de chaque longueur ?' }, { a: 12 * S, m: 'Un pavé droit a $12$ arêtes en tout, et non $12$ de chaque longueur.' }, { a: [2 * S, 3 * S], m: 'Compte de nouveau les arêtes d\'une même longueur : sur un dessin, certaines sont cachées.' }, { a: a * b * d, m: 'Tu as multiplié les dimensions : cela compte des cubes. Ici, on met des longueurs bout à bout.' }, { a: 2 * (a + b), m: 'C\'est le tour d\'une seule face. Il faut toutes les arêtes.' }];
      }
      case 'Patron d\'un dé : face opposée': {
        const l = (dit.match(/\((\d)\)/g) || []).map((x) => +x[1]);
        return [{ a: 7 - q.answer, m: 'C\'est le nombre écrit sur la face opposée. Les deux nombres ont pour somme $7$.' }, { a: l.filter((x) => x !== 7 - q.answer), m: 'Ce nombre est déjà écrit sur le patron. Quelle face est opposée à la face « ? » une fois le dé plié ?' }];
      }
      case 'Reconnaître la vue de gauche': case 'Reconnaître la vue de droite': {
        const V = [...dit.matchAll(/Vue ([A-D]) : ([\d, ]+)/g)].map((m) => [m[1], m[2].split(',').map(Number)]), b = (V.find((v) => `Vue ${v[0]}` === bons) || [])[1];
        return V.filter((v) => `Vue ${v[0]}` !== bons).map(([k, v]) => ({ a: `Vue ${k}`, m: v.join() === b.slice().reverse().join() ? 'Les hauteurs sont bonnes. Mais de quel côté se trouve la rangée de devant quand on se place là ?' : 'Garde la pile la plus haute de chaque rangée, du fond jusqu\'au devant, puis compare avec ce dessin.' }));
      }
      case 'Nombre maximal de cubes d\'après deux vues': {
        const F = (dit.match(/Vue de face : ([\d, ]+)/) || ['', ''])[1].split(',').map(Number), R = (dit.match(/Vue de droite : ([\d, ]+)/) || ['', ''])[1].split(',').map(Number);
        return R[0] ? [{ a: somme(F) + somme(R), m: 'Tu as additionné les carrés des deux vues. Un même cube peut se voir dans les deux.' }, { a: [somme(F) * R.length, F.length * somme(R)], m: 'As-tu tenu compte d\'une seule vue ? La hauteur de chaque pile est limitée par la vue de face et par la vue de droite.' }, { a: F.length * R.length * Math.max(...F), m: 'Toutes les piles ne peuvent pas avoir la plus grande hauteur : compare avec chaque colonne des deux vues.' }, { a: somme(F), m: 'C\'est le nombre de carrés de la vue de face. Il y a plusieurs rangées, l\'une derrière l\'autre.' }] : [];
      }
      case 'Aire du patron d\'un pavé droit': {
        const [a, b, d] = nb, S = a * b + b * d + a * d;
        return [{ a: S, m: 'Tu as compté une face de chaque sorte. Combien un pavé droit a-t-il de faces ?' }, { a: a * b * d, m: 'Tu as multiplié les trois dimensions : cela compte des cubes. Ici, on additionne des aires de rectangles.' }, { a: 4 * (a + b + d), m: 'C\'est la longueur totale des arêtes. On demande l\'aire des faces.' }, { a: 2 * S - a * b, m: 'Il manque une face : la boîte a un dessus et un dessous.' }];
      }
      case 'Le pavé peint': {
        const [a, b, d] = nb, [x, y, z] = [a - 2, b - 2, d - 2], R = [x * y * z, 2 * (x * y + y * z + x * z), 4 * (x + y + z)], k = /aucune/.test(s) ? 0 : /une face/.test(s) ? 1 : 2;
        return [{ a: a * b * d, m: 'C\'est le nombre total de petits cubes. On demande une partie d\'entre eux.' }].concat(k === 0 ? [{ a: (a - 1) * (b - 1) * (d - 1), m: 'Tu as enlevé une seule couche dans chaque direction. Il y en a une de chaque côté.' }, { a: a * b * d - R[0], m: 'C\'est le nombre de cubes qui ont de la peinture. On demande les autres.' }]
          : k === 1 ? [{ a: R[1] / 2, m: 'Tu as compté trois faces. Un pavé en a six, deux de chaque sorte.' }, { a: 2 * (a * b + b * d + a * d), m: 'Tu as compté tous les carrés peints. Les cubes du bord de chaque face ont plus d\'une face peinte.' }]
            : [{ a: 4 * (a + b + d), m: 'Tu as compté les cubes des coins. Ils ont trois faces peintes.' }, { a: x + y + z, m: 'Il y a quatre arêtes de chaque sorte : combien le pavé a-t-il d\'arêtes en tout ?' }]).concat(R.map((v, i) => (i === k ? null : { a: v, m: `C'est le nombre de cubes ${['sans aucune face peinte', 'avec une seule face peinte', 'avec deux faces peintes'][i]}. Relis la question.` })).filter(Boolean));
      }
      case 'Faces visibles d\'une tour de cubes': case 'Faces visibles d\'une rangée de cubes': {
        const [a] = nb, t = /tour/.test(titre);
        return [{ a: 6 * a, m: 'Tu as compté toutes les faces des cubes. Certaines sont collées ou posées sur la table.' }, { a: t ? 4 * a : 3 * a, m: t ? 'Tu as compté les faces du tour. En vois-tu d\'autres, en regardant d\'en haut ?' : 'Tu as compté le dessus, l\'avant et l\'arrière. En vois-tu d\'autres, aux extrémités ?' }, { a: 4 * a + 2, m: 'La face posée sur la table ne se voit pas : l\'as-tu comptée ?' }, { a: 5 * a, m: 'Tu as retiré une seule face à chaque cube. Compte plutôt direction par direction.' }, { a: 2 * a + 1, m: 'As-tu regardé d\'un seul côté ? On peut tourner autour : compte aussi les faces de derrière.' }];
      }
      default: return [];
    }
  };

  Object.assign(G, {
    /** Une réponse fausse ne garde que son premier message ; la réponse juste n'en a jamais */
    fautes_6G5(q, o) {
      if (q.fautes && /^(?:Défi : )?Faces visibles/.test(q.title)) return []; // messages écrits par le générateur
      const vu = [String(q.answer)], neuf = (x) => x instanceof RegExp || (!vu.includes(String(x)) && vu.push(String(x)) > 0);
      return reconnues(q, o).map(({ a, m }) => ({ a: [].concat(a).filter((x) => x !== undefined && neuf(x)), m })).filter((x) => x.a.length);
    },

    familles_6G5() {
      return {
        1: [
          () => { // reconnaître un solide sur un dessin
            const [bonS, d, s] = pick(SOLIDES)();
            return qcm({
              title: 'Nommer un solide dessiné', skill: 'Reconnaître les solides usuels',
              statement: `Voici un solide dessiné en perspective. Les traits en pointillés sont cachés.${fig(`Solide en perspective : ${d}.`, s)}Quel est ce solide ?`,
              bon: bonS, faux: melange(PROCHES[bonS]).map((x) => [x, TRAITS[x]]),
              hint1: 'A-t-il une surface courbe, ou seulement des faces planes ?', hint2: 'Cherche ses bases : en a-t-il deux, une seule, ou aucune ?',
              solution: `On reconnaît ${d}.\n\nC'est **${bonS}**.${/pavé/.test(bonS) ? ' Un pavé droit est aussi un prisme droit particulier.' : ''}`
            });
          },
          () => { // vue de dessus à choisir parmi quatre dessins
            const h = cherche(() => tas(rnd(2, 3), 3, rnd(2, 3)), (t) => { const a = auSol(t), z = t.map((l) => l.map((x) => +(x > 0))); return t[0][0] > 1 && total(t) - a > 1 && a > 3 && t[t.length - 1][0] > 0 && t[0][2] > 0 && !memes(z, z.map((l) => l.slice().reverse())) && !memes(z, z.slice().reverse()); });
            const z = h.map((l) => l.map((x) => +(x > 0))), miroir = z.map((l) => l.slice().reverse()), retourne = z.slice().reverse(), nl = z.length;
            const autre = cherche(() => { const t = z.map((l) => l.slice()), i = rnd(0, nl - 1), j = rnd(0, 2); t[i][j] = 1 - t[i][j]; return t; }, (t) => descend(t) && auSol(t) > 2 && t[nl - 1][0] && t[0][2]);
            const L4 = melange([[z, 0], [miroir, 1], [retourne, 1], [autre, 2]]), u = 20, nom = (i) => `le dessin ${i + 1}`;
            const vues = fig(`Quatre dessins vus de dessus, le devant en bas. ${L4.map(([t], i) => `Dessin ${i + 1}, carrés présents (1) ou absents (0), ligne du haut d'abord : ${t.map((l) => l.join(', ')).join(' ; ')}.`).join(' ')}`,
              L4.map(([t], i) => cases(t, i * 82, 0, u, false) + T(i * 82 + 30, nl * u + 20, i + 1, { t: 15, g: 700 })).join(''));
            const M = ['', 'Le nombre de carrés est bon, mais ils sont mal placés. Repère d\'abord la rangée de devant, puis la gauche et la droite.', 'Compte les piles de l\'assemblage, puis les carrés de ce dessin : trouves-tu le même nombre ?'];
            const k = L4.findIndex((x) => !x[1]);
            return qcm({
              title: 'Choisir la vue de dessus', skill: 'Associer un assemblage à sa vue de dessus',
              statement: `Voici un assemblage de cubes, sans trou : chaque pile est remplie jusqu'à la table.${dessin(h, 24)}Voici quatre dessins. Sur chacun, le devant est **en bas**.${vues}Quel dessin est la vue de dessus de l'assemblage ?`,
              bon: nom(k), faux: L4.map((x, i) => [nom(i), M[x[1]]]).filter((_, i) => i !== k),
              hint1: 'Vue de dessus, une pile montre un seul carré, quelle que soit sa hauteur.', hint2: 'Commence par la rangée de devant, près de la flèche : combien de piles, et de quel côté ?',
              solution: `On compte les piles rangée par rangée, de gauche à droite.\n\n${z.map((l, i) => `• ${i === 0 ? 'Au fond' : i === nl - 1 ? 'Devant' : 'Au milieu'} : $${somme(l)}$ ${somme(l) > 1 ? 'piles' : 'pile'}${somme(l) < 3 ? ', à partir de la gauche' : ''}.`).join('\n')}\n\nC'est **${nom(k)}**.`
            });
          },
          () => { // un seul étage
            const a = rnd(3, 7), [h, k] = cherche(() => [a > 4 ? tas(3, 3, 3) : tas(2, 3, rnd(3, 4)), rnd(1, a > 4 ? 2 : 3)], ([t, e]) => { const v = vus(t, (x) => x === e - 1), d = etage(t, e + 1); return a === etage(t, e) && d > 0 && a !== d && v < a && v !== d && (e === 1 || etage(t, e - 1) !== a) && total(t) < 22; });
            const rang = ['premier', 'deuxième', 'troisième'][k - 1];
            return exo({
              title: 'Les cubes d\'un seul étage', skill: 'Compter les cubes cachés',
              statement: `Voici un assemblage de cubes, sans trou : chaque pile est remplie jusqu'à la table. Le premier étage est celui du bas.${dessin(h)}Combien de cubes y a-t-il au **${rang} étage** ?`, answer: String(a),
              hint1: 'Des cubes de cet étage sont cachés sous d\'autres. Regarde la hauteur de chaque pile.', hint2: `Une pile a un cube à cet étage si elle a au moins $${k}$ ${k > 1 ? 'cubes' : 'cube'}.`,
              solution: `Une pile a un cube au ${rang} étage si elle a au moins $${k}$ ${k > 1 ? 'cubes' : 'cube'}.\n\nHauteurs des piles : ${h.map((l) => l.filter((x) => x)).filter((l) => l.length).map((l) => `$${l.join('$, $')}$`).join(' ; ')}. Il y en a $${a}$ qui conviennent : le ${rang} étage a $${a}$ cubes.`,
              fautes: [{ a: vus(h, (x) => x === k - 1), m: 'As-tu compté seulement les cubes visibles ? À cet étage, il y a aussi des cubes sous ceux du dessus.' }, { a: total(h), m: 'C\'est le nombre de cubes de tout l\'assemblage. On demande un seul étage.' }, { a: etage(h, k + 1), m: 'As-tu compté l\'étage du dessus ? Le premier étage est celui qui touche la table.' }].concat(k > 1 ? [{ a: etage(h, k - 1), m: 'As-tu compté l\'étage du dessous ? Le premier étage est celui qui touche la table.' }] : [])
            });
          }
        ],
        2: [
          () => { // faces, arêtes, sommets d'un prisme ou d'une pyramide
            const pyr = rnd(0, 1) === 1, n = pick(pyr ? [3, 4, 5, 6] : [3, 5, 6]), k = rnd(0, 2), N = pyr ? [n + 1, 2 * n, n + 1] : [n + 2, 3 * n, 2 * n], nom = ['faces', 'arêtes', 'sommets'];
            const sol = `${pyr ? 'Cette pyramide' : 'Ce prisme droit'}`, de = (i) => (i === 1 ? 'd\'arêtes' : `de ${nom[i]}`);
            const d = pyr ? [`$1$ base et $${n}$ triangles : $1 + ${n} = ${n + 1}$ faces`, `$${n}$ arêtes autour de la base et $${n}$ qui montent au sommet : $${n} + ${n} = ${2 * n}$ arêtes`, `$${n}$ sommets autour de la base et $1$ en haut : $${n} + 1 = ${n + 1}$ sommets`]
              : [`$2$ bases et $${n}$ rectangles : $2 + ${n} = ${n + 2}$ faces`, `$${n}$ arêtes en bas, $${n}$ en haut et $${n}$ verticales : $3 \\times ${n} = ${3 * n}$ arêtes`, `$${n}$ sommets en bas et $${n}$ en haut : $2 \\times ${n} = ${2 * n}$ sommets`];
            return exo({
              title: 'Compter sur un solide dessiné', skill: 'Décrire un prisme droit ou une pyramide',
              statement: `Voici ${pyr ? 'une pyramide. Sa base' : 'un prisme droit. Chaque base'} a $${n}$ côtés. Les arêtes cachées sont en pointillés.${fig(`${pyr ? 'Pyramide' : 'Prisme droit'} en perspective. ${pyr ? 'La base' : 'Chaque base'} a ${n} côtés. Les arêtes cachées sont en pointillés.`, polyedre(n, pyr, rnd(56, 66), rnd(80, 100)))}Combien ${de(k)} ${sol.replace(/^C/, 'c')} a-t-${pyr ? 'elle' : 'il'} en tout ?`, answer: String(N[k]),
              hint1: ['Compte d\'abord les bases, puis les faces latérales.', pyr ? 'Compte les arêtes autour de la base, puis celles qui montent.' : 'Compte les arêtes du bas, celles du haut, puis celles qui les relient.', pyr ? 'Compte les sommets de la base. Y en a-t-il un autre ?' : 'Compte les sommets du bas, puis ceux du haut.'][k], hint2: `${pyr ? 'La base' : 'Chaque base'} a $${n}$ côtés. N'oublie pas ce qui est en pointillés ou derrière.`,
              solution: `On compte par morceaux : ${d[k]}.\n\n${sol} a $${N[k]}$ ${nom[k]}.`,
              fautes: k === 1 ? [{ a: N[2], m: pyr ? 'C\'est le nombre de sommets, et aussi celui des faces. On demande les arêtes : celles de la base, et celles qui montent.' : 'C\'est le nombre de sommets. Pour les arêtes, compte celles du bas, celles du haut et celles qui les relient.' }, { a: pyr ? n : N[0], m: pyr ? 'As-tu compté une seule sorte d\'arêtes ? Il y a celles de la base et celles qui montent.' : 'C\'est le nombre de faces. On demande le nombre d\'arêtes.' }, ...(pyr ? [] : [{ a: n, m: 'As-tu compté une seule sorte d\'arêtes ? Il y a celles du bas, celles du haut et celles qui les relient.' }])]
                : [{ a: N[1], m: `C'est le nombre d'arêtes. On demande le nombre ${de(k)}.` }, ...(pyr ? [] : [{ a: N[2 - k], m: `C'est le nombre ${de(2 - k)}. On demande le nombre ${de(k)}.` }]), { a: pyr || k ? n : [n, n + 1], m: k === 0 ? `As-tu bien compté toutes les faces ? ${pyr ? 'Le dessous du solide en est une aussi.' : 'Les bases en sont aussi, en haut et en bas.'}` : pyr ? 'As-tu compté seulement les sommets de la base ? Regarde aussi où les triangles se rejoignent.' : 'As-tu compté les sommets d\'une seule base ?' }]
            });
          },
          () => { // trajet le long des arêtes
            const [a, b, c] = cherche(() => [rnd(5, 12), rnd(3, 8), rnd(2, 7)], ([x, y, z]) => new Set([x, y, z]).size === 3 && x > z), dim = [a, c, b];
            const ch = cherche(() => { const p = [pick(Object.keys(CO))]; while (p.length < 5) { const v = Object.keys(CO).filter((x) => dir(p[p.length - 1], x) >= 0 && !p.includes(x)); if (!v.length) break; p.push(pick(v)); } return p; }, (p) => p.length === 5 && new Set(p.slice(1).map((x, i) => dir(p[i], x))).size === 3);
            const pas = ch.slice(1).map((x, i) => [ch[i] + x, dim[dir(ch[i], x)]]), S = somme(pas.map((x) => x[1])), p = prenom();
            const W = 24 + a * 13, Ht = 26 + b * 11, dx = 18 + c * 5, X = (n) => [CO[n][0] * W + CO[n][1] * dx, (1 - CO[n][2]) * Ht - CO[n][1] * dx * 0.55];
            const ar = ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'].map((e) => L(...X(e[0]), ...X(e[1]), e.includes('E') ? CACHE : { w: 2 })).join('');
            const lettres = [['A', -11, 12], ['B', 2, 18], ['C', -11, 17], ['D', -11, 0], ['E', 11, -7], ['F', 12, 6], ['G', 12, 0], ['H', -2, -8]].map(([n, x, y]) => T(X(n)[0] + x, X(n)[1] + y, n, { g: 700 })).join('');
            const lg = { AB: a, BC: b, BF: c };
            return exo({
              title: 'Un trajet sur les arêtes d\'un pavé', skill: 'Utiliser les arêtes parallèles d\'un pavé droit',
              statement: `$ABCDEFGH$ est un pavé droit. On donne $AB = ${a}$ cm, $BC = ${b}$ cm et $BF = ${c}$ cm.${fig(`Pavé droit en perspective : la face de devant est ABCD, et les sommets E, F, G, H sont derrière A, B, C, D. AB mesure ${a} cm, BC mesure ${b} cm et BF mesure ${c} cm.`, ar + lettres)}Une coccinelle suit les arêtes : elle part de $${ch[0]}$, passe par $${ch.slice(1, 4).join('$, $')}$ et s'arrête en $${ch[4]}$. Quelle distance a-t-elle parcourue, en cm ?`, answer: String(S),
              hint1: 'Pour chaque arête du trajet, cherche une arête parallèle dont la longueur est donnée.', hint2: `Le trajet a $4$ arêtes. La première, $[${pas[0][0]}]$, mesure $${pas[0][1]}$ cm.`,
              solution: `Dans un pavé droit, les arêtes parallèles ont la même longueur.\n\n${pas.map(([e, v]) => { const m = Object.keys(lg).find((x) => lg[x] === v); return `• ${e === m || e === m[1] + m[0] ? `$${e} = ${v}$ cm` : `$${e} = ${m} = ${v}$ cm`}`; }).join('\n')}\n\n$${pas.map((x) => x[1]).join(' + ')} = ${S}$ : elle a parcouru $${S}$ cm.`,
              fautes: [{ a: pas.map((x) => S - x[1]), m: 'As-tu oublié une arête du trajet ? Suis-le avec le doigt, et écris la longueur de chaque arête parcourue.' }, { a: 4 * (a + b + c), m: 'C\'est la longueur totale des arêtes du pavé. La coccinelle n\'en parcourt que quelques-unes.' }]
            });
          },
          () => { // du plan codé au dessin
            const h = cherche(() => tas(2, 3, rnd(2, 4)), (t) => t[0][0] > 1 && t[0][1] > 0 && t[1][0] > 0 && total(t) > 5 && total(t) < 14 && new Set(t.flat()).size > 2);
            const change = () => { const t = h.map((l) => l.slice()), i = rnd(0, 1), j = rnd(0, 2); t[i][j] += pick([-1, 1]); return t; };
            const deplace = () => { const t = h.map((l) => l.slice()), [x, y] = tire(range(6), 2); t[Math.floor(x / 3)][x % 3]--; t[Math.floor(y / 3)][y % 3]++; return t; };
            const ok = (t) => descend(t) && t[0][0] < 5 && t[0][1] > 0 && t[1][0] > 0;
            const F = cherche(() => [[deplace(), 1], [change(), 2], [pick([change, deplace])(), 0]], (l) => l.every((x) => ok(x[0]) && !memes(x[0], h)) && !memes(l[0][0], l[1][0]) && !memes(l[2][0], l[1][0]) && !memes(l[2][0], l[0][0]));
            const Q = melange([[h, -1], ...F]), k = Q.findIndex((x) => x[1] < 0), nom = (i) => `le dessin ${i + 1}`, u = 21, hm = Math.max(...Q.map((x) => x[0][0][0]));
            const f = fig(`Quatre assemblages en perspective. ${Q.map(([t], i) => `Dessin ${i + 1}, hauteurs des piles, ${dites(t)}.`).join(' ')}`,
              Q.map(([t], i) => { const x = (i % 2) * 160, y = Math.floor(i / 2) * (hm * u + 92); return cubes(t, x, y, u) + T(x - 46, y - 6, i + 1, { t: 17, g: 700 }) + T(x - 24, y + 56, 'devant', { t: 13, c: C.rouge }); }).join(''));
            return qcm({
              title: 'Du plan au dessin', skill: 'Passer d\'une vue de dessus codée à un dessin en perspective',
              statement: `Voici la vue de dessus codée d'un assemblage. Chaque nombre est la hauteur d'une pile, en cubes${h.flat().includes(0) ? ' ; $0$ veut dire que la place est vide' : ''}.${code(h)}Quel dessin représente cet assemblage ?${f}`,
              bon: nom(k), faux: Q.map((x, i) => [nom(i), total(x[0]) === total(h) ? 'Le nombre de cubes est bon, mais une pile est trop haute et une autre trop basse. Compare pile par pile, à partir du fond.' : 'Une pile n\'a pas la bonne hauteur sur ce dessin. Compare pile par pile, à partir du fond.']).filter((_, i) => i !== k),
              hint1: 'Commence par la rangée du fond, de gauche à droite. Quelle est la hauteur de chaque pile ?', hint2: `Au fond, de gauche à droite, les hauteurs doivent être $${h[0].join('$, $')}$. Vérifie ensuite la rangée de devant.`,
              solution: `On compare pile par pile, de gauche à droite.\n\n• Au fond : $${h[0].join('$, $')}$.\n• Devant : $${h[1].join('$, $')}$.\n\nSeul **${nom(k)}** a toutes ces hauteurs.`
            });
          }
        ],
        3: [
          () => { // sixième carré d'un patron
            const [n, cand, k] = cherche(() => {
              const t = tourne(pick(PATRONS)), i = rnd(0, 5), cinq = t.filter((_, j) => j !== i), la = (p, l) => l.some((x) => x[0] === p[0] && x[1] === p[1]);
              if (!plie(cinq).every((x) => x)) return [];
              const bords = []; cinq.forEach((p) => voisins(p).forEach((v) => { if (!la(v, cinq) && !la(v, bords)) bords.push(v); }));
              const non = bords.filter((p) => !bon(cinq.concat([p])));
              if (non.length < 3) return [];
              const c = melange([t[i], ...tire(non, 3)]);
              return [cinq, c, c.indexOf(t[i])];
            }, ([a, c]) => { if (!a) return false; const T2 = a.concat(c), w = Math.max(...T2.map((p) => p[0])) - Math.min(...T2.map((p) => p[0])), v = Math.max(...T2.map((p) => p[1])) - Math.min(...T2.map((p) => p[1])); return w < 6 && v < 5; });
            const tout = cale(n.concat(cand)), N = tout.slice(0, 5), K = tout.slice(5), u = 36, fini = N.concat([K[k]]), r = plie(fini), nom = (i) => `la case ${i + 1}`;
            return qcm({
              title: 'Le carré qui manque au patron', skill: 'Compléter un patron de cube',
              statement: `Il manque un carré à ce patron de cube. Quatre places sont proposées, numérotées et en pointillés.${fig(`Cinq carrés d'un patron, sur un quadrillage : ${ditPatron(N)}. Quatre cases en pointillés : ${K.map((p, i) => `case ${i + 1} en ligne ${p[1] + 1}, colonne ${p[0] + 1}`).join(' ; ')}.`, K.map(([x, y], i) => rect(x * u, y * u, u, u, { d: '5 4', w: 1.4, c: C.gris }) + T((x + 0.5) * u, (y + 0.5) * u + 6, i + 1, { t: 17, g: 700, c: C.rouge })).join('') + patron(N, u))}Quelle place faut-il choisir pour obtenir un patron de cube ?`,
              bon: nom(k), faux: K.map((p, i) => {
                if (i === k) return null;
                const l = plie(N.concat([p])), j = l.findIndex((x, m) => m < 5 && x === l[5]), loin = Math.abs(N[j][0] - p[0]) + Math.abs(N[j][1] - p[1]), colle = voisins(p).filter((v) => N.some((x) => x[0] === v[0] && x[1] === v[1])).length > 1;
                return [nom(i), colle ? 'Avec cette place, quatre carrés sont en bloc : ils ont un coin commun. Sur un cube, un sommet touche seulement trois faces.' : loin === 4 && (N[j][0] === p[0] || N[j][1] === p[1]) ? 'Regarde la bande où se trouve cette place. Une fois pliée, elle fait le tour : ce carré arrive sur une face déjà occupée.' : 'En pliant, ce carré se rabat sur une face déjà occupée. Suis le pliage carré par carré.'];
              }).filter(Boolean),
              hint1: 'Imagine que tu plies les cinq carrés : ils forment une boîte ouverte. Quelle face manque ?', hint2: 'Deux carrés séparés par un seul carré, dans une bande, sont opposés. Cherche le carré qui n\'a pas encore de face opposée.',
              solution: `Avec **${nom(k)}**, chaque carré a une face opposée. Deux faces opposées ont ici la même couleur.${fig('Le patron complet : deux carrés de même couleur deviennent des faces opposées.', patron(fini, 30, null, (i) => PAIRE[Math.abs(r[i]) - 1]))}Avec les autres places, deux carrés se rabattraient sur la même face.`
            });
          },
          () => { // face opposée sur un patron quelconque
            const n = tourne(pick(PATRONS)), noms = melange('RSTUVW'.split('')), r = plie(n), i = rnd(0, 5), j = r.indexOf(-r[i]), u = 36, nom = (x) => `la face ${noms[x]}`;
            const touche = (x) => Math.abs(n[x][0] - n[i][0]) + Math.abs(n[x][1] - n[i][1]) === 1, autres = range(6).filter((x) => x !== i && x !== j);
            const loin = autres.filter((x) => !touche(x)), pres = autres.filter(touche), bandeau = (n[i][0] === n[j][0] || n[i][1] === n[j][1]);
            return qcm({
              title: 'Faces opposées sur un patron de cube', skill: 'Imaginer le pliage d\'un patron',
              statement: `Voici un patron de cube. Une lettre est écrite sur chaque face.${fig(`Patron de cube sur un quadrillage : ${ditPatron(n, noms)}.`, patron(n, u, noms))}Une fois le cube fermé, quelle face est **opposée** à la face ${noms[i]} ?`,
              bon: nom(j), faux: melange(loin).concat(melange(pres)).map((x) => [nom(x), touche(x) ? 'Sur le patron, ces deux carrés ont un côté commun. Deux faces opposées ne se touchent jamais.' : 'Suis le pliage : ces deux faces ont une arête commune sur le cube fermé. Deux faces opposées ne se touchent pas.']),
              hint1: 'Deux faces opposées ne se touchent pas. Élimine d\'abord les carrés voisins sur le patron.', hint2: 'Dans une bande, deux carrés séparés par un seul carré sont opposés. Trouve d\'abord ces paires, puis cherche celles qui restent.',
              solution: `Sur le cube fermé, la face ${noms[i]} touche les faces ${liste(autres.map((x) => noms[x]))}. La seule qu'elle ne touche pas est la face ${noms[j]}.${bandeau ? `\n\nOn pouvait le voir sur le patron : les carrés ${noms[i]} et ${noms[j]} sont dans une même bande, séparés par un seul carré.` : ''}${fig(`Le même patron. Deux carrés de même couleur sont des faces opposées : ${ditPatron(n, noms)}.`, patron(n, 30, noms, (x) => PAIRE[Math.abs(r[x]) - 1]))}La face opposée est **${nom(j)}**.`
            });
          },
          () => { // ruban autour d'un paquet
            const [a, b, c] = cherche(() => [rnd(20, 40), rnd(12, 28), rnd(5, 14)], ([x, y, z]) => x > y + 3 && y > z + 3), N = pick([25, 30, 35, 40, 45, 50]), S = 2 * a + 2 * b + 4 * c, p = prenom();
            const W = a * 4.2, Ht = c * 5, d = 30 + b * 1.6, e = d * 0.5, m = W / 2, R = { c: C.rouge, w: 4 };
            const boiteR = polygone([[0, 0], [W, 0], [W, Ht], [0, Ht]], { fond: C.bleu, f: 0.12 }) + polygone([[0, 0], [d, -e], [W + d, -e], [W, 0]], { fond: C.bleu, f: 0.06 }) + polygone([[W, 0], [W + d, -e], [W + d, Ht - e], [W, Ht]], { fond: C.bleu, f: 0.2 })
              + ligne([[m, Ht], [m, 0], [m + d, -e]], R) + ligne([[d / 2, -e / 2], [W + d / 2, -e / 2], [W + d / 2, Ht - e / 2]], R) + cercle(m + d / 2 - 9, -e / 2 - 7, 8, R) + cercle(m + d / 2 + 9, -e / 2 - 7, 8, R)
              + T(W / 2, Ht + 18, `${a} cm`) + T(W + d / 2 + 14, Ht - e / 2 + 18, `${b} cm`, { a: 'start' }) + T(-8, Ht / 2 + 5, `${c} cm`, { a: 'end' });
            return exo({
              title: 'Le ruban du paquet', skill: 'Imaginer les faces cachées d\'un pavé droit',
              statement: `${p.nom} entoure un paquet avec un ruban, en croix. Le ruban passe aussi **sous** le paquet et sur les faces cachées.${fig(`Paquet en forme de pavé droit : longueur ${a} cm, largeur ${b} cm, hauteur ${c} cm. Un ruban fait le tour dans le sens de la longueur, un autre dans le sens de la largeur. Ils se croisent sur le dessus, où il y a un nœud.`, boiteR)}Il faut $${N}$ cm de ruban en plus pour le nœud. Quelle longueur totale de ruban faut-il, en cm ?`, answer: String(S + N),
              hint1: 'Suis le ruban avec le doigt, face par face, sans oublier le dessous et les faces cachées.', hint2: `Le ruban monte ou descend le long de quatre faces : $4 \\times ${c}$ cm. Compte de même les longueurs, puis les largeurs.`,
              solution: `On suit le ruban face par face.\n\n• Dans le sens de la longueur, dessus et dessous : $2 \\times ${a} = ${2 * a}$ cm.\n• Dans le sens de la largeur, dessus et dessous : $2 \\times ${b} = ${2 * b}$ cm.\n• Sur les quatre faces autour : $4 \\times ${c} = ${4 * c}$ cm.\n\nAvec le nœud : $${2 * a} + ${2 * b} + ${4 * c} + ${N} = ${S + N}$. Il faut $${S + N}$ cm de ruban.`,
              fautes: [{ a: S, m: 'Le tour du paquet est bon. As-tu relu tout l\'énoncé ? Il faut aussi faire le nœud.' }, { a: [a + b + 2 * c + N, a + b + 2 * c], m: 'C\'est la partie visible sur le dessin. Le ruban passe aussi dessous et derrière.' }, { a: 2 * (a + b + c) + N, m: 'Regarde les hauteurs : sur combien de faces le ruban monte-t-il ou descend-il ?' }, { a: a + b + c + N, m: 'Tu as pris chaque dimension une seule fois. Suis le ruban avec le doigt, face par face.' }, { a: 4 * (a + b + c) + N, m: 'Tu as compté toutes les arêtes du paquet. Le ruban passe au milieu des faces : suis-le avec le doigt.' }]
            });
          },
          () => { // affirmations sur un assemblage codé
            const nl = rnd(2, 3), h = cherche(() => range(nl).map(() => range(3).map(() => rnd(0, 4))), (t) => { const f = facade(t), g = cote(t); return Math.min(...f, ...g) > 0 && auSol(t) >= 2 * nl && !memes(f, f.slice().reverse()) && !memes(g, g.slice().reverse()) && !memes(f, t[nl - 1]) && etage(t, 2) > 1 && f.join() !== g.join(); });
            const f = facade(h), g = cote(h), N = total(h), m = Math.max(...f), car = (l) => `$${l.slice(0, -1).join('$, $')}$ et $${l[l.length - 1]}$ carrés`, v = () => rnd(0, 1) === 1, e = pick([-2, -1, 1, 2]);
            const liste7 = () => [
              ((x) => ({ t: `L'assemblage a $${x ? N : N + e}$ cubes.`, v: x, p: `On additionne toutes les piles : $${N}$ cubes.` }))(v()),
              ((x) => ({ t: `La vue de face a des colonnes de ${car(x ? f : pick([h[nl - 1].some((y) => !y) ? f.slice().reverse() : h[nl - 1], f.slice().reverse()]))}, de gauche à droite.`, v: x, p: `Dans chaque colonne, on garde la pile la plus haute : $${f.join('$, $')}$.` }))(v()),
              ((x) => ({ t: `La vue de gauche a des colonnes de ${car(x ? g : g.slice().reverse())}, de gauche à droite.`, v: x, p: `Placé à gauche, on a le fond à sa gauche : $${g.join('$, $')}$.` }))(v()),
              ((x) => ({ t: `La vue de droite a des colonnes de ${car(x ? g.slice().reverse() : g)}, de gauche à droite.`, v: x, p: `Placé à droite, on a le devant à sa gauche : $${g.slice().reverse().join('$, $')}$.` }))(v()),
              ((x) => ({ t: `La vue de dessus a $${x ? auSol(h) : auSol(h) + (auSol(h) === 3 * nl ? -1 : pick([-1, 1]))}$ carrés.`, v: x, p: `On compte les piles d'au moins un cube : $${auSol(h)}$.` }))(v()),
              ((x) => ({ t: `Le deuxième étage a $${x ? etage(h, 2) : etage(h, 2) + (etage(h, 2) === 3 * nl ? -1 : pick([-1, 1]))}$ cubes.`, v: x, p: `On compte les piles d'au moins $2$ cubes : $${etage(h, 2)}$.` }))(v()),
              ((x) => ({ t: `Il manque $${3 * nl * m - N + (x ? 0 : pick([-3, -2, 2, 3]))}$ cubes pour obtenir un pavé plein de $3$ cubes sur $${nl}$, haut de $${m}$ cubes.`, v: x, p: `Le pavé plein a $3 \\times ${nl} \\times ${m} = ${3 * nl * m}$ cubes : il en manque $${3 * nl * m} - ${N} = ${3 * nl * m - N}$.` }))(v())];
            const cotes = (l) => l.filter((x) => /vue de (gauche|droite)/.test(x.t)).length < 2 && l.filter((x) => /^(L'assemblage|Il manque)/.test(x.t)).length < 2;
            const garde = cherche(() => tire(liste7(), 4), (l) => l.some((x) => x.v) && l.some((x) => !x.v) && cotes(l) && !/ \$1\$ cubes| \$-/.test(l.map((x) => x.t).join()));
            return multi({
              titre: 'Vrai ou faux sur un assemblage', competence: 'Lire une vue de dessus codée',
              sujet: `Voici la vue de dessus codée d'un assemblage. Chaque nombre est la hauteur d'une pile ; $0$ veut dire que la place est vide. La gauche et la droite sont celles d'une personne placée devant.${code(h)}`,
              question: 'Quelles affirmations sont justes ?', propositions: garde,
              indice: 'Traite une affirmation à la fois. Pour une vue, demande-toi d\'abord où se place la personne.', indice2: 'De face, on garde la pile la plus haute de chaque colonne. De côté, la pile la plus haute de chaque rangée.'
            });
          }
        ],
        4: [
          () => { // cubes retirés sans changer les vues de face et de dessus
            const nl = rnd(2, 3), nc = rnd(3, 4), h = cherche(() => range(nl).map(() => range(nc).map(() => rnd(1, 5))), (t) => { const f = facade(t), F = somme(f), n = total(t), S = n - F - nc * (nl - 1); return S > 2 && S < 16 && Math.max(...f) > 2 && new Set(f).size > 1 && new Set([S, n - F, n - S, n - nc * nl, F]).size === 5 && !memes(f, t[nl - 1]); });
            const f = facade(h), N = total(h), reste = somme(f) + nc * (nl - 1), S = N - reste;
            return exo({
              title: 'Retirer des cubes sans changer deux vues', skill: 'Raisonner sur ce que montrent les vues',
              statement: `Voici la vue de dessus codée d'un assemblage : chaque nombre est la hauteur d'une pile, en cubes.${code(h)}On veut retirer des cubes en haut des piles, **sans changer** ni la vue de face, ni la vue de dessus. Combien de cubes peut-on retirer, au maximum ?`, answer: String(S),
              hint1: 'Dans une colonne, quelle pile faut-il garder en entier pour que la vue de face ne change pas ?', hint2: 'Les autres piles peuvent baisser. Mais si une pile disparaît, la vue de dessus change.',
              solution: `Dans chaque colonne, on garde une pile de la plus grande hauteur : $${f.join('$, $')}$ cubes. Toutes les autres piles doivent garder au moins $1$ cube, sinon la vue de dessus change.\n\nIl y a $${nl - 1 > 1 ? `${nc} \\times ${nl - 1} = ${nc * (nl - 1)}` : nc}$ autres piles. Il reste donc au moins $${f.join(' + ')} + ${nc * (nl - 1)} = ${reste}$ cubes.\n\nAu départ, il y en a $${N}$. On peut en retirer $${N} - ${reste} = ${S}$.`,
              fautes: [{ a: N - somme(f), m: 'La vue de face reste la même. Mais des piles ont disparu : que devient la vue de dessus ?' }, { a: reste, m: 'C\'est le nombre de cubes qui restent. On demande combien on en retire.' }, { a: N - nc * nl, m: 'Avec un seul cube par pile, la vue de dessus ne change pas. Et la vue de face ?' }, { a: N, m: 'C\'est le nombre de cubes de l\'assemblage. Il faut en garder pour les deux vues.' }, { a: somme(f), m: 'C\'est le nombre de carrés de la vue de face. Il faut aussi garder la vue de dessus, puis chercher ce qu\'on retire.' }]
            });
          },
          () => { // cube percé de tunnels
            const calcul = (n, t) => { let r = 0; range(n).forEach((c) => range(n).forEach((l) => range(n).forEach((k) => { if (t.some(([s, a, b]) => (s === 1 ? c === a && k === b : s === 2 ? l === a && k === b : c === a && l === b))) r++; }))); return r; };
            const [n, t] = cherche(() => { const m = rnd(3, 5), cotes = pick([[1, 2], [0, 1, 2], [0, 1, 2], [0, 1], [0, 2], [1, 1, 2], [1, 2, 2]]); return [m, cotes.map((s) => [s, rnd(0, m - 1), rnd(0, m - 1)])]; }, ([m, l]) => new Set(l.map(String)).size === l.length && (calcul(m, l) < m * l.length || rnd(0, 9) === 0));
            const r = calcul(n, t), k = t.length, perce = (c, l, z, s) => t.some(([x, a, b]) => x === s && (s === 1 ? c === a && z === b : s === 2 ? l === a && z === b : c === a && l === b));
            const rang = (x) => ['première', 'deuxième', 'troisième', 'quatrième', 'cinquième'][x], croise = n * k - r, u = n === 3 ? 34 : n === 4 ? 27 : 23;
            const d = t.map(([s, a, b]) => (s === 1 ? `Sur la face de devant, case de la ${rang(a)} colonne à partir de la gauche, ${rang(b)} ligne à partir du bas` : s === 2 ? `Sur la face de droite, case de la ${rang(a)} colonne à partir du fond, ${rang(b)} ligne à partir du bas` : `Sur le dessus, case de la ${rang(a)} colonne à partir de la gauche, ${rang(b)} rangée à partir du fond`)).join('. ');
            return exo({
              title: 'Un cube percé', skill: 'Compter des cubes sans en compter deux fois',
              statement: `Un grand cube est formé de $${n} \\times ${n} \\times ${n}$ petits cubes. On le perce **de part en part** à partir de chaque case de couleur vive : on retire toute la file de petits cubes, jusqu'à la face opposée.${fig(`Grand cube de ${n} petits cubes d'arête, en perspective, avec ${k} cases de couleur vive. ${d}.`, cubes(plein(n, n, n), 0, 0, u, (c, l, z, s) => (perce(c, l, z, s) ? [C.orange, 0.85] : [C.bleu, [0.05, 0.12, 0.22][s]])))}Combien de petits cubes reste-t-il ?`, answer: String(n * n * n - r),
              hint1: 'Combien de petits cubes y a-t-il dans une file ? Deux files se croisent-elles à l\'intérieur ?', hint2: `Une file a $${n}$ petits cubes. Un petit cube commun à deux files n'est retiré qu'une fois.`,
              solution: `Le grand cube a $${n} \\times ${n} \\times ${n} = ${n * n * n}$ petits cubes. Il y a $${k}$ files de $${n}$ petits cubes : $${k} \\times ${n} = ${k * n}$.\n\n${croise ? `Des files se croisent : en comptant file par file, on compte $${croise}$ ${croise > 1 ? 'petits cubes' : 'petit cube'} de trop. On a donc retiré $${k * n} - ${croise} = ${r}$ petits cubes.` : `Ici, les files ne se croisent pas : on a retiré $${r}$ petits cubes.`}\n\n$${n * n * n} - ${r} = ${n * n * n - r}$ : il reste $${n * n * n - r}$ petits cubes.`,
              fautes: [...(croise ? [{ a: n * n * n - n * k, m: 'Regarde si des files se croisent à l\'intérieur. Un petit cube commun à deux files ne se retire qu\'une fois.' }] : []), { a: croise ? [r, n * k] : r, m: 'Tu as compté des petits cubes retirés. On demande combien il en reste dans le grand cube.' }, { a: n * n * n - k, m: 'Tu as retiré un seul petit cube par case de couleur vive. La file traverse tout le grand cube.' }, { a: n * n * n, m: 'C\'est le nombre de petits cubes avant de percer.' }]
            });
          },
          () => { // tour de dés
            const n = rnd(3, 8), t = rnd(1, 6), S = 7 * n - t, u = n > 5 ? 26 : 32, p = prenom();
            const tour = cubes([[n]], 0, 0, u), P = P3(0, 0, u)(0.5, 0.5, n);
            return exo({
              title: 'Une tour de dés', skill: 'Utiliser les faces opposées d\'un cube',
              statement: `Sur un dé, les nombres de deux faces opposées ont pour somme $7$. ${p.nom} empile $${n}$ dés sur une table. Tout en haut de la tour, on lit le nombre $${t}$.${fig(`Tour de ${n} dés empilés. La face du dessus porte le nombre ${t}.`, tour + T(P[0], P[1] + 5, t, { t: 16, g: 700, h: 1 }))}Des faces horizontales sont cachées : celles qui sont collées entre deux dés, et celle qui touche la table. Quelle est la **somme des nombres** écrits sur toutes ces faces cachées ?`, answer: String(S),
              hint1: 'Pour un seul dé, que vaut la somme des nombres du dessus et du dessous ?', hint2: `Dans toute la tour, les faces du dessus et du dessous ont pour somme $${n} \\times 7$. Une seule de ces faces est visible.`,
              solution: `Pour chaque dé, le dessus et le dessous sont opposés : leur somme est $7$, même si on ne connaît pas les nombres.\n\nPour $${n}$ dés : $${n} \\times 7 = ${7 * n}$. Une seule de ces faces se voit, tout en haut : elle porte $${t}$.\n\n$${7 * n} - ${t} = ${S}$ : la somme des faces cachées est $${S}$.`,
              fautes: [{ a: 7 * n, m: 'Tu as compté toutes les faces horizontales. L\'une d\'elles n\'est pas cachée.' }, { a: 7 * (n - 1), m: 'As-tu oublié la face cachée du dé le plus haut, ou celle du dé le plus bas ?' }, { a: 7 - t, m: 'C\'est le nombre caché sous le dé du haut. Il y a d\'autres faces cachées.' }, { a: 7 * n + t, m: 'Le nombre du haut est visible : faut-il l\'ajouter ?' }, { a: 7 * (n - 1) - t, m: 'Compte de nouveau les dés de la tour : chacun a un dessus et un dessous.' }]
            });
          }
        ]
      };
    }
  });
})();
