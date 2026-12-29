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
      if (Math.random() < 0.4) {
        const tot = Math.random() < 0.25, z = tot ? `0{,}0${c}` : `0{,}00${c}`;
        return {
          type: 'calcul', sujet: 'écriture décimale', intro: calculDe(), fausse: tot ? 2 : 4,
          lignes: [`$${a} + ${fr(b, 10)} + ${fr(c, 1000)}$`, `$= ${a} + 0{,}${b} + ${z}$`, `$= ${a}{,}${b} + ${z}$`, `$= ${a}{,}${b}${c}$`],
          pourquoi: tot ? `$${fr(c, 1000)}$ se lit « ${c} millième${c > 1 ? 's' : ''} » et s'écrit $0{,}00${c}$. $0{,}0${c}$, ce sont des centièmes.` : `Le chiffre $${c}$ a été placé au rang des centièmes. Or $0{,}00${c}$, ce sont des millièmes. Le rang des centièmes est vide : on y écrit un zéro.`,
          correction: `$${a}{,}${b} + 0{,}00${c} = ${a}{,}${b}0${c}$.`,
          demande: NOMBRE, reponse: `${a},${b}0${c}`,
          indice: 'Pour chaque chiffre du résultat, demande-toi ce qu\'il représente.', indice2: 'Place les nombres dans un tableau : unités, dixièmes, centièmes, millièmes.'
        };
      }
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
      // e,d ; e,c1c2 ; e,0z : la ligne fausse et la question changent d'un tirage à l'autre
      const A = `${e}{,}${d}`, B = `${e}{,}${c1}${c2}`, C = `${e}{,}0${z}`, cas = rnd(1, 3);
      const guide = { indice: 'Compare d\'abord les chiffres des dixièmes.', indice2: 'Écris les trois nombres avec autant de chiffres après la virgule : tu peux ajouter des zéros à droite.' };
      if (cas === 1) { // un zéro après la virgule, oublié
        const u = rnd(1, 5), y = rnd(u + 1, 9), D = `${e}{,}${u}`, Z = `${e}{,}0${y}`, H = `${e}{,}${u + 2}${c2}`;
        return Object.assign({
          type: 'relations', sujet: 'comparer des décimaux', intro: `${nom()} range $${H}$ ; $${D}$ et $${Z}$ dans l'ordre croissant.`, fausse: 1,
          lignes: [`$${D} < ${Z}$, car $${u} < ${y}$`, `$${Z} < ${H}$`, { t: `L'ordre croissant commence par $${D}$ et finit par $${H}$.`, c: `${e}.${u} < ${e}.${u + 2}${c2}` }],
          pourquoi: `$${Z}$ a $0$ dixième et $${D}$ a $${u}$ dixième${u > 1 ? 's' : ''}. En centièmes, $${D} = ${D}0$, et $${y}$ centièmes, c'est moins que $${u}0$ centièmes.`,
          correction: `$${Z} < ${D} < ${H}$.`, demande: 'Quel est le plus petit des trois nombres ?', reponse: `${e},0${y}`, cible: `${e}.0${y}`
        }, guide);
      }
      if (cas === 2) { // croissant et décroissant confondus
        return Object.assign({
          type: 'relations', sujet: 'comparer des décimaux', intro: `${nom()} range $${B}$ ; $${A}$ et $${C}$ dans l'ordre croissant.`, fausse: 3,
          lignes: [`$${C} < ${B}$`, `$${B} < ${A}$`, { t: `L'ordre croissant commence par $${A}$ et finit par $${C}$.`, c: `${e}.${d} < ${e}.0${z}` }],
          pourquoi: `Les comparaisons sont justes, mais « croissant » veut dire du plus petit au plus grand : on commence par $${C}$.`,
          correction: `$${C} < ${B} < ${A}$.`, demande: 'Quel nombre doit-on écrire en premier ?', reponse: `${e},0${z}`, cible: `${e}.0${z}`
        }, guide);
      }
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
      if (Math.random() < 0.67) { // retenue oubliée : dans les entiers (ligne 1) ou à la fin (ligne 3)
        const un = Math.random() < 0.5, x = un ? 10 * rnd(1, 3) + rnd(6, 9) : rnd(3, 30), y = un ? 10 * rnd(1, 2) + rnd(5, 9) : rnd(2, 20), i = un ? rnd(2, 5) : rnd(6, 9), j = un ? rnd(11, 39) : rnd(51, 89);
        const p = (10 * i + j) / 100, s = un ? x + y - 10 : x + y, bon = Math.round(100 * (x + y + p)) / 100, mal = Math.round(100 * (s + (un ? p : p - 1))) / 100;
        return {
          type: 'relations', sujet: 'additionner des décimaux', intro: `${nom()} calcule $${x}{,}${i} + ${y}{,}${j}$ en séparant les entiers et les parties décimales.`, fausse: un ? 1 : 3,
          lignes: [`$${x} + ${y} = ${s}$`, `$0{,}${i} + 0{,}${j} = ${dec(p)}$`, `$${s} + ${dec(p)} = ${dec(mal)}$`],
          pourquoi: un ? `La retenue des unités a été oubliée : $${x % 10} + ${y % 10} = ${x % 10 + y % 10}$, ce qui fait une dizaine de plus.` : `$${dec(p)}$ contient une unité entière : elle s'ajoute à $${s}$. Seule la partie décimale a été recopiée.`,
          correction: un ? `$${x} + ${y} = ${x + y}$, puis $${x + y} + ${dec(p)} = ${dec(bon)}$.` : `$${s} + ${dec(p)} = ${dec(bon)}$.`,
          demande: `Combien vaut $${x}{,}${i} + ${y}{,}${j}$ ?`, reponse: txt(bon), cible: `${x}.${i}+${y}.${j}`,
          indice: 'Vérifie chaque addition en posant l\'opération, virgule sous virgule.', indice2: 'Dix centièmes font un dixième, dix dixièmes font une unité, dix unités font une dizaine.'
        };
      }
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
      // variantes où la ligne fausse n'est pas la 2 : 3 ou 4 pour le calcul astucieux, 1 ou 3 pour les décimaux
      const cas = rnd(1, 3);
      if (cas > 1 && Math.random() < 0.5) {
        let a, u, x, z;
        do { a = rnd(13, 45); u = rnd(2, 6); x = a * u; z = 10 * a + x; } while (cas === 2 ? (a % 10) * u < 10 : a % 10 + Math.floor(x / 10) % 10 < 10);
        const y = cas === 2 ? x - 10 * Math.floor((a % 10) * u / 10) : x, s = cas === 2 ? 10 * a + y : z - 100;
        return {
          type: 'calcul', sujet: 'multiplier astucieusement', intro: calculDe(), fausse: cas === 2 ? 3 : 4,
          lignes: [`$${a} \\times 1${u}$`, `$= ${a} \\times 10 + ${a} \\times ${u}$`, `$= ${a * 10} + ${y}$`, `$= ${s}$`],
          pourquoi: cas === 2 ? `$${a} \\times ${u} = ${x}$, et non $${y}$ : la retenue a été oubliée.` : `$${a * 10} + ${x} = ${z}$, et non $${s}$ : la retenue a été oubliée.`,
          correction: `$${a} \\times 1${u} = ${a * 10} + ${x} = ${z}$.`,
          demande: NOMBRE, reponse: z,
          indice: 'Refais chaque calcul de ton côté, une ligne après l\'autre.', indice2: 'La méthode peut être bonne et un calcul faux : vérifie les retenues.'
        };
      }
      if (cas > 1) {
        const table = cas === 2, a = table ? rnd(6, 9) : rnd(2, 4), b = table ? rnd(6, 9) : rnd(2, 4), c = rnd(2, 9);
        const p = a * b, w = table ? p - a : p, faux = table ? c * w / 100 : c * p / 10;
        return {
          type: 'relations', sujet: 'multiplier des décimaux', intro: `${nom()} calcule $${c} \\times 0{,}${a} \\times 0{,}${b}$.`, fausse: table ? 1 : 3,
          lignes: [`$${a} \\times ${b} = ${w}$`, `$0{,}${a} \\times 0{,}${b} = ${dec(w / 100)}$`, `$${c} \\times ${dec(w / 100)} = ${dec(faux)}$`],
          pourquoi: table ? `$${a} \\times ${b} = ${p}$ : c'est une erreur de table.` : `$${c} \\times ${p} = ${c * p}$, et il faut deux chiffres après la virgule.`,
          correction: `$0{,}${a} \\times 0{,}${b} = ${dec(p / 100)}$, puis $${c} \\times ${dec(p / 100)} = ${dec(Math.round(c * p) / 100)}$.`,
          demande: NOMBRE, reponse: txt(Math.round(c * p) / 100), cible: `${c}*0.${a}*0.${b}`,
          indice: 'Vérifie chaque égalité, l\'une après l\'autre.', indice2: 'Vérifie d\'abord les tables, puis la place de chaque virgule avec un ordre de grandeur.'
        };
      }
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
      if (Math.random() < 0.67) { // zéros oubliés (ligne 2) ou erreur de table (ligne 3)
        const b = rnd(3, 9), u = rnd(2, 9), c = rnd(1, 3), N = b * (100 * c + u), deux = Math.random() < 0.5, x = deux ? 10 * c : 100 * c, y = deux ? u : u + (u > 2 && Math.random() < 0.5 ? -1 : 1), juste = 100 * c + u;
        return {
          type: 'relations', sujet: 'diviser en décomposant', intro: `${nom()} calcule $${N} \\div ${b}$.`, fausse: deux ? 2 : 3,
          lignes: [`$${N} = ${b * c * 100} + ${b * u}$`, `$${b * c * 100} \\div ${b} = ${x}$`, `$${b * u} \\div ${b} = ${y}$`, `$${N} \\div ${b} = ${x + y}$`],
          pourquoi: deux ? `$${b * c}$ centaines partagées en $${b}$ donnent $${c}$ centaine${c > 1 ? 's' : ''}, et non $${c}$ dizaine${c > 1 ? 's' : ''}.` : `Dans la table de $${b}$, on a $${b} \\times ${u} = ${b * u}$.`,
          correction: `$${b * c * 100} \\div ${b} = ${100 * c}$ et $${b * u} \\div ${b} = ${u}$, donc $${N} \\div ${b} = ${100 * c} + ${u} = ${juste}$. On vérifie : $${juste} \\times ${b} = ${N}$.`,
          demande: `Combien vaut $${N} \\div ${b}$ ?`, reponse: juste, cible: `${N}/${b}`,
          indice: 'Contrôle chaque division par une multiplication.', indice2: 'Relis les lignes dans l\'ordre. À chaque fois, multiplie le résultat par le diviseur.'
        };
      }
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
      const faux = pick([2, 3, 4]);
      let b, k, D, a, c, e, s;
      do { [b, k] = pick([[2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [4, 2], [4, 3], [5, 2]]); D = b * k; a = rnd(1, b - 1); c = rnd(1, 5); e = rnd(1, 5); s = a * k + c + e; } while (s >= D || G.gcd(s, D) > 1 || G.gcd(a, b) > 1);
      const A = faux === 2 ? a : a * k, E = faux === 3 ? 2 * D : D, n = A + c;
      return {
        type: 'calcul', sujet: 'additionner des fractions', intro: calculDe(), fausse: faux,
        lignes: [`$${fr(a, b)} + ${fr(c, D)} + ${fr(e, D)}$`, `$= ${fr(A, D)} + ${fr(c, D)} + ${fr(e, D)}$`, `$= ${fr(n, E)} + ${fr(e, D)}$`, `$= ${fr(faux === 3 ? n + 2 * e : n + e, faux === 4 ? 2 * D : E)}$`],
        pourquoi: faux === 2 ? `Le dénominateur a changé, mais pas le numérateur. Pour garder une fraction égale, on multiplie en haut **et** en bas par $${k}$ : $${fr(a, b)} = ${fr(a * k, D)}$.`
          : 'Le dénominateur dit en combien de parts l\'unité est partagée : il ne s\'additionne pas.',
        correction: `$${fr(a * k, D)} + ${fr(c, D)} + ${fr(e, D)} = ${fr(s, D)}$.`,
        demande: FRACTION, reponse: qa(s, D),
        indice: 'D\'une ligne à la suivante, le calcul garde-t-il la même valeur ? Regarde les dénominateurs.', indice2: 'Pour changer de dénominateur, on multiplie en haut et en bas. Pour additionner des parts de même taille, on garde le dénominateur.'
      };
    },

    erreur_6N8() {
      // la ligne fausse change : mauvaise opération (ligne 2), retenue oubliée (ligne 3), soustraction au lieu d'une division (ligne 4)
      const cas = pick([1, 2, 3, 3, 4, 4]), RETOUR = { type: 'relations', sujet: 'retrouver un nombre', demande: 'Quel est ce nombre $n$ ?', cible: 'n', indice: 'Essaie la réponse finale dans l\'énoncé : que trouves-tu ?', indice2: 'Vérifie chaque ligne : quelle opération a-t-on défaite, et le calcul est-il juste ?' };
      if (cas > 1) {
        let a, n, c, b;
        do {
          a = cas === 3 ? pick([2, 5]) : rnd(2, 6); n = rnd(3, 12); c = cas === 3 ? rnd(3, 19) : a * rnd(1, 4); b = cas === 2 ? a * n - c : a * n + c;
        } while (cas === 2 ? b <= c : cas === 3 ? b % 10 >= c % 10 : a * n - a === n || n === a);
        const suite = { intro: `Je pense à un nombre $n$, je le multiplie par $${a}$, ${cas === 2 ? 'j\'enlève' : 'j\'ajoute'} $${c}$ et je trouve $${b}$. Voici la recherche ${de(nom())}.`, v: { n }, reponse: n };
        if (cas === 2) {
          return Object.assign(suite, RETOUR, {
            fausse: 2, lignes: [`$${a} \\times n - ${c} = ${b}$`, `$${a} \\times n = ${b} - ${c}$`, `$${a} \\times n = ${b - c}$`, `$n = ${(b - c) / a}$`],
            pourquoi: `Pour revenir en arrière, on fait l'opération inverse : on a enlevé $${c}$, il faut donc l'**ajouter**.`,
            correction: `$${a} \\times n = ${b} + ${c} = ${b + c}$, donc $n = ${b + c} \\div ${a} = ${n}$.`
          });
        }
        const m = cas === 3 ? b - c + 10 : b - c;
        return Object.assign(suite, RETOUR, {
          fausse: cas, lignes: [`$${a} \\times n + ${c} = ${b}$`, `$${a} \\times n = ${b} - ${c}$`, `$${a} \\times n = ${m}$`, `$n = ${cas === 3 ? m / a : m - a}$`],
          pourquoi: cas === 3 ? `La méthode est bonne, mais $${b} - ${c} = ${b - c}$, et non $${m}$ : une retenue a été oubliée.` : `Le nombre $n$ a été multiplié par $${a}$. Pour revenir en arrière, on **divise** par $${a}$, on ne soustrait pas.`,
          correction: `$${a} \\times n = ${b - c}$, donc $n = ${b - c} \\div ${a} = ${n}$.`
        });
      }
      const a = rnd(2, 6), n = rnd(3, 12), c = a * rnd(1, 4), b = a * n + c;
      return {
        type: 'relations', sujet: 'retrouver un nombre', intro: `Je pense à un nombre $n$, je le multiplie par $${a}$, j'ajoute $${c}$ et je trouve $${b}$. Voici la recherche ${de(nom())}.`, fausse: 2, v: { n },
        lignes: [`$${a} \\times n + ${c} = ${b}$`, `$${a} \\times n = ${b} + ${c}$`, `$${a} \\times n = ${b + c}$`, `$n = ${(b + c) / a}$`],
        pourquoi: `Pour revenir en arrière, on fait l'opération inverse : on a ajouté $${c}$, il faut donc le **soustraire**.`,
        correction: `$${a} \\times n = ${b} - ${c} = ${b - c}$, donc $n = ${b - c} \\div ${a} = ${n}$.`,
        demande: 'Quel est ce nombre $n$ ?', reponse: n, cible: 'n',
        indice: 'Essaie la réponse finale dans l\'énoncé : que trouves-tu ?', indice2: 'Vérifie chaque ligne : quelle opération a-t-on défaite, et le calcul est-il juste ?'
      };
    },

    erreur_6P1() {
      const [objs, obj, un, u1, u2] = pick([['cahiers', 'cahier', 'un', 2, 4], ['brioches', 'brioche', 'une', 2, 5], ['mètres de ruban', 'mètre de ruban', 'un', 2, 5], ['places de cinéma', 'place de cinéma', 'une', 6, 11]]);
      const p = rnd(u1, u2), a = rnd(3, 5), k = rnd(2, 4, [p, a]), b = a + k, A = a * p, fausse = rnd(1, 3), Un = un[0].toUpperCase() + un.slice(1);
      const v = A - a + 1; // prix d'un objet trouvé en enlevant autant d'euros que d'objets
      const lignes = {
        1: [{ t: `${Un} ${obj}, c'est $${a - 1}$ de moins : le prix est $${A} - ${a - 1} = ${v}$ €.`, c: `${v} = ${p}` }, { t: `Le prix de $${b}$ ${objs} est donc $${b} \\times ${v}$.`, c: `${b * v} = ${b * p}` }, { t: `$${b}$ ${objs} coûtent $${b * v}$ €.`, c: `${b * v} = ${b * p}` }],
        2: [{ t: `$${b} = ${a} + ${k}$ : il y a $${k}$ ${objs} de plus.`, c: `${b} = ${a} + ${k}` }, { t: `Le prix augmente donc de $${k}$ €.`, c: `${k} = ${k * p}` }, { t: `$${b}$ ${objs} coûtent $${A} + ${k} = ${A + k}$ €.`, c: `${A + k} = ${b * p}` }],
        3: [{ t: `$${A} \\div ${a} = ${p}$ : ${un} ${obj} coûte $${p}$ €.`, c: `${A} = ${a} * ${p}` }, { t: `$${b} = ${a} + ${k}$ : il y a $${k}$ ${objs} de plus.`, c: `${b} = ${a} + ${k}` }, { t: `$${b}$ ${objs} coûtent $${k} \\times ${p} = ${k * p}$ €.`, c: `${k * p} = ${b * p}` }]
      }[fausse];
      return {
        type: 'relations', sujet: 'proportionnalité', intro: `$${a}$ ${objs} coûtent $${A}$ €, et le prix est proportionnel à la quantité. ${nom()} cherche le prix de $${b}$ ${objs}.`, fausse, lignes,
        pourquoi: {
          1: `Pour trouver le prix d'un seul objet, on **partage** : $${A} \\div ${a} = ${p}$ €. On n'enlève pas le même nombre aux deux grandeurs.`,
          2: `Chaque objet en plus ajoute le **prix d'un objet**, ici $${A} \\div ${a} = ${p}$ €, et non $1$ €.`,
          3: `$${k * p}$ € est seulement le prix des $${k}$ ${objs} **de plus**. Il faut aussi compter les $${a}$ premiers.`
        }[fausse],
        correction: `$${A} \\div ${a} = ${p}$, puis $${b} \\times ${p} = ${b * p}$ €.`,
        demande: `Combien coûtent $${b}$ ${objs}, en euros ?`, reponse: b * p, cible: `${b}*${p}`,
        indice: 'Combien coûte une seule unité ?', indice2: 'Refais le calcul par le retour à l\'unité, puis compare avec chaque ligne.'
      };
    },

    erreur_6M1() {
      const m = rnd(2, 6), c = rnd(3, 9) * 10;
      const P = 2 * (m * 100 + c);
      const cas = rnd(1, 3);
      if (cas === 2) {
        const A = m * 100 * c, mil = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, '\\,');
        return {
          type: 'relations', sujet: 'périmètre et unités', intro: `Un rectangle mesure $${m}$ m sur $${c}$ cm. ${nom()} calcule son périmètre en centimètres.`, fausse: 2,
          lignes: [{ t: `$${m}$ m $= ${m * 100}$ cm`, c: `${m * 100} = ${m * 100}` }, { t: `Pour trouver le périmètre, on calcule $${m * 100} \\times ${c}$.`, c: `${A} = ${P}` }, { t: `Le périmètre est donc $${mil(A)}$ cm.`, c: `${A} = ${P}` }],
          pourquoi: 'Longueur $\\times$ largeur, c\'est le calcul de l\'aire. Le périmètre est la longueur du tour : on additionne les quatre côtés.',
          correction: `$${m * 100} + ${c} = ${m * 100 + c}$, puis $2 \\times ${m * 100 + c} = ${mil(P)}$ cm.`,
          demande: 'Quel est le périmètre, en centimètres ?', reponse: P, cible: String(P),
          indice: 'Dessine le rectangle et repasse tout son contour.', indice2: 'Quelle opération donne la longueur totale de ce tour ?'
        };
      }
      if (cas === 1) {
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
      if (a === b || a * b === 2 * (a + b)) return this.erreur_6M2();
      const cas = rnd(1, 3), S = a + b, A = a * b;
      if (Math.random() < 0.5) {
        const tri = {
          type: 'relations', sujet: 'aire d\'un triangle rectangle', intro: `**Pour aller plus loin** (non exigible en 6e).\n\nLes côtés de l'angle droit d'un triangle rectangle mesurent $${a}$ cm et $${b}$ cm. ${nom()} calcule son aire.`,
          demande: 'Quelle est l\'aire du triangle, en cm² ?', reponse: A / 2, cible: `${a}*${b}/2`,
          indice: 'Dessine le rectangle et trace une diagonale.', indice2: 'Calcule l\'aire du rectangle, puis cherche combien de triangles identiques le forment.'
        };
        if (cas === 1) return {
          ...tri, fausse: 1,
          lignes: [{ t: `Le rectangle de côtés $${a}$ cm et $${b}$ cm a pour aire $2 \\times (${a} + ${b}) = ${2 * S}$ cm².`, c: `${2 * S} = ${A}` }, { t: 'La diagonale partage ce rectangle en $2$ triangles identiques.', c: '2 = 2' }, { t: `L'aire du triangle est donc $${2 * S} \\div 2 = ${S}$ cm².`, c: `${S} = ${A / 2}` }],
          pourquoi: '$2 \\times$ (longueur $+$ largeur), c\'est le calcul du périmètre. L\'aire du rectangle est longueur $\\times$ largeur.',
          correction: `$${a} \\times ${b} = ${A}$, puis $${A} \\div 2 = ${A / 2}$ cm².`
        };
        if (cas === 3) return {
          ...tri, fausse: 3,
          lignes: [{ t: `Le rectangle de côtés $${a}$ cm et $${b}$ cm a pour aire $${a} \\times ${b} = ${A}$ cm².`, c: `${a}*${b} = ${A}` }, { t: 'La diagonale partage ce rectangle en $2$ triangles identiques.', c: '2 = 2' }, { t: `L'aire du triangle est donc $${A} \\times 2 = ${2 * A}$ cm².`, c: `${2 * A} = ${A / 2}` }],
          pourquoi: 'Le triangle est plus petit que le rectangle : il en est la moitié. On divise donc par $2$.',
          correction: `$${A} \\div 2 = ${A / 2}$ cm².`
        };
        return {
          type: 'relations', sujet: 'aire d\'un triangle rectangle', intro: `**Pour aller plus loin** (non exigible en 6e).\n\nLes côtés de l'angle droit d'un triangle rectangle mesurent $${a}$ cm et $${b}$ cm. ${nom()} calcule son aire.`, fausse: 2,
          lignes: [{ t: `Le rectangle de côtés $${a}$ cm et $${b}$ cm a pour aire $${a} \\times ${b} = ${a * b}$ cm².`, c: `${a}*${b} = ${a * b}` }, { t: 'La diagonale partage ce rectangle en $2$ triangles, donc chacun a la même aire que le rectangle.', c: `${A} = ${A / 2}` }, { t: `L'aire du triangle est donc $${A}$ cm².`, c: `${A} = ${A / 2}` }],
          pourquoi: 'La diagonale partage le rectangle en **deux** triangles superposables : le triangle en est la moitié.',
          correction: `$${a * b} \\div 2 = ${a * b / 2}$ cm².`,
          demande: 'Quelle est l\'aire du triangle, en cm² ?', reponse: a * b / 2, cible: `${a}*${b}/2`,
          indice: 'Dessine le rectangle et trace une diagonale.', indice2: 'Calcule l\'aire du rectangle, puis cherche combien de triangles identiques le forment.'
        };
      }
      if (cas === 1) return {
        type: 'relations', sujet: 'aire ou périmètre', intro: `Un rectangle mesure $${a}$ cm sur $${b}$ cm. ${nom()} calcule son aire et son périmètre.`, fausse: 1,
        lignes: [{ t: `Le périmètre est $${a} \\times ${b} = ${A}$ cm.`, c: `${A} = ${2 * S}` }, { t: `Une rangée contient $${a}$ carreaux de $1$ cm de côté, et il y a $${b}$ rangées.`, c: `${a} = ${a}` }, { t: `L'aire est donc $${b} \\times ${a} = ${A}$ cm².`, c: `${b}*${a} = ${A}` }],
        pourquoi: 'Le périmètre est la longueur du tour : on additionne les quatre côtés. Longueur $\\times$ largeur donne l\'aire.',
        correction: `Le périmètre est $2 \\times (${a} + ${b}) = ${2 * S}$ cm.`,
        demande: 'Quel est le périmètre du rectangle, en cm ?', reponse: 2 * S, cible: `2*(${a}+${b})`,
        indice: 'Dessine le rectangle avec ses rangées de carreaux, puis repasse son contour.', indice2: 'Dans chaque ligne, demande-toi si on cherche la longueur du tour ou le nombre de carreaux.'
      };
      if (cas === 2) return {
        type: 'relations', sujet: 'aire ou périmètre', intro: `Un rectangle mesure $${a}$ cm sur $${b}$ cm. ${nom()} calcule son aire et son périmètre.`, fausse: 2,
        lignes: [{ t: `Une rangée contient $${a}$ carreaux de $1$ cm de côté, et il y a $${b}$ rangées.`, c: `${a} = ${a}` }, { t: `L'aire est donc $${a} + ${b} = ${S}$ cm².`, c: `${S} = ${A}` }, { t: `Le périmètre est $2 \\times (${a} + ${b}) = ${2 * S}$ cm.`, c: `2*(${a}+${b}) = ${2 * S}` }],
        pourquoi: 'Toutes les rangées ont le même nombre de carreaux : on multiplie le nombre de rangées par le nombre de carreaux d\'une rangée.',
        correction: `L'aire est $${b} \\times ${a} = ${A}$ cm².`,
        demande: 'Quelle est l\'aire du rectangle, en cm² ?', reponse: A, cible: `${a}*${b}`,
        indice: 'Dessine le rectangle avec ses rangées de carreaux, puis repasse son contour.', indice2: 'Dans chaque ligne, demande-toi si on cherche la longueur du tour ou le nombre de carreaux.'
      };
      return {
        type: 'relations', sujet: 'aire ou périmètre', intro: `Un rectangle mesure $${a}$ cm sur $${b}$ cm. ${nom()} calcule son aire et son périmètre.`, fausse: 3,
        lignes: [`$${a} + ${b} = ${a + b}$`, { t: `Le périmètre est $2 \\times ${a + b} = ${2 * (a + b)}$ cm.`, c: `2*(${a}+${b}) = ${2 * (a + b)}` }, { t: `L'aire est donc $${2 * (a + b)}$ cm².`, c: `${2 * (a + b)} = ${a * b}` }],
        pourquoi: 'Le périmètre mesure le tour, l\'aire mesure la surface : l\'un ne donne pas l\'autre.',
        correction: `L'aire est $${a} \\times ${b} = ${a * b}$ cm².`,
        demande: 'Quelle est l\'aire du rectangle, en cm² ?', reponse: a * b, cible: `${a}*${b}`,
        indice: 'Dessine le rectangle avec ses rangées de carreaux, puis repasse son contour.', indice2: 'Dans chaque ligne, demande-toi si on cherche la longueur du tour ou le nombre de carreaux.'
      };
    },

    erreur_6M3() {
      const a = rnd(4, 9), b = rnd(3, 5), c = rnd(3, 5), V = a * b * c, f = pick([1, 2, 3]), k = pick([10, 1000]);
      const P = f === 1 ? a + b : a * b, W = f === 2 ? P + c : P * c;
      return {
        type: 'relations', sujet: 'volume et contenance', intro: `**Pour aller plus loin.** Un aquarium a la forme d'un pavé droit de $${a}$ dm sur $${b}$ dm, et de $${c}$ dm de haut. ${nom()} cherche sa contenance en litres.`, fausse: f,
        lignes: [{ t: `Sur le fond, on peut poser $${a} ${f === 1 ? '+' : '\\times'} ${b} = ${P}$ cubes de $1$ dm d'arête.`, c: `${P} = ${a}*${b}` }, { t: `Il y a $${c}$ couches, donc le volume est $${P} ${f === 2 ? '+' : '\\times'} ${c} = ${W}$ dm³.`, c: `${W} = ${P}*${c}` }, { t: `$1$ dm³ $= ${f === 3 ? (k === 10 ? '10' : '1\\,000') : 1}$ L, donc la contenance est $${String(f === 3 ? W * k : W).replace(/(\d)(?=(\d{3})+$)/g, '$1\\,')}$ L.`, c: `${f === 3 ? W * k : W} = ${W}` }],
        pourquoi: [`Sur le fond, il y a $${b}$ rangées de $${a}$ cubes : on multiplie, on n'additionne pas.`, `Chaque couche contient $${a * b}$ cubes, et il y a $${c}$ couches : on multiplie.`, 'Un cube de $1$ dm d\'arête contient exactement **un** litre : $1$ dm³ $= 1$ L.'][f - 1],
        correction: `$${a} \\times ${b} \\times ${c} = ${V}$, donc le volume est $${V}$ dm³ et la contenance $${V}$ L.`,
        demande: 'Quelle est la contenance, en litres ?', reponse: V, cible: `${a}*${b}*${c}`,
        indice: 'Refais chaque ligne : les cubes posés sur le fond, puis les couches, puis les litres.', indice2: 'Des rangées identiques se comptent avec une multiplication. Et un cube de $1$ dm d\'arête contient autant qu\'une brique de lait.'
      };
    },

    erreur_6M4() {
      // La ligne fausse change de place : somme mal calculée, base cent, ou heure oubliée
      let h1, h2, m1, m2, m;
      do { h1 = rnd(1, 3); h2 = rnd(1, 3); m1 = rnd(6, 11) * 5; m2 = rnd(6, 11) * 5; m = m1 + m2; } while (m < 75 || m > 95);
      const f = rnd(1, 3), h = h1 + h2, x = f === 1 ? m + pick([10, -10]) : m, y = f === 2 ? x - 40 : x - 60, u = f === 3 ? h : h + 1, d2 = (z) => String(z).padStart(2, '0');
      const total = h * 60 + m;
      return {
        type: 'relations', sujet: 'ajouter des durées', intro: `Un trajet dure $${h1}$ h $${m1}$ min, puis un autre $${h2}$ h $${m2}$ min. ${nom()} calcule la durée totale.`, fausse: f,
        lignes: [{ t: `$${h1}$ h $${m1}$ min $+ ${h2}$ h $${m2}$ min $= ${h}$ h $${x}$ min`, c: `${total} = ${h * 60 + x}` }, { t: `$${x}$ min $= 1$ h $${d2(y)}$ min`, c: `${x} = ${60 + y}` }, { t: `La durée totale est $${u}$ h $${d2(y)}$ min.`, c: `${u * 60 + y} = ${(h + 1) * 60 + y}` }],
        pourquoi: [`Pour les minutes, $${m1} + ${m2} = ${m}$, et non $${x}$.`, `Une heure compte $60$ minutes, et non $100$ : $${m} - 60 = ${m - 60}$, donc $${m}$ min $= 1$ h $${d2(m - 60)}$ min.`, `On ajoute l'heure trouvée à la ligne 2 : $${h} + 1 = ${h + 1}$ h.`][f - 1],
        correction: `La durée totale est $${h + 1}$ h $${d2(m - 60)}$ min, soit $${total}$ min.`,
        demande: 'Quelle est la durée totale, en minutes ?', reponse: total, cible: String(total),
        indice: 'Refais chaque ligne : la somme, la conversion, puis le regroupement.', indice2: 'Convertis les deux durées en minutes, puis ajoute-les.'
      };
    },

    erreur_6G1() {
      // La ligne fausse change de place : son rang ne se devine pas
      const k = rnd(1, 3), r = rnd(4, 9), e = rnd(1, 3), D = 2 * r, faux = [D, 2 * D, r][k - 1], ON = k === 3 ? r - e : faux + e;
      return {
        type: 'relations', sujet: 'rayon et diamètre', intro: `$[AB]$ est un diamètre d'un cercle de centre $O$, et $AB = ${D}$ cm. $M$ est un point du cercle. $N$ est sur la demi-droite $[OM)$, en dehors du cercle, et $MN = ${e}$ cm. ${nom()} cherche $ON$.`, fausse: k, v: { OM: r, OA: r, AB: D, MN: e, ON: r + e },
        lignes: [k === 1 ? { t: '$M$, $A$ et $B$ sont sur le cercle, donc $OM = AB$.', c: 'OM = AB' } : { t: '$[OM]$ est un rayon du cercle, comme $[OA]$ : $OM = OA$.', c: 'OM = OA' },
          { t: [`$OM = ${D}$ cm`, `Le rayon est le double du diamètre : $OM = 2 \\times ${D} = ${2 * D}$ cm.`, `Le rayon est la moitié du diamètre : $OM = ${D} \\div 2 = ${r}$ cm.`][k - 1], c: `OM = ${faux}` },
          { t: k === 3 ? `$ON = OM - MN = ${r} - ${e} = ${ON}$ cm` : `$ON = OM + MN = ${faux} + ${e} = ${ON}$ cm`, c: `ON = ${ON}` }],
        pourquoi: ['$[OM]$ part du centre : c\'est un **rayon**. $[AB]$ traverse tout le cercle : c\'est un **diamètre**.', 'C\'est l\'inverse : le **diamètre** est le double du rayon.', '$N$ est en dehors du cercle : $M$ est entre $O$ et $N$, et les deux longueurs s\'ajoutent.'][k - 1],
        correction: `$OM = OA = ${D} \\div 2 = ${r}$ cm, puis $ON = ${r} + ${e} = ${r + e}$ cm.`,
        demande: 'Combien mesure $ON$, en centimètres ?', reponse: r + e, cible: 'ON',
        indice: 'Fais un dessin et repasse $[AB]$, puis $[OM]$ et $[MN]$.', indice2: 'Le centre est le milieu de chaque diamètre. Où est $M$ par rapport à $O$ et à $N$ ?'
      };
    },

    erreur_6G2() {
      // Donnée : AB ou IA. La ligne fausse est la 1re, la 2e ou la 3e
      const h = rnd(2, 6), AB = 2 * h, MA = rnd(h + 1, h + 6, [AB]), entier = Math.random() < 0.67, debut = Math.random() < 0.5;
      const egales = { t: `$M$ est sur la médiatrice de $[AB]$, donc $MB = MA = ${MA}$ cm.`, c: `MB = ${MA}` };
      const moitie = { t: `$I$ est sur la médiatrice, donc $IA = AB = ${AB}$ cm.`, c: `IA = ${AB}` };
      const lignes = entier
        ? [...(debut ? [moitie, egales] : [egales, moitie]), { t: `Le trajet $M \\to A \\to I$ mesure $${MA} + ${AB} = ${MA + AB}$ cm.`, c: `MA + IA = ${MA + AB}` }]
        : [egales, { t: `$I$ est sur la médiatrice, donc $IB = IA = ${h}$ cm.`, c: `IB = ${h}` }, { t: `Donc $AB = ${h}$ cm.`, c: `AB = ${h}` }];
      return Object.assign({
        type: 'relations', sujet: 'médiatrice', lignes, v: { MA, MB: MA, AB, IA: h, IB: h },
        intro: `La médiatrice de $[AB]$ coupe ce segment en $I$. $M$ est un autre point de cette médiatrice, avec $${entier ? `AB = ${AB}` : `IA = ${h}`}$ cm et $MA = ${MA}$ cm. Voici le travail ${de(nom())}.`,
        indice: 'Place $I$ sur un dessin.', indice2: 'La médiatrice coupe le segment en son milieu, à angle droit.'
      }, entier ? {
        fausse: debut ? 1 : 2, demande: 'Combien mesure $IA$, en centimètres ?', reponse: h, cible: 'IA',
        pourquoi: '$I$ est à égale distance de $A$ et de $B$ : c\'est le **milieu** de $[AB]$.',
        correction: `$IA = ${AB} \\div 2 = ${h}$ cm, et le trajet mesure $${MA} + ${h} = ${MA + h}$ cm.`
      } : {
        fausse: 3, demande: 'Combien mesure $AB$, en centimètres ?', reponse: AB, cible: 'AB',
        pourquoi: '$I$ est le **milieu** de $[AB]$ : le segment entier contient deux fois la longueur $IA$.',
        correction: `$AB = 2 \\times ${h} = ${AB}$ cm.`
      });
    },


    erreur_6G3() {
      // La ligne fausse change de place : 1re (retenue oubliée), 2e (angle plat) ou 3e (soustraction)
      const k = rnd(1, 3), a = 10 * rnd(2, 4) + (k === 1 ? 5 : pick([0, 5])), b = 10 * rnd(1, 3) + (k === 2 ? pick([0, 5]) : k === 3 && a % 10 === 5 ? 0 : 5), s = a + b, x = 180 - s;
      const s1 = k === 1 ? s - 10 : s, plat = k === 2 ? 90 : 180, faux = k === 2 ? 90 - s : x + 10;
      return {
        type: 'relations', sujet: 'angle plat', intro: `Trois angles de même sommet, posés côte à côte, forment un angle plat. Deux d'entre eux mesurent $${a}^\\circ$ et $${b}^\\circ$. ${nom()} cherche le troisième.`, fausse: k,
        lignes: [`$${a} + ${b} = ${s1}$`, { t: `Un angle plat mesure $${plat}^\\circ$.`, c: `${plat} = 180` }, { t: `Le troisième angle mesure $${plat} - ${s1} = ${faux}^\\circ$.`, c: `${faux} = ${x}` }],
        pourquoi: [`Les unités font $5 + 5 = 10$ : il y a une dizaine à retenir, donc $${a} + ${b} = ${s}$.`, 'Un angle de $90^\\circ$ est un angle **droit**. Un angle plat mesure $180^\\circ$.', `On vérifie par une addition : $${s} + ${faux} = ${s + faux}$, et non $180$.`][k - 1],
        correction: `$180 - ${s} = ${x}$ : le troisième angle mesure $${x}^\\circ$.`,
        demande: 'Combien mesure le troisième angle, en degrés ?', reponse: x, cible: String(x),
        indice: 'Reprends chaque ligne : une addition, une mesure à connaître, une soustraction.', indice2: 'Un angle plat contient deux angles droits. Refais aussi les deux calculs sans regarder leur résultat.'
      };
    },

    erreur_6G4() {
      // La ligne fausse change de place : son rang ne se devine pas
      const k = rnd(1, 3), a = rnd(5, 12), b = rnd(3, 2 * a - 2, [a]), faux = [a + 2 * b, a + 2 * b, a + b][k - 1];
      return {
        type: 'relations', sujet: 'triangle isocèle', intro: `Le triangle $ABC$ est isocèle en $A$, avec $AB = ${a}$ cm et $BC = ${b}$ cm. ${nom()} calcule son périmètre.`, fausse: k, v: { AB: a, AC: a, BC: b },
        lignes: [k === 1 ? { t: '$ABC$ est isocèle en $A$, donc $AC = BC$.', c: 'AC = BC' } : { t: '$ABC$ est isocèle en $A$, donc $AC = AB$.', c: 'AC = AB' },
          { t: `Donc $AC = ${k === 3 ? a : b}$ cm.`, c: `AC = ${k === 3 ? a : b}` },
          { t: `Le périmètre est $${k === 3 ? `${a} + ${b}` : `${a} + ${b} + ${b}`} = ${faux}$ cm.`, c: `AB+BC+AC = ${faux}` }],
        pourquoi: ['Isocèle en $A$ : les deux côtés égaux sont ceux qui **partent de $A$**, donc $AB = AC$.', `$AC = AB$, et $AB = ${a}$ cm. La longueur $${b}$ cm est celle de la base $[BC]$.`, 'Un triangle a **trois** côtés : il manque une longueur dans l\'addition.'][k - 1],
        correction: `$AC = AB = ${a}$ cm, et le périmètre est $${a} + ${a} + ${b} = ${2 * a + b}$ cm.`,
        demande: 'Quel est le périmètre du triangle, en centimètres ?', reponse: 2 * a + b, cible: 'AB+BC+AC',
        indice: 'Dessine le triangle et code les côtés égaux.', indice2: 'Le sommet principal est le point commun aux deux côtés de même longueur. Écris les trois longueurs sur ton dessin.'
      };
    },

    erreur_6G5() {
      // La ligne fausse change de place : son rang ne se devine pas
      const k = rnd(1, 3), a = rnd(3, 12), e = rnd(2, 9), m = k === 1 ? pick([6, 8]) : 12, F = k === 2 ? 12 + a : m * a, T = k === 3 ? F - e : F + e;
      return {
        type: 'relations', sujet: 'arêtes d\'un cube', intro: `${nom()} construit en fil de fer un cube d'arête $${a}$ cm. Pour les attaches, il faut $${e}$ cm de fil en plus. On cherche la longueur totale de fil nécessaire.`, fausse: k,
        lignes: [{ t: `Un cube a $${m}$ arêtes.`, c: `${m} = 12` }, { t: `Pour les arêtes, il faut $${m} ${k === 2 ? '+' : '\\times'} ${a} = ${F}$ cm de fil.`, c: `${F} = ${12 * a}` }, { t: `Avec les attaches, il faut $${F} ${k === 3 ? '-' : '+'} ${e} = ${T}$ cm de fil.`, c: `${T} = ${12 * a + e}` }],
        pourquoi: [`$${m}$, c'est le nombre de ${m === 6 ? 'faces' : 'sommets'}. Un cube a $12$ arêtes : $4$ en haut, $4$ en bas et $4$ verticales.`, `Il y a $12$ arêtes de $${a}$ cm chacune : on multiplie, on n'additionne pas.`, 'Le fil des attaches s\'ajoute à celui des arêtes : il en faut plus, pas moins.'][k - 1],
        correction: `$12 \\times ${a} = ${12 * a}$ cm pour les arêtes, puis $${12 * a} + ${e} = ${12 * a + e}$ cm de fil en tout.`,
        demande: 'Quelle longueur totale de fil faut-il, en centimètres ?', reponse: 12 * a + e, cible: `12*${a}+${e}`,
        indice: 'Combien un cube a-t-il de faces, d\'arêtes et de sommets ?', indice2: 'Compte les arêtes du dessus, celles du dessous, puis celles qui les relient. Vérifie ensuite chaque opération.'
      };
    },

    erreur_6D1() {
      const fausse = rnd(1, 3); let f, g, ef, eg, w;
      do { // résultat faux, résultat juste et nombres intermédiaires tous différents
        f = rnd(10, 15); g = rnd(10, 15, [f]); ef = rnd(3, 6); eg = rnd(2, 7);
        w = fausse === 1 ? f + g - ef - eg - eg : fausse === 2 ? ef : f - eg;
      } while (new Set([w, g - eg, f - ef, f + g - ef - eg, eg, g]).size < 6);
      const N = f + g, ext = ef + eg, g1 = fausse === 1 ? N - ext : g, e1 = fausse === 2 ? g - ef : eg;
      return {
        type: 'relations', sujet: 'tableau à double entrée', intro: `Une classe compte $${N}$ élèves, dont $${f}$ filles. Parmi eux, $${ext}$ élèves sont externes, dont $${ef}$ filles. ${nom()} cherche combien de garçons ne sont pas externes.`, fausse,
        lignes: [
          { t: fausse === 1 ? `Il y a $${N} - ${ext} = ${g1}$ garçons.` : `Il y a $${N} - ${f} = ${g}$ garçons.`, c: `${g1} = ${g}` },
          { t: fausse === 2 ? `Il y a $${g} - ${ef} = ${e1}$ garçons externes.` : `Il y a $${ext} - ${ef} = ${eg}$ garçons externes.`, c: `${e1} = ${eg}` },
          { t: `Il reste $${fausse === 3 ? f : g1} - ${e1} = ${w}$ garçons non externes.`, c: `${w} = ${g - eg}` }],
        pourquoi: [`$${ext}$ est le nombre d'élèves **externes**. Pour trouver les garçons, on retire les filles : $${N} - ${f} = ${g}$.`, `$${ef}$ est le nombre de filles **externes**. Il faut le retirer du nombre d'externes : $${ext} - ${ef} = ${eg}$.`, `$${f}$ est le nombre de **filles**. Il faut partir du nombre de garçons, $${g}$.`][fausse - 1],
        correction: `Il y a $${g}$ garçons, dont $${eg}$ externes : $${g} - ${eg} = ${g - eg}$ garçons ne sont pas externes.`,
        demande: 'Combien de garçons ne sont pas externes ?', reponse: g - eg, cible: String(g - eg),
        indice: 'Range les nombres dans un tableau : filles, garçons, externes, non externes, totaux.', indice2: 'Pour chaque nombre utilisé, dis ce qu\'il compte.'
      };
    },

    erreur_6D2() {
      const r = rnd(2, 5), b = rnd(3, 8, [r]), cas = rnd(1, 3);
      const indice = 'Vérifie chaque ligne avec le contenu du sac : toutes les issues, puis les issues favorables.', indice2 = 'En bas de la fraction : toutes les issues. En haut : toutes les issues favorables.';
      if (cas === 1) { // une couleur oubliée dans le total
        const v = rnd(2, 6, [r, b]), n = r + b + v;
        return {
          type: 'relations', sujet: 'probabilité', intro: `Un sac contient $${r}$ boules rouges, $${b}$ boules bleues et $${v}$ boules vertes, indiscernables au toucher. On tire une boule au hasard. ${nom()} cherche la probabilité d'obtenir une rouge.`, fausse: 1,
          lignes: [{ t: `Il y a $${r} + ${b} = ${r + b}$ boules en tout.`, c: `${r + b} = ${n}` }, { t: `$${r}$ boules sont rouges.`, c: `${r} = ${r}` }, { t: `La probabilité d'obtenir une rouge est $${fr(r, r + b)}$.`, c: `${r}/${r + b} = ${r}/${n}` }],
          pourquoi: `Les $${v}$ boules vertes peuvent être tirées, elles aussi : il y a $${r} + ${b} + ${v} = ${n}$ boules.`,
          correction: `La probabilité est $${fr(r, n)}$.`,
          demande: 'Quelle est la probabilité d\'obtenir une boule rouge ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*', reponse: qa(r, n), cible: `${r}/${n}`, indice, indice2
        };
      }
      if (cas === 2) { // un numéro oublié dans la liste des issues favorables
        const m = rnd(2, 4), n = rnd(3 * m, 5 * m), k = Math.floor(n / m), M = Array.from({ length: k }, (_, i) => m * (i + 1)), vus = Math.random() < 0.5 ? M.slice(1) : M.slice(0, -1);
        return {
          type: 'relations', sujet: 'probabilité', intro: `Un sac contient $${n}$ jetons numérotés de $1$ à $${n}$, indiscernables au toucher. On tire un jeton au hasard. ${nom()} cherche la probabilité d'obtenir un multiple de $${m}$.`, fausse: 2,
          lignes: [{ t: `Il y a $${n}$ jetons en tout.`, c: `${n} = ${n}` }, { t: `Les multiples de $${m}$ sont ${vus.map(x => `$${x}$`).join(', ')} : il y en a $${k - 1}$.`, c: `${k - 1} = ${k}` }, { t: `La probabilité est $${fr(k - 1, n)}$.`, c: `${k - 1}/${n} = ${k}/${n}` }],
          pourquoi: `Il manque un numéro dans la liste : les multiples de $${m}$ sont ${M.map(x => `$${x}$`).join(', ')}. Il y en a $${k}$.`,
          correction: `La probabilité est $${fr(k, n)}$.`,
          demande: `Quelle est la probabilité d'obtenir un multiple de $${m}$ ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*`, reponse: qa(k, n), cible: `${k}/${n}`, indice, indice2
        };
      }
      return {
        type: 'relations', sujet: 'probabilité', intro: `Un sac contient $${r}$ boules rouges et $${b}$ boules bleues, indiscernables au toucher. On tire une boule au hasard. ${nom()} cherche la probabilité d'obtenir une rouge.`, fausse: 3,
        lignes: [{ t: `Il y a $${r}$ boules rouges.`, c: `${r} = ${r}` }, { t: `Il y a $${b}$ boules bleues.`, c: `${b} = ${b}` }, { t: `La probabilité d'obtenir une rouge est $${fr(r, b)}$.`, c: `${r}/${b} = ${r}/${r + b}` }],
        pourquoi: `On compare les rouges à **toutes** les boules, et non aux seules bleues : il y a $${r} + ${b} = ${r + b}$ boules.`,
        correction: `La probabilité est $${fr(r, r + b)}$.`,
        demande: 'Quelle est la probabilité d\'obtenir une boule rouge ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*', reponse: qa(r, r + b), cible: `${r}/${r + b}`,
        indice, indice2
      };
    },

    erreur_6A1() {
      // La ligne fausse change : 1, l'ordre des instructions ; 2 ou 3, une instruction appliquée au mauvais nombre
      let n, a, m, b;
      do { n = rnd(3, 12); a = rnd(2, 9); m = rnd(2, 6); b = rnd(2, 9); } while (n * m === n + a || n + a <= b || n === a || n * m <= b || a === m || a === b);
      const cas = rnd(1, 3), u = cas === 1 ? n * m : n + a, v = cas === 1 ? u + a : (cas === 2 ? n : u) * m, w = (cas === 3 ? u : v) - b, juste = (n + a) * m;
      return {
        type: 'relations', sujet: 'suivre un programme', intro: `Programme : choisir un nombre ; ajouter $${a}$ ; multiplier le résultat par $${m}$ ; retirer $${b}$. ${nom()} choisit $${n}$.`, fausse: cas,
        lignes: [
          { t: cas === 1 ? `Premier calcul : $${n} \\times ${m} = ${u}$.` : `Premier calcul : $${n} + ${a} = ${u}$.`, c: `${u} = ${n}+${a}` },
          { t: cas === 1 ? `Deuxième calcul : $${u} + ${a} = ${v}$.` : `Deuxième calcul : $${cas === 2 ? n : u} \\times ${m} = ${v}$.`, c: `${v} = ${juste}` },
          { t: `Troisième calcul : $${cas === 3 ? u : v} - ${b} = ${w}$. Le programme donne $${w}$.`, c: `${w} = ${juste - b}` }
        ],
        pourquoi: [`La première instruction est « ajouter $${a}$ ». On exécute les instructions dans l'ordre où elles sont écrites.`, `Le programme demande de multiplier **le résultat**, c'est-à-dire $${n + a}$, et non le nombre de départ.`, `On retire $${b}$ au dernier nombre obtenu, c'est-à-dire $${juste}$, et non au résultat du premier calcul.`][cas - 1],
        correction: `$${n} + ${a} = ${n + a}$, puis $${n + a} \\times ${m} = ${juste}$, puis $${juste} - ${b} = ${juste - b}$.`,
        demande: 'Quel nombre le programme donne-t-il ?', reponse: juste - b, cible: `(${n}+${a})*${m}-${b}`,
        indice: 'Exécute le programme pas à pas, en notant chaque résultat.', indice2: 'Les instructions s\'exécutent dans l\'ordre, et chacune s\'applique au dernier nombre obtenu.'
      };
    },

    // ===================================================================== 5e
    erreur_5N1() {
      const a = rnd(3, 12), b = rnd(2, 9), c = rnd(3, 9);
      // variantes où la ligne fausse n'est pas la même : 3 pour les priorités, 2 pour l'ordre de lecture
      if (Math.random() < 0.5) {
        const d = rnd(2, 9);
        if (Math.random() < 0.5) {
          return {
            type: 'calcul', sujet: 'priorités opératoires', intro: calculDe(), fausse: 3,
            lignes: [`$${a} + ${b} \\times (${c} + ${d})$`, `$= ${a} + ${b} \\times ${c + d}$`, `$= ${a + b} \\times ${c + d}$`, `$= ${(a + b) * (c + d)}$`],
            pourquoi: 'La parenthèse est bien calculée. Ensuite, la multiplication est prioritaire : on ne peut pas commencer par l\'addition.',
            correction: `$${a} + ${b} \\times ${c + d} = ${a} + ${b * (c + d)} = ${a + b * (c + d)}$.`,
            demande: NOMBRE, reponse: a + b * (c + d),
            indice: 'Refais le calcul, une opération à la fois. Laquelle vient après la parenthèse ?', indice2: 'Après la parenthèse, il reste une addition et une multiplication : laquelle est prioritaire ?'
          };
        }
        const t = a + b + c + d + rnd(2, 12);
        return {
          type: 'calcul', sujet: 'calculer de gauche à droite', intro: calculDe(), fausse: 2,
          lignes: [`$${t} - ${b} + ${c} - ${d}$`, `$= ${t} - ${b + c} - ${d}$`, `$= ${t - b - c} - ${d}$`, `$= ${t - b - c - d}$`],
          pourquoi: `Entre additions et soustractions, on calcule de gauche à droite : ici on enlève $${b}$, puis on **ajoute** $${c}$.`,
          correction: `$${t} - ${b} + ${c} - ${d} = ${t - b} + ${c} - ${d} = ${t - b + c} - ${d} = ${t - b + c - d}$.`,
          demande: NOMBRE, reponse: t - b + c - d,
          indice: 'Pour chaque nombre, regarde le signe écrit devant lui : est-il ajouté ou enlevé ?', indice2: 'Sans parenthèses, additions et soustractions se font dans l\'ordre de lecture.'
        };
      }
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
      const cas = rnd(1, 5);
      if (cas <= 3) { // la ligne fausse change d'un tirage à l'autre ; les deux derniers cas sont plus bas
        const p = rnd(7, 15), t = rnd(2, 5), u = [3, 4, 5, 6, 7, 8, 9].filter((x) => x !== p - t)[rnd(0, 5)], k = p - t;
        const contraires = `Les signes de $-${p}$ et de $+${t}$ sont contraires : on soustrait les distances à zéro, $-${p} + ${t} = -${k}$.`;
        const base = { type: 'calcul', intro: calculDe(), demande: NOMBRE };
        if (cas === 1) {
          return Object.assign(base, {
            sujet: 'additionner des relatifs', fausse: 2, lignes: [`$-${p} + ${t} - ${u}$`, `$= -${p + t} - ${u}$`, `$= -${p + t + u}$`],
            pourquoi: contraires, correction: `$-${k} - ${u} = -${k + u}$.`, reponse: -k - u,
            indice: 'Place chaque étape sur une droite graduée.', indice2: 'Partir d\'un nombre négatif et avancer vers la droite : s\'éloigne-t-on de zéro ?'
          });
        }
        if (cas === 2) {
          return Object.assign(base, {
            sujet: 'additionner des relatifs', fausse: 4, lignes: [`$-${p} + ${t} + (-${u})$`, `$= -${p} + ${t} - ${u}$`, `$= -${k} - ${u}$`, `$= ${u - k}$`],
            pourquoi: `On part de $-${k}$ et on recule encore de $${u}$ : on s'éloigne de zéro, $-${k} - ${u} = -${k + u}$.`, correction: `$-${k} - ${u} = -${k + u}$.`, reponse: -k - u,
            indice: 'Place chaque étape sur une droite graduée.', indice2: 'Quand on enlève un nombre positif, dans quel sens va-t-on ?'
          });
        }
        return Object.assign(base, {
          sujet: 'soustraire un relatif', fausse: 3, lignes: [`$-${p} + ${t} - (-${u})$`, `$= -${k} - (-${u})$`, `$= -${k} - ${u}$`, `$= -${k + u}$`],
          pourquoi: `Soustraire $-${u}$, c'est ajouter son opposé : $- (-${u}) = + ${u}$.`, correction: `$-${k} + ${u} = ${u - k}$.`, reponse: u - k,
          indice: 'Que devient une soustraction quand on la remplace par une addition ?', indice2: 'Soustraire un nombre revient à ajouter son opposé.'
        });
      }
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
      const a = rnd(2, 9), b = rnd(3, 9), cas = Math.random();
      if (cas < 0.2) {
        const m = rnd(2, 5), c = rnd(2, 9);
        return {
          type: 'calcul', sujet: 'carré et priorité', intro: calculDe(), fausse: 3,
          lignes: [`$${m} \\times ${b}^2 + ${c}$`, `$= ${m} \\times ${b * b} + ${c}$`, `$= ${m} \\times ${b * b + c}$`, `$= ${m * (b * b + c)}$`],
          pourquoi: `Le carré est juste. Ensuite, la multiplication passe avant l'addition : on calcule d'abord $${m} \\times ${b * b}$.`,
          correction: `$${m * b * b} + ${c} = ${m * b * b + c}$.`,
          demande: NOMBRE, reponse: m * b * b + c,
          indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne 1.', indice2: 'Après les carrés, quelle opération est prioritaire ?'
        };
      }
      if (cas < 0.4) {
        const c = rnd(3, 6);
        return {
          type: 'calcul', sujet: 'carré d\'un nombre', intro: calculDe(), fausse: 3,
          lignes: [`$${a} + ${c}^2$`, `$= ${a} + ${c} \\times ${c}$`, `$= ${a} + ${2 * c}$`, `$= ${a + 2 * c}$`],
          pourquoi: `$${c} \\times ${c} = ${c * c}$, et non $${2 * c}$, qui est le double de $${c}$.`,
          correction: `$${a} + ${c * c} = ${a + c * c}$.`,
          demande: NOMBRE, reponse: a + c * c,
          indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne 1.', indice2: 'Un carré n\'est pas un double.'
        };
      }
      if (cas < 0.6) {
        const c = rnd(2, 6);
        if (cas < 0.5) {
          const s = b + c;
          return {
            type: 'calcul', sujet: 'carré d\'une somme', intro: calculDe(), fausse: 3,
            lignes: [`$(${b} + ${c})^2$`, `$= ${s}^2$`, `$= ${2 * s}$`],
            pourquoi: `La parenthèse est bien calculée. Mais $${s}^2$ signifie $${s} \\times ${s}$, et non $${s} \\times 2$.`,
            correction: `$${s} \\times ${s} = ${s * s}$.`,
            demande: NOMBRE, reponse: s * s,
            indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne 1.', indice2: 'Un carré n\'est pas un double.'
          };
        }
        return {
          type: 'calcul', sujet: 'carré d\'une somme', intro: calculDe(), fausse: 2,
          lignes: [`$(${b} + ${c})^2$`, `$= ${b}^2 + ${c}^2$`, `$= ${b * b} + ${c * c}$`, `$= ${b * b + c * c}$`],
          pourquoi: 'Ce qui est entre parenthèses se calcule en premier : le carré porte sur toute la somme.',
          correction: `$${b + c}^2 = ${(b + c) ** 2}$.`,
          demande: NOMBRE, reponse: (b + c) ** 2,
          indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne 1.', indice2: 'Que calcule-t-on en premier quand il y a des parenthèses ?'
        };
      }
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
      const juste = `${a + c}x+${a * b}`, cas = rnd(1, 6), d = rnd(2, 9);
      if (cas <= 4) { // autres erreurs : la ligne fausse est la 2 ou la 3 ; les deux derniers cas sont plus bas
        const base = { type: 'calcul', intro: calculDe(), demande: 'Quelle est l\'expression juste, développée et réduite ?', plus: { answerType: 'developpement', placeholder: 'Par exemple 5x + 8' } };
        if (cas <= 2) return Object.assign(base, {
          sujet: 'distributivité', fausse: 3, reponse: `${a + c}x+${a * b + c * d}`,
          lignes: [`$${a}(x + ${b}) + ${c}(x + ${d})$`, `$= ${a}x + ${a * b} + ${c}(x + ${d})$`, `$= ${a}x + ${a * b} + ${c}x + ${d}$`, `$= ${a + c}x + ${a * b + d}$`],
          pourquoi: `$${c}$ multiplie **toute** la deuxième parenthèse : $x$ et aussi $${d}$.`,
          correction: `$${a}x + ${a * b} + ${c}x + ${c * d} = ${a + c}x + ${a * b + c * d}$.`,
          indice: 'Teste les lignes avec $x = 1$ : donnent-elles le même nombre ?', indice2: '$k(a + b) = k \\times a + k \\times b$.'
        });
        const tot = { indice: 'Teste les lignes avec $x = 0$, puis avec $x = 1$.', indice2: 'On ne regroupe que des termes qui contiennent la même lettre, ou des nombres seuls.', sujet: 'réduire une expression' };
        if (cas === 3) return Object.assign(base, tot, {
          fausse: 2, reponse: `${a + c}x+${b}`,
          lignes: [`$${a}x + ${b} + ${c}x$`, `$= ${a + b}x + ${c}x$`, `$= ${a + b + c}x$`],
          pourquoi: `$${a}x$ et $${b}$ ne sont pas de même nature : on ne peut pas les regrouper.`, correction: `$${a}x + ${c}x + ${b} = ${a + c}x + ${b}$.`
        });
        return Object.assign(base, tot, {
          fausse: 3, reponse: juste,
          lignes: [`$${a}(x + ${b}) + ${c}x$`, `$= ${a}x + ${a * b} + ${c}x$`, `$= ${a}x + ${a * b + c}x$`, `$= ${a + a * b + c}x$`],
          pourquoi: `$${a * b}$ et $${c}x$ ne sont pas de même nature : on ne peut pas les regrouper.`, correction: `$${a}x + ${c}x + ${a * b} = ${a + c}x + ${a * b}$.`
        });
      }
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
      // La ligne fausse change de place : son rang ne se devine pas
      const k = rnd(1, 3), a = rnd(2, 9), b = k === 1 ? a + rnd(1, 6) : rnd(2, 9, [a]), g = Math.max(a, b), p = Math.min(a, b);
      const zero = [{ t: `La distance de $A$ à zéro est $${k === 1 ? -a : a}$.`, c: `OA = ${k === 1 ? -a : a}` }, { t: `La distance de $B$ à zéro est $${b}$.`, c: `OB = ${b}` }];
      return {
        type: 'relations', sujet: 'distance sur une droite graduée', intro: `Sur une droite graduée, $A$ a pour abscisse $-${a}$ et $B$ a pour abscisse $${b}$. ${nom()} calcule la distance $AB$.`, fausse: k, v: { AB: a + b, OA: a, OB: b },
        lignes: k === 2 ? [`$AB = ${b} - (-${a})$`, `$AB = ${g} - ${p}$`, `$AB = ${g - p}$`] : zero.concat({ t: k === 1 ? `Donc $AB = -${a} + ${b} = ${b - a}$.` : `Donc $AB = ${g} - ${p} = ${g - p}$.`, c: `AB = ${k === 1 ? b - a : g - p}` }),
        pourquoi: ['Une distance n\'est jamais négative : elle dit de combien d\'unités $A$ est éloigné de zéro.', `Soustraire $-${a}$ revient à ajouter $${a}$. Et zéro est entre $A$ et $B$ : les deux distances à zéro s'ajoutent.`, 'Zéro est entre $A$ et $B$ : les deux distances à zéro s\'ajoutent.'][k - 1],
        correction: `$AB = ${b} + ${a} = ${a + b}$.`,
        demande: 'Quelle est la distance $AB$ ?', reponse: a + b, cible: 'AB',
        indice: 'Trace la droite graduée et compte les unités de $A$ à $B$.', indice2: 'De quel côté de zéro se trouve chaque point ?'
      };
    },

    erreur_5G2() {
      // Donnée : OA ou AA'. La ligne sur A'B' change de place : le rang de la ligne fausse n'est pas toujours le même
      const OA = rnd(2, 9), AB = rnd(3, 12, [OA, 2 * OA]), D = 2 * OA, entier = Math.random() < 0.5, debut = Math.random() < 0.5;
      const lignes = entier
        ? [{ t: `$O$ est le milieu de $[AA']$ : $OA = ${D}$ cm.`, c: `OA = ${D}` }, { t: `$A$ et $A'$ sont à la même distance de $O$ : $OA' = ${D}$ cm.`, c: `OA' = ${D}` }]
        : [{ t: `$O$ est le milieu de $[AA']$ : $OA' = ${OA}$ cm.`, c: `OA' = ${OA}` }, { t: `Donc $AA' = ${OA}$ cm.`, c: `AA' = ${OA}` }];
      lignes.splice(debut ? 0 : entier ? 1 : 2, 0, { t: `La symétrie conserve les longueurs : $A'B' = ${AB}$ cm.`, c: `A'B' = ${AB}` });
      return Object.assign({
        type: 'relations', sujet: 'symétrie centrale', lignes, v: { "A'B'": AB, "OA'": OA, "AA'": D, OA, AB },
        intro: `$A'$ et $B'$ sont les symétriques de $A$ et $B$ par rapport au point $O$. On sait que $${entier ? `AA' = ${D}` : `OA = ${OA}`}$ cm et $AB = ${AB}$ cm. Voici le travail ${de(nom())}.`,
        indice: 'Fais une figure : où est $O$ par rapport à $A$ et $A\'$ ?', indice2: 'Le milieu partage un segment en deux longueurs égales.'
      }, entier ? {
        fausse: debut ? 2 : 1, demande: 'Combien mesure $OA\'$, en centimètres ?', reponse: OA, cible: "OA'",
        pourquoi: '$AA\'$ est la longueur du segment entier. Le point $O$ est au milieu : $OA$ est la **moitié** de $AA\'$.',
        correction: `$OA = ${D} \\div 2 = ${OA}$ cm, donc $OA' = ${OA}$ cm.`
      } : {
        fausse: debut ? 3 : 2, demande: 'Combien mesure $AA\'$, en centimètres ?', reponse: D, cible: "AA'",
        pourquoi: '$AA\'$ est la longueur du segment entier, qui contient **deux** fois $OA$.',
        correction: `$AA' = 2 \\times ${OA} = ${D}$ cm.`
      });
    },

    erreur_5G3() {
      const a = rnd(35, 80), autre = pick(['alternes-internes', 'correspondants']), cas = pick([1, 2, 3]);
      const autres = (lignes, fausse, pourquoi) => ({
        type: 'relations', sujet: 'angles et parallèles', intro: `Deux droites parallèles sont coupées par une sécante. $x$ et un angle de $${a}^\\circ$ sont ${autre} ; $x$ et $y$ sont côte à côte et forment un angle plat. ${nom()} cherche $y$.`, fausse, v: { x: a, y: 180 - a },
        lignes, pourquoi, correction: `$x = ${a}^\\circ$, puis $y = 180 - ${a} = ${180 - a}^\\circ$.`, demande: 'Combien mesure $y$, en degrés ?', reponse: 180 - a, cible: 'y',
        indice: 'Vérifie chaque ligne séparément : la propriété citée, puis le calcul.', indice2: 'Que sait-on de ces deux angles entre des parallèles ? Combien mesure un angle plat ?'
      });
      const egal = (m) => ({ t: `Les droites sont parallèles et les angles sont ${autre}, donc $x = ${m}^\\circ$.`, c: `x = ${m}` }), plat = { t: '$x$ et $y$ forment un angle plat, donc $x + y = 180^\\circ$.', c: 'x + y = 180' };
      if (cas === 1) return autres([egal(180 - a), plat, `$y = ${a}^\\circ$`], 1, `Entre des droites parallèles, deux angles ${autre} ont la **même** mesure : $x = ${a}^\\circ$.`);
      if (cas === 3) return autres([egal(a), plat, `$y = ${180 - a + pick([-10, 10])}^\\circ$`], 3, `La soustraction est fausse : $180 - ${a} = ${180 - a}$.`);
      return {
        type: 'relations', sujet: 'angles et parallèles', intro: `Deux droites parallèles sont coupées par une sécante. $x$ et un angle de $${a}^\\circ$ sont ${autre} ; $x$ et $y$ sont côte à côte et forment un angle plat. ${nom()} cherche $y$.`, fausse: 2, v: { x: a, y: 180 - a },
        lignes: [{ t: `Les droites sont parallèles et les angles sont ${autre}, donc $x = ${a}^\\circ$.`, c: `x = ${a}` }, { t: '$x$ et $y$ forment un angle plat, donc $x + y = 90^\\circ$.', c: 'x + y = 90' }, `$y = ${90 - a}^\\circ$`],
        pourquoi: 'Un angle plat mesure $180^\\circ$ : $x + y = 180^\\circ$.',
        correction: `$y = 180 - ${a} = ${180 - a}^\\circ$.`,
        demande: 'Combien mesure $y$, en degrés ?', reponse: 180 - a, cible: 'y',
        indice: 'Vérifie chaque ligne séparément : la propriété citée, puis le calcul.', indice2: 'Que sait-on de ces deux angles entre des parallèles ? Combien mesure un angle plat ?'
      };
    },

    erreur_5G4() {
      const A = 2 * rnd(10, 40, [30]), B = (180 - A) / 2;
      const v = { A, B, C: B }, sorte = rnd(1, 3);
      if (sorte === 2) {
        return {
          type: 'relations', sujet: 'angles d\'un triangle isocèle', intro: `Le triangle $ABC$ est isocèle en $A$ et $\\widehat{A} = ${A}^\\circ$. ${nom()} cherche $\\widehat{C}$.`, fausse: 2, v,
          lignes: [`$\\widehat{B} = \\widehat{C}$`, `$\\widehat{B} + \\widehat{C} = 90^\\circ - ${A}^\\circ = ${90 - A}^\\circ$`, `$\\widehat{C} = ${(90 - A) / 2}^\\circ$`],
          pourquoi: 'La somme des trois angles d\'un triangle est $180^\\circ$, et non $90^\\circ$.',
          correction: `$\\widehat{B} + \\widehat{C} = 180 - ${A} = ${180 - A}^\\circ$, donc $\\widehat{C} = ${180 - A} \\div 2 = ${B}^\\circ$.`,
          demande: 'Combien mesure $\\widehat{C}$, en degrés ?', reponse: B, cible: 'C',
          indice: 'Quelle est la somme des trois angles d\'un triangle ?', indice2: 'Les angles en $B$ et en $C$ se partagent ce qui reste.'
        };
      }
      if (sorte === 1) {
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
      const a = rnd(3, 9), b = rnd(3, 9, [a]); const cas = rnd(1, 3);
      // cas 1 et 2 : diagonales crues de même longueur (première ou deuxième ligne) ; cas 3 : BD doublée au lieu d'être partagée
      const moitie = { t: `$O$ est le milieu de $[AC]$, donc $OA = ${a}$ cm.`, c: `OA = ${a}` }, egales = { t: 'Les diagonales d\'un parallélogramme ont la même longueur, donc $OB = OA$.', c: 'OB = OA' };
      return {
        type: 'relations', sujet: 'diagonales d\'un parallélogramme', intro: `$ABCD$ est un parallélogramme de centre $O$, avec $AC = ${2 * a}$ cm et $BD = ${2 * b}$ cm. ${nom()} cherche $OB$.`, fausse: cas, v: { OA: a, OC: a, OB: b, OD: b, AC: 2 * a, BD: 2 * b },
        lignes: cas === 1 ? [egales, moitie, `$OB = ${a}$`] : cas === 2 ? [moitie, egales, `$OB = ${a}$`] : [moitie, { t: '$O$ est aussi le milieu de $[BD]$, donc $BD = 2 \\times OB$.', c: 'BD = 2 \\times OB' }, `$OB = 2 \\times ${2 * b} = ${4 * b}$`],
        pourquoi: cas === 3 ? 'La diagonale $[BD]$ est le double de $[OB]$ : pour trouver $OB$, on partage $BD$ en deux.' : 'Les diagonales d\'un parallélogramme se coupent en leur milieu, mais elles n\'ont la même longueur que si c\'est un rectangle.',
        correction: `$O$ est aussi le milieu de $[BD]$ : $OB = ${2 * b} \\div 2 = ${b}$ cm.`,
        demande: 'Combien mesure $OB$, en centimètres ?', reponse: b, cible: 'OB',
        indice: 'Fais un croquis, place $O$, puis vérifie chaque ligne avec les longueurs données.', indice2: cas === 3 ? 'Le segment $[OB]$ est-il plus long ou plus court que la diagonale $[BD]$ ?' : 'Quelle propriété des diagonales est vraie pour tous les parallélogrammes ?'
      };
    },

    erreur_5G7() {
      const b = rnd(5, 12), h = rnd(2, 6), c = h + rnd(1, 3, [b - h]), S = b * h, k = rnd(1, 3);
      if (Math.random() < 0.5) {
        const H = k === 1 ? c : h, X = k === 1 ? b * c : k === 2 ? S / 2 : S + b;
        return {
          type: 'relations', sujet: 'aire d\'un parallélogramme', intro: `Un parallélogramme a un côté de $${b}$ cm, un autre de $${c}$ cm, et la hauteur relative au côté de $${b}$ cm mesure $${h}$ cm. ${nom()} calcule son aire.`, fausse: k,
          lignes: [{ t: `Je choisis la base : $${b}$ cm. La hauteur correspondante mesure $${H}$ cm.`, c: `${H} = ${h}` },
            { t: k === 2 ? `L'aire se calcule ainsi : $\\mathcal{A} = \\dfrac{${b} \\times ${H}}{2}$.` : `L'aire se calcule ainsi : $\\mathcal{A} = ${b} \\times ${H}$.`, c: k === 2 ? `${b}*${H}/2 = ${S}` : `${b}*${H} = ${S}` },
            { t: `$\\mathcal{A} = ${dec(X)}$ cm²`, c: `${X} = ${S}` }],
          pourquoi: ['Le côté oblique n\'est pas une hauteur : la hauteur est **perpendiculaire** à la base.', 'La division par $2$ est pour un triangle. Un parallélogramme se transforme en **rectangle** : on multiplie la base par la hauteur.', `Le calcul est bien choisi, mais mal effectué : $${b} \\times ${h} = ${S}$.`][k - 1],
          correction: `$\\mathcal{A} = ${b} \\times ${h} = ${S}$ cm².`,
          demande: 'Quelle est l\'aire, en cm² ?', reponse: S, cible: `${b}*${h}`,
          indice: 'Vérifie chaque ligne séparément : le choix de la hauteur, la formule, puis le calcul.', indice2: 'La hauteur est perpendiculaire à la base. Découpe et recolle un triangle : quel rectangle obtiens-tu ?'
        };
      }
      const X = k === 1 ? 2 * (b + h) : S, Y = k === 2 ? X / 10 : k === 3 ? X * 100 : X / 100;
      if (X === S && k === 1) return this.erreur_5G7();
      return {
        type: 'relations', sujet: 'convertir une aire', intro: `Un rectangle mesure $${b}$ cm sur $${h}$ cm. ${nom()} donne son aire en dm².`, fausse: k,
        lignes: [k === 1 ? { t: `$2 \\times (${b} + ${h}) = ${X}$ : l'aire est $${X}$ cm².`, c: `${X} = ${S}` } : { t: `$${b} \\times ${h} = ${S}$ : l'aire est $${S}$ cm².`, c: `${b}*${h} = ${S}` },
          { t: `$1$ dm $= 10$ cm, donc $1$ dm² $= ${k === 2 ? 10 : 100}$ cm².`, c: `${k === 2 ? 10 : 100} = 100` },
          { t: `Donc $${X}$ cm² $= ${Y < 1000 ? dec(Y) : String(Y).replace(/(\d{3})$/, '\\,$1')}$ dm².`, c: `${Y} = ${S / 100}` }],
        pourquoi: ['C\'est le **périmètre** du rectangle. Son aire est le produit de ses deux dimensions.', 'Un carré de $1$ dm de côté contient $10 \\times 10 = 100$ carrés de $1$ cm de côté : $1$ dm² $= 100$ cm².', 'Le dm² est plus grand que le cm² : il en faut moins. On **divise** par $100$.'][k - 1],
        correction: `$${b} \\times ${h} = ${S}$, et $${S}$ cm² $= ${dec(S / 100)}$ dm².`,
        demande: 'Quelle est l\'aire, en dm² ?', reponse: txt(S / 100), cible: `${S}/100`,
        indice: 'Vérifie chaque ligne séparément : le calcul de l\'aire, le lien entre les unités, puis la conversion.', indice2: 'Dessine un carré de $1$ dm de côté et quadrille-le en centimètres. Faut-il plus de dm² ou moins de dm² que de cm² ?'
      };
    },

    erreur_5G6() {
      const r = rnd(3, 6), h = rnd(4, 12), d = 2 * r;
      const cas = rnd(1, 3); // 1 : diamètre pris pour le rayon ; 2 : carré pris pour un double ; 3 : base comptée deux fois
      return {
        type: 'relations', sujet: 'volume d\'un cylindre', intro: `Un cylindre a pour hauteur $${h}$ cm et pour base un disque de diamètre $${d}$ cm. ${nom()} calcule son volume.`, fausse: cas, v: { r, B: Math.PI * r * r, V: Math.PI * r * r * h },
        lignes: cas === 3 ? [`$r = ${d} \\div 2 = ${r}$`, { t: `L'aire de la base est $B = \\pi \\times ${r}^2 = ${r * r}\\pi$.`, c: `B = ${r * r}\\pi` }, { t: `Il y a deux bases, donc $V = 2 \\times ${r * r}\\pi \\times ${h} = ${2 * r * r * h}\\pi$ cm³`, c: `V = ${2 * r * r * h}\\pi` }] : cas === 2
          ? [`$r = ${d} \\div 2 = ${r}$`, { t: `L'aire de la base est $B = \\pi \\times ${r}^2 = ${2 * r}\\pi$.`, c: `B = ${2 * r}\\pi` }, { t: `$V = ${2 * r}\\pi \\times ${h} = ${2 * r * h}\\pi$ cm³`, c: `V = ${2 * r * h}\\pi` }]
          : [{ t: `Le disque de base a pour rayon $r = ${d}$.`, c: `r = ${d}` }, { t: `L'aire de la base est $B = \\pi \\times ${d}^2 = ${d * d}\\pi$.`, c: `B = ${d * d}\\pi` }, { t: `$V = ${d * d}\\pi \\times ${h} = ${d * d * h}\\pi$ cm³`, c: `V = ${d * d * h}\\pi` }],
        pourquoi: cas === 3 ? 'Le volume est l\'aire d\'**une** base multipliée par la hauteur : on empile des couches identiques.' : cas === 2 ? `$${r}^2 = ${r} \\times ${r} = ${r * r}$, et non $${r} \\times 2$.` : `L'énoncé donne le diamètre. Le **rayon** en est la moitié : $${d} \\div 2 = ${r}$ cm.`,
        correction: `$B = \\pi \\times ${r}^2 = ${r * r}\\pi$ cm² et $V = ${r * r}\\pi \\times ${h} = ${r * r * h}\\pi$ cm³.`,
        demande: 'Le volume exact s\'écrit $k\\pi$ cm³. Combien vaut $k$ ?', reponse: r * r * h, cible: `${r}*${r}*${h}`,
        indice: 'Refais le calcul sans regarder ce travail : le rayon, puis l\'aire de la base, puis le volume.', indice2: 'L\'aire d\'un disque est $\\pi \\times r \\times r$. Le volume est l\'aire de la base multipliée par la hauteur.'
      };
    },

    erreur_5D1() {
      // La ligne fausse change : la somme (retenue oubliée), le nombre de notes, ou la dernière division
      const fausse = rnd(1, 3);
      let M, S, a, b, c; // ligne 1 fausse : la retenue vaut exactement 1, son oubli retire 10
      do { M = fausse === 2 ? 3 * rnd(2, 4) : rnd(5, 14); S = 4 * M; a = rnd(4, 19); b = rnd(4, 19); c = S - a - b; } while (c > 20 || c < 1 || (fausse === 1 && Math.floor(((a % 10) + (b % 10) + (c % 10)) / 10) !== 1));
      const F = fausse === 3 ? M + pick([-1, 1]) * rnd(1, 2) : M, s = fausse === 1 ? S - 10 : S;
      return {
        type: 'relations', sujet: 'moyenne avec un zéro', intro: `Quatre notes sur $20$ : $${a}$ ; $0$ ; $${b}$ et $${c}$. ${nom()} calcule leur moyenne.`, fausse,
        lignes: [`$${a} + 0 + ${b} + ${c} = ${s}$`,
          fausse === 2 ? { t: 'Zéro ne change pas la somme, donc on divise par $3$.', c: '3 = 4' } : { t: 'Il y a quatre notes, donc on divise par $4$.', c: '4 = 4' },
          fausse === 2 ? { t: `La moyenne est $${S} \\div 3 = ${S / 3}$.`, c: `${S / 3} = ${M}` } : { t: `La moyenne est $${s} \\div 4 = ${dec(fausse === 3 ? F : s / 4)}$.`, c: `${fausse === 3 ? F : s / 4} = ${M}` }],
        pourquoi: [`L'addition est fausse : $${a} + ${b} + ${c} = ${S}$. Une retenue a été oubliée.`, 'Le zéro ne change pas la somme, mais c\'est une note : il compte dans l\'**effectif**, qui est $4$.', `La division est fausse : $4 \\times ${F} = ${4 * F}$, et non $${S}$.`][fausse - 1],
        correction: `${fausse === 1 ? `$${a} + 0 + ${b} + ${c} = ${S}$. ` : ''}La moyenne est $${S} \\div 4 = ${M}$.`,
        demande: 'Quelle est la moyenne ?', reponse: M, cible: `${S}/4`,
        indice: 'Refais chaque calcul, et compte les notes.', indice2: 'La moyenne est la note qu\'on aurait si toutes étaient égales, avec le même total et le même nombre de notes.'
      };
    },

    erreur_5D2() {
      const r = rnd(2, 6), b = rnd(3, 9, [r]), t = r + b, k = rnd(1, 3), favorables = { t: `Il y a $${r}$ boules rouges, donc $${r}$ issues favorables.`, c: `${r} = ${r}` };
      const [lignes, pourquoi] = [
        [[{ t: 'Il y a $2$ couleurs, donc $2$ issues qui ont la même chance.', c: `2 = ${t}` }, { t: 'Une seule de ces issues convient : rouge.', c: '1 = 1' }, { t: `La probabilité d'obtenir une rouge est $${fr(1, 2)}$.`, c: `1/2 = ${r}/${t}` }],
          `Ce sont les boules qui ont la même chance, pas les couleurs. Il y a $${r} + ${b} = ${t}$ boules, donc $${t}$ issues.`],
        [[favorables, { t: `Il y a $${b}$ autres boules, donc $${b}$ issues possibles.`, c: `${b} = ${t}` }, { t: `La probabilité d'obtenir une rouge est $${fr(r, b)}$.`, c: `${r}/${b} = ${r}/${t}` }],
          `Les boules rouges font aussi partie des issues possibles : $${r} + ${b} = ${t}$.`],
        [[favorables, { t: `Il y a $${r} + ${b} = ${t}$ boules, donc $${t}$ issues possibles.`, c: `${r}+${b} = ${t}` }, { t: `La probabilité d'obtenir une rouge est $${fr(t, r)}$.`, c: `${t}/${r} = ${r}/${t}` }],
          'La fraction est à l\'envers : ce nombre est plus grand que $1$. On divise le nombre d\'issues favorables par le nombre total d\'issues.']
      ][k - 1];
      return {
        type: 'relations', sujet: 'issues possibles', intro: `Une urne contient $${r}$ boules rouges et $${b}$ boules vertes. On en tire une au hasard. ${nom()} cherche la probabilité d'obtenir une rouge.`, fausse: k, lignes, pourquoi,
        correction: `Il y a $${r}$ issues favorables sur $${t}$ issues possibles : la probabilité est $${fr(r, t)}${qa(r, t) === `${r}/${t}` ? '' : ` = ${fr(...qa(r, t).split('/'))}`}$.`,
        demande: 'Quelle est la probabilité d\'obtenir une rouge ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*', reponse: qa(r, t), cible: `${r}/${t}`,
        indice: 'Imagine que tu tires une boule : lesquelles peux-tu obtenir ?', indice2: 'Compte les boules qui conviennent, puis toutes les boules.'
      };
    },

    erreur_5P1() {
      const k = pick([1.5, 2.5, 3, 4]), a = 2 * rnd(1, 4), d = 2 * rnd(1, 3), b = a + d, cas = Math.random();
      if (cas < 0.3) {
        const m = pick(a === 2 ? [3, 4, 5] : [2, 3]), u = k * 10, g = a * u, c = a * m;
        return {
          type: 'relations', sujet: 'coefficient de proportionnalité', intro: `Une recette pour $${a}$ personnes demande $${dec(g)}$ g de sucre. ${nom()} l'adapte pour $${c}$ personnes.`, fausse: 1,
          lignes: [{ t: `De $${a}$ à $${c}$ personnes, on multiplie par $${c - a}$.`, c: `${a}*${c - a} = ${c}` }, { t: `On calcule $${dec(g)} \\times ${c - a} = ${dec(g * (c - a))}$.`, c: `${g}*${c - a} = ${g * (c - a)}` }, { t: `Il faut $${dec(g * (c - a))}$ g de sucre.`, c: `${g * (c - a)} = ${g * m}` }],
          pourquoi: `$${c - a}$ est le nombre de personnes **en plus**. Or $${c} \\div ${a} = ${m}$ : on multiplie par $${m}$.`,
          correction: `$${dec(g)} \\times ${m} = ${dec(g * m)}$ g.`,
          demande: `Combien de grammes de sucre faut-il pour $${c}$ personnes ?`, reponse: g * m, cible: `${c}*${u}`,
          indice: 'Vérifie chaque calcul, et ce qu\'il représente.', indice2: `Par quel nombre faut-il multiplier $${a}$ pour obtenir $${c}$ ?`
        };
      }
      if (cas < 0.65) {
        const e = pick([2, 3, 4, 5].filter((x) => x !== a)), u = k * 10, g = a * u, c = a + e;
        return {
          type: 'relations', sujet: 'coefficient de proportionnalité', intro: `Une recette pour $${a}$ personnes demande $${dec(g)}$ g de sucre. ${nom()} l'adapte pour $${c}$ personnes.`, fausse: 3,
          lignes: [{ t: `Pour une personne, il faut $${dec(g)} \\div ${a} = ${dec(u)}$ g.`, c: `${g}/${a} = ${u}` }, { t: `Pour les $${e}$ personnes de plus, il faut $${e} \\times ${dec(u)} = ${dec(e * u)}$ g.`, c: `${e}*${u} = ${e * u}` }, { t: `En tout, il faut $${dec(e * u)}$ g de sucre.`, c: `${e * u} = ${c * u}` }],
          pourquoi: `$${dec(e * u)}$ g, c'est seulement pour les $${e}$ personnes de plus. Il faut aussi compter les $${a}$ premières.`,
          correction: `$${dec(g)} + ${dec(e * u)} = ${dec(c * u)}$ g.`,
          demande: `Combien de grammes de sucre faut-il pour $${c}$ personnes ?`, reponse: c * u, cible: `${c}*${u}`,
          indice: 'Demande-toi pour combien de personnes chaque quantité est calculée.', indice2: 'Les quantités sont proportionnelles au nombre de personnes.'
        };
      }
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
      const a = rnd(2, 6), b = rnd(2, 9), c = rnd(3, 9), p = a * c, k = pick([0, 1, 2, 2, 3, 3]), d = pick([-1, 1, 10]); // quatre erreurs possibles, lignes 2 à 4
      const [fausse, l, pourquoi] = [
        [2, [`$P = ${a}${c} + ${b}$`, `$P = ${a * 10 + c + b}$`], `$${a}h$ veut dire $${a} \\times h$ : il faut écrire $${a} \\times ${c}$.`],
        [2, [`$P = ${a} + ${c} + ${b}$`, `$P = ${a + c} + ${b}$`, `$P = ${a + c + b}$`], `$${a}h$ veut dire $${a} \\times h$ : entre $${a}$ et $${c}$, le signe est $\\times$, et non $+$.`],
        [3, [`$P = ${a} \\times ${c} + ${b}$`, `$P = ${a} \\times ${c + b}$`, `$P = ${a * (c + b)}$`], 'La multiplication passe avant l\'addition : il n\'y a pas de parenthèses.'],
        [4, [`$P = ${a} \\times ${c} + ${b}$`, `$P = ${p} + ${b}$`, `$P = ${p + b + d}$`], `L'addition est mal calculée : $${p} + ${b} = ${p + b}$.`]][k];
      return {
        type: 'relations', sujet: 'remplacer une lettre', intro: `Le prix $P$ d'une location, en euros, dépend du nombre $h$ d'heures : $P = ${a}h + ${b}$. ${nom()} calcule $P$ pour $h = ${c}$.`, fausse, v: { P: p + b, h: c },
        lignes: [`$P = ${a}h + ${b}$`, ...l],
        pourquoi,
        correction: `$P = ${a} \\times ${c} + ${b} = ${p} + ${b} = ${p + b}$.`,
        demande: 'Combien vaut $P$, en euros ?', reponse: p + b, cible: 'P',
        indice: 'Fais le calcul toi-même, une étape par ligne, puis compare avec le travail.', indice2: 'Contrôle trois choses : le signe entre le nombre et la lettre, l\'ordre des opérations, les résultats.'
      };
    },


    erreur_5A1() {
      // La ligne fausse et la faute changent ; pas de variable modifiée (programme de 4e)
      const n = rnd(3, 6), p = 10 * rnd(2, 6), d = 10 * pick([1, 3, 5, 7, 9].filter((x) => 10 * x !== p)), cas = pick([0, 0, 1, 2, 3, 4]);
      const un = cas === 0 ? d + p : p, tout = cas === 1 ? n + p : cas === 2 ? p : n * un, juste = d + n * p, fin = cas === 3 ? n * p : cas === 4 ? n * d + n * p : cas === 0 ? tout : tout + d;
      const lignes = [
        { t: cas === 0 ? `À chaque passage, le lutin avance de $${d} + ${p} = ${un}$ pas.` : `À chaque passage dans la boucle, le lutin avance de $${p}$ pas.`, c: `${un} = ${p}` },
        { t: cas === 1 ? `Toute la boucle le fait avancer de $${n} + ${p} = ${tout}$ pas.` : cas === 2 ? `Toute la boucle le fait avancer de $${p}$ pas.` : `Toute la boucle le fait avancer de $${n} \\times ${un} = ${tout}$ pas.`, c: `${tout} = ${n * p}` },
        { t: cas === 0 || cas === 3 ? `En tout, le lutin avance donc de $${fin}$ pas.` : cas === 4 ? `Avec le premier bloc, le lutin avance en tout de $${n} \\times ${d} + ${tout} = ${fin}$ pas.` : `Avec le premier bloc, le lutin avance en tout de $${d} + ${tout} = ${fin}$ pas.`, c: `${fin} = ${juste}` }
      ];
      return {
        type: 'relations', sujet: 'boucle', intro: `Un script contient « avancer de $${d}$ pas », puis « répéter $${n}$ fois : avancer de $${p}$ pas ». Voici le raisonnement ${de(nom())}.`, fausse: cas === 0 ? 1 : cas < 3 ? 2 : 3,
        lignes,
        pourquoi: [`Le bloc « avancer de $${d}$ pas » est placé avant la boucle : il n'est pas exécuté à chaque passage.`, 'La boucle est répétée : on multiplie la longueur d\'un passage par le nombre de passages.', `La boucle ne fait pas un seul passage : elle en fait $${n}$.`, `Le bloc placé avant la boucle a été oublié : il fait avancer de $${d}$ pas de plus.`, `Le bloc « avancer de $${d}$ pas » est placé avant la boucle : il est exécuté une seule fois.`][cas],
        correction: `Le lutin avance de $${d} + ${n} \\times ${p} = ${juste}$ pas.`,
        demande: 'De combien de pas le lutin avance-t-il en tout ?', reponse: juste, cible: `${d}+${n}*${p}`,
        indice: 'Exécute le script toi-même, sans regarder le raisonnement. Puis compare, ligne par ligne.', indice2: 'Quel bloc est dans la boucle ? Quel bloc n\'y est pas ?'
      };
    },

    // ===================================================================== 4e
    erreur_4N1() {
      const a = rnd(2, 6), b = rnd(2, 6), c = rnd(2, 5);
      const v1 = Math.random() < 0.5;
      if (Math.random() < 0.5) {
        return {
          type: 'calcul', sujet: 'signe d\'un produit', intro: calculDe(), fausse: v1 ? 2 : 3,
          lignes: [`$(-${a}) \\times ${b} \\times (-${c})$`, `$= ${v1 ? '' : '-'}${a * b} \\times (-${c})$`, `$= -${a * b * c}$`],
          pourquoi: v1 ? 'Le produit d\'un nombre négatif par un nombre positif est **négatif**.' : 'Le produit de deux nombres négatifs est **positif**.',
          correction: `$-${a * b} \\times (-${c}) = ${a * b * c}$. Deux facteurs négatifs : le produit est positif.`,
          demande: NOMBRE, reponse: a * b * c,
          indice: 'Compte les facteurs négatifs.', indice2: 'Traite le signe d\'abord, puis les distances à zéro, étape par étape.'
        };
      }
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
      const a = rnd(2, 5), b = rnd(3, 6), sorte = pick([1, 1, 2, 3]), k = rnd(2, a + b - 2), c = sorte === 3 ? -k : k, n = a + b - c, m = c < 0 ? `(${c})` : c;
      const p = (x) => `10^{${x}}`, haut = `${p(a)} \\times ${p(b)}`, faux = [0, a * b - c, a + b + c, a + b + c][sorte];
      return {
        type: 'relations', sujet: 'produit de puissances', intro: `${nom()} écrit $A = ${fr(haut, p(c))}$ sous la forme d'une puissance de $10$.`, fausse: sorte === 1 ? 2 : 3, v: { A: 10 ** n },
        lignes: [`$A = ${fr(haut, p(c))}$`, `$A = ${fr(p(sorte === 1 ? a * b : a + b), p(c))}$`, `$A = ${p(faux)}$`],
        pourquoi: sorte === 1
          ? `$${haut}$ est un produit de $${a} + ${b}$ facteurs égaux à $10$ : les exposants s'**ajoutent**.`
          : `Dans un quotient de puissances de $10$, on **soustrait** l'exposant du bas : $${a + b} - ${m} = ${n}$.`,
        correction: `$A = ${fr(p(a + b), p(c))} = ${p(n)}$.`,
        demande: 'On écrit $A = 10^n$. Combien vaut $n$ ?', reponse: n, cible: `${a}+${b}-${m}`,
        indice: 'Occupe-toi d\'abord du numérateur, puis du quotient.', indice2: 'Pour un produit, les exposants s\'ajoutent. Pour un quotient, on soustrait celui du bas.'
      };
    },

    erreur_4N4() {
      const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]);
      const k = rnd(2, 4), sorte = rnd(1, 4);
      if (sorte === 1) {
        return {
          type: 'calcul', sujet: 'racine carrée d\'une somme', intro: calculDe(), fausse: 3,
          lignes: [`$\\sqrt{${a * a} + ${b * b}}$`, `$= \\sqrt{${c * c}}$`, `$= ${dec(c * c / 2)}$`],
          pourquoi: 'Prendre la racine carrée, ce n\'est pas diviser par $2$ : c\'est chercher le nombre positif dont le carré est écrit sous le radical.',
          correction: `$\\sqrt{${c * c}} = ${c}$, car $${c}^2 = ${c * c}$.`,
          demande: NOMBRE, reponse: c,
          indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne précédente.', indice2: 'Quel nombre positif, multiplié par lui-même, donne le nombre écrit sous le radical ?'
        };
      }
      if (sorte === 2) {
        return {
          type: 'calcul', sujet: 'somme de racines carrées', intro: calculDe(), fausse: 3,
          lignes: [`$\\sqrt{${a * a}} + ${k} \\times \\sqrt{${b * b}}$`, `$= ${a} + ${k} \\times ${b}$`, `$= ${a + k} \\times ${b}$`, `$= ${(a + k) * b}$`],
          pourquoi: 'La multiplication est prioritaire : on la calcule avant l\'addition.',
          correction: `$${a} + ${k} \\times ${b} = ${a} + ${k * b} = ${a + k * b}$.`,
          demande: NOMBRE, reponse: a + k * b,
          indice: 'Calcule la valeur de chaque ligne, puis compare-la à celle de la ligne précédente.', indice2: 'Dans quel ordre calcule-t-on une addition et une multiplication ?'
        };
      }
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
        const sorte = rnd(1, 3), dev = `$= ${c}x - ${a}x + ${a * b}$`, juste = G.formatPoly(c - a, a * b), plus = { answerType: 'developpement', placeholder: 'Par exemple 5x + 8' };
        if (sorte === 1) {
          return {
            type: 'calcul', sujet: 'développer avec un signe moins', intro: calculDe(), fausse: 4,
            lignes: [`$${c}x - ${a}(x - ${b})$`, dev, `$= ${juste}$`, `$= ${c - a + a * b}x$`],
            pourquoi: `Un terme en $x$ et un nombre ne se regroupent pas : l'expression $${juste}$ est déjà réduite.`,
            correction: `On s'arrête à la ligne 3 : $${juste}$.`,
            demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: juste, plus,
            indice: 'Teste les lignes avec $x = 0$.', indice2: 'À chaque ligne, quels termes a-t-on regroupés ? Sont-ils de même sorte ?'
          };
        }
        if (sorte === 2) {
          return {
            type: 'calcul', sujet: 'développer avec un signe moins', intro: calculDe(), fausse: 3,
            lignes: [`$${c}x - ${a}(x - ${b})$`, dev, `$= ${G.formatPoly(c + a, a * b)}$`],
            pourquoi: `Le signe devant $${a}x$ est $-$ : $${c}x - ${a}x = ${G.formatPoly(c - a, 0)}$.`,
            correction: `$${c}x - ${a}x + ${a * b} = ${juste}$.`,
            demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: juste, plus,
            indice: 'Teste les lignes avec $x = 1$.', indice2: 'Quand on regroupe des termes, chacun garde le signe écrit devant lui.'
          };
        }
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
      const cas = x > 2 ? rnd(1, 3) : 1;
      if (cas > 1) {
        const v3 = cas === 2 ? d + b : d - b;
        return {
          type: 'relations', sujet: 'résoudre une équation', intro: `${nom()} résout l'équation $${a}x + ${b} = ${c}x + ${d}$.`, fausse: cas + 1, v: { x },
          lignes: [`$${a}x + ${b} = ${c}x + ${d}$`, `$${k}x + ${b} = ${d}$`, `$${k}x = ${v3}$`, `$x = ${cas === 2 ? G.formatFraction(v3, k) : v3 - k}$`],
          pourquoi: cas === 2 ? `Pour faire disparaître $+ ${b}$ à gauche, on **soustrait** $${b}$ aux deux membres.` : `$${k}x$ veut dire $${k} \\times x$ : pour isoler $x$, on **divise** les deux membres par $${k}$, on ne soustrait pas $${k}$.`,
          correction: `${cas === 2 ? `$${k}x = ${d} - ${b} = ${d - b}$, puis ` : ''}$x = ${d - b} \\div ${k} = ${x}$.`,
          demande: 'Quelle est la solution de l\'équation ?', reponse: x, cible: 'x',
          indice: 'Que fait-on aux deux membres à chaque ligne ?', indice2: cas === 2 ? `Quelle opération fait disparaître $+ ${b}$ dans le membre de gauche ?` : `Que veut dire l'écriture $${k}x$ ? Quelle opération laisse $x$ seul ?`
        };
      }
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
      if (Math.random() < 0.34) {
        return {
          type: 'relations', sujet: 'théorème de Pythagore', intro: `Le triangle $ABC$ est rectangle en $A$, avec $BC = ${c}$ cm et $AB = ${a}$ cm. ${nom()} calcule $AC$.`, fausse: 1, v,
          lignes: ['$AC^2 = AB^2 + BC^2$', `$AC^2 = ${a * a} + ${c * c} = ${a * a + c * c}$`, `$AC \\approx ${dec(Math.round(Math.sqrt(c * c + a * a) * 10) / 10)}$`],
          pourquoi: 'L\'angle droit est en $A$, donc l\'hypoténuse est $[BC]$ : c\'est $BC^2$ qui est égal à la somme des deux autres carrés.',
          correction: `$BC^2 = AB^2 + AC^2$, donc $AC^2 = ${c * c} - ${a * a} = ${b * b}$ et $AC = ${b}$ cm.`,
          demande: 'Combien mesure $AC$, en centimètres ?', reponse: b, cible: 'AC',
          indice: 'Quel côté est en face de l\'angle droit ?', indice2: 'Compare le résultat final avec l\'hypoténuse.'
        };
      }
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
      const m = rnd(3, 9), h = 2 * m, autre = Math.random() < 0.5;
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'droite des milieux', intro: `**Pour aller plus loin** (non exigible en 4e).\n\nDans un triangle $ABC$, $M$ est le milieu de $[AB]$, $N$ celui de $[AC]$, et $MN = ${m}$ cm. ${nom()} cherche $BC$.`, fausse: autre ? 3 : 2, v: { MN: m, BC: h },
          lignes: [{ t: '$M$ et $N$ sont les milieux de deux côtés, donc $(MN)$ est parallèle à $(BC)$.', c: null }, autre ? { t: '$[MN]$ mesure la moitié de $[BC]$ : $BC = 2 \\times MN$.', c: 'BC = 2*MN' } : { t: 'La droite des milieux donne $BC = MN \\div 2$.', c: 'BC = MN/2' }, `$BC = ${autre ? m + 2 : dec(m / 2)}$`],
          pourquoi: autre ? `La formule est juste, mais $2 \\times ${m}$ est une multiplication, et non une addition.` : 'C\'est $MN$ qui vaut la moitié de $BC$ : le petit segment est le segment des milieux.',
          correction: `$BC = 2 \\times ${m} = ${h}$ cm.`,
          demande: 'Combien mesure $BC$, en centimètres ?', reponse: h, cible: 'BC',
          indice: 'Sur une figure, lequel des deux segments est le plus long ?', indice2: 'Le segment qui joint deux milieux mesure la moitié du troisième côté.'
        };
      }
      return {
        type: 'relations', sujet: 'cercle circonscrit', intro: `**Pour aller plus loin** (non exigible en 4e).\n\nLe triangle $ABC$ est rectangle en $A$ et $BC = ${h}$ cm. $O$ est le centre de son cercle circonscrit. ${nom()} cherche $OA$.`, fausse: autre ? 1 : 2, v: { BC: h, OA: m, OB: m },
        lignes: (autre ? [{ t: '$[OB]$ est un diamètre du cercle : $OB = BC$.', c: 'OB = BC' }, { t: '$A$ et $B$ sont sur le cercle de centre $O$ : $OA = OB$.', c: 'OA = OB' }] : [{ t: '$O$ est le milieu de l\'hypoténuse $[BC]$ : $OB = BC \\div 2$.', c: 'OB = BC/2' }, { t: '$[OA]$ est un diamètre du cercle : $OA = BC$.', c: 'OA = BC' }]).concat(`$OA = ${h}$`),
        pourquoi: `$O$ est le centre et $${autre ? 'B' : 'A'}$ est un point du cercle : $[O${autre ? 'B' : 'A'}]$ est un **rayon**.`,
        correction: `$OA = OB = ${h} \\div 2 = ${m}$ cm.`,
        demande: 'Combien mesure $OA$, en centimètres ?', reponse: m, cible: 'OA',
        indice: 'Trace le cercle : quel segment est un diamètre ?', indice2: 'Un rayon relie le centre à un point du cercle.'
      };
    },

    erreur_4G3() {
      const P = rnd(16, 30), t = rnd(2, 9), S = rnd(6, Math.floor(P * P / 24), [P, t]), a = rnd(35, 85); // S <= P²/24 : un tel triangle existe
      const mesures = [
        { n: 'le périmètre', q: 'Quel est le périmètre du triangle obtenu, en cm ?', v: P, u: ' cm', loi: 'Une translation conserve les longueurs' },
        { n: 'l\'aire', q: 'Quelle est l\'aire du triangle obtenu, en cm² ?', v: S, u: ' cm²', loi: 'Une translation conserve les aires' },
        { n: 'l\'angle', q: 'Combien de degrés mesure cet angle dans le triangle obtenu ?', v: a, u: ' degrés', loi: 'Une translation conserve les angles' }
      ];
      const ordre = G.shuffle(mesures), k = rnd(0, 2), f = ordre[k]; // k : rang de la ligne fausse
      return {
        type: 'relations', sujet: 'translation', intro: `Un triangle a un périmètre de $${P}$ cm, une aire de $${S}$ cm² et un angle de $${a}$ degrés. On le déplace par une translation de $${t}$ cm. ${nom()} décrit le triangle obtenu.`, fausse: k + 1,
        lignes: ordre.map((m, i) => (i === k ? { t: `Le triangle a glissé de $${t}$ cm, donc ${m.n} mesure $${m.v} + ${t} = ${m.v + t}$${m.u}.`, c: `${m.v + t} = ${m.v}` } : { t: `${m.loi} : ${m.n} mesure $${m.v}$${m.u}.`, c: `${m.v} = ${m.v}` })),
        pourquoi: `La figure glisse sans se déformer : ${f.n} ne change pas.`,
        correction: `${f.loi} : ${f.n} mesure toujours $${f.v}$${f.u}.`,
        demande: f.q, reponse: f.v, cible: String(f.v),
        indice: 'Découpe la figure dans du papier et fais-la glisser : qu\'est-ce qui change ?', indice2: 'Une translation conserve longueurs, angles, périmètres et aires.'
      };
    },

    erreur_4G4() {
      const c = rnd(3, 9), h = 3 * rnd(2, 5), B = c * c;
      const cas = rnd(1, 3); // rang de la première ligne fausse
      if (cas !== 2) {
        const k = cas === 1 ? rnd(3, 9, [4]) : 3 * rnd(1, 3), S = k * k, F = 4 * k * h / 3, Z = S * h / 9, base = `L'aire de la base est $B = ${k} \\times ${k} = ${S}$ cm².`;
        return {
          type: 'relations', sujet: 'volume d\'une pyramide', intro: `Une pyramide de hauteur $${h}$ cm a pour base un carré de côté $${k}$ cm. ${nom()} calcule son volume.`, fausse: cas, v: { B: S, V: S * h / 3 },
          lignes: cas === 1 ? [{ t: `L'aire de la base est $B = 4 \\times ${k} = ${4 * k}$ cm².`, c: `B = ${4 * k}` }, { t: `Le volume est $V = ${fr(1, 3)} \\times B \\times h = ${fr(1, 3)} \\times ${4 * k} \\times ${h}$.`, c: `V = ${4 * k}*${h}/3` }, { t: `$V = ${F}$ cm³`, c: `V = ${F}` }]
            : [{ t: base, c: `B = ${S}` }, { t: `Le volume est $V = ${fr(1, 3)} \\times B \\times h = ${fr(1, 3)} \\times ${S} \\times ${h}$.`, c: `V = ${S}*${h}/3` }, { t: `On divise chaque nombre par $3$ : $V = ${S / 3} \\times ${h / 3} = ${Z}$ cm³.`, c: `V = ${Z}` }],
          pourquoi: cas === 1 ? `$4 \\times ${k}$ est le **périmètre** du carré. Son aire est $${k} \\times ${k} = ${S}$ cm².` : `On divise le produit par $3$ **une seule fois** : $${S} \\times ${h} = ${S * h}$, puis $${S * h} \\div 3 = ${S * h / 3}$.`,
          correction: `$V = ${fr(1, 3)} \\times ${S} \\times ${h} = ${S * h / 3}$ cm³.`,
          demande: 'Quel est le volume, en cm³ ?', reponse: S * h / 3, cible: 'V',
          indice: 'Refais chaque ligne toi-même : l\'aire de la base, la formule, puis le calcul.', indice2: cas === 1 ? 'L\'aire d\'un carré s\'obtient en multipliant le côté par lui-même.' : 'Calcule d\'abord le produit des deux nombres entiers, puis divise le résultat par $3$.'
        };
      }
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
      const cas = rnd(1, 3); // rang de la première ligne fausse
      if (Math.random() < 0.5) {
        let n1, n2, a, b; do { n1 = rnd(2, 6); n2 = rnd(1, 4, [n1]); a = rnd(4, 9); b = a + (n1 + n2) * rnd(1, 2); } while (b > 20); // une note ne dépasse pas 20
        const S = n1 * a + n2 * b, N = n1 + n2, T = a + b, q = Math.round(T / N * 10) / 10;
        const total = `$${n1} \\times ${a} + ${n2} \\times ${b} = ${S}$`, moitie = { t: `La moyenne est $${S} \\div 2 = ${dec(S / 2)}$.`, c: `${S / 2} = ${S / N}` };
        const effectif = { t: `Il y a $${n1} + ${n2} = ${N}$ élèves.`, c: `${n1}+${n2} = ${N}` };
        return {
          type: 'relations', sujet: 'moyenne pondérée', intro: `$${n1}$ élèves ont eu $${a}$ et $${n2}$ ${n2 > 1 ? 'élèves ont' : 'élève a'} eu $${b}$. ${nom()} calcule la moyenne.`, fausse: cas,
          lignes: cas === 1 ? [{ t: `Total des points : $${a} + ${b} = ${T}$.`, c: `${T} = ${S}` }, effectif, { t: `La moyenne est $${T} \\div ${N} ${q * N === T ? '=' : '\\approx'} ${dec(q)}$.`, c: `${T}/${N} = ${S / N}` }]
            : cas === 2 ? [{ t: `Total des points : ${total}.`, c: `${n1}*${a}+${n2}*${b} = ${S}` }, { t: 'Il y a deux notes différentes, donc on divise par $2$.', c: `2 = ${N}` }, moitie]
              : [effectif, { t: `Total des points : ${total}.`, c: `${n1}*${a}+${n2}*${b} = ${S}` }, moitie],
          pourquoi: cas === 1 ? `Chaque note compte autant de fois qu'il y a d'élèves qui l'ont obtenue : le total des points est ${total}.` : `On divise par l'effectif **total** : il y a $${n1} + ${n2} = ${N}$ élèves.`,
          correction: `La moyenne est $${S} \\div ${N} = ${dec(S / N)}$.`,
          demande: 'Quelle est la moyenne ?', reponse: txt(S / N), cible: `${S}/${N}`,
          indice: 'Combien de points les élèves ont-ils en tout ? Combien d\'élèves y a-t-il ?', indice2: cas === 1 ? `Combien d'élèves ont eu $${a}$ ? Chacun apporte ses points.` : 'Entre combien d\'élèves partage-t-on le total des points ?'
        };
      }
      let s, tri;
      do { s = G.shuffle(Array.from({ length: 17 }, (_, i) => i + 3)).slice(0, 5); tri = [...s].sort((x, y) => x - y); } while (s[2] === tri[2] || Math.abs(s.reduce((x, y) => x + y, 0) / 5 - tri[2]) < 0.1);
      const m = tri[2], mal = [tri[0], tri[1], tri[3], tri[2], tri[4]], range = { t: `Dans l'ordre croissant : $${tri.join('$ ; $')}$.`, c: tri.join(' < ') }, L3 = (x, r) => ({ t: `${r} est $${x}$, donc la médiane est $${x}$.`, c: `m = ${x}` });
      const milieu = { t: 'Il y a $5$ valeurs : la médiane est la 3e valeur de la série rangée.', c: '5 = 2*2+1' };
      return {
        type: 'relations', sujet: 'médiane', intro: `Voici cinq valeurs : $${s.join('$ ; $')}$. ${nom()} cherche la médiane.`, fausse: cas, v: { m },
        lignes: cas === 1 ? [{ t: `Dans l'ordre croissant : $${mal.join('$ ; $')}$.`, c: mal.join(' < ') }, milieu, L3(mal[2], 'La 3e valeur')]
          : cas === 2 ? [range, { t: 'Il y a $5$ valeurs et $5 \\div 2 = 2{,}5$ : la médiane est la 2e valeur.', c: '2 = (5+1)/2' }, L3(tri[1], 'La 2e valeur')]
            : [{ t: 'Il y a $5$ valeurs, un nombre impair.', c: '5 = 2*2+1' }, { t: 'La médiane est la 3e valeur de la série rangée.', c: '3 = (5+1)/2' }, L3(s[2], 'La 3e valeur')],
        pourquoi: ['Deux valeurs ne sont pas à leur place : la série n\'est pas rangée dans l\'ordre croissant.', 'La valeur du milieu laisse autant de valeurs de chaque côté : c\'est la 3e, avec $2$ valeurs avant et $2$ après.', 'C\'est la 3e valeur de la liste donnée. La série devait d\'abord être rangée dans l\'ordre croissant.'][cas - 1],
        correction: `Dans l'ordre : $${tri.join('$ ; $')}$. La médiane est $${m}$.`,
        demande: 'Quelle est la médiane ?', reponse: m, cible: 'm',
        indice: 'Combien de valeurs sont plus petites que la réponse proposée ? Et plus grandes ?', indice2: 'Range toi-même les cinq valeurs, puis compare avec chaque ligne.'
      };
    },

    erreur_4D2() {
      // Trois erreurs possibles : la fraction mal convertie, les décimaux mal alignés, la soustraction de 1
      const fausse = rnd(1, 3), [n, d, v, w] = pick([[1, 4, 25, 14], [3, 20, 15, 32], [1, 20, 5, 12], [2, 25, 8, 25], [3, 25, 12, 32]]), b = rnd(1, 4), h = (x) => dec(Math.round(x) / 100);
      const A = fausse === 1 ? w : v, S = fausse === 2 ? A + b : A + 10 * b, V = fausse === 3 ? 100 - S + 10 : 100 - S, T = v + 10 * b;
      return {
        type: 'relations', sujet: 'somme des probabilités', intro: `Une roue a trois couleurs. La probabilité d'obtenir rouge est $\\dfrac{${n}}{${d}}$ et celle d'obtenir bleu est $0{,}${b}$. ${nom()} cherche celle d'obtenir vert.`, fausse, v: { p: (100 - T) / 100 },
        lignes: [{ t: `$\\dfrac{${n}}{${d}} = ${h(A)}$`, c: `${n}/${d} = ${A / 100}` }, `$${h(A)} + 0{,}${b} = ${h(S)}$`, { t: `La probabilité d'obtenir vert est $1 - ${h(S)} = ${h(V)}$.`, c: `p = ${V / 100}` }],
        pourquoi: [`On divise $${n}$ par $${d}$ : $\\dfrac{${n}}{${d}} = \\dfrac{${v}}{100}$.`, `$0{,}${b} = 0{,}${b}0$ : on ajoute $${b}0$ centièmes, et non $${b}$.`, `La réponse et $${h(S)}$ doivent avoir pour somme $1$, et ce n'est pas le cas.`][fausse - 1],
        correction: `$\\dfrac{${n}}{${d}} = ${h(v)}$ et $${h(v)} + 0{,}${b}0 = ${h(T)}$. La probabilité cherchée est donc $1 - ${h(T)} = ${h(100 - T)}$.`,
        demande: 'Quelle est la probabilité d\'obtenir vert ?', reponse: txt((100 - T) / 100), cible: 'p',
        indice: 'Vérifie chaque calcul, un par un, en commençant par la première ligne.', indice2: 'Écris tous les nombres avec deux chiffres après la virgule.'
      };
    },

    erreur_4P1() {
      if (Math.random() < 0.5) {
        const a = rnd(2, 4), b = rnd(3, 7, [a]), part = a * b * rnd(1, 3), T = (a + b) * part, sorteR = rnd(1, 3), pt = Math.min(a, b), gd = Math.max(a, b);
        if (sorteR > 1) {
          const n = sorteR === 2 ? a * b : a + b, fin = sorteR === 2 ? pt : gd;
          return {
            type: 'relations', sujet: 'partager selon un ratio', intro: `Deux amis se partagent $${T}$ € dans le ratio $${a} : ${b}$. ${nom()} calcule la plus petite des deux sommes.`, fausse: sorteR === 2 ? 1 : 3, v: { x: pt * part },
            lignes: [sorteR === 2 ? { t: `Le ratio $${a} : ${b}$ correspond à $${a} \\times ${b} = ${a * b}$ parts égales.`, c: `${a}*${b} = ${a + b}` } : { t: `Le ratio $${a} : ${b}$ correspond à $${a} + ${b} = ${a + b}$ parts égales.`, c: `${a}+${b} = ${a + b}` }, { t: `Une part vaut $${T} \\div ${n} = ${T / n}$ €.`, c: `${T}/${n} = ${part}` }, { t: `La plus petite somme est $${fin} \\times ${T / n} = ${fin * T / n}$ €.`, c: `x = ${fin}*${T}/${n}` }],
            pourquoi: sorteR === 2 ? `On réunit les parts des deux amis : elles s'ajoutent, il y en a $${a + b}$.` : `La plus petite somme correspond au plus petit nombre de parts : $${pt}$, et non $${gd}$.`,
            correction: `Une part vaut $${T} \\div ${a + b} = ${part}$ €, et la plus petite somme est $${pt} \\times ${part} = ${pt * part}$ €.`,
            demande: 'Quelle est la plus petite des deux sommes, en euros ?', reponse: pt * part, cible: 'x',
            indice: 'Fais un schéma avec des barres de même taille.', indice2: 'Calcule aussi l\'autre somme, puis compare les deux et vérifie leur total.'
          };
        }
        return {
          type: 'relations', sujet: 'partager selon un ratio', intro: `Deux amis se partagent $${T}$ € dans le ratio $${a} : ${b}$. ${nom()} calcule la plus petite des deux sommes.`, fausse: 2, v: { x: Math.min(a, b) * part },
          lignes: [{ t: `Le ratio $${a} : ${b}$ correspond à $${a} + ${b} = ${a + b}$ parts égales.`, c: `${a}+${b} = ${a + b}` }, { t: `Une part vaut $${T} \\div ${Math.max(a, b)}$ €.`, c: `${T}/${Math.max(a, b)} = ${part}` }, { t: `La plus petite somme est $${Math.min(a, b)} \\times ${G.formatFraction(T, Math.max(a, b))}$ €.`, c: `x = ${Math.min(a, b)}*${T}/${Math.max(a, b)}` }],
          pourquoi: `On partage la somme entre toutes les parts : il y en a $${a + b}$.`,
          correction: `Une part vaut $${T} \\div ${a + b} = ${part}$ €, et la plus petite somme est $${Math.min(a, b)} \\times ${part} = ${Math.min(a, b) * part}$ €.`,
          demande: 'Quelle est la plus petite des deux sommes, en euros ?', reponse: Math.min(a, b) * part, cible: 'x',
          indice: 'Fais un schéma avec des barres de même taille.', indice2: 'Vérifie que les deux sommes trouvées redonnent le total.'
        };
      }
      const p = pick([10, 20, 30, 40]), P = pick([40, 60, 80, 120, 150, 200]), sorteP = rnd(1, 3), h = P * p / 100;
      if (sorteP > 1) {
        const m = sorteP === 2 ? h : P * p / 1000, f = sorteP === 2 ? P - m : P + m;
        return {
          type: 'relations', sujet: 'appliquer un pourcentage', intro: `Un article à $${P}$ € augmente de $${p}\\,\\%$. ${nom()} calcule son nouveau prix.`, fausse: sorteP === 2 ? 3 : 2, v: { N: P + h },
          lignes: [{ t: `$1\\,\\%$ de $${P}$, c'est $${P} \\div 100 = ${dec(P / 100)}$ €.`, c: `${P}/100 = ${P / 100}` }, { t: sorteP === 2 ? `$${p}\\,\\%$ de $${P}$, c'est $${p} \\times ${dec(P / 100)} = ${dec(h)}$ €.` : `$${p}\\,\\%$ de $${P}$, c'est $${p / 10} \\times ${dec(P / 100)} = ${dec(m)}$ €.`, c: `${m} = ${P}*${p}/100` }, { t: `Le nouveau prix est $${P} ${sorteP === 2 ? '-' : '+'} ${dec(m)} = ${dec(f)}$ €.`, c: `N = ${f}` }],
          pourquoi: sorteP === 2 ? 'Le prix **augmente** : on ajoute la hausse au prix de départ.' : `$${p}\\,\\%$, c'est $${p}$ fois $1\\,\\%$, et non $${p / 10}$ fois : $${p} \\times ${dec(P / 100)} = ${dec(h)}$ €.`,
          correction: `$${P} + ${dec(h)} = ${dec(P + h)}$ €.`,
          demande: 'Quel est le nouveau prix, en euros ?', reponse: txt(P + h), cible: 'N',
          indice: 'Refais chaque calcul, puis demande-toi si le résultat est plausible.', indice2: 'Une hausse de $10\\,\\%$, c\'est un dixième du prix en plus.'
        };
      }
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
      const fausse = rnd(1, 3); // 1 : 3x lu 3 + x ; 2 : carré d'un négatif ; 3 : dernière soustraction
      let x, b; do { x = -rnd(2, 6); b = rnd(2, 6); } while (b === -x);
      const c = x * x, p = -b * x, A = c - p, F = fausse === 1 ? c + b + x : fausse === 2 ? -c - p : A < 0 ? -A : c + p;
      return {
        type: 'relations', sujet: 'remplacer par un nombre négatif', intro: `${nom()} calcule $A = x^2 + ${b}x$ pour $x = ${x}$.`, fausse, v: { x, A },
        lignes: [fausse === 1 ? `$A = (${x})^2 + ${b} - ${-x}$` : `$A = (${x})^2 + ${b} \\times (${x})$`, fausse === 1 ? `$A = ${c} + ${b} - ${-x}$` : `$A = ${fausse === 2 ? '-' : ''}${c} - ${p}$`, `$A = ${F}$`],
        pourquoi: [`$${b}x$ veut dire $${b} \\times x$ : on remplace $x$ par $${x}$ dans une multiplication, $${b} \\times (${x})$.`, `$(${x})^2 = (${x}) \\times (${x}) = ${c}$ : le carré d'un nombre négatif est positif.`, `La soustraction est mal calculée : $${c} - ${p} = ${A}$.`][fausse - 1],
        correction: `$A = ${c} - ${p} = ${A}$.`,
        demande: 'Combien vaut $A$ ?', reponse: A, cible: 'A',
        indice: 'Refais le calcul toi-même, puis compare chaque ligne avec la tienne.', indice2: [`Que veut dire $${b}x$ ?`, `Combien de facteurs négatifs y a-t-il dans $(${x}) \\times (${x})$ ?`, 'Contrôle la dernière opération sur une droite graduée.'][fausse - 1]
      };
    },

    erreur_4A1() {
      // La ligne fausse et la faute changent : p ajouté avant de multiplier, p oublié, ou n reparti de sa valeur de départ
      const d = rnd(2, 5), p = rnd(1, 4), fausse = rnd(1, 3), faute = pick(fausse > 1 ? ['avant', 'oubli', 'depart', 'depart'] : ['avant', 'oubli']);
      const suite = (v) => 2 * v + p, lignes = [], rang = ['Premier', 'Deuxième', 'Troisième'];
      let juste = d, lu = d, avant = d;
      for (let k = 1; k <= 3; k++) {
        if (k === fausse) avant = lu;
        const f = k === fausse ? faute : '', w = f === 'depart' ? d : lu;
        const r = f === 'avant' ? 2 * (lu + p) : f === 'oubli' ? 2 * lu : suite(w);
        const t = f === 'avant' ? `2 \\times (${lu} + ${p})` : f === 'oubli' ? `2 \\times ${lu}` : `2 \\times ${w} + ${p}`;
        juste = suite(juste); lu = r;
        lignes.push({ t: `${rang[k - 1]} passage : n vaut $${t} = ${r}$.`, c: `${r} = ${juste}` });
      }
      lignes.push({ t: `À la fin, n vaut $${lu}$.`, c: `${lu} = ${juste}` });
      return {
        type: 'relations', sujet: 'boucle avec calcul', intro: `La variable n vaut $${d}$. Le script répète $3$ fois : « mettre n à $2 \\times n + ${p}$ ». Voici le raisonnement ${de(nom())}.`, fausse, lignes,
        pourquoi: { avant: `Le script multiplie d'abord n par $2$, **puis** ajoute $${p}$.`, oubli: `Le script multiplie n par $2$, puis il ajoute $${p}$ : cet ajout a été oublié.`, depart: `Au début de ce passage, n ne vaut plus $${d}$, mais $${avant}$ : la boucle continue avec la valeur actuelle.` }[faute],
        correction: rang.slice(fausse - 1).map((x, k) => { const w = avant; avant = suite(w); return `${x} passage : $2 \\times ${w} + ${p} = ${avant}$.`; }).join('\n\n'),
        demande: 'Combien vaut n à la fin ?', reponse: juste, cible: `2*(2*(2*${d}+${p})+${p})+${p}`,
        indice: 'Refais chaque passage avec la valeur de n trouvée au passage précédent.', indice2: 'À chaque passage, remplace n par sa valeur actuelle dans $2 \\times n + ' + p + '$ : la multiplication se fait en premier.'
      };
    },

    // ===================================================================== 3e
    erreur_N1() {
      // Ligne 2 : de gauche à droite, sans la priorité ; ligne 3 : seul le dénominateur est multiplié ; ligne 4 : les dénominateurs sont additionnés
      const fausse = rnd(2, 4), s = pick([1, -1]);
      let a, b, c, e, f;
      do {
        [b, f] = pick([[3, 2], [3, 4], [3, 5], [4, 3], [4, 5], [5, 2], [5, 3], [5, 4], [6, 5], [7, 2], [7, 3], [8, 3], [9, 2]]);
        a = rnd(1, b + 2); c = rnd(1, b - 1); e = rnd(1, 7, [f]);
      } while (G.gcd(a, b) > 1 || G.gcd(c, b) > 1 || G.gcd(e, f) > 1 || a + s * c < 1 || a + s * c * e < 1 || 4 * (a * f + s * c * e) === 3 * b * f);
      const d = b * f, p = c * e, n = a * f, N = n + s * p, S = s > 0 ? '+' : '-', produit = `${fr(a, b)} ${S} ${fr(p, d)}`, commun = `${fr(n, d)} ${S} ${fr(p, d)}`;
      const lignes = {
        2: [`${fr(a + s * c, b)} \\times ${fr(e, f)}`, fr(`${a + s * c} \\times ${e}`, `${b} \\times ${f}`), fr((a + s * c) * e, d)],
        3: [produit, `${fr(a, d)} ${S} ${fr(p, d)}`, fr(a + s * p, d)],
        4: [produit, commun, fr(N, 2 * d)]
      }[fausse];
      return {
        type: 'calcul', sujet: 'fractions et priorités', intro: calculDe(), fausse,
        lignes: [`${fr(a, b)} ${S} ${fr(c, b)} \\times ${fr(e, f)}`, ...lignes].map((l, k) => `$${k ? '= ' : ''}${l}$`),
        pourquoi: {
          2: 'La multiplication est prioritaire, avec des fractions comme avec des entiers.',
          3: `Le dénominateur $${b}$ a été multiplié par $${f}$, mais pas le numérateur. Or $${fr(a, b)} = ${fr(n, d)}$.`,
          4: `Les deux fractions sont des parts de même taille : seuls les numérateurs ${s > 0 ? 's\'additionnent' : 'se soustraient'}, le dénominateur reste $${d}$.`
        }[fausse],
        correction: `$${produit} = ${commun} = ${fr(N, d)}${G.gcd(N, d) > 1 ? ` = ${G.formatFraction(N, d)}` : ''}$.`,
        demande: 'Quel est le résultat juste ?\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*', reponse: qa(N, d),
        indice: 'Compare chaque ligne à celle du dessus : quelle opération vient d\'être faite ?', indice2: 'Vérifie dans l\'ordre : la multiplication d\'abord, puis un même dénominateur, puis les numérateurs.'
      };
    },

    erreur_N2() {
      // Trois travaux : carré mal développé (ligne 2), signe - mal distribué (ligne 3), un des deux produits du milieu oublié en réduisant (ligne 4)
      const fausse = rnd(2, 4), moins = fausse === 3, a = rnd(2, 9), k = moins ? 1 : rnd(1, 3), c = moins ? rnd(2, 9, [2 * a]) : rnd(2, 5);
      const T = k === 1 ? 'x' : `${k}x`, P = `(${T} + ${a})`, m = k * a, carre = G.formatPoly(k * k, 2 * m, a * a), quatre = `${G.formatPoly(k * k, m, 0)} + ${m}x + ${a * a} + ${c}x`;
      const juste = G.formatPoly(moins ? [-1, c - 2 * a, -a * a] : [k * k, 2 * m + c, a * a]);
      const lignes = {
        2: [`${P}^2 + ${c}x`, `${G.formatPoly(k * k, 0, a * a)} + ${c}x`, G.formatPoly(k * k, c, a * a)],
        3: [`${c}x - ${P}^2`, `${c}x - (${carre})`, `${c}x - x^2 + ${2 * a}x + ${a * a}`, G.formatPoly(-1, c + 2 * a, a * a)],
        4: [`${P}^2 + ${c}x`, `${P}${P} + ${c}x`, quatre, G.formatPoly(k * k, m + c, a * a)]
      }[fausse];
      return {
        type: 'calcul', sujet: 'carré d\'une somme', intro: calculDe(), fausse,
        lignes: lignes.map((l, i) => `$${i ? '= ' : ''}${l}$`),
        pourquoi: {
          2: `Il manque le double produit : $${P}^2 = ${P}${P}$ contient deux fois $${T} \\times ${a}$.`,
          3: `Le signe $-$ change **tous** les signes de la parenthèse : $-(${carre}) = -x^2 - ${2 * a}x - ${a * a}$.`,
          4: `Il y a deux termes $${m}x$, un pour chaque produit du milieu : $${m}x + ${m}x + ${c}x = ${2 * m + c}x$, et non $${m + c}x$.`
        }[fausse],
        correction: fausse === 2 ? `$${P}^2 = ${carre}$, donc l'expression est égale à $${juste}$.` : `$${moins ? `${c}x - x^2 - ${2 * a}x - ${a * a}` : quatre} = ${juste}$.`,
        demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: juste, plus: { answerType: 'developpement', placeholder: 'Par exemple x^2 + 5x + 4' },
        indice: 'Teste les lignes avec $x = 1$.',
        indice2: { 2: 'Écris le carré comme un produit de deux parenthèses et compte les quatre produits.', 3: 'Que devient chaque signe quand on supprime une parenthèse précédée du signe $-$ ?', 4: 'Compte les termes en $x$ de chaque ligne.' }[fausse]
      };
    },

    erreur_N2bis() {
      // Trois travaux : le facteur commun, écrit tout seul, ne laisse rien (ligne 2) ; signe - mal distribué (ligne 3) ; 2x - x = 2 (ligne 4)
      const fausse = rnd(2, 4), a = rnd(1, 7), b = fausse === 2 ? 2 * rnd(2, 4) : rnd(3, 9), c = rnd(1, 9, fausse === 4 ? [a - b] : [a, b, b - a]);
      const F = `(x + ${a})`, D = `(2x + ${b})`, k = [b - 1, b - c, b + c][fausse - 2], juste = `${F}(${fausse === 2 ? 2 : ''}x ${pm(k)})`;
      return {
        type: 'calcul', sujet: 'factoriser avec un signe moins', intro: `Voici la factorisation ${de(nom())}.`, fausse,
        lignes: {
          2: [`$${F}${D} - ${F}$`, `$= ${F}\\big[${D} - 0\\big]$`, `$= ${F}${D}$`],
          3: [`$${F}${D} - ${F}(x + ${c})$`, `$= ${F}\\big[${D} - (x + ${c})\\big]$`, `$= ${F}(2x + ${b} - x + ${c})$`, `$= ${F}(x + ${b + c})$`],
          4: [`$${F}${D} - ${F}(x - ${c})$`, `$= ${F}\\big[${D} - (x - ${c})\\big]$`, `$= ${F}(2x + ${b} - x + ${c})$`, `$= ${F} \\times ${2 + b + c}$`]
        }[fausse],
        pourquoi: {
          2: `Le second terme est $${F} \\times 1$. Quand on met $${F}$ devant le crochet, il reste $1$, et non $0$.`,
          3: `Le signe $-$ change **tous** les signes de la parenthèse : $-(x + ${c}) = -x - ${c}$.`,
          4: '$2x - x$ n\'est pas égal à $2$ : quand on enlève un $x$ à deux $x$, il reste un $x$.'
        }[fausse],
        correction: `$${{ 2: `${F}\\big[${D} - 1\\big]`, 3: `${F}(2x + ${b} - x - ${c})`, 4: `${F}(2x + ${b} - x + ${c})` }[fausse]} = ${juste}$.`,
        demande: 'Quelle est la forme factorisée juste ?', reponse: juste.replace(/ /g, ''), plus: { answerType: 'factorisation', placeholder: 'Par exemple (x + 2)(x - 5)' },
        indice: 'Teste les lignes avec $x = 0$.', indice2: 'Contrôle trois points : ce qui reste de chaque terme dans le crochet, les signes, puis la réduction.'
      };
    },

    erreur_N3() {
      const dix = (n) => `10^{${n}}`, cas = rnd(1, 4);
      if (Math.random() < 0.5) {
        // Lignes 1 et 2 : exposants ajoutés au lieu d'être multipliés ; lignes 3 et 4 : exposants multipliés dans un produit, ou signe - oublié
        const a = rnd(2, 5), b = rnd(2, 4, a === 2 ? [2] : []), p = a * b, moins = cas > 2 && Math.random() < 0.5, c = moins ? -rnd(2, 3) : rnd(2, 4), E = `(${dix(a)})^{${b}}`, P = `\\times ${dix(c)}$`;
        const debut = `$A = ${E} ${P}`, faux = `$A = ${dix(a + b)} ${P}`, juste = `$A = ${dix(p)} ${P}`, fin = `$A = ${dix(cas < 3 ? a + b + c : moins ? p - c : p * c)}$`;
        return {
          type: 'relations', sujet: 'puissance de puissance', intro: `${nom()} écrit ${debut} sous la forme d'une puissance de $10$.`, fausse: cas, v: { A: 10 ** (p + c) },
          lignes: { 1: [`$${E} = ${dix(a + b)}$`, faux, fin], 2: [debut, faux, fin], 3: [`$${E} = ${dix(p)}$`, juste, fin], 4: [debut, `$A = ${Array(b).fill(dix(a)).join(' \\times ')} ${P}`, juste, fin] }[cas],
          pourquoi: cas < 3 ? `$${E}$ est un produit de $${b}$ facteurs égaux à $${dix(a)}$ : il contient $${b} \\times ${a} = ${p}$ facteurs $10$, et non $${a + b}$.`
            : moins ? `$${dix(c)}$ est l'inverse de $${dix(-c)}$ : multiplier par $${dix(c)}$, c'est diviser par $${dix(-c)}$. Il reste donc moins de facteurs $10$.`
              : `$${dix(p)}$ contient $${p}$ facteurs $10$ et $${dix(c)}$ en contient $${c}$ : cela fait $${p} + ${c} = ${p + c}$ facteurs $10$, et non $${p * c}$.`,
          correction: `$A = ${dix(p)} \\times ${dix(c)} = ${dix(p + c)}$.`,
          demande: 'On écrit $A = 10^n$. Combien vaut $n$ ?', reponse: p + c, cible: `${a}*${b}+(${c})`,
          indice: 'À chaque ligne, compte les facteurs $10$.', indice2: `Combien de facteurs $10$ y a-t-il dans $${E}$ ? Que fait-on quand on multiplie ensuite par $${dix(c)}$ ?`
        };
      }
      // Ligne 1 : 0,35 pris pour 3,5 × 10 ; ligne 2 : exposant diminué au lieu d'augmenter, ou signe - oublié dans un quotient ; ligne 3 : exposant diminué, après un produit
      const [x, y] = pick([[3, 4], [3, 5], [4, 6], [5, 7], [6, 8], [7, 8]]), p = rnd(2, 4), q = rnd(2, 3), e = p + q, m = x * y, g = cas > 3 ? rnd(2, 4) : dec(m / 10), n = cas > 3 ? e + 3 : cas < 2 ? e - 1 : e + 1;
      const fin = `$A = ${g} \\times ${dix(cas > 3 ? p + 3 - q : cas < 2 ? e + 1 : e - 1)}$`, dizaine = `On a divisé $${m}$ par $10$ : pour garder le même nombre, l'exposant doit **augmenter** de $1$.`;
      const [A, valeur, lignes, pourquoi, suite, indice2] = {
        1: [`0{,}${m} \\times ${dix(e)}`, m / 100 * 10 ** e, [`$0{,}${m} = ${g} \\times 10$`, fin], `$${g} \\times 10 = ${m}$, et non $0{,}${m}$. Le nombre $${g}$ est dix fois plus grand que $0{,}${m}$ : pour compenser, il faut diviser par $10$.`, `10^{-1} \\times ${dix(e)}`, `Par quel nombre faut-il multiplier $${g}$ pour obtenir $0{,}${m}$ ?`],
        2: [`${m} \\times ${dix(e)}`, m * 10 ** e, [`$${m} = ${g} \\times 10$`, fin], dizaine, `10 \\times ${dix(e)}`, '$10 \\times 10^{n} = 10^{n+1}$.'],
        3: [`(${x} \\times ${dix(p)}) \\times (${y} \\times ${dix(q)})`, m * 10 ** e, [`$A = ${x} \\times ${y} \\times ${dix(p)} \\times ${dix(q)}$`, `$A = ${m} \\times ${dix(e)}$`, fin], dizaine, `10 \\times ${dix(e)}`, '$10 \\times 10^{n} = 10^{n+1}$.'],
        4: [`\\dfrac{${2 * g} \\times ${dix(p + 3)}}{2 \\times ${dix(-q)}}`, g * 10 ** n, [`$\\dfrac{${2 * g}}{2} = ${g}$`, `$\\dfrac{${dix(p + 3)}}{${dix(-q)}} = ${dix(p + 3 - q)}$`, fin], `Diviser par $${dix(-q)}$, c'est multiplier par son inverse, $${dix(q)}$ : le quotient contient plus de facteurs $10$, et non moins.`, `${dix(p + 3)} \\times ${dix(q)}`, `Quel est l'inverse de $${dix(-q)}$ ?`]
      }[cas];
      return {
        type: 'relations', sujet: 'écriture scientifique', intro: `${nom()} cherche l'écriture scientifique de $A = ${A}$.`, fausse: cas > 3 ? 2 : cas, v: { A: valeur }, lignes, pourquoi,
        correction: `$A = ${g} \\times ${suite} = ${g} \\times ${dix(n)}$.`,
        demande: `L'écriture scientifique est $A = ${g} \\times 10^n$. Combien vaut $n$ ?`, reponse: n, cible: cas > 3 ? `${p + 3}+${q}` : `${e}${cas < 2 ? '-' : '+'}1`,
        indice: 'Compare les deux membres de chaque égalité en revenant à l\'écriture décimale.', indice2
      };
    },

    erreur_N4() {
      const x = rnd(2, 9), k = rnd(2, 6), b = rnd(2, 9), d = b - k * x;
      if (Math.random() < 0.5) {
        // la dernière étape est à la ligne 3, ou à la ligne 4 s'il y a aussi des x à droite
        const c = rnd(2, 5), long = Math.random() < 0.5, eq = long ? `$${c}x + ${b} = ${G.formatPoly(c + k, d)}$` : `$-${k}x + ${b} = ${d}$`;
        return {
          type: 'relations', sujet: 'dernière étape d\'une équation', intro: `${nom()} résout l'équation ${eq}.`, fausse: long ? 4 : 3, v: { x },
          lignes: [...(long ? [eq] : []), `$-${k}x + ${b} = ${d}$`, `$-${k}x = ${d - b}$`, `$x = ${d - b} + ${k}$`, `$x = ${d - b + k}$`],
          pourquoi: `$-${k}x$ est un **produit** : on divise les deux membres par $-${k}$.`,
          correction: `$x = ${fr(d - b, -k)} = ${x}$.`,
          demande: 'Quelle est la solution de l\'équation ?', reponse: x, cible: 'x',
          indice: 'Quelle opération relie $-' + k + '$ et $x$ ?', indice2: 'Vérifie la solution trouvée dans l\'équation de départ.'
        };
      }
      // K(x + m) = cx + s, de solution n : la parenthèse mal développée (ligne 2), ou un terme changé de membre sans changer de signe (ligne 3)
      const c = rnd(2, 5), m = rnd(2, 4), n = -x, K = k + c, B = K * m, s = k * n + B, kx = G.formatPoly(k, 0), dev = Math.random() < 0.5, p = dev ? m : B;
      if (s === 0) return this.erreur_N4();
      const eq = `$${K}(x + ${m}) = ${c}x ${pm(s)}$`;
      return {
        type: 'relations', sujet: 'équation avec parenthèses', intro: `${nom()} résout l'équation ${eq}.`, fausse: dev ? 2 : 3, v: { x: n },
        lignes: [eq, `$${K}x + ${p} = ${c}x ${pm(s)}$`, `$${kx} = ${s} ${dev ? '-' : '+'} ${p}$`, `$${kx} = ${dev ? s - p : s + p}$`],
        pourquoi: dev ? `Le nombre $${K}$ multiplie **chaque** terme de la parenthèse : $${K}(x + ${m}) = ${K}x + ${B}$.` : `Pour faire disparaître $+${B}$ à gauche, on **soustrait** $${B}$ aux deux membres.`,
        correction: `$${K}x + ${B} = ${c}x ${pm(s)}$, donc $${kx} = ${s} - ${B} = ${s - B}$ et $x = ${n}$.`,
        demande: 'Quelle est la solution de l\'équation ?', reponse: n, cible: 'x',
        indice: 'Compare chaque ligne avec la précédente : un développement, puis une opération faite aux deux membres.', indice2: dev ? `Que donne $${K}(x + ${m})$ quand on développe ?` : 'Un terme ajouté se supprime par une soustraction.'
      };
    },

    erreur_N5() {
      // La ligne fausse est la 1re (quotient faux), la 2e (nombre composé pris pour un nombre premier) ou la 3e (exposants multipliés)
      const cas = rnd(1, 3), produit = (n) => { const l = []; for (let d = 2; n > 1; d++) { let j = 0; while (n % d === 0) { n /= d; j++; } if (j) l.push(j > 1 ? `${d}^${j}` : `${d}`); } return l.join(' \\times '); };
      if (cas === 1) {
        // Retenue oubliée dans la division par 2 : 114 = 2 × 57, et non 2 × 52
        const n = pick([78, 98, 110, 114, 130, 138, 154, 170, 174, 190, 230, 290]), h = n / 2, f = h - 5;
        return {
          type: 'relations', sujet: 'décomposition en facteurs premiers', intro: `${nom()} décompose $${n}$ en produit de facteurs premiers.`, fausse: 1,
          lignes: [`$${n} = 2 \\times ${f}$`, `$${f} = ${produit(f)}$`, `La décomposition est $${n} = ${produit(2 * f)}$.`],
          pourquoi: `$2 \\times ${f} = ${2 * f}$, et non $${n}$ : une retenue a été oubliée dans la division par $2$.`,
          correction: `$${n} = 2 \\times ${h} = ${produit(n)}$.`,
          demande: `Quel est le plus grand facteur premier de $${n}$ ?`, reponse: parseInt(produit(n).split(' ').pop(), 10), cible: `grandPremier(${n})`,
          indice: 'Vérifie chaque égalité : effectue le produit de droite.', indice2: `Combien font $2 \\times ${f}$ ?`
        };
      }
      if (cas === 3) {
        const [a, b, r] = pick([[2, 3, 3], [2, 3, 5], [2, 3, 7], [2, 3, 11], [3, 3, 3], [3, 3, 5], [2, 4, 3], [2, 4, 5]]), n = 2 ** (a + b) * r;
        return {
          type: 'relations', sujet: 'décomposition en facteurs premiers', intro: `${nom()} décompose $${n}$ en produit de facteurs premiers.`, fausse: 3,
          lignes: [`$${n} = ${2 ** a} \\times ${2 ** b * r}$`, `$${n} = 2^${a} \\times 2^${b} \\times ${r}$`, `La décomposition est $${n} = 2^${a * b} \\times ${r}$.`],
          pourquoi: `$2^${a} \\times 2^${b}$ contient $${a}$ facteurs $2$, puis encore $${b}$ : cela fait $${a + b}$ facteurs $2$, et non $${a * b}$.`,
          correction: `$${n} = 2^${a + b} \\times ${r}$.`,
          demande: `Quel est l'exposant du facteur premier $2$ dans la décomposition de $${n}$ ?`, reponse: a + b, cible: `${a} + ${b}`,
          indice: 'Compte les facteurs $2$ un par un à chaque ligne.', indice2: `Combien de facteurs $2$ y a-t-il dans $2^${a}$ ? Et dans $2^${b}$ ?`
        };
      }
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
      // Trois erreurs possibles : la ligne fausse est la 2e (carrés ajoutés), la 3e (carré de la différence) ou la 4e (moitié au lieu de la racine carrée)
      const [a, b, c] = pick([[6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [7, 24, 25]]), fausse = rnd(2, 4), k = fausse - 2;
      const carre = [c * c + a * a, `${c - a}^2`, b * b][k], fin = [Math.round(Math.sqrt(c * c + a * a) * 10) / 10, c - a, b * b / 2][k];
      return {
        type: 'relations', sujet: 'différence de carrés', intro: `Le triangle $ABC$ est rectangle en $A$, avec $BC = ${c}$ cm et $AB = ${a}$ cm. ${nom()} calcule $AC$.`, fausse, v: { BC: c, AB: a, AC: b },
        lignes: ['$BC^2 = AB^2 + AC^2$', `$AC^2 = ${c}^2 ${k ? '-' : '+'} ${a}^2$`, `$AC^2 = ${carre}$`, `$AC ${k ? '=' : '\\approx'} ${String(fin).replace('.', '{,}')}$`],
        pourquoi: [`L'hypoténuse est $[BC]$ : le carré de $AC$ s'obtient par une soustraction, $AC^2 = BC^2 - AB^2$. Un côté de l'angle droit est d'ailleurs toujours plus court que l'hypoténuse.`, `On calcule chaque carré avant de soustraire : $${c}^2 - ${a}^2$ n'est pas $(${c} - ${a})^2$.`, `$AC$ est le nombre positif dont le carré est $${b * b}$, et non la moitié de $${b * b}$.`][k],
        correction: `$AC^2 = ${c * c} - ${a * a} = ${b * b}$, donc $AC = ${b}$ cm.`,
        demande: 'Combien mesure $AC$, en centimètres ?', reponse: b, cible: 'AC',
        indice: 'Refais le calcul à partir de la ligne 1, en remplaçant chaque carré par sa valeur.', indice2: ['Compare le résultat de la copie avec $BC$ : quel côté doit être le plus long ?', 'Les puissances sont prioritaires sur la soustraction.', 'Contrôle la fin : quel nombre, multiplié par lui-même, donne $AC^2$ ?'][k]
      };
    },

    erreur_G1() {
      // Trois erreurs possibles : la ligne fausse est la 1re (côté mal choisi), la 2e (longueur mal lue) ou la 3e (calcul)
      const AM = rnd(2, 5), MB = rnd(2, 6, [AM]), k = rnd(2, 3), AB = AM + MB, BC = AB * k, MN = AM * k, fausse = rnd(1, 3), D = fausse === 3 ? AB : MB;
      return {
        type: 'relations', sujet: 'théorème de Thalès', intro: `$M$ est sur $[AB]$, $N$ est sur $[AC]$ et $(MN)$ est parallèle à $(BC)$. On sait que $AM = ${AM}$ cm, $MB = ${MB}$ cm et $BC = ${BC}$ cm. ${nom()} calcule $MN$.`, fausse, v: { AM, MB, AB, BC, MN },
        lignes: [`$${fr('AM', fausse === 1 ? 'MB' : 'AB')} = ${fr('MN', 'BC')}$`, `$${fr(AM, D)} = ${fr('MN', BC)}$`, `$MN = ${fausse === 3 ? G.formatFraction(AB * BC, AM) : G.formatFraction(AM * BC, MB)}$`],
        pourquoi: ['', `$[MB]$ n'est pas un côté du triangle $ABC$. Le côté qui correspond à $[AM]$ est $[AB]$, et $AB = ${AM} + ${MB} = ${AB}$ cm.`, `Le rapport utilise le côté entier : $AB = ${AM} + ${MB} = ${AB}$ cm, et non $MB$.`, `Le produit en croix donne $MN \\times ${AB} = ${AM} \\times ${BC}$. Il faut donc diviser par $${AB}$, et non par $${AM}$.`][fausse],
        correction: `$${fr(AM, AB)} = ${fr('MN', BC)}$, donc $MN = ${fr(`${AM} \\times ${BC}`, AB)} = ${MN}$ cm.`,
        demande: 'Combien mesure $MN$, en centimètres ?', reponse: MN, cible: 'MN',
        indice: 'Contrôle les côtés choisis, puis les longueurs, puis le calcul.', indice2: fausse === 3 ? 'Le triangle $AMN$ est à l\'intérieur du triangle $ABC$ : $MN$ est plus petit que $BC$.' : 'Les longueurs du triangle $ABC$ partent du sommet commun $A$.'
      };
    },

    erreur_G2() {
      // Trois travaux : mauvais quotient à la 1re ligne ou à la 2e, ou bon quotient mais mauvais angle à la 3e. On cherche AC ou AB
      const B = rnd(25, 65, [45]), C = 90 - B, BC = rnd(6, 15), fausse = rnd(1, 3), opp = Math.random() < 0.5, r1 = (x) => Math.round(x * 10) / 10;
      const AB = BC * Math.cos(B * Math.PI / 180), AC = BC * Math.sin(B * Math.PI / 180);
      const X = opp ? 'AC' : 'AB', [juste, copie] = opp ? [AC, AB] : [AB, AC], [bon, faux] = opp ? ['sin', 'cos'] : ['cos', 'sin'], cote = opp ? 'opposé' : 'adjacent';
      const quotient = `$\\${faux}(\\widehat{ABC}) = \\dfrac{${X}}{BC}$`, calcul = `$${X} = ${BC} \\times \\${faux}(${B}^\\circ) \\approx ${dec(r1(copie))}$`;
      return {
        type: 'relations', sujet: 'choisir cosinus ou sinus', intro: `Le triangle $ABC$ est rectangle en $A$, avec $BC = ${BC}$ cm et $\\widehat{ABC} = ${B}^\\circ$. ${nom()} calcule $${X}$, arrondi au dixième.`, fausse, v: { AB, AC, BC, ABC: B, ACB: C },
        lignes: fausse === 1 ? [quotient, `$\\${faux}(${B}^\\circ) = ${fr(X, BC)}$`, calcul]
          : fausse === 2 ? [{ t: 'Le côté $[BC]$ est en face de l\'angle droit : c\'est l\'hypoténuse.', c: null }, quotient, calcul]
            : [`$\\widehat{ACB} = 90 - ${B} = ${C}^\\circ$`, `$\\${faux}(\\widehat{ACB}) = \\dfrac{${X}}{BC}$`, calcul],
        pourquoi: fausse === 3 ? `La ligne 2 utilise l'angle $\\widehat{ACB}$, qui mesure $${C}^\\circ$. La ligne 3 prend $${B}^\\circ$, la mesure de l'autre angle aigu.`
          : `$[${X}]$ est le côté **${cote}** à l'angle $\\widehat{ABC}$ : le rapport « ${cote} sur hypoténuse » est le ${opp ? 'sinus' : 'cosinus'}.`,
        correction: fausse === 3 ? `$${X} = ${BC} \\times \\${faux}(${C}^\\circ) \\approx ${dec(r1(juste))}$ cm.` : `$\\${bon}(${B}^\\circ) = ${fr(X, BC)}$, donc $${X} = ${BC} \\times \\${bon}(${B}^\\circ) \\approx ${dec(r1(juste))}$ cm.`,
        demande: `Combien mesure $${X}$, en centimètres ?\n\n*Arrondir au dixième.*`, reponse: txt(r1(juste)), cible: X, arrondi: 0.05,
        indice: fausse === 3 ? 'Fais une figure et écris la mesure des deux angles aigus. Quel angle chaque ligne utilise-t-elle ?' : 'Sur une figure, repère l\'hypoténuse, le côté adjacent et le côté opposé à l\'angle donné.', indice2: 'Le cosinus utilise le côté adjacent, le sinus utilise le côté opposé.'
      };
    },

    erreur_G3() {
      // Trois erreurs possibles : ajouter le rapport aux côtés (ligne 1), multiplier l'aire par k (ligne 2), lire k² comme 2 × k (ligne 3)
      const a = rnd(2, 5), b = rnd(a + 1, 7), k = rnd(3, 5), S = a * b, i = rnd(0, 2), depart = `L'aire du rectangle est $${a} \\times ${b} = ${S}$ cm².`;
      return {
        type: 'relations', sujet: 'homothétie et aire', intro: `Un rectangle a des côtés de $${a}$ cm et $${b}$ cm. On lui applique une homothétie de rapport $${k}$. ${nom()} cherche l'aire de l'image.`, fausse: i + 1,
        lignes: [
          [{ t: `Les côtés de l'image mesurent $${a} + ${k} = ${a + k}$ cm et $${b} + ${k} = ${b + k}$ cm.`, c: `${a} + ${k} = ${k}*${a}` }, { t: 'Les angles ne changent pas : l\'image est aussi un rectangle.', c: null }, `L'aire de l'image est $${a + k} \\times ${b + k} = ${(a + k) * (b + k)}$ cm².`],
          [depart, { t: `Le rapport est $${k}$, donc l'aire est multipliée par $${k}$.`, c: `${k} = ${k}^2` }, `L'aire de l'image est $${k} \\times ${S} = ${k * S}$ cm².`],
          [depart, { t: `L'aire est multipliée par le carré du rapport, $${k}^2$.`, c: null }, { t: `$${k}^2 = 2 \\times ${k} = ${2 * k}$, donc l'aire de l'image est $${2 * k} \\times ${S} = ${2 * k * S}$ cm².`, c: `${k}^2 = 2*${k}` }]
        ][i],
        pourquoi: [`Une homothétie de rapport $${k}$ **multiplie** chaque longueur par $${k}$ : on n'ajoute pas $${k}$ cm.`, `La longueur **et** la largeur sont multipliées par $${k}$ : l'aire est multipliée par $${k}^2$, et non par $${k}$.`, `$${k}^2$ veut dire $${k} \\times ${k}$, et non $2 \\times ${k}$.`][i],
        correction: i ? `$${k}^2 = ${k * k}$, donc l'aire de l'image est $${k * k} \\times ${S} = ${k * k * S}$ cm².` : `Les côtés de l'image mesurent $${k} \\times ${a} = ${k * a}$ cm et $${k} \\times ${b} = ${k * b}$ cm. Son aire est $${k * a} \\times ${k * b} = ${k * k * S}$ cm².`,
        demande: 'Quelle est l\'aire de l\'image, en cm² ?', reponse: k * k * S, cible: `${k}^2*${S}`,
        indice: 'Fais un croquis du rectangle et de son image. Que deviennent les côtés ? Et l\'aire ?', indice2: `Cherche toi-même les deux côtés de l'image, puis son aire. Le rectangle de départ mesure $${a}$ cm sur $${b}$ cm, et le rapport est $${k}$. Compare ensuite avec chaque ligne.`
      };
    },

    erreur_G4() {
      // Trois erreurs possibles : prendre le diamètre pour le rayon (ligne 1), écrire la formule de l'aire (ligne 2), lire r³ comme 3 × r (ligne 3)
      const r = 3 * rnd(2, 5), k = 4 * r ** 3 / 3, i = rnd(0, 2), rayon = `$r = ${2 * r} \\div 2 = ${r}$`, V = '$V = \\dfrac{4}{3} \\times \\pi \\times ';
      return {
        type: 'relations', sujet: 'volume d\'une boule', intro: `Une boule a un diamètre de $${2 * r}$ cm. ${nom()} calcule son volume.`, fausse: i + 1, v: { r, V: k * Math.PI },
        lignes: [
          [`$r = ${2 * r}$`, `${V}${2 * r}^3$`, `${V}${G.formatThousands(8 * r ** 3)}$`, `$V = ${G.formatThousands(8 * k)}\\pi$`],
          [rayon, `$V = 4 \\times \\pi \\times ${r}^2$`, `$V = 4 \\times \\pi \\times ${r * r}$`, `$V = ${4 * r * r}\\pi$`],
          [rayon, `${V}${r}^3$`, `${V}${3 * r}$`, `$V = ${4 * r}\\pi$`]
        ][i],
        pourquoi: [`$${2 * r}$ cm est le **diamètre** de la boule. Le rayon en est la moitié.`, '$4 \\times \\pi \\times r^2$ est l\'aire de la sphère. Le volume de la boule est $\\dfrac{4}{3} \\times \\pi \\times r^3$.', `$${r}^3 = ${r} \\times ${r} \\times ${r} = ${G.formatThousands(r ** 3)}$, et non $3 \\times ${r}$.`][i],
        correction: `Le rayon est $${2 * r} \\div 2 = ${r}$ cm. Le volume est $\\dfrac{4}{3} \\times \\pi \\times ${r}^3 = \\dfrac{4}{3} \\times \\pi \\times ${G.formatThousands(r ** 3)} = ${G.formatThousands(k)}\\pi$ cm³.`,
        demande: 'Le volume exact s\'écrit $k\\pi$ cm³. Combien vaut $k$ ?', reponse: k, cible: `4*${r}^3/3`,
        indice: 'Vérifie chaque ligne à part : le rayon, la formule, puis le calcul du cube.', indice2: `Refais le calcul toi-même. Quel est le rayon ? Quelle formule donne un volume ? Que vaut le cube du rayon ? Compare ensuite avec chaque ligne.`
      };
    },

    erreur_G5() {
      // Trois erreurs possibles : rapport mesuré depuis la base (ligne 1), volume multiplié par k (ligne 2), cube pris pour un triple (ligne 3)
      const i = rnd(0, 2), n = i ? pick([2, 3]) : 3, W = i === 2 && n === 2 ? 3 * rnd(1, 3) : rnd(2, 9), V = W * n ** 3, rapport = `La petite pyramide est une réduction de rapport $${fr(1, n)}$.`;
      return {
        type: 'relations', sujet: 'réduction et volume', intro: `Une pyramide a un volume de $${V}$ cm³. On la coupe par un plan parallèle à la base, ${n === 2 ? 'à mi-hauteur' : 'au tiers de la hauteur en partant du sommet'}. ${nom()} calcule le volume de la petite pyramide.`, fausse: i + 1,
        lignes: [
          [{ t: `La petite pyramide est une réduction de rapport $1 - ${fr(1, 3)} = ${fr(2, 3)}$.`, c: '1/3 = 2/3' }, { t: `Son volume est $${V} \\times \\left(${fr(2, 3)}\\right)^3$ cm³.`, c: null }, { t: `Son volume est $${V} \\times ${fr(8, 27)} = ${8 * W}$ cm³.`, c: null }],
          [{ t: rapport, c: `1/${n} = 1/${n}` }, { t: `Son volume est $${V} \\times ${fr(1, n)}$ cm³.`, c: `${V}/${n} = ${W}` }, { t: `Son volume est $${V / n}$ cm³.`, c: `${V}/${n} = ${W}` }],
          [{ t: rapport, c: `1/${n} = 1/${n}` }, { t: `Son volume est $${V} \\times \\left(${fr(1, n)}\\right)^3$ cm³.`, c: null }, { t: `$\\left(${fr(1, n)}\\right)^3 = ${fr(1, 3 * n)}$, donc son volume est $${V} \\times ${fr(1, 3 * n)} = ${V / (3 * n)}$ cm³.`, c: `1/${n}^3 = 1/${3 * n}` }]
        ][i],
        pourquoi: [`Le plan est au tiers de la hauteur **en partant du sommet** : la hauteur de la petite pyramide est le tiers de celle de la grande, donc le rapport est $${fr(1, 3)}$.`, `Les trois dimensions sont réduites : le volume est multiplié par $\\left(${fr(1, n)}\\right)^3 = ${fr(1, n ** 3)}$.`, `$\\left(${fr(1, n)}\\right)^3 = ${fr(1, n)} \\times ${fr(1, n)} \\times ${fr(1, n)} = ${fr(1, n ** 3)}$ : on multiplie le nombre par lui-même, on ne le divise pas par $3$.`][i],
        correction: `$${V} \\times ${fr(1, n ** 3)} = ${W}$ cm³.`,
        demande: 'Quel est le volume de la petite pyramide, en cm³ ?', reponse: W, cible: `${V}/${n}^3`,
        indice: 'Refais le calcul toi-même : quel est le rapport de la réduction, mesuré depuis le sommet ? Combien de dimensions change-t-elle ?', indice2: 'Dans une réduction de rapport $k$, les volumes sont multipliés par $k^3 = k \\times k \\times k$. Compare ensuite avec chaque ligne.'
      };
    },

    erreur_G6() {
      // Trois erreurs possibles : l'angle d'un sommet au suivant (ligne 1), le nombre de rangs (ligne 2), une addition à la place d'une multiplication (ligne 3)
      const cas = rnd(1, 3), [n, nomPoly] = pick([[5, 'pentagone'], [6, 'hexagone'], [9, 'ennéagone'], [10, 'décagone']].concat(cas > 1 ? [[8, 'octogone']] : []));
      const u = 360 / n, m = rnd(2, Math.min(5, n - 2)), i = rnd(0, n - 1 - m), S = 'ABCDEFGHIJ'.slice(0, n), A = S[i], B = S[i + m], oubli = Math.random() < 0.5;
      const [tour, parts] = cas > 1 ? [360, n] : oubli ? [360, n - 1] : [180, n], w = tour / parts, r = cas === 2 ? m + 1 : m, faux = cas === 3 ? w + m : r * w;
      return {
        type: 'relations', sujet: 'rotation et polygone régulier', intro: `Un ${nomPoly} régulier $${S}$ a pour centre $O$. Ses sommets sont nommés dans le sens anti-horaire. ${nom()} cherche l'angle de la rotation de centre $O$ qui transforme $${A}$ en $${B}$, dans ce sens.`, fausse: cas,
        lignes: [
          { t: `Autour de $O$, il y a $${parts}$ angles égaux. D'un sommet au suivant, on tourne de $${tour} \\div ${parts} = ${w}^\\circ$.`, c: `${w} = 360/${n}` },
          { t: `De $${A}$ à $${B}$, on avance de $${r}$ rangs.`, c: `${r} = ${i + m}-${i}` },
          { t: `L'angle de la rotation est $${cas === 3 ? `${w} + ${m}` : `${r} \\times ${w}`} = ${faux}^\\circ$.`, c: `${faux} = ${r}*${w}` }
        ],
        pourquoi: [oubli ? `Un ${nomPoly} a $${n}$ sommets, donc il y a $${n}$ angles égaux autour de $O$ : il ne faut pas oublier celui qui ramène au premier sommet.` : 'Un tour complet mesure $360^\\circ$, et non $180^\\circ$.',
          `On compte un rang à chaque passage d'un sommet au suivant : $${A}$, le point de départ, ne compte pas. On avance donc de $${m}$ rangs.`,
          `On tourne de $${u}^\\circ$ **à chaque rang** : on répète $${m}$ fois le même angle. C'est une multiplication, pas une addition.`][cas - 1],
        correction: `D'un sommet au suivant, on tourne de $360 \\div ${n} = ${u}^\\circ$. De $${A}$ à $${B}$, on avance de $${m}$ rangs : $${m} \\times ${u} = ${m * u}^\\circ$.`,
        demande: 'Quel est l\'angle de cette rotation, en degrés ?', reponse: m * u, cible: `${m}*360/${n}`,
        indice: 'Place les sommets sur un cercle, puis contrôle chaque ligne à part : les angles égaux, le nombre de rangs, le dernier calcul.',
        indice2: `Pose un doigt sur $${A}$ et avance d'un sommet à la fois jusqu'à $${B}$. De combien tourne-t-on à chaque fois ?`
      };
    },

    erreur_G7() {
      // Trois erreurs possibles : un côté qui n'est pas homologue (ligne 1), le même écart ajouté à chaque côté (ligne 2), un quotient retourné (ligne 3)
      let a, b, c, k;
      do {
        [a, b, c] = G.shuffle(pick([[4, 6, 8], [5, 6, 9], [6, 8, 10], [6, 9, 12], [6, 10, 12], [4, 10, 12], [8, 9, 12], [8, 10, 12], [9, 12, 15]]));
        k = pick([1.5, 2, 2.5]);
      } while (k === 1.5 && b % 3);
      const i = rnd(0, 2), d = a * k, [X, x] = i ? ['LM', b] : ['KM', c];
      const lignes = i === 1
        ? [{ t: `De $[KL]$ à $[RS]$, la longueur augmente de $${dec(d)} - ${a} = ${dec(d - a)}$ cm.`, c: `${d} - ${a} = ${d - a}` }, { t: `Chaque côté de $RST$ mesure donc $${dec(d - a)}$ cm de plus que le côté de $KLM$ qui lui correspond.`, c: `ST = LM + ${d - a}` }, `$ST = ${b} + ${dec(d - a)} = ${dec(b + d - a)}$`]
        : [{ t: `$[ST]$ correspond à $[${X}]$, donc $${fr('RS', 'KL')} = ${fr('ST', X)}$.`, c: `RS/KL = ST/${X}` }, `$${fr(dec(d), a)} = ${fr('ST', x)}$`, i ? `$ST = ${fr(`${b} \\times ${a}`, dec(d))} = ${dec(b / k)}$` : `$ST = ${fr(`${c} \\times ${dec(d)}`, a)} = ${dec(c * k)}$`];
      return {
        type: 'relations', sujet: 'triangles semblables', intro: `Les triangles $KLM$ et $RST$ sont semblables. Leurs noms sont écrits dans l'ordre des sommets homologues. On sait que $KL = ${a}$ cm, $LM = ${b}$ cm, $KM = ${c}$ cm et $RS = ${dec(d)}$ cm. ${nom()} cherche $ST$.`, fausse: i + 1, v: { KL: a, LM: b, KM: c, RS: d, ST: b * k },
        lignes,
        pourquoi: ['Dans les noms $KLM$ et $RST$, $S$ correspond à $L$, et $T$ correspond à $M$. Le côté $[ST]$ correspond donc à $[LM]$, et non à $[KM]$.', 'Les longueurs de deux triangles semblables sont **proportionnelles** : on les multiplie toutes par un même nombre, on n\'ajoute pas.', `La ligne 2 donne $ST \\times ${a} = ${b} \\times ${dec(d)}$. Il faut donc diviser par $${a}$, et non par $${dec(d)}$.`][i],
        correction: `$[ST]$ correspond à $[LM]$, donc $${fr(dec(d), a)} = ${fr('ST', b)}$, et $ST = ${fr(`${b} \\times ${dec(d)}`, a)} = ${dec(b * k)}$ cm.`,
        demande: 'Combien mesure $ST$, en centimètres ?', reponse: txt(b * k), cible: 'ST',
        indice: 'Contrôle chaque ligne à part : les côtés associés, la règle utilisée, puis le calcul.', indice2: `Cherche toi-même $ST$. Quel côté de $KLM$ lui correspond ? Par quel nombre multiplie-t-on $${a}$ pour obtenir $${dec(d)}$ ? Compare ensuite avec chaque ligne.`
      };
    },

    erreur_Org1() {
      // Quatre erreurs possibles : la ligne fausse est la 1re (x mal remplacé), la 2e (carré mal calculé, deux façons) ou la 3e (priorité oubliée)
      const x = -rnd(2, 5), c = x * x, a = rnd(2, 5), b = rnd(2, 9), k = a + rnd(2, 6), cas = pick([0, 0, 1, 2, 3, 3]);
      const [formule, f, fausse, lignes, pourquoi, correction, indice, indice2] = [
        () => [`x^2 + ${b}x`, (t) => t * t + b * t, 1, [`(${x})^2 + ${b} - ${-x}`, `${c} + ${b} - ${-x}`, `${c + b + x}`],
          `$${b}x$ veut dire $${b} \\times x$ : on multiplie $${b}$ par $${x}$, écrit entre parenthèses.`, `(${x})^2 + ${b} \\times (${x}) = ${c} - ${-b * x}`,
          'Remplace $x$ toi-même dans la formule : où faut-il des parenthèses ?', `Quelle opération y a-t-il entre $${b}$ et $x$ dans $${b}x$ ?`],
        () => [`${a}x^2 - ${b}`, (t) => a * t * t - b, 2, [`${a} \\times (${x})^2 - ${b}`, `(${a * x})^2 - ${b}`, `${a * a * c - b}`],
          `Le carré ne porte que sur $${x}$ : on calcule $(${x})^2 = ${c}$, puis on multiplie par $${a}$.`, `${a} \\times ${c} - ${b}`,
          'Dans $' + a + 'x^2$, sur quoi porte l\'exposant ?', 'Les puissances sont prioritaires sur la multiplication.'],
        () => [`${a}x^2 - ${b}`, (t) => a * t * t - b, 2, [`${a} \\times (${x})^2 - ${b}`, `${a} \\times (${-c}) - ${b}`, `${-a * c - b}`],
          `$(${x})^2 = (${x}) \\times (${x}) = ${c}$ : le produit de deux nombres négatifs est positif.`, `${a} \\times ${c} - ${b}`,
          'Contrôle le calcul du carré.', 'Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même : pense à la règle des signes.'],
        () => [`${k} - ${a}x^2`, (t) => k - a * t * t, 3, [`${k} - ${a} \\times (${x})^2`, `${k} - ${a} \\times ${c}`, `${k - a} \\times ${c} = ${(k - a) * c}`],
          `La multiplication est prioritaire sur la soustraction : on calcule d'abord $${a} \\times ${c} = ${a * c}$.`, `${k} - ${a} \\times ${c} = ${k} - ${a * c}`,
          'Contrôle chaque ligne en refaisant le calcul de la précédente.', 'Dans quel ordre fait-on une soustraction et une multiplication ?']
      ][cas](), y = f(x);
      return {
        type: 'relations', sujet: 'calculer une image', intro: `Soit $f(x) = ${formule}$. ${nom()} calcule l'image de $${x}$.`, fausse, lignes: lignes.map((l) => `$f(${x}) = ${l}$`), v: { f },
        pourquoi, correction: `$f(${x}) = ${correction} = ${y}$.`,
        demande: `Quelle est l'image de $${x}$ par $f$ ?`, reponse: y, cible: String(y), indice, indice2
      };
    },

    erreur_Org2() {
      // 0 : valeur répétée écrite une seule fois ; 1 : série non rangée ; 2 : une seule des deux valeurs centrales ; 3 : division avant l'addition
      const cas = pick([0, 0, 1, 2, 3, 3]);
      let s, l, a, b, m;
      do {
        let x = rnd(2, 9);
        s = [x, ...[1, 2, 3, 4, 5].map(() => (x += rnd(1, 4)))];
        if (!cas) { const i = pick([0, 1, 3, 4]); s[i + 1] = s[i]; }
        l = cas < 2 ? G.shuffle(s.slice()) : s;
        [a, b] = [s[2], s[3]]; m = (a + b) / 2;
      } while ((cas < 2 && [a, b, m].includes((l[2] + l[3]) / 2)) || (s[0] + s[5]) / 2 === m || s.reduce((p, q) => p + q) === 6 * m);
      const u = s.filter((v, i) => v !== s[i - 1]), n = '$6$ valeurs', milieux = { t: `Les deux valeurs du milieu sont $${l[2]}$ et $${l[3]}$.`, c: `(${l[2]} + ${l[3]})/2 = m` };
      return {
        type: 'relations', sujet: 'médiane d\'une série paire', intro: `Voici une série de six valeurs : $${l.join('$ ; $')}$. ${nom()} cherche la médiane.`, fausse: [1, 2, 2, 3][cas], v: { m },
        lignes: [
          [{ t: `Dans l'ordre croissant : $${u.join('$ ; $')}$.`, c: `${u.length} = 6` }, { t: 'La valeur du milieu est la troisième.', c: null }, { t: `La médiane est $${u[2]}$.`, c: `m = ${u[2]}` }],
          [{ t: `Il y a ${n}, et $6 \\div 2 = 3$.`, c: '6/2 = 3' }, milieux, `$(${l[2]} + ${l[3]}) \\div 2 = ${dec((l[2] + l[3]) / 2)}$`],
          [{ t: `La série est rangée. Il y a ${n}, et $6 \\div 2 = 3$.`, c: '6/2 = 3' }, { t: `La médiane est la troisième valeur : $${a}$.`, c: `m = ${a}` }],
          [{ t: `La série est rangée. Il y a ${n}, et $6 \\div 2 = 3$.`, c: '6/2 = 3' }, milieux, { t: `La médiane est $${a} + ${b} \\div 2 = ${dec(a + b / 2)}$.`, c: `m = ${a + b / 2}` }]
        ][cas],
        pourquoi: [
          `Une valeur apparaît deux fois dans la série : il faut l'écrire deux fois. Il manque ici une valeur sur six.`,
          `La liste n'est pas rangée. On cherche le milieu de la série **dans l'ordre croissant**.`,
          `Avec $${a}$, il y aurait deux valeurs avant et trois après. La série se partage **entre** la 3e et la 4e valeur.`,
          `Sans parenthèses, la division passe avant l'addition : seul $${b}$ a été divisé par $2$. La médiane doit être entre $${a}$ et $${b}$.`
        ][cas],
        correction: `${cas < 2 ? `Dans l'ordre croissant : $${s.join('$ ; $')}$. ` : ''}On prend le milieu de $${a}$ et de $${b}$ : $(${a} + ${b}) \\div 2 = ${dec(m)}$.`,
        demande: 'Quelle est la médiane de cette série ?', reponse: txt(m), cible: 'm',
        indice: 'Combien de valeurs de la série y a-t-il de chaque côté de la réponse proposée ?', indice2: 'Quand l\'effectif est pair, la médiane est au milieu des deux valeurs centrales de la série **rangée**.'
      };
    },

    erreur_Org3() {
      // Deux travaux, trois erreurs chacun : la ligne fausse est la 1re, la 2e ou la 3e
      const fausse = rnd(1, 3);
      if (Math.random() < 0.5) {
        // 1 et 2 : le signe - d'une coordonnée de A est oublié dans la soustraction ; 3 : quotient renversé. n et d : écarts écrits par l'élève
        const a = rnd(2, 5); let h, x1, y1, n, d;
        do {
          h = rnd(2, fausse === 1 ? 8 : 4); x1 = fausse === 1 ? -rnd(1, 3) : rnd(1, 3); y1 = fausse === 2 ? -rnd(1, 8) : rnd(1, 9);
          n = a * h + (fausse === 2 ? 2 * y1 : 0); d = h + (fausse === 1 ? 2 * x1 : 0);
        } while (d < 2 || n < 1 || n % d);
        const x2 = x1 + h, y2 = y1 + a * h;
        return {
          type: 'relations', sujet: 'coefficient directeur', intro: `La droite de la fonction affine $f : x \\mapsto ax + b$ passe par $A(${x1} ; ${y1})$ et $B(${x2} ; ${y2})$. ${nom()} cherche $a$.`, fausse, v: { a },
          lignes: [{ t: `Les abscisses augmentent de $${x2} - ${Math.abs(x1)} = ${d}$.`, c: `${x2}-(${x1}) = ${d}` }, { t: `Les ordonnées augmentent de $${y2} - ${Math.abs(y1)} = ${n}$.`, c: `${y2}-(${y1}) = ${n}` },
            fausse === 3 ? `$a = ${fr(d, n)} = ${G.formatFraction(d, n)}$` : `$a = ${fr(n, d)} = ${n / d}$`],
          pourquoi: {
            1: `L'abscisse de $A$ est négative : de $${x1}$ à $${x2}$, on avance de $${x2} - ${par(x1)} = ${h}$.`,
            2: `L'ordonnée de $A$ est négative : de $${y1}$ à $${y2}$, on monte de $${y2} - ${par(y1)} = ${a * h}$.`,
            3: 'Le coefficient directeur dit de combien $f(x)$ augmente quand $x$ augmente de $1$ : c\'est la différence des **ordonnées** divisée par celle des abscisses.'
          }[fausse],
          correction: `$a = ${fr(a * h, h)} = ${a}$.`,
          demande: 'Combien vaut $a$ ?', reponse: a, cible: 'a',
          indice: fausse === 3 ? 'Teste la valeur trouvée : en avançant de $1$ vers la droite, de combien monte-t-on ?' : 'Place $A$ et $B$ dans un repère. De combien avance-t-on ? De combien monte-t-on ?',
          indice2: fausse === 3 ? '$a = \\frac{y_B - y_A}{x_B - x_A}$.' : 'Retirer un nombre négatif, c\'est ajouter son opposé.'
        };
      }
      // 1 : coordonnées de A échangées ; 2 : opération contraire oubliée ; 3 : signe - oublié dans le résultat
      const a = rnd(2, 5); let x1, p, b;
      do { x1 = rnd(1, 3); p = a * x1; b = fausse === 3 ? -rnd(1, p - 1) : rnd(-6, 6, [0]); } while (p + b === x1 || (fausse === 1 && p + b < 1)); // coordonnées égales : les échanger ne changerait rien
      const y1 = p + b, L1 = `$${y1} = ${a} \\times ${x1} + b$`;
      return {
        type: 'relations', sujet: 'ordonnée à l\'origine', intro: `La droite de la fonction affine $f : x \\mapsto ${a}x + b$ passe par $A(${x1} ; ${y1})$. ${nom()} cherche $b$.`, fausse, v: { b },
        lignes: { 1: [`$${x1} = ${a} \\times ${y1} + b$`, `$b = ${x1} - ${a * y1}$`, `$b = ${x1 - a * y1}$`], 2: [L1, `$b = ${y1} + ${p}$`, `$b = ${y1 + p}$`], 3: [L1, `$b = ${y1} - ${p}$`, `$b = ${-b}$`] }[fausse],
        pourquoi: {
          1: `L'abscisse de $A$ est $${x1}$ et son image est l'ordonnée $${y1}$ : ces deux nombres ont été échangés.`,
          2: `Pour isoler $b$, on **soustrait** $${p}$ aux deux membres.`,
          3: `On retire $${p}$, qui est plus grand que $${y1}$ : le résultat est négatif.`
        }[fausse],
        correction: `${L1}, donc $b = ${y1} - ${p} = ${b}$.`,
        demande: 'Combien vaut $b$ ?', reponse: b, cible: 'b',
        indice: fausse === 1 ? `Dans $A(${x1} ; ${y1})$, quel nombre est l'abscisse ? Lequel est son image par $f$ ?` : 'Remplace $b$ par la valeur trouvée dans la première ligne.',
        indice2: { 1: 'Remplace $x$ par l\'abscisse de $A$ : le résultat doit être son ordonnée.', 2: 'Le contraire d\'ajouter est soustraire.', 3: 'Refais la dernière soustraction : quel est le signe du résultat ?' }[fausse]
      };
    },

    erreur_Org4() {
      // 0 : le tableau aurait n + n cases ; 1 : probabilités ajoutées ; 2 : division par les cases défavorables. La ligne fausse est la 1re, la 2e ou la 3e.
      const cas = rnd(0, 2);
      let r, n;
      do { r = rnd(1, 4); n = rnd(r + 1, 9); } while (!cas && (n < 3 || r * r >= 2 * n));
      const N = n * n, R = r * r, simple = (a, b, g = G.gcd(a, b)) => (g > 1 ? ` = ${fr(a / g, b / g)}` : '');
      const rouges = `« Rouge, rouge » occupe $${r} \\times ${r} = ${R}$ ${R > 1 ? 'cases' : 'case'}.`;
      return Object.assign({
        type: 'relations', sujet: 'deux tirages successifs', intro: `Une urne contient $${n}$ boules, dont $${r}$ ${r > 1 ? 'rouges' : 'rouge'}. On tire une boule, on la remet, puis on en tire une autre. ${nom()} cherche la probabilité d'obtenir deux fois une rouge.`, fausse: cas + 1, v: { p: R / N },
        demande: 'Quelle est cette probabilité ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*', reponse: qa(R, N), cible: 'p'
      }, [{
        lignes: [{ t: `On numérote les boules. Le tableau à double entrée des deux tirages a $${n} + ${n} = ${2 * n}$ cases.`, c: `${n}*${n} = ${2 * n}` }, rouges, `$p = ${fr(R, 2 * n)}${simple(R, 2 * n)}$`],
        pourquoi: `Il y a une ligne par boule du premier tirage, une colonne par boule du second. Le tableau a donc $${n}$ lignes de $${n}$ cases : $${n} \\times ${n} = ${N}$ cases.`,
        correction: `$p = ${fr(R, N)}${simple(R, N)}$.`,
        indice: 'Refais chaque ligne à partir d\'un dessin du tableau à double entrée.', indice2: 'Combien de lignes, combien de colonnes ? Combien de cases en tout, et combien pour « rouge, rouge » ?'
      }, {
        lignes: [{ t: `À chaque tirage, la probabilité d'obtenir une rouge est $${fr(r, n)}$.`, c: `${r}/${n} = ${r}/${n}` }, { t: `Pour deux tirages, on ajoute : $p = ${fr(r, n)} + ${fr(r, n)}$.`, c: `p = ${r}/${n}+${r}/${n}` }, `$p = ${G.formatFraction(2 * r, n)}$`],
        pourquoi: `Obtenir une rouge **et encore** une rouge est plus rare qu'en obtenir une seule. Un tableau à double entrée a $${n} \\times ${n} = ${N}$ cases équiprobables, dont $${r} \\times ${r} = ${R}$ pour « rouge, rouge ».`,
        correction: `$p = ${fr(R, N)}${simple(R, N)}$.`,
        indice: 'Le résultat doit-il être plus grand ou plus petit que la probabilité d\'un seul succès ?', indice2: 'Imagine un tableau à double entrée : combien de cases en tout, et combien pour « rouge, rouge » ?'
      }, {
        lignes: [`On numérote les boules. Le tableau à double entrée des deux tirages a $${n} \\times ${n} = ${N}$ cases équiprobables.`, rouges, `$p = ${fr(R, N - R)}${simple(R, N - R)}$`],
        pourquoi: `Une probabilité compare les cases qui conviennent à **toutes** les cases. Ici, on a divisé par les $${N - R}$ cases qui ne conviennent pas.`,
        correction: `$p = ${fr(R, N)}${simple(R, N)}$.`,
        indice: 'Fais un dessin du tableau à double entrée, puis vérifie chaque nombre de cases.', indice2: 'Dans une probabilité, qu\'écrit-on au numérateur ? Et au dénominateur ?'
      }][cas]);
    },

    erreur_Algo() {
      // La ligne fausse est la 1re (total des rotations), la 2e ou la 3e. Un travail de trois lignes peut avoir son erreur à n'importe laquelle.
      const fausse = rnd(1, 3), cas = fausse === 1 ? 'somme' : pick(fausse === 2 ? ['angle', 'demi', 'virages'] : ['angle', 'retour']), trois = rnd(0, fausse === 1 ? 5 : 1) > 0; // autant de travaux de deux lignes faux à la 1re qu'à la 2e
      const n = pick({ demi: [3, 5, 6, 9, 10, 12], virages: [5, 6, 9, 10] }[cas] || [3, 5, 6, 8, 9, 10, 12]), pas = pick([30, 40, 50, 60].filter((c) => c * n <= 540));
      const nomPoly = { 3: 'triangle équilatéral', 5: 'pentagone régulier', 6: 'hexagone régulier', 8: 'octogone régulier', 10: 'décagone régulier' }[n] || `polygone régulier à $${n}$ côtés`;
      const i = 180 - 360 / n, S = 180 * (n - 2), a = 360 / n, tourne = (x, calcul = '') => ({ t: `À chaque sommet, le lutin doit donc tourner de $${calcul}${x}^\\circ$.`, c: `${x} = 360/${n}` });
      const fois = { t: `Le lutin tourne $${n}$ fois, toujours du même angle.`, c: `${n} = ${n}` }, tour = { t: 'Quand le tracé se referme, le lutin a fait un tour complet, soit $360^\\circ$.', c: '360 = 360' }, angles = { t: `Les angles de ce polygone mesurent $${i}^\\circ$.`, c: `180-360/${n} = ${i}` };
      const partage = `Le lutin tourne $${n}$ fois du même angle, et $360 \\div ${n} = ${a}$. À chaque sommet, il tourne de $${a}^\\circ$.`;
      const [lignes, pourquoi, correction] = {
        somme: [[{ t: `En tout, le lutin tourne de la somme des angles du polygone, soit $${S}^\\circ$.`, c: `${S} = 360` }, tourne(i, `${S} \\div ${n} = `), ...(trois ? [{ t: `Dans la boucle, il faut écrire « tourner de $${i}$ degrés ».`, c: `${i} = 360/${n}` }] : [])],
          'Quand le tracé se referme, le lutin a fait un seul tour complet : il a tourné de $360^\\circ$ en tout, quel que soit le polygone.', partage],
        angle: [[...(fausse === 3 ? [fois] : []), angles, tourne(i), ...(fausse === 2 && trois ? [{ t: `En tout, il tourne de $${n} \\times ${i} = ${S}^\\circ$.`, c: `${S} = 360` }] : [])],
          'Le lutin tourne de l\'angle **extérieur** : celui dont il dévie par rapport à sa ligne droite.', `Il tourne de $180 - ${i} = ${a}^\\circ$. On vérifie : après un tour complet, $${n} \\times ${a} = 360^\\circ$.`],
        demi: [[fois, { t: 'Quand le tracé se referme, le lutin a fait un demi-tour, soit $180^\\circ$.', c: '180 = 360' }, tourne(180 / n, `180 \\div ${n} = `)],
          'Quand le tracé se referme, le lutin regarde de nouveau dans la direction de départ : il a fait un tour complet, soit $360^\\circ$.', partage],
        virages: [[tour, { t: `Le lutin tourne $${n - 1}$ fois, car il ne tourne pas au point de départ.`, c: `${n - 1} = ${n}` }, tourne(360 / (n - 1), `360 \\div ${n - 1} = `)],
          `Le bloc « tourner » est dans la boucle : il est exécuté à chaque passage, donc $${n}$ fois.`, partage],
        retour: [[tour, { t: `On partage ce total entre les $${n}$ sommets, en calculant $360 \\div ${n}$.`, c: `360/${n} = ${a}` }, tourne(i, `180 - 360 \\div ${n} = `)],
          `Le quotient $360 \\div ${n} = ${a}$ est déjà l'angle dont le lutin tourne. En le soustrayant de $180$, on trouve l'angle entre deux côtés du polygone.`, partage]
      }[cas];
      return {
        type: 'relations', sujet: 'tracer un polygone', intro: `${nom()} écrit un script Scratch pour tracer un ${nomPoly} : répéter $${n}$ fois « avancer de $${pas}$ » et « tourner de … degrés ».`, fausse,
        lignes, pourquoi, correction,
        demande: 'De combien de degrés le lutin doit-il tourner à chaque sommet ?', reponse: a, cible: `360/${n}`,
        indice: 'Mets-toi à la place du lutin et marche le long du polygone.', indice2: 'Refais le trajet côté après côté : combien de fois tourne-t-il, et de combien de degrés en tout ?'
      };
    },

    erreur_3T1() {
      const a = rnd(2, 12), b = rnd(2, 9), k = rnd(2, 5), cas = rnd(1, 3);
      const debut = (f) => ({ type: 'relations', sujet: 'formule de tableur', intro: `Dans un tableur, A2 contient $${a}$, B2 contient $${b}$ et C2 contient la formule \`${f}\`. Voici le raisonnement ${de(nom())}.`, fausse: cas, demande: 'Quel nombre s\'affiche dans C2 ?', indice: 'Vérifie les lignes dans l\'ordre : la formule est-elle bien recopiée avec les nombres ? Les opérations sont-elles justes, et dans le bon ordre ?' });
      if (cas === 1) { // parenthèses oubliées dès la première ligne
        const v = (a + b) * k;
        return Object.assign(debut(`=(A2+B2)*${k}`), {
          lignes: [{ t: `Le tableur calcule $${a} + ${b} \\times ${k}$.`, c: `${a}+${b}*${k} = ${v}` }, { t: `Il commence par $${b} \\times ${k} = ${b * k}$.`, c: `${a}+${b * k} = ${v}` }, { t: `C2 affiche $${a} + ${b * k} = ${a + b * k}$.`, c: `${a + b * k} = ${v}` }],
          pourquoi: 'Les parenthèses de la formule ont disparu : le tableur calcule d\'abord ce qu\'elles contiennent.',
          correction: `$(${a} + ${b}) \\times ${k} = ${a + b} \\times ${k} = ${v}$.`, reponse: v, cible: `(${a}+${b})*${k}`, indice2: 'Compare la formule et la première ligne signe par signe.'
        });
      }
      if (cas === 3) { // soustraction retournée pour éviter un nombre négatif
        const c = Math.max(2, b * k - rnd(1, 9)), v = c - b * k;
        return Object.assign(debut(`=A2-B2*${k}`), {
          intro: `Dans un tableur, A2 contient $${c}$, B2 contient $${b}$ et C2 contient la formule \`=A2-B2*${k}\`. Voici le raisonnement ${de(nom())}.`,
          lignes: [{ t: `Le tableur calcule $${c} - ${b} \\times ${k}$.`, c: `${c}-${b}*${k} = ${v}` }, { t: `Il commence par $${b} \\times ${k} = ${b * k}$.`, c: `${b}*${k} = ${b * k}` }, { t: `C2 affiche $${b * k} - ${c} = ${-v}$.`, c: `${b * k}-${c} = ${v}` }],
          pourquoi: 'On n\'échange pas les deux nombres d\'une soustraction : ici, le résultat est négatif.',
          correction: `$${c} - ${b * k} = ${v}$.`, reponse: v, cible: `${c}-${b}*${k}`, indice2: 'Dans une soustraction, a-t-on le droit d\'échanger les deux nombres ?'
        });
      }
      return Object.assign(debut(`=A2+B2*${k}`), {
        lignes: [{ t: `Le tableur calcule $${a} + ${b} \\times ${k}$.`, c: `${a}+${b}*${k} = ${a + b * k}` }, { t: `Il commence par $${a} + ${b} = ${a + b}$.`, c: `(${a}+${b})*${k} = ${a + b * k}` }, { t: `C2 affiche $${a + b} \\times ${k} = ${(a + b) * k}$.`, c: `${(a + b) * k} = ${a + b * k}` }],
        pourquoi: 'Un tableur respecte les priorités opératoires : il effectue d\'abord la multiplication.',
        correction: `$${a} + ${b * k} = ${a + b * k}$. Pour additionner d'abord, il faudrait écrire \`=(A2+B2)*${k}\`.`,
        reponse: a + b * k, cible: `${a}+${b}*${k}`, indice2: 'L\'étoile représente la multiplication.'
      });
    }
  });
})();
