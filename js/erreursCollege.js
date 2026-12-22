/**
 * « Trouver l'erreur » : travaux d'élèves fictifs contenant une erreur fréquente, 6e à 3e.
 *
 * Chaque méthode ['erreur_' + id](palier) renvoie la description lue par _errorQuestion (js/generatorsCore.js), qui en fait
 * une question : trouver la première ligne fausse, ou donner le résultat juste.
 * Une ligne est un texte contenant une relation, ou { t: texte affiché, c: relation vérifiée } quand le texte ne se calcule pas.
 * v : valeurs des lettres et des longueurs ; cible : nom de la valeur demandée. type 'calcul' : lignes successives égales.
 * scripts/tests/test_erreurs.js relit les lignes, les évalue et retrouve seul le rang de l'erreur.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const dec = (x) => G.formatDecimal(x);
  const txt = (x) => G.formatDecimal(x, { text: true });
  const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
  const qa = (n, d) => G.fracAnswer(n, d);
  /** « + 3 » ou « - 3 » */
  const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
  /** Nombre négatif entre parenthèses */
  const par = (n) => (n < 0 ? `(${n})` : String(n));
  const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
  const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
  const calculDe = () => `Voici le calcul ${de(nom())}.`;
  const NOMBRE = 'Quel est le résultat juste ?';
  const FRACTION = 'Quel est le résultat juste ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*';

  Object.assign(window.MathsGenerators, {
    // ===================================================================== 6e
    erreur_6N1() {
      const a = rnd(2, 48), b = rnd(1, 9), c = rnd(1, 9, [b]);
      if (Math.random() < 0.5) {
        return {
          type: 'calcul', sujet: 'écriture décimale', intro: calculDe(), fausse: 2,
          lignes: [`$${a} + ${fr(b, 100)}$`, `$= ${a} + 0{,}${b}$`, `$= ${a}{,}${b}$`],
          pourquoi: `$${fr(b, 100)}$ se lit « ${b} centième${b > 1 ? 's' : ''} » et s'écrit $0{,}0${b}$. $0{,}${b}$, ce sont des dixièmes.`,
          correction: `$${a} + ${fr(b, 100)} = ${a} + 0{,}0${b} = ${a}{,}0${b}$.`,
          demande: NOMBRE, reponse: `${a},0${b}`,
          indice: 'Lis chaque fraction à voix haute : dixièmes ou centièmes ?', indice2: 'Le chiffre des dixièmes est le premier après la virgule, celui des centièmes est le deuxième.'
        };
      }
      return {
        type: 'calcul', sujet: 'écriture décimale', intro: calculDe(), fausse: 3,
        lignes: [`$${a} + ${fr(b, 100)} + ${fr(c, 10)}$`, `$= ${a} + 0{,}0${b} + 0{,}${c}$`, `$= ${a}{,}${b}${c}$`],
        pourquoi: `Les chiffres ont été écrits dans l'ordre du calcul. Or le chiffre des dixièmes est $${c}$ et celui des centièmes est $${b}$.`,
        correction: `$${a} + 0{,}0${b} + 0{,}${c} = ${a}{,}${c}${b}$.`,
        demande: NOMBRE, reponse: `${a},${c}${b}`,
        indice: 'Pour chaque chiffre du résultat, demande-toi ce qu\'il représente.', indice2: 'Place les nombres dans un tableau : unités, dixièmes, centièmes.'
      };
    },

    erreur_6N2() {
      const e = rnd(2, 19), d = rnd(4, 8), c1 = rnd(1, d - 2), c2 = rnd(2, 9), z = rnd(1, 9);
      // e,d ; e,c1c2 ; e,0z
      const A = `${e}{,}${d}`, B = `${e}{,}${c1}${c2}`, C = `${e}{,}0${z}`;
      return {
        type: 'relations', sujet: 'comparer des décimaux', intro: `${nom()} range $${A}$ ; $${B}$ et $${C}$ dans l'ordre croissant.`, fausse: 2,
        lignes: [`$${C} < ${B}$`, `$${A} < ${B}$, car $${d} < ${c1}${c2}$`, { t: `L'ordre croissant commence par $${C}$ et finit par $${B}$.`, c: `${e}.${d} < ${e}.${c1}${c2}` }],
        pourquoi: `On ne compare pas les parties décimales comme des entiers : $${A} = ${A}0$, et $${d}0$ centièmes, c'est plus que $${c1}${c2}$ centièmes.`,
        correction: `$${C} < ${B} < ${A}$.`,
        demande: 'Quel est le plus grand des trois nombres ?', reponse: `${e},${d}`, cible: `${e}.${d}`,
        indice: 'Compare d\'abord les chiffres des dixièmes.', indice2: 'Écris les trois nombres avec autant de chiffres après la virgule : tu peux ajouter des zéros à droite.'
      };
    },

    erreur_6N3() {
      const a = rnd(3, 30), b = rnd(2, 20), d = rnd(2, 8), c = rnd(11, 19);
      const faux = (d + c) / 100, juste = Math.round((d / 10 + c / 100) * 100) / 100;
      return {
        type: 'relations', sujet: 'additionner des décimaux', intro: `${nom()} calcule $${a}{,}${d} + ${b}{,}${c}$ en séparant les entiers et les parties décimales.`, fausse: 2,
        lignes: [`$${a} + ${b} = ${a + b}$`, `$0{,}${d} + 0{,}${c} = ${dec(faux)}$`, `$${a + b} + ${dec(faux)} = ${dec(a + b + faux)}$`],
        pourquoi: `$${d}$ dixièmes et $${c}$ centièmes ne s'ajoutent pas comme $${d} + ${c}$ : $0{,}${d} = 0{,}${d}0$.`,
        correction: `$0{,}${d}0 + 0{,}${c} = ${dec(juste)}$, puis $${a + b} + ${dec(juste)} = ${dec(a + b + juste)}$.`,
        demande: `Combien vaut $${a}{,}${d} + ${b}{,}${c}$ ?`, reponse: txt(a + b + juste), cible: `${a}.${d}+${b}.${c}`,
        indice: 'Vérifie chaque addition en posant l\'opération, virgule sous virgule.', indice2: 'On ajoute des dixièmes avec des dixièmes, des centièmes avec des centièmes.'
      };
    },

    erreur_6N4() {
      if (Math.random() < 0.5) {
        const a = rnd(13, 45), u = rnd(2, 6);
        return {
          type: 'calcul', sujet: 'multiplier astucieusement', intro: calculDe(), fausse: 2,
          lignes: [`$${a} \\times 1${u}$`, `$= ${a} \\times 10 + ${u}$`, `$= ${a * 10} + ${u}$`, `$= ${a * 10 + u}$`],
          pourquoi: `$1${u}$ fois $${a}$, c'est $10$ fois $${a}$ **plus $${u}$ fois $${a}$**, et non plus $${u}$.`,
          correction: `$${a} \\times 1${u} = ${a} \\times 10 + ${a} \\times ${u} = ${a * 10} + ${a * u} = ${a * (10 + u)}$.`,
          demande: NOMBRE, reponse: a * (10 + u),
          indice: `Que veut dire « $1${u}$ fois $${a}$ » ?`, indice2: 'Quand on décompose un facteur en somme, chaque morceau multiplie l\'autre facteur.'
        };
      }
      const a = rnd(2, 4), b = rnd(2, 9 / a | 0);
      const c = rnd(2, 9);
      return {
        type: 'relations', sujet: 'multiplier des décimaux', intro: `${nom()} calcule $${c} \\times 0{,}${a} \\times 0{,}${b}$.`, fausse: 2,
        lignes: [`$${a} \\times ${b} = ${a * b}$`, `$0{,}${a} \\times 0{,}${b} = 0{,}${a * b}$`, `$${c} \\times 0{,}${a * b} = ${dec(c * a * b / 10)}$`],
        pourquoi: `Un dixième multiplié par un dixième donne un **centième** : $0{,}${a} \\times 0{,}${b} = 0{,}0${a * b}$.`,
        correction: `$${c} \\times 0{,}0${a * b} = ${dec(c * a * b / 100)}$.`,
        demande: NOMBRE, reponse: txt(c * a * b / 100), cible: `${c}*0.${a}*0.${b}`,
        indice: 'Remplace les décimaux par des fractions décimales.', indice2: '$\\frac{1}{10} \\times \\frac{1}{10} = \\frac{1}{100}$.'
      };
    },

    erreur_6N5() {
      const d = rnd(3, 9), q = rnd(1, 9), h = rnd(1, 3);
      const n = d * (100 * h + q);
      return {
        type: 'relations', sujet: 'diviser en décomposant', intro: `${nom()} calcule $${n} \\div ${d}$.`, fausse: 4,
        lignes: [`$${n} = ${d * h * 100} + ${d * q}$`, `$${d * h * 100} \\div ${d} = ${h}00$`, `$${d * q} \\div ${d} = ${q}$`, `$${n} \\div ${d} = ${h}${q}$`],
        pourquoi: `Il faut ajouter $${h}00$ et $${q}$ : le résultat a un zéro au rang des dizaines.`,
        correction: `$${n} \\div ${d} = ${h}00 + ${q} = ${h * 100 + q}$. On vérifie : $${h * 100 + q} \\times ${d} = ${n}$.`,
        demande: `Combien vaut $${n} \\div ${d}$ ?`, reponse: h * 100 + q, cible: `${n}/${d}`,
        indice: 'Cherche un ordre de grandeur du résultat.', indice2: 'Vérifie le dernier résultat par une multiplication.'
      };
    },

    erreur_6N6() {
      const [d, r, v] = pick([[2, 1, 5], [4, 1, 25], [4, 3, 75], [5, 1, 2], [5, 2, 4], [5, 3, 6]]);
      const e = rnd(2, 9), n = e * d + r;
      const faux = v === d ? `${r}` : `${d}`;
      return {
        type: 'relations', sujet: 'de la fraction au décimal', intro: `${nom()} cherche l'écriture décimale de $${fr(n, d)}$.`, fausse: 3,
        lignes: [`$${fr(n, d)} = ${fr(e * d, d)} + ${fr(r, d)}$`, `$${fr(n, d)} = ${e} + ${fr(r, d)}$`, `$${fr(n, d)} = ${e}{,}${faux}$`],
        pourquoi: `$${fr(r, d)}$, c'est $${r} \\div ${d} = 0{,}${v}$. Le dénominateur ne se place pas après la virgule.`,
        correction: `$${fr(n, d)} = ${e} + 0{,}${v} = ${e}{,}${v}$.`,
        demande: `Quelle est l'écriture décimale de $${fr(n, d)}$ ?`, reponse: `${e},${v}`, cible: `${n}/${d}`,
        indice: 'Pense à la fraction comme à une division.', indice2: 'Multiplie chaque résultat décimal proposé par le dénominateur : retrouves-tu le numérateur ?'
      };
    },

    erreur_6N7() {
      const d = pick([7, 9, 11, 13]), a = rnd(1, 3), b = rnd(1, 3), c = rnd(1, d - a - b - 1);
      const s = a + b + c;
      return {
        type: 'calcul', sujet: 'additionner des fractions', intro: calculDe(), fausse: 3,
        lignes: [`$${fr(a, d)} + ${fr(b, d)} + ${fr(c, d)}$`, `$= ${fr(a + b, d)} + ${fr(c, d)}$`, `$= ${fr(s, 2 * d)}$`],
        pourquoi: 'Le dénominateur dit en combien de parts l\'unité est partagée : il ne s\'additionne pas.',
        correction: `$${fr(a + b, d)} + ${fr(c, d)} = ${fr(s, d)}$.`,
        demande: FRACTION, reponse: qa(s, d),
        indice: 'Imagine des parts de gâteau, toutes de la même taille.', indice2: `Des ${{ 7: 'septièmes', 9: 'neuvièmes', 11: 'onzièmes', 13: 'treizièmes' }[d]} ajoutés à des ${{ 7: 'septièmes', 9: 'neuvièmes', 11: 'onzièmes', 13: 'treizièmes' }[d]} donnent quoi ?`
      };
    },

    erreur_6N8() {
      const a = rnd(2, 6), n = rnd(3, 12), c = a * rnd(1, 4), b = a * n + c;
      return {
        type: 'relations', sujet: 'retrouver un nombre', intro: `Je pense à un nombre $n$, je le multiplie par $${a}$, j'ajoute $${c}$ et je trouve $${b}$. Voici la recherche ${de(nom())}.`, fausse: 2, v: { n },
        lignes: [`$${a} \\times n + ${c} = ${b}$`, `$${a} \\times n = ${b} + ${c}$`, `$${a} \\times n = ${b + c}$`, `$n = ${(b + c) / a}$`],
        pourquoi: `Pour revenir en arrière, on fait l'opération inverse : on a ajouté $${c}$, il faut donc le **soustraire**.`,
        correction: `$${a} \\times n = ${b} - ${c} = ${b - c}$, donc $n = ${b - c} \\div ${a} = ${n}$.`,
        demande: 'Quel est ce nombre $n$ ?', reponse: n, cible: 'n',
        indice: 'Essaie la réponse finale dans l\'énoncé : que trouves-tu ?', indice2: 'Remonte le programme en partant de la fin, avec les opérations inverses.'
      };
    },

    erreur_6P1() {
      const p = rnd(2, 7), a = rnd(2, 5), k = rnd(1, 4, [p]), b = a + k;
      const [obj, unit] = pick([['cahiers', '€'], ['croissants', '€'], ['mètres de ruban', '€']]);
      return {
        type: 'relations', sujet: 'proportionnalité', intro: `$${a}$ ${obj} coûtent $${a * p}$ ${unit}, et le prix est proportionnel à la quantité. ${nom()} cherche le prix de $${b}$ ${obj}.`, fausse: 2,
        lignes: [`$${b} = ${a} + ${k}$`, { t: `Il y a $${k}$ ${k > 1 ? obj : obj.replace(/s( |$)/, '$1')} de plus, donc le prix augmente de $${k}$ ${unit}.`, c: `${k} = ${k * p}` }, { t: `$${b}$ ${obj} coûtent $${a * p} + ${k} = ${a * p + k}$ ${unit}.`, c: `${a * p + k} = ${b * p}` }],
        pourquoi: `Chaque unité en plus ajoute le **prix d'une unité**, ici $${a * p} \\div ${a} = ${p}$ ${unit}, et non $1$ ${unit}.`,
        correction: `$${a * p} \\div ${a} = ${p}$, puis $${b} \\times ${p} = ${b * p}$ ${unit}.`,
        demande: `Combien coûtent $${b}$ ${obj}, en euros ?`, reponse: b * p, cible: `${b}*${p}`,
        indice: 'Combien coûte une seule unité ?', indice2: 'Dans une situation de proportionnalité, on passe d\'une ligne à l\'autre en multipliant.'
      };
    },

    erreur_6M1() {
      const m = rnd(2, 6), c = rnd(3, 9) * 10;
      const P = 2 * (m * 100 + c);
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'périmètre et unités', intro: `Un rectangle mesure $${m}$ m sur $${c}$ cm. ${nom()} calcule son périmètre en centimètres.`, fausse: 1,
          lignes: [{ t: `$${m}$ m $= ${m * 10}$ cm`, c: `${m * 100} = ${m * 10}` }, `$${m * 10} + ${c} = ${m * 10 + c}$`, { t: `Le périmètre est $2 \\times ${m * 10 + c} = ${2 * (m * 10 + c)}$ cm.`, c: `${2 * (m * 10 + c)} = ${P}` }],
          pourquoi: `Dans un mètre, il y a $100$ centimètres : $${m}$ m $= ${m * 100}$ cm.`,
          correction: `$${m * 100} + ${c} = ${m * 100 + c}$, puis $2 \\times ${m * 100 + c} = ${P}$ cm.`,
          demande: 'Quel est le périmètre, en centimètres ?', reponse: P, cible: String(P),
          indice: 'Commence par vérifier les unités.', indice2: 'Combien de centimètres y a-t-il dans un mètre ?'
        };
      }
      return {
        type: 'relations', sujet: 'périmètre et unités', intro: `Un rectangle mesure $${m}$ m sur $${c}$ cm. ${nom()} calcule son périmètre en centimètres.`, fausse: 3,
        lignes: [{ t: `$${m}$ m $= ${m * 100}$ cm`, c: `${m * 100} = ${m * 100}` }, `$${m * 100} + ${c} = ${m * 100 + c}$`, { t: `Le périmètre est donc $${m * 100 + c}$ cm.`, c: `${m * 100 + c} = ${P}` }],
        pourquoi: 'Longueur plus largeur, ce n\'est que la moitié du tour : un rectangle a deux longueurs et deux largeurs.',
        correction: `$2 \\times ${m * 100 + c} = ${P}$ cm.`,
        demande: 'Quel est le périmètre, en centimètres ?', reponse: P, cible: String(P),
        indice: 'Dessine le rectangle et repasse tout son contour.', indice2: 'Combien de côtés as-tu comptés ?'
      };
    },

    erreur_6M2() {
      const a = rnd(3, 9), b = 2 * rnd(2, 6);
      if (a * b === 2 * (a + b)) return this.erreur_6M2();
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'aire d\'un triangle rectangle', intro: `**Pour aller plus loin** (non exigible en 6e).\n\nLes côtés de l'angle droit d'un triangle rectangle mesurent $${a}$ cm et $${b}$ cm. ${nom()} calcule son aire.`, fausse: 2,
          lignes: [{ t: `Le rectangle de côtés $${a}$ cm et $${b}$ cm a pour aire $${a} \\times ${b} = ${a * b}$ cm².`, c: `${a}*${b} = ${a * b}` }, { t: `Le triangle a la même aire que ce rectangle : $${a * b}$ cm².`, c: `${a * b} = ${a * b / 2}` }],
          pourquoi: 'La diagonale partage le rectangle en **deux** triangles superposables : le triangle en est la moitié.',
          correction: `$${a * b} \\div 2 = ${a * b / 2}$ cm².`,
          demande: 'Quelle est l\'aire du triangle, en cm² ?', reponse: a * b / 2, cible: `${a}*${b}/2`,
          indice: 'Dessine le rectangle et trace une diagonale.', indice2: 'Combien de triangles rectangles identiques forment le rectangle ?'
        };
      }
      return {
        type: 'relations', sujet: 'aire ou périmètre', intro: `Un rectangle mesure $${a}$ cm sur $${b}$ cm. ${nom()} calcule son périmètre, puis son aire.`, fausse: 3,
        lignes: [`$${a} + ${b} = ${a + b}$`, { t: `Le périmètre est $2 \\times ${a + b} = ${2 * (a + b)}$ cm.`, c: `2*(${a}+${b}) = ${2 * (a + b)}` }, { t: `L'aire est donc $${2 * (a + b)}$ cm².`, c: `${2 * (a + b)} = ${a * b}` }],
        pourquoi: 'Le périmètre mesure le tour, l\'aire mesure la surface : l\'un ne donne pas l\'autre.',
        correction: `L'aire est $${a} \\times ${b} = ${a * b}$ cm².`,
        demande: 'Quelle est l\'aire du rectangle, en cm² ?', reponse: a * b, cible: `${a}*${b}`,
        indice: 'Quelle grandeur mesure-t-on avec des carreaux ?', indice2: 'Compte les carreaux de $1$ cm de côté dans une rangée, puis le nombre de rangées.'
      };
    },

    erreur_6M3() {
      const a = rnd(3, 8), b = rnd(2, 6), c = rnd(2, 5), V = a * b * c;
      return {
        type: 'relations', sujet: 'volume et contenance', intro: `Un aquarium a la forme d'un pavé droit de $${a}$ dm sur $${b}$ dm sur $${c}$ dm. ${nom()} cherche sa contenance en litres.`, fausse: 3,
        lignes: [`$${a} \\times ${b} = ${a * b}$`, { t: `Le volume est $${a * b} \\times ${c} = ${V}$ dm³.`, c: `${a * b}*${c} = ${V}` }, { t: `$1$ dm³ $= 10$ L, donc la contenance est $${V * 10}$ L.`, c: `${V * 10} = ${V}` }],
        pourquoi: 'Un cube de $1$ dm de côté contient exactement **un** litre : $1$ dm³ $= 1$ L.',
        correction: `$${V}$ dm³ $= ${V}$ L.`,
        demande: 'Quelle est la contenance, en litres ?', reponse: V, cible: `${a}*${b}*${c}`,
        indice: 'Vérifie la correspondance entre les unités de volume et de contenance.', indice2: 'Pense à une brique de lait : elle tient dans un cube de $10$ cm de côté environ.'
      };
    },

    erreur_6M4() {
      const h1 = rnd(1, 3), h2 = rnd(1, 3), m1 = rnd(7, 11) * 5, m2 = rnd(7, 11) * 5, m = m1 + m2, faux = m - 40;
      const total = (h1 + h2) * 60 + m;
      return {
        type: 'relations', sujet: 'ajouter des durées', intro: `Un trajet dure $${h1}$ h $${m1}$ min, puis un autre $${h2}$ h $${m2}$ min. ${nom()} calcule la durée totale.`, fausse: 2,
        lignes: [{ t: `$${h1}$ h $${m1}$ min $+ ${h2}$ h $${m2}$ min $= ${h1 + h2}$ h $${m}$ min`, c: `${h1 * 60 + m1}+${h2 * 60 + m2} = ${total}` }, { t: `$${m}$ min $= 1$ h $${faux}$ min`, c: `${m} = ${60 + faux}` }, { t: `La durée totale est $${h1 + h2 + 1}$ h $${faux}$ min.`, c: `${total} = ${(h1 + h2 + 1) * 60 + faux}` }],
        pourquoi: `Une heure compte $60$ minutes, et non $100$ : $${m} - 60 = ${m - 60}$, donc $${m}$ min $= 1$ h $${m - 60 < 10 ? '0' : ''}${m - 60}$ min.`,
        correction: `La durée totale est $${h1 + h2 + 1}$ h $${m - 60 < 10 ? '0' : ''}${m - 60}$ min, soit $${total}$ min.`,
        demande: 'Quelle est la durée totale, en minutes ?', reponse: total, cible: String(total),
        indice: 'Combien de minutes faut-il pour faire une heure ?', indice2: 'Convertis les deux durées en minutes, puis ajoute-les.'
      };
    },

    erreur_6G1() {
      const r = rnd(2, 9), D = 2 * r;
      return {
        type: 'relations', sujet: 'rayon et diamètre', intro: `$[AB]$ est un diamètre d'un cercle de centre $O$, et $AB = ${D}$ cm. $M$ est un point du cercle. ${nom()} cherche $OM$.`, fausse: 2,
        lignes: [{ t: `$[OM]$ est un rayon du cercle, comme $[OA]$ : $OM = OA$.`, c: 'OM = OA' }, { t: `Le rayon est le double du diamètre : $OA = 2 \\times ${D} = ${2 * D}$ cm.`, c: `OA = ${2 * D}` }, `$OM = ${2 * D}$`], v: { OM: r, OA: r, AB: D },
        pourquoi: 'C\'est l\'inverse : le **diamètre** est le double du rayon.',
        correction: `$OM = OA = ${D} \\div 2 = ${r}$ cm.`,
        demande: 'Combien mesure $OM$, en centimètres ?', reponse: r, cible: 'OM',
        indice: 'Fais un dessin et repasse $[AB]$, puis $[OM]$.', indice2: 'Le centre est le milieu de chaque diamètre.'
      };
    },

    erreur_6G2() {
      const h = rnd(2, 6), AB = 2 * h, MA = rnd(h + 1, h + 6);
      return {
        type: 'relations', sujet: 'médiatrice', intro: `La médiatrice de $[AB]$ coupe ce segment en $I$. $M$ est un autre point de cette médiatrice, avec $AB = ${AB}$ cm et $MA = ${MA}$ cm. Voici le travail ${de(nom())}.`, fausse: 2, v: { MA, MB: MA, AB, IA: h, IB: h },
        lignes: [{ t: `$M$ est sur la médiatrice de $[AB]$, donc $MB = MA = ${MA}$ cm.`, c: `MB = ${MA}` }, { t: `$I$ est sur la médiatrice, donc $IA = AB = ${AB}$ cm.`, c: `IA = ${AB}` }, { t: `Le trajet $M \\to A \\to I$ mesure $${MA} + ${AB} = ${MA + AB}$ cm.`, c: `MA + IA = ${MA + AB}` }],
        pourquoi: '$I$ est à égale distance de $A$ et de $B$ : c\'est le **milieu** de $[AB]$.',
        correction: `$IA = ${AB} \\div 2 = ${h}$ cm, et le trajet mesure $${MA} + ${h} = ${MA + h}$ cm.`,
        demande: 'Combien mesure $IA$, en centimètres ?', reponse: h, cible: 'IA',
        indice: 'Place $I$ sur un dessin.', indice2: 'La médiatrice coupe le segment en son milieu, à angle droit.'
      };
    },

    erreur_6G3() {
      const a = rnd(4, 8) * 5, b = rnd(3, 7) * 5, x = 180 - a - b;
      return {
        type: 'relations', sujet: 'angle plat', intro: `Trois angles de même sommet, posés côte à côte, forment un angle plat. Deux d'entre eux mesurent $${a}^\\circ$ et $${b}^\\circ$. ${nom()} cherche le troisième.`, fausse: 2,
        lignes: [`$${a} + ${b} = ${a + b}$`, { t: 'Un angle plat mesure $90^\\circ$.', c: '90 = 180' }, { t: `Le troisième angle mesure $90 - ${a + b} = ${90 - a - b}^\\circ$.`, c: `${90 - a - b} = ${x}` }],
        pourquoi: 'Un angle de $90^\\circ$ est un angle **droit**. Un angle plat mesure $180^\\circ$.',
        correction: `$180 - ${a + b} = ${x}$ : le troisième angle mesure $${x}^\\circ$.`,
        demande: 'Combien mesure le troisième angle, en degrés ?', reponse: x, cible: String(x),
        indice: 'Dessine un angle plat, puis un angle droit.', indice2: 'Un angle plat contient deux angles droits.'
      };
    },

    erreur_6G4() {
      const a = rnd(5, 12), b = rnd(3, 2 * a - 2, [a]);
      return {
        type: 'relations', sujet: 'triangle isocèle', intro: `Le triangle $ABC$ est isocèle en $A$, avec $AB = ${a}$ cm et $BC = ${b}$ cm. ${nom()} calcule son périmètre.`, fausse: 1, v: { AB: a, AC: a, BC: b },
        lignes: [{ t: '$ABC$ est isocèle en $A$, donc $AC = BC$.', c: 'AC = BC' }, `$AC = ${b}$`, { t: `Le périmètre est $${a} + ${b} + ${b} = ${a + 2 * b}$ cm.`, c: `AB+BC+AC = ${a + 2 * b}` }],
        pourquoi: 'Isocèle en $A$ : les deux côtés égaux sont ceux qui **partent de $A$**, donc $AB = AC$.',
        correction: `$AC = AB = ${a}$ cm, et le périmètre est $${a} + ${a} + ${b} = ${2 * a + b}$ cm.`,
        demande: 'Quel est le périmètre du triangle, en centimètres ?', reponse: 2 * a + b, cible: 'AB+BC+AC',
        indice: 'Dessine le triangle et code les côtés égaux.', indice2: 'Le sommet principal est le point commun aux deux côtés de même longueur.'
      };
    },

    erreur_6G5() {
      const a = rnd(3, 12);
      const [n, objet] = pick([[8, 'sommets'], [6, 'faces']]);
      return {
        type: 'relations', sujet: 'arêtes d\'un cube', intro: `${nom()} construit en fil de fer un cube d'arête $${a}$ cm et cherche la longueur de fil nécessaire.`, fausse: 1,
        lignes: [{ t: `Un cube a $${n}$ arêtes.`, c: `${n} = 12` }, { t: `Chaque arête mesure $${a}$ cm.`, c: `${a} = ${a}` }, { t: `Il faut $${n} \\times ${a} = ${n * a}$ cm de fil.`, c: `${n * a} = ${12 * a}` }],
        pourquoi: `$${n}$, c'est le nombre de ${objet}. Un cube a $12$ arêtes : $4$ en haut, $4$ en bas et $4$ verticales.`,
        correction: `$12 \\times ${a} = ${12 * a}$ cm de fil.`,
        demande: 'Quelle longueur de fil faut-il, en centimètres ?', reponse: 12 * a, cible: `12*${a}`,
        indice: 'Distingue faces, arêtes et sommets.', indice2: 'Compte les arêtes du dessus, celles du dessous, puis celles qui les relient.'
      };
    },

    erreur_6D1() {
      const f = rnd(10, 15), g = rnd(10, 15, [f]), ef = rnd(3, 6), eg = rnd(2, 7);
      return {
        type: 'relations', sujet: 'tableau à double entrée', intro: `Une classe compte $${f + g}$ élèves, dont $${f}$ filles. Parmi eux, $${ef + eg}$ élèves sont externes, dont $${ef}$ filles. ${nom()} cherche combien de garçons ne sont pas externes.`, fausse: 3,
        lignes: [{ t: `Il y a $${f + g} - ${f} = ${g}$ garçons.`, c: `${f + g}-${f} = ${g}` }, { t: `Il y a $${ef + eg} - ${ef} = ${eg}$ garçons externes.`, c: `${ef + eg}-${ef} = ${eg}` }, { t: `Il reste $${f} - ${eg} = ${f - eg}$ garçons non externes.`, c: `${f - eg} = ${g - eg}` }],
        pourquoi: `$${f}$ est le nombre de **filles**. Il faut partir du nombre de garçons, $${g}$.`,
        correction: `$${g} - ${eg} = ${g - eg}$ garçons ne sont pas externes.`,
        demande: 'Combien de garçons ne sont pas externes ?', reponse: g - eg, cible: String(g - eg),
        indice: 'Range les nombres dans un tableau : filles, garçons, externes, non externes, totaux.', indice2: 'Pour chaque nombre utilisé, dis ce qu\'il compte.'
      };
    },

    erreur_6D2() {
      const r = rnd(2, 5), b = rnd(3, 8, [r]);
      return {
        type: 'relations', sujet: 'probabilité', intro: `Un sac contient $${r}$ boules rouges et $${b}$ boules bleues, indiscernables au toucher. On tire une boule au hasard. ${nom()} cherche la probabilité d'obtenir une rouge.`, fausse: 3,
        lignes: [{ t: `Il y a $${r}$ boules rouges.`, c: `${r} = ${r}` }, { t: `Il y a $${b}$ boules bleues.`, c: `${b} = ${b}` }, { t: `La probabilité d'obtenir une rouge est $${fr(r, b)}$.`, c: `${r}/${b} = ${r}/${r + b}` }],
        pourquoi: `On compare les rouges à **toutes** les boules, et non aux seules bleues : il y a $${r} + ${b} = ${r + b}$ boules.`,
        correction: `La probabilité est $${fr(r, r + b)}$.`,
        demande: 'Quelle est la probabilité d\'obtenir une boule rouge ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*', reponse: qa(r, r + b), cible: `${r}/${r + b}`,
        indice: 'Combien de tirages différents sont possibles ?', indice2: 'Au dénominateur : le nombre total d\'issues.'
      };
    },

    erreur_6A1() {
      const n = rnd(2, 9), a = rnd(2, 9), m = rnd(2, 5);
      return {
        type: 'relations', sujet: 'suivre un programme', intro: `Programme : choisir un nombre ; ajouter $${a}$ ; multiplier le résultat par $${m}$. ${nom()} choisit $${n}$.`, fausse: 2,
        lignes: [{ t: `On ajoute $${a}$ : $${n} + ${a} = ${n + a}$.`, c: `${n}+${a} = ${n + a}` }, { t: `On multiplie par $${m}$ : $${n} \\times ${m} = ${n * m}$.`, c: `${n * m} = ${(n + a) * m}` }, { t: `Le programme donne $${n * m}$.`, c: `${n * m} = ${(n + a) * m}` }],
        pourquoi: `Le programme demande de multiplier **le résultat**, c'est-à-dire $${n + a}$, et non le nombre de départ.`,
        correction: `$${n + a} \\times ${m} = ${(n + a) * m}$.`,
        demande: 'Quel nombre le programme donne-t-il ?', reponse: (n + a) * m, cible: `(${n}+${a})*${m}`,
        indice: 'Refais le programme pas à pas, en notant chaque résultat.', indice2: 'Chaque instruction s\'applique au dernier nombre obtenu.'
      };
    },

    // ===================================================================== 5e
    erreur_5N1() {
      const a = rnd(3, 12), b = rnd(2, 9), c = rnd(3, 9);
      if (Math.random() < 0.5) {
        const d = rnd(2, 9);
        return {
          type: 'calcul', sujet: 'priorités opératoires', intro: calculDe(), fausse: 2,
          lignes: [`$${a} + ${b} \\times ${c} - ${d}$`, `$= ${a + b} \\times ${c} - ${d}$`, `$= ${(a + b) * c} - ${d}$`, `$= ${(a + b) * c - d}$`],
          pourquoi: 'La multiplication est prioritaire : on ne peut pas commencer par l\'addition.',
          correction: `$${a} + ${b} \\times ${c} - ${d} = ${a} + ${b * c} - ${d} = ${a + b * c - d}$.`,
          demande: NOMBRE, reponse: a + b * c - d,
          indice: 'Quelle opération doit-on faire en premier ?', indice2: 'Souligne la multiplication avant tout autre calcul.'
        };
      }
      const s = a + b + c + rnd(2, 12);
      return {
        type: 'calcul', sujet: 'calculer de gauche à droite', intro: calculDe(), fausse: 3,
        lignes: [`$${s} - ${b} + 2 \\times ${c}$`, `$= ${s} - ${b} + ${2 * c}$`, `$= ${s} - ${b + 2 * c}$`, `$= ${s - b - 2 * c}$`],
        pourquoi: `Entre additions et soustractions, on calcule de gauche à droite : ici on enlève $${b}$, puis on **ajoute** $${2 * c}$.`,
        correction: `$${s} - ${b} + ${2 * c} = ${s - b} + ${2 * c} = ${s - b + 2 * c}$.`,
        demande: NOMBRE, reponse: s - b + 2 * c,
        indice: 'Que fait-on vraiment du dernier nombre : l\'ajouter ou l\'enlever ?', indice2: 'Sans parenthèses, additions et soustractions se font dans l\'ordre de lecture.'
      };
    },

    erreur_5N2() {
      const a = rnd(6, 15), b = rnd(2, 5), c = rnd(3, 9);
      if (Math.random() < 0.5) {
        return {
          type: 'calcul', sujet: 'additionner des relatifs', intro: calculDe(), fausse: 3,
          lignes: [`$-${a} + ${b} - (-${c})$`, `$= -${a} + ${b} + ${c}$`, `$= -${a + b} + ${c}$`, `$= ${c - a - b}$`],
          pourquoi: `Les signes de $-${a}$ et de $+${b}$ sont contraires : on soustrait les distances à zéro, $-${a} + ${b} = -${a - b}$.`,
          correction: `$-${a - b} + ${c} = ${c - a + b}$.`,
          demande: NOMBRE, reponse: c - a + b,
          indice: 'Place chaque étape sur une droite graduée.', indice2: 'Partir de $-' + a + '$ et avancer vers la droite : le résultat est-il plus grand ou plus petit ?'
        };
      }
      return {
        type: 'calcul', sujet: 'soustraire un relatif', intro: calculDe(), fausse: 2,
        lignes: [`$${b} - (-${c}) - ${a}$`, `$= ${b} - ${c} - ${a}$`, `$= ${b - c} - ${a}$`, `$= ${b - c - a}$`],
        pourquoi: `Soustraire $-${c}$, c'est ajouter son opposé : $- (-${c}) = + ${c}$.`,
        correction: `$${b} + ${c} - ${a} = ${b + c - a}$.`,
        demande: NOMBRE, reponse: b + c - a,
        indice: 'Que devient une soustraction quand on la remplace par une addition ?', indice2: 'Soustraire un nombre revient à ajouter son opposé.'
      };
    },

    erreur_5N3() {
      const d = pick([3, 4, 5, 7]), k = rnd(2, 4), a = rnd(1, d - 1), c = rnd(1, k * d - 1);
      if (Math.random() < 0.5) {
        return {
          type: 'calcul', sujet: 'réduire au même dénominateur', intro: calculDe(), fausse: 2,
          lignes: [`$${fr(a, d)} + ${fr(c, k * d)}$`, `$= ${fr(a, k * d)} + ${fr(c, k * d)}$`, `$= ${fr(a + c, k * d)}$`],
          pourquoi: `Quand on multiplie le dénominateur par $${k}$, il faut aussi multiplier le numérateur par $${k}$.`,
          correction: `$${fr(a * k, k * d)} + ${fr(c, k * d)} = ${fr(a * k + c, k * d)}$${G.gcd(a * k + c, k * d) > 1 ? ` $= ${G.formatFraction(a * k + c, k * d)}$` : ''}.`,
          demande: FRACTION, reponse: qa(a * k + c, k * d),
          indice: 'Vérifie que chaque fraction transformée est égale à celle de départ.', indice2: 'Une fraction ne change pas quand on multiplie ses deux termes par le même nombre.'
        };
      }
      return {
        type: 'calcul', sujet: 'additionner des fractions', intro: calculDe(), fausse: 3,
        lignes: [`$${fr(a, d)} + ${fr(c, k * d)}$`, `$= ${fr(a * k, k * d)} + ${fr(c, k * d)}$`, `$= ${fr(a * k + c, 2 * k * d)}$`],
        pourquoi: 'Les deux fractions ont le même dénominateur : on additionne les numérateurs et on **garde** le dénominateur.',
        correction: `$${fr(a * k + c, k * d)}$${G.gcd(a * k + c, k * d) > 1 ? ` $= ${G.formatFraction(a * k + c, k * d)}$` : ''}.`,
        demande: FRACTION, reponse: qa(a * k + c, k * d),
        indice: 'Le résultat est-il plus grand que chacune des deux fractions ?', indice2: 'Le dénominateur donne la taille des parts : elle ne change pas quand on en ajoute.'
      };
    },

    erreur_5N4() {
      const a = rnd(2, 9), b = rnd(3, 9);
      if (Math.random() < 0.5) {
        return {
          type: 'calcul', sujet: 'carré d\'un nombre', intro: calculDe(), fausse: 2,
          lignes: [`$${a} + ${b}^2$`, `$= ${a} + ${2 * b}$`, `$= ${a + 2 * b}$`],
          pourquoi: `$${b}^2$ signifie $${b} \\times ${b}$, et non $${b} \\times 2$.`,
          correction: `$${a} + ${b * b} = ${a + b * b}$.`,
          demande: NOMBRE, reponse: a + b * b,
          indice: 'Que veut dire le petit $2$ ?', indice2: 'Pense à l\'aire d\'un carré.'
        };
      }
      return {
        type: 'calcul', sujet: 'carré et priorité', intro: calculDe(), fausse: 2,
        lignes: [`$${a} \\times ${b}^2$`, `$= ${a * b}^2$`, `$= ${a * b * a * b}$`],
        pourquoi: `Le carré ne porte que sur $${b}$ : la puissance est prioritaire sur la multiplication.`,
        correction: `$${a} \\times ${b * b} = ${a * b * b}$.`,
        demande: NOMBRE, reponse: a * b * b,
        indice: 'Sur quel nombre l\'exposant porte-t-il ?', indice2: 'Écris la puissance comme un produit avant de calculer.'
      };
    },

    erreur_5N5() {
      const a = rnd(2, 6), b = rnd(2, 9), c = rnd(2, 7);
      const juste = `${a + c}x+${a * b}`;
      const commun = {
        type: 'calcul', intro: calculDe(), demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: juste, plus: { answerType: 'developpement', placeholder: 'Par exemple 5x + 8' }
      };
      if (Math.random() < 0.5) {
        return Object.assign(commun, {
          sujet: 'distributivité', fausse: 2,
          lignes: [`$${a}(x + ${b}) + ${c}x$`, `$= ${a}x + ${b} + ${c}x$`, `$= ${a + c}x + ${b}$`],
          pourquoi: `$${a}$ multiplie **toute** la parenthèse : $x$ et aussi $${b}$.`,
          correction: `$${a}x + ${a * b} + ${c}x = ${a + c}x + ${a * b}$.`,
          indice: 'Teste les lignes avec $x = 1$ : donnent-elles le même nombre ?', indice2: '$k(a + b) = k \\times a + k \\times b$.'
        });
      }
      return Object.assign(commun, {
        sujet: 'réduire une expression', fausse: 4,
        lignes: [`$${a}(x + ${b}) + ${c}x$`, `$= ${a}x + ${a * b} + ${c}x$`, `$= ${a + c}x + ${a * b}$`, `$= ${a + c + a * b}x$`],
        pourquoi: `$${a + c}x$ et $${a * b}$ ne sont pas de même nature : on ne peut pas les regrouper.`,
        correction: `Le calcul s'arrête à $${a + c}x + ${a * b}$.`,
        indice: 'Teste les lignes avec $x = 0$, puis avec $x = 1$.', indice2: 'On ne regroupe que des termes qui contiennent la même lettre, ou des nombres seuls.'
      });
    },

    erreur_5G1() {
      const a = rnd(2, 9), b = rnd(2, 9, [a]);
      return {
        type: 'relations', sujet: 'distance sur une droite graduée', intro: `Sur une droite graduée, $A$ a pour abscisse $-${a}$ et $B$ a pour abscisse $${b}$. ${nom()} calcule la distance $AB$.`, fausse: 2, v: { AB: a + b },
        lignes: [`$AB = ${b} - (-${a})$`, b > a ? `$AB = ${b} - ${a}$` : `$AB = ${a} - ${b}$`, `$AB = ${Math.abs(b - a)}$`],
        pourquoi: `Soustraire $-${a}$ revient à ajouter $${a}$. Et zéro est entre $A$ et $B$ : les deux distances à zéro s'ajoutent.`,
        correction: `$AB = ${b} + ${a} = ${a + b}$.`,
        demande: 'Quelle est la distance $AB$ ?', reponse: a + b, cible: 'AB',
        indice: 'Trace la droite graduée et compte les unités de $A$ à $B$.', indice2: 'De quel côté de zéro se trouve chaque point ?'
      };
    },

    erreur_5G2() {
      const OA = rnd(2, 9), AB = rnd(3, 12, [OA, 2 * OA]);
      return {
        type: 'relations', sujet: 'symétrie centrale', intro: `$A'$ et $B'$ sont les symétriques de $A$ et $B$ par rapport au point $O$. On sait que $OA = ${OA}$ cm et $AB = ${AB}$ cm. Voici le travail ${de(nom())}.`, fausse: 3, v: { "A'B'": AB, "OA'": OA, "AA'": 2 * OA, OA, AB },
        lignes: [{ t: `La symétrie conserve les longueurs : $A'B' = ${AB}$ cm.`, c: `A'B' = ${AB}` }, { t: `$O$ est le milieu de $[AA']$ : $OA' = ${OA}$ cm.`, c: `OA' = ${OA}` }, { t: `Donc $AA' = ${OA}$ cm.`, c: `AA' = ${OA}` }],
        pourquoi: '$AA\'$ est la longueur du segment entier, qui contient **deux** fois $OA$.',
        correction: `$AA' = 2 \\times ${OA} = ${2 * OA}$ cm.`,
        demande: 'Combien mesure $AA\'$, en centimètres ?', reponse: 2 * OA, cible: "AA'",
        indice: 'Fais une figure : où est $O$ par rapport à $A$ et $A\'$ ?', indice2: 'Le milieu partage un segment en deux longueurs égales.'
      };
    },

    erreur_5G3() {
      const a = rnd(35, 80), autre = pick(['alternes-internes', 'correspondants']);
      return {
        type: 'relations', sujet: 'angles et parallèles', intro: `Deux droites parallèles sont coupées par une sécante. $x$ et un angle de $${a}^\\circ$ sont ${autre} ; $x$ et $y$ sont côte à côte et forment un angle plat. ${nom()} cherche $y$.`, fausse: 2, v: { x: a, y: 180 - a },
        lignes: [{ t: `Les droites sont parallèles et les angles sont ${autre}, donc $x = ${a}^\\circ$.`, c: `x = ${a}` }, { t: '$x$ et $y$ forment un angle plat, donc $x + y = 90^\\circ$.', c: 'x + y = 90' }, `$y = ${90 - a}^\\circ$`],
        pourquoi: 'Un angle plat mesure $180^\\circ$ : $x + y = 180^\\circ$.',
        correction: `$y = 180 - ${a} = ${180 - a}^\\circ$.`,
        demande: 'Combien mesure $y$, en degrés ?', reponse: 180 - a, cible: 'y',
        indice: 'Vérifie séparément chaque propriété citée.', indice2: 'Droit, plat, plein : quelles sont les mesures ?'
      };
    },

    erreur_5G4() {
      const A = 2 * rnd(10, 40, [30]), B = (180 - A) / 2;
      const v = { A, B, C: B };
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'angles d\'un triangle isocèle', intro: `Le triangle $ABC$ est isocèle en $A$ et $\\widehat{A} = ${A}^\\circ$. ${nom()} cherche $\\widehat{C}$.`, fausse: 1, v,
          lignes: [`$\\widehat{B} = \\widehat{A} = ${A}^\\circ$`, `$\\widehat{C} = 180^\\circ - ${A}^\\circ - ${A}^\\circ$`, `$\\widehat{C} = ${180 - 2 * A}^\\circ$`],
          pourquoi: 'Isocèle en $A$ : ce sont les angles **à la base**, $\\widehat{B}$ et $\\widehat{C}$, qui sont égaux.',
          correction: `$\\widehat{B} + \\widehat{C} = 180 - ${A} = ${180 - A}^\\circ$, donc $\\widehat{C} = ${180 - A} \\div 2 = ${B}^\\circ$.`,
          demande: 'Combien mesure $\\widehat{C}$, en degrés ?', reponse: B, cible: 'C',
          indice: 'Dessine le triangle et code les deux côtés égaux.', indice2: 'Les angles égaux sont opposés aux côtés égaux.'
        };
      }
      return {
        type: 'relations', sujet: 'angles d\'un triangle isocèle', intro: `Le triangle $ABC$ est isocèle en $A$ et $\\widehat{A} = ${A}^\\circ$. ${nom()} cherche $\\widehat{C}$.`, fausse: 3, v,
        lignes: [`$\\widehat{B} = \\widehat{C}$`, `$\\widehat{B} + \\widehat{C} = 180^\\circ - ${A}^\\circ = ${180 - A}^\\circ$`, `$\\widehat{C} = ${180 - A}^\\circ$`],
        pourquoi: `$${180 - A}^\\circ$ est la mesure des deux angles **réunis** : il faut partager en deux.`,
        correction: `$\\widehat{C} = ${180 - A} \\div 2 = ${B}^\\circ$.`,
        demande: 'Combien mesure $\\widehat{C}$, en degrés ?', reponse: B, cible: 'C',
        indice: 'Vérifie que la somme des trois angles fait bien $180^\\circ$.', indice2: 'Deux angles égaux se partagent leur somme.'
      };
    },

    erreur_5G5() {
      const a = rnd(3, 9), b = rnd(3, 9, [a]);
      return {
        type: 'relations', sujet: 'diagonales d\'un parallélogramme', intro: `$ABCD$ est un parallélogramme de centre $O$, avec $AC = ${2 * a}$ cm et $BD = ${2 * b}$ cm. ${nom()} cherche $OB$.`, fausse: 2, v: { OA: a, OC: a, OB: b, OD: b, AC: 2 * a, BD: 2 * b },
        lignes: [{ t: `$O$ est le milieu de $[AC]$, donc $OA = ${a}$ cm.`, c: `OA = ${a}` }, { t: 'Les diagonales d\'un parallélogramme ont la même longueur, donc $OB = OA$.', c: 'OB = OA' }, `$OB = ${a}$`],
        pourquoi: 'Les diagonales d\'un parallélogramme se coupent en leur milieu, mais elles n\'ont la même longueur que si c\'est un rectangle.',
        correction: `$O$ est aussi le milieu de $[BD]$ : $OB = ${2 * b} \\div 2 = ${b}$ cm.`,
        demande: 'Combien mesure $OB$, en centimètres ?', reponse: b, cible: 'OB',
        indice: 'Compare les données $AC$ et $BD$ avec ce qui est affirmé.', indice2: 'Quelle propriété des diagonales est vraie pour tous les parallélogrammes ?'
      };
    },

    erreur_5G7() {
      const b = rnd(5, 12), h = rnd(2, 6), c = h + rnd(1, 3);
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'aire d\'un parallélogramme', intro: `Un parallélogramme a un côté de $${b}$ cm, un autre de $${c}$ cm, et la hauteur relative au côté de $${b}$ cm mesure $${h}$ cm. ${nom()} calcule son aire.`, fausse: 1,
          lignes: [{ t: `L'aire est le produit de deux côtés : $\\mathcal{A} = ${b} \\times ${c}$.`, c: `${b}*${c} = ${b * h}` }, { t: `$\\mathcal{A} = ${b * c}$ cm²`, c: `${b * c} = ${b * h}` }],
          pourquoi: 'L\'aire d\'un parallélogramme est le produit d\'un côté par la **hauteur** qui lui correspond.',
          correction: `$\\mathcal{A} = ${b} \\times ${h} = ${b * h}$ cm².`,
          demande: 'Quelle est l\'aire, en cm² ?', reponse: b * h, cible: `${b}*${h}`,
          indice: 'Découpe un triangle d\'un côté et recolle-le de l\'autre : quel rectangle obtiens-tu ?', indice2: 'La hauteur est perpendiculaire au côté choisi.'
        };
      }
      const S = b * h;
      return {
        type: 'relations', sujet: 'convertir une aire', intro: `Un rectangle mesure $${b}$ cm sur $${h}$ cm. ${nom()} donne son aire en dm².`, fausse: 2,
        lignes: [{ t: `$${b} \\times ${h} = ${S}$ : l'aire est $${S}$ cm².`, c: `${b}*${h} = ${S}` }, { t: `$1$ dm $= 10$ cm, donc $${S}$ cm² $= ${dec(S / 10)}$ dm².`, c: `${S / 10} = ${S / 100}` }],
        pourquoi: 'Un carré de $1$ dm de côté contient $10 \\times 10 = 100$ carrés de $1$ cm de côté : $1$ dm² $= 100$ cm².',
        correction: `$${S}$ cm² $= ${dec(S / 100)}$ dm².`,
        demande: 'Quelle est l\'aire, en dm² ?', reponse: txt(S / 100), cible: `${S}/100`,
        indice: 'Dessine un carré de $1$ dm de côté et quadrille-le en centimètres.', indice2: 'Combien de cm² y a-t-il dans $1$ dm² ?'
      };
    },

    erreur_5G6() {
      const r = rnd(3, 6), h = rnd(4, 12), d = 2 * r;
      const demi = Math.random() < 0.5;
      return {
        type: 'relations', sujet: 'volume d\'un cylindre', intro: `Un cylindre a pour hauteur $${h}$ cm et pour base un disque de diamètre $${d}$ cm. ${nom()} calcule son volume.`, fausse: demi ? 2 : 1, v: { r, B: Math.PI * r * r, V: Math.PI * r * r * h },
        lignes: demi
          ? [`$r = ${d} \\div 2 = ${r}$`, { t: `L'aire de la base est $B = \\pi \\times ${r}^2 = ${2 * r}\\pi$.`, c: `B = ${2 * r}\\pi` }, { t: `$V = ${2 * r}\\pi \\times ${h} = ${2 * r * h}\\pi$ cm³`, c: `V = ${2 * r * h}\\pi` }]
          : [{ t: `L'aire de la base est $B = \\pi \\times ${d}^2 = ${d * d}\\pi$.`, c: `B = ${d * d}\\pi` }, { t: `$V = ${d * d}\\pi \\times ${h} = ${d * d * h}\\pi$ cm³`, c: `V = ${d * d * h}\\pi` }],
        pourquoi: demi ? `$${r}^2 = ${r} \\times ${r} = ${r * r}$, et non $${r} \\times 2$.` : `La formule utilise le **rayon** : $${d} \\div 2 = ${r}$ cm.`,
        correction: `$B = \\pi \\times ${r}^2 = ${r * r}\\pi$ cm² et $V = ${r * r}\\pi \\times ${h} = ${r * r * h}\\pi$ cm³.`,
        demande: 'Le volume exact s\'écrit $k\\pi$ cm³. Combien vaut $k$ ?', reponse: r * r * h, cible: `${r}*${r}*${h}`,
        indice: 'Rayon ou diamètre ? Carré ou double ?', indice2: 'L\'aire d\'un disque est $\\pi \\times r \\times r$.'
      };
    },

    erreur_5D1() {
      const M = 3 * rnd(2, 4), S = 4 * M; // S divisible par 3 et par 4
      const a = rnd(4, S / 3 | 0), b = rnd(4, S / 3 | 0), c = S - a - b;
      if (c > 20 || c < 1) return this.erreur_5D1();
      return {
        type: 'relations', sujet: 'moyenne avec un zéro', intro: `Quatre notes sur $20$ : $${a}$ ; $0$ ; $${b}$ et $${c}$. ${nom()} calcule leur moyenne.`, fausse: 2,
        lignes: [`$${a} + 0 + ${b} + ${c} = ${S}$`, { t: 'Zéro ne change pas la somme, donc on divise par $3$.', c: '3 = 4' }, { t: `La moyenne est $${S} \\div 3 = ${S / 3}$.`, c: `${S / 3} = ${M}` }],
        pourquoi: 'Le zéro ne change pas la somme, mais c\'est une note : il compte dans l\'**effectif**, qui est $4$.',
        correction: `La moyenne est $${S} \\div 4 = ${M}$.`,
        demande: 'Quelle est la moyenne ?', reponse: M, cible: `${S}/4`,
        indice: 'Combien y a-t-il de notes ?', indice2: 'La moyenne est la note qu\'on aurait si toutes étaient égales, avec le même total et le même nombre de notes.'
      };
    },

    erreur_5D2() {
      const r = rnd(2, 6), b = rnd(3, 9, [r]), t = r + b;
      return {
        type: 'relations', sujet: 'issues possibles', intro: `Une urne contient $${r}$ boules rouges et $${b}$ boules vertes. On en tire une au hasard. ${nom()} cherche la probabilité d'obtenir une rouge.`, fausse: 2,
        lignes: [{ t: `Il y a $${r}$ boules rouges, donc $${r}$ issues favorables.`, c: `${r} = ${r}` }, { t: `Il y a $${b}$ autres boules, donc $${b}$ issues possibles.`, c: `${b} = ${t}` }, { t: `La probabilité d'obtenir une rouge est $${fr(r, b)}$.`, c: `${r}/${b} = ${r}/${t}` }],
        pourquoi: `Les boules rouges font aussi partie des issues possibles : $${r} + ${b} = ${t}$.`,
        correction: `Il y a $${r}$ issues favorables sur $${t}$ issues possibles : la probabilité est $${fr(r, t)}$.`,
        demande: 'Quelle est la probabilité d\'obtenir une rouge ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*', reponse: qa(r, t), cible: `${r}/${t}`,
        indice: 'Imagine que tu tires une boule : lesquelles peux-tu obtenir ?', indice2: 'Compte les boules qui conviennent, puis toutes les boules.'
      };
    },

    erreur_5P1() {
      const k = pick([1.5, 2.5, 3, 4]), a = 2 * rnd(1, 4), d = 2 * rnd(1, 3), b = a + d;
      return {
        type: 'relations', sujet: 'coefficient de proportionnalité', intro: `Une recette pour $${a}$ personnes demande $${dec(a * k * 10)}$ g de sucre. ${nom()} l'adapte pour $${b}$ personnes.`, fausse: 2,
        lignes: [{ t: `Il y a $${d}$ personnes de plus.`, c: `${b}-${a} = ${d}` }, { t: `Il faut donc $${d}$ g de sucre de plus.`, c: `${d} = ${d * k * 10}` }, { t: `Il faut $${dec(a * k * 10 + d)}$ g de sucre.`, c: `${a * k * 10 + d} = ${b * k * 10}` }],
        pourquoi: `Chaque personne en plus demande sa **part** de sucre, $${dec(a * k * 10)} \\div ${a} = ${dec(k * 10)}$ g.`,
        correction: `$${b} \\times ${dec(k * 10)} = ${dec(b * k * 10)}$ g.`,
        demande: `Combien de grammes de sucre faut-il pour $${b}$ personnes ?`, reponse: b * k * 10, cible: `${b}*${k * 10}`,
        indice: 'Quelle quantité faut-il pour une personne ?', indice2: 'Les quantités sont proportionnelles au nombre de personnes.'
      };
    },

    erreur_5P2() {
      const a = rnd(2, 6), b = rnd(2, 9), c = rnd(2, 9);
      return {
        type: 'relations', sujet: 'remplacer une lettre', intro: `Le prix $P$ d'une location, en euros, dépend du nombre $h$ d'heures : $P = ${a}h + ${b}$. ${nom()} calcule $P$ pour $h = ${c}$.`, fausse: 2, v: { P: a * c + b, h: c },
        lignes: [`$P = ${a}h + ${b}$`, `$P = ${a}${c} + ${b}$`, `$P = ${a * 10 + c + b}$`],
        pourquoi: `$${a}h$ veut dire $${a} \\times h$ : il faut écrire $${a} \\times ${c}$.`,
        correction: `$P = ${a} \\times ${c} + ${b} = ${a * c} + ${b} = ${a * c + b}$.`,
        demande: 'Combien vaut $P$, en euros ?', reponse: a * c + b, cible: 'P',
        indice: 'Quel signe est sous-entendu entre un nombre et une lettre ?', indice2: 'Réécris la formule avec tous les signes $\\times$.'
      };
    },

    erreur_5A1() {
      const d = rnd(2, 9), p = rnd(2, 6), n = rnd(3, 5);
      return {
        type: 'relations', sujet: 'boucle', intro: `La variable x vaut $${d}$ au départ. Le script répète $${n}$ fois : « ajouter $${p}$ à x ». Voici le raisonnement ${de(nom())}.`, fausse: 3,
        lignes: [{ t: `Au départ, x vaut $${d}$.`, c: `${d} = ${d}` }, { t: `Après un tour, x vaut $${d} + ${p} = ${d + p}$.`, c: `${d}+${p} = ${d + p}` }, { t: `Après $${n}$ tours, x vaut $${n} \\times ${d + p} = ${n * (d + p)}$.`, c: `${n * (d + p)} = ${d + n * p}` }],
        pourquoi: `À chaque tour, seul $${p}$ est ajouté : la valeur de départ $${d}$ n'est comptée qu'une fois.`,
        correction: `x vaut $${d} + ${n} \\times ${p} = ${d + n * p}$.`,
        demande: 'Combien vaut x à la fin ?', reponse: d + n * p, cible: `${d}+${n}*${p}`,
        indice: 'Fais un tableau : une ligne par tour.', indice2: 'Qu\'est-ce qui est répété, et qu\'est-ce qui ne l\'est pas ?'
      };
    },

    // ===================================================================== 4e
    erreur_4N1() {
      const a = rnd(2, 6), b = rnd(2, 6), c = rnd(2, 5);
      const v1 = Math.random() < 0.5;
      return {
        type: 'calcul', sujet: 'signe d\'un produit', intro: calculDe(), fausse: v1 ? 2 : 3,
        lignes: v1 ? [`$(-${a}) \\times (-${b}) \\times (-${c})$`, `$= -${a * b} \\times (-${c})$`, `$= ${a * b * c}$`]
          : [`$(-${a}) \\times (-${b}) \\times (-${c})$`, `$= ${a * b} \\times (-${c})$`, `$= ${a * b * c}$`],
        pourquoi: v1 ? 'Le produit de deux nombres négatifs est **positif**.' : 'Le produit d\'un nombre positif par un nombre négatif est **négatif**.',
        correction: `$${a * b} \\times (-${c}) = -${a * b * c}$. Trois facteurs négatifs : le produit est négatif.`,
        demande: NOMBRE, reponse: -a * b * c,
        indice: 'Compte les facteurs négatifs.', indice2: 'Traite le signe d\'abord, puis les distances à zéro, étape par étape.'
      };
    },

    erreur_4N2() {
      const [a, b] = pick([[2, 3], [3, 4], [3, 5], [4, 5], [5, 6], [2, 7]]), [c, d] = pick([[2, 5], [3, 7], [5, 8], [4, 9], [7, 3], [5, 2]]);
      return {
        type: 'calcul', sujet: 'diviser par une fraction', intro: calculDe(), fausse: 2,
        lignes: [`$${fr(a, b)} \\div ${fr(c, d)}$`, `$= ${fr(b, a)} \\times ${fr(c, d)}$`, `$= ${fr(b * c, a * d)}$`],
        pourquoi: 'On multiplie par l\'inverse de la **seconde** fraction, celle par laquelle on divise. La première ne change pas.',
        correction: `$${fr(a, b)} \\times ${fr(d, c)} = ${fr(a * d, b * c)}$${G.gcd(a * d, b * c) > 1 ? ` $= ${G.formatFraction(a * d, b * c)}$` : ''}.`,
        demande: FRACTION, reponse: qa(a * d, b * c),
        indice: 'Quelle fraction doit-on remplacer par son inverse ?', indice2: 'Diviser par un nombre, c\'est multiplier par son inverse.'
      };
    },

    erreur_4N3() {
      const a = rnd(2, 5), b = rnd(3, 6), c = rnd(2, a + b - 1);
      return {
        type: 'relations', sujet: 'produit de puissances', intro: `${nom()} écrit $A = ${fr(`10^{${a}} \\times 10^{${b}}`, `10^{${c}}`)}$ sous la forme d'une puissance de $10$.`, fausse: 2, v: { A: 10 ** (a + b - c) },
        lignes: [`$A = ${fr(`10^{${a}} \\times 10^{${b}}`, `10^{${c}}`)}$`, `$A = ${fr(`10^{${a * b}}`, `10^{${c}}`)}$`, `$A = 10^{${a * b - c}}$`],
        pourquoi: `$10^{${a}} \\times 10^{${b}}$ est un produit de $${a} + ${b}$ facteurs égaux à $10$ : les exposants s'**ajoutent**.`,
        correction: `$A = ${fr(`10^{${a + b}}`, `10^{${c}}`)} = 10^{${a + b - c}}$.`,
        demande: 'On écrit $A = 10^n$. Combien vaut $n$ ?', reponse: a + b - c, cible: `${a}+${b}-${c}`,
        indice: 'Écris les puissances comme des produits de facteurs $10$.', indice2: 'Compte les facteurs $10$ du numérateur.'
      };
    },

    erreur_4N4() {
      const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]);
      if (Math.random() < 0.5) {
        return {
          type: 'calcul', sujet: 'racine carrée d\'une somme', intro: calculDe(), fausse: 2,
          lignes: [`$\\sqrt{${a * a} + ${b * b}}$`, `$= \\sqrt{${a * a}} + \\sqrt{${b * b}}$`, `$= ${a} + ${b}$`, `$= ${a + b}$`],
          pourquoi: 'La racine carrée d\'une somme n\'est pas la somme des racines carrées : il faut d\'abord calculer sous la racine.',
          correction: `$\\sqrt{${c * c}} = ${c}$.`,
          demande: NOMBRE, reponse: c,
          indice: 'Le trait de la racine joue le rôle de parenthèses.', indice2: 'Élève le résultat final au carré : retrouves-tu ce qui est sous la racine ?'
        };
      }
      return {
        type: 'calcul', sujet: 'somme de racines carrées', intro: calculDe(), fausse: 2,
        lignes: [`$\\sqrt{${a * a}} + \\sqrt{${b * b}}$`, `$= \\sqrt{${a * a + b * b}}$`, `$= ${c}$`],
        pourquoi: 'On ne regroupe pas deux racines carrées qui s\'ajoutent : on calcule chacune.',
        correction: `$${a} + ${b} = ${a + b}$.`,
        demande: NOMBRE, reponse: a + b,
        indice: 'Calcule chaque racine carrée séparément.', indice2: 'Quel nombre positif a pour carré le nombre sous la racine ?'
      };
    },

    erreur_4N5() {
      if (Math.random() < 0.5) {
        const a = rnd(2, 6), b = rnd(2, 9), c = rnd(a + 1, 12);
        return {
          type: 'calcul', sujet: 'développer avec un signe moins', intro: calculDe(), fausse: 2,
          lignes: [`$${c}x - ${a}(x - ${b})$`, `$= ${c}x - ${a}x - ${a * b}$`, `$= ${G.formatPoly(c - a, -a * b)}$`],
          pourquoi: `$-${a}$ multiplie aussi $-${b}$, et le produit de deux nombres négatifs est positif : $-${a} \\times (-${b}) = +${a * b}$.`,
          correction: `$${c}x - ${a}x + ${a * b} = ${G.formatPoly(c - a, a * b)}$.`,
          demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: G.formatPoly(c - a, a * b), plus: { answerType: 'developpement', placeholder: 'Par exemple 5x + 8' },
          indice: 'Teste les lignes avec $x = 0$.', indice2: 'Entoure le signe avec le nombre placé devant la parenthèse, puis distribue.'
        };
      }
      const x = rnd(2, 9), c = rnd(2, 4), k = rnd(2, 5), a = c + k, b = rnd(1, 9), d = k * x + b;
      return {
        type: 'relations', sujet: 'résoudre une équation', intro: `${nom()} résout l'équation $${a}x + ${b} = ${c}x + ${d}$.`, fausse: 2, v: { x },
        lignes: [`$${a}x + ${b} = ${c}x + ${d}$`, `$${a + c}x + ${b} = ${d}$`, `$${a + c}x = ${d - b}$`, `$x = ${G.formatFraction(d - b, a + c)}$`],
        pourquoi: `Pour faire disparaître $${c}x$ à droite, on **soustrait** $${c}x$ aux deux membres : à gauche, il reste $${k}x$.`,
        correction: `$${G.formatPoly(k, b)} = ${d}$, puis $${G.formatPoly(k, 0)} = ${d - b}$ et $x = ${x}$.`,
        demande: 'Quelle est la solution de l\'équation ?', reponse: x, cible: 'x',
        indice: 'Que fait-on aux deux membres à chaque ligne ?', indice2: 'Remplace $x$ par la solution trouvée dans l\'équation de départ.'
      };
    },

    erreur_4G1() {
      const [a, b, c] = pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25]]);
      const v = { BC: c, AB: a, AC: b };
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'théorème de Pythagore', intro: `Le triangle $ABC$ est rectangle en $A$, avec $BC = ${c}$ cm et $AB = ${a}$ cm. ${nom()} calcule $AC$.`, fausse: 2, v,
          lignes: ['$BC^2 = AB^2 + AC^2$', `$AC^2 = ${c}^2 + ${a}^2$`, `$AC^2 = ${c * c + a * a}$`, `$AC \\approx ${dec(Math.round(Math.sqrt(c * c + a * a) * 10) / 10)}$`],
          pourquoi: '$BC$ est l\'hypoténuse : pour trouver un côté de l\'angle droit, on **soustrait** les carrés.',
          correction: `$AC^2 = ${c * c} - ${a * a} = ${b * b}$, donc $AC = ${b}$ cm.`,
          demande: 'Combien mesure $AC$, en centimètres ?', reponse: b, cible: 'AC',
          indice: 'Le résultat peut-il dépasser l\'hypoténuse ?', indice2: 'Remplace d\'abord les longueurs dans l\'égalité, sans rien déplacer.'
        };
      }
      return {
        type: 'relations', sujet: 'théorème de Pythagore', intro: `Le triangle $ABC$ est rectangle en $A$, avec $AB = ${a}$ cm et $AC = ${b}$ cm. ${nom()} calcule $BC$.`, fausse: 3, v,
        lignes: ['$BC^2 = AB^2 + AC^2$', `$BC^2 = ${a * a} + ${b * b} = ${c * c}$`, `$BC = ${c * c} \\div 2 = ${dec(c * c / 2)}$`],
        pourquoi: 'Le contraire d\'un carré n\'est pas la moitié : c\'est la **racine carrée**.',
        correction: `$BC = \\sqrt{${c * c}} = ${c}$ cm.`,
        demande: 'Combien mesure $BC$, en centimètres ?', reponse: c, cible: 'BC',
        indice: 'Compare le résultat final avec les deux autres côtés.', indice2: 'Quel nombre positif, multiplié par lui-même, donne ce carré ?'
      };
    },

    erreur_4G2() {
      const m = rnd(3, 9), h = 2 * m;
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'droite des milieux', intro: `**Pour aller plus loin** (non exigible en 4e).\n\nDans un triangle $ABC$, $M$ est le milieu de $[AB]$, $N$ celui de $[AC]$, et $MN = ${m}$ cm. ${nom()} cherche $BC$.`, fausse: 2, v: { MN: m, BC: h },
          lignes: [{ t: '$M$ et $N$ sont les milieux de deux côtés, donc $(MN)$ est parallèle à $(BC)$.', c: null }, { t: 'La droite des milieux donne $BC = MN \\div 2$.', c: `BC = MN/2` }, `$BC = ${dec(m / 2)}$`],
          pourquoi: 'C\'est $MN$ qui vaut la moitié de $BC$ : le petit segment est le segment des milieux.',
          correction: `$BC = 2 \\times ${m} = ${h}$ cm.`,
          demande: 'Combien mesure $BC$, en centimètres ?', reponse: h, cible: 'BC',
          indice: 'Sur une figure, lequel des deux segments est le plus long ?', indice2: 'Le segment qui joint deux milieux mesure la moitié du troisième côté.'
        };
      }
      return {
        type: 'relations', sujet: 'cercle circonscrit', intro: `**Pour aller plus loin** (non exigible en 4e).\n\nLe triangle $ABC$ est rectangle en $A$ et $BC = ${h}$ cm. $O$ est le centre de son cercle circonscrit. ${nom()} cherche $OA$.`, fausse: 2, v: { BC: h, OA: m, OB: m },
        lignes: [{ t: '$O$ est le milieu de l\'hypoténuse $[BC]$ : $OB = BC \\div 2$.', c: 'OB = BC/2' }, { t: '$[OA]$ est un diamètre du cercle : $OA = BC$.', c: 'OA = BC' }, `$OA = ${h}$`],
        pourquoi: '$O$ est le centre et $A$ est un point du cercle : $[OA]$ est un **rayon**.',
        correction: `$OA = OB = ${h} \\div 2 = ${m}$ cm.`,
        demande: 'Combien mesure $OA$, en centimètres ?', reponse: m, cible: 'OA',
        indice: 'Trace le cercle : quel segment est un diamètre ?', indice2: 'Un rayon relie le centre à un point du cercle.'
      };
    },

    erreur_4G3() {
      const P = rnd(10, 24), S = rnd(6, 20, [P]), t = rnd(2, 9);
      return {
        type: 'relations', sujet: 'translation', intro: `Un triangle a un périmètre de $${P}$ cm et une aire de $${S}$ cm². On le déplace par une translation de $${t}$ cm. ${nom()} décrit le triangle obtenu.`, fausse: 2,
        lignes: [{ t: `Une translation conserve les longueurs : le périmètre est $${P}$ cm.`, c: `${P} = ${P}` }, { t: `Le triangle a glissé de $${t}$ cm, donc son aire est $${S} + ${t} = ${S + t}$ cm².`, c: `${S + t} = ${S}` }, { t: `Les angles sont les mêmes que ceux du triangle de départ.`, c: null }],
        pourquoi: 'La figure glisse sans se déformer : l\'aire est conservée, elle aussi.',
        correction: `L'aire est toujours $${S}$ cm².`,
        demande: 'Quelle est l\'aire du triangle obtenu, en cm² ?', reponse: S, cible: String(S),
        indice: 'Découpe la figure dans du papier et fais-la glisser : qu\'est-ce qui change ?', indice2: 'Une translation conserve longueurs, angles, périmètres et aires.'
      };
    },

    erreur_4G4() {
      const c = rnd(3, 9), h = 3 * rnd(2, 5), B = c * c;
      return {
        type: 'relations', sujet: 'volume d\'une pyramide', intro: `Une pyramide de hauteur $${h}$ cm a pour base un carré de côté $${c}$ cm. ${nom()} calcule son volume.`, fausse: 2, v: { B, V: B * h / 3 },
        lignes: [{ t: `L'aire de la base est $B = ${c} \\times ${c} = ${B}$ cm².`, c: `B = ${B}` }, { t: `Le volume est $V = B \\times h = ${B} \\times ${h}$.`, c: `V = ${B}*${h}` }, { t: `$V = ${B * h}$ cm³`, c: `V = ${B * h}` }],
        pourquoi: '$B \\times h$ est le volume du **prisme** de même base et de même hauteur. La pyramide en occupe le tiers.',
        correction: `$V = ${fr(1, 3)} \\times ${B} \\times ${h} = ${B * h / 3}$ cm³.`,
        demande: 'Quel est le volume, en cm³ ?', reponse: B * h / 3, cible: 'V',
        indice: 'Compare la pyramide avec la boîte qui la contient juste.', indice2: 'La formule du volume d\'une pyramide comporte un coefficient $\\frac{1}{3}$.'
      };
    },

    erreur_4D1() {
      if (Math.random() < 0.5) {
        const n1 = rnd(2, 6), n2 = rnd(1, 4, [n1]), a = rnd(4, 9), b = a + (n1 + n2) * rnd(1, 2);
        const S = n1 * a + n2 * b, N = n1 + n2;
        return {
          type: 'relations', sujet: 'moyenne pondérée', intro: `$${n1}$ élèves ont eu $${a}$ et $${n2}$ ${n2 > 1 ? 'élèves ont' : 'élève a'} eu $${b}$. ${nom()} calcule la moyenne.`, fausse: 2,
          lignes: [`$${n1} \\times ${a} + ${n2} \\times ${b} = ${S}$`, { t: 'Il y a deux notes différentes, donc on divise par $2$.', c: `2 = ${N}` }, { t: `La moyenne est $${S} \\div 2 = ${dec(S / 2)}$.`, c: `${S / 2} = ${S / N}` }],
          pourquoi: `On divise par l'effectif **total** : il y a $${n1} + ${n2} = ${N}$ élèves.`,
          correction: `La moyenne est $${S} \\div ${N} = ${dec(S / N)}$.`,
          demande: 'Quelle est la moyenne ?', reponse: txt(S / N), cible: `${S}/${N}`,
          indice: 'Le résultat final est-il compris entre les deux notes ?', indice2: 'Combien d\'élèves ont composé ?'
        };
      }
      const s = G.shuffle([rnd(3, 6), rnd(7, 9), rnd(10, 12), rnd(13, 15), rnd(16, 19)]);
      const tri = [...s].sort((x, y) => x - y);
      if (s[2] === tri[2]) [s[2], s[0]] = [s[0], s[2]];
      return {
        type: 'relations', sujet: 'médiane', intro: `Voici cinq valeurs : $${s.join('$ ; $')}$. ${nom()} cherche la médiane.`, fausse: 2, v: { m: tri[2] },
        lignes: [{ t: 'Il y a $5$ valeurs, la médiane est la troisième de la série ordonnée.', c: '5 = 2*2+1' }, { t: `La valeur du milieu est $${s[2]}$, donc la médiane est $${s[2]}$.`, c: `m = ${s[2]}` }],
        pourquoi: 'La série doit d\'abord être rangée dans l\'ordre croissant.',
        correction: `Dans l'ordre : $${tri.join('$ ; $')}$. La médiane est $${tri[2]}$.`,
        demande: 'Quelle est la médiane ?', reponse: tri[2], cible: 'm',
        indice: 'Combien de valeurs sont plus petites que la réponse proposée ? Et plus grandes ?', indice2: 'Range les valeurs avant de chercher celle du milieu.'
      };
    },

    erreur_4D2() {
      const a = rnd(12, 38), b = rnd(1, 4), faux = Math.round((a + b)) / 100, juste = Math.round(a + 10 * b) / 100;
      return {
        type: 'relations', sujet: 'somme des probabilités', intro: `Une roue a trois couleurs. La probabilité d'obtenir rouge est $0{,}${a}$ et celle d'obtenir bleu est $0{,}${b}$. ${nom()} cherche celle d'obtenir vert.`, fausse: 2, v: { p: Math.round((1 - juste) * 100) / 100 },
        lignes: [{ t: 'La somme des trois probabilités est égale à $1$.', c: '1 = 1' }, `$0{,}${a} + 0{,}${b} = ${dec(faux)}$`, { t: `La probabilité d'obtenir vert est $1 - ${dec(faux)} = ${dec(1 - faux)}$.`, c: `p = ${Math.round((1 - faux) * 100) / 100}` }],
        pourquoi: `$0{,}${b} = 0{,}${b}0$ : on ajoute $${b}0$ centièmes, et non $${b}$.`,
        correction: `$0{,}${a} + 0{,}${b}0 = ${dec(juste)}$, donc la probabilité cherchée est $1 - ${dec(juste)} = ${dec(1 - juste)}$.`,
        demande: 'Quelle est la probabilité d\'obtenir vert ?', reponse: txt(Math.round((1 - juste) * 100) / 100), cible: 'p',
        indice: 'Vérifie chaque calcul sur les décimaux.', indice2: 'Écris les probabilités avec le même nombre de chiffres après la virgule.'
      };
    },

    erreur_4P1() {
      if (Math.random() < 0.5) {
        const a = rnd(2, 4), b = rnd(3, 7, [a]), part = a * b * rnd(1, 3), T = (a + b) * part;
        return {
          type: 'relations', sujet: 'partager selon un ratio', intro: `Deux amis se partagent $${T}$ € dans le ratio $${a} : ${b}$. ${nom()} calcule la plus petite des deux sommes.`, fausse: 2, v: { x: Math.min(a, b) * part },
          lignes: [{ t: `Le ratio $${a} : ${b}$ correspond à $${a} + ${b} = ${a + b}$ parts égales.`, c: `${a}+${b} = ${a + b}` }, { t: `Une part vaut $${T} \\div ${Math.max(a, b)}$ €.`, c: `${T}/${Math.max(a, b)} = ${part}` }, { t: `La plus petite somme est $${Math.min(a, b)} \\times ${G.formatFraction(T, Math.max(a, b))}$ €.`, c: `x = ${Math.min(a, b)}*${T}/${Math.max(a, b)}` }],
          pourquoi: `On partage la somme entre toutes les parts : il y en a $${a + b}$.`,
          correction: `Une part vaut $${T} \\div ${a + b} = ${part}$ €, et la plus petite somme est $${Math.min(a, b)} \\times ${part} = ${Math.min(a, b) * part}$ €.`,
          demande: 'Quelle est la plus petite des deux sommes, en euros ?', reponse: Math.min(a, b) * part, cible: 'x',
          indice: 'Fais un schéma avec des barres de même taille.', indice2: 'Vérifie que les deux sommes trouvées redonnent le total.'
        };
      }
      const p = pick([10, 20, 30, 40]), P = pick([40, 60, 80, 120, 150, 200]);
      return {
        type: 'relations', sujet: 'appliquer un pourcentage', intro: `Un article à $${P}$ € augmente de $${p}\\,\\%$. ${nom()} calcule son nouveau prix.`, fausse: 1, v: { N: P * (1 + p / 100) },
        lignes: [{ t: `Une hausse de $${p}\\,\\%$, c'est $${p}$ € de plus.`, c: `${p} = ${P}*${p}/100` }, { t: `Le nouveau prix est $${P} + ${p} = ${P + p}$ €.`, c: `N = ${P + p}` }],
        pourquoi: `$${p}\\,\\%$ se calcule **sur le prix** : $${P} \\times ${fr(p, 100)} = ${dec(P * p / 100)}$ €.`,
        correction: `$${P} + ${dec(P * p / 100)} = ${dec(P * (1 + p / 100))}$ €.`,
        demande: 'Quel est le nouveau prix, en euros ?', reponse: txt(P * (1 + p / 100)), cible: 'N',
        indice: `Combien représentent $${p}$ € par rapport au prix de départ ?`, indice2: 'Un pourcentage est une proportion : il faut dire « de quoi ».'
      };
    },

    erreur_4P2() {
      const x = -rnd(2, 6), b = rnd(2, 6);
      const A = x * x + b * x;
      return {
        type: 'relations', sujet: 'remplacer par un nombre négatif', intro: `${nom()} calcule $A = x^2 + ${b}x$ pour $x = ${x}$.`, fausse: 2, v: { x, A },
        lignes: [`$A = (${x})^2 + ${b} \\times (${x})$`, `$A = -${x * x} - ${-b * x}$`, `$A = ${-x * x + b * x}$`],
        pourquoi: `$(${x})^2 = (${x}) \\times (${x}) = ${x * x}$ : le carré d'un nombre négatif est positif.`,
        correction: `$A = ${x * x} - ${-b * x} = ${A}$.`,
        demande: 'Combien vaut $A$ ?', reponse: A, cible: 'A',
        indice: 'Écris le carré comme un produit.', indice2: 'Combien de facteurs négatifs y a-t-il dans $(' + x + ') \\times (' + x + ')$ ?'
      };
    },

    erreur_4A1() {
      const d = rnd(2, 5), p = rnd(1, 4), t1 = 2 * d + p, t2 = 2 * t1 + p;
      return {
        type: 'relations', sujet: 'boucle avec calcul', intro: `La variable n vaut $${d}$. Le script répète $2$ fois : « mettre n à $2 \\times n + ${p}$ ». Voici le raisonnement ${de(nom())}.`, fausse: 2,
        lignes: [{ t: `Premier tour : n vaut $2 \\times ${d} + ${p} = ${t1}$.`, c: `2*${d}+${p} = ${t1}` }, { t: `Second tour : n vaut $2 \\times ${t1 + p} = ${2 * (t1 + p)}$.`, c: `${2 * (t1 + p)} = ${t2}` }, { t: `À la fin, n vaut $${2 * (t1 + p)}$.`, c: `${2 * (t1 + p)} = ${t2}` }],
        pourquoi: `Le script multiplie d'abord n par $2$, **puis** ajoute $${p}$ : $2 \\times ${t1} + ${p}$.`,
        correction: `Second tour : $2 \\times ${t1} + ${p} = ${t2}$.`,
        demande: 'Combien vaut n à la fin ?', reponse: t2, cible: `2*(2*${d}+${p})+${p}`,
        indice: 'Applique exactement la même instruction aux deux tours.', indice2: 'Remplace n par sa valeur actuelle dans $2 \\times n + ' + p + '$.'
      };
    },

    // ===================================================================== 3e
    erreur_N1() {
      const [a, b] = pick([[1, 2], [2, 3], [3, 4], [1, 4], [2, 5]]), d = pick([3, 5, 7].filter((k) => k !== b)), c = rnd(1, 5, [d]);
      const [n, m] = [a * b * d + a * c, b * b * d]; // a/b + a/b × c/d
      return {
        type: 'calcul', sujet: 'fractions et priorités', intro: calculDe(), fausse: 2,
        lignes: [`$${fr(a, b)} + ${fr(a, b)} \\times ${fr(c, d)}$`, `$= ${fr(2 * a, b)} \\times ${fr(c, d)}$`, `$= ${fr(2 * a * c, b * d)}$`],
        pourquoi: 'La multiplication est prioritaire, avec des fractions comme avec des entiers.',
        correction: `$${fr(a, b)} + ${fr(a * c, b * d)} = ${fr(a * d, b * d)} + ${fr(a * c, b * d)} = ${fr(a * d + a * c, b * d)}$${G.gcd(a * d + a * c, b * d) > 1 ? ` $= ${G.formatFraction(n, m)}$` : ''}.`.replace(/(\$= )(\d+\$)/, '$1$2'),
        demande: 'Quel est le résultat juste ?\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*', reponse: qa(a * d + a * c, b * d),
        indice: 'Quelle opération doit être faite en premier ?', indice2: 'Calcule le produit, puis réduis au même dénominateur.'
      };
    },

    erreur_N2() {
      const a = rnd(2, 9), k = rnd(1, 3), c = rnd(2, 5);
      const T = k === 1 ? 'x' : `${k}x`;
      const juste = [k * k, 2 * k * a + c, a * a], faux = [k * k, c, a * a];
      return {
        type: 'calcul', sujet: 'carré d\'une somme', intro: calculDe(), fausse: 2,
        lignes: [`$(${T} + ${a})^2 + ${c}x$`, `$= ${G.formatPoly(k * k, 0, a * a)} + ${c}x$`, `$= ${G.formatPoly(faux)}$`],
        pourquoi: `Il manque le double produit : $(${T} + ${a})^2 = (${T} + ${a})(${T} + ${a})$ contient deux fois $${T} \\times ${a}$.`,
        correction: `$(${T} + ${a})^2 = ${G.formatPoly(k * k, 2 * k * a, a * a)}$, donc l'expression est égale à $${G.formatPoly(juste)}$.`,
        demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: G.formatPoly(juste), plus: { answerType: 'developpement', placeholder: 'Par exemple x^2 + 5x + 4' },
        indice: 'Teste les lignes avec $x = 1$.', indice2: 'Écris le carré comme un produit de deux parenthèses et compte les quatre produits.'
      };
    },

    erreur_N2bis() {
      const a = rnd(1, 7), b = rnd(3, 9), c = rnd(1, 9, [b, b - a]);
      const k = b - c;
      return {
        type: 'calcul', sujet: 'factoriser avec un signe moins', intro: `Voici la factorisation ${de(nom())}.`, fausse: 3,
        lignes: [`$(x + ${a})(2x + ${b}) - (x + ${a})(x + ${c})$`, `$= (x + ${a})\\big[(2x + ${b}) - (x + ${c})\\big]$`, `$= (x + ${a})(2x + ${b} - x + ${c})$`, `$= (x + ${a})(x + ${b + c})$`],
        pourquoi: `Le signe $-$ change **tous** les signes de la parenthèse : $-(x + ${c}) = -x - ${c}$.`,
        correction: `$(x + ${a})(2x + ${b} - x - ${c}) = (x + ${a})(x ${pm(k)})$.`,
        demande: 'Quelle est la forme factorisée juste ?', reponse: `(x+${a})(x${k < 0 ? '-' : '+'}${Math.abs(k)})`, plus: { answerType: 'factorisation', placeholder: 'Par exemple (x + 2)(x - 5)' },
        indice: 'Teste les lignes avec $x = 0$.', indice2: 'Soustraire une somme, c\'est soustraire chacun de ses termes.'
      };
    },

    erreur_N3() {
      const a = rnd(2, 5), b = rnd(2, 4, a === 2 ? [2] : []), m = pick([12, 15, 24, 35, 48, 56]);
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'puissance de puissance', intro: `${nom()} écrit $A = (10^{${a}})^{${b}} \\times 10^{2}$ sous la forme d'une puissance de $10$.`, fausse: 2, v: { A: 10 ** (a * b + 2) },
          lignes: [`$A = (10^{${a}})^{${b}} \\times 10^{2}$`, `$A = 10^{${a + b}} \\times 10^{2}$`, `$A = 10^{${a + b + 2}}$`],
          pourquoi: `$(10^{${a}})^{${b}}$ est un produit de $${b}$ facteurs égaux à $10^{${a}}$ : les exposants se **multiplient**.`,
          correction: `$A = 10^{${a * b}} \\times 10^{2} = 10^{${a * b + 2}}$.`,
          demande: 'On écrit $A = 10^n$. Combien vaut $n$ ?', reponse: a * b + 2, cible: `${a}*${b}+2`,
          indice: 'Écris la puissance de puissance comme un produit.', indice2: 'Combien de fois écrit-on le facteur $10$ en tout ?'
        };
      }
      const e = rnd(3, 7);
      return {
        type: 'relations', sujet: 'écriture scientifique', intro: `${nom()} cherche l'écriture scientifique de $A = ${m} \\times 10^{${e}}$.`, fausse: 2, v: { A: m * 10 ** e },
        lignes: [`$${m} = ${dec(m / 10)} \\times 10$`, `$A = ${dec(m / 10)} \\times 10^{${e - 1}}$`],
        pourquoi: `On a divisé $${m}$ par $10$ : pour garder le même nombre, l'exposant doit **augmenter** de $1$.`,
        correction: `$A = ${dec(m / 10)} \\times 10 \\times 10^{${e}} = ${dec(m / 10)} \\times 10^{${e + 1}}$.`,
        demande: `L'écriture scientifique est $A = ${dec(m / 10)} \\times 10^n$. Combien vaut $n$ ?`, reponse: e + 1, cible: `${e}+1`,
        indice: 'Compare les deux écritures en revenant à l\'écriture décimale.', indice2: '$10 \\times 10^{n} = 10^{n+1}$.'
      };
    },

    erreur_N4() {
      const x = rnd(2, 9), k = rnd(2, 6), b = rnd(2, 9), d = b - k * x;
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'dernière étape d\'une équation', intro: `${nom()} résout l'équation $-${k}x + ${b} = ${d}$.`, fausse: 3, v: { x },
          lignes: [`$-${k}x + ${b} = ${d}$`, `$-${k}x = ${d - b}$`, `$x = ${d - b} + ${k}$`, `$x = ${d - b + k}$`],
          pourquoi: `$-${k}x$ est un **produit** : on divise les deux membres par $-${k}$.`,
          correction: `$x = ${fr(d - b, -k)} = ${x}$.`,
          demande: 'Quelle est la solution de l\'équation ?', reponse: x, cible: 'x',
          indice: 'Quelle opération relie $-' + k + '$ et $x$ ?', indice2: 'Vérifie la solution trouvée dans l\'équation de départ.'
        };
      }
      const c = rnd(2, 5), n = -x, s = k * n + b, dd = s + c * n;
      if (s === 0) return this.erreur_N4(); // (k + c)x + b' ...
      return {
        type: 'relations', sujet: 'équation avec parenthèses', intro: `${nom()} résout l'équation $${k + c}x + ${b} = ${c}x ${pm(dd - c * n)}$.`, fausse: 2, v: { x: n },
        lignes: [`$${k + c}x + ${b} = ${c}x ${pm(dd - c * n)}$`, `$${G.formatPoly(k, 0)} = ${dd - c * n} + ${b}$`, `$${G.formatPoly(k, 0)} = ${dd - c * n + b}$`],
        pourquoi: `Pour faire disparaître $+${b}$ à gauche, on **soustrait** $${b}$ aux deux membres.`,
        correction: `$${G.formatPoly(k, 0)} = ${dd - c * n} - ${b} = ${dd - c * n - b}$, donc $x = ${n}$.`,
        demande: 'Quelle est la solution de l\'équation ?', reponse: n, cible: 'x',
        indice: 'Que fait-on aux deux membres à chaque ligne ?', indice2: 'Un terme ajouté se supprime par une soustraction.'
      };
    },

    erreur_N5() {
      const [m, p, q] = pick([[21, 3, 7], [51, 3, 17], [57, 3, 19], [39, 3, 13], [91, 7, 13], [49, 7, 7], [33, 3, 11], [87, 3, 29]]);
      const k = pick([2, 4, 8]), e = Math.log2(k), N = k * m;
      return {
        type: 'relations', sujet: 'décomposition en facteurs premiers', intro: `${nom()} décompose $${N}$ en produit de facteurs premiers.`, fausse: 2,
        lignes: [`$${N} = ${k} \\times ${m}$`, { t: `$${m}$ est un nombre premier, car il n'est pas dans les tables de $2$ et de $5$.`, c: `premier(${m}) = 1` }, { t: `La décomposition est $${N} = 2${e > 1 ? `^${e}` : ''} \\times ${m}$.`, c: `premier(${m}) = 1` }],
        pourquoi: `$${m} = ${p} \\times ${q}$ : il faut essayer **tous** les nombres premiers dont le carré ne dépasse pas $${m}$.`,
        correction: `$${N} = 2${e > 1 ? `^${e}` : ''} \\times ${p === q ? `${p}^2` : `${p} \\times ${q}`}$.`,
        demande: `Quel est le plus grand facteur premier de $${N}$ ?`, reponse: q, cible: `grandPremier(${N})`,
        indice: 'Essaie les divisions par $3$, par $7$, par $11$…', indice2: 'Critère : un nombre est divisible par $3$ si la somme de ses chiffres l\'est.'
      };
    },

    erreur_G0() {
      const [a, b, c] = pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25]]);
      return {
        type: 'relations', sujet: 'différence de carrés', intro: `Le triangle $ABC$ est rectangle en $A$, avec $BC = ${c}$ cm et $AB = ${a}$ cm. ${nom()} calcule $AC$.`, fausse: 3, v: { BC: c, AB: a, AC: b },
        lignes: ['$BC^2 = AB^2 + AC^2$', `$AC^2 = ${c}^2 - ${a}^2$`, `$AC^2 = ${c - a}^2$`, `$AC = ${c - a}$`],
        pourquoi: `On calcule chaque carré avant de soustraire : $${c}^2 - ${a}^2$ n'est pas $(${c} - ${a})^2$.`,
        correction: `$AC^2 = ${c * c} - ${a * a} = ${b * b}$, donc $AC = ${b}$ cm.`,
        demande: 'Combien mesure $AC$, en centimètres ?', reponse: b, cible: 'AC',
        indice: 'Remplace chaque carré par sa valeur.', indice2: 'Les puissances sont prioritaires sur la soustraction.'
      };
    },

    erreur_G1() {
      const AM = rnd(2, 5), MB = rnd(2, 6, [AM]), k = rnd(1, 3), AB = AM + MB, BC = AB * k, MN = AM * k;
      return {
        type: 'relations', sujet: 'théorème de Thalès', intro: `$M$ est sur $[AB]$, $N$ est sur $[AC]$ et $(MN)$ est parallèle à $(BC)$. On sait que $AM = ${AM}$ cm, $MB = ${MB}$ cm et $BC = ${BC}$ cm. ${nom()} calcule $MN$.`, fausse: 2, v: { AM, MB, AB, BC, MN },
        lignes: ['$\\dfrac{AM}{AB} = \\dfrac{MN}{BC}$', `$${fr(AM, MB)} = ${fr('MN', BC)}$`, `$MN = ${G.formatFraction(AM * BC, MB)}$`],
        pourquoi: `Le rapport utilise le côté entier : $AB = ${AM} + ${MB} = ${AB}$ cm, et non $MB$.`,
        correction: `$${fr(AM, AB)} = ${fr('MN', BC)}$, donc $MN = ${fr(`${AM} \\times ${BC}`, AB)} = ${MN}$ cm.`,
        demande: 'Combien mesure $MN$, en centimètres ?', reponse: MN, cible: 'MN',
        indice: 'Vérifie que chaque lettre a été remplacée par la bonne longueur.', indice2: 'Les longueurs du triangle $ABC$ partent du sommet commun $A$.'
      };
    },

    erreur_G2() {
      const B = rnd(25, 65, [45]), BC = rnd(6, 15), r1 = (x) => Math.round(x * 10) / 10;
      const AB = BC * Math.cos(B * Math.PI / 180), AC = BC * Math.sin(B * Math.PI / 180);
      const v = { AB, AC, BC, ABC: B };
      return {
        type: 'relations', sujet: 'choisir cosinus ou sinus', intro: `Le triangle $ABC$ est rectangle en $A$, avec $BC = ${BC}$ cm et $\\widehat{ABC} = ${B}^\\circ$. ${nom()} calcule $AC$, arrondi au dixième.`, fausse: 1, v,
        lignes: [`$\\cos(\\widehat{ABC}) = \\dfrac{AC}{BC}$`, `$\\cos(${B}^\\circ) = ${fr('AC', BC)}$`, `$AC = ${BC} \\times \\cos(${B}^\\circ) \\approx ${dec(r1(AB))}$`],
        pourquoi: '$[AC]$ est le côté **opposé** à l\'angle $\\widehat{ABC}$ : le rapport « opposé sur hypoténuse » est le sinus.',
        correction: `$\\sin(${B}^\\circ) = ${fr('AC', BC)}$, donc $AC = ${BC} \\times \\sin(${B}^\\circ) \\approx ${dec(r1(AC))}$ cm.`,
        demande: 'Combien mesure $AC$, en centimètres ?\n\n*Arrondir au dixième.*', reponse: txt(r1(AC)), cible: 'AC', arrondi: 0.05,
        indice: 'Sur une figure, repère l\'hypoténuse, le côté adjacent et le côté opposé à l\'angle donné.', indice2: 'Le cosinus utilise le côté adjacent, le sinus utilise le côté opposé.'
      };
    },

    erreur_G3() {
      const k = rnd(2, 5), P = rnd(8, 20), S = rnd(3, 15);
      return {
        type: 'relations', sujet: 'homothétie et aire', intro: `Une figure a un périmètre de $${P}$ cm et une aire de $${S}$ cm². On lui applique une homothétie de rapport $${k}$. Voici les calculs ${de(nom())}.`, fausse: 2,
        lignes: [{ t: `Le nouveau périmètre est $${k} \\times ${P} = ${k * P}$ cm.`, c: `${k}*${P} = ${k * P}` }, { t: `La nouvelle aire est $${k} \\times ${S} = ${k * S}$ cm².`, c: `${k * S} = ${k * k * S}` }],
        pourquoi: `La longueur **et** la largeur sont multipliées par $${k}$ : l'aire est multipliée par $${k}^2 = ${k * k}$.`,
        correction: `La nouvelle aire est $${k * k} \\times ${S} = ${k * k * S}$ cm².`,
        demande: 'Quelle est la nouvelle aire, en cm² ?', reponse: k * k * S, cible: `${k}^2*${S}`,
        indice: 'Dessine un petit carré, puis le même agrandi ' + k + ' fois : combien de petits carrés contient-il ?', indice2: 'Dans un agrandissement de rapport $k$, les aires sont multipliées par $k^2$.'
      };
    },

    erreur_G4() {
      const r = 3 * rnd(1, 4), k = 4 * r ** 3 / 3;
      return {
        type: 'relations', sujet: 'volume d\'une boule', intro: `Une boule a un diamètre de $${2 * r}$ cm. ${nom()} calcule son volume.`, fausse: 3, v: { r, V: k * Math.PI },
        lignes: [`$r = ${2 * r} \\div 2 = ${r}$`, `$V = \\dfrac{4}{3} \\times \\pi \\times ${r}^3$`, `$V = \\dfrac{4}{3} \\times \\pi \\times ${3 * r}$`, `$V = ${4 * r}\\pi$`],
        pourquoi: `$${r}^3 = ${r} \\times ${r} \\times ${r} = ${r ** 3}$, et non $${r} \\times 3$.`,
        correction: `$V = \\dfrac{4}{3} \\times \\pi \\times ${r ** 3} = ${k}\\pi$ cm³.`,
        demande: 'Le volume exact s\'écrit $k\\pi$ cm³. Combien vaut $k$ ?', reponse: k, cible: `4*${r}^3/3`,
        indice: 'Que veut dire l\'exposant $3$ ?', indice2: 'Calcule le cube du rayon avant de multiplier par $\\frac{4}{3}$.'
      };
    },

    erreur_G5() {
      const n = pick([2, 3]), W = rnd(2, 9), V = W * n ** 3;
      return {
        type: 'relations', sujet: 'réduction et volume', intro: `Une pyramide a un volume de $${V}$ cm³. On la coupe par un plan parallèle à la base, ${n === 2 ? 'à mi-hauteur' : 'au tiers de la hauteur en partant du sommet'}. ${nom()} calcule le volume de la petite pyramide.`, fausse: 2,
        lignes: [{ t: `La petite pyramide est une réduction de rapport $${fr(1, n)}$.`, c: `1/${n} = 1/${n}` }, { t: `Son volume est $${V} \\times ${fr(1, n)}$ cm³.`, c: `${V}/${n} = ${W}` }, { t: `Son volume est $${G.formatFraction(V, n)}$ cm³.`, c: `${V}/${n} = ${W}` }],
        pourquoi: `Les trois dimensions sont réduites : le volume est multiplié par $\\left(${fr(1, n)}\\right)^3 = ${fr(1, n ** 3)}$.`,
        correction: `$${V} \\times ${fr(1, n ** 3)} = ${W}$ cm³.`,
        demande: 'Quel est le volume de la petite pyramide, en cm³ ?', reponse: W, cible: `${V}/${n}^3`,
        indice: 'Combien de dimensions la réduction change-t-elle ?', indice2: 'Dans une réduction de rapport $k$, les volumes sont multipliés par $k^3$.'
      };
    },

    erreur_G6() {
      const [n, nomPoly] = pick([[5, 'pentagone'], [6, 'hexagone'], [8, 'octogone'], [9, 'ennéagone'], [10, 'décagone']]), a = 360 / n, s = rnd(2, 3);
      return {
        type: 'relations', sujet: 'rotation et polygone régulier', intro: `Un ${nomPoly} régulier de centre $O$ a ses sommets sur un cercle. ${nom()} cherche l'angle de la rotation de centre $O$ qui avance chaque sommet de $${s}$ rangs.`, fausse: 2,
        lignes: [{ t: `Avancer d'un rang, c'est tourner de $360 \\div ${n} = ${a}^\\circ$.`, c: `360/${n} = ${a}` }, { t: `Avancer de $${s}$ rangs, c'est tourner de $${a} + ${s} = ${a + s}^\\circ$.`, c: `${a + s} = ${a * s}` }],
        pourquoi: `Chaque rang ajoute un angle de $${a}^\\circ$ : on répète $${s}$ fois la même rotation.`,
        correction: `$${s} \\times ${a} = ${s * a}^\\circ$.`,
        demande: 'Quel est l\'angle de cette rotation, en degrés ?', reponse: s * a, cible: `${s}*360/${n}`,
        indice: 'Fais une figure et avance d\'un sommet à la fois.', indice2: 'Les angles au centre qui séparent deux sommets voisins sont tous égaux.'
      };
    },

    erreur_G7() {
      const k = pick([1.5, 2.5, 2]), a = 2 * rnd(2, 5), b = a + 2 * rnd(1, 4), A = a * k, d = A - a;
      if (b + d === b * k) return this.erreur_G7();
      return {
        type: 'relations', sujet: 'triangles semblables', intro: `Deux triangles sont semblables. Le côté de $${a}$ cm du premier correspond au côté de $${dec(A)}$ cm du second. ${nom()} cherche le côté du second qui correspond au côté de $${b}$ cm du premier.`, fausse: 2, v: { x: b * k },
        lignes: [`$${dec(A)} - ${a} = ${dec(d)}$`, { t: `Chaque côté du second triangle mesure $${dec(d)}$ cm de plus que son correspondant.`, c: `x = ${b}+${d}` }, `$x = ${b} + ${dec(d)} = ${dec(b + d)}$`],
        pourquoi: 'Les longueurs de deux triangles semblables sont **proportionnelles** : on multiplie, on n\'ajoute pas.',
        correction: `Le coefficient est $${dec(A)} \\div ${a} = ${dec(k)}$, et $x = ${b} \\times ${dec(k)} = ${dec(b * k)}$ cm.`,
        demande: 'Combien mesure le côté cherché, en centimètres ?', reponse: txt(b * k), cible: 'x',
        indice: 'Dans un agrandissement, un grand côté et un petit côté augmentent-ils du même nombre de centimètres ?', indice2: 'Cherche par quel nombre on multiplie $' + a + '$ pour obtenir $' + dec(A) + '$.'
      };
    },

    erreur_Org1() {
      const a = rnd(2, 5), x = -rnd(2, 5), b = rnd(1, 9), y = a * x * x - b;
      return {
        type: 'relations', sujet: 'calculer une image', intro: `Soit $f(x) = ${a}x^2 - ${b}$. ${nom()} calcule l'image de $${x}$.`, fausse: 2,
        lignes: [`$f(${x}) = ${a} \\times (${x})^2 - ${b}$`, `$f(${x}) = (${a * x})^2 - ${b}$`, `$f(${x}) = ${a * a * x * x - b}$`], v: { f: (t) => a * t * t - b },
        pourquoi: `Le carré ne porte que sur $${x}$ : on calcule $(${x})^2 = ${x * x}$, puis on multiplie par $${a}$.`,
        correction: `$f(${x}) = ${a} \\times ${x * x} - ${b} = ${y}$.`,
        demande: `Quelle est l'image de $${x}$ par $f$ ?`, reponse: y, cible: String(y),
        indice: 'Dans $' + a + 'x^2$, sur quoi porte l\'exposant ?', indice2: 'Les puissances sont prioritaires sur la multiplication.'
      };
    },

    erreur_Org2() {
      const s = [rnd(2, 5), rnd(6, 8), rnd(9, 10), rnd(12, 14), rnd(15, 16), rnd(17, 20)];
      const m = (s[2] + s[3]) / 2;
      return {
        type: 'relations', sujet: 'médiane d\'une série paire', intro: `Voici une série ordonnée de six valeurs : $${s.join('$ ; $')}$. ${nom()} cherche la médiane.`, fausse: 2, v: { m },
        lignes: [{ t: 'Il y a $6$ valeurs, et $6 \\div 2 = 3$.', c: '6/2 = 3' }, { t: `La médiane est la troisième valeur : $${s[2]}$.`, c: `m = ${s[2]}` }],
        pourquoi: `Avec $${s[2]}$, il y aurait deux valeurs avant et trois après. La série se partage **entre** la 3e et la 4e valeur.`,
        correction: `On prend le milieu de $${s[2]}$ et de $${s[3]}$ : $(${s[2]} + ${s[3]}) \\div 2 = ${dec(m)}$.`,
        demande: 'Quelle médiane obtient-on en prenant le milieu des deux valeurs centrales ?', reponse: txt(m), cible: 'm',
        indice: 'Combien de valeurs y a-t-il de chaque côté de la réponse proposée ?', indice2: 'Quand l\'effectif est pair, la médiane se place entre les deux valeurs centrales.'
      };
    },

    erreur_Org3() {
      const a = rnd(2, 5), b = rnd(-6, 6, [0]), x1 = rnd(1, 3), x2 = x1 + rnd(2, 4), y1 = a * x1 + b, y2 = a * x2 + b;
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'coefficient directeur', intro: `Une droite d'équation $y = ax + b$ passe par $A(${x1} ; ${y1})$ et $B(${x2} ; ${y2})$. ${nom()} cherche $a$.`, fausse: 3, v: { a, b },
          lignes: [{ t: `Les abscisses augmentent de $${x2} - ${x1} = ${x2 - x1}$.`, c: `${x2}-${x1} = ${x2 - x1}` }, { t: `Les ordonnées augmentent de $${y2} - ${par(y1)} = ${y2 - y1}$.`, c: `${y2}-(${y1}) = ${y2 - y1}` }, `$a = ${fr(x2 - x1, y2 - y1)} = ${G.formatFraction(x2 - x1, y2 - y1)}$`],
          pourquoi: 'Le coefficient directeur dit de combien $y$ augmente quand $x$ augmente de $1$ : c\'est la différence des **ordonnées** divisée par celle des abscisses.',
          correction: `$a = ${fr(y2 - y1, x2 - x1)} = ${a}$.`,
          demande: 'Combien vaut $a$ ?', reponse: a, cible: 'a',
          indice: 'Teste la valeur trouvée : en avançant de $1$ vers la droite, de combien monte-t-on ?', indice2: '$a = \\frac{y_B - y_A}{x_B - x_A}$.'
        };
      }
      return {
        type: 'relations', sujet: 'ordonnée à l\'origine', intro: `Une droite d'équation $y = ${a}x + b$ passe par $A(${x1} ; ${y1})$. ${nom()} cherche $b$.`, fausse: 2, v: { b },
        lignes: [`$${y1} = ${a} \\times ${x1} + b$`, `$b = ${y1} + ${a * x1}$`, `$b = ${y1 + a * x1}$`],
        pourquoi: `Pour isoler $b$, on **soustrait** $${a * x1}$ aux deux membres.`,
        correction: `$b = ${y1} - ${a * x1} = ${b}$.`,
        demande: 'Combien vaut $b$ ?', reponse: b, cible: 'b',
        indice: 'Remplace $b$ par la valeur trouvée dans la première ligne.', indice2: 'Le contraire d\'ajouter est soustraire.'
      };
    },

    erreur_Org4() {
      const r = rnd(1, 4), n = rnd(r + 1, 9);
      return {
        type: 'relations', sujet: 'deux tirages successifs', intro: `Une urne contient $${n}$ boules, dont $${r}$ ${r > 1 ? 'rouges' : 'rouge'}. On tire une boule, on la remet, puis on en tire une autre. ${nom()} cherche la probabilité d'obtenir deux fois une rouge.`, fausse: 2, v: { p: r * r / n / n },
        lignes: [{ t: `À chaque tirage, la probabilité d'obtenir une rouge est $${fr(r, n)}$.`, c: `${r}/${n} = ${r}/${n}` }, { t: `Pour deux tirages, on ajoute : $p = ${fr(r, n)} + ${fr(r, n)}$.`, c: `p = ${r}/${n}+${r}/${n}` }, `$p = ${G.formatFraction(2 * r, n)}$`],
        pourquoi: `Obtenir une rouge **et encore** une rouge est plus rare qu'en obtenir une seule. Un tableau à double entrée a $${n} \\times ${n} = ${n * n}$ cases équiprobables, dont $${r} \\times ${r} = ${r * r}$ pour « rouge, rouge ».`,
        correction: `$p = ${fr(r, n)} \\times ${fr(r, n)} = ${G.formatFraction(r * r, n * n)}$.`,
        demande: 'Quelle est cette probabilité ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*', reponse: qa(r * r, n * n), cible: 'p',
        indice: 'Le résultat doit-il être plus grand ou plus petit que la probabilité d\'un seul succès ?', indice2: 'Imagine un tableau à double entrée : combien de cases en tout, et combien pour « rouge, rouge » ?'
      };
    },

    erreur_Algo() {
      const [n, nomPoly] = pick([[3, 'triangle équilatéral'], [5, 'pentagone régulier'], [6, 'hexagone régulier'], [8, 'octogone régulier'], [10, 'décagone régulier']]);
      const i = 180 - 360 / n;
      return {
        type: 'relations', sujet: 'tracer un polygone', intro: `${nom()} écrit un script Scratch pour tracer un ${nomPoly} : répéter $${n}$ fois « avancer de $50$ » et « tourner de … degrés ».`, fausse: 2,
        lignes: [{ t: `Les angles de ce polygone mesurent $${i}^\\circ$.`, c: `180-360/${n} = ${i}` }, { t: `À chaque sommet, le lutin doit donc tourner de $${i}^\\circ$.`, c: `${i} = 360/${n}` }],
        pourquoi: 'Le lutin tourne de l\'angle **extérieur** : celui dont il dévie par rapport à sa ligne droite.',
        correction: `Il tourne de $180 - ${i} = ${360 / n}^\\circ$. On vérifie : après un tour complet, $${n} \\times ${360 / n} = 360^\\circ$.`,
        demande: 'De combien de degrés le lutin doit-il tourner à chaque sommet ?', reponse: 360 / n, cible: `360/${n}`,
        indice: 'Mets-toi à la place du lutin et marche le long du polygone.', indice2: 'Au bout d\'un tour complet, le lutin a tourné de $360^\\circ$ en tout.'
      };
    },

    erreur_3T1() {
      const a = rnd(2, 12), b = rnd(2, 9), k = rnd(2, 5);
      return {
        type: 'relations', sujet: 'formule de tableur', intro: `Dans un tableur, A2 contient $${a}$, B2 contient $${b}$ et C2 contient la formule **=A2+B2*${k}**. Voici le raisonnement ${de(nom())}.`, fausse: 2,
        lignes: [{ t: `Le tableur calcule $${a} + ${b} \\times ${k}$.`, c: `${a}+${b}*${k} = ${a + b * k}` }, { t: `Il commence par $${a} + ${b} = ${a + b}$.`, c: `(${a}+${b})*${k} = ${a + b * k}` }, { t: `C2 affiche $${a + b} \\times ${k} = ${(a + b) * k}$.`, c: `${(a + b) * k} = ${a + b * k}` }],
        pourquoi: 'Un tableur respecte les priorités opératoires : il effectue d\'abord la multiplication.',
        correction: `$${a} + ${b * k} = ${a + b * k}$. Pour additionner d'abord, il faudrait écrire =(A2+B2)*${k}.`,
        demande: 'Quel nombre s\'affiche dans C2 ?', reponse: a + b * k, cible: `${a}+${b}*${k}`,
        indice: 'Dans quel ordre fait-on ces deux opérations ?', indice2: 'L\'étoile représente la multiplication.'
      };
    }
  });
})();
