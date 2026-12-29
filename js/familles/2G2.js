/**
 * 2G2 (2nde, Vecteurs du plan) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/2G2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, fr, par, plus, pl, rep, exo, qcm, multi, ordre, programme } = G.atelier;
  const { C, fig, repere, L, T, cercle, fleche, polygone, point, nom } = G.atelierFigures;
  const COUPLE = '\n\n*Saisir les coordonnées sous la forme (x ; y).*';
  const abs = Math.abs;
  const v = (a, b) => `\\overrightarrow{${a}${b}}`;
  const u1 = (s) => `\\vec{${s}}`;
  const col = (P) => `\\begin{pmatrix} ${P[0]} \\\\ ${P[1]} \\end{pmatrix}`;
  const pt = (n, P) => `$${n}(${P[0]} ; ${P[1]})$`;
  const cpl = (P) => `(${P[0]};${P[1]})`;
  const som = (A, B, k = 1) => [A[0] + k * B[0], A[1] + k * B[1]];
  const det = (a, b) => a[0] * b[1] - a[1] * b[0];
  const eg = (a, b) => a[0] === b[0] && a[1] === b[1];
  const nz = (m) => rnd(-m, m, [0]);
  /** « 3 carreaux vers la droite et 1 carreau vers le haut » */
  const depl = ([x, y]) => [[x, 'la droite', 'la gauche'], [y, 'le haut', 'le bas']].filter(([n]) => n).map(([n, p, m]) => `${abs(n)} ${pl(n, 'carreau', 'carreaux')} vers ${n > 0 ? p : m}`).join(' et ');
  /** k fois un vecteur, dans une somme : kv(-1, w) donne -w, kv(2, w, 1) donne + 2w */
  const kv = (k, w, suite) => `${suite ? (k < 0 ? '- ' : '+ ') : k < 0 ? '-' : ''}${abs(k) === 1 ? '' : abs(k)}${w}`;
  /** Distance du point P au segment [AB] */
  const ecart = (P, [A, B]) => { const d = [B[0] - A[0], B[1] - A[1]], t = Math.max(0, Math.min(1, ((P[0] - A[0]) * d[0] + (P[1] - A[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2))); return Math.hypot(P[0] - A[0] - t * d[0], P[1] - A[1] - t * d[1]); };
  /** Nom d'un vecteur : la lettre, surmontée d'une petite flèche */
  const vn = (x, y, s, c) => T(x, y, s, { c, g: 700, h: 1 }) + L(x - 6, y - 14, x + 6, y - 14, { c, w: 1.4 }) + polygone([[x + 9, y - 14], [x + 4, y - 17], [x + 4, y - 11]], { fond: c, f: 1, c, w: 0.5 });
  /** Quadrillage de n sur m carreaux. fl : [A, B, nom, couleur] ; pts : [P, nom, voisin] ; num : points numérotés */
  const quad = (n, m, dit, { fl = [], pts = [], num = [] }) => {
    const u = Math.min(28, 300 / n), p = ([x, y]) => [x * u, (m - y) * u]; let s = '';
    for (let i = 0; i <= n; i++) s += L(i * u, 0, i * u, m * u, { c: C.gris, w: 0.4 });
    for (let j = 0; j <= m; j++) s += L(0, j * u, n * u, j * u, { c: C.gris, w: 0.4 });
    for (const [A, B, , c] of fl) s += fleche(p(A), p(B), { c, w: 2.6 });
    for (const [A, B, k, c] of fl) if (k) { const a = p(A), b = p(B), l = Math.hypot(b[0] - a[0], b[1] - a[1]), r = b[0] < a[0] ? -1 : 1; s += vn((a[0] + b[0]) / 2 + r * (b[1] - a[1]) / l * 15, (a[1] + b[1]) / 2 - r * (b[0] - a[0]) / l * 13 + 7, k, c); }
    for (const [P, k, w] of pts) s += point(p(P)) + (k ? nom(p(P), k, p(w)) : '');
    num.forEach((P, i) => { const [x, y] = p(P); s += cercle(x, y, 10.5, { fond: C.fond, f: 1, c: C.orange, w: 2 }) + T(x, y + 4.8, i + 1, { t: 13, g: 700 }); });
    return fig(dit, s);
  };
  const LIGNE = 'Refais le calcul ligne par ligne. La première ligne fausse est la première qui ne se déduit pas correctement de ce qui la précède.';

  Object.assign(G, {
    fautes_2G2(q, o) {
      const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ''), num = (t) => Number(String(t).replace('{,}', '.').replace(',', '.'));
      const P = {}, W = {};
      for (const [, n, x, y] of s.matchAll(/([A-Z])\((-?\d+) ; (-?\d+)\)/g)) P[n] = [num(x), num(y)];
      for (const [, n, x, y] of s.matchAll(/\{(\w+)\}\\begin\{pmatrix\} (-?\w+) \\\\ (-?\w+) \\end/g)) W[n] = [num(x), num(y)];
      const { A, B, C: K, I } = P, { u, v: w } = W;
      const c = (X) => X.map((x) => o.decimal(x, 4)).join(';').replace(/^(.*)$/, '($1)');
      const lu = (t) => { const m = t.match(/pmatrix\} (-?\d+) \\\\ (-?\d+)/); return m && [num(m[1]), num(m[2])]; };
      const choix = (f) => q.options.map((t, i) => (i === q.correctIndex ? null : { a: t, m: f(t, lu(t)) })).filter((x) => x && x.m);
      /** Erreurs sur un couple : dans un QCM, message sur chaque choix ; sinon, seulement si les deux nombres sont faux */
      const couples = (F, reste, bon) => {
        if (q.options) return choix((t, X) => (F.find((f) => X && eg(f[0], X)) || [0, reste])[1]);
        return F.filter(([X]) => X[0] !== bon[0] && X[1] !== bon[1]).map(([X, m]) => ({ a: c(X), m }));
      };
      /** Un nombre obtenu par deux erreurs, ou juste, ne dit pas laquelle a été commise */
      const seul = (l) => l.filter((x) => x.a !== q.answer && l.filter((y) => y.a === x.a).length === 1);
      const lettres = (t) => (t.match(/overrightarrow\{(\w)(\w)\}/) || []).slice(1);
      /** Déplacements lus sur le quadrillage d'une figure existante */
      const figure = () => { const F = {}; for (const [, n, x1, y1, x2, y2] of q.statement.matchAll(/data-name="(\w+)"><line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)) F[n] = [Math.round((x2 - x1) / 22), Math.round((y1 - y2) / 22)]; return F; };

      switch (q.title) {
        case 'Coordonnées d\'un vecteur': {
          const bon = som(B, A, -1);
          return couples([[som(A, B, -1), 'Tu as calculé « départ moins arrivée ». Ce sont les coordonnées de $\\overrightarrow{BA}$ : le vecteur $\\overrightarrow{AB}$ part de $A$ et arrive en $B$.'],
            [som(A, B), 'Tu as additionné les coordonnées des deux points. Un déplacement se calcule par une différence : arrivée moins départ.'],
            [[bon[1], bon[0]], 'Tu as échangé les deux nombres : l\'abscisse du vecteur s\'écrit en premier.']], 'Une seule des deux soustractions ne convient pas. Reprends « arrivée moins départ » pour chacune, avec des parenthèses autour des nombres négatifs.', bon);
        }
        case 'Extrémité d\'un vecteur': {
          const d = W.AB;
          return couples([[som(A, d, -1), 'Tu as soustrait le déplacement. La flèche part de $A$ : pour arriver en $B$, on ajoute les coordonnées de $\\overrightarrow{AB}$ à celles de $A$.'],
            [som(d, A, -1), 'Tu as calculé les coordonnées du vecteur moins celles de $A$. Pars plutôt de $A$ et avance du déplacement indiqué.'],
            [d, 'Ce sont les coordonnées du vecteur $\\overrightarrow{AB}$. On demande celles du point $B$ : tiens compte du point de départ.']], '', som(A, d));
        }
        case 'Lire les coordonnées d\'un vecteur': {
          const bon = q.answer.match(/-?\d+/g).map(Number), F = [...((q.statement.match(/aria-label="([^"]*)"/) || [''])[0].replace(/−/g, '-')).matchAll(/([AB]) \((-?\d+) ; (-?\d+)\)/g)];
          const pts = {}; for (const [, n, x, y] of F) pts[n] = [num(x), num(y)];
          return [[[-bon[0], -bon[1]], 'Tu as lu le déplacement de $B$ vers $A$. Le vecteur $\\overrightarrow{AB}$ part de $A$ : regarde où est la pointe de la flèche.'],
            ...(pts.A && pts.B ? [[pts.B, 'Ce sont les coordonnées du point $B$. Celles du vecteur $\\overrightarrow{AB}$ décrivent le déplacement de $A$ à $B$.'], [pts.A, 'Ce sont les coordonnées du point $A$. Celles du vecteur $\\overrightarrow{AB}$ décrivent le déplacement de $A$ à $B$.']] : [])]
            .filter(([X]) => !eg(X, bon)).map(([X, m]) => ({ a: c(X), m }));
        }
        case 'Relation de Chasles': {
          const bon = lettres(q.options[q.correctIndex]), termes = [...s.matchAll(/overrightarrow\{(\w)(\w)\}/g)].map((m) => m[1] + m[2]);
          return choix((t) => {
            const X = lettres(t);
            if (/vec\{0\}/.test(t)) return 'La somme est le vecteur nul seulement si le chemin revient à son point de départ. Mets les flèches bout à bout pour savoir où il finit.';
            if (/^\$?2/.test(t)) return 'Ces deux vecteurs ont la même norme, mais ont-ils le même sens ? Fais le trajet avec un doigt.';
            if (bon.length && X[0] === bon[1] && X[1] === bon[0]) return 'Les bons points, dans le mauvais ordre : la première lettre est celle du départ du chemin, la seconde celle de l\'arrivée.';
            if (termes.includes(X.join(''))) return 'C\'est l\'un des vecteurs de l\'énoncé. Cherche le vecteur qui remplace **tout** le chemin, du premier départ à la dernière arrivée.';
            return `${/\} - /.test(s) ? 'Change d\'abord chaque soustraction en addition de l\'opposé.' : 'Écris le chemin.'} Range les flèches pour que chaque extrémité soit l\'origine suivante, puis garde le premier départ et la dernière arrivée.`;
          });
        }
        case 'Représentant d\'un vecteur': case 'Somme de deux vecteurs sur un quadrillage': {
          const F = figure(), S = /Somme/.test(q.title), r = S ? som(F.u, F.v) : F.u;
          return choix((t) => {
            const X = F[lettres(t).join('')];
            if (!X) return '';
            if (S && eg(X, som(F.u, F.v, -1))) return 'Ce déplacement est celui de $\\vec{u} - \\vec{v}$. Pour une somme, on fait le déplacement de $\\vec{u}$, puis celui de $\\vec{v}$, sans changer de sens.';
            if (S && eg(X, som(F.v, F.u, -1))) return 'Ce déplacement est celui de $\\vec{v} - \\vec{u}$. Pour une somme, on enchaîne les deux flèches sans changer leur sens.';
            if (X[0] === -r[0] && X[1] === -r[1]) return S ? 'La direction et la norme conviennent, mais pas le sens : regarde de quel côté est la pointe.' : 'Même direction et même norme, mais de sens contraire : regarde de quel côté est la pointe.';
            if (det(X, r) === 0) return 'La direction convient, mais la norme est différente : compte les carreaux parcourus.';
            if (X[0] ** 2 + X[1] ** 2 === r[0] ** 2 + r[1] ** 2) return 'Cette flèche a la bonne longueur, mais pas la bonne direction. Compte séparément les carreaux horizontaux et verticaux.';
            return 'Compte les carreaux horizontalement, puis verticalement, de l\'origine à la pointe : ce n\'est pas le même déplacement.';
          });
        }
        case 'Vecteurs et parallélogramme': {
          const L4 = s.match(/\$(\w{4})\$/)[1].split(''), co = [[0, 0], [1, 0], [1, 1], [0, 1]], d = ([a, b]) => som(co[L4.indexOf(b)], co[L4.indexOf(a)], -1);
          const T0 = [...s.matchAll(/overrightarrow\{(\w)(\w)\}/g)].map((m) => [m[1], m[2]]), somme = /\+/.test(s), r = somme ? som(d(T0[0]), d(T0[1])) : d(T0[0]);
          return choix((t) => {
            const X = d(lettres(t)), diag = X[0] && X[1];
            if (X[0] === -r[0] && X[1] === -r[1]) return somme ? 'C\'est la bonne diagonale, parcourue dans l\'autre sens : la somme part de l\'origine commune des deux vecteurs.' : 'Ces deux vecteurs ont la même norme, mais ils sont de sens contraires. Suis les deux flèches avec un doigt.';
            if (somme) return diag ? 'C\'est l\'autre diagonale. La somme de deux vecteurs de même origine suit la diagonale qui part de cette origine.' : 'C\'est un côté du parallélogramme. La somme des deux vecteurs suit une diagonale : fais une figure.';
            return diag ? 'C\'est une diagonale du parallélogramme. Cherche plutôt parmi les côtés : lequel est parallèle au vecteur donné ?' : 'Ce côté n\'est pas parallèle au vecteur donné. Fais une figure, puis repère le côté opposé.';
          });
        }
        case 'Calcul d\'un déterminant': {
          const [a, b, e, f] = [...u, ...w];
          return seul([{ a: String(a * f + b * e), m: 'Tu as ajouté les deux produits au lieu de les soustraire. Vérifie aussi les signes : le déterminant est $xy\' - yx\'$.' },
            { a: String(a * e - b * f), m: 'Tu as multiplié les abscisses entre elles et les ordonnées entre elles. Dans un déterminant, on multiplie en croix.' },
            { a: String(a * e + b * f), m: 'Tu as multiplié les abscisses entre elles et les ordonnées entre elles, puis ajouté. Le déterminant se calcule en croix : $xy\' - yx\'$.' },
            { a: String(b * e - a * f), m: 'Vérifie l\'ordre de la soustraction : on commence par $x \\times y\'$, l\'abscisse du premier vecteur fois l\'ordonnée du second.' }]);
        }
        case 'Norme d\'un vecteur': {
          const [x, y] = u.map(abs);
          return [{ a: String(x * x + y * y), m: 'C\'est le carré de la norme : il reste à prendre la racine carrée.' }, { a: String(x + y), m: 'Tu as ajouté les deux distances : c\'est la longueur du trajet le long du quadrillage. En ligne droite, utilise le théorème de Pythagore.' },
            ...(u[0] * u[1] > 0 ? [] : [{ a: [String(u[0] + u[1]), String(abs(u[0] + u[1]))], m: 'Tu as additionné les coordonnées. La norme se calcule avec leurs carrés, puis une racine carrée.' }]), ...(abs(x - y) === 1 ? [] : [{ a: String(abs(x * x - y * y)), m: 'Tu as soustrait les carrés. Le carré d\'un nombre négatif est positif : on additionne les deux carrés.' }])];
        }
        case 'Produit d\'un vecteur par un réel': case 'Coefficient de colinéarité': {
          const F = /Produit/.test(q.title) ? figure() : { u, v: W.w }, i = F.u[0] ? 0 : 1, n = F.v[i], d = F.u[i], autre = /Produit/.test(q.title) ? 'v' : 'w';
          return seul([{ a: o.fraction(-n, d), m: 'La taille est bonne, mais pas le signe. Les deux vecteurs ont-ils le même sens ? Le signe de $k$ le dit.' },
            { a: o.fraction(d, n), m: `C'est le nombre par lequel on multiplie $\\vec{${autre}}$ pour obtenir $\\vec{u}$. On cherche l'inverse : $\\vec{${autre}} = k\\vec{u}$.` },
            ...(abs(n) === abs(d) ? [] : [{ a: o.fraction(-d, n), m: `Relis l'égalité $\\vec{${autre}} = k\\vec{u}$ : par quel nombre multiplier $\\vec{u}$ ? Vérifie ensuite le sens des deux vecteurs.` }])]);
        }
        case 'Combinaison linéaire de vecteurs': {
          const [, a, si, b] = s.match(/= (-?\d*)\\vec\{u\} ([+-]) (\d*)\\vec\{v\}/), n = (t) => (t === '' ? 1 : t === '-' ? -1 : num(t)), k = n(a), m = n(b) * (si === '-' ? -1 : 1), bon = [0, 1].map((i) => k * u[i] + m * w[i]);
          return couples([[[0, 1].map((i) => k * u[i] - m * w[i]), 'Tu as changé le signe devant le second vecteur. Garde le signe du coefficient et mets des parenthèses autour des nombres négatifs.'],
            [som(u, w), 'Tu as additionné $\\vec{u}$ et $\\vec{v}$ sans les multiplier par leurs coefficients.'], [[0, 1].map((i) => k * u[i] + w[i]), 'Tu as oublié de multiplier $\\vec{v}$ par son coefficient.'],
            [[0, 1].map((i) => u[i] + m * w[i]), 'Tu as oublié de multiplier $\\vec{u}$ par son coefficient.'], [[k * u[0] + m * w[1], k * u[1] + m * w[0]], 'Tu as mélangé les coordonnées : les abscisses se calculent entre elles, les ordonnées entre elles.'],
            [[bon[1], bon[0]], 'Tu as échangé les deux nombres : l\'abscisse s\'écrit en premier.']].filter(([X], i, l) => l.findIndex(([Y]) => eg(X, Y)) === i), 'Reprends chaque coordonnée séparément : multiplie d\'abord, additionne ensuite, avec des parenthèses autour des nombres négatifs.', bon);
        }
        case 'Trouver l\'erreur : déterminant de deux vecteurs':
          return [{ a: ['1', '2', '3', '4'].filter((x) => x !== q.answer), m: LIGNE }];
        case 'Corriger l\'erreur : déterminant de deux vecteurs': {
          const [[, a, b], [, e, f]] = [...s.matchAll(/\\vec\{\w\}\((-?\d+) ; (-?\d+)\)/g)].map((m) => m.map(Number)), fin = s.split('Ce travail')[0].match(/(-?\d+)\$\s*$/);
          return [...(fin ? [{ a: fin[1], m: 'C\'est le dernier nombre écrit dans le travail, qui contient une erreur. Refais le calcul à partir des coordonnées.' }] : []),
            { a: String(b * e - a * f), m: 'Tu as calculé la différence dans l\'autre sens : on commence par l\'abscisse du premier vecteur fois l\'ordonnée du second.' },
            { a: String(a * f + b * e), m: 'Un des deux produits n\'a pas le bon signe. Calcule-les séparément, puis soustrais le second du premier.' }].filter((x, i, l) => l.findIndex((y) => y.a === x.a) === i);
        }
        case 'Quatrième sommet par égalité de vecteurs':
          return couples([[som(som(B, K), A, -1), 'Avec ce point, c\'est $ABDC$ qui est un parallélogramme. Pour $ABCD$, il faut $\\overrightarrow{AB} = \\overrightarrow{DC}$ : le tour passe par $A$, $B$, $C$, puis $D$.'],
            [som(som(A, B), K, -1), 'Avec ce point, c\'est $[AB]$ qui est une diagonale. Dans $ABCD$, les diagonales sont $[AC]$ et $[BD]$.'], [som(B, A, -1), 'Ce sont les coordonnées de $\\overrightarrow{AB}$. Écris que $\\overrightarrow{DC}$ a les mêmes, puis calcule celles de $D$.']], '', som(som(A, K), B, -1));
        case 'Symétrique par égalité de vecteurs':
          return couples([[som(som([0, 0], A, 0.5), I, 0.5), 'C\'est le milieu de $[AI]$. Ici, $I$ est le milieu, et on cherche une extrémité du segment.'], [som(I, A, -1), 'Ce sont les coordonnées de $\\overrightarrow{AI}$. Le vecteur $\\overrightarrow{IB}$ a les mêmes : pars de $I$ pour trouver $B$.'],
            [som(som(A, A), I, -1), 'Ce point est de l\'autre côté de $A$. C\'est $I$ qui doit être au milieu : pars de $I$ et avance de $\\overrightarrow{AI}$.'], [som(A, I), 'Tu as additionné les coordonnées des deux points. Calcule d\'abord le déplacement de $A$ à $I$, puis refais-le à partir de $I$.']], '', som(som(I, I), A, -1));
        case 'Caractérisation vectorielle du milieu': {
          const [, M, X, Y] = s.match(/\$(\w)\$ est le milieu du segment \$\[(\w)(\w)\]/), x = { [X]: 0, [M]: 1, [Y]: 2 };
          return choix((t) => {
            if (/\+/.test(t)) return 'Ces deux flèches sont bout à bout : le chemin va d\'une extrémité à l\'autre du segment, il ne revient pas au départ.';
            const [g, d] = t.replace(/\$/g, '').split(' = ').map((e) => { const m = e.match(/\{(\w)(\w)\}$/); return (/^2/.test(e) ? 2 : /frac/.test(e) ? 0.5 : 1) * (x[m[2]] - x[m[1]]); });
            return g === -d ? 'Les longueurs conviennent, mais les deux membres sont de sens contraires : dessine les deux flèches.' : 'Le sens convient peut-être, mais pas les longueurs : le milieu partage le segment en deux moitiés. Laquelle des deux flèches est la plus longue ?';
          });
        }
        case 'Colinéarité et déterminant':
          if (q.options) return choix((t) => (/xx'/.test(t) ? 'Ce calcul n\'est pas le déterminant. On multiplie en croix, puis on soustrait : $xy\' - yx\'$.' : /leurs coordonnées/.test(t) ? 'Cela ne prouve rien : il faut savoir si les coordonnées sont **proportionnelles**. Le déterminant permet de le tester.' : 'Refais le calcul du déterminant, avec des parenthèses autour des nombres négatifs : ce n\'est pas la valeur annoncée.'));
          return seul(m1(o, u, w[0], num(q.answer)));
        case 'Colinéarité de deux vecteurs': case 'Alignement de trois points':
          if (/^\$[ky] = /.test(q.options[0])) {
            return choix((t) => (/k/.test(t) ? 'Remplace $k$ par cette valeur et calcule le déterminant : il n\'est pas nul. Vérifie les signes dans l\'équation $4 \\times 9 - (-6) \\times k = 0$.' : 'Avec cette valeur, le déterminant de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ n\'est pas nul. As-tu bien écrit $y - 1$ pour l\'ordonnée de $\\overrightarrow{AC}$ ?'));
          }
          return choix((t) => (/neq \\overrightarrow/.test(t) ? 'Deux vecteurs différents peuvent être colinéaires : ce n\'est pas l\'égalité que l\'on teste, mais le déterminant.' : /AC\} = /.test(t) ? 'Vérifie cette égalité sur les **deux** coordonnées : elle doit être vraie pour les abscisses et pour les ordonnées.' : 'Refais le calcul du déterminant de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ : ce n\'est pas la valeur annoncée. Vérifie les signes.'));
        case 'Vecteurs égaux dans un parallélogramme':
          return choix((t) => (/OC/.test(t) ? 'Même direction et même norme, mais de sens contraire : l\'une des flèches part de $O$ vers $A$, l\'autre s\'en éloigne de l\'autre côté.' : 'Ce vecteur est sur l\'autre diagonale : il n\'a pas la même direction que $\\overrightarrow{OA}$.'));
        case 'Point aligné avec deux autres': {
          const x = num(s.match(/C\((-?\d+) ; y\)/)[1]), dx = B[0] - A[0], dy = B[1] - A[1], e = x - A[0];
          return seul([{ a: o.fraction(dy * e, dx), m: 'C\'est l\'ordonnée du vecteur $\\overrightarrow{AC}$. Elle vaut $y$ moins l\'ordonnée de $A$ : il reste à trouver $y$.' },
            { a: o.fraction(dy * e - A[1] * dx, dx), m: 'Vérifie l\'ordonnée de $\\overrightarrow{AC}$ : c\'est $y$ **moins** l\'ordonnée de $A$. Quel est alors le signe en passant de l\'autre côté ?' },
            ...(dy ? [{ a: o.fraction(A[1] * dy + dx * e, dy), m: 'Tu as échangé abscisse et ordonnée dans un des produits. Écris les deux vecteurs l\'un à côté de l\'autre, puis multiplie en croix.' }] : []),
            { a: o.fraction(A[1] * dx - dy * e, dx), m: 'Vérifie le signe des deux produits : le déterminant est une différence, et il doit être nul.' }]);
        }
        case 'Décomposer un vecteur dans un parallélogramme': {
          const [al, be] = q.answer.replace(/[()]/g, '').split(';'), L4 = s.match(/\$(\w{4})\$/)[1], O = s.match(/tels que \$\\overrightarrow\{(\w)/)[1], [[n, d]] = o.fractions(s), cote2 = s.includes(`segment $[${L4[1]}`);
          const op = (t) => (t.startsWith('-') ? t.slice(1) : t === '0' ? '0' : `-${t}`);
          return [...(O === L4[0] ? [] : [{ a: cote2 ? `(1;${n}/${d})` : `(${n}/${d};1)`, m: `C'est la décomposition de $\\overrightarrow{${L4[0]}E}$. Ici, le vecteur part de $${O}$ : commence le chemin à ce point.` }]),
            { a: `(${op(al)};${op(be)})`, m: 'C\'est la décomposition du vecteur opposé. Vérifie le sens de chaque flèche de ton chemin.' }];
        }
        default: return [];
      }
    },

    familles_2G2() {
      return {
        1: [
          () => { // image d'un point sur un quadrillage
            const { M, d, D, X } = cherche(() => {
              const e = [nz(4), nz(3)], M0 = [rnd(1, 9), rnd(1, 7)], D0 = [rnd(1, 9), rnd(1, 7)];
              return { M: M0, d: e, D: D0, X: melange([[som(M0, e), 0], [som(M0, e, -1), 1], [som(M0, [e[0], -e[1]]), 2], [som(M0, [-e[0], e[1]]), 2], [som(M0, [e[1], e[0]]), 3], [som(M0, e, 2), 4]].filter(([[x, y], k]) => k < 2 || (x > 0 && x < 10 && y > 0 && y < 8)).slice(0, 5)) };
            }, ({ M: m, d: e, D: a, X: l }) => {
              const seg = [a, som(a, e)], dans = ([x, y]) => x > 0 && x < 10 && y > 0 && y < 8;
              return abs(e[0]) !== abs(e[1]) && abs(e[0]) + abs(e[1]) > 2 && dans(seg[1]) && l.length === 5 && l.every(([p]) => dans(p) && ecart(p, seg) > 1.2) && ecart(m, seg) > 1.2 && l.every(([p], i) => l.every(([r], j) => i === j || Math.hypot(p[0] - r[0], p[1] - r[1]) > 0.9) && Math.hypot(p[0] - m[0], p[1] - m[1]) > 1.3);
            });
            const N = ['', 'Tu es allé dans le sens contraire de la flèche. Pars de $M$ et suis le sens de la pointe.', 'L\'un des deux déplacements, horizontal ou vertical, est dans le mauvais sens. Regarde vers où pointe la flèche.', 'Tu as échangé le nombre de carreaux horizontaux et le nombre de carreaux verticaux.', 'Tu as fait deux fois le déplacement. L\'image s\'obtient en reportant la flèche une seule fois à partir de $M$.'];
            return exo({
              title: 'Image d\'un point sur un quadrillage', skill: 'Construire l\'image d\'un point par une translation',
              statement: `Quel est le numéro de l'image du point $M$ par la translation de vecteur $\\vec{u}$ ?${quad(10, 8, `Quadrillage. La flèche du vecteur u avance de ${depl(d)}. Position des points, en carreaux à partir du coin en bas à gauche, vers la droite puis vers le haut : M (${M.join(' ; ')}), ${X.map(([p], i) => `${i + 1} (${p.join(' ; ')})`).join(', ')}.`, { fl: [[D, som(D, d), 'u', C.bleu]], pts: [[M, 'M', som(M, d)]], num: X.map(([p]) => p) })}*Écrire seulement le numéro.*`,
              answer: String(X.findIndex(([, k]) => !k) + 1),
              hint1: 'Compte les carreaux parcourus par la flèche, de son origine à sa pointe : horizontalement, puis verticalement.', hint2: `La flèche avance de ${depl(d)}. Fais le même déplacement en partant de $M$.`,
              solution: `La flèche de $\\vec{u}$ avance de ${depl(d)}.\n\nOn fait le même déplacement à partir de $M$ : on arrive au point numéro $${X.findIndex(([, k]) => !k) + 1}$. C'est l'image de $M$.`,
              fautes: X.map(([, k], i) => k && { a: String(i + 1), m: N[k] }).filter(Boolean)
            });
          },
          () => { // comparer direction, sens et norme
            const cas = rnd(0, 4), { d, e, A, B } = cherche(() => {
              const x = [rnd(-3, 3), rnd(-3, 3)], k = cas < 2 ? [1, -1][cas] : cas === 2 ? pick([2, 3, 0.5]) : pick([-2, -3, -0.5]);
              return { d: x, e: cas < 4 ? [k * x[0], k * x[1]] : pick([[-x[1], x[0]], [x[1], -x[0]], [x[0], -x[1]], [-x[0], x[1]]]), A: [rnd(0, 11), rnd(0, 7)], B: [rnd(0, 11), rnd(0, 7)] };
            }, ({ d: x, e: y, A: a, B: b }) => {
              const dans = (p) => p[0] >= 0 && p[0] <= 11 && p[1] >= 0 && p[1] <= 7 && Number.isInteger(p[0]) && Number.isInteger(p[1]), s1 = [a, som(a, x)], s2 = [b, som(b, y)];
              const croise = det(x, som(b, a, -1)) * det(x, som(s2[1], a, -1)) <= 0 && det(y, som(a, b, -1)) * det(y, som(s1[1], b, -1)) <= 0;
              return abs(x[0]) + abs(x[1]) > 1 && dans(s1[1]) && dans(s2[1]) && !croise && (cas < 4 || det(x, y) !== 0) && Math.min(ecart(a, s2), ecart(s1[1], s2), ecart(b, s1), ecart(s2[1], s1)) > 1.3;
            });
            const X = [['Ils sont égaux.', 'Pour être égaux, deux vecteurs ont la même direction, le même sens **et** la même norme. Compare ces trois points un par un.'], ['Ils sont opposés.', 'Deux vecteurs opposés ont la même norme et des sens contraires. Vérifie ces deux points en comptant les carreaux.'],
              ['Ils ont le même sens, mais pas la même norme.', 'Regarde vers où pointent les deux flèches, puis compte les carreaux de chacune.'], ['Ils sont de sens contraires et n\'ont pas la même norme.', 'Regarde si les deux flèches sont parallèles et vers où elles pointent, puis compare leurs longueurs.'],
              ['Ils ont la même norme, mais pas la même direction.', 'Compte les carreaux des deux flèches : les nombres sont-ils proportionnels ? Si oui, elles sont parallèles.']];
            return qcm({
              title: 'Direction, sens et norme', skill: 'Comparer deux vecteurs sur un quadrillage',
              statement: `Que peut-on dire des vecteurs $\\vec{u}$ et $\\vec{v}$ ?${quad(11, 7, `Quadrillage portant deux flèches. Le vecteur u avance de ${depl(d)}. Le vecteur v avance de ${depl(e)}.`, { fl: [[A, som(A, d), 'u', C.bleu], [B, som(B, e), 'v', C.vert]] })}`,
              bon: X[cas][0], faux: melange(X.filter((_, i) => i !== cas)),
              hint1: 'Les deux flèches sont-elles parallèles ? Pointent-elles du même côté ? Ont-elles la même longueur ?', hint2: `$\\vec{u}$ avance de ${depl(d)}. Compte de même les carreaux de $\\vec{v}$.`,
              solution: `$\\vec{u}$ avance de ${depl(d)} et $\\vec{v}$ de ${depl(e)}.\n\n${['Direction, sens et norme sont les mêmes : $\\vec{u} = \\vec{v}$.', 'Ils ont la même direction et la même norme, mais des sens contraires : $\\vec{v} = -\\vec{u}$.', `Ici $\\vec{v} = ${fr(e[0] || e[1], d[0] || d[1])}\\vec{u}$ : même direction et même sens, mais des normes différentes.`, `Ici $\\vec{v} = ${fr(e[0] || e[1], d[0] || d[1])}\\vec{u}$ : même direction, mais des sens contraires et des normes différentes.`, 'Les deux flèches ont la même longueur, mais elles ne sont pas parallèles.'][cas]}`
            });
          },
          () => { // déplacement raconté
            const p = prenom(), [qui, un, max] = pick([[`${p.nom} se promène à pied et parcourt`, 'km', 5], [`${p.nom} pilote un robot, qui parcourt`, 'm', 9], [`${p.nom} navigue à la voile et parcourt`, 'milles marins', 8]]);
            const h = rnd(0, 1), S = [['vers l\'est', 'vers l\'ouest'], ['vers le nord', 'vers le sud']];
            const [a, b, k] = cherche(() => [nz(max), nz(max), nz(max)], ([x, y, z]) => x * z < 0 && x + z !== 0 && abs(x + z) !== abs(y) && abs(x) + abs(z) !== abs(y) && abs(x) !== abs(y) && abs(y) !== abs(z) && abs(x) > 1 && abs(y) > 1 && abs(z) > 1 && (x + z < 0 || y < 0) && abs(x) !== abs(x + z));
            const R = h ? [b, a + k] : [a + k, b], dir = (n, i) => `$${abs(n)}$ ${un} ${S[i][n > 0 ? 0 : 1]}`;
            return exo({
              title: 'Vecteur déplacement', skill: 'Traduire un déplacement par des coordonnées',
              statement: `${qui} ${dir(a, h)}, puis ${dir(b, 1 - h)}, puis ${dir(k, h)}.\n\nDans un repère orthonormé, l'axe des abscisses est orienté vers l'est et l'axe des ordonnées vers le nord. Une unité représente $1$ ${un === 'milles marins' ? 'mille marin' : un}.\n\nQuelles sont les coordonnées du vecteur déplacement, du départ à l'arrivée ?${COUPLE}`, answer: cpl(R),
              hint1: 'Vers l\'est, l\'abscisse augmente. Vers le nord, l\'ordonnée augmente. Et dans les autres directions ?', hint2: `Le premier déplacement a pour coordonnées $${col(h ? [0, a] : [a, 0])}$. Écris de même les deux autres, puis additionne.`,
              solution: `On additionne les trois déplacements.\n\nLe premier et le dernier modifient l'${h ? 'ordonnée' : 'abscisse'} : $${a} ${plus(k)} = ${a + k}$. Celui du milieu modifie l'${h ? 'abscisse' : 'ordonnée'} : elle vaut $${b}$.\n\nLe vecteur déplacement a pour coordonnées $(${R.join(' ; ')})$.`,
              fautes: [{ a: cpl(h ? [abs(b), abs(a) + abs(k)] : [abs(a) + abs(k), abs(b)]), m: 'C\'est la distance parcourue dans chaque direction, sans tenir compte du sens. Vers l\'ouest ou vers le sud, la coordonnée est négative.' },
                { a: cpl(h ? [b, a] : [a, b]), m: 'Tu as oublié le dernier déplacement. Il se combine avec celui qui a la même direction.' }, { a: cpl([-R[0], -R[1]]), m: 'C\'est le trajet du retour. Le vecteur déplacement va du départ à l\'arrivée.' },
                ...(R[0] < 0 && R[1] < 0 ? [] : [{ a: cpl([abs(R[0]), abs(R[1])]), m: 'Les distances conviennent. Vérifie de quel côté se trouve l\'arrivée par rapport au départ : est ou ouest ? nord ou sud ?' }])]
            });
          }
        ],
        2: [
          () => { // règle du parallélogramme sur un quadrillage
            const dans = ([x, y]) => x > 0 && x < 11 && y > 0 && y < 9;
            const { A, d, e, X } = cherche(() => {
              const A0 = [rnd(2, 9), rnd(2, 7)], x = [rnd(-5, 5), rnd(-4, 4)], y = [rnd(-5, 5), rnd(-4, 4)];
              return { A: A0, d: x, e: y, X: melange([[som(som(A0, x), y), 0], ...tire([[som(som(A0, x), y, -1), 1], [som(som(A0, y), x, -1), 2], [som(som(A0, x, -1), y, -1), 3], [som(A0, x, 2), 4], [som(A0, y, 2), 5], [som(som(A0, x), [x[0] ? 0 : 1, x[0] ? 1 : 0].map((k, i) => k * (y[i] || 1))), 6]].filter(([p]) => dans(p)), 4)]) };
            }, ({ A: a, d: x, e: y, X: l }) => {
              const s1 = [a, som(a, x)], s2 = [a, som(a, y)];
              return abs(det(x, y)) > 2 && Math.hypot(...x) > 1.9 && Math.hypot(...y) > 1.9 && [s1[1], s2[1]].every(dans) && l.length === 5 && l.some((z) => z[1] && z[1] < 3) && l.every(([p]) => dans(p) && ecart(p, s1) > 0.9 && ecart(p, s2) > 0.9)
                && l.every(([p], i) => l.every(([r], j) => i === j || Math.hypot(p[0] - r[0], p[1] - r[1]) > 0.9)) && Math.hypot(x[0] - y[0], x[1] - y[1]) > 1.9;
            });
            const B = som(A, d), D = som(A, e), n = X.findIndex(([, k]) => !k) + 1;
            const M = ['', `Ce point correspond à $${v('A', 'B')} - ${v('A', 'D')}$. Pour une somme, on part de $B$ et on avance dans le sens de $${v('A', 'D')}$.`, `Ce point correspond à $${v('A', 'D')} - ${v('A', 'B')}$. Pour une somme, on part de $D$ et on avance dans le sens de $${v('A', 'B')}$.`, 'C\'est la bonne distance, mais du mauvais côté de $A$. Les deux déplacements se font dans le sens des flèches.', 'Tu as reporté deux fois la même flèche. Il faut enchaîner un déplacement de chaque sorte.', 'Tu as reporté deux fois la même flèche. Il faut enchaîner un déplacement de chaque sorte.', 'Compte les carreaux : à partir de $B$, il faut reporter la flèche $' + v('A', 'D') + '$ tout entière.'];
            return exo({
              title: 'Construire une somme de même origine', skill: 'Utiliser la règle du parallélogramme',
              statement: `Quel numéro porte le point $C$ tel que $${v('A', 'B')} + ${v('A', 'D')} = ${v('A', 'C')}$ ?${quad(11, 9, `Quadrillage. Deux flèches partent de A : l'une va à B, l'autre à D. Position des points, en carreaux à partir du coin en bas à gauche, vers la droite puis vers le haut : A (${A.join(' ; ')}), B (${B.join(' ; ')}), D (${D.join(' ; ')}), ${X.map(([p], i) => `${i + 1} (${p.join(' ; ')})`).join(', ')}.`, { fl: [[A, B, '', C.bleu], [A, D, '', C.vert]], pts: [[A, 'A', som(A, som(d, e))], [B, 'B', som(A, d, 0.3)], [D, 'D', som(A, e, 0.3)]], num: X.map(([p]) => p) })}*Écrire seulement le numéro.*`, answer: String(n),
              hint1: 'Les deux vecteurs ont la même origine $A$. Quel quadrilatère doivent former $A$, $B$, $C$ et $D$ ?', hint2: `À partir de $B$, reporte la flèche $${v('A', 'D')}$ : elle avance de ${depl(e)}.`,
              solution: `D'après la règle du parallélogramme, $C$ est le point tel que $ABCD$ soit un parallélogramme, donc $${v('B', 'C')} = ${v('A', 'D')}$.\n\nLa flèche $${v('A', 'D')}$ avance de ${depl(e)}. En faisant ce déplacement à partir de $B$, on arrive au point numéro $${n}$.`,
              fautes: X.map(([, k], i) => k && { a: String(i + 1), m: M[k] }).filter(Boolean)
            });
          },
          () => { // longueurs et vecteurs
            const [a, b, k] = cherche(() => [rnd(4, 12), rnd(4, 12), rnd(4, 14)], ([x, y, z]) => new Set([x, y, z]).size === 3 && x + y > z + 1 && x + z > y + 1 && y + z > x + 1), n = rnd(2, 5), nn = (t) => `\\|${t}\\|`, AB = v('A', 'B'), BC = v('B', 'C'), AC = v('A', 'C');
            const groupes = [
              [[`$${nn(`${AB} + ${BC}`)} = ${k}$`, true, `$${AB} + ${BC} = ${AC}$, dont la norme est la longueur $AC$.`], [`$${nn(`${AB} + ${BC}`)} = ${a + b}$`, false, `$${AB} + ${BC} = ${AC}$ : la norme est $AC = ${k}$, et non la somme des longueurs.`]],
              [[`$${AC} - ${AB} = ${BC}$`, true, `$${AC} - ${AB} = ${v('B', 'A')} + ${AC} = ${BC}$.`], [`$${AB} + ${AC} = ${BC}$`, false, `Les deux vecteurs partent de $A$ : ils ne sont pas bout à bout. C'est $${v('B', 'A')} + ${AC}$ qui vaut $${BC}$.`], [`$${v('C', 'A')} + ${AB} = ${v('C', 'B')}$`, true, 'C\'est la relation de Chasles : on passe par $A$.'], [`$${v('B', 'A')} + ${BC} = ${AC}$`, false, 'Les deux vecteurs partent de $B$ : ils ne sont pas bout à bout.']],
              [[`$${nn(`-${n}${AB}`)} = ${n * a}$`, true, `La norme de $k\\vec{u}$ est $|k| \\times \\|\\vec{u}\\|$, ici $${n} \\times ${a}$.`], [`$${nn(`-${n}${AB}`)} = -${n * a}$`, false, 'Une norme est une longueur : elle n\'est jamais négative.']],
              [[`$${AB} + ${BC} + ${v('C', 'A')} = \\vec{0}$`, true, 'Le chemin revient à son point de départ.'], [`$${AB} + ${BC} = ${v('C', 'A')}$`, false, `La somme est $${AC}$, l'opposé de $${v('C', 'A')}$.`]],
              [[`Si $${v('A', 'D')} = ${BC}$, alors $ABCD$ est un parallélogramme.`, true, `$${v('A', 'D')} = ${BC}$ : les côtés $[AD]$ et $[BC]$ sont parcourus dans le même sens quand on nomme les sommets $A$, $B$, $C$, $D$.`], [`Si $${AB} = ${v('C', 'D')}$, alors $ABCD$ est un parallélogramme.`, false, `Cette égalité donne le parallélogramme $ABDC$. Pour $ABCD$, il faut $${AB} = ${v('D', 'C')}$.`]]
            ];
            const X = cherche(() => tire(groupes, 4).map(pick), (l) => { const w = l.filter((x) => x[1]).length; return w > 0 && w < 4; });
            return multi({
              titre: 'Vecteurs ou longueurs ?', competence: 'Distinguer une égalité de vecteurs et une égalité de longueurs',
              sujet: `$ABC$ est un triangle avec $AB = ${a}$, $BC = ${b}$ et $AC = ${k}$.`, propositions: X.map(([t, w, p]) => ({ t, v: w, p })),
              indice: 'Un vecteur avec deux barres de chaque côté est une longueur. Sans ces barres, c\'est un déplacement, avec un sens.', indice2: 'Pour une somme, fais une figure et suis les flèches : sont-elles bout à bout ?'
            });
          },
          () => { // traduire une phrase
            const [a, b, k, d] = tire(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'K', 'M', 'N', 'P', 'R', 'S'], 4), [p, r] = pick([[1, 3], [1, 4], [2, 3], [3, 4], [2, 5]]), f = `\\dfrac{${p}}{${r}}`;
            const X = pick([
              [`$${a}${b}${k}${d}$ est un parallélogramme non aplati.`, pick([`${v(a, b)} = ${v(d, k)}`, `${v(a, d)} = ${v(b, k)}`]), [[`${v(a, b)} = ${v(k, d)}`, 'En faisant le tour du parallélogramme, ces deux côtés sont parcourus dans des sens contraires.'], [`${v(a, k)} = ${v(b, d)}`, 'Ce sont les deux diagonales : elles n\'ont pas la même direction.'], [`${v(a, b)} = ${v(b, k)}`, `Cette égalité dit que $${b}$ est le milieu de $[${a}${k}]$ : les points seraient alignés.`]], 'On fait le tour : les côtés opposés, parcourus dans le même sens, sont des représentants du même vecteur.'],
              [`$${b}$ est l'image de $${a}$ par la translation de vecteur $${v(k, d)}$.`, `${v(a, b)} = ${v(k, d)}`, [[`${v(b, a)} = ${v(k, d)}`, `Le déplacement va du point de départ à son image. Ici, c'est $${b}$ qui est l'image.`], [`${v(a, k)} = ${v(d, b)}`, `Fais une figure : le déplacement de $${a}$ à son image est le même que celui de $${k}$ à $${d}$.`], [`${v(b, k)} = ${v(a, d)}`, `Fais une figure : le déplacement de $${a}$ à son image est le même que celui de $${k}$ à $${d}$.`]], `Le déplacement de $${a}$ à son image $${b}$ est le vecteur de la translation.`],
              [`$${b}$ est le symétrique de $${a}$ par rapport à $${k}$.`, `${v(a, k)} = ${v(k, b)}`, [[`${v(a, k)} = ${v(b, k)}`, `Ces deux flèches arrivent en $${k}$ de deux côtés différents : elles sont de sens contraires.`], [`${v(a, b)} = ${v(b, k)}`, `Cette égalité dit que $${b}$ est le milieu de $[${a}${k}]$. Quel point est au milieu ici ?`], [`${v(a, k)} = 2${v(a, b)}`, `Cette égalité placerait $${b}$ entre $${a}$ et $${k}$. Quel point est au milieu ici ?`]], `$${k}$ est le milieu de $[${a}${b}]$ : les deux moitiés, parcourues dans le même sens, sont égales.`],
              [`$${k}$ est le point du segment $[${a}${b}]$ tel que $${a}${k} = ${f}${a}${b}$.`, `${v(a, k)} = ${f}${v(a, b)}`, [[`${v(a, b)} = ${f}${v(a, k)}`, `Avec cette égalité, $${a}${b}$ serait plus petit que $${a}${k}$ : $${b}$ serait entre $${a}$ et $${k}$.`], [`${v(a, k)} = ${f}${v(b, a)}`, `$${v(b, a)}$ est dirigé vers $${a}$ : cette égalité placerait $${k}$ de l'autre côté de $${a}$, hors du segment.`], [`${v(b, k)} = ${f}${v(b, a)}`, `Cette égalité mesure la distance à partir de $${b}$, et non à partir de $${a}$.`]], `$${k}$ est sur le segment : $${v(a, k)}$ et $${v(a, b)}$ ont le même sens, et le rapport des longueurs est $${f}$.`],
              [`Un drone va de $${a}$ à $${b}$, puis de $${b}$ à $${k}$, et revient enfin à $${a}$.`, `${v(a, b)} + ${v(b, k)} + ${v(k, a)} = \\vec{0}`, [[`${v(a, b)} + ${v(b, k)} = ${v(k, a)}`, `Les deux premiers trajets mènent de $${a}$ à $${k}$. Le vecteur du membre de droite va dans l'autre sens.`], [`${v(a, b)} + ${v(b, k)} + ${v(a, k)} = \\vec{0}`, `Le dernier trajet est un retour : il part de $${k}$, pas de $${a}$.`], [`${v(a, b)} + ${v(b, k)} = \\vec{0}`, `Cette égalité dirait que le drone est déjà revenu à son point de départ après deux trajets.`]], 'Le drone revient à son point de départ : la somme des trois déplacements est le vecteur nul.']
            ]);
            return qcm({
              title: 'Traduire une phrase par une égalité de vecteurs', skill: 'Passer du langage géométrique au langage vectoriel',
              statement: `${X[0]}\n\nQuelle égalité traduit cette phrase ?`, bon: `$${X[1]}$`, faux: melange(X[2]).map(([t, m]) => [`$${t}$`, m]),
              hint1: 'Fais une figure à main levée et place les flèches. Regarde l\'origine et la pointe de chacune.', hint2: 'Teste chaque égalité : même direction ? même sens ? longueurs qui conviennent ?',
              solution: `${X[3]}\n\nL'égalité est $${X[1]}$.`
            });
          }
        ],
        3: [
          () => { // vitesse réelle, puis distance
            const bateau = Math.random() < 0.4, { V, w, n } = cherche(() => {
              const [a, b, h] = pick(bateau ? [[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]] : [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]), V0 = melange([a, b]).map((x) => x * pick([1, -1])), m = bateau ? 3 : 5;
              return { V: V0, w: [nz(m), nz(m)], n: h };
            }, ({ V: x, w: y, n: h }) => { const p = som(x, y, -1), l = Math.hypot(...p); return p[0] && p[1] && l > 1.5 * Math.hypot(...y) && l < (bateau ? 22 : 18) && abs(l - h) > 0.4 && abs(l + Math.hypot(...y) - h) > 0.4 && abs(l + Math.hypot(...y) - abs(x[0]) - abs(x[1])) > 0.4 && abs(p[0]) !== abs(p[1]); });
            const U = som(V, w, -1), t = bateau ? rnd(2, 6) : pick([15, 20, 25, 30, 40, 50]), N = Math.hypot(...U), un = bateau ? 'km' : 'm', tps = bateau ? `$${t}$ heures` : `$${t}$ secondes`, air = bateau ? 'l\'eau' : 'l\'air', sol = bateau ? 'au fond de la mer' : 'au sol';
            return exo({
              title: 'Avec le vent ou le courant', skill: 'Additionner deux vecteurs, puis calculer une norme',
              statement: `${bateau ? 'Un bateau avance par rapport à l\'eau avec le vecteur vitesse' : 'Un drone vole par rapport à l\'air avec le vecteur vitesse'} $\\vec{u}${col(U)}$. ${bateau ? 'Le courant' : 'Le vent'} a pour vecteur vitesse $\\vec{w}${col(w)}$. Le repère est orthonormé et les vitesses sont en ${bateau ? 'km/h' : 'm/s'}.\n\nSa vitesse par rapport ${sol} est donnée par $\\vec{u} + \\vec{w}$. Quelle distance parcourt-il par rapport ${sol} en ${tps} ? Répondre en ${un}.`, answer: String(n * t),
              hint1: 'Calcule d\'abord les coordonnées de $\\vec{u} + \\vec{w}$. Que représente la norme de ce vecteur ?', hint2: `$\\vec{u} + \\vec{w}$ a pour coordonnées $${col(V)}$.`,
              solution: `Les coordonnées de $\\vec{u} + \\vec{w}$ sont $${U[0]} ${plus(w[0])} = ${V[0]}$ et $${U[1]} ${plus(w[1])} = ${V[1]}$.\n\nSa norme est $\\sqrt{${par(V[0])}^2 + ${par(V[1])}^2} = \\sqrt{${n * n}} = ${n}$ : la vitesse par rapport ${sol} est de $${n}$ ${bateau ? 'km/h' : 'm/s'}.\n\nEn ${tps}, il parcourt $${n} \\times ${t} = ${n * t}$ ${un}.`,
              fautes: [{ a: String(n), m: `C'est sa vitesse par rapport ${sol}. On demande la distance parcourue pendant toute la durée.` }, { a: String((abs(V[0]) + abs(V[1])) * t), m: 'Tu as ajouté les deux coordonnées pour trouver la vitesse. La norme se calcule avec le théorème de Pythagore.' },
                { a: String((V[0] ** 2 + V[1] ** 2) * t), m: 'Tu as oublié la racine carrée dans le calcul de la norme.' }, { a: [G.formatDecimal(Math.round(N * t), { text: true }), G.formatDecimal(Math.round(N * t * 10) / 10, { text: true })], m: `Tu as utilisé seulement la vitesse par rapport à ${air}. ${bateau ? 'Le courant' : 'Le vent'} modifie le déplacement : ajoute les deux vecteurs.` },
                { a: [G.formatDecimal(Math.round((N + Math.hypot(...w)) * t), { text: true }), G.formatDecimal(Math.round((N + Math.hypot(...w)) * t * 10) / 10, { text: true })], m: 'Tu as additionné les deux normes. On additionne d\'abord les vecteurs, puis on calcule la norme de la somme.' }]
            });
          },
          () => { // programme qui cherche une valeur
            const { a, b, e, k, m, h } = cherche(() => ({ a: nz(6), b: nz(9), e: nz(5), k: pick([-3, -2, 2, 3, 4]), m: rnd(-8, 8), h: rnd(0, 1) }), (x) => { const z = (x.m + x.e) * x.k; return x.m + x.e !== 0 && abs(z) <= 24 && abs(x.a) > 1 && x.m !== 0 && abs(x.m) !== abs(x.e) && x.m + 2 * x.e !== 0 && abs(x.m + x.e) !== abs(x.m) && abs(x.m + x.e) !== abs(x.a) && x.m !== z && x.m !== x.k; });
            // h = 0 : u(a ; m + e), v(ka ; z) ; h = 1 : u(m + e ; a), v(z ; ka)
            const z = (m + e) * k, me = `m ${e > 0 ? '+' : '-'} ${abs(e)}`, A = h ? [me, a, z, k * a] : [a, me, k * a, z], col2 = (x, y) => col([x, y]);
            return exo({
              title: 'Que fait ce programme ?', skill: 'Lire un programme qui utilise un déterminant',
              statement: `Voici un programme en Python.${programme(['def det(x, y, z, t):', '    return x * t - y * z', '', 'for m in range(-20, 21):', `    if det(${A.join(', ')}) == 0:`, '        print(m)'], 'python')}Rappel : la boucle essaie tous les entiers de $-20$ à $20$.\n\nQuel nombre ce programme affiche-t-il ?`, answer: String(m),
              hint1: 'Que calcule la fonction ? À quelle condition sur deux vecteurs le programme affiche-t-il $m$ ?', hint2: `Le programme cherche $m$ pour que $\\vec{u}${col2(A[0], A[1])}$ et $\\vec{v}${col2(A[2], A[3])}$ soient colinéaires.`,
              solution: `La fonction calcule le déterminant des vecteurs $\\vec{u}${col2(A[0], A[1])}$ et $\\vec{v}${col2(A[2], A[3])}$. Le programme affiche la valeur de $m$ pour laquelle ils sont colinéaires.\n\nOn passe de $${a}$ à $${k * a}$ en multipliant par $${k}$. Il faut donc $${k}(${me}) = ${z}$, soit $${me} = ${m + e}$ et $m = ${m}$.\n\nLe programme affiche $${m}$.`,
              fautes: [{ a: String(m + e), m: `C'est la valeur de $${me}$. Le programme affiche $m$ : il reste une étape.` }, { a: String(m + 2 * e), m: `Tu as trouvé la bonne valeur pour $${me}$, puis fait la dernière opération dans le mauvais sens.` }, { a: '0', m: 'Le nombre $0$ est la valeur du déterminant, pas celle de $m$. Le programme affiche la valeur de $m$ qui annule ce déterminant.' },
                { a: String(-m), m: 'Vérifie les signes : remplace $m$ par ta réponse et calcule le déterminant. Est-il nul ?' }]
            });
          },
          () => { // deux vecteurs, une conclusion
            const cas = rnd(0, 3), { A, B, K, D } = cherche(() => {
              const a = [rnd(-6, 6), rnd(-6, 6)], x = [nz(6), nz(6)], d = [rnd(-7, 7), rnd(-7, 7)];
              const y = cas === 0 ? x : cas === 1 ? [-x[0], -x[1]] : cas === 2 ? pick([2, 3, 0.5, 1.5, -2, -0.5]) : som(x, [rnd(-2, 2), rnd(-2, 2)]);
              const dc = Array.isArray(y) ? y : [x[0] * y, x[1] * y];
              return { A: a, B: som(a, x), D: d, K: som(d, dc) };
            }, ({ A: a, B: b, K: c, D: d }) => {
              const x = som(b, a, -1), y = som(c, d, -1);
              return [...c, ...d].every((z) => Number.isInteger(z) && abs(z) < 13) && abs(det(x, som(c, a, -1))) > 3 && abs(det(x, som(d, a, -1))) > 3 && abs(x[0]) !== abs(x[1]) && (cas < 3 || (det(x, y) !== 0 && y[0] && y[1]));
            });
            const x = som(B, A, -1), y = som(K, D, -1), z = [-y[0], -y[1]], n = det(x, z);
            const X = [['$ABCD$ est un parallélogramme.', `Compare $${v('A', 'B')}$ et $${v('D', 'C')}$, dans cet ordre : sont-ils égaux ?`], ['$ABDC$ est un parallélogramme.', `Compare $${v('A', 'B')}$ et $${v('C', 'D')}$, dans cet ordre : sont-ils égaux ?`],
              ['$(AB)$ et $(CD)$ sont parallèles, mais $AB \\neq CD$.', 'Calcule le déterminant pour tester le parallélisme, puis compare les deux normes : les deux affirmations doivent être vraies.'], ['$(AB)$ et $(CD)$ ne sont pas parallèles.', `Calcule le déterminant de $${v('A', 'B')}$ et $${v('C', 'D')}$ avec soin : quelle valeur faudrait-il pour des droites non parallèles ?`]];
            return qcm({
              title: 'Que conclure de deux vecteurs ?', skill: 'Choisir une conclusion à partir de deux vecteurs',
              statement: `Dans un repère orthonormé, on donne ${pt('A', A)}, ${pt('B', B)}, ${pt('C', K)} et ${pt('D', D)}. Les points $A$, $B$ et $C$ ne sont pas alignés.\n\nQuelle affirmation est vraie ?`, bon: X[cas][0], faux: X.filter((_, i) => i !== cas),
              hint1: `Calcule les coordonnées de $${v('A', 'B')}$ et de $${v('C', 'D')}$. Sont-ils égaux ? opposés ? colinéaires ?`, hint2: `$${v('A', 'B')}${col(x)}$ et $${v('C', 'D')}${col(z)}$.`,
              solution: `$${v('A', 'B')}${col(x)}$ et $${v('C', 'D')}${col(z)}$.\n\n${[`Ces vecteurs sont opposés, donc $${v('A', 'B')} = ${v('D', 'C')}$ : $ABCD$ est un parallélogramme.`, `Ces vecteurs sont égaux : $${v('A', 'B')} = ${v('C', 'D')}$, donc $ABDC$ est un parallélogramme. Attention à l'ordre des lettres.`, `Leur déterminant est $${par(x[0])} \\times ${par(z[1])} - ${par(x[1])} \\times ${par(z[0])} = 0$ : ils sont colinéaires et les droites sont parallèles. Mais $${v('C', 'D')} = ${fr(z[0], x[0])}${v('A', 'B')}$ : les longueurs sont différentes.`, `Leur déterminant est $${par(x[0])} \\times ${par(z[1])} - ${par(x[1])} \\times ${par(z[0])} = ${n}$. Il n'est pas nul : les droites ne sont pas parallèles.`][cas]}`
            });
          }
        ],
        4: [
          () => { // point défini par une somme nulle
            const [a, b] = pick([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, 4], [1, -2], [1, -3], [3, -2], [-1, 4]]), S = a + b;
            const [A, d] = cherche(() => [[rnd(-6, 6), rnd(-6, 6)], [nz(4), nz(4)]], ([p, e]) => abs(e[0]) !== abs(e[1]) && [0, 1].every((i) => abs(p[i] + S * e[i]) < 16)), B = som(A, d, S), M = som(A, d, b), N = som(A, d, a), I = som(som([0, 0], A, 0.5), B, 0.5);
            return exo({
              title: 'Le point qui annule une somme', skill: 'Déterminer un point défini par une égalité vectorielle',
              statement: `Dans un repère, on donne ${pt('A', A)} et ${pt('B', B)}. Déterminer les coordonnées du point $M$ tel que
$$${kv(a, v('M', 'A'))} ${kv(b, v('M', 'B'), 1)} = \\vec{0}$$${COUPLE}`, answer: cpl(M),
              hint1: `Le point $M$ apparaît dans les deux vecteurs. Écris $${v('M', 'B')} = ${v('M', 'A')} + ${v('A', 'B')}$, ou bien note $M(x ; y)$ et travaille avec les coordonnées.`, hint2: `En abscisses : $${kv(a, `(${A[0]} - x)`)} ${kv(b, `(${B[0]} - x)`, 1)} = 0$.`,
              solution: `Avec la relation de Chasles, $${v('M', 'B')} = ${v('M', 'A')} + ${v('A', 'B')}$. L'égalité devient $${kv(S, v('M', 'A'))} ${kv(b, v('A', 'B'), 1)} = \\vec{0}$, donc $${kv(S, v('A', 'M'))} = ${kv(b, v('A', 'B'))}$${S === 1 ? '' : `, soit $${v('A', 'M')} = ${fr(b, S)}${v('A', 'B')}$`}.\n\nOr $${v('A', 'B')}${col(som(B, A, -1))}$, donc $${v('A', 'M')}${col(som(M, A, -1))}$.\n\nOn ajoute les coordonnées de $A$ : $M(${M.join(' ; ')})$.`,
              fautes: [{ a: cpl(N), m: `Ce point vérifie $${kv(b, v('M', 'A'))} ${kv(a, v('M', 'B'), 1)} = \\vec{0}$ : les coefficients de $A$ et de $B$ sont échangés.` }, { a: `(${rep(I[0])};${rep(I[1])})`, m: `C'est le milieu de $[AB]$, pour lequel $${v('M', 'A')} + ${v('M', 'B')} = \\vec{0}$. Ici, il y a d'autres coefficients.` },
                { a: cpl(som(M, A, -1)), m: `Ce sont les coordonnées du vecteur $${v('A', 'M')}$. Il reste à trouver celles du point $M$.` }, { a: cpl(som(A, d, -b)), m: `Vérifie le sens : $${v('M', 'A')}$ et $${v('A', 'M')}$ sont opposés. Ton point est de l'autre côté de $A$.` }]
            });
          },
          () => { // rencontre
            const { A, u, w, t, B } = cherche(() => { const A0 = [rnd(-9, 9), rnd(-9, 9)], x = [nz(3), nz(3)], y = [nz(3), nz(3)], n = rnd(4, 9); return { A: A0, u: x, w: y, t: n, B: [0, 1].map((i) => A0[i] + n * (x[i] - y[i])) }; },
              ({ A: a, u: x, w: y, t: n, B: b }) => x[0] !== y[0] && x[1] !== y[1] && !(x[0] === -y[0] && x[1] === -y[1]) && b.every((z) => abs(z) < 25) && som(a, x, n).every((z) => z && abs(z) < 26) && Math.hypot(b[0] - a[0], b[1] - a[1]) > 6), R = som(A, u, t);
            const mi = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
            return exo({
              title: 'Deux robots se rencontrent', skill: 'Traduire un mouvement par une égalité vectorielle',
              statement: `Dans un entrepôt muni d'un repère orthonormé (unité : le mètre), deux robots démarrent en même temps. Le premier part de ${pt('A', A)} et se déplace chaque seconde du vecteur $\\vec{u}${col(u)}$. Le second part de ${pt('B', B)} et se déplace chaque seconde du vecteur $\\vec{v}${col(w)}$.\n\nIls arrivent au même point au même moment. Quelles sont les coordonnées de ce point ?${COUPLE}`, answer: cpl(R),
              hint1: 'Au bout de $t$ secondes, le premier robot s\'est déplacé de $t\\vec{u}$. Où est-il ? Et le second ?', hint2: `En abscisses, on veut $${A[0]} ${plus(u[0])}t = ${B[0]} ${plus(w[0])}t$.`.replace(/([+-]) 1t/g, '$1 t'),
              solution: `Au bout de $t$ secondes, le premier robot a pour abscisse $${A[0]} ${plus(u[0])}t$ et le second $${B[0]} ${plus(w[0])}t$.\n\nCes abscisses sont égales quand $${kv(u[0] - w[0], 't')} = ${B[0] - A[0]}$, soit $t = ${t}$.\n\nÀ cet instant, l'ordonnée du premier est $${A[1]} ${plus(u[1])} \\times ${t} = ${R[1]}$ et celle du second $${B[1]} ${plus(w[1])} \\times ${t} = ${R[1]}$ : ils sont bien au même endroit.\n\nComme $${A[0]} ${plus(u[0])} \\times ${t} = ${R[0]}$, le point de rencontre est $(${R.join(' ; ')})$.`.replace(/([+-]) 1t/g, '$1 t'),
              fautes: [{ a: cpl([t * u[0], t * u[1]]), m: 'C\'est le déplacement du premier robot depuis son départ. Ajoute-le aux coordonnées de $A$.' }, { a: cpl([t * w[0], t * w[1]]), m: 'C\'est le déplacement du second robot depuis son départ. Ajoute-le aux coordonnées de $B$.' }, ...(eg(mi, R) ? [] : [{ a: `(${rep(mi[0])};${rep(mi[1])})`, m: 'C\'est le milieu de $[AB]$. Rien ne dit que les robots s\'y croisent : cherche à quel instant ils ont les mêmes coordonnées.' }]),
                { a: [cpl(som(A, u)), cpl(som(B, w))], m: 'C\'est la position d\'un des robots au bout d\'une seconde. Cherche l\'instant où les deux ont les mêmes coordonnées.' }]
            });
          },
          () => { // points à coordonnées entières
            const { A, p, g } = cherche(() => ({ A: [rnd(-9, 9), rnd(-9, 9)], p: [nz(5), nz(5)], g: rnd(4, 10) }), ({ p: e }) => G.gcd(abs(e[0]), abs(e[1])) === 1 && abs(e[0]) > 1 && abs(e[1]) > 1), B = som(A, p, g), M = som(A, p);
            return exo({
              title: 'Points à coordonnées entières d\'un segment', skill: 'Utiliser la colinéarité pour dénombrer',
              statement: `Dans un repère, on donne ${pt('A', A)} et ${pt('B', B)}.\n\nCombien de points du segment $[AB]$, extrémités comprises, ont des coordonnées entières ?`, answer: String(g + 1),
              hint1: `Calcule $${v('A', 'B')}$. Existe-t-il un vecteur plus petit, colinéaire à lui et de même sens, dont les coordonnées sont encore entières ?`, hint2: `$${v('A', 'B')}${col([g * p[0], g * p[1]])}$ : par quel nombre entier peut-on diviser les deux coordonnées ?`,
              solution: `$${v('A', 'B')}${col([g * p[0], g * p[1]])}$. Le plus grand entier qui divise les deux coordonnées est $${g}$, donc $${v('A', 'B')} = ${g}\\vec{u}$ avec $\\vec{u}${col(p)}$.\n\nOn ne peut plus simplifier : $\\vec{u}$ est le plus petit déplacement, dans cette direction et ce sens, à coordonnées entières. Depuis $A$, on rencontre $${pt('M', M).slice(1)}, puis les suivants en ajoutant $\\vec{u}$ à chaque fois.\n\nOn arrive en $B$ après $${g}$ déplacements. Avec le point de départ $A$, cela fait $${g + 1}$ points.`,
              fautes: [{ a: String(g), m: `C'est le nombre de petits déplacements qui mènent de $A$ à $B$. La question porte sur des points : fais un dessin avec deux déplacements seulement et compte les points.` }, { a: String(g - 1), m: 'As-tu bien compté les extrémités $A$ et $B$ ?' },
                { a: [String(g * abs(p[0]) + 1), String(g * abs(p[0]))], m: 'Toutes les abscisses entières ne donnent pas une ordonnée entière. Teste le point du segment qui suit immédiatement $A$ en abscisse.' }, { a: [String(g * abs(p[1]) + 1), String(g * abs(p[1]))], m: 'Toutes les ordonnées entières ne donnent pas une abscisse entière. Teste le point du segment qui suit immédiatement $A$ en ordonnée.' }, { a: '2', m: 'Les points $A$ et $B$ conviennent, mais ce ne sont pas les seuls : il y en a d\'autres sur le segment.' }]
            });
          },
          () => { // déplacements répétés
            const { D, U, n } = cherche(() => ({ D: [nz(9), nz(9)], U: [0, 1, 2].map(() => [rnd(-4, 5), rnd(-4, 5)]), n: 3 * rnd(6, 16) + rnd(1, 2) }), ({ U: x }) => { const s = som(som(x[0], x[1]), x[2]); return x.every((z) => z[0] || z[1]) && s[0] && s[1] && abs(s[0]) !== abs(s[1]) && abs(s[0]) < 5 && abs(s[1]) < 5 && x[0][0] && x[0][1] && x[0][0] + x[1][0] && x[0][1] + x[1][1] && det(x[0], x[1]) !== 0; });
            const s = som(som(U[0], U[1]), U[2]), k = Math.floor(n / 3), r = n % 3, apres = som(D, s, k), F = r === 1 ? som(apres, U[0]) : som(som(apres, U[0]), U[1]), N = ['u', 'v', 'w'];
            return exo({
              title: 'Déplacements répétés', skill: 'Repérer un motif et multiplier un vecteur par un entier',
              statement: `Sur un écran, un point part de ${pt('D', D)}. Il se déplace de $\\vec{u}${col(U[0])}$, puis de $\\vec{v}${col(U[1])}$, puis de $\\vec{w}${col(U[2])}$, et recommence toujours dans le même ordre : $\\vec{u}$, $\\vec{v}$, $\\vec{w}$, $\\vec{u}$, etc.\n\nQuelles sont ses coordonnées après $${n}$ déplacements ?${COUPLE}`, answer: cpl(F),
              hint1: 'De quel vecteur le point se déplace-t-il au cours d\'un motif complet $\\vec{u}$, $\\vec{v}$, $\\vec{w}$ ? Combien de motifs complets y a-t-il ?', hint2: `$${n} = 3 \\times ${k} + ${r}$, et un motif complet correspond au vecteur $${col(s)}$.`,
              solution: `Un motif complet déplace le point de $\\vec{u} + \\vec{v} + \\vec{w}$, de coordonnées $${col(s)}$.\n\n$${n} = 3 \\times ${k} + ${r}$ : il y a $${k}$ motifs complets, puis ${r === 1 ? 'le déplacement $\\vec{u}$' : 'les déplacements $\\vec{u}$ et $\\vec{v}$'}.\n\nAprès les motifs complets, le point est en $(${D[0]} + ${k} \\times ${par(s[0])}\\,;\\,${D[1]} + ${k} \\times ${par(s[1])})$, soit $(${apres.join(' ; ')})$.\n\nOn ajoute ${r === 1 ? '$\\vec{u}$' : '$\\vec{u}$ et $\\vec{v}$'} : le point arrive en $(${F.join(' ; ')})$.`,
              fautes: [{ a: cpl(apres), m: `C'est la position après les motifs complets. Combien de déplacements reste-t-il à faire pour arriver à $${n}$ ?` }, { a: cpl(som(F, D, -1)), m: 'C\'est le vecteur du déplacement total. Le point ne part pas de l\'origine : ajoute les coordonnées de $D$.' }, { a: cpl(som(D, s, n)), m: `Tu as répété $${n}$ fois le motif complet. Un motif compte déjà trois déplacements.` },
                { a: cpl(som(D, s, k + 1)), m: 'Tu as terminé le dernier motif. Vérifie combien de ses déplacements ont vraiment été faits.' }].filter((x, i, l) => l.findIndex((y) => y.a === x.a) === i)
            });
          },
          () => { // alignement dans un parallélogramme
            const vert = Math.random() < 0.5, [P, Q] = vert ? ['D', 'B'] : ['B', 'D'], [n, d] = pick([[3, 2], [4, 3], [5, 4], [5, 2], [5, 3], [3, 1], [7, 4], [-1, 1], [-2, 1], [-1, 2], [-3, 2], [1, 3], [2, 5], [1, 4], [2, 3], [3, 4], [3, 5]].filter(([x, y]) => !vert || (x > -2 * y && x < 3 * y && 4 * x !== 5 * y))), a = n / d, k = a / (a - 1), AB = v('A', P), AD = v('A', Q);
            const l = vert ? 150 : Math.min(150, 250 / (Math.max(1.35, a) - Math.min(0, a))), p = (x, y) => [x * l + y * 42, -y * 88], g = p(0.5, 0.5), E = vert ? p(0, a) : p(a, 0), S = [[0, 0], [1, 0], [1, 1], [0, 1]].map((z) => p(...z)), [bas, haut] = [Math.min(0, a) - 0.12, Math.max(1, a) + 0.12];
            const dessin = fig(`Parallélogramme ABCD. Le point E est sur la droite (A${P}), ${a > 1 ? `au-delà de ${P}` : a < 0 ? 'de l\'autre côté de A' : `entre A et ${P}`}. La droite (EC) est tracée en pointillés, ainsi que les droites (AB) et (AD).`,
              L(...p(vert ? -0.2 : bas, 0), ...p(vert ? 1.35 : haut, 0), { c: C.gris, w: 1.4, d: '5 4' }) + L(...p(0, vert ? bas : -0.25), ...p(0, vert ? haut : 1.35), { c: C.gris, w: 1.4, d: '5 4' }) + L(E[0] + 0.12 * (E[0] - S[2][0]), E[1] + 0.12 * (E[1] - S[2][1]), S[2][0] + 0.12 * (S[2][0] - E[0]), S[2][1] + 0.12 * (S[2][1] - E[1]), { c: C.orange, w: 1.8, d: '5 4' })
              + polygone(S, { c: C.bleu, fond: C.bleu, f: 0.1 }) + S.map((z, i) => point(z) + (i === 2 ? T(z[0] + 16, z[1] + (vert ? a > 1 ? -3 : 14 : a > 1.2 ? -3 : 14), 'C', { g: 700, h: 1 }) : nom(z, 'ABCD'[i], g))).join('') + point(E, C.orange) + (vert ? T(E[0] - 17, E[1] + (a > 1 ? 15 : -4), 'E', { c: C.orange, g: 700, h: 1 }) : T(E[0], 22, 'E', { c: C.orange, g: 700, h: 1 })));
            const ec = `${fr(d - n, d) === '1' ? '' : fr(d - n, d) === '-1' ? '-' : fr(d - n, d)}${AB} + ${AD}`, co = (x, y) => (fr(x, y) === '1' ? '' : fr(x, y) === '-1' ? '-' : fr(x, y));
            return exo({
              title: 'Aligner trois points dans un parallélogramme', skill: 'Utiliser la décomposition d\'un vecteur pour un alignement',
              statement: `$ABCD$ est un parallélogramme. Le point $E$ est défini par $${v('A', 'E')} = ${co(n, d)}${AB}$. Le point $F$, non placé sur la figure, est sur la droite $(A${Q})$ : $${v('A', 'F')} = k${AD}$.${dessin}Pour quelle valeur de $k$ les points $E$, $C$ et $F$ sont-ils alignés ?\n\n*Répondre par un entier ou une fraction irréductible, par exemple 5/7.*`, answer: rep(n, n - d),
              hint1: `Exprime $${v('E', 'C')}$, puis $${v('E', 'F')}$, en fonction de $${AB}$ et $${AD}$. À quelle condition ces vecteurs sont-ils colinéaires ?`, hint2: `$${v('E', 'C')} = ${v('E', 'A')} + ${AB} + ${v(P, 'C')} = ${ec}$, et $${v('E', 'F')} = ${v('E', 'A')} + ${v('A', 'F')}$.`,
              solution: `Avec la relation de Chasles et $${v(P, 'C')} = ${AD}$ :\n\n- $${v('E', 'C')} = ${v('E', 'A')} + ${AB} + ${v(P, 'C')} = ${ec}$ ;\n- $${v('E', 'F')} = ${v('E', 'A')} + ${v('A', 'F')} = ${co(-n, d)}${AB} + k${AD}$.\n\nLes trois points sont alignés si $${v('E', 'F')}$ est colinéaire à $${v('E', 'C')}$. Le coefficient de $${AD}$ est $1$ dans $${v('E', 'C')}$ et $k$ dans $${v('E', 'F')}$ : il faut $${v('E', 'F')} = k${v('E', 'C')}$.\n\nPour $${AB}$, on obtient $k \\times ${/^-/.test(fr(d - n, d)) ? `\\left(${fr(d - n, d)}\\right)` : fr(d - n, d)} = ${fr(-n, d)}$, donc $k = ${fr(n, n - d)}$.`,
              fautes: [{ a: rep(n - d, n), m: 'Le quotient est à l\'envers. Écris l\'égalité sur les coefficients de $' + AB + '$, puis isole $k$.' }, { a: rep(n, d), m: `Tu as repris le coefficient de $${AB}$. Les points $E$ et $F$ jouent des rôles différents : exprime d'abord $${v('E', 'C')}$ et $${v('E', 'F')}$.` }, { a: rep(-n, n - d), m: 'Vérifie les signes : $' + v('E', 'A') + '$ est l\'opposé de $' + v('A', 'E') + '$.' }, { a: '1', m: `Avec cette valeur, $F$ serait en $${Q}$. Les points $E$, $C$ et $${Q}$ ne sont pas alignés : regarde la figure.` }]
            });
          },
          () => { // démonstrations
            const k = pick(['3', '4', '-2', '-3', '\\frac{1}{4}', '\\frac{2}{3}', '\\frac{3}{5}']), op = k[0] === '-' ? k.slice(1) : `-${k}`, m = rnd(2, 5), [a, b, c0, n] = pick([['A', 'B', 'I', 'M'], ['E', 'F', 'K', 'P'], ['R', 'S', 'J', 'N']]), AB = v('A', 'B'), AC = v('A', 'C');
            return pick([
              () => ordre({
                titre: 'Une démonstration à remettre dans l\'ordre', competence: 'Enchaîner les étapes d\'une preuve avec des vecteurs', redaction: true,
                sujet: `$ABC$ est un triangle. Les points $E$ et $F$ vérifient $${v('A', 'E')} = ${k}${AB}$ et $${v('A', 'F')} = ${k}${AC}$. On veut démontrer que les droites $(EF)$ et $(BC)$ sont parallèles.`,
                etapes: [`D'après la relation de Chasles, $${v('E', 'F')} = ${v('E', 'A')} + ${v('A', 'F')}$.`, `En remplaçant avec les données, on obtient $${v('E', 'F')} = ${op}${AB} ${k[0] === '-' ? `- ${op}` : `+ ${k}`}${AC}$.`, `Comme $-${AB} = ${v('B', 'A')}$, on factorise : $${v('E', 'F')} = ${k}\\left(${v('B', 'A')} + ${AC}\\right)$.`, `Avec de nouveau la relation de Chasles, cette parenthèse vaut $${v('B', 'C')}$, donc $${v('E', 'F')} = ${k}${v('B', 'C')}$.`, `$${v('E', 'F')}$ et $${v('B', 'C')}$ sont donc colinéaires : $(EF)$ et $(BC)$ sont parallèles.`],
                retenir: 'On part du vecteur cherché, on passe par le point commun aux données, puis on factorise.', indice: `Le point $A$ est commun aux deux données : on commence par décomposer $${v('E', 'F')}$ en passant par ce point.`
              }),
              () => ordre({
                titre: 'Une démonstration à remettre dans l\'ordre', competence: 'Enchaîner les étapes d\'une preuve avec des vecteurs', redaction: true,
                sujet: `$${c0}$ est le milieu de $[${a}${b}]$ et $${n}$ est un point quelconque. On veut démontrer que $${v(n, a)} + ${v(n, b)} = 2${v(n, c0)}$.`,
                etapes: [`D'après la relation de Chasles, $${v(n, a)} = ${v(n, c0)} + ${v(c0, a)}$ et $${v(n, b)} = ${v(n, c0)} + ${v(c0, b)}$.`, `En additionnant ces deux égalités : $${v(n, a)} + ${v(n, b)} = 2${v(n, c0)} + ${v(c0, a)} + ${v(c0, b)}$.`, `Dans cette somme, $${v(c0, a)} + ${v(c0, b)} = \\vec{0}$, car $${c0}$ est le milieu de $[${a}${b}]$.`, `Il reste $${v(n, a)} + ${v(n, b)} = 2${v(n, c0)}$.`],
                retenir: 'Pour utiliser un milieu, on fait apparaître ce point avec la relation de Chasles.', indice: `Il faut faire apparaître le point $${c0}$ dans chacun des deux vecteurs.`
              }),
              () => ordre({
                titre: 'Une démonstration à remettre dans l\'ordre', competence: 'Enchaîner les étapes d\'une preuve avec des vecteurs', redaction: true,
                sujet: `$ABC$ est un triangle. Le point $M$ vérifie $${v('A', 'M')} = ${m + 1}${AB} - ${m}${AC}$. On veut démontrer que $B$, $C$ et $M$ sont alignés.`,
                etapes: [`D'après la relation de Chasles, $${v('B', 'M')} = ${v('B', 'A')} + ${v('A', 'M')}$.`, `En remplaçant $${v('A', 'M')}$, on obtient $${v('B', 'M')} = -${AB} + ${m + 1}${AB} - ${m}${AC}$.`, `On réduit, puis on factorise : $${v('B', 'M')} = ${m}\\left(${AB} - ${AC}\\right)$.`, `Avec de nouveau la relation de Chasles, $${AB} - ${AC} = ${v('C', 'A')} + ${AB} = ${v('C', 'B')}$, donc $${v('B', 'M')} = ${m}${v('C', 'B')}$.`, `$${v('B', 'M')}$ et $${v('C', 'B')}$ sont donc colinéaires, avec le point $B$ en commun : $B$, $C$ et $M$ sont alignés.`],
                retenir: 'Pour un alignement, on cherche deux vecteurs colinéaires qui ont un point en commun.', indice: `On étudie le vecteur $${v('B', 'M')}$, en passant par le point $A$ de la donnée.`
              })
            ])();
          }
        ]
      };
    }
  });

  /** Valeur de m pour que u(a ; b) et v(c ; m) soient colinéaires : erreurs prévues */
  function m1(o, u, c, bon) {
    const [a, b] = u;
    return [{ a: String(-bon), m: 'La taille est bonne, mais pas le signe. Remplace $m$ par ta réponse et calcule le déterminant : est-il nul ?' }, { a: o.fraction(a * c, b), m: 'Tu as multiplié les deux abscisses entre elles. Dans le déterminant, on multiplie en croix : une abscisse avec une ordonnée.' },
      { a: String(b + c - a), m: 'Tu as ajouté le même nombre aux deux coordonnées. Des vecteurs colinéaires ont des coordonnées **proportionnelles** : on multiplie.' }, { a: o.fraction(b, c), m: 'Vérifie ton équation : $\\det(\\vec{u}, \\vec{v})$ contient deux produits, dont un seul contient $m$.' }, { a: String(b * c), m: 'C\'est la valeur du produit où $m$ apparaît, pas celle de $m$ : il reste une division.' }];
  }
})();
