/**
 * TX5 (Terminale, maths expertes : matrices, graphes, chaînes de Markov) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/TX5.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenoms, nb, txt, fr, par, plus, pl, rep, exo, qcm, multi, ordre, programme } = G.atelier;
  const { C, fig, T, L, cercle, ligne, polygone } = G.atelierFigures;
  const S3 = [0, 1, 2], NOM = 'ABC';
  const mat = (M) => `\\begin{pmatrix} ${M.map((l) => l.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
  const fois = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, v, k) => s + v * B[k][j], 0)));
  const transp = (A) => A[0].map((_, j) => A.map((l) => l[j]));
  const d10 = (x) => nb(x / 10);
  const memes = (A, B) => JSON.stringify(A) === JSON.stringify(B);
  /** Réponse à plusieurs coefficients : (3;-2), (1/2;0,4) */
  const uplet = (v) => `(${v.map((x) => (typeof x === 'number' ? rep(Math.round(x * 1e6) / 1e6 + 0) : x)).join(';')})`;
  const COUPLE = '\n\n*Écrire un couple, par exemple (2 ; -5).*', FRACS = '\n\n*Entiers ou fractions irréductibles, par exemple (2/5 ; -3).*';

  /** Pointe de flèche en B, dans la direction de A vers B */
  const pointe = (A, B, c) => { const a = Math.atan2(B[1] - A[1], B[0] - A[0]), p = (t) => [B[0] - 10 * Math.cos(a + t), B[1] - 10 * Math.sin(a + t)]; return polygone([B, p(0.42), p(-0.42)], { fond: c, f: 1, c, w: 1 }); };
  /** Graphe orienté à trois sommets A, B, C. F : [départ, arrivée, poids écrit] ; une couleur par sommet de départ */
  const oriente = (F, intro) => {
    const S = [[40, 165], [136, 60], [232, 165]], O = [136, 125], r = 17, coul = [C.bleu, C.orange, C.vert], loin = (P, Q, d) => Math.hypot(P[0] - Q[0], P[1] - Q[1]) > d;
    const suite = (n, f) => Array.from({ length: n + 1 }, (_, k) => f(k / n));
    const traits = F.map(([i, j], n) => {
      const A = S[i], B = S[j], c = coul[i]; let P, M;
      if (i === j) {
        const a = Math.atan2(A[1] - O[1], A[0] - O[0]), u = [Math.cos(a), Math.sin(a)], K = [A[0] + 28 * u[0], A[1] + 28 * u[1]];
        P = suite(40, (t) => [K[0] + 16 * Math.cos(a + Math.PI + 2 * Math.PI * t), K[1] + 16 * Math.sin(a + Math.PI + 2 * Math.PI * t)]).filter((p) => loin(p, A, r + 1));
        M = [A[0] + 60 * u[0], A[1] + (i === 1 ? 54 : 64) * u[1]];
      } else {
        const l = Math.hypot(B[0] - A[0], B[1] - A[1]), b = F.some((f) => f[0] === j && f[1] === i) ? 44 : 0, K = [(A[0] + B[0]) / 2 + b * (B[1] - A[1]) / l, (A[1] + B[1]) / 2 - b * (B[0] - A[0]) / l];
        const q = (t) => [0, 1].map((k) => (1 - t) ** 2 * A[k] + 2 * t * (1 - t) * K[k] + t * t * B[k]);
        P = suite(60, q).filter((p) => loin(p, A, r) && loin(p, B, r + 1)); M = q(0.5);
      }
      const z = P[P.length - 1], Q = P.slice(0, -2), cote = (av) => Q.filter((p, k) => (Math.abs(p[0] - M[0]) > 5 + 3.6 * F[n][2].length || Math.abs(p[1] - M[1]) > 9) && (i === j || k < Q.length / 2 === av)); // le trait s'interrompt autour du poids
      return [ligne(cote(true), { c, w: 2 }) + (i === j ? '' : ligne(cote(false), { c, w: 2 })) + pointe(P[P.length - 5], z, c), M, c];
    });
    return fig(`${intro} ${F.map(([i, j, t]) => `De ${NOM[i]} vers ${NOM[j]} : ${t}.`).join(' ')}`,
      traits.map((t) => t[0]).join('') + F.map(([, , t], k) => T(traits[k][1][0], traits[k][1][1] + 5, t, { c: traits[k][2], h: 1 })).join('')
      + S.map(([x, y], i) => cercle(x, y, r, { fond: C.fond, f: 1, w: 2 }) + T(x, y + 5, NOM[i], { g: 700 })).join(''));
  };
  /** Matrice de transition à trois états, en dixièmes, avec n flèches */
  const transitions = (n) => cherche(() => S3.map(() => { const a = rnd(0, 9), b = rnd(0, 10 - a); return melange([a, b, 10 - a - b]); }),
    (P) => P.flat().filter(Boolean).length === n && S3.every((j) => S3.some((i) => i !== j && P[i][j])) && P.every((l) => Math.max(...l) < 10));
  const fleches = (P, cache) => S3.flatMap((i) => S3.filter((j) => P[i][j]).map((j) => [i, j, cache && cache[0] === i && cache[1] === j ? 'p' : txt(P[i][j] / 10)]));

  /** Erreurs prévues, sans la bonne réponse ni les répétitions */
  const trie = (l, juste) => { const vus = [String(juste).replace(/\s/g, '')]; return l.filter((f) => f && (typeof f.a !== 'string' || (!vus.includes(f.a) && vus.push(f.a)))); };

  /** Situations à deux états : si, que (subjonctif), un rang, le suivant */
  const ETATS = [
    { t: 'On observe le temps qu\'il fait chaque jour, sec (état 1) ou pluvieux (état 2).', si: ['S\'il fait sec', 'S\'il pleut'], que: ['qu\'il fasse sec', 'qu\'il pleuve'], un: 'un jour', apres: 'le lendemain', a: [1, 4], b: [2, 7] },
    { t: 'Chaque matin, une machine est en marche (état 1) ou en panne (état 2).', si: ['Si la machine est en marche', 'Si la machine est en panne'], que: ['qu\'elle soit en marche', 'qu\'elle soit en panne'], un: 'un matin', apres: 'le lendemain matin', a: [1, 2], b: [5, 9] },
    { t: 'Chaque midi, une salariée déjeune à la cantine (état 1) ou au parc (état 2).', si: ['Si elle déjeune à la cantine', 'Si elle déjeune au parc'], que: ['qu\'elle déjeune à la cantine', 'qu\'elle déjeune au parc'], un: 'un midi', apres: 'le midi suivant', a: [2, 8], b: [2, 8] },
    { t: 'Une basketteuse enchaîne des lancers francs, réussis (état 1) ou ratés (état 2).', si: ['Si elle réussit', 'Si elle rate'], que: ['qu\'elle réussisse', 'qu\'elle rate'], un: 'un lancer', apres: 'le lancer suivant', a: [1, 4], b: [5, 8] }
  ];
  const mots2 = ['LA', 'LE', 'UN', 'DE', 'EN', 'NE', 'SA', 'TU', 'SI', 'OU', 'ET', 'IL', 'ON', 'AU', 'DU', 'MA', 'TA', 'OR', 'OS', 'AS', 'LU', 'NU', 'VU', 'ME', 'SE', 'CE', 'TE', 'JE', 'NI', 'VA', 'PU', 'SU'];

  Object.assign(G, {
    fautes_TX5(q, o) {
      const M = [...q.statement.matchAll(/\\begin\{pmatrix\}(.*?)\\end\{pmatrix\}/g)].map((m) => m[1].split('\\\\').map((l) => l.split('&').map((x) => Number(x.replace(/\{,\}/g, '.').replace(',', '.').trim()))));
      const [A, B] = M, lu = (s) => { const m = /\\begin\{pmatrix\}(.*?)\\end\{pmatrix\}/.exec(s); return m && m[1].split('\\\\').map((l) => l.split('&').map((x) => Number(x.replace(/\{,\}/g, '.').trim()))); };
      const desc = (/aria-label="([^"]*)"/.exec(q.statement) || [])[1] || '', aretes = ((/Arêtes : ([^.]*)/.exec(desc) || [])[1] || '').split(', ').filter(Boolean), sommets = ((/Sommets : ([^.]*)/.exec(desc) || [])[1] || '').split(', ').filter(Boolean);
      const choix = q.options || null, arr = (x) => Math.round(x * 1e6) / 1e6 + 0;
      /** Une matrice fausse, saisie en ligne ou proposée dans un QCM */
      const faux = (F, m) => { const c = choix && choix.find((s) => { const X = lu(s); return X && memes(X, F); }); return choix ? (c ? { a: c, m } : null) : { a: uplet(F.flat()), m }; };
      const net = (l) => l.filter(Boolean);
      const reconnues = () => { switch (q.title) {
        case 'Graphe et matrice d\'adjacence': {
          const s = A.flat().reduce((x, y) => x + y, 0), v = /sommet \$(\w)\$ \?/.exec(q.statement);
          return v ? [{ a: String(s / 2), m: 'C\'est le nombre d\'arêtes du graphe entier. Le degré se lit sur une seule ligne, celle du sommet demandé.' }, { a: String(A.length), m: 'C\'est le nombre de sommets du graphe. Compte seulement les $1$ de la ligne du sommet demandé.' }]
            : [{ a: String(s), m: 'Tu as additionné tous les coefficients. Une arête entre deux sommets donne un $1$ dans la ligne de chacun des deux.' }, { a: String(A.length), m: 'C\'est le nombre de sommets. Les arêtes se comptent avec les $1$ de la matrice.' }];
        }
        case 'Produit de deux matrices carrées d\'ordre 2':
          return net([
            faux(A.map((l, i) => l.map((x, j) => x * B[i][j] + 0)), 'Tu as multiplié les coefficients placés au même endroit. Chaque coefficient de $AB$ utilise toute une ligne de $A$ et toute une colonne de $B$.'),
            faux(fois(B, A), 'C\'est le produit $BA$. L\'ordre compte : pour $AB$, les lignes viennent de $A$ et les colonnes de $B$.'),
            faux(transp(fois(A, B)), 'Les coefficients sont rangés par colonnes. La ligne $1$ de $A$ donne la ligne $1$ du produit.'),
            faux(fois(A, transp(B)), 'Tu as utilisé les lignes de $B$. Il faut une ligne de $A$ et une **colonne** de $B$.'),
            choix && { a: /./, m: 'Un coefficient ne correspond pas. Refais les calculs un par un : une ligne de $A$, une colonne de $B$, deux produits à additionner.' }
          ]);
        case 'Combinaison linéaire de matrices': {
          const m = /Calculer \$(-?\d*)A ([+-]) (\d*)B\$/.exec(q.statement); if (!m) return [];
          const k = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], l = (m[2] === '-' ? -1 : 1) * (+m[3] || 1), com = (x, y) => A.map((r, i) => r.map((v, j) => x * v + y * B[i][j] + 0));
          return net([faux(com(k, -l), 'Le signe devant le multiple de $B$ n\'a pas été respecté. Écris le calcul complet pour le premier coefficient.'), Math.abs(l) > 1 && faux(com(k, 1), 'Tu as ajouté $B$ sans la multiplier par le nombre écrit devant elle.'), k !== 1 && faux(com(1, l), 'Tu as utilisé $A$ sans la multiplier par le nombre écrit devant elle.'),
            choix && { a: /./, m: 'Un coefficient ne correspond pas. Refais le calcul place par place, en commençant en haut à gauche.' }]);
        }
        case 'Ordre d\'un graphe, degré d\'un sommet':
          return /ordre de ce/.test(q.statement) ? [{ a: String(aretes.length), m: 'C\'est le nombre d\'arêtes. L\'ordre d\'un graphe se compte avec ses sommets.' }]
            : [{ a: String(sommets.length), m: 'C\'est l\'ordre du graphe, son nombre de sommets. Le degré compte les arêtes qui partent du sommet demandé.' }, { a: String(aretes.length), m: 'C\'est le nombre total d\'arêtes. Compte seulement celles qui touchent le sommet demandé.' }];
        case 'Degrés et nombre d\'arêtes': {
          const D = o.nombres((/degrés (.*?)\./.exec(q.statement) || ['', ''])[1]), s = D.reduce((x, y) => x + y, 0);
          return [{ a: String(s), m: 'C\'est la somme des degrés. Chaque arête a deux extrémités : combien de fois est-elle comptée dans cette somme ?' }, { a: String(D.length), m: 'C\'est l\'ordre du graphe. Le nombre d\'arêtes vient de la somme des degrés.' }];
        }
        case 'Matrice non inversible': {
          const m = /pmatrix\} m & (-?\d+) \\\\ (-?\d+) & (-?\d+)/.exec(q.statement); if (!m) return [];
          const [b, c, d] = m.slice(1).map(Number), v = b * c / d, w = (x) => (choix ? choix.find((s) => s.replace(/[$\s]/g, '') === `m=${x}`) : String(x));
          return net([[-v, 'Vérifie les signes : l\'équation à résoudre est $ad - bc = 0$, c\'est-à-dire $ad = bc$.'], [b * c, 'C\'est le produit $bc$. Il reste à diviser par le coefficient qui multiplie $m$ dans le déterminant.'], [b * c * d, 'Dans $dm = bc$, le nombre $d$ multiplie $m$ : on divise par $d$ pour isoler $m$.'], [b + c - d, 'Le déterminant utilise des produits : $ad - bc$, et non des sommes.'], [v + 1, 'Remplace $m$ par ce nombre et calcule $ad - bc$ : obtiens-tu $0$ ?']]
            .filter(([x]) => x !== v).map(([x, t]) => { const a = w(x); return a && { a, m: t }; }));
        }
        case 'Inverse d\'une matrice carrée d\'ordre 2': {
          if (choix) return [{ a: /./, m: 'Multiplie $A$ par cette matrice : obtiens-tu la matrice identité ? Reprends la formule, avec le déterminant $ad - bc$.' }];
          const [[a, b], [c, d]] = A, D = a * d - b * c, U = (l, k) => uplet(l.map((x) => rep(x, k)));
          return [D !== 1 && { a: U([d, -b, -c, a], 1), m: 'Tu as bien transformé la matrice $A$, mais il manque la division par le déterminant $ad - bc$.' }, { a: U([d, b, c, a], D), m: 'Les deux coefficients de l\'autre diagonale, $b$ et $c$, doivent changer de signe.' }, { a: U([a, -b, -c, d], D), m: 'Sur la diagonale, $a$ et $d$ doivent échanger leurs places.' }, { a: U([d, -b, -c, a], -D), m: 'Vérifie le signe du déterminant : c\'est $ad - bc$, dans cet ordre.' }, { a: U([d, -c, -b, a], D), m: 'Les coefficients $b$ et $c$ changent de signe, mais ils gardent leurs places.' }].filter(Boolean);
        }
        case 'Chemins de longueur 2 dans un graphe': {
          const m = /du sommet \$(\d)\$ au sommet \$(\d)\$/.exec(q.statement); if (!m || !A) return [];
          const [i, j] = [m[1] - 1, m[2] - 1], N = fois(A, A), v = (x) => (choix ? `$${x}$` : String(x));
          return net([N[j][i] !== N[i][j] && { a: v(N[j][i]), m: 'As-tu échangé le départ et l\'arrivée ? Le départ donne la ligne, l\'arrivée donne la colonne.' }, A[i][j] !== N[i][j] && { a: v(A[i][j]), m: 'C\'est ce qu\'on lit dans $M$, pour une seule arête. Pour deux arêtes, il faut un coefficient de $M^2$.' }, choix && { a: /./, m: 'Cherche tous les sommets par lesquels on peut passer entre le départ et l\'arrivée, et compte-les.' }].filter((f) => f && (!choix || f.a instanceof RegExp || choix.includes(f.a))));
        }
        case 'Rendre un graphe connexe': return [{ a: String(sommets.filter((s) => !aretes.some((e) => e.includes(s))).length), m: 'C\'est le nombre de sommets isolés. Y a-t-il aussi des groupes de plusieurs sommets, séparés du reste ?' }, { a: String(aretes.length), m: 'C\'est le nombre d\'arêtes déjà tracées. On compte celles qu\'il faut ajouter pour réunir les groupes séparés.' }];
        case 'Rendre un graphe complet': { const n = sommets.length, x = n * (n - 1) / 2; return [{ a: String(x), m: 'C\'est le nombre total d\'arêtes du graphe complet. Certaines sont déjà tracées.' }, { a: String(n * (n - 1) - aretes.length), m: 'Tu as compté chaque arête du graphe complet deux fois : $AB$ et $BA$ sont la même arête.' }, { a: String(aretes.length), m: 'C\'est le nombre d\'arêtes déjà tracées. On demande celles qui manquent.' }]; }
        case 'Matrice d\'adjacence d\'un graphe': {
          const s = (/au sommet \$(\w)\$/.exec(q.statement) || [])[1]; if (!s) return []; const l = sommets.map((x) => (x !== s && aretes.some((e) => e.includes(x) && e.includes(s)) ? 1 : 0));
          return [{ a: uplet(l.map((x, i) => (sommets[i] === s ? 1 : x))), m: `Tu as écrit $1$ dans la colonne de $${s}$ : il faudrait une arête qui relie $${s}$ à lui-même.` }, { a: uplet(l.map((x) => 1 - x)), m: 'Les $0$ et les $1$ sont échangés : on écrit $1$ quand les deux sommets sont reliés.' }];
        }
        case 'Image d\'un point par une matrice': {
          const m = /M\((-?\d+) ; (-?\d+)\)/.exec(q.statement); if (!m) return []; const X = [[+m[1]], [+m[2]]];
          return [{ a: uplet(fois(transp(A), X).flat()), m: 'Tu as utilisé les colonnes de $A$. Chaque coordonnée de l\'image s\'obtient avec une **ligne** de $A$.' }, { a: uplet([A[0][0] * X[0][0] + 0, A[1][1] * X[1][0] + 0]), m: 'Tu n\'as utilisé que la diagonale de $A$. Chaque coordonnée de l\'image est une somme de deux produits.' }];
        }
        case 'Corriger l\'erreur : produit de deux matrices': {
          const m = /situé ligne \$(\d)\$, colonne \$(\d)\$/.exec(q.statement); if (!m || !B) return []; const [i, j] = [m[1] - 1, m[2] - 1];
          return [{ a: String(A[i][j] * B[i][j]), m: 'C\'est le produit des deux coefficients placés au même endroit. Il faut toute une ligne de $A$ et toute une colonne de $B$.' }, { a: String(fois(B, A)[i][j]), m: 'C\'est un coefficient de $BA$. Pour $AB$, prends la ligne dans $A$ et la colonne dans $B$.' }, { a: String(fois(A, transp(B))[i][j]), m: 'Tu as pris une ligne de $B$ au lieu d\'une colonne.' }];
        }
        case 'Évolution d\'une chaîne de Markov': case 'Évolution d\'une chaîne de Markov à trois états': {
          const m = /\\pi_0 = \(([^()]*)\)/.exec(q.statement); if (!m || !A) return [];
          const p = m[1].replace(/\{,\}/g, '.').replace(/\$/g, '').split(' ; ').map((x) => Number(x.replace(',', '.'))), bon = fois([p], A)[0].map(arr), col = fois(A, p.map((x) => [x])).flat().map(arr);
          const E = [[col, 'Tu as utilisé les lignes de $P$. La matrice ligne $\\pi_0$ est à gauche : elle se multiplie par chaque **colonne** de $P$.'], [p.map(arr), 'C\'est la loi de départ $\\pi_0$. Il faut la multiplier par la matrice $P$.']];
          if (!choix) return E.filter(([v]) => !memes(v, bon)).map(([v, t]) => ({ a: uplet(v), m: t })).concat(p.length === 2 ? [{ a: uplet([bon[1], bon[0]]), m: 'Relis l\'ordre des états : la première composante correspond à l\'état $A$, donc à la première colonne de $P$.' }] : []);
          const val = (s) => (/\(([^()]*)\)/.exec(s) || ['', ''])[1].replace(/\{,\}/g, '.').split(' ; ').map((x) => arr(Number(x.replace(',', '.'))));
          return choix.map((s) => { const v = val(s); if (memes(v, bon)) return null; const e = E.find(([x]) => memes(x, v)); if (e) return { a: s, m: e[1] }; return { a: s, m: memes([...v].sort(), [...bon].sort()) ? 'Relis l\'ordre des états : la colonne de $A$ donne la première composante, celle de $B$ la deuxième, et ainsi de suite.' : 'Refais le calcul colonne par colonne : une composante est la somme des produits de $\\pi_0$ par une colonne de $P$.' }; }).filter(Boolean);
        }
        case 'Suite de matrices $U_{n+1} = AU_n + C$': {
          const K = M[1], U = M[2]; if (!U) return []; const add = (X, Y) => X.map((l, i) => [l[0] + Y[i][0] + 0]), U1 = add(fois(A, U), K);
          return [{ a: uplet(U1.flat()), m: 'C\'est $U_1$. Il reste une étape : recommence avec $U_1$ à la place de $U_0$.' }, { a: uplet(fois(A, fois(A, U)).flat().map((x) => x + 0)), m: 'Tu as oublié d\'ajouter $C$ : on l\'ajoute à chaque étape, donc deux fois ici.' }, { a: uplet(add(fois(A, fois(A, U)), K).flat()), m: 'La colonne $C$ s\'ajoute à chaque étape, pas seulement à la fin. Calcule d\'abord $U_1$ en entier.' }, { a: uplet(fois(A, U1).flat().map((x) => x + 0)), m: 'Le début est bon, mais $C$ s\'ajoute aussi à la dernière étape.' }];
        }
        case 'Compter des chaînes dans un graphe': {
          const m = /longueur \$(\d)\$ entre les sommets \$(\w)\$ et \$(\w)\$/.exec(q.statement); if (!m) return [];
          const Z = sommets.map((x) => sommets.map((y) => (x !== y && aretes.some((e) => e.includes(x) && e.includes(y)) ? 1 : 0))), i = sommets.indexOf(m[2]), j = sommets.indexOf(m[3]), Z2 = fois(Z, Z), simple = sommets.reduce((s, _, k) => s + sommets.reduce((t, _2, l) => t + (new Set([i, k, l, j]).size === 4 ? Z[i][k] * Z[k][l] * Z[l][j] : 0), 0), 0);
          return m[1] === '3' ? [{ a: String(simple), m: 'As-tu écarté les chaînes qui repassent par un même sommet ? L\'énoncé les autorise.' }, { a: String(Z2[i][j]), m: 'C\'est le nombre de chaînes de longueur $2$. Compte les arêtes : il en faut trois.' }] : [{ a: String(Z[i][j]), m: 'C\'est le nombre d\'arêtes qui relient directement les deux sommets. Une chaîne de longueur $2$ passe par un sommet intermédiaire.' }, { a: String(fois(Z2, Z)[i][j]), m: 'C\'est le nombre de chaînes de longueur $3$. La longueur compte les arêtes, pas les sommets.' }];
        }
        case 'Reconnaître une transformation du plan':
          if (!/pmatrix/.test(q.statement)) return [{ a: /pmatrix/, m: 'Applique cette matrice aux points $(1 ; 0)$ et $(0 ; 1)$ : obtient-on leurs images par la transformation de l\'énoncé ?' }];
          return [{ a: /homothétie/i, m: 'Une homothétie de centre $O$ multiplie les deux coordonnées par le **même** nombre. Calcule l\'image d\'un point avec cette matrice.' }, { a: /symétrie/i, m: 'Cette symétrie change le signe d\'une seule coordonnée et garde l\'autre. Compare avec l\'image du point $(1 ; 0)$ et celle de $(0 ; 1)$.' }, { a: /rotation/i, m: 'Pour une rotation d\'angle $\\theta$, la première colonne est formée de $\\cos\\theta$ puis de $\\sin\\theta$. Vérifie ces deux valeurs, signes compris.' }];
        case 'Image d\'un point par une rotation': {
          const m = /^\(([^;]+);([^;]+)\)$/.exec(String(q.answer).replace(/\s/g, '')); if (!m) return []; const opp = (x) => (x[0] === '-' ? x.slice(1) : `-${x}`), surX = /M\((-?\d+) ; 0\)/.test(q.statement);
          return [{ a: surX ? `(${m[1]};${opp(m[2])})` : `(${opp(m[1])};${m[2]})`, m: 'C\'est l\'image par la rotation d\'angle opposé. Vérifie le signe des sinus dans la matrice.' }, { a: `(${m[2]};${m[1]})`, m: 'Le cosinus et le sinus sont-ils à leur place ? La diagonale de la matrice contient les cosinus.' }];
        }
        case 'Probabilité d\'une trajectoire donnée': {
          const m = /trajectoire \$([AB\\to ]+)\$/.exec(q.statement); if (!m) return []; const t = m[1].match(/[AB]/g).map((x) => 'AB'.indexOf(x)), p = [0, 1, 2].map((k) => A[t[k]][t[k + 1]]), inv = [0, 1, 2].map((k) => A[t[k + 1]][t[k]]);
          return [{ a: rep(arr(p[0] + p[1] + p[2])), m: 'Tu as additionné les probabilités. Le long d\'une trajectoire, on les **multiplie**.' }, { a: rep(arr(inv[0] * inv[1] * inv[2])), m: 'As-tu lu la matrice dans le bon sens ? On part de la **ligne** et on arrive à la **colonne**.' }, { a: rep(arr(p[0] * p[1])), m: 'C\'est le produit des deux premières transitions. La trajectoire en compte trois.' }];
        }
        case 'Probabilité après deux transitions': {
          const m = /dans l'état \$([AB])\$\. .*dans l'état \$([AB])\$ après/.exec(q.statement); if (!m) return []; const i = 'AB'.indexOf(m[1]), j = 'AB'.indexOf(m[2]);
          return [{ a: rep(A[i][j]), m: 'C\'est la probabilité après **une** transition. Pour deux transitions, considère l\'état intermédiaire.' }, i !== j && { a: rep(arr(A[i][j] ** 2)), m: 'Tu as élevé un coefficient au carré. Un coefficient de $P^2$ est une somme de deux produits.' }, { a: [rep(arr(A[i][0] * A[0][j])), rep(arr(A[i][1] * A[1][j]))], m: 'Tu n\'as compté qu\'un trajet. L\'état intermédiaire peut être $A$ ou $B$ : on additionne les deux cas.' }, i !== j && { a: rep(arr(fois(A, A)[j][i])), m: 'As-tu échangé le départ et l\'arrivée ? Le départ donne la ligne, l\'arrivée donne la colonne.' }].filter(Boolean);
        }
        case 'Distribution invariante d\'une chaîne de Markov': {
          const a = Math.round(A[0][1] * 10), b = Math.round(A[1][0] * 10), F = (x, y) => `(${rep(x, x + y)};${rep(y, x + y)})`;
          if (choix) return [{ a: /./, m: 'Multiplie cette matrice ligne par $P$ : retrouves-tu la même matrice ligne ?' }];
          return [{ a: F(a, b), m: 'Multiplie cette matrice ligne par chaque **colonne** de $P$ : retrouves-tu la même matrice ligne ? L\'équation est $\\pi P = \\pi$.' }, { a: '(1/2;1/2)', m: 'Avec cette loi, multiplie par $P$ : tu ne retrouves pas la même loi.' }, { a: F(10 - a, 10 - b), m: 'Tu as utilisé les probabilités de rester sur place. À l\'équilibre, ce sont les passages de $A$ vers $B$ et de $B$ vers $A$ qui se compensent.' }];
        }
        case 'Distribution invariante d\'une chaîne de Markov à trois états':
          return choix ? [{ a: /./, m: 'Multiplie cette matrice ligne par la première colonne de $P$ : retrouves-tu sa première composante ?' }] : [{ a: '(1/3;1/3;1/3)', m: 'Les trois états ne sont pas forcément équiprobables. Résous $\\pi P = \\pi$, colonne par colonne.' }];
        case 'Appliquer deux transformations successives': {
          const m = /M\((-?\d+) ; (-?\d+)\) (.*?), puis on applique au point obtenu (.*?)\.\n/.exec(q.statement); if (!m) return [];
          const de = (t) => { const k = /rapport \$(-?\d+)\$/.exec(t); return k ? [[+k[1], 0], [0, +k[1]]] : /symétrie/.test(t) ? [[1, 0], [0, -1]] : /-\\dfrac/.test(t) ? [[0, 1], [-1, 0]] : [[0, -1], [1, 0]]; }, X = [[+m[1]], [+m[2]]], U = de(m[3]), V = de(m[4]), u = (Y) => uplet(Y.flat().map((x) => x + 0));
          return [{ a: u(fois(U, X)), m: 'C\'est l\'image par la première transformation seulement. Il reste à appliquer la seconde.' }, { a: u(fois(V, X)), m: 'C\'est l\'image de $M$ par la seconde transformation seule. On l\'applique au point obtenu, pas à $M$.' }].concat(memes(fois(U, V).map((l) => l.map((x) => x + 0)), fois(V, U).map((l) => l.map((x) => x + 0))) ? [] : [{ a: u(fois(U, fois(V, X))), m: 'Tu as appliqué les deux transformations dans l\'autre ordre. La première est celle qui touche $M$.' }]);
        }
        case 'Produit matriciel':
          return [{ a: '$\\begin{pmatrix} 2 & 0 \\\\ 3 & 12 \\end{pmatrix}$', m: 'Tu as multiplié les coefficients placés au même endroit. Il faut une ligne entière de $A$ et une colonne entière de $B$.' }, { a: /./, m: 'Pose la première ligne de $A$ à côté de la première colonne de $B$, multiplie deux à deux, puis additionne.' }];
        case 'Matrice de transition d\'un graphe probabiliste':
          return [{ a: '$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$', m: 'Avec cette matrice, on ne changerait jamais d\'état.' }, { a: '$\\begin{pmatrix} 0{,}7 & 0{,}4 \\\\ 0{,}3 & 0{,}6 \\end{pmatrix}$', m: 'Ici, les départs sont en colonnes. Dans une matrice de transition, chaque **ligne** correspond à un état de départ.' }, { a: /./, m: 'Vérifie l\'ordre des colonnes : la première correspond à l\'arrivée en $A$.' }];
        case 'Distribution invariante':
          return [{ a: /./, m: 'Multiplie cette matrice ligne par $P$ : retrouves-tu la même matrice ligne ?' }];
        case 'Puissance n-ième d\'une matrice à partir de M = P D P^-1':
          return [{ a: /^(M\^n = )?\\begin\{pmatrix\} 1 & 0/, m: 'C\'est $D^n$. Il reste à multiplier par $P$ à gauche et par $P^{-1}$ à droite.' }, { a: /./, m: 'Teste $n = 0$, puis $n = 1$ : on doit trouver la matrice identité, puis $PDP^{-1}$.' }];
        default:
          return /^Distribution invariante d'une chaîne/.test(q.title) ? [{ a: /./, m: 'Multiplie cette matrice ligne par $P$ : retrouves-tu la même matrice ligne ?' }] : [];
      } };
      return trie(reconnues(), q.answer);
    },

    familles_TX5() {
      return {
        1: [
          () => { // ligne d'abord, colonne ensuite
            const i = rnd(0, 2), j = rnd(0, 2, [i]), V = cherche(() => Array.from({ length: 9 }, () => rnd(-9, 11)), (l) => new Set(l).size === 9), A = S3.map((k) => V.slice(3 * k, 3 * k + 3));
            return exo({
              title: 'Lire un coefficient', skill: 'Repérer un coefficient par sa ligne et sa colonne',
              statement: `On note $a_{ij}$ les coefficients de la matrice $A = ${mat(A)}$.\n\nQuelle est la valeur de $a_{${i + 1}${j + 1}}$ ?`, answer: String(A[i][j]),
              hint1: 'Dans $a_{ij}$, que désigne le premier indice : la ligne ou la colonne ?', hint2: `On cherche le coefficient de la ligne $${i + 1}$, dans la colonne $${j + 1}$.`,
              solution: `Le premier indice est celui de la ligne, le second celui de la colonne.\n\nLa ligne $${i + 1}$ est $(${A[i].join(' ; ')})$. Son coefficient numéro $${j + 1}$ est $${A[i][j]}$.`,
              fautes: [{ a: String(A[j][i]), m: `Tu as lu la colonne $${i + 1}$ et la ligne $${j + 1}$. Le premier indice est celui de la ligne.` }, { a: `${i + 1}${j + 1}`, m: 'Ce sont les deux indices. On demande le nombre écrit à cette place dans la matrice.' }]
            });
          },
          () => { // formats
            const noms = ['A', 'B', 'C'], existe = (F, [x, y]) => F[x][1] === F[y][0], P = [[0, 1], [1, 0], [0, 2], [2, 0], [1, 2], [2, 1]];
            const F = cherche(() => S3.map(() => [rnd(1, 4), rnd(1, 4)]), (f) => f.every(([n, p]) => n !== p) && P.filter((p) => existe(f, p)).length === 1);
            const bon = P.find((p) => existe(F, p)), nomme = ([x, y]) => `$${noms[x]}${noms[y]}$`, mot = (p) => [nomme(p), `Le nombre de colonnes de $${noms[p[0]]}$ est $${F[p[0]][1]}$, le nombre de lignes de $${noms[p[1]]}$ est $${F[p[1]][0]}$. Pour multiplier, ils doivent être égaux.`];
            const autres = melange(P.filter((p) => p !== bon && p !== P.find((r) => r[0] === bon[1] && r[1] === bon[0])));
            return qcm({
              title: 'Produit possible ou impossible', skill: 'Utiliser les formats de deux matrices',
              statement: `Voici les formats de trois matrices (nombre de lignes $\\times$ nombre de colonnes) :\n\n${F.map(([n, p], k) => `- $${noms[k]}$ est de format $${n} \\times ${p}$ ;`).join('\n').replace(/ ;$/, '.')}\n\nLequel de ces produits existe ?`,
              bon: nomme(bon), faux: [mot([bon[1], bon[0]]), ...autres.map(mot)],
              hint1: 'Une ligne de la première matrice doit rencontrer une colonne de la seconde, sans coefficient en trop.', hint2: 'Compare le nombre de colonnes de la première matrice et le nombre de lignes de la seconde.',
              solution: `Un produit existe quand la première matrice a autant de colonnes que la seconde a de lignes.\n\n$${noms[bon[0]]}$ a $${F[bon[0]][1]}$ ${pl(F[bon[0]][1], 'colonne')} et $${noms[bon[1]]}$ a $${F[bon[1]][0]}$ ${pl(F[bon[1]][0], 'ligne')} : le produit ${nomme(bon)} existe. Son format est $${F[bon[0]][0]} \\times ${F[bon[1]][1]}$.`
            });
          },
          () => { // somme des poids sortants
            const [P, i, j] = cherche(() => [transitions(6), rnd(0, 2), rnd(0, 2)], ([p, x, y]) => { const e = S3.reduce((s, k) => s + (k === x ? 0 : p[k][y]), 0); return p[x][y] && p[x][y] < 10 && p[x][y] !== 5 && e > 0 && e < 10 && 10 - e !== p[x][y] && e !== p[x][y]; });
            const v = P[i][j], A = S3.filter((k) => k !== j && P[i][k]), e = S3.reduce((s, k) => s + (k === i ? 0 : P[k][j]), 0);
            return exo({
              title: 'Poids manquant sur un graphe probabiliste', skill: 'Utiliser la somme des probabilités issues d\'un état',
              statement: `Voici le graphe probabiliste d'une chaîne de Markov.${oriente(fleches(P, [i, j]), 'Graphe probabiliste à trois états A, B et C.')}Quelle est la valeur de $p$ ?`, answer: rep(v / 10),
              hint1: 'Quand on est dans un état, on va forcément quelque part : que vaut la somme des probabilités des flèches qui en partent ?', hint2: `La flèche marquée $p$ part de $${NOM[i]}$. Repère les autres flèches qui partent de $${NOM[i]}$.`,
              solution: `Les flèches qui partent de $${NOM[i]}$ ont pour somme $1$ :\n\n$$p = 1 - ${A.map((k) => d10(P[i][k])).join(' - ')} = ${d10(v)}$$`,
              fautes: [{ a: rep((10 - e) / 10), m: `Tu as utilisé les flèches qui **arrivent** en $${NOM[j]}$. La somme égale à $1$ est celle des flèches qui partent d'un même sommet.` }, { a: rep((10 - v) / 10), m: 'C\'est la somme des autres probabilités qui partent de ce sommet. Que faut-il lui ajouter pour obtenir $1$ ?' }]
            });
          },
          () => { // sens d'un coefficient
            const E = pick(ETATS), [a, b] = cherche(() => [rnd(...E.a), rnd(...E.b)], ([x, y]) => x !== y && x + y !== 10), P = [[10 - a, a], [b, 10 - b]], i = rnd(0, 1), j = rnd(0, 1), v = d10(P[i][j]);
            const ph = (x, y) => `${E.si[x]} ${E.un}, la probabilité ${E.que[y]} ${E.apres} est $${v}$.`;
            return qcm({
              title: 'Lire une matrice de transition', skill: 'Interpréter un coefficient d\'une matrice de transition',
              statement: `${E.t} L'évolution est décrite par la matrice de transition $P = ${mat(P.map((l) => l.map(d10)))}$.\n\nQue signifie le coefficient situé ligne $${i + 1}$, colonne $${j + 1}$ ?`,
              bon: ph(i, j), faux: melange([
                i === j ? [ph(1 - i, 1 - j), 'Tu as décrit l\'autre état. Le numéro de la ligne est celui de l\'état de départ.'] : [ph(j, i), 'Tu as lu le passage dans l\'autre sens. La ligne donne l\'état de départ, la colonne l\'état d\'arrivée.'],
                [ph(i, 1 - j), 'Vérifie le numéro de la colonne : il donne l\'état d\'arrivée.'],
                [`La probabilité ${E.que[j]} ${E.un} pris au hasard est $${v}$.`, 'Un coefficient de $P$ dépend de l\'état de départ : c\'est une probabilité conditionnelle, « sachant l\'état présent ».']
              ]),
              hint1: 'Où lit-on l\'état de départ : sur la ligne ou sur la colonne ?', hint2: `Ligne $${i + 1}$ : on part de l'état $${i + 1}$.`,
              solution: `La ligne donne l'état de départ, la colonne l'état d'arrivée. Ici, on part de l'état $${i + 1}$ et on arrive dans l'état $${j + 1}$.\n\n${ph(i, j)}`
            });
          }
        ],
        2: [
          () => { // graphe -> matrice
            const P = cherche(() => transitions(6), (p) => S3.some((i) => p[i][i]) && !memes(p, transp(p)) && S3.some((i) => S3.reduce((s, k) => s + p[k][i], 0) !== 10)), m = (X) => `$${mat(X.map((l) => l.map(d10)))}$`;
            const [x, y] = pick([[0, 1], [1, 2], [0, 2]]), ech = P.map((l, i) => (i === x ? P[y] : i === y ? P[x] : l)), sans = P.map((l, i) => l.map((v, k) => (k === i ? 0 : v)));
            return qcm({
              title: 'Du graphe probabiliste à la matrice', skill: 'Écrire la matrice de transition d\'un graphe probabiliste',
              statement: `Une chaîne de Markov est décrite par ce graphe probabiliste.${oriente(fleches(P), 'Graphe probabiliste à trois états A, B et C.')}Quelle est sa matrice de transition, les états étant rangés dans l'ordre $A$, $B$, $C$ ?`,
              bon: m(P), faux: melange([[m(transp(P)), 'Les départs sont en colonnes. Dans une matrice de transition, une **ligne** contient les probabilités des flèches qui partent d\'un même état.'],
                [m(ech), `Vérifie l'ordre des lignes : $A$, puis $B$, puis $C$. Compare la ligne de $${NOM[x]}$ avec les flèches qui partent de $${NOM[x]}$.`],
                [m(sans), 'Où sont les boucles ? Une boucle est la probabilité de rester dans le même état : elle se place sur la diagonale.']]),
              hint1: `Écris d'abord la ligne de $A$ : quelles flèches partent de $A$, et vers quels états ?`, hint2: 'Chaque ligne a pour somme $1$. Une flèche absente donne un $0$, une boucle se place sur la diagonale.',
              solution: `On lit les flèches qui partent de chaque état.\n\n${S3.map((i) => `- Ligne de $${NOM[i]}$ : $(${P[i].map(d10).join(' ; ')})$.`).join('\n')}\n\nLa matrice de transition est ${m(P)}. Chaque ligne a bien pour somme $1$.`
            });
          },
          () => { // quantités x prix, dans le bon ordre
            const [u, v] = prenoms(2), X = pick([[['places de cinéma', 7, 9], ['boissons', 2, 4], ['glaces', 3, 5]], [['tickets de bus', 2, 3], ['entrées de musée', 8, 12], ['cartes postales', 1, 2]], [['carnets', 3, 6], ['stylos', 1, 3], ['classeurs', 4, 7]], [['tee-shirts', 9, 15], ['mugs', 6, 8], ['badges', 1, 3]]]);
            const [Q, p, o] = cherche(() => [[0, 1].map(() => S3.map(() => rnd(1, 6))), X.map((x) => rnd(x[1], x[2])), pick([[1, 2, 0], [2, 0, 1], [1, 0, 2], [2, 1, 0]])], ([q2, r, w]) => { const t = (z) => q2.map((l) => l.reduce((s, n, k) => s + n * z[k], 0)), g = t(r); return new Set(r).size === 3 && g[0] !== g[1] && t(w.map((k) => r[k])).every((n, k) => n !== g[k]); });
            const R = Q.map((l) => l.reduce((s, n, k) => s + n * p[k], 0)), W = Q.map((l) => l.reduce((s, n, k) => s + n * p[o[k]], 0)), un = (x) => x.replace(/^(\S+)/, (w) => w.replace(/s$/, '')).replace(/ postales/, ' postale').replace(/^place de/, 'place de'), art = (x) => (/^(place|boisson|glace|entrée|carte)/.test(x) ? 'une' : 'un');
            return exo({
              title: 'Commande et produit de matrices', skill: 'Modéliser une situation par un produit de matrices',
              statement: `La matrice $Q = ${mat(Q)}$ donne les achats ${u.de} (ligne $1$) et ${v.de} (ligne $2$). Les colonnes correspondent, dans l'ordre, aux ${X[0][0]}, aux ${X[1][0]} et aux ${X[2][0]}.\n\nLes prix sont les suivants : ${o.map((k) => `$${p[k]}$ € pour ${art(un(X[k][0]))} ${un(X[k][0])}`).join(', ').replace(/, ([^,]*)$/, ' et $1')}.\n\nOn calcule le produit de $Q$ par la matrice colonne des prix. Quel est le résultat ?\n\n*Écrire les deux coefficients de haut en bas, par exemple (12 ; 7).*`, answer: uplet(R),
              hint1: 'Dans quel ordre faut-il ranger les prix pour que chaque quantité rencontre le bon prix ?', hint2: `La matrice colonne des prix est $${mat(p.map((x) => [x]))}$.`,
              solution: `Les prix sont rangés dans le même ordre que les colonnes de $Q$ :\n\n$$${mat(Q)}${mat(p.map((x) => [x]))} = ${mat(R.map((x) => [x]))}$$\n\n- Ligne $1$ : $${Q[0].map((n, k) => `${n} \\times ${p[k]}`).join(' + ')} = ${R[0]}$.\n- Ligne $2$ : $${Q[1].map((n, k) => `${n} \\times ${p[k]}`).join(' + ')} = ${R[1]}$.\n\n${u.nom} dépense $${R[0]}$ € et ${v.nom} $${R[1]}$ €.`,
              fautes: [{ a: uplet(W), m: 'Tu as gardé les prix dans l\'ordre de la phrase. Range-les dans l\'ordre des colonnes de $Q$.' }, { a: uplet([R[1], R[0]]), m: 'Relis l\'ordre des personnes : la première ligne de $Q$ donne le coefficient du haut.' }, { a: String(R[0] + R[1]), m: 'Tu as additionné les deux dépenses. Le produit garde une ligne par personne.' }]
            });
          },
          () => { // système à mettre en ordre
            const [a, b, c, d, e, f] = cherche(() => [rnd(2, 7), rnd(-6, 6, [0]), rnd(-6, 6, [0]), rnd(2, 7), rnd(-9, 9, [0]), rnd(-9, 9, [0])], ([p, q, r, s]) => p * s - q * r !== 0 && r !== s && q !== r);
            const t = (k, x) => (k === 1 ? x : k === -1 ? `-${x}` : `${k}${x}`), p2 = (k, x) => (k < 0 ? `- ${t(-k, x)}` : `+ ${t(k, x)}`);
            const eq = (A, B) => `$${mat(A)}${mat([['x'], ['y']])} = ${mat(B.map((x) => [x]))}$`;
            return qcm({
              title: 'Écrire un système sous forme matricielle', skill: 'Traduire un système linéaire par une égalité $AX = B$'.replace(/\$/g, ''),
              statement: `On veut écrire ce système à l'aide de matrices :\n\n$$\\begin{cases} ${t(a, 'x')} = ${e} ${p2(-b, 'y')} \\\\ ${t(d, 'y')} ${p2(c, 'x')} = ${f} \\end{cases}$$\n\nQuelle égalité convient ?`,
              bon: eq([[a, b], [c, d]], [e, f]), faux: melange([[eq([[a, -b], [c, d]], [e, f]), 'Dans la première équation, le terme en $y$ change de membre : que devient son signe ?'],
                [eq([[a, b], [d, c]], [e, f]), 'Dans la seconde équation, le terme en $y$ est écrit en premier. La première colonne de la matrice contient les coefficients de $x$.'],
                [eq([[a, c], [b, d]], [e, f]), 'Les lignes et les colonnes sont échangées. Chaque **ligne** de la matrice correspond à une équation.']]),
              hint1: 'Écris d\'abord chaque équation avec $x$, puis $y$, dans le premier membre.', hint2: 'Une ligne par équation ; dans chaque ligne, le coefficient de $x$, puis celui de $y$.',
              solution: `On range chaque équation : $x$, puis $y$, puis la constante dans le second membre.\n\n$$\\begin{cases} ${t(a, 'x')} ${p2(b, 'y')} = ${e} \\\\ ${t(c, 'x')} ${p2(d, 'y')} = ${f} \\end{cases}$$\n\nChaque ligne de la matrice contient les coefficients d'une équation : ${eq([[a, b], [c, d]], [e, f])}.`
            });
          }
        ],
        3: [
          () => { // affirmations sur deux matrices données
            const [A, B, K] = cherche(() => {
              const x = pick([1, 1, 0]), X = [[rnd(1, 4), x ? rnd(-3, 3) : 0], [x ? rnd(-3, 3) : 0, rnd(1, 4)]], al = pick([1, 2, -1]), be = rnd(-2, 3), Y = pick([0, 1]) ? X.map((l, i) => l.map((v, j) => al * v + (i === j ? be : 0) + 0)) : [[rnd(-3, 4), rnd(-3, 4)], [rnd(-3, 4), rnd(-3, 4)]];
              return [X, Y, [pick([0, 1]), pick([0, 1])]];
            }, ([X, Y]) => !memes(X, Y) && Y.flat().filter(Boolean).length >= 2 && Y.flat().every((v) => Math.abs(v) < 9) && (X[0][1] || X[1][0] || X[0][0] !== X[1][1]));
            const AB = fois(A, B), BA = fois(B, A), det = (X) => X[0][0] * X[1][1] - X[0][1] * X[1][0], ca = A.map((l) => l.map((v) => v * v)), A2 = fois(A, A), [i, j] = K, z = (X) => X.map((l) => l.map((v) => v + 0));
            const vrai = AB[i][j] + 0;
            const dt = (N, X) => [`$${N}$ est inversible.`, det(X) !== 0, `$\\det(${N}) = ${par(X[0][0])} \\times ${par(X[1][1])} - ${par(X[0][1])} \\times ${par(X[1][0])} = ${det(X) + 0}$.`], S = A.map((l, x) => l.map((v, y) => v + B[x][y]));
            const L4 = cherche(() => { const dit = pick([vrai, vrai, A[i][j] * B[i][j] + 0, BA[i][j] + 0, vrai + pick([-2, 2])]); return melange([
              ['$AB = BA$.', memes(z(AB), z(BA)), `$AB = ${mat(z(AB))}$ et $BA = ${mat(z(BA))}$.`],
              [`Le coefficient ligne $${i + 1}$, colonne $${j + 1}$ de $AB$ est $${dit}$.`, dit === vrai, `Ligne $${i + 1}$ de $A$ : $(${A[i].join(' ; ')})$. Colonne $${j + 1}$ de $B$ : $(${B[0][j]} ; ${B[1][j]})$. Le produit donne $${vrai}$.`],
              pick([dt('A', A), dt('B', B), dt('A + B', S)]),
              [`$A^2 = ${mat(ca)}$.`, memes(z(A2), ca), `Le calcul ligne par colonne donne $A^2 = ${mat(z(A2))}$.`]
            ]); }, (l) => l.some((x) => x[1]) && l.some((x) => !x[1]));
            return multi({
              titre: 'Deux matrices à examiner', competence: 'Appliquer les règles du calcul matriciel', sujet: `On donne $A = ${mat(A)}$ et $B = ${mat(B)}$.`,
              propositions: L4.map(([t, v, p]) => ({ t, v, p })), indice: 'Un produit se calcule ligne par colonne. Une matrice d\'ordre $2$ est inversible quand son déterminant n\'est pas nul.', indice2: 'Pose les calculs : deux matrices particulières peuvent donner le même produit dans les deux ordres.'
            });
          },
          () => { // décoder
            const [w, K] = cherche(() => [pick(mots2), [[rnd(1, 6), rnd(1, 6)], [rnd(1, 6), rnd(1, 6)]]], ([, k]) => { const D = k[0][0] * k[1][1] - k[0][1] * k[1][0]; return D && Math.abs(D) < 4 && D !== 1 && k[0][1] !== k[1][0]; });
            const [x, y] = [...w].map((l) => l.charCodeAt(0) - 64), U = fois(K, [[x], [y]]).flat(), [[a, b], [c, d]] = K, D = a * d - b * c, N = [d * U[0] - b * U[1], a * U[1] - c * U[0]];
            return exo({
              title: 'Décoder avec une matrice inverse', skill: 'Résoudre un système avec une matrice inverse',
              statement: `Pour coder un mot de deux lettres, on remplace chaque lettre par son rang dans l'alphabet : $A$ devient $1$, $B$ devient $2$, etc. Le mot donne ainsi une colonne $X = ${mat([['x'], ['y']])}$. Le message envoyé est $KX$, avec $K = ${mat(K)}$.\n\nOn reçoit le message $${mat(U.map((v) => [v]))}$. Quel est le couple $(x ; y)$ ?${COUPLE}`, answer: uplet([x, y]),
              hint1: 'On connaît $K$ et $KX$. Par quelle matrice faut-il multiplier $KX$, et de quel côté, pour retrouver $X$ ?', hint2: `$\\det(K) = ${D}$, donc $K^{-1} = ${fr(1, D)}${mat([[d, -b], [-c, a]])}$.`,
              solution: `$\\det(K) = ${a} \\times ${d} - ${b} \\times ${c} = ${D} \\neq 0$ : $K$ est inversible, et $X$ s'obtient en multipliant à gauche par $K^{-1}$.\n\n$$${mat([['x'], ['y']])} = ${fr(1, D)}${mat([[d, -b], [-c, a]])}${mat(U.map((v) => [v]))} = ${fr(1, D)}${mat(N.map((v) => [v]))} = ${mat([[x], [y]])}$$\n\nLe couple est $(${x} ; ${y})$ : le mot codé est « ${w} ».`,
              fautes: [{ a: uplet(N), m: 'Tu as oublié de diviser par le déterminant de $K$.' }, { a: uplet(fois(K, U.map((v) => [v])).flat()), m: 'Tu as codé le message une deuxième fois. Pour décoder, on multiplie par l\'inverse de $K$.' }, D !== -1 && { a: uplet([-x, -y]), m: 'Un rang dans l\'alphabet est positif : vérifie le signe du déterminant.' }, { a: uplet([y, x]), m: 'Vérifie l\'ordre : $x$ est le premier coefficient de la colonne $X$.' }].filter(Boolean)
            });
          },
          () => { // question inverse sur l'équilibre
            const [s, a] = cherche(() => [pick([20, 25, 30, 40, 60, 70, 75, 80]), rnd(4, 30)], ([x, y]) => { const b = x * y / (100 - x); return Number.isInteger(b) && b >= 2 && b <= 45 && b !== y; }), b = s * a / (100 - s);
            const [t, u, v] = pick([['Deux salles de sport, Atlas et Boréal, se partagent les sportifs d\'une ville.', 'd\'Atlas', 'de Boréal'], ['Deux opérateurs de téléphonie, Axo et Belto, se partagent les abonnés d\'un pays.', 'd\'Axo', 'de Belto'], ['Deux boulangeries, Aux Épis et Bon Pain, se partagent les clients d\'un quartier.', 'd\'Aux Épis', 'de Bon Pain']]), n = u.replace(/^d'/, ''), m = v.replace(/^de /, '');
            const inv = a * (100 - s) / s, w = rep(b);
            return exo({
              title: 'Retrouver une probabilité avec l\'état stable', skill: 'Utiliser la définition d\'une distribution invariante',
              statement: `${t} Chaque mois, $${a}\\,\\%$ des clients ${u} passent chez ${m}, et une part inconnue des clients ${v} passe chez ${n}. Les autres ne changent pas.\n\nLa répartition est stable : chaque mois, ${n} a $${s}\\,\\%$ de tous les clients, et ${m} $${100 - s}\\,\\%$.\n\nQuel pourcentage des clients ${v} passe chaque mois chez ${n} ?\n\n*Écrire seulement le nombre, sans le signe %.*`, answer: w,
              hint1: 'Si la répartition est stable, que peut-on dire du nombre de clients qui passent de l\'un à l\'autre, dans chaque sens ?', hint2: `Appelle $b$ la probabilité cherchée et écris la première coordonnée de $\\pi P = \\pi$, avec $\\pi = (${nb(s / 100)} \\quad ${nb((100 - s) / 100)})$.`,
              solution: `On note $b$ la probabilité cherchée. La matrice de transition est $P = ${mat([[nb((100 - a) / 100), nb(a / 100)], ['b', '1 - b']])}$ et $\\pi = (${nb(s / 100)} \\quad ${nb((100 - s) / 100)})$ est invariante.\n\nLa première coordonnée de $\\pi P = \\pi$ donne $${nb(s / 100)} \\times ${nb((100 - a) / 100)} + ${nb((100 - s) / 100)}b = ${nb(s / 100)}$, donc $${nb((100 - s) / 100)}b = ${nb(s * a / 10000)}$ et $b = ${nb(b / 100)}$.\n\nChaque mois, $${b}\\,\\%$ des clients ${v} passent chez ${n}. Il part ainsi autant de clients qu'il en arrive.`,
              fautes: trie([{ a: String(a), m: 'Les pourcentages seraient les mêmes si les deux entreprises avaient autant de clients. Ici, l\'une est plus grande que l\'autre.' }, { a: rep(100 - a), m: 'C\'est la part des clients qui restent dans la première entreprise.' }, { a: String(100 - b), m: 'C\'est la part des clients qui ne changent pas. On demande celle des clients qui partent.' }, ...(Number.isInteger(inv * 100) ? [{ a: rep(inv), m: 'Les deux parts de marché sont échangées. Compte les clients qui partent de chaque entreprise, sur un total de $100$.' }] : [])], w)
            });
          },
          () => { // courbe d'évolution
            const [a, b] = pick([[1, 4], [2, 3], [3, 2], [4, 1], [6, 9], [9, 6]]), l = b / (a + b), r = 1 - (a + b) / 10, dep = rnd(0, 1), v = (n) => l + (dep - l) * r ** n, N = rnd(4, 18, [10]) * 50;
            const [t, x, y] = pick([[`Une ville a $${N}$ vélos en libre-service, répartis entre le parc $A$ et le parc $B$.`, 'vélos', 'dans le parc'], [`Un zoo a $${N}$ oiseaux, qui passent librement de la volière $A$ à la volière $B$.`, 'oiseaux', 'dans la volière'], [`Un réseau a $${N}$ utilisateurs, connectés soit au serveur $A$, soit au serveur $B$.`, 'utilisateurs', 'sur le serveur']]);
            const k = rnd(0, 2), dex = x === 'vélos' ? 'de vélos' : `d'${x}`, px = (n) => 36 + 34 * n, py = (p) => 176 - 160 * p, P = Array.from({ length: 9 }, (_, n) => [px(n), py(v(n))]);
            const F = fig(`Proportion a indice n ${dex} en A, pour n de 0 à 8. Axe vertical gradué de 0 à 1, de 0,1 en 0,1. Points : ${P.map((_, n) => `n = ${n}, ${txt(Math.round(v(n) * 100) / 100)}`).join(' ; ')}. Les points se rapprochent de la hauteur ${txt(l)}.`,
              Array.from({ length: 11 }, (_, i) => L(px(0), py(i / 10), px(8) + 8, py(i / 10), { c: C.gris, w: i ? 0.5 : 2 }) + (i % 2 ? '' : T(px(0) - 8, py(i / 10) + 5, i === 10 ? '1' : txt(i / 10), { a: 'end', t: 12 }))).join('') + L(px(0), py(0), px(0), py(1) - 8)
              + Array.from({ length: 9 }, (_, n) => T(px(n), py(0) + 18, n, { t: 12 })).join('') + ligne(P, { c: C.bleu, w: 1.4, d: '3 4' }) + P.map((p) => cercle(p[0], p[1], 4, { fond: C.bleu, f: 1, c: C.bleu, w: 1 })).join('') + T(px(8), py(0) + 34, 'semaine n', { a: 'end', t: 12 }));
            const p1 = Math.round(10 * v(1)) / 10, dA = dep ? 'A' : 'B', com = { title: 'Lire une évolution vers l\'état stable', skill: 'Lire une distribution et une limite sur un graphique' }, base = `${t} Leur répartition est décrite par une chaîne de Markov. Au départ, tous sont ${y} $${dA}$. Le graphique donne la proportion $a_n$ ${dex} ${y} $A$ après $n$ semaines.${F}`;
            if (k === 2) return exo({ ...com, statement: `${base}Un des ${x} est ${y} $${dA}$. Quelle est la probabilité qu'il soit ${y} $A$ la semaine suivante ?`, answer: rep(p1),
              hint1: 'Au départ, tous sont au même endroit. Que représente alors la proportion après une semaine ?', hint2: 'Lis la hauteur du point d\'abscisse $1$.',
              solution: `Au départ, tous les ${x} sont ${y} $${dA}$. Après une semaine, la proportion de ceux qui sont ${y} $A$ est donc la probabilité de passer de $${dA}$ à $A$ en une transition.\n\nOn lit $a_1 = ${nb(p1)}$ : la probabilité cherchée est $${nb(p1)}$.`,
              fautes: trie([{ a: rep(l), m: 'C\'est la proportion à long terme. On demande ce qui se passe en une seule semaine.' }, { a: rep((10 - 10 * p1) / 10), m: `C'est la probabilité d'être ${y} $B$ la semaine suivante.` }, { a: rep(dep), m: 'C\'est la proportion au départ. Regarde ce qu\'elle devient une semaine après.' }], rep(p1)) });
            const val = Math.round(N * (k ? 1 - l : l)), Z = k ? 'B' : 'A';
            return exo({ ...com, statement: `${base}À long terme, combien ${dex} le modèle prévoit-il ${y} $${Z}$ ?`, answer: String(val),
              hint1: 'De quelle graduation les points se rapprochent-ils ?', hint2: `La proportion ${y} $A$ se stabilise à $${nb(l)}$.`,
              solution: `Les points se rapprochent de la hauteur $${nb(l)}$ : à long terme, la proportion ${y} $A$ est $${nb(l)}$${k ? `, donc celle ${y} $B$ est $1 - ${nb(l)} = ${nb(Math.round(10 * (1 - l)) / 10)}$` : ''}.\n\n$${nb(k ? Math.round(10 * (1 - l)) / 10 : l)} \\times ${N} = ${val}$ : le modèle prévoit $${val}$ ${x} ${y} $${Z}$.`,
              fautes: trie([{ a: String(N - val), m: `C'est le nombre prévu ${y} $${k ? 'A' : 'B'}$. Relis ce que représente $a_n$.` }, { a: [rep(l), rep(Math.round(10 - 10 * l) / 10)], m: `C'est une proportion. On demande un nombre ${dex}.` }, { a: String(Math.round(N * p1)), m: 'Tu as utilisé la proportion après une semaine. À long terme, on regarde la valeur dont les points se rapprochent.' }], val) });
          },
          () => ordre({
            titre: 'Démonstration à remettre dans l\'ordre', competence: 'Rédiger une démonstration avec des matrices', redaction: true,
            ...pick([
              { sujet: 'Soit $A$ une matrice carrée inversible et $B$ une matrice colonne. On veut démontrer que l\'équation $AX = B$ a une seule solution, $A^{-1}B$.', etapes: ['Soit $X$ une solution : $AX = B$.', 'On multiplie les deux membres à gauche par $A^{-1}$ : $A^{-1}(AX) = A^{-1}B$.', 'Le premier membre s\'écrit $(A^{-1}A)X = IX = X$.', 'Donc $X = A^{-1}B$ : il y a au plus une solution.', 'Réciproquement, cette colonne convient, car $A(A^{-1}B) = (AA^{-1})B = B$.'], retenir: 'On trouve d\'abord la seule solution possible, puis on vérifie qu\'elle convient.', indice: 'Pour trouver la seule solution possible, de quelle égalité faut-il partir ?' },
              { sujet: 'Une suite de matrices colonnes vérifie $U_{n+1} = AU_n + B$ pour tout entier naturel $n$, et $C$ est une colonne telle que $C = AC + B$. On veut exprimer $U_n$ en fonction de $n$.', etapes: ['On pose $V_n = U_n - C$ pour tout $n$.', 'On calcule $V_{n+1} = U_{n+1} - C = (AU_n + B) - (AC + B)$.', 'Les deux $B$ se simplifient : $V_{n+1} = A(U_n - C) = AV_n$.', 'Par récurrence, $V_n = A^nV_0$ pour tout $n$.', 'On revient à la suite de départ : $U_n = A^n(U_0 - C) + C$.'], retenir: 'Soustraire $C$ fait disparaître la constante $B$.', indice: 'Quelle suite auxiliaire faut-il définir ?' },
              { sujet: '$M$ est la matrice d\'adjacence d\'un graphe. On suppose que, pour un entier $n \\geqslant 1$, les coefficients de $M^n$ comptent les chemins de longueur $n$. On veut démontrer la propriété au rang $n + 1$.', etapes: ['On fixe deux sommets $i$ et $j$, et on considère un chemin de longueur $n + 1$ de $i$ à $j$.', 'On le coupe avant sa dernière arête : un chemin de longueur $n$ de $i$ à un sommet $k$, puis une arête de $k$ à $j$.', 'Pour ce sommet $k$ fixé, on multiplie le nombre de ces chemins, connu par hypothèse, par le nombre de ces arêtes.', 'On additionne les produits obtenus pour tous les sommets $k$.', 'Cette somme est le coefficient $(i, j)$ de $M^n \\times M$, c\'est-à-dire de $M^{n+1}$.'], retenir: 'Le produit de matrices additionne les cas selon l\'avant-dernier sommet.', indice: 'De quel objet faut-il parler avant de le couper en deux ?' },
              { sujet: 'Une chaîne de Markov a pour matrice de transition $P$. On veut démontrer que sa distribution après $n$ transitions est $\\pi_n = \\pi_0P^n$.', etapes: ['On applique la formule des probabilités totales, en distinguant les états possibles au rang $n$.', 'On obtient, sous forme de matrices, l\'égalité $\\pi_{n+1} = \\pi_nP$, vraie pour tout $n$.', 'On démontre alors la formule par récurrence. Pour $n = 0$ : $\\pi_0P^0 = \\pi_0I = \\pi_0$.', 'On suppose que $\\pi_n = \\pi_0P^n$ pour un entier $n$. Avec l\'égalité précédente, $\\pi_{n+1} = \\pi_0P^n \\times P = \\pi_0P^{n+1}$.', 'La formule est donc vraie pour tout entier naturel $n$.'], retenir: 'Une transition multiplie la distribution par $P$, à droite.', indice: 'Avant la récurrence, quelle égalité relie deux rangs qui se suivent ?' }
            ])
          })
        ],
        4: [
          () => { // boucle while
            const [a, b, dep, s, n, V] = cherche(() => {
              const x = rnd(1, 5), y = rnd(1, 5), p = rnd(0, 1), l = y / (x + y), e = pick([0.01, 0.02, 0.03, 0.04, 0.05]), t = Math.round((l + (p ? e : -e)) * 100) / 100, W = [p]; let c = p, k = 0;
              while ((p ? c > t : c < t) && k < 30) { c = (10 - x) / 10 * c + y / 10 * (1 - c); W.push(c); k++; }
              return [x, y, p, t, k, W];
            }, ([x, y, p, t, k, W]) => x + y >= 2 && x + y <= 7 && x !== y && Number.isInteger(Math.round(1e6 * y / (x + y)) / 1e4) && k >= 3 && k <= 9 && t > 0 && t < 1 && W.every((c) => Math.abs(c - t) > 5e-4) && (p ? t > y / (x + y) : t < y / (x + y)));
            const l = b / (a + b), r = 1 - (a + b) / 10, sg = dep ? '>' : '<', py = (x) => String(x), ro = (x) => { const v = Math.round(x * 1e5) / 1e5; return `${Math.abs(x - v) < 1e-9 ? '=' : '\\approx'} ${nb(v)}`; }, k0 = Math.round((dep - l) * 100) / 100;
            return exo({
              title: 'Programme Python et état stable', skill: 'Étudier la vitesse de convergence vers l\'état stable',
              statement: `Une chaîne de Markov à deux états $A$ et $B$ a pour matrice de transition $P = ${mat([[10 - a, a], [b, 10 - b]].map((u) => u.map(d10)))}$. Au départ, le système est dans l'état $${dep ? 'A' : 'B'}$. Dans ce programme, \`x\` est la probabilité d'être dans l'état $A$.${programme([`x = ${dep}`, 'n = 0', `while x ${sg} ${py(s)}:`, `    x = ${py((10 - a) / 10)}*x + ${py(b / 10)}*(1 - x)`, '    n = n + 1', 'print(n)'], 'python')}Quel nombre s'affiche ?`, answer: String(n),
              hint1: 'De quelle valeur la probabilité d\'être en $A$ se rapproche-t-elle ? À chaque tour, par combien l\'écart est-il multiplié ?', hint2: `L'état stable donne $${nb(l)}$ pour l'état $A$, et l'écart est multiplié par $${nb(Math.round(r * 10) / 10)}$ à chaque tour.`,
              solution: `Après $n$ tours, \`x\` contient $x_n$, avec $x_{n+1} = ${d10(10 - a)}x_n + ${d10(b)}(1 - x_n) = ${nb(Math.round(r * 10) / 10)}x_n + ${d10(b)}$.\n\nL'état stable vérifie $x = ${nb(Math.round(r * 10) / 10)}x + ${d10(b)}$, donc $x = ${nb(l)}$. L'écart est multiplié par $${nb(Math.round(r * 10) / 10)}$ à chaque tour :\n\n$$x_n = ${nb(l)} ${k0 < 0 ? '-' : '+'} ${nb(Math.abs(k0))} \\times ${nb(Math.round(r * 10) / 10)}^n$$\n\nLa boucle continue tant que $x_n ${sg} ${nb(s)}$. On calcule $x_{${n - 1}} ${ro(V[n - 1])}$, puis $x_{${n}} ${ro(V[n])}$ : la boucle s'arrête après $${n}$ tours. Le programme affiche $${n}$.`,
              fautes: [{ a: [String(n - 1), String(n + 1)], m: 'Fais la liste des valeurs de `x` en notant `n` à côté : la condition est testée avant chaque tour, et `n` augmente après le calcul de `x`.' }, { a: [rep(s), rep(l)], m: 'C\'est une valeur de `x`. Le programme affiche `n`, le nombre de tours de boucle.' }]
            });
          },
          () => { // commutant
            const [a, b, c, d, al, be] = cherche(() => [rnd(-4, 5), rnd(-4, 5, [0]), rnd(-4, 5, [0]), rnd(-4, 5), pick([2, 3, -1, -2]), rnd(-5, 6, [0])], ([p, q, r, s, x, y]) => p !== s && q !== r && Math.abs(p - s) > 1 && [x * p + y, x * q, x * r, x * s + y].every((v) => Math.abs(v) < 16) && x * s + y !== s && x * s + y !== 0 && x * s + y !== -s && x * s + y !== -x * p - y && x * p + y !== s);
            const e = al * a + be, f = al * b, g = al * c, m = al * d + be;
            return exo({
              title: 'Deux matrices qui commutent', skill: 'Traduire une égalité de matrices par des équations',
              statement: `On donne $A = ${mat([[a, b], [c, d]])}$ et $B = ${mat([[e, f], [g, 'm']])}$, où $m$ est un réel.\n\nPour quelle valeur de $m$ a-t-on $AB = BA$ ?`, answer: String(m),
              hint1: 'Deux matrices sont égales quand leurs coefficients de même place sont égaux. Quels coefficients de $AB$ et de $BA$ contiennent $m$ ?', hint2: `Compare les coefficients ligne $1$, colonne $2$. Pour $AB$, c'est $${par(a)} \\times ${par(f)} ${plus(b).replace(/ 1$/, ' ')}m$.`,
              solution: `On compare les coefficients ligne $1$, colonne $2$.\n\n- Dans $AB$ : $${par(a)} \\times ${par(f)} ${plus(b).replace(/ 1$/, ' ')}m = ${a * f + 0} ${plus(b).replace(/ 1$/, ' ')}m$.\n- Dans $BA$ : $${par(e)} \\times ${par(b)} + ${par(f)} \\times ${par(d)} = ${e * b + f * d + 0}$.\n\nOn résout $${a * f + 0} ${plus(b).replace(/ 1$/, ' ')}m = ${e * b + f * d + 0}$ : on trouve $m = ${Math.abs(b) === 1 ? '' : `\\dfrac{${e * b + f * d - a * f + 0}}{${b}} = `}${m}$.\n\nAvec $m = ${m}$, les deux produits valent $${mat([[a * e + b * g + 0, a * f + b * m + 0], [c * e + d * g + 0, c * f + d * m + 0]])}$ : les quatre coefficients sont bien égaux.`,
              fautes: [{ a: String(e), m: 'As-tu supposé que les deux coefficients de la diagonale de $B$ sont égaux ? Calcule plutôt un coefficient de $AB$ et le même de $BA$.' }, { a: String(d), m: 'Tu as recopié le coefficient de $A$ placé au même endroit. $A$ et $B$ peuvent commuter sans être égales.' }, { a: String(-m), m: 'Remplace $m$ par ta valeur et calcule le coefficient ligne $1$, colonne $2$ de $AB$, puis celui de $BA$ : sont-ils égaux ?' }]
            });
          },
          () => { // navigation au hasard entre trois pages
            const pi = (Q) => { const s = Q.map((l) => l[0] + l[1] + l[2]), t = (i) => { const [j, k] = S3.filter((x) => x !== i); return (Q[j][i] * Q[k][i] + Q[j][i] * Q[k][j] + Q[k][i] * Q[j][k]) * s[i]; }; return S3.map(t); };
            const [Q, X] = cherche(() => [S3.map((i) => S3.map((j) => (i === j ? 0 : pick([0, 1, 1, 2, 3])))), rnd(0, 2)], ([M, x]) => {
              if (M.some((l) => !l.some(Boolean)) || !S3.some((j) => M.filter((l) => l[j]).length === 1)) return false; const w = pi(M), t = w[0] + w[1] + w[2]; if (w.some((v) => !v) || new Set(w).size < 2) return false;
              const g = w.reduce((u, v) => G.gcd(u, v)), e = M.reduce((u, l) => u + l[x], 0) / M.flat().reduce((u, v) => u + v, 0); return t / g <= 24 && Math.abs(w[x] / t - 1 / 3) > 1e-9 && Math.abs(w[x] / t - 0.5) > 1e-9 && Math.abs(e - w[x] / t) > 1e-9;
            });
            const w = pi(Q), t = w[0] + w[1] + w[2], s = Q.map((l) => l[0] + l[1] + l[2]), lien = (n) => (n === 1 ? 'un lien' : `${['', '', 'deux', 'trois'][n]} liens`), v = 'xyz';
            const J = S3.find((j) => Q.filter((l) => l[j]).length === 1), I = S3.find((i) => Q[i][J]), K = S3.find((k) => k !== I && k !== J), co = (n, d2) => (n === d2 ? '' : fr(n, d2)), entre = Q.reduce((u, l) => u + l[X], 0), tot = s[0] + s[1] + s[2];
            const kj = w[J] / w[I], frI = (z) => co(w[z], w[I]);
            const eqK = S3.filter((i) => Q[i][K]).map((i) => `${co(Q[i][K], s[i])}${v[i]}`).join(' + ');
            return exo({
              title: 'Marche au hasard entre trois pages web', skill: 'Modéliser une situation par une chaîne de Markov à trois états',
              statement: `Un petit site a trois pages, $A$, $B$ et $C$. Le graphe donne le nombre de liens d'une page vers une autre.${oriente(S3.flatMap((i) => S3.filter((j) => Q[i][j]).map((j) => [i, j, String(Q[i][j])])), 'Graphe orienté à trois sommets A, B et C ; chaque flèche porte un nombre de liens.')}Un robot visite le site : sur chaque page, il choisit un lien au hasard, tous les liens de la page ayant la même probabilité.\n\nDans la distribution invariante, quelle est la probabilité que le robot soit sur la page $${NOM[X]}$ ?\n\n*Écrire une fraction irréductible, par exemple 7/30.*`, answer: rep(w[X], t),
              hint1: 'Écris d\'abord la matrice de transition : sur une page, chaque lien a la même probabilité.', hint2: `Une seule page a des liens vers $${NOM[J]}$ : la colonne de $${NOM[J]}$ donne une relation très simple entre deux des inconnues.`,
              solution: `La matrice de transition est :\n\n$$P = ${mat(Q.map((l, i) => l.map((n) => (n ? fr(n, s[i]).replace('dfrac', 'frac') : 0))))}$$\n\nOn cherche $\\pi = (x \\quad y \\quad z)$ telle que $\\pi P = \\pi$ et $x + y + z = 1$.\n\n- Colonne de $${NOM[J]}$ : $${v[J]} = ${frI(J)}${v[I]}$.\n- Colonne de $${NOM[K]}$ : $${v[K]} = ${eqK}$${Q[J][K] ? `, donc $${v[K]} = ${frI(K)}${v[I]}$` : ''}.\n\nLa somme vaut $1$ : $${fr(t, w[I])}${v[I]} = 1$, donc $${v[I]} = ${fr(w[I], t)}$${`, puis $${v[J]} = ${fr(w[J], t)}$ et $${v[K]} = ${fr(w[K], t)}$`}.\n\nLa probabilité que le robot soit sur la page $${NOM[X]}$ est $${fr(w[X], t)}$.`,
              fautes: [{ a: rep(entre, tot), m: `Tu as compté la part des liens qui mènent à $${NOM[X]}$. Un lien compte davantage s'il part d'une page souvent visitée.` }, { a: rep(1, 3), m: 'Les trois pages ne reçoivent pas autant de visites. Résous $\\pi P = \\pi$.' }, ...S3.filter((i) => i !== X && w[i] !== w[X]).map((i) => ({ a: rep(w[i], t), m: `C'est la probabilité d'une autre page. On demande celle de $${NOM[X]}$.` }))].filter((f2, k, l) => kj && l.findIndex((h) => h.a === f2.a) === k)
            });
          },
          () => { // relation du second degré, ordre 3
            const [p, q] = cherche(() => [rnd(-7, 7, [0]), rnd(-9, 9, [0])], ([x, y]) => x * x + 4 * y >= 0 && Math.abs(x) > 1 && Math.abs(y) > 1 && !(x === 4 && y === -3) && !(x === 5 && y === -1) && Math.abs(x) !== Math.abs(y));
            const f = rnd(0, 2), k = (n) => (n === 1 ? '' : n === -1 ? '-' : n), rel = f === 0 ? `A^2 = ${k(p)}A ${plus(q)}I` : f === 1 ? `A^2 ${plus(-p).replace(/ 1$/, ' ')}A ${plus(-q)}I = 0` : `${k(p)}A = A^2 ${plus(-q)}I`;
            return exo({
              title: 'Inverse à partir d\'une relation', skill: 'Factoriser une relation entre matrices pour trouver un inverse',
              statement: `Une matrice carrée $A$ d'ordre $3$ vérifie la relation $${rel}$, où $I$ est la matrice identité d'ordre $3$${f === 1 ? ' et $0$ la matrice nulle' : ''}.\n\nCette relation prouve que $A$ est inversible, avec $A^{-1} = aA + bI$. Quel est le couple $(a ; b)$ ?${FRACS}`, answer: uplet([rep(1, q), rep(-p, q)]),
              hint1: 'Pour trouver l\'inverse, il faut arriver à une égalité de la forme $A \\times (\\ldots) = I$.', hint2: `Isole le terme en $I$, puis mets $A$ en facteur : $A(A ${plus(-p)}I) = ${q}I$.`,
              solution: `On isole le terme en $I$ : la relation s'écrit aussi $A^2 ${plus(-p).replace(/ 1$/, ' ')}A = ${q}I$.\n\nOn met $A$ en facteur, avec $A = AI$ : $A(A ${plus(-p)}I) = ${q}I$.\n\nOn divise par $${q}$ : $A \\times ${fr(1, q).startsWith('-') ? `\\left(${fr(1, q)}\\right)` : fr(1, q)}(A ${plus(-p)}I) = I$. Le produit dans l'autre ordre donne aussi $I$.\n\nDonc $A$ est inversible, avec $a = ${fr(1, q)}$ et $b = ${fr(-p, q)}$.`,
              fautes: [{ a: uplet([1, -p]), m: 'La factorisation est faite, mais le produit ne vaut pas encore $I$ : regarde le nombre placé devant $I$ dans l\'autre membre.' }, { a: uplet([rep(-1, q), rep(p, q)]), m: 'Vérifie les signes quand tu isoles le terme en $I$, puis développe $A(aA + bI)$ pour contrôler.' }, { a: uplet([rep(1, q), rep(p, q)]), m: 'Le terme en $A$ change de membre avant la factorisation : que devient son signe ?' }, { a: uplet([rep(-p, q), rep(1, q)]), m: 'Relis la forme demandée : $a$ est le coefficient de $A$, et $b$ celui de $I$.' }, { a: uplet([p, q]), m: 'Ce sont les coefficients de $A^2$, pas ceux de $A^{-1}$.' }]
            });
          }
        ]
      };
    }
  });
})();
