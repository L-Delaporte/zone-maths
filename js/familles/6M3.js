/** 6M3 (6e, volumes : cubes et pavés) : erreurs reconnues, ['fautes_' + id], et exercices propres au chapitre, ['familles_' + id]. Recalcul : scripts/tests/familles/6M3.js. */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, pl, liste, rep, exo, qcm, multi } = G.atelier;
  const { C, fig, polygone, ligne, rect, T } = G.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  const net = (x) => Math.round(x * 1e6) / 1e6;
  const somme = (l) => l.reduce((s, x) => s + x, 0);
  const COS = 0.866;

  /** Point (i, j, k) en perspective : i vers la droite, j vers la gauche, k vers le haut ; u = arête d'un cube */
  const P3 = (x, y, u) => (i, j, k) => [x + (i - j) * u * COS, y + (i + j) * u / 2 - k * u];
  const face = (P, c, f) => polygone(P, { fond: C.fond, f: 1, c: C.encre, w: 1.1 }) + polygone(P, { fond: c, f, c: C.encre, w: 1.1 });
  /** Assemblage : h[i][j] = hauteur de la pile, sans trou ; seules les faces découvertes sont dessinées */
  const cubes = (h, x, y, u, couleur = () => C.bleu) => {
    const p = P3(x, y, u), haut = (i, j) => (h[i] && h[i][j]) || 0, l = [];
    h.forEach((li, i) => li.forEach((n, j) => range(n).forEach((k) => l.push([i, j, k]))));
    return l.sort((a, b) => somme(a) - somme(b)).map(([i, j, k]) => {
      const c = couleur(i, j, k);
      return (haut(i, j) === k + 1 ? face([p(i, j, k + 1), p(i + 1, j, k + 1), p(i + 1, j + 1, k + 1), p(i, j + 1, k + 1)], c, 0.16) : '')
        + (haut(i + 1, j) <= k ? face([p(i + 1, j, k), p(i + 1, j + 1, k), p(i + 1, j + 1, k + 1), p(i + 1, j, k + 1)], c, 0.62) : '')
        + (haut(i, j + 1) <= k ? face([p(i, j + 1, k), p(i + 1, j + 1, k), p(i + 1, j + 1, k + 1), p(i, j + 1, k + 1)], c, 0.38) : '');
    }).join('');
  };
  const plein = (a, b, c) => range(a).map(() => Array(b).fill(c));
  /** Hauteurs qui diminuent vers l'avant : toutes les piles se voient */
  const tas = (nx, ny, hm) => { const h = []; range(nx).forEach((i) => { h.push([]); range(ny).forEach((j) => { const m = Math.min(hm, i ? h[i - 1][j] : hm, j ? h[i][j - 1] : hm); h[i].push(i + j ? rnd(0, m) : m); }); }); return h; };
  const total = (h) => somme(h.flat());
  /** Cubes dont on voit au moins une face */
  const visibles = (h) => { const H = (i, j) => (h[i] && h[i][j]) || 0; let n = 0; h.forEach((l, i) => l.forEach((m, j) => range(m).forEach((k) => { if (k === m - 1 || H(i + 1, j) <= k || H(i, j + 1) <= k) n++; }))); return n; };
  const auSol = (h) => h.flat().filter((x) => x > 0).length;
  const dites = (h) => `Hauteurs des piles, de l'arrière vers l'avant droit : ${h.map((l) => l.join(', ')).join(' ; ')}.`;
  const SANS_TROU = 'Il n\'y a aucun trou : sous chaque cube, la pile est remplie jusqu\'à la table.';
  const AJOUT = 'Tu as additionné les dimensions. Il faut compter des cubes : ceux d\'une couche, puis multiplier par le nombre de couches.';
  const COUCHE = 'C\'est le nombre de cubes d\'une seule couche. Combien y a-t-il de couches ?';
  const FACES = 'Tu as compté les petits carrés de toutes les faces. Un même cube peut en montrer deux ou trois, et les cubes de l\'intérieur n\'en montrent aucun.';
  const VUS = 'Tu as compté seulement les cubes que l\'on peut voir. Il y en a d\'autres, cachés derrière ou dessous.';
  const PILES = 'C\'est le nombre de piles. Certaines piles ont plusieurs cubes : regarde leur hauteur.';
  /** Cubes visibles d'un pavé posé sur la table, vu de face et de dessus */
  const vus = (a, b, c) => a * b * c - (a - 1) * (b - 1) * (c - 1);

  const OBJETS = [['d\'une gomme', 10], ['d\'une balle de ping-pong', 30], ['d\'un œuf de poule', 60], ['d\'un citron', 100], ['d\'une balle de tennis', 150], ['d\'une orange', 250], ['d\'un gros dictionnaire', 2000], ['d\'un ballon de football', 5000], ['d\'une boîte à chaussures', 9000], ['d\'un cartable', 20000], ['d\'une petite valise', 40000], ['d\'un four à micro-ondes', 50000],
    ['d\'un kiwi', 70], ['d\'un téléphone portable', 80], ['d\'une pomme', 200], ['d\'une canette de boisson', 330], ['d\'un roman de poche', 400], ['d\'une trousse d\'écolier', 800], ['d\'un melon', 1500], ['d\'un ballon de handball', 3000], ['d\'une grosse pastèque', 8000], ['d\'un seau de ménage', 10000], ['d\'une caisse de déménagement', 60000]];
  const image = (x) => (x < 4 ? 'plus petit qu\'un dé à jouer' : x < 1000 ? `à peu près ${Math.round(x / 4)} ${pl(Math.round(x / 4), 'dé')} à jouer` : `à peu près ${Math.round(x / 1000)} ${pl(Math.round(x / 1000), 'brique')} de lait`);

  /** Pavés différents formés de n cubes, sans tenir compte de l'ordre des dimensions */
  const paves = (n) => { const l = []; for (let a = 1; a * a * a <= n; a++) for (let b = a; a * b * b <= n; b++) if (n % (a * b) === 0) l.push([a, b, n / (a * b)]); return l; };
  const ordonnes = (n) => { let k = 0; for (let a = 1; a <= n; a++) for (let b = 1; a * b <= n; b++) if (n % (a * b) === 0) k++; return k; };

  /** Motifs : h(n) = hauteurs à l'étape n, N(n) = nombre de cubes, regle = ce qu'on observe */
  const MOTIFS = [
    { h: (n) => range(n).map((i) => range(n).map((j) => (i + j === 0 ? n : i * j === 0 ? 1 : 0))), N: (n) => 3 * n - 2, droit: 1, regle: 'on ajoute $3$ cubes à chaque étape : un en haut et un au bout de chaque branche', calcul: (n) => `1 + ${n - 1} \\times 3` },
    { h: (n) => range(n + 1).map((i) => (i < n ? [2, i ? 0 : 1] : [1, 0])), N: (n) => 2 * n + 2, droit: 1, regle: 'on ajoute une pile de $2$ cubes à chaque étape', calcul: (n) => `4 + ${n - 1} \\times 2` },
    { h: (n) => range(n).map((i) => [n - i, n - i]), N: (n) => n * (n + 1), regle: 'chaque étape est un escalier large de $2$ cubes, et sa plus haute marche a autant de cubes que le numéro de l\'étape', calcul: (n) => `${range(n).map((i) => i + 1).join(' + ')} = ${n * (n + 1) / 2}$ cubes par tranche, et $2 \\times ${n * (n + 1) / 2}` },
    { h: (n) => range(n).map((i) => range(n).map((j) => (i + j ? 1 : 2))), N: (n) => n * n + 1, regle: 'chaque étape est une couche carrée avec un cube posé dessus, et le côté du carré a autant de cubes que le numéro de l\'étape', calcul: (n) => `${n} \\times ${n} + 1` }
  ];

  Object.assign(G, {
    fautes_6M3(q, o) {
      if (q.fautes && q._v && q._v.f) return []; // les erreurs sont déjà décrites par l'exercice
      const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' '), titre = q.title.replace(/^Défi : /, '').replace(/’/g, '\'');
      const n = (re) => { const m = s.match(re); return m ? m.slice(1).map((x) => +x.replace(/\\,/g, '').replace('{,}', '.')) : []; };
      const cm = [...s.matchAll(/(\d+(?:\{,\}\d+)?)\\text\{ (?:cm|m|dm)\}(?!\^)/g)].map((m) => +m[1].replace('{,}', '.'));
      const h = [...q.statement.matchAll(/aria-label="[^"]*?Hauteurs des piles[^:"]*: ([\d, ;]+)/g)].map((m) => m[1].split(';').map((l) => l.split(',').map(Number)))[0];
      const base = (a, b, c) => (a * b === a + b + c ? [{ a: a * b, m: 'As-tu additionné les dimensions, ou compté une seule couche ? Compte une couche, puis multiplie par le nombre de couches.' }] : [{ a: a * b, m: COUCHE }, { a: a + b + c, m: AJOUT }]);
      const pave = (a, b, c) => (a ? [...base(a, b, c), { a: 2 * (a * b + b * c + a * c), m: FACES }, { a: vus(a, b, c), m: VUS }] : []);
      const LITRES = 'Tu as bien trouvé le volume en cm³. Il reste à le convertir en litres : un litre, c\'est $1\\,000$ cm³.';
      switch (titre) {
        case 'Compter des cubes unités': return pave(...n(/: (\d+) cubes dans la longueur, (\d+) dans la largeur et (\d+)/));
        case 'Compter des cubes': return pave(...n(/(\d+) cubes en longueur, (\d+) en largeur et (\d+)/));
        case 'Remplir un pavé avec des cubes': return pave(...cm);
        case 'Compter par couches': {
          const [c, k] = n(/contient (\d+) cubes et il y a (\d+) couches/);
          return [{ a: c + k, m: 'Tu as additionné les cubes d\'une couche et le nombre de couches. Chaque couche apporte tous ses cubes : c\'est une multiplication.' }];
        }
        case 'Un grand cube de petits cubes': case 'Volume d\'un grand cube': {
          const [c] = n(/(\d+) petits cubes (?:sur|le long de) chaque arête/);
          return [...base(c, c, c), ...(c === 6 ? [] : [{ a: 6 * c * c, m: FACES }]), { a: vus(c, c, c), m: VUS }];
        }
        case 'Le piège du cube':
          return [{ a: /9/, m: '$9$ est bien le nombre de petits cubes d\'une couche. Mais combien y a-t-il de couches ?' }, { a: /12|18/, m: 'Compte les petits cubes d\'une couche, puis multiplie par le nombre de couches.' }];
        case 'Contenances': case 'Contenances (décimaux)': {
          const m = s.match(/\$\$([\d\\,{}]+)\\text\{ (\w+)\} = \\dots\\text\{ (\w+)\}/), V = { L: 1000, dL: 100, cL: 10, mL: 1 };
          if (!m) return [];
          const x = +m[1].replace(/\\,/g, '').replace('{,}', '.'), f = V[m[2]] / V[m[3]], r = x * f;
          return [{ a: o.decimal(x), m: 'Tu as recopié le nombre de départ. Quand l\'unité change, le nombre change aussi.' },
            { a: o.decimal(net(x / f)), m: f > 1 ? 'Tu as divisé au lieu de multiplier. L\'unité d\'arrivée est plus petite : il en faut davantage.' : 'Tu as multiplié au lieu de diviser. L\'unité d\'arrivée est plus grande : il en faut moins.' },
            { a: [10, 100, 1000].flatMap((k) => (f > 1 ? [x * k] : [x / k])).filter((y) => Math.abs(y - r) > 1e-9).map((y) => o.decimal(net(y))), m: `Le sens est bon, mais pas le nombre de rangs. Combien de ${f > 1 ? m[3] : m[2]} y a-t-il dans un ${f > 1 ? m[2] : m[3]} ?` }];
        }
        case 'Comparer deux volumes': {
          const [a, b, c] = n(/pavé A : (\d+) cubes de long, (\d+) de large et (\d+)/), [d, e, f] = n(/pavé B : (\d+) cubes de long, (\d+) de large et (\d+)/);
          return [{ a: [a * b * c, d * e * f], m: 'C\'est le volume d\'un seul des deux pavés. On demande de combien un volume dépasse l\'autre.' }, { a: a * b * c + d * e * f, m: 'Tu as additionné les deux volumes. Une différence se trouve avec une soustraction.' }, { a: Math.abs(a * b - d * e) || [], m: 'Tu as comparé une couche de chaque pavé. Compte toutes les couches.' }].filter((x) => String(x.a) !== '');
        }
        case 'Volume d\'un assemblage de cubes': case 'Volume d\'un grand assemblage': case 'Volume d\'un assemblage':
          return h ? [...(visibles(h) === auSol(h) ? [{ a: auSol(h), m: 'As-tu compté les piles, ou seulement les cubes visibles ? Une pile de plusieurs cubes en cache quelques-uns.' }] : [{ a: visibles(h), m: VUS }, { a: auSol(h), m: PILES }]), { a: h.length * h[0].length * h[0][0], m: 'Tu as compté un pavé complet. Ici, les piles n\'ont pas toutes la même hauteur.' }] : [];
        case 'Comparer deux assemblages':
          return [{ a: /comparer/, m: 'On peut toujours comparer : les deux assemblages sont formés des mêmes petits cubes. Il faut les compter.' }, { a: /./, m: 'Le solide le plus haut, ou le plus étalé, n\'a pas toujours le plus grand volume. Compte les cubes, pile par pile.' }];
        case 'Choisir une unité adaptée': {
          const taille = 'Relis ce que l\'on mesure ici.';
          return [{ a: /^\\text\{cm\}$/, m: `Le centimètre mesure une longueur. ${taille}` }, { a: /cm\}\^2/, m: `Le centimètre carré mesure une aire, c'est-à-dire une surface. ${taille}` }, { a: /cm\}\^3/, m: `Le centimètre cube mesure un volume. ${taille}` },
            { a: /^\\text\{L\}$/, m: 'Le litre mesure une contenance, comme celle d\'une brique de lait. Est-ce adapté ici ?' }, { a: /mL/, m: 'Un millilitre, c\'est à peine une vingtaine de gouttes d\'eau. L\'objet est bien plus grand.' }];
        }
        case 'Pour aller plus loin : contenance d\'une boîte en litres': case 'Pour aller plus loin : contenance d\'un aquarium': case 'Pour aller plus loin : contenance d\'une boîte': {
          const [a, b, c] = cm, V = a * b * c;
          return [{ a: o.decimal(V), m: LITRES }, { a: [o.decimal(net(V / 100)), o.decimal(net(V / 10))], m: 'Le volume en cm³ est juste, mais pas la conversion. Combien de cm³ y a-t-il dans un litre ? Pense à un cube de $1$ dm d\'arête.' }, { a: a + b + c, m: AJOUT }, { a: o.decimal(net(a * b / 1000)), m: COUCHE }];
        }
        case 'Même nombre de cubes, autre forme': {
          const [a, b, c] = n(/: (\d+) cubes de long, (\d+) de large et (\d+) de haut/), [d, e] = n(/compte (\d+) cubes de long et (\d+)/);
          return [{ a: a * b * c, m: 'C\'est le nombre total de cubes. Il reste à chercher combien de couches on peut faire avec.' }, { a: d * e, m: 'C\'est le nombre de cubes d\'une couche du nouveau pavé. On demande le nombre de couches.' }, { a: c === d * e ? [] : c, m: 'C\'est la hauteur du premier pavé. Les couches du nouveau pavé n\'ont pas le même nombre de cubes : la hauteur change.' }];
        }
        case 'Compléter pour obtenir un pavé': {
          const [c, k] = n(/plein de (\d+) couches, chaque couche contenant (\d+)/), r = Number(q.answer);
          if (h && visibles(h) === r) return [{ a: c * k, m: 'C\'est le nombre de cubes du pavé complet. Certains sont déjà posés.' }, { a: c * k - r, m: 'On demande les cubes qui manquent. Pour compter ceux qui sont déjà posés, as-tu pensé aux cubes cachés ?' }];
          return [{ a: c * k, m: 'C\'est le nombre de cubes du pavé complet. Certains sont déjà posés.' }, { a: c * k - r, m: 'C\'est le nombre de cubes déjà posés. On demande ceux qui manquent.' }].concat(h ? [{ a: c * k - visibles(h), m: 'Tu as retiré seulement les cubes visibles. Des cubes cachés sont déjà posés, eux aussi.' }] : []);
        }
        case 'Retrouver le nombre de couches': {
          const [V, a, b] = n(/formé de \$([\d\\,]+)\$ cubes[\s\S]*?compte (\d+) cubes de long et (\d+)/);
          return [{ a: a * b, m: 'C\'est le nombre de cubes d\'une couche. Combien de fois faut-il le prendre pour atteindre le total ?' }, { a: [V / a, V / b], m: 'Tu as divisé par une seule dimension. Une couche entière contient (longueur) $\\times$ (largeur) cubes.' }, { a: V - a * b, m: 'Tu as retiré une seule couche. Cherche combien de couches entières sont contenues dans le total.' }];
        }
        case 'Les cubes d\'un escalier': case 'L\'escalier de cubes': {
          const [m] = n(/(\d+) marches/), [p] = n(/(?:large de|largeur de) (\d+) cubes/), S = m * (m + 1) / 2;
          return [...(S === m * p ? [{ a: S, m: 'Compte tous les cubes d\'une tranche, avec ceux qui sont sous les marches. Multiplie ensuite par le nombre de tranches.' }] : [{ a: S, m: 'C\'est le nombre de cubes d\'une seule tranche de l\'escalier. Il est plus large que cela.' }, { a: m * p, m: 'Tu as compté un cube par marche dans chaque tranche. Une marche haute a d\'autres cubes dessous.' }]), { a: m * m * p, m: 'Tu as compté un pavé plein. Les piles d\'un escalier n\'ont pas toutes la même hauteur.' }];
        }
        case 'Retrouver l\'arête d\'un grand cube': {
          const [V] = n(/formé de \$([\d\\,]+)\$/), r = Number(q.answer);
          return [{ a: o.decimal(net(V / 3), 2), m: 'Tu as divisé par $3$. On cherche un nombre qui, multiplié par lui-même puis encore par lui-même, donne le total.' }, { a: r * r, m: 'C\'est le nombre de petits cubes d\'une couche. On demande combien il y en a sur une arête.' }, { a: [V / 12, V / 6].map((x) => o.decimal(net(x), 2)), m: 'Diviser par le nombre d\'arêtes ou de faces ne marche pas. Essaie plutôt des nombres entiers.' }].slice(0, r === 6 || r === 12 ? 2 : 3);
        }
        case 'Trouver l\'erreur : volume et contenance': case 'Corriger l\'erreur : volume et contenance': {
          if (/^Trouver/.test(titre)) return [{ a: ['1', '2', '3'].filter((x) => x !== q.answer), m: 'Le calcul de cette ligne est juste, si l\'on part de ce qui est écrit au-dessus. Contrôle les autres lignes de la même façon.' }];
          const [a, b, c] = [...s.matchAll(/\$(\d+)\$ dm/g)].map((m) => +m[1]), f = n(/contenance est \$([\d\\,]+)\$ L/)[0];
          return [{ a: f, m: 'C\'est le résultat du travail faux. Reprends les lignes une par une.' }, ...base(a, b, c), ...(f === a * b * c * 1000 ? [] : [{ a: a * b * c * 1000, m: 'Il y a $1\\,000$ cm³ dans un litre, mais ici le volume est en dm³ : combien de litres dans un dm³ ?' }])];
        }
        case 'Assemblage de cubes incomplet': {
          const [a, b, c, r] = n(/pavé de (\d+) cubes de long, (\d+) cubes de large et (\d+) cubes de haut[\s\S]*?retire (\d+) cubes/);
          return [{ a: a * b * c, m: 'C\'est le volume du pavé avant de retirer des cubes. Relis la fin de l\'énoncé.' }, { a: a * b - r, m: 'C\'est ce qui reste sur la couche du dessus. Les autres couches comptent aussi.' }, { a: a * b * c - r * c, m: 'Tu as retiré des cubes à toutes les couches. Ils sont retirés de la couche du dessus seulement.' }, { a: a * b * c + r, m: 'Tu as ajouté les cubes au lieu de les retirer.' }].filter((x) => x.a > 0);
        }
        case 'Volume d\'un assemblage de deux blocs': {
          const [a, b, c] = n(/en bas, un pavé de (\d+) cubes? de long, (\d+) de large et (\d+)/), [d, e, f] = n(/au-dessus, un pavé de (\d+) cubes? de long, (\d+) de large et (\d+)/);
          return [{ a: [a * b * c, d * e * f], m: 'C\'est le volume d\'un seul des deux pavés. Le solide est formé des deux.' }, { a: a * b * (c + f), m: 'Tu as compté un seul grand pavé. Celui du dessus est plus court : il se calcule à part.' }, { a: a * b * c * d * e * f, m: 'Tu as multiplié les deux volumes. Les deux pavés sont réunis : on additionne leurs cubes.' }];
        }
        case 'Retirer des colonnes de cubes': {
          const [a, b, c, r] = n(/: (\d+) cubes de long, (\d+) de large et (\d+) de haut\. On retire (\d+)/);
          return [{ a: a * b * c, m: 'C\'est le volume du pavé complet. Il reste à retirer les colonnes.' }, { a: a * b * c - r, m: 'Tu as retiré un seul cube par colonne. Une colonne va du haut du pavé jusqu\'au sol.' }, { a: r * c, m: 'C\'est le nombre de cubes retirés. On demande ce qui reste.' }, { a: a * b - r, m: 'C\'est ce qui reste sur une seule couche. Le pavé en a plusieurs.' }];
        }
        case 'Comparer un assemblage et un pavé': {
          const [a, b, c] = n(/mesure (\d+) cubes de long, (\d+) de large et (\d+)/), V = a * b * c, A = V - Number(q.answer);
          return [{ a: V, m: 'C\'est le volume du pavé seul. On demande de combien il dépasse celui de l\'assemblage.' }, { a: A, m: 'C\'est le volume de l\'assemblage seul. Compare-le à celui du pavé.' }, { a: V + A, m: 'Tu as additionné les deux volumes. « De combien dépasse » se trouve avec une soustraction.' }].concat(h ? [{ a: V - visibles(h), m: 'Dans l\'assemblage, tu as compté seulement les cubes visibles. Il y en a d\'autres dessous.' }] : []);
        }
        case 'Pour aller plus loin : remplir des verres': {
          const [a, b, c] = cm, [v] = n(/verres de \$(\d+)\\text\{ cL/), V = a * b * c;
          return [{ a: V, m: 'C\'est le volume du récipient en cm³. Il reste à le partager en verres.' }, { a: V / 10, m: 'C\'est la contenance du récipient en centilitres. Combien de verres cela fait-il ?' }, { a: o.decimal(net(V / v)), m: 'Tu as divisé des millilitres par des centilitres. Les deux nombres doivent être dans la même unité.' }, { a: [o.decimal(net(V / 100 / v)), o.decimal(net(V / 1000 / v))], m: 'Vérifie ta conversion : dans un centilitre, il y a $10$ millilitres.' }];
        }
        case 'Pour aller plus loin : volume d\'un pavé (décimaux)': {
          const [a, b, c] = cm;
          return [{ a: o.decimal(net(a + b + c)), m: 'Tu as additionné les trois dimensions. Le volume d\'un pavé s\'obtient en les multipliant.' }, { a: [a * b, a * c, b * c].map((x) => o.decimal(net(x))), m: 'Tu as multiplié deux dimensions : c\'est l\'aire d\'une face. Il manque la troisième.' }, { a: o.decimal(net(2 * (a * b + b * c + a * c))), m: 'C\'est l\'aire de toutes les faces, en m². Un volume se calcule avec un seul produit de trois nombres.' }];
        }
        case 'Un empilement de couches carrées': {
          const [c, e] = n(/carré de (\d+) cubes de côté[\s\S]*?Il y a (\d+) couches/), cotes = range(e).map((k) => c - k);
          return [{ a: c * c, m: 'C\'est le nombre de cubes de la couche du bas. Compte aussi les couches posées dessus.' }, { a: c * c * e, m: 'Tu as compté des couches toutes identiques. Ici, chaque couche est plus petite que celle du dessous.' }, { a: somme(cotes), m: 'Tu as additionné les côtés des carrés. Une couche carrée contient (côté) $\\times$ (côté) cubes.' }, { a: 4 * somme(cotes), m: 'Tu as calculé le tour des carrés. Une couche carrée contient (côté) $\\times$ (côté) cubes.' }];
        }
        case 'Ranger des cubes dans une boîte': {
          const [a, b, c, u] = cm;
          return [{ a: a * b * c, m: 'C\'est le volume de la boîte, donc le nombre de cubes de $1$ cm d\'arête. Les cubes à ranger sont plus gros.' }, { a: [o.decimal(net(a * b * c / u), 2), o.decimal(net(a * b * c / u / u), 2)], m: 'Un gros cube prend de la place dans les trois directions. Cherche combien tiennent en longueur, en largeur, puis en hauteur.' }, ...base(a / u, b / u, c / u)];
        }
        case 'Remplir une cuve': {
          const [a, b, c] = cm, [d] = n(/débite (\d+) litres/), V = a * b * c;
          return [{ a: V, m: 'C\'est la contenance de la cuve en litres. Combien de minutes faut-il au robinet pour la fournir ?' }, { a: V * d, m: 'Tu as multiplié. Chaque minute apporte la même quantité : cherche combien de fois elle est contenue dans la cuve.' }, { a: o.decimal(net(a * b / d), 2), m: COUCHE }];
        }
        case 'Remplir un bac': {
          const [a, b, c] = cm, V = a * b * c / 1000;
          return [{ a: V, m: 'C\'est la contenance du bac en litres. Combien de seaux cela fait-il ?' }, { a: V * 1000, m: LITRES }, { a: V * 200, m: 'Tu as divisé des cm³ par des litres. Convertis d\'abord le volume en litres.' }];
        }
        case 'Agrandir un cube': {
          const [a] = n(/avec (\d+) petits cubes sur chaque arête/), k = /le double/.test(s) ? 2 : 3, V = a * a * a, fois = /multiplié/.test(s);
          return fois ? [{ a: k, m: 'Tu as pensé seulement à l\'arête. Le cube grandit en longueur, en largeur et en hauteur.' }, { a: k * k, m: 'Tu as tenu compte de deux directions. Un cube grandit aussi en hauteur.' }, { a: V * k * k * k, m: 'C\'est le volume du second cube. Combien de fois celui du premier contient-il ?' }]
            : [{ a: k * V, m: 'Tu as multiplié le volume comme l\'arête. Compte plutôt les petits cubes du second cube, couche par couche.' }, { a: k * k * V, m: 'Tu as tenu compte de deux directions. Un cube grandit aussi en hauteur.' }, { a: V, m: 'C\'est le volume du premier cube. On demande celui du second.' }, { a: k * a * k * a, m: 'C\'est une seule couche du second cube. Combien en a-t-il ?' }];
        }
        case 'Retrouver le nombre de marches': {
          const [t] = n(/utilisé (\d+) cubes/);
          return [{ a: t, m: 'C\'est le nombre de cubes. On demande le nombre de colonnes, qui ont $1$, $2$, $3$ cubes, et ainsi de suite.' }, { a: o.decimal(t / 2), m: 'Diviser par $2$ ne suffit pas : les colonnes n\'ont pas toutes la même hauteur. Additionne-les une à une.' }];
        }
        case 'Un grand cube peint': {
          const [c] = n(/avec (\d+) petits cubes sur chaque arête/), k = c - 2;
          if (/deux faces/.test(s)) return [{ a: 12 * c, m: 'Tu as compté tous les cubes des arêtes. Ceux des sommets ont trois faces peintes, et chacun est sur trois arêtes.' }, { a: 12 * (c - 1), m: 'Une arête a deux extrémités : ce sont deux sommets, et leurs cubes ont trois faces peintes.' }, { a: 8, m: 'C\'est le nombre de sommets. Les petits cubes des sommets ont trois faces peintes.' }, { a: k, m: 'C\'est ce qu\'on trouve sur une seule arête. Combien d\'arêtes un cube a-t-il ?' }, { a: 6 * k * k, m: 'Ces petits cubes ont une seule face peinte : ils sont au milieu des faces.' }];
          if (/une face/.test(s) && !/aucune/.test(s)) return [{ a: 6 * c * c, m: 'Tu as compté toute la face. Les petits cubes du bord ont deux ou trois faces peintes.' }, { a: k * k, m: 'C\'est ce qu\'on trouve sur une seule face du grand cube. Combien de faces a-t-il ?' }, { a: 12 * k, m: 'Ces petits cubes sont sur les arêtes : ils ont deux faces peintes.' }, { a: 6 * (c - 1) * (c - 1), m: 'Sur une face, il faut retirer les petits cubes des deux côtés, à gauche et à droite, en haut et en bas.' }];
          return [{ a: c * c * c, m: 'C\'est le nombre total de petits cubes. Ceux du dehors ont été peints.' }, { a: (c - 1) * (c - 1) * (c - 1), m: 'Dans chaque direction, il faut retirer un petit cube à chaque bout, donc aux deux bouts.' }, { a: 6 * k * k, m: 'Ces petits cubes sont au milieu des faces : ils ont une face peinte.' }, { a: k * k, m: COUCHE }];
        }
        case 'Percer un grand cube': {
          const [c] = n(/avec (\d+) petits cubes sur chaque arête/), t = /trois tunnels/.test(s) ? 3 : /deux tunnels/.test(s) ? 2 : 1, N = c * c * c, R = t * c - t + 1;
          return [{ a: N, m: 'C\'est le nombre de petits cubes avant de percer. Relis la question.' }, { a: R, m: 'C\'est le nombre de petits cubes retirés. On demande ce qui reste.' }].concat(t > 1 ? [{ a: N - t * c, m: 'Les tunnels se croisent au centre : tu as retiré plusieurs fois le petit cube central.' }] : [], [{ a: N - 1, m: 'Un tunnel ne retire pas un seul petit cube : il traverse le grand cube d\'une face à l\'autre.' }]);
        }
        case 'Plonger un cube dans l\'eau': {
          const [a, b, c] = cm;
          return [{ a: c, m: 'C\'est l\'arête du cube. L\'eau déplacée s\'étale sur tout le fond de l\'aquarium : elle monte bien moins.' }, { a: c * c * c, m: 'C\'est le volume du cube. Il reste à chercher la hauteur d\'eau que cela fait sur le fond de l\'aquarium.' }, { a: [o.decimal(net(c * c * c / a), 2), o.decimal(net(c * c * c / b), 2)], m: 'Tu as divisé par une seule dimension du fond. Il faut diviser par l\'aire du fond.' }, { a: [o.decimal(net(a * b / (c * c * c)), 2)], m: 'Ta division est à l\'envers : on partage le volume du cube sur toute l\'aire du fond.' }];
        }
        case 'Hauteur d\'eau dans un aquarium': {
          const [a, b] = cm, [v] = n(/verse \$([\d\\,{}]+)\\text\{ L\}/), V = v * 1000;
          return [{ a: [o.decimal(net(V / a), 2), o.decimal(net(V / b), 2)], m: 'Tu as divisé par une seule dimension du fond. Il faut diviser par l\'aire du fond.' }, { a: a * b, m: 'C\'est l\'aire du fond. Combien de couches de $1$ cm l\'eau forme-t-elle au-dessus ?' }, { a: V, m: 'C\'est le volume d\'eau en cm³. Il reste à le répartir sur le fond.' }, { a: [o.decimal(net(V / 10 / a / b), 2), o.decimal(net(V / 100 / a / b), 3)], m: 'Vérifie ta conversion : dans un litre, il y a $1\\,000$ cm³.' }];
        }
        default: return [];
      }
    },

    familles_6M3() {
      return {
        1: [
          () => { // étage du bas : les cubes cachés comptent
            const vusBas = (h) => { const H = (i, j) => (h[i] && h[i][j]) || 0; let n = 0; h.forEach((l, i) => l.forEach((m, j) => { if (m && (m === 1 || !H(i + 1, j) || !H(i, j + 1))) n++; })); return n; };
            const h = cherche(() => tas(3, rnd(2, 3), 3), (x) => x[0][0] > 1 && x[2][0] > 0 && x[0][x[0].length - 1] > 0 && vusBas(x) < auSol(x) && total(x) - auSol(x) !== auSol(x)), n = auSol(h);
            return exo({
              title: 'Les cubes posés sur la table', skill: 'Imaginer les cubes cachés d\'un assemblage',
              statement: `Cet assemblage de cubes est posé sur une table.${fig(`Assemblage de cubes identiques. ${dites(h)}`, cubes(h, 0, 0, 28))}${SANS_TROU}\n\nCombien de cubes **touchent la table** ?`, answer: String(n),
              hint1: 'Chaque pile a un seul cube posé sur la table, même si on ne le voit pas.', hint2: 'Regarde les faces du dessus, les plus claires : il y en a une par pile.',
              solution: `Chaque pile a un seul cube qui touche la table. On compte donc les piles, en regardant leurs faces du dessus.\n\nIl y a $${n}$ piles : $${n}$ cubes touchent la table. ${vusBas(h) === n - 1 ? 'L\'un d\'eux est caché' : `$${n - vusBas(h)}$ d'entre eux sont cachés`}.`,
              fautes: [{ a: vusBas(h), m: 'Tu as compté les cubes du bas que l\'on voit. D\'autres, cachés en bas des piles, touchent la table eux aussi.' }, { a: total(h), m: 'Tu as compté tous les cubes de l\'assemblage. Ceux des étages du haut ne touchent pas la table.' }, { a: visibles(h), m: 'Ce nombre est celui de tous les cubes visibles. On demande seulement ceux qui touchent la table, visibles ou non.' }]
            });
          },
          () => { // le calcul qui compte la partie coloriée
            const [a, b, c] = cherche(() => [rnd(3, 6), rnd(2, 4), rnd(2, 5)], ([x, y, z]) => x !== y && y !== z && x !== z && ![x * y, y * z, x * z].includes(x + y + z)), k = pick([0, 1, 2, 3]);
            const X = [`$${a} \\times ${b} \\times ${c}$`, `$${a} \\times ${b}$`, `$${b} \\times ${c}$`, `$${a} \\times ${c}$`, `$${a} + ${b} + ${c}$`];
            const quoi = ['le pavé entier', 'la couche du dessus', 'la tranche verticale au bout du pavé, à droite', 'la tranche verticale de devant, à gauche'][k];
            const dans = [() => true, (i, j, z) => z === c - 1, (i) => i === a - 1, (i, j) => j === b - 1][k];
            const M = ['Ce calcul compte tous les cubes du pavé. Seule une partie est coloriée en orange.', 'Ce calcul compte les cubes d\'une couche horizontale. Regarde bien la partie orange.', 'Ce calcul compte les cubes de la tranche verticale au bout du pavé, à droite. Regarde bien la partie orange.', 'Ce calcul compte les cubes de la tranche verticale de devant, à gauche. Regarde bien la partie orange.', 'Additionner les dimensions ne compte pas les cubes. Des rangées identiques se comptent avec une multiplication.'];
            const faux = [X[4], ...melange([0, 1, 2, 3].filter((i) => i !== k)).map((i) => X[i])].map((t) => [t, M[X.indexOf(t)]]);
            return qcm({
              title: 'Un calcul pour la partie orange', skill: 'Relier un calcul à un pavé formé de cubes',
              statement: `Ce pavé est formé de cubes identiques. La partie orange est ${quoi}.${fig(`Pavé plein formé de cubes : ${a} cubes de long, ${b} de large et ${c} de haut. En orange : ${quoi}.`, cubes(plein(a, b, c), 0, 0, 22, (i, j, z) => (dans(i, j, z) ? C.orange : C.bleu)))}Quel calcul donne le nombre de cubes de la partie orange ?`,
              bon: X[k], faux,
              hint1: 'Compte les cubes d\'une rangée de la partie orange, puis le nombre de rangées.', hint2: k ? 'La partie orange n\'a qu\'un cube d\'épaisseur : deux dimensions suffisent.' : 'La partie orange a plusieurs couches : compte une couche, puis multiplie.',
              solution: [`Une couche contient $${a} \\times ${b} = ${a * b}$ cubes. Il y a $${c}$ couches.\n\nLe calcul est $${a} \\times ${b} \\times ${c}$ : la partie orange contient $${a * b * c}$ cubes.`, `La couche du dessus est formée de $${b}$ rangées de $${a}$ cubes.\n\nLe calcul est $${a} \\times ${b}$ : la partie orange contient $${a * b}$ cubes.`, `Cette tranche a $${b}$ cubes de large et $${c}$ cubes de haut.\n\nLe calcul est $${b} \\times ${c}$ : la partie orange contient $${b * c}$ cubes.`, `Cette tranche a $${a}$ cubes de long et $${c}$ cubes de haut.\n\nLe calcul est $${a} \\times ${c}$ : la partie orange contient $${a * c}$ cubes.`][k]
            });
          },
          () => { // ordre de grandeur d'un volume
            const [nom, v] = pick(OBJETS), autres = melange([v / 100, v / 10, v * 10, v * 100].filter((x) => x >= 1 && x <= 1e6));
            return qcm({
              title: 'Un volume plausible', skill: 'Estimer un volume en centimètres cubes',
              statement: `Quel peut être le volume ${nom} ?\n\n*Repères : un dé à jouer a un volume d'environ $4$ cm³, une brique de lait d'environ $1\\,000$ cm³.*`,
              bon: `$${nb(v)}$ cm³`, faux: autres.map((x) => [`$${nb(x)}$ cm³`, `C'est ${image(x)} : ${x > v ? 'bien trop grand' : 'bien trop petit'} pour cet objet.`]),
              hint1: 'Compare l\'objet à une brique de lait : est-il plus petit, plus grand, beaucoup plus grand ?', hint2: 'Pour chaque choix, cherche combien de dés à jouer, ou combien de briques de lait, cela représente.',
              solution: `$${nb(v)}$ cm³, c'est ${image(v)}. C'est possible pour cet objet.\n\nLes autres volumes sont au moins dix fois trop petits ou dix fois trop grands.`
            });
          }
        ],
        2: [
          () => { // boîte transparente, cubes posés le long de trois arêtes
            const [a, b, c] = cherche(() => [rnd(3, 6), rnd(2, 5), rnd(2, 5)], ([x, y, z]) => x * y * z >= 18 && x * y - x - y + 1 !== x + y + z - 2), pose = a + b + c - 2, V = a * b * c, u = 24, p = P3(0, 0, u);
            const h = range(a).map((i) => range(b).map((j) => (i + j === 0 ? c : i * j === 0 ? 1 : 0))), tirets = { c: C.gris, w: 1.6, d: '5 4' };
            const boite = ligne([p(0, b, 0), p(a, b, 0), p(a, 0, 0)], tirets) + ligne([p(0, b, c), p(0, 0, c), p(a, 0, c)], tirets) + ligne([p(0, b, c), p(a, b, c), p(a, 0, c)], tirets) + [[0, b], [a, b], [a, 0]].map(([i, j]) => ligne([p(i, j, 0), p(i, j, c)], tirets)).join('');
            return exo({
              title: 'La boîte à finir de remplir', skill: 'Compter les cubes qui remplissent un pavé',
              statement: `On remplit une boîte transparente avec des cubes identiques. On a déjà posé des cubes le long de trois arêtes de la boîte.${fig(`Boîte en forme de pavé, dessinée en pointillés. Des cubes sont posés le long de trois arêtes qui partent d'un même coin : ${a} cubes dans la longueur, ${b} dans la largeur et ${c} dans la hauteur. Le cube du coin est commun aux trois.`, cubes(h, 0, 0, u) + boite)}Combien de cubes faut-il **encore ajouter** pour remplir la boîte ?`, answer: String(V - pose),
              hint1: 'Compte d\'abord les cubes de la boîte pleine : une couche, puis le nombre de couches.', hint2: `Une couche a $${b}$ rangées de $${a}$ cubes, et il y a $${c}$ couches. Pense ensuite aux cubes déjà posés.`,
              solution: `Boîte pleine : une couche contient $${a} \\times ${b} = ${a * b}$ cubes. Avec $${c}$ couches : $${a * b} \\times ${c} = ${V}$ cubes.\n\nCubes déjà posés : $${a} + ${b - 1} + ${c - 1} = ${pose}$, car le cube du coin ne se compte qu'une fois.\n\n$${V} - ${pose} = ${V - pose}$ : il faut encore ajouter $${V - pose}$ cubes.`,
              fautes: [{ a: V, m: 'C\'est le nombre de cubes de la boîte pleine. Certains sont déjà posés.' }, { a: V - a - b - c, m: 'Le cube du coin appartient aux trois arêtes : tu l\'as compté trois fois.' }, { a: pose, m: 'C\'est le nombre de cubes déjà posés. On demande ceux qui manquent.' }, { a: a * b - a - b + 1, m: 'Tu as complété seulement la couche du bas. La boîte a plusieurs couches.' }]
            });
          },
          () => { // vue de dessus chiffrée
            const k = pick([0, 0, 2, 3]), [l, c] = [rnd(2, 3), rnd(3, 4)], compte = (H, f) => H.flat().filter(f).length;
            const H = cherche(() => range(l).map(() => range(c).map(() => rnd(0, 4))), (x) => compte(x, (v) => v === 0) <= 2 && compte(x, (v) => v > 3) > 0 && (!k || (compte(x, (v) => v === k) > 0 && compte(x, (v) => v === k) !== compte(x, (v) => v > k) && compte(x, (v) => v >= k) < compte(x, (v) => v > 0))));
            const u = 44, n = k ? compte(H, (v) => v >= k) : total(H), nom = { 2: 'deuxième', 3: 'troisième' }[k];
            const dessin = H.map((li, i) => li.map((v, j) => rect(j * u, i * u, u, u, { fond: v ? C.bleu : undefined, f: 0.06 + 0.08 * v, w: 1.5 }) + T(j * u + u / 2, i * u + u / 2 + 6, v, { t: 17, g: 700 })).join('')).join('');
            return exo({
              title: 'Le plan des piles', skill: 'Passer d\'un plan à un assemblage de cubes',
              statement: `Voici le plan d'un assemblage de cubes de $1$ cm d'arête, vu de dessus. Dans chaque case, on a écrit le nombre de cubes empilés.${fig(`Plan vu de dessus, ${l} rangées de ${c} cases. ${H.map((li, i) => `Rangée ${i + 1} : ${li.join(', ')}`).join('. ')}.`, dessin)}${k ? `L'étage du bas est le premier étage. Combien de cubes y a-t-il au **${nom} étage** ?` : 'Quel est le **volume** de l\'assemblage, en cm³ ?'}`, answer: String(n),
              hint1: k ? 'Quelles piles sont assez hautes pour arriver à cet étage ?' : 'Chaque nombre est la hauteur d\'une pile : combien de cubes cette pile contient-elle ?', hint2: k ? `Une pile arrive au ${nom} étage si elle a au moins $${k}$ cubes. Une pile plus haute y a un cube, elle aussi.` : 'Additionne les cubes de toutes les piles, rangée par rangée.',
              solution: k ? `Une pile a un cube au ${nom} étage si elle contient au moins $${k}$ cubes.\n\nOn compte les cases où le nombre est $${range(5 - k).map((i) => k + i).join('$ ou $')}$ : il y en a $${n}$.\n\nIl y a donc $${n}$ cubes au ${nom} étage.` : `On additionne les cubes des piles, rangée par rangée :\n${H.map((li, i) => `• rangée ${i + 1} : $${li.filter((v) => v).join(' + ')}${li.filter((v) => v).length > 1 ? ` = ${somme(li)}` : ''}$`).join('\n')}\n\n$${H.map(somme).join(' + ')} = ${n}$. Le volume de l'assemblage est $${n}$ cm³.`,
              fautes: k ? [{ a: compte(H, (v) => v === k), m: `Tu as compté les piles qui ont exactement ${k} cubes. Une pile plus haute a aussi un cube à cet étage.` }, { a: total(H), m: 'C\'est le nombre de cubes de tout l\'assemblage. On demande un seul étage.' }, { a: compte(H, (v) => v > 0), m: 'C\'est le nombre de piles, donc de cubes à l\'étage du bas. Toutes les piles ne montent pas aussi haut.' }, { a: compte(H, (v) => v > k), m: 'Tu as compté les piles qui dépassent cet étage. Celles qui s\'arrêtent juste à cet étage y ont aussi un cube.' }]
                : [{ a: compte(H, (v) => v > 0), m: 'Tu as compté les piles. Chaque pile contient autant de cubes que le nombre écrit dans sa case.' }, { a: l * c * 4, m: 'Tu as compté un pavé complet. Les piles n\'ont pas toutes la même hauteur.' }]
            });
          },
          () => { // solides de même volume
            const V = pick([24, 30, 36, 40, 48, 60, 64, 64]), formes = [
              ([a, b, c]) => `Un pavé de $${a}$ cubes de long, $${b}$ de large et $${c}$ de haut.`,
              ([a, b, c]) => `Un pavé formé de $${c}$ couches de $${a * b}$ cubes.`,
              ([a, b, c]) => `Un pavé dont chaque couche a $${b}$ rangées de $${a}$ cubes, avec $${c}$ couches.`];
            const justes = paves(V).filter(([a, , c]) => a > 1 && a < c).map(([a, b, c]) => melange([a, b, c]));
            const S = cherche(() => [rnd(3, 9), rnd(2, 9), rnd(2, 9)], ([a, b, c]) => a * b * c !== V && 2 * a * b * c > V && a * b * c < 2 * V && a >= b);
            const P = (d, v, i) => ({ t: formes[i % 3](d), v, p: `$${i % 3 === 1 ? `${d[2]} \\times ${d[0] * d[1]}` : d.join(' \\times ')} = ${d[0] * d[1] * d[2]}$ cubes.` });
            const rate = cherche(() => { const d = pick(justes).slice(), i = rnd(0, 2); d[i] += pick([-1, 1]); return d; }, (d) => Math.min(...d) > 1 && d[0] * d[1] * d[2] !== V);
            const e = V < 30 ? 3 : V < 40 ? pick([3, 4]) : 4, i0 = rnd(0, 2), nj = justes.length > 1 && V < 64 ? rnd(1, 2) : 1;
            const vrais = melange(justes).slice(0, nj).map((d, i) => P(d, true, i0 + i)), double = pick([true, false]);
            const deux = cherche(() => { const a = rnd(3, 8), b = rnd(3, 6); return [a, b, V - a * b + (double ? 0 : pick([-3, -2, -1, 1, 2, 3]))]; }, ([a, b, r]) => r > 1 && r < a * b);
            return multi({
              titre: 'Des solides de même volume', competence: 'Comparer des volumes en comptant des cubes',
              sujet: `Lina a $${V}$ cubes de $1$ cm³. Elle veut les utiliser **tous**, sans qu'il en manque. Quels solides peut-elle construire ?`, question: 'Quels solides utilisent exactement tous ses cubes ?',
              propositions: [...vrais, P(rate, false, i0 + nj), ...(nj > 1 ? [] : [P(S, false, 0)]), { t: `Un grand cube avec $${e}$ petits cubes sur chaque arête.`, v: e * e * e === V, p: `$${e} \\times ${e} \\times ${e} = ${e * e * e}$ petits cubes.` },
                { t: `Un solide formé d'une couche de $${deux[0]}$ rangées de $${deux[1]}$ cubes, avec une autre couche de $${deux[2]}$ cubes posée dessus.`, v: double, p: `$${deux[0]} \\times ${deux[1]} + ${deux[2]} = ${deux[0] * deux[1] + deux[2]}$ cubes.` }],
              indice: 'Pour chaque solide, compte les cubes d\'une couche, puis pense au nombre de couches.', indice2: `Le nombre total de cubes doit être égal à $${V}$, ni plus, ni moins.`
            });
          }
        ],
        3: [
          () => { // cubes invisibles d'un pavé
            const [a, b, c] = cherche(() => [rnd(3, 6), rnd(3, 5), rnd(2, 5)], ([x, y, z]) => x >= y && x * y * z <= 100 && vus(x, y, z) !== (x - 1) * (y - 1) * (z - 1)), V = a * b * c, n = (a - 1) * (b - 1) * (c - 1);
            return exo({
              title: 'Les cubes que l\'on ne voit pas', skill: 'Dénombrer les cubes cachés d\'un pavé',
              statement: `Ce pavé plein est formé de cubes identiques.${fig(`Pavé plein formé de cubes : ${a} cubes de long, ${b} de large et ${c} de haut. On voit la face du dessus et deux faces verticales.`, cubes(plein(a, b, c), 0, 0, 23))}Combien de cubes du pavé ne voit-on **pas du tout** sur ce dessin ?`, answer: String(n),
              hint1: 'Enlève par la pensée tous les cubes que l\'on voit. Quelle forme reste-t-il ?', hint2: `On enlève la couche du dessus : il reste $${c - 1}$ ${pl(c - 1, 'couche')}. On enlève aussi une épaisseur de cubes sur chacune des deux faces verticales visibles.`,
              solution: `On enlève tous les cubes visibles : la couche du dessus, puis une tranche sur chacune des deux faces verticales visibles.\n\nIl reste un pavé plus petit, avec un cube de moins dans chaque direction : $${a - 1}$ de long, $${b - 1}$ de large et $${c - 1}$ de haut.\n\n$${a - 1} \\times ${b - 1} \\times ${c - 1} = ${n}$ : on ne voit pas $${n}$ cubes, sur les $${V}$ du pavé.`,
              fautes: [{ a: V, m: 'C\'est le nombre total de cubes du pavé. On demande seulement ceux qui sont cachés.' }, { a: V - n, m: 'C\'est le nombre de cubes que l\'on voit. On demande les autres.' }, { a: V - a * b - b * c - a * c, m: 'Tu as retiré les carrés des trois faces visibles. Un cube placé sur une arête montre plusieurs carrés : tu l\'as retiré plusieurs fois.' }, { a: (a - 2) * (b - 2) * (c - 2), m: 'Tu as retiré les cubes des six faces. Ceux qui sont derrière ou dessous sont cachés : on ne les voit pas.' }].filter((x) => x.a > 0)
            });
          },
          () => { // calcul du volume d'un solide en marche
            const [a, b, c, m, d] = cherche(() => [rnd(4, 7), rnd(2, 4), rnd(3, 5), rnd(1, 4), rnd(1, 3)], ([x, , z, y, t]) => y < x - 1 && t < z - 1 && y !== t && 2 * t !== z && 2 * y !== x), g = a - m, V = g * b * c + m * b * d;
            const ex = (l, op) => ({ t: `$${l.map((f) => f.join(' \\times ')).join(` ${op} `)}$`, v: l.map((f) => f.reduce((s, x) => s * x, 1)).reduce((s, x) => (op === '+' ? s + x : s - x)) });
            const B = [[ex([[g, b, c], [m, b, d]], '+'), `On coupe le solide verticalement en deux pavés.\n\nLe grand, à gauche : $${g}$ cubes de long, $${b}$ de large, $${c}$ de haut. Le petit, à droite : $${m}$ de long, $${b}$ de large, $${d}$ de haut.\n\nOn additionne`],
              [ex([[a, b, d], [g, b, c - d]], '+'), `On coupe le solide horizontalement en deux pavés.\n\nEn bas : $${a}$ cubes de long, $${b}$ de large, $${d}$ de haut. Au-dessus : $${g}$ de long, $${b}$ de large, $${c - d}$ de haut.\n\nOn additionne`],
              [ex([[a, b, c], [m, b, c - d]], '-'), `On part du pavé complet : $${a}$ cubes de long, $${b}$ de large, $${c}$ de haut. Il manque un pavé de $${m}$ de long, $${b}$ de large et $${c - d}$ de haut.\n\nOn soustrait`]], [bon, dire] = pick(B);
            const DEUX = 'Dans ce calcul, les deux pavés se chevauchent : des cubes sont comptés deux fois.';
            const F = [[ex([[a, b, c], [m, b, d]], '+'), DEUX], [ex([[a, b, d], [g, b, c]], '+'), DEUX], [ex([[a, b, c], [m, b, d]], '-'), 'Le pavé retiré n\'a pas la bonne hauteur. Regarde combien de cubes manquent au-dessus de la partie basse.'], [ex([[a, b, c], [g, b, c - d]], '-'), 'Le pavé retiré n\'a pas la bonne longueur. Regarde au-dessus de quelle partie il manque des cubes.'], [ex([[g, b, c], [a, b, d]], '-'), 'Rien n\'est à retirer de ce pavé : il est plein. Que faut-il en faire ?'], [ex([[g, b, c], [m, b, c - d]], '+'), 'La partie basse n\'a pas cette hauteur. Compte ses cubes de bas en haut.']].filter(([e]) => e.v !== V && e.v > 0);
            return qcm({
              title: 'Un solide, plusieurs calculs', skill: 'Découper un solide en pavés',
              statement: `Ce solide est formé de cubes de $1$ cm³. Il est large de $${b}$ cubes partout.${fig(`Solide en forme de marche, large de ${b} cubes. Partie haute, à gauche : ${g} cubes de long et ${c} de haut. Partie basse, à droite : ${m} ${pl(m, 'cube')} de long et ${d} de haut.`, cubes(range(a).map((i) => Array(b).fill(i < g ? c : d)), 0, 0, 20))}Quel calcul donne son volume, en cm³ ?`,
              bon: bon.t, faux: melange(F).map(([e, t]) => [e.t, t]),
              hint1: 'On peut couper ce solide en deux pavés, ou le voir comme un grand pavé auquel il manque un morceau.', hint2: 'Pour chaque calcul, cherche à quel pavé correspond chaque produit. Existe-t-il vraiment dans le solide ?',
              solution: `${dire} : ${bon.t}.\n\nLe volume est $${V}$ cm³.`
            });
          },
          () => { // couche incomplète
            const [a, b] = cherche(() => [rnd(3, 6), rnd(2, 5)], ([x, y]) => x >= y && x * y >= 8), p = a * b, k = rnd(2, 5), r = cherche(() => rnd(2, p - 2), (x) => 2 * x !== p && x !== k && p - x !== k), N = p * k + r, manque = pick([true, false]), n = manque ? p - r : r;
            const [ou, un, des, e] = pick([['Dans un entrepôt, on empile $N$ cartons sur une palette', 'carton', 'cartons', ''], ['Au marché de gros, on empile $N$ cagettes de pommes', 'cagette', 'cagettes', 'e'], ['Un maçon empile $N$ briques sur une palette', 'brique', 'briques', 'e'], ['Dans un magasin, on empile $N$ boîtes de biscuits', 'boîte', 'boîtes', 'e']]);
            return exo({
              title: 'Une couche pas finie', skill: 'Organiser des objets en couches',
              statement: `${ou.replace('$N$', () => `$${N}$`)}. Chaque couche complète a $${b}$ rangées de $${a}$ ${des}. On remplit les couches l'une après l'autre, et la dernière n'est pas complète.\n\n${manque ? `Combien de ${des} manque-t-il pour **terminer** la dernière couche ?` : `Combien de ${des} y a-t-il **sur la dernière couche** ?`}`, answer: String(n),
              hint1: `Calcule le nombre de ${des} d'une couche complète.`, hint2: `Une couche complète contient $${p}$ ${des}. Cherche combien de couches complètes on peut faire avec $${N}$ ${des}.`,
              solution: `Une couche complète : $${b} \\times ${a} = ${p}$ ${des}.\n\n$${k} \\times ${p} = ${k * p}$ et $${k + 1} \\times ${p} = ${(k + 1) * p}$ : il y a $${k}$ couches complètes.\n\nSur la dernière couche, il y a $${N} - ${k * p} = ${r}$ ${des}.${manque ? `\n\nPour la terminer, il faut $${p} - ${r} = ${p - r}$ ${des} de plus.` : ''}`,
              fautes: [{ a: k, m: `C'est le nombre de couches complètes. On demande un nombre de ${des}.` }, { a: p, m: 'C\'est ce que contient une couche complète. La dernière ne l\'est pas.' }, manque ? { a: r, m: `C'est le nombre de ${des} déjà sur la dernière couche. On demande combien il en manque.` } : { a: p - r, m: `C'est le nombre de ${des} qui manquent. On demande combien il y en a déjà sur cette couche.` }, { a: N - p, m: 'Tu as retiré une seule couche complète. On peut en faire d\'autres.' }]
            });
          }
        ],
        4: [
          () => { // tous les pavés de n cubes
            const n = pick([8, 12, 18, 24, 27, 30, 32, 36, 40]), l = paves(n), sansUn = l.filter(([a]) => a > 1).length, p = prenom();
            const ici = [1, 2, 3].map((k) => l.filter(([a]) => a === k)).filter((x) => x.length);
            return exo({
              title: 'Tous les pavés possibles', skill: 'Chercher toutes les solutions avec méthode',
              statement: `${p.nom} a $${n}$ cubes identiques. À chaque essai, ${p.il} les utilise **tous** pour construire un pavé plein. Un pavé que l'on tourne ou que l'on couche reste le même pavé.\n\nCombien de pavés **différents** peut-on construire ?`, answer: String(l.length),
              hint1: 'Cherche trois nombres dont le produit est le nombre de cubes. Une dimension peut être égale à $1$.', hint2: 'Pour ne rien oublier, range les trois dimensions de la plus petite à la plus grande. Commence par les pavés dont la plus petite est $1$, puis $2$, puis $3$.',
              solution: `On range les dimensions de la plus petite à la plus grande.\n${ici.map((x) => `• La plus petite est $${x[0][0]}$ : ${liste(x.map((d) => `$${d.join(' \\times ')}$`))}.`).join('\n')}${l.some(([a, , c]) => a === c) ? ' Ce dernier est un cube : c\'est un pavé particulier.' : ''}\n\nOn peut construire $${l.length}$ pavés différents.`,
              fautes: [{ a: ordonnes(n), m: 'Tu as compté plusieurs fois le même pavé, avec ses dimensions dans un autre ordre. Tourné ou couché, c\'est le même pavé.' }, { a: sansUn, m: 'Tu as oublié les pavés qui n\'ont qu\'un cube d\'épaisseur. Ce sont aussi des pavés.' }, { a: l.length - sansUn, m: 'Tu as cherché les pavés d\'une seule couche. On peut aussi en faire de plus épais.' }].filter((x) => x.a > 0)
            });
          },
          () => { // motif évolutif
            const M = pick(MOTIFS), inverse = !!M.droit && pick([true, false]), n = M.droit ? rnd(8, 20) : rnd(5, 9), u = 15, N = M.N(n);
            const large = [1, 2, 3].map((k) => M.h(k)).map((h) => [h, h[0].length * u * COS, h.length * u * COS]); let x = 0; const bas = 46;
            const s = large.map(([h, g, d], i) => { const x0 = x + g; x += g + d + 38; const p = P3(0, 0, u), y = bas - Math.max(...h.flatMap((l, a) => l.map((v, b) => (v ? p(a + 1, b + 1, 0)[1] : 0)))); return cubes(h, x0, y, u) + T(x0 + (d - g) / 2, bas + 24, `étape ${i + 1}`, { t: 13 }); }).join('');
            const c = [1, 2, 3].map(M.N), pas = c[2] - c[1];
            return exo({
              title: 'Un motif de cubes qui grandit', skill: 'Trouver la règle d\'un motif',
              statement: `Voici les trois premières étapes d'une construction en cubes. On continue toujours de la même façon.${fig(`Trois assemblages de cubes. ${c.map((k, i) => `Étape ${i + 1} : ${k} ${pl(k, 'cube')}`).join('. ')}. ${[1, 2, 3].map((k) => `Hauteurs des piles à l'étape ${k} : ${M.h(k).map((l) => l.join(', ')).join(' ; ')}`).join('. ')}.`, s)}${inverse ? `À quelle étape utilise-t-on exactement $${N}$ cubes ?` : `Combien de cubes faut-il à l'étape $${n}$ ?`}`, answer: String(inverse ? n : N),
              hint1: 'Compte les cubes des trois premières étapes, sans oublier ceux qui sont cachés. Que change-t-on d\'une étape à la suivante ?', hint2: `Il y a $${c[0]}$, puis $${c[1]}$, puis $${c[2]}$ cubes. ${M.droit ? `On ajoute $${pas}$ cubes à chaque étape.` : `Dessine ou imagine l'étape $4$ : combien de cubes a-t-elle ?`}`,
              solution: `Les trois premières étapes ont $${c[0]}$, $${c[1]}$ et $${c[2]}$ cubes.\n\nLa règle : ${M.regle}.\n\n${inverse ? `On part de $${c[0]}$ ${pl(c[0], 'cube')} à l'étape $1$ : il faut en ajouter $${N} - ${c[0]} = ${N - c[0]}$. Or $${N - c[0]} \\div ${pas} = ${n - 1}$ : on ajoute $${n - 1}$ fois $${pas}$ cubes.\n\nAprès l'étape $1$, il y a encore $${n - 1}$ étapes : c'est l'étape $${n}$.` : `À l'étape $${n}$ : $${M.calcul(n)} = ${N}$. Il faut $${N}$ cubes.`}`,
              fautes: inverse ? [{ a: n - 1, m: 'C\'est le nombre de fois où l\'on ajoute des cubes. La première étape compte aussi : à quel numéro arrive-t-on ?' }, { a: rep(N, pas), m: 'Diviser le nombre de cubes ne suffit pas : l\'étape $1$ ne contient pas le même nombre de cubes que ce qu\'on ajoute ensuite.' }]
                : [{ a: [n * c[0], ...(n % 2 ? [] : [n / 2 * c[1]]), ...(n % 3 ? [] : [n / 3 * c[2]])], m: 'Tu as fait comme si le nombre de cubes était proportionnel au numéro de l\'étape. Vérifie avec les étapes dessinées.' }].concat(M.droit ? [{ a: c[0] + n * pas, m: `Tu as ajouté $${pas}$ cubes à partir de l'étape $1$. Compte bien : de l'étape $1$ à l'étape $2$, on en ajoute une seule fois.` }, { a: c[2] + n * pas, m: 'Tu as bien vu ce que l\'on ajoute. Mais l\'étape $3$ a déjà plusieurs ajouts : pars plutôt de l\'étape $1$.' }] : [{ a: c[2] + (n - 3) * pas, m: 'Tu as ajouté le même nombre de cubes à chaque étape. Ici, on en ajoute de plus en plus.' }])
            });
          },
          () => { // cubes qui ne remplissent pas la boîte
            const s = pick([3, 4, 5, 6]), t = cherche(() => [0, 1, 2].map(() => [rnd(2, 5), rnd(0, s - 1)]), (l) => l.filter((x) => x[1]).length > 1 && s * l[0][0] + l[0][1] >= s * l[1][0] + l[1][1] && Math.floor(l.reduce((v, x) => v * (s * x[0] + x[1]), 1) / s ** 3) > l.reduce((v, x) => v * x[0], 1) && l[0][0] * l[1][0] !== l[0][0] + l[1][0] + l[2][0] && ![Math.floor, Math.round, Math.ceil].some((f) => [Math.round, Math.ceil].some((g) => f(l.reduce((v, x) => v * (s * x[0] + x[1]), 1) / s ** 3) === l.reduce((v, x) => v * g(x[0] + x[1] / s), 1))));
            const D = t.map(([k, r]) => s * k + r), Q = t.map((x) => x[0]), V = D[0] * D[1] * D[2], n = Q[0] * Q[1] * Q[2], arr = D.map((x) => Math.round(x / s)).reduce((v, x) => v * x, 1);
            const [quoi, de] = pick([['cubes en bois', 'cubes'], ['bougies en forme de cube', 'bougies'], ['savons en forme de cube', 'savons'], ['boîtes cubiques', 'boîtes cubiques']]);
            return exo({
              title: 'Une boîte mal remplie', skill: 'Ranger des cubes sans les couper',
              statement: `Une caisse a la forme d'un pavé. À l'intérieur, elle mesure $${D[0]}$ cm de long, $${D[1]}$ cm de large et $${D[2]}$ cm de haut. On y range des ${quoi} de $${s}$ cm d'arête, sans les pencher, en rangées et en couches. Rien ne dépasse.\n\nCombien de ${de} peut-on y ranger **au maximum** ?`, answer: String(n),
              hint1: `Combien de ${de} peut-on aligner dans la longueur ? Il peut rester un espace vide.`, hint2: `Dans la longueur, $${D[0]} = ${s} \\times ${Q[0]}${t[0][1] ? ` + ${t[0][1]}` : ''}$ : on en aligne $${Q[0]}$. Fais de même pour la largeur et la hauteur.`,
              solution: `On cherche combien de fois $${s}$ cm est contenu dans chaque dimension.\n${['Longueur', 'Largeur', 'Hauteur'].map((x, i) => `• ${x} : $${D[i]} = ${s} \\times ${Q[i]}${t[i][1] ? ` + ${t[i][1]}` : ''}$, donc $${Q[i]}$${t[i][1] ? ` (il reste $${t[i][1]}$ cm)` : ''}.`).join('\n')}\n\nUne couche en contient $${Q[0]} \\times ${Q[1]} = ${Q[0] * Q[1]}$, et il y a $${Q[2]}$ couches : $${Q[0] * Q[1]} \\times ${Q[2]} = ${n}$.\n\nOn peut ranger $${n}$ ${de} au maximum.`,
              fautes: [{ a: [Math.floor(V / s ** 3), Math.round(V / s ** 3), Math.ceil(V / s ** 3)], m: 'Tu as divisé le volume de la caisse par celui d\'un cube. Mais les espaces vides sont trop étroits pour y mettre un cube, et on ne coupe pas les cubes.' }, { a: [arr, D.map((x) => Math.ceil(x / s)).reduce((v, x) => v * x, 1)].filter((x) => x !== n), m: 'Tu as compté un cube de plus quand il restait un peu de place. Cette place est trop petite pour un cube entier.' }, { a: V, m: 'C\'est le volume de la caisse en cm³. Les objets à ranger sont bien plus gros que $1$ cm³.' }, { a: Q[0] * Q[1], m: COUCHE }, { a: Q[0] + Q[1] + Q[2], m: AJOUT }]
            });
          }
        ]
      };
    }
  });
})();
