/**
 * Deux formes d'exercices sur la méthode plutôt que sur le seul résultat :
 * - « Remettre dans l'ordre » : une démonstration, une rédaction ou un programme Python dont les étapes sont mélangées ;
 * - « Comparer deux méthodes » : deux solutions justes côte à côte, une valeur à compléter, puis quand choisir l'une ou l'autre.
 *
 * Chaque méthode ['methode_' + id](palier) renvoie un exercice, ou null si le palier n'est pas prévu ; generateForChapter
 * (js/generatorsCore.js) en tire une partie des questions des paliers 1 à 3. Contrôle : scripts/tests/test_methodes.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const p = (n) => (n < 0 ? `(${n})` : `${n}`);
  const sg = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
  const dec = (x) => G.formatDecimal(x);
  /** Prix : entier, ou deux décimales */
  const euro = (x) => (Number.isInteger(x) ? String(x) : x.toFixed(2).replace('.', '{,}'));

  /** Étapes données dans le bon ordre ; chacune doit s'appuyer sur la précédente, pour qu'un seul ordre soit possible. */
  const ordre = (o) => {
    const n = o.etapes.length, place = [...Array(n).keys()];
    do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i) || place.every((x, i) => x === n - 1 - i));
    const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
    const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
    return {
      type: 'exact', title: o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`,
      skill: o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement',
      statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} ${o.code ? 'lignes' : 'étapes'} ?**\n\n*Écrire les ${n} lettres à la suite, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
      answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
      hint1: o.indice || 'Cherche d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
      hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
      solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
    };
  };

  const comparer = (o) => ({
    type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
    statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
    answer: o.answer, hint1: o.indice1, hint2: o.indice2,
    solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
  });

  Object.assign(G, {
    // ------------------------------------------------------------------ Collège : comparer deux méthodes
    methode_6N4(tier) {
      if (tier > 3) return null;
      const [a, b, d] = pick([[25, 4, 100], [5, 2, 10], [50, 2, 100], [20, 5, 100], [250, 4, 1000], [125, 8, 1000]]), k = tier === 1 || d === 1000 ? rnd(3, 9, [b]) : rnd(12, 48, [20, 25, 30, 40]);
      const choix = 'Quand deux facteurs donnent $10$, $100$ ou $1\\,000$, on les regroupe d\'abord : le calcul se fait de tête. Sinon, on calcule dans l\'ordre.';
      if (Math.random() < 0.6) {
        return comparer({
          sujet: `On calcule $${a} \\times ${k} \\times ${b}$.`,
          lea: `Elle calcule de gauche à droite : $${a} \\times ${k} = \\square$, puis elle multiplie ce résultat par $${b}$ et trouve $${a * k * b}$.`,
          tom: `Il change l'ordre des facteurs : $${a} \\times ${b} = ${d}$, puis $${d} \\times ${k} = ${a * k * b}$.`,
          answer: String(a * k), indice1: 'Quelle multiplication Léa fait-elle en premier ?', indice2: `Pose $${a} \\times ${k}$, ou divise le résultat final par $${b}$.`,
          solution: `$${a} \\times ${k} = ${a * k}$, puis $${a * k} \\times ${b} = ${a * k * b}$.`, choix
        });
      }
      return comparer({
        sujet: `On calcule $${a} \\times ${k} \\times ${b}$.`,
        lea: `Elle calcule de gauche à droite : $${a} \\times ${k} = ${a * k}$, puis $${a * k} \\times ${b} = ${a * k * b}$.`,
        tom: `Il change l'ordre des facteurs : $${a} \\times ${b} = \\square$, puis il multiplie ce résultat par $${k}$ et trouve $${a * k * b}$.`,
        answer: String(d), indice1: 'Dans une multiplication, on peut changer l\'ordre des facteurs.', indice2: `Calcule seulement $${a} \\times ${b}$.`,
        solution: `$${a} \\times ${b} = ${d}$, puis $${d} \\times ${k} = ${d * k}$.`, choix
      });
    },
    methode_6P1(tier) {
      if (tier > 3) return null;
      const n = rnd(2, 6), k = rnd(2, 5), u = tier === 1 ? rnd(2, 4) : pick([1.5, 2.5, 3.5, 4.5]), P = n * u;
      return comparer({
        sujet: `$${n}$ cahiers identiques coûtent $${euro(P)}$ €. On cherche le prix de $${n * k}$ cahiers.`,
        lea: `Elle calcule le prix d'un cahier : $${euro(P)} \\div ${n} = ${euro(u)}$, puis $${n * k} \\times ${euro(u)} = ${euro(P * k)}$. Le prix est $${euro(P * k)}$ €.`,
        tom: `Il remarque que $${n * k} = ${n} \\times \\square$. Il multiplie donc $${euro(P)}$ par ce nombre et trouve $${euro(P * k)}$ €.`,
        answer: String(k), indice1: `Combien de fois $${n}$ cahiers y a-t-il dans $${n * k}$ cahiers ?`, indice2: `Calcule $${n * k} \\div ${n}$.`,
        solution: `$${n * k} \\div ${n} = ${k}$ : il y a $${k}$ fois plus de cahiers, donc le prix est $${k}$ fois plus grand. $${euro(P)} \\times ${k} = ${euro(P * k)}$.`,
        choix: 'Si l\'on passe d\'une quantité à l\'autre par un nombre entier simple, on multiplie directement. Sinon, le retour à l\'unité marche toujours.'
      });
    },
    methode_5N1(tier) {
      if (tier > 3) return null;
      const k = tier === 1 ? rnd(3, 9) : rnd(12, 38), moins = tier > 1 && Math.random() < 0.5, S = pick(tier === 1 ? [10, 20, 30, 50, 100] : [20, 30, 40, 50, 100, 200]), b = rnd(1, 4), a = moins ? S + b : S - b;
      const op = moins ? '-' : '+', quoi = moins ? 'différence' : 'somme';
      return comparer({
        sujet: `On calcule $${k} \\times ${a} ${op} ${k} \\times ${b}$.`,
        lea: `Elle fait les deux multiplications, puis ${moins ? 'la soustraction' : 'l\'addition'} : $${k * a} ${op} ${k * b} = ${k * S}$.`,
        tom: `Il écrit $${k} \\times (${a} ${op} ${b}) = ${k} \\times \\square = ${k * S}$.`,
        answer: String(S), indice1: `Le facteur $${k}$ apparaît dans les deux produits.`, indice2: `Calcule la ${quoi} entre parenthèses : $${a} ${op} ${b}$.`,
        solution: `$${a} ${op} ${b} = ${S}$, donc le calcul est égal à $${k} \\times ${S} = ${k * S}$.`,
        choix: `Quand un même facteur apparaît dans les deux produits, regarde d'abord la ${quoi} des autres facteurs : si elle est simple, factoriser évite deux multiplications.`
      });
    },
    methode_4N5(tier) {
      if (tier > 3) return null;
      const divise = tier === 1 || Math.random() < 0.5, k = rnd(2, 9), a = rnd(2, 9), x = rnd(2, 9) * (tier === 3 ? pick([1, -1]) : 1), S = x + a;
      if (divise) {
        if (S === 0) return this.methode_4N5(tier);
        return comparer({
          sujet: `On résout l'équation $${k}(x + ${a}) = ${k * S}$.`,
          lea: `Elle développe : $${k}x + ${k * a} = ${k * S}$, puis $${k}x = ${k * x}$, et enfin $x = ${x}$.`,
          tom: `Il divise d'abord les deux membres par $${k}$ : $x + ${a} = \\square$, puis il trouve $x = ${x}$.`,
          answer: String(S), indice1: 'Diviser les deux membres d\'une équation par un même nombre non nul ne change pas ses solutions.', indice2: `Calcule $${k * S} \\div ${k}$.`,
          solution: `$${k * S} \\div ${k} = ${S}$, donc $x + ${a} = ${S}$. On retire $${a}$ aux deux membres : la solution est $${x}$.`,
          choix: `Le second membre $${k * S}$ est un multiple de $${k}$ : diviser d'abord est plus court. Si la division ne tombait pas juste, développer éviterait des fractions.`
        });
      }
      const m = rnd(2, 6), n = m + rnd(1, 5), b = rnd(1, 9), c = (n - m) * x + b;
      if (c === 0) return this.methode_4N5(tier);
      return comparer({
        sujet: `On résout l'équation $${n}x + ${b} = ${m}x ${sg(c)}$.`,
        lea: `Elle retire $${m}x$ aux deux membres : $${n - m === 1 ? '' : n - m}x + ${b} = ${c}$, puis elle trouve $x = ${x}$.`,
        tom: `Il retire $${n}x$ aux deux membres : $${b} = \\square x ${sg(c)}$, puis il trouve lui aussi $x = ${x}$.`,
        answer: String(m - n), indice1: `Que reste-t-il de $${m}x$ quand on retire $${n}x$ ?`, indice2: `Calcule $${m} - ${n}$.`,
        solution: `$${m}x - ${n}x = ${m - n === -1 ? '-' : m - n}x$ : le nombre caché est $${m - n}$.`,
        choix: 'Les deux marchent. Léa retire le plus petit des deux termes en $x$ : elle garde un coefficient positif, ce qui évite des erreurs de signe.'
      });
    },
    methode_4P1(tier) {
      if (tier < 2 || tier > 3) return null;
      const t = pick([10, 20, 25, 30, 40, 5, 15]), prix = pick([40, 60, 80, 120, 200, 160]), baisse = Math.random() < 0.5, pct = baisse ? 100 - t : 100 + t, d = prix * t / 100, fin = baisse ? prix - d : prix + d;
      return comparer({
        sujet: `**Pour aller plus loin** (notion étudiée en 3e).\nUn article à $${prix}$ € ${baisse ? 'baisse' : 'augmente'} de $${t}\\,\\%$.`,
        lea: `Elle calcule $${t}\\,\\%$ de $${prix}$, soit $${dec(d)}$, puis $${prix} ${baisse ? '-' : '+'} ${dec(d)} = ${dec(fin)}$. Le nouveau prix est $${dec(fin)}$ €.`,
        tom: `Il multiplie $${prix}$ par $\\square$ et trouve directement $${dec(fin)}$ €.`,
        answer: G.formatDecimal(pct / 100, { text: true }), format: 'Donner un nombre décimal.',
        indice1: `Après ${baisse ? 'la baisse' : 'la hausse'}, quel pourcentage de l'ancien prix paie-t-on ?`, indice2: `On paie $${pct}\\,\\%$ de l'ancien prix.`,
        solution: `Le nouveau prix représente $100\\,\\% ${baisse ? '-' : '+'} ${t}\\,\\% = ${pct}\\,\\%$ de l'ancien. On multiplie donc par $${dec(pct / 100)}$ : $${prix} \\times ${dec(pct / 100)} = ${dec(fin)}$.`,
        choix: 'Pour une seule évolution, les deux conviennent. Le coefficient multiplicateur devient plus rapide pour plusieurs évolutions de suite, ou pour retrouver l\'ancien prix.'
      });
    },
    methode_N4(tier) {
      if (tier > 3) return null;
      const a = rnd(1, 9), b = rnd(1, 9, [a]), u = a + b, v = a - b;
      return comparer({
        sujet: `On résout l'équation $(x - ${a})^2 = ${b * b}$.`,
        lea: `Elle écrit $(x - ${a})^2 - ${b}^2 = 0$ et factorise : $(x - ${u})(x ${sg(-v)}) = 0$. Les solutions sont $${v}$ et $${u}$.`,
        tom: `Il cherche les nombres dont le carré est $${b * b}$ : $x - ${a} = \\square$ ou $x - ${a} = ${b}$. Il trouve les mêmes solutions.`,
        answer: String(-b), indice1: `Deux nombres ont pour carré $${b * b}$ : lesquels ?`, indice2: 'Un nombre et son opposé ont le même carré.',
        solution: `$${b}^2 = ${b * b}$ et $(${-b})^2 = ${b * b}$ : le nombre caché est $${-b}$. On obtient $${a} - ${b} = ${v}$ et $${a} + ${b} = ${u}$.`,
        choix: 'La méthode de Tom est plus courte, mais on y oublie souvent la solution qui vient du nombre négatif. La factorisation fait apparaître les deux solutions sans risque d\'oubli.'
      });
    },

    // ------------------------------------------------------------------ Collège : remettre dans l'ordre
    methode_5G4(tier) {
      if (tier < 2 || tier > 3) return null;
      const a = rnd(35, 80), b = rnd(35, 80, [a]);
      return ordre({
        redaction: true, sujet: `$ABC$ est un triangle avec $\\widehat{A} = ${a}^\\circ$ et $\\widehat{B} = ${b}^\\circ$. On veut calculer $\\widehat{C}$. Les étapes sont mélangées.`,
        etapes: ['Dans un triangle, la somme des mesures des angles est égale à $180^\\circ$.', `On applique cette propriété au triangle $ABC$ : $${a} + ${b} + \\widehat{C} = 180$.`, `En ajoutant les deux angles connus, l'égalité devient $${a + b} + \\widehat{C} = 180$.`, `On retire $${a + b}$ aux deux membres : $\\widehat{C} = 180 - ${a + b}$.`, `L'angle $\\widehat{C}$ mesure donc $${180 - a - b}^\\circ$.`],
        retenir: 'On cite la propriété, on l\'applique à la figure, on calcule, puis on conclut par une phrase.'
      });
    },
    methode_4G1(tier) {
      if (tier < 2 || tier > 3) return null;
      const [x, y, z] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]);
      if (tier === 2) {
        return ordre({
          redaction: true, sujet: `$ABC$ est rectangle en $A$, avec $AB = ${x}$ cm et $AC = ${y}$ cm. On veut calculer $BC$. Les étapes sont mélangées.`,
          etapes: ['Le triangle $ABC$ est rectangle en $A$, donc son hypoténuse est $[BC]$.', 'D\'après le théorème de Pythagore, le carré de cette hypoténuse vérifie $BC^2 = AB^2 + AC^2$.', `On remplace les longueurs connues : $BC^2 = ${x}^2 + ${y}^2$.`, `On calcule les carrés et leur somme : $BC^2 = ${z * z}$.`, `Une longueur est positive, donc $BC = \\sqrt{${z * z}} = ${z}$ cm.`],
          retenir: 'Avant d\'écrire l\'égalité de Pythagore, on dit que le triangle est rectangle et on repère l\'hypoténuse.'
        });
      }
      const rect = Math.random() < 0.5, h = rect ? z : z + 1, s = x * x + y * y;
      return ordre({
        sujet: `On donne $AB = ${x}$ cm, $AC = ${y}$ cm et $BC = ${h}$ cm. Le triangle $ABC$ est-il rectangle ? Les étapes sont mélangées.`,
        etapes: ['On repère le plus grand côté : c\'est $[BC]$.', `On calcule d'abord le carré de ce plus grand côté : $BC^2 = ${h}^2 = ${h * h}$.`, `On calcule ensuite, séparément, la somme des carrés des deux autres côtés : $AB^2 + AC^2 = ${x * x} + ${y * y} = ${s}$.`, `On compare les deux résultats : $BC^2 ${rect ? '=' : '\\neq'} AB^2 + AC^2$.`, rect ? 'D\'après la réciproque du théorème de Pythagore, le triangle $ABC$ est rectangle en $A$.' : 'D\'après la contraposée du théorème de Pythagore, le triangle $ABC$ n\'est pas rectangle.'],
        retenir: 'Les deux membres se calculent séparément : écrire l\'égalité avant de l\'avoir vérifiée serait supposer ce que l\'on veut démontrer.'
      });
    },
    methode_G1(tier) {
      if (tier < 2 || tier > 3) return null;
      const k = rnd(2, 4), am = rnd(2, 6), an = rnd(3, 7, [am]), ab = am * k, ac = an * k;
      return ordre({
        redaction: true, sujet: `Le point $M$ est sur le segment $[AB]$, le point $N$ est sur le segment $[AC]$, et $(MN) \\parallel (BC)$. On donne $AM = ${am}$, $AB = ${ab}$ et $AN = ${an}$ (en cm). On veut calculer $AC$. Les étapes sont mélangées.`,
        etapes: ['Les droites $(MB)$ et $(NC)$ se coupent en $A$ et les droites $(MN)$ et $(BC)$ sont parallèles.', 'Ces deux conditions permettent d\'appliquer le théorème de Thalès : $\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$.', `On garde les deux premiers rapports et on remplace les longueurs connues : $\\dfrac{${am}}{${ab}} = \\dfrac{${an}}{AC}$.`, `On utilise l'égalité des produits en croix : $AC = \\dfrac{${an} \\times ${ab}}{${am}}$.`, `La longueur $AC$ est donc égale à $${ac}$ cm.`],
        retenir: 'On vérifie les conditions du théorème avant d\'écrire les rapports, et on n\'utilise ensuite que ceux qui contiennent des longueurs connues.'
      });
    },
    methode_N5(tier) {
      if (tier < 2 || tier > 3) return null;
      return tier === 2 ? ordre({
        sujet: 'On veut démontrer que la somme de trois entiers consécutifs est toujours un multiple de $3$. Les étapes sont mélangées.',
        etapes: ['On note $n$ le plus petit des trois entiers.', 'Les deux entiers suivants sont alors $n + 1$ et $n + 2$.', 'La somme des trois entiers est $n + (n + 1) + (n + 2) = 3n + 3$.', 'On factorise ce résultat par $3$ : on obtient $3(n + 1)$.', '$n + 1$ est un entier, donc la somme est bien un multiple de $3$.'],
        retenir: 'Pour démontrer qu\'un nombre est un multiple de $3$, on l\'écrit sous la forme $3 \\times$ (un entier).'
      }) : ordre({
        sujet: 'On veut démontrer que la somme de deux nombres impairs est toujours paire. Les étapes sont mélangées.',
        etapes: ['On choisit deux nombres impairs quelconques.', 'Comme ils sont impairs, ils s\'écrivent $2n + 1$ et $2p + 1$, où $n$ et $p$ sont des entiers.', 'Leur somme est $(2n + 1) + (2p + 1) = 2n + 2p + 2$.', 'On factorise cette somme par $2$ : on obtient $2(n + p + 1)$.', '$n + p + 1$ est un entier, donc la somme est un multiple de $2$ : elle est paire.'],
        retenir: 'Des exemples ne suffisent pas : le calcul littéral traite tous les nombres impairs à la fois. On prend deux lettres, car les deux nombres peuvent être différents.'
      });
    },

    // ------------------------------------------------------------------ Lycée
    methode_2N1(tier) {
      if (tier < 2 || tier > 3) return null;
      if (tier === 2) {
        return ordre({
          sujet: 'On veut démontrer que le carré d\'un entier impair est impair. Les étapes sont mélangées.',
          etapes: ['Soit $n$ un entier impair.', 'Par définition, il existe un entier $k$ tel que $n = 2k + 1$.', 'On élève au carré : $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1$.', 'On met $2$ en facteur dans les deux premiers termes : $n^2 = 2(2k^2 + 2k) + 1$.', '$2k^2 + 2k$ est un entier, donc $n^2$ est impair.'],
          retenir: 'On traduit la définition par une égalité, on calcule, puis on reconnaît la définition dans le résultat.'
        });
      }
      return ordre({
        sujet: 'On veut démontrer par l\'absurde que $\\sqrt{2}$ est irrationnel. Les étapes sont mélangées.',
        etapes: ['On suppose que $\\sqrt{2} = \\frac{p}{q}$, où $\\frac{p}{q}$ est une fraction irréductible d\'entiers positifs.', 'En élevant au carré, on obtient $p^2 = 2q^2$ : $p^2$ est pair.', 'Le carré de $p$ est pair, donc $p$ est pair : $p = 2k$ avec $k$ entier.', 'On remplace $p$ par $2k$ : $4k^2 = 2q^2$, donc $q^2 = 2k^2$.', '$q^2$ est donc pair, et $q$ est pair lui aussi.', '$p$ et $q$ sont tous deux pairs : la fraction n\'est pas irréductible, ce qui est contradictoire.'],
        indice: 'Une démonstration par l\'absurde commence par supposer le contraire de ce que l\'on veut démontrer.',
        retenir: 'La contradiction porte sur le mot « irréductible » : sans lui, la démonstration ne prouve rien.'
      });
    },
    methode_2N4(tier) {
      if (tier > 3) return null;
      const p = rnd(1, 9), r = rnd(2, 9, [p]), a = p + r, b = p - r, f = (z) => (z > 0 ? `(x - ${z})` : `(x + ${-z})`);
      return comparer({
        sujet: `On résout l'équation $(x - ${p})^2 = ${r * r}$.`,
        lea: `Elle écrit que le nombre $x - ${p}$ a pour carré $${r * r}$ : $x - ${p} = ${r}$ ou $x - ${p} = -${r}$.`,
        tom: `Il passe tout dans un membre, puis factorise la différence de deux carrés : $(x - \\square)${f(b)} = 0$.`,
        answer: String(a), indice1: 'Dans quelle identité remarquable trouve-t-on une différence de deux carrés ?', indice2: `$(x - ${p})^2 - ${r}^2 = (x - ${p} - ${r})(x - ${p} + ${r})$.`,
        solution: `Tom obtient $(x - ${p} - ${r})(x - ${p} + ${r}) = 0$, soit $(x - ${a})${f(b)} = 0$. Les deux méthodes donnent les mêmes solutions : $${a}$ et $${b}$.`,
        choix: 'Quand l\'équation dit qu\'un carré est égal à un nombre positif, la méthode de Léa est la plus courte, à condition de ne pas oublier le nombre négatif. Celle de Tom sert dès que l\'on peut factoriser.'
      });
    },
    methode_2N5(tier) {
      if (tier > 3) return null;
      const h = pick([10, 20, 25, 30, 50]), b = pick([10, 20, 30, 40]), prix = pick([100, 200, 400, 500]), i = prix * (100 + h) / 100, c = (100 + h) * (100 - b) / 10000, f = prix * (100 + h) * (100 - b) / 10000;
      return comparer({
        sujet: `Un prix de $${prix}$ € augmente de $${h}\\,\\%$, puis baisse de $${b}\\,\\%$.`,
        lea: `Elle calcule le prix après la hausse, $${dec(i)}$ €, puis après la baisse, $${dec(f)}$ €.`,
        tom: `Il calcule le coefficient multiplicateur global, $${dec((100 + h) / 100)} \\times ${dec((100 - b) / 100)} = \\square$, puis il multiplie $${prix}$ par ce nombre.`,
        answer: G.formatDecimal(c, { text: true }), format: 'Donner un nombre décimal.', indice1: 'Deux évolutions successives reviennent à multiplier par le produit des deux coefficients.', indice2: `Calcule $${dec((100 + h) / 100)} \\times ${dec((100 - b) / 100)}$.`,
        solution: `$${dec((100 + h) / 100)} \\times ${dec((100 - b) / 100)} = ${dec(c)}$, puis $${prix} \\times ${dec(c)} = ${dec(f)}$.`,
        choix: `Le coefficient global ne dépend pas du prix de départ : il donne l'évolution totale en une seule fois. Les pourcentages, eux, ne s'ajoutent pas : $+${h}\\,\\%$ puis $-${b}\\,\\%$ ne donne pas ${h === b ? 'une évolution nulle' : `$${h > b ? '+' : ''}${h - b}\\,\\%$`}.`
      });
    },
    methode_2S4(tier) {
      if (tier < 2 || tier > 3) return null;
      const s = pick([100, 200, 500, 1000]), u = rnd(2, 9), k = pick([2, 3]);
      return ordre({
        code: true, sujet: `On veut afficher le premier entier $n$ pour lequel $${u} \\times ${k}^n$ dépasse $${s}$. Les lignes du programme Python sont mélangées ; dans la boucle, on met à jour $u$ avant $n$.`,
        etapes: [`u, n = ${u}, 0`, `while u <= ${s}:`, `    u = ${k} * u`, '    n = n + 1', 'print(n)'],
        indice: 'Les variables doivent avoir une valeur avant le premier test de la boucle.',
        retenir: 'Dans une boucle `while`, on initialise, on teste, on met à jour ; l\'affichage du résultat n\'est pas décalé, car il se fait après la boucle.'
      });
    },
    methode_1A1(tier) {
      if (tier > 3) return null;
      const u = pick([-1, 2]), v = rnd(2, 9, [u]) * (tier === 3 ? pick([1, -1]) : 1), S = u + v, P = u * v; // jamais 1 : l'autre racine serait le produit, écrit dans l'énoncé
      if (S === 0) return this.methode_1A1(tier);
      const co = Math.abs(S) === 1 ? '' : Math.abs(S);
      return comparer({
        sujet: `On cherche les racines de $f(x) = x^2 ${S > 0 ? '-' : '+'} ${co}x ${sg(P)}$.`,
        lea: `Elle calcule le discriminant, $\\Delta = ${S * S - 4 * P}$, puis les deux racines avec les formules.`,
        tom: `Il remarque que $f(${u}) = 0$. Le produit des racines est égal à $${P}$, donc l'autre racine est $\\square$.`,
        answer: String(v), indice1: 'Quand un trinôme $ax^2 + bx + c$ a deux racines, leur produit est égal à $\\frac{c}{a}$.', indice2: `Quel nombre, multiplié par $${u}$, donne $${P}$ ?`,
        solution: `$${p(u)} \\times ${p(v)} = ${P}$, donc l'autre racine est $${v}$. On contrôle avec la somme des racines : $${u} ${sg(v)} = ${S}$, l'opposé du coefficient de $x$.`,
        choix: 'On teste d\'abord $1$, $-1$ et $2$ : si l\'un d\'eux est racine, le produit donne l\'autre sans discriminant. Sinon, le discriminant marche toujours, et il dit aussi s\'il n\'y a pas de racine.'
      });
    },
    methode_1A2(tier) {
      if (tier < 2 || tier > 3) return null;
      return ordre({
        sujet: 'Soit $f(x) = x^2$ et $a$ un réel. On veut démontrer que $f$ est dérivable en $a$ et que $f\'(a) = 2a$. Les étapes sont mélangées.',
        etapes: ['Pour $h \\neq 0$, on écrit le taux de variation de $f$ entre $a$ et $a + h$ : $\\dfrac{(a + h)^2 - a^2}{h}$.', 'On développe le numérateur de ce taux : $\\dfrac{2ah + h^2}{h}$.', 'Comme $h \\neq 0$, on simplifie cette fraction par $h$ : on obtient $2a + h$.', 'Quand $h$ tend vers $0$, l\'expression simplifiée $2a + h$ tend vers $2a$.', 'Cette limite est un nombre réel, donc $f$ est dérivable en $a$ et $f\'(a) = 2a$.'],
        retenir: 'On simplifie par $h$ avant de passer à la limite : remplacer $h$ par $0$ trop tôt donnerait $\\frac{0}{0}$.'
      });
    },
    methode_1A6(tier) {
      if (tier < 2 || tier > 3) return null;
      return ordre({
        sujet: 'Soit $n \\geqslant 1$ et $S = 1 + 2 + \\dots + n$. On veut démontrer que $S = \\dfrac{n(n + 1)}{2}$. Les étapes sont mélangées.',
        etapes: ['On écrit la somme une seconde fois, dans l\'autre sens : $S = n + (n - 1) + \\dots + 1$.', 'On ajoute terme à terme les deux écritures de $S$ : chaque colonne donne la même somme, $n + 1$.', 'Il y a $n$ colonnes égales à $n + 1$, donc $2S = n(n + 1)$.', 'On divise les deux membres de cette égalité par $2$, ce qui donne la formule annoncée.'],
        retenir: 'La même idée donne la somme de termes consécutifs d\'une suite arithmétique : nombre de termes $\\times$ moyenne du premier et du dernier.'
      });
    },
    methode_1G3(tier) {
      if (tier < 2 || tier > 3) return null;
      return ordre({
        sujet: 'On veut démontrer la formule d\'Al-Kashi dans un triangle $ABC$ : $BC^2 = AB^2 + AC^2 - 2\\,AB \\times AC \\times \\cos(\\widehat{A})$. Les étapes sont mélangées.',
        etapes: ['On décompose le vecteur $\\overrightarrow{BC}$ avec la relation de Chasles : $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$.', 'On prend le carré scalaire de cette différence : $BC^2 = \\left(\\overrightarrow{AC} - \\overrightarrow{AB}\\right)^2$.', 'On développe ce carré : $BC^2 = AC^2 - 2\\,\\overrightarrow{AC} \\cdot \\overrightarrow{AB} + AB^2$.', 'On remplace enfin le produit scalaire obtenu par $AB \\times AC \\times \\cos(\\widehat{A})$, ce qui donne la formule.'],
        retenir: 'Al-Kashi est le développement d\'un carré scalaire. Si l\'angle $\\widehat{A}$ est droit, on retrouve le théorème de Pythagore.'
      });
    },
    methode_1S3(tier) {
      if (tier < 2 || tier > 3) return null;
      const u = rnd(2, 9), q = rnd(2, 4), c = rnd(1, 9), n = rnd(5, 12);
      return ordre({
        code: true, sujet: `La suite $(u_n)$ vérifie $u_0 = ${u}$ et $u_{n+1} = ${q}u_n + ${c}$. On veut afficher la liste des termes de $u_0$ à $u_{${n}}$. Les lignes du programme Python sont mélangées.`,
        etapes: [`u = ${u}`, 'termes = [u]', `for i in range(${n}):`, `    u = ${q} * u + ${c}`, '    termes.append(u)', 'print(termes)'],
        indice: 'La liste contient déjà le premier terme avant la boucle.',
        retenir: `La boucle calcule un nouveau terme avant de l'ajouter. Elle fait ${n} tours : la liste contient alors ${n + 1} termes, avec celui de rang $0$.`
      });
    },
    methode_TA1(tier) {
      if (tier < 2 || tier > 3) return null;
      const u = rnd(1, 3), q = pick([2, 3]), c = rnd(1, 5);
      return ordre({
        sujet: `La suite $(u_n)$ vérifie $u_0 = ${u}$ et $u_{n+1} = ${q}u_n + ${c}$. On veut démontrer par récurrence que $u_n \\geqslant ${u}$ pour tout entier naturel $n$. Les étapes sont mélangées.`,
        etapes: [`**Initialisation.** $u_0 = ${u}$, donc la propriété est vraie au rang $0$.`, `**Hérédité.** On suppose que $u_k \\geqslant ${u}$ pour un entier naturel $k$ fixé.`, `On multiplie cette inégalité par $${q}$, qui est positif : $${q}u_k \\geqslant ${q * u}$.`, `On ajoute ensuite $${c}$ aux deux membres : $u_{k+1} \\geqslant ${q * u + c}$, et $${q * u + c} \\geqslant ${u}$. La propriété est vraie au rang $k + 1$.`, '**Conclusion.** La propriété est vraie au rang $0$ et héréditaire : elle est vraie pour tout entier naturel $n$.'],
        indice: 'Une récurrence se rédige en trois temps : initialisation, hérédité, conclusion.',
        retenir: 'Dans l\'hérédité, on part de l\'hypothèse au rang $k$ et on construit $u_{k+1}$ pas à pas, avec les mêmes opérations que dans la définition de la suite.'
      });
    },
    methode_TA2(tier) {
      if (tier < 2 || tier > 3) return null;
      return ordre({
        sujet: 'On veut démontrer qu\'une suite $(u_n)$ croissante et non majorée tend vers $+\\infty$. Les étapes sont mélangées.',
        etapes: ['Soit $A$ un réel quelconque.', 'La suite n\'est pas majorée, donc $A$ n\'est pas un majorant : il existe un rang $N$ tel que $u_N > A$.', 'La suite est croissante, donc pour tout $n \\geqslant N$, on a $u_n \\geqslant u_N$.', 'On enchaîne les deux inégalités : pour tout $n \\geqslant N$, $u_n > A$.', 'Tout intervalle $]A ; +\\infty[$ contient donc tous les termes à partir d\'un certain rang : la suite tend vers $+\\infty$.'],
        indice: 'Pour démontrer une limite infinie, on commence par fixer un réel $A$ quelconque.',
        retenir: '« Non majorée » donne un seul terme au-dessus de $A$ ; c\'est la croissance qui y maintient tous les suivants.'
      });
    },
    methode_TA5(tier) {
      if (tier < 2 || tier > 3) return null;
      const cas = rnd(1, 3);
      if (cas === 2) return ordre({
        sujet: 'Soit $a$ et $b$ deux réels strictement positifs. On connaît le logarithme d\'un produit et on veut démontrer que $\\ln\\left(\\dfrac{a}{b}\\right) = \\ln(a) - \\ln(b)$. Les étapes sont mélangées.',
        etapes: ['On écrit $a$ sous la forme d\'un produit : $a = \\dfrac{a}{b} \\times b$.', 'Les deux membres sont strictement positifs, on prend leur logarithme : $\\ln(a) = \\ln\\left(\\dfrac{a}{b} \\times b\\right)$.', 'La formule du produit transforme le second membre : $\\ln(a) = \\ln\\left(\\dfrac{a}{b}\\right) + \\ln(b)$.', 'On soustrait $\\ln(b)$ aux deux membres, d\'où la formule cherchée.'],
        retenir: 'Une formule connue pour un produit en donne une pour un quotient : on écrit le numérateur comme un produit.'
      });
      if (cas === 3) return ordre({
        sujet: 'Soit $a$ un réel strictement positif. On connaît le logarithme d\'un produit et on veut démontrer que $\\ln(\\sqrt{a}) = \\dfrac{1}{2}\\ln(a)$. Les étapes sont mélangées.',
        etapes: ['Par définition de la racine carrée, $\\sqrt{a} \\times \\sqrt{a} = a$, avec $\\sqrt{a} > 0$.', 'On prend le logarithme des deux membres de cette égalité : $\\ln(\\sqrt{a} \\times \\sqrt{a}) = \\ln(a)$.', 'La formule du produit donne alors $\\ln(\\sqrt{a}) + \\ln(\\sqrt{a}) = \\ln(a)$, soit $2\\ln(\\sqrt{a}) = \\ln(a)$.', 'On divise les deux membres par $2$, d\'où la formule cherchée.'],
        retenir: 'On part de la définition de la racine carrée, puis on applique le logarithme aux deux membres d\'une égalité entre nombres strictement positifs.'
      });
      return ordre({
        sujet: 'Soit $a$ et $b$ deux réels strictement positifs. On veut démontrer que $\\ln(ab) = \\ln(a) + \\ln(b)$ à partir des propriétés de l\'exponentielle. Les étapes sont mélangées.',
        etapes: ['On calcule d\'abord l\'exponentielle du second membre : $e^{\\ln(a) + \\ln(b)} = e^{\\ln(a)} \\times e^{\\ln(b)}$.', 'Comme $e^{\\ln(a)} = a$ et $e^{\\ln(b)} = b$, ce produit est égal à $ab$.', 'Or $ab > 0$, donc on a aussi $e^{\\ln(ab)} = ab$ : les nombres $\\ln(ab)$ et $\\ln(a) + \\ln(b)$ ont la même exponentielle.', 'La fonction exponentielle est strictement croissante : deux nombres qui ont la même exponentielle sont égaux, d\'où la formule.'],
        retenir: 'Pour démontrer une propriété du logarithme, on passe souvent à l\'exponentielle, puis on utilise le fait qu\'elle ne prend jamais deux fois la même valeur.'
      });
    },
    methode_TS4(tier) {
      if (tier < 2 || tier > 3) return null;
      const m = rnd(2, 15, [4, 9]), a = Math.floor(Math.sqrt(m)), e = pick(['0.1', '0.01', '0.001']);
      return ordre({
        code: true, sujet: `La fonction $f$ définie par $f(x) = x^2 - ${m}$ est croissante sur $[${a} ; ${a + 1}]$ et s'y annule une fois. On cherche un encadrement de cette solution par dichotomie, d'amplitude au plus $${e.replace('.', '{,}')}$. Les lignes du programme Python sont mélangées.`,
        etapes: [`a, b = ${a}, ${a + 1}`, `while b - a > ${e}:`, '    m = (a + b) / 2', `    if m * m - ${m} < 0: a = m`, '    else: b = m', 'print(a, b)'],
        indice: 'Le milieu doit être calculé avant d\'être comparé.',
        retenir: 'À chaque tour, on garde la moitié de l\'intervalle où la fonction change de signe : l\'amplitude est divisée par $2$.'
      });
    },
    methode_TX3(tier) {
      if (tier < 2 || tier > 3) return null;
      const u = rnd(2, 5), v = rnd(2, 5, [u]);
      return ordre({
        sujet: `Soit $a$, $b$, $c$ des entiers, avec $a \\neq 0$. On veut démontrer que si $a$ divise $b$ et $c$, alors $a$ divise $${u}b - ${v}c$. Les étapes sont mélangées.`,
        etapes: ['On suppose que $a$ divise $b$ et que $a$ divise $c$.', 'Par définition, il existe alors des entiers $k$ et $\\ell$ tels que $b = ka$ et $c = \\ell a$.', `On remplace $b$ et $c$ : $${u}b - ${v}c = ${u}ka - ${v}\\ell a$.`, `On met $a$ en facteur dans ce résultat : on obtient $(${u}k - ${v}\\ell)a$.`, `$${u}k - ${v}\\ell$ est un entier, donc $a$ divise $${u}b - ${v}c$.`],
        retenir: 'On traduit chaque divisibilité par une égalité avec un entier, on calcule, puis on revient à la définition.'
      });
    }
  });
})();
