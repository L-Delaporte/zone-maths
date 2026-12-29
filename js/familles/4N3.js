/**
 * 4N3 (4e, Puissances d'un nombre et puissances de 10) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/4N3.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, txt, exo, qcm, multi, tableau, programme } = G.atelier;
  const { C, fig, rect, L, T, fleche, point } = G.atelierFigures;
  const S = String;
  const SCI = '\n\n*Saisir par exemple `4,2*10^5`.*';
  /** Écriture décimale exacte de D × 10^e (D entier) : dec(47, -6) donne « 0,000047 » */
  const dec = (D, e) => {
    if (e >= 0) return S(D) + '0'.repeat(e);
    const t = S(D).padStart(1 - e, '0'), i = t.length + e, f = t.slice(i).replace(/0+$/, '');
    return t.slice(0, i) + (f ? ',' + f : '');
  };
  /** La même, en LaTeX, avec les milliers séparés */
  const tex = (D, e) => { const [a, b] = dec(D, e).split(','); return a.replace(/\B(?=(\d{3})+$)/g, '\\,') + (b ? `{,}${b}` : ''); };
  /** Écriture m × 10^e, avec m donné par ses chiffres et le nombre de chiffres après la virgule */
  const pw = (e, z = 10) => (e === 1 ? S(z) : `${z}^{${e}}`);
  const sci = (m, e) => `${nb(m)} \\times ${pw(e)}`;
  /** Une seule explication par réponse fausse, jamais la bonne réponse */
  const uniq = (l, juste) => { const v = (x) => S(x).replace('.', ','), vus = [v(juste)]; return l.map((f) => { const a = [].concat(f.a).filter((x) => !vus.includes(v(x))); vus.push(...a.map(v)); return { a, m: f.m }; }).filter((f) => f.a.length); };
  const net = (x) => Number(x.toPrecision(10));
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const haut = (n) => '10' + S(n).replace(/./g, (c) => SUP[c]);
  const NOM = { '-9': 'nano', '-6': 'micro', '-3': 'milli', 3: 'kilo', 6: 'méga', 9: 'giga', 12: 'téra' };
  const LETTRES = { 3: 'mille', 6: 'million', 9: 'milliard', '-1': 'dixième', '-2': 'centième', '-3': 'millième', '-6': 'millionième', '-9': 'milliardième' };
  /** Exposants écrits en chiffres dans un texte, dans l'ordre */
  const expos = (t) => [...t.matchAll(/\^\{?(-?\d+)\}?/g)].map((m) => +m[1]);

  // Objets rangés par ordre de grandeur, en mètres
  const TAILLES = [[-10, 'un atome'], [-8, 'la membrane d\'une cellule'], [-7, 'un virus'], [-6, 'une bactérie'], [-5, 'un globule rouge'], [-4, 'l\'épaisseur d\'un cheveu'], [-3, 'une tête d\'épingle'], [-2, 'la largeur d\'un doigt'], [0, 'un grand pas'], [1, 'un autobus'], [2, 'un terrain de football'], [4, 'l\'altitude de l\'Everest'], [7, 'le diamètre de la Terre'], [9, 'le diamètre du Soleil'], [11, 'la distance Terre-Soleil']];

  Object.assign(G, {
    fautes_4N3(q, o) {
      if (q.fautes && /^Nombre de zéros|^Reconnaître une écriture|^Préfixes : retrouver|^Écriture décimale d'une|^Puissance d'un nombre négatif|^Regrouper des|retrouver un exposant/.test(q.title)) return []; // messages écrits par le générateur
      const s = q.statement, E = expos(s), [a, b, c] = E, rep = Number(S(q.answer).replace(',', '.')), N = o.nombres(s);
      const SIGNE = 'La taille de l\'exposant est bonne, mais pas son signe. Un nombre plus petit que $1$ a un exposant négatif, un nombre plus grand que $10$ a un exposant positif.';
      const COEF = 'Le nombre placé devant a-t-il un seul chiffre avant la virgule ?';
      const suite = (l) => l.filter(({ a: x }) => x !== null && !Number.isNaN(x));
      const liste = () => { switch (q.title) {
        case 'Puissance d\'un nombre entier': {
          const [x, n] = N;
          return [{ a: S(x * n), m: `Tu as multiplié $${x}$ par $${n}$. L'exposant compte les facteurs : on multiplie $${x}$ par lui-même.` },
            { a: S(n ** x), m: 'Tu as échangé le nombre et l\'exposant. C\'est le grand nombre du bas qui est multiplié par lui-même.' },
            { a: S(x ** (n + 1)), m: 'Compte les facteurs : tu en as écrit un de trop pour cet exposant.' }].concat(n > 2 ? [{ a: S(x ** (n - 1)), m: 'Compte les facteurs : il en manque un pour cet exposant.' }] : []);
        }
        case 'Puissance d\'un nombre négatif': {
          const [x, n] = N;
          return [{ a: S(-rep), m: 'Le calcul est bon, mais pas le signe. Compte les facteurs négatifs : leur nombre est-il pair ou impair ?' },
            { a: [S(x * n), S(-x * n)], m: `Tu as multiplié par $${n}$. L'exposant compte les facteurs : on multiplie le nombre par lui-même.` }];
        }
        case 'Exposant 0 ou 1': {
          const n = a, x = N[N.length - 2], k = N.length > 2 ? N[0] : 1;
          return n === 0
            ? [{ a: '0', m: 'Un exposant $0$ ne donne pas $0$. Continue la suite des puissances en divisant chaque fois par le nombre : que trouve-t-on juste après l\'exposant $1$ ?' },
              { a: S(k * x), m: 'C\'est le résultat avec l\'exposant $1$. Pour passer à l\'exposant $0$, on divise encore une fois par le nombre.' }]
            : [{ a: S(k), m: 'C\'est le résultat avec l\'exposant $0$. Avec l\'exposant $1$, il y a un facteur : le nombre lui-même.' },
              { a: S(k * x * x), m: 'L\'exposant $1$ veut dire un seul facteur : on ne multiplie pas le nombre par lui-même.' }];
        }
        case 'Écriture décimale d\'une puissance de 10':
          return a < 0
            ? [{ a: [S(-(10 ** -a)), o.decimal(-(10 ** a), 9)], m: 'Un exposant négatif ne donne pas un nombre négatif : il annonce un inverse. Le résultat est un petit nombre positif.' },
              { a: S(10 ** -a), m: 'Tu as oublié le signe de l\'exposant. Il annonce un inverse : on divise $1$ par ce nombre.' },
              { a: S(10 * a), m: `Tu as multiplié $10$ par $${a}$. Une puissance n'est pas un produit par l'exposant.` },
              { a: [o.decimal(10 ** (a + 1), 9), o.decimal(10 ** (a - 1), 9)], m: 'Le chiffre $1$ n\'est pas au bon rang. L\'exposant donne son rang après la virgule.' }]
            : [{ a: S(10 * a), m: `Tu as multiplié $10$ par $${a}$. Ici, $10$ est multiplié par lui-même.` },
              { a: [S(10 ** (a + 1)), S(10 ** (a - 1))], m: 'Compte les zéros écrits après le $1$ : leur nombre est égal à l\'exposant.' }];
        case 'Nombre de zéros d\'une puissance de 10':
          return [{ a: S(a + 1), m: 'C\'est le nombre de chiffres en tout, avec le $1$. On demande seulement les zéros.' },
            { a: S(10 * a), m: 'Tu as multiplié $10$ par l\'exposant. Écris le nombre en entier, puis compte ses zéros.' }];
        case 'Trouver le nombre placé devant la puissance de 10': {
          const x = S(rep).replace('.', '');
          return [{ a: [x, x + '0'], m: 'Ce nombre a les bons chiffres, mais il dépasse $10$. Il faut un seul chiffre avant la virgule.' },
            { a: o.decimal(rep / 10, 4), m: 'Ce nombre est plus petit que $1$. Il faut un chiffre non nul avant la virgule.' }];
        }
        case 'Reconnaître une écriture scientifique':
          // les quatre choix sont égaux : on les reconnaît à leur écriture, pas à leur valeur
          return [{ a: /^0\{,\}/, m: 'Le nombre placé devant est plus petit que $1$ : son chiffre avant la virgule est $0$.' }, { a: /^\d{2,}/, m: 'Le nombre placé devant dépasse $10$ : il doit avoir un seul chiffre avant la virgule.' }];
        case 'Produit de puissances d\'un même nombre':
          return [{ a: S(E.reduce((x, y) => x * y, 1)), m: 'Tu as multiplié les exposants. Écris tous les facteurs : on les compte, donc les exposants s\'ajoutent.' }];
        case 'Produit de puissances de 10':
          return [{ a: S(a * b), m: 'Tu as multiplié les exposants. Dans un produit, ils s\'ajoutent.' },
            { a: S(a - b), m: 'Tu as soustrait les exposants : c\'est la règle du quotient. Ici, le signe est $\\times$.' }];
        case 'Quotient de puissances de 10':
          return [{ a: S(a + b), m: 'Tu as ajouté les exposants : c\'est la règle du produit. Dans un quotient, on soustrait celui du bas.' },
            { a: S(b - a), m: 'La soustraction est à l\'envers : on part de l\'exposant du haut et on enlève celui du bas.' }];
        case 'Calcul combiné de puissances de 10': case 'Règles de calcul sur les puissances de 10':
          return [{ a: S(a + b), m: 'C\'est l\'exposant du numérateur. Il reste à diviser par la puissance du bas.' },
            { a: S(a * b - c), m: 'En haut, tu as multiplié les exposants. Dans un produit, ils s\'ajoutent.' },
            { a: S(a + b + c), m: 'Tu as ajouté les trois exposants. Celui du bas se soustrait, car on divise.' }];
        case 'Puissance d\'une puissance de 10':
          return [{ a: S(a + b), m: `Tu as ajouté les exposants. Ici, $10^{${a}}$ est écrit $${b}$ fois comme facteur.` }];
        case 'Pour aller plus loin : puissance d\'une puissance':
          return [{ a: S(a + b), m: `Tu as ajouté les exposants. La parenthèse est écrite $${b}$ fois comme facteur.` }];
        case 'Regrouper des facteurs 2 et 5':
          return [{ a: S(2 * a), m: 'Tu as ajouté les exposants, mais les facteurs ne sont pas tous égaux. Forme des paires $2 \\times 5$ et compte les paires.' },
            { a: S(a * a), m: 'Tu as multiplié les exposants. Forme des paires $2 \\times 5$ et compte les paires.' }];
        case 'Préfixes : convertir avec une puissance de 10': case 'Préfixes : retrouver la puissance de 10':
          return [{ a: S(-rep), m: 'Ce préfixe rend-il l\'unité plus grande ou plus petite ?' },
            { a: [3, 6, 9].map((x) => S(Math.sign(rep) * x)).filter((x) => x !== S(rep)), m: 'C\'est l\'exposant d\'un autre préfixe. Récite-les dans l\'ordre, de trois en trois, à partir de l\'unité.' }];
        case 'Corriger l\'erreur : produit de puissances':
          return uniq([{ a: S(E[E.length - 1]), m: 'C\'est le résultat du travail proposé, qui contient une erreur. Refais toi-même le calcul, ligne par ligne.' },
            { a: S(a + b), m: 'C\'est l\'exposant du numérateur. Il reste à diviser par la puissance du bas.' },
            { a: S(a * b - c), m: 'En haut, tu as multiplié les exposants. Dans un produit, ils s\'ajoutent.' },
            { a: S(a + b + c), m: 'Tu as ajouté les trois exposants. Celui du bas se soustrait, car on divise.' }], S(q.answer));
        case 'Trouver l\'erreur : produit de puissances':
          return [{ a: '1', m: 'La ligne 1 recopie l\'énoncé. Compare chaque ligne avec celle qui la précède.' },
            { a: /./, m: 'Compare chaque ligne avec la précédente, en comptant les facteurs $10$ en haut, puis en bas. On cherche la première qui ne va pas.' }];
        case 'Calcul combiné avec des puissances de 10': case 'Pour aller plus loin : calcul combiné avec les formules générales': {
          const [n, m, p, r = 0] = E;
          return suite([{ a: S(n * m * p + r), m: 'Dans la parenthèse, tu as multiplié les exposants. Pour un produit, ils s\'ajoutent.' },
            { a: S(n + m + p + r), m: 'Tu as ajouté l\'exposant extérieur. La parenthèse entière est répétée comme facteur : on multiplie.' },
            { a: S(n + m * p + r), m: 'L\'exposant extérieur porte sur toute la parenthèse, donc sur les deux puissances.' },
            { a: r ? S((n + m) * p) : null, m: 'Il reste à multiplier par la dernière puissance.' }]);
        }
        case 'Notation scientifique d\'un grand nombre': {
          return [{ a: S(-rep), m: SIGNE }, { a: S(rep + 1), m: 'C\'est peut-être le nombre de chiffres. Compte plutôt les rangs dont la virgule se déplace, jusqu\'après le premier chiffre.' }];
        }
        case 'Notation scientifique d\'un petit nombre décimal':
          return [{ a: S(-rep), m: SIGNE }, { a: S(rep + 1), m: 'As-tu compté seulement les zéros après la virgule ? Il faut aussi franchir le premier chiffre non nul.' }];
        case 'Écrire un grand nombre en écriture scientifique': case 'Écrire un petit nombre en écriture scientifique': case 'Transformer en écriture scientifique': {
          const [m, k] = S(q.answer).split('*10^'), M = m.replace('.', ','), t = /^T/.test(q.title);
          return suite([{ a: t ? `${M}*10^${2 * a - Number(k)}` : null, m: 'Le nombre placé devant est bon. Vérifie le sens : quand on le rend plus petit, l\'exposant doit augmenter, et inversement.' },
            { a: t ? `${M}*10^${a}` : null, m: 'Tu as changé le nombre placé devant sans changer l\'exposant : la valeur de $A$ n\'est plus la même.' },
            { a: `${M}*10^${-k}`, m: 'Le nombre placé devant est bon. Vérifie le signe de l\'exposant : le nombre est-il plus grand que $10$ ou plus petit que $1$ ?' },
            { a: [`${M}*10^${+k + 1}`, `${M}*10^${k - 1}`], m: 'Le nombre placé devant est bon. Compte de nouveau les rangs dont la virgule se déplace.' }]);
        }
        case 'Multiplier un décimal par une puissance de 10': {
          const x = N[0], k = a;
          return [{ a: o.decimal(net(x * 10 ** -k), 9), m: 'La virgule est partie dans le mauvais sens. Un exposant positif agrandit le nombre, un exposant négatif le rend plus petit.' },
            { a: o.decimal(net(x * 10 * k), 6), m: 'Tu as multiplié par $10$, puis par l\'exposant. L\'exposant dit combien de fois on multiplie ou on divise par $10$.' },
            { a: [o.decimal(net(x * 10 ** (k + 1)), 9), o.decimal(net(x * 10 ** (k - 1)), 9)], m: 'Compte de nouveau les rangs : la virgule n\'est pas à la bonne place.' }];
        }
        case 'Écriture décimale à partir de la notation scientifique': {
          const x = N[0], k = a;
          return [{ a: S(x * 10 * k), m: 'Tu as multiplié par $10$, puis par l\'exposant. Calcule d\'abord la puissance de $10$.' },
            { a: S((10 * x) ** k), m: 'L\'exposant porte seulement sur $10$, pas sur le nombre placé devant.' },
            { a: [S(x * 10 ** (k + 1)), S(x * 10 ** (k - 1))], m: 'Compte de nouveau les zéros : c\'est l\'exposant qui en donne le nombre.' }];
        }
        case 'Défi : Grand quotient de puissances (Notation scientifique)': {
          const [p, r, u, v] = E, e = p + r - u * v;
          return [{ a: S(e), m: 'C\'est l\'exposant avant la dernière étape. Le nombre placé devant a-t-il un seul chiffre avant la virgule ?' },
            { a: S(p + r - (u + v) + rep - e), m: 'Au dénominateur, la puissance d\'une puissance : les exposants se multiplient, ils ne s\'ajoutent pas.' },
            { a: [S(p + r + u * v), S(p + r + u * v + rep - e)], m: 'Tu as ajouté l\'exposant du dénominateur. On divise : il se soustrait.' }];
        }
        case 'Défi : produit en écriture scientifique': case 'Défi : puissances de 10 en contexte': {
          if (/\*10\^/.test(q.answer)) { const [m0, k] = S(q.answer).split('*10^'), M = m0.replace('.', ','), prod = { a: `${M}*10^${a * b}`, m: 'Le nombre placé devant est bon, mais tu as multiplié les exposants. Dans un produit, ils s\'ajoutent.' }; return +k === a + b ? [prod] : [{ a: [`${M}*10^${a + b}`, `${M}*10^${k - 2}`], m: 'Le nombre placé devant est bon. Vérifie l\'exposant : quand on divise ce nombre par $10$, l\'exposant augmente de $1$.' }, prod]; }
          return [{ a: S(a + b), m: `C'est l'exposant avant la dernière étape. ${COEF}` }, { a: S(a * b), m: 'Tu as multiplié les exposants. Dans un produit, ils s\'ajoutent.' }];
        }
        case 'Défi : retrouver un exposant': {
          const [x, v] = N.filter((y) => y !== undefined);
          return [{ a: S(-rep), m: 'La taille de l\'exposant est bonne, mais pas son signe. Le nombre donné est-il plus grand ou plus petit que $1$ ?' }]
            .concat(x !== 10 ? [{ a: S(v / x), m: `Tu as divisé une seule fois par $${x}$. Continue à diviser par $${x}$ jusqu'à $1$, et compte les divisions.` }] : []);
        }
        case 'Défi : exposant inconnu dans un produit':
          return [{ a: S(a + b), m: 'Tu as ajouté les deux exposants connus. À droite, il y a déjà tous les facteurs : enlève ceux que tu connais.' }, { a: o.decimal(b / a, 2), m: 'Tu as divisé les exposants. Dans un produit, ils s\'ajoutent : pour en retrouver un, on soustrait.' }];
        case 'Pour aller plus loin : exposant inconnu dans une puissance de puissance':
          return [{ a: S(b - a), m: 'Tu as soustrait les exposants : c\'est la règle d\'un produit. Dans la puissance d\'une puissance, ils se multiplient.' }, { a: S(a * b), m: 'Tu as multiplié les deux exposants connus. Celui de droite est déjà le produit.' }];
        default: return [];
      } };
      return q.options || /^Trouver l'erreur/.test(q.title) ? liste() : uniq(liste(), S(q.answer));
    },

    familles_4N3() {
      return {
        1: [
          () => { // k branches à chaque étage : quelle puissance ?
            const [k, n] = pick([[2, 3], [2, 5], [3, 2], [5, 2], [4, 3], [6, 2], [2, 6]]), g = rnd(1, 3), p = prenom();
            const X = (i, d) => 165 + (i + 0.5 - k ** d / 2) * 320 / k ** d, H = Math.min(52, 170 / n); let s = '';
            for (let d = 1; d <= n; d++) for (let i = 0; i < k ** d; i++) s += L(X(Math.floor(i / k), d - 1), (d - 1) * H, X(i, d), d * H, { w: k ** d > 30 ? 1 : 1.6, c: [C.bleu, C.orange][d % 2] });
            s += point([X(0, 0), 0]);
            const F = fig(`Schéma en arbre à ${n} étages. Du point de départ partent ${k} traits. Au bout de chaque trait, ${k} nouveaux traits partent, et ainsi de suite.`, s);
            const [t, quoi] = [
              [`Le premier jour, ${p.nom} envoie un message à $${k}$ personnes. Chaque jour suivant, chaque personne qui vient de le recevoir l'envoie à $${k}$ nouvelles personnes. ${F}Combien de personnes reçoivent le message le jour numéro $${n}$ ?`, 'jour'],
              [`Un code secret est formé de $${n}$ symboles, choisis parmi $${k}$ symboles différents. On peut répéter un symbole. Chaque chemin du schéma, de haut en bas, donne un code. ${F}Combien de codes peut-on former ?`, 'symbole du code'],
              [`Dans un jeu, on traverse $${n}$ salles. Dans chaque salle, il faut choisir une porte parmi $${k}$. ${F}Combien de parcours différents y a-t-il ?`, 'salle']][g - 1];
            return qcm({
              title: 'Compter avec une puissance', skill: 'Reconnaître une situation qui se traduit par une puissance', statement: t,
              bon: `$${k}^{${n}}$`,
              faux: melange([[`$${n}^{${k}}$`, 'Le nombre et l\'exposant sont échangés. Quel nombre est répété comme facteur : celui des choix ou celui des étages ?'],
                [`$${k} \\times ${n}$`, `À chaque étage du schéma, tout est multiplié par $${k}$ : on n'ajoute pas $${k}$.`],
                [`$${k}^{${n + 1}}$`, `Compte les étages du schéma : il y a un facteur $${k}$ par étage.`],
                [`$${k} + ${n}$`, `À chaque étage du schéma, on multiplie par $${k}$ : aucune addition ne convient.`]]),
              hint1: 'Par quel nombre multiplie-t-on quand on descend d\'un étage dans le schéma ?', hint2: `Au premier étage, il y a $${k}$ traits. Au deuxième, il y en a $${k} \\times ${k}$.`,
              solution: `Chaque ${quoi} multiplie le nombre de chemins par $${k}$. On multiplie donc $${n}$ facteurs égaux à $${k}$ :\n$$${Array(n).fill(k).join(' \\times ')} = ${k}^{${n}}$$\nIl y en a $${k}^{${n}}$, c'est-à-dire $${k ** n}$.`
            });
          },
          () => { // signe d'une puissance
            const [e1, e2] = [rnd(2, 7), rnd(2, 7)], pair = 2 * rnd(1, 4), imp = 2 * rnd(1, 4) + 1, [b1, b2, b3, b4] = [rnd(2, 9), rnd(2, 9), rnd(2, 9), rnd(2, 9)];
            const P = [
              [`$10^{${-e1}}$`, false, `L'exposant est négatif, mais $10^{${-e1}} = \\dfrac{1}{10^{${e1}}}$ est positif.`],
              [`$-10^{${e2}}$`, true, `C'est l'opposé de $10^{${e2}}$.`],
              [`$(-${b1})^{${pair}}$`, false, `Il y a $${pair}$ facteurs négatifs, un nombre pair.`],
              [`$(-${b2})^{${imp}}$`, true, `Il y a $${imp}$ facteurs négatifs, un nombre impair.`],
              [`$-${b3}^{${pair + 2}}$`, true, `Sans parenthèses, l'exposant porte sur $${b3}$ seulement : c'est l'opposé de $${b3}^{${pair + 2}}$.`],
              [`$${b4} \\times 10^{${-e2}}$`, false, 'C\'est le produit de deux nombres positifs.']];
            const neg = pick([true, false]), choix = cherche(() => melange(P).slice(0, 4), (l) => l.some((x) => x[1] === neg) && l.some((x) => x[1] !== neg));
            return multi({
              titre: 'Positif ou négatif ?', competence: 'Trouver le signe d\'une puissance', sujet: 'Voici quatre nombres.', question: `Quels nombres sont ${neg ? 'négatifs' : 'positifs'} ?`,
              propositions: choix.map(([t, v, p]) => ({ t, v: v === neg, p })),
              indice: 'Pour chaque nombre, regarde sur quoi porte l\'exposant, puis pense au produit écrit en entier.', indice2: 'Le signe « $-$ » d\'un exposant annonce un inverse. Le signe « $-$ » d\'une parenthèse compte dans chaque facteur.'
            });
          },
          () => { // mille, million, milliard
            const [t, v, e, u] = pick([
              ['La Terre compte environ', 8, 9, 'd\'habitants'], ['La France compte environ', 69, 6, 'd\'habitants'], ['Un cerveau humain contient environ', 86, 9, 'de neurones'],
              ['La distance de la Terre au Soleil est d\'environ', 150, 6, 'de kilomètres'], ['Le cœur bat environ', 100, 3, 'fois par jour'], ['La lumière parcourt environ', 300, 3, 'kilomètres par seconde'],
              ['La Lune se trouve à environ', 384, 3, 'kilomètres de la Terre'], ['Un cheveu a une épaisseur d\'environ', 70, -6, 'de mètre'], ['Un globule rouge a un diamètre d\'environ', 7, -6, 'de mètre'],
              ['Une fourmi mesure environ', 5, -3, 'de mètre'], ['Un grain de riz mesure environ', 6, -3, 'de mètre'], ['Un brin d\'ADN a une largeur d\'environ', 2, -9, 'de mètre'], ['Un virus de la grippe mesure environ', 100, -9, 'de mètre'], ['Notre galaxie compte environ', 200, 9, 'd\'étoiles'],
              ['L\'Univers a environ', 14, 9, 'd\'années'], ['Les dinosaures ont disparu il y a environ', 66, 6, 'd\'années'], ['La température au centre du Soleil est d\'environ', 15, 6, 'de degrés'], ['Le sommet de l\'Everest est à environ', 9, 3, 'mètres d\'altitude'],
              ['Un sprinteur réagit au signal du départ en environ', 2, -1, 'de seconde'], ['Un clignement d\'œil dure environ', 3, -1, 'de seconde'], ['Une carte bancaire a une épaisseur d\'environ', 8, -1, 'de millimètre'],
              ['Une balle de tennis de table a un diamètre de', 4, -2, 'de mètre'], ['À l\'arrivée d\'une course, deux nageurs sont séparés par', 7, -2, 'de seconde'], ['Une souris, sans sa queue, mesure environ', 8, -2, 'de mètre'],
              ['Une pièce de $1$ euro a un diamètre d\'environ', 23, -3, 'de mètre'], ['Une bactérie mesure environ', 2, -6, 'de mètre'], ['Un acarien mesure environ', 300, -6, 'de mètre'], ['Une feuille d\'or a une épaisseur d\'environ', 100, -9, 'de mètre']]);
            const mot = LETTRES[e] + (e === 3 ? '' : 's');
            return exo({
              title: 'Des mots aux puissances de 10', skill: 'Traduire million, milliard, millième… par une puissance de 10',
              statement: `${t} $${v}$ **${mot}** ${u}.\n\nOn écrit ce nombre sous la forme $${v} \\times 10^n$. Combien vaut l'entier $n$ ?`, answer: S(e),
              hint1: e > 0 ? 'Écris le mot en chiffres, puis compte les zéros.' : 'Écris ce nombre comme une fraction dont le numérateur est $1$, puis compte les zéros du dénominateur.',
              hint2: { 3: 'Mille s\'écrit $1\\,000$.', 6: 'Un million, c\'est mille fois mille : $1\\,000\\,000$.', 9: 'Un milliard, c\'est mille millions : $1\\,000\\,000\\,000$.', '-1': 'Un dixième, c\'est $\\dfrac{1}{10}$.', '-2': 'Un centième, c\'est $\\dfrac{1}{100}$.', '-3': 'Un millième, c\'est $\\dfrac{1}{1\\,000}$.', '-6': 'Un millionième, c\'est $\\dfrac{1}{1\\,000\\,000}$.', '-9': 'Un milliardième, c\'est $\\dfrac{1}{1\\,000\\,000\\,000}$.' }[e],
              solution: e > 0 ? `${e === 3 ? 'Mille' : `Un ${LETTRES[e]}`} s'écrit $${tex(1, e)}$, avec $${e}$ zéros : c'est $10^{${e}}$.\n\nCe nombre s'écrit donc $${v} \\times 10^{${e}}$, et $n = ${e}$.`
                : `Un ${LETTRES[e]}, c'est :\n$$\\frac{1}{${tex(1, -e)}} = ${e === -1 ? '' : `\\frac{1}{10^{${-e}}} = `}10^{${e}}$$\nCe nombre s'écrit donc $${v} \\times 10^{${e}}$, et $n = ${e}$.`,
              fautes: [{ a: S(-e), m: e < 0 ? 'Le mot se termine par « -ième » : écris-le comme une fraction de numérateur $1$, puis pense à un inverse.' : 'Un exposant négatif donne un nombre plus petit que $1$. Ici, le nombre est très grand.' },
                { a: (e < 0 ? [1, 2, 3, 6, 9] : [3, 6, 9]).filter((x) => x !== Math.abs(e)).map((x) => S(Math.sign(e) * x)), m: e > -3 && e < 0 ? 'Tu as confondu deux mots proches. En combien de parts égales partage-t-on l\'unité ?' : 'Tu as confondu deux mots proches. Écris le mot de l\'énoncé en chiffres : mille, million et milliard ont chacun trois zéros de plus que le précédent.' },
                ...(e < 0 && e > -3 ? [] : [{ a: S(e + Math.sign(e)), m: 'On compte les zéros, et non tous les chiffres.' }])]
            });
          }
        ],
        2: [
          () => { // échelle des tailles
            const [A, B] = cherche(() => [pick(TAILLES), pick(TAILLES)], ([x, y]) => y[0] - x[0] >= 2 && y[0] - x[0] <= 9 && x[0] < 1 && x[0] && y[0]), lo = A[0] - 1, hi = B[0] + 1, U = 25, y = (e) => (hi - e) * U;
            let s = fleche([60, y(lo) + 8], [60, -26]) + T(60, -34, 'en mètres', { t: 13, c: C.gris });
            for (let e = lo; e <= hi; e++) s += L(54, y(e), 66, y(e)) + ((e - lo) % 2 ? '' : T(46, y(e) + 5, haut(e), { a: 'end', t: 15 }));
            const vus = TAILLES.filter(([e]) => e >= lo && e <= hi);
            s += vus.map((x) => point([60, y(x[0])], x === A || x === B ? C.orange : C.bleu) + T(78, y(x[0]) + 5, x[1], { a: 'start', c: x === A || x === B ? C.orange : C.bleu })).join('');
            const n = B[0] - A[0], maj = (t) => t[0].toUpperCase() + t.slice(1);
            return exo({
              title: 'Lire une échelle de tailles', skill: 'Comparer deux ordres de grandeur avec des puissances de 10',
              statement: `Sur cette échelle, chaque graduation multiplie la longueur par $10$. ${fig(`Axe vertical gradué en mètres : chaque graduation est une puissance de 10, de ${haut(lo)} en bas à ${haut(hi)} en haut. ${vus.map((x) => `${maj(x[1])} : ${haut(x[0])}`).join(' ; ')}.`, s)}Pour passer de « ${A[1]} » à « ${B[1]} », on multiplie la longueur par environ $10^n$. Combien vaut l'entier $n$ ?`, answer: S(n),
              hint1: 'Compte les pas d\'une graduation à la suivante entre les deux points, ou lis les deux puissances de $10$.', hint2: `« ${maj(A[1])} » est à la graduation $${pw(A[0])}$ et « ${B[1]} » à la graduation $${pw(B[0])}$.`,
              solution: `On lit $${pw(A[0])}$ m et $${pw(B[0])}$ m. On cherche combien de fois la première longueur est contenue dans la seconde :\n$$\\frac{${pw(B[0])}}{${pw(A[0])}} = 10^{${B[0]} - ${A[0] < 0 ? `(${A[0]})` : A[0]}} = 10^{${n}}$$\nDonc $n = ${n}$ : on avance bien de $${n}$ graduations d'un point à l'autre.`,
              fautes: uniq([{ a: [S(A[0]), S(B[0])], m: 'C\'est l\'exposant de l\'un des deux points de l\'échelle. On demande par combien on multiplie pour passer de l\'un à l\'autre.' },
                { a: S(-n), m: 'On va du plus petit au plus grand : l\'exposant doit être positif.' }, { a: S(Math.abs(A[0] + B[0])), m: 'Pour comparer, on divise la plus grande longueur par la plus petite : les exposants se soustraient.' },
                { a: [S(n + 1), S(n - 1)], m: 'Compte les intervalles entre les deux points, et non les traits.' }], S(n))
            });
          },
          () => { // a × 10^p + b × 10^q + c × 10^-r
            const [p, r] = [rnd(2, 5), rnd(1, 3)], m = pick([0, 2, 3, 4].filter((x) => x < p)), [a, b, c] = [rnd(2, 9), rnd(2, 9), rnd(2, 9)];
            const D = a * 10 ** (p + r) + b * 10 ** (m + r) + c, termes = melange([[a, p], [b, m], [c, -r]]), ecr = (l) => l.map(([x, e]) => `${x} \\times 10^{${e}}`).join(' + ');
            const f = (x) => dec(x, -r);
            return exo({
              title: 'Nombre décomposé avec des puissances de 10', skill: 'Retrouver l\'écriture décimale d\'une somme de puissances de 10',
              statement: `Donner l'écriture décimale de ce nombre :\n$$${ecr(termes)}$$`, answer: f(D),
              hint1: 'Calcule chaque terme séparément, puis additionne en alignant les virgules.', hint2: `$${a} \\times 10^{${p}} = ${tex(a, p)}$ et $${c} \\times 10^{${-r}} = ${tex(c, -r)}$.`,
              solution: `On calcule chaque produit :\n\n${[[a, p], [b, m], [c, -r]].map(([x, e]) => `• $${x} \\times 10^{${e}} = ${tex(x, e)}$`).join('\n')}\n\nOn additionne : le nombre est $${tex(D, -r)}$.${m === 0 ? ' Attention : $10^0 = 1$, et non $0$.' : ''}`,
              fautes: [{ a: S(a * 10 ** p + b * 10 ** m - c * 10 ** r), m: 'Tu as compté un nombre négatif. Un exposant négatif donne un petit nombre positif.' },
                { a: S(a * 10 ** p + b * 10 ** m + c * 10 ** r), m: 'Tu as oublié le signe d\'un exposant : l\'un des termes est plus petit que $1$.' },
                { a: `${a}${b}${c}`, m: 'Tu as écrit les chiffres à la suite. Chaque puissance de $10$ donne le rang de son chiffre : mets des zéros aux rangs vides.' },
                { a: `${a}${b},${c}`, m: 'Tu as écrit les chiffres à la suite. Chaque puissance de $10$ donne le rang de son chiffre : mets des zéros aux rangs vides.' }]
                .concat(m === 0 ? [{ a: [f(D - b * 10 ** r)], m: 'As-tu compté $0$ pour l\'un des termes ? Reprends la définition de $10^0$.' }] : [])
            });
          },
          () => { // affichage 4.7E-5
            const m = cherche(() => rnd(101, 989), (x) => x % 10 && x % 100 > 9), court = pick([true, false]), M = court ? Math.floor(m / 10) : m, k = court ? 1 : 2, e = pick([-6, -5, -4, -3, 4, 5, 6, 7, 8]), D = S(M);
            const ecran = `${D[0]}.${D.slice(1)}E${e}`, p = prenom();
            const F = fig(`Écran de calculatrice qui affiche ${ecran}`, rect(0, 0, 210, 70, { fond: C.gris, f: 0.1 }) + T(196, 45, ecran, { a: 'end', t: 27, g: 700 }));
            const m10 = `${D[0]}{,}${D.slice(1)}`;
            return exo({
              title: 'Lire l\'écran d\'une calculatrice', skill: 'Comprendre un résultat affiché en notation scientifique',
              statement: `${p.nom} termine un calcul. Voici l'écran de sa calculatrice. ${F}Quel est ce résultat, en écriture décimale ?`, answer: dec(M, e - k),
              hint1: 'La calculatrice utilise la notation scientifique. La lettre E est suivie de l\'exposant de $10$.', hint2: `L'écran veut dire $${m10} \\times 10^{${e}}$.`,
              solution: `L'écran affiche la notation scientifique $${m10} \\times 10^{${e}}$.\n\nOn décale la virgule de $${Math.abs(e)}$ rangs vers la ${e > 0 ? 'droite' : 'gauche'} :\n$$${m10} \\times 10^{${e}} = ${tex(M, e - k)}$$`,
              fautes: [{ a: dec(M, -e - k), m: 'La virgule est partie dans le mauvais sens. Regarde le signe de l\'exposant affiché après la lettre E.' },
                { a: S(net(M / 10 ** k + e)).replace('.', ','), m: 'La lettre E n\'annonce pas une addition ou une soustraction : elle est suivie d\'un exposant de $10$.' },
                { a: S(net(M / 10 ** k * e)).replace('.', ','), m: 'La lettre E n\'annonce pas une multiplication par le nombre qui suit : ce nombre est un exposant de $10$.' },
                { a: ['-' + dec(M, -Math.abs(e) - k), '-' + dec(M, Math.abs(e) - k)], m: 'Le signe « $-$ » d\'un exposant n\'est pas le signe du nombre : le résultat est positif.' },
                { a: [dec(M, e - k + 1), dec(M, e - k - 1)], m: 'Compte de nouveau les rangs dont la virgule se déplace, à partir de sa place sur l\'écran.' }].filter((f) => e < 0 || !Array.isArray(f.a) || f.a[0][0] !== '-')
            });
          },
          () => { // égalités justes ou fausses
            const [a, b] = cherche(() => [rnd(2, 6), rnd(2, 5)], ([x, y]) => x !== y && x > y), z = pick([3, 5, 7]), n = rnd(3, 6);
            const P = [
              [`$10^{${a}} \\times 10^{${b}} = 10^{${a + b}}$`, true, `Il y a $${a} + ${b}$ facteurs $10$.`],
              [`$10^{${b}} \\times 10^{${a}} = 10^{${a * b}}$`, false, `Il y a $${b} + ${a}$ facteurs $10$ : c'est $10^{${a + b}}$.`],
              [`$10^{${a}} + 10^{${b}} = 10^{${a + b}}$`, false, `C'est une somme : elle vaut $${tex(10 ** a + 10 ** b, 0)}$.`],
              [`$${z}^{${a}} \\times ${z}^{${b}} = ${z}^{${a + b}}$`, true, `Il y a $${a} + ${b}$ facteurs $${z}$.`],
              [`$${z}^{${b}} \\times ${z}^{${a}} = ${z * z}^{${a + b}}$`, false, `Les facteurs sont égaux à $${z}$, et non à $${z * z}$ : on les compte, on ne les multiplie pas entre eux.`],
              [`$2^{${n}} \\times 5^{${n}} = 10^{${n}}$`, true, `On forme $${n}$ paires $2 \\times 5$.`],
              [`$\\dfrac{10^{${a + b}}}{10^{${b}}} = 10^{${a}}$`, true, `On simplifie $${b}$ facteurs $10$ : il en reste $${a}$.`],
              [`$2^{${n}} + 2^{${n}} = 2^{${2 * n}}$`, false, `C'est deux fois $2^{${n}}$, donc $2 \\times 2^{${n}} = 2^{${n + 1}}$.`],
              [`$${z}^{${n}} \\times ${z} = ${z}^{${n + 1}}$`, true, `Le nombre $${z}$ seul compte pour un facteur.`],
              [`$(10^{${a}})^{${b}} = 10^{${a + b}}$`, false, `Il y a $${b}$ fois $${a}$ facteurs $10$ : c'est $10^{${a * b}}$.`]];
            const choix = cherche(() => melange(P).slice(0, 4), (l) => { const v = l.filter((x) => x[1]).length; return v >= 1 && v <= 3; });
            return multi({
              titre: 'Des égalités à juger', competence: 'Vérifier une égalité entre des puissances', sujet: 'On a écrit quatre égalités.', question: 'Quelles égalités sont vraies ?',
              propositions: choix.map(([t, v, p]) => ({ t, v, p })),
              indice: 'Repère d\'abord les opérations : est-ce un produit, un quotient ou une somme ?', indice2: 'Pour un produit, compte les facteurs. Pour une somme, calcule chaque puissance.'
            });
          }
        ],
        3: [
          () => { // ranger trois grandeurs réelles
            const [sujet, unite, L0] = pick([
              ['Voici la masse de quelques planètes.', 'Masse (en kg)', [['Mercure', 3.3, 23], ['Mars', 6.4, 23], ['Vénus', 4.9, 24], ['Terre', 6, 24], ['Uranus', 8.7, 25], ['Saturne', 5.7, 26], ['Jupiter', 1.9, 27]]],
              ['Voici la distance de quelques planètes au Soleil.', 'Distance (en km)', [['Mercure', 5.8, 7], ['Vénus', 1.1, 8], ['Mars', 2.3, 8], ['Jupiter', 7.8, 8], ['Saturne', 1.4, 9], ['Neptune', 4.5, 9]]],
              ['Voici la taille de quelques objets très petits.', 'Taille (en m)', [['atome', 1.5, -10], ['virus', 1.2, -7], ['bactérie', 2.5, -6], ['globule rouge', 7, -6], ['grain de pollen', 3, -5], ['grain de sable', 2, -4], ['acarien', 3.5, -4], ['puce', 2.4, -3], ['fourmi', 5, -3]]],
              ['Voici la population de quelques pays.', 'Nombre d\'habitants', [['Islande', 3.9, 5], ['Luxembourg', 6.8, 5], ['Belgique', 1.2, 7], ['France', 6.9, 7], ['Brésil', 2.1, 8], ['Inde', 1.4, 9]]]]);
            const V = ([, m, e]) => m * 10 ** e;
            const l = cherche(() => { const i = rnd(0, L0.length - 3), j = rnd(i + 1, L0.length - 2), k = rnd(j + 1, L0.length - 1); return [L0[i], L0[j], L0[k]]; }, ([x, y, z]) => (x[2] === y[2] || y[2] === z[2]) && !(x[1] < y[1] && y[1] < z[1]));
            // une des trois écritures n'est pas scientifique
            const piege = rnd(0, 2), aff = l.map(([n, m, e], i) => (i === piege ? [n, net(m * 10), e - 1] : [n, m, e])), vus = melange(aff), signe = (t) => t.map((x) => x[0]).join(' ; ');
            const bon = signe(l), inv = signe([...l].reverse()), coef = signe([...aff].sort((x, y) => x[1] - y[1])), M = 'Écris d\'abord les trois nombres en notation scientifique. Compare ensuite les exposants, puis les nombres placés devant si les exposants sont égaux.';
            const autres = [[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1]].map((p) => signe(p.map((i) => l[i]))).filter((t) => t !== coef);
            return qcm({
              title: 'Ranger des grandeurs réelles', skill: 'Comparer des nombres écrits avec des puissances de 10',
              statement: `${sujet}${tableau([['', unite], ...vus.map(([n, m, e]) => [n, `$${sci(m, e)}$`])])}Quel est le rangement dans l'ordre **croissant** ?`,
              bon, faux: [[inv, 'C\'est l\'ordre décroissant. Croissant veut dire du plus petit au plus grand.'], ...(coef !== inv && coef !== bon ? [[coef, 'Tu as rangé les nombres placés devant, sans tenir compte des puissances de $10$. C\'est l\'exposant qui compte d\'abord.']] : []), ...melange(autres).map((t) => [t, M])],
              hint1: 'Les trois nombres sont-ils tous en notation scientifique ?', hint2: `$${sci(aff[piege][1], aff[piege][2])} = ${sci(l[piege][1], l[piege][2])}$. Compare maintenant les exposants.`,
              solution: `Le nombre $${sci(aff[piege][1], aff[piege][2])}$ n'est pas en notation scientifique : on l'écrit $${sci(l[piege][1], l[piege][2])}$. On compare ensuite les exposants, puis les nombres placés devant :\n$$\\begin{aligned} & ${sci(l[0][1], l[0][2])} \\\\ < {} & ${sci(l[1][1], l[1][2])} \\\\ < {} & ${sci(l[2][1], l[2][2])} \\end{aligned}$$\nDans l'ordre croissant : ${bon}.`
            });
          },
          () => { // choisir le bon résultat par un ordre de grandeur
            const div = pick([true, false]), [x, y] = cherche(() => [rnd(12, 97), rnd(12, 97)], ([u, v]) => u % 10 && v % 10 && [u, v].every((w) => w % 10 <= 3 || w % 10 >= 8) && u * v % 10 && (u * v < 900 || u * v > 1050)), [p, r] = [rnd(3, 5), rnd(-5, -3)], pr = x * y;
            const [A, B, R] = div ? [[pr, p - 2], [y, r], [x, p - 2 - r]] : [[x, p], [y, r], [pr, p + r]];
            const calc = `${tex(...A)} ${div ? '\\div' : '\\times'} ${tex(...B)}`, R0 = tex(...R);
            const app = ([D, e]) => { const n = S(D).length - 1, m = Math.round(D / 10 ** n); return m === 10 ? [1, e + n + 1] : [m, e + n]; }, a1 = app(A), b1 = app(B), q0 = div ? a1[0] / b1[0] : a1[0] * b1[0], e0 = div ? a1[1] - b1[1] : a1[1] + b1[1];
            const PETIT = 'Ce nombre est trop petit. Remplace chaque nombre par une valeur proche, avec un seul chiffre non nul, puis calcule avec les puissances de $10$.', GRAND = PETIT.replace('petit', 'grand');
            return qcm({
              title: 'Estimer pour choisir le bon résultat', skill: 'Contrôler un résultat avec un ordre de grandeur',
              statement: `Sans calculatrice, trouver le résultat de :\n$$${calc}$$`, bon: `$${R0}$`,
              faux: melange([[-3, PETIT], [-2, PETIT], [-1, PETIT], [1, GRAND], [2, GRAND], [3, GRAND]]).map(([k, m]) => [`$${tex(R[0], R[1] + k)}$`, m]),
              hint1: 'Les quatre résultats ont les mêmes chiffres. Seule la place de la virgule change : un ordre de grandeur va aider.', hint2: `$${tex(...A)} \\approx ${sci(...a1)}$ et $${tex(...B)} \\approx ${sci(...b1)}$.`,
              solution: `On remplace chaque nombre par une valeur proche :\n$$\\begin{aligned} ${tex(...A)} &\\approx ${sci(...a1)} \\\\ ${tex(...B)} &\\approx ${sci(...b1)} \\end{aligned}$$\nLe résultat est donc proche de $${nb(Math.round(q0 * 10) / 10)} \\times ${pw(e0)}$, soit $${tex(Math.round(q0 * 10), e0 - 1)}$.\n\nParmi les quatre nombres, seul $${R0}$ convient.`
            });
          },
          () => { // d'un préfixe à un autre
            const [t, v, e, u, f, w, nomU, nomW] = pick([
              ['Un disque dur a une capacité de', pick([2, 4, 8]), 12, 'To', 6, 'Mo', 'téra', 'méga'], ['Un disque dur a une capacité de', pick([1, 2, 4]), 12, 'To', 3, 'ko', 'téra', 'kilo'],
              ['Une photo occupe', rnd(3, 9), 6, 'Mo', 3, 'ko', 'méga', 'kilo'], ['Une clé USB a une capacité de', pick([32, 64, 128]), 9, 'Go', 3, 'ko', 'giga', 'kilo'],
              ['Un barrage a une puissance de', rnd(2, 6), 9, 'GW', 3, 'kW', 'giga', 'kilo'], ['Une éolienne a une puissance de', rnd(2, 8), 6, 'MW', 3, 'kW', 'méga', 'kilo'],
              ['Un virus mesure', 10 * rnd(5, 20), -9, 'nm', -3, 'mm', 'nano', 'milli'], ['Un transistor mesure', rnd(5, 20), -9, 'nm', -6, 'µm', 'nano', 'micro'], ['Un cheveu a une épaisseur de', 10 * rnd(5, 9), -6, 'µm', -3, 'mm', 'micro', 'milli'],
              ['Une fourmi mesure', rnd(3, 9), -3, 'mm', -6, 'µm', 'milli', 'micro'], ['Un comprimé contient', 100 * rnd(2, 5), -3, 'mg', 3, 'kg', 'milli', 'kilo'],
              ['Une étape du Tour de France mesure', rnd(120, 210), 3, 'km', -3, 'mm', 'kilo', 'milli'], ['Une bactérie mesure', rnd(2, 6), -6, 'µm', -9, 'nm', 'micro', 'nano']]), n = e - f, D = n > 0;
            const g = (k) => (k < 0 ? `(${k})` : k);
            return exo({
              title: 'D\'un préfixe à un autre', skill: 'Changer d\'unité avec des puissances de 10',
              statement: `${t} $${v}$ ${u}. On veut écrire cette valeur sous la forme $${v} \\times 10^n$ ${w}.\n\nCombien vaut l'entier $n$ ?`, answer: S(n),
              hint1: `Quelle est la plus grande unité : ${u} ou ${w} ? Faudra-t-il un nombre plus grand ou plus petit ?`, hint2: `Le préfixe ${nomU} vaut $10^{${e}}$ et le préfixe ${nomW} vaut $10^{${f}}$.`,
              solution: `Le préfixe ${nomU} vaut $10^{${e}}$ et le préfixe ${nomW} vaut $10^{${f}}$. On cherche combien de ${w} contient $1$ ${u} :\n$$\\frac{10^{${e}}}{10^{${f}}} = 10^{${e} - ${g(f)}} = 10^{${n}}$$\nDonc $${v}$ ${u} $= ${v} \\times 10^{${n}}$ ${w}, et $n = ${n}$.`,
              fautes: uniq([{ a: S(-n), m: `L'exposant n'a pas le bon signe. ${D ? `L'unité ${w} est plus petite que l'unité ${u} : il en faut beaucoup plus.` : `L'unité ${w} est plus grande que l'unité ${u} : le nombre doit devenir plus petit.`}` },
                { a: S(e + f), m: 'Tu as ajouté les exposants des deux préfixes. On cherche combien de fois une unité est contenue dans l\'autre : c\'est un quotient.' },
                { a: S(e), m: `C'est l'exposant du préfixe ${nomU}, pour passer à l'unité sans préfixe. Il reste à passer à l'unité ${w}.` }, { a: S(f), m: `C'est l'exposant du préfixe ${nomW}. Il faut comparer les deux préfixes.` }], S(n))
            });
          },
          () => { // deux boucles
            const [x, a, b, m] = cherche(() => { const x0 = pick([2, 3, 4, 5, 6, 7, 8, 9, 25, 36, 48]); return [x0, rnd(2, 12), rnd(2, 12), rnd(0, 1)]; }, ([v, i, j, o]) => { if (i === j || i - j === 1 || Math.abs(i - j) > 5) return false; let y = v; const f = () => { for (let k = 0; k < i; k++) y *= 10; }, h = () => { for (let k = 0; k < j; k++) y /= 10; }; if (o) { h(); f(); } else { f(); h(); } return y === Number(`${v}e${i - j}`); });
            const M = [`répéter ${a} fois`, '    mettre x à x * 10'], DV = [`répéter ${b} fois`, '    mettre x à x / 10'], e = a - b;
            return exo({
              title: 'Deux boucles et des puissances de 10', skill: 'Prévoir l\'effet d\'un programme avec des puissances de 10',
              statement: `Voici un programme écrit avec Scratch.${programme([`mettre x à ${x}`, ...(m ? [...DV, ...M] : [...M, ...DV]), 'dire x'], 'scratch')}Quel nombre le lutin dit-il ? Donner son écriture décimale.`, answer: dec(x, e),
              hint1: 'Remplace chaque boucle par une multiplication par une puissance de $10$.', hint2: `La boucle qui multiplie revient à multiplier par $10^{${a}}$, l'autre à multiplier par $10^{${-b}}$.`,
              solution: `Une boucle multiplie $${a}$ fois par $10$ : c'est multiplier par $10^{${a}}$. L'autre divise $${b}$ fois par $10$ : c'est multiplier par $10^{${-b}}$.\n$$10^{${a}} \\times 10^{${-b}} = 10^{${a} + (${-b})} = 10^{${e}}$$\nLe lutin dit donc $${x} \\times 10^{${e}} = ${tex(x, e)}$.`,
              fautes: uniq([{ a: dec(x, -e), m: 'Compare les deux boucles : laquelle est répétée le plus souvent, celle qui multiplie ou celle qui divise ?' }, { a: S(x), m: 'C\'est le nombre de départ. Les deux boucles se compensent-elles vraiment ?' },
                { a: dec(x, a + b), m: 'Tu as multiplié dans les deux boucles. L\'une d\'elles divise par $10$.' }, { a: [dec(x, e + 1), dec(x, e - 1)], m: 'Compte de nouveau : combien de multiplications par $10$, et combien de divisions ?' }], dec(x, e))
            });
          }
        ],
        4: [
          () => { // plus petit exposant qui dépasse une valeur
            const [t, k, N, q, quoi] = pick([
              () => { const N0 = 10 * rnd(35, 120), k0 = pick([2, 3]); return [`À $8$ h, une seule personne d'un collège connaît une rumeur. Chaque minute, chaque personne qui la connaît la raconte à ${k0 === 2 ? 'une nouvelle personne' : 'deux nouvelles personnes'}. Le nombre de personnes au courant est donc multiplié par $${k0}$ chaque minute.`, k0, N0, `Au bout de combien de minutes, au minimum, plus de $${nb(N0)}$ personnes sont-elles au courant ?`, 'minutes']; },
              () => { const N0 = 50 * rnd(3, 40); return [`Des nénuphars couvrent $1$ m² d'un étang. Chaque semaine, la surface couverte double.`, 2, N0, `Au bout de combien de semaines, au minimum, couvrent-ils plus de $${nb(N0)}$ m² ?`, 'semaines']; },
              () => { const N0 = 1000 * rnd(3, 90); return [`Dans un jeu, on commence avec $1$ point. À chaque bonne réponse, le nombre de points est multiplié par $3$.`, 3, N0, `Combien de bonnes réponses faut-il, au minimum, pour dépasser $${nb(N0)}$ points ?`, 'bonnes réponses']; },
              () => { const [h, n0] = pick([['d\'une table de $75$ cm', 7500], ['d\'une porte de $2$ m', 20000], ['d\'une girafe de $5$ m', 50000], ['d\'une maison de $8$ m', 80000], ['de la tour Eiffel, $330$ m', 3300000]]); return [`Une feuille de papier a une épaisseur de $0{,}1$ mm. Chaque pliage en deux double l'épaisseur. On imagine qu'on peut la plier autant qu'on veut.`, 2, n0, `Combien de pliages faut-il, au minimum, pour que l'épaisseur dépasse la hauteur ${h} ?`, 'pliages']; }])();
            let n = 0; while (k ** n <= N) n++;
            const papier = /papier/.test(t);
            return exo({
              title: 'Combien d\'étapes pour dépasser un nombre ?', skill: 'Résoudre un problème avec les puissances successives d\'un nombre',
              statement: `${t}\n\n${q}\n\n*La calculatrice est permise.*`, answer: S(n),
              hint1: `Après $n$ étapes, on a multiplié $n$ fois par $${k}$ : par quel nombre a-t-on multiplié en tout ?`, hint2: papier ? `Écris la hauteur en millimètres et divise-la par $0{,}1$ : on cherche la première puissance de $2$ qui dépasse $${nb(N)}$.` : `On cherche la première puissance de $${k}$ qui dépasse $${nb(N)}$. Essaie plusieurs exposants.`,
              solution: `Après $n$ étapes, on a multiplié $n$ fois par $${k}$, donc par $${k}^n$.\n\n${papier ? `La hauteur vaut $${nb(N / 10)}$ mm, c'est-à-dire $${nb(N)}$ fois l'épaisseur de la feuille. ` : ''}On cherche le plus petit entier $n$ tel que $${k}^n$ dépasse $${nb(N)}$.\n$$\\begin{aligned} ${k}^{${n - 1}} &= ${nb(k ** (n - 1))} \\\\ ${k}^{${n}} &= ${nb(k ** n)} \\end{aligned}$$\nLa première valeur ne suffit pas, la seconde convient : il faut $${n}$ ${quoi}.`,
              fautes: [{ a: [S(n - 1), S(n + 1)], m: `Vérifie : calcule $${k}$ puissance ta réponse. Le nombre est-il dépassé ? L'était-il déjà à l'étape d'avant ?` },
                { a: [nb(N / k).replace('\\,', '').replace('{,}', ','), S(Math.ceil(N / k)), S(Math.floor(N / k) + 1)], m: `Tu as divisé par $${k}$. La quantité n'augmente pas toujours du même nombre : elle est multipliée par $${k}$ à chaque étape.` }]
                .concat(papier ? [{ a: (() => { const l = []; for (const M of [N / 10, N / 100, N / 1000]) { let i = 0; while (2 ** i <= M) i++; if (i > 0 && Math.abs(i - n) > 1) l.push(S(i)); } return [...new Set(l)]; })(), m: 'Vérifie les unités : la feuille mesure $0{,}1$ mm. Écris aussi la hauteur en millimètres.' }] : [])
            });
          },
          () => { // nombre de chiffres de 2^a × 5^b
            const d = rnd(1, 4), m = rnd(11, 20), cinq = pick([true, false]), z = cinq ? 5 : 2, R = z ** d, l = S(R).length, [a, b] = cinq ? [m, m + d] : [m + d, m];
            return exo({
              title: 'Combien de chiffres a ce nombre ?', skill: 'Regrouper des facteurs pour faire apparaître une puissance de 10',
              statement: `On écrit en entier le résultat de ce produit, trop grand pour l'écran de la calculatrice :\n$$2^{${a}} \\times 5^{${b}}$$\nCombien de chiffres ce nombre a-t-il ?`, answer: S(m + l),
              hint1: 'Que vaut $2 \\times 5$ ? Forme le plus de paires possible.', hint2: `On peut former $${m}$ paires $2 \\times 5$. Il reste $${d}$ ${d > 1 ? 'facteurs' : 'facteur'} $${z}$.`,
              solution: `On forme $${m}$ paires $2 \\times 5$, chacune égale à $10$. Il reste $${d}$ ${d > 1 ? 'facteurs' : 'facteur'} $${z}$ :\n$$2^{${a}} \\times 5^{${b}} = ${d > 1 ? `${z}^{${d}}` : z} \\times 10^{${m}}${d > 1 ? ` = ${R} \\times 10^{${m}}` : ''}$$\nCe nombre s'écrit avec ${l === 1 ? `le chiffre $${R}$` : `les $${l}$ chiffres de $${R}$`}, suivi${l === 1 ? '' : 's'} de $${m}$ zéros. Il a donc $${l} + ${m} = ${m + l}$ chiffres.`,
              fautes: uniq([{ a: S(m), m: 'C\'est le nombre de zéros à la fin du résultat. Il y a encore quelque chose devant ces zéros.' }, { a: S(a + b), m: 'C\'est le nombre de facteurs du produit. Forme des paires $2 \\times 5$ : chacune ajoute un zéro à la fin du résultat.' },
                { a: S(m + d), m: 'As-tu formé trop de paires ? Il faut un $2$ et un $5$ dans chacune : les facteurs restants se multiplient à part.' }, { a: S(m + l + 1), m: 'Vérifie les facteurs qui restent une fois les paires formées : calcule leur produit et compte ses chiffres.' }], S(m + l))
            });
          },
          () => { // facteur manquant
            const [A, F] = cherche(() => [pick([2, 4, 5, 8, 2.5, 1.5]), pick([1.2, 1.4, 1.5, 1.6, 2, 2.5, 3, 3.5, 4, 6, 7, 8])], ([x, y]) => x !== y && Math.abs(x * y * 10 - Math.round(x * y * 10)) < 1e-9 && x * y !== 10), [p, k] = cherche(() => [rnd(-9, 9), rnd(-9, 9)], ([x, y]) => Math.abs(x) > 1 && Math.abs(y) > 1 && x !== y && Math.abs(x + y) > 1 && 2 * x + y >= -7);
            const P = net(A * F), big = P > 10, c = big ? net(P / 10) : P, e = p + k + (big ? 1 : 0), rep = (m, x) => `${S(m).replace('.', ',')}*10^${x}`, q0 = net(c / A);
            return exo({
              title: 'Facteur manquant en écriture scientifique', skill: 'Retrouver un facteur avec des puissances de 10',
              statement: `Le nombre $N$ vérifie l'égalité :\n$$(${sci(A, p)}) \\times N = ${sci(c, e)}$$\nDonner l'écriture scientifique de $N$.${SCI}`, answer: rep(F, k),
              hint1: 'Quelle opération permet de retrouver un facteur quand on connaît le produit et l\'autre facteur ?', hint2: `Calcule séparément $${nb(c)} \\div ${nb(A)}$ et $\\dfrac{10^{${e}}}{10^{${p}}}$.`,
              solution: `On divise le produit par le facteur connu :\n$$N = \\frac{${sci(c, e)}}{${sci(A, p)}} = \\frac{${nb(c)}}{${nb(A)}} \\times 10^{${e} - ${p < 0 ? `(${p})` : p}}$$\n$$N = ${nb(q0)} \\times 10^{${e - p}}$$\n${big ? `Or $${nb(q0)}$ est plus petit que $1$, et $${nb(q0)} = ${nb(F)} \\times 10^{-1}$. Donc $N = ${sci(F, k)}$.` : `C'est une écriture scientifique, car $1 \\leqslant ${nb(F)} < 10$.`}`,
              fautes: uniq([...(big ? [{ a: rep(F, k + 1), m: 'Le nombre placé devant est bon. Quand on le multiplie par $10$ pour dépasser $1$, l\'exposant doit diminuer de $1$.' }] : []),
                { a: [rep(F, e + p), rep(F, e + p - 1)], m: 'Le nombre placé devant est bon, mais tu as ajouté les exposants. On divise : on soustrait l\'exposant du facteur connu.' },
                { a: rep(F, -k), m: 'La taille de l\'exposant est bonne, mais pas son signe. Vérifie en multipliant ta réponse par le facteur connu.' },
                { a: (() => { const z = net(A * c); return z >= 10 ? rep(net(z / 10), e + p + 1) : rep(z, e + p); })(), m: 'Tu as multiplié les deux nombres de l\'énoncé. Pour retrouver un facteur, on divise le produit par l\'autre facteur.' }], rep(F, k))
            });
          },
          () => { // million, milliard : vrai ou faux ?
            const J = pick([true, false, false]); // valeur annoncée trop grande ou trop petite
            const P = [
              ['$10^6$ secondes durent environ', ['$12$ jours', '$12$ mois', '$12$ heures'], 'Un jour dure $24 \\times 3\\,600 = 86\\,400$ secondes, et $10^6 \\div 86\\,400 \\approx 12$ jours.'],
              ['$10^9$ secondes durent environ', ['$32$ ans', '$320$ ans', '$32$ mois'], 'Une année dure environ $3{,}15 \\times 10^7$ secondes, et $10^9 \\div (3{,}15 \\times 10^7) \\approx 32$ ans.'],
              ['Une pile de $10^9$ feuilles de papier, épaisses de $0{,}1$ mm, a une hauteur de', ['$100$ km', '$10\\,000$ km', '$1$ km'], '$10^9 \\times 10^{-4} = 10^5$, donc la pile mesure $10^5$ m, soit $100$ km.'],
              ['$10^6$ pas de $70$ cm font une distance de', ['$700$ km', '$7\\,000$ km', '$70$ km'], '$10^6 \\times 0{,}7 = 7 \\times 10^5$, donc la distance est $7 \\times 10^5$ m, soit $700$ km.'],
              ['$10^6$ gouttes d\'eau de $0{,}05$ mL remplissent', ['$50$ L', '$500$ L', '$5$ L'], '$10^6 \\times 0{,}05 = 50\\,000$, donc le volume est $50\\,000$ mL, soit $50$ L.'],
              ['$10^9$ grains de riz de $0{,}03$ g ont une masse de', ['$30$ tonnes', '$3\\,000$ tonnes', '$3$ tonnes'], '$10^9 \\times 0{,}03 = 3 \\times 10^7$, donc la masse est $3 \\times 10^7$ g, soit $30\\,000$ kg ou $30$ tonnes.'],
              ['Un cœur qui bat $70$ fois par minute bat, en un an, environ', ['$3{,}7 \\times 10^7$ fois', '$3{,}7 \\times 10^9$ fois', '$3{,}7 \\times 10^5$ fois'], 'Une année compte $365 \\times 24 \\times 60 = 525\\,600$ minutes, et $70 \\times 525\\,600 \\approx 3{,}7 \\times 10^7$.'],
              ['$10^5$ fourmis de $3$ mg ont une masse totale de', ['$300$ g', '$3$ kg', '$30$ g'], '$10^5 \\times 3 = 3 \\times 10^5$, donc la masse est $3 \\times 10^5$ mg, soit $300$ g.']];
            const l = melange(P).slice(0, 4), v = cherche(() => l.map(() => pick([true, false])), (x) => x.some(Boolean) && x.some((y) => !y));
            return multi({
              titre: 'Affirmations sur les grands nombres', competence: 'Vérifier un ordre de grandeur', sujet: 'La calculatrice est permise.', question: 'Quelles affirmations sont vraies ?',
              propositions: l.map(([t, w, p], i) => ({ t: `${t} ${w[v[i] ? 0 : (i % 2 === 0) === J ? 1 : 2]}.`, v: v[i], p })),
              indice: 'Fais chaque calcul avec des puissances de $10$, puis change d\'unité.', indice2: 'Une heure compte $3\\,600$ secondes. $1$ m vaut $1\\,000$ mm, $1$ tonne vaut $10^6$ g et $1$ L vaut $1\\,000$ mL.'
            });
          }
        ]
      };
    }
  });
})();
