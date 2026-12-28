/**
 * 6N4 (6e, Multiplication de nombres décimaux) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/6N4.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, pl, rep, exo, qcm, multi, tableau } = G.atelier;
  const { C, fig, rect, T, L } = G.atelierFigures;
  const R = (x) => Math.round(x * 1e6) / 1e6;
  const euro = (c) => `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')}`;
  /** Un seul chiffre non nul : 38,2 donne 40 ; 0,38 donne 0,4 */
  const rond = (x) => { const p = Math.pow(10, Math.floor(Math.log10(x) + 1e-9)); return R(Math.round(R(x / p)) * p); };
  const proche = (a, b) => { const k = rond(a) * rond(b) / (a * b); return k > 0.72 && k < 1.4; };
  const RANGS = 'Le nombre de rangs n\'est pas le bon : compte les zéros de $10$, $100$ ou $1\\,000$.';
  const VIRGULE = 'Les chiffres sont bons, mais pas la place de la virgule. Compare ta réponse avec un ordre de grandeur du produit.';

  /** Un nombre n'a qu'un message, le premier ; la bonne réponse n'en a pas */
  const unique = (l, juste) => {
    const vu = new Set([String(juste)]);
    return l.map(({ a, m }) => (a instanceof RegExp ? { a, m } : { a: [].concat(a).map(String).filter((v) => !vu.has(v) && vu.add(v)), m })).filter(({ a }) => a instanceof RegExp || a.length);
  };

  const fautes = (q, o) => {
    const N = o.nombres(q.statement), [a, b] = N, p = R(a * b), f = (x) => o.decimal(R(x), 6);
    const decale = (x, m) => ({ a: [f(x * 10), f(x / 10), f(x * 100)], m });
    const PLUS = { a: f(a + b), m: 'Tu as additionné les deux nombres. Ici, il faut une multiplication.' };
    const ENTIERS = { a: a < 1 || b < 1 ? f(a + b) : f(Math.floor(a) * Math.floor(b) + (a % 1) * (b % 1)), m: 'C\'est ce qu\'on obtient en multipliant les parties entières entre elles, puis les parties décimales entre elles. Chaque partie doit multiplier tout l\'autre nombre.' };
    switch (String(q.title).replace(/^Défi : /, '')) {
      case 'Multiplier par 10, 100 ou 1 000': case 'Multiplier par 100':
        return [
          { a: f(a), m: 'Tu as peut-être ajouté un zéro après la virgule : cela ne change pas le nombre. Ce sont les chiffres qui changent de rang.' },
          { a: f(a / b), m: `Tu as divisé par $${nb(b)}$. Ici, chaque chiffre doit prendre une valeur plus grande.` }, decale(p, RANGS)];
      case 'Diviser par 10, 100 ou 1 000':
        return [{ a: f(p), m: `Tu as multiplié par $${nb(b)}$. Quand on divise par $${nb(b)}$, chaque chiffre prend une valeur plus petite.` }, { a: [f(a / b * 10), f(a / b / 10)], m: RANGS }];
      case 'Multiplier par 0,1 ; 0,01 ou 0,001': case 'Multiplier par 0,01':
        return [{ a: f(a / b), m: `Tu as rendu le nombre plus grand. Multiplier par $${nb(b)}$, c'est en prendre une petite partie : le résultat est plus petit.` },
          { a: [f(p * 10), f(p / 10)], m: 'Le nombre de rangs n\'est pas le bon : $0{,}1$ fait reculer d\'un rang, $0{,}01$ de deux rangs, $0{,}001$ de trois rangs.' }];
      case 'Multiplier par 0,5':
        return [{ a: f(a * 2), m: 'Tu as doublé le nombre. Or $0{,}5$ est plus petit que $1$ : le résultat est plus petit que le nombre de départ.' },
          { a: f(a * 5), m: 'Tu as multiplié par $5$, et non par $0{,}5$. Combien vaut $0{,}5$, sous la forme d\'une fraction ?' },
          { a: f(a / 5), m: 'Tu as divisé par $5$. Le nombre $0{,}5$ n\'est pas un cinquième : c\'est cinq dixièmes.' }];
      case 'Multiplier par 0,25':
        return [{ a: f(a / 2), m: 'Tu as pris la moitié : c\'est ce que fait $0{,}5$. Le nombre $0{,}25$ est deux fois plus petit.' },
          { a: f(a * 4), m: 'Tu as multiplié par $4$. Or $0{,}25$ est plus petit que $1$ : le résultat est plus petit que le nombre de départ.' },
          { a: f(a / 25), m: 'Tu as divisé par $25$. Le nombre $0{,}25$, c\'est vingt-cinq centièmes, et non un vingt-cinquième.' }];
      case 'Multiplier un décimal par un entier': {
        const e = Math.floor(b), d = R(b - e);
        return [{ a: f(p * 10), m: 'Tu as calculé sans la virgule, puis tu l\'as oubliée. Compare avec un ordre de grandeur.' },
          { a: f(a * e + d), m: 'Seule la partie entière a été multipliée. La partie décimale se multiplie aussi.' },
          ...(a * d >= 1 ? [{ a: f(a * e + a * d / 10), m: 'Tu as collé les deux produits de part et d\'autre de la virgule. Dix dixièmes font une unité : il faut une retenue.' }] : []), PLUS];
      }
      case 'Un dixième d\'un dixième':
        return [{ a: f(a / 10), m: 'Tu as pris un dixième du nombre une seule fois. Il faut recommencer avec le résultat.' },
          { a: f(a / 5), m: 'Tu as additionné $0{,}1$ et $0{,}1$. Ici, on les multiplie : un dixième d\'un dixième.' },
          { a: f(a / 1000), m: 'Il y a un rang de trop : combien de fois multiplie-t-on par $0{,}1$ ?' }];
      case 'Comparer deux méthodes': {
        const [x, k, y] = N;
        return [{ a: f(x * k * y), m: 'C\'est le résultat final du calcul. On cherche le résultat de l\'étape cachée.' },
          { a: [f(x * k), f(x * y)], m: 'C\'est le résultat d\'une étape de l\'autre méthode. Relis la multiplication écrite juste devant $\\square$.' },
          { a: [f(x + k), f(x + y)], m: 'Tu as additionné. L\'étape cachée est une multiplication.' }];
      }
      case 'Problème : prix de plusieurs unités': {
        const [, u, n] = N;
        return [{ a: f(u + n), m: 'Tu as additionné un prix et une quantité. Il faut payer ce prix plusieurs fois.' },
          { a: f(u / n), m: 'Tu as divisé : on obtient moins que le prix d\'une seule unité, alors qu\'on en achète plusieurs.' }, decale(u * n, VIRGULE)];
      }
      case 'Utiliser un produit connu': {
        const [, , P, A, B] = N;
        return [{ a: f(P), m: 'C\'est le produit déjà donné. Les facteurs ont changé : le produit change aussi.' },
          { a: [f(A * B * 10), f(A * B / 10), f(A * B * 100)], m: 'Les chiffres sont bons. Pour la virgule, compte les chiffres après la virgule dans les deux facteurs réunis.' }];
      }
      case 'Aire d\'un rectangle aux dimensions décimales':
        return [{ a: f(2 * (a + b)), m: 'Tu as calculé le périmètre, c\'est-à-dire le tour. L\'aire est le produit de la longueur par la largeur.' },
          { a: f(a + b), m: 'Tu as additionné les deux dimensions. Pour une aire, on les multiplie.' }, decale(p, VIRGULE), ENTIERS];
      case 'Diviser par 10, 100 ou 1 000 dans un problème':
        return [{ a: f(a * b), m: 'Tu as multiplié : un seul objet ne peut pas compter plus que tout le lot.' },
          { a: f(b), m: 'C\'est la valeur de tout le lot. On cherche celle d\'un seul objet.' }, { a: [10, 0.1].filter((k) => k !== a).map((k) => f(b / a * k)), m: RANGS }];
      case 'Un produit par décomposition':
        return [{ a: f(p * 10), m: 'La virgule est mal placée : $0{,}1 \\times 0{,}1$ vaut $0{,}01$, et $0{,}1 \\times 0{,}01$ vaut $0{,}001$.' },
          { a: f(a + b), m: 'Tu as additionné. On multiplie les entiers entre eux, puis on place la virgule.' },
          { a: [f(p * 100), f(p * 1000)], m: 'Tu as multiplié les entiers. Il reste à tenir compte des dixièmes et des centièmes.' }];
      case 'Un produit de décimaux lu dans une aire': case 'Un produit de décimaux avec une aire': {
        const m2 = /en m²/.test(q.statement);
        return [{ a: f(p * (m2 ? 10000 : 100)), m: `C'est l'aire en cm². Il reste à la convertir en ${m2 ? 'm²' : 'dm²'}.` },
          { a: m2 ? f(p * 100) : f(p * 10), m: m2 ? 'As-tu divisé par $100$ ? Un carré de $1$ m de côté contient $100$ rangées de $100$ carrés de $1$ cm de côté.' : 'As-tu divisé par $10$ ? Un carré de $1$ dm de côté contient $10$ rangées de $10$ carrés de $1$ cm de côté.' },
          { a: f(2 * (a + b)), m: 'Tu as calculé le périmètre. L\'aire est le produit de la longueur par la largeur.' }, ...(m2 ? [] : [ENTIERS])];
      }
      case 'Produit de deux décimaux':
        return [PLUS, { a: f(p * 10), m: 'La virgule est mal placée. Compte les chiffres après la virgule dans les **deux** facteurs, ou calcule un ordre de grandeur.' },
          { a: [f(p * 100), f(p * 1000)], m: 'Tu as multiplié sans les virgules, et c\'est un bon début. Il reste à placer la virgule dans le produit.' },
          { a: f(p / 10), m: VIRGULE }, ENTIERS];
      case 'Produit astucieux (distributivité)': {
        const c = Math.pow(10, Math.round(Math.log10(b))), s = b < c ? -1 : 1;
        return [{ a: f(a * c), m: `Tu as multiplié par $${nb(c)}$. C'est la première étape : il reste à corriger, car on voulait $${nb(b)}$ fois ce nombre.` },
          { a: f(a * c + s), m: `Tu as corrigé de $1$. Or une fois ${s < 0 ? 'de trop' : 'de plus'}, c'est $${nb(a)}$, et non $1$.` },
          { a: f(a * c - s * a), m: `Compare $${nb(b)}$ et $${nb(c)}$ : faut-il ajouter une fois le nombre, ou l'enlever ?` }];
      }
      case 'Problème : courses et rendu de monnaie': {
        const [k, u, n, v, B] = N, fruits = R(k * u);
        return [{ a: f(fruits + n * v), m: 'C\'est le total à payer. On demande la monnaie rendue.' }, { a: f(B - fruits), m: 'Tu as payé seulement les fruits ou les légumes. Il faut aussi compter les autres articles.' },
          { a: f(B - fruits - v), m: 'Tu as compté un seul des autres articles. Combien y en a-t-il ?' }, { a: f(B - n * v), m: 'Il manque le prix des fruits ou des légumes.' },
          { a: f(B - u - n * v), m: `Tu as pris le prix d'un kilogramme, mais on en achète $${nb(k)}$ kg.` }];
      }
      case 'Prix au kilogramme': {
        const [u, k, B] = N;
        return [{ a: f(u * k), m: 'C\'est le prix des pommes. On demande la monnaie rendue.' }, { a: f(B - u), m: 'Tu as pris le prix d\'un kilogramme. Relis la masse achetée.' }];
      }
      case 'Problème : prix au kilogramme':
        return [{ a: f(a + b), m: 'Tu as additionné un prix et une masse. On paie le prix d\'un kilogramme autant de fois qu\'il y a de kilogrammes.' },
          { a: f(a / b), m: 'Tu as divisé. Pour $2$ kg, on doublerait le prix : quelle est donc l\'opération ?' }, decale(p, VIRGULE)];
      case 'Ordre de grandeur d\'un produit': case 'Ordre de grandeur': {
        const [x, y] = [a, b].map((v) => (v < 10 ? Math.round(v) : Math.round(v / 10) * 10)), v = (t) => o.nombres(t)[0];
        return q.options.filter((t) => v(t) !== x * y).map((t) => ({
          a: t, m: v(t) === x + y ? 'C\'est la somme des deux nombres arrondis. On cherche l\'ordre de grandeur d\'un produit.'
            : v(t) > x * y ? 'C\'est trop grand. Remplace chaque facteur par le nombre rond le plus proche, puis compte bien les zéros du produit.'
              : 'C\'est trop petit. Remplace chaque facteur par le nombre rond le plus proche, puis compte bien les zéros du produit.'
        }));
      }
      case 'Reconnaître la bonne décomposition':
        return [{ a: /\d \+ \d/, m: 'Ici, les deux entiers sont additionnés. Dans un produit, on multiplie les entiers entre eux.' },
          { a: /times/, m: 'Les entiers sont bien multipliés, mais pas le reste : combien vaut, par exemple, $0{,}1 \\times 0{,}1$ ?' }];
      case 'Comparer des produits sans les calculer':
        return [{ a: /./, m: 'Compare les seconds facteurs rang par rang, à partir des unités. Le nombre de chiffres après la virgule ne compte pas.' }];
      case 'Facteur manquant': {
        const [x, y, P, A, S] = N, r = R(S / A), t = r / y;
        return [{ a: f(y), m: `Avec ce nombre, calcule $${nb(A)} \\times ${nb(y)}$ : obtient-on bien $${nb(S)}$ ?` },
          { a: f(y / t), m: 'Tu as peut-être décalé dans le mauvais sens. Vérifie avec un ordre de grandeur du produit.' },
          { a: [f(y * S / P), f(y * A / x), f(y * x / A)], m: 'Un seul des deux changements est pris en compte : le premier facteur a changé, et le produit aussi.' }];
      }
      case 'Le nombre caché': {
        const r = R(Math.sqrt(a));
        return [{ a: [f(r * 10), f(r / 10), f(r * 100)], m: 'Les chiffres sont bons. Multiplie ta réponse par elle-même, puis compte les chiffres après la virgule.' },
          { a: f(a / 2), m: 'Tu as pris la moitié. Multiplier un nombre par lui-même, ce n\'est pas le doubler.' }];
      }
      case 'Produit astucieux de trois facteurs': {
        const c = N[2];
        return [{ a: [f(a * b), f(b * c), f(a * c)], m: 'C\'est le produit de deux facteurs seulement. Il en reste un.' }, decale(a * b * c, 'Vérifie le produit des deux facteurs que tu as regroupés : la virgule y est peut-être mal placée.')];
      }
      default: return [];
    }
  };

  Object.assign(G, {
    fautes_6N4: (q, o) => unique(fautes(q, o), q.answer),

    familles_6N4() {
      return {
        1: [
          () => { // 0,a × 0,b dans un carré de côté 1
            const [a, b] = cherche(() => [rnd(2, 9), rnd(2, 9)], ([x, y]) => x !== y), n = a * b, k = 20, gris = { c: C.gris, w: 1 }; let s = rect(0, 0, a * k, b * k, { fond: C.bleu, f: 0.45, w: 0 });
            for (let i = 1; i < 10; i++) s += L(k * i, 0, k * i, 10 * k, gris) + L(0, k * i, 10 * k, k * i, gris);
            s += rect(0, 0, 10 * k, 10 * k, { w: 2 }) + rect(0, 0, a * k, b * k, { c: C.bleu, w: 3 }) + T(a * k / 2, -9, `0,${a}`, { c: C.bleu, g: 700 }) + T(-20, b * k / 2 + 5, `0,${b}`, { c: C.bleu, g: 700 }) + T(5 * k, 10 * k + 20, '1');
            return exo({
              title: 'Un produit dans un carré de cent cases', skill: 'Donner du sens au produit de deux décimaux',
              statement: `Ce carré a pour côté $1$. Il est partagé en cases égales.${fig(`Carré de côté 1, partagé en 10 lignes et 10 colonnes de cases égales. Un rectangle bleu occupe ${a} colonnes et ${b} lignes : il a 0,${a} de large et 0,${b} de haut.`, s)}Combien vaut $0{,}${a} \\times 0{,}${b}$ ?`, answer: rep(R(n / 100)),
              hint1: 'Combien y a-t-il de cases dans le grand carré ? Quelle est donc l\'aire d\'une case ?', hint2: `Une case vaut $0{,}01$. La partie bleue a $${b}$ lignes de $${a}$ cases.`,
              solution: `Le grand carré a pour aire $1$ et contient $100$ cases : une case vaut $0{,}01$.\n\nLa partie bleue contient $${b} \\times ${a} = ${n}$ cases, soit $${n}$ centièmes. Donc $0{,}${a} \\times 0{,}${b} = ${nb(R(n / 100))}$.`,
              fautes: [{ a: rep(n / 10), m: `Il y a bien $${n}$ cases bleues. Mais une case est-elle un dixième du grand carré ?` }, { a: String(n), m: 'C\'est le nombre de cases bleues. L\'aire du grand carré est $1$ : combien vaut une case ?' },
                { a: rep((a + b) / 10), m: 'Tu as additionné les deux côtés. L\'aire d\'un rectangle est le produit de ses côtés.' }, { a: String(100 - n), m: 'Tu as compté les cases qui ne sont pas bleues.' }]
            });
          },
          () => { // virgule placée par l'ordre de grandeur ; une fois sur deux, un zéro final a disparu
            const zero = rnd(0, 1), [A, B, i, j] = cherche(() => [rnd(12, 98), pick([rnd(12, 98), rnd(102, 498)]), 1, rnd(1, 2)], ([x, y, u, v]) => {
              const p = x * y, z = R(p / 10 ** (u + v));
              return x % 10 && y % 10 && (p % 10 === 0) === !!zero && p % 100 && z % 1 && z > 1.2 && proche(x / 10 ** u, y / 10 ** v);
            });
            const x = A / 10 ** i, y = B / 10 ** j, z = R(A * B / 10 ** (i + j)), c = String(z).replace('.', ''), compte = R(Number(c) / 10 ** (i + j)), og = R(rond(x) * rond(y));
            return exo({
              title: 'Replacer la virgule effacée', skill: 'Placer la virgule avec un ordre de grandeur',
              statement: `Une calculatrice affiche le résultat de $${nb(x)} \\times ${nb(y)}$, mais la virgule est effacée. On lit seulement les chiffres **${c}**.\n\nQuel est le résultat, avec sa virgule ?`, answer: rep(z),
              hint1: 'Remplace chaque facteur par un nombre rond, puis calcule de tête.', hint2: `Un ordre de grandeur du produit est $${nb(rond(x))} \\times ${nb(rond(y))} = ${nb(og)}$.`,
              solution: `Ordre de grandeur : $${nb(rond(x))} \\times ${nb(rond(y))} = ${nb(og)}$.\n\nAvec les chiffres ${c}, le seul nombre proche de $${nb(og)}$ est $${nb(z)}$.${zero ? `\n\nCompter les chiffres après la virgule tromperait ici : $${nb(A)} \\times ${nb(B)} = ${nb(A * B)}$ se termine par un zéro, et la calculatrice ne l'affiche pas.` : ''}`,
              fautes: (zero ? [{ a: rep(compte), m: 'As-tu compté les chiffres après la virgule des deux facteurs ? La calculatrice n\'affiche pas un zéro inutile à la fin. Vérifie avec un ordre de grandeur.' }] : [])
                .concat([{ a: rep(Number(c)), m: 'Il manque la virgule. Ce nombre est-il proche d\'un ordre de grandeur du produit ?' }, { a: [z * 10, z / 10, z * 100, z / 100].map(R).filter((v) => v !== Number(c) && !(zero && v === compte)).map((v) => rep(v)), m: 'La virgule n\'est pas à sa place : ce nombre est trop loin de l\'ordre de grandeur du produit.' }])
            });
          },
          () => { // choisir l'opération
            const p = prenom(), op = pick(['×', '×', '×', '+', '−', '÷']), m = rnd(15, 95) / 100, g = rnd(3, 6);
            const [x, y, texte, simple] = {
              '×': () => pick([
                () => { const u = pick([12.8, 15.4, 18.6, 21.5, 23.2]); return [u, m, `Un fromage coûte $${nb(u)}0$ € le kilogramme. ${p.nom} en achète $${nb(m)}$ kg. Combien va-t-on payer, en euros ?`, `Imagine que l'on achète $${g}$ kg de fromage : que ferais-tu ?`]; },
                () => { const u = pick([1.6, 2.4, 3.2, 4.5]), l = R(rnd(6, 28) / 10 + 0.05); return [u, l, `Un ruban coûte $${nb(u)}0$ € le mètre. ${p.nom} en achète $${nb(l)}$ m. Combien va-t-on payer, en euros ?`, `Imagine que l'on achète $${g}$ m de ruban : que ferais-tu ?`]; },
                () => { const u = pick([0.75, 0.84, 1.25, 1.55]), l = pick([0.15, 0.2, 0.25, 0.3]); return [u, l, `Un robinet donne $${nb(l)}$ L d'eau par seconde. On le laisse ouvert pendant $${nb(u * 10)}$ secondes. Quelle quantité d'eau a coulé, en litres ?`, `Imagine que le robinet reste ouvert pendant $${g}$ secondes : que ferais-tu ?`]; }
              ])(),
              '+': () => { const u = rnd(11, 38) / 10, v = rnd(25, 95) / 100; return pick([[u, v, `Un colis pèse $${nb(u)}$ kg. Un autre pèse $${nb(v)}$ kg. Quelle est la masse des deux colis réunis, en kg ?`, `Imagine des colis de $${g}$ kg et $2$ kg : que ferais-tu ?`], [u, v, `${p.nom} marche $${nb(u)}$ km, fait une pause, puis marche encore $${nb(v)}$ km. Quelle distance cela fait-il en tout, en km ?`, `Imagine des distances de $${g}$ km et $2$ km : que ferais-tu ?`]]); },
              '−': () => { const u = rnd(15, 38) / 10, v = rnd(25, 95) / 100; return pick([[u, v, `Une planche mesure $${nb(u)}$ m. ${p.nom} en scie un morceau de $${nb(v)}$ m. Quelle longueur reste-t-il, en mètres ?`, `Imagine une planche de $${g + 2}$ m et un morceau de $2$ m : que ferais-tu ?`], [u, v, `Un bidon contient $${nb(u)}$ L d'eau. ${p.nom} en verse $${nb(v)}$ L dans un arrosoir. Combien de litres reste-t-il dans le bidon ?`, `Imagine un bidon de $${g + 2}$ L et $2$ L versés : que ferais-tu ?`]]); },
              '÷': () => { const n = rnd(3, 8), u = n * rnd(11, 29) / 10 + (n % 2 ? 0 : n / 20); return pick([[R(u), n, `On coupe une corde de $${nb(R(u))}$ m en $${n}$ morceaux de même longueur. Combien mesure chaque morceau, en mètres ?`, `Imagine une corde de $12$ m et $${n === 3 ? 4 : 3}$ morceaux : que ferais-tu ?`], [R(u), n, `On partage $${nb(R(u))}$ L de jus entre $${n}$ carafes, la même quantité dans chacune. Combien de litres verse-t-on dans une carafe ?`, `Imagine $12$ L de jus et $${n === 3 ? 4 : 3}$ carafes : que ferais-tu ?`]]); }
            }[op]();
            const v = /secondes/.test(texte) ? R(x * 10) : x, S = { '×': '\\times', '+': '+', '−': '-', '÷': '\\div' }, calc = (s) => (v < y && s === '−' ? `$${nb(y)} - ${nb(v)}$` : `$${nb(v)} ${S[s]} ${nb(y)}$`);
            const M = { '×': 'Multiplier, c\'est prendre une quantité un certain nombre de fois. Cherche si c\'est le cas ici.', '+': 'Additionner, c\'est réunir deux quantités de même unité. Cherche si c\'est le cas ici.', '−': 'Soustraire, c\'est enlever une quantité, ou chercher un écart. Cherche si c\'est le cas ici.', '÷': 'Diviser, c\'est partager en parts égales, ou chercher combien de fois une quantité tient dans une autre. Cherche si c\'est le cas ici.' };
            const W = { '×': 'On prend une quantité un certain nombre de fois, même si ce nombre n\'est pas entier : c\'est une **multiplication**.', '+': 'On réunit deux quantités de même unité : c\'est une **addition**.', '−': 'On enlève une partie, et on cherche le reste : c\'est une **soustraction**.', '÷': 'On partage en parts égales : c\'est une **division**.' };
            return qcm({
              title: 'Quelle opération pour ce problème ?', skill: 'Reconnaître l\'opération qui traduit une situation',
              statement: `${texte}\n\nQuel calcul répond à la question ?`, bon: calc(op), faux: melange(Object.keys(S).filter((s) => s !== op)).map((s) => [calc(s), M[s]]),
              hint1: 'Remplace les nombres décimaux par de petits nombres entiers : l\'opération ne change pas.', hint2: simple,
              solution: `${W[op]}\n\nLe calcul est ${calc(op)}.`
            });
          }
        ],
        2: [
          () => { // plus petit ou plus grand que le nombre de départ
            const n = pick([rnd(12, 90), rnd(12, 90) / 10]), petit = rnd(0, 1), P = tire([5, 8, 25, 40, 60, 75, 90, 99], 3).concat(tire([101, 105, 110, 120, 150, 205, 300], 3)).map((c) => c / 100);
            const choix = cherche(() => melange(P).slice(0, 4), (l) => l.some((x) => x < 1) && l.some((x) => x > 1));
            return multi({
              titre: 'Plus petit ou plus grand, sans calculer', competence: 'Prévoir l\'effet d\'une multiplication',
              sujet: 'Voici quatre produits. On les compare **sans les calculer**.', question: `Quels produits sont plus ${petit ? 'petits' : 'grands'} que $${nb(n)}$ ?`,
              propositions: choix.map((k) => ({ t: rnd(0, 2) ? `$${nb(n)} \\times ${nb(k)}$` : `$${nb(k)} \\times ${nb(n)}$`, v: petit ? k < 1 : k > 1, p: k < 1 ? `$${nb(k)} < 1$ : on prend moins d'une fois $${nb(n)}$, le produit est plus petit.` : `$${nb(k)} > 1$ : on prend plus d'une fois $${nb(n)}$, le produit est plus grand.` })),
              indice: 'Dans chaque produit, regarde l\'autre facteur. Prend-on plus ou moins d\'une fois le nombre de départ ?', indice2: `Compare à $1$ le nombre qui multiplie $${nb(n)}$.`
            });
          },
          () => { // recette
            const [nomR, n, I] = pick([
              ['pâte à crêpes', 4, [['de farine', pick([24, 25, 26]), 'kg'], ['de lait', pick([45, 50, 55]), 'L'], ['de sucre', pick([3, 4]), 'kg'], ['de beurre', pick([5, 6]), 'kg']]],
              ['soupe de potiron', 4, [['de potiron', pick([75, 80, 90]), 'kg'], ['de pommes de terre', pick([25, 30, 35]), 'kg'], ['de lait', pick([15, 20, 25]), 'L'], ['de carottes', pick([18, 22]), 'kg']]],
              ['gâteau au chocolat', 6, [['de chocolat', pick([18, 20, 22]), 'kg'], ['de farine', pick([8, 12]), 'kg'], ['de beurre', pick([14, 15, 16]), 'kg'], ['de sucre', pick([11, 13]), 'kg']]],
              ['citronnade', 6, [['d\'eau', pick([125, 130, 150]), 'L'], ['de jus de citron', pick([25, 32]), 'L'], ['de sucre', pick([14, 16, 18]), 'kg']]]]);
            const k = pick([0.5, 1.5, 1.5, 2.5, 2.5, 3.5]), [[nom, c, u], ...reste] = melange(I), q = c / 100, z = R(q * k), e = Math.floor(k), l = melange([[nom, c, u], ...reste.slice(0, 2)]);
            return exo({
              title: 'Adapter une recette', skill: 'Multiplier des quantités par un nombre décimal',
              statement: `Voici une recette de ${nomR} pour $${n}$ personnes.${tableau([['Ingrédient', 'Quantité'], ...l.map(([a, b, d]) => [a.replace(/^(de |d')/, ''), `${txt(b / 100)} ${d}`])])}Pour $${n * k}$ personnes, on multiplie toutes les quantités par $${nb(k)}$. Quelle quantité ${nom} faut-il, en ${u} ?`, answer: rep(z),
              hint1: 'Lis la quantité dans le tableau, puis multiplie-la par le nombre donné.', hint2: `Il faut calculer $${nb(q)} \\times ${nb(k)}$.${e ? ` On peut prendre ${e > 1 ? `$${e}$ fois ` : ''}la quantité, puis ajouter sa moitié.` : ' C\'est prendre la moitié.'}`,
              solution: `Le tableau indique $${nb(q)}$ ${u} ${nom}.\n\n$$${nb(q)} \\times ${nb(k)} = ${nb(z)}$$\n\nIl faut $${nb(z)}$ ${u} ${nom}.${e ? ` On vérifie : ${e > 1 ? `$${e}$ fois ` : ''}$${nb(q)}$, plus la moitié de $${nb(q)}$, cela fait $${nb(R(q * e))} + ${nb(q / 2)}$.` : ` On prépare moins de parts, donc il faut moins ${nom}.`}`,
              fautes: [{ a: rep(q), m: `C'est la quantité pour $${n}$ personnes. Il faut l'adapter.` }].concat(e > 1 ? [{ a: rep(R(q * e)), m: `Tu as multiplié par $${e}$ seulement. Il manque la moitié de la quantité.` }] : [], [{ a: rep(R(q + k)), m: 'Tu as additionné. La recette dit de multiplier.' }], k === 0.5 ? [{ a: rep(R(q * 2)), m: 'Tu as doublé la quantité, alors qu\'il y a moins de personnes.' }] : [{ a: rep(R(q / 2)), m: 'Tu as pris seulement la moitié de la quantité, alors qu\'il y a plus de personnes.' }],
                k < 1 ? [] : [{ a: rep(R(q * n * k)), m: 'Tu as multiplié par le nombre de personnes. Or la quantité du tableau est prévue pour plusieurs personnes, pas pour une seule.' }])
            });
          }
        ],
        3: [
          () => { // une égalité fausse, repérée par l'ordre de grandeur
            const petit = () => { const [x, y] = [rnd(3, 9), rnd(3, 9)]; return [x / 10, y / 10, x * y / 100]; }, grand = () => { const [x, y, j] = cherche(() => [rnd(12, 98), rnd(12, 98), rnd(1, 2)], ([x1, y1, j1]) => x1 % 10 && y1 % 10 && proche(x1 / 10, y1 / 10 ** j1)); return [x / 10, y / 10 ** j, R(x * y / 10 ** (1 + j))]; };
            const zero = () => { const x = pick([15, 25, 35, 45, 55, 75, 85]), y = cherche(() => rnd(12, 88), (t) => t % 2 === 0 && t % 10 && proche(x / 10, t / 10)); return [x / 10, y / 10, R(x * y / 100)]; };
            const E = cherche(() => [petit(), grand(), grand(), zero()], (l) => new Set(l.map(([x]) => x)).size === 4 && new Set(l.map(([, , z]) => z)).size === 4), i = rnd(0, 3), haut = i === 0 ? 1 : rnd(0, 1), faux = R(haut ? E[i][2] * 10 : E[i][2] / 10);
            const eg = ([x, y], z) => `$${nb(x)} \\times ${nb(y)} = ${nb(z)}$`, og = ([x, y]) => `$${nb(rond(x))} \\times ${nb(rond(y))} = ${nb(R(rond(x) * rond(y)))}$`;
            return qcm({
              title: 'Trouver le résultat impossible', skill: 'Contrôler un produit avec un ordre de grandeur',
              statement: `${prenom().nom} recopie quatre résultats lus sur ${pick(['une calculatrice', 'un tableur', 'un téléphone', 'une feuille de calculs'])}. Trois égalités sont justes. Dans la quatrième, la virgule du résultat est mal placée.\n\nSans poser d'opération, quelle est l'égalité **fausse** ?`, bon: eg(E[i], faux),
              faux: melange([0, 1, 2, 3].filter((j) => j !== i)).map((j) => [eg(E[j], E[j][2]), j ? `Cette égalité est juste. Un ordre de grandeur est ${og(E[j])}, et le résultat annoncé en est proche.${j === 3 ? ' Un zéro inutile a été enlevé à la fin.' : ''}` : 'Cette égalité est juste : des dixièmes multipliés par des dixièmes donnent des centièmes.']),
              hint1: 'Pour chaque égalité, calcule de tête un ordre de grandeur du produit.', hint2: 'Remplace chaque facteur par un nombre qui n\'a qu\'un seul chiffre différent de zéro. Compter les chiffres après la virgule peut tromper : un zéro final a pu être enlevé.',
              solution: `${i === 0 ? `Multiplier $${nb(E[0][0])}$ par un nombre plus petit que $1$ donne un résultat plus petit que $${nb(E[0][0])}$. Or $${nb(faux)}$ est plus grand.` : `Un ordre de grandeur est ${og(E[i])}. Or $${nb(faux)}$ est beaucoup trop ${haut ? 'grand' : 'petit'}.`}\n\nL'égalité fausse est celle qui annonce $${nb(faux)}$. Le bon résultat est $${nb(E[i][2])}$.`
            });
          },
          () => { // rectangle en quatre morceaux
            const [A, B, a, b] = cherche(() => [rnd(3, 12), rnd(2, 6), rnd(2, 9), rnd(2, 9)], ([x, y, u, v]) => x > y && u !== v && u * v > 9 && u * v % 10), x = A + a / 10, y = B + b / 10, z = R((10 * A + a) * (10 * B + b) / 100), q = a * b / 100, trois = R(z - q);
            const w = 170, v = 74, h = 84, k = 54, s = rect(0, 0, w, h, { fond: C.bleu, f: 0.28 }) + rect(w, 0, v, h, { fond: C.vert, f: 0.28 }) + rect(0, h, w, k, { fond: C.vert, f: 0.28 }) + rect(w, h, v, k, { fond: C.orange, f: 0.35 })
              + T(w / 2, h / 2 + 5, A * B, { g: 700 }) + T(w + v / 2, h / 2 + 5, txt(R(a * B / 10)), { g: 700 }) + T(w / 2, h + k / 2 + 5, txt(R(A * b / 10)), { g: 700 }) + T(w + v / 2, h + k / 2 + 6, '?', { g: 700, t: 18 })
              + T(w / 2, -9, A) + T(w + v / 2, -9, `0,${a}`) + T(-20, h / 2 + 5, B) + T(-20, h + k / 2 + 5, `0,${b}`);
            return exo({
              title: 'Un rectangle découpé en quatre', skill: 'Calculer un produit en découpant une aire',
              statement: `Pour calculer $${nb(x)} \\times ${nb(y)}$, on découpe un rectangle en quatre morceaux. L'aire de trois morceaux est déjà écrite. Le dessin n'est pas à l'échelle.${fig(`Rectangle découpé en quatre morceaux, dessin qui n'est pas à l'échelle. La longueur est partagée en ${A} et 0,${a} ; la largeur est partagée en ${B} et 0,${b}. En haut, les aires écrites sont ${A * B} et ${txt(R(a * B / 10))}. En bas, elles sont ${txt(R(A * b / 10))} et un point d'interrogation.`, s)}Combien vaut $${nb(x)} \\times ${nb(y)}$ ?`, answer: rep(z),
              hint1: 'Calcule d\'abord l\'aire du morceau marqué « ? ». Que faut-il faire ensuite ?', hint2: `Le morceau marqué « ? » mesure $0{,}${a}$ sur $0{,}${b}$. Une fois son aire trouvée, additionne les quatre aires.`,
              solution: `Le dernier morceau a pour aire $0{,}${a} \\times 0{,}${b} = ${nb(q)}$.\n\nOn additionne les quatre aires :\n$$${A * B} + ${nb(R(a * B / 10))} + ${nb(R(A * b / 10))} + ${nb(q)} = ${nb(z)}$$\n\nDonc $${nb(x)} \\times ${nb(y)} = ${nb(z)}$.`,
              fautes: [{ a: rep(R(trois + a * b / 10)), m: `Vérifie l'aire du petit morceau : des dixièmes multipliés par des dixièmes donnent des centièmes.` }, { a: rep(trois), m: 'Tu as additionné trois aires seulement. Il reste celle du morceau marqué « ? ».' }, { a: rep(q), m: 'C\'est l\'aire du morceau marqué « ? ». On demande celle du rectangle entier.' },
                { a: rep(R(A * B + q)), m: 'Tu as pris deux morceaux seulement. Le rectangle entier en compte quatre.' }]
            });
          },
          () => { // grammes et prix au kilogramme
            const [quoi, u] = pick([['olives', [900, 1500]], ['cerises', [600, 1200]], ['noix', [800, 1600]], ['fraises', [500, 1100]], ['jambon', [1600, 2600]], ['fromage de chèvre', [1500, 2400]], ['crevettes', [1400, 2400]]]);
            const [c, g] = cherche(() => [rnd(u[0] / 20, u[1] / 20) * 20, rnd(3, 19) * 50], ([x, y]) => x % 100 && y !== 500 && x * y % 10000), z = c * g / 100000, k = g / 1000;
            return exo({
              title: 'Des grammes au prix à payer', skill: 'Résoudre un problème avec un prix au kilogramme',
              statement: `Voici ce qu'affiche la balance d'un marchand.${tableau([['Produit', quoi], ['Prix pour 1 kg', `${euro(c)} €`], ['Masse', `${g} g`]])}Quel est le prix à payer, en euros ?`, answer: rep(R(z)),
              hint1: 'Le prix est donné pour un kilogramme. Dans quelle unité faut-il écrire la masse ?', hint2: `$1$ kg $= 1\\,000$ g, donc $${g}$ g $= ${nb(k)}$ kg.`,
              solution: `Le prix est donné pour $1$ kg. On convertit la masse : $${g}$ g $= ${nb(k)}$ kg.\n\n$$${nb(c / 100)} \\times ${nb(k)} = ${nb(R(z))}$$\n\nLe prix à payer est $${nb(R(z))}$ €. C'est cohérent : on achète moins d'un kilogramme, donc on paie moins de $${euro(c).replace(',', '{,}')}$ €.`,
              fautes: [{ a: rep(R(z * 1000)), m: `Tu as multiplié le prix d'un kilogramme par un nombre de grammes. Paierait-on autant pour si peu ?` }, { a: [rep(R(z * 100)), rep(R(z * 10)), rep(R(z / 10))], m: 'Vérifie la conversion en kilogrammes, ou la place de la virgule : on achète moins d\'un kilogramme.' },
                { a: rep(c / 100), m: 'C\'est le prix d\'un kilogramme entier. Regarde la masse affichée.' }, { a: rep(R(c / 100 - z)), m: 'C\'est la différence avec le prix d\'un kilogramme entier. On demande le prix à payer.' }]
            });
          },
          () => { // consommation pour un trajet
            const [quoi, u, c, D] = pick([['Une petite voiture', 'L d\'essence', rnd(46, 62), [4, 65]], ['Une voiture familiale', 'L d\'essence', rnd(58, 78), [4, 65]], ['Une voiture électrique', 'kWh d\'électricité', rnd(142, 196), [4, 35]], ['Un scooter', 'L d\'essence', rnd(22, 34), [3, 13]], ['Un autocar', 'L de carburant', rnd(242, 318), [6, 65]]]);
            const d = cherche(() => rnd(D[0], D[1]) * 10, (x) => x % 100 !== 0 && x !== 50), k = d / 100, z = R(c * d / 1000), e = Math.floor(k), un = u.split(' ')[0];
            return exo({
              title: 'La consommation d\'un trajet', skill: 'Résoudre un problème de consommation',
              statement: `${quoi} consomme en moyenne $${nb(c / 10)}$ ${u} pour $100$ km. Combien consomme-t-${/^Un /.test(quoi) ? 'il' : 'elle'} pour un trajet de $${d}$ km ? Répondre en ${un}.`, answer: rep(z),
              hint1: `Dans $${d}$ km, combien de fois y a-t-il $100$ km ? Ce nombre n'est pas forcément entier.`, hint2: `$${d} \\div 100 = ${nb(k)}$ : il faut prendre $${nb(k)}$ fois la consommation pour $100$ km.`,
              solution: `$${d} \\div 100 = ${nb(k)}$ : le trajet représente $${nb(k)}$ fois $100$ km.\n\n$$${nb(k)} \\times ${nb(c / 10)} = ${nb(z)}$$\n\nLa consommation est $${nb(z)}$ ${un}.${d < 100 ? ` C'est moins que pour $100$ km : le trajet est plus court.` : ''}`,
              fautes: [{ a: rep(R(c / 10 * d)), m: 'Tu as multiplié la consommation par le nombre de kilomètres. Or elle est donnée pour $100$ km, et non pour $1$ km.' }, { a: [rep(R(z * 10)), rep(R(z / 10))], m: `Compte de nouveau : combien de fois $100$ km dans le trajet ? Vérifie aussi la place de la virgule.` }]
                .concat(e ? [{ a: rep(R(e * c / 10)), m: `Tu as compté seulement les centaines entières de kilomètres. Il reste $${d % 100}$ km.` }, { a: rep(R(e * c / 10 + (d % 100) / 100)), m: `Les $${d % 100}$ km qui dépassent demandent aussi une multiplication.` }] : [{ a: rep(R(c / 10 - z)), m: 'C\'est la différence avec un trajet de $100$ km. On demande la consommation du trajet.' }])
            });
          }
        ],
        4: [
          () => { // cartes : plus grand ou plus petit produit
            const t = tire([1, 2, 3, 4, 5, 6, 7, 8, 9], 4), D = t.slice().sort((x, y) => x - y), max = rnd(0, 1), [w, x, y, z] = max ? D.slice().reverse() : D, n = (i, j) => i * 10 + j;
            const bon = max ? [n(w, z), n(x, y)] : [n(w, y), n(x, z)], autre = max ? [n(w, y), n(x, z)] : [n(w, z), n(x, y)], suite = [n(w, x), n(y, z)], P = ([i, j]) => i * j / 100, e = (l) => `$${nb(l[0] / 10)} \\times ${nb(l[1] / 10)} = ${nb(P(l))}$`;
            const s = t.map((c, i) => rect(i * 56, 0, 42, 54, { fond: C.bleu, f: 0.12, w: 1.8 }) + T(i * 56 + 21, 35, c, { t: 22, g: 700 })).join('');
            return exo({
              title: 'Défi : quatre cartes, deux facteurs', skill: 'Chercher le produit le plus grand ou le plus petit',
              statement: `On a ces quatre cartes.${fig(`Quatre cartes qui portent les chiffres ${t.join(', ')}.`, s)}Avec les quatre cartes, on forme **deux nombres** qui ont chacun un chiffre avant la virgule et un chiffre après. Puis on les multiplie. Quel est le plus ${max ? 'grand' : 'petit'} produit possible ?`, answer: rep(P(bon)),
              hint1: `Quels chiffres faut-il placer aux unités pour obtenir un produit très ${max ? 'grand' : 'petit'} ?`, hint2: `Place $${w}$ et $${x}$ aux unités. Il reste deux façons de placer les autres cartes : essaie les deux.`,
              solution: `Le chiffre des unités compte plus que celui des dixièmes. On place donc aux unités les deux plus ${max ? 'grands' : 'petits'} chiffres, $${w}$ et $${x}$.\n\nIl reste deux possibilités :\n\n- ${e(bon)} ;\n- ${e(autre)}.\n\nLe plus ${max ? 'grand' : 'petit'} produit est $${nb(P(bon))}$.`,
              fautes: [{ a: rep(P(autre)), m: 'Les chiffres des unités sont bien choisis. As-tu essayé toutes les façons de placer les deux autres cartes ?' }, { a: rep(P(suite)), m: `Tu as rendu un seul des deux nombres le plus ${max ? 'grand' : 'petit'} possible. Pense aussi à l'autre facteur.` },
                { a: [rep(P(bon) * 100), rep(R(P(bon) * 10))], m: 'Vérifie la place de la virgule : chaque facteur est plus petit que $10$.' }, { a: [n(w, x) / 10, n(w, y) / 10, n(w, z) / 10, n(x, y) / 10, n(x, z) / 10].map((v) => rep(v)), m: 'C\'est l\'un des nombres que l\'on peut former. On demande le produit des deux.' }]
            });
          },
          () => { // rebonds : multiplier plusieurs fois par un nombre plus petit que 1
            const [quoi, K] = pick([['Une balle de tennis', [5, 6]], ['Un ballon de basket', [7, 8]], ['Une balle rebondissante', [8, 9]], ['Une balle en mousse', [3, 4]]]);
            const [H, k, S, r, x] = cherche(() => {
              const h0 = pick([10, 12, 15, 16, 18, 20, 24, 25, 30]) / 10, c = pick(K) / 10, r0 = rnd(2, 4), l = [h0]; for (let i = 0; i < 5; i++) l.push(R(l[i] * c));
              const s0 = rnd(3, 30) / 20; return [h0, c, s0, r0, l];
            }, ([h0, c, s0, r0, l]) => l[r0] < s0 - 0.02 && l[r0 - 1] > s0 + 0.02 && String(l[r0]).length <= 6 && R(l[r0] * 1e4) % 1 === 0 && R(h0 - r0 * h0 * (1 - c)) !== l[r0] && s0 < h0);
            const z = x[r], lin = R(H - r * H * (1 - k)), i1 = R(H * (1 - k));
            return exo({
              title: 'Défi : les rebonds d\'une balle', skill: 'Multiplier plusieurs fois de suite',
              statement: `${quoi} tombe d'une hauteur de $${nb(H)}$ m. À chaque rebond, elle remonte à $${nb(k)}$ fois la hauteur précédente.\n\nQuelle hauteur atteint-elle au **premier rebond qui reste sous $${nb(S)}$ m** ? Répondre en mètres, sans arrondir.`.replace(/(Un ballon[^.]*\. À chaque rebond, )elle/, '$1il').replace(/(Un ballon[\s\S]*atteint-)elle/, '$1il'), answer: rep(z),
              hint1: `Calcule la hauteur du premier rebond, puis recommence à partir de cette nouvelle hauteur.`, hint2: `Premier rebond : $${nb(H)} \\times ${nb(k)} = ${nb(x[1])}$. Compare chaque hauteur à $${nb(S)}$ m avant de continuer.`,
              solution: `On multiplie chaque fois la dernière hauteur par $${nb(k)}$.\n\n${x.slice(1, r + 1).map((v, i) => `- Rebond ${i + 1} : $${nb(x[i])} \\times ${nb(k)} = ${nb(v)}$`).join('\n')}\n\n$${nb(z)} < ${nb(S)}$, et la hauteur d'avant était plus grande que $${nb(S)}$ m. Le premier rebond sous $${nb(S)}$ m atteint $${nb(z)}$ m.`,
              fautes: [{ a: rep(x[r - 1]), m: `Compare cette hauteur à $${nb(S)}$ m : est-elle vraiment en dessous ?` }, { a: rep(x[r + 1]), m: `La hauteur était déjà sous $${nb(S)}$ m à un rebond précédent. On cherche le premier.` }]
                .concat(r > 2 ? [{ a: rep(x[1]), m: 'C\'est la hauteur du premier rebond. Est-elle sous la limite donnée ?' }] : [], [{ a: String(r), m: 'As-tu donné le numéro du rebond ? On demande la hauteur atteinte, en mètres.' }], lin > 0 ? [{ a: rep(lin), m: `C'est ce qu'on trouve en enlevant $${nb(i1)}$ m à chaque rebond. Or on multiplie chaque fois la **dernière** hauteur.` }] : [])
            });
          },
          () => { // peinture d'un mur
            const [quoi, a, b] = pick([['une porte', 9, 20], ['une porte', 8, 20], ['une fenêtre', 12, 10], ['une fenêtre', 15, 12], ['une fenêtre', 14, 10]]);
            const [l, h, e] = cherche(() => [rnd(30, 62), pick([24, 25, 26, 28]), pick([8, 10, 12, 15])], ([x, y, t]) => x % 10 && (x * y - a * b) * t * 2 % 100 === 0), m = R(l * h / 100), t = R(a * b / 100), s = R(m - t), z = R(s * e / 100 * 2);
            return exo({
              title: 'Défi : la peinture du mur', skill: 'Enchaîner plusieurs produits de décimaux',
              statement: `On peint un mur rectangulaire de $${nb(l / 10)}$ m sur $${nb(h / 10)}$ m. Ce mur a ${quoi} de $${nb(a / 10)}$ m sur $${nb(b / 10)}$ m, que l'on ne peint pas.\n\nIl faut $${nb(e / 100)}$ L de peinture par mètre carré, et on passe **deux couches**. Combien de litres de peinture faut-il ?`, answer: rep(z),
              hint1: 'Commence par l\'aire à peindre. Faut-il compter tout le mur ?', hint2: `Le mur a une aire de $${nb(m)}$ m², dont $${nb(t)}$ m² à ne pas peindre. Pense ensuite aux deux couches.`,
              solution: `- Aire du mur : $${nb(l / 10)} \\times ${nb(h / 10)} = ${nb(m)}$ m².\n- Aire à ne pas peindre : $${nb(a / 10)} \\times ${nb(b / 10)} = ${nb(t)}$ m².\n- Aire à peindre : $${nb(m)} - ${nb(t)} = ${nb(s)}$ m².\n- Une couche : $${nb(s)} \\times ${nb(e / 100)} = ${nb(R(z / 2))}$ L.\n- Deux couches : $2 \\times ${nb(R(z / 2))} = ${nb(z)}$ L.\n\nIl faut $${nb(z)}$ L de peinture.`,
              fautes: [{ a: rep(R(z / 2)), m: 'C\'est la peinture pour une seule couche. Relis l\'énoncé.' }, { a: rep(R(m * e / 50)), m: `Tu as compté tout le mur. On ne peint pas ${quoi.replace('une', 'la')}.` }, { a: rep(R(m * e / 100)), m: `Deux oublis : on ne peint pas ${quoi.replace('une', 'la')}, et on passe deux couches.` },
                { a: rep(s), m: 'C\'est l\'aire à peindre, en mètres carrés. On demande des litres de peinture.' }, { a: rep(R((m + t) * e / 50)), m: `Tu as ajouté l'aire de ${quoi.replace('une', 'la')}. Or on ne la peint pas.` }, { a: rep(R(s * 2)), m: 'C\'est l\'aire peinte en comptant les deux couches, en mètres carrés. On demande des litres.' }]
            });
          }
        ]
      };
    }
  });
})();
