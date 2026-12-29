/**
 * TA7 (Terminale spécialité, Calcul intégral) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/TA7.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, nb, fr, par, plus, poly, rep, exo, qcm, multi, ordre, programme } = G.atelier;
  const { C, repere, polygone, rect } = G.atelierFigures;
  /** I(0, 2, 'x^2') : intégrale écrite en grand */
  const bornes = (a, b) => [a, b].map((t) => (String(t) === '1' ? '{{1}}' : String(t).length > 1 ? `{${t}}` : t)).join('^'); // {{1}} : une borne, pas une puissance 1
  const I = (a, b, f, d = 'x') => `\\displaystyle\\int_${bornes(a, b)} ${f}\\,d${d}`;
  const E = (k) => `e^{${poly([k, 0])}}`;
  const pas = (a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
  /** Domaine entre la courbe de f et l'axe des abscisses (ou la courbe de g), de a à b */
  const zone = ({ X, Y }, f, a, b, c = C.bleu, g = () => 0) => polygone([...pas(a, b).map((x) => [X(x), Y(f(x))]), ...pas(a, b).reverse().map((x) => [X(x), Y(g(x))])], { fond: c, f: 0.25, w: 0 });
  const COUPLE = (ex) => `\n\n*Écrire le couple, par exemple ${ex}.*`;

  /** Erreurs fréquentes des anciens types : [[valeur ou texte faux, message], …] */
  const fautes = (q, o) => {
    const s = q.statement, m = (re) => (s.match(re) || []).slice(1), x = (n, d = 1) => (d < 0 ? o.fraction(-n, -d) : o.fraction(n, d)), N = (String(q.answer).match(/-?\d+(?:[.,]\d+)?/g) || []).map((v) => +v.replace(',', '.'));
    const [lo, hi] = m(/\\int_\{(-?\d+)\}\^\{(-?\d+)\}/).map(Number), un = (t) => (t === '' || t === undefined ? 1 : t === '-' ? -1 : +t);
    /** Points d'une ligne brisée : ordonnées lues dans la description de la figure */
    const figure = (s.match(/aria-label="([^"]*)"/) || ['', ''])[1].replace(/−/g, '-'), points = (t) => [...t.matchAll(/\((-?\d+) ; (-?\d+)\)/g)].map((p) => +p[2]);
    const trap = (y) => y.slice(1).reduce((t, v, i) => t + (v + y[i]) / 2, 0), somme = (y) => y.reduce((t, v) => t + v, 0);
    /** Choix d'un QCM lu comme αX + β, où X est l'exponentielle ou le logarithme de l'énoncé : [α, β] */
    const lu = (t) => {
      let k = 1, f, v = String(t).replace(/[$\s]/g, '').split('=').pop().replace(/e(\^\{?-?\d+\}?)?|\\ln\(\d+\)/g, 'X');
      if ((f = v.match(/^(-?)\\d?frac\{(.+)\}\{(\d+)\}$/))) [k, v] = [(f[1] ? -1 : 1) / f[3], f[2]]; else if ((f = v.match(/^(-?\d+)\((.+)\)$/))) [k, v] = [+f[1], f[2]];
      const r = [0, 0], reste = v.replace(/([+-]?)(\d*)(X?)/g, (tout, g, n, X) => { if (!n && !X) return tout; r[X ? 0 : 1] += k * (g === '-' ? -1 : 1) * (n || 1); return ''; });
      return reste ? [NaN, NaN] : r;
    };
    /** Un QCM reçoit la même liste : chaque valeur y est cherchée parmi les choix */
    const de = (rappel, liste) => {
      if (!q.options) return liste;
      const cible = (a) => { const v = String(a).replace(/[()]/g, '').split(';').map((t) => { const [n, d = 1] = t.replace(',', '.').split('/').map(Number); return n / d; }); return v.length > 1 ? v : [0, v[0]]; };
      return [...liste.flatMap(([l, msg]) => [].concat(l).flatMap((a) => { const [n, p] = cible(a); return q.options.filter((t) => { const [u, v] = lu(t); return Math.abs(u - n) + Math.abs(v - p) < 1e-9; }).map((t) => [t, msg]); })), [/./, rappel]];
    };
    const SIGNE = 'Regarde le signe devant la nouvelle intégrale : la formule est $\\int u\'v = [uv] - \\int uv\'$.', BAS = 'As-tu oublié la borne du bas ? On calcule $F(b) - F(a)$, et ici $F(a)$ n\'est pas nul.';
    switch (q.title) {
      case 'Calcul d\'une intégrale par primitive': {
        const R = 'Dérive ta primitive pour la contrôler, puis calcule $F(b) - F(a)$ avec des parenthèses.', [c] = m(/\} (-?\d*)x\^2 \\, dx/);
        if (c !== undefined) { const k = un(c), b = hi; return de(R, [[x(k * b ** 3), 'La puissance est bonne, mais il manque une division : la dérivée de $x^3$ est $3x^2$.'], [x(k * b * b), 'Tu as remplacé $x$ dans $f(x)$. Il faut d\'abord chercher une primitive de $f$.'], [x(2 * k * b), 'Tu as dérivé $f$. Pour une intégrale, on cherche une primitive : l\'exposant augmente.'], [x(k * b ** 3, 2), 'On divise par le nouvel exposant, celui de $x^3$.']]); }
        const [e = ''] = m(/\} \((.*?)\) \\, dx/), [, a, , p] = e.replace(/\s/g, '').match(/^(-?\d*)x(([+-]\d+))?$/) || [], k = un(a), r = +(p || 0), F = (t) => k * t * t / 2 + r * t;
        return de(R, [
          [x(k * (hi - lo)), 'C\'est $f(b) - f(a)$. Il faut d\'abord chercher une primitive $F$, puis calculer $F(b) - F(a)$.'], [x(2 * F(hi), 2), BAS],
          [x(2 * (F(hi) + F(lo)), 2), 'Tu as ajouté les deux valeurs de la primitive. On les soustrait : $F(b) - F(a)$, avec des parenthèses.'],
          [x(k * (hi * hi - lo * lo) + r * (hi - lo)), 'Il manque une division : la dérivée de $x^2$ est $2x$, et non $x$.']]);
      }
      case 'Intégrale par la relation de Chasles': {
        const [u, v] = [...s.matchAll(/\\mathrm\{d\}x = (-?\d+)/g)].map((t) => +t[1]), bornes = [...s.matchAll(/\\int_\{(-?\d+)\}\^\{(-?\d+)\}/g)].map((t) => [+t[1], +t[2]]), envers = bornes[2] && bornes[2][0] > bornes[2][1], tout = bornes[1] && bornes[0][0] === bornes[1][0];
        return [
          [String(u + v), envers ? 'Regarde l\'ordre des bornes demandées : échanger les bornes change le signe.' : 'Tu as ajouté les deux intégrales. Place les bornes sur une droite : l\'une des deux intégrales porte sur tout l\'intervalle.'],
          [[String(u - v), String(v - u)], tout ? 'Soustraire est la bonne idée, mais dans l\'autre ordre : pars de l\'intégrale sur tout l\'intervalle, et enlève celle de la partie connue.' : 'Tu as soustrait les deux intégrales données. Place les trois bornes sur une droite : quel intervalle est coupé en deux ?']];
      }
      case 'Intégrale lue comme une aire sous une ligne brisée': case 'Valeur moyenne lue sur une ligne brisée': {
        const y = points(figure), n = y.length - 1, moy = /moyenne/.test(q.title);
        return [
          ...(moy ? [[x(2 * trap(y), 2), 'C\'est l\'intégrale. Pour une valeur moyenne, on la divise encore par la longueur de l\'intervalle.'], [x(somme(y), n + 1), 'Tu as fait la moyenne des ordonnées des points. Entre deux points, la fonction varie : passe par les aires.'], [x(2 * trap(y), 2 * (n + 1)), 'Tu as divisé par le nombre de points. La longueur de l\'intervalle est la différence des bornes.'], [x(y[0] + y[n], 2), 'Tu as fait la moyenne des valeurs aux deux bornes. Il faut tenir compte de toute la courbe.']]
            : [[String(somme(y)), 'Tu as additionné les ordonnées des points. L\'intégrale est une aire : découpe le domaine en bandes de largeur $1$.']]),
          ...(moy ? [] : [[[String(somme(y) - y[n]), String(somme(y) - y[0])], 'Tu as compté des rectangles. Le haut de certaines bandes est oblique : ce sont des trapèzes ou des triangles.']])];
      }
      case 'Intégrale d\'une fonction en escalier': {
        const P = [...figure.matchAll(/= (-?\d+) pour x dans \](-?\d+) ; (-?\d+)\[/g)].map((t) => t.slice(1).map(Number)), l = P.length ? P[P.length - 1][2] - P[0][1] : 0;
        return [[String(somme(P.map((t) => t[0]))), 'Tu as additionné les hauteurs. Pour une aire, chaque hauteur se multiplie par la largeur de son rectangle.'], [String(l), 'C\'est la longueur de l\'intervalle. L\'intégrale est l\'aire du domaine colorié.']];
      }
      case 'Intégrale de l\'exponentielle': {
        const [k, a] = [un(m(/\} (-?\d*)e\^\{x\}/)[0]), +m(/\\ln\((\d+)\)/)[0]];
        return de('Reprends $F(b) - F(a)$ avec $F = f$ ici, puis simplifie $e^{\\ln(a)}$ et $e^0$.', [
          [String(k * a), 'As-tu oublié la borne $0$ ? La primitive n\'y est pas nulle, car $e^0 = 1$.'], [String(k * (a + 1)), 'Les deux valeurs sont calculées, mais tu les as ajoutées : on calcule $F(b) - F(a)$.'],
          [String(-k * (a - 1)), 'Tu as calculé $F(a) - F(b)$. La borne du haut vient en premier.'], [String(k * (Math.round(Math.exp(a)) - 1)), `Tu as remplacé la borne $\\ln(${a})$ par $${a}$. Simplifie plutôt $e^{\\ln(${a})}$.`], [String(k * (a - 2)), 'Relis la valeur de $e^0$ : ce n\'est pas $0$, et ce n\'est pas $2$.']]);
      }
      case 'Valeur moyenne d\'une fonction': {
        const [p] = m(/f\(x\) = x\^2( [+-] \d+)?\$/).map((t) => +(t || '0').replace(/ /g, '')), [b] = m(/\[0 ; (\d+)\]/).map(Number);
        return de('La valeur moyenne est l\'intégrale divisée par la longueur de l\'intervalle. Contrôle aussi ta primitive de $x^2$.', [
          [x(b ** 3 + 3 * p * b, 3), 'C\'est l\'intégrale. Il reste à la diviser par la longueur de l\'intervalle.'], [x(b * b + 2 * p, 2), 'Tu as fait la moyenne de $f(0)$ et de la valeur à l\'autre borne. Cela ne marche que pour une fonction affine.'],
          [String(b * b + p), 'Dérive ta primitive : la dérivée de $x^3$ est $3x^2$. As-tu bien divisé par $3$ ?'], [String(p), 'C\'est $f(0)$, une seule valeur de la fonction. La moyenne tient compte de tout l\'intervalle.']]);
      }
      case 'Intégrale d\'une fonction qui change de signe': {
        const y = points(figure), A = y.slice(1).reduce((t, v, i) => t + Math.abs(v + y[i]) / 2, 0);
        return [[o.decimal(A, 1), 'C\'est l\'aire totale des domaines coloriés. Dans une intégrale, l\'aire sous l\'axe compte négativement.'], [o.decimal(-trap(y), 1), 'Quels domaines comptent positivement : ceux du dessus de l\'axe, ou ceux du dessous ?'], [String(somme(y)), 'Tu as additionné les ordonnées des points. Calcule plutôt l\'aire de chaque bande.']];
      }
      case 'Intégrale de $\\frac{1}{x}$': {
        const [c, a] = [+m(/frac\{(\d+)\}\{x\}/)[0], hi];
        return de('Une primitive de $\\frac{1}{x}$ est $\\ln(x)$, et $\\ln(1) = 0$.', [[x(c, a), 'C\'est la valeur de $f$ à la borne du haut. Une intégrale se calcule avec une **primitive** de $f$.'],
          ...(q.options ? [[`(${c};${-c})`, 'Relis la valeur de $\\ln(1)$ : ce n\'est pas $1$.'], [x(c * (a * a - 1), 2 * a * a), 'La formule des puissances ne donne pas de primitive de $\\frac{1}{x}$. Quelle fonction a pour dérivée $\\frac{1}{x}$ ?'], [`(${c};0)`, 'Relis la borne du haut : c\'est elle qui remplace $x$ dans $\\ln(x)$.']] : []),
           [String(-c), 'La borne du haut vient en premier dans $F(b) - F(a)$.'], [String(c * a), 'Le nombre qui est dans le logarithme y reste : on demande seulement le facteur placé devant.']]);
      }
      case 'Intégrale d\'une exponentielle': {
        const k = un(m(/e\^\{(-?\d*)x\}/)[0]), c = un(m(/\\int_\{0\}\^\{1\} (\d*)e\^/)[0]), P = Math.abs(k), f = `${c > 1 ? c : ''}${E(k)}`, bon = `(${x(c, k)};${x(-c, k)})`, vus = [bon];
        return de(`Dérive ta primitive : retrouves-tu $${f}$ ? N'oublie pas la borne $0$, où $e^0 = 1$.`, [
          [[`(${c * k};${-c * k})`], 'Tu as multiplié par le coefficient de $x$ : c\'est ce que fait la dérivée. Pour une primitive, on divise.'], [[`(${c};${-c})`, ...(k < -1 ? [`(${-c};${c})`] : [])], `Dérive $${E(k)}$ : un facteur apparaît. Il faut le compenser dans la primitive.`],
          ...(c > 1 ? [[[`(${x(1, k)};${x(-1, k)})`], `As-tu oublié le nombre $${c}$ placé devant l'exponentielle ?`]] : []),
          [[`(${x(c, k)};0)`, `(${x(c, P)};0)`, `(${c};0)`], 'À la borne $0$, la primitive n\'est pas nulle, car $e^0 = 1$.'], [[`(${x(c, k)};${x(c, k)})`, `(${x(c, P)};${x(c, P)})`, `(${c};${c})`], 'On soustrait la valeur à la borne du bas : $F(1) - F(0)$.'], [[`(${x(-c, k)};${x(c, k)})`], 'Contrôle le signe : ta réponse est-elle positive, comme la fonction ?']]
          .map(([l, t]) => [l.filter((a) => !vus.includes(a) && vus.push(a)), t]).filter(([l]) => l.length));
      }
      case 'Trouver l\'erreur : calculer une intégrale':
        return [[['1', '2', '3', '4'].filter((v) => v !== String(q.answer)), 'Refais le calcul de cette ligne en partant de la ligne précédente et de l\'énoncé. On demande la **première** ligne fausse.']];
      case 'Corriger l\'erreur : calculer une intégrale':
        return [[(m(/\*\*Ligne 4\*\* : \$I = (-?\d+)\$/) || []), 'C\'est le résultat du travail proposé, qui contient une erreur. Recalcule $F(b)$, puis $F(a)$, puis leur différence.'], [String(-N[0]), 'La borne du haut vient en premier : on calcule $F(b) - F(a)$.']];
      case 'Sens de variation d\'une suite d\'intégrales':
        return [[/positive/, 'Une fonction positive donne des intégrales positives. Cela ne dit pas si elles augmentent ou diminuent avec $n$.'], [/conclure/, 'On peut comparer deux intégrales sans les calculer : compare les fonctions, puis utilise la croissance de l\'intégrale.'],
          [/car/, `Teste l'inégalité avec une valeur prise entre les bornes, pour $n = 1$ : est-elle vraie ?`]];
      case 'Encadrer une intégrale par comparaison': {
        const [k, e] = m(/dfrac\{(\d+)\}\{(.*?)\}\$/), [a, b] = m(/\[(\d+) ; (\d+)\]/).map(Number), c = +((e || '').match(/\+ (\d+)/) || [0, 0])[1], D = (t) => (/\^2/.test(e) ? t * t : t) + c, l = b - a;
        return [[`(${x(+k, D(b))};${x(+k, D(a))})`, 'Tu as encadré la fonction. Pour encadrer son intégrale, il reste à tenir compte de la longueur de l\'intervalle.'], [`(${x(l * k, D(a))};${x(l * k, D(b))})`, 'Ton premier nombre est plus grand que le second. La fonction est décroissante : où est son minimum ?'], [`(${x(+k, D(a))};${x(+k, D(b))})`, 'Range tes deux nombres, puis pense à la longueur de l\'intervalle.']];
      }
      case 'Aire entre deux courbes': {
        const [a, b] = m(/en \$x = (-?\d+)\$ et \$x = (-?\d+)\$/).map(Number), d = b - a, S = a + b, P = a * b, g = S * (b * b - a * a) / 2 - P * d;
        return de('On intègre $g(x) - f(x)$ entre les deux points d\'intersection. Contrôle ta primitive en la dérivant.', [
          [x(2 * g, 2), 'C\'est l\'intégrale de $g$ seule. L\'aire entre les courbes est l\'intégrale de $g(x) - f(x)$.'], [x(b ** 3 - a ** 3, 3), 'C\'est l\'intégrale de $f$ seule. L\'aire entre les courbes est l\'intégrale de $g(x) - f(x)$.'],
          [x(-(d ** 3), 6), 'Une aire est positive. Quelle courbe est au-dessus de l\'autre ?'], [x(Math.round(2 * g) * 3 + 2 * (b ** 3 - a ** 3), 6), 'Tu as ajouté les deux intégrales. L\'écart entre les courbes est une différence.']]);
      }
      case 'Aire sous une parabole': {
        const [c, d, a, b] = m(/f\(x\) = (-?\d*)x\^2 \+ (\d+)\$ pour \$x \\in \[(-?\d+) ; (\d+)\]/).map(un), F = (t) => c * t ** 3 + 3 * d * t, vus = [x(F(b) - F(a), 3)];
        return de('Calcule $F(b) - F(a)$ avec des parenthèses autour de $F(a)$, puis contrôle ta primitive en la dérivant.', [
          [x(F(b), 3), 'C\'est la valeur de $F$ à la borne du haut. Que fait-on de la valeur à la borne du bas ?'], [x(F(b) + F(a), 3), 'On calcule une différence, $F(b) - F(a)$. Reprends les signes avec des parenthèses autour de $F(a)$.'],
          [String(c * (b ** 3 - a ** 3) + d * (b - a)), 'Contrôle ta primitive de $x^2$ : la dérivée de $x^3$ est $3x^2$.'], [String(d * (b - a)), 'As-tu tenu compte du terme en $x^2$ dans ta primitive ?'], [x(F(a) - F(b), 3), 'Une aire est positive. Quelle borne vient en premier dans le calcul ?'],
          [x(2 * (F(b) - F(a)), 3), 'As-tu compté deux fois la même partie ? L\'aire est $F(b) - F(a)$, une seule fois.'], [String(c * (b * b - a * a)), 'Tu as utilisé $f$ au lieu de sa primitive $F$.']].filter(([v]) => !vus.includes(v) && vus.push(v)));
      }
      case 'Intégrale d\'une fonction trigonométrique': {
        const f = /cos/.test(s) ? 'cos' : 'sin';
        return [['0', 'Relis les valeurs du cosinus et du sinus aux deux bornes : l\'une des deux n\'est pas nulle, et la différence non plus.'], [String(m(/\} (\d+)\\(?:cos|sin)/)[0]), f === 'sin' ? 'C\'est le nombre placé devant le sinus. Calcule $-\\cos$ aux deux bornes, puis la différence.' : 'C\'est le nombre placé devant le cosinus. Calcule $\\sin$ aux deux bornes, puis la différence.'],
          [/^-/.test(q.answer) ? String(q.answer).slice(1) : `-${q.answer}`, f === 'sin' ? 'Contrôle ta primitive : la dérivée du cosinus est $-\\sin$.' : 'Contrôle ta primitive : la dérivée du sinus est le cosinus, sans signe moins.']];
      }
      case 'Suite d\'intégrales : relation de récurrence': {
        const k = +m(/I_\{(\d+)\}\$/)[0] || N[1] - 1;
        return [[x(1, k + 2), 'La factorisation donne une puissance de $x$ : c\'est la plus petite des deux qui reste après simplification.'], [x(1, k), `Pour une primitive de $x^{${k}}$, on divise par le **nouvel** exposant.`], ['1', `C'est la valeur de $x^{${k}}$ en $1$. Il faut encore passer par une primitive.`]];
      }
      case 'Encadrer le terme d\'une suite d\'intégrales': {
        const [a, k] = [+m(/\{x \+ (\d+)\}/)[0], +m(/I_\{(\d+)\}/)[0]];
        return [[`(${x(1, a + 1)};${x(1, a)})`, `C'est l'encadrement de $\\frac{1}{x + ${a}}$. Il reste à multiplier par $x^{${k}}$, puis à intégrer.`], [`(${x(1, a * (k + 1))};${x(1, (a + 1) * (k + 1))})`, 'Ton premier nombre est plus grand que le second. Passer à l\'inverse change l\'ordre des nombres positifs.'],
          [`(${x(1, (a + 1) * k)};${x(1, a * k)})`, `Pour une primitive de $x^{${k}}$, on divise par le **nouvel** exposant.`]];
      }
      case 'Aire entre deux courbes lue sur un graphique': {
        const [f, g] = figure.split('La courbe C_g').map(points), n = f.length - 1, e = f.map((v, i) => v - g[i]), A = (y) => y.slice(1).reduce((t, v, i) => t + Math.abs(v + y[i]) / 2, 0);
        return [[String(somme(e)), 'Tu as additionné les écarts en chaque point. Pour une aire, on calcule bande par bande, avec des trapèzes.'], [[o.decimal(somme(e) - e[n], 1), o.decimal(somme(e) - e[0], 1)], 'Tu as compté des rectangles. Quand l\'écart varie, une bande est un trapèze.'],
          [o.decimal(trap(f) + trap(g), 1), 'Tu as ajouté les deux intégrales. L\'aire entre les courbes est l\'intégrale de $f(x) - g(x)$.'], [o.decimal(A(f), 1), 'C\'est l\'aire entre une seule courbe et l\'axe. On cherche l\'aire entre les deux courbes.']];
      }
      case 'Intégration par parties': {
        const [k, c] = m(/\((-?\d*)x( [+-] \d+)?\)e/), [al, be] = q.options ? lu(q.answer) : N, L = [];
        if (k !== undefined) { const u = un(k), b = +(c || '0').replace(/ /g, ''); L.push([`(${2 * u + b};${-b - u})`, SIGNE], [`(${b};${u})`, 'À la borne $0$, le crochet n\'est pas nul : $e^0 = 1$.'], [`(${b};${-b - u})`, 'Écris des parenthèses autour de la nouvelle intégrale : le signe moins porte sur ses deux termes.'], [`(${u + b};${-b})`, 'C\'est le crochet seul. Il reste à calculer la nouvelle intégrale.']); }
        else if (/ln\(x\)/.test(s)) L.push([`(${al};${-be})`, SIGNE], [`(${al};${-al})`, 'Pour la nouvelle intégrale, n\'oublie pas la borne $1$.'], [x(1, al), 'Tu as dérivé le logarithme. Écris plutôt $\\ln(x) = 1 \\times \\ln(x)$, puis intègre par parties.'], [`(${al};0)`, 'C\'est le crochet seul. Il reste à calculer la nouvelle intégrale.']);
        else L.push([`(${al + 2};-1)`, SIGNE], [`(${al};-1)`, 'Écris des parenthèses autour de la nouvelle intégrale : le signe moins porte sur ses deux termes.'], [`(${al};0)`, 'Dans la nouvelle intégrale, la borne $0$ compte : $e^0 = 1$.'], [`(${al + 1};0)`, 'C\'est le crochet seul. Il reste à calculer la nouvelle intégrale.']);
        return de('Dérive ton choix de primitive, ou reprends la formule $[uv] - \\int uv\'$ terme à terme, avec des parenthèses.', L);
      }
      case 'Linéarité et relation de Chasles': {
        const D = [...s.matchAll(/\\int_\{(-?\d+)\}\^\{(-?\d+)\} [fg]\(x\)\\,dx = (-?\d+)/g)].map((t) => t.slice(1).map(Number)), [A, B] = m(/\} \((-?\d*)f\(x\) ([+-] \d*)g\(x\)\)/).map((t) => un(t.replace(/[+ ]/g, ''))), [p, v, r] = D.map((t) => t[2]), rev = D[1] && D[1][0] > D[1][1];
        return de('Commence par $\\int f$ sur tout l\'intervalle, avec les bornes dans le bon ordre. Applique ensuite la linéarité.', [
          [String(A * (p + (rev ? v : -v)) + B * r), rev ? 'Regarde les bornes de la deuxième intégrale : elles sont dans l\'ordre inverse.' : 'Les deux intégrales de $f$ se suivent : par la relation de Chasles, on les ajoute.'],
          [String(A * p + B * r), 'La première intégrale de $f$ ne couvre pas tout l\'intervalle. Utilise aussi la deuxième.'], [String(A * (p + (rev ? -v : v)) - B * r), 'Vérifie le signe du nombre placé devant $g(x)$.']]);
      }
      case 'Intégrale d\'une fonction de la forme $u\'u^n$': {
        const [k, n] = m(/\} (\d*)x\\left\(x\^2 \+ 1\\right\)\^\{(\d)\}/), [m1, b, n1] = m(/\} \d*\\left\((\d*)x \+ (\d)\\right\)\^\{(\d)\}/), [K, B, H, n2, d] = k !== undefined ? [k / 2, 1, 2, +n, 2] : [1, +b, un(m1) + +b, +n1, un(m1)]; // d : facteur de u' oublié (rien à oublier si u' = 1)
        return [[x(K * H ** (n2 + 1), n2 + 1), BAS], [String(K * (H ** (n2 + 1) - B ** (n2 + 1))), 'Il manque une division : la dérivée de $u^{n+1}$ est $(n + 1)u\'u^n$.'], [String(K * (H ** n2 - B ** n2)), 'L\'exposant augmente de $1$ quand on cherche une primitive.'], [x(d * K * (H ** (n2 + 1) - B ** (n2 + 1)), n2 + 1), 'Le facteur $u\'(x)$ disparaît dans la primitive : contrôle en la dérivant.']];
      }
      case 'Suite d\'intégrales et intégration par parties': {
        const [k1] = m(/tel que \$I_\{(\d+)\}/).map(Number), n = String(q.answer).split('/')[1] || 1;
        return [[String(q.answer).replace('-', ''), SIGNE], [[String(-k1), String(k1)], 'N\'oublie pas le nombre qui divise la primitive $u(x)$ : il reste dans la nouvelle intégrale.'], [x(-1, +n), 'Quand on dérive la puissance, son exposant passe devant.'], [x(-(k1 - 1) * n * N[0], -k1 * n * n), 'C\'est l\'exposant de départ, celui de la puissance que tu dérives, qui passe devant.']];
      }
      case 'Majorer une suite d\'intégrales': {
        const [a] = m(/\{x \+ (\d+)\}/).map(Number), n = +q.answer, p = a * (n + 1);
        return [[String(n + 1), 'Vérifie ton expression de $M_n$ : une primitive de $x^n$ est $\\frac{x^{n+1}}{n+1}$.'], [[String(p - 1), String(p)], `As-tu utilisé la minoration $x + ${a} \\geqslant ${a}$ ? Elle donne un facteur de plus dans $M_n$.`], [String(n - 1), 'Calcule $M_n$ pour cette valeur : l\'inégalité demandée est-elle vraie ?']];
      }
      case 'Calcul d\'intégrale élémentaire':
        return [['$26$', 'Contrôle ta primitive en la dérivant, et n\'oublie pas de soustraire sa valeur en $1$.'], [/16|20/, 'Contrôle ta primitive en la dérivant, puis refais $F(3)$ et $F(1)$ séparément.']];
      case 'Primitive de la forme u\' e^u':
        return [[/2\(/, 'Dérive $e^{x^2}$ : le facteur $2x$ apparaît déjà. Il n\'y a rien à compenser.'], [/\+/, 'On calcule $F(1) - F(0)$ : les deux valeurs se soustraient.'], [/^\$?e\$?$/, 'La primitive ne s\'annule pas en $0$, car $e^0 = 1$.']];
      case 'Intégration par parties (IPP)':
        return [[/e/, 'Reprends la formule $[uv] - \\int uv\'$ avec $v(x) = x$. Il faut des parenthèses autour de la nouvelle intégrale.'], [/2/, 'Que vaut $e^0$ ? Reprends la nouvelle intégrale avec ses deux bornes.']];
      case 'Valeur moyenne et calcul d\'aire':
        return [[/^\$?1\$?$/, 'C\'est l\'intégrale. Pour une valeur moyenne, on divise encore par la longueur de l\'intervalle.'], [/^\$?e - 1/, 'C\'est la longueur de l\'intervalle. Quelle est la formule de la valeur moyenne ?'], [/\{e\}/, 'C\'est la valeur de $f$ en $e$. La moyenne tient compte de tout l\'intervalle.']];
      case 'Méthode de Brouncker pour ln 2':
        return [[/7\}\{12/, 'Il manque les deux rectangles de l\'étape 3.'], [/./, 'La hauteur d\'un rectangle est la **différence** des deux hauteurs données. Sa largeur est la longueur de sa base.']];
      default: return [];
    }
  };

  /** Intégration par parties, une fois u' et v choisis : intégrale, bornes, choix, puis les quatre écritures */
  const parParties = () => {
    const sorte = pick(['exp', 'exp', 'cos', 'sin', 'ln', 'ln']), c = rnd(2, 6), cr = (t, a, b) => `\\left[${t}\\right]_${bornes(a, b)}`;
    const L = (a, b, uv, s, k, reste) => `$${cr(uv, a, b)} ${s} ${k}${I(a, b, reste)}$`;
    if (sorte === 'exp') {
      const k = pick([-4, -3, -2, 2, 3, 4]), n = Math.abs(k), b = rnd(1, 4), s = k > 0 ? '-' : '+', z = k > 0 ? '+' : '-', t = k > 0 ? '' : '-', uv = `${t}\\dfrac{x${E(k)}}{${n}}`, q = `\\dfrac{1}{${n}}`;
      return { f: `x${E(k)}`, a: 0, b, v: 'x', du: E(k), u: `${t}\\dfrac{${E(k)}}{${n}}`, dv: '1', bon: L(0, b, uv, s, q, E(k)), signe: L(0, b, uv, z, q, E(k)), prim: L(0, b, `${t}${n}x${E(k)}`, s, n, E(k)), der: L(0, b, uv, s, q, `x${E(k)}`) };
    }
    if (sorte === 'ln') {
      const n = rnd(2, 5), b = rnd(2, 6), uv = `\\dfrac{x^${n + 1}\\ln(x)}{${n + 1}}`, q = `\\dfrac{1}{${n + 1}}`, d = n === 2 ? '1' : n === 3 ? 'x' : `x^${n - 2}`;
      return { f: `x^${n}\\ln(x)`, a: 1, b, v: '\\ln(x)', du: `x^${n}`, u: `\\dfrac{x^${n + 1}}{${n + 1}}`, dv: '\\dfrac{1}{x}', bon: L(1, b, uv, '-', q, `x^${n}`), signe: L(1, b, uv, '+', q, `x^${n}`), prim: L(1, b, `${n}${n > 2 ? `x^${n - 1}` : 'x'}\\ln(x)`, '-', n, d), der: L(1, b, uv, '-', q, `x^${n + 1}`) };
    }
    const co = sorte === 'cos', [A, B] = co ? ['\\cos(x)', '\\sin(x)'] : ['\\sin(x)', '\\cos(x)'], b = pick(co ? ['\\pi/3', '\\pi/4'] : ['\\pi/2', '\\pi/3', '\\pi/4']), [t, tz, s, z] = co ? ['', '-', '-', '+'] : ['-', '', '+', '-'];
    return { f: `${c}x${A}`, a: 0, b, v: `${c}x`, du: A, u: `${t}${B}`, dv: String(c), bon: L(0, b, `${t}${c}x${B}`, s, c, B), signe: L(0, b, `${t}${c}x${B}`, z, c, B), prim: L(0, b, `${tz}${c}x${B}`, z, c, B), der: L(0, b, `${t}${c}x${B}`, s, c, `x${B}`) };
  };

  Object.assign(G, {
    fautes_TA7(q, o) { // deux erreurs qui donnent la même réponse : seul le premier message est gardé
      const lu = (a) => String(a).replace(/[$\s]/g, ''), vus = new Set([lu(q.answer)]);
      return fautes(q, o).flatMap(([l, m]) => [].concat(l).filter((a) => !vus.has(lu(a)) && vus.add(lu(a))).map((a) => ({ a, m })));
    },

    familles_TA7() {
      return {
        1: [
          () => { // de la figure à l'écriture : bornes sur l'axe des abscisses, signe selon la position
            const [p, d, h, sg, dr] = cherche(() => [rnd(-3, 4), pick([2, 4]), rnd(1, 2), pick([1, -1]), pick([1, -1])], ([u, v, w, x, y]) => u && u + y * v && Math.abs(u + y * v) <= 4 && !(Math.min(u, u + y * v) === x * w && Math.max(u, u + y * v) === x * (w + v * v / 4)));
            const f = (x) => sg * (h + (x - p) ** 2 / 4), [a, b] = [Math.min(p, p + dr * d), Math.max(p, p + dr * d)], bon = `$${sg < 0 ? '-' : ''}${I(a, b, 'f(x)')}$`, s1 = pick(['', '-']), s2 = pick(['', '-']), y = [Math.min(0, f(a), f(b)), Math.max(0, f(a), f(b))];
            return qcm({
              title: 'Quelle intégrale donne l\'aire coloriée ?', skill: 'Relier une aire et une intégrale, avec le bon signe',
              statement: `Voici la courbe d'une fonction $f$. Le domaine colorié est limité par la courbe, l'axe des abscisses et deux droites verticales.${repere({ x: [Math.min(a, 0) - 1, Math.max(b, 0) + 1], y: [y[0] - 1, y[1] + 1], l: 280, pasX: 1, pasY: 1, courbes: [{ f, nom: 'f' }], plus: (o) => zone(o, f, a, b), dit: `Courbe de f, ${sg > 0 ? 'au-dessus' : 'en dessous'} de l'axe des abscisses. Elle passe par les points (${a} ; ${f(a)}) et (${b} ; ${f(b)}). Le domaine entre la courbe et l'axe des abscisses est colorié pour x de ${a} à ${b}.` })}Quelle expression donne son aire, en unités d'aire ?`,
              bon, faux: melange([
                [`$${sg < 0 ? '' : '-'}${I(a, b, 'f(x)')}$`, 'Cherche le signe de cette expression : une aire est toujours positive. Où est la courbe par rapport à l\'axe ?'],
                [`$${s1}${I(f(a), f(b), 'f(x)')}$`, 'Tu as pris pour bornes des valeurs de $f$. Les bornes se lisent sur l\'axe des abscisses.'],
                [`$${s2}${I(0, a < 0 && b > 0 ? b : a > 0 ? b : a, 'f(x)')}$`, 'Regarde où commence et où finit le domaine colorié, sur l\'axe des abscisses.']]),
              hint1: 'Entre quelles abscisses le domaine est-il colorié ? Est-il au-dessus ou en dessous de l\'axe ?', hint2: `Le domaine va de $x = ${a}$ à $x = ${b}$. Sur cet intervalle, $f$ est ${sg > 0 ? 'positive' : 'négative'}.`,
              solution: `Le domaine est compris entre les droites $x = ${a}$ et $x = ${b}$ : ce sont les bornes.\n\n${sg > 0 ? 'La fonction $f$ y est positive : l\'aire est égale à l\'intégrale.' : 'La fonction $f$ y est négative : son intégrale est un nombre négatif. L\'aire est donc l\'**opposé** de l\'intégrale.'}\n\nL'aire est ${bon}.`
            });
          },
          () => { // valeur moyenne : hauteur du rectangle de même aire
            const [a, d, mu, k] = cherche(() => [rnd(-3, 3, [0]), rnd(2, 5), rnd(2, 6), pick([-1, 1])], ([u, v, w]) => u + v && v !== w && ![u, u + v].includes(v * w) && u + v !== 1 && ![v * w, w * (u + v)].includes(2 * (v + w))), b = a + d, c = k * Math.min(0.9, (mu - 0.5) * 6 / d / d), f = (x) => mu + c * ((x - a - d / 2) ** 2 - d * d / 12);
            return exo({
              title: 'Du rectangle de même aire à l\'intégrale', skill: 'Interpréter graphiquement une valeur moyenne',
              statement: `Voici la courbe d'une fonction $f$ positive sur $[${a} ; ${b}]$. Le rectangle en pointillés a la **même aire** que le domaine colorié.${repere({ x: [Math.min(a, 0) - 0.5, Math.max(b, 0) + 0.5], y: [0, Math.ceil(Math.max(f(a), f(a + d / 2), mu)) + 1], l: 280, pasX: 1, pasY: 1, courbes: [{ f, nom: 'f', de: a, a: b }], plus: (o) => zone(o, f, a, b) + rect(o.X(a), o.Y(mu), o.X(b) - o.X(a), o.Y(0) - o.Y(mu), { fond: 'none', c: C.orange, w: 2.6, d: '7 4' }), dit: `Courbe de f entre ${a} et ${b}, et domaine colorié sous cette courbe. Un rectangle en pointillés a pour base l'intervalle [${a} ; ${b}] et pour hauteur ${mu}.` })}Quelle est la valeur de $${I(a, b, 'f(x)')}$ ?`,
              answer: String(mu * d),
              hint1: 'L\'intégrale d\'une fonction positive est une aire. Quelle autre figure a la même aire ?', hint2: `Lis la hauteur du rectangle, puis la longueur de sa base, de $${a}$ à $${b}$.`,
              solution: `$f$ est positive : son intégrale est l'aire du domaine colorié, donc celle du rectangle.\n\nLe rectangle a pour hauteur $${mu}$ : c'est la valeur moyenne de $f$. Sa base mesure $${b} - ${par(a)} = ${d}$.\n\nDonc $${I(a, b, 'f(x)')} = ${mu} \\times ${d} = ${mu * d}$.`,
              fautes: [
                { a: String(mu), m: 'C\'est la hauteur du rectangle, donc la valeur moyenne de $f$. L\'intégrale est une aire.' }, { a: String(d), m: 'C\'est la longueur de la base. Il faut aussi la hauteur pour calculer une aire.' },
                { a: String(mu * b), m: 'Regarde la base du rectangle : elle ne commence pas à $0$.' }, { a: String(2 * (mu + d)), m: 'C\'est le périmètre du rectangle. On cherche une aire.' }]
            });
          },
          () => { // sens concret d'une intégrale
            const a = rnd(1, 4), b = a + rnd(2, 4), [deb, f, tot, moy, varie, u] = pick([
              ['Une cycliste roule. Sa vitesse à l\'instant $t$ est $v(t)$, en km/h, avec $t$ en heures.', 'v', 'La distance parcourue, en km,', 'La vitesse moyenne, en km/h,', 'La variation de la vitesse, en km/h,', 'h'],
              ['Une pompe remplit un bassin. Son débit à l\'instant $t$ est $d(t)$, en L/min, avec $t$ en minutes.', 'd', 'Le volume d\'eau versé, en L,', 'Le débit moyen, en L/min,', 'La variation du débit, en L/min,', 'min'],
              ['Des panneaux solaires ont une puissance $p(t)$, en kW, à l\'instant $t$, en heures.', 'p', 'L\'énergie produite, en kWh,', 'La puissance moyenne, en kW,', 'La variation de la puissance, en kW,', 'h'],
              ['Une tige de bambou pousse. Sa vitesse de croissance est $c(t)$, en cm par jour, avec $t$ en jours.', 'c', 'La hauteur gagnée, en cm,', 'La vitesse moyenne de croissance, en cm par jour,', 'La variation de la vitesse de croissance, en cm par jour,', 'jours'],
              ['Des visiteurs entrent dans un musée. À l\'instant $t$, en heures, ils arrivent au rythme de $r(t)$ personnes par heure.', 'r', 'Le nombre de visiteurs entrés', 'Le nombre moyen d\'entrées par heure', 'La variation du rythme des entrées, en personnes par heure,', 'h']]);
            const moyen = Math.random() < 0.5, entre = `entre $t = ${a}$ et $t = ${b}$`, J = I(a, b, `${f}(t)`, 't'), T = [`${tot} ${entre}.`, `${moy} ${entre}.`];
            return qcm({
              title: 'Que mesure cette intégrale ?', skill: 'Interpréter une intégrale ou une valeur moyenne dans une situation',
              statement: `${deb}\n\nQue représente le nombre $${moyen ? `\\dfrac{1}{${b - a}}` : ''}${J}$ ?`,
              bon: T[moyen ? 1 : 0], faux: melange([
                moyen ? [T[0], 'Ce total serait donné par l\'intégrale seule. À quoi sert le facteur placé devant ?'] : [T[1], 'Pour une moyenne, on divise l\'intégrale par la durée. Est-ce le cas ici ?'],
                [`${varie} ${entre}.`, `Une variation se calcule avec une soustraction : $${f}(${b}) - ${f}(${a})$. Ici, on intègre.`],
                [`${moyen ? moy : tot} entre $t = 0$ et $t = ${b}$.`, 'Regarde la borne du bas de l\'intégrale : à quel instant commence-t-on ?']]),
              hint1: 'Une intégrale additionne des produits « valeur de la fonction × petite durée ». Quelle grandeur obtient-on ?', hint2: `Regarde les bornes, $${a}$ et $${b}$, puis s'il y a une division par la durée $${b - a}$${u === 'jours' ? ' jours' : ` ${u}`}.`,
              solution: `Pendant une très petite durée, la fonction ne change presque pas. Le produit « valeur × durée » donne une petite quantité, et l'intégrale additionne toutes ces quantités de $t = ${a}$ à $t = ${b}$.\n\n${moyen ? `On divise ensuite par la durée, $${b} - ${a} = ${b - a}$ : c'est une **valeur moyenne**, dans la même unité que la fonction.` : 'L\'unité est le produit des deux unités : c\'est une quantité totale.'}\n\n**Réponse :** ${T[moyen ? 1 : 0].charAt(0).toLowerCase()}${T[moyen ? 1 : 0].slice(1)}`
            });
          },
          () => { // F' = f, sans calculer F
            const rac = Math.random() < 0.5, [a, k, F, val, va, der] = cherche(() => {
              const u = rnd(0, 3), z = rnd(1, 6);
              if (rac) { const r = rnd(2, 9), c = r * r - z * z; return [u, z, `\\sqrt{t^2 ${plus(c)}}`, r, null, r * r, c]; }
              const p = pick([1, 1, 2, 3]), q = rnd(-5, 5, [0]), r = rnd(-6, 6, [0]), g = (t) => p * t * t + q * t + r; return [u, z, poly([p, q, r], 't'), g(z), g(u), 2 * p * z + q, 1];
            }, ([u, z, , v, w, e, c]) => z > u && c > 0 && ![u, z, w, e, 0].includes(v) && (rac || (v - w !== v && w !== 0)));
            return exo({
              title: 'Dériver une fonction définie par une intégrale', skill: 'Utiliser le théorème fondamental : la dérivée redonne la fonction intégrée',
              statement: `Pour $x \\geqslant ${a}$, on pose $F(x) = \\displaystyle\\int_{${a}}^{x} ${rac ? F : `(${F})`}\\,dt$. Quelle est la valeur de $F'(${k})$ ?`,
              answer: String(val),
              hint1: `Que sait-on de la fonction $x \\mapsto \\displaystyle\\int_{a}^{x} f(t)\\,dt$ par rapport à $f$ ?`, hint2: `Elle est la primitive de $f$ qui s'annule en $${a}$. Ici, $f(t) = ${F}$ : aucune intégrale n'est à calculer.`,
              solution: `La fonction $f : t \\mapsto ${F}$ est continue. $F$ est donc la primitive de $f$ qui s'annule en $${a}$, et $F' = f$.\n\nAinsi, $F'(${k}) = f(${k}) = ${rac ? `\\sqrt{${val * val}} = ` : ''}${val}$. La borne $${a}$ n'intervient pas.`,
              fautes: [
                { a: '0', m: `C'est la valeur de $F(${a})$. On demande un nombre dérivé.` },
                ...(rac ? [{ a: String(der), m: 'C\'est le nombre placé sous la racine carrée. Termine le calcul.' }] : [{ a: String(val - va), m: `Tu as calculé $f(${k}) - f(${a})$. Dériver $F$ redonne $f$, sans soustraction.` }, { a: String(der), m: 'Tu as dérivé $f$. C\'est $F$ qu\'on dérive : sa dérivée est $f$ elle-même.' }, { a: String(va), m: `C'est $f(${a})$. En quel nombre demande-t-on la dérivée ?` }])]
            });
          }
        ],
        2: [
          () => { // choix faits, écrire la formule
            const e = parParties();
            return qcm({
              title: 'Appliquer la formule d\'intégration par parties', skill: 'Écrire une intégration par parties avec le bon signe',
              statement: `On veut calculer $J = ${I(e.a, e.b, e.f)}$ par parties. On pose $v(x) = ${e.v}$ et $u'(x) = ${e.du}$.\n\nQuelle expression de $J$ obtient-on ?`,
              bon: e.bon, faux: melange([
                [e.signe, 'Regarde le signe devant la nouvelle intégrale : la formule contient un signe moins, et $u(x)$ a son propre signe.'],
                [e.prim, 'Contrôle $u(x)$ : en la dérivant, retrouves-tu $u\'(x)$ ?'],
                [e.der, 'Sous la nouvelle intégrale, $v$ doit être remplacée par sa dérivée $v\'$.']]),
              hint1: 'Cherche d\'abord $u(x)$, une primitive de $u\'$, et $v\'(x)$. Écris ensuite $\\big[uv\\big] - \\int uv\'$.', hint2: `$v'(x) = ${e.dv}$ et $u(x) = ${e.u}$.`,
              solution: `On a $v'(x) = ${e.dv}$ et $u(x) = ${e.u}$. $u$ et $v$ sont dérivables, de dérivées continues.\n\nLa formule $\\displaystyle\\int u'v = \\big[uv\\big] - \\int uv'$ donne, après simplification de $u(x)v'(x)$ :\n\n${e.bon}`
            });
          },
          () => { // forme composée ou intégration par parties ?
            const k = rnd(2, 5), n = rnd(2, 5), c = rnd(1, 9), a = rnd(1, 5), b = a + rnd(1, 5);
            const [bon, v, pourquoi] = pick([[`x${E(k)}`, 'x', 'exponentielle'], [`x${E(-k)}`, 'x', 'exponentielle'], [`(x + ${c})\\cos(x)`, `x + ${c}`, 'cosinus'], [`(x + ${c})\\sin(x)`, `x + ${c}`, 'sinus'], [`x^${n}\\ln(x)`, '\\ln(x)', 'ln'], [`${k}\\ln(x)`, '\\ln(x)', 'ln']]);
            const F = tire([
              [`xe^{${k}x^2}`, 'L\'exposant a pour dérivée un nombre fois $x$, et $x$ est en facteur : c\'est la forme $u\'e^u$, à un nombre près.'],
              [`\\dfrac{\\ln(x)}{x}`, 'Avec $u(x) = \\ln(x)$, on a $u\'(x) = \\frac{1}{x}$ : c\'est la forme $u\'u$, dont on connaît une primitive.'],
              [`\\dfrac{x}{x^2 + ${c}}`, 'Au dénominateur, $u(x)$ a pour dérivée $2x$ : c\'est la forme $\\frac{u\'}{u}$, à un nombre près.'],
              [`x(x^2 + ${c})^${n}`, 'La parenthèse a pour dérivée $2x$, et $x$ est en facteur : c\'est la forme $u\'u^n$, à un nombre près.'],
              ['\\sin(x)\\cos(x)', 'Avec $u(x) = \\sin(x)$, on a $u\'(x) = \\cos(x)$ : c\'est la forme $u\'u$.'],
              [`\\dfrac{e^x}{e^x + ${c}}`, 'Le numérateur est la dérivée du dénominateur : c\'est la forme $\\frac{u\'}{u}$.']], 3);
            return qcm({
              title: 'Reconnaître l\'intégrale à calculer par parties', skill: 'Choisir entre une forme composée et une intégration par parties',
              statement: `Voici quatre intégrales entre $${a}$ et $${b}$. Trois d'entre elles se calculent directement, avec une primitive d'une forme composée. La quatrième demande une intégration par parties.\n\nQuelle est cette quatrième intégrale ?`,
              bon: `$${I(a, b, bon)}$`, faux: F.map(([t, m]) => [`$${I(a, b, t)}$`, m]),
              hint1: 'Dans chaque intégrale, cherche une expression $u(x)$ dont la dérivée est en facteur, à un nombre près.', hint2: 'Les formes à repérer sont $u\'e^u$, $u\'u^n$ et $\\dfrac{u\'}{u}$. Une seule intégrale n\'a aucune de ces formes.',
              solution: `Les trois autres sont des formes composées : ${F.map(([t]) => `$${t}$`).join(', ')}. Dans chacune, la dérivée de $u$ est en facteur, à un nombre près.\n\nPour $${bon}$, ce n'est pas le cas. On intègre par parties en dérivant $v(x) = ${v}$ : ${pourquoi === 'ln' ? 'le logarithme disparaît.' : `il ne reste que l${pourquoi === 'exponentielle' ? '\'exponentielle' : `e ${pourquoi === 'cosinus' ? 'sinus' : 'cosinus'}`} à intégrer.`}`
            });
          },
          () => { // rectangles sous la courbe et au-dessus
            const n = rnd(3, 4), a = rnd(-2, 3), c = rnd(1, 3), s = pick([1, -1]), bombe = Math.random() < 0.5, M = n * (n + 1) / 2, t = (k) => k * (k + 1) / 2, b = a + n;
            const g = (k) => c + (bombe ? M - t(n - k) : t(k)), f = (x) => g(s > 0 ? x - a : b - x), Y = Array.from({ length: n + 1 }, (_, i) => f(a + i)), S = Y.reduce((p, q) => p + q, 0), mi = Math.min(...Y), ma = Math.max(...Y), sens = s > 0 ? 'croissante' : 'décroissante', inf = s > 0 ? Y.slice(0, -1) : Y.slice(1), sup = s > 0 ? Y.slice(1) : Y.slice(0, -1);
            return exo({
              title: 'Encadrer une intégrale avec des rectangles', skill: 'Encadrer une aire par la méthode des rectangles',
              statement: `La fonction $f$ est ${sens} sur $[${a} ; ${b}]$. Aux abscisses entières, elle prend des valeurs entières.${repere({ x: [Math.min(a, 0) - 0.3, Math.max(b, 0) + 0.3], y: [0, ma + 1], l: 280, pasX: 1, pasY: 1, courbes: [{ f, de: a, a: b }], points: Y.map((y, i) => [a + i, y]), dit: `Courbe ${sens} de f, qui passe par les points ${Y.map((y, i) => `(${a + i} ; ${y})`).join(', ')}.` })}On découpe $[${a} ; ${b}]$ en $${n}$ bandes de largeur $1$. Dans chaque bande, on trace le plus grand rectangle placé sous la courbe, puis le plus petit rectangle qui contient le domaine sous la courbe.\n\nQuel encadrement $m \\leqslant ${I(a, b, 'f(x)')} \\leqslant M$ obtient-on ?${COUPLE('(9 ; 14)').replace('le couple', 'le couple (m ; M)')}`,
              answer: `(${S - ma};${S - mi})`,
              hint1: 'Dans une bande, la hauteur du rectangle est la valeur de $f$ à gauche ou à droite. Laquelle reste sous la courbe ?', hint2: `$f$ est ${sens} : sous la courbe, la hauteur est la valeur de $f$ à ${s > 0 ? 'gauche' : 'droite'} de chaque bande.`,
              solution: `Chaque rectangle a pour largeur $1$ : son aire est égale à sa hauteur.\n\n$f$ est ${sens} :\n\n- sous la courbe, on prend les valeurs à ${s > 0 ? 'gauche' : 'droite'} : $m = ${inf.join(' + ')} = ${S - ma}$ ;\n- au-dessus, on prend les valeurs à ${s > 0 ? 'droite' : 'gauche'} : $M = ${sup.join(' + ')} = ${S - mi}$.\n\nDonc $${S - ma} \\leqslant ${I(a, b, 'f(x)')} \\leqslant ${S - mi}$.`,
              fautes: [
                { a: `(${S - mi};${S - ma})`, m: 'Ton premier nombre est plus grand que le second. Les rectangles sous la courbe donnent la plus petite somme.' },
                { a: `(${n * mi};${n * ma})`, m: 'Tu as utilisé un seul grand rectangle pour tout l\'intervalle. Ici, chaque bande a sa propre hauteur.' },
                { a: [`(${S - ma};${S})`, `(${S};${S - mi})`, `(${S - mi};${S})`, `(${S};${S - ma})`], m: `Combien y a-t-il de rectangles ? Avec $${n}$ bandes, on additionne $${n}$ hauteurs, et non une par point.` }]
            });
          },
          () => { // propriétés, vraies pour toutes les fonctions ?
            const a = rnd(-4, 2), d = rnd(2, 5), b = a + d, k = rnd(2, 6), J = (t, u = a, v = b) => `$\\int_${bornes(u, v)} ${t}\\,dx$`, S = `sur $[${a} ; ${b}]$`, e = (t) => t.replace(/\$/g, '');
            const v = tire([
              { t: `Si $f \\leqslant 0$ ${S}, alors ${J('f(x)')} est négative ou nulle.`, p: 'C\'est la positivité appliquée à $-f$ : les bornes sont dans l\'ordre croissant.' },
              { t: `$${e(J('(f(x) + ' + k + ')'))} = ${e(J('f(x)'))} + ${k * d}$.`, p: `L'intégrale de la constante $${k}$ est l'aire d'un rectangle : $${k} \\times ${d} = ${k * d}$.` },
              { t: `$${e(J('f(x)', b, a))} = -${e(J('f(x)'))}$.`, p: 'Échanger les bornes change le signe.' },
              { t: `$${e(J(`${k}f(x)`))} = ${k}${e(J('f(x)'))}$.`, p: 'C\'est la linéarité : un facteur constant sort de l\'intégrale.' },
              { t: `Si $f \\leqslant g$ ${S}, alors $${e(J('f(x)'))} \\leqslant ${e(J('g(x)'))}$.`, p: 'C\'est la croissance de l\'intégrale : les bornes sont dans l\'ordre croissant.' },
              { t: `Si $f \\geqslant ${k}$ ${S}, alors la valeur moyenne de $f$ ${S} est supérieure ou égale à $${k}$.`, p: `$${e(J('f(x)'))} \\geqslant ${k * d}$, et on divise par la longueur $${d}$.` }], rnd(1, 3)).map((t) => ({ ...t, v: true }));
            const f = tire([
              { t: `Si ${J('f(x)')} est positive, alors $f \\geqslant 0$ ${S}.`, p: 'La fonction $f$ peut être négative sur une partie de l\'intervalle, si l\'aire au-dessus de l\'axe l\'emporte.' },
              { t: `$${e(J('(g(x) + ' + k + ')'))} = ${e(J('g(x)'))} + ${k}$.`, p: `L'intégrale de la constante $${k}$ vaut $${k} \\times ${d} = ${k * d}$, et non $${k}$.` },
              { t: `$${e(J('f(x)g(x)'))} = ${e(J('f(x)'))} \\times ${e(J('g(x)'))}$.`, p: `Pour $f = g = 1$, on aurait $${d} = ${d} \\times ${d}$.` },
              { t: `La valeur moyenne de $g$ ${S} est $\\dfrac{g(${a}) + g(${b})}{2}$.`, p: 'La moyenne tient compte de toutes les valeurs, et non des deux bornes seulement.' },
              { t: `Si ${J('g(x)')} vaut $0$, alors $g$ est nulle ${S}.`, p: 'Les aires au-dessus et en dessous de l\'axe peuvent se compenser.' },
              { t: `L'aire entre la courbe de $f$ et l'axe des abscisses, ${S}, est ${J('f(x)')}.`, p: 'Si $f$ prend des valeurs négatives, l\'intégrale les compte négativement, alors qu\'une aire est positive.' }], 5 - v.length).map((t) => ({ ...t, v: false }));
            return multi({
              titre: 'Intégrale, aire, moyenne : juger des affirmations', competence: 'Connaître les propriétés de l\'intégrale et leurs limites', sujet: 'Soient $f$ et $g$ deux fonctions continues sur $\\mathbb{R}$. On juge chaque affirmation.',
              question: 'Quelles affirmations sont vraies pour toutes les fonctions $f$ et $g$ ?', propositions: [...v, ...f],
              indice: 'Pour réfuter une affirmation, un seul exemple suffit : essaie une fonction constante, puis une fonction qui change de signe.', indice2: 'Distingue une propriété et sa réciproque : « si $f$ est positive, alors l\'intégrale est positive » ne se lit pas dans l\'autre sens.'
            });
          }
        ],
        3: [
          () => { // découper là où f change de signe
            const prim = (k, u, w) => (x) => k * (x ** 3 - 3 * (u + w) / 2 * x * x + 3 * u * w * x);
            const [p, q, a, b, s] = cherche(() => { const u = rnd(-3, 2), w = u + pick([2, 4]); return [u, w, rnd(u, w - 1), w + rnd(1, 2), pick([1, -1])]; }, ([u, w, t, y, k]) => { const g = prim(k, u, w), m = g(w) - g(t), n = g(y) - g(w), z = Math.abs; return u + w && u * w && y <= 6 && new Set([m + n, -m - n, z(m), z(n)]).size === 4; });
            const F = prim(s, p, q), f = poly([3 * s, -3 * s * (p + q), 3 * s * p * q]), u = F(q) - F(a), v = F(b) - F(q), A = Math.abs(u) + Math.abs(v), fac = (r) => `(x ${plus(-r)})`;
            return exo({
              title: 'Aire quand la fonction change de signe', skill: 'Découper une aire selon le signe de la fonction',
              statement: `Soit $f(x) = ${f}$. Calculer l'**aire**, en unités d'aire, du domaine compris entre la courbe de $f$, l'axe des abscisses et les droites d'équations $x = ${a}$ et $x = ${b}$.`,
              answer: String(A),
              hint1: `Étudie d'abord le signe de $f(x)$ sur $[${a} ; ${b}]$ : la courbe traverse-t-elle l'axe ?`, hint2: `$f(x) = ${3 * s}${fac(p)}${fac(q)}$ change de signe en $${q}$. Calcule deux intégrales : de $${a}$ à $${q}$, puis de $${q}$ à $${b}$.`,
              solution: `**Signe.** On factorise : $f(x) = ${3 * s}${fac(p)}${fac(q)}$. Sur $[${a} ; ${b}]$, $f$ est ${s > 0 ? 'négative puis positive' : 'positive puis négative'}, et change de signe en $${q}$.\n\n**Deux intégrales.** Une primitive est $F(x) = ${poly([s, -3 * s * (p + q) / 2, 3 * s * p * q, 0])}$.\n\n- $${I(a, q, 'f(x)')} = F(${q}) - F(${a}) = ${F(q)} - ${par(F(a))} = ${u}$ ;\n- $${I(q, b, 'f(x)')} = F(${b}) - F(${q}) = ${F(b)} - ${par(F(q))} = ${v}$.\n\n**Aire.** On additionne les deux aires, qui sont positives : $${Math.abs(u)} + ${Math.abs(v)} = ${A}$ unités d'aire.`,
              fautes: [
                { a: String(u + v), m: `C'est l'intégrale de $${a}$ à $${b}$ : la partie sous l'axe y compte négativement. Pour une aire, il faut découper.` }, { a: String(-u - v), m: 'Changer le signe de l\'intégrale totale ne suffit pas : une seule partie du domaine est sous l\'axe.' },
                { a: [String(Math.abs(u)), String(Math.abs(v))], m: 'C\'est l\'aire d\'une seule partie du domaine, d\'un côté de l\'axe.' }, ...[Math.abs(F(a)) + Math.abs(F(b))].filter((t) => ![A, u + v, -u - v, Math.abs(u), Math.abs(v)].includes(t)).map((t) => ({ a: String(t), m: 'Calcule chaque intégrale comme une différence $F(b) - F(a)$, en passant par la valeur où $f$ s\'annule.' }))]
            });
          },
          () => { // inconnue : la borne du haut
            const reel = Math.random() < 0.5, [a, b, c] = cherche(() => [reel ? 0 : rnd(-1, 3), rnd(3, 10), rnd(1, 9)], ([u, v, w]) => { const V = v * v + w * v - u * u - w * u; return v > u + 1 && 2 * v !== V && V !== 2 * v + w && (!reel || V >= 30) && v + w !== v * 2; }), V = b * b + c * b - a * a - c * a, K = a * a + c * a, f = poly([2, c], reel ? 't' : 'x'), z = reel ? 'T' : 'b';
            return exo({
              title: 'Retrouver une borne à partir de l\'intégrale', skill: 'Traduire une condition sur une intégrale par une équation',
              statement: reel ? `Une pompe démarre. Pendant les $15$ premières minutes, son débit au bout de $t$ minutes est $d(t) = ${f}$, en litres par minute.\n\nAu bout de combien de minutes a-t-elle versé $${V}$ litres ?` : `Trouver le réel $b$, plus grand que $${a}$, tel que $${I(a, 'b', `(${f})`)} = ${V}$.`,
              answer: String(b),
              hint1: reel ? 'Le volume versé entre l\'instant $0$ et l\'instant $T$ est l\'intégrale du débit. Exprime-le en fonction de $T$.' : 'Calcule d\'abord l\'intégrale en fonction de $b$, avec une primitive.', hint2: `On obtient $${z}^2 + ${c === 1 ? '' : c}${z}${K ? ` ${plus(-K)}` : ''} = ${V}$ : c'est une équation du second degré.`,
              solution: `${reel ? 'Au bout de $T$ minutes, le volume versé est l\'intégrale du débit' : 'On calcule l\'intégrale en fonction de $b$'} :\n\n$$${reel ? `\\int_0^T (${f})\\,dt = \\left[t^2 + ${c === 1 ? '' : c}t\\right]_0^T = T^2 + ${c === 1 ? '' : c}T` : `\\int_{${a}}^b (${f})\\,dx = b^2 + ${c === 1 ? '' : c}b${K ? ` ${plus(-K)}` : ''}`}$$\n\nOn résout $${poly([1, c, -V - K], z)} = 0$. Le discriminant est $${c * c + 4 * (V + K)} = ${2 * b + c}^2$, et les solutions sont $${b}$ et $${-b - c}$.\n\n${reel ? `Une durée est positive : la pompe a versé $${V}$ litres au bout de $${b}$ minutes.` : `On cherche $b$ plus grand que $${a}$ : $b = ${b}$.`}`,
              fautes: [
                { a: rep(V - c, 2), m: reel ? 'Tu as cherché quand le **débit** atteint ce nombre. Le volume est l\'intégrale du débit.' : 'Tu as résolu $f(b)$ égal au nombre donné. C\'est l\'intégrale qui doit valoir ce nombre.' }, { a: String(-b - c), m: reel ? 'Une durée ne peut pas être négative. L\'équation a deux solutions.' : `Cette valeur est-elle plus grande que $${a}$ ? L'équation a deux solutions.` },
                { a: rep(V, c), m: reel ? 'Tu as gardé le débit du départ. Or le débit augmente avec le temps.' : 'As-tu oublié le terme en $2x$ dans la primitive ?' }]
            });
          },
          () => { // lire la méthode des rectangles
            const [a, n, h, c, t, w] = cherche(() => [rnd(0, 2), rnd(3, 4), pick([0.5, 0.5, 2]), rnd(1, 9), pick([0, 1, 0.5]), pick([1, 1, -1])], ([, , e, , m]) => m !== 0.5 || e === 2), b = a + n * h, K = w > 0 ? c : Math.ceil(b * b) + c, f = (x) => K + w * x * x;
            const X = pas(0, n - 1, n - 1).map((k) => a + (k + t) * h), Y = X.map(f), S = Y.reduce((p, q) => p + q, 0), autre = pas(0, n - 1, n - 1).reduce((p, k) => p + f(a + (k + (t === 1 ? 0 : 1)) * h), 0) * h, arg = `a + ${t ? `(k + ${t === 1 ? 1 : '0.5'})` : 'k'}*h`;
            return exo({
              title: 'Prévoir ce qu\'affiche un programme de rectangles', skill: 'Lire un programme Python de calcul approché',
              statement: `Que vaut le nombre affiché par ce programme ?${programme(['def f(x):', `    return ${w > 0 ? `x**2 + ${K}` : `${K} - x**2`}`, '', `a, b, n = ${a}, ${b}, ${n}`, 'h = (b - a) / n', 's = 0', 'for k in range(n):', `    s = s + f(${arg}) * h`, 'print(s)'], 'python')}*Écrire la valeur exacte, sans arrondir.*`,
              answer: rep(S * h),
              hint1: 'Calcule $h$, puis écris les valeurs prises par $k$ : combien y en a-t-il ? À chaque tour, on ajoute l\'aire d\'un rectangle.', hint2: `$h = ${nb(h)}$ et $k$ va de $0$ à $${n - 1}$. Au premier tour, on calcule $f(${nb(X[0])}) \\times ${nb(h)}$.`,
              solution: `La largeur d'un rectangle est $h = \\dfrac{${nb(b)} - ${a}}{${n}} = ${nb(h)}$. La boucle fait $${n}$ tours, pour $k$ de $0$ à $${n - 1}$.\n\nLes hauteurs sont :\n\n${X.map((x, i) => `- $f(${nb(x)}) = ${nb(Y[i])}$`).join('\n')}\n\nLeur somme est $${nb(S)}$. Le programme affiche $${nb(S)} \\times ${nb(h)} = ${nb(S * h)}$, valeur approchée de $${I(a, nb(b), 'f(x)')}$.`,
              fautes: [
                { a: rep(S), m: 'Tu as additionné les hauteurs. Chaque hauteur est multipliée par la largeur $h$.' }, { a: rep(Math.round(autre * 1e6) / 1e6), m: `Regarde où $f$ est calculée : la formule placée entre parenthèses dit si c'est à gauche, au milieu ou à droite de chaque bande.` },
                { a: rep((S + f(a + (n + t) * h)) * h), m: `\`range(${n})\` donne $${n}$ valeurs de $k$, à partir de $0$. Tu as fait un tour de trop.` }, { a: rep(Y[n - 1] * h), m: 'C\'est le dernier rectangle seulement. La variable `s` additionne tous les rectangles.' }]
            });
          },
          () => { // inégalités de revenus : aire entre la droite y = x et une courbe
            const [n, k] = cherche(() => [rnd(2, 5), rnd(3, 9)], ([u, v]) => { const g = v * (u - 1) / 10 / (u + 1); return g >= 0.15 && g <= 0.55 && g !== 0.5 && Math.abs(g - 1 / 3) > 1e-9; }), a = k / 10, d = nb(a), r = nb((10 - k) / 10), L = (x) => a * x ** n + (1 - a) * x, num = k * (n - 1), den = 10 * (n + 1);
            return exo({
              title: 'Courbe de Lorenz et indice de Gini', skill: 'Calculer une aire entre deux courbes dans une situation économique',
              statement: `Dans un pays, $L(x)$ est la part du revenu total que reçoit la part $x$ la plus pauvre de la population. Par exemple, $L(0{,}5)$ est la part que reçoit la moitié la plus pauvre. Si tous les revenus étaient égaux, on aurait $L(x) = x$.${repere({ x: [0, 1], y: [0, 1], l: 230, norme: true, pasX: 0.2, pasY: 0.2, courbes: [{ f: (x) => x, c: C.orange }, { f: L, nom: 'L' }], plus: (o) => zone(o, (x) => x, 0, 1, C.bleu, L), dit: 'Segment de la droite d\'équation y = x et courbe de L, située en dessous, entre 0 et 1. Les deux se rejoignent aux points (0 ; 0) et (1 ; 1). Le domaine compris entre les deux est colorié.' })}L'**indice de Gini** mesure les inégalités : c'est le **double** de l'aire coloriée. Ici, $L(x) = ${d}x^${n} + ${r}x$.\n\nQuel est l'indice de Gini de ce pays ?\n\n*Écrire un nombre décimal exact ou une fraction irréductible.*`,
              answer: rep(num, den),
              hint1: 'L\'aire coloriée est comprise entre deux courbes : laquelle est au-dessus ?', hint2: `L'aire est l'intégrale de $x - L(x)$ de $0$ à $1$, avec $x - L(x) = ${d}x - ${d}x^${n}$. N'oublie pas de la doubler.`,
              solution: `La droite est au-dessus de la courbe. L'écart est $x - L(x) = ${d}x - ${d}x^${n}$.\n\nL'aire coloriée est :\n\n$$\\int_0^{{1}} (${d}x - ${d}x^${n})\\,dx = ${d} \\times \\left(\\frac{1}{2} - \\frac{1}{${n + 1}}\\right) = ${fr(num, 2 * den)}$$\n\nL'indice de Gini est le double : $${fr(num, den)}$. Il vaut $0$ si tous les revenus sont égaux, et se rapproche de $1$ quand les inégalités sont très fortes.`,
              fautes: [
                { a: rep(num, 2 * den), m: 'C\'est l\'aire coloriée. Relis la définition de l\'indice de Gini.' }, { a: rep(den - num, 2 * den), m: 'C\'est l\'aire sous la courbe de $L$. On cherche l\'aire comprise entre la droite et la courbe.' },
                { a: rep(den - num, den), m: 'Tu as doublé l\'aire sous la courbe de $L$. L\'aire coloriée est entre la droite et la courbe.' }, { a: rep(-num, den), m: 'Une aire est positive : quelle courbe est au-dessus de l\'autre ?' }]
            });
          }
        ],
        4: [
          () => { // polynôme de degré 2 : deux fois par parties
            const [b, c] = cherche(() => [rnd(-5, 5), rnd(-5, 6)], ([u, v]) => u && v + 1 && u - v - 2 && v - 3 && u + v + 2), P = poly([1, b, c]), al = c + 1, be = b - c - 2, K = 2 - b, D = poly([2, b]);
            return exo({
              title: 'Intégrer deux fois par parties', skill: 'Enchaîner deux intégrations par parties',
              statement: `Calculer $J = ${I(0, 1, `(${P})e^x`)}$. On écrit le résultat sous la forme $J = \\alpha e + \\beta$, avec $\\alpha$ et $\\beta$ entiers.${COUPLE('(4 ; -9)').replace('le couple', 'le couple (α ; β)')}`,
              answer: `(${al};${be})`,
              hint1: 'Dérive le polynôme et garde l\'exponentielle. Que devient le degré du polynôme après une première intégration par parties ?', hint2: `Une première fois : $J = \\left[(${P})e^x\\right]_0^{{1}} - ${I(0, 1, `(${D})e^x`)}$. Recommence avec cette nouvelle intégrale.`,
              solution: `**Première fois.** On pose $v(x) = ${P}$ et $u'(x) = e^x$. Alors $v'(x) = ${D}$ et $u(x) = e^x$.\n\nLe crochet $\\left[(${P})e^x\\right]_0^{{1}}$ vaut $${poly([1 + b + c, -c], 'e')}$. Donc $J = ${poly([1 + b + c, -c], 'e')} - K$, avec $K = ${I(0, 1, `(${D})e^x`)}$.\n\n**Deuxième fois.** On pose $v(x) = ${D}$, donc $v'(x) = 2$ :\n\n$$\\begin{aligned} K &= \\left[(${D})e^x\\right]_0^{{1}} - \\int_0^{{1}} 2e^x\\,dx \\\\ &= ${poly([2 + b, -b], 'e')} - 2(e - 1) \\\\ &= ${poly([b, K], 'e') || 0} \\end{aligned}$$\n\n**Conclusion.** $J = ${poly([1 + b + c, -c], 'e')} - ${b > 0 && !K ? poly([b, 0], 'e') : `(${poly([b, K], 'e')})`} = ${poly([al, be], 'e')}$.`,
              fautes: [
                { a: `(${c - 3};${b - c + 2})`, m: 'La dernière intégrale se retrouve avec le mauvais signe. Écris des parenthèses autour de la deuxième intégration par parties.' }, { a: `(${2 * b + c + 5};${-c - b - 2})`, m: 'Vérifie les signes : la formule contient un signe moins devant la nouvelle intégrale, à chaque fois.' },
                { a: `(${al};0)`, m: 'La borne $0$ compte : $e^0 = 1$, et le polynôme n\'y est pas forcément nul.' }, { a: `(${1 + b + c};${-c})`, m: 'C\'est le premier crochet seul. Il reste une intégrale à calculer.' }, { a: `(${b};${K})`, m: 'C\'est la valeur de la deuxième intégrale. Il faut encore la retrancher du premier crochet.' }]
            });
          },
          () => { // droite verticale qui partage une aire
            const inv = Math.random() < 0.5, [a, b, c] = pick(inv ? [[4, 9, 6], [8, 18, 12], [9, 16, 12], [9, 25, 15], [2, 18, 6], [1, 9, 3], [3, 27, 9], [4, 25, 10], [1, 16, 4], [1, 25, 5], [12, 27, 18]] : [[1, 7, 5], [7, 17, 13], [2, 14, 10], [7, 23, 17], [3, 21, 15], [4, 28, 20], [17, 31, 25]]), k = inv ? a * rnd(2, 5) : pick([2, 4, 6]);
            const f = inv ? (x) => k / x : (x) => k * x, tex = inv ? `\\dfrac{${k}}{x}` : `${k}x`, ma = inv ? k / a : k * b, py = [1, 2, 5, 10, 20, 50].find((p) => ma / p <= 7) || 50, px = b > 20 ? 5 : b > 9 ? 2 : 1;
            return exo({
              title: 'Partager une aire en deux', skill: 'Traduire une égalité d\'aires par une équation',
              statement: `Soit $f(x) = ${tex}$ sur $[${a} ; ${b}]$. Une droite verticale, d'équation $x = c$, partage le domaine colorié en deux parties de **même aire**.${repere({ x: [0, b * 1.08], y: [0, ma * 1.12], l: 280, pasX: px, pasY: py, courbes: [{ f, de: a, a: b, nom: 'f' }], plus: (o) => zone(o, f, a, b), dit: `Courbe ${inv ? 'décroissante' : ''} de f entre les abscisses ${a} et ${b}. Le domaine colorié est compris entre la courbe, l'axe des abscisses et les droites x = ${a} et x = ${b}.`.replace('Courbe  de', 'Segment de droite, courbe de') })}Quelle est la valeur de $c$ ?`,
              answer: String(c),
              hint1: `Exprime en fonction de $c$ l'aire de la partie gauche, de $${a}$ à $c$. Fais de même pour la partie droite.`, hint2: inv ? `L'égalité des aires donne $\\ln(c) - \\ln(${a}) = \\ln(${b}) - \\ln(c)$.` : `L'égalité des aires donne $c^2 - ${a * a} = ${b * b} - c^2$.`,
              solution: `$f$ est positive : chaque aire est une intégrale. Une primitive de $f$ est $F(x) = ${inv ? `${k}\\ln(x)` : `${k === 2 ? '' : k / 2}x^2`}$.\n\nOn veut $F(c) - F(${a}) = F(${b}) - F(c)$, c'est-à-dire $2F(c) = F(${a}) + F(${b})$. ${inv ? `On divise par $${k}$ :\n\n$$2\\ln(c) = \\ln(${a}) + \\ln(${b}) = \\ln(${a * b})$$\n\nDonc $\\ln(c^2) = \\ln(${a * b})$, puis $c^2 = ${a * b}$.` : `On divise par $${k / 2 === 1 ? 1 : k / 2}$ :\n\n$$2c^2 = ${a * a} + ${b * b} = ${a * a + b * b}$$\n\nDonc $c^2 = ${c * c}$.`.replace('On divise par $1$ :', 'Cela donne :')} Comme $c$ est positif, $c = ${c}$.\n\nCe n'est pas le milieu de $[${a} ; ${b}]$ : ${inv ? 'la courbe est plus haute à gauche, donc la partie gauche est plus étroite' : 'la courbe est plus haute à droite, donc la partie droite est plus étroite'}.`,
              fautes: [
                { a: rep(a + b, 2), m: 'C\'est le milieu de l\'intervalle. Les deux parties ont alors la même largeur, mais pas la même hauteur.' }, { a: String(c * c), m: 'C\'est la valeur de $c^2$. Il reste une étape.' },
                { a: rep(b - a, 2), m: 'C\'est la moitié de la largeur du domaine. Il faut comparer des aires.' }]
            });
          },
          () => { // les courbes se croisent à l'intérieur de l'intervalle
            const [p, d, e] = cherche(() => [rnd(-3, 2), rnd(2, 4), rnd(1, 2)], ([u, v, w]) => v ** 3 !== 2 * w ** 3 + 3 * v * w * w && u + v + w <= 5), q = p + d, b = q + e, g = poly([p + q, -p * q]) || '0', n1 = d ** 3, n2 = 2 * e ** 3 + 3 * d * e * e, h = poly([-1, p + q, -p * q]);
            return exo({
              title: 'Aire entre deux courbes qui se croisent', skill: 'Étudier la position de deux courbes avant de calculer une aire',
              statement: `Soient $f(x) = x^2$ et $g(x) = ${g}$. Calculer l'aire, en unités d'aire, du domaine compris entre les deux courbes et les droites d'équations $x = ${p}$ et $x = ${b}$.\n\n*Écrire un entier ou une fraction irréductible.*`,
              answer: rep(n1 + n2, 6),
              hint1: 'Cherche d\'abord les abscisses où les courbes se croisent. La même courbe est-elle toujours au-dessus ?', hint2: `$g(x) - f(x) = ${h}$ s'annule en $${p}$ et en $${q}$. Sépare le calcul en $${q}$.`,
              solution: `**Position.** $g(x) - f(x) = ${h} = -(x ${plus(-p)})(x ${plus(-q)})$. Sur $[${p} ; ${q}]$, $g$ est au-dessus. Sur $[${q} ; ${b}]$, $f$ est au-dessus.\n\n**Primitive.** Une primitive de $g - f$ est $H(x) = ${poly([fr(-1, 3), fr(p + q, 2), -p * q, 0])}$.\n\n**Deux aires.**\n\n- De $${p}$ à $${q}$ : $H(${q}) - H(${p}) = ${fr(n1, 6)}$.\n- De $${q}$ à $${b}$ : $-(H(${b}) - H(${q})) = ${fr(n2, 6)}$.\n\n**Total.** L'aire est $${fr(n1, 6)} + ${fr(n2, 6)} = ${fr(n1 + n2, 6)}$ unités d'aire.`.replace(/\(x [+-] 0\)/g, 'x'),
              fautes: [
                { a: [rep(n1 - n2, 6), rep(n2 - n1, 6)], m: 'Tu as intégré la différence des deux fonctions d\'un seul coup. Une des parties compte alors négativement.' }, { a: rep(n1, 6), m: `C'est l'aire de $${p}$ à $${q}$ seulement. Le domaine continue jusqu'à $${b}$.` },
                { a: rep(n2, 6), m: `C'est l'aire de $${q}$ à $${b}$ seulement. Le domaine commence en $${p}$.` }]
            });
          },
          () => { // trois démonstrations, un seul ordre possible
            const cas = rnd(1, 3), cr = Math.random() < 0.5, k = rnd(2, 9), [x1, x2] = cr ? ['f(x)', 'f(x + h)'] : ['f(x + h)', 'f(x)'], D = 'F(x + h) - F(x)', q = `\\int_0^{{1}} \\frac{x^n}{x + ${k}}\\,dx`;
            const [sujet, etapes, retenir, indice] = cas === 1 ? [
              `La fonction $f$ est continue, positive et **${cr ? 'croissante' : 'décroissante'}** sur $[a ; b]$. On note $F(x)$ l'aire sous sa courbe entre $a$ et $x$. On veut montrer que $F' = f$. On traite ici $h > 0$, et le cas $h < 0$ est analogue.`,
              [`L'aire sous la courbe entre $x$ et $x + h$ est égale à $${D}$.`, `$f$ est ${cr ? 'croissante' : 'décroissante'}, donc cette aire est comprise entre celles de deux rectangles de largeur $h$ : $h${x1} \\leqslant ${D} \\leqslant h${x2}$.`, `On divise chaque membre de cet encadrement par $h$ : $${x1} \\leqslant \\frac{${D}}{h} \\leqslant ${x2}$.`, 'Quand $h$ tend vers $0$, les deux membres extrêmes tendent vers $f(x)$, car $f$ est continue.', 'D\'après le théorème des gendarmes, le quotient tend donc lui aussi vers $f(x)$ : c\'est $F\'(x)$.'],
              'Le taux d\'accroissement de l\'aire est coincé entre deux valeurs de $f$, qui se rapprochent.', 'Pars de l\'aire d\'une bande, encadre-la, puis fais apparaître un taux d\'accroissement.'
            ] : cas === 2 ? [
              'Les fonctions $u$ et $v$ sont dérivables sur $[a ; b]$, de dérivées continues. On veut démontrer la formule d\'intégration par parties.',
              ['Le produit $uv$ est dérivable, et $(uv)\' = u\'v + uv\'$.', 'La fonction $uv$ est donc une primitive de cette somme : $\\int_a^b (u\'v + uv\') = \\big[uv\\big]_a^b$.', 'Par linéarité, on sépare cette intégrale en deux : $\\int_a^b u\'v + \\int_a^b uv\' = \\big[uv\\big]_a^b$.', 'On retranche enfin la seconde intégrale des deux membres : $\\int_a^b u\'v = \\big[uv\\big]_a^b - \\int_a^b uv\'$.'],
              'La formule vient de la dérivée d\'un produit, que l\'on intègre.', 'De quelle formule de dérivation part-on ?'
            ] : [
              `Pour $n \\in \\mathbb{N}$, on pose $I_n = ${q}$. On veut montrer que la suite $(I_n)$ tend vers $0$.`,
              [`Pour $x$ dans $[0 ; 1]$, on a $x + ${k} \\geqslant ${k}$, donc $0 \\leqslant \\frac{1}{x + ${k}} \\leqslant \\frac{1}{${k}}$.`, `On multiplie cet encadrement par $x^n$, qui est positif : $0 \\leqslant \\frac{x^n}{x + ${k}} \\leqslant \\frac{x^n}{${k}}$.`, `On intègre ces inégalités de $0$ à $1$ : $0 \\leqslant I_n \\leqslant \\frac{1}{${k}}\\int_0^{{1}} x^n\\,dx$.`, `La dernière intégrale vaut $\\frac{1}{n + 1}$, donc $0 \\leqslant I_n \\leqslant \\frac{1}{${k}(n + 1)}$.`, 'Le membre de droite tend vers $0$. On conclut avec le théorème des gendarmes.'],
              'On encadre la fonction, on intègre l\'encadrement, puis on passe à la limite.', 'On ne sait pas calculer $I_n$ simplement : on commence par encadrer la fonction.'
            ];
            return ordre({ titre: 'Démonstration du chapitre à reconstituer', competence: 'Enchaîner les arguments d\'une démonstration sur les intégrales', sujet, etapes, retenir, indice });
          }
        ]
      };
    }
  });
})();
