/**
 * 1A1 (1re, Polynôme du second degré) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/1A1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, fr, par, plus, poly, rep, exo, qcm, programme } = G.atelier;
  const { C, repere, fig, polygone, plan, nom, cote } = G.atelierFigures;
  const { signes } = G.atelierTableaux;

  /** (x - r) en LaTeX, puis comme l'élève le tape */
  const lin = (r) => (r === 0 ? 'x' : `(x ${plus(-r)})`), linT = (r) => lin(r).replace(/ /g, '');
  const co = (a) => (a === 1 ? '' : a === -1 ? '-' : nb(a));
  const fac = (a, u, v) => (u === v ? `${co(a)}${lin(u)}^2` : `${co(a)}${v === 0 ? lin(v) + lin(u) : lin(u) + lin(v)}`);
  const can = (a, al, be) => `${co(a)}${lin(al)}^2${be ? ` ${plus(be)}` : ''}`;
  const facT = (a, u, v) => fac(a, u, v).replace(/ /g, ''), canT = (a, al, be) => can(a, al, be).replace(/ /g, '');
  /** Bornes verticales : le sommet, l'ordonnée à l'origine et l'axe des abscisses sont visibles */
  const cadre = (a, al, be) => { const c = a * al * al + be; return a > 0 ? [Math.min(-1, be - 1), Math.max(1, c + 1, be + 3)] : [Math.min(-1, c - 1, be - 3), Math.max(1, be + 1)]; };
  /** Parabole y = a(x - al)² + be dans un repère quadrillé */
  const parab = (a, al, be) => {
    const f = (x) => a * (x - al) * (x - al) + be;
    return repere({
      x: [Math.min(-1, al - 3), Math.max(1, al + 3)], y: cadre(a, al, be), pasX: 1, pasY: 1, courbes: [{ f, nom: 'f' }],
      dit: `Parabole passant par les points (${al} ; ${be}), (${al - 1} ; ${f(al - 1)}) et (${al + 1} ; ${f(al + 1)}).`.replace(/-/g, '−')
    });
  };

  const nom0 = () => prenom().nom;

  // ------------------------------------------------------------------ relire les énoncés existants
  /** Premier trinôme développé de l'énoncé : [a, b, c] */
  const tri = (s) => {
    const m = s.match(/(-?\d*)x\^2(?: ([+-]) (\d*)x(?![\^\w]))?(?: ([+-]) (\d+)(?!\d*x))?/), n = (t) => (t === '' ? 1 : t === '-' ? -1 : Number(t));
    return m ? [n(m[1]), m[2] ? Number(m[2] + n(m[3])) : 0, m[4] ? Number(m[4] + m[5]) : 0] : [1, 0, 0];
  };
  const couple = (t) => (String(t).match(/-?\d+(?:\/\d+)?/g) || []);
  const val = (t) => { const [n, d] = String(t).split('/').map(Number); return n / (d || 1); };
  const opp = (t) => (Number(t) === 0 ? '0' : t[0] === '-' ? t.slice(1) : `-${t}`);
  const cpl = (u, v) => (val(u) < val(v) ? `(${u};${v})` : `(${v};${u})`);
  /** Sommet et coefficient a, d'après la description « Parabole passant par les points (sommet), (gauche) et (droite) » */
  const lire = (s) => { const [al, be, , y] = (s.match(/passant par les points ([^"]*)/) || ['', ''])[1].replace(/−/g, '-').match(/-?\d+/g).map(Number); return [y - be, al, be]; };
  const lireCan = (t) => { const m = t.replace(/\\left|\\right/g, '').match(/= (-?\d*)(?:\(x ([+-]) (\d+)\)|x)\^2(?: ([+-]) (\d+))?/); return m && [m[1] === '' ? 1 : m[1] === '-' ? -1 : Number(m[1]), m[2] ? -Number(m[2] + m[3]) : 0, m[4] ? Number(m[4] + m[5]) : 0]; };
  /** « ]-∞ ; 2[ ∪ ]5 ; +∞[ » : bornes, crochets fermés, réunion */
  const lireIv = (t) => ({ u: /cup|∪/.test(t), n: (t.replace(/[+-]?\\infty/g, '').match(/-?\d+/g) || []).map(Number), f: /\[-?\d|\d\]/.test(t) });
  const msgIv = (t, bon) => {
    const x = lireIv(t), y = lireIv(bon);
    if (x.n.length !== y.n.length) return 'Une seule borne ne peut pas convenir : le signe change à chacune des deux racines.';
    if (x.n.some((n, i) => n !== y.n[i])) return 'Les bornes ne sont pas les racines. Remplace $x$ par ces nombres dans le trinôme : obtient-on $0$ ?';
    if (x.u !== y.u) return 'Teste un nombre situé entre les deux racines : l\'inégalité est-elle vérifiée ? Pense aussi au signe de $a$.';
    return 'Regarde les crochets : pour les racines, le trinôme vaut $0$. L\'inégalité de l\'énoncé accepte-t-elle $0$ ?';
  };

  Object.assign(G, {
    fautes_1A1(q, o) {
      const s = q.statement, T = q.options || [], bon = T[q.correctIndex], faux = T.filter((t) => t !== bon);
      switch (q.title) {
        case 'Calcul du discriminant': {
          const [a, b, c] = tri(s), D = (n, m) => ({ a: bon ? `$\\Delta = ${n}$` : String(n), m });
          return [
            D(b * b + 4 * a * c, 'Revois le signe du terme $-4ac$. Compte les facteurs négatifs, sans oublier celui de la formule.'),
            D(-b * b - 4 * a * c, 'Tu as mis un signe moins devant le carré de $b$. Le carré d\'un nombre n\'est jamais négatif.'),
            D(b - 4 * a * c, 'As-tu mis $b$ au carré ? La formule du discriminant commence par $b^2$.'),
            D(b * b - 2 * a * c, 'Tu as multiplié $ac$ par $2$. Relis la formule du discriminant.'),
            D(4 * a * c - b * b, 'Tu as calculé $4ac - b^2$ : la soustraction est dans l\'autre sens.'),
            D(b * b, 'C\'est seulement $b^2$. Il reste à soustraire $4ac$.'),
            D(b * b - a * c, 'As-tu multiplié $ac$ par $4$ ? Relis la formule du discriminant.'),
            ...(bon ? [{ a: /./, m: 'Refais le calcul en deux temps : $b^2$, puis $4ac$ avec son signe. Contrôle ensuite la soustraction.' }] : [])
          ];
        }
        case 'Nombre de solutions d\'une équation du second degré':
          return [
            { a: bon ? /^Deux/ : '2', m: 'Il y aurait deux solutions si $\\Delta$ était strictement positif. Refais le calcul de $b^2 - 4ac$, en gardant les signes.' },
            { a: bon ? /^Une seule/ : '1', m: 'Une seule solution demande $\\Delta = 0$ exactement. Refais le calcul de $b^2 - 4ac$, en gardant les signes.' },
            { a: bon ? /^Aucune/ : '0', m: 'Il n\'y aurait aucune solution si $\\Delta$ était strictement négatif. Refais le calcul de $b^2 - 4ac$, en gardant les signes.' },
            { a: bon ? /infinité/ : '3', m: 'Une parabole coupe l\'axe des abscisses en deux points au plus : il n\'y a jamais plus de deux solutions.' }
          ];
        case 'Racines lues sur la forme factorisée': {
          const [u, v] = couple(q.answer), k = [...s.matchAll(/\((\d*)x ([+-]) (\d+)\)/g)].map((m) => String(-Number(m[2] + m[3])));
          const F = [{ a: v === undefined ? opp(u) : cpl(opp(u), opp(v)), m: 'Regarde les signes : une parenthèse $(x + 5)$ s\'annule pour $x = -5$, et $(x - 5)$ pour $x = 5$.' }];
          if (/\(\d+x/.test(s)) F.push({ a: k.length > 1 ? cpl(k[0], k[1]) : cpl('0', k[0] || '1'), m: 'As-tu terminé la résolution pour le facteur où $x$ est multiplié par un nombre ? Il reste une division à faire.' });
          return F;
        }
        case 'Lire le sommet d\'une parabole': {
          const [a, al, be] = lire(s);
          return [{ a: [`(${al - 1};${a + be})`, `(${al + 1};${a + be})`], m: 'Ce point est bien sur la parabole, mais la courbe n\'y change pas de sens. Cherche le point le plus haut ou le plus bas.' }];
        }
        case 'Lire les racines sur une parabole': {
          const [, al, be] = lire(s);
          return [
            { a: `(${al};${be})`, m: 'Ce sont les coordonnées du sommet. Les racines sont les abscisses des points situés sur l\'axe des abscisses.' },
            { a: String(al), m: 'C\'est l\'abscisse du sommet. Une racine est l\'abscisse d\'un point situé sur l\'axe des abscisses.' },
            { a: 'aucune', m: 'Suis l\'axe des abscisses de gauche à droite : la parabole le touche-t-elle quelque part ?' }
          ];
        }
        case 'Comparer deux méthodes': {
          const [, b, c] = tri(s), u = Number((s.match(/f\((-?\d+)\) = 0/) || [])[1]);
          return [
            { a: String(u), m: 'C\'est la racine déjà trouvée. On cherche l\'autre.' },
            { a: String(c), m: `C'est le produit des deux racines. L'une d'elles est $${u}$ : quel est l'autre facteur ?` },
            { a: String(b - u), m: 'Tu as utilisé $b$ comme somme des racines. La somme est $-\\frac{b}{a}$, avec un signe moins.' },
            { a: String(c - u), m: 'Tu as soustrait. Dans un produit, on trouve un facteur en divisant par l\'autre.' }
          ];
        }
        case 'Factoriser un trinôme': {
          const [a, b, c] = tri(s), d = Math.sqrt(b * b - 4 * a * c), u = (-b - d) / (2 * a), v = (-b + d) / (2 * a);
          if (!Number.isInteger(u) || !Number.isInteger(v)) return [];
          return [
            ...(u === -v ? [] : [{ a: facT(a, -u, -v), m: 'Regarde les signes : si $r$ est une racine, le facteur est $(x - r)$.' }]),
            ...(a === 1 ? [] : [{ a: facT(1, u, v), m: 'Développe ta réponse et compare le coefficient de $x^2$ avec celui de l\'énoncé.' }]),
            ...(a === 1 || u === -v ? [] : [{ a: facT(1, -u, -v), m: 'Développe ta réponse et compare-la à l\'énoncé : regarde le coefficient de $x^2$, puis les signes.' }])
          ];
        }
        case 'Équation du second degré incomplète': {
          const [u, v] = couple(q.answer), car = s.match(/\^2 = (-?\d+)/), [a, b, c] = tri(s), F = [];
          if (car) { if (v !== undefined) F.push({ a: cpl(opp(u), opp(v)), m: 'Regarde les signes : $x + 3 = 5$ donne $x = 2$, et non $x = 8$.' }, { a: [u, v], m: 'Deux nombres ont le même carré : un positif et un négatif. Étudie les deux cas.' }); }
          else if (b) F.push({ a: cpl('0', opp(u === '0' ? v : u)), m: 'Une solution n\'annule pas son facteur. Résous l\'équation du premier degré, en faisant attention au signe.' }, { a: u === '0' ? v : u, m: 'As-tu divisé par $x$ ? On n\'en a pas le droit si $x$ peut être nul. Mets plutôt $x$ en facteur.' });
          else if (v !== undefined) F.push({ a: v, m: 'Deux nombres ont le même carré : pense aussi aux nombres négatifs.' }, { a: [cpl(String(-c), String(c)), cpl(String(-c / a), String(c / a))], m: 'Tu as trouvé $x^2$. Il reste à chercher les nombres qui ont ce carré.' });
          else { const k = Math.sqrt(Math.abs(c / a)); if (Number.isInteger(k)) F.push({ a: [`(${-k};${k})`, String(k)], m: 'Remplace $x$ par ta valeur dans l\'équation : son carré est positif, obtient-on bien $0$ ?' }); }
          F.push({ a: 'aucune', m: 'Une équation sans solution demanderait qu\'un carré soit négatif. Est-ce le cas ici ?' });
          return F;
        }
        case 'Résolution d\'une équation du second degré': {
          if (bon) return [
            { a: /emptyset/, m: 'L\'équation n\'a aucune solution seulement si $\\Delta < 0$. Refais le calcul de $\\Delta$.' },
            { a: /mathbb/, m: 'Remplace $x$ par $0$, puis par $10$ : l\'égalité est-elle vraie à chaque fois ?' },
            { a: /;/, m: 'Calcule $\\Delta$ : son signe donne le nombre de solutions. Puis remplace $x$ par l\'une de tes valeurs : obtient-on $0$ ?' },
            { a: /./, m: 'Calcule $\\Delta$ : son signe donne le nombre de solutions. Puis remplace $x$ par ta valeur : obtient-on $0$ ?' }
          ];
          const [a, b, c] = tri(s), d = Math.sqrt(b * b - 4 * a * c), [u, v] = couple(q.answer);
          return [
            { a: cpl(opp(u), opp(v)), m: 'Les formules commencent par $-b$ : vérifie le signe que tu as pris.' },
            { a: cpl(String(-b - d), String(-b + d)), m: 'Tu as calculé $-b - \\sqrt{\\Delta}$ et $-b + \\sqrt{\\Delta}$. Il reste à diviser par $2a$.' },
            ...(Math.abs(a) === 1 ? [] : [{ a: cpl(rep(-b - d, 2), rep(-b + d, 2)), m: 'Tu as divisé par $2$. Dans la formule, on divise par $2a$.' }])
          ];
        }
        case 'Forme canonique lue sur une parabole': {
          const [a, al, be] = lire(s);
          return [
            ...(al ? [{ a: canT(a, -al, be), m: 'Regarde le signe dans la parenthèse : le carré doit s\'annuler à l\'abscisse du sommet.' }] : []),
            ...(a === 1 ? [] : [{ a: [canT(1, al, be), canT(-a, al, be)], m: 'Le sommet est le bon, mais remplace $x$ par l\'abscisse de $A$ : obtiens-tu son ordonnée ?' }])
          ];
        }
        case 'Forme factorisée lue sur une parabole': {
          const [a, al, be] = lire(s), d = Math.sqrt(-be / a), [u, v] = [al - d, al + d];
          return [
            ...(al ? [{ a: facT(a, -u, -v), m: 'Regarde les signes : si $r$ est une racine, le facteur est $(x - r)$.' }] : []),
            ...(a === 1 ? [] : [{ a: [facT(1, u, v), facT(-a, u, v)], m: 'Les racines sont les bonnes, mais ta courbe ne passe pas par le troisième point. Remplace $x$ par son abscisse.' }])
          ];
        }
        case 'Corriger l\'erreur : calculer un discriminant': {
          const [a, b, c] = tri(s), L = [...s.matchAll(/\\Delta = (-?\d+)\$/g)].pop();
          return [
            ...(L ? [{ a: L[1], m: 'C\'est le résultat du travail présenté, qui contient une erreur. Refais le calcul depuis la formule.' }] : []),
            { a: String(-b * b - 4 * a * c), m: 'Tu as mis un signe moins devant le carré de $b$. Le carré d\'un nombre n\'est jamais négatif.' },
            { a: String(b * b), m: 'C\'est seulement $b^2$. Il manque le terme $-4ac$.' }
          ];
        }
        case 'Trouver l\'erreur : calculer un discriminant': return [{ a: ['1', '2', '3'], m: 'Refais le calcul de cette ligne, avec $a$, $b$ et $c$ munis de leur signe. On cherche la première ligne qui n\'est pas juste.' }];
        case 'Extremum d\'une fonction polynôme du second degré': {
          const [a, b, c] = tri(s), al = -b / (2 * a), be = c - a * al * al;
          return faux.map((t) => {
            const [v, x] = (t.match(/-?\d+/g) || []).map(Number);
            if (/maximum/.test(t) !== a < 0) return { a: t, m: 'Regarde le signe de $a$ : la parabole est-elle tournée vers le haut ou vers le bas ?' };
            if (x === 0 && v === c && al) return { a: t, m: 'Tu as pris l\'image de $0$. L\'extremum est atteint en $\\alpha = -\\frac{b}{2a}$.' };
            if (x === -al && v === be) return { a: t, m: 'Regarde le signe de $\\alpha$ : dans $a(x - \\alpha)^2 + \\beta$, le carré s\'annule pour $x = \\alpha$.' };
            return { a: t, m: 'Calcule l\'image du nombre où tu places l\'extremum : trouves-tu la valeur annoncée ? N\'as-tu pas échangé les deux nombres ?' };
          });
        }
        case 'Forme canonique d\'un trinôme': case 'Associer une parabole à son équation': {
          const lu = /ssocier/.test(q.title), [A, b, c] = lu ? [0, 0, 0] : tri(s), [a, al, be] = lu ? lire(s) : [A, -b / (2 * A), c - b * b / (4 * A)];
          if (!bon) return al === 0 ? [{ a: canT(a, 0, -be), m: 'Compare la constante de ta réponse avec celle de l\'énoncé, signe compris. Ici, il n\'y a pas de carré à compléter.' }] : [
            { a: canT(a, -al, be), m: 'Développe le carré de ta réponse : retrouves-tu le bon signe pour le terme en $x$ ?' },
            ...(Math.abs(a) === 1 ? [] : [{ a: canT(a, al, c - al * al), m: 'Le nombre retiré pour compléter le carré est dans le crochet : il est multiplié par $a$, lui aussi.' }]),
            { a: canT(a, al, c + a * al * al), m: 'En complétant le carré, on ajoute un nombre de trop : il faut le **retirer** ensuite. Vérifie en développant.' },
            { a: canT(a, al, c), m: 'Développe ta réponse : le carré apporte un nombre en plus. Il faut le compenser.' }
          ];
          return faux.map((t) => {
            const [u, x, y] = lireCan(t) || [];
            if (Math.sign(u) !== Math.sign(a)) return { a: t, m: lu ? 'Le signe devant le carré dit si la parabole est tournée vers le haut ou vers le bas.' : 'Le coefficient devant le carré est celui de $x^2$ dans l\'énoncé.' };
            if (x !== al) return { a: t, m: lu ? 'Avec cette expression, pour quelle valeur de $x$ le carré est-il nul ? Compare avec l\'abscisse du sommet.' : 'Développe le carré : retrouves-tu le terme en $x$ de l\'énoncé, avec son signe ?' };
            if (y !== be) return { a: t, m: lu ? 'Avec cette expression, quelle est l\'ordonnée du sommet ? Compare avec la figure.' : 'Développe cette expression : retrouves-tu la constante de l\'énoncé ?' };
            return { a: t, m: 'Le sommet est le bon. Compare maintenant un autre point de la courbe avec la valeur calculée.' };
          });
        }
        case 'Trinôme connaissant ses racines': {
          const [, u, v] = (s.match(/s'annule en \$(-?\d+)\$ et en \$(-?\d+)\$/) || []).map(Number), [a] = tri(String(q.answer));
          return [
            ...(a === 1 ? [] : [{ a: o.polynome([1, -u - v, u * v]), m: 'Cette fonction s\'annule bien aux deux nombres donnés. Vérifie maintenant la dernière condition de l\'énoncé.' }]),
            { a: o.polynome([a, a * (u + v), a * u * v]), m: `Remplace $x$ par $${u}$ dans ta réponse : obtient-on $0$ ? Une racine $r$ donne le facteur $(x - r)$.` },
            ...(a === 1 ? [] : [{ a: o.polynome([a, -u - v, u * v]), m: 'Le coefficient $a$ multiplie les trois termes, pas seulement $x^2$.' }])
          ];
        }
        case 'Signe d\'un trinôme sous forme factorisée': { const [u, v] = couple(q.answer); return [{ a: cpl(opp(u), opp(v)), m: 'Regarde les signes : une parenthèse $(x + 5)$ s\'annule pour $x = -5$.' }]; }
        case 'Signe du discriminant lu sur une parabole':
          return [
            { a: /Delta > /, m: 'Avec $\\Delta > 0$, la parabole couperait l\'axe des abscisses en deux points. Compte les points communs sur la figure.' },
            { a: /Delta = 0/, m: 'Avec $\\Delta = 0$, la parabole toucherait l\'axe des abscisses en un seul point, son sommet. Regarde où est le sommet.' },
            { a: /Delta < /, m: 'Avec $\\Delta < 0$, la parabole ne rencontrerait pas l\'axe des abscisses. Suis cet axe sur la figure.' },
            { a: /./, m: 'La figure montre combien de fois la parabole rencontre l\'axe des abscisses. C\'est le nombre de racines, donc le signe de $\\Delta$.' }
          ];
        case 'Contraposée d\'une implication': {
          const [, P, Q] = s.match(/« si (.*?), alors (.*?) » \?/) || ['', '§', '§'];
          return faux.map((t) => ({
            a: t, m: t.startsWith(`Si ${Q}, alors ${P}`) ? 'C\'est la réciproque : tu as échangé les deux parties sans les nier. Elle n\'est pas équivalente à l\'implication.'
              : t.startsWith(`Si ${P},`) ? 'L\'hypothèse est restée la même. Dans la contraposée, on part de la négation de la conclusion.'
                : t.endsWith(`alors ${P}.`) ? 'Une seule des deux parties est niée. Il faut nier l\'hypothèse et la conclusion.'
                  : 'Tu as nié les deux parties sans les échanger. Dans la contraposée, la négation de la conclusion vient en premier.'
          }));
        }
        case 'Sommet d\'une parabole (pour aller plus loin)': {
          const [a, b, c] = tri(s), al = -b / (2 * a), f = (x) => a * x * x + b * x + c;
          if (!bon) return al ? [{ a: `(${-al};${f(-al)})`, m: 'Le calcul de l\'image est juste, mais l\'abscisse du sommet est $-\\frac{b}{2a}$ : revois son signe.' }] : [];
          return faux.map((t) => {
            const [u, v] = (t.match(/-?\d+/g) || []).map(Number);
            if (f(u) !== v) return { a: t, m: 'Remplace $x$ par l\'abscisse de ce point dans l\'équation : trouves-tu son ordonnée ?' };
            return { a: t, m: 'Ce point est sur la parabole, mais l\'abscisse du sommet est $-\\frac{b}{2a}$.' };
          });
        }
        case 'Somme et produit des racines': {
          const [, b, c] = tri(s), u = Number((s.match(/\$(-?\d+)\$ est une racine/) || [])[1]), v = -b - u, D = (n, m) => ({ a: bon ? `$x_2 = ${n}$` : String(n), m });
          return [
            D(c, `C'est le produit des deux racines. L'une d'elles est $${u}$ : quel est l'autre facteur ?`),
            D(-v, 'Regarde le signe : le produit des racines doit être égal à $c$. Est-ce le cas ?'),
            D(-u, 'Deux racines ne sont opposées que si leur somme est nulle, donc si $b = 0$. Utilise plutôt le produit.'),
            D(b - u, 'Tu as pris $b$ pour la somme des racines. C\'est $-b$ quand $a = 1$.'),
            D(c - u, 'Tu as soustrait. Dans un produit, on trouve un facteur en divisant par l\'autre.'),
            ...(bon ? [D(v + 1, 'Multiplie ce nombre par la racine connue : obtient-on $c$ ?')] : [])
          ];
        }
        case 'Deux nombres de somme et produit donnés': { const [u, v] = couple(q.answer); return [{ a: cpl(opp(u), opp(v)), m: 'Le produit convient, mais calcule la somme. L\'équation à résoudre est $x^2 - sx + p = 0$, avec un signe moins devant $s$.' }]; }
        case 'Inéquation du second degré': case 'Signe d\'un trinôme et inéquation': {
          if (bon) return faux.map((t) => ({ a: t, m: msgIv(t, bon) }));
          const [a, b, c] = tri(s), d = Math.sqrt(b * b - 4 * a * c), [u, v] = [(-b - d) / (2 * a), (-b + d) / (2 * a)].sort((x, y) => x - y);
          const large = /\\ge|\\le/.test(s), pos = />|\\ge/.test(s), un = (g) => (g ? `]-∞;${u}]∪[${v};+∞[` : `]-∞;${u}[∪]${v};+∞[`), dans = (g) => (g ? `[${u};${v}]` : `]${u};${v}[`), dehors = (a > 0) === pos;
          return [
            { a: (dehors ? dans : un)(large), m: 'Teste un nombre situé entre les deux racines : l\'inégalité est-elle vérifiée ? Pense aussi au signe de $a$.' },
            { a: (dehors ? un : dans)(!large), m: 'Les racines sont les bonnes. Regarde les crochets : l\'inégalité de l\'énoncé accepte-t-elle la valeur $0$ ?' },
            { a: (dehors ? dans : un)(!large), m: 'Teste un nombre situé entre les deux racines, puis une racine : l\'inégalité est-elle vérifiée ?' },
            { a: dehors ? (large ? `]-∞;${-v}]∪[${-u};+∞[` : `]-∞;${-v}[∪]${-u};+∞[`) : large ? `[${-v};${-u}]` : `]${-v};${-u}[`, m: 'Les bornes ne sont pas les racines. Remplace $x$ par ces nombres dans le trinôme : obtient-on $0$ ?' }
          ];
        }
        case 'Inéquation résolue sur une parabole': return faux.map((t) => ({ a: t, m: lireIv(t).n.length === 1 ? 'Cet intervalle commence à l\'abscisse du sommet : c\'est utile pour les variations. Ici, on compare la courbe à l\'axe des abscisses.' : msgIv(t, bon) }));
        case 'Raisonnement par contraposée':
          if (/n\^2/.test(s)) return [
            { a: /^Si n est impair/, m: 'C\'est la réciproque : les deux parties sont échangées, mais pas niées.' },
            { a: /^Si n\^2 est pair/, m: 'Les deux parties sont niées, mais pas échangées.' },
            { a: /./, m: 'Une seule des deux parties est niée. Il faut nier l\'hypothèse et la conclusion.' }
          ];
          return [
            { a: /ne permet pas/, m: 'Écris la contraposée : « si non B, alors non A ». Regarde ensuite si $T$ vérifie sa première partie.' },
            { a: /double|opposées/, m: 'La propriété ne parle pas de cela. On ne garde que ce qu\'elle affirme, ou ce qu\'affirme sa contraposée.' },
            { a: /aucune|> 0|a deux racines strict/, m: 'Cette phrase est l\'hypothèse de la propriété. Aucune implication donnée ne permet d\'arriver à elle.' },
            { a: /au moins|Il existe|pas deux/, m: 'Quelle est la première partie de la contraposée ? Vérifie si ce trinôme la remplit.' }
          ];
        case 'Racine évidente': {
          const [a, b, c] = tri(s), u = Number((s.match(/que \$(-?1)\$/) || [])[1]);
          return [
            { a: rep(-c / u, a), m: 'Regarde le signe : le produit des deux racines doit être égal à $\\frac{c}{a}$.' },
            ...(Math.abs(a) === 1 ? [] : [{ a: String(c / u), m: 'As-tu divisé par $a$ ? Le produit des racines est $\\frac{c}{a}$, pas $c$.' }]),
            { a: rep(-b, a), m: 'C\'est la somme des deux racines. L\'une d\'elles est connue : il reste une étape.' },
            ...(Math.abs(a) === 1 ? [] : [{ a: String(-c / u), m: 'Le produit des racines est $\\frac{c}{a}$, pas $c$. Revois aussi le signe.' }])
          ];
        }
        case 'Intersections d\'une parabole et d\'une droite': {
          const [a, al, be] = lire(s), [u, v] = couple(q.answer).map(Number), f = (x) => a * (x - al) * (x - al) + be;
          return u * v && f(u) !== f(v) ? [{ a: [`(${f(u)};${f(v)})`, `(${f(v)};${f(u)})`], m: 'Tu as donné les ordonnées des points communs. Les solutions sont leurs abscisses.' }] : [];
        }
        case 'Trinôme à paramètre': case 'Nombre de solutions selon un paramètre': {
          const m = s.match(/(\d*)x\^2 [+-] mx \+ (\d+)/) || [0, 1, 4], n = 4 * (Number(m[1]) || 1) * m[2], r = Math.sqrt(n);
          const M = { carre: 'Tu as trouvé la valeur de $m^2$. Il reste à chercher les nombres qui ont ce carré.', un: 'Deux nombres opposés ont le même carré : pense aux nombres négatifs.', autre: 'Remplace $m$ par cette valeur et calcule $\\Delta$ : trouves-tu $0$ ?' };
          if (!bon) return [{ a: [`(${-n};${n})`, String(n)], m: M.carre }, { a: String(r), m: M.un }, { a: `(${-r / 2};${r / 2})`, m: M.autre }];
          return faux.map((t) => { const v = (t.match(/-?\d+/g) || []).map(Number); return { a: t, m: v.some((x) => Math.abs(x) === n) ? M.carre : v.length === 1 && Math.abs(v[0]) === r ? M.un : M.autre }; });
        }
        case 'Racines et factorisation': return [{ a: /./, m: 'Développe ce produit : retrouves-tu le terme en $x$ et la constante de l\'énoncé, avec leurs signes ?' }];
        case 'Équation avec une valeur absolue : disjonction des cas': return [
          { a: /-3 ; -2/, m: 'Certaines de ces valeurs sont racines dans un cas, sans vérifier la condition de ce cas. Remplace $x$ par chacune dans l\'équation de départ.' },
          { a: /./, m: 'Un nombre et son opposé ont le même carré et la même valeur absolue. Vérifie si l\'opposé de chaque solution convient aussi.' }
        ];
        default: return [];
      }
    },

    familles_1A1() {
      return {
        1: [
          () => { // choisir la forme utile
            const [a, al, d] = cherche(() => [pick([1, 1, -1, 2, -2, 3]), rnd(-5, 5, [0]), rnd(1, 6)], ([, x, y]) => Math.abs(x) !== y), be = -a * d * d, [u, v] = [al - d, al + d];
            const F = { dev: poly([a, -2 * a * al, a * u * v]), fac: fac(a, u, v), can: can(a, al, be) };
            const [k, quoi, dit] = pick([
              ['dev', 'l\'image de $0$ par $f$', `quand $x = 0$, il ne reste que la constante : $f(0) = ${a * u * v}$`],
              ['dev', 'l\'ordonnée du point où la courbe coupe l\'axe des ordonnées', `l'ordonnée cherchée est l'image de $0$, donc la constante $${a * u * v}$`],
              ['fac', 'les solutions de l\'équation $f(x) = 0$', `en regardant quand chaque facteur est nul, on lit les solutions $${u}$ et $${v}$`],
              ['fac', 'les abscisses des points où la courbe coupe l\'axe des abscisses', `les abscisses cherchées sont les racines, $${u}$ et $${v}$`],
              ['can', `la plus ${a > 0 ? 'petite' : 'grande'} valeur de $f(x)$`, `le carré est nul pour $x = ${al}$, et la valeur cherchée est $${be}$`],
              ['can', 'l\'axe de symétrie de la parabole (pour aller plus loin)', `le sommet a pour abscisse $${al}$, donc l'axe a pour équation $x = ${al}$`]
            ]);
            const M = { dev: 'Dans la forme développée, on ne lit que le signe de $a$ et l\'image de $0$. Le reste demande un calcul.', fac: 'La forme factorisée montre pour quelles valeurs de $x$ la fonction s\'annule. Est-ce la question posée ?', can: 'La forme canonique montre le sommet de la parabole. Est-ce la question posée ?' };
            return qcm({
              title: 'Choisir l\'écriture utile, sans calculer', skill: 'Choisir la forme adaptée à la question',
              statement: `La même fonction $f$ s'écrit de trois façons :\n\n${melange(Object.values(F)).map((t) => `• $f(x) = ${t}$`).join('\n')}\n\nLaquelle permet de lire directement ${quoi} ?`,
              bon: `$f(x) = ${F[k]}$`, faux: ['dev', 'fac', 'can'].filter((t) => t !== k).map((t) => [`$f(x) = ${F[t]}$`, M[t]]),
              hint1: 'Que voit-on dans une somme de trois termes, dans un produit, dans un carré suivi d\'une constante ?', hint2: 'Essaie de répondre à la question avec chaque écriture. Une seule ne demande aucun calcul.',
              solution: `On choisit la forme ${{ dev: 'développée', fac: 'factorisée', can: 'canonique' }[k]}, $${F[k]}$ : ${dit}.`
            });
          },
          () => { // signes de a et de c sur la courbe
            const [sa, sc] = [pick([1, -1]), pick([1, -1])];
            const [a, al, be] = cherche(() => [sa * pick([1, 1, 2]), rnd(-3, 3), rnd(-4, 4)], ([x, y, z]) => { const c = x * y * y + z, [u, v] = cadre(x, y, z); return c * sc > 0 && Math.abs(c) <= 5 && v - u <= 8; }), t = (x, y) => `$a ${x > 0 ? '>' : '<'} 0$ et $c ${y > 0 ? '>' : '<'} 0$`;
            return qcm({
              title: 'Signes de a et de c lus sur une parabole', skill: 'Relier les coefficients à l\'allure de la parabole',
              statement: `Voici la courbe d'une fonction $f(x) = ax^2 + bx + c$.${parab(a, al, be)}Quels sont les signes de $a$ et de $c$ ?`,
              bon: t(sa, sc), faux: [
                [t(-sa, sc), 'Regarde dans quel sens la parabole est tournée : vers le haut si $a > 0$, vers le bas si $a < 0$.'],
                [t(sa, -sc), 'Le nombre $c$ est l\'image de $0$. Cherche le point de la courbe situé sur l\'axe des ordonnées.'],
                [t(-sa, -sc), 'Le sens de la parabole donne le signe de $a$. Le point situé sur l\'axe des ordonnées donne $c$, car $f(0) = c$.']],
              hint1: 'L\'un des deux signes se voit au sens de la parabole. L\'autre se lit sur l\'axe des ordonnées.', hint2: 'Calcule $f(0)$ : quel coefficient trouve-t-on ?',
              solution: `La parabole est tournée vers le ${sa > 0 ? 'haut' : 'bas'}, donc $a ${sa > 0 ? '>' : '<'} 0$.\n\nOn a $f(0) = c$ : c'est l'ordonnée du point de la courbe situé sur l'axe des ordonnées. On lit $c = ${a * al * al + be}$, donc $c ${sc > 0 ? '>' : '<'} 0$.`
            });
          },
          () => { // somme ou produit, sans les racines
            const som = pick([true, false]), [a, b, c] = cherche(() => [pick([1, 2, 3, 4, 5, -2, -3]), rnd(-9, 9, [0]), rnd(-9, 9, [0])], ([x, y, z]) => { const d = y * y - 4 * x * z; return d > 0 && !Number.isInteger(Math.sqrt(d)) && new Set([y / x, z / x, y, z].map(Math.abs)).size === (Math.abs(x) === 1 ? 2 : 4) && ![-y, z].includes(x * x); });
            const [n, p] = som ? [-b, c] : [c, -b];
            return exo({
              title: 'Somme ou produit des racines, sans les calculer', skill: 'Utiliser la somme et le produit des racines',
              statement: `Le trinôme $${poly([a, b, c])}$ a deux racines réelles $x_1$ et $x_2$. Sans les calculer, donner la valeur de $${som ? 'x_1 + x_2' : 'x_1 \\times x_2'}$.\n\n*Écrire un entier, ou une fraction irréductible comme 3/4.*`, answer: rep(n, a),
              hint1: 'Deux formules donnent la somme et le produit des racines à partir de $a$, $b$ et $c$.', hint2: `Ici, $a = ${a}$, $b = ${b}$ et $c = ${c}$. ${som ? 'La formule de la somme utilise $a$ et $b$.' : 'La formule du produit utilise $a$ et $c$.'}`,
              solution: som ? `La somme des racines est $-\\dfrac{b}{a}$. Avec $a = ${a}$ et $b = ${b}$, on trouve $x_1 + x_2 = ${fr(-b, a)}$.` : `Le produit des racines est $\\dfrac{c}{a}$. Avec $a = ${a}$ et $c = ${c}$, on trouve $x_1 \\times x_2 = ${fr(c, a)}$.`,
              fautes: [
                { a: rep(-n, a), m: som ? 'Dans la formule de la somme, il y a un signe moins devant $\\frac{b}{a}$.' : 'Le produit des racines est $\\frac{c}{a}$, sans signe moins ajouté.' },
                { a: [rep(p, a), rep(-p, a)], m: som ? 'As-tu utilisé $c$ ? C\'est le produit des racines qui dépend de $c$. On demande la somme.' : 'As-tu utilisé $b$ ? C\'est la somme des racines qui dépend de $b$. On demande le produit.' },
                ...(a === 1 ? [] : [{ a: [String(n), String(-n)], m: `Il faut diviser par $a$, qui vaut ici $${a}$.` }])]
            });
          }
        ],
        2: [
          () => { // axe de symétrie
            const k = rnd(-9, 9), v = pick(['ext', 'image', 'racine']), [s, d] = cherche(() => [rnd(-4, 7, [0]), rnd(2, 8)], ([x, y]) => Math.abs(x) !== y && x !== 2 * y && y !== 2 * x && 2 * x !== -y && 3 * Math.abs(x) !== y), [p, q] = melange([s - d, s + d]), mot = pick(['son minimum', 'son maximum']);
            const [st, rp, F] = v === 'ext' ? [`On sait que $f(${s - d}) = ${k}$ et $f(${s + d}) = ${k}$. En quelle valeur de $x$ la fonction $f$ atteint-elle son extremum ?`, s, [{ a: String(2 * s), m: 'Tu as additionné les deux nombres. L\'axe de symétrie passe au milieu : il reste une étape.' }, { a: String(d), m: 'C\'est la moitié de l\'écart entre les deux nombres. On cherche le nombre situé au milieu.' }, { a: String(2 * d), m: 'C\'est l\'écart entre les deux nombres. On cherche le nombre situé au milieu.' }]]
              : [v === 'image' ? `Elle atteint ${mot} en $${s}$, et $f(${p}) = ${k}$. Quel autre nombre a aussi pour image $${k}$ ?` : `Sa parabole a pour axe de symétrie la droite d'équation $x = ${s}$. L'une des racines de $f$ est $${p}$. Quelle est l'autre racine ?`, q,
                [{ a: String(-p), m: 'Tu as pris l\'opposé. La symétrie se fait par rapport à l\'axe de la parabole, qui n\'est pas ici l\'axe des ordonnées.' }, { a: String(s - p), m: `C'est ce qu'il faut ajouter à $${p}$ pour arriver à l'axe de symétrie. Que faire ensuite ?` }, { a: String(2 * s), m: 'Tu as doublé l\'abscisse du sommet. Il faut que cette abscisse soit au milieu des deux nombres.' }]];
            return exo({
              title: 'Deux points de même hauteur', skill: 'Utiliser l\'axe de symétrie d\'une parabole',
              statement: `**Pour aller plus loin** : soit $f$ une fonction polynôme du second degré. ${st}`, answer: String(rp),
              hint1: 'Deux points de la parabole qui ont la même hauteur sont symétriques par rapport à son axe.', hint2: 'L\'abscisse du sommet est la moyenne des abscisses de deux points de même hauteur.',
              solution: v === 'ext' ? `Les points d'abscisses $${s - d}$ et $${s + d}$ ont la même hauteur : ils sont symétriques par rapport à l'axe de la parabole.\n\nL'abscisse du sommet est leur milieu : $\\dfrac{${s - d} + ${par(s + d)}}{2} = ${s}$. L'extremum est atteint en $${s}$.`
                : `Les deux points cherchés ont la même hauteur : l'abscisse du sommet, $${s}$, est au milieu de leurs abscisses.\n\nPour aller de $${p}$ à $${s}$, on ajoute $${par(s - p)}$. On recommence : $${s} ${plus(s - p)} = ${q}$.\n\n${v === 'image' ? `L'autre nombre est $${q}$.` : `L'autre racine est $${q}$.`}`,
              fautes: F
            });
          },
          () => { // du tableau de signes à l'expression
            const cas = pick([2, 2, 1, 0]), a = pick([1, -1, 2, -2, 3, -3]), S = (x) => (x > 0 ? '+' : '-'), Q = 'Voici le tableau de signes d\'une fonction polynôme du second degré $f$.';
            const MA = 'Regarde le signe de $f(x)$ quand $x$ est très grand : c\'est le signe de $a$.', MR = 'Cette expression ne s\'annule pas aux mêmes nombres que dans le tableau. Remplace $x$ par ces nombres.', M2 = 'Vérifie deux choses : les nombres où l\'expression s\'annule, puis son signe quand $x$ est très grand.';
            let x, l, E, sol;
            if (cas === 2) { const [u, v] = cherche(() => [rnd(-7, 5), rnd(-4, 8)], ([m, n]) => m < n && m !== -n); x = ['-∞', String(u), String(v), '+∞']; l = [S(a), '0', S(-a), '0', S(a)]; E = [fac(a, u, v), fac(-a, u, v), fac(a, -u, -v), fac(-a, -u, -v)]; sol = `$f$ s'annule en $${u}$ et en $${v}$, donc $f(x) = a${fac(1, u, v)}$. À l'extérieur des racines, $f(x)$ est ${a > 0 ? 'positif, donc $a > 0$' : 'négatif, donc $a < 0$'}.`; }
            else if (cas === 1) { const u = rnd(-8, 8, [0]); x = ['-∞', String(u), '+∞']; l = [S(a), '0', S(a)]; E = [can(a, u, 0), can(-a, u, 0), can(a, -u, 0), can(-a, -u, 0)]; sol = `$f$ s'annule seulement en $${u}$ : c'est une racine double, donc $f(x) = a${lin(u)}^2$. Ailleurs, $f(x)$ est ${a > 0 ? 'positif, donc $a > 0$' : 'négatif, donc $a < 0$'}.`; }
            else { const [u, k] = [rnd(-6, 6, [0]), rnd(1, 9)]; x = ['-∞', '+∞']; l = [S(a)]; E = [can(a, u, S(a) === '+' ? k : -k), can(-a, u, S(a) === '+' ? -k : k), can(a, u, S(a) === '+' ? -k : k), can(-a, u, S(a) === '+' ? k : -k)]; sol = `$f(x)$ est toujours strictement ${a > 0 ? 'positif' : 'négatif'}. Dans $${E[0]}$, le terme en carré est toujours ${a > 0 ? 'positif' : 'négatif'} ou nul, et on ${a > 0 ? 'ajoute' : 'retire'} $${k}$ : le résultat ne s'annule jamais.`; }
            return qcm({
              title: 'Du tableau de signes à l\'expression', skill: 'Relier le signe d\'un trinôme à son expression',
              statement: `${Q}\n\n${signes({ x, lignes: [['f(x)', ...l]] })}\n\nQuelle peut être l'expression de $f(x)$ ?`, bon: `$${E[0]}$`,
              faux: cas ? [[`$${E[1]}$`, MA], [`$${E[2]}$`, MR], [`$${E[3]}$`, M2]] : [[`$${E[1]}$`, 'Remplace $x$ par le nombre qui annule le carré : le résultat a-t-il le signe du tableau ?'], [`$${E[2]}$`, 'Remplace $x$ par le nombre qui annule le carré, puis par un très grand nombre : a-t-on toujours le même signe ?'], [`$${E[3]}$`, 'Remplace $x$ par un très grand nombre : le résultat a-t-il le signe du tableau ?']],
              hint1: 'Lis d\'abord où $f(x)$ s\'annule, s\'il s\'annule. Regarde ensuite son signe pour les grandes valeurs de $x$.', hint2: 'Pour les très grandes valeurs de $x$, le trinôme a le signe de $a$, le nombre placé devant le carré ou le produit.',
              solution: `${sol}\n\nLa seule expression qui convient est $${E[0]}$.`
            });
          },
          () => { // constante manquante
            const [a, al, c] = cherche(() => [pick([1, 1, 2, 2, 3, -2]), rnd(-6, 6, [0]), rnd(-12, 15, [0])], ([x, y, z]) => { const k = y * y, L = [z - x * k, z, z + x * k, -x * k].concat(x === 1 ? [] : [z - k]); return new Set(L).size === L.length; }), be = c - a * al * al;
            return exo({
              title: 'Constante manquante dans une forme canonique', skill: 'Compléter un carré',
              statement: `Pour tout réel $x$, on a l'égalité :\n\n$$${poly([a, -2 * a * al, c])} = ${can(a, al, 0)} + \\square$$\n\nQuel nombre se cache derrière $\\square$ ?`, answer: String(be),
              hint1: `Développe $${can(a, al, 0)}$. Quelle constante obtient-on ?`, hint2: `$${lin(al)}^2 = ${poly([1, -2 * al, al * al])}$${a === 1 ? '' : `, et tout est multiplié par $${a}$`}. Que faut-il ajouter pour arriver à $${c}$ ?`,
              solution: `On développe le carré : $${can(a, al, 0)} = ${poly([a, -2 * a * al, a * al * al])}$.\n\nLa constante est $${a * al * al}$, et on veut $${c}$. Le nombre caché est $${c} - ${par(a * al * al)} = ${be}$.`,
              fautes: [
                { a: String(c), m: 'C\'est la constante de départ. Le carré, une fois développé, apporte aussi une constante : il faut en tenir compte.' },
                ...(a === 1 ? [] : [{ a: String(c - al * al), m: `Le nombre placé devant le carré multiplie toute la parenthèse développée, y compris $${al * al}$.` }]),
                { a: String(c + a * al * al), m: 'Tu as ajouté la constante apportée par le carré. Il faut au contraire la compenser.' },
                { a: String(-a * al * al), m: `Tu as compensé la constante du carré. Il reste à tenir compte de $${c}$.` }]
            });
          },
          () => { // trajectoire
            const saut = pick([0, 0, 1, 2]), [u, v, k] = saut === 0 ? pick([[-2, 12, 0.1], [-2, 10, 0.1], [-1, 15, 0.1], [-3, 7, 0.1], [-1, 9, 0.2], [-2, 6, 0.2], [-1, 11, 0.2], [-1, 7, 0.25], [-3, 9, 0.05], [-2, 14, 0.05], [-1, 13, 0.1], [-2, 8, 0.1]]) : saut === 1 ? pick([[0, 4, 0.75], [0, 6, 0.25], [0, 8, 0.2], [0, 10, 0.15], [0, 12, 0.1], [0, 14, 0.1]]) : pick([[0, 4, 0.75], [0, 6, 0.3], [0, 6, 0.25], [0, 8, 0.2], [0, 8, 0.15]]);
            const m = (u + v) / 2, H = Math.round(k * (m - u) * (v - m) * 100) / 100, ou = pick([true, false, false]), h = (x) => rep(Math.round(k * (x - u) * (v - x) * 100) / 100);
            const quoi = [['Un joueur lance un ballon. Quand le ballon est à $x$ mètres du joueur, mesurés au sol, sa hauteur en mètres est', 'du ballon', 'du joueur', 'le ballon'], ['Un jet d\'eau sort du sol. À $x$ mètres de la buse, la hauteur de l\'eau en mètres est', 'de l\'eau', 'de la buse', 'l\'eau'], ['Un dauphin saute hors de l\'eau. À $x$ mètres de son point de sortie, sa hauteur au-dessus de l\'eau, en mètres, est', 'du dauphin', 'du point de sortie', 'le dauphin']][saut];
            return exo({
              title: 'Point culminant d\'une trajectoire', skill: 'Trouver le sommet à partir de la forme factorisée',
              statement: `${quoi[0]}\n\n$$h(x) = -${nb(k)}${u === 0 ? lin(0) + lin(v) : lin(u) + lin(v)}$$\n\n${ou ? `À quelle distance ${quoi[2]}, mesurée horizontalement, la hauteur est-elle maximale ? Répondre en mètres.` : `Quelle est la hauteur maximale ${quoi[1]}, en mètres ?`}`, answer: ou ? rep(m) : rep(H),
              hint1: 'La parabole est symétrique : où se trouve son sommet par rapport aux deux racines ?', hint2: `Les racines de $h$ sont $${u}$ et $${v}$. ${ou ? 'Le sommet est à mi-chemin.' : 'Trouve l\'abscisse du sommet, puis calcule son image.'}`,
              solution: `Les racines de $h$ sont $${u}$ et $${v}$. L'abscisse du sommet est leur milieu : $\\dfrac{${u} + ${v}}{2} = ${nb(m)}$.\n\n${ou ? `La hauteur est maximale à $${nb(m)}$ m ${quoi[2]}.` : `On calcule son image :\n\n$$h(${nb(m)}) = -${nb(k)} \\times ${nb(m - u)} \\times ${par(m - v)} = ${nb(H)}$$\n\nLa hauteur maximale est $${nb(H)}$ m.`}`,
              fautes: ou ? [{ a: rep(v), m: `À cette distance, la hauteur est nulle : ${quoi[3]} est retombé${saut === 1 ? 'e' : ''}.` }, ...(u ? [{ a: rep(v / 2), m: 'Tu as pris la moitié d\'une racine. Le sommet est au milieu des deux racines, et aucune des deux n\'est $0$.' }] : []), ...(u ? [{ a: rep((v - u) / 2), m: 'C\'est la moitié de l\'écart entre les racines. Pour trouver le milieu, fais leur moyenne, avec leurs signes.' }] : [])]
                : [{ a: rep(m), m: 'C\'est la distance horizontale à laquelle se trouve le sommet. On demande une hauteur : il reste un calcul.' }, ...(u ? [{ a: h(0), m: 'C\'est la hauteur au départ, pour $x = 0$. Cherche le sommet de la parabole.' }, { a: h(v / 2), m: 'Tu as pris la moitié d\'une racine comme abscisse du sommet. Le sommet est au milieu des **deux** racines.' }] : []), { a: rep(Math.round(H / k * 100) / 100), m: 'As-tu multiplié par le nombre placé devant le produit ?' }]
            });
          }
        ],
        3: [
          () => { // position de la parabole
            const sa = pick([1, -1]), sd = pick([1, 0, -1]), D = { '1,1': 'La parabole passe **en dessous** de l\'axe entre deux points, et reste au-dessus ailleurs.', '-1,1': 'La parabole passe **au-dessus** de l\'axe entre deux points, et reste en dessous ailleurs.', '1,0': 'La parabole touche l\'axe en un seul point, et reste **au-dessus** ailleurs.', '-1,0': 'La parabole touche l\'axe en un seul point, et reste **en dessous** ailleurs.', '1,-1': 'La parabole est toujours strictement **au-dessus** de l\'axe.', '-1,-1': 'La parabole est toujours strictement **en dessous** de l\'axe.' };
            const [a, b, c] = cherche(() => { const x = sa * rnd(1, 4), al = rnd(-4, 4, [0]); return sd ? [x, rnd(-9, 9, [0]), rnd(-9, 9, [0])] : [x, -2 * x * al, x * al * al]; }, ([x, y, z]) => Math.sign(y * y - 4 * x * z) === sd), d = b * b - 4 * a * c, brut = (t) => t.replace(/\*\*/g, '');
            const MA = 'Loin de son sommet, la parabole est du côté indiqué par le signe de $a$. Vérifie ce signe.', MD = 'Combien y a-t-il de points communs avec l\'axe ? Le signe de $\\Delta$ le dit : refais ce calcul.';
            const cle = `${sa},${sd}`, faux = [`${-sa},${sd}`, ...melange(Object.keys(D).filter((k) => !k.endsWith(`,${sd}`)))];
            return qcm({
              title: 'Position d\'une parabole par rapport à l\'axe', skill: 'Utiliser les signes de a et du discriminant',
              statement: `Sans tracer la courbe, dire comment la parabole d'équation $y = ${poly([a, b, c])}$ est placée par rapport à l'axe des abscisses.`,
              bon: brut(D[cle]), faux: faux.map((k) => [brut(D[k]), k.endsWith(`,${sd}`) ? MA : k.startsWith(`${sa},`) ? MD : 'Vérifie deux choses : le nombre de points communs avec l\'axe, puis le sens de la parabole.']),
              hint1: 'Deux signes suffisent : celui de $a$ et celui de $\\Delta$. Que dit chacun d\'eux ?', hint2: `$\\Delta = ${par(b)}^2 - 4 \\times ${par(a)} \\times ${par(c)}$. Calcule-le, puis regarde le signe de $a = ${a}$.`,
              solution: `$\\Delta = ${par(b)}^2 - 4 \\times ${par(a)} \\times ${par(c)} = ${d}$. ${d > 0 ? 'Il y a deux racines : la parabole coupe l\'axe en deux points.' : d === 0 ? 'Il y a une seule racine : la parabole touche l\'axe en un point.' : 'Il n\'y a pas de racine : la parabole ne rencontre pas l\'axe.'}\n\n$a = ${a}$ est ${a > 0 ? 'positif : la parabole est tournée vers le haut' : 'négatif : la parabole est tournée vers le bas'}.\n\n${D[cle]}`
            });
          },
          () => { // négation d'une proposition quantifiée
            const tout = pick([true, false]), OP = [['>', '\\leqslant', '<'], ['\\geqslant', '<', '\\leqslant'], ['<', '\\geqslant', '>'], ['\\leqslant', '>', '\\geqslant']], [op, non, sym] = pick(OP);
            const [a, al, be] = cherche(() => [pick([1, 1, -1, 2]), rnd(-4, 4, [0]), rnd(-4, 4)], ([, , z]) => z !== 0 || pick([true, false])), t = poly([a, -2 * a * al, a * al * al + be]);
            const Q = (x, r) => `« ${x ? 'Pour tout réel' : 'Il existe un réel'} $x$${x ? ',' : ' tel que'} $${t} ${r} 0$ »`, juge = (r) => { const large = /slant/.test(r), sup = />|geq/.test(r), dans = sup === a > 0; return dans ? [large ? be * a >= 0 : be * a > 0, true] : [false, large ? be * a <= 0 : be * a < 0]; }; // [vrai pour tout x, vrai pour un x]
            const vraie = juge(op)[tout ? 0 : 1];
            return qcm({
              title: 'Nier une proposition quantifiée', skill: 'Formuler la négation d\'une proposition quantifiée',
              statement: `Voici une proposition, qui peut être vraie ou fausse :\n\n${Q(tout, op)}\n\nQuelle est sa négation ?`, bon: Q(!tout, non),
              faux: melange([
                [Q(tout, non), `Tu as nié l'inégalité, mais les premiers mots n'ont pas changé. ${tout ? 'Pour qu\'un « pour tout » soit faux, un seul contre-exemple suffit.' : 'Dire qu\'aucun nombre ne convient, c\'est parler de tous les réels.'}`],
                [Q(!tout, sym), 'Regarde le cas où le trinôme vaut $0$ : une proposition et sa négation ne peuvent être ni vraies ni fausses ensemble.'],
                [Q(!tout, op), 'Les premiers mots ont changé, mais pas l\'inégalité. Il faut la nier aussi.'],
                [Q(tout, sym), 'Les premiers mots n\'ont pas changé. Demande-toi ce qu\'il faut trouver pour montrer que la proposition est fausse.']]),
              hint1: 'La négation est vraie exactement quand la proposition est fausse. Deux choses changent.', hint2: `Quel est le contraire de « ${tout ? 'tous les réels conviennent' : 'au moins un réel convient'} » ? Et celui de « $${op} 0$ » ?`,
              solution: `Le contraire de « ${tout ? 'pour tout' : 'il existe'} » est « ${tout ? 'il existe' : 'pour tout'} », et le contraire de « $${op} 0$ » est « $${non} 0$ ». La négation est donc :\n\n${Q(!tout, non)}\n\nLa forme canonique $${can(a, al, be)}$ montre que c'est ${vraie ? 'la proposition de départ qui est vraie' : 'la négation qui est vraie'}.`
            });
          },
          () => { // une inéquation mal résolue
            const k = rnd(1, 4), [A, B, C0] = pick([[1, 5, 6], [2, 5, 3], [3, 5, 2], [1, 10, 24], [2, 10, 12], [3, 10, 8], [1, 13, 30], [2, 13, 15], [3, 13, 10]]), g = pick([1, 1, -1]), [a, b, c] = [g * A, pick([1, -1]) * B, pick([1, -1]) * C0];
            const D = b * b - 4 * a * c, D1 = k === 1 ? b * b + 4 * a * c : D, e = Math.sqrt(D1), sb = k === 2 ? b : -b, rac = [[sb - e, 2 * a], [sb + e, 2 * a]].sort((x, y) => x[0] / x[1] - y[0] / y[1]), [u, v] = rac.map(([n, d]) => fr(n, d));
            const [op, large, pos] = pick([['>', false, true], ['<', false, false], ['\\geqslant', true, true], ['\\leqslant', true, false]]), p = nom0(), dedans = (a > 0) !== pos, choix = k === 3 ? !dedans : dedans, f = k === 4 ? !large : large;
            const M = 'On cherche la **première** ligne fausse. Refais chaque ligne à partir de ce qui précède : est-ce bien celle-ci qui contient l\'erreur ?';
            return exo({
              title: 'Une inéquation mal résolue', skill: 'Contrôler la résolution d\'une inéquation',
              statement: `${p} résout l'inéquation $${poly([a, b, c])} ${op} 0$. Une erreur s'est glissée dans son travail.\n\n**Ligne 1** : $\\Delta = ${D1}$\n\n**Ligne 2** : les racines sont $${u}$ et $${v}$.\n\n**Ligne 3** : le trinôme est ${pos ? 'positif' : 'négatif'} ${choix ? 'entre les racines' : 'à l\'extérieur des racines'}.\n\n**Ligne 4** : $S = ${choix ? `${f ? '[' : ']'}${u} ; ${v}${f ? ']' : '['}` : `]-\\infty ; ${u}${f ? ']' : '['} \\cup ${f ? '[' : ']'}${v} ; +\\infty[`}$\n\nQuelle est la première ligne fausse ?\n\n*Écrire seulement son numéro.*`, answer: String(k),
              hint1: 'Contrôle dans l\'ordre : le discriminant, les racines, le signe, puis les crochets.', hint2: 'On contrôle une racine en remplaçant $x$ par sa valeur : le trinôme doit valoir $0$. On contrôle un signe avec $x = 0$.',
              solution: `La première ligne fausse est la ligne $${k}$.\n\n${[`$\\Delta = ${par(b)}^2 - 4 \\times ${par(a)} \\times ${par(c)} = ${D}$, et non $${D1}$.`, `Les formules commencent par $-b$, donc par $${-b}$. Les racines sont $${fr(rac[1][0] * -1, rac[1][1])}$ et $${fr(rac[0][0] * -1, rac[0][1])}$ : les signes ont été oubliés.`, `$a = ${a}$ est ${a > 0 ? 'positif' : 'négatif'}. Le trinôme est donc ${a > 0 ? 'positif' : 'négatif'} à l'extérieur des racines, et ${a > 0 ? 'négatif' : 'positif'} entre elles.`, `Pour les racines, le trinôme vaut $0$. L'inégalité est ${large ? 'large : les racines sont des solutions, les crochets les contiennent' : 'stricte : les racines ne sont pas des solutions, les crochets les excluent'}.`][k - 1]}`,
              fautes: [1, 2, 3, 4].filter((n) => n !== k).map((n) => ({ a: String(n), m: M }))
            });
          },
          () => { // programme qui compte des entiers
            const [a, u, v, op, F, n] = cherche(() => {
              const x = pick([1, 1, -1, 2]), r = rnd(-7, 4), s = r + rnd(3, 8), o = pick(['<', '<=', '>', '>=']), ok = { '<': (y) => y < 0, '<=': (y) => y <= 0, '>': (y) => y > 0, '>=': (y) => y >= 0 }, f = (t) => x * (t - r) * (t - s), nbre = (g, fin = 10) => { let c = 0; for (let t = -10; t <= fin; t++) if (g(f(t))) c++; return c; };
              const lar = o.length > 1 ? o[0] : `${o}=`; return [x, r, s, o, [nbre(ok[lar]), 21 - nbre(ok[o]), nbre(ok[o], 11), s - r], nbre(ok[o])];
            }, ([, x, y, , L, m]) => y <= 8 && x !== -y && new Set([m, L[0], L[1], L[3]]).size === 4 && (L[2] === m || !L.filter((_, i) => i !== 2).includes(L[2])));
            const [b, c] = [-a * (u + v), a * u * v], t = (k, s) => (k ? ` ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 && s ? '' : Math.abs(k) + (s ? '*' : '')}${s}` : ''), dehors = />/.test(op) === a > 0;
            return exo({
              title: 'Programme qui compte des entiers', skill: 'Lire un programme et utiliser le signe d\'un trinôme',
              statement: `Voici un programme en Python.${programme(['def f(x):', `    return ${a === 1 ? '' : a === -1 ? '-' : `${a}*`}x**2${t(b, 'x')}${t(c, '')}`, '', 'n = 0', 'for x in range(-10, 11):', `    if f(x) ${op} 0:`, '        n = n + 1', 'print(n)'], 'python')}Quel nombre affiche-t-il ?`, answer: String(n),
              hint1: 'La variable $n$ augmente de $1$ pour certains entiers. Lesquels ? Dans quel intervalle les cherche-t-on ?', hint2: `Les racines du trinôme sont $${u}$ et $${v}$. \`range(-10, 11)\` parcourt les entiers de $-10$ à $10$.`,
              solution: `Le programme compte les entiers $x$, de $-10$ à $10$, tels que $f(x) ${op.replace('<=', '\\leqslant').replace('>=', '\\geqslant')} 0$.\n\nLes racines de $f$ sont $${u}$ et $${v}$, et $a = ${a} ${a > 0 ? '>' : '<'} 0$. Les entiers cherchés sont ${dehors ? 'à l\'extérieur des racines' : 'entre les racines'}, racines ${op.length > 1 ? 'comprises' : 'exclues'}.\n\n${dehors ? `De $-10$ à $${op.length > 1 ? u : u - 1}$, il y en a $${(op.length > 1 ? u : u - 1) + 11}$. De $${op.length > 1 ? v : v + 1}$ à $10$, il y en a $${11 - (op.length > 1 ? v : v + 1)}$.` : `Ce sont les entiers de $${op.length > 1 ? u : u + 1}$ à $${op.length > 1 ? v : v - 1}$.`} Le programme affiche $${n}$.`,
              fautes: [
                { a: String(F[0]), m: `Regarde ce qui se passe pour les racines : $f(x)$ vaut $0$. La condition \`f(x) ${op} 0\` est-elle vérifiée ?` },
                { a: String(F[1]), m: 'Tu as compté les autres entiers. Teste un entier placé entre les racines : la condition du programme est-elle vérifiée ?' },
                { a: String(F[3]), m: 'C\'est l\'écart entre les deux racines. Compte plutôt un par un les entiers qui vérifient la condition.' },
                ...(F[2] === n ? [] : [{ a: String(F[2]), m: '`range(-10, 11)` s\'arrête avant $11$ : le dernier entier testé est $10$.' }])]
            });
          }
        ],
        4: [
          () => { // carré dans un carré
            const [c, x] = cherche(() => [rnd(7, 20), rnd(1, 8, [2])], ([m, n]) => 2 * n < m && m !== 3 * n && n !== (m - 2 * n)), min = pick([false, false, true]), K = x * x + (c - x) * (c - x), t = c * 0.3;
            const P = plan({ A: [0, 0], B: [c, 0], C: [c, c], D: [0, c], M: [t, 0], N: [c, t], P: [c - t, c], Q: [0, c - t] }, 200, 200), g = [100, 100];
            const F = fig('Carré ABCD. M est sur le côté AB, N sur BC, P sur CD et Q sur DA. Les longueurs AM, BN, CP et DQ sont égales et notées x. Le quadrilatère MNPQ, colorié, est un carré incliné.',
              polygone([P.A, P.B, P.C, P.D], { w: 2 }) + polygone([P.M, P.N, P.P, P.Q], { fond: C.bleu, f: 0.2, c: C.bleu, w: 2 }) + ['A', 'B', 'C', 'D', 'M', 'N', 'P', 'Q'].map((s) => nom(P[s], s, g)).join('') + cote(P.A, P.M, 'x', P.D) + cote(P.B, P.N, 'x', P.A) + cote(P.C, P.P, 'x', P.B) + cote(P.D, P.Q, 'x', P.C));
            const s0 = `$ABCD$ est un carré de côté $${c}$ cm. On place $M$, $N$, $P$ et $Q$ sur ses côtés, avec $AM = BN = CP = DQ = x$ (en cm). Alors $MNPQ$ est un carré.${F}*La figure n'est pas en vraie grandeur.*\n\n`;
            const s1 = `Chaque triangle rectangle a pour aire $\\dfrac{x(${c} - x)}{2}$, en cm². L'aire de $MNPQ$ est celle du grand carré moins celle des quatre triangles :\n\n$$\\begin{aligned} &${c}^2 - 2x(${c} - x) \\\\ &\\quad = 2x^2 - ${2 * c}x + ${c * c} \\end{aligned}$$\n\n`;
            return exo({
              title: 'Un carré dans un carré', skill: 'Mettre en équation un problème de géométrie',
              statement: s0 + (min ? 'Quelle est la plus petite aire possible pour $MNPQ$, en cm² ?' : `L'aire de $MNPQ$ est égale à $${K}$ cm². Quelle est la **plus petite** valeur possible de $x$ ?`), answer: min ? rep(c * c / 2) : String(x),
              hint1: 'Calcule l\'aire d\'un des quatre triangles rectangles en fonction de $x$. Que reste-t-il quand on les retire tous ?', hint2: `L'aire de $MNPQ$ est $${c}^2 - 2x(${c} - x)$, soit $2x^2 - ${2 * c}x + ${c * c}$.`,
              solution: s1 + (min ? `Le coefficient de $x^2$ est positif : l'aire est minimale pour $x = \\dfrac{${2 * c}}{2 \\times 2} = ${nb(c / 2)}$. Elle vaut alors $2 \\times ${nb(c / 2)}^2 - ${2 * c} \\times ${nb(c / 2)} + ${c * c} = ${nb(c * c / 2)}$.\n\nLa plus petite aire est $${nb(c * c / 2)}$ cm², quand $M$, $N$, $P$ et $Q$ sont les milieux des côtés.`
                : `On veut que cette aire soit égale à $${K}$, donc $2x^2 - ${2 * c}x + ${c * c - K} = 0$, soit $x^2 - ${c}x + ${(c * c - K) / 2} = 0$.\n\n$\\Delta = ${c * c} - ${2 * (c * c - K)} = ${(c - 2 * x) ** 2}$, et les racines sont $${x}$ et $${c - x}$. Les deux conviennent, car elles sont entre $0$ et $${c}$. La plus petite est $${x}$ cm.`),
              fautes: min ? [{ a: rep(c, 2), m: 'C\'est la valeur de $x$ qui rend l\'aire minimale. On demande l\'aire elle-même : il reste un calcul.' }, { a: String(c * c), m: 'C\'est l\'aire du grand carré. Les quatre triangles prennent de la place dès que $x$ n\'est pas nul.' }, { a: rep(c * c, 4), m: 'Si $M$ est au milieu de $[AB]$, combien de triangles retire-t-on, et quelle est l\'aire de chacun ?' }]
                : [{ a: String(c - x), m: 'Cette valeur vérifie bien l\'équation. Relis la question : est-ce celle qui est demandée ?' }, { a: rep(c * c - K, 4), m: 'C\'est l\'aire d\'un seul des quatre triangles, en cm². On demande la longueur $x$.' }, { a: `${x};${c - x}`, m: 'Tu as résolu l\'équation. Relis la question : une seule valeur est demandée.' }]
            });
          },
          () => { // toujours du même signe
            const cas = pick(['m', 'm', 'c', 'c']), s = pick([1, -1]), large = pick([true, false]), [a, t] = cherche(() => [pick([1, 1, 2, 3]), rnd(1, 7)], ([x, y]) => x * y > 1 && x * y !== 2 && (cas === 'm' ? x * y <= 12 : x * y * y <= 50 && y > 1)), g = large ? '[' : ']', d = large ? ']' : '[';
            const op = `${s > 0 ? '>' : '<'}`.replace('>', large ? '\\geqslant' : '>').replace('<', large ? '\\leqslant' : '<'), sens = `strictement ${s > 0 ? 'positif' : 'négatif'}`;
            const CONS = '\n\n*Répondre par un intervalle, par exemple $]-1 ; 4]$ ou $]7 ; +\\infty[$.*', H = 'Pour qu\'un trinôme garde toujours le même signe, combien de racines peut-il avoir ? Traduis cela avec $\\Delta$.', cond = large ? '\\Delta \\leqslant 0' : '\\Delta < 0', fin = `Le coefficient de $x^2$ est ${s > 0 ? 'positif' : 'négatif'}. Le trinôme est donc ${large ? `${s > 0 ? 'positif' : 'négatif'} ou nul` : sens} pour tout réel $x$ si et seulement si $${cond}$.`;
            const T = 'Toujours du même signe', K = 'Utiliser le discriminant avec un paramètre', signe = pick([1, -1]);
            if (cas === 'm') {
              const n = 2 * a * t, c = a * t * t;
              return exo({
                title: T, skill: K, answerType: 'intervalle', statement: `Pour quelles valeurs du réel $m$ a-t-on $${co(s * a)}x^2 + mx ${plus(s * c)} ${op} 0$ pour **tout** réel $x$ ?${CONS}`, answer: `${g}${-n};${n}${d}`, hint1: H, hint2: `$\\Delta = m^2 - 4 \\times ${par(s * a)} \\times ${par(s * c)} = m^2 - ${n * n}$.`,
                solution: `${fin}\n\n$\\Delta = m^2 - 4 \\times ${par(s * a)} \\times ${par(s * c)} = m^2 - ${n * n}$. On veut $m^2 ${large ? '\\leqslant' : '<'} ${n * n}$, c'est-à-dire $m$ entre $${-n}$ et $${n}$.\n\nL'ensemble cherché est $${g}${-n} ; ${n}${d}$.`,
                fautes: [{ a: `${large ? ']' : '['}${-n};${n}${large ? '[' : ']'}`, m: 'Que se passe-t-il quand $\\Delta = 0$ ? Le trinôme s\'annule une fois : est-ce permis par l\'inégalité ?' }, { a: [`]-∞;${-n}[∪]${n};+∞[`, `]-∞;${-n}]∪[${n};+∞[`], m: 'Teste une valeur de $m$ de ton ensemble : $\\Delta$ est-il négatif ? Avec deux racines, le trinôme change de signe.' }, { a: [`]${-n * n};${n * n}[`, `[${-n * n};${n * n}]`], m: 'Tu as gardé la valeur de $m^2$. Cherche les nombres dont le carré est plus petit que cette valeur.' }, { a: [`]-∞;${n}[`, `]-∞;${n}]`], m: 'Teste $m = -1\\,000$ : que vaut $m^2$ ? Pense aux nombres négatifs.' }]
              });
            }
            const b = signe * 2 * a * t, n = s * a * t * t, I = (x, h) => (s > 0 ? `${h ? '[' : ']'}${x};+∞[` : `]-∞;${x}${h ? ']' : '['}`), J = (x, h) => (s > 0 ? `]-∞;${x}${h ? ']' : '['}` : `${h ? '[' : ']'}${x};+∞[`);
            return exo({
              title: T, skill: K, answerType: 'intervalle', statement: `Pour quelles valeurs du réel $m$ a-t-on $${poly([s * a, b])} + m ${op} 0$ pour **tout** réel $x$ ?${CONS}`.replace(/\$(-?\d*)x ([+-]) (\d+) \+ m/, (_, p, q, w) => `$${p}x^2 ${q} ${w}x + m`), answer: I(n, large), hint1: H, hint2: `$\\Delta = ${par(b)}^2 - 4 \\times ${par(s * a)} \\times m = ${b * b} ${plus(-4 * s * a)}m$.`,
              solution: `${fin}\n\n$\\Delta = ${b * b} ${plus(-4 * s * a)}m$. On résout $${b * b} ${plus(-4 * s * a)}m ${large ? '\\leqslant' : '<'} 0$ : on trouve $m ${s > 0 ? (large ? '\\geqslant' : '>') : large ? '\\leqslant' : '<'} ${n}$.\n\nL'ensemble cherché est $${I(n, large).replace(';', ' ; ').replace('∞', '\\infty')}$.`,
              fautes: [{ a: I(n, !large), m: 'Que se passe-t-il quand $\\Delta = 0$ ? Le trinôme s\'annule une fois : est-ce permis par l\'inégalité ?' }, { a: [J(n, large), J(n, !large)], m: 'Teste une valeur de $m$ de ton intervalle : $\\Delta$ est-il négatif ? Quand on divise par un nombre négatif, le sens de l\'inégalité change.' }, { a: [I(-n, large), I(-n, !large), J(-n, large), J(-n, !large)], m: 'Remplace $m$ par la borne de ton intervalle : $\\Delta$ devrait être nul. Revois les signes.' }]
            });
          },
          () => { // nécessaire, suffisante
            const k = rnd(1, 5), z = pick([1, -1]) * k, type = pick(['S', 'N', 'E', 'O']), im = (x) => `$T(${x})`;
            const [A, B, why] = pick({
              S: [['$c < 0$', '$T$ a deux racines distinctes', 'Si $c < 0$, alors $\\Delta = b^2 - 4c > 0$ : la condition suffit. Mais $x^2 - 3x + 2$ a deux racines, $1$ et $2$, avec $c = 2$ : elle n\'est pas nécessaire.'],
                [`${im(z)} < 0$`, '$T$ a deux racines distinctes', `Comme $a = 1 > 0$, un trinôme sans racine, ou avec une racine double, n'est jamais strictement négatif : la condition suffit. Mais $(x ${plus(-z - 1)})(x ${plus(-z - 2)})$ a deux racines et vaut $2$ pour $x = ${z}$ : elle n'est pas nécessaire.`.replace('(x + 0)', 'x')],
                [`${im(z)} = 0$`, '$T$ a au moins une racine réelle', `La condition dit que $${z}$ est une racine : elle suffit. Mais un trinôme peut avoir une autre racine, comme $(x ${plus(-z - 6)})^2$ : elle n'est pas nécessaire.`],
                ['$c > b^2$', '$T$ n\'a aucune racine réelle', 'Si $c > b^2$, alors $c > 0$ et $4c > c > b^2$, donc $\\Delta < 0$ : la condition suffit. Mais $x^2 + 2x + 3$ n\'a pas de racine ($\\Delta = -8$), alors que $3 < 2^2$ : elle n\'est pas nécessaire.']],
              N: [['$c > 0$', '$T$ n\'a aucune racine réelle', 'Si $\\Delta < 0$, alors $4c > b^2 \\geqslant 0$, donc $c > 0$ : la condition est nécessaire. Mais $x^2 - 3x + 2$ a deux racines avec $c = 2 > 0$ : elle ne suffit pas.'],
                [`${im(z)} > 0$`, 'pour tout réel $x$, $T(x) > 0$', `Si $T(x) > 0$ pour tout réel $x$, c'est vrai en particulier pour $x = ${z}$ : la condition est nécessaire. Mais $(x ${plus(-z - 1)})(x ${plus(-z - 2)})$ vaut $2$ pour $x = ${z}$ et s'annule ailleurs : elle ne suffit pas.`.replace('(x + 0)', 'x')],
                ['$b > 0$ et $c > 0$', '$T$ a deux racines strictement négatives', 'Si les deux racines sont négatives, leur somme $-b$ est négative et leur produit $c$ est positif : la condition est nécessaire. Mais $x^2 + x + 1$ n\'a aucune racine ($\\Delta = -3$) : elle ne suffit pas.']],
              E: [['$b^2 > 4c$', '$T$ a deux racines distinctes', 'Ici, $\\Delta = b^2 - 4c$. La condition équivaut à $\\Delta > 0$, donc à l\'existence de deux racines distinctes.'],
                [`${im(0)} = T(${2 * z})$`, `$b = ${-2 * z}$`, `On a $T(0) = c$ et $T(${2 * z}) = ${4 * z * z} ${plus(2 * z)}b + c$. Ces nombres sont égaux si et seulement si $${2 * z}b = ${-4 * z * z}$, soit $b = ${-2 * z}$.`],
                ['$c = \\dfrac{b^2}{4}$', '$T$ a une seule racine réelle', 'Ici, $\\Delta = b^2 - 4c$. La condition équivaut à $\\Delta = 0$, donc à l\'existence d\'une seule racine.'],
                [`${im(z)} = 0$`, `$${z * z} ${z < 0 ? '-' : '+'} ${k === 1 ? '' : k}b + c = 0$`, `On calcule $T(${z}) = ${z * z} ${z < 0 ? '-' : '+'} ${k === 1 ? '' : k}b + c$. Les deux phrases disent la même chose.`]],
              O: [['$b = 0$', '$T$ a une seule racine réelle', 'Avec $b = 0$, $x^2 + 1$ n\'a pas de racine : la condition ne suffit pas. Et $(x + 1)^2 = x^2 + 2x + 1$ a une seule racine avec $b = 2$ : elle n\'est pas nécessaire.'],
                ['$b > 0$', '$T$ a deux racines distinctes', '$x^2 + x + 1$ n\'a aucune racine, avec $b = 1 > 0$ : la condition ne suffit pas. Et $x^2 - 3x + 2$ a deux racines avec $b = -3$ : elle n\'est pas nécessaire.'],
                [`$c > ${k}$`, '$T$ a au moins une racine réelle', `$x^2 + ${k + 1}$ n'a aucune racine : la condition ne suffit pas. Et $x^2 - 1$ a deux racines avec $c = -1$ : elle n'est pas nécessaire.`],
                [`$b < ${-k}$`, '$T$ n\'a aucune racine réelle', `$x^2 - ${k + 1}x$ a deux racines, $0$ et $${k + 1}$ : la condition ne suffit pas. Et $x^2 + 1$ n'a aucune racine avec $b = 0$ : elle n'est pas nécessaire.`]]
            }[type]);
            const L = { S: 'Elle est suffisante, mais pas nécessaire.', N: 'Elle est nécessaire, mais pas suffisante.', E: 'Elle est nécessaire et suffisante.', O: 'Elle n\'est ni nécessaire ni suffisante.' };
            const M = { S: 'Fais deux essais : un trinôme qui vérifie la condition, puis un trinôme qui vérifie la conclusion. À chaque fois, l\'autre partie est-elle forcément vraie ?', N: '« Nécessaire » veut dire : sans elle, la conclusion est impossible. « Suffisante » veut dire : elle entraîne la conclusion. Teste les deux sens.', E: 'Il faudrait deux implications vraies, dans un sens et dans l\'autre. Cherche des valeurs de $b$ et de $c$ pour tester chacune.', O: 'Il faudrait un contre-exemple dans chaque sens. Essaie de les trouver, ou de démontrer chaque implication.' };
            return qcm({
              title: 'Condition nécessaire ou suffisante', skill: 'Employer « condition nécessaire » et « condition suffisante »',
              statement: `Soit $T(x) = x^2 + bx + c$, où $b$ et $c$ sont deux réels. On s'intéresse à la conclusion : « ${B} ».\n\nQue dire de la condition « ${A} » pour cette conclusion ?`, bon: L[type], faux: ['S', 'N', 'E', 'O'].filter((t) => t !== type).map((t) => [L[t], M[t]]),
              hint1: 'Pose-toi deux questions. Si la condition est vraie, la conclusion l\'est-elle toujours ? Si la conclusion est vraie, la condition l\'est-elle toujours ?', hint2: 'Traduis la conclusion avec $\\Delta = b^2 - 4c$, avec les racines ou avec une image. Cherche ensuite un contre-exemple dans chaque sens.', solution: `${why}\n\n${L[type]}`
            });
          },
          () => { // compter à l'envers
            const [txtE, N, n, eq, dem, F] = pick([
              () => { const m = rnd(6, 18); return [`Dans un tournoi, chaque équipe a rencontré une fois chacune des autres. Il y a eu $${m * (m - 1) / 2}$ matchs. Combien d'équipes ont participé ?`, m * (m - 1) / 2, m, ['n(n - 1)', 2, -1], 'Chacune des $n$ équipes joue $n - 1$ matchs. En comptant $n(n - 1)$, on compte chaque match deux fois.', 'C\'est le nombre de matchs joués par chaque équipe. On demande le nombre d\'équipes.']; },
              () => { const m = rnd(8, 24); return [`Dans un groupe, chaque personne a envoyé une carte à chacune des autres. En tout, $${m * (m - 1)}$ cartes ont été envoyées. Combien de personnes y a-t-il dans ce groupe ?`, m * (m - 1), m, ['n(n - 1)', 1, -1], 'Chacune des $n$ personnes envoie $n - 1$ cartes.', 'C\'est le nombre de cartes envoyées par chaque personne. On demande le nombre de personnes.']; },
              () => { const m = rnd(6, 16); return [`Un polygone convexe a $${m * (m - 3) / 2}$ diagonales. Combien de côtés a-t-il ?`, m * (m - 3) / 2, m, ['n(n - 3)', 2, -3], 'De chacun des $n$ sommets partent $n - 3$ diagonales : on ne compte ni ce sommet, ni ses deux voisins. En comptant $n(n - 3)$, on compte chaque diagonale deux fois.', 'C\'est le nombre de diagonales qui partent d\'un sommet. On demande le nombre de côtés.']; },
              () => { const m = rnd(5, 14); return [`On empile des boîtes de conserve : $1$ boîte dans la rangée du haut, $2$ dans la suivante, puis $3$, et ainsi de suite. On utilise $${m * (m + 1) / 2}$ boîtes. Combien y a-t-il de rangées ?`, m * (m + 1) / 2, m, ['n(n + 1)', 2, 1], 'Avec $n$ rangées, il y a $1 + 2 + \\dots + n = \\dfrac{n(n + 1)}{2}$ boîtes.', 'La somme des entiers de $1$ à $n$ est $\\frac{n(n + 1)}{2}$. Vérifie ta réponse avec cette formule.']; }
            ])(), [ex, div, b] = eq, P = N * div, D = b * b + 4 * P;
            return exo({
              title: 'Compter à l\'envers', skill: 'Mettre en équation un problème de dénombrement',
              statement: txtE, answer: String(n),
              hint1: 'Note $n$ le nombre cherché. Exprime d\'abord en fonction de $n$ le nombre donné par l\'énoncé. Essaie avec un petit nombre.', hint2: div === 2 ? `On trouve l'équation $\\dfrac{${ex}}{2} = ${N}$.` : `On trouve l'équation $${ex} = ${N}$.`,
              solution: `On note $n$ le nombre cherché, avec $n > 0$. ${dem}\n\nOn résout donc ${div === 2 ? `$\\dfrac{${ex}}{2} = ${N}$` : `$${ex} = ${N}$`}, soit $${poly([1, b, -P], 'n')} = 0$.\n\n$\\Delta = ${par(b)}^2 + 4 \\times ${nb(P)} = ${nb(D)}$ et $\\sqrt{\\Delta} = ${Math.sqrt(D)}$. Les racines sont $${-n - b}$ et $${n}$.\n\nLe nombre cherché est positif : la réponse est $${n}$.`,
              fautes: [{ a: String(n + b), m: F }, { a: String(-n - b), m: 'C\'est une solution de l\'équation, mais relis l\'énoncé : que compte ce nombre ? Son signe convient-il ?' }, { a: rep(Math.sqrt(D)), m: 'C\'est la racine carrée du discriminant. Termine la formule qui donne $n$.' }, { a: rep(P), m: 'Tu as trouvé la valeur du produit. Il reste à résoudre l\'équation du second degré.' }, { a: String(2 * n), m: 'As-tu divisé par $2a$ dans la formule des racines ?' }]
            });
          }
        ]
      };
    }
  });
})();
