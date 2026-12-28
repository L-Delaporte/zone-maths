/**
 * 1A3 (1re spécialité, Fonction dérivée, règles de dérivation et variations) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/1A3.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, txt, fr, par, plus, poly, rep, repPoly, exo, qcm, tableau } = G.atelier;
  const { C, T, L, rect, fig, repere } = G.atelierFigures;
  const { signes, variations } = G.atelierTableaux;
  /** 5/7 n'est jamais la réponse : les dénominateurs valent au plus 6, ou 9 */
  const ENT = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 5/7.*';

  // ------------------------------------------------------------------ relire les énoncés existants
  /** Polynôme écrit en LaTeX ou au clavier : coefficients par exposant croissant */
  const lire = (s) => {
    const c = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    for (const m of String(s).replace(/\s/g, '').matchAll(/([+-]?)(\d*)(x?)(?:\^\{?(\d)\}?)?/g)) if (m[2] || m[3]) c[m[3] ? +(m[4] || 1) : 0] += (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]);
    return c;
  };
  const val = (c, x) => c.reduce((s, k, i) => s + k * x ** i, 0);
  const der = (c) => c.slice(1).map((k, i) => k * (i + 1));
  const pareil = (a, b) => a.every((k, i) => k === (b[i] || 0));
  /** Une réponse fausse ne reçoit qu'un message, le premier de la liste ; un message de contrôle, commun à plusieurs intervalles, laisse de côté l'intervalle juste */
  const uniques = (l, j) => {
    const plat = (t) => (typeof t === 'string' ? t.replace(/[$\s]/g, '') : t), vus = new Set();
    const juste = plat(String(j));
    return l.map(({ a, m }) => ({ a: [].concat(a).filter((t) => !vus.has(plat(t)) && vus.add(plat(t)) && !(/[[\]]/.test(t) && plat(t) === juste)), m })).filter((x) => x.a.length);
  };
  const ESSAI = 'Contrôle avec un nombre de cet ensemble : calcule son image par chacune des deux expressions, puis compare.';
  const SENS = 'Calcule $f\'(x)$ pour un nombre de cet intervalle : son signe est-il celui que tu attends ?';

  const fautes = (q, o) => {
    const s = q.statement, X = (n, d = 1) => o.fraction(n, d), P = (c) => { const d = c.slice().reverse(), i = d.findIndex((k) => k); return i < 0 ? '0' : o.polynome(d.slice(i)); };
    const lu = (re) => (s.match(re) || []).slice(1), ent = (re) => lu(re).map(Number);
    const F = lire((s.match(/f\(x\) = ([^$]*)\$/) || ['', ''])[1]), f = (x) => val(F, x), df = (x) => val(der(F), x);
    /** Message pour chaque mauvais choix d'un QCM */
    const choix = (dire) => (q.options || []).filter((t, i) => i !== q.correctIndex).map((t) => ({ a: t, m: dire(t.replace(/\$/g, '')) }));
    const bon = q.options ? q.options[q.correctIndex] : String(q.answer), nombres = (t) => (String(t).replace(/−/g, '-').match(/-?\d+/g) || []).map(Number);
    /** Points « (x ; y) » de la description d'une figure */
    const pts = () => [...(s.match(/aria-label="([^"]*)"/) || ['', ''])[1].replace(/−/g, '-').matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]);
    /** Facteurs affines (ax + b)(cx + d) */
    const facteurs = () => lu(/f\(x\) = \(([^)]*)\)\(([^)]*)\)/).map(lire);
    switch (q.title) {
      case 'Dérivée d\'une fonction polynôme': {
        const D = der(F), garde = [D[0] + F[0], ...D.slice(1)], haut = F.map((k, i) => (i ? k * i : 0)), bas = F.slice(1), x1 = [0, D[0] + D[1], ...D.slice(2)];
        const M = [[garde, 'Tu as gardé le nombre ajouté à la fin. C\'est une constante : sa dérivée est $0$.'], [haut, 'Tu as multiplié chaque terme par son exposant. Il faut aussi diminuer cet exposant de $1$.'],
          [bas, 'Tu as diminué les exposants, sans multiplier par eux : $(x^n)\' = nx^{n-1}$.'], [x1, 'La dérivée de $kx$ est le nombre $k$ : il ne reste pas de $x$ dans ce terme.'], [[0, ...D.slice(1)], 'Il manque la dérivée du terme en $x$ : celle de $kx$ est $k$.']];
        return M.filter(([c]) => !pareil(c, D) && c.some((k) => k)).map(([c, m]) => ({ a: P(c), m })).concat(choix((t) => {
          const c = lire(t.replace(/^.*?= /, '')), k = M.find(([w]) => pareil(w, c));
          return k ? k[1] : 'Reprends terme par terme : on multiplie par l\'exposant, puis on diminue l\'exposant de $1$. Surveille aussi les signes.';
        }));
      }
      case 'Position relative de deux courbes': case 'Position relative d\'une courbe et d\'une tangente': {
        const n = nombres(q.answer.replace(/∞/g, '')), [u, v] = n, I = (...l) => l.map(([a, b]) => `]${a};${b}[`).join('∪'), inf = '-∞', sup = '+∞';
        if (/tangente/.test(q.title)) {
          const [a] = ent(/abscisse \$(-?\d+)\$/), r = n.find((x) => x !== a);
          return [
            { a: [r < a ? I([r, sup]) : I([inf, r])], m: `Pour $x = ${a}$, la courbe et la tangente se touchent : la courbe n'est pas **strictement** d'un côté en ce point.` },
            { a: [I([inf, r]), I([r, sup]), I([inf, a], [a, r]), I([r, a], [a, sup])], m: ESSAI }, { a: [I([inf, a]), I([a, sup])], m: `La différence s'annule en $${a}$ sans changer de signe : elle est multipliée par un carré. Cherche son autre racine.` }
          ];
        }
        if (n.length === 1) return [{ a: [I([inf, u]), I([u, sup])], m: ESSAI }, { a: [I([inf, -u]), I([-u, sup])], m: 'Reprends la résolution : pour ta borne, les deux courbes ont-elles la même ordonnée ?' }, { a: [`[${u};+∞[`, `]-∞;${u}]`], m: 'Regarde le crochet : pour cette borne, les deux courbes se coupent. L\'énoncé dit « strictement ».' }];
        if (n.length === 2) {
          const D = lire(lu(/f\(x\) = ([^$]*)\$/)[0]).map((k, i) => k - lire(lu(/g\(x\) = ([^$]*)\$/)[0])[i]);
          if (!D[3]) return [{ a: [I([u, v]), I([inf, u], [v, sup])], m: ESSAI }, { a: [I([-v, -u]), I([inf, -v], [-u, sup])], m: 'Vérifie les racines : remplace $x$ par tes bornes dans $f(x) - g(x)$. Trouves-tu $0$ ?' }, { a: [I([inf, u]), I([inf, v]), I([u, sup]), I([v, sup])], m: 'Une seule borne ne convient pas : la différence change de signe à chacune de ses deux racines.' }];
        }
        const [a, b, c] = n.slice().sort((x, y) => x - y);
        return [{ a: [I([a, b], [c, sup]), I([inf, a], [b, c])], m: ESSAI }, { a: [I([inf, a], [c, sup]), I([a, c]), I([b, c]), I([a, b])], m: 'La différence a **trois** racines, car on peut mettre $x$ en facteur. Dresse son tableau de signes avec les trois.' }];
      }
      case 'Variations lues sur la courbe d\'une fonction': case 'Variations de $f$ lues sur la courbe de $f\'$': {
        const der2 = /courbe de/.test(q.title) && /'/.test(q.title), mots = (t) => (t.match(/(dé)?croissante/g) || []).length;
        return choix((t) => {
          if (der2) return mots(t) === 2 ? 'Tu as décrit la courbe de $f\'$, qui change de sens à son sommet. Pour $f$, regarde quand cette courbe est au-dessus ou en dessous de l\'axe des abscisses.' : 'Reprends le lien : là où $f\'(x)$ est positive, que fait $f$ ? Lis d\'abord le signe de $f\'(x)$ à gauche du graphique.';
          return mots(t) === 2 ? 'Suis la courbe jusqu\'au bout : combien de fois change-t-elle de sens ? Chaque changement donne une borne.' : 'Suis la courbe de la gauche vers la droite : au début, monte-t-elle ou descend-elle ?';
        });
      }
      case 'Nombre dérivé d\'une fonction de référence': {
        const [e, t] = lu(/f\(x\) = ([^$]*)\$\. Calculer \$f'\((-?\d+)\)/), a = Number(t), r = Math.round(Math.sqrt(Math.abs(a))), IMG = `C'est $f(${a})$. On demande $f'(${a})$ : dérive d'abord, remplace ensuite.`, EXP = 'Il manque une étape : $(x^n)\' = nx^{n-1}$. On multiplie par l\'exposant **et** on le diminue de $1$.';
        if (/sqrt/.test(e)) return [{ a: X(1, r), m: 'Il manque le facteur $2$ : le dénominateur est $2\\sqrt{x}$.' }, { a: X(r), m: IMG }, { a: X(1, 2 * a), m: 'Au dénominateur, c\'est $2\\sqrt{x}$, et non $2x$ : calcule la racine carrée.' }, { a: X(2 * r), m: 'C\'est $2\\sqrt{x}$. Dans la formule, ce nombre est au dénominateur.' }];
        if (/frac/.test(e)) return [{ a: X(1, a * a), m: 'La dérivée de $\\dfrac{1}{x}$ porte un signe $-$ : la fonction inverse est décroissante sur chacun de ses deux intervalles.' }, { a: X(1, a), m: IMG }, { a: X(-1, a), m: 'Au dénominateur de la dérivée, $x$ est au carré.' }];
        const n = +e.slice(-1);
        return [{ a: String(a ** n), m: IMG }, { a: [String(a ** (n - 1)), String(n * a ** n)], m: EXP }, { a: String(n * a), m: `Dans $f'(x) = ${n}x^${n - 1}$, n'oublie pas l'exposant.` }];
      }
      case 'Dérivée d\'une somme de fonctions de référence': {
        const [e, t] = lu(/f\(x\) = ([^$]*)\$[^$]*(?:\$[^$]*\$)?\. Calculer \$f'\((-?\d+)\)/), x = Number(t), IMG = { m: `C'est $f(${x})$, et non $f'(${x})$ : dérive d'abord, remplace $x$ ensuite.` };
        if (/sqrt/.test(e)) {
          const [, u, v] = e.match(/^(-?\d*)\\sqrt\{x\} (.*)x$/), a = u === '' ? 1 : u === '-' ? -1 : +u, w = v.replace(' ', ''), b = w === '+' ? 1 : w === '-' ? -1 : +w, r = Math.sqrt(x);
          return [{ a: X(a * r + b * x), ...IMG }, { a: X(a + b * r, r), m: 'La dérivée de $\\sqrt{x}$ est $\\dfrac{1}{2\\sqrt{x}}$ : il manque le facteur $2$ au dénominateur.' }, { a: X(1 + 2 * b * r, 2 * r), m: 'Le nombre qui multiplie $\\sqrt{x}$ multiplie aussi sa dérivée.' }, { a: X(a, 2 * r), m: 'Il manque la dérivée du terme en $x$ : celle de $kx$ est $k$.' }];
        }
        if (/frac/.test(e)) {
          const [, u, g, d] = e.match(/^(-?\d*)x\^2 ([+-]) \\frac\{(\d+)\}/), a = u === '' ? 1 : u === '-' ? -1 : +u, b = +(g + d);
          return [{ a: X(2 * a * x ** 3 + b, x * x), m: 'Vérifie le signe : la dérivée de $\\dfrac{1}{x}$ est $-\\dfrac{1}{x^2}$.' }, { a: X(a * x ** 3 + b, x), ...IMG }, { a: X(a * x ** 3 - b, x * x), m: 'La dérivée de $x^2$ est $2x$ : il manque ce facteur $2$.' }, { a: X(2 * a * x), m: 'Il manque la dérivée du second terme, celui en $\\dfrac{1}{x}$.' }];
        }
        const [b, , a] = F.slice(1);
        return [{ a: X(f(x)), ...IMG }, { a: X(3 * a * x * x + b * x), m: 'La dérivée de $kx$ est le nombre $k$ : il ne reste pas de $x$ dans ce terme.' }, { a: X(a * x * x + b), m: 'La dérivée de $x^3$ est $3x^2$ : il manque ce facteur $3$.' }, { a: X(3 * a * x * x), m: 'Il manque la dérivée du terme en $x$ : celle de $kx$ est $k$.' }];
      }
      case 'Dérivée d\'un quotient': case 'Dérivée de l\'inverse d\'une fonction': {
        const inv = /inverse/.test(q.title), [g, h, k] = lu(/f\(x\) = (-?)\\frac\{([^}]*)\}\{([^}]*)\}/), u = lire(h).map((z) => (g ? -z : z)), v = lire(k), [b, a] = u, [d, c] = v, K = b;
        const M = inv ? [[K * c, 'Vérifie le signe : la dérivée de $\\dfrac{1}{v}$ est $-\\dfrac{v\'}{v^2}$, avec un signe $-$ devant.'], [K, 'Il manque $v\'(x)$ au numérateur : la dérivée de $\\dfrac{1}{v}$ est $-\\dfrac{v\'}{v^2}$.'], [-c, 'Le nombre placé au numérateur de $f(x)$ multiplie aussi la dérivée.'], [-K, 'Il manque $v\'(x)$ au numérateur : la dérivée de $\\dfrac{1}{v}$ est $-\\dfrac{v\'}{v^2}$.']]
          : [[b * c - a * d, 'Vérifie l\'ordre des termes : le numérateur est $u\'v - uv\'$, et non $uv\' - u\'v$.'], [a * d + b * c, 'Le signe $-$ porte sur tout le produit $uv\'$ : garde $u(x)$ entre parenthèses avant de développer.'], [a * d, 'Il manque une partie de $uv\'$ : dans la parenthèse $u(x)$, le nombre seul compte aussi.'], [a * c, 'C\'est $u\'v\'$. Pour un quotient, le numérateur de la dérivée est $u\'v - uv\'$.'], [a, 'C\'est seulement $u\'(x)$. Le numérateur de la dérivée est $u\'v - uv\'$.']];
        return M.map(([n, m]) => ({ a: String(n), m })).concat(choix((t) => {
          const [, z, num, den] = t.match(/(-?)(?:\\frac\{([^}]*)\}\{(.*)\})?$/) || [], n = num && !/x/.test(num) ? Number(z + num) : NaN, m = M.find(([w]) => w === n);
          if (num === undefined || !/\^2$/.test(den)) return 'Le dénominateur de $f(x)$ est élevé au carré dans la dérivée.';
          if (Number.isNaN(n)) return 'Au numérateur, tu as gardé $u(x)$. Il faut calculer $u\'v - uv\'$.';
          return m ? m[1] : 'Écris $u$, $v$, $u\'$ et $v\'$ sur une ligne, puis remplace dans la formule, sans sauter d\'étape.';
        }));
      }
      case 'Lire les solutions de $f\'(x) = 0$ sur une courbe': {
        const [[p, y], [r, z]] = pts();
        return [{ a: `(${p};${y})`, m: 'Ce sont les coordonnées d\'un seul point. On demande les abscisses des **deux** points où la tangente est horizontale.' }, { a: `(${r};${z})`, m: 'Ce sont les coordonnées d\'un seul point. On demande les abscisses des **deux** points où la tangente est horizontale.' }, { a: [`(${y};${z})`, `(${z};${y})`], m: 'Tu as lu les ordonnées des points où la courbe change de sens. Les solutions sont des valeurs de $x$, donc des **abscisses**.' }];
      }
      case 'Dérivée d\'un produit avec la racine carrée': case 'Dérivée d\'un produit': {
        const rac = s.match(/= \(([^)]*)\)\\sqrt\{x\}/);
        if (rac) {
          const [b, a] = lire(rac[1]), UV = 'Tu as multiplié les deux dérivées. Or $(uv)\' = u\'v + uv\'$ : il y a deux termes.';
          return [{ a: `(0;${a})`, m: UV }, { a: `(${a};${b})`, m: 'C\'est seulement le terme $uv\'$. Il faut ajouter $u\'v$, écrit avec le même dénominateur $2\\sqrt{x}$.' }, { a: `(${2 * a};0)`, m: 'C\'est seulement le terme $u\'v$. Il faut ajouter $uv\'$.' }, { a: `(${2 * a};${b})`, m: 'Le premier terme donne $2 \\times u\' \\times x$, mais $uv\'$ apporte aussi un terme en $x$ : additionne les deux.' }]
            .concat(choix((t) => (/\+ \\frac/.test(t) ? 'Dans le second terme, $v\'$ est multiplié par $u(x)$ : il manque ce facteur.' : new RegExp(`frac\\{${a === 1 ? '(1|x)' : a === -1 ? '-(1|x)' : a}\\}`).test(t) ? UV : /x\}$/.test(t) && !/frac/.test(t) ? 'C\'est seulement le terme $u\'v$. Il faut ajouter $uv\'$.' : 'Reprends la réduction au même dénominateur : $\\sqrt{x} \\times 2\\sqrt{x} = 2x$. Additionne ensuite les termes en $x$, puis surveille les signes.')));
        }
        const [[b, a], [d, c]] = facteurs(), M = [[[a * c], 'Tu as multiplié les deux dérivées. Or $(uv)\' = u\'v + uv\'$ : il y a deux termes.'], [[a * d - b * c], 'Les deux termes s\'ajoutent dans un produit : $u\'v + uv\'$. Le signe $-$ appartient à la formule du quotient.'], [[a * d + b * c, a * c], 'Chacun des deux termes $u\'v$ et $uv\'$ apporte un terme en $x$ : additionne-les.'], [[a * d - b * c, 2 * a * c], 'Le terme en $x$ est juste. Reprends le nombre seul : les deux termes $u\'v$ et $uv\'$ s\'**ajoutent**.'], [[b * d, a * d + b * c, a * c], 'Tu as développé $f(x)$. Il reste à dériver l\'expression obtenue.'], [[a * d, a * c], 'C\'est seulement $u\'v$. Il manque le terme $uv\'$.'], [[b * c, a * c], 'C\'est seulement $uv\'$. Il manque le terme $u\'v$.']];
        return M.map(([z, m]) => ({ a: P(z.concat(0, 0)), m })).concat(choix((t) => { const z = lire(t.replace(/^.*?= /, '')), m = M.find(([w]) => pareil(z, w)); return m ? m[1] : 'Le terme en $x$ est juste. Reprends le nombre seul : additionne ceux que donnent $u\'v$ et $uv\'$.'; }));
      }
      case 'Dérivée de $x^n$ avec $n$ entier négatif': {
        const [z, a0, , n0] = lu(/f\(x\) = (-?)\\dfrac\{(\d+)\}\{x(\^\{?(\d)\}?)?\}/), a = Number(z + a0), n = Number(n0 || 1);
        return [
          ...(n > 1 ? [{ a: `(${-n * a};${n - 1})`, m: 'L\'exposant de $x$ diminue de $1$ : il est négatif, donc il s\'éloigne de $0$. Que devient alors le dénominateur ?' }, { a: `(${a};${n + 1})`, m: 'Le dénominateur est juste. On multiplie aussi par l\'exposant de $x$, qui est négatif.' }] : []),
          { a: `(${n * a};${n + 1})`, m: 'Le dénominateur est juste. L\'exposant de $x$ est négatif : il change le signe du coefficient.' }, { a: `(${-n * a};${n})`, m: 'Tu as multiplié par l\'exposant. Il faut aussi le diminuer de $1$.' }, { a: `(${a};${n})`, m: 'Ce sont les nombres de $f(x)$. On demande ceux de $f\'(x)$.' }
        ];
      }
      case 'Corriger l\'erreur : dérivée d\'un produit': {
        const [[b, a], [d, c]] = facteurs(), m = (t) => ({ m: t });
        return [{ a: P(lire(lu(/Ligne 4\*\* : \$f'\(x\) = ([^$]*)\$/)[0])), ...m('C\'est le résultat du travail proposé, qui contient une erreur. Contrôle ses lignes une par une.') }, { a: String(a * c), ...m('Tu as multiplié les deux dérivées. Or le produit des dérivées n\'est pas la dérivée du produit : il y a deux termes.') }, { a: P([a * d + b * c, a * c]), ...m('Chacun des deux termes $u\'v$ et $uv\'$ apporte un terme en $x$ : additionne-les.') }, { a: P([a * d - b * c, 2 * a * c]), ...m('Le terme en $x$ est juste. Reprends le nombre seul : les deux termes $u\'v$ et $uv\'$ s\'ajoutent.') }, { a: P([a * d, a * c]), ...m('C\'est seulement $u\'v$. Il manque le terme $uv\'$.') }, { a: P([b * c, a * c]), ...m('C\'est seulement $uv\'$. Il manque le terme $u\'v$.') }, { a: P([b * d, a * d + b * c, a * c]), ...m('Tu as développé $f(x)$. Il reste à dériver l\'expression obtenue.') }];
      }
      case 'Trouver l\'erreur : dérivée d\'un produit':
        return ['1', '2', '4', '3'].filter((t) => t !== q.answer).map((t) => ({ a: t, m: 'Reprends le travail depuis le début, une ligne à la fois : cette ligne découle-t-elle bien de $f(x)$ et des formules du cours ?' }));
      case 'Nombre dérivé d\'un produit': {
        const [e, g, x0] = lu(/f\(x\) = \(([^)]*)\)\(([^)]*)\)\$\. Calculer \$f'\((-?\d+)\)/), u = lire(e), v = lire(g), x = Number(x0), [A, B, a, b] = [val(u, x), val(v, x), val(der(u), x), val(der(v), x)];
        return [{ a: X(a * b), m: 'Tu as multiplié les deux dérivées. Or $(uv)\' = u\'v + uv\'$ : il y a deux termes.' }, { a: X(A * B), m: `C'est $f(${x})$, une valeur de $f$. On demande $f'(${x})$.` }, { a: X(a * B), m: 'C\'est seulement le terme $u\'v$. Il faut ajouter $uv\'$.' }, { a: X(A * b), m: 'C\'est seulement le terme $uv\'$. Il faut ajouter $u\'v$.' }, { a: X(a * B - A * b), m: 'Dans un produit, les deux termes s\'ajoutent : $u\'v + uv\'$. Le signe $-$ appartient à la formule du quotient.' }];
      }
      case 'Variations d\'une fonction polynôme de degré 3': {
        const [r, t] = nombres(bon.replace(/\\infty|∞/g, '')), dire = (l) => (l.length === 2 && l.includes(r) && l.includes(t) ? SENS : l.length === 2 ? 'Vérifie les racines : remplace $x$ par tes bornes dans $f\'(x)$. Trouves-tu $0$ ?' : 'Une seule borne ne convient pas : $f\'(x)$ change de signe à chacune de ses **deux** racines.');
        return [{ a: [`]-∞;${r}]∪[${t};+∞[`], m: SENS }, { a: [`[${-t};${-r}]`], m: 'Vérifie les racines : remplace $x$ par tes bornes dans $f\'(x)$. Trouves-tu $0$ ?' }, { a: [`[${f(r)};${f(t)}]`, `[${f(t)};${f(r)}]`], m: 'Ces bornes sont des images. Un intervalle de variation se donne avec des valeurs de $x$.' }, { a: [`]-∞;${r}]`, `[${t};+∞[`, `]-∞;${t}]`, `[${r};+∞[`], m: 'Une seule borne ne convient pas : $f\'(x)$ change de signe à chacune de ses **deux** racines.' }]
          .concat(choix((c) => dire(nombres(c.replace(/\\infty/g, '')))));
      }
      case 'Signe de la dérivée lu sur la courbe de $f$': {
        const [[p, y], [r, z]] = pts(), [xa, xb] = ent(/dérivable sur \$\[(-?\d+) ; (-?\d+)\]/), large = /ge|le/.test(lu(/f'\(x\) (\S+) 0/)[0]);
        const J = (a, b, c = large) => (c ? `[${a};${b}]` : `]${a};${b}[`), E = (c = large) => (c ? `[${xa};${p}]∪[${r};${xb}]` : `[${xa};${p}[∪]${r};${xb}]`), dedans = !/∪/.test(q.answer);
        return [
          { a: dedans ? [E(), E(!large)] : [J(p, r), J(p, r, !large)], m: 'Le signe de $f\'(x)$ se lit dans le sens de la courbe : elle monte, ou elle descend. Suis-la sur ton ensemble, de gauche à droite.' },
          { a: dedans ? J(p, r, !large) : E(!large), m: 'Les bornes sont justes. Regarde les crochets : aux points où la tangente est horizontale, $f\'(x) = 0$. L\'inégalité accepte-t-elle $0$ ?' },
          { a: [J(Math.min(y, z), Math.max(y, z)), J(Math.min(y, z), Math.max(y, z), !large)], m: 'Tu as lu des ordonnées. L\'ensemble cherché est formé de valeurs de $x$, donc d\'abscisses.' }
        ];
      }
      case 'Parité d\'une fonction': { // le nombre essayé contredit vraiment le mauvais choix : f(1) peut valoir 0
        const essai = (e) => (/sqrt/.test(s) ? 1 : [1, 2, 3].find((z) => f(z) !== e * f(-z)));
        return choix((t) => (/et impaire/.test(t) ? 'Seule une fonction nulle partout peut avoir ces deux propriétés à la fois. Est-ce que $f(x) = 0$ pour tout $x$ ?' : /^Ni/.test(t) ? 'Calcule $f(-x)$ en entier, avec $(-x)^2 = x^2$ et $(-x)^3 = -x^3$. Compare ensuite avec $f(x)$, puis avec $-f(x)$.' : t === 'Paire' ? `Compare $f(${essai(1)})$ et $f(${-essai(1)})$ : ces deux nombres sont-ils égaux ?` : `Compare $f(${essai(-1)})$ et $f(${-essai(-1)})$ : ces deux nombres sont-ils opposés ?`));
      }
      case 'Variations d\'une fonction polynôme du second degré': {
        const [al] = nombres(bon.replace(/\\infty|∞/g, '')), VR = 'Vérifie la borne : en ce nombre, trouve-t-on $f\'(x) = 0$ ?';
        return [{ a: [`]-∞;${al}]`, `[${al};+∞[`], m: SENS }, { a: [`]-∞;${-al}]`, `[${-al};+∞[`, `]-∞;${2 * al}]`, `[${2 * al};+∞[`], m: VR }, { a: [`]-∞;${f(al)}]`, `[${f(al)};+∞[`], m: 'Cette borne est une image, celle du sommet. Un intervalle de variation se donne avec des valeurs de $x$.' }].concat(choix((t) => (nombres(t.replace(/\\infty/g, ''))[0] === al ? SENS : VR)));
      }
      case 'Extremum local d\'une fonction polynôme': {
        const x = q.options ? nombres(bon)[1] : nombres(bon)[0], y = f(x), z = -F[2] * 2 / (3 * F[3]) - x, w = Math.round(z), max = /maximum/.test(s);
        const SG = `En ce nombre, $f'$ s'annule. Regarde son signe juste avant et juste après : est-ce bien un ${max ? 'maximum' : 'minimum'} ?`, IM = 'L\'abscisse est juste. Reprends le calcul de l\'image dans $f(x)$, terme par terme.';
        return [{ a: `(${w};${f(w)})`, m: SG }, { a: `(${x};0)`, m: 'L\'abscisse est juste. Le second nombre est $f(x)$, et non $f\'(x)$ : remplace dans l\'expression de $f$.' }, { a: `(${y};${x})`, m: 'Tu as échangé les deux nombres : l\'abscisse d\'abord, la valeur de $f$ ensuite.' }, ...(x ? [{ a: `(${-x};${f(-x)})`, m: 'Vérifie les racines de $f\'(x)$ : en ce nombre, trouves-tu $0$ ?' }] : [])]
          .concat(choix((t) => { const [b, a] = nombres(t); return a === w && b === f(w) ? SG : a === x ? IM : a === y && b === x ? 'Les deux nombres sont échangés : l\'extremum est une valeur de $f$, il est atteint en une valeur de $x$.' : 'Vérifie les racines de $f\'(x)$ : en ce nombre, trouves-tu $0$ ?'; }));
      }
      case 'Démontrer une inégalité par l\'étude des variations': {
        const a = Math.round(Math.sqrt(-F[1] / (3 * F[3])));
        return [{ a: String(a), m: 'C\'est la valeur de $x$ où $f$ atteint son minimum. On demande ce minimum : calcule son image par $f$.' }, { a: String(F[0]), m: 'C\'est $f(0)$. La fonction commence par décroître : elle prend ensuite des valeurs plus petites.' }, { a: String(f(a) - F[0]), m: 'Le nombre seul de $f(x)$ compte aussi dans le calcul de l\'image.' }, { a: String(f(-a)), m: 'Ce nombre est atteint pour une valeur négative de $x$. Ici, on étudie seulement $x \\ge 0$.' }];
      }
      case 'Optimisation sur $]0 ; +\\infty[$': {
        const [u, b] = lu(/f\(x\) = (\d*)x \+ \\frac\{(\d+)\}/).map((t) => Number(t || 1)), t = Math.round(Math.sqrt(b / u));
        const DER = 'L\'abscisse est juste. Pour la valeur, additionne les **deux** termes de $f(x)$.', UN = 'C\'est la valeur en $1$. Résous $f\'(x) = 0$ : le minimum est-il atteint en ce nombre ?', CA = 'Tu as trouvé $x^2$ : il reste à prendre sa racine carrée positive.';
        return [...(t > 1 ? [{ a: [`(${t * t};${u * t * t + b / (t * t)})`, `(${t * t};${2 * u * t})`].map(String).filter((c) => !/\./.test(c)), m: CA }] : []), { a: `(${t};${u * t})`, m: DER }, { a: `(${t};0)`, m: 'L\'abscisse est juste. Le second nombre est $f(x)$, et non $f\'(x)$.' }, ...(t > 1 ? [{ a: `(1;${u + b})`, m: UN }] : [])]
          .concat(choix((c) => { const [m, x] = nombres(c); return x === t ? DER : x === t * t && m === 2 * u * t ? CA : UN; }));
      }
      case 'Tableau de variations et extremum':
        return [{ a: /^5/, m: 'En $2$, $f\'$ passe de $-$ à $+$ : quel type d\'extremum est-ce ?' }, { a: /^10/, m: 'C\'est une valeur au bord. L\'intervalle est ouvert : $3$ n\'en fait pas partie, et $f\'(3)$ n\'est pas nul.' }, { a: /^1/, m: 'C\'est une valeur au bord. L\'intervalle est ouvert : $0$ n\'en fait pas partie, et $f\'(0)$ n\'est pas nul.' }];
      case 'Problème d\'optimisation':
        return [{ a: /^100/, m: 'C\'est l\'aire d\'un carré de périmètre $40$ m. Ici, le mur remplace un côté : le grillage n\'en couvre que trois.' }, { a: /^400/, m: 'Avec un côté $x$ perpendiculaire au mur, l\'autre mesure $40 - 2x$. Un rectangle de cette aire est-il possible ?' }, { a: /^150/, m: 'Cette aire est possible, mais on peut faire mieux. Écris l\'aire avec une seule variable, puis étudie ses variations.' }];
      case 'Dérivée nulle et extremum : un contre-exemple':
        return [{ a: /tout point où/, m: 'La réciproque est fausse : à un extremum, la dérivée est nulle, mais elle peut s\'annuler sans extremum. Regarde son signe autour de $0$.' }, { a: /est un minimum/, m: 'Calcule $f(-1)$ et compare avec $f(0)$ : $f(0)$ est-il vraiment la plus petite valeur ?' }, { a: /n'est pas dérivable/, m: '$x \\mapsto x^3$ est dérivable pour tout réel $x$, de dérivée $3x^2$. L\'erreur est ailleurs.' }];
      default: return [];
    }
  };

  // ------------------------------------------------------------------ outils des nouveaux types
  const lin = (r) => (r === 0 ? 'x' : `(x ${plus(-r)})`), co = (k) => (k === 1 ? '' : k === -1 ? '-' : String(k));
  /** Trois signes séparés : deux changements, et une fois le même signe de chaque côté */
  const SIGNES = ['++-+', '+--+', '+-++', '--+-', '-++-', '-+--'];
  const cm = (x) => `${txt(x)} cm`;

  Object.assign(G, {
    fautes_1A3(q, o) { return uniques(fautes(q, o), q.answer); },

    familles_1A3() {
      return {
        1: [
          () => { // trois zéros de f', dont un sans changement de signe
            const S = pick(SIGNES), [a, b, c] = cherche(() => [rnd(-7, 0), rnd(-3, 4), rnd(1, 8)], ([u, v, w]) => v - u > 1 && w - v > 1), Z = [a, b, c], quoi = pick(['max', 'min', 'rien']);
            const sorte = (i) => (S[i] === S[i + 1] ? 'rien' : S[i] === '+' ? 'max' : 'min'), k = Z.findIndex((_, i) => sorte(i) === quoi), mot = { max: 'un maximum local', min: 'un minimum local' }[quoi];
            const passe = (i) => (S[i] === S[i + 1] ? `garde le signe $${S[i]}$` : `passe de $${S[i]}$ à $${S[i + 1]}$`);
            return exo({
              title: 'Extremum d\'après le signe de la dérivée', skill: 'Relier les changements de signe de la dérivée aux extremums',
              statement: `Une fonction $f$ est dérivable sur $\\mathbb{R}$. Voici le signe de sa dérivée.${signes({ x: ['-∞', ...Z.map(String), '+∞'], lignes: [['f\'(x)', S[0], '0', S[1], '0', S[2], '0', S[3]]] })}${quoi === 'rien' ? 'En quelle valeur de $x$ la dérivée s\'annule-t-elle **sans** que $f$ ait un extremum local ?' : `En quelle valeur de $x$ la fonction $f$ atteint-elle ${mot} ?`}`,
              answer: String(Z[k]), hint1: 'Une dérivée nulle ne suffit pas. Que doit faire $f\'$ de part et d\'autre pour qu\'il y ait un extremum ?', hint2: 'Pour chaque zéro, traduis les signes voisins : $+$ signifie que $f$ monte, $-$ qu\'elle descend.',
              solution: `On regarde le signe de $f'(x)$ de chaque côté des trois zéros :\n\n${Z.map((z, i) => `• en $${z}$, $f'$ ${passe(i)} : ${{ max: 'maximum local', min: 'minimum local', rien: 'pas d\'extremum' }[sorte(i)]}`).join(' ;\n')}.\n\nLa valeur cherchée est $${Z[k]}$.`,
              fautes: Z.filter((_, i) => i !== k).map((z) => ({ a: String(z), m: `Autour de $${z}$, que fait $f$ ? Traduis le signe de $f'(x)$ juste avant, puis juste après : la courbe monte-t-elle ou descend-elle ?` }))
            });
          },
          () => { // reconnaître la forme avant de calculer
            const a = rnd(2, 6), b = rnd(1, 9), k = rnd(2, 7), S = '$(u + v)\' = u\' + v\'$', F1 = '$(uv)\' = u\'v\'$', F2 = '$\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'}{v\'}$', V1 = '$\\left(\\dfrac{1}{v}\\right)\' = -\\dfrac{v\'}{v^2}$';
            const PF = [F1, 'Cette formule est fausse : avec $u(x) = v(x) = x$, elle donnerait $1$ pour la dérivée de $x^2$.'], QF = [F2, 'Cette formule est fausse : la dérivée d\'un quotient n\'est pas le quotient des dérivées.'];
            const [e, bon, faux, dit] = pick([
              () => [pick([`(${a}x + ${b})\\sqrt{x}`, `(x^2 + ${b})\\sqrt{x}`, `(x^3 - ${b})\\sqrt{x}`, `(${b} - ${a}x)\\sqrt{x}`]), '$(uv)\' = u\'v + uv\'$', [PF, ['$(uv)\' = u\'v - uv\'$', 'Dans un produit, les deux termes s\'ajoutent. Le signe $-$ appartient à une autre formule.'], [S, 'Les deux facteurs sont multipliés, et non ajoutés : $f(x)$ n\'est pas une somme.']], 'le produit de deux expressions qui dépendent de $x$'],
              () => [pick([`\\dfrac{${a}x + ${b}}{x^2 + ${k}}`, `\\dfrac{x^2 + ${b}}{x + ${k}}`, `\\dfrac{\\sqrt{x}}{x + ${k}}`, `\\dfrac{x^3}{${a}x + ${k}}`]), '$\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}$', [QF, [V1, 'Cette formule sert quand le numérateur est $1$. Ici, il dépend de $x$.'], ['$\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{uv\' - u\'v}{v^2}$', 'Vérifie l\'ordre des termes avec $u(x) = x$ et $v(x) = 1$ : trouve-t-on la dérivée de $x$ ?']], 'le quotient de deux expressions qui dépendent de $x$'],
              () => [pick([`x^2 + \\sqrt{x}`, `x^3 - \\dfrac{1}{x}`, `\\sqrt{x} + x^${rnd(4, 7)}`, `\\dfrac{1}{x} + x^${rnd(2, 6)}`]), '$(u + v)\' = u\' + v\'$', [['$(uv)\' = u\'v + uv\'$', 'Cette formule est vraie, mais elle concerne un produit. Ici, quelle opération sépare les deux termes ?'], PF, ['$\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}$', 'Cette formule est vraie, mais elle concerne un quotient. Quelle est la dernière opération faite quand on calcule $f(x)$ ?']], 'une somme de fonctions usuelles'],
              () => [pick([`\\dfrac{1}{x^2 + ${b}}`, `\\dfrac{1}{${a}x + ${b}}`, `\\dfrac{1}{x^2 + ${a}x + ${b + 9}}`, `\\dfrac{1}{x^3 + ${b}}`]), V1, [['$\\left(\\dfrac{1}{v}\\right)\' = \\dfrac{1}{v\'}$', 'Cette formule est fausse : avec $v(x) = x$, elle donnerait $1$ pour la dérivée de $\\dfrac{1}{x}$.'], ['$\\left(\\dfrac{1}{v}\\right)\' = -\\dfrac{1}{v^2}$', 'Essaie cette formule avec $v(x) = 2x$, donc avec $\\dfrac{1}{2} \\times \\dfrac{1}{x}$ : le résultat est-il juste ?'], [S, 'La somme est au dénominateur : on ne dérive pas la fraction terme par terme.']], 'l\'inverse d\'une expression qui dépend de $x$']
            ])();
            return qcm({
              title: 'Choisir la formule de dérivation', skill: 'Reconnaître la forme d\'une fonction avant de la dériver',
              statement: `Pour $x > 0$, on pose $f(x) = ${e}$. On veut calculer $f'(x)$. Quelle formule faut-il utiliser ?`, bon, faux: melange(faux),
              hint1: 'Imagine le calcul de $f(2)$ : quelle est la **dernière** opération que l\'on fait ?', hint2: 'Une formule peut être vraie sans convenir ici, ou ressembler à la bonne en étant fausse. Contrôle chacune avec $x \\times x$ ou $\\dfrac{1}{x}$.',
              solution: `La fonction est ${dit}. La formule à utiliser est donc :\n\n${bon}`
            });
          },
          () => { // moitié de courbe, l'autre par symétrie
            const paire = Math.random() < 0.5, c = pick([3, 5]), s = pick([-1, 1]), e = paire ? rnd(-2, 2) : 0, f = (x) => s * x * (x - c) / 2 + e, a = cherche(() => rnd(1, 5), (x) => f(x) && Math.abs(f(x)) !== x), y = f(a), Y = [0, 1, 2, 3, 4, 5].map(f);
            return exo({
              title: 'Image par parité lue sur une courbe', skill: 'Utiliser la symétrie de la courbe d\'une fonction paire ou impaire',
              statement: `La fonction $f$ est définie sur $[-5 ; 5]$ et elle est **${paire ? 'paire' : 'impaire'}**. On a tracé sa courbe seulement pour $x \\geqslant 0$.${repere({ x: [-5, 5], y: [Math.min(-1, ...Y) - 1, Math.max(1, ...Y) + 1], pasX: 1, pasY: 1, courbes: [{ f, de: 0, a: 5 }], dit: `Courbe de f entre les abscisses 0 et 5 seulement. Elle passe par ${Y.map((v, x) => `(${x} ; ${txt(v)})`).join(', ')}.` })}Combien vaut $f(${-a})$ ?`,
              answer: String(paire ? y : -y), hint1: `Quel nombre de l'intervalle $[0 ; 5]$ est lié à $${-a}$ par la symétrie ?`, hint2: `Lis $f(${a})$ sur la courbe. Puis utilise la définition : que vaut $f(-x)$ pour une fonction ${paire ? 'paire' : 'impaire'} ?`,
              solution: `Sur la courbe, on lit $f(${a}) = ${y}$.\n\nLa fonction est ${paire ? 'paire : $f(-x) = f(x)$' : 'impaire : $f(-x) = -f(x)$'}. Donc $f(${-a}) = ${paire ? `f(${a})` : `-f(${a})`} = ${paire ? y : -y}$.\n\nLa courbe entière est symétrique par rapport à l'${paire ? 'axe des ordonnées' : 'origine'}.`,
              fautes: [{ a: String(paire ? -y : y), m: paire ? 'Tu as changé le signe de l\'image. Relis la définition d\'une fonction **paire** : que dit-elle de $f(-x)$ et de $f(x)$ ?' : `Tu as donné $f(${a})$. Relis la définition d'une fonction **impaire** : que dit-elle de $f(-x)$ et de $f(x)$ ?` }, { a: [String(a), String(-a)], m: 'C\'est une abscisse. L\'image se lit sur l\'axe des ordonnées.' }]
            });
          },
          () => { // signe de f et signe de f' dans un même tableau
            const veut = pick(['f', 'd']), tirage = () => { // points pris dans deux intervalles où f garde le même signe
              const x = [rnd(-9, -5)]; for (let i = 0; i < 3; i++) x.push(x[i] + rnd(3, 5));
              const v = [0, 0, 0, 0].map(() => rnd(-9, 9, [0])), I = [0, 1, 2].filter((i) => v[i] * v[i + 1] > 0);
              if ([0, 1].some((i) => (v[i + 1] - v[i]) * (v[i + 2] - v[i + 1]) >= 0) || I.length < 2) return null;
              const [i, j] = melange(I).slice(0, 2).sort((m, n) => m - n), signe = pick([-1, 1]), Q = [i, j].reduce((l, n) => { const p = x[n] + rnd(1, x[n + 1] - x[n] - 1); return l.concat([{ t: 'f', n, p, z: Math.sign(v[n]) }, { t: 'd', n, p, z: Math.sign(v[n + 1] - v[n]) }]); }, []);
              return { x, v, Q, signe, B: Q.filter((c) => c.z === signe) };
            };
            const { x, v, Q, signe, B: [b] } = cherche(tirage, (t) => t && t.B.length === 1 && t.B[0].t === veut), mot = signe > 0 ? 'positif' : 'négatif', nom = (c) => `$f${c.t === 'd' ? '\'' : ''}(${c.p})$`;
            const inter = (c) => `$[${x[c.n]} ; ${x[c.n + 1]}]$`, raison = (c) => (c.t === 'd' ? `${nom(c)} est ${c.z > 0 ? 'positif' : 'négatif'}, car $f$ est ${c.z > 0 ? 'croissante' : 'décroissante'} sur ${inter(c)}` : `${nom(c)} est ${c.z > 0 ? 'positif' : 'négatif'}, car sur ${inter(c)}, $f(x)$ reste entre $${Math.min(v[c.n], v[c.n + 1])}$ et $${Math.max(v[c.n], v[c.n + 1])}$`);
            return qcm({
              title: 'Signe de $f$ ou signe de $f\'$', skill: 'Distinguer le signe d\'une fonction et celui de sa dérivée',
              statement: `Voici le tableau de variations d'une fonction $f$, dérivable sur $[${x[0]} ; ${x[3]}]$. Sa dérivée ne s'annule qu'en $${x[1]}$ et en $${x[2]}$.${variations({ x: x.map(String), v: v.map(String) })}Quel nombre est strictement **${mot}** ?`,
              bon: nom(b), faux: melange(Q.filter((c) => c !== b).map((c) => [nom(c), c.t === 'd' ? `C'est une valeur de $f'$ : elle dépend du **sens** de $f$. Entre $${x[c.n]}$ et $${x[c.n + 1]}$, la fonction monte-t-elle ou descend-elle ?` : `C'est une valeur de $f$, donc une hauteur. Entre quels nombres du tableau $f(${c.p})$ est-il placé ?`])),
              hint1: 'Le tableau donne deux informations différentes : la hauteur de la courbe et son sens. Laquelle concerne $f$ ? Laquelle concerne $f\'$ ?', hint2: 'Place chaque nombre entre deux valeurs de la première ligne, puis regarde la flèche ou les valeurs voisines.',
              solution: `${Q.map((c) => `• ${raison(c)}`).join(' ;\n')}.\n\nLe seul nombre strictement ${mot} est donc ${nom(b)}.`
            });
          }
        ],
        2: [
          () => { // nombres dérivés d'un produit, d'un quotient, d'un inverse, sans expression
            const g = pick(['uv', 'u/v', '1/v', 'uv', 'u/v']), [u, du, v, dv] = cherche(() => [rnd(-6, 6, [0]), rnd(-5, 5, [0]), rnd(-3, 5, [0, 1, -1]), rnd(-5, 5, [0])], ([p, dp, w, dw]) => {
              const l = g === 'uv' ? [dp * w + p * dw, dp * dw, dp * w - p * dw, dp * w, p * dw, p * w] : g === 'u/v' ? [(dp * w - p * dw) / w / w, dp / dw, (dp * w + p * dw) / w / w, -(dp * w - p * dw) / w / w, dp * w - p * dw, p / w, (dp * w - p * dw) / w] : [-dw / w / w, dw / w / w, 1 / dw, -1 / w / w, -dw, -dw / w, 1 / w];
              return l[0] && new Set(l.map((z) => Math.round(z * 1e6))).size === l.length;
            }), a = rnd(-4, 6), N = du * v - u * dv, inv = g === '1/v';
            const M = { uv: { e: 'u(x) \\times v(x)', n: du * v + u * dv, d: 1, f: '(uv)\' = u\'v + uv\'', c: `${du} \\times ${par(v)} + ${par(u)} \\times ${par(dv)}`, x: [[du * dv, 1, 'Tu as multiplié les deux nombres dérivés. Or $(uv)\' = u\'v + uv\'$ : il y a deux termes.'], [N, 1, 'Dans un produit, les deux termes s\'ajoutent. Le signe $-$ appartient à la formule du quotient.'], [du * v, 1, 'C\'est seulement le terme $u\'v$. Il manque $uv\'$.'], [u * dv, 1, 'C\'est seulement le terme $uv\'$. Il manque $u\'v$.'], [u * v, 1, `C'est $f(${a})$, une valeur de $f$. On demande $f'(${a})$.`]] },
              'u/v': { e: '\\dfrac{u(x)}{v(x)}', n: N, d: v * v, f: '\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}', c: `\\dfrac{${du} \\times ${par(v)} - ${par(u)} \\times ${par(dv)}}{${par(v)}^2}`, x: [[du, dv, 'Tu as divisé les deux nombres dérivés. Or la dérivée d\'un quotient n\'est pas le quotient des dérivées.'], [N, 1, 'C\'est le numérateur de la formule. Il reste à diviser par $v^2$.'], [-N, v * v, 'Vérifie l\'ordre des termes : le numérateur est $u\'v - uv\'$, et non $uv\' - u\'v$.'], [du * v + u * dv, v * v, 'Au numérateur, on soustrait : $u\'v - uv\'$. Le signe $+$ appartient à la formule du produit.'], [N, v, 'Le dénominateur de la formule est $v^2$, et non $v$.'], [u, v, `C'est $f(${a})$, une valeur de $f$. On demande $f'(${a})$.`]] },
              '1/v': { e: '\\dfrac{1}{v(x)}', n: -dv, d: v * v, f: '\\left(\\dfrac{1}{v}\\right)\' = -\\dfrac{v\'}{v^2}', c: `-\\dfrac{${dv}}{${par(v)}^2}`, x: [[dv, v * v, 'Vérifie le signe : $\\left(\\dfrac{1}{v}\\right)\' = -\\dfrac{v\'}{v^2}$.'], [1, dv, 'Tu as pris l\'inverse de $v\'$. Or la dérivée d\'un inverse n\'est pas l\'inverse de la dérivée.'], [-1, v * v, 'Il manque un facteur au numérateur : $v\'$.'], [-dv, v, 'Le dénominateur de la formule est $v^2$, et non $v$.'], [-dv, 1, 'C\'est $-v\'$, le numérateur de la formule. Il reste à diviser par $v^2$.'], [1, v, `C'est $f(${a})$, une valeur de $f$. On demande $f'(${a})$.`]] } }[g];
            const T1 = [[`$u(${a})$`, String(u)], [`$u'(${a})$`, String(du)], [`$v(${a})$`, String(v)], [`$v'(${a})$`, String(dv)]].slice(inv ? 2 : 0);
            return exo({
              title: 'Produit, quotient ou inverse sans expression', skill: 'Appliquer une formule de dérivation en un point',
              statement: `${inv ? 'Une fonction $v$ est dérivable' : 'Deux fonctions $u$ et $v$ sont dérivables'} sur $\\mathbb{R}$, et $v$ ne s'annule pas. On connaît ces valeurs :${tableau([T1.map((c) => c[0]), T1.map((c) => `$${c[1]}$`)])}On pose $f(x) = ${M.e}$. Calculer $f'(${a})$.${ENT}`,
              answer: rep(M.n, M.d), hint1: 'Quelle formule convient à la forme de $f$ ? Écris-la avant de remplacer.', hint2: `$${M.f}$. Remplace chaque lettre par sa valeur en $${a}$, avec des parenthèses pour les nombres négatifs.`,
              solution: `On applique $${M.f}$ en $${a}$ :\n\n$$f'(${a}) = ${M.c.replace(/\\dfrac/g, '\\frac')} = ${fr(M.n, M.d)}$$\n\nDonc $f'(${a}) = ${fr(M.n, M.d)}$.`,
              fautes: M.x.map(([n, d, m]) => ({ a: rep(n, d), m }))
            });
          },
          () => { // un des deux termes est du second degré
            const v1 = Math.random() < 0.5, [a, b, c] = cherche(() => [rnd(2, 5), rnd(-6, 6, [0]), rnd(1, 9)], ([x, y, z]) => (!v1 || y * y !== z) && x * z !== Math.abs(y)), sg = pick([-1, 1]), k = v1 ? sg * c : c;
            // v1 : (x² + k)/(x + b) ; sinon (ax + b)/(x² + c)
            const u = v1 ? [1, 0, k] : [a, b], v = v1 ? [1, b] : [1, 0, c], N = v1 ? [1, 2 * b, -k] : [-a, -2 * b, a * c], du = v1 ? '2x' : String(a), dv = v1 ? '1' : '2x', den = `(${poly(v)})^2`;
            const somme = v1 ? [3, 2 * b, k] : [3 * a, 2 * b, a * c], signe = v1 ? [1, 2 * b, k] : [-a, 2 * b, a * c], P = (l) => repPoly(l);
            return exo({
              title: 'Numérateur de la dérivée d\'un quotient', skill: 'Dériver un quotient avec un terme du second degré', answerType: 'developpement',
              statement: `${v1 ? `Pour $x \\neq ${-b}$` : 'Pour tout réel $x$'}, on pose $$f(x) = \\frac{${poly(u)}}{${poly(v)}}$$\n\nOn écrit $f'(x) = \\dfrac{N(x)}{${den}}$. Quelle est l'expression de $N(x)$, développée et réduite ?`, answer: P(N),
              hint1: 'Pose $u(x)$ et $v(x)$. Quelle est la formule du numérateur ?', hint2: `$u'(x) = ${du}$ et $v'(x) = ${dv}$. Garde $u(x)$ entre parenthèses : le signe $-$ porte sur tout le terme $uv'$.`,
              solution: `On pose $u(x) = ${poly(u)}$ et $v(x) = ${poly(v)}$, donc $u'(x) = ${du}$ et $v'(x) = ${dv}$.\n\nLe numérateur est $u'v - uv'$ :\n\n$$\\begin{aligned} N(x) &= ${v1 ? `2x(${poly(v)}) - (${poly(u)})` : `${a}(${poly(v)}) - (${poly(u)}) \\times 2x`} \\\\ &= ${v1 ? `2x^2 ${plus(2 * b)}x - x^2 ${plus(-k)}` : `${a}x^2 + ${a * c} - ${2 * a}x^2 ${plus(-2 * b)}x`} \\\\ &= ${poly(N)} \\end{aligned}$$`,
              fautes: [{ a: P(signe), m: 'Le signe $-$ porte sur **tout** le terme $uv\'$ : en développant, chaque terme de la parenthèse change de signe.' }, { a: P(somme), m: 'Tu as additionné les deux termes. C\'est la formule du produit ; pour un quotient, on calcule $u\'v - uv\'$.' }, { a: P(N.map((z) => -z)), m: 'Vérifie l\'ordre des termes : c\'est $u\'v - uv\'$, et non $uv\' - u\'v$.' }, { a: P([v1 ? 2 : 2 * a, 0]), m: 'Tu as multiplié les deux dérivées. Or le numérateur est $u\'v - uv\'$.' }]
            });
          },
          () => { // le tableau ne montre que la moitié droite
            const paire = Math.random() < 0.35, max = Math.random() < 0.5, [m, c] = cherche(() => [rnd(1, 7), rnd(4, 12)], ([x, y]) => y - x > 1), [v0, v1, v2] = cherche(() => [paire ? rnd(-9, 9) : 0, rnd(-12, 12), rnd(-12, 12)], ([x, y, z]) => (y - x) * (z - y) < 0 && ![x, y, z].some((w) => [m, c].includes(Math.abs(w))) && z && Math.abs(y) !== Math.abs(z) && Math.abs(x) !== Math.abs(y) && Math.abs(x) !== Math.abs(z) && (paire || (max ? Math.max(0, y, z) < Math.max(Math.abs(y), Math.abs(z)) : Math.min(0, y, z) > -Math.max(Math.abs(y), Math.abs(z)))));
            const V = [v0, v1, v2], vue = max ? Math.max(...V) : Math.min(...V), autre = max ? Math.min(...V) : Math.max(...V), R = paire ? vue : -autre, mot = max ? 'maximum' : 'minimum';
            return exo({
              title: 'Extremum sur tout l\'intervalle grâce à la parité', skill: 'Compléter une étude de fonction par symétrie',
              statement: `La fonction $f$ est définie sur $[${-c} ; ${c}]$ et elle est **${paire ? 'paire' : 'impaire'}**. Voici son tableau de variations sur la moitié $[0 ; ${c}]$.${variations({ x: ['0', String(m), String(c)], v: V.map(String) })}Quel est le ${mot} de $f$ sur l'intervalle **entier** $[${-c} ; ${c}]$ ?`,
              answer: String(R), hint1: `Complète le tableau pour $x$ entre $${-c}$ et $0$ : que vaut $f(${-m})$ ? Et $f(${-c})$ ?`, hint2: `Pour une fonction ${paire ? 'paire, $f(-x) = f(x)$' : 'impaire, $f(-x) = -f(x)$'}. Écris toutes les valeurs du tableau complet, puis compare-les.`,
              solution: `La fonction est ${paire ? 'paire : $f(-x) = f(x)$' : 'impaire : $f(-x) = -f(x)$'}. On complète le tableau :${variations({ x: [String(-c), String(-m), '0', String(m), String(c)], v: [paire ? v2 : -v2, paire ? v1 : -v1, v0, v1, v2].map(String), sens: [paire ? v1 - v2 : v2 - v1, paire ? v0 - v1 : v1 - v0, v1 - v0, v2 - v1].map((z) => (z > 0 ? '+' : '-')) })}La plus ${max ? 'grande' : 'petite'} valeur est $${R}$ : c'est le ${mot} de $f$ sur $[${-c} ; ${c}]$.`,
              fautes: [paire ? { a: String(-autre), m: 'Tu as changé le signe des images. C\'est la règle d\'une fonction impaire ; que dit la définition d\'une fonction paire ?' } : { a: String(vue), m: `C'est le ${mot} sur $[0 ; ${c}]$ seulement. Calcule aussi les images des nombres négatifs, comme $f(${-m})$.` }, { a: String(autre), m: `Relis la question : on cherche le ${mot}, donc la valeur la plus ${max ? 'grande' : 'petite'}.` }, { a: [String(m), String(-m), String(c), String(-c)].filter((z) => +z !== R && !V.includes(+z)), m: `C'est une valeur de $x$. Le ${mot} est une valeur de $f(x)$.` }].filter((z) => z.a.length)
            });
          }
        ],
        3: [
          () => { // f, puis trois paraboles
            const D = pick([2, 3, 4]), p = rnd(-3, 3 - D), r = p + D, s = pick([-1, 1]), k = 6 * s / (D * D), e = rnd(-1, 1), F = (x) => k * (x * x * x / 3 - (p + r) * x * x / 2 + p * r * x), f = (x) => F(x) - (F(p) + F(r)) / 2 + e;
            const d = cherche(() => rnd(-2, 2, [0]), (z) => p + z > -4 && r + z < 4 && Math.abs(z) !== D), aucune = Math.random() < 0.22, g = (sg, z) => (x) => sg * k * (x - p - z) * (x - r - z);
            const L3 = melange([aucune ? [-1, d, 'both'] : [1, 0, 'bon'], [-1, 0, 'opp'], [1, d, 'dec']]), nom = (t) => { const i = L3.findIndex((l) => l[2] === t); return i < 0 ? '' : `La courbe $c_${i + 1}$`; }, col = [C.rouge, C.vert, C.violet], AU = 'Aucune des trois courbes';
            const faux = [[nom('opp'), 'Cette courbe coupe l\'axe des abscisses aux bons endroits. Compare maintenant son signe avec le sens de la courbe de $f$, au début du graphique.'], [nom('dec'), 'Regarde où cette courbe coupe l\'axe des abscisses : la tangente à la courbe de $f$ y est-elle horizontale ?'], [nom('both'), 'Regarde où cette courbe coupe l\'axe des abscisses : la tangente à la courbe de $f$ y est-elle horizontale ?'], [AU, 'Cherche d\'abord les abscisses où la courbe de $f$ change de sens. Une des trois courbes coupe-t-elle l\'axe des abscisses à ces endroits, avec le bon signe entre les deux ?']].filter(([t]) => t && (aucune ? t !== AU : true));
            const z = (l) => `(${txt(p + l[1])} ; 0) et (${txt(r + l[1])} ; 0), ${l[0] * s > 0 ? 'en dessous' : 'au-dessus'} de l'axe des abscisses entre ces points`;
            return qcm({
              title: 'Reconnaître la courbe de la dérivée', skill: 'Relier la courbe d\'une fonction à celle de sa dérivée',
              statement: `Voici la courbe d'une fonction $f$.${repere({ x: [-4, 4], y: [Math.floor(e - D / 2) - 1, Math.ceil(e + D / 2) + 1], pasX: 1, pasY: 1, courbes: [{ f, nom: 'f' }], dit: `Courbe de f. Elle ${s > 0 ? 'monte' : 'descend'}, puis change de sens à l'abscisse ${txt(p)}, puis de nouveau à l'abscisse ${txt(r)}.` })}Parmi ces trois courbes, laquelle est celle de $f'$ ?${repere({ x: [-4, 4], y: [-3, 3], pasX: 1, pasY: 1, courbes: L3.map((l, i) => ({ f: g(l[0], l[1]), nom: `c${'₁₂₃'[i]}`, c: col[i], d: [undefined, '7 4', '2 4'][i] })), dit: L3.map((l, i) => `Courbe c${i + 1} : parabole passant par ${z(l)}.`).join(' ') })}`,
              bon: aucune ? AU : nom('bon'), faux: melange(faux), hint1: 'En quelles abscisses la courbe de $f$ a-t-elle une tangente horizontale ? Que vaut alors $f\'(x)$ ?', hint2: 'Regarde ensuite le signe : là où $f$ monte, la courbe de $f\'$ est au-dessus de l\'axe des abscisses.',
              solution: `La courbe de $f$ change de sens aux abscisses $${p}$ et $${r}$ : $f'(x)$ s'y annule. La courbe de $f'$ coupe donc l'axe des abscisses en $${p}$ et en $${r}$.\n\nEntre $${p}$ et $${r}$, $f$ est ${s > 0 ? 'décroissante' : 'croissante'} : la courbe de $f'$ est ${s > 0 ? 'en dessous' : 'au-dessus'} de l'axe.\n\n${aucune ? 'Aucune des trois courbes ne vérifie ces deux conditions.' : `Seule ${nom('bon').replace('La', 'la')} vérifie ces deux conditions.`}`
            });
          },
          () => { // une seule ligne fausse, à une place qui change
            const n = rnd(1, 5), s = pick([-1, 1]), [a, b] = cherche(() => [rnd(-4, 2), rnd(-1, 5)], ([x, y]) => y > x && (x + y) % 2 === 0 && x + y && x && y), c = rnd(-9, 9, [0]), B = -3 * s * (a + b) / 2, D = 3 * s * a * b, f = (x) => s * x ** 3 + B * x * x + D * x + c, d = [3 * s, 2 * B, D], P = prenom();
            const dv = pick([[3 * s, B, D], [3 * s, 2 * B, D + c], [3 * s, 2 * B, -D]]), signe = (g) => `$f'(x)$ est ${g > 0 ? 'positive' : 'négative'} entre $${a}$ et $${b}$, ${g > 0 ? 'négative' : 'positive'} ailleurs`, va = (g) => `$f$ est ${g > 0 ? 'croissante' : 'décroissante'} sur $[${a} ; ${b}]$`, M = s > 0 ? a : b, m = s > 0 ? b : a, xm = pick([m, M]), fx = pick([0, f(xm) + pick([-2, 2]) * c]);
            const J = [`$f'(x) = ${poly(d)}$`, `$f'(x) = ${3 * s}${lin(a)}${lin(b)}$`, signe(-s), va(-s), `le maximum local de $f$ est $${f(M)}$, atteint en $${M}$`];
            const E = [`$f'(x) = ${poly(dv)}$`, `$f'(x) = ${3 * s}${lin(-a)}${lin(-b)}$`, signe(s), va(s), pick([`le maximum local de $f$ est $${f(m)}$, atteint en $${m}$`, ...(f(M) !== M ? [`le maximum local de $f$ est $${M}$, atteint en $${f(M)}$`] : []), ...(fx && f(M) ? [`le maximum local de $f$ est $0$, atteint en $${M}$`] : [])])];
            const W = ['Une dérivée se calcule terme par terme : le nombre seul disparaît, et chaque exposant multiplie son terme.', 'Une racine $r$ donne le facteur $(x - r)$ : pour contrôler, on développe ou on remplace $x$ par la racine.', `Le coefficient de $x^2$ dans $f'(x)$ est ${s > 0 ? 'positif' : 'négatif'} : c'est le signe de $f'(x)$ à l'**extérieur** des racines.`, 'Là où $f\'$ est positive, $f$ est croissante ; là où elle est négative, $f$ est décroissante.', 'Un maximum local est une valeur de $f$. Il est atteint là où $f\'$ passe de $+$ à $-$.'];
            const lg = J.map((t, i) => `**Ligne ${i + 1}** : ${i + 1 === n ? E[i] : t}.`), t = (l) => l.charAt(0).toUpperCase() + l.slice(1);
            return exo({
              title: 'Trouver l\'erreur : étude de variations', skill: 'Contrôler chaque étape d\'une étude de fonction', placeholder: 'Numéro de la ligne',
              statement: `${P.nom} étudie la fonction $f(x) = ${poly([s, B, D, c])}$ sur $\\mathbb{R}$.\n\n${lg.join('\n\n').replace(/: le max/, ': Le max')}\n\nUne **seule** de ces cinq affirmations sur $f$ est fausse. Laquelle ?\n\n*Écrire seulement son numéro.*`, answer: String(n), acceptedAnswers: [`ligne ${n}`],
              hint1: 'Refais toi-même l\'étude, sans regarder les lignes. Compare ensuite.', hint2: 'Chaque ligne se contrôle seule : développe une factorisation, calcule une image, essaie une valeur de $x$.',
              solution: `La ligne fausse est la **ligne ${n}**. ${W[n - 1]}\n\nCe qu'il fallait écrire : ${J[n - 1]}.\n\nTableau de variations :${variations({ x: ['-∞', String(a), String(b), '+∞'], v: ['', String(f(a)), String(f(b)), ''], signe: s > 0 ? ['+', '-', '+'] : ['-', '+', '-'] })}`,
              fautes: ['1', '2', '3', '4', '5'].filter((k) => +k !== n).map((k) => ({ a: k, m: 'Cette ligne est juste. Contrôle les autres une par une : développe, calcule une image, ou essaie une valeur de $x$.' }))
            });
          },
          () => { // comparer extremums locaux et valeurs aux bornes
            const bord = Math.random() < 0.5, t = cherche(() => {
              const a = rnd(-3, 2), b = a + rnd(1, 4), k = (a + b) % 2 ? 2 : 1, s = pick([-1, 1]), c = rnd(-9, 9), B = -3 * k * s * (a + b) / 2, D = 3 * k * s * a * b, f = (x) => k * s * x ** 3 + B * x * x + D * x + c, u = a - rnd(1, 3), v = b + rnd(1, 3);
              return { a, b, u, v, f, cf: [k * s, B, D, c], w: 3 * k * s, X: [u, a, b, v], Y: [u, a, b, v].map(f), max: Math.random() < 0.5 };
            }, ({ Y, max, X }) => { const g = max ? Math.max(...Y) : Math.min(...Y), i = Y.indexOf(g); return Y.filter((y) => y === g).length === 1 && new Set(Y).size === 4 && Y.every((y) => Math.abs(y) < 120) && (i === 0 || i === 3) === bord && !X.includes(g); });
            const { a, b, u, v, f, cf, w, X: xs, Y, max } = t, ans = max ? Math.max(...Y) : Math.min(...Y), mot = max ? 'maximum' : 'minimum', loc = max === Y[1] > Y[2] ? Y[1] : Y[2], opp = max ? Math.min(...Y) : Math.max(...Y);
            return exo({
              title: 'Plus grande ou plus petite valeur sur un intervalle fermé', skill: 'Comparer les extremums locaux et les valeurs aux bornes',
              statement: `Soit $f(x) = ${poly(cf)}$. Quel est le ${mot} de $f$ sur l'intervalle $[${u} ; ${v}]$ ?`, answer: String(ans),
              hint1: 'Dérive, puis dresse le tableau de variations de $f$ **sur cet intervalle**. Quelles valeurs faut-il comparer ?', hint2: `$f'(x) = ${w}${lin(a)}${lin(b)}$. Calcule quatre images : celles des deux racines et celles des deux bornes.`,
              solution: `$f'(x) = ${poly([w, 2 * cf[1], cf[2]])} = ${w}${lin(a)}${lin(b)}$. On calcule les images des racines et des bornes, puis on dresse le tableau :${variations({ x: xs.map(String), v: Y.map(String), signe: w > 0 ? ['+', '-', '+'] : ['-', '+', '-'] })}La plus ${max ? 'grande' : 'petite'} de ces valeurs est $${ans}$. Le ${mot} de $f$ sur $[${u} ; ${v}]$ est $${ans}$, atteint en $${xs[Y.indexOf(ans)]}$${bord ? ', une borne de l\'intervalle' : ''}.`,
              fautes: [...(bord ? [{ a: String(loc), m: `C'est bien un ${mot} **local**. Mais $f$ prend-elle une valeur encore plus ${max ? 'grande' : 'petite'} ailleurs sur l'intervalle ?` }] : []), { a: String(opp), m: `Relis la question : on cherche le ${mot}, donc la valeur la plus ${max ? 'grande' : 'petite'} de $f$.` }, { a: xs.filter((z) => !Y.includes(z)).map(String), m: `C'est une valeur de $x$. Le ${mot} est une valeur de $f(x)$ : calcule une image.` }, { a: Y.filter((y) => y !== ans && y !== opp && !(bord && y === loc)).map(String), m: `Cette valeur est bien prise par $f$, mais ce n'est pas la plus ${max ? 'grande' : 'petite'}. Compare les images des racines de $f'$ et des bornes.` }].filter((z) => z.a.length)
            });
          },
          () => { // la tangente coupe l'axe des abscisses
            const cube = Math.random() < 0.5, [x0, N] = cherche(() => { const x = cube ? rnd(1, 3) : rnd(2, 7); return [x, x ** (cube ? 3 : 2) + rnd(cube ? -6 : -5, cube ? 6 : 5, [0])]; }, ([x, n]) => n > 1 && ![4, 9, 16, 25, 36, 49, 8, 27].includes(n) && Math.abs(n - x ** (cube ? 3 : 2)) < (cube ? 3 : 2) * x ** (cube ? 2 : 1) * 0.7);
            const p = cube ? 3 : 2, y = x0 ** p - N, m = p * x0 ** (p - 1), num = x0 * m - y, eq = `x^${p} - ${N}`;
            return exo({
              title: 'Un pas de la méthode de Newton', skill: 'Remplacer une courbe par sa tangente pour approcher une solution',
              statement: `On cherche une valeur approchée de la solution positive de $x^${p} = ${N}$. On pose $f(x) = ${eq}$ et on part de $x_0 = ${x0}$.\n\nLa tangente à la courbe de $f$ au point d'abscisse $${x0}$ coupe l'axe des abscisses en un point d'abscisse $x_1$. Calculer $x_1$.${ENT}`, answer: rep(num, m),
              hint1: 'Il faut d\'abord l\'équation de la tangente. Sur l\'axe des abscisses, combien vaut $y$ ?', hint2: `$f(${x0}) = ${y}$ et $f'(${x0}) = ${m}$. La tangente a pour équation $y = ${m}(x - ${x0}) ${plus(y)}$.`,
              solution: `On a $f'(x) = ${p === 2 ? '2x' : '3x^2'}$, donc $f(${x0}) = ${y}$ et $f'(${x0}) = ${m}$.\n\nLa tangente a pour équation $y = ${m}(x - ${x0}) ${plus(y)}$. Elle coupe l'axe des abscisses quand $y = 0$ :\n\n$$x_1 = ${x0} - \\frac{${y}}{${m}} = ${fr(num, m)}$$\n\nControle : $x_1 ${Number.isInteger(num * 1000 / m) ? '=' : '\\approx'} ${nb(Math.round(num / m * 1000) / 1000)}$, et la solution vaut environ $${nb(Math.round(N ** (1 / p) * 1000) / 1000)}$.`.replace('Controle', 'Contrôle'),
              fautes: [{ a: rep(x0 * m + y, m), m: 'Vérifie le signe quand tu résous l\'équation : $f(x_0)$ change de membre.' }, { a: rep(y, m), m: 'C\'est l\'écart entre $x_0$ et $x_1$. Il reste à le retrancher de $x_0$.' }, { a: rep(x0 - y, 1), m: 'Il manque la pente de la tangente : on divise $f(x_0)$ par $f\'(x_0)$.' }, ...(y !== m && y !== -m && y * y !== m ? [{ a: rep(x0 * y - m, y), m: 'Le quotient est à l\'envers : on divise $f(x_0)$ par $f\'(x_0)$.' }] : []), { a: rep(y - m * x0, 1), m: 'C\'est l\'ordonnée du point de la tangente d\'abscisse $0$. Sur l\'axe des abscisses, c\'est $y$ qui vaut $0$.' }]
            });
          }
        ],
        4: [
          () => { // découpe aux quatre coins d'une feuille rectangulaire
            const [A, B, x] = pick([[16, 10, 2], [24, 9, 2], [24, 15, 3], [21, 16, 3], [30, 14, 3], [32, 20, 4], [40, 25, 5], [45, 24, 5], [48, 18, 4], [48, 30, 6]]), V = (t) => t * (A - 2 * t) * (B - 2 * t), autre = (A + B) / 3 - x, W = 230, H = Math.max(96, W * B / A), z = 34;
            const [quoi, ou] = pick([['une feuille de carton', 'une boîte sans couvercle'], ['une plaque de métal', 'un moule à gâteau'], ['une feuille de papier épais', 'un plateau']]);
            const coins = [[0, 0], [W - z, 0], [0, H - z], [W - z, H - z]].map(([u, v]) => rect(u, v, z, z, { fond: C.orange, f: 0.25, c: C.orange })).join('');
            return exo({
              title: 'Boîte dans une feuille rectangulaire', skill: 'Résoudre un problème d\'optimisation avec un volume',
              statement: `Dans ${quoi} de $${A}$ cm sur $${B}$ cm, on découpe à chaque coin un carré de côté $x$ cm. On relève les bords pour former ${ou}.${fig(`Rectangle de ${A} cm sur ${B} cm, dessiné sans respecter l'échelle. À chaque coin, un carré de côté x est découpé. Le fond, au centre, est limité par des pointillés.`, rect(0, 0, W, H) + coins + rect(z, z, W - 2 * z, H - 2 * z, { c: C.bleu, d: '5 4' }) + T(W / 2, H / 2 + 5, 'fond', { c: C.bleu }) + T(z / 2, z / 2 + 5, 'x', { c: C.orange }) + T(W / 2, H + 20, cm(A)) + T(W + 8, H / 2 + 5, cm(B), { a: 'start' }))}Quel est le plus grand volume possible, en cm³ ?`,
              answer: String(V(x)), hint1: 'Exprime les trois dimensions de la boîte avec $x$. Entre quelles valeurs $x$ peut-il varier ?', hint2: `$V(x) = x(${A} - 2x)(${B} - 2x) = ${poly([4, -2 * (A + B), A * B, 0])}$. Étudie le signe de $V'(x)$ pour $x$ entre $0$ et $${nb(B / 2)}$.`,
              solution: `La hauteur est $x$, et le fond mesure $${A} - 2x$ sur $${B} - 2x$. Le nombre $x$ est compris entre $0$ et $${nb(B / 2)}$.\n\n$$\\begin{aligned} V(x) &= x(${A} - 2x)(${B} - 2x) \\\\ &= ${poly([4, -2 * (A + B), A * B, 0])} \\end{aligned}$$\n\nOn dérive :\n\n$$V'(x) = ${poly([12, -4 * (A + B), A * B])}$$\n\nLes racines de ce trinôme sont $${x}$ et $${fr(A + B - 3 * x, 3)}$. La seconde est trop grande : $x$ reste inférieur à $${nb(B / 2)}$.\n\n$V'(x)$ est positive avant $${x}$, négative après : $V$ est maximal pour $x = ${x}$.\n\n$V(${x}) = ${x} \\times ${A - 2 * x} \\times ${B - 2 * x} = ${nb(V(x))}$. Le plus grand volume est $${nb(V(x))}$ cm³.`,
              fautes: [{ a: String(x), m: 'C\'est le côté des carrés à découper, en cm. On demande le **volume** de la boîte obtenue.' }, { a: String(x * (A - x) * (B - x)), m: 'Un carré est découpé à **chaque** bout : le fond perd deux fois $x$ dans chaque sens.' }, { a: String((A - 2 * x) * (B - 2 * x)), m: 'C\'est l\'aire du fond, en cm². Il reste à multiplier par la hauteur de la boîte.' }, { a: Number.isInteger(autre) ? String(V(autre)) : [], m: 'Vérifie la valeur de $x$ : avec deux carrés de ce côté, reste-t-il quelque chose de la largeur ?' }, { a: String(A * B * x), m: 'Le fond de la boîte est plus petit que la feuille : il faut retirer les coins.' }].filter((l) => l.a.length)
            });
          },
          () => { // C(q)/q
            const [a, t, b, quoi] = cherche(() => { const [n, m, M, max] = pick([['bougies', 2, 6, 16], ['savons', 1, 4, 10], ['sacs en toile', 3, 9, 22], ['tasses', 3, 9, 20], ['lampes', 12, 30, 65]]); return [pick([0.1, 0.2, 0.4, 0.8]), 10 * rnd(1, 6), rnd(m, M), n, max]; }, ([x, u, w, , max]) => { const p = 2 * x * u + w; return p !== u && p <= max && x * u >= 2 && x * u * u >= 60 && x * u * u <= 800 && x * u * u !== p; }), c = a * t * t, moy = 2 * a * t + b, prix = Math.random() < 0.5, k = nb(a);
            return exo({
              title: 'Coût moyen le plus bas', skill: 'Minimiser un coût moyen',
              statement: `Un atelier fabrique $q$ ${quoi} par jour, avec $1 \\leqslant q \\leqslant 100$. Le coût total de cette fabrication est, en euros :\n\n$$C(q) = ${k}q^2 + ${b === 1 ? '' : b}q + ${nb(c)}$$\n\nLe **coût moyen** est le coût total divisé par le nombre ${/^[aeiou]/.test(quoi) ? 'd\'' : 'de '}${quoi}. ${prix ? 'Quelle est la plus petite valeur possible du coût moyen, en euros ?' : 'Pour quelle valeur de $q$ ce coût moyen est-il le plus bas ?'}`,
              answer: rep(prix ? moy : t), hint1: 'Quelle fonction faut-il étudier : $C(q)$, ou une autre ? Écris-la, puis simplifie-la.', hint2: `Le coût moyen est :\n\n$$M(q) = ${k}q ${plus(b)} + \\frac{${nb(c)}}{q}$$\n\nCalcule $M'(q)$ et cherche où elle s'annule.`,
              solution: `On étudie le coût moyen, pour $q$ entre $1$ et $100$ :\n\n$$M(q) = \\frac{C(q)}{q} = ${k}q + ${b} + \\frac{${nb(c)}}{q}$$\n\nOn dérive :\n\n$$M'(q) = ${nb(a)} - \\frac{${nb(c)}}{q^2} = \\frac{${k}q^2 - ${nb(c)}}{q^2}$$\n\nElle a le signe de $${k}q^2 - ${nb(c)}$ : négative avant $${t}$, nulle en $${t}$, positive après, car $${nb(c)} \\div ${nb(a)} = ${nb(t * t)} = ${t}^2$.\n\nLe coût moyen est donc le plus bas pour $q = ${t}$. On calcule sa valeur :\n\n$$M(${t}) = ${nb(a * t)} + ${b} + ${nb(a * t)} = ${nb(moy)}$$\n\nChaque objet revient alors à $${nb(moy)}$ €.`,
              fautes: prix ? [{ a: rep(t), m: `C'est le nombre de ${quoi} qui rend le coût moyen le plus bas. On demande ce coût, en euros.` }, { a: rep(2 * a * t), m: 'Dans le coût moyen, le terme en $q$ de $C(q)$ donne un nombre seul : il compte aussi.' }, { a: rep(a * t * t + b * t + c), m: 'C\'est le coût **total**. Le coût moyen s\'obtient en divisant par le nombre d\'objets.' }, { a: rep(a + b + c), m: `C'est le coût moyen pour $q = 1$. Que se passe-t-il quand on en fabrique davantage ?` }]
                : [{ a: rep(t * t), m: 'C\'est la valeur de $q^2$. Il reste à prendre sa racine carrée positive.' }, { a: '1', m: 'Pour $q = 1$, c\'est le coût **total** qui est le plus bas. Le coût moyen est ce total divisé par $q$.' }, ...(t === 10 ? [] : [{ a: '100', m: 'Produire le plus possible ne suffit pas : le terme en $q^2$ finit par faire remonter le coût moyen.' }]), { a: rep(moy), m: 'C\'est le coût moyen le plus bas, en euros. On demande la valeur de $q$ qui le donne.' }, { a: rep(c), m: 'C\'est le coût fixe, celui que l\'on paie même sans rien fabriquer.' }]
            });
          },
          () => { // n séparations parallèles à un côté
            const n = pick([1, 2]), k = n + 2, x = n === 1 ? 2 * rnd(3, 9) : rnd(4, 14), S = k * x * x / 2, y = k * x / 2, long = 2 * k * x, W = 220, H = 96, [qui, quoi] = pick([['Un éleveur', 'un enclos rectangulaire'], ['Une maraîchère', 'un potager rectangulaire'], ['Un refuge pour animaux', 'un parc rectangulaire']]);
            const mot = n === 1 ? 'deux parties par une clôture parallèle' : 'trois parties par deux clôtures parallèles', V = [...Array(k).keys()].map((i) => i * W / (n + 1));
            return exo({
              title: 'Enclos partagé : la clôture la plus courte', skill: 'Résoudre un problème d\'optimisation avec une aire donnée',
              statement: `${qui} veut clôturer ${quoi} de $${S}$ m², partagé en ${mot} à l'un des côtés.${fig(`Rectangle partagé en ${n + 1} parties par ${n === 1 ? 'un trait parallèle' : 'deux traits parallèles'} aux petits côtés. Ces ${k} traits ont pour longueur x. Les deux autres côtés ont pour longueur y.`, V.map((u) => L(u, 0, u, H, { c: C.orange, w: 3 })).join('') + L(0, 0, W, 0, { c: C.bleu, w: 3 }) + L(0, H, W, H, { c: C.bleu, w: 3 }) + T(-10, H / 2 + 5, 'x', { a: 'end', c: C.orange }) + T(W / 2, H + 20, 'y', { c: C.bleu }))}Quelle est, en mètres, la plus petite longueur **totale** de clôture possible ?`,
              answer: String(long), hint1: `Écris la longueur totale avec $x$ et $y$, sans oublier ${n === 1 ? 'la séparation' : 'les séparations'}. Quelle égalité relie $x$ et $y$ ?`, hint2: `$xy = ${S}$, donc $y = \\dfrac{${S}}{x}$. La longueur totale est $L(x) = ${k}x + \\dfrac{${2 * S}}{x}$. Étudie ses variations pour $x > 0$.`,
              solution: `Il y a $${k}$ longueurs $x$ et $2$ longueurs $y$. L'aire donne $xy = ${S}$, donc $y = \\dfrac{${S}}{x}$. Pour $x > 0$ :\n\n$$L(x) = ${k}x + \\frac{${2 * S}}{x}$$\n\nOn dérive :\n\n$$L'(x) = ${k} - \\frac{${2 * S}}{x^2} = \\frac{${k}x^2 - ${2 * S}}{x^2}$$\n\nElle a le signe de $${k}(x^2 - ${x * x})$. Elle est négative avant $${x}$ et positive après : le minimum est atteint pour $x = ${x}$, et alors $y = ${y}$.\n\n$L(${x}) = ${k} \\times ${x} + 2 \\times ${y} = ${long}$. Il faut au moins $${long}$ m de clôture.`,
              fautes: [{ a: String(x), m: 'C\'est la longueur $x$ qui convient. On demande la longueur **totale** de clôture.' }, { a: String(y), m: 'C\'est la longueur $y$ qui convient. On demande la longueur **totale** de clôture.' }, { a: [String(2 * x + 2 * y), String(k * x + y)], m: 'Compte tous les traits de la figure : combien de fois faut-il prendre la longueur $x$ ? Et la longueur $y$ ?' }]
            });
          },
          () => { // question inverse
            const inv = Math.random() < 0.5, t = inv ? rnd(2, 6) : pick([-4, -2, 2, 4]), a = inv ? rnd(1, 5) : -3 * t / 2, b = inv ? a * t * t : rnd(-9, 9, [0, a]), y = inv ? 2 * a * t : t ** 3 + a * t * t + b;
            const E = inv ? 'ax + \\dfrac{b}{x}' : 'x^3 + ax^2 + b';
            return exo({
              title: 'Retrouver une fonction d\'après son extremum', skill: 'Traduire un extremum par deux équations',
              statement: `${inv ? 'Pour $x > 0$' : 'Pour tout réel $x$'}, on pose $f(x) = ${E}$, où $a$ et $b$ sont deux nombres. On sait que $f$ admet un extremum local en $${t}$, égal à $${y}$.\n\nTrouver $a$ et $b$.\n\n*Écrire le couple (a ; b), par exemple (-7;11).*`, answer: `(${a};${b})`,
              hint1: 'Une seule phrase donne deux renseignements : l\'un sur $f$, l\'autre sur $f\'$. Lesquels ?', hint2: inv ? `$f(${t}) = ${y}$ et $f'(${t}) = 0$, avec $f'(x) = a - \\dfrac{b}{x^2}$.` : `$f(${t}) = ${y}$ et $f'(${t}) = 0$, avec $f'(x) = 3x^2 + 2ax$.`,
              solution: inv ? `L'extremum est atteint en $${t}$, donc $f'(${t}) = 0$. Or $f'(x) = a - \\dfrac{b}{x^2}$, donc $a = \\dfrac{b}{${t * t}}$, soit $b = ${t * t}a$.\n\nSa valeur donne $f(${t}) = ${y}$, soit $${t}a + \\dfrac{b}{${t}} = ${y}$. On remplace $b$ : $${t}a + ${t}a = ${y}$, donc $a = ${a}$.\n\nPuis $b = ${t * t} \\times ${a} = ${b}$. Le couple est $(${a} ; ${b})$.\n\nContrôle : $f'(x) = \\dfrac{${co(a)}x^2 - ${b}}{x^2}$ change bien de signe en $${t}$.`
                : `L'extremum est atteint en $${t}$, donc $f'(${t}) = 0$. Or $f'(x) = 3x^2 + 2ax$, donc $${3 * t * t} ${plus(2 * t)}a = 0$, et $a = ${a}$.\n\nSa valeur donne $f(${t}) = ${y}$, soit $${t ** 3} ${plus(a)} \\times ${t * t} + b = ${y}$. On trouve $b = ${b}$. Le couple est $(${a} ; ${b})$.\n\nContrôle : $f'(x) = 3x^2 ${plus(2 * a)}x = 3x${lin(t)}$ change bien de signe en $${t}$.`,
              fautes: [{ a: `(${b};${a})`, m: 'Tu as échangé les deux nombres : $a$ d\'abord, puis $b$.' }, ...(inv ? [{ a: `(${a};${a * t})`, m: 'La dérivée de $\\dfrac{b}{x}$ est $-\\dfrac{b}{x^2}$ : au dénominateur, $x$ est au carré.' }, { a: `(${a};${-b})`, m: 'Vérifie le signe de la dérivée de $\\dfrac{b}{x}$, puis contrôle que $f$ prend la valeur annoncée.' }] : [{ a: `(${-a};${y - t ** 3 + a * t * t})`, m: `Vérifie le signe de $a$ : remplace dans $f'(${t}) = 0$. L'égalité est-elle vraie ?` }, { a: `(${a};${y})`, m: `$b$ n'est pas la valeur de l'extremum : c'est $f(0)$. Écris l'égalité $f(${t}) = ${y}$ en entier.` }])]
            });
          }
        ]
      };
    }
  });
})();
