/**
 * 1S2 (1re spécialité, Variables aléatoires) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/1S2.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, rep, par, fr, frac, plus, pl, IRR, exo, qcm, multi, tableau, programme } = G.atelier;
  const { C, fig, rect, T, L } = G.atelierFigures;
  const { arbre } = G.atelierTableaux;
  const ar = (x) => Math.round(x * 1e6) / 1e6, dec = (x) => nb(ar(x)), dr = (x) => rep(ar(x)), t2 = (x) => String(ar(x)).replace('.', ',').replace('-', '−');
  const tous = (l) => new Set(l.map(ar)).size === l.length;
  const som = (l, f = (x) => x) => ar(l.reduce((s, x, i) => s + f(x, i), 0));
  const DECIMAL = '\n\n*Écrire un nombre décimal, sans arrondir.*';
  const REL = { '\\leqslant': (x, a) => x <= a, '<': (x, a) => x < a, '\\geqslant': (x, a) => x >= a, '>': (x, a) => x > a };
  /** Une loi est une liste [[valeur, probabilité], …] */
  const esp = (l, f = (x) => x) => som(l, ([x, p]) => f(x) * p);
  const produits = (l, f = (x) => par(x)) => l.map(([x, p]) => `${f(x)} \\times ${dec(p)}`).join(' + ').replace(/^\((-\d+)\) /, '$1 ');
  const table = (l, X = 'X') => tableau([['$x_i$', ...l.map(([x]) => `$${dec(x)}$`)], [`$P(${X} = x_i)$`, ...l.map(([, p]) => (typeof p === 'number' ? `$${dec(p)}$` : `$${p}$`))]]);

  // ------------------------------------------------ relire un exercice existant
  const val = (s) => { const t = String(s).replace(/\\,|[$\s€]/g, '').replace(/\{,\}/g, '.').replace(',', '.'), f = t.match(/^(-?)\\?d?(?:frac)?\{?(\d+)\}?[/{]{1,2}(\d+)\}?$/); return f ? (f[1] ? -1 : 1) * f[2] / f[3] : Number(t); };
  const lab = (q) => (q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1];
  /** Loi écrite dans l'énoncé : probabilités une par une, tableau ou diagramme ; null pour l'inconnue */
  const loi = (q) => {
    const s = lab(q) || q.statement, l = [...s.matchAll(/P\(X = (-?\d+)\) = (\d+(?:\{,\}|,)?\d*|p)/g)].map((m) => [+m[1], m[2] === 'p' ? null : val(m[2])]);
    if (l.length) return l;
    const c = s.split('\n').filter((x) => /^\s*\|.*\$/.test(x)).map((x) => x.split('|').slice(2, -1).map((y) => y.replace(/\$/g, '').trim()));
    return c.length < 2 ? [] : c[0].map((x, i) => [x === 'a' ? null : +x, val(c[1][i])]);
  };
  /** Erreurs données par leur valeur, que l'exercice soit à réponse écrite ou à choix ; reste : message des autres choix */
  const parValeur = (q, l, reste) => {
    l = l.filter((f) => Number.isFinite(f.a));
    if (!q.options || !q.options.length) return l.map((f) => ({ a: ar(f.a) === 0 ? '0' : Math.abs(ar(f.a) - f.a) < 1e-9 ? dr(f.a) : [f.a.toFixed(2).replace('.', ','), f.a.toFixed(3).replace('.', ',')], m: f.m }));
    return q.options.map((t) => { const x = val(t.split('=').pop()), f = l.find((k) => Math.abs(k.a - x) < 0.0051); return { a: t, m: f ? f.m : reste }; });
  };
  const MOY = 'Tu as fait la moyenne des valeurs sans tenir compte des probabilités. Chaque valeur doit être multipliée par la sienne.';
  const DIV = (k) => `Tu as divisé par ${k}, le nombre de valeurs. Les probabilités sont déjà les poids, et leur somme vaut $1$ : il n'y a rien à diviser.`;
  const errEsp = (l) => {
    const E = esp(l), k = l.length, m = Math.max(...l.map(([, p]) => p));
    return [{ a: som(l, ([x]) => x) / k, m: MOY }, ...(l.some(([x]) => x < 0) ? [{ a: som(l, ([x, p]) => Math.abs(x) * p), m: 'Vérifie les signes : le produit d\'une valeur négative par une probabilité est négatif.' }] : []), { a: E / k, m: DIV(k) },
      { a: l.find(([, p]) => p === m)[0], m: 'C\'est la valeur la plus probable. L\'espérance est une moyenne : toutes les valeurs comptent, chacune avec sa probabilité.' }];
  };
  const errVar = (l, r = (x) => x) => {
    const E = esp(l), E2 = esp(l, (x) => x * x), V = E2 - E * E;
    return [{ a: r(E2), m: 'Tu as calculé $E(X^2)$. Dans la formule de König-Huygens, il reste à soustraire le carré de $E(X)$.' }, { a: r(E2 + E * E), m: 'Tu as ajouté le carré de $E(X)$. Dans la formule de König-Huygens, on le soustrait.' },
      { a: r(E2 - E), m: 'Tu as soustrait $E(X)$. C\'est son carré qu\'il faut soustraire : $\\left(E(X)\\right)^2$.' }, { a: r(E * E), m: 'C\'est le carré de $E(X)$. Ce n\'est qu\'une partie de la formule de König-Huygens.' }].concat(r(V) === V ? [{ a: Math.sqrt(V), m: 'Tu as calculé l\'écart type. La question porte sur la variance, qui est son carré.' }] : []).concat([{ a: E, m: 'C\'est l\'espérance $E(X)$. La question porte sur la dispersion autour de cette moyenne.' }]);
  };
  /** Un seul message par valeur : le premier */
  const seuls = (l) => l.filter((f, i) => l.findIndex((g) => ar(g.a) === ar(f.a)) === i);
  const ech = (q) => { const g = (re) => { const m = q.statement.match(re); return m ? val(m[1]) : NaN; }; return { mu: g(/\\mu = ([\d{},\\]+)\$/), s: g(/\\sigma = ([\d{},\\]+)\$/), n: g(/taille \$(?:n = )?([\d\\,]+)\$/), N: g(/N = ([\d\\,]+)\$/), d: g(/leqslant ([\d{},]+)\$/), k: g(/soit \$(\d+)\$ fois/) }; };

  const relire = (q, o) => {
    const s = q.statement, l = loi(q);
    switch (q.title) {
      case 'Loi de probabilité à partir d\'une urne': {
        const n = [...s.matchAll(/\$(\d+)\$ boules? (rouge|verte|bleue)/g)].map((m) => +m[1]), g = [...s.matchAll(/Une boule \S+ (rapporte|fait perdre|ne rapporte rien)(?: \$(\d+)\$)?/g)].map((m) => (m[1] === 'rapporte' ? +m[2] : m[2] ? -m[2] : 0)), N = som(n), v = +s.match(/Calculer \$P\(X = (-?\d+)\)/)[1], k = som(n, (x, i) => (g[i] === v ? x : 0));
        return [...(k < N ? [{ a: o.fraction(k, N - k), m: 'Tu as comparé les boules qui conviennent aux autres. Au dénominateur, il faut toutes les boules de l\'urne.' }] : []),
          ...(n.filter((x, i) => g[i] === v).length > 1 ? [{ a: n.filter((x, i) => g[i] === v).map((x) => o.fraction(x, N)), m: 'Regarde si une autre couleur donne le même gain : l\'événement regroupe toutes les boules qui conviennent.' }] : []),
          ...(k < N ? [{ a: n.filter((x, i) => g[i] !== v).map((x) => o.fraction(x, N)), m: 'C\'est la probabilité de tirer une autre couleur. Cherche quelle couleur donne le gain demandé.' }] : []),
          { a: '1/3', m: 'Les trois couleurs n\'ont pas la même probabilité : ce sont les boules qui ont toutes la même chance d\'être tirées.' }, { a: String(k), m: 'C\'est le nombre de boules qui conviennent. Pour une probabilité, on le compare au nombre total de boules.' }];
      }
      case 'Loi de probabilité : probabilité manquante': {
        const c = l.filter(([, p]) => p !== null).map(([, p]) => p), S = som(c);
        return parValeur(q, [{ a: S, m: 'C\'est une somme de probabilités connues. Il reste à trouver ce qui manque pour arriver à $1$.' }, { a: 1 / l.length, m: 'Rien ne dit que les valeurs ont toutes la même probabilité. Utilise les probabilités données.' }, ...c.map((x) => ({ a: 1 - x, m: 'Tu n\'as enlevé qu\'une seule probabilité. Il faut les enlever toutes.' }))], 'Ajoute ce nombre aux probabilités connues : la somme doit valoir exactement $1$.');
      }
      case 'Probabilité d\'un événement $\\{X \\le a\\}$': case 'Probabilité lue sur un diagramme en bâtons': {
        const [, op, a] = s.match(/Calculer \$P\(X (\\leqslant|\\geqslant|\\le|\\ge|<|>) (-?\d+)\)/), nom = { '\\le': '\\leqslant', '\\ge': '\\geqslant' }[op] || op, P = (f) => som(l, ([x, p]) => (f(x, +a) ? p : 0)), autre = { '\\leqslant': '<', '<': '\\leqslant', '\\geqslant': '>', '>': '\\geqslant' }[nom], strict = nom.length === 1, vus = l.some(([x]) => x === +a);
        const L = [...(vus ? [{ a: dr(P(REL[autre])) === '0' ? '0' : dr(P(REL[autre])), m: strict ? `Tu as compté la valeur $${a}$. L'inégalité est stricte : cette valeur ne convient pas.` : `Tu as oublié la valeur $${a}$. L'inégalité est large : cette valeur convient aussi.` }, { a: dr(l.find(([x]) => x === +a)[1]), m: `C'est la probabilité que $X$ soit égale à $${a}$. L'inégalité concerne toutes les valeurs situées d'un même côté.` }] : []),
          { a: dr(1 - P(REL[nom])), m: 'C\'est la probabilité de l\'événement contraire. Relis le sens de l\'inégalité.' }, { a: dr(1 - P(REL[autre])), m: 'Relis le sens de l\'inégalité : la pointe du signe est du côté du plus petit nombre.' }];
        // Deux erreurs donnent le même nombre : un seul message, vrai pour les deux
        return L.map((f) => (L.some((g) => g.a === f.a && g.m !== f.m) ? { a: f.a, m: 'Reprends chaque valeur de $X$ et demande-toi si elle vérifie l\'inégalité, puis additionne les probabilités de toutes celles qui conviennent.' } : f));
      }
      case 'Espérance lue sur un diagramme en bâtons': case 'Calcul de l\'espérance': case 'Espérance d\'une variable aléatoire': {
        const e = l.length ? l : [[-2, 0.2], [1, 0.5], [4, 0.3]];
        return parValeur(q, errEsp(e), 'Refais les produits « valeur × probabilité » un par un, avec leur signe, puis additionne-les.');
      }
      case 'Proportion d\'échantillons proches de l\'espérance': {
        const e = ech(q), dehors = s.match(/Pour \$([\d\\,]+)\$ échantillons/), c = val((dehors || s.match(/Pour \$([\d\\,]+)\$ d'entre/))[1]);
        return [...(dehors ? [{ a: dr(c / e.N), m: 'C\'est la proportion d\'échantillons trop éloignés de $\\mu$. On demande celle des autres.' }] : [{ a: dr(1 - c / e.N), m: 'C\'est la proportion d\'échantillons trop éloignés de $\\mu$. Relis la condition.' }]),
          { a: dr(c / e.n), m: 'Tu as divisé par la taille $n$ d\'un échantillon. On compte ici des échantillons : il y en a $N$ en tout.' }, { a: '0,95', m: 'C\'est la valeur habituelle pour ce type de simulation. Ici, on demande la proportion obtenue avec ces données.' }];
      }
      case 'Moyenne d\'un échantillon : calculer l\'écart $\\frac{2\\sigma}{\\sqrt{n}}$': {
        const { s: g, n } = ech(q), r = Math.sqrt(n);
        return [{ a: dr(2 * g / n), m: 'Tu as divisé par $n$. Au dénominateur, il y a la racine carrée de $n$.' }, { a: dr(g / r), m: 'Tu as oublié le facteur $2$ au numérateur.' }, { a: dr(2 * g), m: 'Tu as calculé le numérateur. Il reste à diviser par $\\sqrt{n}$.' }];
      }
      case 'Moyenne d\'un échantillon : intervalle autour de l\'espérance': {
        const { mu, s: g, n } = ech(q), I = (e, a = '[', b = ']') => `${a}${dr(mu - e)};${dr(mu + e)}${b}`, r = Math.sqrt(n);
        return [{ a: I(2 * g / r, ']', '['), m: 'Les bornes sont justes. Mais l\'inégalité est large : les bornes conviennent-elles ?' }, { a: I(g / r), m: 'Tu as oublié le facteur $2$ : la distance maximale est $\\dfrac{2\\sigma}{\\sqrt{n}}$.' }, { a: I(2 * g / n), m: 'Tu as divisé par $n$ au lieu de $\\sqrt{n}$.' }, { a: I(2 * g), m: 'Tu as pris $2\\sigma$ comme distance maximale. Il faut encore diviser par $\\sqrt{n}$.' }, { a: `[${dr(-2 * g / r)};${dr(2 * g / r)}]`, m: 'C\'est l\'intervalle de $m - \\mu$. On demande celui de $m$, qui est centré en $\\mu$.' }];
      }
      case 'Espérance : valeur manquante': {
        const c = l.filter(([x]) => x !== null), pa = l.find(([x]) => x === null)[1], E = val(s.match(/E\(X\) = (-?[\d{},]+)/)[1]), K = esp(c), r = (x) => { const y = ar(x); return Math.abs(x - y) < 1e-9 ? dr(y) : x.toFixed(2).replace('.', ','); };
        return [{ a: r(E - K), m: 'C\'est la valeur du produit de $a$ par sa probabilité. Il reste une division à faire.' }, { a: r((E + K) / pa), m: 'Vérifie le signe quand tu changes la somme connue de membre.' }, { a: r((E - K) * pa), m: 'Tu as multiplié par la probabilité de $a$. Pour isoler $a$, il faut diviser.' }, { a: r(E * l.length - som(c, ([x]) => x)), m: MOY }, { a: r(E / pa), m: 'Tu as oublié les autres termes de l\'espérance : chaque valeur connue apporte un produit.' }];
      }
      case 'Loi d\'un gain': {
        const w = /un 4, un 5/.test(s) ? 3 : /un 5 ou un 6/.test(s) ? 2 : 1, perd = /P\(X = -/.test(s), k = perd ? 6 - w : w;
        return [...(w === 3 ? [] : [{ a: o.fraction(6 - k, 6), m: perd ? 'C\'est la probabilité de gagner. Le gain demandé est négatif : compte les autres faces.' : 'C\'est la probabilité de perdre. Compte les faces qui rapportent le gain demandé.' }, { a: '1/2', m: 'Il y a deux gains possibles, mais ils n\'ont pas la même probabilité : ce sont les six faces qui sont équiprobables.' }]), { a: String(k), m: 'C\'est un nombre de faces. Pour une probabilité, compare-le au nombre total de faces.' }];
      }
      case 'Trouver l\'erreur : espérance': return [{ a: ['1', '2', '3', '4'], m: 'Refais le calcul de cette ligne à partir de ce qui est écrit au-dessus, puis fais de même avec chacune des autres.' }];
      case 'Corriger l\'erreur : espérance': {
        const n = [...s.split('**Ligne')[0].matchAll(/\$(-?[\d{},]+)\$/g)].map((m) => val(m[1])), e = n.slice(0, 3).map((x, i) => [x, n[i + 3]]);
        return [{ a: esp(e) / 3, m: DIV(3) }, { a: som(e, ([x, p]) => Math.abs(x) * p), m: 'Vérifie le signe du premier produit : une valeur négative donne un produit négatif.' }, { a: esp(e) - 0.9 * e[2][0] * e[2][1], m: 'Vérifie la place de la virgule dans le dernier produit.' }, { a: som(e, ([x]) => x) / 3, m: MOY }].map((f) => ({ a: ar(f.a) === f.a ? dr(f.a) : f.a.toFixed(2).replace('.', ','), m: f.m }));
      }
      case 'Espérance de $aX + b$': case 'Linéarité de l\'espérance': {
        const E = val(s.match(/E\(X\) = (-?[\d{},]+)/)[1]), [, sa, , sb] = s.match(/Y = (-?\d*)X( ([+-] \d+))?/), a = sa === '' ? 1 : sa === '-' ? -1 : +sa, b = sb ? +sb.replace(' ', '') : 0;
        return parValeur(q, seuls([{ a: a * E, m: `Tu as calculé $${a === 1 ? '' : a === -1 ? '-' : a}E(X)$. Il reste à tenir compte du nombre ajouté ou retranché.` }, { a: a * E - b, m: 'Vérifie le signe du nombre ajouté ou retranché dans $Y$.' }, { a: a * (E + b), m: 'Tu as multiplié toute la somme. Seul $X$ est multiplié : on multiplie d\'abord $E(X)$, puis on ajoute le second terme.' }, { a: a * a * E + b, m: 'Tu as mis le coefficient au carré. Pour l\'espérance, il ne l\'est pas : $E(aX + b) = aE(X) + b$.' }, { a: E + b, m: 'Tu as oublié de multiplier $E(X)$ par le coefficient de $X$.' }, { a: E, m: 'C\'est $E(X)$. La question porte sur $Y$.' }]), 'Remplace $X$ par $E(X)$ dans l\'expression de $Y$, puis respecte les priorités de calcul.');
      }
      case 'Formule de König-Huygens': case 'Calcul de variance par König-Huygens': {
        const E = val(s.match(/E\(X\) = (-?[\d{},]+)/)[1]), F = val(s.match(/E\(X\^2\) = ([\d{},]+)/)[1]);
        return parValeur(q, [{ a: F - E, m: 'Tu as soustrait $E(X)$ sans l\'élever au carré.' }, { a: F + E * E, m: 'Tu as ajouté le carré de $E(X)$. Un carré est positif, et la formule le soustrait.' }, { a: E * E - F, m: 'Tu as soustrait dans l\'autre sens. Une variance n\'est jamais négative.' }, { a: F - 2 * E, m: 'Tu as doublé $E(X)$ au lieu de l\'élever au carré.' }, { a: Math.sqrt(F - E * E), m: 'C\'est l\'écart type. La question porte sur la variance.' }], 'Calcule d\'abord le carré de $E(X)$, puis soustrais-le de $E(X^2)$.');
      }
      case 'Jeu équitable': case 'Jeu équitable et mise d\'un jeu de hasard': {
        const g = q.title === 'Jeu équitable' ? [...s.matchAll(/\$(\d+)\$ € avec la probabilité \$([\d{},]+)\$/g)].map((m) => [+m[1], val(m[2])]) : [[10, 0.125], [5, 0.125], [0, 0.75]];
        return parValeur(q, [{ a: som(g, ([x]) => x) / 3, m: 'Tu as fait la moyenne des sommes sans tenir compte des probabilités.' }, { a: Math.max(...g.map(([x]) => x)), m: 'C\'est la plus grande somme possible. On ne la reçoit pas à chaque partie : cherche ce que le jeu rapporte en moyenne.' }, { a: esp(g) / 3, m: DIV(3) }, { a: esp(g) / 2, m: 'Avec cette mise, le jeu resterait favorable au joueur : elle est plus petite que la somme reçue en moyenne.' }], 'Calcule la somme reçue en moyenne : c\'est elle qu\'il faut comparer à la mise.');
      }
      case 'Lire un programme sur les moyennes d\'échantillons': {
        const { mu, s: g, n } = ech(q), v = s.match(/moyennes = \[([^\]]*)\]/)[1].split(',').map(Number), c = (f) => v.filter(f).length, d = 2 * g / Math.sqrt(n), b = c((x) => Math.abs(x - mu) <= d + 1e-9);
        return [{ a: String(b), m: 'C\'est la valeur de la variable c. Le programme affiche c divisé par le nombre de moyennes.' }, { a: dr((10 - b) / 10), m: c((x) => Math.abs(x - mu) <= d / 2) === 10 - b ? 'Reprends le test pour chaque moyenne : calcule sa distance à $\\mu$, puis compare-la à la valeur de 2 * sigma / sqrt(n).' : 'Tu as compté les moyennes trop éloignées de $\\mu$. Relis le sens du test.' }, { a: dr(c((x) => x - mu <= d) / 10), m: 'Tu as compté aussi des moyennes trop petites. Avec abs, on compare la distance à $\\mu$, dans les deux sens.' }, { a: dr(c((x) => Math.abs(x - mu) <= d / 2) / 10), m: 'Tu as peut-être oublié le facteur $2$ dans la condition.' }];
      }
      case 'Compléter un programme sur les moyennes d\'échantillons':
        return [{ a: />=/, m: 'Avec ce test, le compteur augmente quand la moyenne est loin de l\'espérance.' }, { a: /^`m/, m: 'Sans valeur absolue, une moyenne beaucoup trop petite serait comptée aussi : la différence serait négative.' }, { a: /\/ \d+`$/, m: 'On divise par la racine carrée de la taille de l\'échantillon, pas par la taille elle-même.' }];
      case 'Calcul de la variance': return parValeur(q, errVar(l), 'Refais $E(X)$ et $E(X^2)$ séparément. Dans $E(X^2)$, seules les valeurs sont au carré.');
      case 'Écart type d\'une variable aléatoire': {
        const c = (x) => (x < 0 ? NaN : Math.round(Math.sqrt(x) * 100) / 100), E = esp(l), V = esp(l, (x) => x * x) - E * E;
        return [{ a: [dr(V), dr(Math.round(V * 100) / 100)], m: 'C\'est la variance. L\'écart type est sa racine carrée.' }, ...errVar(l, c).slice(0, 3).filter((f) => f.a >= 0).map((f) => ({ a: dr(f.a), m: f.m.replace('Tu as calculé $E(X^2)$.', 'Tu as pris la racine carrée de $E(X^2)$.') })), { a: dr(E), m: 'C\'est l\'espérance. L\'écart type mesure la dispersion autour d\'elle.' }];
      }
      case 'Rendre un jeu équitable': {
        const [, n, k, m] = s.match(/partagée en \$(\d+)\$.*?dont \$(\d+)\$.*?coûte \$(\d+)\$/).map(Number), r = (x) => (Math.abs(x - ar(x)) < 1e-9 ? dr(x) : x.toFixed(2).replace('.', ','));
        return [{ a: String(m), m: 'Avec une somme égale à la mise, le joueur ne ferait que récupérer son argent, et il perdrait les autres fois.' }, { a: r(m * (n - k) / k), m: 'La mise est payée à chaque partie, même quand on gagne. Le gain algébrique est alors $G$ moins la mise.' }, { a: r(m * k / n), m: 'Tu as multiplié la mise par la probabilité de gagner. Écris $E(X) = 0$ : $G$ est multiplié par cette probabilité.' }, ...(k > 1 ? [{ a: String(m * n), m: 'Tu as raisonné comme s\'il y avait un seul secteur gagnant. Compte-les dans l\'énoncé.' }] : [])];
      }
      case 'Moyenne d\'un échantillon : choisir la taille': {
        const e = ech(q);
        if (e.k) return [{ a: String(e.n * e.k), m: `Avec cette taille, $\\sqrt{n}$ n'est pas multiplié par $${e.k}$. Par combien faut-il multiplier $n$ pour cela ?` }, { a: dr(e.n / e.k), m: 'Un échantillon plus petit donne un écart plus grand : la taille doit augmenter.' }, { a: dr(e.k * e.k), m: 'C\'est le nombre par lequel il faut multiplier la taille de départ.' }];
        const r = 2 * e.s / e.d;
        return [{ a: dr(r), m: 'C\'est la valeur que $\\sqrt{n}$ doit atteindre. On demande $n$.' }, { a: dr(2 * r), m: 'Tu as doublé ce nombre au lieu de l\'élever au carré.' }, { a: dr(r * r / 4), m: 'Tu as oublié le facteur $2$ devant $\\sigma$.' }];
      }
      case 'Une variance négative ?':
        return [{ a: /donc l'écart-type/, m: 'Un écart type est une racine carrée : il ne peut pas être négatif. Une variance peut-elle l\'être ?' }, { a: /E\(X\^2\) - E\(X\)/, m: 'Dans la formule de König-Huygens, on soustrait le carré de $E(X)$, pas $E(X)$.' }, { a: /surtout des valeurs négatives/, m: 'La variance mesure une dispersion. Elle ne dit rien du signe des valeurs.' }];
      default: return [];
    }
  };

  Object.assign(G, {
    fautes_1S2(q, o) { return relire(q, o); },

    familles_1S2() {
      return {
        1: [
          () => { // au plus, au moins, plus de, moins de
            const a = rnd(3, 8), c = pick([['le nombre de buts marqués par une équipe de handball en dix minutes', 'l\'équipe marque', 'buts'], ['le nombre de clients présents dans une boulangerie', 'il y a', 'clients'], ['le nombre de messages reçus en une heure', 'on reçoit', 'messages'], ['le nombre de jours de pluie en deux semaines', 'il pleut pendant', 'jours'], ['le nombre de cibles touchées par un archer en douze flèches', 'l\'archer touche', 'cibles']]);
            const r = pick(Object.keys(REL)), m = pick({ '\\leqslant': [`au plus ${a} ${c[2]}`, `${a} ${c[2]} au maximum`], '<': [`moins de ${a} ${c[2]}`, `strictement moins de ${a} ${c[2]}`], '\\geqslant': [`au moins ${a} ${c[2]}`, `${a} ${c[2]} au minimum`], '>': [`plus de ${a} ${c[2]}`, `strictement plus de ${a} ${c[2]}`] }[r]);
            const bas = r === '<' || r === '\\leqslant', M = (x) => { const b = x === '<' || x === '\\leqslant'; return b !== bas ? `Essaie avec $X = ${b ? a - 2 : a + 2}$ : cette inégalité est vraie. La phrase l'est-elle aussi ?` : x.length === 1 ? `Cette écriture exclut le cas $X = ${a}$. L'événement est-il réalisé quand $X$ vaut exactement $${a}$ ?` : `Cette écriture accepte le cas $X = ${a}$. L'événement est-il réalisé quand $X$ vaut exactement $${a}$ ?`; };
            return qcm({
              title: 'Du français à l\'écriture d\'un événement', skill: 'Traduire une phrase par un événement {X ≤ a}, {X > a}…',
              statement: `On note $X$ ${c[0]}. Quelle écriture donne la probabilité de l'événement « ${c[1]} ${m} » ?`, bon: `$P(X ${r} ${a})$`, faux: Object.keys(REL).filter((x) => x !== r).map((x) => [`$P(X ${x} ${a})$`, M(x)]),
              hint1: 'Cherche d\'abord si les valeurs qui conviennent sont les petites ou les grandes.', hint2: `Demande-toi ensuite si la valeur $${a}$ convient.`,
              solution: `Les valeurs qui conviennent sont les nombres ${bas ? 'inférieurs' : 'supérieurs'} à $${a}$, et $${a}$ ${r.length > 1 ? 'convient aussi : l\'inégalité est large' : 'ne convient pas : l\'inégalité est stricte'}.\n\nL'écriture est $P(X ${r} ${a})$.`
            });
          },
          () => { // somme reçue moins mise
            const [m, A, B, D] = cherche(() => [rnd(2, 5), pick([15, 20, 25, 30, 40, 50]), rnd(6, 12), rnd(1, 4)], ([x, y, z, t]) => t < x && 2 * t !== x && z !== 2 * x && tous([x, y, z, t, y - x, z - x])), [lieu, l1, l2, l3, l4] = pick([['À la kermesse, un tour de roue', 'rouge', 'bleu', 'vert', 'blanc'], ['Au stand de pêche à la ligne, une partie', 'poisson doré', 'poisson bleu', 'poisson gris', 'botte'], ['À la fête du village, un ticket', 'trois étoiles', 'deux étoiles', 'une étoile', 'aucune étoile']]);
            const k = pick([0, 1, 2, 2, 3]), v = [A, B, D, 0][k], nom = [l1, l2, l3, l4][k];
            return exo({
              title: 'Valeur prise par un gain algébrique', skill: 'Tenir compte de la mise dans un gain algébrique',
              statement: `${lieu} coûte $${m}$ €. Le tableau donne la somme reçue selon le résultat.\n\n${tableau([['Résultat', 'Somme reçue'], [l1, `$${A}$ €`], [l2, `$${B}$ €`], [l3, `$${D}$ €`], [l4, '$0$ €']]).trim()}\n\nOn note $X$ le gain algébrique du joueur, en euros. Quelle valeur prend $X$ avec le résultat « ${nom} » ?`, answer: String(v - m),
              hint1: 'La mise est payée dans tous les cas, avant de connaître le résultat.', hint2: `Le gain algébrique est la somme reçue, moins les $${m}$ € payés.`,
              solution: `Le joueur reçoit $${v}$ € et il a payé $${m}$ €. Donc $X = ${v} - ${m} = ${v - m}$.${v < m ? '\n\nLe gain est négatif : le joueur a perdu de l\'argent.' : ''}`,
              fautes: [{ a: String(v), m: 'C\'est la somme reçue. Le joueur a aussi payé sa partie : il faut en tenir compte.' }, { a: String(m - v), m: 'Vérifie le sens de la soustraction. Le gain algébrique se compte du côté du joueur : ce qu\'il reçoit, moins ce qu\'il paie.' }, ...(v ? [{ a: String(v + m), m: 'Tu as ajouté la mise. Le joueur la paie : elle diminue son gain.' }] : [])]
            });
          },
          () => { // N fois l'espérance, et le problème inverse
            const [ctx, E, N, u] = pick([
              () => { const e = -pick([0.15, 0.2, 0.3, 0.4, 0.6, 0.75]); return [`Le gain algébrique d'un joueur à une partie de roue est une variable aléatoire $X$, en euros`, e, 100 * rnd(2, 8), ['parties', 'gain algébrique total', 'en euros']]; },
              () => [`Le remboursement versé par une assurance pour un contrat est une variable aléatoire $X$, en euros`, pick([35, 48, 62, 75, 84, 120]), 100 * rnd(3, 9), ['contrats', 'remboursement total', 'en euros']],
              () => [`Le nombre de points marqués par une basketteuse à un tir est une variable aléatoire $X$`, pick([0.8, 0.9, 1.1, 1.2, 1.3]), 50 * rnd(3, 9), ['tirs', 'nombre total de points', '']],
              () => [`Le nombre de défauts sur une plaque de verre est une variable aléatoire $X$`, pick([0.02, 0.04, 0.05, 0.08, 0.12]), 500 * rnd(2, 8), ['plaques', 'nombre total de défauts', '']]])();
            const S = ar(E * N), inv = Math.random() < 0.4, un = u[2] ? `, ${u[2]},` : '';
            return exo({
              title: 'Prévoir un total sur un grand nombre d\'expériences', skill: 'Interpréter l\'espérance comme une moyenne à long terme',
              statement: inv ? `${ctx}. Pour $${nb(N)}$ ${u[0]}, le ${u[1]} prévu en moyenne est $${nb(S)}$${u[2] ? ' euros' : ''}. Quelle est l'espérance de $X$ ?` : `${ctx}. Son espérance est $E(X) = ${dec(E)}$. Quel ${u[1]}${un} peut-on prévoir en moyenne pour $${nb(N)}$ ${u[0]} ?`,
              answer: inv ? dr(E) : dr(S), hint1: 'L\'espérance est la valeur moyenne pour une seule expérience.', hint2: inv ? `Le total est réparti sur $${nb(N)}$ ${u[0]}.` : `En moyenne, chaque expérience apporte $${dec(E)}$. Il y en a $${nb(N)}$.`,
              solution: (inv ? `Le total prévu est $${nb(N)} \\times E(X)$. Donc $E(X) = \\dfrac{${nb(S)}}{${nb(N)}} = ${dec(E)}$.` : `En moyenne, on prévoit $${nb(N)} \\times ${par(E)} = ${nb(S)}$.`) + '\n\nLe vrai total dépend du hasard. C\'est la moyenne par expérience qui se rapproche en général de $E(X)$ quand le nombre d\'expériences augmente.',
              fautes: inv ? [{ a: dr(S * N), m: 'Tu as multiplié. Le total est déjà la somme de toutes les expériences : cherche la part d\'une seule.' }, { a: dr(-E), m: 'Le total prévu est-il un gain ou une perte ? L\'espérance a le même signe.' }].filter((f) => !(E > 0 && f.a === dr(-E))) : [{ a: dr(-S), m: 'Une espérance négative correspond-elle à un gain moyen ou à une perte moyenne pour le joueur ? Compare avec ton total.' }, { a: dr(E), m: 'C\'est la moyenne pour une seule expérience. On demande le total prévu.' }, { a: dr(N + E), m: 'Tu as additionné. Chaque expérience apporte en moyenne la même quantité : quelle opération donne le total ?' }].filter((f) => !(E > 0 && f.a === dr(-S)))
            });
          }
        ],
        2: [
          () => { // deux roues numérotées
            const OPS = [['la somme des deux nombres obtenus', (x, y) => x + y], ['le produit des deux nombres obtenus', (x, y) => x * y], ['le plus grand des deux nombres obtenus (ou leur valeur commune s\'ils sont égaux)', Math.max], ['le plus petit des deux nombres obtenus (ou leur valeur commune s\'ils sont égaux)', Math.min], ['l\'écart entre les deux nombres obtenus, c\'est-à-dire le plus grand moins le plus petit', (x, y) => Math.abs(x - y)]];
            const R = (n) => [...Array(n).keys()].map((i) => i + 1);
            const [a, b, op, k, c, nv] = cherche(() => { const [x, y] = pick([[3, 4], [3, 5], [4, 5], [4, 6], [3, 6], [2, 5]]), z = pick(OPS), v = R(x).flatMap((i) => R(y).map((j) => z[1](i, j))), w = pick(v); return [x, y, z, w, v.filter((t) => t === w).length, new Set(v).size]; }, ([x, y, , , n, m]) => n > 1 && n * m !== x * y && n * (x + y) !== n * x * y && 2 * n !== x * y);
            return exo({
              title: 'Loi à partir d\'un tableau à double entrée', skill: 'Déterminer une loi avec deux épreuves indépendantes',
              statement: `Une première roue est partagée en $${a}$ secteurs de même taille, numérotés de $1$ à $${a}$. Une seconde roue est partagée en $${b}$ secteurs de même taille, numérotés de $1$ à $${b}$. On fait tourner les deux roues. On note $X$ ${op[0]}.\n\nCalculer $P(X = ${k})$.${IRR}`, answer: rep(c, a * b),
              hint1: 'Construis un tableau à double entrée : une ligne par numéro de la première roue, une colonne par numéro de la seconde.', hint2: `Le tableau a $${a * b}$ cases de même probabilité. Compte celles où $X$ vaut $${k}$.`,
              solution: `Voici la valeur de $X$ dans chaque cas.\n\n${tableau([['', ...R(b).map((j) => `$${j}$`)], ...R(a).map((i) => [`$${i}$`, ...R(b).map((j) => (op[1](i, j) === k ? `**${op[1](i, j)}**` : `$${op[1](i, j)}$`))])]).trim()}\n\nLes $${a} \\times ${b} = ${a * b}$ cases ont la même probabilité, et $X$ vaut $${k}$ dans $${c}$ cases. Donc $P(X = ${k}) = ${frac(c, a * b)}${fr(c, a * b) === frac(c, a * b) ? '' : ` = ${fr(c, a * b)}`}$.`,
              fautes: [{ a: rep(1, nv), m: 'Les valeurs de $X$ n\'ont pas toutes la même probabilité. Ce sont les cases du tableau qui sont équiprobables.' }, { a: rep(1, a * b), m: 'C\'est la probabilité d\'une seule case du tableau. Cherche toutes celles qui donnent la valeur demandée.' }, { a: rep(c, a + b), m: 'Pour compter les cas possibles, on multiplie les nombres de secteurs. Chaque numéro de la première roue peut être associé à tous ceux de la seconde.' }, { a: String(c), m: 'C\'est le nombre de cases qui conviennent. Pour une probabilité, on le compare au nombre total de cases.' }]
            });
          },
          () => { // tombola
            const [N, prix, L] = cherche(() => { const n = pick([100, 200, 250, 400, 500]), p = pick([1, 2, 3]); return [n, p, [[pick([50, 60, 80, 100, 150]), 1], [pick([15, 20, 25]), rnd(2, 5)], [pick([5, 6, 8]), 5 * rnd(1, 4)]]]; }, ([n, p, l]) => { const e = ar(som(l, ([v, k]) => v * k) / n), m = ar(som(l, ([v]) => v) / n); return e >= 0.35 * p && e <= 0.85 * p && tous([e, p - e, p + e, m, e - p, m - p, p]) && Number.isInteger(ar(e * 100)); });
            const S = som(L, ([v, k]) => v * k), r = ar(S / N), V = som(L, ([v]) => v), qui = pick(['Un club de sport', 'Une école', 'Une association de quartier', 'Un orchestre de jeunes']);
            return exo({
              title: 'Tombola : gain moyen par billet', skill: 'Calculer l\'espérance d\'un gain algébrique',
              statement: `${qui} organise une tombola. Il y a $${N}$ billets, vendus $${prix}$ € chacun. ${L.map(([v, k]) => (k === 1 ? `Un billet fait gagner $${v}$ €` : `$${k}$ billets font gagner $${v}$ € chacun`)).join(', ')}, et les autres ne font rien gagner.\n\nUne personne achète un billet au hasard. On note $X$ son gain algébrique, en euros, prix du billet déduit. Calculer $E(X)$.${DECIMAL}`, answer: dr(r - prix),
              hint1: 'Calcule d\'abord ce qu\'un billet rapporte en moyenne, sans t\'occuper de son prix.', hint2: `Tous les lots réunis valent $${L.map(([v, k]) => (k === 1 ? v : `${k} \\times ${v}`)).join(' + ')} = ${S}$ €.`,
              solution: `La valeur de tous les lots est $${L.map(([v, k]) => (k === 1 ? v : `${k} \\times ${v}`)).join(' + ')} = ${S}$ €.\n\nUn billet rapporte donc en moyenne $\\dfrac{${S}}{${N}} = ${dec(r)}$ €. On retire son prix : $E(X) = ${dec(r)} - ${prix} = ${dec(r - prix)}$.\n\nSur un grand nombre d'achats, on perd en moyenne $${dec(prix - r)}$ € par billet : c'est ce que gagne l'organisateur.`,
              fautes: [{ a: dr(r), m: 'C\'est ce qu\'un billet rapporte en moyenne. Il reste à tenir compte de son prix.' }, { a: dr(prix - r), m: 'C\'est le gain moyen de l\'organisateur. La question porte sur le gain de la personne qui achète.' }, { a: [dr(V / N), dr(V / N - prix)], m: 'Tu as compté chaque lot une seule fois. Regarde combien de billets font gagner chaque somme.' }, { a: dr(r + prix), m: 'Tu as ajouté le prix du billet. Il est payé par le joueur : il diminue son gain.' }, { a: dr(S - prix), m: 'Tu as pris la valeur de tous les lots. Une personne n\'a qu\'un billet parmi tous les autres.' }]
            });
          },
          () => { // trois diagrammes, même espérance
            const P = [[0, 2, 6, 2, 0], [1, 1, 6, 1, 1], [1, 2, 4, 2, 1], [2, 2, 2, 2, 2], [2, 3, 0, 3, 2], [3, 2, 0, 2, 3], [4, 0, 2, 0, 4], [4, 1, 0, 1, 4], [5, 0, 0, 0, 5], [0, 5, 0, 5, 0], [3, 0, 4, 0, 3], [0, 4, 2, 4, 0]], va = (p) => som(p, (x, i) => x * (i - 2) ** 2) / 10;
            const large = (p) => (p[0] ? 2 : 1), D = cherche(() => tire(P, 3), (l) => { const v = l.map(va).sort((x, y) => x - y); return v[1] - v[0] >= 0.7 && v[2] - v[1] >= 0.7 && l.filter((p) => large(p) === 2).length === 3; });
            const m = rnd(-1, 6), plusGrand = Math.random() < 0.5, N = ['X', 'Y', 'Z'], v = D.map(va), i = v.indexOf(plusGrand ? Math.max(...v) : Math.min(...v)), sq = (x) => (Number.isInteger(ar(Math.sqrt(x))) ? `= ${ar(Math.sqrt(x))}` : `\\approx ${nb(Math.round(Math.sqrt(x) * 100) / 100)}`);
            const dessin = D.map((p, j) => { const y = 78 + 104 * j; return T(0, y - 40, N[j], { t: 17, g: 700, a: 'start' }) + L(30, y, 290, y, { w: 1.6 }) + p.map((h, k) => (h ? rect(52 + 52 * k, y - 11 * h, 16, 11 * h, { fond: C.bleu, f: 0.4, c: C.bleu, w: 1.4 }) + T(60 + 52 * k, y - 6 - 11 * h, `0,${h}`, { t: 13, c: C.bleu }) : '') + T(60 + 52 * k, y + 17, t2(m - 2 + k), { t: 13 })).join(''); }).join('');
            const dit = D.map((p, j) => `Loi de ${N[j]} : ${p.map((h, k) => (h ? `P(${N[j]} = ${m - 2 + k}) = 0,${h}` : '')).filter(Boolean).join(' ; ')}.`).join(' ');
            return qcm({
              title: 'Comparer des écarts types sans calcul', skill: 'Relier l\'écart type à la dispersion autour de l\'espérance',
              statement: `Voici les diagrammes en bâtons de trois variables aléatoires. Elles ont la même espérance, $${m}$.${fig(`Trois diagrammes en bâtons, l'un sous l'autre. ${dit}`, dessin)}Laquelle a le **plus ${plusGrand ? 'grand' : 'petit'}** écart type ?`, bon: `$${N[i]}$`,
              faux: melange(N.filter((_, j) => j !== i)).map((n) => [`$${n}$`, `La hauteur des bâtons ne suffit pas : regarde aussi à quelle distance de $${m}$ ils sont. Compare la probabilité d'être loin de $${m}$ pour les trois variables.`]).concat([['Les trois écarts types sont égaux.', 'Elles ont la même espérance, mais leurs valeurs ne sont pas dispersées de la même façon autour de cette moyenne.']]),
              hint1: 'L\'écart type mesure la distance des valeurs à l\'espérance, en tenant compte des probabilités.', hint2: `Pour chaque diagramme, additionne les probabilités des deux valeurs les plus éloignées de $${m}$.`,
              solution: `Les valeurs les plus éloignées de $${m}$ sont $${m - 2}$ et $${m + 2}$. On additionne leurs probabilités. Plus cette somme est grande, plus les valeurs sont dispersées. Le calcul de $\\sigma$ le confirme.\n\n${tableau([['', `$${m - 2}$ ou $${m + 2}$`, '$\\sigma$'], ...D.map((p, j) => [`$${N[j]}$`, `$${dec((p[0] + p[4]) / 10)}$`, `$\\sqrt{${dec(v[j])}} ${sq(v[j])}$`])]).trim()}\n\nLe plus ${plusGrand ? 'grand' : 'petit'} écart type est celui de $${N[i]}$.`
            });
          }
        ],
        3: [
          () => { // affirmations sur une loi
            const l = cherche(() => { const p = pick([[0.1, 0.4, 0.3, 0.2], [0.5, 0.2, 0.2, 0.1], [0.2, 0.2, 0.5, 0.1], [0.3, 0.1, 0.2, 0.4], [0.2, 0.4, 0.1, 0.3], [0.4, 0.3, 0.1, 0.2]]); return tire([-6, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8, 10], 4).sort((x, y) => x - y).map((x, i) => [x, p[i]]); }, (t) => { const e = esp(t), x = t.map((u) => u[0]); return e !== 0 && x[0] < 0 && tous([e, som(x) / 4, esp(t) / 4, 0]) && Math.abs(e - som(x) / 4) > 0.3; });
            const E = esp(l), xs = l.map(([x]) => x), mode = l.reduce((s, t) => (t[1] > s[1] ? t : s))[0], i = rnd(1, 2), P = som(l.slice(i), ([, p]) => p), Ps = som(l.slice(i + 1), ([, p]) => p), a = pick([2, 3, 4]), b = rnd(1, 5), E2 = esp(l, (x) => x * x);
            const F = [
              () => { const v = Math.random() < 0.5; return { t: `$E(X) = ${dec(v ? E : ar(som(xs) / 4))}$`, v, p: `La somme des produits est $${l.map(([x, p], n) => (n ? plus(ar(x * p)).replace(/[\d.]+/, (z) => nb(+z)) : dec(x * p))).join(' ')} = ${dec(E)}$.` }; },
              () => { const w = Math.random() < 0.5 ? mode : pick(xs.filter((x) => x !== mode)); return { t: `La valeur la plus probable de $X$ est $${w}$`, v: w === mode, p: `La plus grande probabilité du tableau est $${dec(Math.max(...l.map(([, p]) => p)))}$ : c'est celle de $${mode}$.` }; },
              () => { const non = Math.random() < 0.5, m = Math.random() < 0.5; return { t: `$E(X)$ ${non ? 'n\'est pas' : 'est'} ${m ? 'la valeur la plus probable de $X$' : 'l\'une des quatre valeurs du tableau'}`, v: (m ? E === mode : xs.includes(E)) !== non, p: m ? `L'espérance vaut $${dec(E)}$, et la valeur la plus probable est $${mode}$.` : `L'espérance vaut $${dec(E)}$. $X$ peut valoir $${xs.join('$, $')}$.` }; },
              () => { const v = Math.random() < 0.5; return { t: `$P(X \\geqslant ${xs[i]}) = ${dec(v ? P : Ps)}$`, v, p: `La valeur $${xs[i]}$ convient : la probabilité est $${l.slice(i).map(([, p]) => dec(p)).join(' + ')} = ${dec(P)}$.` }; },
              () => { const v = Math.random() < 0.5; return { t: `$E(${a}X + ${b}) = ${dec(v ? a * E + b : a * (E + b))}$`, v, p: `Par linéarité, $E(${a}X + ${b}) = ${a} \\times ${par(E)} + ${b} = ${dec(a * E + b)}$.` }; },
              () => { const v = Math.random() < 0.5; return { t: `$E(X^2) = ${dec(v ? E2 : E * E)}$`, v, p: `On met les valeurs au carré, puis on additionne les produits : $E(X^2) = ${dec(E2)}$. Le carré de l'espérance est un autre nombre : $${par(E)}^2 = ${dec(E * E)}$.` }; }];
            const props = cherche(() => tire(F, 4).map((f) => f()), (t) => t.some((x) => x.v) && t.some((x) => !x.v));
            return multi({
              titre: 'Affirmations sur une loi', competence: 'Interpréter une loi et une espérance',
              sujet: `La loi de $X$ est donnée par ce tableau.\n\n${table(l).trim()}`, propositions: props,
              indice: 'Calcule d\'abord $E(X)$ avec le tableau, puis juge les affirmations une par une.', indice2: `$E(X) = ${produits(l)}$.`
            });
          },
          () => { // programme sur une loi
            const [x, n, k, r, faux] = cherche(() => {
              const X = tire([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8], 3).sort((u, w) => u - w), N = melange(pick([[5, 3, 2], [6, 3, 1], [4, 5, 1], [7, 2, 1], [4, 4, 2]])), v = rnd(0, 3), s = som(X, (u, i) => u * N[i]), t = som(X, (u, i) => u * u * N[i]), c = som(X, (u, i) => (u > X[1] - 1 ? N[i] : 0));
              const R = [s / 10, t / 10, t / 10 - (s / 10) * (s / 10), c / 10][v];
              return [X, N, v, R, [[s / 3, s / 10 / 3, s, som(X, (u, i) => Math.abs(u) * N[i]) / 10], [(s / 10) ** 2, s / 10, t, som(X, (u) => u * u) / 3], [t / 10, s / 10, t / 10 - s / 10, t / 10 + (s / 10) ** 2], [c, s / 10, 1 - c / 10, N[2] / 10]][v]];
            }, ([X, , v, R, f]) => String(R).length < 7 && !Number.isInteger(R) && R !== 0 && (v !== 3 || X[1] - X[0] > 1) && tous([R, ...f]) && Math.abs(R) !== 0.5);
            const q = [[`    s = s + x[i] * n[i]`], ['    s = s + x[i]**2 * n[i]'], ['    s = s + x[i] * n[i]', '    t = t + x[i]**2 * n[i]'], [`    if x[i] > ${x[1] - 1}:`, '        s = s + n[i]']][k], fin = k === 2 ? ['m = s / 10', 'print(t / 10 - m * m)'] : ['print(s / 10)'], M = (f) => faux[f];
            const l = x.map((u, i) => [u, n[i] / 10]), E = esp(l);
            return exo({
              title: 'Lire un programme sur une loi', skill: 'Reconnaître une espérance, une variance ou une probabilité dans un programme',
              statement: `Une urne contient $10$ jetons. La liste x donne les nombres inscrits sur les jetons, et la liste n le nombre de jetons qui portent chacun de ces nombres. On tire un jeton au hasard et on note $X$ le nombre inscrit.\n\n${programme([`x = [${x.join(', ')}]`, `n = [${n.join(', ')}]`, 's = 0', ...(k === 2 ? ['t = 0'] : []), 'for i in range(3):', ...q, ...fin], 'python')}Quel nombre ce programme affiche-t-il ?${DECIMAL}`, answer: dr(r),
              hint1: 'Suis la boucle pas à pas : note la valeur des variables après chaque passage.', hint2: 'Pour $i = 0$, x[0] et n[0] sont les premiers nombres des deux listes. Diviser par $10$ transforme les nombres de jetons en probabilités.',
              solution: [`La boucle additionne trois produits :\n\n$s = ${x.map((u, i) => `${par(u)} \\times ${n[i]}`).join(' + ')} = ${som(x, (u, i) => u * n[i])}$\n\nLe programme affiche $${dec(r)}$ : c'est l'espérance de $X$.`,
                `La boucle additionne trois produits :\n\n$s = ${x.map((u, i) => `${par(u)}^2 \\times ${n[i]}`).join(' + ')} = ${nb(som(x, (u, i) => u * u * n[i]))}$\n\nLe programme affiche $${dec(r)}$ : c'est $E(X^2)$, l'espérance du carré de $X$.`,
                `Après la boucle, $s = ${som(x, (u, i) => u * n[i])}$ et $t = ${som(x, (u, i) => u * u * n[i])}$. Donc $m = ${dec(E)}$ est l'espérance de $X$, et $t \\div 10 = ${dec(esp(l, (u) => u * u))}$ est $E(X^2)$.\n\nLe programme affiche $${dec(esp(l, (u) => u * u))} - ${par(E)}^2 = ${dec(r)}$ : c'est la variance de $X$.`.replace(/- \(?(-?[\d.]+)\)?\^2/, (z, y) => `- ${y < 0 ? `(${dec(+y)})` : dec(+y)}^2`),
                `Le test est vrai pour les nombres $${x[1]}$ et $${x[2]}$. La boucle additionne les nombres de jetons : $s = ${n[1]} + ${n[2]} = ${n[1] + n[2]}$. Le programme affiche $${dec(r)}$ : c'est $P(X > ${x[1] - 1})$.`][k],
              fautes: [[['Le programme divise par $10$, le nombre de jetons, et non par le nombre de valeurs.', 0], ['Tu as divisé par $3$ en plus. Relis la dernière ligne : une seule division est faite.', 1], ['C\'est la valeur de s. Le programme affiche s divisé par $10$.', 2], ['Vérifie les signes : un nombre négatif fait diminuer s.', 3]],
                [['Tu as calculé le carré de l\'espérance. Ici, chaque valeur est mise au carré avant d\'être multipliée.', 0], ['Tu as oublié le carré : en Python, ** désigne une puissance.', 1], ['C\'est la valeur de s. Le programme affiche s divisé par $10$.', 2], ['Tu n\'as pas tenu compte des nombres de jetons : chaque carré est multiplié par n[i].', 3]],
                [['Tu as calculé t divisé par $10$. Il reste à soustraire le carré de m.', 0], ['C\'est la valeur de m. Relis ce qui est écrit dans print.', 1], ['Tu as soustrait m. Le programme soustrait m multiplié par lui-même.', 2], ['Tu as ajouté le carré de m. Relis l\'opération écrite dans print.', 3]],
                [['C\'est la valeur de s. Le programme affiche s divisé par $10$.', 0], ['Tu as calculé l\'espérance. Ici, la boucle additionne seulement des nombres de jetons.', 1], ['Tu as compté les jetons pour lesquels le test est faux.', 2], ['Tu n\'as gardé qu\'une valeur. Fais le test pour chaque nombre de la liste x.', 3]]][k].map(([m, f]) => ({ a: ar(M(f)) === 0 ? '0' : Math.abs(ar(M(f)) - M(f)) < 1e-9 ? dr(M(f)) : M(f).toFixed(2).replace('.', ','), m }))
            });
          },
          () => { // travail d'élève à contrôler
            const p = prenom(), f = rnd(1, 4), r2 = (x) => Math.round(x * 100) / 100;
            const [l, E, E2, V, S] = cherche(() => {
              const t = tire([1, 2, 3, 4, 5, 6], 2).sort((x, y) => x - y), u = [[-rnd(1, 5), 0], [t[0], 0], [t[1], 0]].map(([x], i, _, w = null) => [x, w]), q = pick([[0.5, 0.3, 0.2], [0.3, 0.5, 0.2], [0.6, 0.3, 0.1], [0.2, 0.4, 0.4], [0.4, 0.4, 0.2], [0.1, 0.6, 0.3]]), L = u.map(([x], i) => [x, q[i]]);
              const e = f === 1 ? som(L, ([x, y]) => Math.abs(x) * y) : esp(L), e2 = f === 2 ? pick([som(L, ([x, y]) => 2 * x * y), som(L, ([x, y]) => x * Math.abs(x) * y)]) : esp(L, (x) => x * x), v = f === 3 ? pick([ar(e2 - e), ar(e2 + e * e)]) : ar(e2 - e * e);
              return [L, e, e2, v, f === 4 ? r2(v / 2) : r2(Math.sqrt(v))];
            }, ([L, e, e2, v, s]) => { const vE = esp(L), v2 = esp(L, (x) => x * x); return v > 0.5 && ![0, 1, 2].includes(Math.abs(vE)) && ![0, 1].includes(e) && Math.abs(v - 4) > 0.5 && (f !== 1 || e !== vE) && (f !== 2 || e2 !== v2) && e2 > 0 && Math.abs(s - ar(Math.sqrt(v))) > (f === 4 ? 0.1 : 1e-5) && Math.abs(v2 - vE * vE) > 0.5; });
            const st = l.map(([x]) => x), fauxCarre = f === 2 && E2 !== som(l, ([x, y]) => 2 * x * y);
            const pourquoi = [`le produit $${par(st[0])} \\times ${dec(l[0][1])}$ est négatif. La somme juste est $E(X) = ${dec(esp(l))}$`, fauxCarre ? `le carré de $${st[0]}$ est positif : $(${st[0]})^2 = ${st[0] ** 2}$. La somme juste est $E(X^2) = ${dec(esp(l, (x) => x * x))}$` : `il faut mettre les valeurs au carré, et non les multiplier par $2$. La somme juste est $E(X^2) = ${dec(esp(l, (x) => x * x))}$`, `la formule de König-Huygens soustrait le **carré** de $E(X)$`, 'l\'écart type est la racine carrée de la variance, pas sa moitié'][f - 1];
            const vE = esp(l), vF = esp(l, (x) => x * x), vV = ar(vF - vE * vE), car = (x) => `${x < 0 ? `(${dec(x)})` : dec(x)}^2`;
            return exo({
              title: 'Trouver l\'erreur dans un calcul de variance', skill: 'Contrôler un calcul de variance et d\'écart type', placeholder: 'Numéro de la ligne',
              statement: `La loi de $X$ est donnée par ce tableau.\n\n${table(l).trim()}\n\n${p.nom} calcule son écart type.\n\n**Ligne 1** : $E(X) = ${dec(E)}$\n\n**Ligne 2** : $E(X^2) = ${dec(E2)}$\n\n**Ligne 3** : $V(X) = ${dec(V)}$\n\n**Ligne 4** : $\\sigma(X) \\approx ${dec(S)}$\n\nCe travail contient une erreur. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`, answer: String(f),
              hint1: 'Refais chaque ligne, dans l\'ordre, à partir du tableau puis des résultats déjà écrits.', hint2: 'Écris le détail de chaque calcul : les signes, les carrés, la soustraction, la racine carrée.',
              solution: `La première ligne fausse est la **ligne ${f}** : ${pourquoi}.\n\n**Travail corrigé.** $E(X) = ${dec(vE)}$ et $E(X^2) = ${dec(vF)}$.\n\n$V(X) = ${dec(vF)} - ${car(vE)} = ${dec(vV)}$, donc $\\sigma(X) ${ar(Math.sqrt(vV)) === r2(Math.sqrt(vV)) ? '=' : '\\approx'} ${dec(r2(Math.sqrt(vV)))}$.`,
              fautes: [{ a: [1, 2, 3, 4].filter((i) => i !== f).map(String), m: 'Refais le calcul de cette ligne à partir des nombres écrits au-dessus, puis fais de même avec chacune des autres lignes.' }]
            });
          },
          () => { // garantie : prix = coût moyen + bénéfice
            const [obj, a1, c1, a2, c2, q1, q2] = pick([['un téléphone', 'un écran cassé', [120, 150, 180], 'un appareil à remplacer', [400, 450, 500], [6, 8, 10], [1, 2, 3]], ['un lave-linge', 'une petite réparation', [80, 90, 110], 'un moteur à changer', [250, 300, 350], [5, 6, 8], [2, 3, 4]], ['un vélo électrique', 'une réparation du câblage', [60, 80, 90], 'une batterie à remplacer', [400, 450, 550], [8, 10, 12], [2, 3, 4]]]);
            const [A, B, p, q, g] = cherche(() => [pick(c1), pick(c2), pick(q1) / 100, pick(q2) / 100, pick([4, 5, 6, 8, 10, 12])], ([x, y, u, w, z]) => tous([x * u + y * w, x * u, y * w, z, x * u + y * w - z, x * u + y * w + z, x * u + z, y * w + z, (x + y) * (u + w)]));
            const E = ar(A * p + B * q), inv = Math.random() < 0.4, prix = ar(E + g);
            return exo({
              title: 'Fixer le prix d\'une garantie', skill: 'Utiliser une espérance dans une décision',
              statement: `Un magasin vend une garantie d'un an pour ${obj}. Il paie alors les réparations à la place du client. D'après ses statistiques, pour un client :\n\n${tableau([['Panne', 'Coût', 'Probabilité'], [a1, `$${A}$ €`, `$${dec(p)}$`], [a2, `$${B}$ €`, `$${dec(q)}$`], ['aucune', '$0$ €', `$${dec(1 - p - q)}$`]]).trim()}\n\n${inv ? `La garantie est vendue $${dec(prix)}$ €. Combien d'euros le magasin gagne-t-il en moyenne par garantie ?` : `À quel prix, en euros, doit-il vendre cette garantie pour gagner en moyenne $${g}$ € par client ?`}`, answer: dr(inv ? g : prix),
              hint1: 'Combien les réparations coûtent-elles en moyenne au magasin, pour un client ?', hint2: `Le coût moyen est $${A} \\times ${dec(p)} + ${B} \\times ${dec(q)}$ euros.`,
              solution: `Le coût moyen des réparations est $${A} \\times ${dec(p)} + ${B} \\times ${dec(q)} = ${dec(E)}$ € par client.\n\n${inv ? `Le magasin garde en moyenne $${dec(prix)} - ${dec(E)} = ${g}$ € par garantie.` : `Pour gagner $${g}$ € en moyenne, il vend la garantie $${dec(E)} + ${g} = ${dec(prix)}$ €.`}\n\nPour un client donné, il peut perdre de l'argent. Sur un grand nombre de clients, il en gagne.`,
              fautes: (inv ? [{ a: dr(E), m: 'C\'est le coût moyen des réparations. On cherche ce que le magasin garde une fois ce coût payé.' }, { a: dr(prix - A * p), m: 'Tu n\'as retiré qu\'une seule sorte de panne. Le coût moyen tient compte des deux.' }, { a: dr(prix - B * q), m: 'Tu n\'as retiré qu\'une seule sorte de panne. Le coût moyen tient compte des deux.' }] : [{ a: dr(E), m: 'À ce prix, le magasin rembourserait en moyenne tout ce qu\'il encaisse : il ne gagnerait rien.' }, { a: dr(E - g), m: 'Tu as retiré le bénéfice voulu. À ce prix, le magasin perdrait de l\'argent en moyenne.' }, { a: [dr(A * p + g), dr(B * q + g)], m: 'Tu n\'as compté qu\'une seule sorte de panne. Le coût moyen tient compte des deux.' }]).concat([{ a: [dr((A + B) / 2), dr(ar((A + B) / 2 + g))], m: 'La plupart des clients n\'ont aucune panne. Le coût moyen tient compte des probabilités.' }])
            });
          }
        ],
        4: [
          () => { // deux probabilités inconnues
            const [l, i, j] = cherche(() => { const x = tire([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 8, 10], 4).sort((u, v) => u - v), c = tire([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3), d = 20 - som(c); return [x.map((u, k) => [u, ar([...c, d][k] / 20)]), ...tire([0, 1, 2, 3], 2)]; }, ([t, u, v]) => t.every(([, p]) => p > 0) && u < v && tous(t.map(([, p]) => p)) && t[u][0] * t[v][0] !== 0 && Math.abs(t[u][0]) !== Math.abs(t[v][0]));
            const E = esp(l), [x, p] = l[i], [y, q] = l[j], s = ar(p + q), K = ar(x * p + y * q), qui = Math.random() < 0.5 ? 'p' : 'q', bon = qui === 'p' ? p : q, coef = (c, v) => `${c === 1 ? '' : c === -1 ? '-' : c}${v}`, coef2 = (c, v) => (Math.abs(c) === 1 ? `${c < 0 ? '-' : '+'} ${v}` : `${plus(c)}${v}`);
            return exo({
              title: 'Deux probabilités manquantes', skill: 'Traduire une loi par un système de deux équations',
              statement: `La loi de $X$ est donnée par ce tableau, où $p$ et $q$ sont deux nombres inconnus.\n\n${table(l.map(([u, v], k) => [u, k === i ? 'p' : k === j ? 'q' : v])).trim()}\n\nOn sait que $E(X) = ${dec(E)}$. Calculer $${qui}$.${DECIMAL}`, answer: dr(bon),
              hint1: 'Deux inconnues demandent deux équations. Que sait-on de la somme des probabilités ?', hint2: `La somme donne $p + q = ${dec(s)}$. L'espérance donne une seconde équation.`,
              solution: `La somme des probabilités vaut $1$, donc $p + q = ${dec(s)}$.\n\nL'espérance donne $${coef(x, 'p')} ${coef2(y, 'q')} = ${dec(K)}$, une fois retirés les deux produits connus.\n\nOn remplace $p$ par $${dec(s)} - q$ : on obtient $${dec(ar(x * s))} ${coef2(y - x, 'q')} = ${dec(K)}$, donc $q = ${dec(q)}$ et $p = ${dec(p)}$.\n\nLa probabilité demandée est $${qui} = ${dec(bon)}$.`,
              fautes: [{ a: dr(qui === 'p' ? q : p), m: 'C\'est la valeur de l\'autre inconnue. Relis la question et le tableau.' }, { a: dr(s), m: 'C\'est la somme des deux probabilités inconnues. Il reste à utiliser l\'espérance.' }, { a: dr(s / 2), m: 'Rien ne dit que les deux probabilités sont égales. Utilise la valeur de l\'espérance.' }]
            });
          },
          () => { // prix qui rend l'espérance maximale
            const [obj, Ms, cs] = pick([['un bracelet fait main', [10, 20, 25], [1, 5]], ['une affiche', [20, 25], [2, 6]], ['un sac en tissu', [20, 25, 40], [3, 8]], ['une lampe en bois', [50, 100], [10, 24]]]), M = pick(Ms), c = cherche(() => rnd(cs[0], cs[1]), (x) => 3 * x < 2 * M && 4 * x !== M && 3 * x !== M && 2 * x !== M), x = (M + c) / 2, benef = Math.random() < 0.35, B = ar((M - c) ** 2 / (4 * M));
            const k = ar(1 / M), facteur = `1 - ${dec(k)}x`;
            return exo({
              title: 'Fixer le prix qui rapporte le plus', skill: 'Étudier une espérance qui dépend d\'un paramètre',
              statement: `Fabriquer ${obj} coûte $${c}$ € à une artisane. Elle le vend $x$ euros, avec $${c} \\leqslant x \\leqslant ${M}$, et le fabrique seulement quand un visiteur l'achète. Elle estime qu'un visiteur l'achète avec la probabilité $${facteur}$. On note $B$ le bénéfice réalisé avec un visiteur, en euros.\n\n${benef ? `Quelle est la plus grande valeur possible de $E(B)$ ? *Arrondir au centime si nécessaire.*` : 'Pour quel prix $x$ l\'espérance $E(B)$ est-elle maximale ?'}`.replace(/une affiche(.*?)Elle le vend(.*?)et le fabrique(.*?)l'achète\. Elle/s, (z, u, v, w) => `une affiche${u}Elle la vend${v}et la fabrique${w}l'achète. Elle`).replace(/une lampe en bois(.*?)Elle le vend(.*?)et le fabrique/s, (z, u, v) => `une lampe en bois${u}Elle la vend${v}et la fabrique`), answer: benef ? rep(Math.round(B * 100) / 100) : rep(x),
              hint1: 'Quelles sont les deux valeurs possibles de $B$, et avec quelles probabilités ?', hint2: `$E(B) = (x - ${c})(${facteur})$. C'est un trinôme : où est son maximum ?`,
              solution: `Si le visiteur achète, $B = x - ${c}$ ; sinon, $B = 0$. Donc :\n\n$E(B) = (x - ${c})(${facteur})$\n\nCe trinôme a pour racines $${c}$ et $${M}$, et son coefficient de $x^2$ est négatif. Il est donc maximal au milieu des racines : $x = \\dfrac{${c} + ${M}}{2} = ${dec(x)}$ €.\n\nLe bénéfice moyen vaut alors $${dec(x - c)} \\times ${dec(1 - x / M)} ${Math.round(B * 100) / 100 === B ? '=' : '\\approx'} ${dec(Math.round(B * 100) / 100)}$ € par visiteur.${benef ? '' : `\n\nLe prix cherché est $${dec(x)}$ €.`}`,
              fautes: benef ? [{ a: rep(x), m: 'C\'est le prix qui convient. On demande l\'espérance du bénéfice obtenue avec ce prix.' }, { a: rep(x - c), m: 'C\'est le bénéfice quand le visiteur achète. Il faut tenir compte de la probabilité qu\'il achète.' }, { a: rep(M / 4), m: 'Tu as peut-être oublié de retirer le coût de fabrication du prix de vente.' }]
                : [{ a: rep(M / 2), m: 'Ce prix rend maximale la somme encaissée. Le bénéfice tient compte aussi du coût de fabrication.' }, { a: rep((M - c) / 2), m: 'Le maximum est au milieu des deux racines. Pour trouver un milieu, on additionne les deux nombres, puis on divise par $2$.' }, { a: String(M), m: 'À ce prix, la probabilité de vendre est nulle.' }, { a: String(c), m: 'À ce prix, le bénéfice est nul à chaque vente.' }]
            });
          },
          () => { // somme de dés, linéarité
            const [f, n, k] = cherche(() => [tire([4, 6, 8, 10, 12], 2), [rnd(1, 4), rnd(1, 3)], pick([1, 1, 2, 0.5, 3])], ([[u, w], [a, b], e]) => a + b > 2 && e * (u + w + 2) !== a * (u + 1) + b * (w + 1)), m = f.map((x) => (x + 1) / 2), S = n[0] * m[0] + n[1] * m[1], R = ar(k * S), de = (i) => `$${n[i]}$ ${pl(n[i], 'dé équilibré', 'dés équilibrés')} à $${f[i]}$ faces`, rec = { 1: 'la somme', 2: 'le double de la somme', 0.5: 'la moitié de la somme', 3: 'le triple de la somme' }[k];
            const mise = Math.random() < 0.6, z = cherche(() => Math.round(R) + pick([-3, -2, -1, 1, 2, 3]), (t) => t > 0 && t !== R && 2 * t !== R);
            const err = [{ v: k * (n[0] * f[0] + n[1] * f[1]) / 2, m: `La moyenne des nombres de $1$ à $${f[0]}$ n'est pas $${dec(f[0] / 2)}$. Calcule-la en les additionnant tous, et de même pour l'autre sorte de dé.` }, { v: k * (m[0] + m[1]), m: 'Tu as compté un seul dé de chaque sorte. Chaque dé ajoute sa propre espérance.' }, { v: S, m: `C'est l'espérance de la somme des dés. Relis ce que reçoit le joueur.` }, { v: k * (n[0] * f[0] + n[1] * f[1]), m: 'C\'est la plus grande somme possible. On cherche une moyenne.' }].filter((e) => ar(e.v) !== R);
            return exo({
              title: 'Espérance d\'une somme de dés', skill: 'Utiliser la linéarité de l\'espérance',
              statement: `Les faces d'un dé à $n$ faces sont numérotées de $1$ à $n$. On lance ${de(0)} et ${de(1)}. On reçoit, en euros, ${rec} des nombres obtenus.\n\n${mise ? 'Quelle mise, en euros, rend ce jeu équitable ?' : `La mise est de $${z}$ €. Calculer l'espérance du gain algébrique, en euros.`}`, answer: dr(mise ? R : R - z),
              hint1: 'Inutile de chercher la loi de la somme : utilise l\'espérance de chaque dé.', hint2: `Pour un dé à $${f[0]}$ faces, l'espérance est la moyenne des nombres de $1$ à $${f[0]}$, soit $${dec(m[0])}$.`,
              solution: `L'espérance d'un dé à $${f[0]}$ faces est $${dec(m[0])}$, et celle d'un dé à $${f[1]}$ faces est $${dec(m[1])}$ : ce sont les moyennes de leurs numéros.\n\nPar linéarité, la somme a pour espérance $${n.map((x, i) => (x === 1 ? '' : `${x} \\times `) + dec(m[i])).join(' + ')} = ${dec(S)}$.${k === 1 ? '' : `\n\nLe joueur reçoit donc en moyenne $${dec(k)} \\times ${dec(S)} = ${dec(R)}$ €.`}\n\n${mise ? `Le jeu est équitable avec une mise de $${dec(R)}$ €.` : `L'espérance du gain algébrique est $${dec(R)} - ${z} = ${dec(R - z)}$ : le jeu est ${R > z ? 'favorable' : 'défavorable'} au joueur.`}`,
              fautes: (mise ? [] : [{ a: dr(R), m: 'C\'est l\'espérance de la somme reçue. Il reste à tenir compte de la mise.' }, { a: dr(z - R), m: 'Tu as calculé la mise moins la somme reçue. Le gain algébrique du joueur est la somme reçue moins la mise.' }]).concat(err.map((e) => ({ a: dr(mise ? e.v : e.v - z), m: e.m })))
            });
          },
          () => { // la seconde étape dépend de la première
            const t = rnd(0, 2), p = pick([0.6, 0.7, 0.8, 0.9]), q = ar(1 - p), H = p2();
            function p2() { return cherche(() => [pick([0.3, 0.4, 0.6, 0.7]), rnd(3, 8), pick([10, 12, 15, 20])], ([u, g, h]) => h > g + 1 && u !== p); }
            const [u, g, h] = H, sujet = [
              `Une basketteuse tire un premier lancer franc. Si elle le réussit, elle marque $1$ point et a droit à un second lancer, qui vaut aussi $1$ point. Sinon, elle s'arrête. Elle réussit chaque lancer avec la probabilité $${dec(p)}$, et les lancers sont indépendants. On note $X$ le nombre de points marqués.`,
              `Pour joindre un service, on appelle au plus $3$ fois, et on s'arrête dès que quelqu'un répond. À chaque appel, quelqu'un répond avec la probabilité $${dec(p)}$, et les appels sont indépendants. On note $X$ le nombre d'appels passés.`,
              `Dans un jeu télévisé, un candidat qui échoue à la première épreuve ne reçoit rien. S'il la réussit, il passe la seconde : il reçoit $${h}$ € s'il la réussit aussi, et $${g}$ € sinon. Il réussit la première épreuve avec la probabilité $${dec(p)}$, puis la seconde avec la probabilité $${dec(u)}$. On note $X$ la somme reçue, en euros.`][t];
            const loi = [[[0, q], [1, ar(p * q)], [2, ar(p * p)]], [[1, p], [2, ar(q * p)], [3, ar(q * q)]], [[0, q], [g, ar(p * (1 - u))], [h, ar(p * u)]]][t], E = esp(loi);
            const A = [arbre([{ nom: 'R', p: t2(p), suites: [{ nom: 'R', p: t2(p) }, { nom: '!R', p: t2(q) }] }, { nom: '!R', p: t2(q) }]), '', arbre([{ nom: 'R', p: t2(p), suites: [{ nom: 'S', p: t2(u) }, { nom: '!S', p: t2(1 - u) }] }, { nom: '!R', p: t2(q) }])][t];
            const detail = [`$P(X = 0) = ${dec(q)}$\n\n$P(X = 1) = ${dec(p)} \\times ${dec(q)} = ${dec(p * q)}$\n\n$P(X = 2) = ${dec(p)}^2 = ${dec(p * p)}$`, `$P(X = 1) = ${dec(p)}$ et $P(X = 2) = ${dec(q)} \\times ${dec(p)} = ${dec(p * q)}$. Le troisième appel est passé dès que les deux premiers échouent : $P(X = 3) = ${dec(q)}^2 = ${dec(q * q)}$.`, `$P(X = 0) = ${dec(q)}$\n\n$P(X = ${g}) = ${dec(p)} \\times ${dec(1 - u)} = ${dec(p * (1 - u))}$\n\n$P(X = ${h}) = ${dec(p)} \\times ${dec(u)} = ${dec(p * u)}$`][t];
            const err = [[[2 * p, 'Tu as compté deux lancers à chaque fois. Le second n\'a lieu que si le premier est réussi.'], [p * p, 'C\'est la probabilité de marquer deux points. L\'espérance additionne toutes les valeurs, multipliées par leurs probabilités.'], [2 * p * p, 'Tu as oublié le cas où elle marque un seul point.'], [p + 2 * p * p, 'La probabilité de marquer exactement $1$ point tient compte de l\'échec au second lancer.']],
              [[p + 2 * q * p + 3 * q * q * p, 'Tu as oublié un cas : le troisième appel est passé même si personne ne répond.'], [p + 2 * q * p, 'Tu as oublié le cas où l\'on passe trois appels.'], [2, 'Les trois valeurs de $X$ n\'ont pas la même probabilité.'], [p + 2 * p + 3 * p, 'Un deuxième appel n\'a lieu que si le premier a échoué : sa probabilité tient compte de cet échec.']],
              [[u * h + (1 - u) * g, 'Tu as fait comme si la première épreuve était toujours réussie.'], [p * u * h, 'Tu as oublié le cas où le candidat échoue à la seconde épreuve.'], [p * g + p * u * h, 'La somme la plus petite n\'est reçue que si la seconde épreuve est ratée : cette condition a aussi une probabilité.'], [(g + h) / 3, 'Les trois sommes possibles n\'ont pas la même probabilité.']]][t].filter(([x]) => ar(x) !== E);
            return exo({
              title: 'Jeu en deux étapes', skill: 'Déterminer une loi avec un arbre, puis calculer une espérance',
              statement: `${sujet}\n\nCalculer $E(X)$.${DECIMAL}`, answer: dr(E),
              hint1: 'Quelles valeurs $X$ peut-elle prendre ? Dessine un arbre et note la valeur de $X$ au bout de chaque chemin.', hint2: ['La seconde étape n\'existe que d\'un côté de l\'arbre.', 'Un deuxième appel n\'a lieu qu\'après un échec.', 'La seconde étape n\'existe que d\'un côté de l\'arbre.'][t] + ' Le long d\'un chemin, on multiplie les probabilités.',
              solution: `${t === 1 ? 'On donne d\'abord la loi de $X$.' : `On note $R$ la réussite de la première étape${t === 0 ? ', puis de la seconde' : ' et $S$ celle de la seconde'}.${A}`}\n\n${detail}\n\n${t === 1 ? '' : 'La valeur $0$ donne un produit nul. '}On obtient :\n\n$E(X) = ${loi.filter(([x]) => x).map(([x, y]) => `${x} \\times ${dec(y)}`).join(' + ')} = ${dec(E)}$\n\n${['En moyenne, elle marque', 'En moyenne, on passe', 'En moyenne, le candidat reçoit'][t]} $${dec(E)}$ ${['point', 'appel', '€'][t]}${t < 2 && E >= 2 ? 's' : ''}${t === 2 ? '' : ' par série'}.`,
              fautes: err.map(([x, m]) => ({ a: dr(x), m }))
            });
          }
        ]
      };
    }
  });
})();
