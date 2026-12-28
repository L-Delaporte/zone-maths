/**
 * 5G5 (5e, Parallélogrammes et quadrilatères particuliers) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/5G5.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, exo, qcm, multi, ordre } = G.atelier;
  const { C, fig, polygone, cercle, ligne, L, T, point, nom, cote, code, angle, droit, vers, milieu } = G.atelierFigures;
  const RAD = Math.PI / 180;
  const NOMS = ['ABCD', 'EFGH', 'KLMN', 'RSTU', 'MNPQ', 'IJKL', 'DEFG'];
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
  const FOND = { fond: C.bleu, f: 0.12, c: C.encre, w: 2.2 };
  const tourne = (P, d) => P.map(([x, y]) => [x * Math.cos(d * RAD) - y * Math.sin(d * RAD), x * Math.sin(d * RAD) + y * Math.cos(d * RAD)]);
  const noms = (P, t) => { const O = milieu(...P); return P.map((p, i) => nom(p, t[i], O)).join(''); };
  /** Parallélogramme nommé, pour un corrigé */
  const modele = (t, dit, plus = () => '') => { const P = [[0, 80], [130, 80], [176, 0], [46, 0]]; return fig(dit, polygone(P, FOND) + plus(P) + noms(P, t)); };

  // Ce qui caractérise chaque quadrilatère : messages communs aux QCM sur la nature
  const POUR = {
    carré: 'Pour un carré, il faut deux informations : un angle droit (ou des diagonales de même longueur), et des côtés consécutifs égaux (ou des diagonales perpendiculaires).',
    rectangle: 'Pour un rectangle, il faut un angle droit ou des diagonales de même longueur. Relève toutes les informations, puis compare.',
    losange: 'Pour un losange, il faut deux côtés consécutifs égaux ou des diagonales perpendiculaires. Relève toutes les informations, puis compare.'
  };

  // Propriété et façon de reconnaître : [propriété, réciproque, ce qu'on sait, ce qu'on cherche] pour chaque sens
  const SENS = [
    { p: 'Si un quadrilatère est un parallélogramme, alors ses diagonales se coupent en leur milieu.', q: 'Si les diagonales d\'un quadrilatère se coupent en leur milieu, alors c\'est un parallélogramme.', nature: 'est un parallélogramme de centre $O$', fait: ([a, b, c, d]) => [`$O${a} = O${c}$`, `$O$ est le milieu de $[${a}${c}]$ et de $[${b}${d}]$`], but: 'est un parallélogramme' },
    { p: 'Si un quadrilatère est un parallélogramme, alors ses côtés opposés ont la même longueur.', q: 'Si un quadrilatère non croisé a ses côtés opposés de même longueur, alors c\'est un parallélogramme.', nature: 'est un parallélogramme', fait: ([a, b, c, d]) => [`$${a}${b} = ${d}${c}$`, `$${a}${b} = ${d}${c}$ et $${a}${d} = ${b}${c}$`], but: 'est un parallélogramme' },
    { p: 'Si un quadrilatère est un losange, alors ses diagonales sont perpendiculaires.', q: 'Si un parallélogramme a des diagonales perpendiculaires, alors c\'est un losange.', nature: 'est un losange', fait: ([a, b, c, d]) => { const t = `les droites $(${a}${c})$ et $(${b}${d})$ sont perpendiculaires`; return [t, t]; }, but: 'est un losange', para: true },
    { p: 'Si un quadrilatère est un rectangle, alors ses diagonales ont la même longueur.', q: 'Si un parallélogramme a des diagonales de même longueur, alors c\'est un rectangle.', nature: 'est un rectangle', fait: ([a, b, c, d]) => [`$${a}${c} = ${b}${d}$`, `$${a}${c} = ${b}${d}$`], but: 'est un rectangle', para: true },
    { p: 'Si un quadrilatère est un losange, alors ses quatre côtés ont la même longueur.', q: 'Si un parallélogramme a deux côtés consécutifs de même longueur, alors c\'est un losange.', nature: 'est un losange', fait: ([a, b, c]) => [`$${a}${b} = ${b}${c}$`, `$${a}${b} = ${b}${c}$`], but: 'est un losange', para: true }
  ];

  // Phrases à juger : une seule par ligne, la juste ou la fausse
  const PHRASES = [
    [['Tout carré est un rectangle.', 'un carré a quatre angles droits.'], ['Tout rectangle est un carré.', 'un rectangle peut avoir une longueur et une largeur différentes.']],
    [['Tout carré est un losange.', 'un carré a quatre côtés de même longueur.'], ['Tout losange est un carré.', 'un losange peut n\'avoir aucun angle droit.']],
    [['Tout losange est un parallélogramme.', 'ses côtés opposés ont la même longueur.'], ['Tout parallélogramme est un losange.', 'deux côtés consécutifs peuvent avoir des longueurs différentes.']],
    [['Les diagonales d\'un rectangle ont la même longueur.', 'c\'est une propriété du rectangle.'], ['Les diagonales d\'un rectangle sont toujours perpendiculaires.', 'c\'est vrai seulement si ce rectangle est un carré.']],
    [['Les diagonales d\'un losange sont perpendiculaires.', 'c\'est une propriété du losange.'], ['Les diagonales d\'un losange ont toujours la même longueur.', 'c\'est vrai seulement si ce losange est un carré.']],
    [['Les diagonales d\'un parallélogramme se coupent en leur milieu.', 'leur point commun est le centre de symétrie.'], ['Les diagonales d\'un parallélogramme ont toujours la même longueur.', 'c\'est vrai seulement si c\'est un rectangle.']],
    [['Un parallélogramme qui a un angle droit est un rectangle.', 'deux angles consécutifs ont pour somme $180^\\circ$ : les quatre angles sont donc droits.'], ['Un quadrilatère qui a un angle droit est toujours un rectangle.', 'les trois autres angles ne sont pas forcément droits.']],
    [['Un trapèze peut avoir deux angles droits.', 'un côté peut être perpendiculaire aux deux côtés parallèles.'], ['Un quadrilatère dont les diagonales sont perpendiculaires est toujours un losange.', 'un cerf-volant a aussi des diagonales perpendiculaires.']]
  ];

  /** Lecture d'un nombre de l'énoncé, d'après ce qui l'entoure */
  const lire = (q, re) => { const m = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, '').match(re); return m ? Number(m[1].replace('{,}', '.').replace(/\\,/g, '')) : NaN; };
  const N = '(\\d+(?:\\\\,\\d+)*(?:\\{,\\}\\d+)?)';
  const re = (s) => new RegExp(s.replace('#', N));
  const net = (x) => Math.round(x * 1e6) / 1e6;

  Object.assign(G, {
    fautes_5G5(q) {
      const st = q.statement, v = (s) => lire(q, re(s)), A = (x, m) => (x > 0 && Number.isFinite(x) ? [{ a: net(x), m }] : []);
      switch (q.title) {
        case 'Côtés opposés d\'un parallélogramme': {
          const a = v(' = #\\\\text');
          return [...A(a / 2, 'Tu as pris la moitié. Ce sont les diagonales qui se coupent en leur milieu, pas les côtés.'), ...A(2 * a, 'Tu as doublé la longueur. Ici, on ne cherche pas une diagonale entière, mais un côté.')];
        }
        case 'Diagonales d\'un parallélogramme sur une figure': case 'Diagonales du parallélogramme (moitié)': {
          const a = /mesure \$/.test(st) ? v('mesure \\$#\\$') : Number(((st.match(/aria-label="[^"]*?= ([\d,]+) cm/) || [])[1] || '').replace(',', '.'));
          return [...A(a, 'Tu as donné la longueur de toute la diagonale. Le centre $O$ est au milieu : jusqu\'où va le segment demandé ?'), ...A(2 * a, 'Tu as doublé. Le segment demandé est-il plus long ou plus court que la diagonale ?')];
        }
        case 'Diagonales du parallélogramme (longueur totale)': {
          const a = v('= #\\$');
          return [...A(a, 'Tu as redonné la longueur qui part du centre. La diagonale va d\'un sommet au sommet opposé.'), ...A(a / 2, 'Tu as divisé par deux. Le segment donné est déjà un morceau de la diagonale.')];
        }
        case 'Angles consécutifs d\'un parallélogramme': case 'Angles opposés d\'un parallélogramme': case 'Angles d\'un parallélogramme': case 'Angles d\'un losange': case 'Angles d\'un parallélogramme sur une figure': {
          const a = /aria-label="[^"]*?: (\d+) degr/.test(st) ? Number(st.match(/aria-label="[^"]*?: (\d+) degr/)[1]) : v('#(?:\\^\\\\circ|°)');
          return [...(Number(q.answer) === a ? A(180 - a, 'Tu as calculé ce qui manque pour faire $180^\\circ$. C\'est la règle de deux angles qui se suivent. Fais un schéma : est-ce le cas ici ?') : A(a, 'Tu as redonné l\'angle de l\'énoncé, comme si les deux angles étaient opposés. Fais un schéma : les deux sommets se suivent-ils ?')),
            ...(a === 45 ? [] : A(90 - a,  'Tu as cherché une somme de $90^\\circ$. Dans un parallélogramme, deux angles qui se suivent sont supplémentaires.')), ...A(360 - a, 'Ce résultat dépasse $180^\\circ$ : c\'est trop pour un angle de parallélogramme.')];
        }
        case 'Périmètre d\'un parallélogramme': {
          const a = v(' = #\\\\text'), b = v('et \\$[A-Z]+ = #\\\\text');
          return [...A(a + b, 'Tu as additionné deux côtés seulement. Le périmètre fait le tour complet : combien y a-t-il de côtés ?'), ...A(a * b, 'Tu as multiplié les deux longueurs. Le périmètre est une longueur : on additionne les côtés.'), ...A(2 * a + b, 'Tu as compté trois côtés. Un parallélogramme en a quatre.'), ...A(a + 2 * b, 'Tu as compté trois côtés. Un parallélogramme en a quatre.')];
        }
        case 'Convertir une aire': {
          const U = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], m = st.match(/text\{ ([a-z]+)\}\^2 = .*?text\{ ([a-z]+)\}\^2/), a = v('#\\\\text');
          if (!m) return [];
          const k = U.indexOf(m[2]) - U.indexOf(m[1]), n = Math.abs(k), s = Math.sign(k);
          return [...A(a * Math.pow(10, s * n), n === 2 ? 'As-tu utilisé $10$ par rang, comme pour des longueurs, ou bien oublié un rang ? Pour une aire, le facteur est $100$ à chaque rang.' : 'Tu as converti comme pour des longueurs, avec un facteur $10$ par rang. Un carré de $1$ cm de côté contient $10 \\times 10$ carrés de $1$ mm de côté.'),
            ...A(a * Math.pow(100, -s * n), 'Tu as inversé multiplier et diviser. Avec une unité plus petite, il en faut davantage pour couvrir la même surface.'),
            ...(n > 2 ? A(a * Math.pow(100, s * (n - 1)), 'Il manque un rang. Écris toutes les unités entre celle de départ et celle d\'arrivée.') : []), ...A(a * Math.pow(100, s * (n + 1)), 'Tu as compté un rang de trop. Écris toutes les unités entre celle de départ et celle d\'arrivée.'), ...A(a, 'Le nombre n\'a pas changé, mais l\'unité change. Combien de petites unités faut-il pour remplir la grande ?')];
        }
        case 'Hauteur d\'un parallélogramme connaissant son aire': case 'Base d\'un parallélogramme connaissant son aire': {
          const S = v('aire de \\$#\\\\text'), b = v('[bh] = #\\\\text');
          return [...A(S * b, 'Tu as multiplié les deux nombres. L\'aire est déjà le produit : cherche le facteur qui manque.'), ...A(S - b, 'Tu as soustrait. L\'aire est un produit, pas une somme : quelle opération « défait » une multiplication ?'), ...A(2 * S / b, 'Tu as doublé l\'aire, comme pour un triangle. Pour un parallélogramme, l\'aire est la base multipliée par la hauteur.'), ...A(S / b / 2, 'Tu as divisé une fois de trop par $2$. Pour un parallélogramme, l\'aire est la base multipliée par la hauteur.')];
        }
        case 'Aire d\'un parallélogramme': {
          const b = v('b = #\\\\text'), h = v('h = #\\\\text');
          return [...A(b + h, 'Tu as additionné la base et la hauteur. Une aire se calcule avec une multiplication.'), ...A(b * h / 2, 'Tu as divisé par $2$ : c\'est l\'aire d\'un triangle. Un parallélogramme se transforme en rectangle.'), ...A(2 * (b + h), 'Tu as fait un calcul de périmètre. On demande la surface, pas le tour.')];
        }
        case 'Aire d\'un parallélogramme sur une figure': {
          const a = v('AB = #\\$'), b = v('BC = #\\$'), h = v('DH = #\\$');
          return [...A(a * b, a === h ? 'Tu as utilisé $BC$. Le côté oblique ne sert pas ici : cherche le côté auquel $[DH]$ est perpendiculaire.' : 'Tu as multiplié deux côtés. Le côté oblique ne sert pas : cherche le segment perpendiculaire à la base.'), ...(a === h || a === b || a === 2 * b ? [] : A(b * h, 'Tu as associé la hauteur au mauvais côté. À quel côté $[DH]$ est-elle perpendiculaire ?')), ...A(a * h / 2, 'Tu as divisé par $2$ : c\'est l\'aire d\'un triangle, pas celle d\'un parallélogramme.'), ...(2 * (a + b) === a * h || 4 * (a + b) === a * h || 2 * (a + b) === b * h ? [] : A(2 * (a + b), 'Tu as calculé le périmètre. On demande la surface.'))];
        }
        case 'Aire d\'un parallélogramme : changer d\'unité': {
          const b = v('base de \\$#\\$'), x = v('cette base de \\$#\\$'), u = st.match(/base de \$[^$]*\$ ([a-z]+) et .*?cette base de \$[^$]*\$ ([a-z]+)/), L = ['mm', 'cm', 'dm', 'm', 'dam', 'hm', 'km'], F = u ? Math.pow(10, L.indexOf(u[1]) - L.indexOf(u[2])) : 10;
          return [...A(b * x, 'Tu as multiplié sans convertir. Les deux longueurs ne sont pas dans la même unité.'), ...A(b * x * F * F, 'As-tu converti la longueur comme une aire ? Une longueur se convertit avec un facteur $10$ par rang.'), ...A(b * F + x, 'Tu as bien converti, puis additionné. L\'aire est la base multipliée par la hauteur.'), ...A(b * F * x / 2, 'Tu as divisé par $2$ : c\'est l\'aire d\'un triangle, pas celle d\'un parallélogramme.')];
        }
        case 'Trouver l\'erreur : diagonales d\'un parallélogramme':
          return [{ a: ['1', '2', '3'], m: 'Refais cette ligne avec les données de l\'énoncé, sans regarder les autres. Cherche la première qui ne découle pas d\'une propriété vraie.' }];
        case 'Corriger l\'erreur : diagonales d\'un parallélogramme': {
          const a = v('AC = #\\$'), b = v('BD = #\\$');
          return [...A(b, 'Tu as donné toute la diagonale $[BD]$. Où se trouve $O$ sur cette diagonale ?'), ...A(a === 2 * b ? 0 : a / 2, 'Tu as utilisé $AC$ pour trouver $OB$. Dans un parallélogramme, les deux diagonales peuvent avoir des longueurs différentes.'), ...A(a === 2 * b || 2 * a === b ? 0 : a, 'Tu as donné la longueur $AC$. Sur quelle diagonale se trouve le point $B$ ?'), ...A(2 * b, 'Tu as doublé $BD$. Le segment $[OB]$ est-il plus long ou plus court que la diagonale ?')];
        }
        case 'Nature d\'un parallélogramme':
          return [{ a: /^Un carré/, m: POUR.carré }, { a: /^Un rectangle/, m: POUR.rectangle }, { a: /^Un losange/, m: POUR.losange }, { a: /^Un parallélogramme/, m: 'Une des données n\'est pas vraie dans tous les parallélogrammes. Repère-la : que permet-elle de conclure ?' }];
        case 'Caractérisation des quadrilatères particuliers (5ème)':
          return [{ a: 'Un carré', m: POUR.carré }, { a: 'Un rectangle', m: POUR.rectangle }, { a: 'Un losange', m: POUR.losange }, { a: 'On ne peut pas conclure', m: 'La donnée est-elle vraie dans tous les parallélogrammes ? Sinon, elle permet de conclure quelque chose.' }];
        case 'Défi : Diagonales d\'un rectangle (5ème)': case 'Défi : Diagonales du rectangle': {
          const a = v('mesure \\$#\\\\text'), b = v('OE = #\\\\text');
          return Number.isFinite(b) ? [...A(b, 'Tu as redonné la distance du centre à un sommet. La diagonale va d\'un sommet au sommet opposé.'), ...A(b / 2, 'Tu as divisé par deux. Le segment donné est déjà la moitié d\'une diagonale.')]
            : [...A(a, 'Tu as donné toute la diagonale. Le segment demandé part du centre.'), ...A(2 * a, 'Tu as doublé. Le segment demandé est-il plus long ou plus court que la diagonale ?')];
        }
        case 'Défi : angle et diagonale d\'un losange': {
          const a = v('#(?:\\^\\\\circ|°)');
          return [...A(180 - a, 'C\'est la somme des deux angles à la base du triangle $ABD$. Il reste à la partager.'), ...A(a / 2, 'Tu as pris la moitié de l\'angle donné. L\'angle demandé est au sommet $B$, pas au sommet $A$.'), ...A(a, 'Tu as redonné l\'angle de l\'énoncé. Dans le triangle $ABD$, quels sont les deux côtés égaux ?')];
        }
        case 'Défi : Diagonales d\'un losange (5ème)': {
          const a = v('#(?:\\^\\\\circ|°)');
          return [...A(a, 'Tu as redonné l\'angle de l\'énoncé. Que sait-on des diagonales au point $O$ ?'), ...A(180 - a, 'Il manque une étape. Quel angle les diagonales d\'un losange forment-elles en $O$ ?'), ...A(180 - 2 * a, 'C\'est l\'angle $\\widehat{ABC}$ du losange. La diagonale $[BD]$ le partage : relis les trois lettres de l\'angle demandé.'), ...A(2 * a, 'C\'est l\'angle $\\widehat{DAB}$ du losange. Relis les trois lettres de l\'angle demandé : quel triangle utiliser ?'), ...(Number.isFinite(a) ? A(90, 'C\'est l\'angle des diagonales en $O$. Relis les trois lettres de l\'angle demandé.') : [])];
        }
        case 'Défi : carreler un parallélogramme': {
          const b = v('base \\$#\\$'), h = v('cette base \\$#\\$'), c = v('carrées de \\$#\\$');
          return [...(c === 10 ? A(b * h, 'Ce nombre est aussi l\'aire de la terrasse en m². Combien de dalles faut-il pour couvrir un seul mètre carré ?') : A(b * h * 100 / (c * c), 'Tu as compté $100$ cm² dans $1$ m². Un carré de $1$ m de côté contient $100 \\times 100$ carrés de $1$ cm de côté.')), ...A(b * h * 10000 / c, 'Tu as divisé l\'aire par le côté d\'une dalle. Il faut diviser par l\'aire d\'une dalle.'), ...(c === 10 ? [] : A(b * h, 'C\'est l\'aire de la terrasse en m². Il reste à chercher combien de dalles la recouvrent.')), ...A(b * h * 10000, 'C\'est l\'aire de la terrasse en cm². Il reste à la diviser par l\'aire d\'une dalle.')];
        }
        case 'Défi : du périmètre à l\'aire': {
          const p = v('périmètre \\$#\\$'), a = v('AB = #\\$'), h = v('\\[BC\\]\\$ mesure \\$#\\$');
          return [...A((p - a) * h, 'Tu as enlevé un seul côté au périmètre. Un parallélogramme a quatre côtés, égaux deux à deux.'), ...A(a * h, 'Tu as multiplié $AB$ par la hauteur. Mais cette hauteur est relative au côté $[BC]$.'), ...A((p - 2 * a) * h, 'Tu as trouvé la longueur de deux côtés ensemble. Il en faut un seul pour l\'aire.'), ...A(p / 2 - a, 'C\'est la longueur $BC$. Il reste à calculer l\'aire.')];
        }
        case 'Défi : Losange et parallélogramme de même périmètre (5ème)': {
          const a = v('EF = #\\\\text'), b = v('FG = #\\\\text');
          return [...A(2 * (a + b), 'C\'est le périmètre commun aux deux figures. Combien de côtés égaux le losange a-t-il ?'), ...A(a + b, 'Tu as additionné deux côtés du parallélogramme. Relis la question : on cherche un seul côté du losange.'), ...A((a + b) / 4, 'Tu as partagé la somme de deux côtés en quatre. Il faut partager le périmètre entier.')];
        }
        case 'Propriété des côtés d\'un parallélogramme': {
          const a = v('BC = #\\\\text');
          return A(a, 'Tu as pris le côté voisin. Quel côté fait face à $[CD]$ ?');
        }
        default: return [];
      }
    },

    familles_5G5() {
      return {
        1: [
          () => { // nature lue sur un codage, sans se fier à l'œil
            const cas = pick([['L', 'c4'], ['L', 'c4'], ['R', 'a4'], ['R', 'a4'], ['C', 'c4a4'], ['C', 'c4a4'], ['P', 'c2'], ['P', 'c2'], ['R', 'd4'], ['L', 'd2p'], ['C', 'd4p'], ['P', 'd2']]), [n, k] = cas, d = pick([-24, -15, 12, 20, 33]);
            const carre = [[-50, 50], [50, 50], [50, -50], [-50, -50]], rec = [[-72, 42], [72, 42], [72, -42], [-72, -42]], los = [[-66, 0], [0, 46], [66, 0], [0, -46]], par = [[-78, 42], [38, 42], [78, -42], [-38, -42]];
            // le dessin ressemble parfois à un cas plus particulier que ce que dit le codage
            const forme = k === 'c4' ? pick([los, carre]) : k === 'a4' ? pick([rec, carre]) : k === 'c2' ? pick([par, rec]) : k === 'd4' ? rec : k === 'd2p' ? los : k === 'd2' ? par : carre;
            const P = tourne(forme, d), O = [0, 0], cotesDits = { 4: 'Les quatre côtés portent le même codage.', 2: 'Deux côtés opposés portent un trait, les deux autres côtés opposés portent deux traits.' };
            let s = polygone(P, FOND); const dit = ['Un quadrilatère codé.'];
            const nc = (k.match(/c(\d)/) || [])[1], nd = (k.match(/d(\d)/) || [])[1];
            if (nc) { s += P.map((p, i) => code(p, P[(i + 1) % 4], nc === '4' ? 2 : 1 + (i % 2))).join(''); dit.push(cotesDits[nc]); }
            if (/a4/.test(k)) { s += P.map((p, i) => droit(p, P[(i + 1) % 4], P[(i + 3) % 4])).join(''); dit.push('Les quatre angles sont codés droits.'); }
            if (nd) { s += trait(P[0], P[2], { w: 1.6 }) + trait(P[1], P[3], { w: 1.6 }) + P.map((p, i) => code(p, O, nd === '4' ? 2 : 1 + (i % 2))).join(''); dit.push(nd === '4' ? 'Les diagonales sont tracées : leurs quatre moitiés portent le même codage.' : 'Les diagonales sont tracées : chacune est coupée en son milieu, avec un codage différent pour chaque diagonale.'); }
            if (/p/.test(k)) { s += droit(O, P[1], P[2]); dit.push('Un angle droit est codé au point où les diagonales se coupent.'); }
            const NOM = { L: 'Un losange', R: 'Un rectangle', C: 'Un carré', P: 'Un parallélogramme, sans plus' };
            const pourquoi = { c4: 'Quatre côtés de même longueur : c\'est un losange. Aucun angle droit n\'est codé, on ne peut pas dire plus.', a4: 'Quatre angles droits : c\'est un rectangle. Rien ne dit que ses côtés sont tous égaux.', c4a4: 'Quatre angles droits et quatre côtés de même longueur : c\'est un carré.', c2: 'Les côtés opposés ont la même longueur : c\'est un parallélogramme. Aucun angle droit n\'est codé, et les côtés consécutifs portent des codages différents.', d4: 'Les diagonales ont le même milieu : c\'est un parallélogramme. Elles ont aussi la même longueur : c\'est un rectangle.', d2p: 'Les diagonales ont le même milieu : c\'est un parallélogramme. Elles sont perpendiculaires : c\'est un losange.', d4p: 'Les diagonales ont le même milieu, la même longueur, et sont perpendiculaires : c\'est un carré.', d2: 'Les diagonales ont le même milieu : c\'est un parallélogramme. Rien ne dit qu\'elles ont la même longueur ni qu\'elles sont perpendiculaires.' };
            const M = { L: POUR.losange, R: POUR.rectangle, C: 'Un carré demande à la fois des angles droits et des côtés tous égaux. Le codage prouve-t-il les deux ? Ne te fie pas à l\'allure du dessin.', P: 'Le codage donne plus que des côtés opposés égaux ou des diagonales de même milieu. Relève tout ce qui est marqué.' };
            return qcm({
              title: 'Reconnaître un quadrilatère à son codage', skill: 'Exploiter le codage d\'une figure',
              statement: fig(dit.join(' '), s) + '\nLa figure n\'est pas en vraie grandeur. D\'après **le codage seul**, quelle est la nature la plus précise dont on est sûr ?',
              bon: NOM[n], faux: ['C', 'R', 'L', 'P'].filter((x) => x !== n).map((x) => [NOM[x], M[x]]),
              hint1: 'Oublie l\'allure du dessin. Fais la liste de ce que disent les petits traits et les angles marqués.',
              hint2: nd ? 'Regarde les diagonales : même milieu ? même longueur ? angle droit ?' : 'Regarde les côtés qui se suivent : portent-ils le même codage ? Y a-t-il des angles droits marqués ?',
              solution: pourquoi[k]
            });
          },
          () => { // le quatrième sommet d'un parallélogramme
            const W = 9, H = 6, u = 28;
            const t = cherche(() => {
              const a = [rnd(0, W), rnd(0, H)], b = [rnd(0, W), rnd(0, H)], c = [rnd(0, W), rnd(0, H)], f = (x, y, z) => [x[0] + y[0] - z[0], x[1] + y[1] - z[1]], D = f(a, c, b), K = [f(a, b, c), f(b, c, a)];
              return { a, b, c, D, K: [...K, [D[0] + pick([-1, 1]), D[1]], [D[0], D[1] + pick([-1, 1])], [b[0], a[1]], [a[0], c[1]]] };
            }, ({ a, b, c, D }) => { const d = (x, y) => Math.hypot(x[0] - y[0], x[1] - y[1]), aire = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])); return D[0] >= 0 && D[0] <= W && D[1] >= 0 && D[1] <= H && aire >= 6 && aire <= 20 && Math.min(d(a, D), d(c, D)) > 1.5 && d(a, b) > 2 && d(b, c) > 2 && d(a, c) > 2 && d(b, D) > 2 && (b[1] !== a[1] || b[0] !== c[0]) && (b[0] !== a[0] || b[1] !== c[1]); });
            const { a, b, c, D } = t, cle = (p) => p.join(), pris = [a, b, c, D].map(cle), autres = [];
            const loin = (p) => [[a, b], [b, c]].every(([x, y]) => { const n = (y[0] - x[0]) ** 2 + (y[1] - x[1]) ** 2, k = Math.max(0, Math.min(1, ((p[0] - x[0]) * (y[0] - x[0]) + (p[1] - x[1]) * (y[1] - x[1])) / n)); return Math.hypot(p[0] - x[0] - k * (y[0] - x[0]), p[1] - x[1] - k * (y[1] - x[1])) > 0.6; });
            for (const p of t.K) if (p[0] >= 0 && p[0] <= W && p[1] >= 0 && p[1] <= H && !pris.includes(cle(p)) && loin(p)) { pris.push(cle(p)); autres.push(p); }
            while (autres.length < 4) { const p = [rnd(0, W), rnd(0, H)]; if (!pris.includes(cle(p)) && loin(p)) { pris.push(cle(p)); autres.push(p); } }
            const Q = melange([D, ...autres.slice(0, 4)]), rang = (p) => 1 + Q.findIndex((x) => cle(x) === cle(p)), px = ([x, y]) => [x * u, (H - y) * u], [E, F, K, I] = pick(NOMS);
            const fond = [...Array(W + 1).keys()].map((x) => L(x * u, 0, x * u, H * u, { c: C.gris, w: 0.6 })).join('') + [...Array(H + 1).keys()].map((y) => L(0, y * u, W * u, y * u, { c: C.gris, w: 0.6 })).join('');
            const base = trait(px(a), px(b), { c: C.bleu, w: 2.4 }) + trait(px(b), px(c), { c: C.orange, w: 2.4 }), O = milieu(px(a), px(b), px(c), px(D)), trois = [[a, E], [b, F], [c, K]].map(([p, s]) => point(px(p)) + nom(px(p), s, O)).join('');
            const place = (p) => `${p[0]} vers la droite et ${p[1]} vers le haut`, move = ([x, y]) => [x ? `$${Math.abs(x)}$ ${Math.abs(x) > 1 ? 'carreaux' : 'carreau'} vers la ${x > 0 ? 'droite' : 'gauche'}` : '', y ? `$${Math.abs(y)}$ ${x ? '' : Math.abs(y) > 1 ? 'carreaux ' : 'carreau '}vers le ${y > 0 ? 'haut' : 'bas'}` : ''].filter(Boolean).join(' et '), w = [c[0] - b[0], c[1] - b[1]];
            const dit = `Quadrillage. Repérage à partir du coin en bas à gauche, en carreaux. ${E} : ${place(a)}. ${F} : ${place(b)}. ${K} : ${place(c)}. Points numérotés : ${Q.map((p, i) => `n° ${i + 1} : ${place(p)}`).join(' ; ')}. Les segments [${E}${F}] et [${F}${K}] sont tracés.`;
            const mal = (p, m) => (rang(p) > 0 && cle(p) !== cle(D) ? [{ a: String(rang(p)), m }] : []);
            return exo({
              title: 'Le quatrième sommet d\'un parallélogramme', skill: 'Compléter un parallélogramme sur un quadrillage',
              statement: fig(dit, fond + base + trois + Q.map((p, i) => cercle(px(p)[0], px(p)[1], 10, { fond: C.fond, f: 1, c: C.violet, w: 2 }) + T(px(p)[0], px(p)[1] + 5, i + 1, { t: 13, g: 700, c: C.violet })).join('')) + `\nQuel point numéroté faut-il choisir comme sommet $${I}$ pour que $${E}${F}${K}${I}$ soit un parallélogramme ?\n\n*Écrire seulement son numéro.*`,
              answer: String(rang(D)),
              hint1: `Dans $${E}${F}${K}${I}$, quel côté fait face à $[${F}${K}]$ ?`,
              hint2: `Compte les carreaux pour aller de $${F}$ à $${K}$, puis refais le même déplacement à partir de $${E}$.`,
              solution: `Pour aller de $${F}$ à $${K}$, on se déplace de ${move(w)}. Le côté $[${E}${I}]$ est parallèle à $[${F}${K}]$ et de même longueur : on refait ce déplacement à partir de $${E}$.` + fig(`Le parallélogramme ${E}${F}${K}${I} tracé sur le quadrillage.`, fond + polygone([a, b, c, D].map(px), FOND) + trois + point(px(D), C.violet) + nom(px(D), I, O, { c: C.violet })) + `C'est le point n° $${rang(D)}$.`,
              fautes: [...mal(t.K[0], `Avec ce point, $[${E}${F}]$ serait une diagonale. Fais le tour dans l'ordre : $${E}$, $${F}$, $${K}$, $${I}$.`), ...mal(t.K[1], `Avec ce point, $[${F}${K}]$ serait une diagonale. Fais le tour dans l'ordre : $${E}$, $${F}$, $${K}$, $${I}$.`),
                { a: Q.filter((p) => ![D, t.K[0], t.K[1]].some((x) => cle(x) === cle(p))).map((p) => String(rang(p))), m: `Avec ce point, les côtés opposés ne sont pas parallèles. Compare le trajet de $${F}$ à $${K}$ et le trajet de $${E}$ à ton point.` }]
            });
          },
          () => { // vocabulaire et ordre des lettres
            const t = pick(['LUNE', 'PARC', 'CUBE', 'VENT', 'TIGE', 'GRUE', 'PLAN', 'LYRE', 'MARS', 'CHAT', 'FILM']), i = rnd(0, 3), a = t[i], b = t[(i + 1) % 4], c = t[(i + 2) % 4], d = t[(i + 3) % 4], v = pick([0, 0, 1, 2, 3]), s = (x, y) => `$[${x}${y}]$`;
            const intro = `$${t}$ est un parallélogramme${v === 3 ? ' de centre $O$' : ''}. `, voisin = 'Ce côté touche celui de l\'énoncé : les deux se suivent. Cherche celui qui lui fait face.', diag = 'C\'est une diagonale : ses extrémités ne se suivent pas dans le nom du quadrilatère.', cot = 'Ces deux lettres se suivent quand on fait le tour : ce segment est un côté.';
            const X = [
              { q: `Quel segment a forcément la même longueur que ${s(a, b)} ?`, bon: s(c, d), faux: [[s(b, c), voisin], [s(a, d), voisin], [s(a, c), diag]], r: `$[${a}${b}]$ et $[${c}${d}]$ sont des côtés opposés : ils ont la même longueur.` },
              { q: 'Quel segment est une diagonale ?', bon: s(a, c), faux: [[s(a, b), cot], [s(b, c), cot], [s(c, d), cot]], r: `En faisant le tour, $${a}$ et $${c}$ ne se suivent pas : $[${a}${c}]$ est une diagonale.` },
              { q: `Quel angle a forcément la même mesure que l'angle de sommet $${a}$ ?`, bon: `Celui de sommet $${c}$`, faux: [[`Celui de sommet $${b}$`, 'Ces deux sommets se suivent : leurs angles ont pour somme $180^\\circ$. Cherche le sommet d\'en face.'], [`Celui de sommet $${d}$`, 'Ces deux sommets se suivent : leurs angles ont pour somme $180^\\circ$. Cherche le sommet d\'en face.'], ['Aucun des trois autres', 'Un parallélogramme a un centre de symétrie : un demi-tour envoie chaque angle sur un autre.']], r: `$${a}$ et $${c}$ sont deux sommets opposés : leurs angles ont la même mesure.` },
              { q: `$O$ est le milieu de ${s(a, c)}. De quel autre segment $O$ est-il le milieu ?`, bon: s(b, d), faux: [[s(a, b), cot], [s(b, c), cot], [s(c, d), cot]], r: `Les diagonales $[${a}${c}]$ et $[${b}${d}]$ se coupent en leur milieu $O$.` }
            ][v];
            return qcm({
              title: 'Côtés, angles et diagonales sans figure', skill: 'Nommer les éléments d\'un parallélogramme',
              statement: intro + '\n' + X.q, bon: X.bon, faux: X.faux,
              hint1: 'Dessine un parallélogramme à main levée. Place les quatre lettres dans l\'ordre, en faisant le tour.', hint2: v === 1 || v === 3 ? 'Une diagonale joint deux sommets qui ne se suivent pas.' : 'Sur ton dessin, cherche ce qui est juste en face.',
              solution: X.r + modele(t, `Le parallélogramme ${t}, avec ses sommets dans l'ordre.`, (P) => trait(P[0], P[2], { w: 1.4 }) + trait(P[1], P[3], { w: 1.4 }))
            });
          }
        ],
        2: [
          () => { // aire sur un quadrillage : lire soi-même la base et la hauteur
            const [b, h, e, s] = cherche(() => [rnd(2, 6), rnd(2, 5), rnd(1, 4), pick([-1, 1])], ([x, y, z]) => x + z <= 9 && x !== y && new Set([x * y, (x + z) * y, x * y / 2, (x + 1) * (y + 1), x + y, 2 * (x + y)]).size === 6), v = Math.random() < 0.45, u = 27;
            const P0 = s > 0 ? [[0, 0], [b, 0], [b + e, h], [e, h]] : [[e, 0], [b + e, 0], [b, h], [0, h]], P = P0.map(([x, y]) => (v ? [y + 1, x + 1] : [x + 1, y + 1])), W = Math.max(...P.map((p) => p[0])) + 1, H = Math.max(...P.map((p) => p[1])) + 1, px = ([x, y]) => [x * u, (H - y) * u];
            const quad = [...Array(W + 1).keys()].map((x) => L(x * u, 0, x * u, H * u, { c: C.gris, w: 0.7 })).join('') + [...Array(H + 1).keys()].map((y) => L(0, y * u, W * u, y * u, { c: C.gris, w: 0.7 })).join('');
            const dit = `Parallélogramme colorié sur un quadrillage. Ses sommets, en carreaux à partir du coin en bas à gauche : ${P.map((p) => `(${p[0]} ; ${p[1]})`).join(', ')}.`;
            const pied = px(v ? [P[0][0], P[3][1]] : [P[3][0], P[0][1]]), D = px(P[3]);
            return exo({
              title: 'Aire d\'un parallélogramme sur un quadrillage', skill: 'Repérer une base et la hauteur correspondante',
              statement: fig(dit, polygone(P.map(px), { fond: C.bleu, f: 0.3, w: 0 }) + quad + polygone(P.map(px), { c: C.bleu, w: 2.4 })) + '\nChaque carreau a une aire de $1$ cm². Quelle est l\'aire du parallélogramme, en cm² ?',
              answer: String(b * h), hint1: `Quels côtés suivent les lignes du quadrillage ? Prends l'un d'eux comme base.`, hint2: 'La hauteur se compte en carreaux, perpendiculairement à la base, jusqu\'au côté opposé. Le côté oblique ne sert pas.',
              solution: `La base suit une ligne ${v ? 'verticale' : 'horizontale'} du quadrillage : elle mesure $${b}$ cm. La hauteur, perpendiculaire à cette base, mesure $${h}$ cm.` + fig('Le même parallélogramme, avec sa hauteur en pointillés rouges.', polygone(P.map(px), { fond: C.bleu, f: 0.3, w: 0 }) + quad + polygone(P.map(px), { c: C.bleu, w: 2.4 }) + trait(D, pied, { c: C.rouge, w: 2.4, d: '5 4' })) + `L'aire est donc $${b} \\times ${h} = ${b * h}$ cm².`,
              fautes: [{ a: (b + e) * h, m: 'C\'est l\'aire du rectangle qui entoure le parallélogramme. Les deux coins vides sont en trop.' }, { a: b * h / 2, m: 'Tu as divisé par $2$, comme pour un triangle. Un parallélogramme se découpe et se recolle en un rectangle.' }, { a: (b + 1) * (h + 1), m: 'As-tu compté les lignes au lieu des carreaux ? Une longueur se compte en intervalles.' }, { a: b + h, m: 'Tu as additionné la base et la hauteur. L\'aire compte des carreaux : on multiplie.' }, { a: 2 * (b + h), m: 'As-tu fait un calcul de périmètre ? On demande la surface.' }]
            });
          },
          () => { // propriété ou réciproque ?
            const i = rnd(0, 4), S = SENS[i], direct = Math.random() < 0.5, t = pick(NOMS), l = t.split(''), f = S.fait(l), autres = tire(SENS.filter((_, k) => k !== i && !(i === 2 && k === 4) && !(i === 4 && k === 2)), 2);
            const sait = direct ? `$${t}$ ${S.nature}` : S.para ? `$${t}$ est un parallélogramme, et ${f[1]}` : `$${t}$ est un quadrilatère non croisé, et ${f[1]}`, veut = direct ? f[0] : `$${t}$ ${S.but}`;
            const bon = direct ? S.p : S.q, envers = direct ? S.q : S.p;
            return qcm({
              title: 'Choisir la phrase qui sert à prouver', skill: 'Distinguer une propriété et sa réciproque',
              statement: `**On sait que** ${sait}.\n**On veut prouver que** ${veut}.\nQuelle propriété faut-il citer ?`,
              bon, faux: [[envers, 'Cette phrase est vraie, mais dans l\'autre sens : elle commence par ce que tu veux prouver. Le « si » doit être ce que l\'on sait déjà.'], ...autres.map((x) => [direct ? x.p : x.q, 'Cette phrase est vraie, mais elle ne relie pas ce que l\'on sait à ce que l\'on veut prouver. Compare-la mot à mot à l\'énoncé.'])],
              hint1: 'Une phrase « Si…, alors… » part de ce que l\'on sait et arrive à ce que l\'on veut prouver.', hint2: `Ici, le « si » doit parler ${direct ? 'de la nature du quadrilatère' : 'des longueurs ou des droites données'}, et le « alors » ${direct ? 'des longueurs ou des droites' : 'de la nature du quadrilatère'}.`,
              solution: `On sait que ${sait}. C'est le « si ». On veut prouver que ${veut}. C'est le « alors ». On cite donc : « ${bon} »`
            });
          },
          () => { // inclusions et propriétés des diagonales
            const g = cherche(() => tire(PHRASES, 4).map((p) => { const k = rnd(0, 1); return { t: p[k][0], v: !k, p: p[k][1].charAt(0).toUpperCase() + p[k][1].slice(1) }; }), (l) => { const n = l.filter((x) => x.v).length; return n >= 1 && n <= 3; });
            return multi({
              titre: 'Toujours vrai pour ces quadrilatères ?', competence: 'Comparer rectangle, losange et carré', sujet: 'On compare des quadrilatères.',
              propositions: g, indice: 'Pour chaque phrase, cherche un quadrilatère qui la contredit. S\'il en existe un seul, la phrase est fausse.', indice2: 'Un carré a toutes les propriétés du rectangle et toutes celles du losange. L\'inverse n\'est pas vrai.'
            });
          }
        ],
        3: [
          () => { // du programme de construction à la nature
            const type = pick(['cercle', 'cercle', 'triangle', 'triangle', 'cercle', 'triangle', 'compas']), t = pick(NOMS.filter((x) => !/O/.test(x))), [a, b, c, d] = t; let l, k, pts, pourquoi;
            if (type === 'cercle') {
              const r1 = rnd(3, 6), egal = Math.random() < 0.5, r2 = egal ? r1 : rnd(2, 6, [r1]), perp = Math.random() < 0.5, an = perp ? 90 : pick([40, 50, 60, 70]);
              l = [egal ? `Tracer un cercle de centre $O$ et de rayon $${r1}$ cm.` : `Tracer deux cercles de centre $O$ : l'un de rayon $${r1}$ cm, l'autre de rayon $${r2}$ cm.`, egal ? `Tracer un diamètre $[${a}${c}]$ de ce cercle.` : `Tracer un diamètre $[${a}${c}]$ du premier cercle.`, `Tracer un diamètre $[${b}${d}]$ ${egal ? 'du même cercle' : 'du second cercle'}, avec $\\widehat{${a}O${b}} = ${an}^\\circ$.`];
              k = egal ? (perp ? 'C' : 'R') : (perp ? 'L' : 'P');
              pts = [[-r1, 0], [-r2 * Math.cos(an * RAD), r2 * Math.sin(an * RAD)], [r1, 0], [r2 * Math.cos(an * RAD), -r2 * Math.sin(an * RAD)]];
              pourquoi = `$O$ est le milieu des deux diamètres $[${a}${c}]$ et $[${b}${d}]$ : les diagonales ont le même milieu, c'est un parallélogramme. ` + (egal ? 'Ce sont deux diamètres du même cercle : elles ont la même longueur. ' : 'Elles n\'ont pas la même longueur : ce n\'est pas un rectangle. ') + (perp ? 'Elles sont perpendiculaires.' : 'Elles ne sont pas perpendiculaires : ce n\'est pas un losange.');
            } else if (type === 'triangle') {
              const x = rnd(4, 7), egal = Math.random() < 0.5, y = egal ? x : rnd(3, 6, [x]), dr = Math.random() < 0.5, an = dr ? 90 : pick([50, 60, 70, 110, 120]);
              l = [`Tracer un triangle $${a}${b}${d}$ avec $${a}${b} = ${x}$ cm, $${a}${d} = ${y}$ cm et $\\widehat{${d}${a}${b}} = ${an}^\\circ$.`, `Placer le milieu $O$ de $[${b}${d}]$.`, `Construire le point $${c}$, symétrique de $${a}$ par rapport à $O$.`];
              k = dr ? (egal ? 'C' : 'R') : (egal ? 'L' : 'P');
              pts = [[0, 0], [x, 0], [x + y * Math.cos(an * RAD), y * Math.sin(an * RAD)], [y * Math.cos(an * RAD), y * Math.sin(an * RAD)]];
              pourquoi = `$O$ est le milieu de $[${b}${d}]$, et aussi celui de $[${a}${c}]$ : les diagonales ont le même milieu, c'est un parallélogramme. ` + (dr ? `Il a un angle droit en $${a}$ : c'est un rectangle. ` : `L'angle en $${a}$ n'est pas droit : ce n'est pas un rectangle. `) + (egal ? `Ses côtés consécutifs $[${a}${b}]$ et $[${a}${d}]$ sont égaux.` : `Ses côtés consécutifs $[${a}${b}]$ et $[${a}${d}]$ ne sont pas égaux : ce n'est pas un losange.`);
            } else {
              const D = 2 * rnd(3, 5), R = cherche(() => rnd(4, 8), (z) => z > D / 2 && Math.abs(z / (D / 2) - Math.SQRT2) > 0.1), y = Math.sqrt(R * R - D * D / 4);
              l = [`Tracer un segment $[${a}${c}]$ de $${D}$ cm.`, `Tracer le cercle de centre $${a}$ et de rayon $${R}$ cm, puis le cercle de centre $${c}$ et de rayon $${R}$ cm.`, `Ces cercles se coupent en deux points : les nommer $${b}$ et $${d}$.`, `Mesurer $[${b}${d}]$ : cette longueur n'est pas égale à $${a}${c}$.`];
              k = 'L'; pts = [[-D / 2, 0], [0, y], [D / 2, 0], [0, -y]];
              pourquoi = `Les points $${b}$ et $${d}$ sont à $${R}$ cm de $${a}$ et à $${R}$ cm de $${c}$ : les quatre côtés mesurent $${R}$ cm, c'est un losange. Ses diagonales n'ont pas la même longueur : ce n'est pas un rectangle.`;
            }
            l.push(`Tracer le quadrilatère $${t}$.`);
            const NOM = { C: 'Un carré', R: 'Un rectangle, mais pas un carré', L: 'Un losange, mais pas un carré', P: 'Un parallélogramme, ni rectangle ni losange' }, M = { C: POUR.carré, R: POUR.rectangle, L: POUR.losange, P: 'Le programme donne une information de plus que « parallélogramme ». Relis les longueurs et les angles.' };
            const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), u = Math.min(200 / (Math.max(...xs) - Math.min(...xs)), 130 / (Math.max(...ys) - Math.min(...ys))), P = pts.map(([x, y]) => [x * u, -y * u]);
            return qcm({
              title: 'Quel quadrilatère le programme construit-il ?', skill: 'Trouver la nature d\'un quadrilatère construit',
              statement: 'On suit ce programme de construction :\n\n' + l.map((x, i) => `${i + 1}. ${x}`).join('\n') + '\n\nQuelle est la nature la plus précise du quadrilatère obtenu ?',
              bon: NOM[k], faux: ['C', 'R', 'L', 'P'].filter((x) => x !== k).map((x) => [NOM[x], M[x]]),
              hint1: 'Fais la construction à main levée, puis code ce qui est égal.', hint2: type === 'compas' ? 'À quelle distance des deux centres se trouve chaque point d\'intersection ?' : 'Que représente le point $O$ pour les deux diagonales ? Cherche ensuite une information de plus.',
              solution: pourquoi + fig(`Le quadrilatère ${t} obtenu, avec ses diagonales.`, polygone(P, FOND) + trait(P[0], P[2], { w: 1.4, c: C.gris }) + trait(P[1], P[3], { w: 1.4, c: C.gris }) + noms(P, t)) + `Conclusion : ${NOM[k].charAt(0).toLowerCase() + NOM[k].slice(1)}.`
            });
          },
          () => { // figure composée : logo
            const v = pick(['chevron', 'bande', 'zed']), p = prenom(); let dit, s, q, rep, h2, sol, fautes, intro;
            const tr = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]]), [d, H, ob] = tr;
            if (v === 'chevron') {
              const e = cherche(() => rnd(3, 9), (x) => x !== ob && x !== H && x !== d && x * H !== x * ob), u = Math.min(200 / (e + d), 78 / H), X = (x, y) => [x * u, y * u], hB = [X(0, 0), X(e, 0), X(e + d, H), X(d, H)], bB = [X(d, H), X(e + d, H), X(e, 2 * H), X(0, 2 * H)];
              intro = `Le logo dessiné par ${p.nom} est formé de deux parallélogrammes identiques, placés en miroir.`;
              dit = `Logo en forme de flèche, formé de deux parallélogrammes superposés, symétriques l'un de l'autre. Base horizontale : ${e} cm. Côté oblique : ${ob} cm. Hauteur d'un parallélogramme : ${H} cm.`;
              s = polygone(hB, { fond: C.bleu, f: 0.25 }) + polygone(bB, { fond: C.orange, f: 0.25 }) + cote(hB[0], hB[1], `${e} cm`, [0, 999]) + cote(hB[1], hB[2], `${ob} cm`, hB[3]) + L(-14, 0, -14, H * u, { c: C.rouge, w: 1.8 }) + L(-19, 0, -9, 0, { c: C.rouge, w: 1.8 }) + L(-19, H * u, -9, H * u, { c: C.rouge, w: 1.8 }) + L(-9, H * u, d * u, H * u, { c: C.rouge, w: 1.4, d: '4 4' }) + T(-24, H * u / 2 + 5, `${H} cm`, { a: 'end', c: C.rouge });
              q = 'Quelle est l\'aire de ce logo, en cm² ?'; rep = 2 * e * H; h2 = `Un parallélogramme a pour base $${e}$ cm et pour hauteur $${H}$ cm. Combien y en a-t-il ?`;
              sol = `Le logo se découpe en deux parallélogrammes de base $${e}$ cm et de hauteur $${H}$ cm. Le côté oblique ne sert pas.\nUn parallélogramme : $${e} \\times ${H} = ${e * H}$ cm².\nLe logo : $2 \\times ${e * H} = ${rep}$ cm².`;
              fautes = [{ a: e * H, m: 'C\'est l\'aire d\'un seul des deux parallélogrammes. Le logo en contient deux.' }, { a: 2 * e * ob, m: 'Tu as pris le côté oblique pour la hauteur. La hauteur est perpendiculaire à la base.' }, { a: e * ob, m: 'Tu as pris le côté oblique pour la hauteur, et un seul des deux parallélogrammes.' }];
            } else if (v === 'bande') {
              const [e, Lg] = cherche(() => [rnd(2, 5), rnd(10, 18)], ([x, y]) => y >= d + x + 3 && y > H && x !== H && x !== d && x !== ob), x0 = Math.floor((Lg - d - e) / 2) || 1, u = Math.min(250 / Lg, 130 / H), X = (x, y) => [x * u, y * u], B = [X(x0, H), X(x0 + e, H), X(x0 + d + e, 0), X(x0 + d, 0)];
              intro = `Sur une plaque rectangulaire bleue, ${p.nom} peint une bande orange, limitée par deux droites parallèles.`;
              dit = `Rectangle de ${Lg} cm sur ${H} cm, traversé en biais par une bande orange en forme de parallélogramme. Sur le bord du bas, la bande occupe ${e} cm. Le côté oblique de la bande mesure ${ob} cm.`;
              s = polygone([X(0, 0), X(Lg, 0), X(Lg, H), X(0, H)], { fond: C.bleu, f: 0.2 }) + polygone(B, { fond: C.orange, f: 0.45, c: C.orange }) + cote(X(0, 0), X(Lg, 0), `${Lg} cm`, X(0, H)) + cote(X(Lg, 0), X(Lg, H), `${H} cm`, X(0, 0)) + cote(B[0], B[1], `${e} cm`, B[3], { c: C.orange }) + (() => { const m = milieu(B[0], B[3]); return T(m[0] - 8, m[1] - 2, `${ob} cm`, { a: 'end', h: 1, t: 13 }); })();
              const reste = Math.random() < 0.5; rep = reste ? (Lg - e) * H : e * H; q = reste ? 'Quelle est l\'aire de la partie restée bleue, en cm² ?' : 'Quelle est l\'aire de la bande orange, en cm² ?';
              h2 = `La base de la bande mesure $${e}$ cm. Sa hauteur est la largeur du rectangle.`;
              sol = `La bande est un parallélogramme de base $${e}$ cm. Sa hauteur, perpendiculaire à cette base, est la largeur du rectangle : $${H}$ cm.\nBande : $${e} \\times ${H} = ${e * H}$ cm².` + (reste ? `\nRectangle : $${Lg} \\times ${H} = ${Lg * H}$ cm².\nPartie bleue : $${Lg * H} - ${e * H} = ${rep}$ cm².` : '');
              fautes = reste ? [{ a: e * H, m: 'C\'est l\'aire de la bande orange. On demande ce qui reste bleu.' }, { a: Lg * H, m: 'C\'est l\'aire de tout le rectangle. La bande orange est à enlever.' }, { a: Lg * H - e * ob, m: 'Pour la bande, tu as pris le côté oblique comme hauteur. La hauteur est perpendiculaire à la base.' }] : [{ a: e * ob, m: 'Tu as multiplié deux côtés de la bande. Le côté oblique n\'est pas la hauteur.' }, { a: Lg * H, m: 'C\'est l\'aire de tout le rectangle. On demande seulement la bande.' }, { a: (Lg - e) * H, m: 'C\'est l\'aire de la partie bleue. On demande la bande orange.' }];
            } else {
              const [e, m, tt, Lg] = cherche(() => [rnd(2, 4), rnd(4, 7), rnd(1, 3), rnd(6, 11)], ([x, y, z, t]) => t >= x + 4 && t * z !== x * y && 2 * t * z !== x * y), u = Math.min(20, 170 / (m + 2 * tt)), X = (x, y) => [x * u, y * u], bas = m + 2 * tt, B = [X(0, m + tt), X(e, m + tt), X(Lg, tt), X(Lg - e, tt)];
              intro = `La lettre Z dessinée par ${p.nom} est formée de deux rectangles identiques et d'un parallélogramme.`;
              dit = `Lettre Z. En haut et en bas, deux rectangles identiques de ${Lg} cm sur ${tt} cm. Entre les deux, un parallélogramme : ses côtés horizontaux mesurent ${e} cm, et les deux rectangles sont distants de ${m} cm.`;
              s = polygone([X(0, 0), X(Lg, 0), X(Lg, tt), X(0, tt)], { fond: C.bleu, f: 0.25 }) + polygone([X(0, bas - tt), X(Lg, bas - tt), X(Lg, bas), X(0, bas)], { fond: C.bleu, f: 0.25 }) + polygone(B, { fond: C.orange, f: 0.35 })
                + cote(X(0, 0), X(Lg, 0), `${Lg} cm`, X(0, bas)) + T(-8, tt * u / 2 + 5, `${tt} cm`, { a: 'end' }) + (() => { const x = Lg * u + 12, g = { c: C.rouge, w: 1.8 }; return L(x, tt * u, x, (m + tt) * u, g) + L(x - 5, tt * u, x + 5, tt * u, g) + L(x - 5, (m + tt) * u, x + 5, (m + tt) * u, g) + T(x + 8, (tt + m / 2) * u + 5, `${m} cm`, { a: 'start', c: C.rouge }); })() + trait(B[0], B[1], { c: C.orange, w: 4 }) + T(e * u / 2, (m + tt) * u + 15, `${e} cm`, { t: 13, c: C.orange });
              q = 'Quelle est l\'aire de cette lettre, en cm² ?'; rep = 2 * Lg * tt + e * m; h2 = `Chaque rectangle mesure $${Lg}$ cm sur $${tt}$ cm. Le parallélogramme a pour base $${e}$ cm. Où lit-on sa hauteur ?`;
              sol = `Deux rectangles : $2 \\times ${Lg} \\times ${tt} = ${2 * Lg * tt}$ cm².\nLe parallélogramme a pour base $${e}$ cm et pour hauteur la distance entre les rectangles, $${m}$ cm : $${e} \\times ${m} = ${e * m}$ cm².\nEn tout : $${2 * Lg * tt} + ${e * m} = ${rep}$ cm².`;
              fautes = [{ a: Lg * tt + e * m, m: 'As-tu compté les deux rectangles ? Il y en a un en haut et un en bas.' }, { a: 2 * Lg * tt, m: 'Tu as calculé l\'aire des deux rectangles. Il manque la partie oblique.' }, { a: e * m, m: 'C\'est l\'aire de la partie oblique. Il manque les deux rectangles.' }, { a: 2 * Lg * tt + e * m / 2, m: 'Tu as compté la partie oblique comme un triangle. C\'est un parallélogramme.' }, { a: Lg * (m + 2 * tt), m: 'C\'est l\'aire du rectangle qui entoure la lettre. Les deux coins vides sont en trop.' }];
            }
            return exo({ title: 'Aire d\'un logo', skill: 'Calculer l\'aire d\'une figure composée', statement: intro + fig(dit, s) + q, answer: String(rep), hint1: 'Repère le parallélogramme. Quel segment est perpendiculaire à sa base ?', hint2: h2, solution: sol, fautes });
          },
          () => { // démonstration à reconstituer
            const v = rnd(0, 3), t = pick(NOMS), [a, b, c, d] = t, dem = (sujet, etapes, retenir) => ordre({ titre: 'Démonstration sur un quadrilatère à remettre dans l\'ordre', competence: 'Organiser une démonstration', redaction: true, sujet, etapes, retenir, indice: 'Commence par ce qui est donné dans l\'énoncé. Chaque phrase utilise un résultat écrit juste avant.' });
            if (v === 0) {
              const [x, y] = 'XY', S = `${x}${b}${y}${d}`;
              return dem(`$${t}$ est un parallélogramme de centre $O$. Le point $${x}$ est le milieu de $[O${a}]$ et le point $${y}$ est le milieu de $[O${c}]$. On veut prouver que $${S}$ est un parallélogramme.`,
                [`$${t}$ est un parallélogramme : ses diagonales $[${a}${c}]$ et $[${b}${d}]$ se coupent en leur milieu $O$.`, `On a donc $O${a} = O${c}$. Les moitiés de ces deux longueurs sont égales : $O${x} = O${y}$.`, `De plus, $${x}$, $O$ et $${y}$ sont alignés : $O$ est alors le milieu de $[${x}${y}]$.`, `Ainsi, $[${x}${y}]$ et $[${b}${d}]$, les diagonales de $${S}$, ont le même milieu : c'est un parallélogramme.`],
                'On utilise la propriété du premier parallélogramme, puis la façon de reconnaître le second.');
            }
            if (v === 1) {
              const [e, f] = t === 'EFGH' || t === 'DEFG' ? 'XY' : 'EF';
              return dem(`$${t}$ et $${d}${c}${f}${e}$ sont deux parallélogrammes qui ont le côté $[${d}${c}]$ en commun. On veut prouver que $${a}${e} = ${b}${f}$. Le quadrilatère $${a}${b}${f}${e}$ n'est pas croisé.`,
                [`$${t}$ est un parallélogramme : $[${a}${b}]$ et $[${d}${c}]$ sont parallèles et de même longueur.`, `De même, dans le second parallélogramme, $[${d}${c}]$ et $[${e}${f}]$ sont parallèles et de même longueur.`, `On en déduit que $[${a}${b}]$ et $[${e}${f}]$ sont parallèles et de même longueur.`, `Le quadrilatère $${a}${b}${f}${e}$ a donc deux côtés opposés parallèles et de même longueur : c'est un parallélogramme.`, `Ses deux autres côtés opposés ont aussi la même longueur : $${a}${e} = ${b}${f}$.`],
                'Pour prouver une égalité de longueurs, on peut chercher un parallélogramme caché.');
            }
            if (v === 2) return dem(`$${t}$ est un rectangle de centre $O$. On veut prouver que le triangle $O${a}${b}$ est isocèle.`,
              [`$${t}$ est un rectangle : ses diagonales ont le même milieu $O$ et la même longueur, $${a}${c} = ${b}${d}$.`, `Or $O${a}$ est la moitié de $${a}${c}$, et $O${b}$ est la moitié de $${b}${d}$.`, `Les moitiés de deux longueurs égales sont égales : $O${a} = O${b}$.`, `Le triangle $O${a}${b}$ a donc deux côtés de même longueur : il est isocèle en $O$.`],
              'Les diagonales d\'un rectangle le partagent en quatre triangles isocèles.');
            return dem(`$${t}$ est un parallélogramme et l'angle $\\widehat{${d}${a}${b}}$ est droit. On veut prouver que $${a}${c} = ${b}${d}$.`,
              [`On sait que $${t}$ est un parallélogramme et qu'il a un angle droit en $${a}$.`, `Or un parallélogramme qui a un angle droit est un rectangle.`, `Donc $${t}$ est un rectangle.`, `Or les diagonales d'un rectangle ont la même longueur.`, `Donc $${a}${c} = ${b}${d}$.`],
              'On enchaîne deux fois « on sait que, or, donc » : la conclusion de la première preuve sert de départ à la seconde.');
          },
          () => { // données suffisantes ?
            const t = pick(NOMS), [a, b, c, d] = t, par = (w, x, y, z) => `les droites $(${w}${x})$ et $(${y}${z})$ sont parallèles`, maj = (s) => s.charAt(0).toUpperCase() + s.slice(1);
            const OUI = [
              [`${maj(par(a, b, d, c))}, et ${par(a, d, b, c)}.`, 'Les côtés opposés sont parallèles : c\'est la définition.'], [`$${a}${b} = ${d}${c}$ et $${a}${d} = ${b}${c}$.`, 'Les côtés opposés ont la même longueur.'],
              [`${maj(par(a, b, d, c))}, et $${a}${b} = ${d}${c}$.`, 'Les mêmes côtés opposés sont parallèles et de même longueur.'], [`Les segments $[${a}${c}]$ et $[${b}${d}]$ ont le même milieu.`, 'Les diagonales se coupent en leur milieu.'], [`$${a}${b} = ${b}${c} = ${c}${d} = ${d}${a}$.`, 'C\'est un losange, donc un parallélogramme.']];
            const NON = [
              [`${maj(par(a, b, d, c))}, et $${a}${d} = ${b}${c}$.`, 'Un trapèze symétrique convient aussi : les côtés égaux ne sont pas les côtés parallèles.'], [`$${a}${b} = ${b}${c}$ et $${c}${d} = ${d}${a}$.`, 'Ces côtés égaux sont consécutifs : un cerf-volant convient aussi.'],
              [`$${a}${c} = ${b}${d}$.`, 'Des diagonales de même longueur ne se coupent pas toujours en leur milieu.'], [`Les droites $(${a}${c})$ et $(${b}${d})$ sont perpendiculaires.`, 'C\'est aussi le cas dans un cerf-volant.'],
              [`Les angles de sommets $${a}$ et $${b}$ sont droits.`, 'Un trapèze peut avoir deux angles droits.'], [`La droite $(${b}${d})$ passe par le milieu de $[${a}${c}]$.`, 'Une seule des deux diagonales est coupée en son milieu.']];
            const n = pick([1, 2, 2, 3]), l = melange([...tire(OUI, n).map(([x, y]) => ({ t: x, v: true, p: y })), ...tire(NON, 4 - n).map(([x, y]) => ({ t: x, v: false, p: y }))]);
            return multi({
              titre: 'Des données suffisantes pour un parallélogramme ?', competence: 'Reconnaître un parallélogramme', sujet: `$${t}$ est un quadrilatère non croisé. On donne une information à la fois.`, question: 'Quelles informations suffisent, chacune à elle seule, pour prouver que c\'est un parallélogramme ?',
              propositions: l, indice: 'Pour chaque information, essaie de dessiner à main levée un quadrilatère qui la vérifie sans être un parallélogramme.', indice2: 'Pense au cerf-volant et au trapèze : vérifient-ils l\'information ?'
            });
          }
        ],
        4: [
          () => { // dénombrer avec méthode
            const [p, n] = pick([[1, 3], [1, 4], [1, 5], [1, 6], [2, 2], [2, 3], [2, 3], [2, 4], [2, 5], [3, 3]]), w = Math.min(52, 230 / n), h = 38, k = pick([-0.45, 0.45, 0.6]), X = (i, j) => [i * w + (p - j) * h * k, j * h], c2 = (m) => m * (m + 1) / 2, rep = c2(p) * c2(n);
            const dit = `Un grand parallélogramme partagé en ${p} ligne${p > 1 ? 's' : ''} et ${n} colonnes de petits parallélogrammes identiques, soit ${p * n} petits parallélogrammes.`;
            const s = polygone([X(0, 0), X(n, 0), X(n, p), X(0, p)], { fond: C.bleu, f: 0.14, w: 0 }) + [...Array(n + 1).keys()].map((i) => trait(X(i, 0), X(i, p))).join('') + [...Array(p + 1).keys()].map((j) => trait(X(0, j), X(n, j))).join('');
            const somme = (m) => [...Array(m).keys()].map((i) => m - i).join(' + ');
            return exo({
              title: 'Compter tous les parallélogrammes', skill: 'Dénombrer en s\'organisant',
              statement: fig(dit, s) + '\nCombien y a-t-il de parallélogrammes dans cette figure, **de toutes les tailles** ?', answer: String(rep),
              hint1: 'Plusieurs petits parallélogrammes côte à côte en forment un plus grand. Classe-les par taille.', hint2: p === 1 ? `Il y en a $${n}$ d'un seul morceau. Combien y en a-t-il de deux morceaux ?` : `Commence par une seule ligne : combien de parallélogrammes de $1$ colonne, de $2$ colonnes, etc. ?`,
              solution: `Dans une ligne, on compte selon le nombre de colonnes occupées : $${somme(n)} = ${c2(n)}$ parallélogrammes.` + (p === 1 ? `\nLa figure n'a qu'une ligne : il y a $${rep}$ parallélogrammes.` : `\nEn hauteur, on peut choisir ${p === 2 ? 'la ligne du haut, celle du bas ou les deux' : 'une ligne, deux lignes qui se suivent ou les trois'} : $${somme(p)} = ${c2(p)}$ possibilités.\nPour chacune, il y a $${c2(n)}$ parallélogrammes : $${c2(p)} \\times ${c2(n)} = ${rep}$.`),
              fautes: [{ a: p * n, m: 'Tu as compté seulement les plus petits. Deux petits parallélogrammes côte à côte en forment un autre.' }, { a: p * n + 1, m: 'As-tu compté les petits et le grand ? Il y a aussi des tailles intermédiaires.' }, ...(p > 1 ? [{ a: p * c2(n), m: 'Tu as compté ligne par ligne. Il y a aussi des parallélogrammes qui occupent plusieurs lignes.' }] : [])]
            });
          },
          () => { // deux hauteurs, une seule aire
            const [a, b, h, k] = cherche(() => { const x = rnd(6, 20), y = rnd(5, 18), z = rnd(3, 15); return [x, y, z, x * z / y]; }, ([x, y, z, t]) => x > y && z < y && t < x && Number.isInteger(2 * t) && t !== 2 * z && t !== 2 * x && y !== 2 * x && Math.abs(y * z / x - x * z) > 0.01 && Math.abs(x * t / z - x * z) > 0.01 && z / y > 0.55 && z / y < 0.95 && x * Math.sqrt(1 - z * z / (y * y)) < 0.95 * y /* K reste sur [AD] */ && t !== y && t !== z), v = Math.random() < 0.6;
            const [u, sujet] = pick([['cm', 'Un vitrail a la forme du parallélogramme $ABCD$.'], ['m', 'Un terrain a la forme du parallélogramme $ABCD$.'], ['cm', 'On découpe dans du carton le parallélogramme $ABCD$.']]);
            const t = 58 * RAD, A = [0, 0], B = [190, 0], D = [128 * Math.cos(t), -128 * Math.sin(t)], E = [B[0] + D[0], D[1]], H = [D[0], 0], K = [190 * Math.cos(t) * Math.cos(t), -190 * Math.cos(t) * Math.sin(t)], g = milieu(A, B, E, D);
            const lab = (x) => `${txt(x)} ${u}`, dit = `Parallélogramme ABCD. H est le pied de la hauteur issue de D sur [AB], K est le pied de la hauteur issue de B sur [AD]. AB = ${lab(a)}, DH = ${lab(h)}, ${v ? `AD = ${lab(b)}, BK est inconnue` : `BK = ${lab(k)}, AD est inconnue`}.`;
            const s = polygone([A, B, E, D], FOND) + trait(D, H, { c: C.rouge, w: 2 }) + trait(B, K, { c: C.vert, w: 2 }) + droit(H, B, D) + droit(K, A, B, { c: C.vert }) + [['A', A], ['B', B], ['C', E], ['D', D]].map(([n, p]) => nom(p, n, g)).join('') + T(H[0], 18, 'H', { g: 700 }) + nom(K, 'K', B);
            return exo({
              title: 'Deux hauteurs pour une seule aire', skill: 'Calculer une aire de deux façons',
              statement: `${sujet} Sur la figure (qui n'est pas en vraie grandeur), $AB = ${nb(a)}$ ${u}, $DH = ${nb(h)}$ ${u} et ${v ? `$AD = ${nb(b)}$` : `$BK = ${nb(k)}$`} ${u}.` + fig(dit, s) + `Combien mesure ${v ? '$BK$' : '$AD$'}, en ${u} ?`,
              answer: txt(v ? k : b), hint1: 'L\'aire du parallélogramme peut se calculer avec deux bases différentes. Quelle hauteur va avec chaque base ?', hint2: `Avec la base $[AB]$, l'aire est $${nb(a)} \\times ${nb(h)}$. Écris aussi cette aire avec la base $[AD]$.`,
              solution: `Avec la base $[AB]$ et la hauteur $[DH]$, l'aire est $${nb(a)} \\times ${nb(h)} = ${nb(a * h)}$ ${u}².\nAvec la base $[AD]$ et la hauteur $[BK]$, on trouve la même aire : ` + (v ? `$${nb(b)} \\times BK = ${nb(a * h)}$.\nDonc $BK = ${nb(a * h)} \\div ${nb(b)} = ${nb(k)}$ ${u}.` : `$AD \\times ${nb(k)} = ${nb(a * h)}$.\nDonc $AD = ${nb(a * h)} \\div ${nb(k)} = ${nb(b)}$ ${u}.`),
              fautes: [{ a: a * h, m: 'Tu as calculé l\'aire du parallélogramme. Il reste à l\'écrire avec l\'autre base.' }, { a: h, m: 'Tu as redonné $DH$. Les deux hauteurs ne vont pas avec la même base.' }, { a: a, m: 'Tu as redonné $AB$. Écris l\'aire de deux façons pour trouver la longueur qui manque.' }, ...(v ? [{ a: net(b * h / a), m: 'Tu as associé $DH$ au côté $[AD]$. À quel côté $[DH]$ est-il perpendiculaire ?' }, { a: net(a * h / 2 / b), m: 'Tu as divisé l\'aire par $2$, comme pour un triangle.' }] : [{ a: net(a * k / h), m: 'Tu as associé $BK$ au côté $[AB]$. À quel côté $[BK]$ est-il perpendiculaire ?' }, { a: net(a * h / 2 / k), m: 'Tu as divisé l\'aire par $2$, comme pour un triangle.' }])]
            });
          },
          () => { // angles : parallélogramme et triangle isocèle
            const v = Math.random() < 0.5, g = v ? rnd(40, 78, [60]) : 2 * rnd(22, 54, [30, 45]), r = 92, W = 184, t = g * RAD, D = [0, 0], E = [v ? 2 * r * Math.cos(t) : r, 0], C2 = [W, 0], A = [r * Math.cos(t), r * Math.sin(t)], B = [A[0] + W, A[1]], cen = milieu(A, B, C2, D), rep = v ? 180 - 2 * g : 90 + g / 2, donne = 180 - g;
            const egal = v ? ['AE', 'AD'] : ['DE', 'DA'], ang = v ? 'DAE' : 'AEC';
            const s = polygone([A, B, C2, D], FOND) + trait(A, E, { c: C.violet, w: 2.2 }) + code(A, D, 2) + (v ? code(A, E, 2) : code(D, E, 2)) + angle(A, D, B, '', { r: 20 }) + T(A[0] + 26, A[1] + 19, `${donne}°`, { c: C.rouge }) + point(E) + T(E[0], -9, 'E', { g: 700 }) + [['A', A], ['B', B], ['C', C2], ['D', D]].map(([n, p]) => (n === 'A' ? T(A[0] - 10, A[1] + 17, 'A', { g: 700 }) : nom(p, n, cen))).join('') + (v ? '' : angle(E, A, C2, '?', { r: 16, c: C.vert }));
            const dit = `Parallélogramme ABCD, avec un point E sur le côté [DC]. Les segments [${egal[0]}] et [${egal[1]}] portent le même codage. L'angle DAB mesure ${donne}°.`;
            return exo({
              title: 'Chasse aux angles dans un parallélogramme', skill: 'Enchaîner les propriétés des angles',
              statement: fig(dit, s) + `\n$ABCD$ est un parallélogramme et $\\widehat{DAB} = ${donne}^\\circ$. Le point $E$ est sur le côté $[DC]$, avec $${egal[0]} = ${egal[1]}$. Quelle est la mesure de l'angle $\\widehat{${ang}}$, en degrés ?`,
              answer: String(rep), hint1: 'Commence par l\'angle de sommet $D$ du parallélogramme. Regarde ensuite le triangle $ADE$ : quels côtés sont égaux ?', hint2: `$\\widehat{ADC} = 180^\\circ - ${donne}^\\circ = ${g}^\\circ$. Le triangle $ADE$ est isocèle en $${v ? 'A' : 'D'}$ : quels sont ses deux angles égaux ?`,
              solution: `Les angles de sommets $A$ et $D$ sont consécutifs :\n$\\widehat{ADC} = 180^\\circ - ${donne}^\\circ = ${g}^\\circ$.\n` + (v ? `Comme $AE = AD$, le triangle $ADE$ est isocèle en $A$. Donc $\\widehat{AED} = \\widehat{ADE} = ${g}^\\circ$.\nLa somme des angles du triangle $ADE$ est $180^\\circ$ :\n$\\widehat{DAE} = 180^\\circ - 2 \\times ${g}^\\circ = ${rep}^\\circ$.` : `Comme $DE = DA$, le triangle $ADE$ est isocèle en $D$. Ses deux autres angles sont égaux :\n$\\widehat{AED} = (180^\\circ - ${g}^\\circ) \\div 2 = ${90 - g / 2}^\\circ$.\nLes points $D$, $E$ et $C$ sont alignés :\n$\\widehat{AEC} = 180^\\circ - ${90 - g / 2}^\\circ = ${rep}^\\circ$.`),
              fautes: [{ a: donne, m: 'Tu as redonné l\'angle de l\'énoncé. Sers-t\'en pour trouver un angle du triangle $ADE$.' }, { a: g, m: 'C\'est l\'angle $\\widehat{ADC}$ : une bonne étape. Continue avec le triangle $ADE$.' }, ...(v ? [{ a: 90 - g / 2, m: 'As-tu placé les deux angles égaux au bon endroit ? Ils sont en face des côtés égaux.' }] : [{ a: 90 - g / 2, m: 'C\'est l\'angle $\\widehat{AED}$. L\'angle demandé est de l\'autre côté de $[EA]$.' }, ...(g < 88 ? [{ a: 180 - 2 * g, m: 'As-tu placé les deux angles égaux au bon endroit ? Ils sont en face des côtés égaux.' }] : [])])]
            });
          }
        ]
      };
    }
  });
})();
