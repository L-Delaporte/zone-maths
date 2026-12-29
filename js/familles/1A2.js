/**
 * 1A2 (1re spécialité, Nombre dérivé, taux de variation et tangente) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/1A2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, fr, par, plus, poly, rep, exo, qcm, multi, programme } = G.atelier;
  const { C, L, T, polygone, repere } = G.atelierFigures;
  /** 5/7 n'est jamais la réponse : les dénominateurs vont de 2 à 4 */
  const ENT = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 5/7.*';
  /** Abscisse ou ordonnée dite dans une description, au millième */
  const dit = (x) => txt(Math.round(x * 1000) / 1000);
  /** Polynôme lu dans un énoncé : coefficients du degré 3 au terme constant */
  const lire = (s) => {
    const c = [0, 0, 0, 0];
    for (const m of s.replace(/\s|\\,/g, '').replace(/\{,\}/g, '.').matchAll(/([+-]?)([\d.]*)([a-z]?)(?:\^(\d))?/g)) if (m[2] || m[3]) c[3 - (m[3] ? +(m[4] || 1) : 0)] += (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]);
    return c;
  };
  const val = (c, x) => c.reduce((s, k) => s * x + k, 0);
  /** « y=-1/2x+3 », d'après la pente « -1/2 » et l'ordonnée à l'origine « 3 » */
  const dr = (m, p) => `y=${m === '0' ? '' : m === '1' ? 'x' : m === '-1' ? '-x' : `${m}x`}${p === '0' ? (m === '0' ? '0' : '') : p[0] === '-' || m === '0' ? p : `+${p}`}`;

  /** Une réponse fausse ne reçoit qu'un message, le premier de la liste ; la bonne réponse n'en reçoit aucun */
  const uniques = (l, juste = '') => {
    const plat = (t) => (typeof t === 'string' ? t.replace(/\\frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/[$\s{}()]/g, '') : t), vus = new Set([plat(String(juste))]);
    return l.map(({ a, m }) => ({ a: [].concat(a).filter((t) => !vus.has(plat(t)) && vus.add(plat(t))), m })).filter((x) => x.a.length);
  };

  const fautes = (q, o) => {
    const s = q.statement, D = (x) => o.decimal(x), X = (n, d = 1) => o.fraction(n, d);
    const C = lire((s.match(/\$[fCd]\([xqt]\) = ([^$]*)\$/) || ['', ''])[1]), f = (x) => val(C, x), df = (x) => 3 * C[0] * x * x + 2 * C[1] * x + C[2];
    const inv = s.match(/f\(x\) = (-?)\\frac\{(\d+)\}\{x\}/), k = inv ? Number(inv[1] + inv[2]) : 0;
    /** Nombres d'une expression régulière, puis abscisse a lue dans « d'abscisse $a$ » ou « f'(a) » */
    const lu = (re) => (s.match(re) || []).slice(1).map((t) => Number(t.replace('{,}', '.')));
    const [a] = /abscisse \$/.test(s) ? lu(/abscisse \$(-?\d+)\$/) : lu(/f'\((-?\d+)\)/);
    /** Réponse écrite « 3/2 » ou choix « f'(a) = 3/2 » */
    const V = (t) => [t, `f'(${a}) = ${t}`], W = (t) => [t, `x = ${t}`];
    /** Message pour chaque mauvais choix d'un QCM */
    const choix = (dire) => (q.options || []).filter((t, i) => i !== q.correctIndex).map((t) => ({ a: t, m: dire(t.replace(/\$/g, '')) }));
    /** Point A, puis deux points de la tangente, d'après la description de la figure */
    const figure = () => { const [x, y, u, v, x2, y2] = [...s.slice(s.indexOf('Point A (')).matchAll(/[-−]?\d+/g)].map((m) => Number(m[0].replace('−', '-'))); return [x, y, y2 - v, x2 - u]; };
    switch (q.title) {
      case 'Taux de variation entre deux valeurs': {
        const [u, v] = lu(/entre \$(-?\d+)\$ et \$(-?\d+)\$/), d = f(v) - f(u), e = v - u;
        return [
          ...(e > 1 && d ? [{ a: X(d), m: 'Tu as calculé la différence des deux images. Il reste à la diviser par l\'écart entre les deux nombres.' }] : []),
          ...(d ? [{ a: X(-d, e), m: 'Garde le même ordre en haut et en bas : $f(b) - f(a)$ au numérateur, donc $b - a$ au dénominateur.' }] : []),
          ...(d && Math.abs(d) !== e ? [{ a: X(e, d), m: 'C\'est l\'inverse : l\'écart entre les images va au numérateur, l\'écart entre les nombres va au dénominateur.' }] : []),
          ...(f(u) ? [{ a: [X(f(v) + f(u), e), X(f(v) + f(u))], m: `Tu as additionné les deux images. On calcule leur différence${f(u) < 0 ? ' : soustraire un nombre négatif, c\'est ajouter son opposé' : ', puis on divise'}.` }] : []),
          ...(C[1] ? [{ a: X(df(u)), m: 'C\'est la pente de la tangente au premier des deux points. Ici, on demande la pente entre **deux** points.' }] : []),
          ...choix(() => 'Calcule d\'abord les deux images, sur deux lignes séparées, en surveillant les carrés des nombres négatifs. Forme ensuite le quotient.')
        ];
      }
      case 'Nombre dérivé et pente de la tangente': {
        const [x, y, u, v] = lu(/A\((-?\d+) ; (-?\d+)\)\$ passe par le point \$B\((-?\d+) ; (-?\d+)\)/), d = v - y, e = u - x;
        return [
          ...(Math.abs(d) !== Math.abs(e) ? [{ a: V(X(e, d)), m: 'Le quotient est à l\'envers. La pente dit de combien on monte quand on avance de $1$ : les ordonnées vont au numérateur.' }] : []),
          { a: V(X(-d, e)), m: 'Garde le même ordre en haut et en bas : $y_B - y_A$ au numérateur, donc $x_B - x_A$ au dénominateur.' },
          { a: V(X(y)), m: 'C\'est l\'ordonnée du point $A$, donc une valeur de $f$. Le nombre dérivé est la pente de la tangente.' },
          ...(Math.abs(e) > 1 ? [{ a: V(X(d)), m: 'C\'est l\'écart entre les deux ordonnées. Il reste à le diviser par l\'écart entre les abscisses.' }] : []),
          { a: [...V(X(v, u || 1)), X(v)], m: 'Tu as utilisé seulement le point $B$. La pente se calcule avec les **deux** points de la tangente.' },
          ...choix(() => 'Calcule à part $y_B - y_A$, puis $x_B - x_A$, en surveillant les signes. Divise ensuite le premier par le second.')
        ];
      }
      case 'Nombre dérivé lu sur une tangente tracée': {
        const [x, y, d, e] = figure(), m = X(d, e);
        return [
          { a: `(${m};${y})`, m: `Tu as échangé les deux nombres : $f(${x})$ est l'ordonnée du point $A$, et $f'(${x})$ la pente de la tangente.` },
          { a: `(${x};${m})`, m: `Le premier nombre est l'abscisse de $A$. On demande $f(${x})$ : c'est l'ordonnée de ce point.` },
          ...(d ? [{ a: `(${y};${X(-d, e)})`, m: 'L\'ordonnée du point est juste. Pour la pente, regarde la droite de gauche à droite : monte-t-elle ou descend-elle ?' }] : []),
          ...(d && Math.abs(d) !== Math.abs(e) ? [{ a: `(${y};${X(e, d)})`, m: 'L\'ordonnée du point est juste, mais la pente est à l\'envers : divise ce dont on monte par ce dont on avance.' }] : [])
        ];
      }
      case 'Lecture de la tangente': {
        const [, , m, p] = lire((s.match(/y = ([^$]*)\$/) || ['', ''])[1]), y = m * a + p;
        return [
          { a: `(${m};${y})`, m: `Tu as échangé les deux nombres : $f'(${a})$ est la pente de la tangente, $f(${a})$ l'ordonnée du point de contact.` },
          { a: `(${p};${m})`, m: `$${p}$ est l'ordonnée du point de la tangente d'abscisse $0$. Pour $f(${a})$, remplace $x$ par $${a}$ dans l'équation.` },
          { a: `(${y};${p})`, m: `$f(${a})$ est juste. La pente, $f'(${a})$, est le nombre qui multiplie $x$ dans l'équation.` },
          ...choix((t) => (t.endsWith(` ${m}`) ? `La pente est juste. Pour $f(${a})$, remplace $x$ par $${a}$ dans l'équation de la tangente.` : `$f'(${a})$ est la pente de la tangente : c'est le nombre qui multiplie $x$ dans son équation.`))
        ];
      }
      case 'Nombre dérivé et tangente':
        return [
          { a: 'y = -3x + 5', m: 'La pente est bonne, mais cette droite ne passe pas par le point $(2 ; 5)$ : remplace $x$ par $2$ pour le voir.' },
          { a: 'y = 5x - 3', m: 'Tu as échangé les deux nombres : la pente est $f\'(2)$, et non $f(2)$.' },
          { a: 'y = -3x - 1', m: 'Vérifie les signes en développant $-3(x - 2)$ : le produit de deux nombres négatifs est positif.' }
        ];
      case 'Calcul d\'un nombre dérivé':
        if (inv) {
          return [
            { a: V(X(k, a * a)), m: 'Vérifie le signe : après la réduction au même dénominateur, on soustrait toute la parenthèse $(a + h)$.' },
            { a: V(X(k, a)), m: 'C\'est l\'ordonnée du point de la courbe, donc une valeur de $f$. Le nombre dérivé est la limite du taux de variation.' },
            { a: V(X(-k, a)), m: `Regarde le dénominateur du taux : quand $h$ tend vers $0$, vers quoi tend le produit de $${a}$ et de $${a} + h$ ?` },
            ...choix(() => 'Reprends la réduction au même dénominateur, simplifie par $h$, puis fais tendre $h$ vers $0$.')
          ];
        }
        return [
          { a: V(X(f(a))), m: 'C\'est l\'ordonnée du point de la courbe, donc une valeur de $f$. Le nombre dérivé est la limite du taux de variation.' },
          ...(C[2] && a ? [{ a: V(X(df(a) - C[2])), m: 'Le terme en $x$ compte aussi : quand on développe $f(a + h)$, il donne un terme en $h$.' }] : []),
          ...(C[3] ? [{ a: V(X(df(a) + C[3])), m: 'Le terme constant disparaît dans la différence $f(a + h) - f(a)$ : il ne compte pas dans le nombre dérivé.' }] : []),
          ...(C[1] && a ? [{ a: V(X(C[1] * a + C[2])), m: 'Reprends le développement de $(a + h)^2$ : le double produit donne deux fois $a \\times h$.' }] : []),
          ...(df(a) ? [{ a: V(X(-df(a))), m: 'La valeur est bonne, au signe près : reprends les signes quand tu soustrais $f(a)$.' }] : []),
          ...choix(() => 'Reprends dans l\'ordre : développe $f(a + h)$, soustrais $f(a)$, divise par $h$, puis fais tendre $h$ vers $0$.')
        ];
      case 'Nombre dérivé de la fonction racine carrée': {
        const r = Math.sqrt(a);
        return [
          { a: V(X(1, r)), m: 'Il manque le facteur $2$ : le dénominateur est $2\\sqrt{a}$.' },
          { a: V(X(2 * r)), m: 'Tu as calculé $2\\sqrt{a}$. Dans la formule, ce nombre est au dénominateur.' },
          ...(r > 1 ? [{ a: V(X(1, 2 * a)), m: 'Tu as oublié la racine carrée : le dénominateur est $2\\sqrt{a}$, et non $2a$.' }] : []),
          { a: V(X(r)), m: `C'est $\\sqrt{a}$, donc $f(a)$. On demande le nombre dérivé, donné par la formule de l'énoncé.` },
          ...choix(() => 'Remplace $a$ par sa valeur dans la formule, calcule d\'abord la racine carrée, puis le dénominateur.')
        ];
      }
      case 'Approximation affine': {
        const [x, y, d, b] = lu(/\$f\((-?\d+)\) = (-?\d+)\$ et \$f'\(-?\d+\) = (-?\d+)\$[^$]*\$f\((-?[\d{,}]+)\)\$/), h = b - x;
        return [
          { a: D(y + d), m: `Tu as ajouté $f'(${x})$ en entier : ce serait pour une avancée de $1$. Ici, on avance seulement de $h$.` },
          { a: D(d * h), m: `C'est la variation de $f$. Il reste à l'ajouter à la valeur de départ, $f(${x})$.` },
          { a: D(y - d * h), m: 'Le sens de la variation est à revoir : quel est le signe de $h$, et celui de la pente ?' },
          ...(d === 1 ? [] : [{ a: D(y + h), m: `Tu as ajouté $h$. La variation de $f$ est $f'(${x}) \\times h$ : elle dépend de la pente.` }])
        ];
      }
      case 'Vitesse instantanée': {
        const [t] = lu(/instant \$t = (\d+)\$/);
        return [
          ...(t > 1 ? [{ a: D(f(t)), m: 'C\'est la distance parcourue, en mètres. On demande une vitesse, à cet instant.' }] : []),
          { a: D(f(t) / t), m: 'C\'est la vitesse moyenne depuis le départ : la distance divisée par la durée. On demande la vitesse à un instant précis.' },
          ...(C[2] ? [{ a: D(2 * C[1] * t), m: 'Le terme en $t$ compte aussi : il ajoute à la vitesse un nombre qui ne change pas.' }] : [])
        ];
      }
      case 'Équation d\'une tangente lue sur un graphique': {
        const [x, y, d, e] = figure(), P = (n, m) => X(y * m - n * x, m);
        return [
          ...(x && d ? [{ a: dr(X(d, e), X(y)), m: 'La pente est bonne. Le nombre seul est l\'ordonnée du point de $T$ d\'abscisse $0$, et non celle de $A$.' }] : []),
          { a: dr(X(y), X(d, e)), m: 'Tu as échangé les deux nombres : la pente multiplie $x$, et l\'ordonnée d\'un point ne la donne pas.' },
          ...(d ? [{ a: dr(X(-d, e), P(-d, e)), m: 'Ta droite passe bien par $A$, mais regarde la figure de gauche à droite : la tangente monte-t-elle ou descend-elle ?' }] : []),
          ...(d && Math.abs(d) !== Math.abs(e) ? [{ a: dr(X(e, d), P(e, d)), m: 'Ta droite passe bien par $A$, mais la pente est à l\'envers : divise ce dont on monte par ce dont on avance.' }] : [])
        ];
      }
      case 'Trouver l\'erreur : équation d\'une tangente':
        return ['1', '2'].filter((t) => t !== q.answer).map((t) => ({ a: t, m: t === '1' ? 'Refais ce calcul : remplace $x$ par l\'abscisse dans $f(x)$. Cette ligne est juste.' : 'Cette ligne est juste : le nombre dérivé de $x^2$ est $2x$, et celui d\'une constante est nul.' }));
      case 'Corriger l\'erreur : équation d\'une tangente':
        return [
          { a: o.polynome([f(a), df(a) - f(a) * a]), m: `Tu as développé la ligne fausse. Sa pente est $f(${a})$ : est-ce bien ce nombre qui donne la pente d'une tangente ?` },
          { a: o.polynome([df(a), f(a)]), m: `La pente est bonne, mais ta droite ne passe pas par le point de la courbe : remplace $x$ par $${a}$ pour le voir.` },
          { a: o.polynome([df(a), f(a) + df(a) * a]), m: `La pente est bonne. Reprends les signes en développant : le produit de $${df(a)}$ et de $-${a}$ est négatif.` }
        ];
      case 'Taux de variation et limite':
        return [
          { a: '9', m: 'C\'est $f(3)$, l\'ordonnée du point de la courbe. On demande la limite du taux de variation.' },
          { a: '3', m: 'C\'est l\'abscisse du point. Développe $(3 + h)^2$ : le double produit donne un terme en $h$.' },
          { a: '0', m: 'Le numérateur tend vers $0$, mais le dénominateur aussi. Simplifie le quotient par $h$ avant de conclure.' }
        ];
      case 'Coût marginal': {
        const [n] = lu(/pour \$q = (\d+)\$/);
        return [
          { a: D(f(n)), m: 'C\'est le coût **total** de tous ces objets. Le coût marginal est celui d\'un objet de plus.' },
          { a: [o.decimal(f(n) / n, 2), D(f(n) / n)], m: 'C\'est le coût **moyen** d\'un objet : le total divisé par le nombre d\'objets. Le coût marginal est le nombre dérivé de $C$.' },
          { a: D(2 * C[1] * n), m: 'Le terme en $q$ compte aussi : il ajoute au coût marginal un nombre qui ne dépend pas de $q$.' },
          { a: D(C[1] * n + C[2]), m: 'Le nombre dérivé de $q^2$ est $2q$, et non $q$.' }
        ];
      }
      case 'Nombre dérivé comme limite': {
        const [x] = lu(/f\((-?\d+) \+ h\) - f/), [, c, d] = C, b = 2 * c * x + d;
        return [
          { a: `(${b};${c})`, m: 'Tu as échangé les deux nombres : $\\alpha$ est celui qui multiplie $h$, et $\\beta$ le nombre seul.' },
          ...(x ? [{ a: `(${c};${d})`, m: 'C\'est ce qu\'on obtient en oubliant le double produit : $(a + h)^2$ n\'est pas égal à $a^2 + h^2$.' },
            { a: `(${c};${c * x + d})`, m: 'Le double produit compte deux fois : $(a + h)^2 = a^2 + 2ah + h^2$.' }] : []),
          ...(x && d ? [{ a: `(${c};${2 * c * x})`, m: `Le terme en $x$ compte aussi : $${d === 1 ? '' : d === -1 ? '-' : d}(${x} + h)$ donne un terme en $h$.` }] : []),
          ...(c === 1 ? [] : [{ a: `(1;${b})`, m: '$h^2$ est multiplié par le coefficient de $x^2$ : il reste ce coefficient devant $h$ après la simplification.' }])
        ];
      }
      case 'Associer deux tangentes à leurs nombres dérivés': {
        const V2 = (t) => [...t.matchAll(/= (-?\d+)/g)].map((x) => +x[1]), [m, n] = V2(q.options[q.correctIndex]), [y, z] = [...s.matchAll(/Point [AB] \(\S+ ; ([-−]?\d+)\)/g)].map((x) => +x[1].replace('−', '-'));
        return choix((t) => {
          const [u, v] = V2(t);
          if (!/f'/.test(t)) return 'Ces égalités parlent de $f$, donc des ordonnées des points. Sur les tangentes, on lit des valeurs de $f\'$.';
          if (u === n && v === m) return 'Tu as échangé les deux droites. Repère d\'abord l\'abscisse de chaque point, puis sa tangente.';
          if (u === -m && v === -n) return 'Regarde chaque droite de gauche à droite : si elle descend, sa pente est négative.';
          if (u === y && v === z && u !== m && v !== n) return 'Tu as lu les ordonnées de $A$ et de $B$ : ce sont des valeurs de $f$. Le nombre dérivé est la **pente** de la tangente.';
          return 'Reprends chaque pente avec deux points du quadrillage : ce dont on monte, divisé par ce dont on avance.';
        });
      }
      case 'Équation de la tangente': {
        const m = inv ? [-k, a * a] : [df(a), 1], y = inv ? [k, a] : [f(a), 1], g = q.options && q.options[q.correctIndex].split('x')[0];
        return [
          ...(a && m[0] ? [{ a: dr(X(...m), X(...y)), m: `La pente est bonne, mais ta droite ne passe pas par le point de la courbe : le facteur est $(x - a)$, et non $x$.` },
            { a: dr(X(...m), X(y[0] * m[1] + m[0] * a * y[1], y[1] * m[1])), m: `La pente est bonne. Vérifie le signe en développant $(x - a)$, avec $a = ${a}$.` }] : []),
          { a: dr(X(...y), X(...m)), m: `Tu as échangé les deux nombres : la pente est $f'(${a})$, et non $f(${a})$.` },
          ...choix((t) => (`$${t}`.split('x')[0] === g ? `La pente est bonne. Contrôle avec le point : pour $x = ${a}$, cette équation donne-t-elle $f(${a})$ ?` : `Le nombre qui multiplie $x$ doit être $f'(${a})$. Calcule $f'(x)$, puis remplace $x$ par $${a}$.`))
        ];
      }
      case 'Tangente horizontale':
        return [
          { a: 'En x = 0', m: 'En $0$, on trouve $f\'(0) = -4$ : la tangente descend. On cherche où $f\'(x)$ est nul.' },
          { a: ['En x = 4', 'En x = -4 et x = 4'], m: 'L\'équation à résoudre est $x^2 = 4$ : on cherche les nombres dont le **carré** est $4$.' }
        ];
      case 'Justifier qu\'une droite est tangente':
        return [
          { a: /appartient à la fois/, m: 'Un point commun ne suffit pas : beaucoup de droites passent par ce point sans être tangentes. Que manque-t-il ?' },
          { a: /un seul point commun/, m: 'Une droite peut n\'avoir qu\'un point commun avec une courbe sans lui être tangente : ici, la droite d\'équation $x = 1$, par exemple.' },
          { a: /^Le coefficient directeur/, m: 'La bonne pente ne suffit pas : toutes les parallèles à $D$ l\'ont aussi. Il faut encore contrôler un point.' }
        ];
      case 'Tangentes horizontales': {
        const [u, v] = (q.options ? q.options[q.correctIndex] : q.answer).match(/-?\d+/g).map(Number);
        return [
          ...(u + v ? [{ a: [`(${-v};${-u})`, `(${-u};${-v})`, `x = ${-v} et x = ${-u}`], m: 'Les signes sont à revoir : remplace $x$ par une de ces valeurs dans $f\'(x)$. Trouves-tu $0$ ?' }] : []),
          { a: `(${v};${u})`, m: 'Ces deux abscisses sont justes. On les demande dans l\'ordre croissant : la plus petite d\'abord.' },
          { a: `x = ${u} uniquement`, m: 'Cette abscisse convient, mais le trinôme $f\'(x)$ a une autre racine : sers-toi de la somme ou du produit.' },
          ...choix(() => 'Contrôle chaque valeur : remplace $x$ par ce nombre dans $f\'(x)$. Trouves-tu $0$ ?')
        ];
      }
      case 'Intersection d\'une tangente avec l\'axe des abscisses': {
        const m = df(a), p = f(a) - m * a;
        return [
          ...(p && m !== -1 ? [{ a: W(X(p)), m: 'C\'est l\'ordonnée à l\'origine : $T$ y coupe l\'axe des **ordonnées**. Sur l\'axe des abscisses, c\'est $y$ qui vaut $0$.' }] : []),
          ...(p ? [{ a: W(X(p, m)), m: 'Vérifie le signe quand tu résous l\'équation : le nombre seul change de membre.' }] : []),
          ...(p && Math.abs(p) !== Math.abs(m) ? [{ a: W(X(-m, p)), m: 'Le quotient est à l\'envers : on divise par le nombre qui multiplie $x$.' }] : []),
          ...(a && f(a) ? [{ a: W(X(-f(a), m)), m: `C'est ce qu'on obtient avec la droite $y = f'(a)\\,x + f(a)$, qui ne passe pas par le point de la courbe : le facteur est $(x - a)$.` }] : []),
          ...choix(() => 'Contrôle ta réponse : remplace $x$ par cette valeur dans l\'équation de $T$. Trouves-tu $0$ ?')
        ];
      }
      case 'Tangente parallèle à une droite donnée': {
        if (!C[1]) {
          return [
            { a: '(2 ; 3)', m: 'En $2$, la pente de la tangente est $2 \\times 2 - 2 = 2$. Compare avec la pente de la droite donnée.' },
            { a: '(1 ; 2)', m: 'En ce point, la tangente est horizontale : sa pente est nulle.' },
            { a: '(4 ; 11)', m: '$4$ est la pente de la droite, pas l\'abscisse cherchée : on résout $f\'(x) = 4$.' }
          ];
        }
        const [, , m, p] = lire((s.match(/y = ([^$]*)\$/) || ['', ''])[1]), [, A, b] = C;
        return [
          ...(b && m ? [{ a: W(X(m + b, 2 * A)), m: 'Vérifie le signe quand tu résous l\'équation : le nombre ajouté au terme en $x$ change de membre.' }] : []),
          { a: W(X(m - b, A)), m: 'Le nombre dérivé de $x^2$ est $2x$ : le coefficient de $x$ dans $f\'(x)$ est deux fois celui de $x^2$.' },
          { a: W(X(b - m, 2 * A)), m: 'La valeur est bonne, au signe près : reprends la résolution de l\'équation.' },
          ...(b && m ? [{ a: W(X(m, 2 * A)), m: 'Le terme en $x$ de $f(x)$ compte aussi : il donne un nombre seul dans $f\'(x)$.' }] : []),
          ...(p !== m ? [{ a: W(X(p - b, 2 * A)), m: 'Tu as utilisé l\'ordonnée à l\'origine de la droite. Deux droites parallèles ont la même **pente**.' }] : []),
          ...choix(() => `Contrôle ta réponse : calcule $f'(x)$ pour cette valeur. Trouves-tu la pente de la droite, $${m}$ ?`)
        ];
      }
      default: return [];
    }
  };

  Object.assign(G, {
    fautes_1A2(q, o) {
      if (q.fautes && /^Nombre dérivé de la fonction racine/.test(q.title)) return []; // messages écrits par le générateur
      return uniques(fautes(q, o), q.answer); },

    familles_1A2() {
      return {
        1: [
          () => { // sécante tracée
            const [a, y, e, d] = cherche(() => [rnd(-3, 1), rnd(-2, 4), rnd(2, 4), rnd(-5, 5, [0])], ([, u, , v]) => u + v > -3 && u + v < 5), b = a + e, z = y + d, k = pick([-0.4, 0.4]), droite = (x) => y + d / e * (x - a);
            return exo({
              title: 'Pente d\'une sécante lue sur un graphique', skill: 'Lire un taux de variation sur un graphique',
              statement: `Voici la courbe d'une fonction $f$ et la droite $(AB)$.${repere({ x: [-4, 5], y: [-3, 5], pasX: 1, pasY: 1, courbes: [{ f: (x) => droite(x) + k * (x - a) * (x - b) }, { f: droite, c: C.rouge }], points: [[a, y, 'A'], [b, z, 'B']], dit: `Courbe d'une fonction f, en bleu, et droite (AB), en rouge. Les points A (${txt(a)} ; ${txt(y)}) et B (${txt(b)} ; ${txt(z)}) sont sur la courbe.` })}Quel est le taux de variation de $f$ entre $${a}$ et $${b}$ ?${ENT}`, answer: rep(d, e),
              hint1: 'Entre ces deux nombres, le taux de variation est la pente d\'une droite. Laquelle ?', hint2: `On lit $A(${a} ; ${y})$ et $B(${b} ; ${z})$. De combien avance-t-on de $A$ à $B$ ? De combien monte-t-on, ou descend-on ?`,
              solution: `On lit $A(${a} ; ${y})$ et $B(${b} ; ${z})$, donc $f(${a}) = ${y}$ et $f(${b}) = ${z}$.\n\n$$\\frac{f(${b}) - f(${a})}{${b} - ${par(a)}} = \\frac{${z} - ${par(y)}}{${e}} = ${fr(d, e)}$$\n\nLe taux de variation est $${fr(d, e)}$ : c'est la pente de la sécante $(AB)$.`,
              fautes: [{ a: rep(d, 1), m: 'C\'est l\'écart entre les ordonnées de $A$ et de $B$. Il reste à le diviser par l\'écart entre les abscisses.' }, { a: rep(-d, e), m: 'Regarde la droite de gauche à droite : monte-t-elle ou descend-elle ? Cela donne le signe de la pente.' }].concat(Math.abs(d) === e ? [] : [{ a: rep(e, d), m: 'Le quotient est à l\'envers : on divise l\'écart entre les ordonnées par l\'écart entre les abscisses.' }])
            });
          },
          () => { // la tangente recoupe la courbe ; une autre droite ne la rencontre qu'en A
            const [c, n, b] = pick([[9, 6, 1], [9, 6, 1.5], [12, 8, 1], [12, 8, 1.5], [6, 4, 1]]), s = pick([-1, 1]), a = b * pick([-1, 1]), f = (x) => s * (x * x * x - c * x) / n, y = f(a);
            const D = melange([[s * (3 * a * a - c) / n, 0], [-2.6 * s, 1], [0.3 * s, 2]]), nom = (t) => `$d_${D.findIndex((l) => l[1] === t) + 1}$`;
            return qcm({
              title: 'Reconnaître la tangente parmi trois droites', skill: 'Reconnaître une tangente sur un graphique',
              statement: `Voici la courbe d'une fonction et trois droites qui passent par le point $A$.${repere({ x: [-4, 4], y: [-4, 4], norme: true, courbes: [{ f }].concat(D.map(([m], i) => ({ f: (x) => y + m * (x - a), nom: `d${'₁₂₃'[i]}`, c: [C.rouge, C.vert, C.violet][i] }))), points: [[a, y, 'A', C.encre]], dit: `Courbe passant par ${[-3, -2, 0, 2, 3].map((x) => `(${x} ; ${dit(f(x))})`).join(', ')}. Point A (${txt(a)} ; ${dit(y)}) de la courbe. Trois droites passent par A : ${D.map(([m], i) => `d${i + 1} passe aussi par (${txt(a + 2)} ; ${dit(y + 2 * m)})`).join(', ')}.` })}Laquelle est la tangente à la courbe au point $A$ ?`,
              bon: `La droite ${nom(0)}`,
              faux: [[`La droite ${nom(1)}`, 'Cette droite ne rencontre la courbe qu\'en $A$, mais ce n\'est pas ce qui fait une tangente : tout près de $A$, elle n\'a pas la même direction que la courbe.'],
                [`La droite ${nom(2)}`, 'Tout près de $A$, cette droite s\'écarte de la courbe. La tangente a la même direction que la courbe en ce point.'],
                ['Aucune des trois', 'Une tangente peut recouper la courbe plus loin. Regarde seulement ce qui se passe tout près de $A$.']],
              hint1: 'Regarde tout près de $A$ : quelle droite se confond presque avec la courbe ?', hint2: 'Ne compte pas les points communs : une tangente peut recouper la courbe loin de $A$.',
              solution: `Tout près de $A$, la droite ${nom(0)} se confond presque avec la courbe : c'est la tangente. Elle recoupe la courbe plus loin, et c'est permis.\n\nLa droite ${nom(1)} ne rencontre la courbe qu'en $A$, mais elle la traverse avec une autre pente : elle n'est pas tangente.`
            });
          },
          () => { // signe de f'(x), et non de f(x)
            const s = pick([-1, 1]), S = pick([-1, 0, 1]), f = (x) => s * (x * x * x - 12 * x) / 8, df = (x) => s * (3 * x * x - 12) / 8, X = [-3.8, -3, -2, -1, 0, 1, 2, 3, 3.8];
            const P = S ? [(x) => df(x) * S > 0 && f(x) * S < 0, (x) => df(x) * S < 0 && f(x) * S > 0, (x) => !df(x), (x) => df(x) * S < 0 && f(x) * S < 0] : [(x) => !df(x), (x) => !x, (x) => x && df(x) > 0, (x) => x && df(x) < 0];
            const t = cherche(() => P.map((p) => pick(X.filter(p))), (l) => l.every((x, i) => l.every((z, j) => i === j || Math.abs(x - z) > 0.9))), rang = t.slice().sort((x, z) => x - z), nom = (i) => `$${'MNPQ'[rang.indexOf(t[i])]}$`;
            const mot = S ? (S > 0 ? 'positif' : 'négatif') : 'nul', va = (x) => (df(x) > 0 ? 'monte' : 'descend'), cote = S > 0 ? 'au-dessus' : 'en dessous';
            return qcm({
              title: 'Signe du nombre dérivé lu sur une courbe', skill: 'Lire le signe d\'un nombre dérivé sur un graphique',
              statement: `Voici la courbe d'une fonction $f$ et quatre de ses points.${repere({ x: [-4.2, 4.2], y: [-2.6, 2.6], pasX: 1, pasY: 1, courbes: [{ f }], points: rang.map((x, i) => [x, f(x), 'MNPQ'[i]]), dit: `Courbe d'une fonction f. De gauche à droite, elle ${s > 0 ? 'monte' : 'descend'} jusqu'au point (−2 ; ${2 * s}), ${s > 0 ? 'descend' : 'monte'} jusqu'au point (2 ; ${-2 * s}), puis ${s > 0 ? 'remonte' : 'redescend'}. Points de la courbe : ${rang.map((x, i) => `${'MNPQ'[i]} (${txt(x)} ; ${dit(f(x))})`).join(', ')}.` })}En quel point le nombre dérivé de $f$ est-il **${mot}** ?`,
              bon: nom(0),
              faux: [[nom(1), S ? `Ce point est ${cote} de l'axe des abscisses : c'est $f(x)$ qui y est ${mot}. Regarde plutôt si la courbe monte ou descend.` : 'La courbe coupe l\'axe des abscisses en ce point : c\'est $f(x)$ qui y est nul. Cherche plutôt une tangente horizontale.'],
                [nom(2), S ? 'En ce point, la tangente est horizontale : sa pente est nulle.' : 'En ce point, la courbe monte : la tangente a une pente positive.'],
                [nom(3), S ? `En ce point, la courbe ${va(t[3])} : regarde le signe de la pente de sa tangente.` : 'En ce point, la courbe descend : la tangente a une pente négative.']],
              hint1: `Le nombre dérivé est la pente de la tangente. Comment est cette droite quand sa pente est ${S ? mot.replace('if', 'ive') : 'nulle'} ?`, hint2: `La position du point par rapport à l'axe des abscisses ne compte pas : ${S ? `cherche où la courbe ${S > 0 ? 'monte' : 'descend'}` : 'cherche où la tangente est horizontale'}.`,
              solution: `${S ? `En ${nom(0)}, la courbe ${va(t[0])} : la tangente a une pente ${mot.replace('if', 'ive')}, donc le nombre dérivé est ${mot}` : `En ${nom(0)}, la tangente est horizontale : sa pente est nulle, donc le nombre dérivé est nul`}.\n\nEn ${nom(1)}, c'est $f(x)$ qui est ${mot}, et non le nombre dérivé.`
            });
          },
          () => { // phrase qui traduit f'(a) = v
            const [quoi, T, t, u, un, temps, V, A] = pick([
              ['la température d\'un café, en degrés Celsius,', 'T', 'minutes après l\'avoir servi', '°C', 'minute', 'la température', [-4, -3, -2], [5, 6, 8]],
              ['la température d\'un four, en degrés Celsius,', 'T', 'minutes après l\'avoir allumé', '°C', 'minute', 'la température', [12, 15, 18], [4, 5, 6]],
              ['le volume d\'eau d\'une baignoire, en litres,', 'V', 'minutes après le début du remplissage', 'litres', 'minute', 'le volume d\'eau', [12, 14, 16], [3, 5, 6]],
              ['le volume d\'eau d\'une piscine, en mètres cubes,', 'V', 'heures après le début de la vidange', 'm³', 'heure', 'le volume d\'eau', [-9, -8, -6], [2, 3, 4]],
              ['la hauteur d\'un plant de haricot, en centimètres,', 'h', 'jours après la germination', 'cm', 'jour', 'la hauteur', [2, 3, 4], [7, 9, 12]]
            ]), v = pick(V), a = pick(A), m = Math.abs(v), va = v > 0 ? 'augmente' : 'baisse', non = v > 0 ? 'baisse' : 'augmente', N = `$${T}'(${a})$`, dans = (x) => `Au bout de $${x}$ ${un}s, ${temps}`;
            return qcm({
              title: 'Traduire un nombre dérivé par une phrase', skill: 'Interpréter un nombre dérivé dans une situation',
              statement: `$${T}(t)$ est ${quoi} $t$ ${t}. On sait que $${T}'(${a}) = ${v}$. Quelle phrase traduit cette égalité ?`,
              bon: `${dans(a)} ${va} de $${m}$ ${u} par ${un}.`,
              faux: melange([[`${dans(a)} est de $${m}$ ${u}.`, `Cette phrase parle de $${T}(${a})$. Le nombre ${N} dit à quelle vitesse cette quantité change.`],
                [`En $${a}$ ${un}s, ${temps} a ${v > 0 ? 'augmenté' : 'baissé'} de $${m}$ ${u} en tout.`, `C'est la variation totale depuis le début. Un nombre dérivé décrit ce qui se passe à un instant précis.`],
                [`${dans(a)} ${non} de $${m}$ ${u} par ${un}.`, `Relis le signe de ${N} : que fait une quantité quand son nombre dérivé est ${v > 0 ? 'positif' : 'négatif'} ?`],
                [`${dans(m)} ${va} de $${a}$ ${u} par ${un}.`, 'Tu as échangé les deux nombres : l\'instant est entre parenthèses, la vitesse de variation est le résultat.']]),
              hint1: `Un nombre dérivé est une vitesse de variation, à un instant précis. Quelle est l'unité de ${N} ?`, hint2: `${N} s'exprime en ${u} par ${un}. Son signe dit si cette quantité augmente ou baisse.`,
              solution: `${N} est la vitesse à laquelle ${temps} change, à l'instant $t = ${a}$. Son unité est : ${u} par ${un}.\n\nCe nombre est ${v > 0 ? 'positif' : 'négatif'}. Au bout de $${a}$ ${un}s, ${temps} ${va} donc de $${m}$ ${u} par ${un}.`
            });
          },
          () => { // racine carrée et cube : définition, courbe, variations
            const J = [
              (v) => { const a = rnd(5, 80), b = a + rnd(1, 4); return [`$\\sqrt{${a}} ${v ? '<' : '>'} \\sqrt{${b}}$`, `La fonction racine carrée est croissante, et $${a} < ${b}$ : donc $\\sqrt{${a}} < \\sqrt{${b}}$.`]; },
              (v) => { const a = rnd(2, 9), b = a + rnd(1, 3); return [`$(-${b})^3 ${v ? '<' : '>'} (-${a})^3$`, `La fonction cube est croissante, et $-${b} < -${a}$ : donc $(-${b})^3 < (-${a})^3$.`]; },
              (v) => { const a = rnd(2, 5); return [`L'image de $-${a}$ par la fonction cube est $${v ? '-' : ''}${a ** 3}$.`, `$(-${a})^3 = (-${a}) \\times (-${a}) \\times (-${a}) = -${a ** 3}$.`]; },
              (v) => { const a = rnd(2, 9); return [`La courbe de la fonction racine carrée passe par le point $(${v ? a * a : a} ; ${v ? a : a * a})$.`, v ? `$\\sqrt{${a * a}} = ${a}$.` : `L'ordonnée doit être la racine carrée de l'abscisse. Or $\\sqrt{${a}}$ n'est pas égal à $${a * a}$.`]; },
              (v) => { const a = rnd(2, 20); return [`Le nombre $-${a}$ a une image par la fonction ${v ? 'cube' : 'racine carrée'}.`, v ? 'Le cube existe pour tout réel, même négatif.' : 'La racine carrée n\'existe que pour les nombres positifs ou nuls.']; }
            ];
            const V = cherche(() => [1, 2, 3, 4].map(() => Math.random() < 0.5), (l) => l.some((v) => v) && l.some((v) => !v));
            return multi({
              titre: 'Racine carrée et cube : trier des affirmations', competence: 'Connaître les fonctions racine carrée et cube',
              sujet: 'Sans calculatrice, chercher les affirmations justes sur les fonctions racine carrée et cube.',
              propositions: tire(J, 4).map((g, i) => { const [t, p] = g(V[i]); return { t, v: V[i], p }; }),
              indice: 'Imagine les deux courbes. Pour quels nombres existent-elles ? Montent-elles ou descendent-elles ?', indice2: 'Les deux fonctions sont croissantes : elles gardent l\'ordre. Un cube a le signe du nombre de départ.'
            });
          }
        ],
        2: [
          () => { // remplacer x par a + h
            const [a, b, c] = cherche(() => [rnd(-3, 5, [0]), rnd(-6, 6, [0]), rnd(-5, 5, [0])], ([u, v, w]) => (2 * u + v) * (u + v) * (u * u + v * u + w)), y = a * a + b * a + c, H = `{(${a} + h)}`, P = (m) => `$${poly([1, m, y], 'h')}$`;
            return qcm({
              title: 'Développer l\'image de a + h', skill: 'Développer f(a + h)',
              statement: `Soit $f(x) = ${poly([1, b, c])}$. Quelle est la forme développée et réduite de $f${H}$ ?`, bon: P(2 * a + b),
              faux: [[P(b), `Dans $${H}^2$, il manque le double produit : le carré d'une somme n'est pas la somme des carrés.`]].concat(melange([
                [P(a + b), `Quand on développe $${H}^2$, le produit de $${a}$ et de $h$ compte **deux** fois.`],
                [`$${poly([1, y], 'h')}$`, `Tu as ajouté $h$ à $f(${a})$. Il faut remplacer chaque $x$ par toute la parenthèse $${H}$, puis développer.`],
                [P(2 * a + 1), `Développe bien $${poly([b, 0], H)}$ : ${b === -1 ? 'le signe $-$ change aussi celui de $h$' : 'le nombre placé devant multiplie aussi $h$'}.`]])),
              hint1: `Remplace chaque $x$ de l'expression par $${H}$, avec ses parenthèses.`, hint2: `$${H}^2 = ${poly([1, 2 * a, a * a], 'h')}$. Développe l'autre produit, puis regroupe les termes.`,
              solution: `On remplace $x$ par $${H}$ :\n\n$$${poly([1, b, c], H)}$$\n\nOn développe chaque morceau : $${H}^2 = ${poly([1, 2 * a, a * a], 'h')}$ et $${poly([b, 0], H)} = ${poly([b, b * a], 'h')}$.\n\nOn regroupe : $f${H} = ${poly([1, 2 * a + b, y], 'h')}$. Contrôle : pour $h = 0$, on retrouve $f(${a}) = ${y}$.`
            });
          },
          () => { // tracer la tangente à partir de A
            const [p, q, a, y, n, P] = cherche(() => { const u = rnd(-3, 3, [0]), v = rnd(1, 3), x = pick([-2, 1, 2]), z = rnd(-2, 3, [-1, 0]), w = Math.abs(u); return [u, v, x, z, w, [[x + v, z + u], [x + w, z + v * u / w], [x + v, z - u], [v, u]]]; },
              ([u, v, x, z, w, l]) => w !== v && x * u !== z * v && new Set([[x, z], ...l].map(String)).size === 5 && l.every(([i, j]) => i !== -1 && j !== -1 && Math.abs(j) < 5)), rang = melange([0, 1, 2, 3]), nom = (i) => `$${'PQRS'[rang.indexOf(i)]}$`, bouge = p > 0 ? 'monte' : 'descend';
            const dessin = (courbes) => repere({ x: [-3, 5], y: [-4, 5], l: courbes.length ? 240 : 290, pasX: 1, pasY: 1, courbes, points: [[a, y, 'A', C.encre]].concat(rang.map((i, k) => [...P[i], 'PQRS'[k], C.bleu])), dit: courbes.length ? `Les cinq points, et la tangente tracée de A vers ${nom(0).replace(/\$/g, '')}.` : `Points A (${txt(a)} ; ${txt(y)}), ${rang.map((i, k) => `${'PQRS'[k]} (${txt(P[i][0])} ; ${txt(P[i][1])})`).join(', ')}.` });
            return qcm({
              title: 'Trouver un second point de la tangente', skill: 'Construire une tangente avec le nombre dérivé',
              statement: `La courbe d'une fonction $f$ passe par le point $A$, et $f'(${a}) = ${fr(p, q)}$.${dessin([])}On veut tracer la tangente à la courbe en $A$. Lequel des quatre autres points est aussi sur cette droite ?`, bon: nom(0),
              faux: [[nom(1), `Tu as avancé de $${n}$. Écris la pente sous forme de fraction : c'est le **dénominateur** qui dit de combien on avance.`],
                [nom(2), `Regarde le signe de $f'(${a})$ : la tangente monte-t-elle ou descend-elle, de gauche à droite ?`],
                [nom(3), 'Tu as compté les carreaux à partir de l\'origine du repère. On part du point $A$.']],
              hint1: 'Le nombre dérivé est la pente de la tangente. Comment trouve-t-on un point d\'une droite, quand on connaît un de ses points et sa pente ?', hint2: `La pente est $${fr(p, q)}$. Pars de $A$ et avance de $${q}$ : de combien faut-il alors monter, ou descendre ?`,
              solution: `La pente de la tangente est $f'(${a}) = ${fr(p, q)}$ : quand on avance de $${q}$, on ${bouge} de $${n}$.\n\nDepuis $A(${a} ; ${y})$, on arrive au point $(${P[0].join(' ; ')})$ : c'est ${nom(0)}.${dessin([{ f: (x) => y + p / q * (x - a), c: C.rouge }])}La tangente en $A$ passe par ${nom(0)}.`
            });
          },
          () => { // carré, inverse ou racine carrée, sans calculatrice
            const t = rnd(0, 2), e = pick([-1, 1]), r = pick([1, 2, 3, 4, 5, 10]), [a, h] = t === 0 ? [rnd(3, 10), 0.01 * rnd(1, 3) * e] : t === 1 ? pick([[1, 0.02 * e], [2, 0.04 * e], [4, 0.08 * e], [5, 0.1 * e], [10, 0.1 * e]]) : [r * r, 0.02 * r * e];
            const f = [(x) => x * x, (x) => 1 / x, Math.sqrt][t], d = [2 * a, -1 / (a * a), 1 / (2 * r)][t], D = [String(2 * a), fr(-1, a * a), fr(1, 2 * r)][t], y = f(a), Y = t === 1 ? fr(1, a) : String(y), arr = (x, n = 1e6) => Math.round(x * n) / n, z = arr(a + h, 100), dh = arr(d * h), v = arr(y + dh), k = prenom();
            const nom = ['carré', 'inverse', 'racine carrée'][t], R = (x) => rep(arr(x));
            return exo({
              title: 'Valeur approchée grâce à la tangente', skill: 'Calculer une valeur approchée avec la tangente',
              statement: `${k.nom} n'a pas de calculatrice. Pour estimer $${[`${nb(z)}^2`, `\\dfrac{1}{${nb(z)}}`, `\\sqrt{${nb(z)}}`][t]}$, ${k.il} remplace la courbe de la fonction ${nom} par sa tangente au point d'abscisse $${a}$. Quelle valeur trouve-t-${k.il} ?\n\n*Écrire un nombre décimal.*`, answer: R(v),
              hint1: `Près de $${a}$, la courbe et sa tangente sont presque confondues. Quels sont l'image et le nombre dérivé de la fonction en $${a}$ ?`, hint2: `En $${a}$, l'image est $${Y}$ et le nombre dérivé est $${D}$. De $${a}$ à $${nb(z)}$, de combien se déplace-t-on ?`,
              solution: `On note $f$ la fonction ${nom} : $f(${a}) = ${Y}$. De plus, $f'(x) = ${['2x', '-\\dfrac{1}{x^2}', '\\dfrac{1}{2\\sqrt{x}}'][t]}$, donc $f'(${a}) = ${D}$.\n\nDe $${a}$ à $${nb(z)}$, on se déplace de $h = ${nb(arr(h, 100))}$. Le long de la tangente, l'ordonnée devient :\n\n$$${Y} + ${par(D)} \\times ${par(arr(h, 100))} = ${nb(v)}$$\n\n${k.nom} trouve $${nb(v)}$. La calculatrice donne $${nb(arr(f(z)))}$${t ? ' environ' : ''} : l'écart est très petit.`,
              fautes: uniques([{ a: R(dh), m: `C'est la variation le long de la tangente. Il reste à l'ajouter à l'image de $${a}$.` },
                { a: R(y + [a * h, -dh, h / r][t]), m: ['Vérifie le nombre dérivé : celui de $x^2$ est $2x$, et non $x$.', 'Vérifie le signe : la fonction inverse est décroissante, donc son nombre dérivé est négatif.', 'Vérifie le nombre dérivé de la racine carrée : son dénominateur est $2\\sqrt{x}$, et non $\\sqrt{x}$.'][t] },
                { a: R(y + h), m: 'Tu as ajouté le déplacement lui-même. Le long de la tangente, l\'ordonnée varie de ce déplacement multiplié par la **pente**.' }].concat(t ? [] : [{ a: R(z * z), m: 'C\'est la valeur exacte du carré. On demande celle que donne la tangente : elle est un peu différente.' }, { a: R(y + d), m: 'Tu as ajouté le nombre dérivé en entier : ce serait pour un déplacement de $1$. Ici, il est bien plus petit.' }]))
            });
          }
        ],
        3: [
          () => { // tangente à la courbe du cube ou de la racine, parallèle à une droite
            const cube = Math.random() < 0.5, [a, p] = cherche(() => [cube ? rnd(-5, 5, [0]) : rnd(2, 10), rnd(-9, 9, [0])], ([u, v]) => v !== (cube ? -2 * u ** 3 : u / 2) && v !== (cube ? 2 * u ** 3 : 0));
            const x = cube ? a : a * a, y = cube ? a ** 3 : a, m = cube ? String(3 * a * a) : fr(1, 2 * a), cote = a > 0 ? 'positive' : 'négative';
            const pt = (u, v) => `(${u};${v})`;
            return exo({
              title: 'Point de pente donnée : racine carrée ou cube', skill: 'Trouver un point où la tangente a une pente donnée',
              statement: `Soit $\\mathcal{C}$ la courbe de la fonction ${cube ? 'cube' : 'racine carrée'}. En quel point ${cube ? `d'abscisse **${cote}** `  : ''}la tangente à $\\mathcal{C}$ est-elle parallèle à la droite d'équation $y = ${m}x ${plus(p)}$ ?\n\n*Écrire les deux coordonnées du point, par exemple (7 ; -6).*`, answer: pt(x, y),
              hint1: 'Que peut-on dire des pentes de deux droites parallèles ?', hint2: cube ? 'Le nombre dérivé du cube en $x$ est $3x^2$. Il doit être égal à la pente de la droite. Combien de solutions trouves-tu, et laquelle garder ?' : 'Le nombre dérivé de la racine carrée en $x$ est $\\dfrac{1}{2\\sqrt{x}}$. Il doit être égal à la pente de la droite.',
              solution: `Deux droites parallèles ont la même pente. On cherche donc $x$ tel que $f'(x) = ${m}$.\n\n${cube
                ? `$$3x^2 = ${m} \\quad \\text{donc} \\quad x^2 = ${a * a}$$\n\nLes solutions sont $${-Math.abs(a)}$ et $${Math.abs(a)}$. L'abscisse est ${cote} : $x = ${a}$. L'ordonnée est $${par(a)}^3 = ${y}$.`
                : `$$\\frac{1}{2\\sqrt{x}} = \\frac{1}{${2 * a}}$$\n\nDonc $2\\sqrt{x} = ${2 * a}$, puis $\\sqrt{x} = ${a}$. L'abscisse est $x = ${a}^2 = ${x}$, et l'ordonnée est $\\sqrt{${x}} = ${a}$.`}\n\nLe point est $(${x} ; ${y})$.`,
              fautes: uniques(cube
                ? [{ a: pt(-a, -y), m: `La pente convient aussi en ce point. Relis la condition sur l'abscisse.` }, { a: pt(a, 3 * a * a), m: 'L\'abscisse est juste. Le second nombre est la pente de la tangente : pour l\'ordonnée, calcule le cube de l\'abscisse.' },
                  { a: pt(a, -y), m: 'L\'abscisse est juste. Vérifie le signe de l\'ordonnée : un cube a le signe du nombre de départ.' }, { a: pt(a, a * a), m: 'L\'abscisse est juste. Pour l\'ordonnée, tu as calculé son carré, et non son cube.' },
                  { a: pt(a * a, a ** 6), m: 'Tu as trouvé la valeur de $x^2$. Il reste à trouver $x$.' }]
                : [{ a: pt(a, x), m: 'Tu as trouvé la valeur de $\\sqrt{x}$. Laquelle des deux coordonnées est-ce ?' }, { a: pt(4 * x, 2 * a), m: 'Il manque le facteur $2$ : le nombre dérivé est $\\dfrac{1}{2\\sqrt{x}}$, et non $\\dfrac{1}{\\sqrt{x}}$.' },
                  { a: [pt(x, `1/${2 * a}`)], m: 'L\'abscisse est juste. Le second nombre est la pente de la tangente : pour l\'ordonnée, calcule la racine carrée de l\'abscisse.' }, { a: pt(x, x * x), m: 'L\'abscisse est juste. Pour l\'ordonnée, on prend sa racine carrée, et non son carré.' }], pt(x, y))
            });
          },
          () => { // f(x) - T(x) = s(x - a)²(x + 2a)
            const a = pick([-2, -1, 1, 2]), s = pick([-1, 1]), m = rnd(-3, 3, [0]), p = rnd(-4, 4, [0]), b = m - 3 * s * a * a, c = p + 2 * s * a ** 3, r = -2 * a, f = (x) => s * x ** 3 + b * x + c, t = (x) => m * x + p;
            const haut = (a > 0) === (s < 0), cote = haut ? 'au-dessus' : 'en dessous', [cmp, I, autre] = a > 0 ? ['<', `]-∞;${r}[`, `]${r};+∞[`] : ['>', `]${r};+∞[`, `]-∞;${r}[`], g = Math.min(a, r) - 0.7, d = Math.max(a, r) + 0.7, Y = [g, -a, a, r, d].flatMap((x) => [f(x), t(x)]);
            return exo({
              title: 'Position de la courbe et de sa tangente', skill: 'Comparer une courbe et sa tangente',
              statement: `Soit $f(x) = ${poly([s, 0, b, c])}$, de courbe $\\mathcal{C}$. La tangente $T$ à $\\mathcal{C}$ au point d'abscisse $${a}$ a pour équation $y = ${poly([m, p])}$. On admet que, pour tout réel $x$ :\n\n$$f(x) - (${poly([m, p])}) = ${s < 0 ? '-' : ''}(${poly([1, -a])})^2(${poly([1, -r])})$$\n\nSur quel intervalle la courbe $\\mathcal{C}$ est-elle strictement **${cote}** de $T$ ?`, answer: I, answerType: 'intervalle',
              hint1: 'Compare $f(x)$ et l\'ordonnée du point de $T$ : quel est le signe de leur différence ? Rappelle-toi qu\'un carré n\'est jamais négatif.', hint2: `La courbe est ${cote} de $T$ quand la différence est ${haut ? 'positive' : 'négative'}. Le carré ne change pas son signe : étudie $${poly([1, -r])}$${s < 0 ? ', sans oublier le signe $-$ placé devant' : ''}.`,
              solution: `La courbe est strictement ${cote} de $T$ quand la différence est strictement ${haut ? 'positive' : 'négative'}.\n\nLe carré $(${poly([1, -a])})^2$ est positif, et nul seulement en $${a}$. La différence a donc le ${s > 0 ? 'signe' : 'signe contraire'} de $${poly([1, -r])}$.\n\nOn résout $${poly([1, -r])} ${cmp} 0$ : on trouve $x ${cmp} ${r}$.${repere({ x: [g, d], l: 200, y: [Math.floor(Math.min(...Y)) - 1, Math.ceil(Math.max(...Y)) + 1], pasX: 99, pasY: 99, courbes: [{ f }, { f: t, c: C.rouge }], points: [[a, f(a)], [r, f(r)]], plus: ({ X, Y: h }) => L(X(r), h(0), X(a > 0 ? g : d), h(0), { c: C.vert, w: 5 }) + [[f, 'C', C.bleu, -1], [t, 'T', C.rouge, 1]].map(([k, n, c, e]) => { const y = h(k(-a)), bas = e * s * a > 0; return T(X(-a), y + (Math.abs(y + (bas ? 14 : -14) - h(0)) > 13 === bas ? 18 : -9), n, { c, g: 700, h: 1 }); }).join('') + [a, r].map((x) => L(X(x), h(0), X(x), h(f(x)), { d: '4 4' }) + T(X(x) + (x === a ? 0 : f(x) < 0 ? -9 * s : 9 * s), h(0) + (f(x) < 0 ? -9 : 18), txt(x), { h: 1 })).join(''), dit: `Courbe C et sa tangente T au point d'abscisse ${txt(a)}. Elles se recoupent au point d'abscisse ${txt(r)}. À ${a > 0 ? 'gauche' : 'droite'} de ce point, la courbe est ${cote} de T.` })}La courbe est strictement ${cote} de $T$ sur $\\left]${a > 0 ? `-\\infty ; ${r}` : `${r} ; +\\infty`}\\right[$ (en vert sur l'axe).`,
              fautes: [{ a: autre, m: `Essaie avec une valeur de cet intervalle, autre que $${a}$ : la différence est-elle bien ${haut ? 'positive' : 'négative'} ?` },
                { a: a > 0 ? `]-∞;${r}]` : `[${r};+∞[`, m: `En $${r}$, la différence est nulle : la courbe et la droite se coupent. Le mot « strictement » compte.` },
                { a: a > 0 ? `]-∞;${a}[` : `]${a};+∞[`, m: `En $${a}$, c'est le carré qui s'annule, et il ne change pas de signe. La borne vient de l'autre facteur.` },
                { a: a > 0 ? `]-∞;${-r}[` : `]${-r};+∞[`, m: `Vérifie la borne : pour quelle valeur de $x$ le facteur $${poly([1, -r])}$ est-il nul ?` }]
            });
          },
          () => { // ce qu'une tangente dit de la fonction
            const [m, a, p] = cherche(() => [rnd(-4, 5, [0]), rnd(-3, 4, [0]), rnd(-6, 6, [0])], ([u, v, w]) => u * v + w && u * v + w !== u && w !== u), y = m * a + p, n = rnd(1, 3);
            const V = [[`$f'(${a}) = ${m}$`, 'Le nombre dérivé est la pente de la tangente : c\'est le nombre qui multiplie $x$ dans son équation.'],
              [`$f(${a}) = ${y}$`, `Le point de contact est à la fois sur la courbe et sur la tangente. Pour $x = ${a}$, l'équation donne bien $${y}$.`],
              [`Quand $h$ se rapproche de $0$, le taux de variation de $f$ entre $${a}$ et $${a} + h$ se rapproche de $${m}$.`, `C'est la définition du nombre dérivé $f'(${a})$, qui est égal à la pente de la tangente.`]];
            const F = [[`$f(0) = ${p}$`, `$${p}$ est l'ordonnée du point de la **tangente** d'abscisse $0$. La courbe peut passer ailleurs.`],
              ['La courbe et la tangente n\'ont qu\'un point commun.', 'Une tangente peut recouper la courbe plus loin.'],
              [`$f(${a}) = ${m}$`, `$${m}$ est la pente de la tangente, donc $f'(${a})$. L'image se calcule en remplaçant $x$ par $${a}$ dans l'équation.`],
              [`Pour tout réel $x$, $f'(x) = ${m}$.`, `On connaît la pente de la tangente en un seul point. Ailleurs, elle peut être différente.`]];
            return multi({
              titre: 'Ce qu\'une tangente dit de la fonction', competence: 'Exploiter l\'équation d\'une tangente',
              sujet: `La droite d'équation $y = ${poly([m, p])}$ est la tangente à la courbe d'une fonction $f$ au point d'abscisse $${a}$. On ne sait rien d'autre de $f$ : une proposition est juste si elle est **certaine**.`,
              propositions: tire(V, n).map(([t, q]) => ({ t, v: true, p: q })).concat(tire(F, 5 - n).map(([t, q]) => ({ t, v: false, p: q }))),
              indice: 'Une tangente renseigne sur la fonction en un point, et tout près de ce point. Et plus loin ?', indice2: `Le point de la tangente d'abscisse $${a}$ est aussi sur la courbe : calcule son ordonnée. Ensuite, cherche la pente dans l'équation.`
            });
          },
          () => { // la boucle divise h, le programme affiche des pentes de sécantes
            const [a, b, n, d] = cherche(() => [rnd(-3, 5, [0]), rnd(-6, 6, [0]), rnd(3, 4), pick([10, 10, 2])], ([u, v]) => Math.abs(2 * u + v) > 1), D = 2 * a + b, H = [0, 1, 2, 3].slice(0, n).map((k) => 1 / d ** k), h = H[n - 1], R = (x) => rep(Math.round(x * 1e6) / 1e6);
            return exo({
              title: 'Programme des pentes de sécantes', skill: 'Lire un programme qui approche un nombre dérivé',
              statement: `Voici un programme.${programme(['def f(x):', `    return x ** 2 ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : `${Math.abs(b)} * `}x`, '', 'h = 1', `for k in range(${n}):`, `    print((f(${a} + h) - f(${a})) / h)`, `    h = h / ${d}`], 'python')}Quel est le **dernier** nombre affiché, aux erreurs d'arrondi près ?`, answer: R(D + h),
              hint1: 'Que représente le quotient affiché ? Simplifie-le pour un nombre $h$ quelconque, avant de suivre la boucle.', hint2: `Le quotient est égal à $${poly([1, D], 'h')}$. Au premier passage dans la boucle, $h$ vaut $1$. Et au dernier ?`,
              solution: `Le programme affiche le taux de variation de $f$ entre $${a}$ et $${a} + h$. En développant, on trouve $f(${a} + h) - f(${a}) = ${poly([1, D, 0], 'h')}$. Le quotient est donc égal à $${poly([1, D], 'h')}$.\n\nÀ chaque passage, $h$ prend une nouvelle valeur : ${H.map((x) => `$${nb(x)}$`).join(', puis ')}.\n\nLe dernier nombre affiché est $${nb(h)} ${plus(D)} = ${nb(Math.round((D + h) * 1e6) / 1e6)}$. Ces pentes de sécantes se rapprochent de $f'(${a}) = ${D}$, la pente de la tangente.`,
              fautes: [{ a: R(D), m: 'C\'est le nombre dont ces pentes se rapprochent. Le programme s\'arrête avant : que vaut $h$ au dernier passage ?' },
                { a: R(D + h / d), m: `Compte les passages : au premier, $h$ vaut $1$. La division par $${d}$ vient **après** l'affichage.` },
                { a: R(D + 1), m: 'C\'est le premier nombre affiché, pour $h = 1$. On demande le dernier.' },
                { a: R(h), m: 'C\'est la dernière valeur de $h$. Le programme affiche le quotient, et non $h$.' }]
            });
          },
          () => { // point anguleux
            const [k, m] = cherche(() => [rnd(-5, 5, [0]), rnd(-6, 6, [0])], ([u, v]) => Math.abs(u) !== Math.abs(v) && v - u !== -2); // -2 est dans l'indice
            return exo({
              title: 'Taux de variation à gauche de zéro', skill: 'Étudier un point anguleux',
              statement: `Soit $f(x) = ${poly([k, 0], '|x|')} ${plus(poly([m, 0]))}$, et $h$ un nombre **strictement négatif**. Quel est le taux de variation de $f$ entre $0$ et $h$ ?\n\n*Écrire un nombre.*`, answer: rep(m - k),
              hint1: 'Que vaut $|h|$ quand $h$ est négatif ? Essaie avec $h = -2$, puis exprime $|h|$ en fonction de $h$.', hint2: `Comme $h$ est négatif, $|h| = -h$. Donc $f(h) = ${poly([k, 0], '(-h)')} ${plus(poly([m, 0], 'h'))}$. Réduis cette expression, puis divise par $h$.`,
              solution: `Comme $h$ est négatif, $|h| = -h$. Donc $f(h) = ${poly([k, 0], '(-h)')} ${plus(poly([m, 0], 'h'))} = ${poly([m - k, 0], 'h')}$. De plus, $f(0) = 0$.\n\n$$\\frac{f(h) - f(0)}{h} = \\frac{${poly([m - k, 0], 'h')}}{h} = ${m - k}$$\n\nLe taux de variation est $${m - k}$ pour tout $h$ négatif. Pour $h$ positif, on trouve $${m + k}$. Les deux pentes sont différentes : $f$ n'est pas dérivable en $0$, et sa courbe y forme un angle.`,
              fautes: [{ a: rep(m + k), m: 'C\'est le taux quand $h$ est positif. Ici, $h$ est négatif : $|h|$ n\'est donc pas égal à $h$.' },
                { a: rep(k - m), m: 'Vérifie les signes à la fin : on divise par $h$, et non par $-h$.' },
                { a: rep(-m - k), m: 'Seule la valeur absolue demande un changement de signe. L\'autre terme s\'obtient en remplaçant simplement $x$ par $h$.' }]
            });
          }
        ],
        4: [
          () => { // deux tangentes passent par S : une seule l'a devant la voiture
            const [n, u, v] = cherche(() => [pick([1, 2, 3, 3, 4, 4]), rnd(-4, 2, [0]), rnd(-2, 9, [0])], ([k, i, j]) => i < j && i + j && (i + j) % 2 === 0 && i * j % k === 0 && Math.abs(i * j) <= 4 * k && i * i <= 4 * k), X = (u + v) / 2, Y = u * v / n, f = (x) => x * x / n, g = Math.min(u - 1, -3);
            const E = `y = ${poly([fr(1, n), 0, 0])}`, F = `y = ${poly([fr(2, n), 0], 'ax')} - ${poly([fr(1, n), 0, 0], 'a')}`;
            const dessin = (l, M, dit) => repere({ x: [g, Math.max(X + 1, g + 7)], y: [Math.min(Y, 0) - 1, Math.max(f(u), Y, 2) + 1], norme: true, pasX: 1, pasY: 1, l, courbes: [{ f }].concat(M ? { f: (x) => (2 * x - u) * u / n, de: u, a: X, c: C.orange } : []), points: [[X, Y, 'S', C.encre]].concat(M ? [[u, f(u), 'M']] : []), dit });
            return exo({
              title: 'Panneau éclairé par des phares', skill: 'Chercher une tangente qui passe par un point donné',
              statement: `Vue du dessus, une route suit la courbe d'équation $${E}$. La nuit, une voiture la parcourt de gauche à droite. Ses phares éclairent droit devant elle. Un panneau est placé au point $S(${X} ; ${Y})$.${dessin(290, 0, `Route en forme de parabole et panneau S (${txt(X)} ; ${txt(Y)}), en dessous de la courbe.`)}Quelle est l'abscisse de la voiture au moment où ses phares éclairent le panneau ?`, answer: rep(u),
              hint1: 'À chaque instant, la lumière suit la tangente à la route. Écris l\'équation de la tangente au point d\'abscisse $a$, sans choisir $a$.', hint2: `La tangente au point d'abscisse $a$ a pour équation $${F}$. Quelle équation obtient-on si elle passe par $S$ ?`,
              solution: `La route a pour équation $${E}$. On note $a$ l'abscisse de la voiture : ses phares éclairent le long de la tangente en ce point, d'équation $${F}$.\n\nCette droite passe par $S(${X} ; ${Y})$ quand $${Y} = ${poly([fr(2 * X, n), 0], 'a')} - ${poly([fr(1, n), 0, 0], 'a')}$, c'est-à-dire quand $${poly([1, -u - v, u * v], 'a')} = 0$. Les solutions sont $${u}$ et $${v}$.\n\nEn $${v}$, la voiture a déjà dépassé le panneau : il est derrière elle. En $${u}$, il est devant.${dessin(240, 1, 'La route, la voiture au point M et la lumière des phares, de M jusqu\'au panneau S.')}Les phares éclairent le panneau quand l'abscisse de la voiture est $${u}$.`,
              fautes: [{ a: rep(v), m: 'En ce point, la tangente passe bien par $S$. Mais la voiture va de gauche à droite : le panneau est-il devant elle ?' },
                { a: [`${u};${v}`, `${v};${u}`], m: 'Deux tangentes passent bien par $S$. Mais la voiture va de gauche à droite : dans un des deux cas, le panneau est derrière elle.' },
                { a: rep(X), m: 'C\'est l\'abscisse du panneau. Cherche plutôt le point de la route où la tangente passe par $S$.' }]
            });
          },
          () => { // vitesse instantanée = vitesse moyenne : au milieu de l'intervalle de temps
            const [qui, A, B, s, e, u] = pick([['Une cycliste s\'élance dans une descente', 0.5, 3, 4, 6, 1], ['Une luge descend une piste', 1, 2, 3, 4, 1], ['Un train quitte une gare', 0.2, 0, 3, 4, 5], ['Un avion accélère sur une piste', 1.5, 6, 5, 8, 2]]), t = rnd(1, s) * u, z = t + rnd(2, e) * u, f = (x) => Math.round((A * x * x + B * x) * 100) / 100, V = Math.round((f(z) - f(t)) / (z - t) * 100) / 100, r = (t + z) / 2;
            return exo({
              title: 'Vitesse instantanée égale à la vitesse moyenne', skill: 'Relier taux de variation et nombre dérivé',
              statement: `${qui}. Au bout de $t$ secondes, la distance parcourue, en mètres, est $d(t) = ${poly([A, B, 0], 't')}$. On calcule la vitesse moyenne entre les instants $${t}$ s et $${z}$ s. À quel instant, en secondes, la vitesse instantanée a-t-elle cette valeur ?`, answer: rep(r),
              hint1: 'La vitesse moyenne est un taux de variation. La vitesse instantanée est un nombre dérivé. Calcule la première, puis écris la seconde en fonction de $t$.', hint2: `La vitesse moyenne est $\\dfrac{d(${z}) - d(${t})}{${z} - ${t}} = ${nb(V)}$ m/s. Pour quelle valeur de $t$ a-t-on $d'(t) = ${nb(V)}$ ?`,
              solution: `**Vitesse moyenne.** On calcule $d(${z}) = ${nb(f(z))}$ et $d(${t}) = ${nb(f(t))}$, puis le taux de variation :\n\n$$\\frac{${nb(f(z))} - ${nb(f(t))}}{${z} - ${t}} = ${nb(V)}$$\n\n**Vitesse instantanée.** À l'instant $t$, elle est égale à $d'(t) = ${poly([2 * A, B], 't')}$. On résout $${poly([2 * A, B], 't')} = ${nb(V)}$ : on trouve $t = ${nb(r)}$.\n\nLes deux vitesses sont égales à l'instant $${nb(r)}$ s. C'est le milieu entre $${t}$ et $${z}$ : pour un polynôme du second degré, c'est toujours le cas.`,
              fautes: uniques([{ a: rep(V), m: 'C\'est la vitesse moyenne, en mètres par seconde. On cherche l\'**instant** où la vitesse instantanée prend cette valeur.' },
                { a: rep(z / 2), m: 'C\'est ce qu\'on obtient avec la vitesse moyenne depuis le départ. Ici, compte seulement la distance parcourue entre les deux instants.' },
                { a: rep(t + z), m: 'Vérifie $d\'(t)$ : le nombre dérivé de $t^2$ est $2t$, et non $t$.' }].filter((x) => x.a !== rep(r)))
            });
          },
          () => { // le raccord se fait par la tangente
            const [k, a] = pick([[0.1, 2], [0.1, 3], [0.1, 4], [0.1, 5], [0.2, 1], [0.2, 2], [0.05, 4], [0.05, 6]]), n = rnd(1, 3), arr = (x) => Math.round(x * 1e4) / 1e4, y = arr(k * a * a), m = arr(2 * k * a), H = arr(y + m * n), w = a + H / m;
            return exo({
              title: 'Tremplin raccordé sans angle', skill: 'Prolonger une courbe par sa tangente',
              statement: `Vu de profil, un tremplin de BMX suit d'abord la courbe d'équation $y = ${poly([k, 0, 0])}$, de $x = 0$ à $x = ${a}$. Il continue en ligne droite, **sans angle**, jusqu'à la hauteur de $${nb(H)}$ m. Les longueurs sont en mètres.${repere({ x: [0, a + n + 0.6], y: [0, H + 0.3 * m], norme: true, pasX: 99, pasY: 99, courbes: [{ f: (x) => k * x * x, a }, { f: (x) => y + m * (x - a), c: C.rouge, de: a, a: a + n }], points: [[a, y, '', C.encre]], plus: ({ X, Y }) => L(X(a + n), Y(H), X(a + n), Y(0), { d: '5 4' }) + T(X(a + n) + 6, Y(H / 2) + 4, `${txt(H)} m`, { a: 'start', h: 1 }) + T(X((a + n) / 2), Y(0) + 18, 'longueur au sol : ?', { h: 1 }), dit: `Profil du tremplin : une partie courbe, en bleu, jusqu'à l'abscisse ${a}, puis une partie droite, en rouge, jusqu'à la hauteur ${txt(H)} m.` })}Quelle est la longueur au sol du tremplin, en mètres ?`, answer: rep(a + n),
              hint1: 'Sans angle : la partie droite suit la tangente à la courbe au point de raccord. Quelle est la pente de cette tangente ?', hint2: `Au raccord, la hauteur est $${nb(y)}$ m et la pente $${nb(m)}$. Quelle hauteur reste-t-il à gagner ? De combien faut-il avancer pour cela ?`,
              solution: `**Au raccord.** Pour $f(x) = ${poly([k, 0, 0])}$, on a $f(${a}) = ${nb(y)}$ : le tremplin est à $${nb(y)}$ m de haut. De plus, $f'(x) = ${poly([arr(2 * k), 0])}$, donc la pente de la tangente est $f'(${a}) = ${nb(m)}$.\n\n**Sur la partie droite.** Il reste $${nb(H)} - ${nb(y)} = ${nb(arr(m * n))}$ m à gagner. On gagne $${nb(m)}$ m par mètre au sol, donc il faut avancer de $\\dfrac{${nb(arr(m * n))}}{${nb(m)}} = ${n} \\text{ m}$.\n\nLa longueur au sol est $${a} + ${n} = ${a + n} \\text{ m}$.`,
              fautes: uniques([{ a: rep(n), m: 'C\'est la longueur au sol de la partie droite seulement. Ajoute celle de la partie courbe.' },
                { a: rep(a + 2 * n), m: 2 * n === a ? 'Vérifie deux choses au raccord : le nombre dérivé de $x^2$ est $2x$, et le tremplin n\'est plus au niveau du sol.' : 'Vérifie la pente au raccord : le nombre dérivé de $x^2$ est $2x$, et non $x$.' }].concat(Math.abs(w * 10 - Math.round(w * 10)) < 1e-9 ? [{ a: rep(Math.round(w * 10) / 10), m: 'La partie droite ne part pas du sol : au raccord, le tremplin a déjà une certaine hauteur.' }] : []))
            });
          },
          () => { // triangle formé par les axes et une tangente à l'hyperbole
            const [k, a] = cherche(() => [rnd(2, 12), rnd(1, 4)], ([i, j]) => i % j === 0 && i / j <= 6), y = k / a, m = fr(-k, a * a);
            return exo({
              title: 'Triangle découpé par une tangente', skill: 'Utiliser l\'équation d\'une tangente en géométrie',
              statement: `Soit $f(x) = \\dfrac{${k}}{x}$ pour $x > 0$. La tangente à sa courbe au point $A$ d'abscisse $${a}$ coupe l'axe des abscisses en $B$ et l'axe des ordonnées en $C$. On note $O$ l'origine du repère.${repere({ x: [0, 2.6 * a], y: [0, 2.5 * y], pasX: 99, pasY: 99, courbes: [{ f: (x) => k / x, de: 0.3 * a }, { f: (x) => 2 * y - y / a * x, c: C.rouge }], points: [[a, y, 'A', C.encre], [2 * a, 0, 'B'], [0, 2 * y, 'C']], plus: ({ X, Y }) => polygone([[X(0), Y(0)], [X(2 * a), Y(0)], [X(0), Y(2 * y)]], { fond: C.rouge, f: 0.15, w: 0 }), dit: 'Schéma sans graduation : la courbe de f, sa tangente au point A, qui coupe l\'axe des abscisses en B et l\'axe des ordonnées en C. Le triangle OBC est coloré.' }).replace('>0</text>', '>O</text>')}Quelle est l'aire du triangle $OBC$, en unités d'aire ?`, answer: rep(2 * k), acceptedAnswers: ['unités d\'aire', 'unités d’aire', 'u.a.', 'ua'].map((w) => `${2 * k} ${w}`),
              hint1: 'Pour calculer cette aire, il faut connaître $B$ et $C$. Quelle est l\'équation de la tangente ?', hint2: `La tangente a pour équation $y = ${poly([m, 2 * y])}$. En quels points coupe-t-elle les deux axes ?`,
              solution: `On a $f(${a}) = ${y}$ et $f'(x) = -\\dfrac{${k}}{x^2}$, donc $f'(${a}) = ${m}$. La tangente a pour équation $y = ${poly([m, 0], `(${poly([1, -a])})`)} + ${y}$, soit $y = ${poly([m, 2 * y])}$.\n\nPour $x = 0$, on obtient $y = ${2 * y}$ : c'est $C(0 ; ${2 * y})$. Pour $y = 0$, on obtient $x = ${2 * a}$ : c'est $B(${2 * a} ; 0)$.\n\nLe triangle $OBC$ est rectangle en $O$. Son aire est $\\dfrac{${2 * a} \\times ${2 * y}}{2} = ${2 * k}$ unités d'aire.\n\nChoisis un autre point $A$ sur la courbe : tu trouveras encore la même aire.`,
              fautes: uniques([{ a: rep(4 * k), m: 'Tu as calculé $OB \\times OC$ : c\'est l\'aire d\'un rectangle. Que faut-il faire pour un triangle rectangle ?' },
                { a: rep(k), m: 'C\'est le produit des coordonnées de $A$. Pour l\'aire, utilise les points $B$ et $C$, sur les axes.' },
                { a: rep(k, 2), m: 'Tu as sans doute pris la droite $y = f\'(a)\\,x + f(a)$. Elle ne passe pas par $A$ : le facteur est $(x - a)$.' }])
            });
          },
          () => { // de la tangente à la fonction
            const [a, b, c] = cherche(() => [rnd(-3, 4, [0]), rnd(-6, 6, [0]), rnd(-6, 6, [0])], ([i, j, l]) => 2 * i + j && j !== l && l !== i * i && 2 * i + j !== l && (j !== 3 || l !== -1)), m = 2 * a + b, p = c - a * a, y = m * a + p; // (3 ; -1) est l'exemple de saisie
            return exo({
              title: 'Retrouver une fonction d\'après sa tangente', skill: 'Remonter de la tangente à la fonction',
              statement: `On cherche deux nombres $b$ et $c$. La courbe de la fonction $f(x) = x^2 + bx + c$ a pour tangente, au point d'abscisse $${a}$, la droite d'équation $y = ${poly([m, p])}$. Déterminer $b$ et $c$.\n\n*Écrire le couple (b ; c), par exemple (3 ; -1).*`, answer: `(${b};${c})`,
              hint1: `La tangente donne deux renseignements : sa pente, et un point de la courbe. Traduis chacun par une égalité.`, hint2: `La pente donne $f'(${a}) = ${m}$, avec $f'(x) = 2x + b$. Le point de contact donne $f(${a}) = ${y}$.`,
              solution: `**La pente.** La tangente a pour pente $${m}$, donc $f'(${a}) = ${m}$. Or $f'(x) = 2x + b$, donc $${2 * a} + b = ${m}$ et $b = ${b}$.\n\n**Le point de contact.** Pour $x = ${a}$, l'équation de la tangente donne $y = ${y}$, donc $f(${a}) = ${y}$. Or $f(${a}) = ${par(a)}^2 ${plus(b)} \\times ${par(a)} + c = ${a * a + a * b} + c$, donc $c = ${c}$.\n\nOn trouve $b = ${b}$ et $c = ${c}$ : $f(x) = ${poly([1, b, c])}$.`,
              fautes: uniques([{ a: `(${c};${b})`, m: 'Tu as échangé les deux nombres. Dans le couple, $b$ s\'écrit en premier : c\'est lui qui multiplie $x$.' },
                { a: `(${m};${p})`, m: 'Ce sont la pente et l\'ordonnée à l\'origine de la tangente. La courbe n\'a pas la même équation que sa tangente.' },
                { a: `(${m};${p - a * a})`, m: `La pente de la tangente est $f'(${a})$. Or $f'(x) = 2x + b$ : elle n'est donc pas égale à $b$.` },
                { a: `(${b};${p})`, m: `$b$ est juste. Mais $${p}$ est l'ordonnée à l'origine de la **tangente** : pour $c$, sers-toi du point de contact.` }])
            });
          }
        ]
      };
    }
  });
})();
