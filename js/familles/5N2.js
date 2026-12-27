/**
 * 5N2 (5e, Nombres relatifs) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/5N2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, par, plus, pl, rep, exo, qcm, multi, tableau, programme } = G.atelier;
  const { C, fig, T, L, rect, point, fleche, ligne, repere } = G.atelierFigures;
  const va = Math.abs;
  const suite = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  /** Avec son signe et des parenthèses : (+7), (-4) */
  const sg = (x) => `(${x > 0 ? '+' : ''}${nb(x)})`;
  const s = (l) => l.reduce((x, y) => x + y, 0);
  /** Valeur prévue pour une réponse fausse : zéro s'écrit en texte */
  const v = (x) => (Math.round(x * 100) / 100 === 0 ? '0' : Math.round(x * 100) / 100);
  /** Nombres écrits dans les formules d'un énoncé, figure retirée */
  const lus = (q) => (q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, '').match(/\$+[^$]+\$+/g) || []).join(' ').replace(/\{,\}/g, '.').match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [];
  /** Droite horizontale graduée de 1 en 1 ; ecrits : nombres affichés */
  const axe = (a, b, u, ecrits) => fleche([(a - 0.6) * u, 0], [(b + 0.8) * u, 0])
    + suite(a, b).map((x) => L(x * u, -6, x * u, 6, { w: x ? 1.4 : 2.6 }) + (ecrits.includes(x) ? T(x * u, 25, x, { t: 14 }) : '')).join('');

  const DIST = 'Tu as additionné les distances à zéro. On ne les additionne que si les deux nombres ont le même signe.';
  const SIGNE = 'La distance à zéro est bonne, mais pas le signe. Quel nombre est le plus loin de zéro ? C\'est lui qui donne son signe.';
  const contraires = (a, b) => [{ a: [v(va(a) + va(b)), v(-va(a) - va(b))], m: DIST }, { a: v(-a - b), m: SIGNE }];
  const negatifs = (a, b) => [
    { a: v(-a - b), m: 'La distance à zéro est bonne. Mais on part à gauche de zéro et on recule encore : de quel côté arrive-t-on ?' },
    { a: [v(va(a) - va(b)), v(va(b) - va(a))], m: 'Tu as soustrait les distances à zéro. On recule deux fois dans le même sens : elles s\'ajoutent.' }
  ];
  const moinsNeg = (a, b) => [ // a - b, avec b négatif
    { a: v(a + b), m: `Tu as ajouté $${nb(b)}$. Soustraire un nombre, c'est ajouter son opposé, et l'opposé de $${nb(b)}$ est positif.` },
    { a: v(-a - b), m: 'As-tu changé le signe du premier nombre ? Quand on ajoute l\'opposé, seul le deuxième nombre change de signe.' },
    { a: v(b - a), m: 'La distance à zéro est bonne, mais pas le signe. Écris l\'addition de l\'opposé, puis place le premier nombre sur une droite graduée.' }
  ];

  Object.assign(G, {
    fautes_5N2(q) {
      const N = lus(q), [a, b, c] = N, t = q.title;
      const autre = (f) => String(f.a) !== String(q.answer); // l'erreur tombe parfois sur la bonne réponse
      if (/^Addition d'un nombre positif|^Addition de signes contraires/.test(t)) return contraires(a, b);
      if (/^Addition de deux n/.test(t)) return negatifs(a, b);
      if (/^Corriger l'erreur/.test(t)) return [{ a: v(N[N.length - 1]), m: 'C\'est le résultat du travail qui contient l\'erreur. Trouve la ligne fausse, corrige-la, puis refais la suite du calcul.' }];
      if (/^Trouver l'erreur/.test(t)) {
        return [{ a: '1', m: 'La ligne 1 est le calcul de départ : l\'erreur vient après. Compare chaque ligne avec celle qui la précède.' },
          { a: ['2', '3', '4', '5'].filter((x) => x !== String(q.answer)), m: 'Calcule la valeur de chaque ligne, à partir de la ligne 1. La première qui change de valeur est la première ligne fausse.' }];
      }
      switch (t) {
        case 'Comparaison de nombres relatifs (le plus grand)': case 'Comparaison de nombres relatifs (le plus petit)':
          return [{ a: /./, m: a < 0 && b < 0 ? 'Les deux nombres sont négatifs : sur la droite graduée, le plus loin de zéro est le plus à gauche. L\'ordre est inversé.' : 'Un nombre négatif est à gauche de zéro, un nombre positif est à droite. Le plus petit est toujours le plus à gauche.' }];
        case 'Comparaison à l\'aide de la distance à zéro':
          return [{ a: /loin/, m: 'Ce nombre est bien le plus loin de zéro. Mais à gauche de zéro, plus on s\'éloigne, plus les nombres sont petits.' },
            { a: /proche/, m: 'La raison est juste, mais regarde le sens du signe : de deux nombres négatifs, le plus proche de zéro est le plus à droite.' },
            { a: /./, m: 'Les distances à zéro sont bien comparées. Mais pour deux nombres négatifs, l\'ordre est l\'inverse de celui des distances à zéro.' }];
        case 'Le plus petit de quatre relatifs': case 'Le plus grand de quatre relatifs': {
          const g = /grand/.test(t), mx = Math.max(...N), mn = Math.min(...N);
          return [
            { a: v(g ? mn : mx), m: `C'est le plus ${g ? 'petit' : 'grand'} des quatre nombres. Relis la question.` },
            { a: N.filter((x) => x !== mx && x !== mn).map(v), m: g
              ? 'Un autre nombre de la liste est plus à droite sur la droite graduée. Entre deux nombres négatifs, le plus grand est le plus proche de zéro.'
              : 'Un autre nombre de la liste est plus à gauche sur la droite graduée. Entre deux nombres négatifs, le plus petit est le plus loin de zéro.' }
          ];
        }
        case 'Lire l\'abscisse d\'un point': {
          const k = Number(q.answer);
          return [{ a: v(-k), m: 'Le nombre de graduations est bon, mais pas le côté : à gauche de zéro, les nombres sont négatifs ; à droite, ils sont positifs.' },
            { a: v(k + Math.sign(k)), m: 'As-tu compté le trait du zéro ? On compte les intervalles : le premier trait après zéro vaut déjà une unité.' }];
        }
        case 'Lire une abscisse (trouver le pas)': {
          const e = [...q.statement.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => Number(m[1].replace('−', '-').replace(',', '.'))).filter((x) => x), k = Number(String(q.answer).replace(',', '.')), p = e[0] / 2;
          return p ? [
            { a: v(-k), m: 'La distance à zéro est bonne, mais pas le côté : à gauche de zéro, les nombres sont négatifs ; à droite, ils sont positifs.' },
            { a: [v(k / p), v(-k / p)], m: 'Tu as compté les graduations. Cherche ensuite ce que vaut une seule graduation : ici, ce n\'est pas $1$.' },
            ...(p === 0.5 ? [] : [{ a: [v(2 * k), v(-2 * k)], m: 'Entre les deux nombres écrits sur la droite, il y a deux intervalles : une graduation vaut la moitié de cet écart.' }])
          ] : [];
        }
        case 'Opposé d\'un nombre relatif':
          return [{ a: v(a), m: 'C\'est le nombre de départ. Son opposé est à la même distance de zéro, mais de l\'autre côté.' }];
        case 'Somme de deux nombres opposés':
          if (/ldots/.test(q.statement)) {
            return [{ a: v(a), m: 'Ajouter ce nombre éloigne encore plus de zéro. Pour revenir à zéro, dans quel sens faut-il aller ?' },
              { a: '0', m: 'Ajouter $0$ ne change rien : la somme resterait égale au nombre de départ.' }];
          }
          return N.length > 2
            ? [{ a: '0', m: 'Les deux nombres opposés s\'annulent bien. Mais il y a un troisième terme dans la somme.' }, { a: [v(2 * a + b), v(2 * c + b)], m: 'As-tu additionné les distances à zéro du premier et du dernier nombre ? Leurs signes sont contraires.' }]
            : [{ a: [v(2 * a), v(-2 * a)], m: DIST }, { a: [v(a), v(-a)], m: 'Pars du premier nombre sur la droite graduée et avance du second. À quel endroit arrives-tu ?' }];
        case 'Comparer à un nombre donné': {
          const k = N[N.length - 1], l = N.slice(0, -1), faux = l.filter((x) => (x < 0 && k < 0 ? x > k : x < k)).length;
          return [{ a: v(l.filter((x) => x > k).length), m: 'C\'est ce qu\'on obtient en comptant les nombres supérieurs. Relis le mot « inférieurs », puis compte ceux qui sont à gauche.' },
            ...(k < 0 ? [{ a: v(faux), m: 'C\'est ce qu\'on obtient en rangeant les nombres négatifs comme les positifs. À gauche de zéro, le plus loin de zéro est le plus petit.' }] : []),
            { a: v(l.filter((x) => x < 0).length), m: 'C\'est le nombre de nombres négatifs dans la liste. Compare chacun d\'eux au nombre donné.' }].filter(autre);
        }
        case 'Compléter une égalité avec un nombre relatif':
          return [{ a: v(b + a), m: 'Tu as ajouté les deux nombres. Pour trouver un terme manquant, on soustrait le terme connu au résultat.' },
            { a: v(a - b), m: 'Remplace le nombre manquant par ta réponse : trouves-tu bien le résultat écrit à droite ? Vérifie le signe.' }];
        case 'Soustraction simple aboutissant à un nombre négatif':
          return [{ a: v(b - a), m: 'Tu as soustrait dans l\'autre ordre. Ici, on enlève plus que ce qu\'on a : de quel côté de zéro arrive-t-on ?' },
            { a: [v(a + b), v(-a - b)], m: 'Tu as additionné les deux nombres. On part du premier et on recule du second.' }];
        case 'Soustraction d\'un nombre positif à un négatif : $(-a) - b$':
          return [{ a: v(va(a) + b), m: 'La distance à zéro est bonne. Mais on part à gauche de zéro et on recule encore : quel est le signe du résultat ?' },
            { a: [v(a + b), v(-a - b)], m: 'Tu as avancé au lieu de reculer. Soustraire un nombre positif, c\'est aller vers la gauche.' }];
        case 'Soustraction d\'un nombre négatif : $a - (-b)$': case 'Soustraction de deux nombres négatifs : $(-a) - (-b)$': case 'Soustraction de nombres relatifs':
          return moinsNeg(a, b);
        case 'Enchaînement d\'additions et soustractions de relatifs':
          return [{ a: v(a + b), m: 'C\'est le résultat de la première opération. Il reste à soustraire le dernier nombre.' },
            { a: v(a + b + c), m: 'Tu as ajouté le dernier nombre. Soustraire un nombre positif, c\'est ajouter son opposé, qui est négatif.' },
            { a: v(a - b - c), m: 'As-tu additionné les distances à zéro des deux premiers nombres ? Leurs signes sont contraires.' },
            { a: v(-a - b - c), m: 'Vérifie le signe de la première somme : c\'est celui du nombre le plus loin de zéro.' }];
        case 'Somme de plusieurs relatifs': {
          const p = s(N.filter((x) => x > 0)), n = s(N.filter((x) => x < 0));
          return [{ a: v(p - n), m: 'Tu as additionné toutes les distances à zéro, sans tenir compte des signes $-$.' }, { a: v(-p - n), m: SIGNE },
            { a: [v(p), v(n)], m: 'Tu n\'as pris que les nombres d\'un seul signe. Il reste à réunir la somme des positifs et celle des négatifs.' }];
        }
        case 'Retrouver un point à partir de ses coordonnées': {
          const P = {}; for (const m of q.statement.matchAll(/point (\w), (\d+) vers la (\w+) et (\d+) vers le (\w+)/g)) P[m[1]] = [(m[3] === 'gauche' ? -1 : 1) * m[2], (m[5] === 'bas' ? -1 : 1) * m[4]];
          return Object.keys(P).filter((k) => P[k][0] !== a || P[k][1] !== b).map((k) => ({ a: k, m: P[k][0] === b && P[k][1] === a
            ? 'Tu as échangé les deux coordonnées. Le premier nombre se lit sur l\'axe horizontal, le second sur l\'axe vertical.'
            : P[k][0] === -a ? 'Vérifie le premier nombre : s\'il est négatif, le point est à gauche de l\'origine ; s\'il est positif, à droite.' : 'Vérifie le second nombre : s\'il est négatif, le point est en dessous de l\'origine ; s\'il est positif, au-dessus.' }))
            .concat([{ a: /./, m: 'Pars de l\'origine. Le premier nombre dit de combien aller à gauche ou à droite, le second de combien descendre ou monter.' }]);
        }
        case 'Problème : baisse de température':
          return [{ a: v(a + b), m: 'Tu as ajouté les degrés. La température baisse : on descend sur le thermomètre.' }, { a: v(b - a), m: 'Le nombre de degrés est bon, mais la température passe en dessous de zéro.' }];
        case 'Problème : écart de températures': case 'Problème : altitudes': {
          const [h, l] = [Math.max(a, b), Math.min(a, b)], d = /altitudes/.test(t);
          return [{ a: [v(h + l), v(-h - l)], m: `Tu as soustrait les distances à zéro. Les deux ${d ? 'altitudes' : 'températures'} sont de part et d'autre de zéro : il faut d'abord aller jusqu'à zéro, puis continuer.` },
            { a: v(l - h), m: d ? 'La distance est bonne, mais une différence d\'altitude se compte du plus haut au plus bas : elle est positive.' : 'Le nombre de degrés est bon, mais la température a augmenté : on calcule arrivée moins départ.' }];
        }
        case 'Trouver le nombre manquant (soustraction)':
          return [{ a: v(b - a), m: 'La distance à zéro est bonne, mais pas le signe. Remplace $x$ par ta réponse et effectue la soustraction pour vérifier.' },
            { a: [v(a + b), v(-a - b)], m: 'As-tu additionné les deux nombres connus ? On cherche ce qu\'il faut enlever au premier pour obtenir le second.' }];
        case 'Carré magique de relatifs': {
          const R = [...q.statement.matchAll(/^\| (.+) \| (.+) \| (.+) \|$/gm)].map((m) => m.slice(1).map((x) => (/x/.test(x) ? 'x' : /dots/.test(x) ? '?' : Number(x.replace(/\$/g, ''))))), plein = R.find((l) => l.every((x) => typeof x === 'number')), lx = R.find((l) => l.includes('x'));
          if (!plein || !lx) return [];
          const S = s(plein), o = s(lx.filter((x) => typeof x === 'number'));
          return [{ a: v(S), m: 'C\'est la somme commune à toutes les lignes. Il reste à enlever les deux autres nombres de la ligne qui contient $x$.' },
            { a: v(S + o), m: 'Tu as ajouté les deux autres nombres de la ligne à la somme commune. Pour trouver un terme manquant, on soustrait.' },
            { a: v(o - S), m: 'La distance à zéro est bonne, mais pas le signe. Additionne les trois nombres de la ligne pour vérifier.' }].filter(autre);
        }
        case 'Problème : solde d\'un compte': {
          const d = N[3];
          return [{ a: v(a - b - c), m: 'As-tu compté le don ? C\'est une recette : elle s\'ajoute au solde.' }, { a: v(a - b - c - d), m: 'Tu as retiré le don. Un don reçu est une recette : il s\'ajoute au solde.' },
            { a: v(b + c - a - d), m: 'Le montant est bon. Compare les dépenses à l\'argent disponible : le compte est-il à découvert ?' }, { a: v(a - b + d), m: 'As-tu oublié la deuxième facture ? Relis toutes les opérations de l\'énoncé, une par une.' }];
        }
        case 'Défi : Chaîne de calculs de relatifs avec crochets': {
          const [x, y, z, w, k] = N, dans = y + z - w, fin = /\] - \(/.test(q.statement) ? -k : k;
          return [{ a: v(x - (y + z + w) + fin), m: 'Dans les crochets, le dernier nombre est négatif et on le soustrait : cela revient à ajouter son opposé.' },
            { a: v(x + dans + fin), m: 'Tu as ajouté le résultat des crochets. Il y a un signe $-$ devant : on le soustrait.' },
            { a: v(x - y + z - w + fin), m: 'As-tu enlevé les crochets trop tôt ? Calcule d\'abord tout leur contenu, puis soustrais le résultat.' },
            { a: v(x - dans), m: 'Il manque le dernier terme, après les crochets.' }, { a: v(x - dans - fin), m: 'Vérifie le dernier terme : que devient-il quand on enlève ses parenthèses ?' }];
        }
        default: return [];
      }
    },

    familles_5N2() {
      return {
        1: [
          () => { // thermomètre
            const p = pick([1, 1, 2]), g = 5 * p, haut = 2 * g, bas = p === 1 ? -20 : -30, x = cherche(() => p * rnd(bas / p + (p === 1 ? 1 : 3), haut / p - 1), (y) => y % g !== 0 && (y < 0 || Math.random() < 0.3));
            const Y = (y) => -y / p * (p === 1 ? 7.6 : 9), n = Math.floor(x / g) * g, d = (x - n) / p, prochain = x < 0 ? n + g : n; let S = rect(-5, Y(x), 10, Y(bas) - Y(x) + 6, { fond: C.rouge, f: 0.85, w: 0 }) + rect(-5, Y(haut) - 8, 10, Y(bas) - Y(haut) + 14, { w: 1.4 });
            for (let y = bas; y <= haut; y += p) S += L(y % g ? 9 : 7, Y(y), y % g ? 15 : 20, Y(y), { w: y ? 1.4 : 2.4 }) + (y % g ? '' : T(28, Y(y) + 5, y, { a: 'start', t: 14 }));
            return exo({
              title: 'Lire un thermomètre', skill: 'Lire un nombre relatif sur une graduation',
              statement: `Quelle température indique ce thermomètre, en °C ?${fig(`Thermomètre gradué de ${txt(bas)} à ${txt(haut)}, un nombre écrit tous les ${g} degrés, cinq intervalles entre deux nombres écrits. Le liquide monte jusqu'à ${d} ${pl(d, 'intervalle')} au-dessus de ${txt(n)}.`, S)}`, answer: String(x),
              hint1: 'Entre deux nombres écrits, combien y a-t-il d\'intervalles ? Combien de degrés vaut chacun ?', hint2: `Un intervalle vaut $${p}$ ${pl(p, 'degré')}. Pars de $${prochain}$ et ${x < 0 ? 'descends' : 'monte'}.`,
              solution: `Entre deux nombres écrits, il y a $5$ intervalles pour $${g}$ degrés : un intervalle vaut $${p}$ ${pl(p, 'degré')}.\n\n${x < 0 ? `Le liquide s'arrête en dessous de $${prochain}$, à $${5 - d}$ ${pl(5 - d, 'intervalle')} : $${prochain} - ${(5 - d) * p} = ${x}$.` : `Le liquide s'arrête à $${d}$ ${pl(d, 'intervalle')} au-dessus de $${n}$ : $${n} + ${d * p} = ${x}$.`}\n\nIl fait $${x}$ °C.`,
              fautes: [
                ...(x < 0 && prochain ? [{ a: v(prochain + (5 - d) * p), m: 'Tu as compté en montant. En dessous de zéro, plus on descend, plus on s\'éloigne de zéro.' }] : []),
                ...(x < 0 ? [{ a: v(n - d * p), m: `Le liquide est au-dessus de $${n}$, pas en dessous. Entre quels nombres écrits s'arrête-t-il ?` }] : []),
                { a: v(-x), m: 'Regarde de quel côté de zéro le liquide s\'arrête : c\'est ce qui donne le signe.' },
                ...(p === 2 ? [{ a: v(x < 0 ? prochain - (5 - d) : n + d), m: 'Un intervalle ne vaut pas $1$ degré ici : il y a $5$ intervalles entre deux nombres écrits.' }] : [])
              ]
            });
          },
          () => { // ascenseur
            const [d, m] = cherche(() => [rnd(-4, 6), rnd(3, 9) * pick([1, -1])], ([x, y]) => x && x + y >= -4 && x + y <= 7 && (x * (x + y) < 0 || (Math.random() < 0.15 && x < 0))), f = d + m, h = 19; let S = '';
            for (let i = -4; i <= 7; i++) S += rect(0, -i * h, 60, h, { w: 1.2, fond: i === d ? C.bleu : undefined, f: 0.45 }) + T(-10, -i * h + 14, i, { a: 'end', t: 13 });
            S += L(-34, h, 78, h, { w: 2.6 }) + T(84, h - 1, 'sol', { a: 'start', t: 13, c: C.gris }) + T(30, -d * h + 14, 'cabine', { t: 12, h: 1 });
            const mot = m > 0 ? 'monte' : 'descend';
            return exo({
              title: 'Trajet en ascenseur', skill: 'Ajouter un nombre relatif dans une situation concrète',
              statement: `La figure montre où se trouve la cabine d'un ascenseur.${fig(`Immeuble dont les étages vont de −4 à 7. La cabine est à l'étage ${txt(d)}.`, S)}Elle ${mot} de $${va(m)}$ étages. À quel étage arrive-t-elle ?`, answer: String(f),
              hint1: 'Lis d\'abord l\'étage de départ. Dans quel sens va la cabine ?', hint2: d * f < 0 ? `De l'étage $${d}$ à l'étage $0$, il y a $${va(d)}$ ${pl(d, 'étage')}. Combien en reste-t-il ?` : `Elle part de l'étage $${d}$ et ${mot} de $${va(m)}$ étages : passe-t-elle par le niveau $0$ ?`,
              solution: `La cabine part de l'étage $${d}$ et ${mot} de $${va(m)}$ étages :\n$$${d} ${plus(m)} = ${f}$$\n\nElle arrive à l'étage $${f}$.${d * f < 0 ? ` On vérifie : $${va(d)}$ ${pl(d, 'étage')} jusqu'au niveau $0$, puis encore $${va(f)}$.` : ''}`,
              fautes: [{ a: v(d - m), m: `La cabine ${mot} : tu es allé dans l'autre sens.` }, { a: v(f - Math.sign(m)), m: 'As-tu compté l\'étage de départ ? Le premier étage parcouru mène déjà au suivant.' }, { a: v(-f), m: 'Regarde le numéro écrit sur la figure à l\'arrivée : est-on au-dessus ou en dessous du niveau $0$ ?' },
                ...(d < 0 && m > 0 ? [{ a: v(m - d), m: 'Tu as ajouté le numéro de l\'étage et le nombre d\'étages parcourus sans regarder les signes. Suis le trajet sur la figure.' }] : [])]
            });
          },
          () => { // déplacement sur une droite
            const [a, b] = cherche(() => [rnd(-7, 7), rnd(3, 11) * pick([1, -1])], ([x, y]) => { const z = x + y; return va(x) > 1 && va(z) > 1 && va(z) <= 7 && va(z) !== va(y) && va(z) !== va(x) && va(x) !== va(y) && (x < 0 || y < 0); }), c = a + b, u = 20;
            const S = axe(-7, 7, u, [-5, 0, 5]) + point([a * u, 0], C.bleu) + point([c * u, 0], C.bleu) + fleche([a * u, -20], [c * u, -20], { c: C.bleu }) + T(a * u, -30, 'départ', { c: C.bleu, t: 13 }), sens = b > 0 ? 'droite' : 'gauche';
            return qcm({
              title: 'Addition lue sur une droite graduée', skill: 'Relier un déplacement et une addition de relatifs',
              statement: `Quelle addition correspond à ce déplacement ?${fig(`Droite graduée de 1 en 1, de −7 à 7. Une flèche part de ${txt(a)} et arrive à ${txt(c)}.`, S)}`,
              bon: `$${sg(a)} + ${sg(b)}$`,
              faux: melange([[`$${sg(a)} + ${sg(-b)}$`, 'Le départ et la longueur sont bons. Mais avancer vers la droite, c\'est ajouter un nombre positif ; reculer vers la gauche, un nombre négatif.'],
                [`$${sg(a)} + ${sg(c)}$`, 'Le second nombre doit dire de combien on se déplace, et non l\'endroit où l\'on arrive.'],
                [`$${sg(c)} + ${sg(-b)}$`, 'C\'est le déplacement inverse. Regarde où commence la flèche, et où est sa pointe.'],
                [`$${sg(-a)} + ${sg(b)}$`, 'Relis l\'abscisse du départ : est-elle à gauche ou à droite de zéro ?']]),
              hint1: 'Une addition se lit ainsi : point de départ, puis déplacement.', hint2: `La flèche part de $${a}$. De combien de graduations avance-t-elle, et dans quel sens ?`,
              solution: `La flèche part de $${a}$ et parcourt $${va(b)}$ graduations vers la ${sens} : on ajoute $${b}$.\n\n$${sg(a)} + ${sg(b)} = ${c}$, et la flèche arrive bien à $${c}$.`
            });
          },
          () => { // comparaisons vraies ou fausses
            const [a, b] = cherche(() => [rnd(2, 19), rnd(2, 19)], ([x, y]) => x < y), e = rnd(1, 9), [i, j] = cherche(() => [rnd(2, 9), rnd(11, 89)], ([x, y]) => y % 10 && y < 10 * x), k = rnd(5, 40), l = rnd(1, 9), m = rnd(2, 30), n = rnd(3, 30), o = rnd(1, 8);
            const P = [[-a, -b, `$-${a}$ est plus proche de zéro que $-${b}$, donc plus à droite`], [-(e + i / 10), -(e + j / 100), `les distances à zéro sont $${nb(e + i / 10)}$ et $${nb(e + j / 100)}$ : la plus grande donne le nombre le plus petit`],
              [l / 10, -k, 'un nombre strictement positif est plus grand que tout nombre strictement négatif'], [0, -m, 'zéro est plus grand que tout nombre strictement négatif'], [-(n + o / 10), -n, `$-${n}$ est plus proche de zéro que $-${nb(n + o / 10)}$`]];
            const props = cherche(() => tire(P, 4).map(([x, y, p]) => { const [g, d] = Math.random() < 0.5 ? [x, y] : [y, x], sup = Math.random() < 0.5; return { t: `$${nb(g)} ${sup ? '>' : '<'} ${nb(d)}$`, v: sup ? g > d : g < d, p: `${p[0].toUpperCase()}${p.slice(1)}.` }; }), (r) => r.some((x) => x.v) && r.some((x) => !x.v));
            return multi({
              titre: 'Comparaisons de relatifs à juger', competence: 'Comparer deux nombres relatifs', sujet: 'Juger chaque comparaison, en imaginant les deux nombres sur une droite graduée.', question: 'Quelles comparaisons sont justes ?', propositions: props,
              indice: 'Le plus petit de deux nombres est celui qui est le plus à gauche.', indice2: 'Entre deux nombres négatifs, le plus petit est celui qui est le plus loin de zéro.'
            });
          }
        ],
        2: [
          () => { // signe sans calculer
            const k = (x) => cherche(() => [rnd(12, 95), rnd(12, 95)], ([p, q]) => (x ? p > q + 4 : q > p + 4)), T0 = Math.random() < 0.5, [a, b] = k(T0), [c, d] = k(Math.random() < 0.5), [e, f] = k(Math.random() < 0.5), g = rnd(12, 60), h = rnd(12, 60);
            const P = [
              { t: `$(-${a}) + ${b}$`, v: a > b, p: `${a > b ? `$-${a}$` : `$${b}$`} est le plus loin de zéro : il donne son signe.` },
              { t: `$${c} - ${d}$`, v: d > c, p: d > c ? 'On enlève plus que ce qu\'on a.' : 'On enlève moins que ce qu\'on a.' },
              { t: `$(-${e}) - (-${f})$`, v: e > f, p: `C'est $(-${e}) + ${f}$ : le plus loin de zéro est ${e > f ? `$-${e}$` : `$${f}$`}.` },
              { t: `$${g} - (-${h})$`, v: false, p: `C'est $${g} + ${h}$, une somme de deux nombres positifs.` },
              { t: `$(-${h}) - ${g}$`, v: true, p: `C'est $(-${h}) + (-${g})$ : on recule deux fois.` }];
            return multi({
              titre: 'Signe d\'un résultat, sans calculer', competence: 'Prévoir le signe d\'une somme ou d\'une différence', sujet: 'Ne pas effectuer les calculs : chercher seulement de quel côté de zéro on arrive.', question: 'Quels résultats sont strictement négatifs ?',
              propositions: cherche(() => tire(P, 4), (l) => l.some((x) => x.v) && l.some((x) => !x.v)), indice: 'Remplace d\'abord chaque soustraction par l\'addition de l\'opposé.', indice2: 'Quand les signes sont contraires, le nombre le plus loin de zéro donne son signe au résultat.'
            });
          },
          () => { // variation d'un score
            const [a, b] = cherche(() => [rnd(-8, 8) * 5, rnd(-8, 8) * 5], ([x, y]) => x && y && va(x) !== va(y) && va(x) !== 2 * va(y) && (x < 0 || y < 0)), p = prenom(), d = b - a;
            return exo({
              title: 'Points gagnés ou perdus dans une manche', skill: 'Calculer une variation',
              statement: `Voici le score ${p.de} dans un jeu, avant et après la dernière manche.${tableau([['Avant la manche', 'Après la manche'], [`$${a}$`, `$${b}$`]])}Combien de points ${p.nom} a-t-${p.il} marqués pendant cette manche ? *Écrire un nombre négatif si des points ont été perdus.*`, answer: String(d),
              hint1: `Le score est-il monté ou descendu ? Imagine $${a}$ et $${b}$ sur une droite graduée.`, hint2: `Une variation se calcule ainsi : valeur d'arrivée moins valeur de départ, donc $${b} - ${par(a)}$.`,
              solution: `La variation est la valeur d'arrivée moins la valeur de départ :\n$$${b} - ${par(a)} = ${b} ${plus(-a)} = ${d}$$\n\n${p.nom} a ${d > 0 ? 'gagné' : 'perdu'} $${va(d)}$ points. On vérifie : $${a} ${plus(d)} = ${b}$.`,
              fautes: [{ a: v(-d), m: 'La distance est bonne, mais pas le signe : on compte de « avant » vers « après ». Le score a-t-il monté ou descendu ?' },
                { a: [v(a + b), v(-a - b)], m: a * b < 0 ? 'Les deux scores sont de part et d\'autre de zéro. Pour passer de l\'un à l\'autre, il faut d\'abord aller jusqu\'à zéro, puis continuer.' : 'Tu as additionné les deux scores. On cherche ce qui fait passer de l\'un à l\'autre.' }, { a: v(b), m: 'C\'est le score après la manche. On demande les points marqués pendant la manche.' }]
            });
          },
          () => { // choisir le calcul
            const a = rnd(3, 9), b = cherche(() => rnd(2, 12), (x) => x !== a), k = rnd(0, 2), p = prenom(), e = pick([
              { u: 'degrés', x: [`Il fait $-${a}$ °C à l'aube. La température monte ensuite de $${b}$ degrés. Quelle température fait-il alors ?`, `Il faisait $-${a}$ °C ce matin. Il fait $${b}$ °C maintenant. De combien de degrés la température a-t-elle augmenté ?`, `La température vient de monter de $${b}$ degrés. Il fait maintenant $-${a}$ °C. Quelle température faisait-il avant ?`] },
              { u: 'points', x: [`${p.nom} a un score de $-${a}$. Puis ${p.il} gagne $${b}$ points. Quel est son nouveau score ?`, `${p.nom} avait un score de $-${a}$. Son score est maintenant de $${b}$. Combien de points a-t-${p.il} gagnés ?`, `${p.nom} vient de gagner $${b}$ points. Son score est maintenant de $-${a}$. Quel était son score avant ?`] },
              { u: 'mètres', x: [`Un drone sous-marin est à l'altitude $-${a}$ m. Il remonte de $${b}$ m. À quelle altitude arrive-t-il ?`, `Un oiseau vole à l'altitude $${b}$ m, juste au-dessus d'un poisson qui nage à l'altitude $-${a}$ m. Quelle distance les sépare ?`, `Un sous-marin vient de remonter de $${b}$ m. Il est maintenant à l'altitude $-${a}$ m. À quelle altitude était-il avant ?`] }
            ].filter((x) => k || x.u !== 'mètres')), X = [`$(-${a}) + ${b}$`, `$${b} - (-${a})$`, `$(-${a}) - ${b}$`];
            const M = ['Ce calcul part du nombre négatif et avance. Dans l\'énoncé, ce nombre est-il le point de départ d\'une hausse ?', 'Ce calcul donne l\'écart entre les deux nombres. L\'énoncé donne-t-il vraiment le début et la fin ?', 'Ce calcul part du nombre négatif et recule encore. Est-ce ce que demande l\'énoncé ?'];
            return qcm({
              title: 'Choisir le bon calcul de relatifs', skill: 'Traduire une situation par une addition ou une soustraction', statement: `${e.x[k]}\n\nQuel calcul répond à la question ?`, bon: X[k], faux: [0, 1, 2].filter((i) => i !== k).map((i) => [X[i], M[i]]),
              hint1: 'Que cherche-t-on : la valeur du début, celle de la fin, ou ce qui les sépare ?', hint2: ['On connaît le début et la hausse. On cherche la fin.', 'On connaît les deux valeurs. On cherche ce qui les sépare.', 'On connaît la fin et la hausse. Pour retrouver le début, on revient en arrière.'][k],
              solution: [`On part de $-${a}$ et on avance de $${b}$ : on ajoute $${b}$. Le calcul est ${X[0]}, et le résultat est $${b - a}$.`, `On cherche l'écart entre deux valeurs : la plus grande moins la plus petite. Le calcul est ${X[1]}, et le résultat est $${a + b}$.`, `Pour revenir au début, on défait la hausse : on enlève $${b}$ à la valeur finale. Le calcul est ${X[2]}, et le résultat est $${-a - b}$.\n\nOn vérifie : $${-a - b} + ${b} = -${a}$.`][k]
            });
          },
          () => { // distance entre deux points
            const dec = pick([1, 1, 2]), opp = Math.random() < 0.6, [x, y] = cherche(() => [rnd(-40, -2) / dec, (opp ? rnd(2, 40) : rnd(-40, -2)) / dec], ([p, q]) => q - p > 2 && p !== -q && va(p) !== 2 * va(q) && va(q) !== 2 * va(p)), z = Math.max(0, y);
            const W = 250, X = (t) => (t - x) / (z - x || 1) * W, [px, py, p0] = opp ? [0, W, Math.min(W - 45, Math.max(45, X(0)))] : [0, Math.min(W - 95, Math.max(70, X(y))), W];
            const S = fleche([-25, 0], [W + 30, 0]) + [[px, x, 'A'], [py, y, 'B'], [p0, 0, '']].map(([q, t, n]) => L(q, -7, q, 7) + T(q, 26, txt(t), { t: 14 }) + (n ? T(q, -14, n, { c: C.bleu }) : '')).join('');
            return exo({
              title: 'Distance entre deux points d\'une droite', skill: 'Calculer la distance de deux points d\'après leurs abscisses',
              statement: `Sur cette droite graduée, quelle est la distance $AB$ ? *La figure n'est pas à l'échelle.*${fig(`Droite graduée. Le point A a pour abscisse ${txt(x)}, le point B a pour abscisse ${txt(y)}.`, S)}`, answer: rep(y - x),
              hint1: 'Les points $A$ et $B$ sont-ils du même côté de zéro ?', hint2: `La distance est la plus grande abscisse moins la plus petite : $${nb(y)} - ${par(x)}$.`,
              solution: `On calcule la plus grande abscisse moins la plus petite :\n$$${nb(y)} - ${par(x)} = ${nb(y)} + ${nb(-x)} = ${nb(y - x)}$$\n\nLa distance $AB$ est $${nb(y - x)}$. ${opp ? `On vérifie : $${nb(-x)}$ de $A$ à zéro, puis $${nb(y)}$ de zéro à $B$.` : `On vérifie : $A$ est à $${nb(-x)}$ de zéro, $B$ à $${nb(-y)}$ seulement, et ils sont du même côté.`}`,
              fautes: [opp ? { a: [v(x + y), v(-x - y)], m: 'Tu as soustrait les distances à zéro. Pour aller de $A$ à $B$, on passe par zéro : les deux distances s\'ajoutent.' } : { a: [v(x + y), v(-x - y)], m: 'Tu as additionné les distances à zéro. Mais $A$ et $B$ sont du même côté : on ne passe pas par zéro.' }, { a: v(x - y), m: 'Une distance n\'est jamais négative : on calcule la plus grande abscisse moins la plus petite.' }]
            });
          }
        ],
        3: [
          () => { // graphique
            const H = [0, 4, 8, 12, 16, 20, 24], mn = -2 * rnd(2, 5), mx = 2 * rnd(2, 4), froid = rnd(1, 2), chaud = froid === 2 ? 4 : 3;
            const bonne = (l) => ([x, y]) => x !== y && l[x] && l[y] && (l[x] < 0 || l[y] < 0) && va(l[x]) !== va(l[y]) && va(l[x]) !== 2 * va(l[y]) && !(x === froid && y === chaud);
            const V = cherche(() => H.map((h, i) => (i === froid ? mn : i === chaud ? mx : 2 * rnd(mn / 2 + 1, mx / 2 - 1))), (l) => l.every((x, i) => (i < froid ? x - l[i + 1] <= 6 : true) && (i > 0 ? va(x - l[i - 1]) <= 10 : true)) && l[0] > l[froid] && l[4] >= l[5] && l[5] >= l[6] && l[3] > l[2] && H.some((h, x) => H.some((g, y) => x < y && bonne(l)([x, y]))));
            const ext = Math.random() < 0.5, [i, j] = cherche(() => tire([0, 1, 2, 3, 4, 5, 6], 2).sort((x, y) => x - y), bonne(V)), rp = ext ? mx - mn : V[j] - V[i];
            const F = repere({ x: [0, 24], y: [mn - 2, mx + 2], pasX: 4, pasY: 2, l: 270, plus: ({ X, Y }) => ligne(H.map((h, k) => [X(h), Y(V[k])]), { c: C.bleu, w: 2.4 }) + H.map((h, k) => point([X(h), Y(V[k])], C.bleu)).join('') + T(X(24), Y(0) - 8, 'h', { t: 13, c: C.gris }) + T(X(0) + 16, Y(mx + 2) - 4, '°C', { t: 13, c: C.gris }), dit: `Graphique des températures d'une journée. ${H.map((h, k) => `À ${h} h : ${txt(V[k])} °C`).join(' ; ')}.` });
            return exo({
              title: 'Températures lues sur un graphique', skill: 'Lire des nombres relatifs et calculer un écart',
              statement: `Voici la température relevée au cours d'une journée d'hiver. L'heure est sur l'axe horizontal, la température (en °C) sur l'axe vertical.${F}${ext ? 'Quel est l\'écart, en degrés, entre la température la plus haute et la plus basse ?' : `Quelle est la variation de température, en degrés, entre ${H[i]} h et ${H[j]} h ? *Écrire un nombre négatif pour une baisse.*`}`, answer: String(rp),
              hint1: ext ? 'Repère le point le plus haut et le point le plus bas. Lis leurs températures sur l\'axe vertical.' : 'Lis les deux températures sur l\'axe vertical. La température a-t-elle monté ou baissé ?', hint2: ext ? `La température la plus basse est $${mn}$ °C.` : `À ${H[i]} h, il fait $${V[i]}$ °C. On calcule arrivée moins départ.`,
              solution: ext ? `La température la plus haute est $${mx}$ °C, la plus basse est $${mn}$ °C.\n\nL'écart est $${mx} - (${mn}) = ${mx} + ${-mn} = ${rp}$ : il est de $${rp}$ degrés.` : `À ${H[i]} h, il fait $${V[i]}$ °C. À ${H[j]} h, il fait $${V[j]}$ °C.\n\nArrivée moins départ : $${V[j]} - ${par(V[i])} = ${V[j]} ${plus(-V[i])} = ${rp}$.\n\nLa variation est de $${rp}$ degrés : la température a ${rp > 0 ? 'monté' : 'baissé'}.`,
              fautes: ext ? [{ a: [v(mx + mn), v(-mx - mn)], m: 'Les deux températures sont de part et d\'autre de zéro. Compte les degrés jusqu\'à zéro, puis ceux qui restent.' }, { a: v(-rp), m: 'Un écart est positif : on calcule la température la plus haute moins la plus basse.' }]
                : [{ a: v(-rp), m: 'Le nombre de degrés est bon, mais pas le signe : compare la température du début et celle de la fin.' }, { a: [v(V[i] + V[j]), v(-V[i] - V[j])], m: 'Place les deux températures sur un thermomètre. De l\'une à l\'autre, combien de degrés faut-il parcourir ?' }, { a: v(V[j]), m: 'C\'est la température à la fin. On demande de combien elle a varié.' }]
            });
          },
          () => { // valeur de départ
            const k = rnd(0, 2), pr = prenom(), [d, p, r] = cherche(() => [[rnd(-6, 9), rnd(4, 9), rnd(2, 6)], [-rnd(4, 20), rnd(5, 15), rnd(2, 9)], [rnd(-15, 15), rnd(4, 15), rnd(3, 12)]][k], ([x, y, z]) => x && y !== z && y !== 2 * z && z !== 2 * y && x - y + z < 0 && x !== -(x - y + z) && x - y + z !== x - 2 * y + 2 * z), f = d - p + r;
            const E = [`Pendant la nuit, la température a baissé de $${p}$ degrés. Puis, le matin, elle a remonté de $${r}$ degrés. Il fait maintenant $${f}$ °C. Quelle température faisait-il au début de la nuit, en °C ?`,
              `Une plongeuse descend de $${p}$ m, puis remonte de $${r}$ m. Elle est alors à l'altitude $${f}$ m. À quelle altitude était-elle au départ, en m ?`,
              `Dans un jeu, ${pr.nom} perd $${p}$ points, puis en gagne $${r}$. Son score est maintenant de $${f}$ points. Quel était son score avant ces deux manches ?`][k];
            return exo({
              title: 'Retrouver la valeur de départ', skill: 'Remonter une suite de variations', statement: E, answer: String(d),
              hint1: 'On connaît la fin et on cherche le début : fais le chemin à l\'envers.', hint2: `Avant la hausse de $${r}$, la valeur était $${f} - ${r} = ${f - r}$.`,
              solution: `On part de la fin et on défait chaque étape, en commençant par la dernière.\n\nAvant la hausse de $${r}$ : $${f} - ${r} = ${f - r}$.\n\nAvant la baisse de $${p}$ : $${f - r} + ${p} = ${d}$.\n\nLa valeur de départ est $${d}$${[' °C', ' m', ''][k]}. On vérifie : $${d} - ${p} + ${r} = ${f}$.`,
              fautes: [{ a: v(f - p + r), m: 'Tu as refait les deux étapes à partir de la fin. Pour revenir au début, il faut les défaire.' }, { a: v(f - r), m: 'C\'est la valeur entre les deux étapes. Il reste à défaire la baisse.' },
                { a: v(f + p + r), m: 'Pour défaire une hausse, on enlève ; pour défaire une baisse, on ajoute.' }, { a: v(f - p - r), m: 'Pour défaire une baisse, il faut ajouter, et non enlever encore.' }]
            });
          },
          () => { // simplifier l'écriture
            const l = cherche(() => [0, 1, 2, 3].map((i) => ({ x: rnd(2, 15) * pick([1, -1]), m: i > 0 && Math.random() < 0.6 })), (e) => new Set(e.map((t) => va(t.x))).size === 4 && e.some((t) => t.m && t.x < 0) && e.some((t) => t.m && t.x > 0) && e.some((t, i) => i && !t.m)), val = (t) => (t.m ? -t.x : t.x);
            const ecrit = (S) => `$${S.map((x, i) => (i ? plus(x) : nb(x))).join(' ')}$`, S = l.map(val), change = (i) => S.map((x, j) => (j === i ? -x : x)), rang = (f) => l.findIndex((t, i) => i && f(t));
            const nn = rang((t) => t.m && t.x < 0), np = rang((t) => t.m && t.x > 0), pp = rang((t) => !t.m), q = sg(l[pp].x);
            return qcm({
              title: 'Simplifier une écriture avec des parenthèses', skill: 'Supprimer les parenthèses inutiles', statement: `Quelle écriture sans parenthèses est égale à cette expression ?\n$$${l.map((t, i) => (i ? `${t.m ? '-' : '+'} ` : '') + sg(t.x)).join(' ')}$$`,
              bon: ecrit(S), faux: [[ecrit(change(nn)), `Regarde $- ${sg(l[nn].x)}$ : soustraire un nombre négatif, c'est ajouter son opposé.`], [ecrit(change(np)), `Regarde $- ${sg(l[np].x)}$ : soustraire un nombre positif, c'est ajouter son opposé, qui est négatif.`], [ecrit(change(pp)), `Regarde $+ ${q}$ : dans une addition, le nombre garde son signe.`]],
              hint1: 'Traite les termes un par un. Une addition garde le signe du nombre, une soustraction le change.', hint2: `Commence par $- ${sg(l[nn].x)}$ : l'opposé de $${l[nn].x}$ est $${-l[nn].x}$.`,
              solution: `Pour chaque terme, on remplace les deux signes par un seul.\n\n${l.slice(1).map((t) => `• $${t.m ? '-' : '+'} ${sg(t.x)}$ devient $${plus(val(t))}$`).join('\n')}\n\nL'écriture simplifiée est ${ecrit(S)}.`
            });
          },
          () => { // lutin
            const [d, n, p, f] = cherche(() => [10 * rnd(-15, 15), rnd(2, 4), 10 * rnd(2, 7) * pick([1, -1]), 10 * rnd(1, 9) * pick([1, -1])], ([x, k, y, z]) => { const e = x + k * y + z; return x && x * y < 0 && e && va(e) <= 230 && va(x + k * y) <= 230 && va(z) !== va(y) && va(e) !== va(y) && new Set([e, x, x + k * y, x + y + z, x - k * y + z, x + k * y - z, x + k * (y + z), k * y + z]).size === 8; }), m = d + n * p, e = m + f;
            return exo({
              title: 'Position d\'un lutin après un programme', skill: 'Suivre un programme qui ajoute des nombres relatifs',
              statement: `Voici le programme d'un lutin dans Scratch. L'abscisse du lutin est $x$.${programme(['quand le drapeau vert est cliqué', `mettre x à ${d}`, `répéter ${n} fois`, `   ajouter ${p} à x`, `ajouter ${f} à x`])}Combien vaut $x$ à la fin du programme ?`, answer: String(e),
              hint1: 'Note la valeur de $x$ après chaque instruction. L\'instruction décalée est la seule qui se répète.', hint2: `Après le premier tour, $x$ vaut $${d} ${plus(p)} = ${d + p}$.`,
              solution: `Au départ, $x$ vaut $${d}$. À chaque tour, on ajoute $${p}$ :\n\n${suite(1, n).map((i) => `• tour $${i}$ : $${d + (i - 1) * p} ${plus(p)} = ${d + i * p}$`).join('\n')}\n\nAprès la boucle, on ajoute $${f}$ : $${m} ${plus(f)} = ${e}$.\n\nÀ la fin, $x$ vaut $${e}$.`,
              fautes: [{ a: v(m), m: 'C\'est la valeur à la fin de la boucle. Il reste une instruction.' }, { a: v(d + p + f), m: 'Tu as compté un seul tour. Combien de fois l\'instruction décalée est-elle répétée ?' }, { a: v(d - n * p + f), m: `Dans la boucle, on ajoute $${p}$ : ${p > 0 ? 'la valeur de $x$ augmente' : 'la valeur de $x$ diminue'} à chaque tour.` },
                { a: v(m - f), m: 'Regarde le signe du nombre ajouté par la dernière instruction.' }, { a: v(d + n * (p + f)), m: 'La dernière instruction n\'est pas décalée : elle n\'est pas répétée.' }, { a: v(n * p + f), m: 'As-tu tenu compte de la valeur de $x$ au départ ?' }]
            });
          }
        ],
        4: [
          () => { // deux distances et une somme
            const [p, q] = cherche(() => [rnd(3, 19), rnd(2, 15)], ([x, y]) => x > y + 1 && x !== 2 * y && x !== 3 * y), a = p * pick([1, -1]), b = Math.random() < 0.6 ? -Math.sign(a) * q : Math.sign(a) * q, S = a + b, [h, l] = [Math.max(a, b), Math.min(a, b)], ecart = Math.random() < 0.5, opp = a * b < 0;
            return exo({
              title: 'Deux nombres à deviner', skill: 'Raisonner sur les signes et les distances à zéro',
              statement: `Deux nombres relatifs ont pour distances à zéro $${melange([p, q]).join('$ et $')}$. Leur somme est $${S}$. ${ecart ? 'Que vaut le plus grand des deux nombres **moins** le plus petit ?' : 'Quel est le plus petit de ces deux nombres ?'}`, answer: String(ecart ? h - l : l),
              hint1: 'Chaque nombre peut être positif ou négatif. Il y a donc quatre cas à essayer.', hint2: opp ? `Les deux nombres n'ont pas le même signe : sinon, la somme serait $${p + q}$ ou $${-p - q}$.` : `Si les signes étaient contraires, la somme serait $${p - q}$ ou $${q - p}$.`,
              solution: `On essaie les signes possibles :\n\n• $${p} + ${q} = ${p + q}$\n• $${p} - ${q} = ${p - q}$\n• $-${p} + ${q} = ${q - p}$\n• $-${p} - ${q} = ${-p - q}$\n\nLa somme est $${S}$ : les deux nombres sont $${a}$ et $${b}$.\n\n${ecart ? `Le plus grand moins le plus petit : $${h} - ${par(l)} = ${h - l}$.` : `Le plus petit est le plus à gauche sur la droite graduée : c'est $${l}$.`}`,
              fautes: ecart ? [{ a: v(opp ? p - q : p + q), m: 'As-tu trouvé le signe de chacun des deux nombres ? Vérifie que leur somme est bien celle de l\'énoncé.' }, { a: v(l - h), m: 'La distance est bonne. On demande le plus grand moins le plus petit : le résultat est positif.' }]
                : [{ a: v(h), m: 'C\'est bien l\'un des deux nombres, mais l\'autre est plus à gauche sur la droite graduée.' }, { a: [p, q, -p, -q].filter((x) => x !== h && x !== l).map(v), m: 'Avec ce nombre, peut-on obtenir la somme de l\'énoncé ? Essaie de trouver l\'autre nombre.' }]
            });
          },
          () => { // trois cartes
            const l = cherche(() => tire(suite(-12, 12).filter((x) => x), 5), (t) => t.filter((x) => x < 0).length >= 2 && t.filter((x) => x > 0).length >= 2 && new Set(t.map(va)).size === 5), o = [...l].sort((x, y) => x - y), g = Math.random() < 0.5, [a, b, c] = g ? [o[4], o[3], o[0]] : [o[0], o[1], o[4]], R = a + b - c, pr = [...l].sort((x, y) => va(x) - va(y))[0];
            return exo({
              title: 'Trois cartes pour un résultat record', skill: 'Choisir des relatifs pour rendre un résultat maximal ou minimal',
              statement: `On dispose de cinq cartes :\n$$${l.map((x) => `{${x}}`).join(' \\qquad ')}$$\nOn en choisit trois différentes et on les place dans ce calcul :\n$$\\square + \\square - \\square$$\nQuel est le plus ${g ? 'grand' : 'petit'} résultat possible ?`, answer: String(R),
              hint1: `Pour les deux premières cases, on veut des nombres aussi ${g ? 'grands' : 'petits'} que possible. Et pour la troisième, que l'on soustrait ?`, hint2: `Pour que le résultat soit le plus ${g ? 'grand' : 'petit'} possible, il faut soustraire le plus ${g ? 'petit' : 'grand'} des cinq nombres.`,
              solution: `On ajoute les deux premières cartes : on prend les deux plus ${g ? 'grandes' : 'petites'}, $${a}$ et $${b}$.\n\nOn soustrait la troisième : on prend la plus ${g ? 'petite' : 'grande'}, $${c}$. ${g ? 'Soustraire un nombre négatif augmente le résultat.' : 'Soustraire un nombre positif diminue le résultat.'}\n\n$$${a} + ${par(b)} - ${par(c)} = ${R}$$\n\nLe plus ${g ? 'grand' : 'petit'} résultat est $${R}$.`,
              fautes: [{ a: v(g ? o[0] + o[1] - o[4] : o[4] + o[3] - o[0]), m: `C'est le plus ${g ? 'petit' : 'grand'} résultat possible. Relis la question.` }, { a: v(a + b + c), m: 'Les cartes sont bien choisies, mais on soustrait la troisième : on ajoute son opposé.' }, { a: v(a + b), m: 'Il manque la troisième carte, celle que l\'on soustrait.' },
                ...([a, b, c, o[2]].includes(pr) ? [] : [{ a: v(a + b - pr), m: 'On peut faire mieux. Le nombre à soustraire n\'est pas forcément le plus proche de zéro : essaie avec chaque carte.' }]), { a: v(a + b - o[2]), m: 'On peut faire mieux en changeant la carte que l\'on soustrait. Essaie avec chaque carte restante.' }]
            });
          },
          () => { // somme alternée
            const k = pick([1, 1, 2, 5]), n = rnd(16, 50), e = pick([1, -1]), t = (i) => k * i * (i % 2 ? e : -e), pair = n % 2 === 0, m = Math.floor(n / 2), R = pair ? -e * k * m : -e * k * m + e * k * n, f = (i) => (i === 1 ? nb(t(1)) : plus(t(i)));
            return exo({
              title: 'Une longue suite de calculs', skill: 'Regrouper des termes pour calculer vite',
              statement: `Les nombres se suivent de $${k}$ en $${k}$ et les signes alternent :\n$$\\begin{aligned} S = {} & ${[1, 2, 3, 4].map(f).join(' ')} \\\\ & ${t(5) > 0 ? '+' : '-'} \\ldots ${f(n - 1)} ${f(n)} \\end{aligned}$$\nCombien vaut $S$ ?`, answer: String(R),
              hint1: 'Regroupe les nombres deux par deux, dans l\'ordre. Que vaut chaque groupe ?', hint2: `Le premier groupe vaut $${nb(t(1))} ${plus(t(2))} = ${t(1) + t(2)}$, et les suivants aussi. Combien y a-t-il de groupes ?`,
              solution: `On regroupe les nombres deux par deux : $${nb(t(1))} ${plus(t(2))} = ${t(1) + t(2)}$, puis $${nb(t(3))} ${plus(t(4))} = ${t(3) + t(4)}$, et ainsi de suite.\n\nIl y a $${n}$ nombres${k > 1 ? `, car $${k * n} \\div ${k} = ${n}$` : ''} : cela fait $${m}$ groupes${pair ? '' : `, et il reste le dernier nombre, $${t(n)}$`}.\n\n${k === 1 ? `Les $${m}$ groupes valent chacun $${-e}$ : au total, $${-e * m}$.` : `Les $${m}$ groupes valent chacun $${-e * k}$ : au total, $${-e * k * m}$.`}${pair ? '' : ` On ajoute le dernier nombre : $${-e * k * m} ${plus(t(n))} = ${R}$.`}\n\nDonc $S$ vaut $${R}$.`,
              fautes: [...(pair ? [] : [{ a: v(-e * k * m), m: 'Les groupes de deux sont bien comptés. Mais un nombre est resté tout seul : lequel ?' }]), { a: v(-R), m: `La distance à zéro est bonne, mais pas le signe. Vérifie ${pair ? 'le signe d\'un groupe de deux nombres' : 'le signe des groupes de deux, puis celui du dernier nombre'}.` },
                { a: [v(-e * k * n), v(e * k * n)], m: 'Compte les groupes de deux, et non tous les nombres.' }, { a: v(-e * k), m: 'C\'est la valeur d\'un seul groupe de deux nombres. Combien y en a-t-il ?' }, ...(k > 1 ? [{ a: v(-e * m), m: `Combien vaut un groupe de deux nombres ? Ils se suivent de $${k}$ en $${k}$, et non de $1$ en $1$.` }, ...(pair && k === 5 ? [{ a: v(-e * k * k * m), m: 'Combien y a-t-il de nombres dans la suite ? Pense qu\'ils ne se suivent pas de $1$ en $1$.' }] : [])] : [])]
            });
          },
          () => { // variation effacée
            const J = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'], [d, V, i] = cherche(() => [rnd(-15, 15), J.map(() => rnd(-9, 9)), rnd(1, 3)], ([x, l, r]) => l.every((y) => y) && x && x + s(l) && x * (x + s(l)) < 0 && ((t, y, z) => new Set([z, -z, t, t - y, y, x + s(l) - y, x + s(l) + x - y, t + y, 0]).size >= 8)(s(l), s(l) - l[r], l[r]) && l.some((y) => y < 0) && l.some((y) => y > 0)), f = d + s(V), o = s(V) - V[i], x = V[i];
            return exo({
              title: 'Une variation effacée', skill: 'Retrouver une donnée manquante dans un bilan',
              statement: `Une règle graduée est plantée dans un étang. Le zéro marque le niveau habituel de l'eau. Dimanche soir, l'eau est au niveau $${d}$ cm. Voici ses variations, en cm. L'une d'elles est effacée.${tableau([['Jour', 'Variation'], ...J.map((j, k) => [j, k === i ? '?' : `$${V[k] > 0 ? '+' : ''}${V[k]}$`])])}Vendredi soir, l'eau est au niveau $${f}$ cm. Quelle est la variation effacée, en cm ? *Écrire un nombre négatif pour une baisse.*`, answer: String(x),
              hint1: 'Entre dimanche soir et vendredi soir, de combien le niveau a-t-il varié en tout ?', hint2: `La variation totale est $${f} - ${par(d)} = ${f - d}$. Additionne les quatre variations connues.`,
              solution: `Variation totale : $${f} - ${par(d)} = ${f - d}$.\n\nSomme des quatre variations connues :\n$$${V.filter((y, k) => k !== i).map((y, k) => (k ? plus(y) : y)).join(' ')} = ${o}$$\n\nVariation effacée : $${f - d} - ${par(o)} = ${x}$.\n\nLe niveau a ${x > 0 ? 'monté' : 'baissé'} de $${va(x)}$ cm ce jour-là : la variation effacée est $${x}$.`,
              fautes: [{ a: v(f - o), m: 'As-tu tenu compte du niveau de dimanche soir ? L\'eau n\'était pas au niveau zéro au départ.' }, { a: v(-x), m: 'La distance à zéro est bonne, mais pas le signe : refais le bilan de la semaine avec ta réponse.' }, { a: v(f - d), m: 'C\'est la variation totale de la semaine. Il reste à enlever les quatre variations connues.' },
                { a: v(o), m: 'C\'est la somme des quatre variations connues. Mène-t-elle au niveau de vendredi ?' }, { a: v(f + d - o), m: 'Pour la variation totale, on calcule arrivée moins départ : attention au signe du niveau de départ.' }, { a: v(f - d + o), m: 'Tu as ajouté les variations connues à la variation totale. Pour trouver un terme manquant, on soustrait.' }]
            });
          },
          () => { // quiz
            const [g, p, n, b] = cherche(() => [rnd(1, 5), rnd(1, 4), rnd(8, 20), rnd(2, 16)], ([x, y, z, w]) => { const S = x * w - y * (z - w); return w <= z - 2 && 2 * w !== z && S < 0 && x !== y && S > -40; }), m = n - b, S = g * b - p * m, u = prenom(), bon = Math.random() < 0.6, R = bon ? b : m;
            return exo({
              title: 'Le score d\'un quiz', skill: 'Raisonner sur des gains et des pertes',
              statement: `Un quiz a $${n}$ questions. Une bonne réponse rapporte $${g}$ ${pl(g, 'point')}. Une mauvaise réponse fait perdre $${p}$ ${pl(p, 'point')}. ${u.nom} a répondu à toutes les questions et termine avec un score de $${S}$. Combien de ${bon ? 'bonnes' : 'mauvaises'} réponses a-t-${u.il} données ?`, answer: String(R),
              hint1: 'Imagine d\'abord que toutes les réponses soient mauvaises. Quel serait le score ?', hint2: `Avec $${n}$ mauvaises réponses, le score serait $${-n * p}$. Quand une mauvaise réponse devient bonne, le score augmente de $${g + p}$.`,
              solution: `Si toutes les réponses étaient mauvaises, le score serait $${-n * p}$.\n\nQuand une mauvaise réponse devient bonne, on ne perd plus $${p}$ ${pl(p, 'point')} et on en gagne $${g}$ : le score augmente de $${g + p}$.\n\nDe $${-n * p}$ à $${S}$, il y a $${S} - (${-n * p}) = ${S + n * p}$ points, et $${S + n * p} \\div ${g + p} = ${b}$.\n\nIl y a donc $${b}$ bonnes réponses et $${m}$ mauvaises. On vérifie : $${g * b} - ${p * m} = ${S}$.${bon ? '' : `\n\n${u.nom} a donné $${m}$ mauvaises réponses.`}`,
              fautes: [{ a: v(n - R), m: `C'est le nombre de ${bon ? 'mauvaises' : 'bonnes'} réponses. Relis la question.` }, ...suite(1, n - 1).filter((x) => x !== R && x !== n - R).map((x) => { const y = bon ? x : n - x; return { a: String(x), m: va(g * y - p * (n - y)) === R ? 'Vérifie : calcule les points gagnés, puis les points perdus. Retrouves-tu le score de l\'énoncé ?' : `Vérifie : avec $${y}$ ${pl(y, 'bonne réponse', 'bonnes réponses')} et $${n - y}$ ${pl(n - y, 'mauvaise', 'mauvaises')}, le score serait $${g * y - p * (n - y)}$.` }; })]
            });
          }
        ]
      };
    }
  });
})();
