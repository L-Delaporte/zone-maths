/**
 * N5 (3e, Arithmétique et nombres premiers) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/N5.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, nb, liste, exo, multi, programme } = G.atelier;
  const { C, fig, rect, T, L, cercle, fleche, polygone, cote, plan, milieu } = G.atelierFigures;
  const pgcd = (a, b) => G.gcd(a, b), ppcm = (a, b) => a * b / pgcd(a, b);
  const diviseurs = (n) => { const D = []; for (let d = 1; d <= n; d++) if (n % d === 0) D.push(d); return D; };
  /** Plus petit diviseur autre que 1 ; c'est le nombre lui-même s'il est premier */
  const ppd = (n) => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return n; };
  const premier = (n) => n > 1 && ppd(n) === n;
  /** 360 donne [[2, 3], [3, 2], [5, 1]], puis dec l'écrit 2^3 \times 3^2 \times 5 */
  const facteurs = (n) => { const F = []; while (n > 1) { const p = ppd(n), f = F.find((x) => x[0] === p); if (f) f[1]++; else F.push([p, 1]); n /= p; } return F; };
  const dec = (F) => F.map(([p, k]) => (k > 1 ? `${p}^${k}` : `${p}`)).join(' \\times ');
  const enumerer = (l) => liste(l.map((x) => `$${x}$`));
  /** Une seule remarque par réponse fausse, jamais sur la bonne ; les listes vides disparaissent */
  const trier = (juste, L) => { const vus = new Set([String(juste)]); return L.map((f) => ({ a: [].concat(f.a).map(String).filter((x) => !vus.has(x) && vus.add(x)), m: f.m })).filter((f) => f.a.length); };
  /** Ce choix-là, au signe près : 20 × 11 et 10 × 2 × 11 ont la même valeur, mais pas la même remarque */
  const choix = (t) => new RegExp(`^${t.replace(/\$/g, '').replace(/[\\^{}]/g, '\\$&')}$`);

  Object.assign(G, {
    fautes_N5(q, o) {
      const N = o.nombres(q.statement), [a, b] = N, rep = Number(q.answer), e = Math.floor(a / b), r = a % b;
      if (/^Décomposition en (?:produit de )?facteurs premiers$/.test(q.title)) {
        const n = N[N.length - 1];
        return q.options.filter((_, i) => i !== q.correctIndex).map((t) => {
          const F = t.replace(/[${}\s]/g, '').split('\\times').map((s) => s.split('^').map(Number)), v = F.reduce((s, [p, k]) => s * Math.pow(p, k || 1), 1), faux = F.find(([p]) => !premier(p));
          return { a: choix(t), m: v !== n ? `Effectue ce produit : il vaut $${nb(v)}$, et non $${n}$.` : `Le produit est bon, mais $${faux[0]}$ n'est pas un nombre premier : on peut encore le décomposer.` };
        });
      }
      const erreurs = () => {
        switch (q.title) {
          case 'Reste d\'une division euclidienne':
            return [
              { a: e, m: `C'est le quotient : le nombre de fois où l'on peut prendre $${b}$. On demande ce qui reste ensuite.` },
              { a: r + b, m: `Un reste est toujours plus petit que le diviseur $${b}$. Ici, on peut encore prendre $${b}$ une fois.` },
              { a: r ? b - r : [], m: 'C\'est ce qui manque pour atteindre le multiple suivant. Le reste se compte à partir du multiple juste en dessous.' }
            ];
          case 'Liste des diviseurs': case 'Défi : compter les diviseurs grâce à la décomposition': {
            const E = facteurs(a).map((f) => f[1]), flou = /^Défi/.test(q.title) && [E.reduce((s, k) => s * k, 1), E.reduce((s, k) => s + k + 1, 0)].includes(Math.ceil(rep / 2)); // plusieurs fautes, même nombre
            return [
              { a: rep - 2, m: `Il en manque. As-tu pensé à $1$ et à $${nb(a)}$ ? Ils comptent parmi les diviseurs.` },
              { a: Math.ceil(rep / 2), m: flou ? 'Chaque facteur premier peut aussi être absent du diviseur : cela fait un choix de plus que son exposant. Multiplie ensuite ces nombres de choix entre eux.' : `Tu as compté les produits de deux nombres. Chaque produit donne deux diviseurs, ${rep % 2 ? 'sauf celui dont les deux facteurs sont égaux' : 'un de chaque côté du signe $\\times$'}.` },
              { a: rep % 2 ? rep + 1 : [], m: 'Un des produits est un carré : ses deux facteurs sont égaux, ce diviseur ne compte qu\'une fois.' },
              ...(/^Défi/.test(q.title) ? [
                { a: E.reduce((s, k) => s * k, 1), m: 'Tu as multiplié les exposants. Chaque facteur premier peut aussi être absent du diviseur : cela fait un choix de plus à chaque fois.' },
                { a: E.reduce((s, k) => s + k + 1, 0), m: 'Tu as additionné les nombres de choix. Chaque choix pour un facteur se combine avec tous les autres : ils se multiplient.' }
              ] : []),
              { a: rep - 1, m: rep % 2 ? `Il en manque. Un nombre multiplié par lui-même donne aussi $${nb(a)}$ : l'as-tu compté ?` : 'Il en manque. Range-les par deux : chaque diviseur va avec un autre, et leur produit redonne le nombre de départ.' }
            ];
          }
          case 'Critère de divisibilité par 3': case 'Critère de divisibilité par 9': {
            if (q.options) return [];
            const s = q.statement.match(/(\d)\\,(\d)\\,\\star\\,(\d)/).slice(1).reduce((t, c) => t + Number(c), 0), m = /9/.test(q.title) ? 9 : 3, chiffres = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
            return [
              { a: chiffres.filter((d) => (s + d) % m === 0), m: 'Ce chiffre convient, mais ce n\'est pas le plus petit possible.' },
              { a: s, m: `C'est la somme des chiffres connus. Cherche ce qu'il faut lui ajouter pour tomber dans la table de $${m}$.` },
              { a: chiffres, m: `Ajoute ce chiffre aux trois autres : la somme obtenue n'est pas dans la table de $${m}$.` }
            ];
          }
          case 'Critères de divisibilité': {
            const s = String(a).split('').reduce((t, c) => t + Number(c), 0), fin = `Ce nombre finit par $${a % 10}$. `;
            return [
              { a: 2, m: `${fin}Un multiple de $2$ finit par $0$, $2$, $4$, $6$ ou $8$.` }, { a: 5, m: `${fin}Un multiple de $5$ finit par $0$ ou par $5$.` }, { a: 10, m: `${fin}Un multiple de $10$ finit par $0$.` },
              ...[3, 9].map((d) => ({ a: d, m: `La somme des chiffres vaut $${s}$ : elle n'est pas dans la table de $${d}$.` })),
              { a: 4, m: `Pour $4$, on regarde le nombre formé par les deux derniers chiffres${a % 100 === Number(q.options[q.correctIndex]) ? '' : `. Ici, c'est $${a % 100}$`} : il n'est pas dans la table de $4$.` }
            ];
          }
          case 'Reconnaissance d\'un nombre premier': case 'Reconnaissance d\'un nombre composé':
            return q.options.map((t) => {
              // 85 = 5 × 17 nommerait la bonne réponse quand c'est 17
              const lu = (s) => Number(s.replace(/\D/g, '')), n = lu(t), d = ppd(n), k = n / d, fait = k > 9 && k === lu(q.options[q.correctIndex]) ? `$${n}$ est dans la table de $${d}$` : `$${n} = ${d} \\times ${k}$`;
              return { a: t, m: n === 1 ? '$1$ n\'a qu\'un seul diviseur, lui-même. Un nombre premier en a exactement deux.'
                : premier(n) ? `Essaie de diviser $${n}$ par $2$, $3$, $5$ et $7$ : on ne trouve aucun autre diviseur que $1$ et lui-même. Il est premier.`
                  : `${fait} : ce nombre a d'autres diviseurs que $1$ et lui-même. Il n'est pas premier.` };
            });
          case 'Problème de division euclidienne':
            return /complètes obtient/.test(q.statement)
              ? [{ a: e + 1, m: 'La dernière n\'est pas pleine. La question porte seulement sur celles qui sont complètes.' }, { a: r, m: 'C\'est ce qui reste à la fin. On demande combien sont complètes : c\'est le quotient.' },
                { a: [o.decimal(a / b, 1), o.decimal(a / b, 2)], m: 'Une division euclidienne s\'arrête à un quotient entier : on ne compte pas un morceau.' }]
              : [{ a: e, m: 'C\'est le nombre de groupes complets, le quotient. On demande ce qui reste.' }, { a: b - r, m: 'C\'est ce qui manque pour en remplir encore une. On demande ce qui reste à la fin.' }];
          case 'Exposant dans une décomposition en facteurs premiers':
            return [
              { a: rep > 1 ? rep - 1 : [], m: `Le quotient obtenu est encore divisible par $${b}$ : la division n'est pas finie.` },
              { a: facteurs(a).map((f) => f[1]), m: `C'est l'exposant d'un autre facteur premier. On demande combien de fois $${b}$ apparaît.` },
              { a: Math.pow(b, rep), m: `C'est la valeur de la puissance. L'exposant est le nombre de facteurs $${b}$.` }
            ];
          case 'Plus petit diviseur premier':
            return [
              { a: 1, m: '$1$ divise tous les entiers, mais il n\'est pas premier : il n\'a qu\'un seul diviseur.' },
              { a: a, m: `$${a}$ n'est pas premier : continue les essais avec les nombres premiers suivants.` },
              { a: a / rep, m: `Ce nombre divise bien $${a}$, mais il existe un diviseur premier plus petit.` },
              { a: [2, 3, 5, 7, 11, 13, 17, 19, 23].filter((p) => a % p), m: 'Pose la division par ce nombre : elle ne tombe pas juste. Ce n\'est donc pas un diviseur.' }
            ];
          case 'Trouver l\'erreur : décomposition en facteurs premiers':
            return [1, 2, 3].filter((i) => i !== rep).map((i) => ({ a: [i, `ligne ${i}`], m: i < rep || (rep === 1 && i === 2) ? 'Refais le calcul de cette ligne : elle est juste. Vérifie les autres de la même façon.' : 'Cette ligne reprend une erreur faite plus haut. On demande la **première** ligne fausse.' }));
          case 'Corriger l\'erreur : décomposition en facteurs premiers': {
            const lu = (re) => (q.statement.match(re) || []).slice(1).map(Number), [i, j] = lu(/2\^(\d) \\times 2\^(\d)/), [c] = lu(/\$(\d+)\$ est un nombre premier/), [f] = lu(/= 2 \\times (\d+)\$/);
            return i ? [
              { a: i * j, m: 'C\'est l\'exposant de la dernière ligne, qui est fausse. Compte les facteurs $2$ un par un.' },
              { a: [i, j], m: 'Il y a des facteurs $2$ dans les deux nombres de la première ligne : il faut tous les compter.' }
            ] : [
              { a: c || [], m: 'Ce nombre n\'est pas premier. Ne t\'arrête pas aux tables de $2$ et de $5$ : essaie les nombres premiers suivants.' },
              { a: facteurs(a).map((x) => x[0]), m: 'C\'est bien un facteur premier du nombre de départ, mais il en existe un plus grand.' },
              { a: facteurs(f || 1).map((x) => x[0]), m: 'Ce facteur vient d\'une ligne fausse. Vérifie chaque égalité en effectuant le produit.' }
            ];
          }
          case 'Fraction irréductible via décomposition': {
            const [[n, d]] = o.fractions(q.statement);
            return [{ a: pgcd(n, d), m: 'C\'est le plus grand diviseur commun. Il reste à diviser le numérateur et le dénominateur par ce nombre.' }];
          }
          case 'Problème de multiples communs': {
            const [, x, y] = N, m = ppcm(x, y);
            return [
              { a: x * y, m: 'Le produit est bien un multiple commun, mais il existe un multiple commun plus petit.' },
              { a: [2 * m, 3 * m], m: 'Cela se reproduit bien à ce moment-là, mais ce n\'est pas la première fois.' },
              { a: x + y, m: 'Tu as additionné les deux durées. Vérifie : ce nombre est-il dans la table de chacune ?' },
              { a: pgcd(x, y), m: 'C\'est un diviseur commun : il est plus petit que les deux durées. Ici, on cherche un multiple des deux.' }
            ];
          }
          case 'Plus grand diviseur commun par décomposition':
            return [
              { a: diviseurs(rep), m: 'Ce nombre divise bien les deux, mais il reste au moins un facteur premier commun : il existe un diviseur commun plus grand.' },
              { a: ppcm(a, b), m: 'C\'est un multiple commun, plus grand que les deux nombres. Un diviseur commun ne peut pas les dépasser.' },
              { a: [a / rep, b / rep], m: 'C\'est ce qui reste quand on a enlevé les facteurs communs. On demande le produit des facteurs communs.' }
            ];
          case 'Compléter pour obtenir un carré parfait': {
            const n = N[1];
            return [
              { a: 1, m: `$${n}$ n'est pas déjà un carré : dans sa décomposition, un exposant au moins est impair.` },
              { a: n, m: `$${n} \\times ${n}$ est bien un carré, mais un nombre plus petit suffit.` },
              { a: Math.round(Math.sqrt(n * rep)), m: 'C\'est le nombre dont on obtient le carré. On demande par combien il faut multiplier.' },
              { a: [4 * rep, 9 * rep], m: 'Avec ce nombre, on obtient bien un carré, mais un nombre plus petit suffit.' }
            ];
          }
          case 'Défi type brevet : partage équitable': {
            const g = pgcd(a, b);
            return [
              { a: g, m: 'C\'est le nombre de lots. On demande ce que contient chacun.' },
              { a: (a + b) / g - rep, m: 'Ce nombre est le contenu pour l\'autre sorte d\'objet. Relis la question.' },
              { a: (a + b) / g, m: 'C\'est le nombre total d\'objets dans un lot. La question porte sur une seule sorte.' },
              { a: g % 2 ? [] : 2 * rep, m: 'Avec ce contenu, on ferait moins de lots que possible : on peut encore partager chacun en deux.' }
            ];
          }
          case 'Défi : composition de bouquets identiques': case 'Problème de sachets identiques':
            return [
              { a: diviseurs(rep).slice(1), m: 'Avec ce nombre, il ne reste rien : le partage est possible, mais on peut en faire davantage.' },
              { a: [a / rep, b / rep, (a + b) / rep], m: 'C\'est ce que contient chacun. On demande combien on peut en préparer.' },
              { a: [ppcm(a, b), a * b], m: 'C\'est un multiple commun, plus grand que les deux quantités. Pour partager, on cherche un diviseur commun.' }
            ];
          case 'Défi Seconde : Pavage d\'un rectangle par des dalles maximales': {
            const g = N[N.length - 1], x = a / g, y = b / g;
            return [
              { a: x + y, m: `Tu as additionné. Il y a $${Math.min(x, y)}$ rangées, avec le même nombre de dalles dans chacune.` },
              { a: g, m: 'C\'est le côté d\'une dalle. On demande combien il en faut.' },
              { a: a * b / g, m: 'Tu as divisé l\'aire par le côté d\'une dalle. On divise par l\'aire d\'une dalle, ou on compte les rangées.' }
            ];
          }
          case 'Défi : vrai ou faux en arithmétique':
            return [{ a: 'vrai', m: `Des exemples qui marchent ne suffisent pas. ${/41/.test(q.statement) ? 'Choisis $n$ pour que $n^2$, $n$ et $41$ aient un même facteur premier.' : 'Essaie des cas particuliers : le nombre $2$, un multiple commun, un nombre répété.'}` },
              { a: 'faux', m: 'Pour dire que c\'est faux, il faut un contre-exemple. En as-tu trouvé un ? Sinon, écris les nombres avec une lettre.' }];
          case 'Défi : Une formule à nombres premiers ?':
            return [{ a: 11, m: 'Pour $n = 11$, on obtient bien un multiple de $11$. Mais il existe un nombre $n$ plus petit qui convient.' },
              { a: 121, m: 'C\'est la valeur de l\'expression. On demande le nombre $n$ choisi au départ.' }];
          default: return [];
        }
      };
      return trier(q.options ? q.options[q.correctIndex] : q.answer, erreurs());
    },

    familles_N5() {
      return {
        1: [
          () => { // arbre de facteurs à compléter
            const [p, k, r, s] = cherche(() => [pick([2, 3, 5, 7]), pick([2, 3, 5, 7]), pick([2, 3, 5, 7]), pick([2, 3, 5])],
              ([x, y, z, t]) => x * y !== z * t && x + y !== x * y && z + t !== z * t && x * y * z * t <= 450 && ![54, 90].includes(x * y * z * t));
            const g = p * k, d = r * s, n = g * d, cache = pick(['haut', 'milieu', 'milieu', 'bas', 'bas']), col = rnd(0, 1), i = rnd(0, 1);
            const etage = [g, d], bas = [[p, k], [r, s]], cle = (z, j, m) => cache === z && (j === undefined || j === col) && (m === undefined || m === i);
            const mot = (z, v, j, m) => (cle(z, j, m) ? '?' : v), noeud = (x, y, z, v, j, m, t) => T(x, y, mot(z, v, j, m), { t, g: 800, c: cle(z, j, m) ? C.rouge : C.encre });
            let f = noeud(120, 0, 'haut', n, undefined, undefined, 20);
            etage.forEach((v, j) => {
              const X = j ? 188 : 52;
              f += L(120, 8, X, 44, { c: C.gris }) + noeud(X, 66, 'milieu', v, j, undefined, 18);
              bas[j].forEach((w, m) => { const Y = X + (m ? 30 : -30); f += L(X, 74, Y, 104, { c: C.gris }) + cercle(Y, 122, 17, { fond: C.bleu, f: 0.2, c: C.bleu }) + noeud(Y, 128, 'bas', w, j, m, 17); });
            });
            const rep = cache === 'haut' ? n : cache === 'milieu' ? etage[col] : bas[col][i], M = etage[col], voisin = bas[col][1 - i];
            return exo({
              title: 'Compléter un arbre de facteurs', skill: 'Écrire un nombre comme un produit',
              statement: `Dans cet arbre, chaque nombre est le **produit** des deux nombres placés juste en dessous.${fig(`Arbre de facteurs. En haut : ${mot('haut', n)}. En dessous, à gauche : ${mot('milieu', g, 0)}, à droite : ${mot('milieu', d, 1)}. Sous le nombre de gauche : ${mot('bas', p, 0, 0)} et ${mot('bas', k, 0, 1)}. Sous le nombre de droite : ${mot('bas', r, 1, 0)} et ${mot('bas', s, 1, 1)}.`, f)}Quel nombre faut-il écrire à la place du point d'interrogation ?`,
              answer: String(rep), hint1: 'Repère les branches qui touchent le point d\'interrogation : elles relient un produit à ses deux facteurs.',
              hint2: cache === 'haut' ? `Les deux nombres placés juste en dessous sont $${g}$ et $${d}$.` : cache === 'milieu' ? `Les deux nombres placés juste en dessous sont $${bas[col][0]}$ et $${bas[col][1]}$.` : `Par combien faut-il multiplier $${voisin}$ pour obtenir $${M}$ ?`,
              solution: `${cache === 'haut' ? `$${g} \\times ${d} = ${n}$` : cache === 'milieu' ? `$${bas[col][0]} \\times ${bas[col][1]} = ${M}$` : `$${voisin} \\times ${rep} = ${M}$`} : le nombre caché est $${rep}$.\n\nLes nombres entourés sont premiers. L'arbre donne la décomposition $${n} = ${dec(facteurs(n))}$.`,
              fautes: cache === 'bas' ? (M - voisin === rep ? [] : [{ a: String(M - voisin), m: `Tu as cherché une somme. Dans cet arbre, $${M}$ est le **produit** des deux nombres du dessous.` }])
                : [{ a: String(cache === 'haut' ? g + d : bas[col][0] + bas[col][1]), m: 'Tu as additionné les deux nombres du dessous. Dans un arbre de facteurs, on les multiplie.' }]
            });
          },
          () => { // vocabulaire : multiple, diviseur
            const [a, b] = cherche(() => [rnd(4, 9), rnd(4, 12)], ([x, y]) => x !== y), n = a * b, c = pick([3, 4, 5, 6, 7, 8, 9].filter((k) => k !== a && k !== b));
            const u = `$${n} = ${a} \\times ${b}$`, reste = n % c;
            return multi({
              titre: 'Multiple ou diviseur : juger des phrases', competence: 'Employer les mots multiple et diviseur', sujet: `On sait que ${u}.`,
              question: 'Quelles phrases sont justes ?',
              propositions: [
                pick([{ t: `$${a}$ est un diviseur de $${n}$.`, v: 1, p: `Le produit ${u} le montre : le reste de la division de $${n}$ par $${a}$ est nul.` }, { t: `$${n}$ est un multiple de $${b}$.`, v: 1, p: `$${n}$ est dans la table de $${b}$, car ${u}.` }]),
                pick([{ t: `$${n}$ est un diviseur de $${a}$.`, v: 0, p: `C'est $${a}$ qui est un diviseur de $${n}$. Un diviseur ne peut pas être plus grand que le nombre.` }, { t: `$${b}$ est un multiple de $${n}$.`, v: 0, p: `C'est $${n}$ qui est un multiple de $${b}$. Un multiple non nul ne peut pas être plus petit que le nombre.` }]),
                pick([{ t: `$1$ est un diviseur de $${n}$.`, v: 1, p: `$${n} = 1 \\times ${n}$ : $1$ divise tous les entiers.` }, { t: `$${n}$ est un multiple de $${n}$.`, v: 1, p: `$${n} = ${n} \\times 1$ : un nombre est toujours un multiple de lui-même.` }, { t: `$${n}$ est un multiple de $1$ seulement.`, v: 0, p: `C'est aussi un multiple de $${a}$ et de $${b}$.` }]),
                { t: `$${c}$ est un diviseur de $${n}$.`, v: reste ? 0 : 1, p: reste ? `$${n} = ${c} \\times ${(n - reste) / c} + ${reste}$ : le reste n'est pas nul.` : `$${n} = ${c} \\times ${n / c}$ : le reste est nul.` }
              ],
              indice: 'Lis chaque phrase en entier : quel nombre est dans la table de l\'autre ?', indice2: 'Un diviseur ne dépasse pas le nombre. Un multiple non nul est au moins aussi grand que lui.'
            });
          },
          () => { // rectangles de carreaux et diviseurs
            const m = pick([6, 8, 10, 14, 15]), nombre = pick([1, 1, 2, 2, 3, 3, 4, 4, 5]);
            const n = pick([[], [7, 11, 13, 17, 19, 23, 29, 31], [9, 21, 22, 25, 26, 27, 33, 35], [12, 16, 18, 20, 28, 32, 45, 50], [24, 30, 42, 54, 56], [36, 48]][nombre]);
            const produits = (x) => diviseurs(x).filter((d) => d * d <= x).map((d) => [d, x / d]), [, [h, l]] = produits(m), u = Math.min(20, 300 / m);
            let f = '';
            for (let i = 0; i < m; i++) f += rect(i * u, 0, u, u, { fond: C.bleu, f: 0.25, c: C.bleu, w: 1.4 }) + rect((i % l) * u, 34 + Math.floor(i / l) * u, u, u, { fond: C.orange, f: 0.3, c: C.orange, w: 1.4 });
            const P = produits(n).map((x) => x.join(' \\times ')), carre = Number.isInteger(Math.sqrt(n));
            return exo({
              title: 'Former des rectangles avec des carreaux', skill: 'Trouver tous les diviseurs d\'un nombre',
              statement: `Avec $${m}$ carreaux, on peut former deux rectangles pleins : $1 \\times ${m}$ et $${h} \\times ${l}$.${fig(`Deux rectangles formés de ${m} carreaux chacun : un bleu, 1 rangée de ${m} ; un orange, ${h} rangées de ${l}.`, f)}Combien de rectangles pleins différents peut-on former avec $${n}$ carreaux ? Il faut **tous** les utiliser. Un rectangle tourné compte pour le même.`,
              answer: String(nombre), hint1: `Le nombre de rangées et le nombre de carreaux par rangée ont pour produit $${n}$.`,
              hint2: `Commence par $1 \\times ${n}$. Puis essaie $2$ rangées, $3$ rangées, et ainsi de suite.`,
              solution: `On cherche les produits égaux à $${n}$ : $${P.join('$, $')}$.\n\n${nombre === 1 ? `$${n}$ est un nombre premier : ses seuls diviseurs sont $1$ et $${n}$. On ne peut former qu'**un** rectangle, une seule rangée.` : `On peut former **$${nombre}$** rectangles différents${carre ? ', en comptant le carré : c\'est un rectangle particulier' : ''}.`}`,
              fautes: [
                { a: String(nombre - 1), m: carre ? 'Il en manque. As-tu pensé à la rangée unique ? Et au carré ? C\'est un rectangle particulier.' : nombre === 1 ? `Une rangée unique, $1 \\times ${n}$, est aussi un rectangle.` : `Il en manque. As-tu compté la rangée unique, $1 \\times ${n}$ ? Si oui, essaie d'autres nombres de rangées, sans en sauter.` },
                { a: String(diviseurs(n).length), m: 'Tu as compté les rectangles debout et couchés. Un rectangle tourné compte pour le même.' }
              ]
            });
          }
        ],
        2: [
          () => { // crible à terminer : 49, 77, 91 et 1 sont les pièges
            const [d0, lignes] = pick([[1, 3], [21, 3], [51, 3], [71, 3], [1, 4], [11, 4], [21, 4], [41, 4], [61, 4], [1, 5], [11, 5], [21, 5], [31, 5], [51, 5]]);
            const P = pick([[2, 3, 5], [2, 3, 5], [2, 3]]), fin = d0 + 10 * lignes - 1, u = 32, restent = [];
            let f = '';
            for (let n = d0; n <= fin; n++) {
              const x = (n - 1) % 10 * u, y = Math.floor((n - d0) / 10) * u, barre = P.some((p) => n % p === 0 && n !== p);
              if (!barre) restent.push(n);
              f += rect(x, y, u, u, { c: C.gris, w: 0.8 }) + (barre ? L(x + 6, y + 27, x + 26, y + 5, { c: C.rouge, w: 1.8 }) : '') + T(x + 16, y + 21, n, barre ? { t: 13, g: 500, c: C.gris } : { t: 15, g: 800 });
            }
            const bons = restent.filter(premier), intrus = restent.filter((n) => !premier(n)), faux = intrus.filter((n) => n > 1), n = bons.length;
            const tables = `${P.map((p) => `de $${p}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}`, encore = P.length === 3 ? 'la table de $7$' : 'les tables de $5$ et de $7$';
            return exo({
              title: 'Terminer un crible d\'Ératosthène', skill: 'Reconnaître les nombres premiers jusqu\'à 100',
              statement: `On cherche les nombres premiers de $${d0}$ à $${fin}$. On a déjà barré les multiples ${tables}${d0 === 1 ? ', sauf ces nombres eux-mêmes' : ''}. Le crible n'est pas terminé.${fig(`Tableau des nombres de ${d0} à ${fin}, dix par ligne. Nombres non barrés : ${restent.join(', ')}.`, f)}Combien de nombres premiers y a-t-il de $${d0}$ à $${fin}$ ?`,
              answer: String(n),
              hint1: `Un nombre qui n'est pas barré n'est pas forcément premier. ${faux.length ? `Essaie encore ${encore}.` : 'Regarde chaque nombre du début du tableau : combien de diviseurs a-t-il ?'}`,
              hint2: faux.length ? `Barre aussi ${liste(faux.map((x) => `$${ppd(x)} \\times ${x / ppd(x)}$`))}${d0 === 1 ? ', et regarde le nombre $1$' : ''}.` : '$1$ a un seul diviseur, $2$ en a deux.',
              solution: `Il reste à barrer ${liste(intrus.map((x) => (x === 1 ? '$1$ (un seul diviseur)' : `$${x} = ${ppd(x)} \\times ${x / ppd(x)}$`)))}.\n\nLes nombres premiers sont ${liste(bons.map((x) => `$${x}$`))}. Il y en a **$${n}$**.\n\nOn s'arrête à la table de $7$ : si un nombre plus petit que $100$ est le produit de deux entiers autres que $1$, l'un des deux est plus petit que $10$. Il est donc multiple de $2$, $3$, $5$ ou $7$.`,
              fautes: trier(n, [
                { a: restent.length, m: faux.length ? `Tu as compté tous les nombres non barrés. Au moins un d'eux n'est pas premier : essaie ${encore}.` : 'Tu as compté tous les nombres non barrés. L\'un d\'eux n\'a qu\'un seul diviseur : il n\'est pas premier.' },
                { a: d0 === 1 ? n + 1 : [], m: 'Regarde bien chaque nombre qui reste : a-t-il exactement **deux** diviseurs ? Commence par le tout premier.' },
                { a: faux.map((_, i) => n + i + 1), m: `Il reste dans ton compte au moins un nombre qui n'est pas premier. Essaie ${encore} sur chacun.` },
                { a: 10 * lignes - restent.length, m: 'Tu as compté les nombres barrés. Les nombres premiers sont parmi ceux qui ne le sont pas.' }
              ])
            });
          },
          () => { // guirlande : motifs complets et reste
            const COUL = [['R', C.rouge, 'rouges', 'rouge'], ['B', C.bleu, 'bleues', 'bleue'], ['V', C.vert, 'vertes', 'verte']], ordre3 = melange([0, 1, 2]), m = rnd(5, 7);
            const quota = pick(m === 5 ? [[2, 2, 1], [3, 1, 1]] : m === 6 ? [[3, 2, 1], [2, 2, 2], [2, 3, 1]] : [[3, 2, 2], [2, 3, 2], [3, 3, 1]]), k = quota[0], c = ordre3[0];
            const motif = cherche(() => melange(ordre3.flatMap((x, i) => Array(quota[i]).fill(x))), (M) => [1, 2, 3].every((p) => m % p || M.some((x, i) => x !== M[i % p])));
            const debut = (r) => motif.slice(0, r).filter((x) => x === c).length;
            const r = pick(cherche(() => [[1, 2, 3, 4, 5, 6].filter((x) => x < m && debut(x) >= 1 && debut(x) < k)], ([l]) => l.length)[0]), q = rnd(7, 18), n = m * q + r, x = debut(r), rep = q * k + x;
            let f = '';
            for (let i = 0; i < 2 * m; i++) { const co = COUL[motif[i % m]]; f += cercle(11 + 22 * i, 20, 10, { fond: co[1], f: 0.25, c: co[1] }) + T(11 + 22 * i, 25, co[0], { t: 13, g: 800 }); }
            f += T(44 * m + 8, 25, '…', { t: 16 }) + L(2, 42, 22 * m - 3, 42, { c: C.gris }) + T(11 * m, 60, 'le motif', { t: 13, c: C.gris });
            const [, , coul, une] = COUL[c];
            return exo({
              title: 'Une guirlande à motif répété', skill: 'Utiliser le quotient et le reste d\'une division euclidienne',
              statement: `Une guirlande répète toujours le même motif de $${m}$ lampes : rouges (R), bleues (B) et vertes (V).${fig(`Début de la guirlande, deux motifs : ${motif.concat(motif).map((i) => COUL[i][3]).join(', ')}, puis des points de suspension. Le motif a ${m} lampes.`, f)}Elle compte $${n}$ lampes. Combien de lampes **${coul}** a-t-elle ?`,
              answer: String(rep), hint1: 'Combien de motifs complets y a-t-il ? Combien de lampes restent après le dernier motif complet ?',
              hint2: `$${n} = ${m} \\times ${q} + ${r}$ : $${q}$ motifs complets, puis ${r === 1 ? 'la première lampe' : `les $${r}$ premières lampes`} d'un motif.`,
              solution: `$${n} = ${m} \\times ${q} + ${r}$ : il y a $${q}$ motifs complets, puis ${r === 1 ? 'la première lampe' : `les $${r}$ premières lampes`} d'un motif.\n\n• Un motif a $${k}$ lampes ${coul} : $${q} \\times ${k} = ${q * k}$.\n• Dans le morceau de motif, il y en a $${x}$.\n\n$${q * k} + ${x} = ${rep}$ : la guirlande a $${rep}$ lampes ${coul}.`,
              fautes: [
                { a: String(q * k), m: `Tu as compté celles des motifs complets. Regarde aussi les dernières lampes : il y a au moins une lampe ${une} parmi elles.` },
                { a: String((q + 1) * k), m: 'Le dernier motif n\'est pas complet : compte seulement les lampes qui y sont vraiment.' },
                { a: String(q), m: 'C\'est le nombre de motifs complets. Combien de lampes de cette couleur y a-t-il dans un motif ?' },
                ...(r === x || r === k ? [] : [{ a: String(q * k + r), m: 'Les lampes du dernier morceau ne sont pas toutes de cette couleur. Regarde le début du motif.' }])
              ]
            });
          },
          () => { // lire les diviseurs dans une décomposition
            const [p, q, s] = tire([2, 2, 3, 5, 7, 11], 6).filter((x, i, l) => l.indexOf(x) === i).slice(0, 3).sort((x, y) => x - y), E = pick([[3, 1, 1], [2, 1, 1], [2, 2, 1], [1, 2, 1], [1, 3, 1], [2, 1, 2]]);
            const F = [[p, E[0]], [q, E[1]], [s, E[2]]], N = F.reduce((t, [x, k]) => t * Math.pow(x, k), 1), D = diviseurs(N).filter((d) => !premier(d) && d > 1 && d <= 100 && facteurs(d).reduce((t, f) => t + f[1], 0) <= 3);
            const non = []; for (let d = 4; d <= 100; d++) if (N % d && !premier(d) && facteurs(d).every(([x]) => x <= 11) && facteurs(d).filter(([x]) => N % x === 0).length) non.push(d);
            const bons = rnd(2, 3), trop = non.filter((d) => facteurs(d).every(([x]) => N % x === 0)), autre = non.filter((d) => !trop.includes(d));
            const proposes = tire(D, bons).concat(tire(trop, bons === 2 ? 2 : 1), tire(autre, 1)), combien = ['', 'qu\'un', 'que $2$', 'que $3$'];
            return multi({
              titre: 'Lire les diviseurs dans une décomposition', competence: 'Reconnaître un diviseur sans poser de division',
              sujet: `Voici la décomposition d'un nombre $N$ en facteurs premiers :\n\n$$N = ${dec(F)}$$\n\nRépondre sans calculer $N$.`, question: 'Quelles affirmations sont justes ?',
              propositions: proposes.map((d) => {
                const f = facteurs(d), mal = f.find(([x, k]) => N % Math.pow(x, k)), e = mal ? (F.find(([x]) => x === mal[0]) || [0, 0])[1] : 0;
                return { t: `$${d}$ est un diviseur de $N$.`, v: mal ? 0 : 1, p: `$${d} = ${dec(f)}$ : ${!mal ? 'tous ces facteurs sont dans la décomposition de $N$.' : e ? `il faut $${mal[1]}$ facteurs $${mal[0]}$, et $N$ n'en a ${combien[e]}.` : `le facteur $${mal[0]}$ n'est pas dans la décomposition de $N$.`}` };
              }),
              indice: 'Décompose chaque nombre proposé en facteurs premiers. Les retrouve-t-on tous dans $N$ ?', indice2: `Compte aussi les répétitions : ${[[2, 4], [3, 9], [5, 25], [7, 49]].filter(([, d]) => !proposes.includes(d)).slice(0, 1).map(([x, d]) => `$${d} = ${x} \\times ${x}$ demande deux facteurs $${x}$`)[0]} dans $N$.`
            });
          }
        ],
        3: [
          () => { // même couple de nombres : partage ou rencontre ? Le paquet, le plateau et la roue n'ont jamais les nombres de leur exemple du cours
            const [partage, G0, max, texte, phrase] = pick([
              [1, [6, 8, 9, 12, 14, 15], 7, (a, b) => `Une association a $${a}$ cahiers et $${b}$ stylos. Elle prépare des paquets **tous identiques**, sans rien laisser. Combien de paquets peut-elle préparer au plus ?`, (x) => `Elle peut préparer $${x}$ paquets au plus.`],
              [1, [6, 8, 9, 12, 14, 15], 7, (a, b) => `On coupe un ruban de $${a}$ cm et un ruban de $${b}$ cm en morceaux **tous de même longueur**, un nombre entier de centimètres, sans chute. Quelle est, en centimètres, la plus grande longueur possible pour un morceau ?`, (x) => `Un morceau mesure au plus $${x}$ cm.`],
              [1, [4, 5, 6, 9, 12], 7, (a, b) => `Un plateau rectangulaire mesure $${b}$ cm sur $${a}$ cm. On le recouvre de carreaux carrés identiques, **sans en couper**. Leur côté est un nombre entier de centimètres. Quel est, en centimètres, le plus grand côté possible ?`, (x) => `Un carreau a au plus $${x}$ cm de côté.`],
              [0, [3, 4, 5, 6, 8], 7, (a, b) => `Deux balises s'allument ensemble. Ensuite, l'une s'allume toutes les $${a}$ secondes et l'autre toutes les $${b}$ secondes. Au bout de combien de secondes s'allument-elles **de nouveau ensemble** pour la première fois ?`, (x) => `Elles s'allument de nouveau ensemble au bout de $${x}$ secondes.`],
              [0, [7, 8, 9, 12], 5, (a, b) => `Une roue de $${a}$ dents entraîne une roue de $${b}$ dents. On marque les deux dents qui se touchent. Combien de dents doivent passer avant que ces deux dents se touchent **de nouveau** ?`, (x) => `Les deux dents se touchent de nouveau après le passage de $${x}$ dents.`],
              [0, [2, 3, 4], 5, (a, b) => `Des petits pains sont vendus par paquets de $${a}$ et des steaks par paquets de $${b}$. On veut acheter **autant** de petits pains que de steaks. Combien de petits pains faut-il acheter au moins ?`, (x) => `Il faut acheter au moins $${x}$ petits pains.`],
              [0, [4, 5, 6, 8], 5, (a, b) => `On empile des livres de $${a}$ mm d'épaisseur. À côté, on empile des livres de $${b}$ mm d'épaisseur. Quelle est, en millimètres, la plus petite hauteur pour laquelle les deux piles sont **aussi hautes** l'une que l'autre ?`, (x) => `Les deux piles ont la même hauteur pour la première fois à $${x}$ mm.`]
            ]);
            const g = pick(G0), [p, q] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [2, 7], [3, 7], [5, 6], [4, 7]].filter((x) => x[1] <= max)), a = g * p, b = g * q, m = g * p * q, rep = partage ? g : m;
            const D = `$${a} = ${dec(facteurs(a))}$ et $${b} = ${dec(facteurs(b))}$`;
            return exo({
              title: 'Choisir entre diviseur commun et multiple commun', skill: 'Reconnaître une situation de partage ou de rencontre',
              statement: texte(a, b), answer: String(rep),
              hint1: `Imagine la situation avant de calculer. Le nombre cherché sera-t-il plus petit que $${a}$ et $${b}$, ou plus grand ?`,
              hint2: partage ? `Tout doit tomber juste : le nombre cherché divise $${a}$ et $${b}$. ${D}.` : `Le nombre cherché est dans la table de $${a}$ **et** dans celle de $${b}$. Écris les multiples de $${b}$.`,
              solution: partage
                ? `On partage sans reste : le nombre cherché divise $${a}$ et $${b}$. C'est leur plus grand **diviseur commun**.\n\n${D}. ${premier(g) ? `Leur seul facteur premier commun est $${g}$` : `Le produit des facteurs premiers communs est $${dec(facteurs(g))} = ${g}$`}.\n\n${phrase(g)}\n\nContrôle : $${a} \\div ${g} = ${p}$ et $${b} \\div ${g} = ${q}$ tombent juste, et $${p}$ et $${q}$ n'ont plus aucun facteur premier commun.`
                : `Le nombre cherché est dans la table de $${a}$ et dans celle de $${b}$. C'est leur plus petit **multiple commun**.\n\nOn écrit les multiples de $${b}$ : ${enumerer(Array.from({ length: p }, (_, i) => b * (i + 1)))}. Le premier qui est aussi un multiple de $${a}$ est $${m} = ${a} \\times ${q}$.\n\n${phrase(m)}`,
              fautes: trier(rep, partage ? [
                { a: [m, a * b], m: `C'est un multiple commun, plus grand que $${a}$ et $${b}$. Ici, on partage : le nombre cherché doit les diviser tous les deux.` },
                { a: diviseurs(g).slice(1), m: 'Avec ce nombre, tout tombe juste, mais ce n\'est pas le plus grand possible : il reste un facteur premier commun.' },
                { a: [p, q, /carreaux/.test(texte(a, b)) ? p * q : p + q], m: 'C\'est ce que l\'on obtient après le partage. Relis la question : que demande-t-on exactement ?' }
              ] : [
                { a: diviseurs(g).slice(1), m: `C'est un diviseur commun, plus petit que $${a}$ et $${b}$. Ici, le nombre cherché doit être dans la table de chacun.` },
                { a: [a * b, 2 * m], m: 'C\'est bien un multiple commun, mais il en existe un plus petit. Écris les premiers multiples du plus grand nombre.' },
                { a: a + b, m: 'Tu as additionné les deux nombres. Vérifie : le résultat est-il dans la table de chacun ?' },
                { a: [p, q], m: `C'est combien de fois on prend $${a}$ ou $${b}$. On demande le total que l'on obtient alors.` }
              ])
            });
          },
          () => { // deux signaux lus sur une frise
            const [x, y] = pick([[8, 10], [9, 12], [10, 14], [8, 14], [9, 15], [15, 18], [12, 16], [16, 20], [15, 25], [18, 24], [20, 25]]), [a, b] = rnd(0, 1) ? [x, y] : [y, x], m = ppcm(a, b);
            const D = cherche(() => rnd(2, 9), (d) => 60 * d % m >= 5 && 60 * d > 2 * m), t = 60 * D, k = Math.floor(t / m), rep = k + 1, fin = m - Math.min(a, b), u = 296 / fin;
            const instants = (pas) => { const l = []; for (let i = 0; i <= fin; i += pas) l.push(i); return l; };
            const ligne = (pas, h, c, bas) => L(0, h, fin * u + 8, h, { c, w: 1.6 }) + instants(pas).map((i) => cercle(i * u, h, 6, { fond: c, f: 1, c }) + T(i * u, bas ? h + 24 : h - 14, i, { t: 14, c })).join('');
            return exo({
              title: 'Deux signaux sur une frise du temps', skill: 'Utiliser un multiple commun dans une situation périodique',
              statement: `Deux signaux s'allument ensemble à l'instant $0$, puis chacun garde son rythme. Voici le début de la frise, en secondes.${fig(`Frise du temps, en secondes. En haut, le signal bleu s'allume aux instants ${instants(a).join(', ')}. En bas, le signal orange s'allume aux instants ${instants(b).join(', ')}.`, ligne(a, 0, C.bleu) + ligne(b, 40, C.orange, 1))}Combien de fois s'allument-ils **ensemble** pendant les $${D}$ premières minutes ? Compter aussi l'instant $0$.`,
              answer: String(rep), hint1: 'Lis d\'abord sur la frise le temps qui sépare deux allumages de chaque signal.',
              hint2: `Le signal bleu s'allume toutes les $${a}$ s et le signal orange toutes les $${b}$ s. Cherche leur plus petit multiple commun.`,
              solution: `Le signal bleu s'allume toutes les $${a}$ s, le signal orange toutes les $${b}$ s. Ils s'allument ensemble aux instants qui sont des multiples de $${a}$ et de $${b}$ : toutes les $${m}$ s, car $${m}$ est leur plus petit multiple commun.\n\nEn $${D}$ minutes, il y a $${D} \\times 60 = ${t}$ s, et $${t} = ${m} \\times ${k} + ${t - m * k}$. Ils se retrouvent donc $${k}$ fois après l'instant $0$.\n\nAvec l'instant $0$, cela fait $${k} + 1 = ${rep}$ fois.`,
              fautes: trier(rep, [
                { a: k, m: 'Ils s\'allument ensemble dès l\'instant $0$. Relis la fin de la question.' },
                { a: m, m: 'C\'est le nombre de secondes entre deux rencontres. On demande combien de fois ils s\'allument ensemble.' },
                { a: 1, m: 'Ils se retrouvent aussi après l\'instant $0$, et plus tôt que le produit des deux durées : continue la frise.' },
                { a: Math.floor(t / (a * b)) + 1, m: 'Tu as utilisé le produit des deux durées. C\'est un multiple commun, mais les signaux se retrouvent plus tôt.' },
                { a: [Math.floor(t / a) + 1, Math.floor(t / b) + 1], m: 'C\'est le nombre d\'allumages d\'un seul des deux signaux. On veut les moments où ils s\'allument ensemble.' }
              ])
            });
          },
          () => { // programme : premier diviseur trouvé
            const d = pick([3, 5, 5, 7, 7, 11, 11, 13]), n = rnd(1, 7) === 1 ? pick([17, 19, 23, 29, 31, 37]) : d * pick([3, 5, 7, 11, 13, 17, 19, 23, 29, 31].filter((x) => x >= d && x * d <= 260)), p = ppd(n), tours = p < n && rnd(1, 3) === 1, rep = tours ? p - 2 : p;
            return exo({
              title: 'Programme : le premier diviseur trouvé', skill: 'Lire un programme avec une boucle',
              statement: `Dans ce programme, « le reste de N par d » est le reste de la division euclidienne de N par d.${programme(['demander un nombre N', 'mettre d à 2', 'répéter jusqu\'à ce que', '    le reste de N par d = 0 :', '        ajouter 1 à d', 'dire d'])}On entre $N = ${n}$. ${tours ? 'Combien de fois la ligne « ajouter 1 à d » est-elle exécutée ?' : 'Quel nombre le programme dit-il ?'}`,
              answer: String(rep), hint1: 'Fais tourner le programme à la main : quel est le reste avec $d = 2$ ? avec $d = 3$ ? Que se passe-t-il ensuite ?',
              hint2: 'La boucle s\'arrête dès que $d$ divise $N$. Tant que le reste n\'est pas nul, $d$ augmente de $1$.',
              solution: `Le programme essaie $d = 2$, puis $3$, puis $4$, et ainsi de suite. Il s'arrête à la première valeur qui divise $N$ : c'est le plus petit diviseur de $N$ autre que $1$.\n\n${p === n ? `$${n}$ est premier : aucun nombre de $2$ à $${n - 1}$ ne le divise. Le programme dit donc $${n}$.\n\nQuand le programme dit le nombre entré, ce nombre est premier.` : `$${n} = ${p} \\times ${n / p}$, et aucun nombre plus petit que $${p}$, sauf $1$, ne divise $${n}$. Le programme s'arrête avec $d = ${p}$.\n\n${tours ? `$d$ est passé de $2$ à $${p}$ : la ligne a été exécutée $${p} - 2 = ${rep}$ fois.` : `Il dit donc $${p}$.`}`}`,
              fautes: trier(rep, tours ? [
                { a: p, m: 'C\'est la valeur de $d$ à la fin. On demande combien de fois on lui a ajouté $1$.' },
                { a: p - 1, m: 'Au départ, $d$ vaut $2$, et non $1$. Compte les valeurs de $d$ pour lesquelles le reste n\'est pas nul.' }
              ] : [
                { a: 2, m: 'Avec $d = 2$, le reste n\'est pas nul : le programme ajoute $1$ à $d$ et recommence.' },
                { a: n, m: 'La boucle s\'arrête plus tôt : il y a un nombre plus petit qui divise $N$.' },
                { a: n / p, m: 'Ce nombre divise bien $N$, mais le programme s\'arrête au **premier** diviseur trouvé, en partant de $2$.' },
                { a: [3, 5, 7, 9, 11, 13].filter((x) => n % x), m: 'Fais la division euclidienne de $N$ par ce nombre : le reste n\'est pas nul, la boucle continue donc.' },
                { a: p - 1, m: 'Avec cette valeur de $d$, le reste n\'est pas encore nul : la boucle continue.' }
              ])
            });
          }
        ],
        4: [
          () => { // poteaux sur un contour fermé
            const [p, q, r] = cherche(() => [rnd(3, 9), rnd(3, 10), rnd(4, 11)], ([x, y, z]) => x < y && y < z && x + y > z + 1 && pgcd(pgcd(x, y), z) === 1 && (pgcd(x, y) > 1 || pgcd(y, z) > 1 || pgcd(x, z) > 1));
            const g = pick([3, 4, 5, 6, 8, 9, 12]), [a, b, c] = [g * p, g * q, g * r], rep = p + q + r, P = a + b + c, x = (r * r + p * p - q * q) / (2 * r), y = Math.sqrt(p * p - x * x);
            const { A, B, H } = plan({ A: [0, 0], B: [r, 0], H: [x, y] }, 230, 150), M = milieu(A, B, H);
            const dessin = polygone([A, B, H], { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.2 }) + cote(A, B, `${c} m`, M) + cote(A, H, `${a} m`, M) + cote(B, H, `${b} m`, M) + [A, B, H].map((S) => cercle(S[0], S[1], 6, { fond: C.orange, f: 1, c: C.orange })).join('');
            return exo({
              title: 'Défi : des poteaux autour d\'un terrain', skill: 'Utiliser un diviseur commun à trois nombres',
              statement: `Un terrain triangulaire a des côtés de $${a}$ m, $${b}$ m et $${c}$ m.${fig(`Terrain triangulaire. Côtés : ${a} m à gauche, ${b} m à droite et ${c} m en bas. Un poteau est dessiné à chaque coin.`, dessin)}On plante des poteaux sur tout le contour : un à chaque coin, et partout **le même écart** entre deux poteaux voisins. Cet écart est un nombre entier de mètres, le plus grand possible. Combien de poteaux faut-il ?`,
              answer: String(rep), hint1: 'Entre deux coins, l\'écart doit tomber juste. Que doit vérifier ce nombre pour les trois côtés ?',
              hint2: `L'écart divise $${a}$, $${b}$ et $${c}$ : cherche leur plus grand diviseur commun. Puis compte les intervalles sur chaque côté.`,
              solution: `**L'écart.** Il doit diviser les trois côtés : $${a} = ${dec(facteurs(a))}$, $${b} = ${dec(facteurs(b))}$ et $${c} = ${dec(facteurs(c))}$. Leur plus grand diviseur commun est $${g}$ : l'écart est de $${g}$ m.\n\n**Les intervalles.** Il y en a $${a} \\div ${g} = ${p}$, $${b} \\div ${g} = ${q}$ et $${c} \\div ${g} = ${r}$, donc $${p} + ${q} + ${r} = ${rep}$ en tout.\n\n**Les poteaux.** Le contour est fermé : chaque intervalle commence par un poteau, et le dernier revient au premier. Il faut donc $${rep}$ poteaux.`,
              fautes: trier(rep, [
                { a: g, m: 'C\'est l\'écart entre deux poteaux, en mètres. On demande le nombre de poteaux.' },
                { a: rep + 3, m: 'Tu as compté deux fois les poteaux des coins : chacun appartient à deux côtés.' },
                { a: rep + 1, m: 'Sur un contour fermé, le dernier intervalle ramène au premier poteau : il ne faut pas le compter deux fois.' },
                { a: rep - 3, m: 'As-tu compté les poteaux des trois coins ?' },
                { a: diviseurs(g).slice(0, -1).map((e) => P / e), m: 'Avec cet écart, tout tombe juste, mais un écart plus grand est possible : il faut donc moins de poteaux.' }
              ])
            });
          },
          () => { // étoile : multiple commun du pas et du nombre de points
            // le pas ne divise jamais le nombre de points : il faut plusieurs tours
            const [n, k] = cherche(() => [rnd(9, 24), rnd(3, 10)], ([x, y]) => 2 * y < x && x % y && (pgcd(x, y) > 1 || (y < 6 && rnd(1, 4) === 1))), m = ppcm(n, k), rep = m / k, tours = m / n;
            const pos = (i, r) => [r * Math.sin(2 * Math.PI * i / n), -r * Math.cos(2 * Math.PI * i / n)], e = [0, k, 2 * k, 3 * k].map((i) => i % n);
            let f = cercle(0, 0, 105, { c: C.gris, w: 1.2 });
            for (let i = 0; i < n; i++) { const [x, y] = pos(i, 122), [X, Y] = pos(i, 105); f += cercle(X, Y, 3.5, { fond: C.encre, f: 1 }) + T(x, y + 5, i, { t: 14, g: i ? 600 : 800, c: i ? C.encre : C.rouge }); }
            for (let i = 0; i < 3; i++) f += fleche(pos(e[i], 105), pos(e[i + 1], 105), { c: C.bleu, w: 2.2 });
            return exo({
              title: 'Défi : une étoile tracée sur un cercle', skill: 'Reconnaître un multiple commun dans une situation nouvelle',
              statement: `Sur ce cercle, $${n}$ points sont numérotés de $0$ à $${n - 1}$. On part du point $0$ et, à chaque trait, on avance de $${k}$ points, toujours dans le même sens. Les trois premiers traits sont dessinés.${fig(`Cercle avec ${n} points régulièrement espacés, numérotés de 0 à ${n - 1}. Trois flèches : de ${e[0]} à ${e[1]}, de ${e[1]} à ${e[2]}, de ${e[2]} à ${e[3]}.`, f)}On continue jusqu'à revenir au point $0$. Combien de traits a-t-on tracés **en tout** ?`,
              answer: String(rep), hint1: `Après un trait, on a avancé de $${k}$ points ; après deux traits, de $${2 * k}$. Quels totaux ramènent au point $0$ ?`,
              hint2: `On est au point $0$ quand le total est un multiple de $${n}$. C'est aussi un multiple de $${k}$ : cherche le plus petit.`,
              solution: `Le total des points parcourus est toujours un multiple de $${k}$. On est revenu au point $0$ quand c'est aussi un multiple de $${n}$. On cherche donc le plus petit multiple commun de $${n}$ et $${k}$.\n\nMultiples de $${n}$ : ${enumerer(Array.from({ length: tours }, (_, i) => n * (i + 1)))}. Le premier qui est aussi un multiple de $${k}$ est $${m} = ${k} \\times ${rep}$.\n\nIl faut donc **$${rep}$** traits. On a fait $${tours}$ tours du cercle.${rep < n ? ` On n'est pas passé par tous les points, car $${n}$ et $${k}$ ont un facteur premier commun.` : ` On est passé par tous les points, car $${n}$ et $${k}$ n'ont aucun facteur premier commun.`}`,
              fautes: trier(rep, [
                { a: n, m: 'On ne passe pas forcément par tous les points. Continue le dessin pour voir quand on retombe sur le point $0$.' },
                { a: m, m: `C'est un nombre de points parcourus. Chaque trait en parcourt $${k}$ : combien de traits cela fait-il ?` },
                { a: n * k, m: 'C\'est un nombre de points parcourus, et on repasse au point $0$ plus tôt. Cherche un multiple commun plus petit, puis compte les traits.' },
                { a: tours, m: 'C\'est le nombre de tours du cercle. On demande le nombre de traits.' },
                { a: rep - 3, m: 'C\'est le nombre de traits qu\'il reste à tracer. On demande le nombre total.' }
              ])
            });
          },
          () => { // nombre mystère : trois conditions, une seule solution
            const chiffres = (x) => [Math.floor(x / 10), x % 10], deux = Array.from({ length: 90 }, (_, i) => i + 10);
            const COND = [
              ['Je ne suis pas un multiple de $2$.', (x) => x % 2 !== 0], ['Je suis un multiple de $2$.', (x) => x % 2 === 0], ['Je ne suis pas un multiple de $3$.', (x) => x % 3 !== 0], ['Je suis un multiple de $5$.', (x) => x % 5 === 0],
              ['Je suis plus petit que $50$.', (x) => x < 50], ['Je suis plus grand que $50$.', (x) => x > 50], ['Si on échange mes deux chiffres, on obtient un nombre premier à deux chiffres.', (x) => x % 10 > 0 && premier(10 * (x % 10) + Math.floor(x / 10))],
              ['La somme de mes chiffres est un nombre premier.', (x) => premier(chiffres(x)[0] + chiffres(x)[1])], ['Mon chiffre des dizaines est un nombre premier.', (x) => premier(chiffres(x)[0])],
              ['Mon chiffre des unités est un nombre premier.', (x) => premier(chiffres(x)[1])], ['Le nombre entier qui me suit est premier.', (x) => premier(x + 1)], ['Le nombre entier qui me précède est premier.', (x) => premier(x - 1)]
            ];
            // la solution d'abord, puis trois conditions qu'elle vérifie : seule à les vérifier, et aucune condition inutile
            const { x, m, T3 } = cherche(() => {
              const x = pick(deux.filter((n) => [6, 7, 8, 9, 11, 12, 13].some((k) => n % k === 0 && n > k))), m = pick([6, 7, 8, 9, 11, 12, 13].filter((k) => x % k === 0 && x > k));
              return { x, m, T3: [[`Je suis un multiple de $${m}$.`, (n) => n % m === 0]].concat(tire(COND.filter((c) => c[1](x)), 2)) };
            }, ({ T3 }) => T3.some((c) => /premier/.test(c[0])) && T3.length === 3 && deux.filter((n) => T3.every((c) => c[1](n))).length === 1 && T3.every((c) => deux.filter((n) => T3.every((d) => d === c || d[1](n))).length > 1));
            const table = deux.filter((n) => n % m === 0), reste = table.filter(T3[1][1]);
            return exo({
              title: 'Défi : le nombre mystère', skill: 'Raisonner par élimination',
              statement: `Je suis un nombre entier à deux chiffres.\n\n${T3.map((c) => `• ${c[0]}`).join('\n')}\n\nQui suis-je ?`,
              answer: String(x), hint1: 'Commence par la condition qui laisse le moins de nombres possibles, puis élimine.',
              hint2: `Écris les multiples de $${m}$ à deux chiffres : ${enumerer(table.slice(0, 3))}, et ainsi de suite. Garde ceux qui vérifient les deux autres conditions.`,
              solution: `Les multiples de $${m}$ à deux chiffres sont ${enumerer(table)}.\n\n« ${T3[1][0].slice(0, -1)} » : il reste ${enumerer(reste)}.\n\n« ${T3[2][0].slice(0, -1)} » : il ne reste que **$${x}$**.${T3.some((c) => /^Mon chiffre/.test(c[0])) ? '\n\nAttention : ni $0$ ni $1$ ne sont des nombres premiers.' : ''}`,
              fautes: trier(x, T3.map((c) => ({
                a: deux.filter((n) => !c[1](n) && T3.every((d) => d === c || d[1](n))),
                m: `Ce nombre vérifie deux conditions sur trois, mais pas celle-ci : « ${c[0].slice(0, -1)} ».${/^Mon chiffre/.test(c[0]) ? ' Rappel : $0$ et $1$ ne sont pas premiers.' : ''}`
              })).concat(T3.map((c) => ({ a: deux.filter((n) => !c[1](n)), m: `Essaie chaque condition avec ce nombre. Celle-ci n'est pas vérifiée : « ${c[0].slice(0, -1)} ».` }))))
            });
          }
        ]
      };
    }
  });
})();
