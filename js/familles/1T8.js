/**
 * 1T8 (1re technologique, série STD2A : géométrie et arts appliqués) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/1T8.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, nb, txt, rep, exo, qcm, multi, ordre } = G.atelier;
  const { C, fig, T, L, polygone, ligne, cercle, point, fleche, droit } = G.atelierFigures;
  const rad = (t) => t * Math.PI / 180, suite = (n) => Array.from({ length: n }, (_, k) => k), gras = { g: 700, h: 1 };
  const tirets = { d: '5 4', c: C.gris, w: 1.6 };

  // ------------------------------------------------------------------ lecture d'un énoncé existant
  const sansFigure = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/\{,\}/g, '.');
  const label = (s) => (s.match(/aria-label="([^"]*)"/) || [])[1] || '';
  const lu = (s, re) => { const m = s.match(re); return m ? Number(m[1]) : NaN; };
  const NOMS = { 'triangle équilatéral': 3, carré: 4, pentagone: 5, hexagone: 6, octogone: 8, ennéagone: 9, décagone: 10, dodécagone: 12 };
  const cotes = (s) => { const m = s.match(/régulier à \$?(\d+)\$? côtés/); if (m) return Number(m[1]); const k = Object.keys(NOMS).filter((n) => s.includes(n)).pop(); return k === 'décagone' && s.includes('dodécagone') ? 12 : NOMS[k]; };
  /** k√b écrit comme l'élève ; k peut être décimal */
  const rac = (k, b) => `${k === 1 ? '' : String(k).replace('.', ',')}√${b}`;
  const pi = (k) => `${k === 1 ? '' : String(k).replace('.', ',')}π`;
  const LARGEUR = { 'en forme de L': 2, triangulaire: 3, 'en forme de drapeau': 3, 'à quatre côtés': 3 };
  const MIROIRS = {
    'Une translation': 'Une translation fait glisser le motif sans le retourner. Compare la gauche et la droite des deux motifs, puis le haut et le bas.',
    'Une symétrie d\'axe vertical': 'Un miroir vertical échange la gauche et la droite, mais laisse le haut en haut. Est-ce le cas ici ?',
    'Une symétrie d\'axe horizontal': 'Un miroir horizontal échange le haut et le bas, mais laisse la gauche à gauche. Est-ce le cas ici ?',
    'Une symétrie centrale': 'Un demi-tour échange à la fois la gauche et la droite, le haut et le bas. Vérifie les deux sur un coin du motif.'
  };

  // ------------------------------------------------------------------ dessins
  const S = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
  const ecart = ([x, y], [a, b, c, d]) => { const l = (c - a) ** 2 + (d - b) ** 2, t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / l)); return Math.hypot(x - a - t * (c - a), y - b - t * (d - b)); };
  const pos = ([x, y, z]) => [124 * x + 60 * y, -124 * z - 44 * y];
  const vu = (p, q) => (p[1] === 0 && q[1] === 0) || (p[0] === 1 && q[0] === 1) || (p[2] === 1 && q[2] === 1);
  /** Chaque nom se place autour de son point, là où il est le plus loin des traits et des autres noms */
  const cube = (dit, section = [], points = []) => {
    const traits = [...'AB BC CD DA EF FG GH HE AE BF CG DH'.split(' ').map((s) => [...pos(S[s[0]]), ...pos(S[s[1]])]), ...section.map((p, i) => [...pos(p), ...pos(section[(i + 1) % section.length])])], mis = [];
    const nomme = (p, n, o) => {
      const [x, y] = pos(p), note = (q) => Math.min(...traits.map((l) => 1.5 * ecart(q, l)), ...mis.map((r) => Math.hypot(q[0] - r[0], q[1] - r[1]) - 4), 15);
      const c = suite(24).map((k) => [x + 14 * Math.cos(rad(15 * k)), y + 14 * Math.sin(rad(15 * k))]).reduce((a, b) => (note(b) > note(a) + 0.01 ? b : a)); mis.push(c);
      return T(c[0], c[1] + 5, n, o);
    };
    const ar = (s, o) => L(...pos(S[s[0]]), ...pos(S[s[1]]), o);
    return fig(dit, (section.length ? polygone(section.map(pos), { fond: C.bleu, f: 0.25, w: 0 }) : '') + ['AD', 'DC', 'DH'].map((s) => ar(s, tirets)).join('') + ['AB', 'BC', 'AE', 'BF', 'CG', 'EF', 'FG', 'GH', 'HE'].map((s) => ar(s)).join('')
      + section.map((p, i) => { const q = section[(i + 1) % section.length]; return L(...pos(p), ...pos(q), { c: C.bleu, w: 3, d: vu(p, q) ? '' : '6 4' }); }).join('')
      + points.map(([n, p]) => point(pos(p), C.rouge) + nomme(p, n, { ...gras, c: C.rouge })).join('') + Object.keys(S).map((n) => nomme(S[n], n, gras)).join(''));
  };
  /** Cylindre d'axe vertical : rayon 52 sur 14, hauteur 128 ; z(t) : hauteur de la section */
  const at = (t, z) => [52 * Math.cos(rad(t)), -128 * z - 14 * Math.sin(rad(t))];
  const tour = (a, b, z, o) => ligne(suite(37).map((i) => { const t = a + (b - a) * i / 36; return at(t, z(t)); }), o);
  const TUBE = tour(0, 180, () => 0, tirets) + tour(180, 360, () => 0) + tour(0, 360, () => 1) + L(-52, 0, -52, -128) + L(52, 0, 52, -128);
  const coupe = (z) => polygone(suite(60).map((i) => at(6 * i, z(6 * i))), { fond: C.bleu, f: 0.25, w: 0 }) + tour(0, 180, z, { c: C.bleu, w: 2.4, d: '6 4' }) + tour(180, 360, z, { c: C.bleu, w: 3 });
  /** Sommet d'un cercle : angle compté depuis le haut, dans le sens des aiguilles d'une montre */
  const pol = (cx, cy, R, t) => [cx + R * Math.sin(rad(t)), cy - R * Math.cos(rad(t))];
  const arc = (cx, cy, R, t1, t2, o) => ligne(suite(31).map((i) => pol(cx, cy, R, t1 + (t2 - t1) * i / 30)), o);
  const carreaux = (nx, ny, u) => suite(nx + 1).map((x) => L(x * u, 0, x * u, -ny * u, { c: C.gris, w: 0.5 })).join('') + suite(ny + 1).map((y) => L(0, -y * u, nx * u, -y * u, { c: C.gris, w: 0.5 })).join('');
  /** Ellipse inscrite dans un parallélogramme de demi-côtés u et v */
  const inscrite = (dit, u, v, plus) => {
    const P = (a, b) => [a * u[0] + b * v[0], a * u[1] + b * v[1]];
    return fig(dit, polygone([P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)]) + polygone(suite(72).map((i) => P(Math.cos(rad(5 * i)), Math.sin(rad(5 * i)))), { fond: C.bleu, f: 0.14, c: C.bleu, w: 2.4 }) + plus(P));
  };
  const nomme = (P, l) => l.map(([a, b, n, dx, dy]) => point(P(a, b)) + T(P(a, b)[0] + dx, P(a, b)[1] + dy, n, gras)).join('');
  const LETTRES = 'ABCDEFGHIJKL';

  // Motifs sans symétrie, dans un carré de 3 carreaux
  const MOTIFS = [[[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]], [[0, 0], [3, 0], [0, 2]], [[0, 0], [1, 0], [1, 1], [3, 1], [3, 3], [0, 3]], [[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [0, 2]]];

  // Formes réelles d'une section
  const F = { car: 'Un carré', rec: 'Un rectangle qui n\'est pas un carré', par: 'Un parallélogramme sans angle droit', tra: 'Un trapèze à bases inégales', cer: 'Un cercle', ell: 'Une ellipse qui n\'est pas un cercle', equ: 'Un triangle équilatéral' };
  const DESSIN = 'C\'est ce que montre le dessin. Mais la perspective déforme les angles et les longueurs : cherche la forme de la section dans l\'espace.';
  const OPPOSES = 'Compare deux côtés opposés de la section, dans l\'espace : ont-ils la même longueur ?';
  const SECTIONS = {
    car: () => {
      const t = rnd(3, 7) / 10, [face, P] = pick([['ABCD', [[0, 0, t], [1, 0, t], [1, 1, t], [0, 1, t]]], ['BCGF', [[t, 0, 0], [t, 1, 0], [t, 1, 1], [t, 0, 1]]]]);
      return { plan: `Un cube est coupé par un plan parallèle à la face $${face}$.`, f: cube(`Cube ABCDEFGH en perspective cavalière, coupé par un plan parallèle à la face ${face}. La section est coloriée.`, P), faux: [[F.par, DESSIN], [F.rec, 'Compare chaque côté de la section à une arête du cube, dans l\'espace et non sur le dessin.'], [F.tra, OPPOSES]], p: `Un plan parallèle à une face donne une section superposable à cette face : c'est un carré. Sur le dessin, la perspective cavalière déforme ses angles.` };
    },
    rec: () => {
      if (Math.random() < 0.3) {
        const a = pick([[200, 340], [215, 325], [195, 345]]), R = [at(a[0], 1), at(a[1], 1), at(a[1], 0), at(a[0], 0)];
        return { plan: 'Un cylindre, plus haut que large, est coupé par un plan parallèle à son axe.', f: fig('Cylindre de révolution, plus haut que large, coupé par un plan parallèle à son axe. La section est coloriée.', polygone(R, { fond: C.bleu, f: 0.25, w: 0 }) + TUBE + ligne([R[3], R[0], R[1], R[2]], { c: C.bleu, w: 3 }) + L(...R[2], ...R[3], { c: C.bleu, w: 2.4, d: '6 4' })),
          faux: [[F.car, 'Un côté de la section est la hauteur du cylindre. L\'autre est une corde de la base : que peux-tu dire de leurs longueurs ?'], [F.ell, 'Il faudrait un plan incliné. Celui-ci coupe la surface courbe le long de deux segments parallèles à l\'axe.'], [F.par, 'Les côtés parallèles à l\'axe sont-ils perpendiculaires aux bases ? Réfléchis au cylindre réel.']], p: 'Le plan coupe les deux bases selon deux cordes parallèles, et la surface courbe selon deux segments perpendiculaires aux bases. La section est un rectangle. Une corde est au plus égale au diamètre, et la hauteur est plus grande : ce n\'est pas un carré.' };
      }
      const oblique = Math.random() < 0.5, d = pick([['AB', 'GH'], ['BC', 'EH'], ['AE', 'CG'], ['BF', 'DH']]), s = rnd(4, 7) / 10, t = 1 - rnd(4, 7) / 10;
      const P = oblique ? [[t, 0, 0], [1, s, 0], [1, s, 1], [t, 0, 1]] : d.join('').split('').map((k) => S[k]).map((p, i, l) => (d[0] === 'AE' || d[0] === 'BF' ? [l[0], l[1], l[3], l[2]][i] : d[0] === 'BC' ? [l[0], l[1], l[3], l[2]][i] : p));
      const quoi = oblique ? ['parallèle à l\'arête $[BF]$, qui coupe $[AB]$ et $[BC]$', 'parallèle à l\'arête [BF], qui coupe [AB] et [BC] en des points distincts de A et de C'] : [`qui contient les arêtes $[${d[0]}]$ et $[${d[1]}]$`, `qui contient les arêtes [${d[0]}] et [${d[1]}]`];
      return { plan: `Un cube est coupé par un plan ${quoi[0]}${oblique ? ', comme sur la figure' : ''}.`, f: cube(`Cube ABCDEFGH en perspective cavalière, coupé par un plan ${quoi[1]}. La section est coloriée.`, P),
        faux: [[F.par, 'Deux côtés de la section sont parallèles à une arête, donc perpendiculaires à deux faces du cube. Que peux-tu dire de ses angles ?'], [F.car, 'Deux côtés de la section mesurent autant qu\'une arête. Compare avec les deux autres, dans une face du cube.'], [F.tra, OPPOSES]],
        p: oblique ? 'Deux côtés de la section sont parallèles à $[BF]$, donc perpendiculaires aux deux autres : c\'est un rectangle. Ses côtés horizontaux sont plus courts qu\'une arête : ce n\'est pas un carré.' : `$[${d[0]}]$ et $[${d[1]}]$ sont deux arêtes parallèles, perpendiculaires aux deux autres côtés : c'est un rectangle. Les deux autres côtés sont des diagonales de faces, plus longues qu'une arête : ce n'est pas un carré.` };
    },
    equ: () => {
      const V = pick(['B', 'F', 'E']), W = { B: 'ACF', F: 'EGB', E: 'FHA' }[V].split(''), t = rnd(35, 70) / 100, P = W.map((k) => S[V].map((v, i) => v + t * (S[k][i] - v)));
      return { plan: `Un cube est coupé par le plan $(MNP)$, avec $${V}M = ${V}N = ${V}P$.`, f: cube(`Cube ABCDEFGH en perspective cavalière. M est sur [${V}${W[0]}], N sur [${V}${W[1]}] et P sur [${V}${W[2]}], à la même distance de ${V}. La section MNP est coloriée.`, P, P.map((p, i) => ['MNP'[i], p])),
        faux: [['Un triangle rectangle', `Les angles droits du cube sont au sommet $${V}$, qui n'est pas un sommet de la section. Compare les longueurs $MN$, $NP$ et $MP$.`], ['Un triangle isocèle, mais pas équilatéral', 'Calcule chaque côté dans une face du cube : que remarques-tu dans les trois calculs ?'], ['Un triangle dont les trois côtés sont de longueurs différentes', 'C\'est l\'impression que donne le dessin. Les longueurs réelles se calculent dans les faces du cube.']],
        p: `$${V}MN$, $${V}NP$ et $${V}MP$ sont trois triangles rectangles isocèles identiques. Leurs hypoténuses $MN$, $NP$ et $MP$ sont égales : le triangle est équilatéral.` };
    },
    cer: () => { const z = rnd(3, 7) / 10; return { plan: 'Un cylindre est coupé par un plan perpendiculaire à son axe.', f: fig('Cylindre de révolution en perspective, coupé par un plan perpendiculaire à son axe. La section est coloriée.', TUBE + coupe(() => z)), faux: [[F.ell, DESSIN], [F.rec, 'Cette section s\'obtient avec un plan parallèle à l\'axe. Quelle est la direction du plan ici ?'], [F.car, 'La section est limitée par la surface courbe du cylindre : ses bords peuvent-ils être droits ici ?']], p: 'Un plan perpendiculaire à l\'axe donne un cercle de même rayon que la base. Il paraît aplati à cause de la perspective, comme les bases elles-mêmes.' }; },
    ell: () => { const k = pick([-1, 1]) * rnd(18, 30) / 100; return { plan: 'Un cylindre est coupé par un plan incliné, qui ne touche pas les bases.', f: fig('Cylindre de révolution en perspective, coupé par un plan incliné qui ne touche pas les bases. La section est coloriée.', TUBE + coupe((t) => 0.5 + k * Math.cos(rad(t)))), faux: [[F.cer, 'Il faudrait un plan perpendiculaire à l\'axe. Ici, la section s\'allonge dans le sens de la pente.'], [F.rec, 'Cette section s\'obtient avec un plan parallèle à l\'axe. Quelle est la direction du plan ici ?'], [F.par, 'La section est limitée par la surface courbe du cylindre : ses bords peuvent-ils être droits ici ?']], p: 'Le plan est incliné et ne touche pas les bases : la section est une ellipse. Son petit axe est égal au diamètre, son grand axe est plus long.' }; }
  };

  Object.assign(G, {
    fautes_1T8(q, o) {
      const t = sansFigure(q.statement), D = label(q.statement), dit = D.replace(/,(?=\d)/g, '.'), x1 = (x) => o.decimal(x, 1), sin = (a) => Math.sin(rad(a)), cos = (a) => Math.cos(rad(a)), tan = (a) => Math.tan(rad(a));
      const tous = (a, m) => [{ a, m }];
      switch (q.title) {
        // ---------------------------------------------------------------- palier 1
        case 'Coordonnées d\'un sommet d\'un pavé droit': {
          const [a, b, c] = ['AB', 'AD', 'AE'].map((s) => lu(dit, new RegExp(`${s} = (\\d+)`))), v = q.answer.replace(/[()]/g, '').split(';').map(Number), e = (l) => `(${l.join(';')})`;
          return [
            ...(v.includes(0) ? [{ a: e([a, b, c]), m: 'Ce sont les trois dimensions du pavé. Pars de $A$ : suis-tu vraiment les trois directions pour rejoindre le point demandé ?' }] : []),
            { a: [e([v[0], v[2], v[1]]), e([v[1], v[0], v[2]]), e([v[2], v[1], v[0]])], m: 'Vérifie l\'ordre des coordonnées : la première se lit sur $[AB)$, la deuxième sur $[AD)$ et la troisième sur $[AE)$.' }
          ];
        }
        case 'Rapport de longueurs sur un dessin en perspective': {
          const l = lu(t, /mesure \$([\d.]+)\$ cm/), f = t.match(/\\dfrac\{(\d)\}\{(\d)\}/), [p, d] = f ? [+f[1], +f[2]] : [1, 2];
          return [
            { a: o.decimal(l), m: 'C\'est la longueur du segment dessiné tout entier. Où se trouve $M$ sur ce segment ?' },
            ...(p > 1 ? [{ a: o.decimal(l / d, 3), m: `C'est la longueur d'une seule des $${d}$ parts égales. De quel point part la mesure, et combien de parts faut-il compter jusqu'à $M$ ?` }] : []),
            ...(d > 2 && p !== d - 1 ? [{ a: o.decimal(l - l * p / d, 3), m: 'C\'est la distance de $M$ à l\'autre extrémité du segment. Relis de quel point part la mesure.' }] : [])
          ];
        }
        case 'Translation d\'une frise': {
          const g = o.nombres(D.split('graduations')[1] || ''), p = g[1] - g[0], w = LARGEUR[Object.keys(LARGEUR).find((k) => D.includes(k))];
          return [
            ...(p === 2 * w ? [{ a: String(w), m: 'Tu as compté seulement le motif, ou seulement l\'espace vide. Suis un même coin, d\'un motif jusqu\'au motif suivant.' }]
              : [{ a: String(p - w), m: 'C\'est la largeur de l\'espace vide entre deux motifs. Suis un même coin, d\'un motif jusqu\'au motif suivant.' }, { a: String(w), m: 'C\'est la largeur du motif seul. Ajoute ce qu\'il faut pour arriver au même coin du motif suivant.' }]),
            { a: String(2 * p), m: 'Cette translation superpose bien la frise à elle-même, mais elle saute un motif : il en existe une plus petite.' }
          ];
        }
        case 'Périmètre d\'un polygone régulier': {
          const n = cotes(t), c = lu(t, /de côté \$([\d.]+)\$/), P = lu(t, /périmètre \$([\d.]+)\$/);
          return c ? [{ a: o.decimal(n + c), m: 'Tu as ajouté le nombre de côtés et la longueur d\'un côté. Le périmètre est la longueur de tous les côtés mis bout à bout.' }, { a: [o.decimal(c / n, 2), o.decimal(c / n, 1)], m: 'Tu as divisé. La longueur donnée est celle d\'un seul côté : le contour en compte plusieurs.' }]
            : [{ a: o.decimal(P * n), m: 'Tu as multiplié le périmètre par le nombre de côtés. Le périmètre est déjà la longueur totale du contour.' }];
        }
        case 'Section d\'un cylindre par un plan contenant l\'axe': {
          const r = lu(t, /rayon \$(\d+)\$/), d = lu(t, /diamètre \$(\d+)\$/), h = lu(t, /hauteur \$(\d+)\$/);
          return r ? [{ a: String(r * h), m: 'Tu as pris le rayon pour largeur. Le plan contient l\'axe : il traverse la base d\'un bord à l\'autre.' }, { a: String(2 * (2 * r + h)), m: 'C\'est le périmètre de la section. On demande son aire.' }]
            : [{ a: String(2 * d * h), m: 'Tu as doublé la largeur. La donnée est le diamètre : il traverse déjà toute la base.' }, { a: o.decimal(d * h / 2), m: 'Tu as pris le rayon pour largeur. Le plan contient l\'axe : il traverse la base d\'un bord à l\'autre.' }, { a: String(2 * (d + h)), m: 'C\'est le périmètre de la section. On demande son aire.' }];
        }
        case 'Nombre de côtés à partir de l\'angle au centre': {
          const a = lu(t, /\$(?:\\widehat\{AOB\} = )?(\d+)\^/) || lu(t, /= (\d+)\^/);
          return [{ a: o.decimal(180 / a, 1), m: 'C\'est ce qu\'on obtient en partant de $180^\\circ$. Autour du centre, un tour complet mesure $360^\\circ$.' }, { a: String(360 - a), m: 'Tu as soustrait l\'angle au tour complet. Cherche plutôt combien de fois il y est contenu.' }];
        }
        case 'Angle au centre d\'un polygone régulier': {
          const n = D ? lu(D, /à (\d+) côtés/) : lu(t, /\$(\d+)\$/);
          return [...(D ? [{ a: o.decimal(180 - 360 / n, 1), m: 'C\'est l\'angle entre deux côtés du polygone. L\'angle demandé a son sommet au centre $O$.' }] : []), { a: o.decimal(180 / n, 1), m: 'C\'est ce qu\'on obtient en partageant $180^\\circ$. Autour du centre, un tour complet mesure $360^\\circ$.' }];
        }
        case 'Longueur d\'une fuyante': {
          const k = lu(t, /réduction de \$([\d.]+)\$/), l = lu(t, /en réalité \$([\d.]+)\$/), d = lu(t, /dessin mesure \$([\d.]+)\$ cm/);
          return l ? [{ a: [o.decimal(l / k, 2), x1(l / k)], m: 'Tu as divisé par le coefficient : la fuyante dessinée serait plus longue que l\'arête réelle.' }, { a: o.decimal(l), m: 'Tu as gardé la longueur réelle. Sur le dessin, une fuyante est réduite.' }, { a: o.decimal(l - k), m: 'Tu as soustrait le coefficient. Un coefficient de réduction multiplie les longueurs.' }]
            : [{ a: [o.decimal(d * k, 3), o.decimal(d * k, 2), x1(d * k)], m: 'Tu as multiplié la longueur dessinée par le coefficient. Elle est déjà réduite : on veut revenir en arrière.' }, { a: o.decimal(d), m: 'C\'est la longueur sur le dessin. L\'arête réelle n\'a pas été réduite.' }, { a: o.decimal(d + k), m: 'Tu as ajouté le coefficient. Un coefficient de réduction multiplie les longueurs.' }];
        }
        case 'Vrai ou faux : la perspective cavalière': return []; // chaque choix porte déjà son explication
        // ---------------------------------------------------------------- palier 2
        case 'Angle entre deux côtés d\'un polygone régulier': {
          const a = lu(t, /un angle de \$(\d+)\^/);
          if (a) return [{ a: [o.decimal(360 / a, 1), o.decimal(360 / a, 2)], m: 'Tu as divisé $360^\\circ$ par l\'angle entre deux côtés. C\'est l\'angle au centre qui partage le tour complet.' }, { a: String(180 - a), m: 'C\'est la mesure de l\'angle au centre. Il reste à trouver combien de fois il est contenu dans un tour.' }];
          const n = cotes(t);
          return [{ a: o.decimal(360 / n), m: 'C\'est l\'angle au centre. L\'angle demandé est à l\'intérieur, entre deux côtés du polygone.' }, { a: o.decimal(90 - 180 / n), m: 'C\'est un angle à la base d\'un seul triangle. En un sommet du polygone, deux triangles se touchent.' }, { a: String((n - 2) * 180), m: 'C\'est la somme de tous les angles du polygone. On demande un seul angle.' }];
        }
        case 'Côté d\'un polygone régulier': case 'Un dessous-de-plat octogonal': {
          const n = cotes(t), r = lu(t, /rayon \$(\d+)\$/), d = 180 / n;
          return [{ a: x1(r * sin(d)), m: 'C\'est la longueur $AH$, la moitié du côté. Que faut-il faire pour obtenir $AB$ ?' }, { a: x1(2 * r * cos(d)), m: 'Tu as utilisé le cosinus. Dans $OHA$, le côté $[AH]$ est opposé à l\'angle $\\widehat{AOH}$.' },
            { a: [x1(r * sin(2 * d)), x1(2 * r * sin(2 * d))], m: 'C\'est ce qu\'on obtient avec l\'angle au centre entier. Dans le triangle rectangle $OHA$, l\'angle en $O$ n\'en est que la moitié.' }];
        }
        case 'Apothème d\'un polygone régulier': {
          const n = cotes(t), r = lu(t, /OA = (\d+)/), c = lu(t, /AB = (\d+)/), d = 180 / n;
          return r ? [{ a: x1(r * sin(d)), m: 'Tu as utilisé le sinus : cela donne $AH$. Le côté $[OH]$ est adjacent à l\'angle $\\widehat{AOH}$.' }, { a: x1(2 * r * sin(d)), m: 'C\'est la longueur $AB$ d\'un côté du polygone. On cherche $OH$.' }, { a: x1(r * cos(2 * d)), m: 'Tu as pris l\'angle au centre entier. Dans le triangle rectangle $OHA$, l\'angle en $O$ n\'en est que la moitié.' }]
            : [{ a: x1(c / tan(d)), m: 'Tu as utilisé $AB$ entier. Dans le triangle rectangle $OHA$, le côté opposé est $[AH]$ : $H$ est le milieu de $[AB]$.' }, { a: x1(c / 2 * tan(d)), m: 'La tangente est le quotient du côté opposé par le côté adjacent. Ici, on cherche le côté adjacent : écris l\'égalité avant d\'isoler $OH$.' }, { a: x1(c / 2 / sin(d)), m: 'Tu as utilisé le sinus : cela donne le rayon $OA$. On cherche $OH$.' }, { a: x1(c / 2 / tan(2 * d)), m: 'Tu as pris l\'angle au centre entier. Dans le triangle rectangle $OHA$, l\'angle en $O$ n\'en est que la moitié.' }];
        }
        case 'Trouver l\'erreur : angle d\'un polygone régulier':
          return tous(['1', '2', '3'].filter((x) => x !== q.answer), 'Refais toi-même le calcul de chaque ligne, puis demande-toi quel angle de la figure il donne. Une ligne fausse peut entraîner les suivantes.');
        case 'Corriger l\'erreur : angle d\'un polygone régulier': {
          const n = lu(t, /\(\$(\d+)\$ côtés\)/), fin = [...t.matchAll(/mesure donc \$[^$]*?([\d.]+)\^\\circ\$/g)].pop();
          return [...(fin ? [{ a: o.decimal(Number(fin[1])), m: 'C\'est le résultat de la copie, qui contient une erreur. Refais chaque ligne en partant de l\'angle au centre.' }] : []), { a: o.decimal(360 / n), m: 'C\'est l\'angle au centre. On cherche l\'angle entre deux côtés, en un sommet du polygone.' }, { a: o.decimal(90 - 180 / n), m: 'C\'est un angle à la base d\'un seul triangle isocèle. Combien de triangles se touchent en un sommet ?' }].filter((x, i, l) => l.findIndex((y) => y.a === x.a) === i);
        }
        case 'Distance entre deux points de l\'espace': {
          const P = [...t.matchAll(/\((\d+) ; (\d+) ; (\d+)\)/g)].map((m) => m.slice(1).map(Number)), d = P[0].map((v, i) => Math.abs(v - P[1][i]));
          return [{ a: String(d.reduce((s, v) => s + v * v, 0)), m: 'C\'est le carré de la distance. Il reste une étape pour obtenir la longueur.' }, { a: String(d[0] + d[1] + d[2]), m: 'Tu as ajouté les trois écarts : ce serait un trajet le long des axes. En ligne droite, on ajoute les carrés, puis on prend la racine.' }];
        }
        case 'Frise à motifs alternés': {
          const [N, R] = D.split('graduations').slice(1).map((l) => o.nombres(l.split(';')[0])), p = Number(q.answer), s = N[1] - N[0], trois = s !== p, RET = 'Tu es allé jusqu\'à un motif qui n\'est pas dans la même position que le premier. Une translation ne retourne jamais une figure.';
          return [
            ...(trois ? [{ a: String(s), m: 'Cette translation superpose un motif à son voisin. Superpose-t-elle **toute** la frise ? Regarde aussi le motif suivant.' }] : []),
            { a: [...new Set([R[0] - N[0], N.find((x) => x > R[0]) - R[0], R[0] - N[trois ? 1 : 0]])].filter((x) => x !== s || !trois).map(String), m: RET },
            { a: String(2 * p), m: 'Cette translation convient, mais ce n\'est pas la plus petite. Cherche le premier groupe de motifs identique à celui de départ.' }
          ];
        }
        case 'Nombre de motifs d\'un pavage': {
          if (/hexagone/.test(t)) {
            const c = lu(t, /côté \$(\d+)\$ cm est/), u = lu(t, /triangles équilatéraux de côté \$(\d+)\$/), k = c / u;
            return [{ a: String(6 * k), m: 'C\'est ce qu\'on obtient en multipliant $6$ par le rapport des longueurs. Pour un nombre de carreaux, c\'est le rapport des aires qui compte.' }, { a: String(k * k), m: 'C\'est le nombre de carreaux dans un seul des grands triangles de l\'hexagone.' }, { a: String(12 * k * k), m: 'Compte les triangles déjà présents dans un hexagone : on les obtient en traçant ses trois grandes diagonales.' }];
          }
          return [{ a: String(Number(q.answer) / 2), m: /parallélogramme/.test(t) ? 'C\'est le nombre de losanges. Chaque losange est formé de deux triangles.' : 'C\'est le nombre de rectangles. Chaque rectangle est formé de deux carreaux triangulaires.' }];
        }
        case 'Placer un point sur un quadrillage en perspective': {
          const s = lu(dit, /I\((\d+)/), [p, d] = dit.match(/J\((\d+) ; (\d+)\)/).slice(1).map(Number), [x, y, z] = t.match(/coordonnées \$\((\d+) ; (\d+) ; (\d+)\)/).slice(1).map(Number);
          return [{ a: `(${s * x};${s * z})`, m: 'Tu as oublié l\'ordonnée. Elle se reporte dans la direction de $[OJ)$, à la fois vers la droite et vers le haut.' }, ...(x && z ? [{ a: `(${x + p * y};${z + d * y})`, m: 'Tu as compté un seul carreau par unité vers $I$ et vers $K$. Regarde combien de carreaux séparent $O$ de $I$.' }, { a: `(${x};${z})`, m: 'Ce sont deux des coordonnées de $M$, pas un nombre de carreaux. Une unité ne vaut pas un carreau sur ce dessin.' }] : [])];
        }
        case 'Section d\'un cylindre par un plan parallèle à l\'axe': {
          const r = lu(t, /rayon \$(\d+)\$/), h = lu(t, /hauteur \$(\d+)\$/), d = lu(t, /situé à \$(\d+)\$/), m = Math.round(Math.sqrt(r * r - d * d)), k = /aire/.test(t) ? h : 1;
          return [{ a: String(m * k), m: 'C\'est ce qu\'on obtient avec la moitié de la corde. Dans la base vue de dessus, où s\'arrête le triangle rectangle ?' }, { a: String(2 * r * k), m: 'Tu as pris le diamètre. Ici, le plan ne passe pas par l\'axe : la corde est plus courte.' }, { a: String((r - d) * k), m: 'Tu as soustrait deux longueurs. Dans un triangle rectangle, on soustrait leurs carrés, puis on prend la racine.' }, ...(2 * (r - d) === m ? [] : [{ a: String(2 * (r - d) * k), m: 'Tu as soustrait deux longueurs. Dans un triangle rectangle, on soustrait leurs carrés, puis on prend la racine.' }])];
        }
        case 'Section du cube par deux arêtes opposées': case 'Une étagère dans un cube': {
          const a = lu(t, /arête \$(\d+)\$/);
          return /périmètre/.test(t) ? [{ a: String(4 * a), m: 'Tu as pris quatre arêtes. Deux des côtés de la section traversent une face du cube en diagonale.' }, { a: `${a}+${rac(a, 2)}`, m: 'C\'est la somme de deux côtés voisins, donc la moitié du tour. Un rectangle a quatre côtés.' }]
            : [{ a: String(a * a), m: 'C\'est l\'aire d\'une face du cube. Un des côtés de la section est plus long qu\'une arête.' }, { a: rac(a, 2), m: 'C\'est la longueur d\'une diagonale de face. Il reste à calculer l\'aire du rectangle.' }, { a: String(2 * a * a), m: 'Tu as multiplié deux diagonales de faces. Un des côtés de la section est une arête du cube.' }];
        }
        case 'Reconnaître la transformation d\'un motif':
          return Object.entries(MIROIRS).map(([a, m]) => ({ a, m }));
        // ---------------------------------------------------------------- palier 3
        case 'Aire exacte d\'un polygone régulier': {
          const n = cotes(t), c = lu(t, /(?:côté|rayon) \$(\d+)\$/);
          const seul = 'C\'est l\'aire d\'un seul triangle de sommet $O$. Combien y en a-t-il dans le polygone ?';
          return n === 6 ? [{ a: rac(c * c / 4, 3), m: 'C\'est l\'aire d\'un seul triangle équilatéral. Combien y en a-t-il dans l\'hexagone ?' }, { a: String(3 * c * c), m: 'Tu as pris le côté pour hauteur des triangles. La hauteur d\'un triangle équilatéral est plus courte que son côté.' }]
            : n === 3 ? [{ a: rac(c * c / 2, 3), m: 'Tu as multiplié la base par la hauteur. Pour l\'aire d\'un triangle, il manque une division.' }, { a: String(c * c / 2), m: 'Tu as pris le côté pour hauteur. La hauteur d\'un triangle équilatéral est plus courte que son côté.' }]
              : n === 8 ? [{ a: rac(c * c / 4, 2), m: seul }, { a: String(4 * c * c), m: 'Tu as pris le rayon pour hauteur. La hauteur issue de $B$ se calcule avec le sinus de l\'angle au centre.' }] : [{ a: o.decimal(c * c / 4), m: seul }, { a: String(6 * c * c), m: 'C\'est ce qu\'on obtient sans le sinus, ou sans la division par $2$. Reprends la formule de l\'aire d\'un triangle.' }];
        }
        case 'Polygones réguliers autour d\'un point': {
          const l = o.nombres(D.split('côtés :')[1] || ''), reste = 360 - l.reduce((s, n) => s + 180 - 360 / n, 0);
          return [{ a: o.decimal(reste), m: 'C\'est l\'angle qui reste au point $P$, en degrés. Il faut encore en déduire un nombre de côtés.' }, { a: [o.decimal(360 / reste, 1), o.decimal(360 / reste, 2)], m: 'Tu as divisé $360^\\circ$ par l\'angle entre deux côtés. C\'est l\'angle au centre qui partage le tour complet.' }, { a: o.decimal(180 - reste), m: 'C\'est l\'angle au centre du dernier polygone, en degrés. Il reste une division à faire.' }];
        }
        case 'Section triangulaire du cube': {
          const c = lu(t, /P = (\d+)\$ cm/);
          return /périmètre/.test(t) ? [{ a: String(3 * c), m: `Tu as pris $${c}$ cm pour côté de la section. Cette longueur est mesurée sur une arête du cube : le côté est une hypoténuse.` }, { a: rac(c, 2), m: 'C\'est la longueur d\'un seul côté de la section. On demande le périmètre.' }]
            : [{ a: rac(c * c / 4, 3), m: `Tu as pris $${c}$ cm pour côté de la section. Cette longueur est mesurée sur une arête du cube : le côté est une hypoténuse.` }, { a: rac(c * c, 3), m: 'C\'est la base multipliée par la hauteur. Pour l\'aire d\'un triangle, il manque une division.' }, { a: String(c * c / 2), m: 'C\'est l\'aire d\'un des triangles rectangles situés dans les faces du cube. La section est inclinée.' }];
        }
        case 'Grand axe d\'une section de cylindre': case 'Un pot à crayons coupé en biais': {
          const r = lu(t, /rayon \$(\d+)\$/) || lu(t, /diamètre \$(\d+)\$/) / 2, [z1, z2] = [...t.matchAll(/est à \$(\d+)\$ cm/g)].map((m) => +m[1]), e = z2 - z1, h = Math.hypot(r, e);
          return [{ a: [x1(h), o.decimal(h, 2), o.decimal(h, 0)], m: 'Tu as pris le rayon pour côté horizontal. De $P$ à $Q$, on traverse le cylindre d\'un bord à l\'autre.' }, { a: String(4 * r * r + e * e), m: 'C\'est le carré de $PQ$. Il reste à prendre la racine carrée.' }, { a: String(2 * r + e), m: 'Tu as ajouté deux côtés du triangle rectangle. Pour l\'hypoténuse, on ajoute leurs carrés.' }, { a: String(e), m: 'C\'est l\'écart de hauteur entre $P$ et $Q$. Le grand axe est incliné.' }];
        }
        case 'Raccorder un segment à un cercle': {
          const [a, b] = [lu(t, /OT = (\d+)/), lu(t, /(?:OM|MT) = (\d+)\$ cm/)], h = Math.hypot(a, b), OM = /OM = \d/.test(t);
          return OM ? [{ a: [x1(h), o.decimal(h, 2), o.decimal(h, 0)], m: 'Tu as ajouté les carrés comme si $[MT]$ était l\'hypoténuse. L\'angle droit est en $T$ : quel côté lui fait face ?' }, { a: String(b - a), m: 'Tu as soustrait les longueurs. Dans un triangle rectangle, on travaille avec leurs carrés.' }, { a: String(b * b - a * a), m: 'C\'est le carré de la longueur cherchée. Il reste à prendre la racine carrée.' }]
            : [{ a: String(a + b), m: 'Tu as ajouté les longueurs. Dans un triangle rectangle, on travaille avec leurs carrés.' }, { a: String(a * a + b * b), m: 'C\'est le carré de la longueur cherchée. Il reste à prendre la racine carrée.' }];
        }
        case 'Distance entre deux points d\'un cube': {
          const m = q.answer.match(/^(\d*)(?:√(\d+))?$/), c = m && Number(m[1] || 1) ** 2 * Number(m[2] || 1), a = lu(t, /arête \$(\d+)\$/);
          return [...(c ? [{ a: String(c), m: 'C\'est le carré de la distance. Il reste à prendre la racine carrée, puis à la simplifier.' }] : []), { a: String(a), m: 'C\'est la longueur d\'une arête. Écris les coordonnées des deux points, puis leurs trois différences.' }];
        }
        case 'Longueur d\'une frise d\'arcs': {
          const n = lu(t, /formée de \$(\d+)\$/), d = lu(t, /diamètre \$(\d+)\$/);
          return [{ a: pi(n * d), m: 'Tu as compté des cercles complets. Chaque arc n\'est qu\'un demi-cercle.' }, { a: pi(n * d / 4), m: 'Tu as pris le rayon à la place du diamètre, ou divisé par $2$ une fois de trop. Écris d\'abord la longueur d\'un seul demi-cercle.' }, { a: String(n * d), m: 'C\'est la longueur en ligne droite, sous les arcs. Le fer suit les demi-cercles.' }];
        }
        // ---------------------------------------------------------------- palier 4
        case 'Section hexagonale du cube': case 'Un hexagone caché dans un cube': {
          const a = lu(t, /arête \$(\d+)\$/);
          return /périmètre/.test(t) ? [{ a: rac(a / 2, 2), m: 'C\'est la longueur d\'un seul côté de l\'hexagone. On demande le tour complet.' }, { a: String(3 * a), m: 'Tu as pris une demi-arête pour côté. Le côté $[IJ]$ traverse une face : c\'est une hypoténuse.' }]
            : [{ a: rac(a * a / 8, 3), m: 'C\'est l\'aire d\'un seul triangle équilatéral. Combien y en a-t-il dans l\'hexagone ?' }, { a: rac(3 * a * a / 8, 3), m: 'Tu as pris une demi-arête pour côté. Le côté $[IJ]$ traverse une face : c\'est une hypoténuse.' }];
        }
        case 'Section du cube en trapèze': {
          if (/À quelle distance/.test(t)) { const a = lu(t, /arête \$(\d+)\$/), l = lu(t, /mesurent \$(\d+)\$/), e = Math.round(Math.sqrt(l * l - a * a)); return [{ a: String(e), m: 'C\'est la longueur $EM$. On demande la distance de $F$ à $M$.' }, { a: String(l - a), m: 'Tu as soustrait deux longueurs qui ne sont pas portées par la même droite. Cherche un triangle rectangle.' }, { a: String(a + e), m: 'Le point $M$ est entre $E$ et $F$ : $FM$ est plus court que l\'arête.' }]; }
          const a = lu(t, /arête \$(\d+)\$/), c = lu(t, /FN = (\d+)/), l = Math.round(Math.hypot(a, a - c));
          return [{ a: `${2 * a}+${rac(a + c, 2)}`, m: 'Tu as pris l\'arête du cube pour $AM$. Le segment $[AM]$ est incliné dans la face avant : il est plus long.' }, { a: `${l}+${rac(a + c, 2)}`, m: 'Un des deux côtés inclinés manque : relis les quatre côtés $[AC]$, $[CN]$, $[NM]$ et $[MA]$.' }, { a: `${2 * l}+${rac(a, 2)}`, m: 'Le petit côté $[MN]$ manque : relis les quatre côtés $[AC]$, $[CN]$, $[NM]$ et $[MA]$.' }];
        }
        case 'Points d\'une ellipse sur les diagonales': {
          const d = lu(t, /mesure \$([\d.]+)\$ cm/);
          return [{ a: [x1(d / 2), o.decimal(d / 2, 2)], m: 'C\'est la demi-diagonale entière, de $O$ au sommet. L\'ellipse la coupe avant le sommet.' }, { a: x1(d * Math.SQRT1_2), m: 'Tu as appliqué le rapport à la diagonale entière. Le point $I$ se place à partir du centre $O$.' }, { a: x1(d / 4), m: 'Tu as pris le milieu de la demi-diagonale. Dans le vrai carré, compare le rayon et la demi-diagonale.' }];
        }
        case 'Inclinaison d\'un plan de coupe': {
          const p = lu(t, /petit axe \$(\d+)\$/), g = lu(t, /PQ = (\d+)/), deg = (x) => String(Math.round(x * 180 / Math.PI));
          return [{ a: deg(Math.asin(p / g)), m: 'C\'est l\'angle entre le plan de coupe et l\'axe du cylindre. On demande l\'angle avec la base.' }, { a: [deg(Math.atan(p / g)), deg(Math.atan(g / p))], m: 'Tu as utilisé la tangente. Or le grand axe $[PQ]$ est l\'hypoténuse du triangle rectangle.' }];
        }
        case 'Rosace à six pétales': {
          const r = lu(t, /rayon \$(\d+)\$/), c = r * r;
          if (/contour/.test(t)) return [{ a: pi(2 * r), m: 'C\'est la longueur d\'un seul cercle, donc de six arcs. Combien d\'arcs les pétales comptent-ils ?' }, { a: pi(12 * r), m: 'Tu as compté six cercles complets. Chaque arc n\'est qu\'un sixième de cercle.' }];
          const petales = `${2 * c}π-${rac(3 * c, 3)}`, hors = `${rac(3 * c, 3)}-${c}π`;
          return /hors des pétales/.test(t) ? [{ a: petales, m: 'C\'est l\'aire des six pétales. On demande ce qui reste du disque.' }, { a: rac(3 * c / 2, 3), m: 'C\'est ce qui reste quand on ne retire que six demi-pétales. Chaque pétale en compte deux.' }]
            : [{ a: hors, m: 'C\'est l\'aire de la partie du disque située hors des pétales. On demande celle des pétales.' }, { a: `${pi(c)}-${rac(3 * c / 2, 3)}`, m: 'Tu as compté six demi-pétales. Chaque pétale en compte deux.' }];
        }
        case 'Contour à coins arrondis': {
          const r = lu(t, /rayon \$(\d+)\$/);
          if (/plateau/.test(t)) {
            const [a, b] = t.match(/rectangle de \$(\d+)\$ cm sur \$(\d+)\$/).slice(1).map(Number), p = 2 * (a + b);
            return [{ a: `${p}+${pi(2 * r)}`, m: 'Tu as gardé les côtés entiers du rectangle. Près de chaque coin, l\'arc remplace un morceau des deux côtés.' }, { a: `${p - 4 * r}+${pi(2 * r)}`, m: 'Tu as raccourci chaque côté une seule fois. Un côté du rectangle touche deux coins arrondis.' }, { a: `${p - 8 * r}+${pi(r / 2)}`, m: 'Tu n\'as compté qu\'un quart de cercle. Combien de coins le plateau a-t-il ?' }];
          }
          const [a, b] = [lu(t, /SA = (\d+)/), lu(t, /SB = (\d+)/)];
          return [{ a: `${a + b}+${pi(r / 2)}`, m: 'Tu as gardé les deux segments entiers. Le tube quitte $[SA]$ en $E$ et rejoint $[SB]$ en $F$.' }, { a: `${a + b - r}+${pi(r / 2)}`, m: 'Tu as retiré le rayon une seule fois. Les deux segments sont raccourcis.' }, { a: `${a + b - 2 * r}+${pi(2 * r)}`, m: 'Tu as compté un cercle complet. L\'arc de $E$ à $F$ correspond à un angle droit.' }];
        }
        case 'Chutes d\'une découpe dans un disque': {
          const n = cotes(t), r = lu(t, /rayon \$(\d+)\$/), c = r * r, P = { 4: String(2 * c), 6: rac(3 * c / 2, 3), 8: rac(2 * c, 2), 12: String(3 * c) }[n];
          return [{ a: P, m: 'C\'est l\'aire du polygone découpé. On demande le métal perdu, autour du polygone.' }, { a: pi(c), m: 'C\'est l\'aire du disque entier. Il faut encore retirer la pièce découpée.' }, { a: `${pi(2 * r)}-${P}`, m: 'Tu as utilisé la formule du périmètre du cercle. Pour le disque, il faut son aire.' }];
        }
        // ---------------------------------------------------------------- exercices rédigés
        case 'Un vitrail rond':
          return tous(['10'], 'C\'est ce qu\'on obtient en partageant $180^\\circ$. Autour du centre, un tour complet mesure $360^\\circ$.');
        case 'Une bordure de tissu':
          return [{ a: 'Une translation seulement', m: 'Une translation ne retourne jamais un motif. Compare le haut et le bas de deux motifs voisins.' }, { a: /quart de tour/, m: 'Après un quart de tour, les côtés horizontaux du motif deviendraient verticaux. Est-ce le cas du motif voisin ?' }, { a: /axe vertical/, m: 'Un miroir vertical échange la gauche et la droite. De quel côté est la partie étroite du motif voisin ?' }];
        case 'Un point sur une boîte':
          return tous(['(8;0;8)', '(8;4;8)'], 'C\'est une extrémité de l\'arête $[FG]$. L\'autocollant est entre $F$ et $G$.');
        case 'La plus longue tige':
          return [{ a: '20', m: 'Tu as ajouté les trois dimensions. Une tige droite traverse la boîte en diagonale.' }, { a: ['8,9', '11,3'], m: 'C\'est la diagonale d\'une face. Une tige peut aussi aller d\'un sommet au sommet opposé de la boîte.' }, { a: '144', m: 'C\'est le carré de la longueur. Il reste à prendre la racine carrée.' }];
        case 'Une coupe impossible':
          return [{ a: 'Un rectangle', m: 'On l\'obtient avec un plan parallèle à l\'axe du cylindre.' }, { a: 'Un cercle', m: 'On l\'obtient avec un plan perpendiculaire à l\'axe du cylindre.' }, { a: 'Une ellipse', m: 'On l\'obtient avec un plan incliné qui ne rencontre pas les bases.' }];
        case 'Un logo en forme de goutte':
          return [{ a: '35,8', m: 'Tu as pris le petit arc, du côté de $M$. Le contour de la goutte suit l\'arc le plus long.' }, { a: '55,4', m: 'Tu as compté le cercle entier. Le contour ne suit qu\'un arc de $T$ à $U$.' }, { a: '31,7', m: 'Un des deux segments manque : le contour contient $[MT]$ et $[MU]$.' }];
        case 'D\'un carré à un octogone':
          return tous(['26,7'], 'Tu as partagé le côté du carré en trois parts égales. Le côté coupé est une hypoténuse : il serait alors plus long que le côté resté sur le bord.');
        case 'Une vitre en trapèze':
          return [{ a: ['75,9', '24√10'], m: 'Tu as pris $AM$ pour hauteur. Ce côté est incliné : la hauteur est perpendiculaire aux deux bases.' }, { a: '144', m: 'Tu as multiplié la somme des bases par la hauteur. Il manque une division dans la formule de l\'aire du trapèze.' }];
        default: return [];
      }
    },

    familles_1T8() {
      return {
        1: [
          () => { // lire une section sans se laisser tromper par le dessin
            const cle = pick(['car', 'rec', 'equ', 'cer', 'ell']), s = SECTIONS[cle]();
            return qcm({
              title: 'Forme réelle d\'une section', skill: 'Reconnaître une section plane sur une perspective',
              statement: `${s.plan}${s.f}Quelle est la forme de la section, **en vraie grandeur** ?`, bon: F[cle], faux: s.faux,
              hint1: 'Oublie l\'aspect du dessin. Quelle est la direction du plan de coupe par rapport au solide ?', hint2: /^Un cube/.test(s.plan) ? 'Compare les longueurs des côtés dans l\'espace, puis cherche s\'il y a des angles droits.' : 'Compare le plan de coupe à l\'axe : perpendiculaire, parallèle ou incliné ?',
              solution: s.p
            });
          },
          () => { // image d'un sommet par une rotation
            const n = pick([5, 6, 8, 9, 10, 12]), a = 360 / n, k = rnd(2, Math.ceil(n / 2) - 1), i = rnd(0, n - 1), s = pick([-1, 1]), nom = (j) => LETTRES[((j % n) + n) % n], P = suite(n).map((j) => pol(0, 0, 92, j * a));
            const ou = s > 0 ? 'dans le sens des aiguilles d\'une montre' : 'dans le sens inverse des aiguilles d\'une montre';
            return exo({
              title: 'Image d\'un sommet par une rotation', skill: 'Utiliser une rotation qui conserve un polygone régulier',
              statement: `Un vitrail a la forme d'un polygone régulier à $${n}$ côtés, de centre $O$.${fig(`Polygone régulier à ${n} côtés, de centre O. En partant du haut et en tournant dans le sens des aiguilles d'une montre, ses sommets sont ${suite(n).map(nom).join(', ')}.`, cercle(0, 0, 92, { c: C.gris, w: 0.8, d: '3 4' }) + polygone(P, { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.4 }) + P.map((p) => L(0, 0, ...p, { c: C.gris, w: 1 })).join('') + P.map((p, j) => point(p) + T(pol(0, 0, 109, j * a)[0], pol(0, 0, 109, j * a)[1] + 5, nom(j), gras)).join('') + point([0, 0]) + T(4, 20, 'O', gras))}On tourne de $${k * a}^\\circ$ autour de $O$, ${ou}. Quelle est l'image du point $${nom(i)}$ ?\n\n*Écrire une seule lettre.*`,
              answer: nom(i + s * k),
              hint1: 'De quel angle tourne-t-on pour passer d\'un sommet au sommet voisin ?', hint2: `L'angle au centre mesure $360^\\circ \\div ${n} = ${a}^\\circ$. Combien de fois est-il contenu dans $${k * a}^\\circ$ ?`,
              solution: `L'angle entre deux sommets voisins, vu de $O$, mesure $360^\\circ \\div ${n} = ${a}^\\circ$.\n\n$${k * a} \\div ${a} = ${k}$ : on avance de $${k}$ sommets à partir de $${nom(i)}$, ${ou}.\n\nL'image de $${nom(i)}$ est $${nom(i + s * k)}$.`,
              fautes: [{ a: nom(i - s * k), m: 'Vérifie le sens de rotation : les aiguilles d\'une montre passent de $12$ à $1$, puis à $2$.' }, { a: nom(i + s * (k - 1)), m: 'Compte les passages d\'un sommet au suivant, pas les sommets : le point de départ ne compte pas.' }, { a: nom(i + s), m: 'Tu as avancé d\'un seul sommet. De combien de degrés as-tu tourné ?' }].filter((f, j, l) => f.a !== nom(i + s * k) && l.findIndex((g) => g.a === f.a) === j)
            });
          },
          () => { // coordonnées d'un point du sol
            const [x, y] = cherche(() => [rnd(1, 6), rnd(1, 5)], ([a, b]) => a !== b), u = 35, v = [17, -16], P = (a, b) => [a * u + b * v[0], b * v[1]], M = pick(['un vase', 'un projecteur', 'un fauteuil', 'un paravent', 'une lampe']);
            return exo({
              title: 'Repérer un point sur un sol en perspective', skill: 'Lire des coordonnées sur un quadrillage en perspective',
              statement: `Le sol d'une scène de théâtre est couvert de dalles carrées. Il est dessiné en perspective cavalière. Le point $M$ marque la place d'${M}.${fig(`Quadrillage en perspective cavalière, de 6 dalles sur 5, d'origine O. L'axe des x suit le bord avant, l'axe des y suit une fuyante. En partant de O, on rejoint M en suivant ${x} ${x > 1 ? 'dalles' : 'dalle'} le long du bord avant, puis ${y} ${y > 1 ? 'dalles' : 'dalle'} le long d'une fuyante.`,
                suite(7).map((a) => L(...P(a, 0), ...P(a, 5), { c: C.gris, w: 1.2 })).join('') + suite(6).map((b) => L(...P(0, b), ...P(6, b), { c: C.gris, w: 1.2 })).join('') + fleche(P(0, 0), P(6.7, 0), { w: 2.4 }) + fleche(P(0, 0), P(0, 5.9), { w: 2.4 })
                + suite(6).map((a) => T(P(a + 1, 0)[0], 18, a + 1, { t: 14 })).join('') + suite(5).map((b) => T(P(0, b + 1)[0] - 13, P(0, b + 1)[1] + 4, b + 1, { t: 14 })).join('') + T(-9, 17, 'O', gras) + T(P(6.7, 0)[0] + 10, 5, 'x', gras) + T(P(0, 5.9)[0] + 12, P(0, 5.9)[1] + 2, 'y', gras) + point(P(x, y), C.rouge) + T(P(x, y)[0] + 11, P(x, y)[1] - 6, 'M', { ...gras, c: C.rouge }))}Quelles sont les coordonnées de $M$ dans le repère d'origine $O$ ?\n\n*Répondre par un couple, par exemple (7;8).*`,
              answer: `(${x};${y})`,
              hint1: 'Une ligne du quadrillage passe par $M$ et rejoint le bord avant. Est-elle verticale sur le dessin ?', hint2: 'Pour l\'abscisse, descends le long de la fuyante qui passe par $M$. Pour l\'ordonnée, suis la ligne parallèle au bord avant.',
              solution: `Sur ce dessin, les droites parallèles à l'axe des $y$ sont les fuyantes. La fuyante qui passe par $M$ rejoint le bord avant à la graduation $${x}$ : c'est l'abscisse.\n\nLa ligne parallèle au bord avant qui passe par $M$ rejoint l'axe des $y$ à la graduation $${y}$ : c'est l'ordonnée.\n\nLe point est $M(${x} ; ${y})$.`,
              fautes: [...(y % 2 === 0 ? [{ a: `(${x + y / 2};${y})`, m: 'Tu es descendu tout droit vers le bord avant. Sur ce dessin, il faut suivre une ligne du quadrillage.' }] : []), { a: `(${x + 1};${y + 1})`, m: 'Tu as compté les lignes, à partir de $1$. Le coin $O$ a pour coordonnées $(0 ; 0)$.' }]
            });
          }
        ],
        2: [
          () => { // un motif au sol, quatre dessins
            const M0 = pick(MOTIFS), dx = rnd(0, 1), dy = rnd(0, 1), M = M0.map(([x, y]) => [x + dx, y + dy]), ordreD = melange([0, 1, 2, 3]);
            const IM = [([x, y]) => [x, y], ([x, y]) => [y, x], ([x, y]) => [4 - x, y], ([x, y]) => [x, 4 - y]];
            const MS = ['', 'Sur ce dessin, ce qui était parallèle à $[AB]$ est devenu parallèle à $[AD]$. Compare un même bord du motif sur les deux figures.', 'Repère le plus long bord du motif parallèle à $[AD]$. Sur la vue de dessus, est-il à gauche ou à droite du motif ? Regarde ensuite ce dessin.', 'Repère le plus long bord du motif parallèle à $[AB]$. Sur la vue de dessus, est-il en bas ou en haut du motif ? Regarde ensuite ce dessin.'];
            const sol = (ox, oy, U, W, pts, s) => {
              const P = ([a, b]) => [ox + a * U[0] + b * W[0], oy + a * U[1] + b * W[1]];
              return suite(5).map((k) => L(...P([k, 0]), ...P([k, 4]), { c: C.gris, w: 0.9 }) + L(...P([0, k]), ...P([4, k]), { c: C.gris, w: 0.9 })).join('') + polygone(pts.map(P), { fond: C.bleu, f: 0.45, c: C.bleu, w: 2 }) + polygone([[0, 0], [4, 0], [4, 4], [0, 4]].map(P), { w: 1.8 })
                + [[[0, 0], 'A', -9, 12], [[4, 0], 'B', 8, 14], [[4, 4], 'C', 9, 0], [[0, 4], 'D', -9, 0]].map(([k, n, a, b]) => T(P(k)[0] + a, P(k)[1] + b, n, { t: 13, g: 700 })).join('') + (s ? T(P([2, 0])[0], oy + 21, s, { g: 700, c: C.rouge }) : '');
            };
            const dits = (l) => l.map(([x, y]) => `(${x} ; ${y})`).join(', ');
            const vue = fig(`Vue de dessus. Carré ABCD de 4 dalles sur 4, avec A en bas à gauche, B en bas à droite, D au-dessus de A. Le motif a pour sommets, comptés en dalles à partir de A : ${dits(M)}.`, sol(0, 0, [24, 0], [0, -24], M, ''));
            const dessins = fig(`Quatre dessins en perspective du carré ABCD. ${ordreD.map((k, i) => `Dessin ${i + 1}, sommets du motif : ${dits(M.map(IM[k]))}.`).join(' ')}`, ordreD.map((k, i) => sol((i % 2) * 164, Math.floor(i / 2) * 96, [20.5, 0], [14, -13], M.map(IM[k]), `dessin ${i + 1}`)).join(''));
            const j = ordreD.indexOf(0) + 1;
            return qcm({
              title: 'Un motif vu en perspective', skill: 'Représenter une figure sur un quadrillage en perspective',
              statement: `Voici un motif peint sur un sol carré, **vu de dessus**.${vue}On dessine ce sol en perspective cavalière, avec $[AB]$ devant.${dessins}Quel dessin représente ce motif ?`,
              bon: `Le dessin ${j}`, faux: ordreD.map((k, i) => [k, i]).filter(([k]) => k).map(([k, i]) => [`Le dessin ${i + 1}`, MS[k]]),
              hint1: 'Choisis un coin du motif et repère-le : combien de dalles depuis $[AD]$, combien depuis $[AB]$ ?', hint2: 'Fais la même chose pour un deuxième coin, puis élimine les dessins où l\'un des deux est mal placé.',
              solution: `On compte les dalles à partir de $A$ : d'abord le long de $[AB]$, puis le long de $[AD]$. Sur la vue de dessus, les sommets du motif sont ${M.map(([x, y]) => `$(${x} ; ${y})$`).join(', ')}.\n\nLe dessin $${j}$ est le seul où tous les sommets ont ces coordonnées.`
            });
          },
          () => { // deux symétries à la suite
            const cas = pick(['v', 'v', 'h', 'p']), M0 = pick(MOTIFS), ech = Math.random() < 0.5, w = Math.max(...M0.map((q) => q[0])), h = Math.max(...M0.map((q) => q[1])), u = 20;
            const e = rnd(1, 2), d = rnd(cas === 'h' ? 2 : 3, cas === 'h' ? 4 : 6);
            // axes : x = a (v) ou y = b (h) ; le motif est à gauche ou en dessous des axes
            const M = M0.map(([x, y]) => [x + 1, y + 1]), A = cas === 'h' ? ['h', h + 1 + e] : ['v', w + 1 + e], B = cas === 'v' ? ['v', A[1] + d] : ['h', cas === 'h' ? A[1] + d : h + 1 + rnd(1, 2)];
            const nx = Math.max(cas === 'v' ? B[1] + 2 : A[0] === 'v' ? A[1] + 4 : w + 4, 8), ny = Math.max(cas === 'v' ? h + 2 : B[1] + 2, 5), [un, deux] = ech ? [B, A] : [A, B];
            const trait = ([k, z], s) => (k === 'v' ? L(z * u, 8, z * u, -ny * u - 6, { c: C.rouge, d: '6 4', w: 2.4 }) + T(z * u, -ny * u - 12, s, { c: C.rouge, g: 700 }) : L(-6, -z * u, nx * u + 6, -z * u, { c: C.rouge, d: '6 4', w: 2.4 }) + T(nx * u + 18, -z * u + 5, s, { c: C.rouge, g: 700 }));
            const place = ([k, z]) => `${k === 'v' ? 'vertical, à la graduation' : 'horizontal, à la hauteur'} ${z}`;
            const sens = cas === 'v' ? (ech ? 'la gauche' : 'la droite') : ech ? 'le bas' : 'le haut', contre = { 'la gauche': 'la droite', 'la droite': 'la gauche', 'le bas': 'le haut', 'le haut': 'le bas' }[sens];
            const tr = (l, s) => `Une translation de $${l}$ carreaux vers ${s}`, axe = (k) => `Une symétrie d'axe ${k === 'v' ? 'vertical' : 'horizontal'}`;
            const seul = 'Un seul miroir retourne le motif. Après un deuxième miroir, que devient ce retournement ?';
            const f = fig(`Quadrillage. Motif 1, de sommets ${M.map(([x, y]) => `(${x} ; ${y})`).join(', ')}. L'axe d₁ est ${place(un)}. L'axe d₂ est ${place(deux)}.`, carreaux(nx, ny, u) + polygone(M.map(([x, y]) => [x * u, -y * u]), { fond: C.bleu, f: 0.4, c: C.bleu }) + T((M[0][0] + 0.5) * u, -(M[0][1] + 0.5) * u + 5, '1', gras) + trait(un, 'd₁') + trait(deux, 'd₂'));
            return qcm({
              title: 'Deux symétries à la suite', skill: 'Reconnaître l\'effet de deux transformations successives',
              statement: `Le motif $2$ est l'image du motif $1$ par la symétrie d'axe $d_1$. Le motif $3$ est l'image du motif $2$ par la symétrie d'axe $d_2$.${f}Quelle transformation fait passer **directement** du motif $1$ au motif $3$ ?`,
              bon: cas === 'p' ? 'Une symétrie centrale' : tr(2 * d, sens),
              faux: cas === 'p' ? [[axe('v'), seul], [axe('h'), seul], [`Une translation de $${rnd(3, 8)}$ carreaux vers ${pick(['la droite', 'le haut'])}`, 'Une translation ne retourne pas le motif. Ici, qu\'est-ce que chaque miroir échange ?']]
                : [[tr(d, sens), 'C\'est la distance entre les deux axes. Suis un seul coin du motif : de combien avance-t-il en tout ?'], pick([[tr(2 * d, contre), 'Suis un coin du motif : place d\'abord son image par $d_1$, puis l\'image de celle-ci par $d_2$. De quel côté est-il arrivé ?'], ['Une symétrie centrale', 'Un demi-tour échange deux couples : gauche et droite, haut et bas. Ici, les deux miroirs ont la même direction.']]), [axe(cas), seul]],
              hint1: 'Dessine le motif $2$, puis le motif $3$, en comptant les carreaux de part et d\'autre de chaque axe.', hint2: 'Le premier miroir retourne le motif. Le second le retourne-t-il dans le même sens, ou dans l\'autre direction ?',
              solution: cas === 'p' ? 'Les deux axes sont perpendiculaires. Un miroir échange la gauche et la droite, l\'autre échange le haut et le bas : en tout, les deux couples sont échangés.\n\nLe motif a fait un demi-tour : c\'est une symétrie centrale, dont le centre est le point commun aux deux axes.'
                : `Les deux axes sont parallèles. Le second miroir annule le retournement du premier : le motif $3$ est dans la même position que le motif $1$. C'est donc une translation.\n\nSa longueur est le double de la distance entre les axes : $2 \\times ${d} = ${2 * d}$ carreaux. Elle va de $d_1$ vers $d_2$, donc vers ${sens}.`
            });
          },
          () => { // échelle et coefficient
            const [nom, a, b, l1, l2] = pick([['une bibliothèque', 24, 36, 80, 120], ['un buffet', 40, 56, 100, 180], ['un bureau', 56, 80, 100, 160], ['une commode', 40, 52, 80, 120], ['un canapé', 80, 100, 160, 220]]);
            const [e, k, P, W] = cherche(() => [pick([10, 20]), pick([0.4, 0.5, 0.6, 0.7]), 2 * rnd(a / 2, b / 2), 10 * rnd(l1 / 10, l2 / 10)], ([x, y, p, w]) => p !== 48 && Math.abs(p * y / x * 100 % 1) < 1e-9 && w / x < 20 && Math.abs(p * y * y - w) > 1 && p / x !== w / x);
            const f = Math.round(P * k / e * 100) / 100, w = W / e, dec = (x) => rep(Math.round(x * 1000) / 1000);
            return exo({
              title: 'Retrouver une profondeur réelle', skill: 'Combiner une échelle et un coefficient de réduction',
              statement: `Une designer dessine ${nom} en perspective cavalière, à l'échelle $1/${e}$. La façade est parallèle à la feuille. Les fuyantes sont dessinées avec un coefficient de réduction de $${nb(k)}$.\n\nSur le dessin, la largeur de la façade mesure $${nb(w)}$ cm et la profondeur mesure $${nb(f)}$ cm.\n\nQuelle est la profondeur réelle du meuble, en centimètres ?`,
              answer: rep(P),
              hint1: 'La profondeur a été réduite deux fois : par l\'échelle, puis par le coefficient des fuyantes.', hint2: `Commence par retirer l'effet du coefficient : quelle longueur, multipliée par $${nb(k)}$, donne $${nb(f)}$ cm ?`,
              solution: `Sans la réduction des fuyantes, la profondeur dessinée mesurerait $${nb(f)} \\div ${nb(k)} = ${nb(P / e)}$ cm.\n\nÀ l'échelle $1/${e}$, les longueurs réelles sont $${e}$ fois plus grandes : $${nb(P / e)} \\times ${e} = ${nb(P)}$.\n\nLa profondeur réelle est $${nb(P)}$ cm.`,
              fautes: [{ a: dec(f * e), m: 'Tu as utilisé l\'échelle seule. La profondeur est portée par une fuyante : elle a subi une réduction de plus.' }, { a: dec(f / k), m: 'Tu as retiré l\'effet du coefficient. Il reste à passer du dessin au meuble réel avec l\'échelle.' }, { a: dec(f * k * e), m: 'Tu as multiplié par le coefficient une deuxième fois. Pour revenir en arrière, quelle est l\'opération inverse ?' }, { a: dec(W), m: 'C\'est la largeur réelle de la façade. On demande la profondeur.' }]
            });
          }
        ],
        3: [
          () => { // construction à ordonner
            const o = pick([
              () => ({
                sujet: `On a tracé une ellipse de centre $O$. On veut construire un **parallélogramme** dont elle touche les quatre côtés. Voici la figure terminée.${inscrite('Ellipse de centre O dans un parallélogramme. Elle touche les côtés en R, V, S et U. Les diamètres [RS] et [UV] sont tracés en pointillés.', [84, -20], [28, 46], (P) => L(...P(0, -1), ...P(0, 1), { ...tirets }) + L(...P(-1, 0), ...P(1, 0), { ...tirets }) + nomme(P, [[0, 0, 'O', -7, 20], [0, -1, 'R', -5, -9], [0, 1, 'S', 5, 19], [-1, 0, 'U', -13, 8], [1, 0, 'V', 14, 4]]))}`,
                etapes: ['On trace un premier diamètre $[RS]$ de l\'ellipse.', 'Aux extrémités $R$ et $S$ de ce diamètre, on trace les tangentes à l\'ellipse.', 'Ces deux tangentes sont parallèles. On trace le diamètre $[UV]$ qui a la même direction qu\'elles.', 'En $U$ et en $V$, on trace les deux dernières tangentes.', 'On repasse le contour formé par les quatre tangentes.'], retenir: 'Un diamètre donne deux tangentes parallèles, et leur direction donne le second diamètre.'
              }),
              () => ({
                sujet: `On veut dessiner l'image d'un cercle en perspective cavalière. Voici la figure terminée.${inscrite('Parallélogramme ABCD de centre O avec ses diagonales. Une ellipse touche les quatre côtés en leurs milieux I, J, K et L.', [78, 0], [44, -44], (P) => L(...P(-1, -1), ...P(1, 1), { c: C.gris, w: 1.3 }) + L(...P(1, -1), ...P(-1, 1), { c: C.gris, w: 1.3 }) + [[-1, -1, 'A', -10, 12], [1, -1, 'B', 6, 17], [1, 1, 'C', 11, 0], [-1, 1, 'D', -8, -7]].map(([a, b, n, x, y]) => T(P(a, b)[0] + x, P(a, b)[1] + y, n, gras)).join('') + nomme(P, [[0, 0, 'O', -4, 20], [0, -1, 'I', 0, 18], [1, 0, 'J', 12, 6], [0, 1, 'K', 0, -9], [-1, 0, 'L', -12, 2]]))}`,
                etapes: ['On dessine le parallélogramme $ABCD$, image du carré circonscrit au cercle.', 'On trace les diagonales de ce parallélogramme : leur point commun est $O$.', 'Par $O$, on trace les parallèles aux côtés : elles coupent les côtés en $I$, $J$, $K$ et $L$.', 'On trace l\'ellipse, tangente aux côtés en ces quatre points.'], retenir: 'On dessine d\'abord le cadre, puis ses points de contact, et la courbe en dernier.'
              }),
              () => ({
                sujet: `$M$ est un point de l'arête $[EF]$ du cube $ABCDEFGH$. On veut construire la section du cube par le plan $(ACM)$. Voici la figure terminée.${cube('Cube ABCDEFGH. M est sur [EF], N est sur [FG]. La section est le quadrilatère ACNM.', [S.A, S.C, [1, 0.4, 1], [0.6, 0, 1]], [['M', [0.6, 0, 1]], ['N', [1, 0.4, 1]]])}`,
                etapes: ['Les points $A$ et $C$ sont dans la face du dessous : on trace $[AC]$.', 'La face du dessus est parallèle à celle du dessous : on y trace, par $M$, la parallèle à ce segment.', 'Cette parallèle coupe l\'arête $[FG]$ : on appelle $N$ le point obtenu.', 'Les points $N$ et $C$ sont dans la face de droite : on les relie.', 'Il ne manque plus qu\'un côté pour fermer la section : dans la face avant, on trace $[AM]$.'], retenir: 'On trace dans une face, on reporte la direction dans la face parallèle, puis on ferme.'
              }),
              () => {
                const N = [48, -64], I = [66.7, 0];
                return {
                  sujet: `Un cercle a pour centre $O$. Le point $M$ est à l'extérieur. On veut tracer une droite passant par $M$ et tangente au cercle. Voici la figure terminée.${fig('Cercle de centre O. M est à l\'extérieur. I est le milieu de [OM]. Le cercle de centre I qui passe par O et M est tracé en pointillés. Il coupe le premier cercle en T. La droite (MT) est tracée.', cercle(0, 0, 80, { c: C.bleu, w: 2.4 }) + cercle(...I, 66.7, { ...tirets }) + L(0, 0, 133.3, 0) + L(0, 0, ...N) + L(133.3, 0, 20, -85, { c: C.rouge, w: 2.6 }) + droit(N, [0, 0], [133.3, 0], { c: C.encre }) + [[[0, 0], 'O', -10, 16], [I, 'I', 0, 19], [[133.3, 0], 'M', 13, 16], [N, 'T', 6, -11]].map(([p, n, x, y]) => point(p) + T(p[0] + x, p[1] + y, n, gras)).join(''))}`,
                  etapes: ['On trace le segment $[OM]$ et on place son milieu $I$.', 'On trace le cercle de centre $I$ qui passe par $O$.', 'Ce deuxième cercle coupe le premier en deux points : $T$ est l\'un d\'eux.', '$[OM]$ est un diamètre du deuxième cercle et $T$ est sur ce cercle : le triangle $OTM$ est donc rectangle en $T$.', 'La droite $(MT)$ est ainsi perpendiculaire au rayon $[OT]$ : c\'est une tangente.'], retenir: 'Une tangente est perpendiculaire au rayon : on fabrique l\'angle droit avec un cercle de diamètre $[OM]$.'
                };
              },
              () => {
                const P = suite(8).map((j) => pol(0, 0, 88, 45 * j));
                return {
                  sujet: `On veut construire un octogone régulier dans un cercle de centre $O$, à la règle et au compas. Voici la figure terminée.${fig('Octogone régulier ABCDEFGH inscrit dans un cercle de centre O. Les diamètres [AE], [BF], [CG] et [DH] sont tracés.', cercle(0, 0, 88, { c: C.gris, w: 1.2 }) + suite(4).map((j) => L(...P[j], ...P[j + 4], { ...tirets })).join('') + polygone(P, { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.4 }) + P.map((p, j) => point(p) + T(pol(0, 0, 105, 45 * j)[0], pol(0, 0, 105, 45 * j)[1] + 5, LETTRES[j], gras)).join('') + point([0, 0]) + T(10, 28, 'O', gras))}`,
                  etapes: ['On trace un premier diamètre $[AE]$ du cercle.', 'On trace le diamètre $[CG]$ perpendiculaire à celui-ci.', 'On trace les bissectrices des angles droits formés par ces deux diamètres.', 'Ces bissectrices coupent le cercle en quatre nouveaux points : $B$, $D$, $F$ et $H$.', 'On relie dans l\'ordre les huit points obtenus.'], retenir: 'Un angle au centre de $45^\\circ$ est la moitié d\'un angle droit : on le construit avec une bissectrice.'
                };
              }
            ])();
            return ordre({ titre: 'Une construction à remettre dans l\'ordre', competence: 'Organiser une construction géométrique', indice: 'Pour chaque étape, demande-toi quels points ou quels traits elle utilise. Ont-ils déjà été tracés ?', ...o });
          },
          () => { // deux arcs raccordés
            const S0 = Math.random() < 0.5, [R1, R2] = cherche(() => [rnd(8, 30), rnd(3, 22)], ([a, b]) => b > 0.3 * a && b < 0.75 * a && a !== 2 * b && !(a === 9 && b === 4) && new Set([a, b, a + b, a - b, 2 * a - b, a + 2 * b, Math.abs(a - 2 * b)]).size === 7), D = S0 ? R1 + R2 : R1 - R2;
            const quoi = pick(['d', 'd', 'g', 'p']), u = S0 ? 160 / (R1 + R2) : 78 / R1, O = [0, 0], N = [R1 * u, 0], P = [(S0 ? R1 + R2 : R1 - R2) * u, 0];
            const dessin = cercle(...O, R1 * u, { c: C.gris, w: 0.8, d: '3 4' }) + cercle(...P, R2 * u, { c: C.gris, w: 0.8, d: '3 4' }) + L(...O, ...(S0 ? P : N), { d: '5 4', w: 1.6, c: C.rouge }) + arc(...O, R1 * u, -90, 90, { c: C.bleu, w: 3.6 }) + arc(...P, R2 * u, S0 ? 270 : 90, S0 ? 90 : 270, { c: C.orange, w: 3.6 })
              + point(O) + point(N) + point(P) + T(S0 ? -6 : -4, S0 ? 20 : -10, 'O', gras) + T(P[0] + 4, S0 ? 20 : -10, 'P', gras) + T(N[0] + (S0 ? 10 : 14), S0 ? -8 : 5, 'T', gras);
            const forme = S0 ? 'Le tracé tourne dans un sens, puis dans l\'autre, comme la lettre S.' : 'Le tracé tourne toujours dans le même sens, comme une crosse.';
            const donnee = { d: `Le grand arc a pour rayon $${R1}$ mm et le petit $${R2}$ mm. À quelle distance l'un de l'autre faut-il placer les centres $O$ et $P$, en millimètres ?`, g: `Le petit arc a pour rayon $${R2}$ mm et les centres sont distants de $${D}$ mm. Quel est le rayon du grand arc, en millimètres ?`, p: `Le grand arc a pour rayon $${R1}$ mm et les centres sont distants de $${D}$ mm. Quel est le rayon du petit arc, en millimètres ?` }[quoi];
            const [x, y, r, op, non] = quoi === 'd' ? (S0 ? [R1, R2, D, '+', R1 - R2] : [R1, R2, D, '-', R1 + R2]) : quoi === 'g' ? (S0 ? [D, R2, R1, '-', D + R2] : [D, R2, R1, '+', Math.abs(D - R2)]) : S0 ? [D, R1, R2, '-', D + R1] : [R1, D, R2, '-', R1 + D];
            return exo({
              title: 'Raccorder deux arcs de cercle', skill: 'Utiliser l\'alignement des centres et du point de contact',
              statement: `Une graphiste dessine une lettre avec deux arcs de cercle, raccordés sans angle au point $T$. ${forme}${fig(`Deux arcs raccordés en T. Le grand arc a pour centre O, le petit a pour centre P. ${S0 ? 'T est entre O et P.' : 'P est entre O et T.'} Les points O, P et T sont sur un même segment en pointillés.`, dessin)}${donnee}`,
              answer: String(r),
              hint1: 'Les deux arcs ont la même tangente en $T$ : les points $O$, $P$ et $T$ sont alignés. Dans quel ordre sont-ils sur la figure ?', hint2: '$OT$ et $PT$ sont les deux rayons. Écris une égalité entre $OP$, $OT$ et $PT$ en regardant la figure.',
              solution: `Les deux arcs ont la même tangente en $T$. Les rayons $[OT]$ et $[PT]$ lui sont perpendiculaires, donc $O$, $P$ et $T$ sont alignés.\n\nSur la figure, ${S0 ? '$T$ est entre $O$ et $P$ : $OP = OT + PT$.' : '$P$ est entre $O$ et $T$ : $OP = OT - PT$.'}${quoi === 'd' ? '' : ` Donc $${quoi === 'g' ? 'OT' : 'PT'} = ${quoi === 'g' ? (S0 ? 'OP - PT' : 'OP + PT') : S0 ? 'OP - OT' : 'OT - OP'}$.`}\n\n$${x} ${op} ${y} = ${r}$ : ${quoi === 'd' ? 'les centres sont distants de' : `le ${quoi === 'g' ? 'grand' : 'petit'} arc a pour rayon`} $${r}$ mm.`,
              fautes: [{ a: String(non), m: `Regarde l'ordre des trois points alignés : ${S0 ? '$T$ est entre les deux centres' : 'les deux centres sont du même côté de $T$'}. Quelle longueur est la plus grande des trois ?` }, { a: rep((x + y) / 2), m: 'Tu as calculé une moyenne. Écris plutôt une égalité entre $OP$, $OT$ et $PT$, en regardant la figure.' }].filter((f) => f.a !== String(r))
            });
          },
          () => { // dessin et réalité
            const V = 'ABCDEFGH', d2 = (s) => S[s[0]].reduce((t, v, i) => t + (v - S[s[1]][i]) ** 2, 0), NATURE = { 1: 'une arête', 2: 'une diagonale de face', 3: 'une grande diagonale du cube' };
            const seg = pick(['AC', 'AF', 'BG', 'EG', 'CF', 'BE', 'AH', 'BD']), vraiL = Math.random() < 0.5, autre = pick((vraiL ? ['AC', 'AF', 'BG', 'EG', 'CF', 'BE', 'CH'] : ['AG', 'BH', 'CE', 'DF']).filter((s) => s !== seg));
            const longueurs = { t: `Dans l'espace, $${seg} = ${autre}$.`, v: vraiL, p: `$[${seg}]$ est une diagonale de face. $[${autre}]$ est ${NATURE[d2(autre)]}. ${vraiL ? 'Toutes les faces sont des carrés identiques.' : 'Elle est plus longue.'}` };
            const [tri, s, vraiA, pa] = pick([['ABG', 'B', true, '$[AB]$ est perpendiculaire à la face $BCGF$, donc à $[BG]$.'], ['EHC', 'H', true, '$[EH]$ est perpendiculaire à la face $CDHG$, donc à $[HC]$.'], ['DAF', 'A', true, '$[DA]$ est perpendiculaire à la face $ABFE$, donc à $[AF]$.'], ['EBG', 'B', false, 'Ses trois côtés sont des diagonales de faces : il est équilatéral.'], ['ACF', 'C', false, 'Ses trois côtés sont des diagonales de faces : il est équilatéral.'], ['BDE', 'D', false, 'Ses trois côtés sont des diagonales de faces : il est équilatéral.']]);
            const angles = { t: `Le triangle $${tri}$ est rectangle en $${s}$.`, v: vraiA, p: pa };
            const [r1, r2, vraiS, ps] = pick([['AG', 'BH', true, 'Ce sont les diagonales du rectangle $ABGH$ : elles se coupent au centre du cube.'], ['AC', 'BD', true, 'Ce sont les diagonales de la face $ABCD$.'], ['CE', 'DF', true, 'Ce sont les diagonales du rectangle $CDEF$ : elles se coupent au centre du cube.'], ['BF', 'CD', false, 'Elles se croisent seulement sur le dessin : $(BF)$ est dans la face avant, $(CD)$ dans la face arrière, et ces deux faces sont parallèles.'], ['EF', 'DH', false, 'Elles se croisent seulement sur le dessin : $(EF)$ est dans la face avant, $(DH)$ dans la face arrière, et ces deux faces sont parallèles.'], ['AF', 'DG', false, 'Elles sont parallèles : $ADGF$ est un rectangle.']]);
            const secantes = { t: `Dans l'espace, les droites $(${r1})$ et $(${r2})$ se coupent.`, v: vraiS, p: ps };
            const e = pick(['AD', 'BC', 'FG', 'EH']), a = pick(['AB', 'BF', 'EF', 'CG', 'DC']), k = 0.6, vraiD = Math.random() < 0.5;
            const dessin = pick([{ t: `Sur le dessin, le segment $[${e}]$ est ${vraiD ? 'plus court que' : 'aussi long que'} le segment $[${a}]$.`, v: vraiD, p: `$[${e}]$ est une fuyante : sa longueur est multipliée par $${nb(k)}$. $[${a}]$ est parallèle à la feuille : sa longueur n'est pas réduite.` }, { t: `Sur le dessin, le centre de la face $EFGH$ est ${vraiD ? 'le milieu du segment $[EG]$' : 'plus près de $E$ que de $G$'}.`, v: vraiD, p: 'La perspective cavalière conserve les milieux.' }]);
            const L4 = [longueurs, angles, secantes, dessin], justes = L4.filter((x) => x.v).length;
            if (justes === 0 || justes === 4) { angles.v = justes === 0; [angles.t, angles.p] = justes === 0 ? ['Le triangle $ABG$ est rectangle en $B$.', '$[AB]$ est perpendiculaire à la face $BCGF$, donc à $[BG]$.'] : ['Le triangle $EBG$ est rectangle en $B$.', 'Ses trois côtés sont des diagonales de faces : il est équilatéral.']; }
            return multi({
              titre: 'Ce que montre le dessin d\'un cube', competence: 'Distinguer les propriétés conservées et non conservées',
              sujet: `Ce cube est dessiné en perspective cavalière. La face $ABFE$ est parallèle à la feuille et le coefficient de réduction des fuyantes est $${nb(k)}$.${cube(`Cube ${V} en perspective cavalière. La face ABFE est un carré, parallèle à la feuille. Les arêtes cachées [AD], [DC] et [DH] sont en tirets.`)}`,
              question: 'Quelles affirmations sont vraies ?', propositions: L4,
              indice: 'Pour chaque affirmation, demande-toi si elle parle du dessin ou du vrai cube.', indice2: 'Dans le vrai cube, toutes les faces sont des carrés identiques, et chaque arête est perpendiculaire à deux faces.'
            });
          }
        ],
        4: [
          () => { // quatrième sommet d'une section
            const [a, m, n] = cherche(() => { const x = rnd(8, 20); return [x, rnd(1, x - 3), rnd(1, x - 3)]; }, ([x, y, z]) => y !== z && y * z !== 6 && y + z < x && y !== 2 * z && z !== 2 * y && new Set([y, z, y + z, x - y - z, Math.abs(y - z), x]).size === 6 && y / x > 0.12 && z / x > 0.12 && y + z < 0.88 * x), c = m + n;
            const quoi = pick(['CP', 'GP', 'DN', 'BM']), r = { CP: c, GP: a - c, DN: n, BM: m }[quoi], M = [1, 0, m / a], N = [0, 1, n / a], P = [1, 1, c / a];
            const don = quoi === 'DN' ? `BM = ${m}$ cm et $CP = ${c}` : quoi === 'BM' ? `DN = ${n}$ cm et $CP = ${c}` : `BM = ${m}$ cm et $DN = ${n}`;
            const F0 = { CP: [[Math.abs(m - n), 'Compare les montées : de $A$ à $M$, puis de $M$ à $P$. Se compensent-elles ou s\'ajoutent-elles ?'], [Math.max(m, n), 'La section monte encore après ce point : regarde la hauteur de $P$ sur la figure.'], [a - c, 'C\'est la distance de $P$ à $G$. On demande la hauteur à partir de $C$.'], [(m + n) / 2, 'C\'est la hauteur du centre de la section. Le point $P$ est à l\'opposé de $A$.']],
              GP: [[c, 'C\'est la distance de $C$ à $P$. On demande celle de $G$ à $P$.'], [a - Math.max(m, n), 'Tu as placé $P$ à la hauteur d\'un des deux points donnés. La section monte encore ensuite.'], [a - Math.abs(m - n), 'Compare les montées : de $A$ à $M$, puis de $M$ à $P$. Cherche ensuite ce qui reste jusqu\'à $G$.']] }[quoi]
              || [[c, 'Tu as recopié $CP$. Le point cherché est sur une autre arête, à une autre hauteur.'], [c + (quoi === 'DN' ? m : n), 'Tu as ajouté les deux longueurs données. Or $P$ est le point le plus haut de la section.'], [a - c, 'C\'est la distance de $P$ à $G$. Relis quelle longueur est demandée.'], [(quoi === 'DN' ? m : n), 'Tu as recopié l\'autre longueur donnée. Les deux points ne sont pas à la même hauteur sur la figure.']];
            return exo({
              title: 'Quatrième sommet d\'une section', skill: 'Utiliser les faces parallèles pour construire une section',
              statement: `$ABCDEFGH$ est un cube d'arête $${a}$ cm. Un plan passe par $A$ et coupe les arêtes $[BF]$, $[CG]$ et $[DH]$ en $M$, $P$ et $N$.${cube(`Cube ABCDEFGH d'arête ${a} cm. La section est le quadrilatère AMPN, avec M sur [BF], P sur [CG] et N sur [DH].`, [S.A, M, P, N], [['M', M], ['P', P], ['N', N]])}On donne $${don}$ cm. Calculer $${quoi}$, en centimètres.`,
              answer: String(r),
              hint1: 'Les faces $ABFE$ et $DCGH$ sont parallèles. Que peut-on dire des segments $[AM]$ et $[NP]$ ?', hint2: '$AMPN$ est un parallélogramme : quand on va de $A$ à $M$, on monte autant que de $N$ à $P$.',
              solution: `Un plan coupe deux faces parallèles selon des segments parallèles. Donc $(AM) \\parallel (NP)$ et $(AN) \\parallel (MP)$ : $AMPN$ est un parallélogramme.\n\nDe $A$ à $M$, on monte de $BM$. De $N$ à $P$, on monte donc aussi de $BM$. Comme $N$ est à la hauteur $DN$, on obtient $CP = DN + BM$.\n\n${{ CP: `$CP = ${n} + ${m} = ${c}$ cm.`, GP: `$CP = ${n} + ${m} = ${c}$ cm, donc $GP = ${a} - ${c} = ${a - c}$ cm.`, DN: `$DN = CP - BM = ${c} - ${m} = ${n}$ cm.`, BM: `$BM = CP - DN = ${c} - ${n} = ${m}$ cm.` }[quoi]}`,
              fautes: F0.filter(([v], i, l) => v !== r && l.findIndex((x) => x[0] === v) === i).map(([v, msg]) => ({ a: rep(v), m: msg }))
            });
          },
          () => { // ruban en spirale
            const { T0, H, k, l } = cherche(() => { const [x, y, z] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [20, 21, 29], [21, 20, 29]]), g = rnd(3, 60), t = pick([1, 2, 2, 3, 3]); return { T0: x * g / t, H: y * g, k: t, l: z * g }; }, (z) => Number.isInteger(z.T0) && z.T0 >= 40 && z.T0 <= 120 && z.H >= 100 && z.H <= 300 && z.H !== z.T0 && z.k * z.T0 !== z.H);
            const inverse = Math.random() < 0.35, W = k * T0, maj = (x) => x[0].toUpperCase() + x.slice(1), rubans = pick([['une colonne', 'cette colonne', 'une guirlande', 'la guirlande'], ['un poteau cylindrique', 'ce poteau', 'un ruban', 'le ruban'], ['un pilier cylindrique', 'ce pilier', 'une bande lumineuse', 'la bande lumineuse']]), tours = k === 1 ? 'exactement un tour' : `exactement $${k}$ tours`;
            const z = (t) => (t - 180) / 360 / k, morceaux = suite(2 * k).map((i) => tour(180 + 180 * i, 360 + 180 * i, z, i % 2 ? { c: C.orange, w: 2, d: '4 4' } : { c: C.orange, w: 4 })).join('');
            const f = fig(`Cylindre de révolution. Une bande part du bas et fait ${k === 1 ? 'un tour' : `${k} tours`} en montant régulièrement jusqu'en haut.`, TUBE + morceaux);
            const deplie = (() => { const g = Math.min(200 / W, 150 / H), w = W * g, h = H * g; return fig(`Surface déroulée : rectangle de ${W} cm de large et de ${H} cm de haut. La bande est sa diagonale.`, polygone([[0, 0], [w, 0], [w, -h], [0, -h]], { fond: C.bleu, f: 0.1 }) + suite(k - 1).map((i) => L((i + 1) * T0 * g, 0, (i + 1) * T0 * g, -h, { ...tirets })).join('') + L(0, 0, w, -h, { c: C.orange, w: 3.5 }) + T(w / 2, 20, `${W} cm`) + T(w + (inverse ? 12 : 32), -h / 2, inverse ? '?' : `${H} cm`)); })();
            const fa = inverse ? [[l - W, 'Tu as soustrait les longueurs. Sur la surface déroulée, la bande est l\'hypoténuse d\'un triangle rectangle.'], [l, 'C\'est la longueur de la bande. Elle est inclinée : la hauteur est plus courte.'], ...(k > 1 ? [[Math.round(Math.sqrt(l * l - T0 * T0)), 'Tu n\'as compté qu\'un seul tour. Quelle distance horizontale la bande parcourt-elle en tout ?']] : [])]
              : [[W + H, 'Tu as ajouté le chemin horizontal et la hauteur. La bande monte en tournant : déroule la surface pour voir un triangle rectangle.'], [W, 'C\'est le chemin parcouru horizontalement. La bande monte en même temps.'], ...(k > 1 ? [[Math.round(Math.hypot(T0, H)), 'Tu n\'as compté qu\'un seul tour. Quelle distance horizontale la bande parcourt-elle en tout ?'], [Math.round(k * Math.hypot(T0, H)), 'Tu as compté toute la hauteur à chaque tour. Sur l\'ensemble des tours, la bande ne monte qu\'une fois jusqu\'en haut.']] : [])];
            return exo({
              title: 'Une bande enroulée autour d\'un cylindre', skill: 'Dérouler un cylindre pour calculer une longueur',
              statement: `On décore ${rubans[0]} de $${T0}$ cm de **tour**. On y enroule ${rubans[2]}, qui part du pied, monte régulièrement et fait ${tours} avant d'arriver tout en haut.${f}${inverse ? `${maj(rubans[3])} mesure $${l}$ cm de long. Quelle est la hauteur de ${rubans[1]}, en centimètres ?` : `La hauteur de ${rubans[1]} est $${H}$ cm. Quelle est la longueur ${`de ${rubans[3]}`.replace('de le ', 'du ')}, en centimètres ?`}`,
              answer: String(inverse ? H : l),
              hint1: 'Imagine que l\'on déroule la surface du cylindre pour la mettre à plat. Quelle forme obtient-on ? Que devient la bande ?', hint2: `Sur la surface à plat, la bande avance horizontalement de $${k === 1 ? T0 : `${k} \\times ${T0}`}$ cm. C'est un côté d'un triangle rectangle.`,
              solution: `On déroule la surface${k === 1 ? '' : `, un tour après l'autre`} : la bande devient un segment, la diagonale d'un rectangle.${deplie}Largeur : $${k === 1 ? `${T0}` : `${k} \\times ${T0} = ${W}`}$ cm.\n\nAvec le théorème de Pythagore :\n\n$$${inverse ? `\\sqrt{${l}^2 - ${W}^2} = \\sqrt{${H * H}} = ${H}` : `\\sqrt{${W}^2 + ${H}^2} = \\sqrt{${l * l}} = ${l}`}$$\n\n${inverse ? `La hauteur est $${H}$ cm.` : `${maj(rubans[3])} mesure $${l}$ cm.`}`,
              fautes: fa.filter(([v], i, L0) => v !== (inverse ? H : l) && L0.findIndex((x) => x[0] === v) === i).map(([v, m]) => ({ a: String(v), m }))
            });
          },
          () => { // mosaïque d'hexagones
            const n = rnd(4, 12), tot = (k) => 1 + 3 * k * (k + 1), quoi = pick(['total', 'inverse', 'bord']), R = 17, plus = cherche(() => rnd(2, 6 * n + 3), (x) => x !== 6 * n), N0 = tot(n) + plus;
            let s = '';
            for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
              const g = Math.max(Math.abs(i), Math.abs(j), Math.abs(i + j)); if (g > 2) continue;
              const cx = R * Math.sqrt(3) * (i + j / 2), cy = R * 1.5 * j;
              s += polygone(suite(6).map((t) => pol(cx, cy, R - 0.8, 60 * t)), { fond: [C.rouge, C.bleu, C.orange][g], f: [0.6, 0.35, 0.2][g], w: 1.4 }) + T(cx, cy + 5, g, { t: 14 });
            }
            const q = { total: `La mosaïque terminée compte $${n}$ couronnes. Combien de carreaux contient-elle en tout ?`, inverse: `On dispose de $${N0}$ carreaux. Combien de couronnes **complètes** peut-on poser, au maximum, autour du carreau central ?`, bord: `Dans la mosaïque terminée, la dernière couronne compte $${6 * n}$ carreaux. Combien de carreaux la mosaïque contient-elle en tout ?` }[quoi], bon = quoi === 'inverse' ? n : tot(n);
            const fa = quoi === 'inverse' ? [[Math.floor((N0 - 1) / 6), 'Tu as supposé que toutes les couronnes ont autant de carreaux que la première. Compare la première et la deuxième sur la figure.'], [Math.floor(N0 / 6), 'Tu as supposé que toutes les couronnes ont autant de carreaux que la première. Compare la première et la deuxième sur la figure.']]
              : [[6 * n, 'C\'est le nombre de carreaux de la dernière couronne seulement. On demande toute la mosaïque.'], [6 * n + 1, 'Tu as compté le centre et une seule couronne. Il faut aussi toutes les couronnes intermédiaires.'], [tot(n) - 1, 'Vérifie ta méthode sur la figure, avec une seule couronne : combien de carreaux y a-t-il en tout ?'], [tot(n - 1), 'Combien de couronnes as-tu ajoutées ? Vérifie ta méthode sur la figure, qui en compte deux.'], [n * 6 * n, 'Tu as donné le même nombre de carreaux à toutes les couronnes. Elles sont de plus en plus grandes.']];
            return exo({
              title: 'Mosaïque en couronnes d\'hexagones', skill: 'Trouver une régularité dans un pavage',
              statement: `Autour d'un carreau hexagonal central, on pose des couronnes de carreaux identiques. La couronne $1$ entoure le centre, la couronne $2$ entoure la couronne $1$, et ainsi de suite.${fig('Pavage d\'hexagones réguliers. Le carreau central porte le numéro 0. Il est entouré de 6 carreaux numérotés 1, eux-mêmes entourés de 12 carreaux numérotés 2.', s)}${q}`,
              answer: String(bon),
              hint1: 'Compte les carreaux de la couronne $1$, puis ceux de la couronne $2$. De combien augmente-t-on à chaque fois ?', hint2: quoi === 'inverse' ? 'Fais un tableau : numéro de la couronne, nombre de carreaux de cette couronne, total avec le centre.' : 'Chaque couronne a $6$ carreaux de plus que la précédente. Additionne toutes les couronnes, sans oublier le centre.',
              solution: `La couronne $1$ compte $6$ carreaux et la couronne $2$ en compte $12$. Une couronne a six côtés, et chacun s'allonge d'un carreau à chaque fois : la couronne $k$ compte $6 \\times k$ carreaux.\n\n${quoi === 'inverse'
                ? `Avec $${n}$ couronnes et le centre, il faut $1 + 6 \\times (1 + 2 + \\dots + ${n}) = 1 + 6 \\times ${n * (n + 1) / 2} = ${tot(n)}$ carreaux. Il en reste $${N0} - ${tot(n)} = ${plus}$.\n\nLa couronne suivante en demande $6 \\times ${n + 1} = ${6 * n + 6}$ : c'est trop. On peut poser $${n}$ couronnes complètes.`
                : `${quoi === 'bord' ? `$${6 * n} \\div 6 = ${n}$ : il y a $${n}$ couronnes.\n\n` : ''}Total des couronnes : $6 \\times (1 + 2 + \\dots + ${n}) = 6 \\times ${n * (n + 1) / 2} = ${tot(n) - 1}$.\n\nAvec le carreau central, la mosaïque contient $${tot(n)}$ carreaux.`}`,
              fautes: fa.filter(([v], i, l) => v !== bon && l.findIndex((x) => x[0] === v) === i).map(([v, m]) => ({ a: String(v), m }))
            });
          }
        ]
      };
    }
  });
})();
