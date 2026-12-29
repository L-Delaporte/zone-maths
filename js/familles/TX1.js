/**
 * TX1 (Terminale, maths expertes, Nombres complexes : forme algébrique) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/TX1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, fr, par, plus, poly, rep, exo, qcm, multi, ordre, programme } = G.atelier;
  const { C, L: trait, repere, polygone } = G.atelierFigures;
  /** Un complexe est un couple [a, b] ; alg(3, -1) donne 3 - i */
  const im = (b) => (b === 1 ? 'i' : b === -1 ? '-i' : `${b}i`);
  const alg = (a, b) => (b === 0 ? String(a) : a === 0 ? im(b) : `${a} ${b < 0 ? '-' : '+'} ${im(Math.abs(b))}`);
  const suite = (a, b) => (a === 0 ? `${b < 0 ? '-' : '+'} ${im(Math.abs(b))}` : `${plus(a)}${b === 0 ? '' : ` ${b < 0 ? '-' : '+'} ${im(Math.abs(b))}`}`);
  const mul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];
  const plusC = (z, w) => [z[0] + w[0], z[1] + w[1]], moinsC = (z, w) => [z[0] - w[0], z[1] - w[1]];
  const couple = (a, b, m = 1) => `(${rep(a, m)};${rep(b, m)})`;
  const N = ([a, b]) => a * a + b * b;
  const CPL = '\n\n*Écrire le résultat sous la forme $a + ib$ ($a$ et $b$ réels) et saisir le couple (a ; b).*';
  /** √n simplifiée : [k, r] pour k√r */
  const rac = (n) => { let k = Math.floor(Math.sqrt(n)); while (n % (k * k)) k--; return [k, n / (k * k)]; };
  const racT = (n) => { const [k, r] = rac(n); return r === 1 ? String(k) : `${k === 1 ? '' : k}\\sqrt{${r}}`; };
  const racR = (n) => { const [k, r] = rac(n); return r === 1 ? String(k) : `${k === 1 ? '' : k}√${r}`; };
  /** Lit « 3 - 4i », « -i », « \frac{1}{2} + \frac{3}{4}i » */
  const lis = (t) => {
    let a = 0, b = 0;
    for (const m of String(t).replace(/[$\s()]/g, '').matchAll(/([+-]?)(?:\\d?frac\{(-?\d+)\}\{(\d+)\}|(\d+))?(i?)/g)) {
      if (!m[0] || m[0] === '+' || m[0] === '-') continue;
      const v = (m[1] === '-' ? -1 : 1) * (m[2] ? m[2] / m[3] : m[4] ? +m[4] : 1);
      if (m[5]) b += v; else a += v;
    }
    return [a, b];
  };
  const pareil = (z, w) => Math.abs(z[0] - w[0]) < 1e-9 && Math.abs(z[1] - w[1]) < 1e-9;
  /** Valeur en x d'un polynôme écrit « z^3 - 2z^2 + z - 4 » */
  const val = (t, x) => { let s = 0; for (const m of t.replace(/\s/g, '').matchAll(/([+-]?)(\d*)(z?)(?:\^(\d))?/g)) if (m[2] || m[3]) s += (m[1] === '-' ? -1 : 1) * (m[2] ? +m[2] : 1) * (m[3] ? x ** (m[4] ? +m[4] : 1) : 1); return s; };
  /** Mêmes erreurs pour la question à écrire (couple) et pour le QCM (choix relus) ; E = [[a, b, m, message], …], a et b sur m */
  const deux = (q, E, lire, reste) => (q.options
    ? q.options.map((t, k) => { if (k === q.correctIndex) return null; const z = lire(t), e = z && E.find(([a, b, m]) => pareil(z, [a / m, b / m])), M = e ? e[3] : reste && reste(z, t); return M ? { a: t, m: M } : null; }).filter(Boolean)
    : E.map(([a, b, m, M]) => ({ a: couple(a, b, m), m: M })));

  Object.assign(G, {
    fautes_TX1(q) {
      const s = q.statement, z = lis((s.match(/z = ([^$]*)\$/) || [])[1] || ''), [a, b] = z;
      const apres = (t) => lis(t.replace(/^.*=/, ''));
      switch (q.title) {
        case 'Conjugué d\'un nombre complexe':
          return deux(q, [[-a, b, 1, 'Tu as changé le signe de la partie réelle. Dans le conjugué, c\'est le terme en $i$ qui change de signe.'],
            [-a, -b, 1, 'C\'est l\'opposé de $z$. Le conjugué de $a + ib$ est $a - ib$ : un seul signe change.'],
            [a, b, 1, 'C\'est $z$ lui-même. Le conjugué de $a + ib$ est $a - ib$.'],
            [b, a, 1, 'Tu as échangé la partie réelle et la partie imaginaire. Pour conjuguer, on change seulement un signe.']], apres, () => 'Recopie $z$, puis change seulement le signe du terme en $i$.');
        case 'Parties réelle et imaginaire': {
          const E = [[b, a, 1, 'Tu as échangé les deux. La partie imaginaire est le coefficient de $i$, la partie réelle est le terme sans $i$.'],
            [a, -b, 1, 'Ce sont les parties réelle et imaginaire de $\\overline{z}$. Lis le coefficient de $i$ avec son signe.'], [-a, b, 1, 'Relis les signes dans l\'écriture de $z$ : le signe fait partie du nombre.'], [-a, -b, 1, 'Ce sont les parties de $-z$. Relis les signes dans l\'écriture de $z$.']];
          return deux(q, E, (t) => { const m = t.replace(/\s/g, '').match(/=(-?\d+).*=(-?\d+)\$?$/); return m && [+m[1], +m[2]]; }, () => 'La partie imaginaire est un nombre réel : on donne le coefficient de $i$, sans écrire $i$.');
        }
        case 'Somme de nombres complexes': case 'Différence de nombres complexes': {
          const [u, v] = [/z_1 = ([^$]*)\$/, /z_2 = ([^$]*)\$/].map((r) => lis(s.match(r)[1])), k = /Somme/.test(q.title) ? 1 : -1, [c, d] = v, [x, y] = u;
          return deux(q, [[x - k * c, y - k * d, 1, k > 0 ? 'C\'est $z_1 - z_2$. L\'énoncé demande une somme.' : 'C\'est $z_1 + z_2$. L\'énoncé demande une différence.'],
            [x + k * c, y - k * d, 1, k > 0 ? 'Relis les signes devant les termes en $i$ : on ajoute aussi les parties imaginaires.' : 'Le signe $-$ porte sur tout $z_2$ : on soustrait la partie réelle **et** la partie imaginaire.'],
            [x + k * d, y + k * c, 1, 'Tu as mélangé une partie réelle avec une partie imaginaire. On regroupe les termes sans $i$, puis les termes en $i$.'],
            [x * c, y * d, 1, 'Tu as multiplié les parties entre elles. Relis l\'opération demandée.']], lis,
          () => 'Refais séparément les deux calculs : les termes sans $i$, puis les termes en $i$, en gardant les signes.');
        }
        case 'Reconnaître une racine d\'un polynôme de degré 3': {
          const P = s.match(/P\(z\) = ([^$]*)\$/)[1];
          return [...s.split('Parmi les nombres')[1].matchAll(/\$(-?\d+)\$/g)].map((m) => +m[1]).filter((x) => val(P, x) !== 0).map((x) => ({ a: String(x), m: `Remplace $z$ par $${x}$ : on trouve $P(${x}) = ${val(P, x)}$. Une racine doit donner $0$.` }));
        }
        case 'Produit de deux nombres complexes': {
          const [, u, v] = s.match(/\(([^()]*)\)\(([^()]*)\)/).map(lis), [c, d] = v, [x, y] = u;
          return deux(q, [[x * c + y * d, x * d + y * c, 1, 'As-tu remplacé $i^2$ par $1$ ? On a $i^2 = -1$ : le signe du produit des deux termes en $i$ change.'],
            [x * c, y * d, 1, 'Tu as multiplié les parties réelles entre elles et les parties imaginaires entre elles. Il faut développer : quatre produits.'],
            [x * c, -y * d, 1, 'Il manque des produits. En développant, chaque terme de la première parenthèse multiplie les deux termes de la seconde.'],
            [x * c - y * d, 0, 1, 'Il manque les deux produits « réel par imaginaire ». En développant, on obtient quatre termes.'],
            [x * c - y * d, x * d - y * c, 1, 'Reprends les deux termes en $i$ du développement, chacun avec son signe, puis additionne-les.'],
            [x * d + y * c, x * c - y * d, 1, 'Tu as échangé les deux parties : les termes sans $i$ forment la partie réelle.']], lis,
          () => 'Développe en quatre produits, puis remplace $i^2$ par $-1$. Contrôle ensuite le signe de chaque terme.');
        }
        case 'Carré d\'un nombre complexe':
          return deux(q, [[a * a + b * b, 2 * a * b, 1, 'Tu as compté le carré du terme en $i$ comme un nombre positif. Or $i^2 = -1$.'],
            [a * a - b * b, 0, 1, 'Il manque le double produit : $(u + v)^2 = u^2 + 2uv + v^2$.'], [a * a + b * b, 0, 1, 'C\'est $z\\overline{z}$. Ici, on multiplie $z$ par lui-même : il y a un double produit.'],
            [a * a - b * b, a * b, 1, 'Dans $(u + v)^2 = u^2 + 2uv + v^2$, le terme du milieu est un **double** produit.'],
            [a * a, b * b, 1, 'Tu as mis chaque partie au carré. Utilise $(u + v)^2 = u^2 + 2uv + v^2$, avec $i^2 = -1$.'],
            [a * a - b * b, -2 * a * b, 1, 'Reprends le double produit : multiplie bien par le terme en $i$ avec son signe.']], apres,
          () => 'Écris les trois termes de $(u + v)^2 = u^2 + 2uv + v^2$, puis remplace $i^2$ par $-1$.');
        case 'Produit d\'un complexe par son conjugué': case 'Corriger l\'erreur : produit par le conjugué': {
          const M = 'Écris le produit : $(a + ib)(a - ib) = a^2 - (ib)^2$. Que vaut $(ib)^2$ ? N\'oublie pas que $i^2 = -1$.';
          const E = [[a * a - b * b, M], [(a + b) ** 2, 'As-tu ajouté les deux parties avant d\'élever au carré ? On élève au carré, puis on additionne.'], [2 * a, 'C\'est $z + \\overline{z}$. L\'énoncé demande un produit.'],
            [-(a * a + b * b), 'Le produit $z\\overline{z}$ est toujours positif. Quel signe change quand on écrit le conjugué ?']];
          if (!q.options) return E.map(([x, m]) => ({ a: String(x), m }));
          return q.options.map((t, k) => { const w = apres(t), e = !/i$/.test(t.replace('$', '').replace(/\$/g, '')) && E.find(([x]) => x === w[0]); return k === q.correctIndex ? null : { a: t, m: e ? e[1] : /i\$?$/.test(t) ? 'Les termes en $i$ se compensent : développe $(a + ib)(a - ib)$ pour le voir.' : M }; }).filter(Boolean);
        }
        case 'Trouver l\'erreur : produit par le conjugué':
          return [{ a: ['1', '2', '3', '4'].filter((x) => x !== q.answer), m: 'Compare chaque ligne à la précédente, et la première à la définition du conjugué. Il faut la **première** qui ne va pas.' }];
        case 'Puissance d\'un complexe par la formule du binôme': {
          const m = s.match(/\(([^()]*)\)\^(\d)/), [x, y] = lis(m[1]), n = +m[2];
          return (n === 3 ? [[x ** 3, -(y ** 3), 0], [x ** 3 + 3 * x * y * y, 3 * x * x * y + y ** 3, 1], [x ** 3 - x * y * y, x * x * y - y ** 3, 2]] : [[x ** 4 + y ** 4, 0, 0], [x ** 4 + 6 * x * x * y * y + y ** 4, 4 * x ** 3 * y + 4 * x * y ** 3, 1], [x ** 4 - x * x * y * y + y ** 4, x ** 3 * y - x * y ** 3, 2]])
            .map(([u, v, k]) => ({ a: couple(u, v), m: ['Tu as élevé chaque terme à la puissance. Le développement contient aussi des termes « mixtes », avec les coefficients de Pascal.', 'Contrôle les signes des puissances de $i$ : $i^2 = -1$, $i^3 = -i$ et $i^4 = 1$.', 'As-tu oublié les coefficients du triangle de Pascal devant les termes du milieu ?'][k] }));
        }
        case 'Inverse d\'un nombre complexe': {
          const m = a * a + b * b, d = a * a - b * b;
          return deux(q, [[a, b, m, 'Tu as divisé $z$ par $z\\overline{z}$, ce qui donne l\'inverse de $\\overline{z}$. Quel nombre faut-il mettre au numérateur ?'],
            [a, -b, 1, 'C\'est le conjugué de $z$. Il reste à diviser par $z\\overline{z}$.'], [-a, b, m, 'Vérifie les signes : en multipliant ta réponse par $z$, on trouve $-1$, et non $1$.'],
            ...(d ? [[a, -b, d, 'Le dénominateur est $z\\overline{z} = a^2 + b^2$, car $-(ib)^2 = +b^2$.']] : [])]
            .concat(q.options ? [] : [[b, -a, a * b, 'Tu as pris l\'inverse de chaque terme. L\'inverse d\'une somme n\'est pas la somme des inverses.'], [b, a, a * b, 'Tu as pris l\'inverse de chaque partie. L\'inverse d\'une somme n\'est pas la somme des inverses.']]), lis,
          () => 'Multiplie en haut et en bas par $\\overline{z}$ : le dénominateur est $z\\overline{z} = a^2 + b^2$.');
        }
        case 'Quotient de deux nombres complexes': {
          const [, u, v] = s.match(/frac\{([^{}]*)\}\{([^{}]*)\}/).map(lis), m = N(v), w = mul(u, [v[0], -v[1]]), t = mul(u, v);
          return deux(q, [[w[0], w[1], 1, 'C\'est le numérateur après multiplication par le conjugué. Il reste à diviser par le nouveau dénominateur.'], [t[0], t[1], m, 'Tu as multiplié le numérateur par le dénominateur lui-même. Il faut multiplier en haut et en bas par son **conjugué**.'],
            ...(v[0] * v[1] ? [[u[0] * v[1], u[1] * v[0], v[0] * v[1], 'Tu as divisé les parties réelles entre elles et les parties imaginaires entre elles. On passe par le conjugué du dénominateur.']] : [])], lis,
          (x) => (pareil(mul(x, v), lis(q.options[q.correctIndex])) ? 'Fais la preuve : en multipliant ce nombre par le dénominateur, tu dois retrouver le numérateur.' : `Fais la preuve : en multipliant ce nombre par $${alg(...v)}$, on obtient $${alg(...mul(x, v))}$, qui n'est pas le numérateur.`));
        }
        case 'Condition pour qu\'un complexe soit réel ou imaginaire pur': {
          const [, x, y] = s.match(/z = \((-?\d+) \+ mi\)\(([^()]*)\)/), [c, d] = lis(y), k = +x, reel = /est-il réel/.test(s);
          return [reel ? { a: rep(k * c, d), m: 'Cette valeur rend $z$ imaginaire pur. Pour que $z$ soit réel, quelle partie doit être nulle ?' } : { a: rep(-k * d, c), m: 'Cette valeur rend $z$ réel. Pour que $z$ soit imaginaire pur, quelle partie doit être nulle ?' },
            reel ? { a: rep(k * d, c), m: 'Reprends la résolution : quand un terme change de membre, il change de signe.' } : { a: rep(-k * c, d), m: 'As-tu bien remplacé $i^2$ par $-1$ dans le produit des deux termes en $i$ ?' }];
        }
        case 'Factoriser un polynôme de degré 3 par z − a': {
          const P = s.match(/P\(z\) = ([^$]*)\$/)[1], r = +s.match(/Le nombre \$(-?\d+)\$/)[1], D = val(P, 0), B = (val(P, 1) + val(P, -1)) / 2 - D;
          return [{ a: couple(B - r, D / r), m: 'Développe $(z - a)(z^2 + bz + c)$ : le terme en $z^2$ est $(b - a)z^2$ et la constante est $-ac$. Attention aux signes.' }, { a: couple(B, D), m: 'Tu as recopié des coefficients de $P$. Développe le produit, puis compare terme à terme.' }];
        }
        case 'Équation du second degré dans $\\mathbb{C}$': {
          const E = s.match(/l'équation \$([^$]*) = 0\$/)[1], c = val(E, 0), A = (val(E, 1) + val(E, -1)) / 2 - c, B = val(E, 1) - A - c, R = Math.sqrt(4 * A * c - B * B);
          const L = [[-B, R, 1, 'As-tu pris $\\sqrt{-\\Delta}$, puis divisé les **deux** parties du numérateur par $2a$ ?'], [-B, 2 * R, 2 * A, 'As-tu pris $\\sqrt{-\\Delta}$, puis divisé les **deux** parties du numérateur par $2a$ ?'], [B, R, 2 * A, 'Relis le début de la formule : c\'est $-b$, l\'opposé du coefficient de $z$.'],
            ...(A > 1 ? [[-B, R, 2, 'Tu as divisé par $2$. Le dénominateur est $2a$, et ici $a$ ne vaut pas $1$.']] : []), [-B, R * R, 2 * A, 'As-tu pris $\\sqrt{-\\Delta}$, puis divisé les **deux** parties du numérateur par $2a$ ?']];
          return deux(q, L, (t) => { const m = t.match(/\{(.*?) ;(.*)\\\}/); if (!m || !/i/.test(m[2])) return null; const w = lis(m[2].replace(/\\/g, '')); return [w[0], Math.abs(w[1])]; },
            (w, t) => (/emptyset/.test(t) ? 'Il n\'y a pas de solution **réelle** quand $\\Delta < 0$. Mais on cherche dans $\\mathbb{C}$.' : !w ? 'Ces deux nombres sont réels. Quand $\\Delta < 0$, la formule contient $i$.' : 'Contrôle avec la somme des solutions, $-\\dfrac{b}{a}$, et avec leur produit, $\\dfrac{c}{a}$.'));
        }
        case 'Équation avec le conjugué': {
          const m = s.match(/\$z ([+-]) (\d+)\\bar\{z\} = ([^$]*)\$/), k = (m[1] === '-' ? -1 : 1) * m[2], [A, B] = lis(m[3]);
          const L = [[A, B, 1 + k, 'As-tu traité $\\overline{z}$ comme $z$ ? Pose $z = x + iy$ et remplace $\\overline{z}$ par $x - iy$.'], [A * (1 - k), -B * (1 + k), (1 + k) * (1 - k), 'C\'est $\\overline{z}$ que tu as donné. Relis le nombre demandé.'], [A * (1 + k), B * (1 - k), (1 + k) * (1 - k), 'Regroupe de nouveau : les termes en $x$, puis les termes en $iy$, où $\\overline{z}$ apporte un signe $-$.']];
          return deux(q, L, apres, (w) => `Remplace $z$ par ce nombre dans le premier membre : on obtient $${alg(...plusC(w, [k * w[0], -k * w[1]]).map((x) => Math.round(x * 100) / 100)).replace(/\./g, '{,}')}$, et non $${m[3]}$.`);
        }
        case 'Polynôme à coefficients réels de racine complexe donnée': {
          const [p, r] = lis(s.match(/z_0 = ([^$]*)\$/)[1]);
          return [[2 * p, p * p + r * r, 'Relis le lien entre la somme des solutions et $b$ : pour $z^2 + bz + c = 0$, elle vaut $-b$.'], [2 * p, p * p - r * r, 'La somme des solutions vaut $-b$, et leur produit $z_0\\overline{z_0}$ est une somme de deux carrés.'], [-2 * p, p * p - r * r, 'Recalcule $z_0\\overline{z_0}$ : comme $i^2 = -1$, on trouve une somme de deux carrés.'], [p, r, 'Tu as recopié les parties de $z_0$. Utilise les deux solutions, $z_0$ et $\\overline{z_0}$ : leur somme, puis leur produit.']].map(([x, y, m]) => ({ a: couple(x, y), m }));
        }
        case 'Résoudre une équation de degré 3 dans ℂ': {
          const [p, r] = String(q.answer).match(/-?\d+/g).map(Number);
          return [{ a: couple(2 * p, 2 * r), m: 'As-tu divisé par $2a$ dans la formule des solutions du second degré ?' }, { a: couple(-p, r), m: 'Relis la formule du second degré : elle commence par $-b$, l\'opposé du coefficient de $z$.' }, { a: couple(p, -r), m: 'Relis la question : quelle solution faut-il choisir, d\'après le signe de sa partie imaginaire ?' }, { a: couple(p, 2 * r), m: 'Le dénominateur $2a$ divise aussi la partie imaginaire.' }];
        }
        case 'Coefficient dans un développement par le binôme': {
          const [, g, x, n, k] = s.match(/\(z ([+-]) (\d*)i\)\^(\d)[\s\S]*\$z(?:\^\{?(\d)\}?)?\$/), u = +(x || 1) * (g === '-' ? -1 : 1), m = n - (k || 1), v = Number(q.answer), c = v / (u ** m * (m === 2 ? -1 : 1));
          return [{ a: String(c), m: 'C\'est le coefficient du triangle de Pascal. Il faut encore le multiplier par la puissance du terme en $i$.' }, { a: String(u ** m * (m === 2 ? -1 : 1)), m: 'C\'est la puissance du terme en $i$. Il manque le coefficient binomial.' }].concat(Math.abs(u) === 1 ? [] : [{ a: [String(c * u), String(-c * u), String(c * u * m), String(-c * u * m)], m: `Le terme en $i$ est élevé à la puissance $${m}$ tout entier : son coefficient aussi.` }, { a: String(-v), m: 'Reprends la puissance de $i$ : que valent $i^2$ et $i^4$ ?' }]);
        }
        case 'Conjugué et partie réelle': return [{ a: '$-7$', m: 'Tu as calculé $3^2 - 4^2$. Or $(4i)^2 = -16$ : quel signe obtient-on devant $16$ ?' }, { a: '$7$', m: 'Développe : $3^2 - (4i)^2$. Que vaut $(4i)^2$ ?' }, { a: /i/, m: 'Les termes en $i$ se compensent quand on multiplie un nombre par son conjugué.' }];
        case 'Forme algébrique d\'un quotient': return [{ a: '$-1 + 5i$', m: 'C\'est le numérateur après multiplication par le conjugué. Il reste à diviser par le dénominateur.' }, { a: /^\\frac\{5/, m: 'Dans le développement du numérateur, $3i \\times i$ vaut $3i^2$ : quel est son signe ?' }, { a: '$2 - 3i$', m: 'On ne divise pas partie par partie. Multiplie en haut et en bas par $1 + i$.' }];
        case 'Équation du second degré dans C': return [{ a: /\{-2/, m: 'La formule commence par $-b$, et ici $b = -4$.' }, { a: /\{4/, m: 'Il reste à diviser par $2a$ les deux parties du numérateur.' }, { a: /9i/, m: 'On prend $\\sqrt{-\\Delta}$ avant de diviser par $2a$. Recalcule cette racine carrée.' }];
        case 'Ensemble de points dans le plan complexe': return [{ a: /diamètre/, m: 'Traduis chaque module par une distance : l\'égalité dit $AM = BM$. Les points d\'un cercle ne sont pas tous à égale distance de $A$ et de $B$.' }, { a: /droite/, m: 'Le point $A$ est sur cette droite. Vérifie-t-il $AM = BM$ ?' }, { a: /centre/, m: 'Un cercle de centre $A$ s\'écrirait $|z - z_A| = 4$. Ici, on compare deux distances.' }];
        case 'Affixe d\'un vecteur': return [{ a: '$-3 - 4i$', m: 'Tu as calculé $z_A - z_B$, l\'affixe de $\\overrightarrow{BA}$. On soustrait l\'origine à l\'extrémité.' }, { a: '$5$', m: 'C\'est la longueur $AB$, un module. On demande l\'affixe du vecteur.' }, { a: '$3 - 4i$', m: 'Reprends la partie imaginaire : on soustrait $-2$, un nombre négatif.' }];
        default: return [];
      }
    },

    familles_TX1() {
      return {
        1: [
          () => { // lecture graphique
            const [a, b] = cherche(() => [rnd(-4, 4, [0]), rnd(-3, 3, [0])], ([x, y]) => Math.abs(x) !== Math.abs(y) && Math.abs(x) <= 4), autres = melange([[b, a], [-a, b], [a, -b], [-a, -b]].filter(([, y]) => Math.abs(y) <= 3)).slice(0, 2);
            const noms = melange(['A', 'B', 'E']), P = [[a, b], ...autres].map(([x, y], i) => [x, y, noms[i]]), Z = P[0];
            return exo({
              title: 'Lire une affixe dans le plan complexe', skill: 'Associer un point à son affixe',
              statement: `Dans le plan complexe, quelle est l'affixe du point $${Z[2]}$ ?${repere({ x: [-5, 5], y: [-4, 4], pasX: 1, pasY: 1, l: 290, norme: true, points: P })}${CPL.trim()}`, answer: couple(a, b),
              hint1: 'Le point d\'affixe $a + ib$ a pour coordonnées $(a ; b)$.', hint2: 'La partie réelle se lit sur l\'axe horizontal, la partie imaginaire sur l\'axe vertical.',
              solution: `Le point $${Z[2]}$ a pour coordonnées $(${a} ; ${b})$. Son affixe est donc $${alg(a, b)}$.`,
              fautes: [...(pareil(autres[0], [b, a]) || pareil(autres[1], [b, a]) ? [] : [{ a: couple(b, a), m: 'Tu as lu d\'abord l\'axe vertical. La partie réelle est l\'abscisse, sur l\'axe horizontal.' }]), ...P.slice(1).map(([x, y, n]) => ({ a: couple(x, y), m: `C'est l'affixe du point $${n}$. As-tu lu l'abscisse d'abord, avec son signe ?` }))]
            });
          },
          () => { // réel, imaginaire pur, ni l'un ni l'autre
            const pur = Math.random() < 0.5, [a, b, c, d, e, f] = [rnd(2, 9), rnd(2, 9), rnd(2, 9), rnd(2, 6), rnd(2, 6), rnd(2, 9)], s = pick([1, -1]);
            const T = [
              [`$${s * a}i$`, 1, `Sa partie réelle est nulle.`], [`$(${d}i)^2$`, 0, `$(${d}i)^2 = ${-d * d}$.`], [`$${b}i^2$`, 0, `$${b}i^2 = ${-b}$.`], [`$${c}i^3$`, 1, `$i^3 = -i$, donc ce nombre vaut $${-c}i$.`],
              [`$i(${e} ${s > 0 ? '+' : '-'} ${f}i)$`, 2, `Ce nombre vaut $${alg(-s * f, e)}$ : aucune de ses deux parties n'est nulle.`], [`$${alg(s * a, -b)}$`, 2, 'Aucune de ses deux parties n\'est nulle.'],
              [`$(${c} + ${d}i) - ${c}$`, 1, `Ce nombre vaut $${d}i$.`], [`$(${e} + ${b}i) + (${e} - ${b}i)$`, 0, `Ce nombre vaut $${2 * e}$.`], [`$${d}i \\times ${s * e}i$`.replace('-' + e + 'i', `(${-e}i)`), 0, `Ce nombre vaut $${s * d * e}i^2 = ${-s * d * e}$.`]
            ];
            const L = cherche(() => melange(T).slice(0, 5), (l) => { const n = l.filter((x) => x[1] === (pur ? 1 : 0)).length; return n >= 1 && n <= 3 && l.some((x) => x[1] === (pur ? 0 : 1)) && l.some((x) => x[1] === 2); });
            return multi({
              titre: 'Reconnaître un réel ou un imaginaire pur', competence: 'Reconnaître un réel ou un imaginaire pur',
              sujet: 'Voici cinq nombres complexes.', question: `Quels nombres sont des ${pur ? 'imaginaires purs' : 'réels'} ?`, propositions: L.map(([t, v, p]) => ({ t, v: v === (pur ? 1 : 0), p })),
              indice: 'Écris chaque nombre sous la forme $a + ib$.', indice2: `Un ${pur ? 'imaginaire pur a une partie réelle' : 'réel a une partie imaginaire'} nulle. Pense à remplacer $i^2$ par $-1$.`
            });
          },
          () => { // puissance de i
            const [n, k] = cherche(() => [rnd(6, 60), rnd(-9, 9, [-1, 0, 1])], ([x]) => x !== 39), r = n % 4, V = (j) => mul([k, 0], [[1, 0], [0, 1], [-1, 0], [0, -1]][j]), A = (j) => `$${alg(...V(j))}$`;
            return qcm({
              title: 'Simplifier une puissance de i', skill: 'Utiliser les puissances de i',
              statement: `Écrire $${k}i^{${n}}$ sous forme algébrique.`, bon: A(r),
              faux: [0, 1, 2, 3].filter((j) => j !== r).map((j) => [A(j), `Ce serait juste avec $i^{${n}} = ${['1', 'i', '-1', '-i'][j]}$, c'est-à-dire si le reste de la division de $${n}$ par $4$ était $${j}$. Refais cette division.`]),
              hint1: 'Les puissances de $i$ se répètent : $i^4 = 1$.', hint2: `Quel est le reste de la division de $${n}$ par $4$ ?`,
              solution: `$${n} = 4 \\times ${(n - r) / 4}${r ? ` + ${r}` : ''}$, donc $i^{${n}} = (i^4)^{${(n - r) / 4}}${r ? ` \\times ${r === 1 ? 'i' : `i^${r}`}` : ''} = ${['1', 'i', '-1', '-i'][r]}$.\n\nOn multiplie par $${k}$ : le nombre est égal à ${A(r)}.`
            });
          },
          () => { // z² = k
            const t = pick([0, 0, 0, 1, 1, 2, 2]), n = t === 1 ? pick([2, 3, 6, 7, 10, 11, 13, 15]) : rnd(5, 11), K = t === 1 ? -n : t ? n * n : -n * n, W = (x, y = '') => `$${x.startsWith('-') ? x : `-${x}`}$ et $${x.replace('-', '')}$${y}`;
            const R = t === 1 ? `i\\sqrt{${n}}` : t ? String(n) : `${n}i`, reels = t === 1 ? `\\sqrt{${n}}` : String(n), S = (x) => W(x);
            const faux = t === 2
              ? [[S(`${n}i`), `$(${n}i)^2 = -${n * n}$ : le carré d'un imaginaire pur non nul est négatif.`], [`$${n}$ seulement`, 'Un nombre et son opposé ont le même carré.'], [S(String(n * n)), `Élève ces nombres au carré : retrouves-tu $${n * n}$ ?`], [S(`${n * n}i`), `Élève ces nombres au carré : retrouves-tu $${n * n}$ ?`]]
              : [[S(reels), `Le carré d'un réel est positif. Il ne peut pas être égal à $${K}$.`], [`$${R}$ seulement`, 'Un nombre et son opposé ont le même carré.'], ['Aucune solution', 'C\'est vrai dans $\\mathbb{R}$. Mais on cherche dans $\\mathbb{C}$, où $i^2 = -1$.'], [S(t === 1 ? `${n}i` : `${n * n}i`), `Élève ces nombres au carré : retrouves-tu $${K}$ ?`]];
            return qcm({
              title: 'Résoudre z² = k dans ℂ', skill: 'Résoudre une équation du type z² = k',
              statement: `Quelles sont les solutions, dans $\\mathbb{C}$, de l'équation $z^2 = ${K}$ ?`, bon: S(R), faux: melange(faux),
              hint1: 'Peux-tu écrire le second membre comme le carré d\'un nombre complexe ?', hint2: 'Pour $r > 0$ : $(i\\sqrt{r})^2 = -r$ et $(\\sqrt{r})^2 = r$.',
              solution: `$${K} = ${t === 2 ? `${n}^2` : `(${R})^2`}$. L'équation s'écrit donc $(z - ${R})(z + ${R}) = 0$.\n\nUn produit est nul si et seulement si l'un des facteurs est nul : les solutions sont ${S(R)}.`
            });
          }
        ],
        2: [
          () => { // (c + di)z + w = u
            const [v, z, w] = cherche(() => [[rnd(-4, 4, [0]), rnd(-4, 4, [0])], [rnd(-4, 4), rnd(-4, 4)], [rnd(-6, 6, [0]), rnd(-6, 6, [0])]], ([p, q, k]) => N(q) > 1 && N(p) > 2 && !pareil(p, [2, -1]) && q[0] !== q[1] && N(plusC(mul(p, q), k)) > 0 && Math.abs(mul(p, q)[0]) < 20);
            const p = mul(v, z), u = plusC(p, w), m = N(v), cj = [v[0], -v[1]], num = mul(p, cj), sans = mul(u, cj), aj = mul(plusC(u, w), cj), t = mul(p, v);
            return exo({
              title: 'Équation du premier degré dans ℂ', skill: 'Résoudre une équation du type az + b = c',
              statement: `Résoudre dans $\\mathbb{C}$ l'équation $(${alg(...v)})z ${suite(...w)} = ${alg(...u)}$.${CPL}`, answer: couple(...z),
              hint1: 'Isole d\'abord le terme en $z$, comme dans une équation réelle.', hint2: `On obtient $(${alg(...v)})z = ${alg(...p)}$. Comment écrire le quotient sous forme algébrique ?`,
              solution: `On soustrait $${alg(...w)}$ aux deux membres : $(${alg(...v)})z = ${alg(...p)}$.\n\nComme $${alg(...v)} \\neq 0$, on divise, puis on multiplie en haut et en bas par le conjugué :\n$$\\begin{aligned} z &= \\frac{${alg(...p)}}{${alg(...v)}} \\\\ &= \\frac{(${alg(...p)})(${alg(...cj)})}{${m}} \\\\ &= \\frac{${alg(...num)}}{${m}} = ${alg(...z)} \\end{aligned}$$`,
              fautes: [{ a: couple(...sans, m), m: `As-tu oublié le terme $${alg(...w)}$ ? Il faut le retirer des deux membres avant de diviser.` }, { a: couple(...aj, m), m: `Tu as ajouté $${alg(...w)}$ au second membre. Pour l'éliminer à gauche, on le soustrait.` }, { a: couple(...p), m: 'C\'est le second membre une fois le terme en $z$ isolé. Il reste à diviser.' },
                { a: couple(...num), m: 'C\'est le numérateur après multiplication par le conjugué. Il reste à diviser par le dénominateur.' }, { a: couple(...t, m), m: 'As-tu multiplié par le dénominateur lui-même ? On multiplie en haut et en bas par son **conjugué**.' }]
            });
          },
          () => { // distance
            const [A, B] = cherche(() => [[rnd(-6, 6), rnd(-6, 6, [0])], [rnd(-6, 6, [0]), rnd(-6, 6)]], ([x, y]) => { const [d, e] = moinsC(y, x), n = d * d + e * e; return d * e !== 0 && Math.abs(d) !== Math.abs(e) && n < 90 && rac(n)[0] ** 2 !== n + 1 && ![0, n, Math.abs(d * d - e * e), (Math.abs(d) + Math.abs(e)) ** 2].includes(N(plusC(x, y))) && !pareil(x, [-2, 1]) && (rac(n)[1] === 1 || rac(n)[0] > 1 || Math.random() < 0.5); });
            const [d, e] = moinsC(B, A), n = d * d + e * e, S = N(plusC(A, B)), D = Math.abs(d * d - e * e);
            return exo({
              title: 'Distance entre deux points du plan complexe', skill: 'Calculer une distance avec un module',
              statement: `Dans le plan complexe, $A$ a pour affixe $z_A = ${alg(...A)}$ et $B$ a pour affixe $z_B = ${alg(...B)}$. Calculer la valeur exacte de la distance $AB$.\n\n*Écrire un entier ou une racine carrée simplifiée, par exemple 5√3.*`, answer: racR(n), acceptedAnswers: [`√${n}`],
              hint1: '$AB = |z_B - z_A|$.', hint2: 'Calcule d\'abord $z_B - z_A$, puis utilise $|a + ib| = \\sqrt{a^2 + b^2}$.',
              solution: `La distance $AB$ est le module de l'affixe du vecteur $\\overrightarrow{AB}$.\n\n$z_B - z_A = (${alg(...B)}) - (${alg(...A)}) = ${alg(d, e)}$.\n\n$AB = |{${alg(d, e)}}| = \\sqrt{${par(d)}^2 + ${par(e)}^2}$.\n\nDonc $AB = \\sqrt{${n}}${racT(n) === `\\sqrt{${n}}` ? '' : ` = ${racT(n)}`}$.`,
              fautes: [{ a: String(n), m: 'C\'est $AB^2$. Le module contient une racine carrée.' }, { a: [racR(S), `√${S}`], m: 'As-tu ajouté les deux affixes ? Le vecteur $\\overrightarrow{AB}$ a pour affixe $z_B - z_A$.' }, { a: String(Math.abs(d) + Math.abs(e)), m: 'La racine d\'une somme n\'est pas la somme des racines : additionne d\'abord les deux carrés.' }, ...(D ? [{ a: [racR(D), `√${D}`], m: 'As-tu élevé $i$ au carré avec la partie imaginaire ? Dans le module, on prend le réel $b$, sans $i$.' }] : [])]
            });
          },
          () => { // affirmations sur un complexe
            const [a, b] = cherche(() => [rnd(-7, 7, [0]), rnd(-7, 7, [0])], ([x, y]) => Math.abs(x) !== Math.abs(y) && !(Math.abs(x) === 3 && Math.abs(y) === 4)), v = () => Math.random() < 0.5;
            const F = [
              (x) => [`$\\text{Im}(z) = ${x ? b : im(b)}$`, `La partie imaginaire est le réel $${b}$, sans $i$.`],
              (x) => [`$z\\overline{z} = ${x ? a * a + b * b : a * a - b * b}$`, `$z\\overline{z} = ${par(a)}^2 + ${par(b)}^2 = ${a * a + b * b}$.`],
              (x) => [`$z + \\overline{z} = ${x ? 2 * a : im(2 * b)}$`, `$z + \\overline{z} = 2\\,\\text{Re}(z) = ${2 * a}$.`],
              (x) => [`$z^2 = ${alg(x ? a * a - b * b : a * a + b * b, 2 * a * b)}$`, `$z^2 = ${a * a} ${suite(0, 2 * a * b)} - ${b * b}$, soit $${alg(a * a - b * b, 2 * a * b)}$.`],
              (x) => [`$iz = ${x ? alg(-b, a) : alg(b, a)}$`, `$iz = ${im(a)} ${plus(b)}i^2 = ${alg(-b, a)}$.`.replace('+ 1i^2', '+ i^2').replace('- 1i^2', '- i^2')],
              (x) => [`Les points d'affixes $z$ et $\\overline{z}$ sont symétriques par rapport à l'axe des ${x ? 'abscisses' : 'ordonnées'}.`, 'Ces deux points ont la même abscisse et des ordonnées opposées : ils sont symétriques par rapport à l\'axe des abscisses.']
            ];
            const L = cherche(() => melange(F).slice(0, 5).map((f) => { const x = v(); return [x, ...f(x)]; }), (l) => { const n = l.filter((x) => x[0]).length; return n >= 1 && n <= 4; });
            return multi({
              titre: 'Affirmations sur un nombre complexe', competence: 'Distinguer partie imaginaire, conjugué et carré',
              sujet: `Soit $z = ${alg(a, b)}$.`, question: 'Quelles affirmations sont vraies ?', propositions: L.map(([x, t, p]) => ({ t, v: x, p })),
              indice: 'Refais chaque calcul à partir de $z$, sans te fier à l\'allure du résultat.', indice2: 'Écris $\\overline{z}$, puis développe chaque produit en remplaçant $i^2$ par $-1$.'
            });
          }
        ],
        3: [
          () => { // propriétés du conjugué
            const [A, B] = cherche(() => [rnd(-9, 9, [0]), rnd(-9, 9, [0])], ([x, y]) => Math.abs(x) !== Math.abs(y)), W = alg(A, B), k = rnd(0, 4), u = [rnd(-4, 4), rnd(1, 5)];
            const D = `Deux nombres complexes $z$ et $w$ vérifient `;
            const [enonce, r, h, sol, bad] = [
              () => [`$P$ est un polynôme à coefficients **réels**, et $P(${alg(...u)}) = ${W}$. Calculer $P(${alg(u[0], -u[1])})$.`, [A, -B], `Quel est le lien entre $${alg(...u)}$ et $${alg(u[0], -u[1])}$ ?`, `$${alg(u[0], -u[1])}$ est le conjugué de $${alg(...u)}$. Comme les coefficients de $P$ sont réels, ils sont égaux à leur conjugué, et $P(\\overline{z}) = \\overline{P(z)}$.\n\nDonc $P(${alg(u[0], -u[1])}) = \\overline{${W}} = ${alg(A, -B)}$.`],
              () => [`${D}$z\\,\\overline{w} = ${W}$. Calculer $z\\,\\overline{w} + \\overline{z}\\,w$.`, [2 * A, 0], 'Compare $\\overline{z}\\,w$ et le conjugué de $z\\,\\overline{w}$.', `Le conjugué de $z\\,\\overline{w}$ est $\\overline{z}\\,w$, car le conjugué de $\\overline{w}$ est $w$. Donc $\\overline{z}\\,w = ${alg(A, -B)}$.\n\nLa somme vaut $(${W}) + (${alg(A, -B)}) = ${2 * A}$.`],
              () => [`${D}$z\\,\\overline{w} = ${W}$. Calculer $z\\,\\overline{w} - \\overline{z}\\,w$.`, [0, 2 * B], 'Compare $\\overline{z}\\,w$ et le conjugué de $z\\,\\overline{w}$.', `Le conjugué de $z\\,\\overline{w}$ est $\\overline{z}\\,w$, car le conjugué de $\\overline{w}$ est $w$. Donc $\\overline{z}\\,w = ${alg(A, -B)}$.\n\nLa différence vaut $(${W}) - (${alg(A, -B)}) = ${im(2 * B)}$.`],
              () => [`${D}$zw = ${W}$. Calculer $i\\,\\overline{z}\\,\\overline{w}$.`, [B, A], 'Que vaut $\\overline{z}\\,\\overline{w}$ ?', `Le produit des conjugués est le conjugué du produit : $\\overline{z}\\,\\overline{w} = \\overline{zw} = ${alg(A, -B)}$.\n\nDonc $i\\,\\overline{z}\\,\\overline{w} = i(${alg(A, -B)}) = ${alg(B, A)}$.`],
              () => [`Un nombre complexe $z$ vérifie $z^2 = ${W}$. Calculer $(i\\,\\overline{z})^2$.`, [-A, B], 'Que vaut $\\overline{z}^{\\,2}$ ?', `Le carré du conjugué est le conjugué du carré : $\\overline{z}^{\\,2} = \\overline{z^2} = ${alg(A, -B)}$. De plus, $i^2 = -1$.\n\nDonc $(i\\,\\overline{z})^2 = -(${alg(A, -B)}) = ${alg(-A, B)}$.`]
            ][k]();
            return exo({
              title: 'Conjuguer sans refaire le calcul', skill: 'Utiliser les propriétés du conjugué',
              statement: `${enonce}${CPL}`, answer: couple(...r), hint1: 'Le conjugué d\'un produit est le produit des conjugués. De même pour une somme ou une puissance.', hint2: h, solution: sol,
              fautes: [{ a: couple(A, B), m: `C'est la valeur donnée dans l'énoncé. ${k ? 'Quel est l\'effet des conjugués dans l\'expression demandée ?' : 'Mais $P$ est calculé en deux nombres différents : quel lien y a-t-il entre eux ?'}` }, ...(k > 0 ? [{ a: couple(A, -B), m: 'C\'est le conjugué du nombre donné. Relis l\'expression demandée : elle contient une opération de plus.' }] : []),
                ...(k === 1 || k === 2 ? [{ a: k === 1 ? couple(2 * A, 2 * B) : '(0;0)', m: `As-tu compté $\\overline{z}\\,w$ comme $z\\,\\overline{w}$ ? Ces deux nombres sont conjugués, pas égaux.` }, { a: k === 1 ? couple(0, 2 * B) : couple(2 * A, 0), m: `L'énoncé demande une ${k === 1 ? 'somme' : 'différence'} : relis le signe entre les deux produits.` }] : []),
                ...(k === 3 ? [{ a: couple(-B, A), m: 'As-tu bien fait les deux étapes : conjuguer $zw$, puis remplacer $i^2$ par $-1$ dans le produit par $i$ ?' }, { a: couple(-B, -A), m: 'Reprends le produit par $i$ : que devient $i \\times i$ ?' }] : []), ...(k === 4 ? [{ a: couple(-A, -B), m: 'C\'est l\'opposé du nombre donné. As-tu pensé à conjuguer ?' }] : [])]
            });
          },
          () => { // parallélogramme
            const [A, B, E, D] = cherche(() => { const [x, y, t] = [0, 1, 2].map(() => [rnd(-4, 5), rnd(-4, 5)]); return [x, y, t, moinsC(plusC(x, t), y)]; }, ([x, y, t, d]) => { const [p, q] = [moinsC(y, x), moinsC(t, y)], det = p[0] * q[1] - p[1] * q[0]; return [0, 1].every((j) => { const l = [x, y, t, d].map((z) => z[j]); return Math.max(1, ...l) - Math.min(-1, ...l) <= 7; }) && Math.abs(det) >= 6 && Math.abs(d[0]) <= 5 && Math.abs(d[1]) <= 5 && d[0] * d[1] !== 0 && d[0] !== d[1] && [x, y, t].every((z) => z[1] !== 0) && Math.min(N(p), N(q)) > 3; });
            const X = [A, B, E, D].map((z) => z[0]), Y = [A, B, E, D].map((z) => z[1]), v = moinsC(B, A);
            return exo({
              title: 'Quatrième sommet d\'un parallélogramme', skill: 'Utiliser l\'affixe d\'un vecteur',
              statement: `Dans le plan complexe, les points $A$, $B$ et $C$ ont pour affixes $z_A = ${alg(...A)}$, $z_B = ${alg(...B)}$ et $z_C = ${alg(...E)}$. Quelle est l'affixe du point $D$ tel que $ABCD$ soit un parallélogramme ?${CPL}`, answer: couple(...D),
              hint1: 'Quelle égalité de vecteurs caractérise le parallélogramme $ABCD$ ? Fais un croquis en tournant de $A$ vers $B$, puis $C$, puis $D$.', hint2: `$\\overrightarrow{AB} = \\overrightarrow{DC}$, et $\\overrightarrow{AB}$ a pour affixe $${alg(...v)}$.`,
              solution: `$ABCD$ est un parallélogramme si et seulement si $\\overrightarrow{AB} = \\overrightarrow{DC}$, c'est-à-dire $z_B - z_A = z_C - z_D$.\n\nDonc $z_D = z_C - (z_B - z_A) = (${alg(...E)}) - (${alg(...v)}) = ${alg(...D)}$.${repere({ x: [Math.min(-1, ...X) - 1, Math.max(1, ...X) + 1], y: [Math.min(-1, ...Y) - 1, Math.max(1, ...Y) + 1], l: 240, pasX: 1, pasY: 1, norme: true, points: [[...A, 'A'], [...B, 'B'], [...E, 'C'], [...D, 'D', C.rouge]], plus: ({ X: x, Y: y }) => polygone([A, B, E, D].map((z) => [x(z[0]), y(z[1])]), { fond: C.bleu, f: 0.12, c: C.bleu, w: 1.8 }) + [[A, B], [B, E], [E, D], [D, A]].map(([u, w]) => trait(x(u[0]), y(u[1]), x(w[0]), y(w[1]), { c: C.bleu, w: 1.8 })).join('') })}`,
              fautes: [{ a: couple(...plusC(v, E)), m: 'Avec ce point, c\'est $ABDC$ qui est un parallélogramme. Fais un croquis et respecte l\'ordre des lettres.' }, { a: couple(...moinsC(plusC(A, B), E)), m: 'Avec ce point, $A$ et $B$ ne sont pas voisins comme le demande l\'ordre $ABCD$. Écris une égalité de vecteurs.' }, { a: couple(...v), m: 'C\'est l\'affixe du vecteur $\\overrightarrow{AB}$. Elle sert à trouver celle de $D$.' }, { a: couple(...moinsC(E, B)), m: 'C\'est l\'affixe du vecteur $\\overrightarrow{BC}$. Elle sert à trouver celle de $D$.' }]
            });
          },
          () => { // discriminant et paramètre
            const t = pick([0, 0, 1, 1, 2]), n = rnd(2, 9), s = pick([1, -1]), [k, c] = cherche(() => [rnd(1, 7), t === 2 ? rnd(-9, 9, [0]) : 0], ([x, y]) => !(x === 4 && y === 0) && x * x !== y && x * x - y !== 4 * x * x - y), O = { title: 'Paramètre et solutions non réelles', skill: 'Relier le signe du discriminant à la nature des solutions', answerType: 'intervalle' };
            const Q = (e) => `Pour quelles valeurs du réel $m$ l'équation $${e} = 0$ a-t-elle, dans $\\mathbb{C}$, deux solutions **non réelles** ?\n\n*Écrire un intervalle, par exemple ]-1 ; 4] ou [3 ; +∞[.*`, H = 'De quoi dépend la nature des solutions d\'une équation du second degré à coefficients réels ?';
            if (!t) {
              return exo({
                ...O, statement: Q(`z^2 ${s > 0 ? '+' : '-'} mz + ${n * n}`), answer: `]${-2 * n};${2 * n}[`, hint1: H, hint2: `Ici, $\\Delta = m^2 - ${4 * n * n}$.`,
                solution: `L'équation a deux solutions non réelles si et seulement si $\\Delta < 0$.\n\n$\\Delta = m^2 - 4 \\times ${n * n} = m^2 - ${4 * n * n} = (m - ${2 * n})(m + ${2 * n})$. Ce trinôme est strictement négatif entre ses racines $-${2 * n}$ et $${2 * n}$.\n\nL'ensemble cherché est $]-${2 * n} ; ${2 * n}[$.`,
                fautes: [{ a: `[${-2 * n};${2 * n}]`, m: 'Aux bornes, $\\Delta = 0$ : l\'équation a alors une seule solution, réelle.' }, { a: [`]${-n};${n}[`, `[${-n};${n}]`], m: 'Dans $\\Delta = b^2 - 4ac$, il y a un facteur $4$. L\'as-tu compté ?' }, { a: [`]${-4 * n * n};${4 * n * n}[`, `]-∞;${4 * n * n}[`], m: `As-tu résolu $m < ${4 * n * n}$ ? L'inéquation porte sur $m^2$.` }, { a: `]-∞;${2 * n}[`, m: `Essaie $m = ${-2 * n - 1}$ : quel est alors le signe de $\\Delta$ ?` }]
              });
            }
            const b = 2 * k * s, B = k * k - c;
            return exo({
              ...O, statement: Q(`z^2 ${plus(b)}z + m${c ? ` ${plus(c)}` : ''}`), answer: `]${B};+∞[`, hint1: H, hint2: `Ici, $\\Delta = ${par(b)}^2 - 4${c ? `(m ${plus(c)})` : 'm'}$.`,
              solution: `L'équation a deux solutions non réelles si et seulement si $\\Delta < 0$.\n\n$\\Delta = ${par(b)}^2 - 4${c ? `(m ${plus(c)}) = ${b * b} - 4m ${plus(-4 * c)}$, soit $${b * b - 4 * c}` : `m = ${b * b}`} - 4m$. On résout $${b * b - 4 * c} - 4m < 0$, soit $4m > ${b * b - 4 * c}$, donc $m > ${B}$.\n\nL'ensemble cherché est $]${B} ; +\\infty[$.`,
              fautes: [{ a: `[${B};+∞[`, m: 'À la borne, $\\Delta = 0$ : l\'équation a alors une seule solution, réelle.' }, { a: [`]-∞;${B}[`, `]-∞;${B}]`], m: 'Contrôle avec une valeur de $m$ de ton intervalle : quel est le signe de $\\Delta$ ?' }, { a: [`]${b * b - c};+∞[`, `]${4 * k * k - 4 * c};+∞[`], m: 'Dans $\\Delta = b^2 - 4ac$, la constante est multipliée par $4$. En as-tu tenu compte jusqu\'au bout ?' }, ...(c ? [{ a: `]${k * k + c};+∞[`, m: `Reprends le signe de $${c}$ quand tu isoles $m$.` }, { a: `]${k * k};+∞[`, m: 'La constante de l\'équation n\'est pas $m$ seul. Relis-la en entier.' }] : [])]
            });
          }
        ],
        4: [
          () => { // démonstrations
            const o = pick([
              { sujet: 'Soit $a$, $b$, $c$ trois réels et $z_0$ une solution de $az^2 + bz + c = 0$. On veut démontrer que $\\overline{z_0}$ est aussi une solution.', retenir: 'Si les coefficients sont réels, les solutions non réelles vont par deux, conjuguées.',
                etapes: ['On sait que $a{z_0}^2 + bz_0 + c = 0$.', 'On prend le conjugué des deux membres : $\\overline{a{z_0}^2 + bz_0 + c} = \\overline{0} = 0$.', 'On conjugue terme à terme : $\\overline{a}\\,\\overline{z_0}^{\\,2} + \\overline{b}\\,\\overline{z_0} + \\overline{c} = 0$.', 'Les trois coefficients étant réels, il reste $a\\,\\overline{z_0}^{\\,2} + b\\,\\overline{z_0} + c = 0$.', 'Cette dernière égalité dit que $\\overline{z_0}$ est solution.'] },
              { sujet: 'Soit $z$ un nombre complexe de module $1$. On veut démontrer que $\\dfrac{1}{z} = \\overline{z}$.', retenir: 'L\'inverse d\'un nombre complexe de module $1$ est son conjugué.',
                etapes: ['On sait que $|z| = 1$, donc $|z|^2 = 1$.', 'Or $|z|^2 = z\\,\\overline{z}$. On en déduit $z\\,\\overline{z} = 1$.', 'Ce produit n\'est pas nul, donc $z \\neq 0$.', 'On peut ainsi diviser par $z$ les deux membres : $\\overline{z} = \\dfrac{1}{z}$.'] },
              { sujet: 'Soit $w$ un nombre complexe non nul. On veut démontrer que $\\overline{\\left(\\dfrac{1}{w}\\right)} = \\dfrac{1}{\\overline{w}}$.', retenir: 'Le conjugué d\'un inverse est l\'inverse du conjugué.',
                etapes: ['Par définition de l\'inverse, $w \\times \\dfrac{1}{w} = 1$.', 'On prend le conjugué des deux membres : $\\overline{w \\times \\dfrac{1}{w}} = \\overline{1} = 1$.', 'Le conjugué d\'un produit est le produit des conjugués : $\\overline{w} \\times \\overline{\\left(\\dfrac{1}{w}\\right)} = 1$.', 'Le second facteur est donc l\'inverse du premier : c\'est l\'égalité cherchée.'] },
              { sujet: 'Soit $P(z) = pz^3 + qz^2 + rz + s$ et $a$ un nombre tel que $P(a) = 0$. On veut démontrer que $P(z)$ se factorise par $z - a$.', retenir: 'Connaître une racine $a$ permet de factoriser par $z - a$.',
                etapes: ['Comme $P(a) = 0$, on peut écrire $P(z) = P(z) - P(a)$.', 'On regroupe les termes de même degré : $P(z) = p(z^3 - a^3) + q(z^2 - a^2) + r(z - a)$.', 'Dans cette somme, chaque parenthèse contient le facteur $z - a$, par exemple $z^2 - a^2 = (z - a)(z + a)$.', 'On met ce facteur commun en évidence : $P(z) = (z - a)Q(z)$, où $Q(z)$ est un polynôme.'] }
            ]);
            return ordre({ titre: 'Démonstration sur les complexes à reconstituer', competence: 'Rédiger une démonstration sur les nombres complexes', indice: 'Commence par l\'étape qui n\'utilise que l\'hypothèse. Cherche ensuite ce que chaque étape reprend de la précédente.', ...o });
          },
          () => { // polynôme réel, deux racines connues
            const { p, q, r, k, t } = cherche(() => ({ p: rnd(-3, 3, [0]), q: rnd(1, 4), r: rnd(-4, 4, [0]), k: pick([1, 1, 2, 3]), t: rnd(-3, 3, [0]) }), (x) => x.t !== x.r && new Set([1, 1 / x.k, ((x.t - x.p) ** 2 - x.q ** 2) / ((x.t - x.p) ** 2 + x.q ** 2), (x.t + x.r) / (x.t - x.r), ((x.t + x.p) ** 2 + x.q ** 2) / ((x.t - x.p) ** 2 + x.q ** 2), 1 / x.k / (x.t - x.r)].map((y) => Math.round(y * 1e6))).size === (x.k > 1 ? 6 : 5) && x.t !== x.p && x.t !== -x.r && Math.abs(x.t - x.p) !== x.q && Math.abs(x.k * (x.t - x.r) * ((x.t - x.p) ** 2 + x.q ** 2)) < 250);
            const v = k * (t - r) * ((t - p) ** 2 + q * q), K = k === 1 ? '' : k, a = t - r, b = t - p, F = (x) => (x > 0 ? `(z - ${x})` : `(z + ${-x})`), T = poly([1, -2 * p, p * p + q * q], 'z');
            return exo({
              title: 'Polynôme réel dont on connaît deux racines', skill: 'Utiliser les racines conjuguées et la factorisation',
              statement: `Un polynôme $P$ de degré $3$ est à coefficients **réels**, et son coefficient de $z^3$ est $${k}$. Deux de ses racines sont $${r}$ et $${alg(p, q)}$. Calculer $P(${t})$.`, answer: String(v),
              hint1: 'Les coefficients sont réels : que peut-on dire de la troisième racine ?', hint2: `La troisième racine est $${alg(p, -q)}$. Écris $P(z)$ comme un produit de trois facteurs, sans oublier son coefficient de $z^3$.`,
              solution: `Les coefficients de $P$ sont réels, donc le conjugué $${alg(p, -q)}$ est aussi une racine. On les a toutes, car $P$ est de degré $3$.\n\nLes deux racines conjuguées ont pour somme $${2 * p}$ et pour produit $${p * p + q * q}$. Donc :\n$$P(z) = ${K}${F(r)}(${T})$$\nPour $z = ${t}$, les deux parenthèses valent $${a}$ et $${b * b + q * q}$.\n\n$P(${t}) = ${k === 1 ? '' : `${k} \\times `}${k === 1 ? a : par(a)} \\times ${b * b + q * q} = ${v}$.`,
              fautes: [...(k > 1 ? [{ a: String(v / k), m: `Relis l'énoncé : le coefficient de $z^3$ est $${k}$. Apparaît-il dans ta factorisation ?` }] : []), { a: String(k * a * (b * b - q * q)), m: 'Reprends le produit des deux racines conjuguées : $(a + ib)(a - ib) = a^2 + b^2$, une somme de deux carrés.' }, { a: String(k * (t + r) * (b * b + q * q)), m: `Une racine $${r}$ donne le facteur $z - ${par(r)}$. Vérifie le signe.` },
                { a: String(k * a * ((t + p) ** 2 + q * q)), m: 'Un trinôme dont les racines ont pour somme $S$ et pour produit $R$ s\'écrit $z^2 - Sz + R$. Vérifie le signe devant $z$.' }, { a: String(b * b + q * q), m: 'C\'est la valeur du facteur qui vient des racines conjuguées. Il manque le reste du produit.' }]
            });
          },
          () => { // |z - zA| = |z - zB| sur un axe
            const reel = Math.random() < 0.6, x = cherche(() => { const A = [rnd(-5, 5, [0]), rnd(-5, 5, [0])], B = [rnd(-5, 5, [0]), rnd(-5, 5, [0])], i = reel ? 0 : 1; return { A, B, n: N(B) - N(A), d: 2 * (B[i] - A[i]), i }; }, ({ A, B, n, d, i }) => d !== 0 && A[1 - i] !== B[1 - i] && n !== 0 && (n % d === 0 || (2 * n) % d === 0) && Math.abs(n / d) < 12 && Math.abs(2 * n / d) !== Math.abs(A[i] + B[i]) && A[i] + B[i] !== 0 && !(A[0] === 2 && A[1] === -1)), { A, B, i } = x;
            const [n, d] = x.d < 0 ? [-x.n, -x.d] : [x.n, x.d], sg = (z) => `z ${suite(-z[0], -z[1])}`, L = reel ? 'x' : 'y', o = 1 - i, C2 = (z) => `(${L} ${plus(-z[i])})^2 + ${z[o] ** 2}`, dv = (z) => `${plus(-2 * z[i])}${L} ${plus(N(z))}`;
            return exo({
              title: 'Point équidistant sur un axe', skill: 'Interpréter une égalité de modules',
              statement: `Un seul nombre ${reel ? 'réel $z$' : 'imaginaire pur $z = iy$ ($y$ réel)'} vérifie\n$$|${sg(A)}| = |${sg(B)}|$$\n${reel ? 'Lequel ?' : 'Combien vaut $y$ ?'}\n\n*Écrire un entier ou une fraction irréductible, par exemple -7/3.*`, answer: rep(n, d),
              hint1: 'Chaque module est une distance entre le point $M$ d\'affixe $z$ et un point fixe. Lesquels ?', hint2: `Remplace $z$ par ${reel ? 'un réel $x$' : '$iy$'}, puis écris l'égalité des carrés des deux modules.`,
              solution: `Soit $A$ d'affixe $${alg(...A)}$ et $B$ d'affixe $${alg(...B)}$. L'égalité dit que $AM = BM$ : $M$ est le point où la médiatrice de $[AB]$ coupe l'axe des ${reel ? 'abscisses' : 'ordonnées'}.\n\nAvec $z = ${reel ? 'x' : 'iy'}$, on écrit $AM^2 = BM^2$ :\n$$${C2(A)} = ${C2(B)}$$\nOn développe et on simplifie par $${L}^2$ :\n$$${dv(A).replace(/^\+ /, '').replace(/^- /, '-')} = ${dv(B).replace(/^\+ /, '').replace(/^- /, '-')}$$\nDonc $${2 * (B[i] - A[i])}${L} = ${N(B) - N(A)}$ et $${L} = ${fr(n, d)}$.`,
              fautes: [{ a: rep(A[i] + B[i], 2), m: `Soit $A$ et $B$ les deux points fixes. Tu as donné ${reel ? 'l\'abscisse' : 'l\'ordonnée'} du milieu de $[AB]$. Le point cherché est sur la médiatrice, mais pas forcément en face du milieu.` }, { a: rep(-n, d), m: 'As-tu lu l\'affixe avec le bon signe ? $|z - z_A|$ est la distance de $M$ au point d\'affixe $z_A$ : écris chaque expression sous la forme $z - (\\ldots)$.' },
                { a: rep(-(A[i] + B[i]), 2), m: 'Relis les affixes des deux points fixes : écris chaque expression sous la forme $z - (\\ldots)$. Utilise ensuite les deux parties de chaque affixe.' }]
            });
          },
          () => { // Python : z devient iz + w, un grand nombre de fois
            const f = ([x, y], w) => [-y + w[0], x + w[1]], T = cherche(() => { const z = [rnd(-5, 5), rnd(-5, 5)], w = [rnd(-4, 4, [0]), rnd(-4, 4, [0])], n = rnd(1000, 3000), S = [z]; for (let k = 0; k < 4; k++) S.push(f(S[k], w)); return { z, w, n, S }; }, ({ z, n, S }) => n % 4 && !pareil(S[0], S[1]) && N(z) > 0 && S.slice(0, 4).every((u) => u[0] !== u[1]) && new Set(S.slice(0, 4).map(String)).size === 4);
            const { z, w, n, S } = T, r = n % 4, R = S[r]; let u = z.slice(); for (let k = 0; k < n % 4 + 4; k++) { u[0] = -u[1] + w[0]; u[1] = u[0] + w[1]; }
            return exo({
              title: 'Un programme qui tourne très longtemps', skill: 'Reconnaître les puissances de i dans un algorithme',
              statement: `Dans ce programme Python, \`x\` et \`y\` sont les parties réelle et imaginaire d'un nombre complexe $z$. À la ligne de la boucle, \`x\` et \`y\` sont modifiés **en même temps**.${programme(['def suite(n):', `    x, y = ${z[0]}, ${z[1]}`, '    for k in range(n):', `        x, y = -y ${plus(w[0])}, x ${plus(w[1])}`, '    return (x, y)'], 'python')}Quel couple \`suite(${n})\` renvoie-t-elle ?\n\n*Écrire le couple sous la forme (x ; y).*`, answer: couple(...R),
              hint1: 'On ne va pas faire tous les tours à la main. Calcule les quatre ou cinq premiers : que remarques-tu ?', hint2: 'Remplacer $(x ; y)$ par $(-y ; x)$, c\'est multiplier $z$ par $i$. Et $i^4 = 1$ : au bout de combien de tours retrouve-t-on le départ ?',
              solution: `À chaque tour, $z$ devient $iz ${suite(...w)}$. Les premières valeurs du couple $(x ; y)$ sont :\n\n${S.map((s, k) => `• ${k ? `après ${k} tour${k > 1 ? 's' : ''}` : 'au départ'} : $(${s[0]} ; ${s[1]})$`).join('\n')}\n\nOn retrouve le départ après $4$ tours : les valeurs se répètent ensuite.\n\n$${n} = 4 \\times ${(n - r) / 4} + ${r}$ : on obtient la même chose qu'après ${r} tour${r > 1 ? 's' : ''}, soit $(${R[0]} ; ${R[1]})$.`,
              fautes: [...S.slice(0, 4).map((s, k) => ({ a: couple(...s), m: k ? `On obtient ce couple quand le nombre de tours a pour reste $${k}$ dans la division par $4$. Quel est le reste pour $${n}$ ?` : `C'est le couple de départ. On le retrouve quand le nombre de tours est un multiple de $4$ : est-ce le cas de $${n}$ ?` })).filter((x, k) => k !== r),
                ...(S.some((s) => pareil(s, u)) ? [] : [{ a: couple(...u), m: 'As-tu utilisé la nouvelle valeur de `x` pour calculer `y` ? Les deux calculs se font avec les anciennes valeurs.' }])]
            });
          }
        ]
      };
    }
  });
})();
