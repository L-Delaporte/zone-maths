/**
 * N3 (3e, Puissances et notation scientifique) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/N3.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, nb: nombre, rep, exo, qcm, multi, tableau } = G.atelier;
  const { C, fig, L: trait, T, cercle } = G.atelierFigures;

  /** Écriture LaTeX, avec les décimales groupées par trois : 0{,}000\,31 */
  const nb = (x) => nombre(x).replace(/\{,\}(\d{4,})/, (m, d) => `{,}${d.replace(/(\d{3})(?=\d)/g, '$1\\,')}`);
  /** Nombre écrit en LaTeX : 4\,500\,000 ou 0{,}000\,45 */
  const val = (s) => Number(String(s).replace(/\\,/g, '').replace('{,}', '.'));
  /** Exposants des puissances de 10 d'un énoncé, dans l'ordre */
  const exp10 = (s) => [...s.matchAll(/10\^\{?(-?\d+)\}?/g)].map((m) => Number(m[1]));
  /** Écritures a × 10^n d'un énoncé : [[a, n], …] */
  const sci = (s) => [...s.matchAll(/(\d[\d\\,{}]*) \\times 10\^\{?(-?\d+)\}?/g)].map((m) => [val(m[1]), Number(m[2])]);
  /** Exposant de l'écriture scientifique : rang(4500) vaut 3, rang(0.02) vaut -2 */
  const rang = (x) => Math.floor(Math.log10(Math.abs(x)) + 1e-9);
  const rond = (x) => Number(x.toPrecision(12));
  const arrondi = (x, n = 1) => rep(Number(x.toFixed(n)));
  /** 10^n, sans 10^{1} ni 10^{0} */
  const p10 = (n) => (n === 0 ? '1' : n === 1 ? '10' : `10^{${n}}`);
  /** Suite d'un produit : « \times 10^{3} », « \times 10 », ou rien pour 10^0 */
  const fois10 = (n) => (n ? ` \\times ${p10(n)}` : '');
  /** Erreurs prévues, sans la bonne réponse ni une réponse que deux erreurs différentes donneraient */
  const nets = (bon, L) => L.map((f, i) => ({ a: [].concat(f.a).filter((x) => x !== String(bon) && !L.some((g, j) => j !== i && [].concat(g.a).includes(x))), m: f.m })).filter((f) => f.a.length);
  const sc = (a, n) => `${nb(a)} \\times 10^{${n}}`;
  /** Erreurs sur un exposant, [[exposant faux, message], …] : ni la bonne valeur, ni deux explications pour la même réponse */
  const ecarts = (bon, L, ecrire = (n) => `10^${n}`) => L.filter(([n]) => Number.isInteger(n) && n !== bon && Math.abs(n) < 100 && L.filter(([k]) => k === n).length === 1).map(([n, m]) => ({ a: ecrire(n), m }));
  const seul = (bon) => (bon === 1 ? [] : [{ a: String(bon), m: 'C\'est l\'exposant seul. On attend la puissance de $10$ entière, écrite avec sa base.' }]);
  const entiere = (x) => ({ a: new RegExp(`^\\s*${x}\\s*\\^`), m: 'On demande seulement l\'exposant, pas la puissance entière.' });
  const bas = (b, n) => (n < 0 ? `Attention au dénominateur : diviser par $${b}^{${n}}$, c'est multiplier par son inverse.` : 'Tu as ajouté l\'exposant du dénominateur. Les facteurs du bas simplifient ceux du haut : ils ne s\'ajoutent pas.');
  const ARRET = 'Tu t\'es arrêté au numérateur. Il manque la division par la puissance écrite au dénominateur.';
  const EMPILE = 'Tu as ajouté les deux exposants de la puissance de puissance. Compte les groupes de facteurs, puis les facteurs dans chaque groupe.';
  const croise = (a, b) => `Tu as multiplié les exposants $${a}$ et $${b}$. Un produit met les facteurs bout à bout : on les compte tous.`;

  const PREFIXES = { téra: 12, giga: 9, méga: 6, kilo: 3, milli: -3, micro: -6, nano: -9 };
  const nomPrefixe = (n) => Object.keys(PREFIXES).find((k) => PREFIXES[k] === n);

  /** Longueurs de la figure du cours, à leur ordre de grandeur : [nom, exposant] */
  const LONGUEURS = [['le diamètre d\'un atome', -10], ['la taille d\'un virus', -7], ['la longueur d\'une bactérie', -6], ['le diamètre d\'un globule rouge', -5], ['l\'épaisseur d\'un cheveu', -4], ['la largeur d\'une tête d\'épingle', -3], ['la largeur d\'un doigt', -2],
    ['la taille d\'un enfant', 0], ['la longueur d\'un terrain de football', 2], ['la hauteur de l\'Everest', 4], ['la longueur de la France du nord au sud', 6], ['le diamètre de la Terre', 7], ['la distance de la Terre à la Lune', 8], ['le diamètre du Soleil', 9], ['la distance de la Terre au Soleil', 11]];
  /** Puissances de 10, en mètres, écrites avec une unité courante */
  const EN_CLAIR = { [-10]: '$0{,}1$ nm', [-9]: '$1$ nm', [-8]: '$10$ nm', [-7]: '$0{,}1$ µm', [-6]: '$1$ µm', [-5]: '$10$ µm', [-4]: '$0{,}1$ mm', [-3]: '$1$ mm', [-2]: '$1$ cm', [-1]: '$10$ cm', 0: '$1$ m', 1: '$10$ m', 2: '$100$ m', 3: '$1$ km', 4: '$10$ km', 5: '$100$ km', 6: '$1\\,000$ km', 7: '$10\\,000$ km', 8: '$100\\,000$ km', 9: '$1$ million de km', 10: '$10$ millions de km', 11: '$100$ millions de km' };
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  /** Autres longueurs réelles, à leur ordre de grandeur, pour l'échelle du palier 2 */
  const REPERES = [['largeur d\'un brin d\'ADN', -9], ['globule rouge', -5], ['épaisseur d\'une feuille', -4], ['graine de sésame', -3], ['pièce de 1 €', -2], ['téléphone', -1], ['vélo', 0], ['tour Eiffel', 2], ['Champs-Élysées', 3], ['hauteur de l\'Everest', 4], ['Corse du nord au sud', 5], ['diamètre de la Lune', 6], ['tour de la Terre', 7], ['diamètre de Jupiter', 8]];
  /** 10⁻⁶ dans une figure, où le texte est brut */
  const haut = (n) => String(n).replace(/-/g, '⁻').replace(/\d/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
  /** Échelle verticale de 10^lo à 10^hi, en mètres ; points : [nom, exposant, couleur] */
  const echelle = (lo, hi, points) => {
    const y = (e) => (hi - e) * 25, E = Array.from({ length: hi - lo + 1 }, (_, i) => hi - i);
    return fig(`Échelle verticale des longueurs en mètres, graduée de 10 exposant ${lo}, en bas, à 10 exposant ${hi}, en haut. On multiplie par 10 à chaque graduation. Points placés : ${points.map(([n, e]) => `${n} sur 10 exposant ${e}`).join(' ; ')}.`,
      trait(60, -10, 60, y(lo) + 10, { w: 2.4 }) + E.map((e) => trait(53, y(e), 67, y(e), { w: 1.8 }) + T(46, y(e) + 5, `10${haut(e)} m`, { a: 'end', t: 15 })).join('')
      + points.map(([n, e, c]) => cercle(60, y(e), 6.5, { fond: c, f: 1, c, w: 1 }) + T(80, y(e) + 5, n, { a: 'start', t: 15, g: 700, c })).join(''));
  };

  Object.assign(G, {
    fautes_N3(q, o) {
      if (q.fautes && /^Puissance d'une puissance/.test(q.title)) return []; // messages écrits par le générateur
      const s = q.statement, E = exp10(s), S = sci(s), d = (x, n = 10) => o.decimal(x, n);
      switch (q.title) {
        // ------------------------------------------------ préfixes
        case 'Préfixes d\'unités et puissances de 10': {
          const t = s.match(/préfixe \*\*(\S+)/), bon = Number(q.options[q.correctIndex].match(/10\^\{(-?\d+)\}/)[1]), nom = t ? t[1] : nomPrefixe(bon);
          return nom ? q.options.map((c) => [c, Number((c.match(/10\^\{(-?\d+)\}/) || [])[1])]).filter(([, n]) => n !== bon).map(([c, n]) => ({
            a: c,
            m: n === -bon ? (bon > 0 ? `Avec un exposant négatif, on obtient un nombre plus petit. Or le préfixe « ${nom} » désigne un grand multiple de l'unité.` : `Avec un exposant positif, on obtient un nombre plus grand. Or le préfixe « ${nom} » désigne une toute petite partie de l'unité.`)
              : nomPrefixe(n) ? `$10^{${n}}$ correspond à un autre préfixe : « ${nomPrefixe(n)} ». Relis celui de l'énoncé.`
                : `Aucun préfixe du cours ne correspond à $10^{${n}}$. Retrouve d'abord, dans le tableau, la ligne du préfixe « ${nom} ».`
          })) : [];
        }
        case 'Préfixes et puissances de 10': {
          const nom = (s.match(/\((téra|giga|méga|kilo|milli|micro|nano)/) || [])[1], p = PREFIXES[nom], v = val((s.match(/Convertir \$([^$]+)\$/) || [])[1]);
          return p ? [
            { a: `${d(v)}*10^${-p}`, m: p > 0 ? `Ton résultat est minuscule. Or le préfixe « ${nom} » désigne un grand multiple de l'unité : regarde le signe de l'exposant.` : `Ton résultat est immense. Or le préfixe « ${nom} » désigne une toute petite partie de l'unité : regarde le signe de l'exposant.` },
            ...Object.keys(PREFIXES).filter((k) => Math.abs(PREFIXES[k]) !== Math.abs(p)).map((k) => ({ a: `${d(v)}*10^${PREFIXES[k]}`, m: `$10^{${PREFIXES[k]}}$ correspond au préfixe « ${k} ». Ici, le préfixe est « ${nom} ».` }))
          ] : [];
        }
        // ------------------------------------------------ une seule puissance de 10
        case 'Produit de puissances de 10':
          return [{ a: /^\s*100\s*\^/, m: 'Tu as aussi multiplié les bases. Tous les facteurs sont des $10$ : la base reste $10$, seul leur nombre change.' }, ...ecarts(E[0] + E[1], [[E[0] * E[1], croise(E[0], E[1])]]), ...seul(E[0] + E[1])];
        case 'Quotient simple de puissances de 10':
          return [...ecarts(E[0] - E[1], [
            [E[0] + E[1], 'Tu as ajouté les exposants, comme pour un produit. Dans un quotient, chaque facteur du bas en simplifie un du haut.'],
            [E[1] - E[0], 'Tu as soustrait dans l\'autre sens. Où y a-t-il le plus de facteurs $10$ : en haut ou en bas ?'],
            [E[0] / E[1], 'Tu as divisé les exposants. Écris les facteurs $10$ en haut et en bas, puis simplifie-les un par un.']
          ]), ...seul(E[0] - E[1])];
        case 'Puissance d\'une puissance de 10': {
          const b = Number(s.match(/\)\^\{(\d+)\}/)[1]);
          return [...ecarts(E[0] * b, [[E[0] + b, EMPILE], [E[0] ** b, `Tu as calculé $${E[0]}^{${b}}$ pour trouver l'exposant. Compte plutôt les facteurs $10$ : $${b}$ groupes de $${E[0]}$.`]]), ...seul(E[0] * b)];
        }
        case 'Produit et quotient combinés de puissances de 10': {
          const [a, b, c] = E;
          return [...ecarts(a + b - c, [[a * b - c, croise(a, b)], [a + b + c, bas(10, c)], [a + b, ARRET]]), ...seul(a + b - c)];
        }
        case 'Quotient de puissances de 10 avec exposants relatifs': {
          const [a, b] = E;
          return [...ecarts(a - b, [[a + b, 'Tu as ajouté les exposants, comme pour un produit. Or diviser par une puissance de $10$, c\'est multiplier par son inverse.'], [b - a, 'Tu as calculé l\'inverse : le numérateur et le dénominateur sont échangés.']]), ...seul(a - b)];
        }
        case 'Puissance de puissance et quotient': {
          const [a, c] = E, b = Number(s.match(/\)\^\{(\d+)\}/)[1]);
          return [...ecarts(a * b - c, [[a + b - c, EMPILE], [a * b + c, bas(10, c)], [a * b, ARRET]]), ...seul(a * b - c)];
        }
        case 'Défi Seconde : Puissances imbriquées et exposants négatifs': {
          const [a, c, e] = E, b = Number(s.match(/\)\^\{(\d+)\}/)[1]);
          return [...ecarts(a * b + c - e, [[a + b + c - e, EMPILE], [a * b + c + e, bas(10, e)], [a * b - c - e, `Tu as compté $10^{${c}}$ à l'envers. Il multiplie le numérateur : garde le signe de son exposant.`], [a * b + c, ARRET]]), ...seul(a * b + c - e)];
        }
        // ------------------------------------------------ exposant k
        case 'Produit de puissances d\'un même nombre entier': {
          const [, x, a, b] = s.match(/\$\$(\d+)\^\{(\d+)\} \\times \d+\^\{(\d+)\}/).map(Number);
          return [entiere(x), ...ecarts(a + b, [[a * b, croise(a, b)]], String)];
        }
        case 'Puissances d\'un même nombre': {
          const [, x, n, m, p, r] = s.match(/\((\d+)\^\{(-?\d+)\}\)\^\{(-?\d+)\} \\times \d+\^\{(-?\d+)\}\}\{\d+\^\{(-?\d+)\}/).map(Number);
          return [entiere(x), ...ecarts(n * m + p - r, [[n + m + p - r, EMPILE], [n * m * p - r, 'Au numérateur, tu as multiplié tous les exposants. Dans un produit de deux puissances, les facteurs se mettent bout à bout : on les compte.'], [n * m + p + r, bas(x, r)], [n * m + p, ARRET]], String)];
        }
        case 'Puissances de bases différentes': {
          const f = s.match(/C = \\dfrac\{(\d+)\^\{(\d+)\}\}\{(\d+)\^\{(\d+)\}\}/), [, x, n, y, m] = (f || s.match(/C = (\d+)\^\{(\d+)\} \\times (\d+)\^\{(\d+)\}/)).map(Number), r = Math.round(Math.log(y) / Math.log(x)), u = f ? -1 : 1;
          return [entiere(x), ...ecarts(n + u * r * m, [
            [n + u * m, `Tu as compté ensemble des facteurs $${x}$ et des facteurs $${y}$. Écris d'abord $${y}$ comme une puissance de $${x}$.`],
            [n + u * (r + m), `Dans $${y}^{${m}}$, chacun des $${m}$ facteurs $${y}$ est lui-même une puissance de $${x}$. Compte tous les facteurs $${x}$.`],
            [n - u * r * m, f ? `Tu as ajouté les facteurs du dénominateur. En bas, ils simplifient ceux du haut.` : 'Tu as soustrait, comme pour un quotient. Dans un produit, les facteurs se mettent bout à bout.']
          ], String)];
        }
        case 'Défi : retrouver un exposant': {
          const [, x, y, c, e] = s.match(/\$\$(\d+)\^\{x\} \\times (\d+)\^\{(\d+)\} = \d+\^\{(\d+)\}/).map(Number), r = Math.round(Math.log(y) / Math.log(x));
          return ecarts(e - r * c, [
            [e, `$${e}$ est le nombre total de facteurs $${x}$. Une partie vient de $${y}^{${c}}$ : combien ?`],
            [e - c, `Tu as compté $${c}$ facteurs $${x}$ dans $${y}^{${c}}$. Or $${y}$ est lui-même une puissance de $${x}$.`],
            [e + r * c, `Les facteurs $${x}$ de $${y}^{${c}}$ font déjà partie des $${e}$ : on les retire, on ne les ajoute pas.`]
          ], String);
        }
        case 'Défi : équation sur les exposants': {
          const f = s.match(/10\^\{(\d*)x(?: ([+-]) (\d+))?\} = 10\^\{(-?\d+)\}/);
          if (!f) return [];
          const a = Number(f[1] || 1), b = f[3] ? Number(f[2] + f[3]) : 0, c = Number(f[4]), bon = (c - b) / a;
          return [
            ...(a > 1 && c - b !== bon ? [{ a: String(c - b), m: `C'est la valeur de $${a}x$. Il reste une étape pour trouver $x$.` }] : []),
            ...(b && (c + b) / a !== bon && (c + b) / a !== c - b ? [{ a: o.fraction(c + b, a), m: 'Une erreur de signe s\'est glissée dans l\'équation. Pour supprimer un nombre ajouté, on le retranche des deux côtés ; pour supprimer un nombre retranché, on l\'ajoute.' }] : [])
          ];
        }
        // ------------------------------------------------ calculer une puissance
        case 'Puissance d\'un nombre négatif : attention aux parenthèses': {
          const [, p, a, n] = s.match(/\$(\()?-(\d+)\)?\^\{(\d+)\}/), v = a ** n;
          return [
            { a: String(-Number(q.answer)), m: `Regarde ce que porte l'exposant : avec les parenthèses, c'est $-${a}$ tout entier ; sans parenthèses, c'est seulement $${a}$. Compte ensuite les signes $-$.` },
            ...(a * n === v ? [] : [{ a: [String(a * n), String(-a * n)], m: `Tu as multiplié $${p ? '-' : ''}${a}$ par $${n}$. L'exposant compte des facteurs égaux : $${p ? `(-${a})` : a}^{${n}}$ en contient $${n}$.` }])
          ];
        }
        case 'Puissance d\'un nombre relatif': {
          const [a, n] = s.match(/N = \(?(-?\d+)\)?\^\{(\d+)\}/).slice(1).map(Number), v = a ** n;
          return [
            ...(a < 0 ? [{ a: String(-v), m: 'Vérifie le signe : un produit de facteurs négatifs est positif si leur nombre est pair, négatif si leur nombre est impair.' }] : []),
            ...(Math.abs(a * n) === Math.abs(v) ? [] : [{ a: [String(a * n), String(-a * n)], m: `Tu as multiplié la base par l'exposant. Or l'exposant compte des facteurs : ici, il y en a $${n}$, égaux à la base, à multiplier entre eux.` }])
          ];
        }
        case 'Puissance négative':
          return [
            { a: ['-1000', '-0,001', '-30'], m: 'Un exposant négatif ne donne pas un nombre négatif : il annonce un inverse. $10^{-3}$ est l\'inverse de $10^3$.' },
            { a: '1000', m: 'C\'est $10^3$. Le signe $-$ de l\'exposant demande d\'en prendre l\'inverse.' },
            { a: ['0,0001', '0,01'], m: 'Compte les zéros placés avant le $1$. Dans $10^{-1} = 0{,}1$, il y en a un : celui qui précède la virgule compte aussi.' }
          ];
        // ------------------------------------------------ écriture décimale, écriture scientifique
        case 'Écriture décimale d\'un nombre en notation scientifique': {
          const [a, e] = S[0], c = (String(a).split('.')[1] || '').length, k = Math.abs(e);
          return e > 0 ? [
            { a: d(a * 10 ** -e, 12), m: `Tu as déplacé la virgule vers la gauche. Multiplier par $10^{${e}}$ agrandit le nombre : elle va vers la droite.` },
            ...(c ? [{ a: d(a * 10 ** (e + c)), m: `Tu as ajouté $${e}$ zéros à la fin. Multiplier par $10^{${e}}$ déplace la virgule de $${e}$ rangs : les chiffres écrits après elle comptent dans ces rangs.` }] : []),
            { a: d(a * 10 * e), m: `Tu as multiplié par $${10 * e}$. Or $10^{${e}}$ est un produit de $${e}$ facteurs $10$, pas $10 \\times ${e}$.` }
          ] : [
            { a: d(a * 10 ** k), m: `Tu as déplacé la virgule vers la droite. Multiplier par $10^{${e}}$, c'est diviser par $10^{${k}}$ : elle va vers la gauche.` },
            { a: d(a * 10 ** (e - 1), 12), m: `Tu as écrit $${k}$ ${k > 1 ? 'zéros' : 'zéro'} après la virgule. L'exposant compte les rangs franchis par la virgule, pas ces zéros.` },
            { a: [d(-a * 10 ** k), d(-a * 10 ** e, 12)], m: `Un exposant négatif ne donne pas un nombre négatif : $10^{${e}}$ est l'inverse de $10^{${k}}$, un nombre positif.` }
          ];
        }
        case 'Notation scientifique d\'un grand nombre': {
          const x = val(s.match(/nombre \$([^$]+)\$/)[1]), e = rang(x), z = String(x).match(/0*$/)[0].length;
          return ecarts(e, [
            [-e, 'Avec un exposant négatif, on obtient un nombre plus petit que $1$. Or celui de l\'énoncé est très grand.'],
            ...(z ? [[z, 'Tu as compté les zéros. L\'exposant compte les rangs franchis par la virgule, jusqu\'à se placer juste après le premier chiffre.']] : []),
            [e + 1, 'Tu as compté tous les chiffres. La virgule s\'arrête juste après le premier : compte seulement les rangs qu\'elle franchit.']
          ], (n) => `${d(rond(x / 10 ** e))}*10^${n}`);
        }
        case 'Notation scientifique d\'un petit nombre': {
          const x = val(s.match(/nombre \$([^$]+)\$/)[1]), e = rang(x);
          return ecarts(e, [
            [-e, 'Avec un exposant positif, on obtient un nombre plus grand que $1$. Or celui de l\'énoncé est plus petit que $1$.'],
            ...(e < -1 ? [[e + 1, 'Tu as compté les zéros après la virgule. L\'exposant compte les rangs franchis par la virgule, jusqu\'à dépasser le premier chiffre non nul.']] : []),
            [e - 1, 'Tu as compté un rang de trop. La virgule s\'arrête juste après le premier chiffre non nul.']
          ], (n) => `${d(rond(x / 10 ** e))}*10^${n}`);
        }
        case 'Rendre une écriture scientifique normalisée': {
          const [f, e] = S[0], r = rang(f), m = rond(f / 10 ** r);
          return ecarts(e + r, [
            [e, `Tu as remplacé $${nb(f)}$ par $${nb(m)}$ sans changer la puissance de $10$ : la valeur du nombre n'est plus la même.`],
            [e - r, r > 0 ? 'Tu as diminué l\'exposant. Le facteur est devenu plus petit : pour compenser, la puissance de $10$ doit devenir plus grande.' : 'Tu as augmenté l\'exposant. Le facteur est devenu plus grand : pour compenser, la puissance de $10$ doit devenir plus petite.'],
            ...(Math.abs(r) > 1 ? [[e + Math.sign(r), `Tu as changé l'exposant de $1$ seulement. Compte de combien de rangs la virgule se déplace entre $${nb(f)}$ et $${nb(m)}$.`]] : [])
          ], (n) => `${d(m)}*10^${n}`);
        }
        case 'Produit en notation scientifique': {
          const [[a, m], [b, n]] = S, p = rond(a * b), r = rang(p), f = rond(p / 10 ** r);
          return [
            ...ecarts(m + n + r, [
              ...(r ? [[m + n, `Tu as remplacé $${nb(p)}$ par $${nb(f)}$ sans changer la puissance de $10$. Or $${nb(p)} = ${nb(f)} \\times 10$.`], [m + n - r, 'Tu as ajusté l\'exposant dans le mauvais sens. Quand le facteur devient plus petit, la puissance de $10$ doit devenir plus grande.']] : []),
              [m * n + r, croise(m, n)]
            ], (k) => `${d(f)}*10^${k}`),
            { a: `${d(rond(a + b))}*10^${m + n}`, m: `Tu as ajouté les facteurs $${nb(a)}$ et $${nb(b)}$. Dans un produit, ils se multiplient ; ce sont les facteurs $10$ que l'on compte.` }
          ];
        }
        case 'Calcul scientifique type Brevet': {
          const [[a, m], [b, n], [c, p]] = S, v = a * b / c, r = rang(v), f = rond(v / 10 ** r);
          return ecarts(m + n - p + r, [
            [m + n + p + r, bas(10, p)],
            [m * n - p + r, croise(m, n)],
            ...(r ? [[m + n - p, `Tu as remplacé $${nb(rond(v))}$ par $${nb(f)}$ sans changer la puissance de $10$ : la valeur n'est plus la même.`], [m + n - p - r, 'Tu as ajusté l\'exposant dans le mauvais sens. Quand le facteur devient plus petit, la puissance de $10$ doit devenir plus grande, et inversement.']] : [])
          ], (k) => `${d(f)}*10^${k}`);
        }
        // ------------------------------------------------ travail à corriger
        case 'Corriger l\'erreur : puissance de puissance': case 'Corriger l\'erreur : écriture scientifique': {
          const fin = Number((s.split(/\*\*Ligne \d+\*\*/).pop().split('\n')[0].match(/10\^\{(-?\d+)\}\$/) || [])[1]);
          return fin === Number(q.answer) ? [] : [{ a: String(fin), m: 'C\'est la valeur écrite à la dernière ligne, et ce travail contient une erreur. Refais le calcul en partant de l\'énoncé.' }];
        }
        // ------------------------------------------------ problèmes
        case 'Problème : cellules alignées': {
          const [c, l] = o.nombres(s);
          return [
            { a: d(l / c, 6), m: 'Tu as divisé des centimètres par des micromètres. Convertis d\'abord les deux longueurs dans la même unité.' },
            { a: d(l * 1e6 / c, 6), m: 'Ton résultat est cent fois trop grand : tu as compté les centimètres comme des mètres. $1$ cm $= 10^{-2}$ m.' },
            { a: d(l * 1e3 / c, 6), m: 'Ton résultat est dix fois trop petit : le micromètre est mille fois plus petit que le millimètre, et non que le centimètre.' }
          ];
        }
        case 'Problème : stockage numérique': {
          const [c, p] = o.nombres(s);
          return [
            { a: d(c / p, 6), m: 'Tu as divisé des gigaoctets par des mégaoctets. Convertis d\'abord les deux tailles dans la même unité.' },
            { a: d(c * 1e6 / p, 6), m: 'Tu as compté $10^6$ Mo dans $1$ Go. De méga à giga, on multiplie seulement par $10^3$.' },
            { a: d(c * 1000 * p), m: 'Tu as multiplié par la taille d\'une photo. On cherche combien de fois cette taille est contenue dans celle de la carte.' },
            { a: [d(c * 1024 / p, 6), d(Math.floor(c * 1024 / p))], m: 'Tu as compté $1\\,024$ Mo dans $1$ Go. Avec les préfixes du cours, giga $= 10^9$ et méga $= 10^6$.' }
          ];
        }
        case 'Problème : vitesse de la lumière': case 'Défi Seconde : Vitesse de la lumière': {
          const [v, l] = [S[0], S[1]], t = Number(q.answer);
          return [
            { a: [d(t / 60, 1), d(t / 60, 2), d(t / 60, 0)], m: 'C\'est une durée en minutes. Relis l\'unité demandée.' },
            { a: `${d(rond(v[0] * l[0]))}*10^${v[1] + l[1]}`, m: 'Tu as multiplié la distance par la vitesse. Une durée s\'obtient en divisant la distance par la vitesse.' }
          ];
        }
        case 'Défi : comparer deux ordres de grandeur': {
          const [[a, n], [b, m]] = S, dit = val((s.match(/l'ordre de \$([^$]+)\$ fois/) || [])[1]), r = Number(q.answer);
          return [
            ...(dit === r ? [] : [{ a: String(dit), m: 'C\'est la valeur affirmée dans l\'énoncé. Calcule d\'abord le quotient pour pouvoir la juger.' }]),
            ...(n - m && Math.round(a / b) !== r ? [{ a: [d(a / b, 2), d(a / b, 1)], m: 'Tu as divisé les deux facteurs, mais pas les deux puissances de dix. Il reste à en tenir compte.' }] : [])
          ];
        }
        case 'Défi type brevet : disque dur et vidéos': {
          const c = val(s.match(/capacité de \$([^$]+)\$ To/)[1]), h = val(s.match(/occupe \$([^$]+)\$ Go/)[1]), x = c * 1000 / h, n = Math.floor(x + 1e-9);
          return [
            ...(Math.abs(x - Math.round(x)) > 1e-9 ? [{ a: String(n + 1), m: 'Avec une heure de plus, on dépasse la capacité du disque : la dernière heure ne tient pas en entier.' }, { a: [d(x, 1), d(x, 2)], m: 'On demande des heures complètes : un morceau d\'heure ne compte pas.' }] : []),
            { a: [d(c * 1e6 / h, 0), d(Math.floor(c * 1e6 / h))], m: 'Tu as compté $10^6$ Go dans $1$ To. De giga à téra, on multiplie seulement par $10^3$.' },
            { a: d(c * 100 / h, 2), m: 'Tu as compté $100$ Go dans $1$ To. Compare les deux préfixes : $10^{12}$ et $10^9$.' }
          ];
        }
        default: return [];
      }
    },

    familles_N3() {
      return {
        1: [
          // ---------------------------------------- a^(-n) avec une autre base que 10
          () => {
            const [a, n] = pick([[2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [4, 2], [4, 3], [5, 2], [5, 3], [6, 2], [6, 3], [7, 3], [8, 2], [9, 2], [11, 2], [12, 2]]), v = a ** n, F = Array(n).fill(a).join(' \\times ');
            const direct = rnd(0, 2) > 0;
            return exo({
              title: 'Une puissance d\'exposant négatif', skill: 'Interpréter un exposant négatif',
              statement: direct ? `Écrire $${a}^{-${n}}$ sous la forme d'une fraction.` : `On écrit $\\dfrac{1}{${v}}$ sous la forme $${a}^k$. **Donner la valeur de $k$.**`,
              answer: direct ? `1/${v}` : String(-n),
              hint1: 'Un exposant négatif annonce un inverse : $a^{-n} = \\dfrac{1}{a^n}$.',
              hint2: direct ? `$${a}^{-${n}}$ est l'inverse de $${a}^{${n}}$. Calculer d'abord $${a}^{${n}}$.` : `Écrire $${v}$ comme un produit de facteurs égaux à $${a}$, puis les compter.`,
              solution: direct ? `Le signe $-$ de l'exposant annonce un inverse : $${a}^{-${n}} = \\dfrac{1}{${a}^{${n}}}$. Or :\n$$${a}^{${n}} = ${F} = ${v}$$\nDonc $${a}^{-${n}} = \\dfrac{1}{${v}}$.` : `On compte les facteurs $${a}$ de $${v}$ :\n$$${v} = ${F} = ${a}^{${n}}$$\nL'inverse de $${a}^{${n}}$ s'écrit avec un exposant négatif : $\\dfrac{1}{${v}} = ${a}^{-${n}}$, donc $k = -${n}$.`,
              fautes: direct ? [
                { a: [String(-v), `-1/${v}`], m: `Un exposant négatif ne donne pas un nombre négatif : $${a}^{-${n}}$ est l'inverse de $${a}^{${n}}$, un nombre positif.` },
                { a: String(v), m: `C'est la valeur de $${a}^{${n}}$. Le signe $-$ de l'exposant demande d'en prendre l'inverse.` },
                { a: [`1/${a * n}`, String(-a * n), `-1/${a * n}`], m: `Tu as multiplié $${a}$ par $${n}$. Or $${a}^{${n}}$ est un produit de $${n}$ facteurs égaux à $${a}$.` }
              ] : [
                entiere(a),
                { a: String(n), m: `Ce serait juste pour $${v}$. Ici, $${v}$ est au dénominateur : on cherche l'exposant d'un inverse.` },
                { a: [String(v / a), String(-v / a)].filter((x) => Math.abs(x) !== n), m: `Tu as divisé $${v}$ par $${a}$. On cherche plutôt combien de facteurs $${a}$ il faut multiplier pour obtenir $${v}$.` }
              ]
            });
          },
          // ---------------------------------------- le signe d'une puissance
          () => {
            const k = rnd(2, 6), [a, b, c, e, f] = tire([2, 3, 4, 5, 6, 7, 8, 9], 5), pair = pick([2, 4, 6]), imp = pick([3, 5]), p2 = pick([2, 4]), m = rnd(2, 5), j = rnd(2, 4);
            const vrais = tire([
              { t: `$(-${a})^{${imp}}$`, p: `C'est un produit de $${imp}$ facteurs négatifs. $${imp}$ est impair, donc ce nombre est négatif.` },
              { t: `$-${b}^{${p2}}$`, p: `Sans parenthèses, l'exposant ne porte que sur $${b}$ : c'est l'opposé de $${b}^{${p2}}$, donc un nombre négatif.` },
              { t: `$-10^{-${k}}$`, p: `C'est l'opposé de $10^{-${k}}$, qui est positif. Ce nombre est donc négatif : c'est le signe $-$ placé devant qui compte.` }
            ], rnd(1, 3));
            const faux = tire([
              { t: `$10^{-${m}}$`, p: `$10^{-${m}} = \\dfrac{1}{10^{${m}}}$ : c'est l'inverse d'un nombre positif, donc un nombre positif.` },
              { t: `$(-${c})^{${pair}}$`, p: `C'est un produit de $${pair}$ facteurs négatifs. $${pair}$ est pair, donc ce nombre est positif.` },
              { t: `$${e}^{-${j}}$`, p: `$${e}^{-${j}} = \\dfrac{1}{${e}^{${j}}}$ : c'est un nombre positif, plus petit que $1$.` },
              { t: `$(-${f})^{0}$`, p: 'Un nombre non nul à la puissance $0$ vaut $1$ : ce nombre est positif.' }
            ], vrais.length === 1 ? 3 : 2);
            return multi({
              titre: 'Des puissances négatives ?', competence: 'Trouver le signe d\'une puissance',
              sujet: 'On cherche le signe de chaque nombre, sans calculer sa valeur.', question: 'Quels nombres sont négatifs ?',
              propositions: [...vrais.map((x) => ({ ...x, v: true })), ...faux.map((x) => ({ ...x, v: false }))],
              indice: 'Un exposant négatif annonce un inverse, pas un nombre négatif. Regarder plutôt la base, et le signe placé devant la puissance.',
              indice2: 'Avec des parenthèses, compter les facteurs négatifs : pair ou impair ? Sans parenthèses, l\'exposant ne porte pas sur le signe $-$.'
            });
          },
          // ---------------------------------------- reconnaître une écriture scientifique
          () => {
            const x = () => rnd(11, 99) / 10, ent = () => rnd(-8, 8, [-1, 0, 1, 2]), dec = () => cherche(x, (v) => v % 1);
            const [a, b, c, e, f, g] = [dec(), dec(), dec(), dec(), dec(), dec()], [n, m, p, r, t, u] = [ent(), ent(), ent(), ent(), ent(), ent()], gros = pick([12, 15, 25, 36, 48, 72]), petit = rnd(2, 9) / 10, z = rnd(2, 9);
            const vrais = tire([
              { t: `$${sc(a, n)}$`, p: `Il y a un seul chiffre avant la virgule, $${Math.floor(a)}$, et ce n'est pas $0$.` },
              { t: `$${sc(-b, m)}$`, p: `Un nombre négatif a aussi une écriture scientifique : avant la virgule, il y a un seul chiffre, $${Math.floor(b)}$, différent de $0$.` },
              { t: `$${sc(z, p)}$`, p: `$${z}$ est un nombre entier d'un seul chiffre, différent de $0$ : la virgule n'est pas obligatoire.` }
            ], rnd(1, 3));
            const faux = tire([
              { t: `$${sc(gros, r)}$`, p: `Il y a deux chiffres avant la virgule. On écrit $${sc(gros / 10, r + 1)}$.` },
              { t: `$${sc(petit, t)}$`, p: `Le chiffre placé avant la virgule est $0$. On écrit $${sc(rond(petit * 10), t - 1)}$.` },
              { t: `$${sc(10, u)}$`, p: `Il y a deux chiffres avant la virgule. On écrit $1 \\times 10^{${u + 1}}$.` },
              { t: `$${nb(c)} \\times ${pick([2, 5, 9])}^{${rnd(2, 7)}}$`, p: 'Une écriture scientifique contient une puissance de $10$, et ici la base est différente.' },
              { t: `$${nb(e)} + 10^{${rnd(2, 7)}}$`, p: 'C\'est une somme. Une écriture scientifique est un produit : $a \\times 10^n$.' }
            ], vrais.length === 1 ? 3 : 2);
            return multi({
              titre: 'Écriture scientifique, ou presque', competence: 'Reconnaître une écriture scientifique',
              sujet: 'Voici des nombres écrits de plusieurs façons.', question: 'Quels nombres sont en écriture scientifique ?',
              propositions: [...vrais.map((y) => ({ ...y, v: true })), ...faux.map((y) => ({ ...y, v: false }))],
              indice: 'Une écriture scientifique a la forme $a \\times 10^n$, avec $n$ entier relatif. Vérifier d\'abord que chaque écriture est bien un produit par une puissance de $10$.',
              indice2: 'Regarder ensuite le facteur placé devant la puissance : il doit avoir un seul chiffre avant la virgule, et ce chiffre n\'est pas $0$.'
            });
          },
          // ---------------------------------------- associer une longueur à son ordre de grandeur
          () => {
            const [nom, e] = pick(LONGUEURS), loin = (n) => Math.abs(n - e), sens = rnd(0, 1);
            const trop = (n) => (n > e ? 'beaucoup plus grand' : 'beaucoup plus petit');
            const autres = sens
              ? tire(LONGUEURS.filter(([, n]) => loin(n) > 2).sort((x, y) => loin(x[1]) - loin(y[1])).slice(0, 5), 4).map(([t, n]) => [t, `Cette longueur est de l'ordre de $10^{${n}}$ m, soit ${EN_CLAIR[n]} : c'est ${trop(n)}.`])
              : tire(Object.keys(EN_CLAIR).map(Number).filter((n) => n !== 1 && loin(n) > 2 && loin(n) < 8), 4).map((n) => [`$10^{${n}}$ m`, `$10^{${n}}$ m, c'est ${EN_CLAIR[n]} : c'est ${trop(n)}.`]);
            return qcm({
              title: 'L\'ordre de grandeur d\'une longueur', skill: 'Associer une longueur réelle à une puissance de 10',
              statement: sens ? `Quelle longueur est de l'ordre de $10^{${e}}$ m ?` : `Voici une longueur : **${nom}**. Quel est son ordre de grandeur ?`,
              bon: sens ? nom : `$10^{${e}}$ m`, faux: autres,
              hint1: 'Penser d\'abord à une unité adaptée : le nanomètre, le micromètre, le millimètre, le mètre ou le kilomètre.',
              hint2: `Repères : $1$ µm $= 10^{-6}$ m, $1$ mm $= 10^{-3}$ m et $1$ km $= 10^3$ m.${sens ? '' : ' Convertir ensuite en mètres.'}`,
              solution: `$10^{${e}}$ m, c'est ${EN_CLAIR[e]}. ${cap(nom)} est bien de cet ordre de grandeur.`
            });
          }
        ],
        2: [
          // ---------------------------------------- une échelle où chaque graduation multiplie par 10
          () => {
            const [bas0, [petit, e], [grand, f]] = cherche(() => [rnd(-9, 0), ...tire(REPERES, 2).sort((x, y) => x[1] - y[1])], ([b, x, y]) => y[1] - x[1] > 2 && x[1] >= b && y[1] <= b + 8 && (x[1] === b || y[1] === b + 8 || rnd(0, 1)));
            const k = f - e, deux = rnd(0, 2) > 0, plus = rnd(0, 1), sens = plus ? 1 : -1, j = cherche(() => rnd(2, 4), (x) => (plus ? e : f) + sens * x !== 1);
            const seul = plus ? [petit, e] : [grand, f], but = seul[1] + sens * j, lo = deux ? bas0 : Math.min(bas0, but), hi = deux ? bas0 + 8 : Math.max(bas0 + 8, but);
            const dessin = echelle(lo, hi, deux ? [[petit, e, C.bleu], [grand, f, C.orange]] : [[seul[0], seul[1], C.bleu]]);
            const dix = Array(k).fill(10).join(' \\times ');
            return exo(Object.assign({
              title: 'Lire une échelle en puissances de 10', skill: 'Comparer des longueurs sur une échelle graduée en puissances de 10',
              hint1: 'Quand on monte d\'une graduation, on multiplie par $10$. Quand on descend d\'une graduation, on divise par $10$.'
            }, deux ? {
              statement: `Sur cette échelle, chaque longueur est placée à son ordre de grandeur. En montant d'une graduation, on multiplie par $10$.${dessin}**D'après l'échelle, par combien faut-il environ multiplier la plus petite des deux longueurs pour obtenir la plus grande ?**\n\n*(Saisir un nombre entier ou une puissance, par exemple \`10^2\`.)*`,
              answer: `10^${k}`, acceptedAnswers: [`10^${k} fois`, `${10 ** k} fois`],
              hint2: 'Compter les pas entre les deux points, d\'une graduation à la suivante. Que devient la longueur après deux pas ? Après trois ?',
              solution: `De la graduation $10^{${e}}$ à la graduation $10^{${f}}$, il y a $${k}$ pas. À chaque pas, on multiplie par $10$ :\n$$${k > 4 ? `10^{${k}}` : `${dix} = 10^{${k}}`} = ${nb(10 ** k)}$$\nD'après l'échelle, la plus grande longueur est environ $${nb(10 ** k)}$ fois la plus petite.`,
              fautes: [
                { a: String(k), m: 'Tu as compté les graduations. À chacune, on multiplie par $10$ : après deux pas, on a déjà multiplié par $100$.' },
                { a: String(10 * k), m: `Tu as multiplié $10$ par le nombre de pas. Après deux pas, on a multiplié par $10 \\times 10$, et non par $10 + 10$.` },
                { a: `10^${k + 1}`, m: 'Tu as compté les traits, y compris celui du départ. Compte plutôt les pas d\'un trait au suivant.' },
                { a: `10^${k - 1}`, m: 'Tu as compté seulement les traits placés entre les deux points. Compte les pas d\'un trait au suivant.' }
              ]
            } : {
              statement: `Sur cette échelle, chaque longueur est placée à son ordre de grandeur. En montant d'une graduation, on multiplie par $10$.${dessin}Une autre longueur est environ $${nb(10 ** j)}$ fois plus ${plus ? 'grande' : 'petite'} que celle qui est déjà placée. **Sur quelle graduation la placer ?**\n\n*(Répondre par une puissance de 10, par exemple \`10^15\`.)*`,
              answer: `10^${but}`,
              hint2: `$${nb(10 ** j)}$, c'est $10^{${j}}$ : combien de pas faut-il faire, et dans quel sens ?`,
              solution: `$${nb(10 ** j)} = 10^{${j}}$ : il faut ${plus ? 'multiplier' : 'diviser'} $${j}$ fois par $10$, donc ${plus ? 'monter' : 'descendre'} de $${j}$ graduations.\n\nOn part de $10^{${seul[1]}}$ et on arrive à $10^{${but}}$.`,
              fautes: [
                { a: `10^${seul[1] - sens * j}`, m: `Tu as compté le bon nombre de pas, mais dans l'autre sens. L'autre longueur est plus ${plus ? 'grande' : 'petite'}.` },
                { a: `10^${but - sens}`, m: 'Il manque un pas. On commence à compter à la graduation suivante, et non à celle du point.' },
                { a: `10^${but + sens}`, m: `Il y a un pas de trop. Combien de fois faut-il multiplier par $10$ pour obtenir $${nb(10 ** j)}$ ?` }
              ]
            }));
          },
          // ---------------------------------------- une somme n'est pas un produit
          () => {
            const forme = rnd(0, 3), [a, b] = forme === 2 ? [rnd(2, 4), -rnd(1, 3)] : cherche(() => [rnd(3, 6), rnd(2, 5)], ([x, y]) => x > y), [c, e] = forme === 0 || forme === 3 ? [1, 1] : cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => x !== y), moins = forme === 3;
            const T1 = c > 1 ? `${c} \\times 10^{${a}}` : `10^{${a}}`, T2 = e > 1 ? `${e} \\times 10^{${b}}` : `10^{${b}}`, A = c * 10 ** a, B = rond(e * 10 ** b), v = rond(moins ? A - B : A + B);
            const autres = moins ? [{ a: `10^${a - b}`, m: 'Tu as soustrait les exposants : cela convient pour un quotient, pas pour une différence. Calcule chaque puissance, puis soustrais.' }] : [
              { a: [`10^${a + b}`, `${c + e}*10^${a + b}`, `${c * e}*10^${a + b}`].slice(c > 1 ? 1 : 0), m: 'Tu as ajouté les exposants : cela convient pour un produit, pas pour une somme. Calcule chaque terme, puis ajoute.' },
              { a: [`${c + e}*10^${a}`, `${c + e}*10^${b}`], m: c > 1 ? `Tu as ajouté $${c}$ et $${e}$, mais les puissances de $10$ sont différentes. Écris chaque terme en entier avant d'ajouter.` : 'Tu as compté deux fois la même puissance de $10$. Les deux termes sont différents : écris chacun d\'eux en entier avant d\'ajouter.' }
            ];
            return exo({
              title: 'Une somme de puissances de 10', skill: 'Calculer une somme ou une différence de puissances',
              statement: `Donner l'écriture décimale de $A = ${T1} ${moins ? '-' : '+'} ${T2}$.`, answer: rep(v),
              hint1: `C'est une ${moins ? 'différence' : 'somme'}, pas un ${moins ? 'quotient' : 'produit'} : on ne compte pas les facteurs. Calculer d'abord chaque terme.`,
              hint2: `$${T1} = ${nb(A)}$. Calculer de même $${T2}$.`,
              solution: `Les puissances se calculent d'abord : $${T1} = ${nb(A)}$ et $${T2} = ${nb(B)}$. On ${moins ? 'soustrait' : 'ajoute'} ensuite :\n$$${nb(A)} ${moins ? '-' : '+'} ${nb(B)} = ${nb(v)}$$\nDonc $A$ vaut $${nb(v)}$.`,
              fautes: autres
            });
          },
          // ---------------------------------------- ranger des mesures
          () => {
            const [quoi, col, liste, ordre] = pick([
              ['tailles', 'Taille (en m)', [['virus de la grippe', 1, -7], ['bactérie', 2, -6], ['levure', 5, -6], ['globule rouge', 7, -6], ['grain de pollen', 3, -5], ['paramécie', 2, -4], ['acarien', 3, -4], ['tardigrade', 5, -4]], 'de la plus petite à la plus grande'],
              ['diamètres', 'Diamètre (en m)', [['Lune', 3.5, 6], ['Mercure', 4.9, 6], ['Mars', 6.8, 6], ['Vénus', 1.2, 7], ['Terre', 1.3, 7], ['Neptune', 4.9, 7], ['Uranus', 5.1, 7], ['Saturne', 1.2, 8], ['Jupiter', 1.4, 8]], 'du plus petit au plus grand'],
              ['masses', 'Masse (en kg)', [['Lune', 7.3, 22], ['Mercure', 3.3, 23], ['Mars', 6.4, 23], ['Vénus', 4.9, 24], ['Terre', 6, 24], ['Uranus', 8.7, 25], ['Neptune', 1, 26], ['Saturne', 5.7, 26], ['Jupiter', 1.9, 27]], 'de la plus petite à la plus grande']
            ]);
            const noms = (l) => l.map((x) => x[0]).join(', '), tri = (l, f) => l.slice().sort((x, y) => f(x) - f(y)), exact = (l) => tri(l, (x) => x[1] * 10 ** x[2]);
            // x : [nom, facteur affiché, exposant affiché] ; un des quatre n'est pas en écriture scientifique
            const L = cherche(() => { const l = tire(liste, 4), i = rnd(0, 3), fois = rnd(0, 1); return l.map((x, j) => (j === i ? [x[0], rond(fois ? x[1] * 10 : x[1] / 10), x[2] + (fois ? -1 : 1), 1] : x)); }, (l) => {
              const E = l.filter((x) => !x[3]).map((x) => x[2]), bon = noms(exact(l));
              return new Set(E).size < 3 && noms(tri(l, (x) => x[1])) !== bon && noms(tri(l, (x) => x[2] * 1000 + x[1])) !== bon;
            });
            const bon = exact(L), faible = L.find((x) => x[3]), parFacteur = tri(L, (x) => x[1]), parExposant = tri(L, (x) => x[2] * 1000 + x[1]), sansSigne = tri(L, (x) => -x[2] * 1000 + x[1]);
            const egal = cherche(() => rnd(0, 2), (i) => rang(bon[i][1] * 10 ** bon[i][2]) === rang(bon[i + 1][1] * 10 ** bon[i + 1][2])), swap = bon.map((x, i) => (i === egal ? bon[i + 1] : i === egal + 1 ? bon[i - 1] : x));
            const norme = (x) => { const v = x[1] * 10 ** x[2], n = rang(v); return sc(rond(v / 10 ** n), n); };
            return qcm({
              title: 'Ranger des mesures en notation scientifique', skill: 'Comparer et ranger des nombres en écriture scientifique',
              statement: `Ces quatre ${quoi} viennent de documents différents.` + tableau([['Nom', col], ...L.map((x) => [x[0], `$${sc(x[1], x[2])}$`])]) + `**Dans quel ordre les ranger, ${ordre} ?**`,
              bon: noms(bon),
              faux: [
                ...melange([
                  [noms(parFacteur), 'Tu as rangé les facteurs écrits devant les puissances. Ce sont d\'abord les puissances de $10$ qui décident de l\'ordre.'],
                  [noms(parExposant), `Attention : $${sc(faible[1], faible[2])}$ n'est pas en écriture scientifique. Avant de comparer les exposants, écris tous les nombres sous la même forme.`],
                  ...(L[0][2] < 0 ? [[noms(sansSigne), 'Tu as rangé les exposants sans tenir compte de leur signe. Entre $10^{-3}$ et $10^{-8}$, le plus petit est $10^{-8}$.']] : [])
                ]),
                [noms(swap), 'Plusieurs de ces nombres ont la même puissance de $10$ en écriture scientifique. Pour eux, il faut comparer les facteurs.'],
                [noms(bon.slice().reverse()), 'C\'est l\'ordre inverse. Relis la question : par quoi faut-il commencer ?']
              ],
              hint1: 'Écrire d\'abord les quatre nombres en écriture scientifique : un seul chiffre avant la virgule, différent de $0$.',
              hint2: `$${sc(faible[1], faible[2])} = ${norme(faible)}$. Comparer ensuite les exposants, puis les facteurs quand les exposants sont égaux.`,
              solution: `Un seul nombre n'est pas en écriture scientifique (${faible[0]}) :\n$$${sc(faible[1], faible[2])} = ${norme(faible)}$$\nOn compare d'abord les exposants, puis les facteurs :\n\n${bon.map((x) => `• ${x[0]} : $${norme(x)}$`).join('\n')}`
            });
          }
        ],
        3: [
          // ---------------------------------------- choisir un résultat grâce à un ordre de grandeur
          () => {
            const produit = rnd(0, 1), consigne = (x) => `Un seul de ces nombres peut être égal à $${x}$. **Lequel ?**\n\n*Un ordre de grandeur suffit : inutile de poser l'opération.*`;
            const commun = { title: 'Un seul résultat possible', skill: 'Contrôler un résultat par un ordre de grandeur' };
            if (produit) {
              const pres = () => rond(rnd(2, 9) + pick([-0.2, -0.1, 0.1, 0.2])), [a, b] = cherche(() => [pres(), pres()], ([x, y]) => Math.round(x) !== Math.round(y)), p = -rnd(2, 4), n = rnd(3, 6);
              const x = rond(a * 10 ** p), y = rond(b * 10 ** n), v = rond(x * y), u = Math.round(a), w = Math.round(b), e = p + n, approx = rond(u * w * 10 ** e);
              return qcm(Object.assign(commun, {
                statement: consigne(`${nb(x)} \\times ${nb(y)}`), bon: `$${nb(v)}$`,
                faux: tire([-2, -1, 1, 2], 4).map((k) => [`$${nb(rond(v * 10 ** k))}$`, `Ce nombre est beaucoup trop ${k > 0 ? 'grand' : 'petit'}. Remplace chaque facteur par un seul chiffre et une puissance de $10$, puis calcule de tête.`]),
                hint1: 'Remplacer chaque facteur par une valeur simple : un chiffre multiplié par une puissance de $10$.',
                hint2: `$${nb(x)} \\approx ${sc(u, p)}$ et $${nb(y)} \\approx ${sc(w, n)}$. Multiplier les chiffres, puis les puissances de $10$.`,
                solution: `On remplace chaque facteur par une valeur simple : $${nb(x)} \\approx ${sc(u, p)}$ et $${nb(y)} \\approx ${sc(w, n)}$.\n\n• Chiffres : $${u} \\times ${w} = ${u * w}$\n• Puissances : $10^{${p}} \\times 10^{${n}} = ${p10(e)}$\n\n${e ? `$${u * w} \\times ${p10(e)} = ${nb(approx)}$ : parmi` : 'Parmi'} les quatre nombres, seul $${nb(v)}$ est proche de $${nb(approx)}$.`
              }));
            }
            const [c, f] = cherche(() => [rnd(2, 9), rnd(11, 49) / 10], ([x, y]) => x * y < 10 && y % 1), a = rond(c * f), n = rnd(6, 9), p = rnd(2, 4), bon = `$${sc(f, n + p)}$`;
            return qcm(Object.assign(commun, {
              statement: consigne(`\\dfrac{${sc(a, n)}}{${sc(c, -p)}}`), bon,
              faux: [
                [`$${sc(f, n - p)}$`, `Tu as retiré $${p}$ à l'exposant $${n}$. Or le dénominateur est plus petit que $1$ : le quotient est donc plus grand que le numérateur.`],
                ...melange([
                  [`$${sc(f, -n - p)}$`, 'Ce nombre est minuscule. Or on divise un très grand nombre par un nombre plus petit que $1$ : le résultat est encore plus grand.'],
                  [`$${sc(f, n * p)}$`, `Tu as multiplié $${n}$ par $${p}$. Diviser par une puissance d'exposant négatif, c'est multiplier par son inverse : on compte ensuite tous les facteurs $10$.`],
                  [`$${sc(f, p - n)}$`, 'Ce nombre est plus petit que $1$. Or on divise un très grand nombre par un nombre plus petit que $1$ : le résultat est encore plus grand.']
                ])
              ],
              hint1: `Le dénominateur est-il plus grand ou plus petit que $1$ ? Que peut-on en déduire pour le quotient ?`,
              hint2: `Diviser par $10^{-${p}}$, c'est multiplier par son inverse, $10^{${p}}$.`,
              solution: `Le dénominateur est plus petit que $1$ : le quotient est plus grand que $${sc(a, n)}$. Cela écarte déjà les nombres trop petits.\n\nDiviser par $10^{-${p}}$ revient à multiplier par $10^{${p}}$ :\n$$\\frac{${nb(a)}}{${c}} \\times 10^{${n}} \\times 10^{${p}} = ${sc(f, n + p)}$$`
            }));
          },
          // ---------------------------------------- multiplier ou diviser ?
          () => {
            const [atome, a, n, objet, il, lo, hi] = pick([['de fer', 9.3, -23, 'Un clou en fer pur', 'il', 1, 8], ['d\'aluminium', 4.5, -23, 'Une feuille d\'aluminium pur', 'elle', 2, 15], ['d\'or', 3.3, -22, 'Une bague en or pur', 'elle', 2, 9], ['d\'argent', 1.8, -22, 'Une cuillère en argent pur', 'elle', 20, 60],
              ['de carbone', 2, -23, 'Un diamant, fait de carbone pur,', 'il', 0.1, 2], ['de plomb', 3.4, -22, 'Un poids de pêche en plomb pur', 'il', 2, 40], ['de zinc', 1.1, -22, 'Une plaque de zinc pur', 'elle', 5, 90]]);
            const [k, j] = cherche(() => [pick([1.5, 2, 3, 4, 5, 6, 7, 8, 9]), rnd(21, 23)], ([x, y]) => { const g = a * x * 10 ** (n + y); return g >= lo && g <= hi; });
            const m = rond(a * k * 10 ** (n + j)), compter = rnd(0, 1), atomeEst = `La masse d'un atome ${atome} est d'environ $${sc(a, n)}$ g.`, r = rang(m / a), q = rond(m / a), dix = p10(n + j);
            return exo(Object.assign({
              title: 'Compter des atomes', skill: 'Choisir l\'opération et calculer avec des puissances de 10',
              hint1: 'Tous les atomes de l\'objet ont la même masse. Quel lien y a-t-il entre la masse d\'un atome, le nombre d\'atomes et la masse de l\'objet ?'
            }, compter ? {
              statement: `${atomeEst} ${objet} a une masse de $${nb(m)}$ g.\n\n**Combien d'atomes contient-${il} environ ?** Donner l'écriture scientifique du résultat.\n\n*(Saisir par exemple \`4,2*10^5\`.)*`,
              answer: `${rep(k)}*10^${j}`, acceptedAnswers: [`${rep(k)}*10^${j} atomes`],
              hint2: `On cherche combien de fois $${sc(a, n)}$ g est contenu dans $${nb(m)}$ g : c'est une division.`,
              solution: `On cherche combien de fois la masse d'un atome est contenue dans celle de l'objet : on divise.\n$$\\frac{${nb(m)}}{${sc(a, n)}} = \\frac{${nb(m)}}{${nb(a)}} \\times 10^{${-n}}$$\nOr $${nb(m)} \\div ${nb(a)} = ${nb(q)}$ : il y a environ $${nb(q)} \\times 10^{${-n}}$ atomes${r ? `, soit $${sc(k, j)}$ en écriture scientifique` : ''}.`,
              fautes: [
                { a: [`${rep(rond(m * a))}*10^${n}`, `${rep(q)}*10^${n}`], m: 'Ton résultat est plus petit que $1$, alors que l\'objet contient énormément d\'atomes. Faut-il multiplier ou diviser les deux masses ? Vérifie aussi le signe de l\'exposant.' },
                ...(r ? [{ a: `${rep(k)}*10^${-n}`, m: `Tu as remplacé $${nb(q)}$ par $${nb(k)}$ sans changer la puissance de $10$ : la valeur du nombre n'est plus la même.` }] : [])
              ]
            } : {
              statement: `${atomeEst} ${objet} contient environ $${sc(k, j)}$ atomes.\n\n**Quelle est sa masse, en grammes ?** Donner l'écriture décimale du résultat.`,
              answer: rep(m),
              hint2: `Il y a $${sc(k, j)}$ atomes de $${sc(a, n)}$ g chacun : c'est une multiplication.`,
              solution: `Tous les atomes ont la même masse : on multiplie cette masse par le nombre d'atomes.\n\n• Nombres : $${nb(k)} \\times ${nb(a)} = ${nb(rond(k * a))}$\n• Puissances : $10^{${j}} \\times 10^{${n}} = ${dix}$\n\n${n + j ? `$${nb(rond(k * a))} \\times ${dix} = ${nb(m)}$ : la` : 'La'} masse de l'objet est d'environ $${nb(m)}$ g.`,
              fautes: [
                { a: `${rep(Number((k / a).toFixed(2)))}*10^${j - n}`, m: 'Tu as divisé. Or chaque atome apporte la même masse : on la prend autant de fois qu\'il y a d\'atomes.' },
                { a: `${rep(rond(k * a))}*10^${j - n}`, m: 'Ton résultat est gigantesque. Vérifie le signe de l\'exposant dans la masse d\'un atome : multiplier par cette puissance rend le nombre plus petit.' }
              ]
            }));
          },
          // ---------------------------------------- multiplier chaque jour par le même nombre
          () => {
            const [debut, surface, tout, le] = pick([['Des nénuphars poussent sur un étang.', 'La surface qu\'ils couvrent', 'l\'étang est entièrement couvert', 'de l\'étang'], ['Une algue se développe dans un bassin.', 'La surface qu\'elle couvre', 'le bassin est entièrement couvert', 'du bassin'], ['Une moisissure pousse sur une tranche de pain.', 'La surface qu\'elle couvre', 'la tranche est entièrement couverte', 'de la tranche']]);
            const b = pick([2, 2, 3]), verbe = b === 2 ? 'double' : 'triple', arriere = rnd(0, 1);
            const commun = { title: 'Une croissance très rapide', skill: 'Utiliser les puissances dans une évolution répétée' };
            if (arriere) {
              const k = b === 2 ? rnd(2, 5) : rnd(2, 3), v = b ** k, D = cherche(() => (b === 2 ? rnd(12, 30) : rnd(9, 18)), (x) => x - k !== v); // en 40 jours, une tranche qui triple partirait de moins d'un atome
              return exo(Object.assign(commun, {
                statement: `${debut} ${surface} **${verbe} chaque jour**. Au bout de $${D}$ jours, ${tout}.\n\n**Au bout de combien de jours la surface couverte n'était-elle que $\\dfrac{1}{${v}}$ de celle ${le} ?**`,
                answer: String(D - k),
                hint1: `Quand on avance d'un jour, la surface est multipliée par $${b}$. Que se passe-t-il quand on recule d'un jour ?`,
                hint2: `En reculant d'un jour, on divise par $${b}$. Combien de fois faut-il diviser par $${b}$ pour arriver à $\\dfrac{1}{${v}}$ ?`,
                solution: `En reculant d'un jour, on divise la surface par $${b}$.\n\nOr $\\dfrac{1}{${v}} = \\dfrac{1}{${b}^{${k}}}$ : il faut diviser $${k}$ fois par $${b}$, donc reculer de $${k}$ jours. $${D} - ${k} = ${D - k}$ : c'était au bout de $${D - k}$ jours.`,
                fautes: nets(D - k, [
                  { a: [1, 2, ...(D > v ? [0] : [])].map((i) => arrondi(D / v, i)), m: `Tu as divisé la durée par $${v}$. Or la surface n'est pas proportionnelle au temps : elle ${verbe} chaque jour.` },
                  ...(D > v ? [{ a: String(D - v), m: `Tu as retiré $${v}$ jours. En reculant d'un seul jour, on divise déjà la surface par $${b}$ : compte plutôt ces divisions.` }] : []),
                  { a: String(k), m: 'C\'est le nombre de jours à remonter depuis la fin. La question porte sur la durée écoulée depuis le début.' }
                ])
              }));
            }
            const i = rnd(2, 9), k = b === 2 ? rnd(4, 8) : rnd(3, 5), j = i + k, v = b ** k, F = Array(k).fill(b).join(' \\times ');
            return exo(Object.assign(commun, {
              statement: `${debut} ${surface} **${verbe} chaque jour**.\n\n**Par combien cette surface est-elle multipliée entre le jour $${i}$ et le jour $${j}$, à la même heure ?**`,
              answer: String(v), acceptedAnswers: [`${v} fois`],
              hint1: `D'un jour au suivant, on multiplie par $${b}$. Combien de fois recommence-t-on entre le jour $${i}$ et le jour $${j}$ ?`,
              hint2: `Il y a $${j} - ${i} = ${k}$ jours d'écart. Écrire le produit de tous les facteurs $${b}$.`,
              solution: `Du jour $${i}$ au jour $${j}$, il y a $${j} - ${i} = ${k}$ jours d'écart. Chaque jour, on multiplie par $${b}$ :\n$$${k > 6 ? '' : `${F} = `}${b}^{${k}} = ${v}$$\nLa surface est multipliée par $${v}$.`,
              fautes: nets(v, [
                { a: String(b * k), m: `Tu as multiplié $${b}$ par le nombre de jours. Chaque jour, on multiplie de nouveau par $${b}$ : c'est un produit de facteurs égaux.` },
                { a: String(k), m: `C'est le nombre de jours écoulés. Chaque jour, la surface est multipliée par $${b}$ : que devient-elle après deux jours ?` },
                { a: String(b ** (k + 1)), m: `Tu as compté un jour de trop. Du jour $${i}$ au jour $${i + 1}$, on multiplie une seule fois par $${b}$.` },
                { a: String(b ** (k - 1)), m: `Il manque un jour. Du jour $${i}$ au jour $${i + 1}$, on multiplie déjà une fois par $${b}$.` }
              ])
            }));
          }
        ],
        4: [
          // ---------------------------------------- une suite de chiffres qui se répète
          () => {
            const [b, U] = pick([[2, [2, 4, 8, 6]], [3, [3, 9, 7, 1]], [7, [7, 9, 3, 1]], [8, [8, 4, 2, 6]], [3, [3, 9, 7, 1]], [7, [7, 9, 3, 1]], [4, [4, 6]], [9, [9, 1]]]), t = U.length, n = rnd(Math.ceil(16 / Math.log10(b)) + 1, 99), r = n % t, q = Math.floor(n / t), u = U[(n - 1) % t];
            const suite = `$${U.join('$, $')}$`, rang1 = ['premier', 'deuxième', 'troisième'][r - 1];
            return exo({
              title: 'Défi : le chiffre des unités d\'une grande puissance', skill: 'Trouver une régularité dans les puissances d\'un nombre',
              statement: `Le nombre $${b}^{${n}}$ s'écrit avec $${Math.floor(n * Math.log10(b)) + 1}$ chiffres : une calculatrice de collège ne les affiche pas tous.\n\n**Quel est son chiffre des unités ?**`,
              answer: String(u),
              hint1: `Calculer $${b}^2$, $${b}^3$, $${b}^4$, $${b}^5$ et $${b}^6$, puis noter seulement leur chiffre des unités. Que remarque-t-on ?`,
              hint2: `Les chiffres des unités reviennent de $${t}$ en $${t}$. Diviser l'exposant $${n}$ par $${t}$ et regarder le reste.`,
              solution: `Pour passer d'une puissance à la suivante, on multiplie par $${b}$ : le nouveau chiffre des unités ne dépend que du précédent. On obtient ${suite}, puis de nouveau $${U[0]}$ : la liste se répète de $${t}$ en $${t}$.\n\n${r ? `$${n} = ${t} \\times ${q} + ${r}$ : après $${q}$ listes complètes, on prend le ${rang1} chiffre de la liste.` : `$${n} = ${t} \\times ${q}$ : on s'arrête à la fin d'une liste complète, sur son dernier chiffre.`} Le chiffre des unités de $${b}^{${n}}$ est $${u}$.`,
              fautes: [
                { a: U.filter((x) => x !== u).map(String), m: `Ce chiffre est bien dans la liste qui se répète, mais pas à ce rang. Vérifie le reste de la division de $${n}$ par $${t}$.` },
                { a: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => !U.includes(x)).map(String), m: `Aucune puissance de $${b}$ d'exposant positif ne se termine par ce chiffre. Calcule les premières et observe leur dernier chiffre.` }
              ]
            });
          },
          // ---------------------------------------- une maquette du système solaire
          () => {
            const [objet, cm] = pick([['une bille de $1{,}4$ cm', 1.4], ['une balle de $2{,}8$ cm', 2.8], ['une balle de $7$ cm', 7], ['une boule de $14$ cm', 14], ['un ballon de $28$ cm', 28], ['un ballon de $70$ cm', 70]]), F = Math.round(1.4e9 / (cm / 100)), f = rang(F), g = rond(F / 10 ** f), facteur = g === 1 ? `10^{${f}}` : sc(g, f);
            const loin = rnd(0, 1), [astre, a, n] = loin ? pick([['Mercure', 5.8, 10], ['Vénus', 1.1, 11], ['La Terre', 1.5, 11], ['Mars', 2.3, 11], ['Jupiter', 7.8, 11], ['Saturne', 1.4, 12], ['Uranus', 2.9, 12], ['Neptune', 4.5, 12]]) : pick([['Mars', 6.8, 6], ['La Terre', 1.3, 7], ['Neptune', 4.9, 7], ['Uranus', 5.1, 7], ['Saturne', 1.2, 8], ['Jupiter', 1.4, 8]]);
            const m = rond(a * 10 ** n / F), v = loin ? m : rond(m * 1000), quotient = rond(a / g), nom = astre === 'La Terre' ? 'la Terre' : astre, dm = rond(cm / 100), e = rang(dm);
            return exo({
              title: 'Défi : le système solaire en modèle réduit', skill: 'Utiliser une échelle avec des puissances de 10',
              statement: `Dans une maquette du système solaire, toutes les longueurs réelles sont divisées par le même nombre. Le Soleil a un diamètre d'environ $1{,}4 \\times 10^9$ m. Sur la maquette, c'est ${objet} de diamètre.\n\n${loin ? `${astre} est à environ $${sc(a, n)}$ m du Soleil. **À quelle distance du Soleil, en mètres, faut-il placer cette planète sur la maquette ?**` : `${astre} a un diamètre d'environ $${sc(a, n)}$ m. **Quel est, en millimètres, le diamètre de cette planète sur la maquette ?**`}\n\n*(Calculer avec ces valeurs, sans arrondir.)*`,
              answer: rep(v),
              hint1: 'Commencer par le Soleil : par quel nombre son diamètre a-t-il été divisé ? Attention aux unités.',
              hint2: `$${nb(cm)}$ cm $= ${sc(rond(dm / 10 ** e), e)}$ m. Diviser $1{,}4 \\times 10^9$ par ce nombre, puis faire la même réduction pour ${nom}.`,
              solution: `**Le nombre par lequel on divise.** $${nb(cm)}$ cm $= ${sc(rond(dm / 10 ** e), e)}$ m et\n$$\\frac{1{,}4 \\times 10^{9}}{${sc(rond(dm / 10 ** e), e)}} = ${facteur}$$\n**${loin ? 'La distance' : 'Le diamètre'}.** On divise par ce même nombre :\n$$\\frac{${sc(a, n)}}{${facteur}} = ${nb(quotient)}${fois10(n - f)}$$\n${loin ? `Il faut placer cette planète à $${nb(v)}$ m du Soleil.` : `Le diamètre est de $${nb(m)}$ m, soit $${nb(v)}$ mm.`}`,
              fautes: nets(rep(v), [
                { a: rep(rond(v * 100)), m: 'Ton résultat est cent fois trop grand. As-tu converti en mètres le diamètre du Soleil de la maquette ?' },
                ...(loin ? [] : [{ a: rep(m), m: 'C\'est le diamètre en mètres. Relis l\'unité demandée.' }, { a: rep(rond(m * 100)), m: 'C\'est le diamètre en centimètres. Relis l\'unité demandée.' }])
              ])
            });
          },
          // ---------------------------------------- transformer une somme en produit
          () => {
            const forme = rnd(0, 3), a = rnd(12, 40);
            const [p, x, y, s] = forme === 0 ? pick([[2, 1, 1, 1], [3, 1, 1, 1], [5, 1, 1, 1]]) : forme === 1 ? [2, 1, 1, 2] : forme === 2 ? pick([[2, 3, 5, 3], [2, 7, 9, 4], [2, 5, 11, 4], [3, 2, 7, 2], [3, 4, 5, 2], [5, 2, 3, 1], [5, 11, 14, 2]]) : [pick([2, 3, 5, 10]), 0, 0, -1];
            const P = `${p}^{${a}}`, prec = `${p}^{${a - 1}}`, nombre = forme === 0 ? p : 4, k = a + s;
            const A = forme < 2 ? Array(nombre).fill(P).join(' + ') : forme === 2 ? `${x} \\times ${P} + ${y} \\times ${P}` : `${P} - ${p === 2 ? '' : `${p - 1} \\times `}${prec}`;
            const total = forme < 2 ? nombre : x + y, mots = { 2: 'Deux', 3: 'Trois', 4: 'Quatre', 5: 'Cinq' };
            return exo({
              title: 'Défi : une puissance cachée dans une somme', skill: 'Transformer une somme de puissances en un produit',
              statement: `On écrit $A = ${A}$ sous la forme $${p}^k$. **Donner la valeur de $k$.**`,
              answer: String(k),
              hint1: forme === 3 ? `C'est une différence : on ne soustrait pas les exposants. Écrire $${P}$ comme un produit qui contient $${prec}$.` : `C'est une somme : on n'ajoute pas les exposants. Combien de fois le nombre $${P}$ apparaît-il en tout ?`,
              hint2: forme === 3 ? `$${P} = ${p} \\times ${prec}$ : on en retire $${p === 2 ? '' : `${p - 1} \\times `}${prec}$. Combien de fois $${prec}$ reste-t-il ?` : `Il y a $${total}$ fois $${P}$, donc $A = ${total} \\times ${P}$. ${s > 1 ? `Écrire $${total}$ avec des facteurs $${p}$.` : `Combien de facteurs $${p}$ ce produit contient-il ?`}`,
              solution: forme === 3 ? `$${P} = ${p} \\times ${prec}$. On retire ${p === 2 ? 'une fois' : `$${p - 1}$ fois`} $${prec}$ : il reste une fois $${prec}$.\n\nDonc $A = ${prec}$ et $k = ${k}$.` : `${forme < 2 ? `${mots[nombre]} termes égaux à $${P}$, c'est $${total}$ fois $${P}$` : `$${x}$ fois $${P}$ et encore $${y}$ fois $${P}$, c'est $${total}$ fois $${P}$`} :\n$$${total} \\times ${P} = ${s > 1 ? `${p}^{${s}} \\times ${P} = ` : ''}${p}^{${k}}$$\nIl y a $${s} + ${a} = ${k}$ facteurs $${p}$, donc $k = ${k}$.`,
              fautes: [entiere(p), ...nets(k, forme === 3 ? [
                { a: '1', m: 'Tu as soustrait les exposants. Cela convient pour un quotient, pas pour une différence.' },
                { a: String(a), m: `$${P}$ est le premier terme. On lui retire un nombre : le résultat est plus petit.` }
              ] : [
                { a: String(a * (forme < 2 ? nombre : 2)), m: 'Tu as ajouté les exposants. Cela convient pour un produit de puissances, pas pour une somme.' },
                { a: String(a), m: `C'est l'exposant de $${P}$ seul. Or $A$ contient plusieurs fois ce nombre : il est plus grand.` },
                ...(total !== s ? [{ a: String(a + total), m: `Tu as ajouté $${total}$ à l'exposant. Il y a bien $${total}$ fois $${P}$, mais $${total}$ n'est pas $${p}^{${total}}$ : combien de facteurs $${p}$ contient-il ?` }] : [])
              ])]
            });
          },
          // ---------------------------------------- comparer un nombre de codes et une durée
          () => {
            const [duree, J] = pick([['d\'une journée', 1], ['d\'une semaine', 7], ['d\'une année', 365], ['de dix années', 3650], ['d\'un siècle', 36500]]), S = J * 86400;
            const t = cherche(() => pick([0.1, 0.2, 0.5, 2, 3, 4, 5, 10]), (y) => S / y / 10 ** rang(S / y) > 1.1), x = rond(S / t), r = rang(x), n = r + 1, arr = Math.round(x / 10 ** (r - 1)) / 10;
            return exo({
              title: 'Défi : un cadenas assez long', skill: 'Comparer une puissance de 10 et une durée',
              statement: `Un cadenas s'ouvre avec un code formé de chiffres de $0$ à $9$. Un robot essaie tous les codes possibles, l'un après l'autre. Chaque essai dure $${nb(t)}$ s.\n\n**Combien de chiffres le code doit-il avoir, au minimum, pour que le robot ait besoin de plus ${duree} pour tout essayer ?**${S > 1e7 ? '\n\n*(On compte $365$ jours par année.)*' : ''}`,
              answer: String(n), acceptedAnswers: [`${n} chiffres`],
              hint1: 'Avec $2$ chiffres, il y a $100$ codes, de $00$ à $99$. Combien y en a-t-il avec $3$ chiffres ? Avec $n$ chiffres ?',
              hint2: `Convertir la durée en secondes, puis chercher combien de codes le robot essaie pendant ce temps.`,
              solution: `**Le délai, en secondes.** Une journée dure $24 \\times 3\\,600 = 86\\,400$ s.${J > 1 ? ` Pour $${nb(J)}$ jours :\n$$${nb(J)} \\times 86\\,400 = ${nb(S)}$$\n` : '\n\n'}**Les essais.** On divise le délai par la durée d'un essai :\n$$\\frac{${nb(S)}}{${nb(t)}} = ${nb(x)}$$\nPendant ce temps, le robot essaie $${nb(x)}$ codes, ${rond(arr * 10 ** r) === x ? 'soit' : 'soit environ'} $${sc(arr, r)}$.\n\n**Les codes.** Avec $n$ chiffres, il y a $10^n$ codes. Or $10^{${r}}$ est plus petit que ce nombre d'essais, et $10^{${n}}$ est plus grand : il faut au moins $${n}$ chiffres.`,
              fautes: [
                { a: [n - 1, n - 2].filter((i) => i > 0).map(String), m: 'Avec ce nombre de chiffres, le robot a tout essayé avant la fin du délai.' },
                { a: [n + 1, n + 2].map(String), m: 'Ce code est assez long, mais un code plus court suffit déjà : on cherche le nombre minimum de chiffres.' },
                { a: /^\s*10\s*\^/, m: 'C\'est un nombre de codes. On demande le nombre de chiffres du code.' }
              ]
            });
          }
        ]
      };
    }
  });
})();
