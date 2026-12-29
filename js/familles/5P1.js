/**
 * 5P1 (5e, Proportionnalité, pourcentages et échelles) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/5P1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, prenoms, nb, txt, frac, rep, exo, qcm, multi, tableau } = G.atelier;
  const { C, fig, rect, L, T, repere, bande } = G.atelierFigures;
  const net = (x) => Math.round(x * 1e6) / 1e6;
  /** Prix : 4 ou 4,50 */
  const eur = (x) => (Number.isInteger(net(x)) ? nb(net(x)) : nb(Math.trunc(net(x))) + '{,}' + net(x).toFixed(2).split('.')[1]);
  const deux = (x) => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const AJOUT = 'Tu as ajouté le même écart aux deux grandeurs. Quand elles sont proportionnelles, on multiplie : « deux fois plus » d\'un côté donne « deux fois plus » de l\'autre.';

  /** Double règle : graduations régulières ; un texte vide laisse la graduation sans nombre */
  const regle = (haut, bas, h, b) => {
    const u = 264 / (h.length - 1), dire = (l) => l.map((t) => (t === '' ? 'sans nombre' : t)).join(' ; '); let s = '';
    h.forEach((t, i) => { s += L(i * u, 8, i * u, 26, { c: C.gris, w: 1.2, d: '3 3' }); });
    [[0, h, -12, haut, -34, C.bleu], [34, b, 24, bas, 82, C.orange]].forEach(([y, l, dy, titre, ty, c]) => {
      s += L(-6, y, 276, y, { w: 2, c }) + T(-6, ty, titre, { a: 'start', t: 13, c });
      l.forEach((t, i) => { s += L(i * u, y - 6, i * u, y + 6, { w: 1.8, c }) + (t === '' ? '' : T(i * u, y + dy, t, { t: t === '?' ? 17 : 14, g: t === '?' ? 700 : 400 })); });
    });
    return fig(`Double règle, graduations régulières qui se correspondent. En haut, ${haut} : ${dire(h)}. En bas, ${bas} : ${dire(b)}.`, s);
  };

  /** Situations proportionnelles, puis non proportionnelles, avec ce qui le montre */
  const PROP = [
    ['le nombre de tickets et le prix payé, tous les tickets étant au même prix', 'Deux fois plus de tickets coûtent deux fois plus cher.'],
    ['la durée et la distance parcourue, à vitesse constante', 'En deux fois plus de temps, on va deux fois plus loin.'],
    ['le côté d\'un carré et son périmètre', 'Le périmètre s\'obtient toujours en multipliant le côté par le même nombre.'],
    ['le nombre de crêpes et la masse de farine, avec une même recette', 'Deux fois plus de crêpes demandent deux fois plus de farine.'],
    ['une longueur sur un plan et la longueur réelle', 'Une longueur deux fois plus grande sur le plan est deux fois plus grande en réalité.'],
    ['la durée et le volume d\'eau versé par un robinet au débit constant', 'En deux fois plus de temps, il coule deux fois plus d\'eau.'],
    ['le nombre de vélos et le nombre de roues', 'Chaque vélo apporte le même nombre de roues.'],
    ['le nombre de pièces de 2 € et leur masse totale', 'Chaque pièce ajoute la même masse, en partant de zéro.']
  ];
  const NON = [
    ['l\'âge d\'un enfant et sa taille', 'À dix ans, on ne mesure pas deux fois plus qu\'à cinq ans.'],
    ['la distance et le prix en taxi, avec une prise en charge à payer au départ', 'La somme payée au départ reste la même, quelle que soit la distance.'],
    ['le côté d\'un carré et son aire', 'Essaie avec des côtés de $2$ cm et de $4$ cm : l\'aire est-elle seulement doublée ?'],
    ['le nombre d\'entrées et le prix total, avec une carte de membre à acheter', 'La carte se paie une seule fois : le double d\'entrées ne coûte pas le double.'],
    ['l\'âge d\'une personne et sa pointure', 'La pointure ne double pas quand l\'âge double, et elle finit par ne plus changer.'],
    ['l\'heure de la journée et la température dehors', 'La température monte, puis redescend : elle n\'est pas toujours multipliée par un même nombre.'],
    ['la durée depuis l\'allumage et la hauteur d\'une bougie', 'Quand la durée double, la hauteur de la bougie diminue : elle ne double pas.'],
    ['le volume d\'eau dans un seau et la masse du seau plein d\'eau, seau compris', 'Même vide, le seau a une masse : on ne part pas de zéro.']
  ];

  Object.assign(G, {
    fautes_5P1(q, o) {
      if (q.fautes && q._v && q._v.f) return []; // les erreurs sont déjà décrites par l'exercice
      const S = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, ''), N = o.nombres(S), d = (x) => o.decimal(net(x), 4), rep0 = Number(String(q.answer).replace(',', '.'));
      switch (q.title) {
        case 'Calculer une valeur dans un tableau de proportionnalité': {
          const [k, x0, x, y0] = N;
          return [{ a: d(y0), m: 'C\'est la valeur de l\'autre colonne. Utilise le nombre écrit au-dessus du point d\'interrogation.' }, { a: d(y0 + x - x0), m: AJOUT }, { a: d(x + k), m: 'Tu as ajouté le coefficient. Un coefficient se multiplie.' }];
        }
        case 'Retrouver la valeur de départ dans un tableau': {
          const [k, x0, y0, y] = N;
          return [{ a: d(y * k), m: 'Tu as multiplié par le coefficient. Ici, on remonte de la deuxième ligne à la première : c\'est l\'opération inverse.' }, { a: d(x0 + y - y0), m: AJOUT }, { a: d(y - k), m: 'Tu as soustrait le coefficient. Le contraire de « multiplier », c\'est « diviser ».' }];
        }
        case 'Coefficient de proportionnalité': {
          const n = N.length / 2, [x, y] = [N[0], N[n]];
          return [{ a: N.slice(0, n).map((v, i) => d(N[n + i] - v)), m: 'Tu as calculé une différence. Le coefficient est le nombre par lequel on **multiplie** la première ligne.' }, { a: d(x * y), m: 'Tu as multiplié les deux nombres de la colonne. Cherche plutôt : premier nombre fois combien donne le second ?' }, { a: o.fraction(x, y), m: 'Tu as divisé dans l\'autre sens. On passe de la première ligne à la deuxième.' }];
        }
        case 'Passage à l\'unité': case 'Quatrième proportionnelle dans un tableau': case 'Quatrième proportionnelle': case 'Adaptation d\'une recette (Proportionnalité)': {
          const [n, t, m] = N;
          return [{ a: d(t / n), m: 'C\'est la valeur pour une seule unité. Il reste à multiplier par la quantité demandée.' }, { a: d(t + m - n), m: AJOUT }, { a: d(t * m), m: `Tu as multiplié $${nb(t)}$ par $${m}$, mais $${nb(t)}$ correspond déjà à $${n}$ unités. Cherche d'abord la valeur pour une seule.` }];
        }
        case 'Coefficient de proportionnalité décimal': {
          const [x, y, z] = N;
          return [{ a: d(y + z - x), m: AJOUT }, { a: o.decimal(z * x / y, 2), m: 'Tu as utilisé le coefficient à l\'envers. Quel ingrédient connais-tu, et lequel cherches-tu ?' }, { a: d(y / x), m: 'C\'est le coefficient. Il reste à l\'appliquer à la quantité demandée.' }];
        }
        case 'Compléter un tableau de proportionnalité': {
          const [a, b, c, u, v] = N;
          return [...(c === a + b ? [] : [{ a: d(u + v), m: 'C\'est la somme des deux prix. La somme des deux masses donne-t-elle bien la masse demandée ?' }]), ...(c === 2 * b ? [] : [{ a: d(2 * v), m: 'C\'est le double du deuxième prix. Le double de la deuxième masse donne-t-il bien la masse demandée ?' }]), { a: d(u / a), m: 'C\'est le prix d\'un kilogramme. Il reste à multiplier par la masse demandée.' }, { a: [d(u + c - a), d(v + c - b)], m: AJOUT }];
        }
        case 'Pourcentage simple (calcul mental)': case 'Calcul d\'un pourcentage d\'une quantité': {
          const [Q, t] = N;
          return [...(Q === 100 ? [] : [{ a: d(t), m: 'Un pourcentage n\'est pas un nombre d\'élèves : c\'est un nombre d\'élèves **pour cent** élèves.' }]), ...(t === 50 ? [] : [{ a: d(Q - Q * t / 100), m: 'C\'est le nombre des autres élèves. Relis la question.' }]), { a: d(Q - t), m: 'Tu as soustrait le pourcentage. Un pourcentage est une partie de l\'effectif : on multiplie, puis on divise par cent.' }, ...(t === 10 ? [] : [{ a: o.decimal(Q / t, 2), m: 'Tu as divisé par le pourcentage. On divise par cent, puis on multiplie par le pourcentage.' }])];
        }
        case 'Consommation de carburant': {
          const [c, , D] = N;
          return [{ a: d(c + D - 100), m: AJOUT }, { a: d(c * D), m: `$${c}$ L, c'est pour $100$ km, pas pour $1$ km. Combien de fois $100$ km le trajet contient-il ?` }, ...(D === 200 ? [] : [{ a: d(c * D / 100 - c), m: 'C\'est ce que consomme la partie du trajet au-delà de $100$ km. Compte aussi les $100$ premiers kilomètres.' }]), { a: d(c), m: 'C\'est la consommation pour $100$ km. Le trajet est plus long.' }];
        }
        case 'Lecture d\'un plan à l\'échelle': {
          const [, e, c] = N;
          return [{ a: d(e + c), m: 'Tu as additionné. Chaque centimètre du plan représente la même distance : on la compte plusieurs fois.' }, { a: [d(c / e), o.fraction(c, e)], m: 'Tu as divisé. En réalité, la distance est plus grande que sur le plan.' }, { a: d(c * e * 100), m: 'C\'est la distance en centimètres. On la demande en mètres.' }];
        }
        case 'Trouver l\'erreur : coefficient de proportionnalité':
          return [{ a: ['1', '2', '3'].filter((x) => x !== String(q.answer)), m: 'Refais toi-même le calcul de chaque ligne, depuis la première. On cherche la première qui ne dit pas la vérité.' }];
        case 'Corriger l\'erreur : coefficient de proportionnalité': {
          const [a, g, b] = N;
          return [{ a: d(N[N.length - 2]), m: 'C\'est le résultat du travail qui contient l\'erreur. Cherche d\'abord la masse de sucre pour une personne.' }, { a: d(g / a), m: 'C\'est la part d\'une seule personne. Il reste à multiplier.' }, { a: d(g * b), m: `Tu as multiplié $${nb(g)}$ g par $${b}$, mais $${nb(g)}$ g suffisent déjà pour $${a}$ personnes.` }];
        }
        case 'Calculer un pourcentage': {
          const [t, n] = N;
          return [{ a: d(n / t), m: 'La proportion est juste, sous forme décimale. Pour un pourcentage, écris-la avec un dénominateur $100$.' }, { a: d(n), m: 'C\'est le nombre d\'adhérents, pas le pourcentage : le club n\'a pas exactement $100$ adhérents.' }, ...(t === 2 * n ? [] : [{ a: d(100 - n / t * 100), m: 'C\'est le pourcentage des autres adhérents. Relis la question.' }]), ...(t === 10 * n ? [] : [{ a: o.decimal(t / n, 2), m: 'Tu as divisé le total par la partie. C\'est la partie que l\'on compare au total.' }])];
        }
        case 'Calcul après une hausse en pourcentage': case 'Prix soldé après une réduction en pourcentage': {
          const [P, p] = N, s = /hausse/.test(q.title) ? 1 : -1, v = P * p / 100;
          return [...(p === 50 && s < 0 ? [] : [{ a: d(v), m: 'C\'est seulement le montant du changement. Il reste à trouver le nouveau prix.' }]), ...(P === 100 ? [] : [{ a: d(P + s * p), m: 'Tu as ajouté ou retiré le pourcentage comme si c\'étaient des euros. C\'est une partie du prix : calcule-la d\'abord.' }]), ...(p === 50 && s > 0 ? [] : [{ a: d(P - s * v), m: s > 0 ? 'Tu as retiré le montant. Le tarif augmente : le nouveau prix est plus grand.' : 'Tu as ajouté le montant. Une réduction fait baisser le prix.' }])];
        }
        case 'Pourcentage d\'une partie d\'un effectif': {
          const [t, p, r] = N;
          return [{ a: d(t * p / 100), m: 'C\'est le nombre d\'inscrits à l\'association sportive. Il faut encore en prendre une partie.' }, { a: d(t * r / 100), m: 'Tu as calculé le deuxième pourcentage sur tout le collège. Il porte seulement sur les inscrits.' }, { a: d(t * (p + r) / 100), m: 'Tu as additionné les deux pourcentages. Ils ne portent pas sur la même quantité.' }];
        }
        case 'Lire un graphique de proportionnalité': {
          const x = N[0], k = rep0 / x;
          return [{ a: d(x), m: 'C\'est la valeur de départ, sur l\'axe horizontal. Monte jusqu\'à la droite, puis lis sur l\'axe vertical.' }, { a: d(k), m: 'C\'est la valeur pour $1$ L. On la demande pour un autre volume.' }, { a: x > 2 ? [d(rep0 + k), d(rep0 - k)] : d(rep0 + k), m: 'Tu es à une graduation près. Suis bien les lignes du quadrillage avec le doigt.' }];
        }
        case 'Défi : au-delà du graphique': {
          const x = N[0], k = rep0 / x;
          return [{ a: d(k), m: 'C\'est la valeur pour $1$ L, donc le coefficient. Il reste à l\'utiliser.' }, { a: d(10 * k), m: 'C\'est la plus grande valeur du graphique, pour $10$ L. Le volume demandé est plus grand.' }, { a: d(10 * k + x - 10), m: AJOUT }, { a: d(x), m: 'C\'est le volume donné dans l\'énoncé. Cherche d\'abord la valeur pour $1$ L.' }];
        }
        case 'Reconnaître un tableau de proportionnalité':
          return [{ a: /^Oui/, m: 'Deux lignes qui augmentent ensemble ne suffisent pas. Refais les deux divisions, une par colonne, et compare les résultats.' }, { a: /^Non/, m: 'Refais les deux divisions, une par colonne : on compare les quotients, pas les écarts entre les nombres.' }];
        case 'Reconnaître la proportionnalité par les quotients':
          return [{ a: /augmente/, m: 'Le prix d\'un taxi augmente aussi avec la distance, sans être proportionnel. Ce sont les quotients qui décident.' }, { a: /ajouter/, m: 'Dans une situation de proportionnalité, on multiplie toujours par le même nombre. On n\'ajoute pas.' }, { a: /^Oui, car les quotients/, m: 'Calcule les trois quotients, sans oublier la dernière colonne.' }, { a: /ne sont pas tous égaux/, m: 'Refais les trois divisions, prix ÷ durée, avec soin.' }];
        case 'Nuage de points : la proportionnalité est-elle plausible ?':
          return [{ a: /en même temps/, m: 'Augmenter ensemble ne suffit pas. Regarde si les points sont presque alignés, et avec quel point du repère.' }, { a: /qui ne passe pas/, m: 'Vérifie deux choses avec une règle : les points sont-ils presque alignés ? Et où leur droite coupe-t-elle l\'axe vertical ?' }, { a: /ne sont pas alignés/, m: 'Pose une règle sur les points. Avec des mesures, un petit écart est normal : on cherche s\'ils sont presque alignés.' }, { a: /^Oui : les points/, m: 'Prolonge le nuage vers la gauche, jusqu\'à l\'axe vertical. Vérifie aussi avec une règle que les points ne dessinent pas une courbe.' }];
        case 'Défi : Calcul de distance réelle à partir d\'une échelle': case 'Défi : Calcul de distance réelle sur carte à l\'échelle': {
          const [, n, c] = N, D = n * c;
          return [{ a: d(D), m: 'C\'est la distance réelle en centimètres. Il reste à la convertir en kilomètres.' }, { a: d(D / 100), m: 'C\'est la distance réelle en mètres. Il reste à la convertir en kilomètres.' }, { a: [d(D / 1000), d(D / 10000), d(D / 1e6)], m: 'Le calcul avec l\'échelle semble juste, mais pas la conversion : $1$ km $= 1\\,000$ m et $1$ m $= 100$ cm.' }, { a: [o.decimal(n / c, 3), o.decimal(n / c / 1e5, 3)], m: 'Tu as divisé. De la carte à la réalité, les longueurs sont multipliées.' }];
        }
        case 'Défi : Distance sur la carte à partir d\'une distance réelle': {
          const [, n, k] = N;
          return [{ a: d(k * 1e5), m: 'C\'est la distance réelle en centimètres. Il reste à utiliser l\'échelle.' }, { a: [d(rep0 / 10), d(rep0 / 100), d(rep0 * 10)], m: 'L\'idée est bonne, mais vérifie la conversion : passe des kilomètres aux mètres, puis des mètres aux centimètres.' }, { a: d(k * n), m: 'Tu as multiplié. De la réalité à la carte, les longueurs sont divisées.' }];
        }
        case 'Défi : retrouver l\'échelle': {
          const [c, D] = N;
          return [{ a: d(D * 1e5), m: 'C\'est la distance réelle en centimètres. Combien de centimètres réels un seul centimètre de la carte représente-t-il ?' }, { a: [d(rep0 / 10), d(rep0 / 100), ...(c === 10 ? [] : [d(rep0 * 10)])], m: 'L\'idée est bonne, mais vérifie la conversion : passe des kilomètres aux mètres, puis des mètres aux centimètres.' }, { a: o.decimal(D / c, 6), m: 'Les deux distances ne sont pas dans la même unité. Convertis d\'abord les kilomètres en centimètres.' }];
        }
        case 'Défi : retrouver un pourcentage': {
          const [P, Q] = N, v = Math.abs(P - Q);
          return [{ a: d(v), m: 'C\'est la variation en euros. Il faut la comparer au prix de départ.' }, { a: [o.decimal(v / Q * 100, 0), o.decimal(v / Q * 100, 1), o.decimal(v / Q * 100, 2)], m: 'Tu as comparé la variation au nouveau prix. On la compare toujours au prix de départ.' }, { a: d(Q / P * 100), m: 'C\'est le nouveau prix, en pourcentage de l\'ancien. On demande seulement la variation.' }, { a: d(v / P), m: 'La proportion est juste, sous forme décimale. Écris-la en pourcentage.' }];
        }
        default: return [];
      }
    },

    familles_5P1() {
      return {
        1: [
          () => { // valeur manquante sur une double règle
            const X = pick([
              ['Au marché, le prix des cerises est proportionnel à la masse.', 'Masse (kg)', 'Prix (€)', [1, 2], [5, 6, 7, 8, 9]],
              ['Le volume d\'eau versé par ce robinet est proportionnel à la durée.', 'Durée (min)', 'Volume (L)', [2, 3, 5], [7, 8, 9, 12]],
              ['La surface peinte est proportionnelle au volume de peinture.', 'Volume (L)', 'Surface (m²)', [1, 2, 3], [8, 9, 11, 12]],
              ['Le prix du tissu est proportionnel à la longueur.', 'Longueur (m)', 'Prix (€)', [1, 2, 4], [6, 7, 9, 11]],
              ['Pour un concert, le prix payé est proportionnel au nombre de places.', 'Places', 'Prix (€)', [2, 3], [12, 14, 15, 18]]
            ]);
            const a = pick(X[3]), b = a * pick(X[4]), n = rnd(4, 5), [i, j] = cherche(() => [rnd(1, n), rnd(1, n)], ([x, y]) => x !== y && x + y > 3);
            const h = Array.from({ length: n + 1 }, (_, k) => String(a * k)), bas = h.map((_, k) => (k === 0 ? '0' : k === i ? String(b * i) : k === j ? '?' : ''));
            return exo({
              title: 'Lire une double règle', skill: 'Calculer une valeur manquante par linéarité',
              statement: `${X[0]} Sur cette double règle, chaque valeur du haut correspond à la valeur juste en dessous.${regle(X[1], X[2], h, bas)}Quel nombre faut-il écrire à la place du point d'interrogation ?`, answer: String(b * j),
              hint1: 'En bas, tous les intervalles entre deux graduations ont la même valeur. Laquelle ?',
              hint2: i === 1 ? `Sous $${a}$, on lit $${b}$. Sous $${a * j}$, c'est $${j}$ fois plus.` : `De $0$ à $${b * i}$, on avance de $${i}$ intervalles : chacun vaut $${b * i} \\div ${i}$.`,
              solution: `${i === 1 ? `Un intervalle vaut $${b}$.` : `De $0$ à $${b * i}$, on avance de $${i}$ intervalles. Chacun vaut $${b * i} \\div ${i} = ${b}$.`}\n\nLe point d'interrogation est au bout de $${j}$ ${j > 1 ? 'intervalles' : 'intervalle'} : $${j} \\times ${b} = ${b * j}$.`,
              fautes: [{ a: [rep(b * i + a * (j - i)), rep(b * i + (j - i))], m: 'As-tu avancé en bas du même écart qu\'en haut, ou de $1$ par graduation ? En bas, un intervalle a une autre valeur : cherche-la d\'abord.' },
                { a: [rep(b * (j + 1)), rep(b * (j - 1))], m: 'Tu es à une graduation près. Compte les intervalles à partir de $0$.' },
                { a: String(a * j), m: 'C\'est le nombre de la règle du haut. On cherche celui de la règle du bas.' }]
            });
          },
          () => { // part coloriée en pourcentage
            const n = pick([4, 5, 5, 10, 10, 20, 20]), m = cherche(() => rnd(1, n - 1), (x) => 2 * x !== n), v = 100 / n;
            const [cols, u, haut] = n === 20 ? [10, 28, 28] : [n, 280 / n, 36]; let s = '';
            for (let i = 0; i < n; i++) s += rect((i % cols) * u, Math.floor(i / cols) * haut, u, haut, { fond: i < m ? C.bleu : undefined, f: 0.5, w: 1.4 });
            const barre = n < 20, F = fig(`${barre ? 'Barre partagée' : 'Rectangle partagé'} en ${n} cases égales, dont ${m} ${m > 1 ? 'coloriées' : 'coloriée'} en bleu.`, s);
            const t = barre ? pick([['Cette barre montre l\'avancement d\'un téléchargement.', 'Quel pourcentage est déjà téléchargé (en bleu) ?'], ['Cette barre montre l\'énergie d\'un personnage dans un jeu.', 'Quel pourcentage d\'énergie lui reste-t-il (en bleu) ?'], ['Cette barre montre la charge d\'une tablette.', 'Quel est son pourcentage de charge (en bleu) ?']]) : pick([['Un potager est partagé en parcelles de même taille. Les parcelles bleues sont plantées.', 'Quel pourcentage du potager est planté ?'], ['Un mur est couvert de carreaux de même taille.', 'Quel pourcentage des carreaux est bleu ?']]);
            return exo({
              title: 'Un pourcentage sur une figure', skill: 'Comprendre ce que veut dire « pour cent »',
              statement: `${t[0]}${F}${t[1]}`, answer: String(m * v), placeholder: 'Nombre, sans le signe %',
              hint1: 'La figure entière représente $100\\,\\%$. Que représente une seule case ?', hint2: `Il y a $${n}$ cases égales : chacune représente $100 \\div ${n} = ${v}$, donc $${v}\\,\\%$.`,
              solution: `La figure entière représente $100\\,\\%$. Elle a $${n}$ cases égales : une case représente $${v}\\,\\%$.\n\n${m > 1 ? `Il y a $${m}$ cases bleues : $${m} \\times ${v} = ${m * v}$` : 'Il y a une seule case bleue'}, soit $${m * v}\\,\\%$.`,
              fautes: [{ a: String(m), m: 'Tu as compté les cases bleues. Une case ne vaut pas $1\\,\\%$ : combien de cases font $100\\,\\%$ ?' },
                { a: String(100 - m * v), m: 'C\'est le pourcentage de ce qui n\'est pas bleu. Relis la question.' },
                ...(n >= 10 ? [] : [{ a: String(n), m: 'C\'est le nombre total de cases. Ensemble, elles représentent $100\\,\\%$.' }]),
                ...(n === 10 || m * v === 10 ? [] : [{ a: String(m * 10), m: 'Tu as compté $10\\,\\%$ par case. Cela marche avec dix cases : compte celles de la figure.' }])]
            });
          },
          () => { // situations proportionnelles ou non
            const p = prenom(), oui = Math.random() < 0.5, [bons, autres] = oui ? [PROP, NON] : [NON, PROP], b = pick(bons), F = tire(autres, 3), maj = (s) => s[0].toUpperCase() + s.slice(1);
            return qcm({
              title: 'Proportionnel ou non ?', skill: 'Reconnaître une situation de proportionnalité',
              statement: `${p.nom} cherche deux grandeurs qui ${oui ? 'sont' : '**ne sont pas**'} proportionnelles. Quelle proposition convient ?`,
              bon: maj(b[0]), faux: F.map(([s, m]) => [maj(s), `${m} ${oui ? 'Cette situation n\'est pas proportionnelle.' : 'Cette situation est proportionnelle.'}`]),
              hint1: 'Teste chaque proposition : si la première grandeur double, la deuxième double-t-elle toujours ?', hint2: 'Méfie-toi des sommes payées une seule fois, et des grandeurs qui ne partent pas de zéro.',
              solution: `${b[1]}\n\nCes deux grandeurs ${oui ? 'sont donc proportionnelles' : 'ne sont donc pas proportionnelles'} : ${b[0]}.`
            });
          }
        ],
        2: [
          () => { // choisir le calcul
            const g = rnd(1, 3), p = prenom();
            if (g === 1) {
              const [obj, prix] = pick([['stylos', [1.5, 2, 2.5]], ['livres de poche', [6, 7, 8]], ['balles', [2, 3, 4]], ['plants de tomates', [1.5, 2, 3]], ['places de manège', [2.5, 3, 4]]]), k = pick(prix), [a, c] = cherche(() => [rnd(4, 9), rnd(3, 14)], ([x, y]) => x !== y && x * k !== y && Number.isInteger(x * k)), B = a * k;
              return qcm({
                title: 'Quel calcul donne la réponse ?', skill: 'Choisir un calcul sans l\'effectuer',
                statement: `Le prix est proportionnel à la quantité : $${a}$ ${obj} coûtent $${B}$ €. Quel calcul donne le prix, en euros, de $${c}$ ${obj} ?`,
                bon: `$${B} \\div ${a} \\times ${c}$`,
                faux: melange([[`$${B} ${c > a ? '+' : '-'} ${Math.abs(c - a)}$`, `Il y a bien $${Math.abs(c - a)}$ ${Math.abs(c - a) > 1 ? 'objets' : 'objet'} ${c > a ? 'de plus' : 'de moins'}, mais un objet ne coûte pas $1$ €. On ne mélange pas des objets et des euros.`],
                  [`$${B} \\times ${c}$`, `Ce calcul compte $${B}$ € pour chaque objet. Or $${B}$ €, c'est le prix de $${a}$ objets.`],
                  [`$${B} \\div ${c} \\times ${a}$`, `Le prix d'un seul objet s'obtient avec les $${a}$ objets qui coûtent $${B}$ €. Ici, les deux quantités sont échangées.`],
                  [`$${a} \\div ${B} \\times ${c}$`, 'La division est à l\'envers : elle donne un nombre d\'objets pour $1$ €, pas un prix.']]),
                hint1: 'Quel calcul donne d\'abord le prix d\'un seul objet ?', hint2: 'On partage le prix total entre les objets, puis on multiplie par la quantité demandée.',
                solution: `Un seul objet coûte $${B} \\div ${a}$ €. On multiplie ensuite par $${c}$ : $${B} \\div ${a} \\times ${c}$.\n\nOn trouve $${eur(c * k)}$ €.`
              });
            }
            if (g === 2) {
              const P = pick([30, 40, 60, 80, 120, 150]), t = cherche(() => pick([10, 15, 20, 25, 30, 40]), (x) => x < P), hausse = Math.random() < 0.4, s = hausse ? '+' : '-', part = `\\dfrac{${t}}{100} \\times ${P}`;
              return qcm({
                title: 'Quel calcul donne la réponse ?', skill: 'Choisir un calcul sans l\'effectuer',
                statement: `${hausse ? `L'abonnement ${p.de} à la salle de sport coûte` : `${p.nom} repère une veste à`} $${P}$ €. Son prix ${hausse ? 'augmente' : 'baisse'} de $${t}\\,\\%$. Quel calcul donne le nouveau prix, en euros ?`,
                bon: `$${P} ${s} ${part}$`,
                faux: melange([[`$${P} ${s} ${t}$`, `$${t}\\,\\%$ ne veut pas dire $${t}$ €. C'est une partie du prix, à calculer d'abord.`],
                  [`$${part}$`, `Ce calcul donne seulement le montant de la ${hausse ? 'hausse' : 'baisse'}. On demande le nouveau prix.`],
                  [`$${P} ${hausse ? '-' : '+'} ${part}$`, `Le montant est bien calculé, mais le prix ${hausse ? 'augmente' : 'baisse'} : dans quel sens faut-il aller ?`],
                  [`$${P} ${s} ${P} \\div ${t}$`, `Diviser par $${t}$ ne donne pas $${t}\\,\\%$. Pour cent veut dire « pour $100$ ».`]].filter((x, i) => i < 3 || net(P / t) !== net(P * t / 100))),
                hint1: `Écris d'abord le calcul qui donne $${t}\\,\\%$ de $${P}$ €.`, hint2: `Le nouveau prix est-il plus grand ou plus petit que $${P}$ € ?`,
                solution: `La ${hausse ? 'hausse' : 'baisse'} vaut $${part}$. On ${hausse ? 'l\'ajoute au' : 'la retire du'} prix de départ : $${P} ${s} ${part}$.\n\nLe nouveau prix est $${eur(P * (1 + (hausse ? t : -t) / 100))}$ €.`
              });
            }
            const [f, h] = cherche(() => [rnd(7, 24), rnd(7, 24)], ([x, y]) => x !== y), [A, B, lieu] = pick([['filles', 'garçons', 'Un club de judo'], ['débutants', 'confirmés', 'Un cours d\'échecs'], ['collégiens', 'lycéens', 'Une chorale']]);
            return qcm({
              title: 'Quel calcul donne la réponse ?', skill: 'Choisir un calcul sans l\'effectuer',
              statement: `${lieu} compte $${f}$ ${A} et $${h}$ ${B}. ${p.nom} veut le pourcentage de **${A}**. Quelle fraction faut-il écrire en pourcentage ?`,
              bon: `$${frac(f, f + h)}$`,
              faux: melange([[`$${frac(f, h)}$`, `Cette fraction compare les ${A} aux ${B}. Un pourcentage compare une partie au total.`], [`$${frac(h, f + h)}$`, `Le total est bon, mais la partie ne l'est pas : on veut les ${A}.`], [`$${frac(f, 100)}$`, `Le groupe ne compte pas $100$ personnes. Quel est son effectif total ?`], [`$${frac(h, f)}$`, `Cette fraction compare les ${B} aux ${A}. Un pourcentage compare une partie au total.`]]),
              hint1: 'Un pourcentage compare une partie au total. Combien sont-ils en tout ?', hint2: `En tout, il y a $${f} + ${h}$ personnes.`,
              solution: `En tout, il y a $${f} + ${h} = ${f + h}$ personnes, dont $${f}$ ${A}. La proportion est $${frac(f, f + h)}$.`
            });
          },
          () => { // élection des délégués
            const net4 = (x, z) => x >= 3 && x * 100 % z === 0 && x * 100 / z !== z && 2 * x !== z && Math.round(x / (z - x) * 100) !== z;
            const t = pick([20, 20, 25, 25, 30]), v = cherche(() => { const l = [rnd(2, 13), rnd(2, 9), rnd(2, 8)]; return l.concat(t - l[0] - l[1] - l[2]); }, (l) => l[3] >= 1 && l[3] < 12 && new Set(l).size === 4 && l.some((x) => net4(x, t)));
            const l = melange(v), P = prenoms(4), i = cherche(() => rnd(0, 3), (k) => net4(l[k], t)), r = l[i] * 100 / t;
            return exo({
              title: 'L\'élection des délégués', skill: 'Exprimer une proportion en pourcentage',
              statement: `Pour élire les délégués, chaque élève de la classe a voté pour un seul candidat. Voici les résultats.\n\n${tableau([['Candidat', ...P.map((p) => p.nom)], ['Voix', ...l.map(String)]])}\n\nQuel pourcentage des voix ${P[i].nom} a-t-${P[i].il} obtenu ?`, answer: String(r), placeholder: 'Nombre, sans le signe %',
              hint1: 'Un pourcentage compare une partie au total. Combien y a-t-il de voix en tout ?', hint2: `En tout, il y a $${t}$ voix. Écris la proportion, puis une fraction égale de dénominateur $100$.`,
              solution: `En tout, il y a $${l.join(' + ')} = ${t}$ voix. ${P[i].nom} en a $${l[i]}$ :\n$$\\frac{${l[i]}}{${t}} = ${nb(net(l[i] / t))} = \\frac{${r}}{100}$$\n${P[i].nom} a obtenu $${r}\\,\\%$ des voix.`,
              fautes: [{ a: String(l[i]), m: 'C\'est le nombre de voix, pas un pourcentage : la classe ne compte pas $100$ élèves.' }, { a: [rep(Math.round(l[i] / (t - l[i]) * 100)), rep(Math.round(l[i] / (t - l[i]) * 1000) / 10)], m: 'Tu as comparé avec les voix des autres candidats. Le total compte toutes les voix.' },
                { a: rep(net(l[i] / t)), m: 'La proportion est juste, sous forme décimale. Il reste à l\'écrire en pourcentage.' }, { a: String(100 - r), m: 'C\'est le pourcentage de tous les autres candidats réunis.' }, { a: String(t), m: 'C\'est le nombre total de voix. Compare-lui le nombre de voix du candidat.' }]
            });
          },
          () => { // vitesse constante : distance ou durée
            const [qui, V] = pick([['Un train', [2, 2.4, 2.5, 3]], ['Une voiture sur l\'autoroute', [1.8, 2]], ['Un cycliste', [0.3, 0.4]], ['Un bateau', [0.4, 0.5, 0.6]], ['Une coureuse', [0.2]]]);
            const v = pick(V), t0 = pick([10, 15, 20, 30]), d0 = net(v * t0), dist = Math.random() < 0.5, h = (t) => (t < 60 ? `${t} min` : t === 60 ? '1 h' : `1 h ${t - 60} min`), dur = (t) => (t < 60 ? `$${t}$ min` : `$1$ h $${t - 60}$ min`);
            if (dist) {
              const t = pick([70, 75, 80, 90, 100, 105, 110]), D = net(v * t);
              return exo({
                title: 'À vitesse constante', skill: 'Utiliser une vitesse constante',
                statement: `${qui} roule`.replace(/(Un bateau) roule/, '$1 avance').replace(/(Une coureuse) roule/, '$1 court') + ` à vitesse constante et parcourt $${nb(d0)}$ km en $${t0}$ min. Quelle distance, en km, ${/^Une/.test(qui) ? 'parcourt-elle' : 'parcourt-il'} en ${dur(t)} ?`, answer: rep(D),
                hint1: 'À vitesse constante, la distance est proportionnelle à la durée. Écris les deux durées en minutes.', hint2: `$1$ h $${t - 60}$ min, c'est $60 + ${t - 60} = ${t}$ min. Combien de kilomètres en $5$ ou $10$ min ?`,
                solution: `$1$ h $${t - 60}$ min $= ${t}$ min.\n\nEn $${t0}$ min : $${nb(d0)}$ km. En $1$ min : $${nb(d0)} \\div ${t0} = ${nb(v)}$ km.\n\nEn $${t}$ min : $${t} \\times ${nb(v)} = ${nb(D)}$ km.`,
                fautes: [{ a: rep(net(v * (100 + t - 60))), m: 'As-tu compté une heure comme cent minutes ? Une heure en compte soixante.' }, { a: rep(net(v * 60)), m: 'C\'est la distance parcourue en une heure. Compte aussi les minutes en plus.' }, { a: rep(net(v * (t - 60))), m: 'Tu as compté seulement les minutes. Il y a aussi une heure entière.' }, { a: rep(net(d0 + t - t0)), m: AJOUT }, { a: rep(v), m: 'C\'est la distance parcourue en une minute.' }]
              });
            }
            const t = cherche(() => 5 * rnd(3, 11), (x) => x !== t0 && x !== 2 * t0 && 2 * x !== t0 && deux(10 * v * x / 10) && Number.isInteger(net(v * x * 2))), D = net(v * t);
            return exo({
              title: 'À vitesse constante', skill: 'Utiliser une vitesse constante',
              statement: `${qui} roule`.replace(/(Un bateau) roule/, '$1 avance').replace(/(Une coureuse) roule/, '$1 court') + ` à vitesse constante et parcourt $${nb(d0)}$ km en $${t0}$ min. En combien de minutes ${/^Une/.test(qui) ? 'parcourt-elle' : 'parcourt-il'} $${nb(D)}$ km ?`, answer: rep(t),
              hint1: 'À vitesse constante, la durée est proportionnelle à la distance. Quelle distance est parcourue en une minute ?', hint2: `En $1$ min : $${nb(d0)} \\div ${t0} = ${nb(v)}$ km. Combien de fois cette distance dans $${nb(D)}$ km ?`,
              solution: `En $1$ min, la distance est $${nb(d0)} \\div ${t0} = ${nb(v)}$ km.\n\nPour $${nb(D)}$ km, il faut $${nb(D)} \\div ${nb(v)} = ${t}$ min.`,
              fautes: [{ a: rep(net(t0 + D - d0)), m: AJOUT }, { a: rep(net(D * v)), m: 'Tu as multiplié la distance par la distance d\'une minute. Cherche plutôt combien de fois elle y est contenue.' }, { a: rep(net(t + t0)), m: 'As-tu ajouté la durée de l\'énoncé ? On compte à partir du départ.' }, { a: rep(Math.abs(t - t0)), m: 'C\'est l\'écart entre les deux durées. On demande la durée totale du trajet.' }, { a: String(t0), m: `C'est la durée pour $${nb(d0)}$ km. La distance demandée est différente.` }]
            });
          }
        ],
        3: [
          () => { // un point mal placé dans un graphique
            const [de, axeX, K, u] = pick([['Le prix des cerises, en euros, est proportionnel à la masse, en kg.', 'Masse (kg)', [5, 6, 8], 'kg'], ['Le prix des tours de manège, en euros, est proportionnel à leur nombre.', 'Nombre de tours', [2, 3], 'tours'], ['Le prix d\'une barque, en euros, est proportionnel à la durée, en heures.', 'Durée (h)', [8, 10, 12], 'h'], ['Le prix d\'un ruban, en euros, est proportionnel à la longueur, en mètres.', 'Longueur (m)', [2, 3, 4], 'm']]);
            const k = pick(K), [x, e] = cherche(() => [rnd(2, 6), pick([-2, -1, 1, 2])], ([w, z]) => w !== k && w + z >= 2 && w + z <= 7 && k * (w + z) !== w), y = k * (x + e), p = prenom(), l = [1, 2, 3, 4, 5, 6];
            const F = repere({ x: [0, 7], y: [0, 7 * k], pasX: 1, pasY: k, points: l.map((z) => [z, z === x ? y : k * z, '', C.bleu]), plus: ({ X, Y }) => T(-4, Y(7 * k) - 20, 'Prix (€)', { a: 'start', t: 12 }) + T(X(7), Y(0) + 34, axeX, { a: 'end', t: 12 }), dit: `Repère, ${axeX} en abscisse et prix en euros en ordonnée. Points ${l.map((z) => `(${z} ; ${z === x ? y : k * z})`).join(', ')}.` });
            return exo({
              title: 'Le point mal placé', skill: 'Reconnaître la proportionnalité sur un graphique',
              statement: `${de} ${p.nom} a placé six points, mais un seul est mal placé : son prix est faux.${F}Quel est le **bon prix**, en euros, pour ce point ?`, answer: String(k * x),
              hint1: 'Dans une situation de proportionnalité, tous les points sont alignés avec l\'origine. Lequel n\'est pas aligné avec les autres ?', hint2: `Lis un point bien placé pour trouver le prix pour $1$, puis multiplie.`,
              solution: `Tous les points sont alignés avec l'origine, sauf celui d'abscisse $${x}$.\n\nPour les autres, le prix pour $1$ est $${k}$ €. Le bon prix pour $${x}$ est donc $${x} \\times ${k} = ${k * x}$ €.`,
              fautes: [{ a: String(y), m: 'Tu as bien trouvé le point, mais tu as lu le prix faux. Où devrait-il être pour s\'aligner avec les autres ?' }, { a: String(x), m: 'C\'est l\'abscisse du point mal placé. On demande un prix : lis l\'axe vertical.' }, { a: String(k), m: 'C\'est le prix pour $1$. Il reste à calculer celui du point mal placé.' }]
            });
          },
          () => { // photo agrandie sans la déformer
            const [w, h] = pick([[10, 15], [9, 12], [12, 16], [12, 18], [8, 12], [15, 20], [15, 10], [16, 12], [20, 15], [18, 12], [12, 9]]), m = cherche(() => pick([1.5, 2, 2.5, 3]), (z) => Number.isInteger(w * z) && Number.isInteger(h * z)), W = w * m, H = h * m, larg = Math.random() < 0.5;
            const e = Math.min(205 / (w + W), 150 / H), x0 = w * e + 14, t = (v) => `${v} cm`;
            const boite = (x, a, b, s1, s2) => rect(x, (H - b) * e, a * e, b * e, { fond: C.bleu }) + T(x + a * e / 2, H * e + 19, s1, { t: 13 }) + (x ? T(x + a * e + 8, (H - b / 2) * e + 5, s2, { a: 'start', t: 13 }) : T(-8, (H - b / 2) * e + 5, s2, { a: 'end', t: 13 }));
            const F = fig(`Deux rectangles. La photo mesure ${w} cm de large et ${h} cm de haut. L'agrandissement mesure ${larg ? '? de large et ' + H + ' cm de haut' : W + ' cm de large et ? de haut'}.`, boite(0, w, h, t(w), t(h)) + boite(x0 + 10, W, H, larg ? '?' : t(W), larg ? t(H) : '?'));
            const [cn, ci, cg] = larg ? [H, h, w] : [W, w, h], [n1, n2] = larg ? ['hauteur', 'largeur'] : ['largeur', 'hauteur'];
            return exo({
              title: 'Agrandir une photo sans la déformer', skill: 'Reconnaître un agrandissement',
              statement: `On agrandit une photo sans la déformer : ses dimensions restent proportionnelles.${F}Quelle est la **${n2}** de l'agrandissement, en cm ?`, answer: rep(cg * m),
              hint1: `Compare les deux ${n1}s : par combien la ${n1} est-elle multipliée ?`, hint2: `$${cn} \\div ${ci} = ${nb(m)}$ : toutes les longueurs sont multipliées par ce nombre.`,
              solution: `La ${n1} passe de $${ci}$ cm à $${cn}$ cm : elle est multipliée par $${cn} \\div ${ci} = ${nb(m)}$.\n\nLa ${n2} est multipliée par le même nombre : $${cg} \\times ${nb(m)} = ${cg * m}$ cm.`,
              fautes: [{ a: rep(cg + cn - ci), m: 'Tu as ajouté le même nombre de centimètres aux deux dimensions : la photo serait déformée. Pour agrandir, on multiplie.' }, { a: rep(net(cn * ci / cg)), m: 'As-tu relié les bonnes dimensions ? Compare une largeur avec une largeur, une hauteur avec une hauteur.' }, { a: rep(m), m: 'C\'est le nombre par lequel on multiplie les longueurs. Il reste à l\'utiliser.' }, { a: rep(cg), m: `C'est la ${n2} de la photo de départ. Elle change aussi.` }]
            });
          },
          () => { // trois mélanges
            const mode = rnd(1, 3), un = (l, f) => { const z = f(...l); return l.filter((a) => a === z).length === 1 ? l.indexOf(z) : -1; };
            const M = cherche(() => [0, 1, 2].map(() => { const s = rnd(2, 6), c = pick([2, 2.5, 3, 3.5, 4, 5]); return [s, s * c, c]; }), (l) => {
              const [S, E, K] = [0, 1, 2].map((i) => l.map((z) => z[i])), g = un(K, Math.min), a = un(S, Math.max), b = un(E, Math.min);
              return E.every(Number.isInteger) && new Set(K).size === 3 && a >= 0 && b >= 0 && (mode === 1 ? g !== a && g !== b : mode === 2 ? g === b && g !== a : g === a && g !== b);
            });
            const P = prenoms(3), K = M.map((z) => z[2]), g = K.indexOf(Math.min(...K)), [prod, eau, mot] = pick([['Sirop (verres)', 'Eau (verres)', 'sirop'], ['Concentré (bouchons)', 'Eau (bouchons)', 'concentré']]), un1 = mot === 'sirop' ? 'verre' : 'bouchon';
            return qcm({
              title: 'Le mélange le plus sucré', skill: 'Comparer des proportions',
              statement: `${P[0].nom}, ${P[1].nom} et ${P[2].nom} préparent une boisson avec le même ${mot} sucré et de l'eau.\n\n${tableau([['', ...P.map((p) => p.nom)], [prod, ...M.map((z) => String(z[0]))], [eau, ...M.map((z) => String(z[1]))]])}\n\nQuelle boisson est la plus sucrée ?`,
              bon: `Celle ${P[g].de}`,
              faux: [0, 1, 2].filter((i) => i !== g).map((i) => [`Celle ${P[i].de}`, `Dans cette boisson, il y a $${M[i][1]} \\div ${M[i][0]} = ${nb(K[i])}$ ${un1}s d'eau pour **un** ${un1} de ${mot}. Fais le même calcul pour les autres.`]).concat([['Elles sont toutes aussi sucrées', `Compare la quantité d'eau pour **un** seul ${un1} de ${mot} : elle n'est pas la même partout.`]]),
              hint1: `Ni le ${mot} seul, ni l'eau seule ne suffisent : compare l'eau pour un même nombre de ${un1}s de ${mot}.`, hint2: `Pour chaque boisson, calcule le nombre de ${un1}s d'eau pour un seul ${un1} de ${mot}.`,
              solution: `On calcule l'eau pour **un** ${un1} de ${mot}.\n\n${P.map((p, i) => `- ${p.nom} : $${M[i][1]} \\div ${M[i][0]} = ${nb(K[i])}$`).join('\n')}\n\nLa boisson la plus sucrée a le moins d'eau pour un ${un1} de ${mot} : c'est celle ${P[g].de}.`
            });
          },
          () => { // affirmations sur les pourcentages
            const v = () => Math.random() < 0.5, [a, b] = cherche(() => [pick([10, 20, 30, 40, 60]), pick([25, 50, 70, 80, 90])], ([x, y]) => x !== y), Q = 20 * rnd(3, 15), R0 = 10 * rnd(4, 19), [n, t] = pick([[12, 40], [18, 60], [14, 20], [9, 25], [16, 50], [30, 40]]), P = pick([40, 60, 80, 100, 200]), s = pick([10, 20, 30]);
            const X = [
              (z) => [`$${a}\\,\\%$ de $${b}$ est ${z ? 'égal à' : 'plus grand que'} $${b}\\,\\%$ de $${a}$.`, `Les deux calculs donnent $${a} \\times ${b} \\div 100 = ${nb(a * b / 100)}$.`],
              (z) => [`$5\\,\\%$ de $${Q}$ est ${z ? 'la moitié de' : 'plus grand que'} $10\\,\\%$ de $${Q}$.`, `$10\\,\\%$ de $${Q}$ font $${Q / 10}$, et $5\\,\\%$ font $${nb(Q / 20)}$, deux fois moins.`],
              (z) => [`$10\\,\\%$ de $${R0}$ est égal à $${z ? R0 / 10 : R0 - 10}$.`, `$10\\,\\%$, c'est le dixième : $${R0} \\div 10 = ${R0 / 10}$.`],
              (z) => [`$${n}$ élèves sur $${t}$, c'est $${z ? n * 100 / t : n}\\,\\%$ des élèves.`, `$${n} \\div ${t} = ${nb(n / t)}$, soit $${n * 100 / t}\\,\\%$.`],
              (z) => [`Un prix de $${P}$ € baisse de $50\\,\\%$, puis encore de $50\\,\\%$ : on paie $${z ? P / 4 : 0}$ €.`, `Après la première baisse, on paie $${P / 2}$ €. La deuxième porte sur $${P / 2}$ € : on paie $${P / 4}$ €.`],
              (z) => [`Un prix baisse de $${s}\\,\\%$, puis augmente de $${s}\\,\\%$ : ${z ? 'il est plus bas qu\'au départ' : 'il revient au prix de départ'}.`, `La hausse porte sur un prix plus petit : elle ne rend pas tout ce que la baisse a retiré.`]
            ];
            const l = cherche(() => tire(X, 5).map((f) => { const z = v(), [x, y] = f(z); return { t: x, v: z, p: y }; }), (r) => { const c = r.filter((x) => x.v).length; return c >= 1 && c <= 4; });
            return multi({
              titre: 'Des affirmations sur les pourcentages', competence: 'Comprendre un pourcentage', sujet: 'Juger chaque affirmation, avec un calcul si nécessaire.', propositions: l,
              indice: 'Un pourcentage porte toujours sur une quantité. Cherche laquelle.', indice2: 'Pars de $10\\,\\%$, le dixième. Pour deux changements de suite, essaie avec un prix de $100$ €.'
            });
          }
        ],
        4: [
          () => { // hausse et baisse successives
            const [p, r] = pick([[10, 10], [20, 20], [30, 30], [40, 40], [20, 20], [10, 10], [20, 30], [40, 30], [30, 20], [10, 20], [10, 30]]), baisse = Math.random() < 0.5, i = baisse ? -1 : 1;
            const P = cherche(() => 10 * rnd(4, 40), (x) => Number.isInteger(net(x * p / 100)) && deux(x * (1 + i * p / 100) * r / 100) && x <= 300), A = net(P * (1 + i * p / 100)), v = net(A * r / 100), F = net(A - i * v), obj = pick(['Une paire de rollers', 'Une trottinette', 'Un casque audio', 'Un sac à dos de randonnée', 'Une montre de sport']), g = /^Une/.test(obj) ? 'elle' : 'il';
            return exo({
              title: 'Une hausse et une baisse qui se suivent', skill: 'Enchaîner deux pourcentages',
              statement: `${obj} coûte $${P}$ €. Son prix ${baisse ? 'baisse' : 'augmente'} de $${p}\\,\\%$. Un mois plus tard, le nouveau prix ${baisse ? 'augmente' : 'baisse'} de $${r}\\,\\%$. Combien coûte-t-${g} à la fin, en euros ?`, answer: rep(F),
              hint1: 'Calcule d\'abord le prix après le premier changement. Sur quel prix porte le deuxième pourcentage ?', hint2: `Après le premier changement, le prix est $${nb(A)}$ €. Le deuxième pourcentage se calcule sur ce prix.`,
              solution: `**Premier changement.** $${p}\\,\\%$ de $${P}$ € font $${nb(P * p / 100)}$ €. Le prix devient $${P} ${baisse ? '-' : '+'} ${nb(P * p / 100)} = ${nb(A)}$ €.\n\n**Deuxième changement.** $${r}\\,\\%$ de $${nb(A)}$ € font $${eur(v)}$ €. Le prix devient $${nb(A)} ${baisse ? '+' : '-'} ${eur(v)} = ${eur(F)}$ €.${p === r ? `\n\nOn ne retrouve pas $${P}$ € : les deux pourcentages ne portent pas sur le même prix.` : ''}`,
              fautes: [p === r ? { a: String(P), m: 'C\'est le prix de départ. Les deux changements ne se compensent pas : le deuxième pourcentage se calcule sur le nouveau prix.' } : { a: rep(net(P * (1 + i * (p - r) / 100))), m: 'Tu as calculé les deux pourcentages sur le prix de départ. Le deuxième porte sur le nouveau prix.' },
                { a: rep(A), m: 'C\'est le prix après le premier changement. Il en reste un.' }, { a: rep(v), m: 'C\'est le montant du deuxième changement. On demande le prix final.' }, { a: rep(net(A + i * v)), m: `Le deuxième montant est juste, mais relis l'énoncé : le prix ${baisse ? 'augmente' : 'baisse'} la deuxième fois.` }]
            });
          },
          () => { // prix avant la remise
            const [p, P] = cherche(() => [pick([10, 20, 25, 30, 40, 60]), 5 * rnd(4, 40)], ([x, y]) => Number.isInteger(y * (100 - x) / 100) && y !== x && y !== 100), N = P * (100 - p) / 100, q0 = p === 25 ? 25 : 10, n = (100 - p) / q0, obj = pick(P < 60 ? ['Un jeu de société', 'Une lampe de bureau', 'Un ballon de basket', 'Un sweat'] : ['Un blouson', 'Une raquette de tennis', 'Une enceinte', 'Un sac de voyage']), un = q0 === 25 ? 25 : 10, k = 100 / un;
            const F = bande([{ v: 100 - p, t: `${N} €`, c: C.bleu }, { v: p, t: `${p} %`, c: C.orange }], { total: '100 % : prix de départ', l: 270, dit: `Bande qui représente le prix de départ, 100 %. Une partie de ${100 - p} % vaut ${N} euros, l'autre, ${p} %, est la remise.` });
            return exo({
              title: 'Retrouver le prix avant la remise', skill: 'Remonter un pourcentage',
              statement: `${obj} coûte $${N}$ € après une remise de $${p}\\,\\%$. Quel était son prix avant la remise, en euros ?`, answer: String(P),
              hint1: 'La remise se calcule sur le prix de départ, qu\'on ne connaît pas. Quel pourcentage de ce prix paie-t-on ?', hint2: `On paie $100\\,\\% - ${p}\\,\\% = ${100 - p}\\,\\%$ du prix de départ. Cherche ce que valent $${un}\\,\\%$.`,
              solution: `On paie $100\\,\\% - ${p}\\,\\% = ${100 - p}\\,\\%$ du prix de départ.${F}\n\n$${100 - p}\\,\\%$ font $${N}$ €, donc $${un}\\,\\%$ font $${N} \\div ${n} = ${eur(N / n)}$ €.\n\n$100\\,\\%$ font $${k} \\times ${eur(N / n)} = ${P}$ €.\n\nOn vérifie : $${p}\\,\\%$ de $${P}$ € font $${eur(P * p / 100)}$ €, et $${P} - ${eur(P * p / 100)} = ${N}$.`,
              fautes: [{ a: rep(net(N * (100 + p) / 100)), m: 'Tu as calculé le pourcentage sur le prix soldé. La remise a été calculée sur le prix de départ, plus grand.' }, { a: String(N + p), m: `Tu as ajouté $${p}$ €. $${p}\\,\\%$ ne veut pas dire $${p}$ €.` }, { a: rep(net(N * (100 - p) / 100)), m: 'Tu as enlevé la remise une deuxième fois. Le prix de départ est plus grand que le prix payé.' }, { a: rep(net(P * p / 100)), m: 'C\'est le montant de la remise. On demande le prix de départ.' }, { a: rep(net(N * p / 100)), m: 'Tu as pris ce pourcentage du prix payé. On demande le prix de départ, plus grand que le prix payé.' }]
            });
          },
          () => { // carte ou plein tarif
            const [lieu, un, plein, carte] = pick([['À la patinoire', 'séance', [6, 7, 8, 9], [12, 15, 18, 20, 25, 28, 30]], ['À la piscine', 'entrée', [4, 5, 6], [10, 12, 15, 18, 20, 25]], ['À la salle d\'escalade', 'séance', [10, 11, 12, 13], [25, 30, 35, 40, 45, 50]], ['Au cinéma', 'séance', [8, 9, 10, 11], [15, 18, 20, 25, 30, 35]]]);
            const propre = (x, y, z) => { const n0 = Math.floor(z / (x - y)) + 1, v = [n0 - 1, n0, n0 + 1], u = [Math.ceil(z / x), Math.floor(z / x)]; return !v.includes(x - y) && !v.includes(u[0]) && !u.includes(x - y) && Math.ceil(z / y) !== n0; };
            const [a, b, c] = cherche(() => { const x = pick(plein); return [x, rnd(2, x - 2), pick(carte)]; }, ([x, y, z]) => z % (x - y) !== 0 && y >= x * 0.4 && z / (x - y) > 3 && z / (x - y) < 16 && propre(x, y, z)), de = un === 'entrée' ? 'd\'entrées' : 'de séances', n = Math.floor(c / (a - b)) + 1, p = prenom();
            return exo({
              title: 'À partir de combien de fois la carte est-elle avantageuse ?', skill: 'Comparer deux tarifs',
              statement: `${lieu}, il y a deux tarifs.\n\n- Sans carte : $${a}$ € par ${un}.\n- Avec une carte à $${c}$ €, valable un an : $${b}$ € par ${un}.\n\nÀ partir de combien ${de} dans l'année ${p.nom} paie-t-${p.il} moins cher avec la carte ?`, answer: String(n),
              hint1: `Combien d'euros la carte fait-elle gagner à chaque ${un} ?`, hint2: `Elle fait gagner $${a} - ${b} = ${a - b}$ € par ${un}. Il faut gagner plus de $${c}$ € pour rembourser la carte.`,
              solution: `À chaque ${un}, la carte fait gagner $${a} - ${b} = ${a - b}$ €. Il faut gagner plus que les $${c}$ € de la carte.\n\n- Pour $${n - 1}$ ${un}s : $${n - 1} \\times ${a - b} = ${(n - 1) * (a - b)}$ €, c'est moins que $${c}$ €.\n- Pour $${n}$ ${un}s : $${n} \\times ${a - b} = ${n * (a - b)}$ €, c'est plus que $${c}$ €.\n\nOn vérifie pour $${n}$ ${un}s : $${n} \\times ${a} = ${n * a}$ € sans carte, et $${c} + ${n} \\times ${b} = ${c + n * b}$ € avec la carte.`,
              fautes: [{ a: String(n - 1), m: 'Calcule les deux prix pour ce nombre : le tarif avec la carte est-il déjà le plus bas ?' }, { a: [rep(Math.round(c / (a - b) * 100) / 100), rep(Math.round(c / (a - b) * 10) / 10)], m: `L'idée est bonne, mais on ne fait qu'un nombre entier ${de}. Teste les deux entiers voisins.` },
                { a: [String(Math.ceil(c / a)), String(Math.floor(c / a))], m: `Tu as cherché combien ${de} sans carte on paie avec $${c}$ €. Avec la carte, chaque ${un} se paie encore.` }, { a: String(a - b), m: `C'est ce que la carte fait gagner, en euros, à chaque ${un}.` }, { a: String(n + 1), m: 'Pour ce nombre, la carte est avantageuse. Est-ce vraiment la première fois ? Compare aussi les deux prix pour des nombres plus petits.' }]
            });
          }
        ]
      };
    }
  });
})();
