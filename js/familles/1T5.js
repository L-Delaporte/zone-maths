/**
 * 1T5 (1re technologique, Dérivation : nombre dérivé, tangente et variations) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/1T5.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, fr, par, plus, poly, txt, rep, repPoly, exo, qcm, multi } = G.atelier;
  const { C, fig, L, T, ligne, point, repere } = G.atelierFigures;
  const { signes } = G.atelierTableaux;

  const NB = '\n\n*Écrire seulement le nombre.*';
  const rond = (x) => Math.round(x * 1e6) / 1e6 + 0;
  const distincts = (l) => new Set(l.map(rond)).size === l.length;
  /** Valeur d'un polynôme, puis coefficients de sa dérivée (du plus haut degré au terme constant) */
  const val = (c, x) => rond(c.reduce((s, k) => s * x + k, 0));
  const der = (c) => c.slice(0, -1).map((k, i) => rond(k * (c.length - 1 - i)));
  /** Facteur (x − r), ou x ; puis k(x − r)(x − s) */
  const mon = (t) => (t === 0 ? 'x' : `(x ${plus(-t)})`);
  const fac = (k, u, v) => `${k === 1 ? '' : k === -1 ? '-' : nb(k)}${v === 0 ? mon(v) + mon(u) : mon(u) + mon(v)}`;
  /** Droite y = mx + p, comme l'élève l'écrit */
  const eq = (m, p) => `y=${repPoly([rond(m), rond(p)])}`;
  /** Coefficients [x³, x², x, 1] lus dans « 2x^3 - 0{,}5x + 3 » */
  const lire = (s, v = 'x') => {
    const k = [0, 0, 0, 0], t = s.replace(/\s/g, '').replace(/\{,\}/g, '.').replace(/\\,/g, '');
    for (const m of t.matchAll(v === 't' ? /([+-]?)(\d*\.?\d*)(t?)((?:\^[23])?)/g : /([+-]?)(\d*\.?\d*)(x?)((?:\^[23])?)/g)) {
      if (!m[2] && !m[3]) continue;
      k[m[4] ? 3 - Number(m[4][1]) : m[3] ? 2 : 3] += (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : Number(m[2]));
    }
    return k;
  };
  const lit = (t) => { const f = t.match(/(-?)\\frac\{(-?\d+)\}\{(-?\d+)\}/); return f ? (f[1] ? -1 : 1) * f[2] / f[3] : Number((t.replace(/\{,\}/g, '.').replace(/\\,/g, '').match(/-?\d+(?:\.\d+)?/) || [NaN])[0]); };

  /** Courbe qui change de sens en r1 et en r2 : monte = true si elle monte d'abord */
  const vague = (r1, y1, r2, y2, k1, k2) => { const s = y1 > y2 ? 1 : -1; return (x) => { if (x < r1) return y1 - s * k1 * (x - r1) ** 2; if (x > r2) return y2 + s * k2 * (x - r2) ** 2; const t = (x - r1) / (r2 - r1); return y1 + (y2 - y1) * t * t * (3 - 2 * t); }; };

  Object.assign(G, {
    fautes_1T5(q, o) {
      const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' '), expr = (s.match(/[fB]\(x\) = ([^$]+)\$/) || [])[1] || '';
      const bon = q.options ? q.options[q.correctIndex] : '', faux = (q.options || []).filter((c) => c !== bon);
      /** Liste de [valeur, message] : réponse écrite, ou choix d'un QCM qui a cette valeur ; reste : message des autres choix */
      const nombres = (l, reste) => (q.options
        ? faux.map((c) => { const v = lit(c.split('=').pop()), e = l.find(([x]) => Math.abs(x - v) < 1e-9); return { a: c, m: e ? e[1] : reste }; })
        : l.map(([x, m]) => ({ a: Number.isInteger(rond(x * 1000)) ? rep(rond(x)) : rond(x), m })));
      /** De même avec des droites [m, p, message] */
      const droites = (l, reste) => (q.options
        ? faux.map((c) => { const [, , m, p] = lire(c.split('=').pop()), e = l.find(([u, v]) => u === m && v === p); return { a: c, m: e ? e[2] : reste }; })
        : l.filter(([u, v]) => u || v).map(([u, v, m]) => ({ a: eq(u, v), m })));
      const PENTE = 'Le nombre dérivé est la **pente** de la tangente : la différence des ordonnées, divisée par la différence des abscisses.';
      const tangente = (a, m, fa) => [
        ...(a ? [[m, fa, `Ta droite passe-t-elle par le point de la courbe d'abscisse $${a}$ ? Dans la formule, la pente multiplie $x - a$, et non $x$ seul.`]] : []),
        ...(a ? [[m, rond(fa + m * a), 'Vérifie le signe en développant $f\'(a)(x - a)$ : le produit par $-a$ change de signe si $a$ est négatif.']] : []),
        [fa, m, 'Tu as pris l\'image pour la pente. Dans $y = mx + p$, le coefficient $m$ est le nombre dérivé.'],
        [-m, rond(fa - m * a), 'Recalcule la pente de la tangente. En ce point, la courbe monte-t-elle, ou descend-elle ?'],
        [m, rond(0 - m * a), 'N\'oublie pas d\'ajouter $f(a)$ à la fin de la formule.']
      ];
      switch (q.title) {
        case 'Dérivée d\'une fonction polynôme': case 'Dérivée d\'un polynôme': {
          const c = lire(expr), k = c[3], d = der(c), CST = 'La dérivée d\'une constante est nulle : le terme sans $x$ disparaît.';
          const E = [[[0, ...d.slice(0, 2), d[2] + k], CST], [[0, c[0], c[1], c[2]], 'L\'exposant passe bien devant en facteur : $(x^2)\' = 2x$ et $(x^3)\' = 3x^2$. Tu as seulement baissé les exposants.'], [[...d, 0], 'Quand on dérive, l\'exposant diminue de $1$ : $(x^2)\' = 2x$, et non $2x^2$.'], [[0, -d[0], d[1], d[2]], 'Vérifie le signe du terme de plus haut degré : le coefficient garde son signe.'], [[0, d[0], -d[1], d[2]], 'Vérifie le signe de chaque terme : un coefficient garde son signe quand on dérive.'], [[0, d[0], c[1], d[2]], 'Reprends le terme en $x^2$ : sa dérivée est le coefficient multiplié par $2x$.']];
          if (q.options) return faux.map((t) => { const v = lire(t.split('=').pop()), e = E.find(([p]) => p.every((x, i) => x === v[i])); return { a: t, m: e ? e[1] : 'Dérive terme à terme : $(x^3)\' = 3x^2$, $(x^2)\' = 2x$, $(x)\' = 1$. Un coefficient reste en facteur, une constante disparaît.' }; });
          return E.map(([p, m]) => ({ a: repPoly(p), m }));
        }
        case 'Nombre dérivé en un point': {
          const c = lire(expr), a = Number((s.match(/f'\((-?\d+)\)/) || [])[1]), d = der(c), v = val(d, a);
          return nombres([
            [val(c, a), `C'est l'image $f(${a})$. On demande $f'(${a})$ : dérive d'abord, puis remplace $x$ par $${a}$.`],
            [val(d, -a), `Refais le remplacement avec des parenthèses : $x = ${a}$. Le signe compte.`],
            [rond(v - d[2]), 'Le terme en $x$ a pour dérivée une constante : l\'as-tu gardée dans $f\'(x)$ ?'],
            [rond(v + c[3]), 'La constante de $f(x)$ disparaît quand on dérive.'],
            [val([c[0], c[1], c[2]], a), 'Tu as baissé les exposants sans les placer devant : $(x^2)\' = 2x$ et $(x^3)\' = 3x^2$.']
          ], 'Écris d\'abord $f\'(x)$, puis remplace $x$ par le nombre donné, avec des parenthèses.');
        }
        case 'Nombre dérivé lu sur une tangente': case 'Nombre dérivé et tangente': {
          const M = [...(/Points marqués/.test(q.statement) ? q.statement.replace(/−/g, '-').match(/Points marqués[^"]*/)[0] : s).matchAll(/[AB] ?\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]);
          if (M.length < 2) return [];
          const [[x, y], [z, t]] = M, m = (t - y) / (z - x);
          return nombres([
            [y, 'C\'est l\'ordonnée de $A$, donc l\'image. Le nombre dérivé est la **pente** de la tangente.'],
            ...(m && Math.abs(m) !== 1 ? [[1 / m, 'Vérifie la place des deux différences : celle des ordonnées en haut, celle des abscisses en bas.']] : []),
            [-m, 'Regarde si la tangente monte ou descend de gauche à droite : cela donne le signe de sa pente.'],
            ...(Math.abs(z - x) === 1 ? [] : [[t - y, 'C\'est la différence des ordonnées. Il reste à la diviser par la différence des abscisses.']]),
            [t, 'C\'est l\'ordonnée de $B$. Le nombre dérivé est une pente : il faut comparer les deux points.'],
            [x, 'C\'est l\'abscisse de $A$. On demande la pente de la tangente en ce point.']
          ], PENTE);
        }
        case 'Équation d\'une tangente lue sur une figure': {
          const M = [...q.statement.replace(/−/g, '-').match(/Points marqués[^"]*/)[0].matchAll(/[AB] ?\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]);
          const [[x, y], [z, t]] = M;
          return droites(tangente(x, (t - y) / (z - x), y), 'Contrôle ta droite : elle doit passer par $A$ **et** par $B$. Remplace $x$ par leurs abscisses.');
        }
        case 'Équation réduite d\'une tangente': case 'Tangente à une courbe de degré 3': case 'Équation de tangente': {
          const c = lire(expr), a = +s.match(/abscisse \$(-?\d+)\$/)[1];
          return droites(tangente(a, val(der(c), a), val(c, a)), 'Contrôle ta droite : sa pente doit être $f\'(a)$, et elle doit passer par le point $(a ; f(a))$.');
        }
        case 'Tangente parallèle à une droite': {
          const c = lire(expr), D = lire(s.match(/équation \$y = ([^$]+)\$/)[1]), m = D[2], a = (m - c[2]) / 2 / c[1], fa = val(c, a);
          return droites([
            [m, D[3], 'C\'est la droite $D$ elle-même. La tangente a la même pente, mais elle touche la courbe.'],
            [m, fa, 'La pente convient. Mais l\'image $f(a)$ n\'est pas l\'ordonnée à l\'origine : utilise $y = f\'(a)(x - a) + f(a)$.'],
            [m, rond(fa + m * a), 'Vérifie le signe en développant $f\'(a)(x - a)$.'],
            [m, rond(0 - m * a), 'N\'oublie pas d\'ajouter $f(a)$ à la fin de la formule.']
          ], 'La tangente cherchée a la même pente que $D$ et passe par un point de la courbe. Contrôle ces deux conditions.');
        }
        case 'Vitesse instantanée': {
          const [, a, b] = lire(s.match(/d\(t\) = ([^$]+)\$/)[1], 't'), t = +s.match(/t = (\d+)\$/)[1], d = rond(a * t * t + b * t);
          return nombres([
            [d, 'C\'est la distance parcourue, $d(t)$. La vitesse est la dérivée : calcule $d\'(t)$ avant de remplacer $t$.'],
            [d / t, 'C\'est la vitesse **moyenne** depuis le départ, ou ce qu\'on trouve en oubliant le $2$ de $(t^2)\' = 2t$. On demande la vitesse à un instant.'],
            ...(b ? [[rond(2 * a * t), 'N\'oublie pas le terme en $t$ : sa dérivée est une constante, qui s\'ajoute.'], [rond(2 * a * t + b * t), 'Le terme en $t$ a pour dérivée une constante : il ne faut plus le multiplier par $t$.']] : []),
            [rond(2 * a), 'C\'est le coefficient de $t$ dans $d\'(t)$. Il reste à remplacer $t$ par l\'instant demandé.']
          ], 'Dérive $d(t)$ terme à terme, puis remplace $t$ par l\'instant demandé.');
        }
        case 'Sens de variation et signe de la dérivée': case 'Intervalle de décroissance': {
          const c = lire(expr), r = -c[2] / 2 / c[1];
          return faux.map((t) => ({ a: t, m: lit(t.replace(/\\infty/g, '')) === r ? 'Prends un nombre de cet intervalle et calcule $f\'(x)$ : a-t-il le signe qui correspond à la question ?' : 'La borne doit être le nombre où $f\'(x)$ s\'annule. Remplace $x$ par ta borne dans $f\'(x)$ : trouves-tu $0$ ?' }));
        }
        case 'Signe de la dérivée lu sur une courbe': {
          const B = (t) => (t.match(/-?\d+/g) || []).map(Number).join(), [xa, xb] = s.match(/dérivable sur \$\[(-?\d+) ; (-?\d+)\]/).slice(1).map(Number);
          return faux.map((t) => ({
            a: t, m: B(t) === B(bon) ? 'Au point où la courbe change de sens, la tangente est horizontale : la dérivée y vaut $0$. L\'inégalité est-elle stricte ?'
              : B(t) === `${xa},${xb}` ? 'La courbe change de sens de variation sur cet intervalle : la dérivée y change donc de signe.'
                : lit(t) === xa || Number(B(t).split(',')[1]) === xb ? 'Sur cet intervalle, la courbe monte-t-elle ou descend-elle ? Compare avec le signe demandé.' : 'On demande des **abscisses** : lis-les sur l\'axe horizontal, pas sur l\'axe vertical.'
          }));
        }
        case 'Extremum d\'une fonction du second degré': {
          const c = lire(expr), r = -c[2] / 2 / c[1];
          return nombres([
            [r, 'C\'est le nombre où $f\'$ s\'annule. L\'extremum est l\'**image** de ce nombre par $f$.'],
            [val(c, -r), 'Vérifie le nombre où $f\'(x)$ s\'annule : remplace-le dans $f\'(x)$, tu dois trouver $0$.'],
            [c[3], 'C\'est $f(0)$. L\'extremum se calcule là où $f\'$ s\'annule.'],
            [0, 'C\'est la valeur de $f\'$ au point cherché. On demande la valeur de $f$.']
          ], 'Cherche où $f\'(x)$ s\'annule, puis calcule l\'image de ce nombre par $f$, avec des parenthèses.');
        }
        case 'Extremum local d\'un polynôme de degré 3': case 'Maximum local d\'une fonction de degré 3': {
          const c = lire(expr), F = s.match(/f'\(x\) = ([^$]+)\$/)[1].replace(/\s/g, ''), R = [...F.matchAll(/\(x([+-]\d+)\)/g)].map((m) => -Number(m[1])), Z = R.length < 2 ? [...R, 0] : R;
          const max = /maximum/.test(s), u = (val(c, Z[0]) > val(c, Z[1])) === max ? Z[0] : Z[1], w = u === Z[0] ? Z[1] : Z[0];
          return nombres([
            [val(c, w), 'Tu as calculé l\'image de l\'autre racine de $f\'$. Regarde le signe de $f\'$ avant et après chacune.'],
            [u, 'C\'est une abscisse, une racine de $f\'$. On demande la **valeur** de $f$ en ce point.'], [w, 'C\'est une abscisse, une racine de $f\'$. On demande une **valeur** de $f$.'],
            ...(Z.includes(0) ? [] : [[c[3], 'C\'est $f(0)$. L\'extremum local se calcule en une racine de $f\'$.']]),
            [val(c, -u), 'Vérifie le signe des racines de $f\'$ : le facteur $x - r$ s\'annule en $r$, le facteur $x + r$ en $-r$.']
          ], 'Dresse le tableau de signes de $f\'$, choisis la bonne racine, puis calcule son image par $f$.');
        }
        case 'Bénéfice maximal': {
          const c = lire(expr), z = s.match(/B'\(x\) = ([^$]+)\$/), r = z ? +z[1].match(/x - (\d+)/)[1] : -c[2] / 2 / c[1];
          return nombres([
            [r, 'C\'est la quantité à produire. On demande le bénéfice : calcule l\'image de ce nombre par $B$.'],
            [rond(val(c, r) - c[3]), 'Reprends le calcul de $B(x)$ : le terme constant doit rester, avec son signe.'],
            ...(c[0] ? [[rond(val(c, r) - 2 * c[0] * r ** 3), 'Reprends le terme en $x^3$ : son coefficient est négatif, il faut donc le retrancher.']] : []),
            [c[3], 'C\'est $B(0)$, le résultat quand on ne vend rien.'],
            [-c[3], 'Ce nombre vient du terme constant de $B(x)$. Le maximum se calcule là où $B\'$ s\'annule en changeant de signe.']
          ], 'Cherche où $B\'(x)$ passe du signe $+$ au signe $-$, puis calcule l\'image de ce nombre par $B$.');
        }
        case 'Boîte de volume maximal : dimension': case 'Boîte de volume maximal : volume': {
          const t = s.replace(/\\,/g, ''), car = t.match(/carrée de carton de \$(\d+)\$/), rec = t.match(/rectangulaire de carton de \$(\d+)\$ cm sur \$(\d+)\$/), S = Number((t.match(/avec \$(\d+)\$ cm² de carton/) || t.match(/limite à \$(\d+)\$ cm/) || [])[1]), surf = /cm² de carton/.test(t);
          const quoi = /volume/.test(q.title.split(' : ')[1]) ? 'V' : /Pour quelle valeur de \$x\$/.test(t) ? 'x' : 'y';
          const [A, B] = car ? [+car[1], +car[1]] : rec ? [+rec[1], +rec[2]] : [0, 0], x = car ? A / 6 : rec ? +t.match(/4\(x - (\d+)\)/)[1] : surf ? Math.sqrt(S / 3) : S / 6;
          const dims = A ? [A - 2 * x, B - 2 * x, x] : [x, x, surf ? x / 2 : 2 * x], y = A ? dims[0] : dims[2], V = rond(dims[0] * dims[1] * dims[2]), bord = B / 2;
          const NOM = A ? (quoi === 'y' ? 'C\'est la hauteur de la boîte. On demande une dimension du fond : que retire-t-on à la plaque ?' : 'C\'est la valeur de $x$. Il reste à calculer le volume.') : (quoi === 'y' ? 'C\'est le côté de la base. Calcule ensuite la hauteur avec la formule de l\'énoncé.' : 'C\'est la valeur de $x$. Il reste à calculer le volume.');
          return nombres([
            ...(A ? [[bord, 'Avec $x$ égal à cette valeur, il ne reste plus de fond : le volume est nul. Étudie le signe de $V\'(x)$ entre les valeurs permises.'], ...(rec && quoi === 'x' ? [[A * B / 12 / x, 'Ce nombre annule bien $V\'(x)$, mais regarde l\'intervalle donné pour $x$ : est-ce une valeur permise ?']] : [])] : surf ? [] : [[S / 4, 'Avec $x$ égal à cette valeur, la hauteur est nulle, et le volume aussi. Étudie le signe de $V\'(x)$.']]),
            ...(quoi === 'V' ? [] : [[V, 'C\'est un volume, en cm³. On demande une longueur, en cm.']]),
            ...(quoi === 'x' ? [[y, A ? 'C\'est une dimension du fond de la boîte. On demande $x$, le côté des carrés découpés.' : 'C\'est la hauteur de la boîte. On demande $x$, le côté de la base.']] : [[x, NOM]]),
            ...(quoi === 'V' ? [[rond(dims[0] * dims[1]), 'C\'est l\'aire du fond de la boîte. Il reste à multiplier par la hauteur.'], [y, 'C\'est une longueur. Le volume est le produit des trois dimensions de la boîte.'], ...(A ? [[A * B, 'C\'est l\'aire de la plaque, en cm². On demande le volume de la boîte, une fois les coins découpés.'], [rond(A * B * x), 'Le fond de la boîte est plus petit que la plaque : on a retiré $x$ de chaque côté.'], [rond((A - x) * (B - x) * x), 'On retire un carré à **chaque** bout de la plaque : combien de fois $x$ faut-il soustraire ?'], [rond(B / 4 * (A - B / 2) * (B / 2)), `C'est le volume pour $x = ${nb(B / 4)}$. Est-ce une valeur où $V'(x)$ change de signe ?`]]
              : [[rond(x ** 3), 'C\'est le volume d\'un cube de côté $x$. La hauteur de la boîte n\'est pas $x$ : calcule-la avec la formule de l\'énoncé.'],
                ...(surf ? [[2 * x ** 3, 'Reprends le calcul de la hauteur : as-tu bien divisé par $4x$, et pas seulement par $x$ ?'], [rond(x / 8 * (S - x * x / 4)), `C'est le volume pour $x = ${nb(x / 2)}$. Est-ce une valeur où $V'(x)$ change de signe ?`]]
                  : [[5 * x ** 3, 'Reprends le calcul de la hauteur : le tour de la base compte **quatre** côtés, pas un seul.'], [6 * x ** 3, 'Tu as pris toute la limite pour la hauteur. Le tour de la base en occupe une partie.']])])] : []),
            ...(quoi === 'y' && A ? [[A - x, 'On retire un carré à **chaque** bout de la plaque : combien de fois $x$ faut-il soustraire ?'], ...(rec ? [[dims[1], 'C\'est une dimension du fond, mais l\'énoncé demande son plus grand côté.']] : [])] : []),
            ...(quoi === 'y' && surf ? [[2 * x, 'Reprends le calcul de la hauteur : as-tu bien divisé par $4x$, et pas seulement par $x$ ?']] : []),
            ...(quoi === 'y' && !A && !surf ? [[5 * x, 'Reprends le calcul de la hauteur : le tour de la base compte **quatre** côtés, pas un seul.']] : []),
            [0, 'Quand le volume est nul, il n\'est pas maximal. Étudie le signe de $V\'(x)$.']
          ].filter((e, i, l) => l.findIndex((f) => f[0] === e[0]) === i), quoi === 'x' ? 'Étudie le signe de $V\'(x)$ : le maximum est atteint là où il passe de $+$ à $-$.' : 'Cherche d\'abord la valeur de $x$ où $V\'(x)$ passe de $+$ à $-$, puis calcule les dimensions de la boîte.');
        }
        case 'Boîte de volume maximal':
          return [{ a: /64/, m: 'Contrôle ce volume : le fond de la boîte est un carré de côté $12 - 2x$, et sa hauteur est $x$.' }, { a: /= 6/, m: 'Avec $x = 6$, il ne reste plus de fond : le volume est nul.' }, { a: /./, m: 'Calcule $V\'(x)$ pour cette valeur de $x$ : est-ce que la dérivée s\'annule ?' }];
        case 'Corriger l\'erreur : dériver un polynôme': {
          const c = lire(s.match(/f\(x\) = ([^$]+)\$/)[1]), d = der(c);
          const fin = lire(s.match(/Ligne 4\*\* : \$f'\(x\) = ([^$]+)\$/)[1]);
          const E = [{ a: repPoly(fin), m: 'C\'est le résultat du travail proposé, qui contient une erreur. Dérive toi-même chaque terme.' }, { a: repPoly([d[0], d[1], d[2] + c[3]]), m: 'La dérivée d\'une constante est nulle : le terme sans $x$ disparaît.' }, { a: repPoly([c[0], c[1], c[2]]), m: 'L\'exposant passe devant en facteur : $(x^3)\' = 3x^2$. Tu as seulement baissé les exposants.' }];
          return E.filter((e, i) => E.findIndex((x) => x.a === e.a) === i && e.a !== repPoly(d));
        }
        case 'Trouver l\'erreur : dériver un polynôme':
          return [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(q.answer)), m: 'Dérive toi-même chaque terme, puis compare avec chaque ligne, dans l\'ordre. On cherche la première qui n\'est pas juste.' }];
        default: return [];
      }
    },

    familles_1T5() {
      return {
        1: [
          () => { // f(a) ou f'(a) sur une même figure
            const P = [[0, 1], [1, 1], [-1, 1], [2, 1], [-2, 1], [1, 2], [-1, 2], [3, 1], [-3, 1]];
            const { A, B, h, k, D } = cherche(() => {
              const x = rnd(-4, -1), z = rnd(x + 3, 4), A0 = [x, rnd(-3, 3), pick(P)], B0 = [z, rnd(-3, 3), pick(P)], d = z - x, [u, v] = [A0, B0].map((k) => k[2][0] / k[2][1]);
              return { A: A0, B: B0, u, v, k: pick([0, 1]), D: pick([true, true, false]), h: (w) => { const t = (w - x) / d; return (2 * t ** 3 - 3 * t * t + 1) * A0[1] + (t ** 3 - 2 * t * t + t) * d * u + (3 * t * t - 2 * t ** 3) * B0[1] + (t ** 3 - t * t) * d * v; } };
            }, ({ A: a, B: b, u, v, h: g, k: i, D: j }) => u !== v && distincts(j ? (([w, l, p, r]) => [l, w[1], w[0], r, ...(l ? [-l] : []), ...(Math.abs(l) === 1 || !l ? [] : [1 / l])])(i ? [b, v, a, u] : [a, u, b, v]) : (([w, l, p]) => [w[1], l, w[0], p[1]])(i ? [b, v, a] : [a, u, b]))
              && [a, b].every(([x, y, [n, m]]) => Math.abs(y) + Math.abs(n) <= 5 && Math.abs(x) + m <= 5) && Array.from({ length: 41 }, (_, i) => a[0] - 1 + i * (b[0] - a[0] + 2) / 40).every((x) => Math.abs(g(x)) <= 4.9));
            const [M, N, X] = k ? [B, A, 'B'] : [A, B, 'A'], [x, y, [n, m]] = M, pente = n / m, bout = ([a, b, [i, j]]) => [a + j, b + i];
            const F = repere({ x: [-5, 5], y: [-5, 5], pasX: 1, pasY: 1, courbes: [{ f: h, nom: 'f', de: A[0] - 1, a: B[0] + 1 }], points: [[A[0], A[1], 'A'], [B[0], B[1], 'B']],
              plus: ({ X: U, Y: V }) => [A, B].map(([a, b, [i, j]]) => L(U(a - j), V(b - i), U(a + j), V(b + i), { c: C.rouge, w: 2.2 })).join(''),
              dit: `Courbe de f et ses tangentes en A(${txt(A[0])} ; ${txt(A[1])}) et en B(${txt(B[0])} ; ${txt(B[1])}). La tangente en A passe aussi par (${bout(A).map(txt).join(' ; ')}). La tangente en B passe aussi par (${bout(B).map(txt).join(' ; ')}).` });
            const HAUT = `Tu as lu l'ordonnée de $${X}$ : c'est $f(${x})$. Le nombre dérivé $f'(${x})$ est la **pente** de la tangente en $${X}$.`, PEN = `C'est la pente de la tangente en $${X}$, donc $f'(${x})$. L'image $f(${x})$ est la **hauteur** du point $${X}$.`;
            return exo({
              title: 'Image ou nombre dérivé sur une figure', skill: 'Distinguer une image et un nombre dérivé sur un graphique',
              statement: `Voici la courbe d'une fonction $f$ et un morceau de ses tangentes aux points $A$ et $B$. ${F}Lire $f${D ? '\'' : ''}(${x})$.\n\n*Écrire un nombre entier ou une fraction, par exemple 3/4.*`,
              answer: D ? rep(n, m) : rep(y), hint1: D ? 'Le signe « prime » demande une pente. De quelle droite ?' : 'Il n\'y a pas de signe « prime ». Cherche-t-on une hauteur ou une pente ?',
              hint2: D ? `Pars de $${X}$ et suis la tangente jusqu'à un autre nœud du quadrillage : de combien avance-t-on ? De combien monte-t-on, ou descend-on ?` : `Quelle est l'ordonnée du point de la courbe d'abscisse $${x}$ ?`,
              solution: D ? `$f'(${x})$ est la pente de la tangente au point $${X}$, d'abscisse $${x}$.${n ? ` En partant de $${X}$, on avance de $${m}$ et on ${n > 0 ? 'monte' : 'descend'} de $${Math.abs(n)}$.` : ' Cette tangente est horizontale.'}\n\nDonc $f'(${x}) = ${fr(n, m)}$. À ne pas confondre avec l'image $f(${x}) = ${y}$, qui est la hauteur du point.`
                : `$f(${x})$ est l'ordonnée du point de la courbe d'abscisse $${x}$ : c'est le point $${X}(${x} ; ${y})$.\n\nDonc $f(${x}) = ${y}$. À ne pas confondre avec la pente de la tangente en ce point, $f'(${x}) = ${fr(n, m)}$.`,
              fautes: D ? [{ a: rep(y), m: HAUT }, ...(n ? [{ a: rep(-n, m), m: 'Regarde la tangente de gauche à droite : monte-t-elle, ou descend-elle ? Sa pente doit avoir le signe correspondant.' }] : []), ...(n && m !== Math.abs(n) ? [{ a: rep(m, n), m: 'Une pente, c\'est « de combien on monte » divisé par « de combien on avance ». Vérifie l\'ordre du quotient.' }] : []), { a: rep(N[2][0], N[2][1]), m: `C'est la pente de l'autre tangente. Repère le point de la courbe d'abscisse $${x}$.` }, { a: rep(x), m: `$${x}$ est l'abscisse du point. On demande la pente de la tangente en ce point.` }]
                : [{ a: rep(n, m), m: PEN }, { a: rep(x), m: `$${x}$ est l'abscisse du point. On demande son ordonnée.` }, { a: rep(N[1]), m: `C'est l'ordonnée de l'autre point marqué. Repère celui dont l'abscisse est $${x}$.` }]
            });
          },
          () => { // signe de f(a), signe de f'(a)
            const { r, y, f, p, S, W } = cherche(() => {
              const r1 = rnd(-3, 0), r2 = rnd(r1 + 2, 4), s = pick([1, -1]), y1 = s * rnd(1, 4), y2 = y1 - s * rnd(2, 7), g = vague(r1, y1, r2, y2, pick([0.5, 1, 1.5]), pick([0.5, 1, 1.5]));
              const l = [rnd(-4, r1 - 1), rnd(r1 + 1, r2 - 1), rnd(r2 + 1, 5)], sg = [s, -s, s], [i, j, k] = melange([0, 1, 2]), w = Array.from({ length: 4 }, () => pick([true, false]));
              return { r: [r1, r2], y: [y1, y2], f: g, p: l, S: sg, W: [i, j, k, ...w] };
            }, ({ r: R, y: Y, f: g, p: l, S: sg, W: [i, j, k, ...w] }) => Y.every((v) => v && Math.abs(v) <= 4) && l.every((x, n) => Math.abs(g(x)) >= 0.7 && Math.abs(g(x)) <= 4.5 && (n !== 1 || (x > R[0] && x < R[1]))) && l[0] < R[0] && g(l[i]) * sg[i] < 0 && w.some(Boolean) && w.some((v) => !v));
            const [i, j, k, ...w] = W, signe = (x, v) => { const pos = v ? x > 0 : x < 0; return pos ? '> 0' : '< 0'; }, ou = (x) => (x > 0 ? 'au-dessus' : 'en dessous'), sens = (x) => (x > 0 ? 'monte' : 'descend'), e = pick([0, 1]);
            const D = (n, v) => ({ t: `$f'(${p[n]}) ${signe(S[n], v)}$`, v, p: `à l'abscisse $${p[n]}$, la courbe ${sens(S[n])} : $f'(${p[n]})$ est ${S[n] > 0 ? 'positif' : 'négatif'}.` });
            return multi({
              titre: 'Signe d\'un nombre dérivé lu sur une courbe', competence: 'Lire le signe d\'une image et d\'un nombre dérivé',
              sujet: `Voici la courbe d'une fonction $f$. ${repere({ x: [-5, 6], y: [-5, 5], pasX: 1, pasY: 1, courbes: [{ f, nom: 'f' }], points: [[r[0], y[0], ''], [r[1], y[1], '']], dit: `Courbe de f. Elle ${sens(S[0])} jusqu'au point (${txt(r[0])} ; ${txt(y[0])}), ${sens(S[1])} jusqu'au point (${txt(r[1])} ; ${txt(y[1])}), puis ${sens(S[2])}. ${p.map((x) => `À l'abscisse ${txt(x)}, elle est ${ou(f(x))} de l'axe des abscisses.`).join(' ')}` })}Aux deux points marqués, la tangente est horizontale.`, question: 'Quelles affirmations sont vraies ?',
              propositions: melange([D(i, w[0]), D(j, w[1]), { t: `$f(${p[k]}) ${signe(f(p[k]), w[2])}$`, v: w[2], p: `le point de la courbe d'abscisse $${p[k]}$ est ${ou(f(p[k]))} de l'axe des abscisses : $f(${p[k]})$ est ${f(p[k]) > 0 ? 'positif' : 'négatif'}.` },
                w[3] ? { t: `$f'(${r[e]}) = 0$`, v: true, p: `la tangente au point d'abscisse $${r[e]}$ est horizontale : sa pente est nulle.` } : pick([true, false]) ? { t: `$f'(${p[k]}) = 0$`, v: false, p: `à l'abscisse $${p[k]}$, la courbe ${sens(S[k])} : $f'(${p[k]})$ est ${S[k] > 0 ? 'positif' : 'négatif'}, donc non nul.` } : { t: `$f(${r[e]}) = 0$`, v: false, p: `$f(${r[e]}) = ${y[e]}$. C'est la dérivée qui est nulle en ce point.` }]).map((x) => ({ ...x, p: x.p[0].toUpperCase() + x.p.slice(1) })),
              indice: '$f(a)$ est une hauteur, $f\'(a)$ est une pente. De quoi parle chaque affirmation ?', indice2: 'Pour $f(a)$, regarde si le point est au-dessus ou en dessous de l\'axe des abscisses. Pour $f\'(a)$, regarde si la courbe monte ou descend.'
            });
          },
          () => { // chemin inverse
            const { c, k } = cherche(() => ({ c: pick([[0, rnd(-5, 6, [0]), rnd(-9, 9, [0])], [rnd(-3, 4, [0]), rnd(-5, 5, [0]), rnd(-9, 9, [0])], [rnd(-3, 4, [0]), 0, rnd(-9, 9, [0])]]), k: rnd(1, 9) * pick([1, -1]) }), ({ c: u, k: v }) => distincts([u[2], v, 0]) && !(u[0] === 2 && u[1] === 0 && u[2] === -6));
            const f = [...c, k], d = der(f), e = (l) => `$f(x) = ${poly(l)}$`, dg = c[0] ? 3 : 2;
            return qcm({
              title: 'Retrouver une fonction d\'après sa dérivée', skill: 'Contrôler une dérivée en dérivant',
              statement: `Laquelle de ces fonctions a pour dérivée $f'(x) = ${poly(d)}$ ?`,
              bon: e(f), faux: [[e([...d, k]), `Dérive cette fonction : l'exposant passe devant en facteur. Trouves-tu $${poly(d)}$ ?`],
                ...melange([[e([...c.slice(0, 2), 0, c[2] + (c[2] === k ? 1 : 0)]), `Dérive cette fonction : la dérivée d'une constante est nulle. D'où viendrait le terme $${d[2]}$ ?`],
                  [e([0, ...d.slice(0, 2), d[2] + k]), 'Tu as gardé la dérivée elle-même, ou presque. On cherche la fonction **de départ**, avant de dériver.'],
                  [e(dg === 3 ? [c[0], c[1], -c[2], k] : [0, c[1], -c[2], k]), 'Dérive cette fonction, puis compare chaque signe avec celui de la dérivée donnée.']])],
              hint1: 'On connaît la dérivée, on cherche la fonction de départ. Comment peut-on tester chaque proposition ?', hint2: `Le terme $${poly([d[dg === 3 ? 0 : 1], ...Array(dg - 1).fill(0)])}$ est la dérivée d'un terme en $x^${dg}$. Quel est le coefficient de ce terme ?`,
              solution: `On dérive chaque proposition et on compare. Pour ${e(f)} :\n$$f'(x) = ${[c[0] && `${par(c[0])} \\times 3x^2`, c[1] && `${par(c[1])} \\times 2x`, `${par(c[2])}`].filter(Boolean).join(' + ')} = ${poly(d)}$$\nLa constante $${k}$ disparaît. C'est la bonne fonction.`
            });
          },
          () => { // limite lue dans un tableau de taux
            const { a, m, k } = cherche(() => ({ a: rnd(-4, 6, [0]), m: rnd(-16, 24) / 2, k: rnd(-3, 3, [0]) }), ({ a: x, m: u }) => u && u !== x && !(x === 2 && u === 4) && Math.abs(u) > 0.5);
            const H = [-0.1, -0.01, 0.01, 0.1], taux = H.map((h) => rond(m + k * h));
            return exo({
              title: 'Nombre dérivé avec un tableau de taux', skill: 'Comprendre le nombre dérivé comme limite du taux de variation',
              statement: `Le tableau donne le taux de variation d'une fonction $f$ entre $${a}$ et $${a} + h$, pour quatre valeurs de $h$.\n\n| $h$ | ${H.map((h) => `$${nb(h)}$`).join(' | ')} |\n|---|---|---|---|---|\n| taux | ${taux.map((t) => `$${nb(t)}$`).join(' | ')} |\n\nQuand $h$ est de plus en plus proche de $0$, vers quel nombre ce taux semble-t-il aller ? C'est la valeur de $f'(${a})$ que le tableau suggère.${NB}`,
              answer: rep(m), hint1: 'Regarde les deux colonnes du milieu : $h$ y est le plus proche de $0$.', hint2: `Le nombre cherché est entre $${nb(Math.min(taux[1], taux[2]))}$ et $${nb(Math.max(taux[1], taux[2]))}$.`,
              solution: `Quand $h$ passe de $0{,}1$ à $0{,}01$, le taux passe de $${nb(taux[3])}$ à $${nb(taux[2])}$. De l'autre côté, il passe de $${nb(taux[0])}$ à $${nb(taux[1])}$.\n\nDes deux côtés, il se rapproche de $${nb(m)}$. Le tableau suggère donc $f'(${a}) = ${nb(m)}$.`,
              fautes: [{ a: [rep(taux[1]), rep(taux[2])], m: 'C\'est un taux calculé pour une valeur de $h$ encore non nulle. Continue : que se passe-t-il quand $h$ est encore plus proche de $0$ ?' }, { a: [rep(taux[0]), rep(taux[3])], m: 'C\'est un taux pour une valeur de $h$ assez grande. Regarde vers quoi il évolue quand $h$ est plus proche de $0$.' }, { a: '0', m: 'C\'est $h$ qui va vers $0$. On demande vers quel nombre va le **taux**.' }, { a: rep(a), m: `$${a}$ est l'abscisse. On demande la limite du taux de variation.` }]
            });
          }
        ],
        2: [
          () => { // la tangente passe aussi par…
            const { a, y, n, m, h, inv } = cherche(() => { const [u, v] = pick([[1, 1], [-1, 1], [2, 1], [-2, 1], [3, 1], [-3, 1], [4, 1], [-4, 1], [1, 2], [-1, 2], [3, 2], [-3, 2]]); return { a: rnd(-5, 6), y: rnd(-9, 9), n: u, m: v, h: rnd(-6, 6, [0, 1]) * v, inv: pick([false, false, true]) }; },
              ({ a: x, y: z, n: u, m: v, h: d }) => { const p = u / v, b = x + d, w = z + p * d; return x - d !== d && Math.abs(b) <= 9 && Math.abs(w) <= 12 && b && x && distincts([w, z, p * d, p, p * b + z, p * b, x, b, z + p, z - p * d]); });
            const p = n / m, b = a + h, w = y + p * h, P = nb(p), avance = `${h > 0 ? 'avance' : 'recule'} de $${Math.abs(h)}$`;
            return exo({
              title: 'Un autre point de la tangente', skill: 'Utiliser la pente d\'une tangente pour la construire',
              statement: `Une fonction $f$ vérifie $f(${a}) = ${y}$ et $f'(${a}) = ${P}$. On veut tracer la tangente à sa courbe au point d'abscisse $${a}$, sur une feuille quadrillée.\n\nCette tangente passe par un point ${inv ? `d'ordonnée $${w}$. Quelle est son abscisse` : `d'abscisse $${b}$. Quelle est son ordonnée`} ?${NB}`,
              answer: rep(inv ? b : w), hint1: `Quel point de la courbe est aussi sur la tangente ? Quelle est la pente de cette droite ?`, hint2: inv ? `De l'ordonnée $${y}$ à l'ordonnée $${w}$, de combien monte-t-on ou descend-on ?` : `Pars du point $(${a} ; ${y})$. Quand on avance de $1$, l'ordonnée varie de $${P}$.`,
              solution: `La tangente passe par le point $(${a} ; ${y})$ et sa pente est $${P}$.\n\n${inv ? `De l'ordonnée $${y}$ à l'ordonnée $${w}$, la variation est $${w} - ${par(y)} = ${nb(p * h)}$. Or, pour une variation de $h$ en abscisse, l'ordonnée varie de $${P} \\times h$. Donc $h = \\dfrac{${nb(p * h)}}{${P}} = ${h}$ : on ${avance}.\n\nL'abscisse cherchée est $${a} ${plus(h)} = ${b}$.` : `De l'abscisse $${a}$ à l'abscisse $${b}$, on ${avance}. L'ordonnée varie de $${P} \\times ${par(h)} = ${nb(p * h)}$.\n\nL'ordonnée cherchée est $${y} ${plus(p * h)} = ${w}$.`}\n\nOn place les points $(${a} ; ${y})$ et $(${b} ; ${w})$, puis on trace la droite.`,
              fautes: inv ? [{ a: rep(h), m: `C'est le déplacement horizontal depuis le point d'abscisse $${a}$. Il reste à trouver l'abscisse d'arrivée.` }, { a: rep(a - h), m: 'Vérifie le sens du déplacement : la tangente monte-t-elle ou descend-elle quand on avance ?' }, { a: rep(w - y), m: 'C\'est la variation de l\'ordonnée. Utilise la pente pour trouver le déplacement horizontal.' }]
                : [{ a: rep(p * h), m: `C'est la variation de l'ordonnée. Le point de départ est à l'ordonnée $${y}$.` }, { a: rep(p * b + y), m: `Tu as multiplié la pente par $${b}$. Il faut la multiplier par le **déplacement** depuis l'abscisse $${a}$.` }, { a: rep(y - p * h), m: 'Vérifie le sens du déplacement et le signe de la pente : l\'ordonnée augmente-t-elle, ou diminue-t-elle ?' }, { a: rep(y + p), m: 'C\'est l\'ordonnée quand on avance de $1$ seulement. De combien faut-il se déplacer ici ?' }, { a: rep(p * b), m: `C'est la pente multipliée par $${b}$. La tangente ne passe pas forcément par l'origine : pars du point $(${a} ; ${y})$.` }]
            });
          },
          () => { // coût marginal
            const { S, al, be, ga, n } = cherche(() => { const t = pick([['savons', [0.01], [2, 3], [15, 40], [6, 16], 10], ['tee-shirts imprimés', [0.02, 0.03], [4, 7], [20, 60], [5, 20], 10], ['chaises', [0.1, 0.2], [18, 30], [80, 200], [4, 12], 5], ['planches de skate', [0.05, 0.1], [12, 20], [30, 90], [4, 16], 5]]); return { S: t[0], al: pick(t[1]), be: rnd(...t[2]), ga: 10 * rnd(...t[3]), n: t[5] * rnd(...t[4]) }; },
              ({ al: a, be: b, n: x }) => 2 * a * x >= 0.8 && 2 * a * x < 2 * b && rond(2 * a * x + b) !== x && !(a === 0.1 && x === 50));
            const c = [al, be, ga], m = rond(2 * al * n + be), cout = val(c, n);
            return exo({
              title: 'Coût marginal d\'une production', skill: 'Interpréter un nombre dérivé comme un coût marginal',
              statement: `Un atelier fabrique des ${S}. Le coût total de fabrication de $q$ ${S}, en euros, est $C(q) = ${poly(c, 'q')}$.\n\nLe coût marginal $C'(q)$ donne environ le coût d'un objet de plus. Calculer le coût marginal, en euros, pour $q = ${n}$.${NB}`,
              answer: rep(m), hint1: 'Le coût marginal n\'est pas le coût total : quelle fonction faut-il calculer d\'abord ?', hint2: `Dérive $C(q)$ terme à terme : $(q^2)' = 2q$, $(q)' = 1$, et une constante a une dérivée nulle.`,
              solution: `On dérive le coût total :\n$$C'(q) = ${nb(al)} \\times 2q + ${be} = ${poly(der(c), 'q')}$$\nPour $q = ${n}$ :\n$$C'(${n}) = ${nb(rond(2 * al))} \\times ${n} + ${be} = ${nb(m)}$$\nAprès $${n}$ objets, en fabriquer un de plus coûte environ $${nb(m)}$ €. Les frais fixes de $${nb(ga)}$ € n'y changent rien : ils sont déjà payés.`,
              fautes: [{ a: rep(cout), m: `C'est le coût **total** de $${n}$ objets. Le coût marginal s'obtient avec la dérivée.` }, { a: rond(cout / n), m: 'C\'est le coût **moyen** d\'un objet. Le coût marginal s\'obtient avec la dérivée.' }, { a: rep(rond(al * n + be)), m: 'Reprends la dérivée du terme en $q^2$ : $(q^2)\' = 2q$. As-tu oublié ce $2$ ?' }, { a: rep(rond(m + ga)), m: 'La dérivée d\'une constante est nulle : les frais fixes n\'apparaissent pas dans $C\'(q)$.' }, { a: rep(rond(2 * al * n)), m: 'Le terme en $q$ a une dérivée non nulle, une constante. L\'as-tu ajoutée ?' }, { a: rep(rond(m + al)), m: `C'est $C(${n + 1}) - C(${n})$, le coût exact de l'objet suivant. L'énoncé demande $C'(${n})$.` }]
            });
          },
          () => { // tableau de signes de f'
            const { x, S, u, W } = cherche(() => { const A = rnd(-8, -4), r1 = rnd(A + 2, 0), r2 = rnd(r1 + 3, 5), D = rnd(r2 + 2, 9), s = pick([['+', '-', '+'], ['-', '+', '-'], ['+', '-', '+'], ['-', '+', '-'], ['+', '+', '-'], ['-', '-', '+'], ['+', '-', '-'], ['-', '+', '+']]); return { x: [A, r1, r2, D], S: s, u: [pick([0, 1, 2]), pick([0, 1, 2]), pick([0, 1])], W: Array.from({ length: 4 }, () => pick([true, false])) }; }, ({ x: X, u: [i, j], W: w }) => i !== j && X[j + 1] - X[j] >= 3 && w.some(Boolean) && w.some((v) => !v));
            const [i, j, k] = u, r = x[k + 1], mot = (b) => (b ? 'croissante' : 'décroissante'), up = (n) => S[n] === '+', a = rnd(x[j] + 1, x[j + 1] - 2), b = rnd(a + 1, x[j + 1] - 1), change = S[k] !== S[k + 1], vrai = change ? (up(k) ? 'maximum' : 'minimum') : '';
            const loc = W[2] && change ? vrai : vrai === 'maximum' ? 'minimum' : vrai === 'minimum' ? 'maximum' : pick(['maximum', 'minimum']), vl = change && loc === vrai, z = x[2 - k];
            const P = [
              { t: `$f$ est ${mot(up(i) === W[0])} sur $[${x[i]} ; ${x[i + 1]}]$.`, v: W[0], p: `Sur cet intervalle, $f'(x)$ est ${up(i) ? 'positif' : 'négatif'} : $f$ est ${mot(up(i))}.` },
              { t: `$f(${a}) ${up(j) === W[1] ? '<' : '>'} f(${b})$`, v: W[1], p: `$f$ est ${mot(up(j))} sur $[${x[j]} ; ${x[j + 1]}]$, donc $f(${a}) ${up(j) ? '<' : '>'} f(${b})$.` },
              { t: `$f$ admet un ${loc} local en $${r}$.`, v: vl, p: change ? `En $${r}$, $f'$ passe de $${S[k]}$ à $${S[k + 1]}$ : c'est un ${vrai} local.` : `En $${r}$, $f'$ s'annule sans changer de signe : il n'y a pas d'extremum.` },
              W[3] ? { t: `La tangente au point d'abscisse $${z}$ est horizontale.`, v: true, p: `$f'(${z}) = 0$ : la pente de la tangente est nulle.` } : pick([true, false]) ? { t: `La tangente au point d'abscisse $${b}$ est horizontale.`, v: false, p: `$f'(${b})$ est ${up(j) ? 'positif' : 'négatif'}, donc la pente de la tangente n'est pas nulle.` } : { t: `La courbe de $f$ coupe l'axe des abscisses en $${z}$.`, v: false, p: `$f'(${z}) = 0$ donne une tangente horizontale. Rien ne dit que $f(${z}) = 0$.` }
            ];
            if (!P.some((l) => l.v)) P[0] = { t: `$f$ est ${mot(up(i))} sur $[${x[i]} ; ${x[i + 1]}]$.`, v: true, p: `Sur cet intervalle, $f'(x)$ est ${up(i) ? 'positif' : 'négatif'}.` };
            return multi({
              titre: 'Lire un tableau de signes de la dérivée', competence: 'Déduire les variations d\'une fonction du signe de sa dérivée',
              sujet: `Une fonction $f$ est définie sur $[${x[0]} ; ${x[3]}]$. Voici le tableau de signes de sa **dérivée** $f'$.\n\n${signes({ x: x.map(String), lignes: [['f\'(x)', S[0], '0', S[1], '0', S[2]]] })}\n\n`, question: 'Quelles affirmations peut-on déduire de ce tableau ?', propositions: melange(P),
              indice: 'Commence par ajouter, au brouillon, la ligne des variations de $f$ : une flèche par intervalle.', indice2: 'Là où $f\'(x)$ est positif, $f$ est croissante. Un extremum local demande un **changement** de signe.'
            });
          }
        ],
        3: [
          () => { // courbe de f'
            const { k, u, v, max } = cherche(() => { const r = rnd(-4, 2); return { k: pick([1, -1, 0.5, -0.5, 0.25, -0.25]), u: r, v: r + rnd(2, 6), max: pick([true, false]) }; }, ({ k: a, u: r, v: t }) => t <= 5 && r + t !== 0 && distincts([r, t, (r + t) / 2, -a * (t - r) ** 2 / 4]) && Math.abs(a) * (t - r) ** 2 / 4 >= 0.75 && Math.abs(a) * (t - r) ** 2 / 4 <= 4.5);
            const g = (x) => k * (x - u) * (x - v), bon = (k > 0) === max ? u : v, autre = bon === u ? v : u, s = (u + v) / 2, m = max ? 'maximum' : 'minimum', av = max ? 'positif' : 'négatif', ap = max ? 'négatif' : 'positif';
            return exo({
              title: 'Variations lues sur la courbe de la dérivée', skill: 'Déduire les variations d\'une fonction de la courbe de sa dérivée',
              statement: `Attention : la courbe tracée ici est celle de la **dérivée** $f'$, et non celle de $f$. ${repere({ x: [-5, 6], y: [-5, 5], pasX: 1, pasY: 1, courbes: [{ f: g, nom: 'f′' }], points: [[u, 0, ''], [v, 0, '']], dit: `Courbe de la dérivée de f : une parabole tournée vers le ${k > 0 ? 'haut' : 'bas'}, qui coupe l'axe des abscisses en ${txt(u)} et ${txt(v)}. Son sommet a pour abscisse ${txt(s)}.` })}En quelle valeur de $x$ la fonction $f$ admet-elle un ${m} local ?${NB}`,
              answer: rep(bon), hint1: 'Que doit faire $f\'$ pour que $f$ ait un extremum local ? Où cela se voit-il sur la courbe ?', hint2: 'Regarde où la courbe de $f\'$ est au-dessus de l\'axe des abscisses : là, $f$ est croissante. En dessous, $f$ est décroissante.',
              solution: `On lit le **signe** de $f'$ : la courbe est ${k > 0 ? 'au-dessus' : 'en dessous'} de l'axe à l'extérieur de $${u}$ et $${v}$, ${k > 0 ? 'en dessous' : 'au-dessus'} entre les deux.\n\n| $x$ | $-\\infty$ | | $${u}$ | | $${v}$ | | $+\\infty$ |\n|---|---|---|---|---|---|---|---|\n| $f'(x)$ | | $${k > 0 ? '+' : '-'}$ | $0$ | $${k > 0 ? '-' : '+'}$ | $0$ | $${k > 0 ? '+' : '-'}$ | |\n| $f(x)$ | | ${k > 0 ? '↗' : '↘'} | | ${k > 0 ? '↘' : '↗'} | | ${k > 0 ? '↗' : '↘'} | |\n\nEn $${bon}$, $f'(x)$ devient ${ap} après avoir été ${av} : $f$ admet un ${m} local en $${bon}$.`,
              fautes: [{ a: rep(s), m: `C'est l'abscisse du sommet de la courbe tracée, celle de $f'$. On cherche un extremum de $f$ : regarde le **signe** de $f'$.` }, { a: rep(autre), m: 'En ce point, $f\'$ s\'annule bien. Quel est son signe juste avant, et juste après ? $f$ ' + (max ? 'monte-t-elle, puis descend-elle ?' : 'descend-elle, puis monte-t-elle ?') }, { a: rep(rond(g(s))), m: 'C\'est l\'ordonnée du sommet de la courbe de $f\'$. On demande une abscisse, là où $f\'$ change de signe.' }, { a: '0', m: 'Ce n\'est pas l\'axe des ordonnées qui compte : cherche où la courbe de $f\'$ coupe l\'axe des **abscisses**.' }].slice(0, u && v ? 4 : 3)
            });
          },
          () => { // freinage
            const { S, a, w } = cherche(() => { const t = pick([['Une voiture', 'La conductrice freine', [2.5, 3, 3.5, 4], [12, 36]], ['Un tramway', 'Le conducteur freine', [0.5, 0.6, 0.75], [6, 15]], ['Un vélo', 'La cycliste freine', [1, 1.5, 2], [5, 10]], ['Un train', 'La conductrice freine', [0.25, 0.3, 0.4], [20, 40]]]); return { S: t, a: pick(t[2]), w: rnd(...t[3]) }; },
              ({ a: x, w: y }) => { const t = y / 2 / x, d = y * t / 2; return Math.abs(t * 2 - Math.round(t * 2)) < 1e-9 && Math.abs(d * 10 - Math.round(d * 10)) < 1e-9 && t >= 2 && distincts([t, d, y, y * t, 2 * x]); });
            const t = rond(w / 2 / a), d = rond(w * t / 2);
            return exo({
              title: 'Distance de freinage', skill: 'Utiliser la vitesse instantanée dans un problème',
              statement: `${S[0]} roule à $${w}$ m/s. ${S[1]} : au bout de $t$ secondes de freinage, la distance parcourue depuis le début du freinage est, en mètres, $d(t) = ${poly([-a, w, 0], 't')}$. Cette formule est valable jusqu'à l'arrêt.\n\nQuelle distance, en mètres, est parcourue pendant tout le freinage ?${NB}`,
              answer: rep(d), hint1: 'À l\'arrêt, que vaut la vitesse ? Comment l\'obtient-on à partir de $d(t)$ ?', hint2: `La vitesse est $d'(t) = ${poly([-2 * a, w], 't')}$. À quel instant est-elle nulle ?`,
              solution: `**Vitesse.** On dérive la distance :\n$$d'(t) = ${nb(-a)} \\times 2t + ${w} = ${poly([-2 * a, w], 't')}$$\n**Instant de l'arrêt.** La vitesse est nulle quand $${poly([-2 * a, w], 't')} = 0$, soit $t = \\dfrac{${w}}{${nb(2 * a)}} = ${nb(t)}$.\n\n**Distance.** $d(${nb(t)}) = ${nb(-a)} \\times ${nb(t)}^2 + ${w} \\times ${nb(t)} = ${nb(d)}$.\n\nLe freinage dure $${nb(t)}$ s, et la distance parcourue est $${nb(d)}$ m.`,
              fautes: [{ a: rep(t), m: 'C\'est la **durée** du freinage, en secondes. On demande une distance, en mètres.' }, { a: rep(rond(w * t)), m: `C'est la distance parcourue sans freiner, à $${w}$ m/s. Remplace $t$ dans l'expression complète de $d(t)$.` }, { a: '0', m: 'La distance n\'est pas nulle : c\'est la **vitesse** qui l\'est à l\'arrêt. As-tu dérivé $d(t)$ ? N\'oublie pas que $(t^2)\' = 2t$.' }, { a: rep(w), m: 'C\'est la vitesse au début du freinage. On demande une distance.' }, ...(a === 1 ? [] : [{ a: rep(rond(w / a)), m: 'Vérifie l\'instant de l\'arrêt, avec $(t^2)\' = 2t$. Puis calcule la distance à cet instant.' }])]
            });
          },
          () => { // ligne fausse variable
            const n = rnd(1, 4), sorte = pick([0, 1]), N = prenom();
            const { a, r, c } = cherche(() => { const x = pick([1, 2, 3, -1, -2, -3]); return { a: x, r: rnd(-5, 5, [0]), c: (n === 1 && sorte ? 2 * x : 1) * rnd(-9, 9, [0]) }; }, ({ a: x, r: s, c: k }) => {
              if (Math.abs(k) > 12) return false; const b = -2 * x * s, z = n === 1 ? (sorte ? -(b + k) / 2 / x : 2 * s) : n === 2 ? -s : s;
              return b + k !== 0 && z !== s === n < 3 && z !== 0 && distincts([val([x, b, k], z), z, val([x, b, k], s)].slice(0, n < 3 ? 3 : 2)) && !(x === 1 && b === -4);
            });
            const f = [a, -2 * a * r, c], fp = der(f), dF = n === 1 ? (sorte ? [2 * a, fp[1] + c] : [a, f[1]]) : fp, z = n === 1 ? -dF[1] / dF[0] : n === 2 ? -r : r, bas = (a > 0) !== (n === 3), V = n === 4 ? z : val(f, z), V0 = val(f, r), ext = a > 0 ? 'minimum' : 'maximum';
            const lignes = [`$f'(x) = ${poly(dF)}$`, `$f'(x)$ s'annule en $${z}$.`, `$f'(x)$ est ${bas ? 'négatif' : 'positif'} avant $${z}$, ${bas ? 'positif' : 'négatif'} après.`, `Donc $f$ admet un ${bas ? 'minimum' : 'maximum'}, égal à $${V}$.`];
            const pourquoi = [sorte ? `La dérivée de la constante $${c}$ est nulle : elle ne reste pas dans $f'(x)$.` : `La dérivée de $x^2$ est $2x$ : le facteur $2$ a été oublié.`, `On résout $${poly(fp)} = 0$ : la solution est $${r}$, et non $${-r}$.`, `Le coefficient de $x$ dans $f'(x)$ est $${fp[0]}$, ${a > 0 ? 'positif : $f\'(x)$ est négatif, puis positif' : 'négatif : $f\'(x)$ est positif, puis négatif'}.`, `$${r}$ est l'**abscisse** où l'extremum est atteint. Sa valeur est l'image $f(${r}) = ${V0}$.`][n - 1];
            return exo({
              title: 'Étude de variations à contrôler', skill: 'Contrôler chaque étape d\'une étude de fonction',
              statement: `Soit $f(x) = ${poly(f)}$. ${N.nom} étudie les variations de $f$.\n\n${lignes.map((l, i) => `**Ligne ${i + 1}** : ${l}`).join('\n\n')}\n\nCe travail contient une erreur. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`,
              answer: String(n), hint1: 'Vérifie chaque ligne à partir de celles qui la précèdent, sans sauter d\'étape.', hint2: 'Contrôle dans l\'ordre : la dérivée terme à terme, le nombre qui l\'annule, son signe avec un nombre choisi de chaque côté, puis l\'extremum.',
              solution: `La première ligne fausse est la **ligne ${n}**. ${pourquoi}\n\n**Travail corrigé.** $f'(x) = ${poly(fp)}$ s'annule en $${r}$. $f'(x)$ est ${a > 0 ? 'négatif avant, positif après' : 'positif avant, négatif après'} : $f$ admet un ${ext}, égal à $f(${r}) = ${V0}$.`,
              fautes: [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(n)), m: 'Refais cette ligne à partir de celles qui la précèdent, puis vérifie toutes les autres. On cherche la première qui n\'est pas juste.' }]
            });
          },
          () => { // coefficient inconnu
            const { cas, k, a, b, c } = cherche(() => ({ cas: pick([0, 1, 2]), k: rnd(-5, 6, [0]), a: rnd(-3, 4, [0]), b: rnd(-8, 8, [0]), c: rnd(-9, 9, [0]) }), (t) => { const { cas: i, k: u, a: x, b: v } = t; const m = i === 0 ? 2 * u * x + v : i === 1 ? 2 * v * x + u : 3 * x * x + 2 * u * x; const q0 = [2 * x, 1, 2 * x][i], n = m - q0 * u, E0 = [m, (m + n) / q0, (m - [v * x + t.c, v * x * x + t.c, x ** 3 + t.c][i]) / [x * x, x, x * x][i], (m - [v, v * x, x * x][i]) / [x, 1, x][i], ...(q0 === 1 ? [] : [m - n])]; return u !== q0 && distincts([u, ...E0]) && Math.abs(m) <= 30 && u !== m && x !== 1 && u !== v && u !== x && (i !== 1 || Math.abs(v) <= 4) && (m !== 0 || i < 2); });
            const f = [`kx^2 ${plus(b)}x ${plus(c)}`, `${poly([b, 0, 0])} + kx ${plus(c)}`, `x^3 + kx^2 ${plus(c)}`][cas].replace(/([+-] )1x/, '$1x'), d = [`2kx ${plus(b)}`, `${poly([2 * b, 0])} + k`, '3x^2 + 2kx'][cas], m = [2 * k * a + b, 2 * b * a + k, 3 * a * a + 2 * k * a][cas];
            const [u, v] = [[2 * a, b], [1, 2 * b * a], [2 * a, 3 * a * a]][cas], T1 = u === 1 ? 'k' : `${u}k`, fa = [[a * a, b * a + c], [a, b * a * a + c], [a * a, a ** 3 + c]][cas], sansDeux = [[a, b], [1, b * a], [a, a * a]][cas];
            const E = [{ a: rond((m - fa[1]) / fa[0]), m: `Tu as utilisé $f(${a})$, l'image. La pente de la tangente est donnée par $f'(${a})$ : commence par dériver.` }, { a: rond((m - sansDeux[1]) / sansDeux[0]), m: 'Reprends la dérivée : $(x^2)\' = 2x$ et $(x^3)\' = 3x^2$. L\'exposant passe devant en facteur.' }, { a: rond((m + v) / u), m: 'Vérifie le passage d\'un membre à l\'autre quand tu résous l\'équation en $k$ : on soustrait le même nombre des deux côtés.' }, ...(u === 1 ? [] : [{ a: rep(m - v), m: `Il reste une division : dans l'équation, $k$ est multiplié par $${u}$.` }]), { a: rep(m), m: m ? 'C\'est la pente de la tangente, donnée par l\'énoncé. On cherche le coefficient $k$.' : 'C\'est la pente de la tangente. On cherche le coefficient $k$ qui donne cette pente.' }];
            return exo({
              title: 'Coefficient à retrouver', skill: 'Traduire une condition sur la tangente par une équation',
              statement: `Soit $f(x) = ${f}$, où $k$ est un nombre à déterminer. Au point d'abscisse $${a}$, la tangente à la courbe de $f$ ${m ? `a pour coefficient directeur $${m}$` : 'est horizontale'}.\n\nQuelle est la valeur de $k$ ?${NB}`,
              answer: rep(k), hint1: 'Que vaut $f\'(a)$ quand on connaît la pente de la tangente en $a$ ? Dérive $f$ en gardant la lettre $k$.', hint2: `$k$ est un nombre, comme un autre coefficient : $f'(x) = ${d}$.`,
              solution: `On dérive en traitant $k$ comme un nombre : $f'(x) = ${d}$.\n\nLa pente de la tangente au point d'abscisse $${a}$ est $f'(${a})$. ${m ? '' : 'La tangente est horizontale, donc cette pente est nulle. '}On résout :\n$$\\begin{aligned} ${T1} ${plus(v)} &= ${m} \\\\ ${T1} &= ${m - v}${u === 1 ? '' : ` \\\\ k &= ${k}`} \\end{aligned}$$\nLa valeur cherchée est $k = ${k}$.`,
              fautes: E.filter((e) => Math.abs(Number(e.a) - k) > 1e-9).map((e) => ({ a: typeof e.a === 'number' && Number.isInteger(e.a) ? rep(e.a) : e.a, m: e.m }))
            });
          }
        ],
        4: [
          () => { // sortie de piste le long de la tangente
            const { k, s, t, a } = cherche(() => ({ k: pick([0.2, 0.25, 0.4, 0.5, 1]), s: rnd(4, 10), t: rnd(2, 8) / 2, a: rnd(1, 7) }), ({ k: u, s: r, t: v, a: x }) => { const y = u * (x - r) ** 2 + v, m = 2 * u * (x - r), z = x - y / m; return x < r - 1 && y <= 8 && Number.isInteger(rond(y * 100)) && m < 0 && Number.isInteger(rond(z * 4)) && z <= 11 && distincts([z, x, r, y, -y / m, y - m * x, m]); });
            const c = [k, -2 * k * s, rond(k * s * s + t)], g = (x) => val(c, x), y = g(a), m = rond(2 * k * (a - s)), z = rond(a - y / m), p = rond(y - m * a), X = Math.min(12, Math.max(s + 2, Math.ceil(z) + 1));
            return exo({
              title: 'Sortie de piste en ligne droite', skill: 'Utiliser une tangente pour modéliser une trajectoire',
              statement: `Sur ce plan, vu de dessus, une piste de karting suit la courbe de $f(x) = ${poly(c)}$. Un kart la parcourt de gauche à droite. Une barrière est posée le long de l'axe des abscisses. ${repere({ x: [0, X], y: [0, 9], pasX: 1, pasY: 1, courbes: [{ f: g, nom: 'piste' }], points: [[a, y, 'A']], dit: `Courbe qui descend depuis la gauche, passe par A(${a} ; ${txt(y)}), atteint son point le plus bas (${s} ; ${txt(t)}), puis remonte. Elle ne touche pas l'axe des abscisses.` })}Au point $A$, d'abscisse $${a}$, le kart dérape et file tout droit, le long de la **tangente** à la piste.\n\nÀ quelle abscisse heurte-t-il la barrière ?${NB}`,
              answer: rep(z), hint1: 'La trajectoire après $A$ est une droite. De quoi a-t-on besoin pour écrire son équation ?', hint2: `Calcule $f(${a})$ et $f'(${a})$, écris l'équation de la tangente, puis cherche le point d'ordonnée $0$.`,
              solution: `**Le point $A$.** $f(${a}) = ${nb(y)}$.\n\n**La pente.** $f'(x) = ${poly(der(c))}$, donc $f'(${a}) = ${nb(m)}$.\n\n**La tangente.** $y = ${m === -1 ? '-' : nb(m)}(x - ${a}) + ${nb(y)}$, soit $y = ${poly([m, p])}$.\n\n**La barrière.** Elle correspond à $y = 0$ : $${poly([m, p])} = 0$ donne $x = ${nb(z)}$.\n\nLe kart heurte la barrière à l'abscisse $${nb(z)}$.`,
              fautes: [{ a: rep(p), m: 'Tu as calculé l\'ordonnée de la tangente pour $x = 0$. La barrière est sur l\'axe des **abscisses** : quelle coordonnée vaut $0$ sur cet axe ?' }, { a: rond(-y / m), m: 'C\'est la distance parcourue vers la droite **depuis** $A$. On demande l\'abscisse du point d\'arrivée.' }, { a: rep(s), m: 'C\'est l\'abscisse du point le plus bas de la piste. Le kart, lui, a quitté la piste en $A$.' }, { a: rep(a), m: 'C\'est l\'abscisse de $A$, là où le kart quitte la piste. Où arrive-t-il ensuite ?' }, { a: rep(y), m: 'C\'est l\'ordonnée de $A$. Il reste à suivre la tangente jusqu\'à la barrière.' }]
            });
          },
          () => { // extremum absolu
            const borne = pick([true, false]), max = pick([true, false]);
            const { k, u, v, d, A, B } = cherche(() => { const r = rnd(-3, 2), t = r + rnd(1, 4); return { k: pick([1, -1, 2, -2]), u: r, v: t, d: rnd(-9, 9), A: r - rnd(1, 3), B: t + rnd(1, 3) }; }, ({ k: a, u: r, v: t, d: e, A: i, B: j }) => {
              if (a * (r + t) % 2) return false; const c = [a, -1.5 * a * (r + t), 3 * a * r * t, e], l = [i, r, t, j].map((x) => val(c, x)), w = max ? Math.max(...l) : Math.min(...l), n = l.indexOf(w);
              return (n === 0 || n === 3) === borne && distincts(l) && Math.max(...l.map(Math.abs)) <= 120 && distincts([...l, i, r, t, j, e]) && !(i === -3 && j === 3);
            });
            const c = [k, -1.5 * k * (u + v), 3 * k * u * v, d], X = [A, u, v, B], Y = X.map((x) => val(c, x)), w = max ? Math.max(...Y) : Math.min(...Y), n = Y.indexOf(w), loc = (k > 0) === max ? 1 : 2, s = k > 0 ? ['+', '-', '+'] : ['-', '+', '-'], fl = (t) => (t === '+' ? '↗' : '↘'), mot = max ? 'grande' : 'petite', nom = max ? 'maximum' : 'minimum';
            return exo({
              title: 'Plus grande ou plus petite valeur sur un intervalle', skill: 'Comparer les extremums locaux et les valeurs aux bornes',
              statement: `Soit $f$ la fonction définie sur $[${A} ; ${B}]$ par $f(x) = ${poly(c)}$. On admet que $f'(x) = ${fac(3 * k, u, v)}$.\n\nQuelle est la plus ${mot} valeur prise par $f$ sur $[${A} ; ${B}]$ ?${NB}`,
              answer: rep(w), hint1: 'Dresse le tableau de variations complet, avec les quatre images. Où peut se trouver la valeur cherchée ?', hint2: `Les racines de $f'$ sont $${u}$ et $${v}$. Calcule les images de $${u}$ et $${v}$, mais aussi celles des bornes.`,
              solution: `$f'(x)$ est du signe de $${3 * k}$ à l'extérieur de $${u}$ et $${v}$, et du signe contraire entre les deux. On calcule les images des racines et des bornes :\n\n| $x$ | $${A}$ | | $${u}$ | | $${v}$ | | $${B}$ |\n|---|---|---|---|---|---|---|---|\n| $f'(x)$ | | $${s[0]}$ | $0$ | $${s[1]}$ | $0$ | $${s[2]}$ | |\n| $f(x)$ | $${Y[0]}$ | ${fl(s[0])} | $${Y[1]}$ | ${fl(s[1])} | $${Y[2]}$ | ${fl(s[2])} | $${Y[3]}$ |\n\nOn compare les quatre valeurs : la plus ${mot} est $${w}$, atteinte en $${X[n]}$.${borne ? ` C'est une borne de l'intervalle : le ${nom} local $${Y[loc]}$ n'est pas la plus ${mot} valeur.` : ` Ici, c'est aussi le ${nom} local.`}`,
              fautes: [...(borne ? [{ a: rep(Y[loc]), m: `C'est le ${nom} **local**. Compare-le avec les valeurs de $f$ aux deux bornes de l'intervalle.` }] : []), { a: Y.filter((_, i) => i !== n && !(borne && i === loc)).map((x) => rep(x)), m: `Cette valeur est bien prise par $f$, mais il y en a une plus ${mot}. Compare les images des racines de $f'$ et des bornes.` }, { a: X.map((x) => rep(x)), m: 'C\'est une abscisse. On demande une **valeur** prise par $f$ : calcule des images.' }, ...(Y.includes(d) ? [] : [{ a: rep(d), m: 'C\'est $f(0)$. Calcule plutôt les images des racines de $f\'$ et celles des bornes.' }])]
            });
          },
          () => { // profil dont on connaît les pentes : hauteur de l'arrivée, du départ ou à mi-parcours
            const { S, D, h, p, k } = cherche(() => { const t = pick([['Un toboggan de jardin', [3, 4], [20, 30], [8, 12], [0.2, 0.5]], ['Un toboggan aquatique', [8, 10, 12, 16], [50, 100], [8, 12], [0.2, 1]], ['Une rampe de skate', [2, 3, 4], [15, 25], [10, 15], [0.2, 0.5]], ['Une glissière à colis, dans un entrepôt,', [4, 5, 6], [20, 35], [6, 9], [0.5, 1.2]], ['Une piste de luge pour enfants', [20, 25, 40], [50, 100], [3, 5], [0.3, 1.5]], ['La piste d\'élan d\'un petit tremplin', [20, 25, 30], [80, 150], [5, 8], [1, 3]]]); return { S: t, D: pick(t[1]), h: rnd(...t[2]) / 10, p: rnd(...t[3]) / 10, k: rnd(0, 2) }; },
              ({ S: q, D: l, h: y, p: m, k: i }) => { const e = rond(y - m * l / 2), a = m / 2 / l, z = rond(y - 3 * m * l / 8); return e >= q[4][0] && e <= q[4][1] && Number.isInteger(rond(e * 20)) && Number.isInteger(rond(a * 1e4)) && (i < 2 || Number.isInteger(rond(z * 100))) && distincts([e, y, z, m, m * l / 2, m * l, y - m * l, l, a, (y + e) / 2, e + m * l]); });
            const a = rond(p / 2 / D), e = rond(h - p * D / 2), M = rond(h - 3 * p * D / 8), f = (x) => a * x * x - p * x + h, U = Math.min(240 / D, 40), Vy = Math.min(150 / h, U * 1.4), P = (x, z) => [x * U, -z * Vy], arc = Array.from({ length: 41 }, (_, i) => P(D * i / 40, f(D * i / 40)));
            const F = fig(`Profil de la descente, entre le départ, à gauche, ${k === 1 ? 'à une hauteur inconnue' : `à ${txt(h)} m de hauteur`}, et l'arrivée, à droite, ${D} m plus loin${k === 1 ? `, à ${txt(e)} m de hauteur` : ''}. La courbe descend de moins en moins vite et arrive à l'horizontale.${k === 2 ? ` Un trait vertical marque la hauteur cherchée, au milieu, à ${txt(D / 2)} m du départ.` : ''} Dessin qui n'est pas en vraie grandeur.`,
              L(-12, 0, D * U + 30, 0) + L(...P(0, 0), ...P(0, h), { c: k === 1 ? C.vert : C.gris, d: '5 4', w: 1.6 }) + L(...P(D, 0), ...P(D, e), { c: k ? C.gris : C.vert, w: 2 }) + (k === 2 ? L(...P(D / 2, 0), ...P(D / 2, M), { c: C.vert, w: 2 }) + point(P(D / 2, M), C.vert) + T(D * U / 2 + 10, -M * Vy / 2 + 5, '?', { a: 'start', c: C.vert, g: 700 }) : '') + ligne(arc, { c: C.bleu, w: 3 }) + point(P(0, h), C.bleu) + point(P(D, e), C.bleu)
              + (k === 1 ? T(-10, -h * Vy / 2, '?', { a: 'end', c: C.vert, g: 700 }) : T(-8, -h * Vy / 2, `${txt(h)} m`, { a: 'end' })) + (k === 1 ? T(D * U + 10, 5 - Math.max(e * Vy / 2, 16), `${txt(e)} m`, { a: 'start' }) : k === 0 ? T(D * U + 10, 5 - Math.max(e * Vy / 2, 16), '?', { a: 'start', c: C.vert, g: 700 }) : '') + T(D * U / 2, 20, `${D} m`));
            const A = `Donc $a = \\dfrac{${nb(p)}}{${2 * D}} = ${nb(a)}$.`, X = k === 2 ? D / 2 : D, bon = [e, h, M][k];
            const l = [
              ...(k === 1 ? [{ a: e, m: 'C\'est la hauteur de l\'arrivée. On demande celle du départ. Si tu l\'as retrouvée par le calcul, vérifie $a$ : la dérivée de $ax^2$ est $2ax$.' }, { a: rond(e + p * D), m: 'C\'est ce qu\'on trouve si la pente reste la même jusqu\'au bout. Ici, elle diminue peu à peu : il faut trouver $a$.' }]
                : [{ a: h, m: k === 2 ? 'C\'est la hauteur du départ, donnée par l\'énoncé. On demande la hauteur au milieu du parcours.' : 'C\'est la hauteur du départ. Si tu l\'as retrouvée par le calcul, vérifie $a$ : la dérivée de $ax^2$ est $2ax$.' }, { a: rond(h - p * X), m: k === 2 ? 'C\'est la hauteur obtenue si la pente reste celle du départ. Ici, elle diminue peu à peu : il faut trouver $a$.' : 'C\'est ce qu\'on trouve si la pente reste la même jusqu\'au bout. Ici, elle diminue peu à peu : il faut trouver $a$.' }]),
              ...(k === 2 ? [{ a: rond((h + e) / 2), m: 'C\'est la moyenne des hauteurs du départ et de l\'arrivée. Ce profil est courbe : calcule plutôt avec $f(x)$. Si c\'est déjà fait, vérifie $a$ : la dérivée de $ax^2$ est $2ax$.' }] : []),
              { a, m: `C'est le coefficient $a$. Il reste à calculer ${k === 1 ? 'la hauteur du départ' : 'la hauteur demandée, avec $f(x)$'}.` },
              { a: rond(k === 2 ? 3 * p * D / 8 : p * D / 2), m: 'C\'est une hauteur **descendue**. On demande la hauteur par rapport au sol.' },
              { a: 0, m: `À l'arrivée, c'est la **pente** qui est nulle, pas la hauteur. Traduis cette information par $f'(${D}) = 0$.` }
            ].filter((x) => x.a !== bon).map((x) => ({ a: rep(x.a), m: x.m }));
            return exo({
              title: 'Profil d\'une glissière', skill: 'Déterminer une fonction à partir de ses pentes, puis l\'utiliser',
              statement: `${S[0]} a pour profil la courbe d'une fonction $f(x) = ax^2 + bx + c$, où $x$ est la distance horizontale depuis le départ, en mètres.${F}${k === 1 ? `Au départ, la pente est $f'(0) = ${nb(-p)}$. L'arrivée est à $x = ${D}$, à $${nb(e)}$ m de hauteur` : `Le départ est à $${nb(h)}$ m de hauteur, et la pente y est $f'(0) = ${nb(-p)}$. L'arrivée est à $x = ${D}$`}, et la tangente y est **horizontale**.\n\n${['À quelle hauteur, en mètres, se trouve l\'arrivée ?', 'À quelle hauteur, en mètres, se trouve le départ ?', `Quelle est la hauteur du profil, en mètres, à mi-parcours, pour $x = ${nb(D / 2)}$ ?`][k]}\n\n*Ne pas arrondir.*`,
              answer: rep(bon), hint1: 'Traduis chaque information par une égalité : une hauteur donne $f$, une pente donne $f\'$. Trouve ainsi trois égalités.', hint2: k === 1 ? `$f'(0) = ${nb(-p)}$ donne $b$, puis $f'(${D}) = 0$ donne $a$. La hauteur du départ est $c$ : utilise $f(${D}) = ${nb(e)}$.` : `$f(0) = ${nb(h)}$ donne $c$, et $f'(0) = ${nb(-p)}$ donne $b$. Utilise ensuite $f'(${D}) = 0$ pour trouver $a$.`,
              solution: `On dérive : $f'(x) = 2ax + b$.\n\n**Au départ.** ${k === 1 ? '' : `$f(0) = c$, donc $c = ${nb(h)}$. `}$f'(0) = b$, donc $b = ${nb(-p)}$.\n\n**À l'arrivée.** La tangente est horizontale : $f'(${D}) = 0$, soit $2a \\times ${D} ${plus(-p)} = 0$. ${A}\n\n` + (k === 1
                ? `**Hauteur du départ.** C'est $f(0) = c$. On sait que $f(${D}) = ${nb(e)}$ :\n$$\\begin{aligned} ${nb(rond(a * D * D))} - ${nb(rond(p * D))} + c &= ${nb(e)} \\\\ c &= ${nb(e)} + ${nb(rond(p * D / 2))} = ${nb(h)} \\end{aligned}$$\nLe départ est à $${nb(h)}$ m de hauteur.`
                : `**Hauteur ${k ? 'à mi-parcours' : 'de l\'arrivée'}.** Avec $f(x) = ${poly([a, -p, h])}$ :\n$$f(${nb(X)}) = ${nb(rond(a * X * X))} - ${nb(rond(p * X))} + ${nb(h)} = ${nb(bon)}$$\n${k ? 'À mi-parcours, le profil' : 'L\'arrivée'} est à $${nb(bon)}$ m de hauteur.`),
              fautes: l
            });
          },
          () => { // coût marginal et bénéfice maximal
            const { S, pr, al, be, ga, n } = cherche(() => { const t = pick([['des vases', 'semaine', [0.5, 1], [30, 60], [5, 15]], ['des sacs', 'mois', [0.25, 0.5], [40, 80], [10, 25]], ['des tabourets', 'mois', [0.5, 1], [50, 90], [15, 30]], ['des bougies', 'semaine', [0.05, 0.1], [10, 18], [2, 6]]]), a = pick(t[2]), p = rnd(...t[3]), b = rnd(...t[4]); return { S: t, pr: p, al: a, be: b, ga: 10 * rnd(5, 40), n: (p - b) / 2 / a }; },
              ({ pr: p, al: a, be: b, ga: g, n: x }) => { const m = a * x * x; return Number.isInteger(rond(x)) && Number.isInteger(rond(m)) && x >= 15 && m - g >= 40 && g > 0.15 * m && distincts([x, m, m - g, p * x, a * x * x + b * x + g, m + g, p]); });
            const g = rond(al * n * n - ga), cout = rond(al * n * n + be * n + ga), Bp = [rond(-2 * al), pr - be], fin = `${S[0].slice(4)}`;
            return exo({
              title: 'Bénéfice maximal et coût marginal', skill: 'Construire une fonction bénéfice, puis l\'optimiser',
              statement: `Un atelier fabrique ${S[0]}. Le coût de fabrication de $q$ ${fin} par ${S[1]} est, en euros, $C(q) = ${poly([al, be, ga], 'q')}$. Chacun de ces objets est vendu $${pr}$ €, et tout est vendu.\n\nQuel est le bénéfice maximal par ${S[1]}, en euros ?${NB}`,
              answer: rep(g), hint1: 'Quel calcul donne le bénéfice pour $q$ objets, à partir de la recette et du coût ? Écris cette fonction, puis dérive-la.', hint2: `Le bénéfice est $B(q) = ${pr}q - C(q)$. Tant que le coût marginal $C'(q)$ est inférieur à $${pr}$ €, un objet de plus augmente le bénéfice.`,
              solution: `**Bénéfice.** C'est la recette moins le coût :\n$$\\begin{aligned} B(q) &= ${pr}q - (${poly([al, be, ga], 'q')}) \\\\ &= ${poly([-al, pr - be, -ga], 'q')} \\end{aligned}$$\n**Dérivée.** $B'(q) = ${poly(Bp, 'q')}$. Elle s'annule en $${n}$, elle est positive avant et négative après : $B$ est croissante, puis décroissante.\n\n**Maximum.** Il est atteint pour $${n}$ objets : $B(${n}) = ${nb(rond(-al * n * n))} + ${nb((pr - be) * n)} - ${ga} = ${nb(g)}$.\n\nLe bénéfice maximal est $${nb(g)}$ €. Pour cette production, le coût marginal $C'(${n}) = ${nb(rond(2 * al * n + be))}$ € est égal au prix de vente.`,
              fautes: [{ a: rep(n), m: 'C\'est le nombre d\'objets à fabriquer. On demande le bénéfice, en euros.' }, { a: rep(rond(pr * n)), m: 'C\'est la recette pour cette production. Il reste à soustraire le coût de fabrication.' }, { a: rep(rond(g + ga)), m: 'Les frais fixes, le terme constant de $C(q)$, font partie du coût : ils diminuent le bénéfice.' }, { a: rep(rond(g + 2 * ga)), m: 'Quand on soustrait le coût, le signe moins porte sur **tous** les termes de $C(q)$, y compris le terme constant.' }, { a: rep(cout), m: 'C\'est le coût de fabrication. Le bénéfice est la recette moins le coût.' }, { a: '0', m: 'C\'est la **dérivée** du bénéfice qui est nulle au maximum. Calcule ensuite le bénéfice.' }]
            });
          }
        ]
      };
    }
  });
})();
