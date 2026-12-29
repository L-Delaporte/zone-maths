/**
 * 1A5 (1re spécialité, Généralités sur les suites) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/1A5.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, nb, plus, par, poly, rep, repPoly, exo, qcm, multi, tableau, programme } = G.atelier;
  const { C, repere, L, T } = G.atelierFigures;

  /** Coefficients [a, b, c] d'une expression écrite en LaTeX : « -2n^2 + n - 3 » ; v : la variable */
  const lire = (t, v = 'n') => {
    const c = [0, 0, 0];
    for (const m of String(t).replace(/[\s$]/g, '').match(/[+-]?[^+-]+/g) || []) {
      const i = m.indexOf(v), d = i < 0 ? 2 : m.slice(i + v.length) === '^2' ? 0 : 1, k = i < 0 ? m : m.slice(0, i);
      c[d] += k === '' || k === '+' ? 1 : k === '-' ? -1 : Number(k);
    }
    return c;
  };
  const val = ([a, b, c], n) => a * n * n + b * n + c;
  /** Termes u_0 à u_N d'une suite donnée par une règle f(terme, rang) */
  const termes = (u0, f, N) => { const t = [u0]; for (let i = 0; i < N; i++) t.push(f(t[i], i)); return t; };
  /** Valeur lue à la fin d'un choix « $u_{5} = \frac{-3}{4}$ » */
  const lu = (t) => {
    const s = t.replace(/[\s$]/g, '').split('=').pop(), f = s.match(/^(-?)\\d?frac\{(-?\d+)\}\{(\d+)\}$/);
    return f ? (f[1] ? -1 : 1) * f[2] / f[3] : Number(s);
  };
  /** Même liste [valeur, message] pour la forme à réponse écrite et pour le QCM ; une valeur obtenue deux fois garde son premier message */
  const uniques = (l) => l.filter(([v], i) => l.findIndex(([w]) => Math.abs(w - v) < 1e-9) === i);
  const listes = (q, m0) => ((l) => (q.options ? l.map(([v, m]) => { const t = q.options.find((x) => Math.abs(lu(x) - v) < 1e-9); return t && { a: t, m }; }).filter(Boolean)
    : l.map(([v, m]) => ({ a: v || '0', m }))))(uniques(m0.filter(([v]) => Number.isFinite(v))));
  const affiche = (q, r) => { const m = q.statement.match(r); return m ? m.slice(1) : []; };
  const maj = (t) => `${t[0].toUpperCase()}${t.slice(1)}.`;
  /** Points (n ; u_n) d'un nuage, ou effectifs des trois premières étapes d'un motif, lus dans la description */
  const legende = (q) => ((q.statement.match(/aria-label="([^"]*)"/) || [])[1] || '').replace(/−/g, '-');
  const motif = (q) => { const [a, b, c] = [...legende(q).matchAll(/[Éé]tape \d : (\d+)/g)].map((m) => +m[1]), s = c - 2 * b + a; return { a, r: b - a, s, U: (n) => a + (n - 1) * (b - a) + s * (n - 1) * (n - 2) / 2 }; };
  const sens = (t) => (/^\s*(strictement )?décroissante/i.test(t) ? 'dé' : '');

  Object.assign(G, {
    fautes_1A5(q, o) {
      const s = q.statement;
      switch (q.title) {
        case 'Calcul d\'un terme d\'une suite explicite': {
          const [f, k0] = affiche(q, /par \$u_n = (.*?)\$\. Calculer \$u_\{?(\d+)/), k = +k0, r = f.match(/^\\frac\{(.*)\}\{n \+ (\d+)\}$/), g = f.match(/^(?:(-?\d+) \\times |(-))?(\d)\^n(.*)$/);
          const rang = (u) => [[u(k - 1), `C'est la valeur obtenue pour $n = ${k - 1}$. Relis l'indice du terme demandé.`], [u(k + 1), `C'est la valeur obtenue pour $n = ${k + 1}$. Relis l'indice du terme demandé.`]];
          if (r) {
            const [, a, b] = lire(r[1]), c = +r[2];
            return listes(q, [[(a * k + b) / k, 'Au dénominateur aussi, il faut remplacer $n$ et garder l\'addition.'], [(a * k - b) / (k + c), 'Reprends le numérateur : vérifie le signe du terme sans $n$.'], ...rang((n) => (a * n + b) / (n + c))]);
          }
          if (g) {
            const c = g[1] ? +g[1] : g[2] ? -1 : 1, b = g[4] ? Number(g[4].replace(/\s/g, '')) : 0, p = +g[3];
            return listes(q, [[c * p * k + b, `Tu as multiplié $${p}$ par $${k}$. L'exposant $${k}$ compte des facteurs : $${p}^${k}$ est un produit de $${k}$ facteurs $${p}$.`], [(c * p) ** k + b, 'Tu as multiplié avant de calculer la puissance. Ici, l\'exposant ne porte que sur le nombre écrit juste devant lui.'], ...rang((n) => c * p ** n + b)]);
          }
          const [a, b, c] = lire(f), v = val([a, b, c], k);
          return listes(q, [[2 * a * k + b * k + c, `Tu as remplacé le carré par un double. $${k}^2$, c'est $${k} \\times ${k}$.`], [(a * k) ** 2 + b * k + c, 'Le carré ne porte que sur $n$ : calcule le carré d\'abord, puis multiplie par le coefficient.'], [-a * k * k + b * k + c, 'Reprends le signe du terme en $n^2$ : le carré ne porte pas sur le signe écrit devant.'], [a * k * k + c, 'Il manque le terme en $n$ : chaque $n$ de la formule doit être remplacé.'], ...rang((n) => val([a, b, c], n)), [v + 1, 'Reprends la dernière addition, terme par terme.']]);
        }
        case 'Lire un terme sur un nuage de points': {
          const P = [...legende(q).matchAll(/\((\d+) ; (-?[\d,]+)\)/g)].map((m) => [+m[1], Number(m[2].replace(',', '.'))]), [v] = affiche(q, /a-t-on \$u_n = (-?\d+)\$/), [k] = affiche(q, /valeur de \$u_\{?(\d+)/);
          const l = v !== undefined ? [[+v, 'C\'est la valeur du terme, donnée dans l\'énoncé. On demande le rang : il se lit sur l\'axe horizontal.'], ...P.filter(([n]) => n === +v).map(([, u]) => [u, `Tu as lu la hauteur du point d'abscisse $${v}$. Ici, $${v}$ est une hauteur : pars de l'axe vertical.`]), ...P.map(([n]) => [n, `Contrôle ce rang : à quelle hauteur se trouve son point ? Compare avec $${v}$.`])]
            : [[+k, 'C\'est le rang, donné dans l\'énoncé. On demande la hauteur du point qui a cette abscisse.'], ...P.filter(([, u]) => u === +k).map(([n]) => [n, `Tu as cherché le point de hauteur $${k}$. Ici, $${k}$ est le rang : pars de l'axe horizontal.`]), ...P.map(([, u]) => [u, `Tu as lu la hauteur d'un autre point. Pars de l'abscisse $${k}$, puis vérifie la graduation verticale.`])];
          return listes(q, l.filter(([x]) => x !== Number(q.answer)));
        }
        case 'Rang d\'un terme d\'une suite explicite': {
          const [f, v0] = affiche(q, /par \$u_n = (.*?)\$\. Pour quel entier \$n\$ a-t-on \$u_n = (-?\d+)/), [, a, b] = lire(f), v = +v0;
          return listes(q, [[v, 'C\'est le terme, donné dans l\'énoncé. On demande son rang, c\'est-à-dire la valeur de $n$.'], [a * v + b, `Tu as remplacé $n$ par $${v}$. Mais $${v}$ est la valeur de $u_n$ : pose une équation d'inconnue $n$.`], [(v + b) / a, 'Pour isoler le terme en $n$, on fait l\'opération contraire sur la constante, des deux côtés de l\'égalité.'], [v - b, 'Tu as trouvé la valeur du terme en $n$. Il reste une division pour obtenir $n$.']]);
        }
        case 'Somme des premiers termes d\'une suite': {
          const [f, p0] = affiche(q, /par \$u_n = (.*?)\$\. Calculer .*\+ u_\{(\d+)\}/), c = lire(f), p = +p0, t = termes(0, () => 0, p).map((_, n) => val(c, n)), S = t.reduce((x, y) => x + y, 0);
          return listes(q, [[t[p], `C'est $u_{${p}}$, le dernier terme. On demande la somme de tous les termes depuis $u_0$.`], [S - t[0], 'As-tu compté $u_0$ ? La somme commence au rang $0$.'], [S - t[p], `As-tu compté $u_{${p}}$ ? La somme va jusqu'à ce terme compris.`]]);
        }
        case 'Suite issue d\'un motif : calculer un terme': {
          const M = motif(q), [k0] = affiche(q, /Calculer \$u_\{?(\d+)/), k = +k0, m = 'Tu n\'es pas à la bonne étape. Numérote les étapes en partant de l\'étape $3$, qui est dessinée.';
          return listes(q, [[M.a * k, 'Tu as multiplié l\'étape $1$ par le numéro demandé. Contrôle cette idée sur l\'étape $2$ : elle ne donne pas toujours le bon compte.'], [M.U(3) + k * (M.r + M.s), 'Combien d\'étapes y a-t-il entre l\'étape $3$ et l\'étape demandée ? On n\'ajoute qu\'une fois par passage.'], [M.U(3) + (k - 3) * (M.r + M.s), 'Tu as ajouté chaque fois le même nombre. Entre les étapes dessinées, l\'ajout est-il constant ?'], [M.U(k - 1), m], [M.U(k + 1), m]]);
        }
        case 'Conjecturer une limite': {
          const [k0, sg, c0] = affiche(q, /u_n = (-?\d+)? ?([+-]?) ?\\dfrac\{(\d+)\}/), k = +(k0 || 0), c = (sg === '-' ? -1 : 1) * c0;
          return [...(k ? [{ a: '0', m: 'C\'est ce que devient la fraction seule. N\'oublie pas l\'autre partie de $u_n$.' }] : []), { a: k + c || '0', m: 'C\'est la valeur de $u_0$. Une limite se devine avec des rangs élevés : essaie $n = 100$, puis $n = 1\\,000$.' }, { a: c, m: 'C\'est le numérateur. Quand $n$ devient grand, le dénominateur aussi : que devient alors la fraction ?' }, { a: ['+∞', '∞', '-∞'], m: 'Le dénominateur devient très grand, pas la fraction. Calcule $u_{100}$ pour le voir.' }];
        }
        case 'Retrouver un terme précédent': {
          const [f, v] = affiche(q, /u_\{n\+1\} = (.*?)\$.*?u_2 = (-?\d+)/), [, a, b] = lire(f, 'u_n'), u2 = +v, u1 = (u2 - b) / a;
          return listes(q, [[u1, 'C\'est $u_1$. Il reste à remonter encore d\'un rang avec la même méthode.'], [a * u2 + b, 'Tu as calculé le terme suivant, $u_3$. Ici, on remonte : $u_2$ est le résultat, et $u_1$ l\'inconnue.'], [a * (a * u2 + b) + b, 'Tu as avancé de deux rangs. Il faut remonter : $u_2$ est le résultat, et $u_1$ l\'inconnue.'], [(u2 / a - b) / a - b, 'Tu as divisé avant d\'enlever la constante. On défait les opérations dans l\'ordre inverse.']]);
        }
        case 'Suite définie par récurrence': {
          const [u, f, n0] = affiche(q, /u_0 = (-?\d+)\$.*?u_\{n\+1\} = (.*?)\$\. Calculer \$u_\{?(\d)/), [, a, b] = lire(f, 'u_n'), N = +n0, u0 = +u, t = termes(u0, (x) => a * x + b, N + 1);
          return listes(q, [[t[N - 1], `C'est $u_${N - 1}$. Applique encore une fois la relation.`], [t[N + 1], `C'est $u_${N + 1}$ : écris le rang devant chaque résultat pour savoir où t'arrêter.`], [a * N + b, `Tu as remplacé $u_n$ par $${N}$. Mais $${N}$ est un rang : la relation s'applique au terme précédent.`], [a ** N * u0 + b, 'La constante intervient à **chaque** étape, pas seulement à la dernière.'], [a * N * u0 + b, 'Répéter une multiplication, ce n\'est pas multiplier par le nombre d\'étapes. Calcule les termes un par un.'], [a * t[N - 1] - b, 'Au dernier calcul, vérifie le signe de la constante.'], [t[N] + a, `Reprends le calcul de $u_${N}$ à partir de $u_${N - 1}$, opération par opération.`]]);
        }
        case 'Suite récurrente dépendant de $n$': {
          const [u, f, n0] = affiche(q, /u_0 = (-?\d+)\$.*?u_\{n\+1\} = u_n(.*?)\$\. Calculer \$u_\{?(\d)/), c = lire(f)[2], N = +n0, u0 = +u, t = termes(u0, (x, i) => x + 2 * i + c, N);
          return listes(q, [[t[N - 1], `C'est $u_${N - 1}$. Applique encore une fois la relation.`], [t[N] + 2 * N, 'Tu as pris $n = 1$ pour calculer $u_1$. Dans la relation, $n$ est le rang du terme **de départ** : on commence avec $n = 0$.'], [u0 + N * c, 'Contrôle le terme $2n$ : l\'as-tu ajouté à chaque étape, avec une valeur de $n$ qui change ?'], [u0 + N * (2 * N + c), `Tu as gardé $n = ${N}$ à toutes les étapes. Il vaut $0$, puis $1$, puis $2$…`], [t[N] + 2, 'Écris la valeur de $n$ à chaque ligne : $0$ pour calculer $u_1$, puis $1$ pour $u_2$.'], [t[N] - 2 * N, 'Écris la valeur de $n$ à chaque ligne : $0$ pour calculer $u_1$, puis $1$ pour $u_2$.']]);
        }
        case 'Suite issue d\'un dénombrement': {
          const [a] = affiche(q, /de plus avec \$(\d+)\$/), [n0] = affiche(q, /Calculer \$p_\{?(\d+)/), [t0] = affiche(q, /en tout \$(\d+)\$/);
          if (a) return listes(q, [[+a, 'C\'est l\'effectif total du nouveau groupe. Le nouvel élément n\'est pas en relation avec lui-même.'], [a * (a - 1) / 2, 'C\'est le total pour le nouveau groupe. On demande seulement ce qui s\'ajoute.'], [1, 'Le groupe ne gagne qu\'un élément, mais celui-ci est en relation avec tous les autres.']]);
          if (n0) { const n = +n0; return listes(q, [[n * (n - 1), 'Tu as compté chaque paire deux fois : « A avec B » et « B avec A » forment la même paire.'], [n * n, 'Aucun élément du groupe n\'est en relation avec lui-même, et chaque paire ne compte qu\'une fois.'], [n * (n + 1) / 2, 'Le premier du groupe n\'apporte aucune relation nouvelle. Vérifie ta formule avec un groupe de deux.'], [n - 1, 'C\'est le nombre de relations d\'un seul élément du groupe. On demande le total.']]); }
          return listes(q, [[+t0, 'C\'est le total, donné dans l\'énoncé. On demande l\'effectif du groupe.'], [2 * t0, 'Tu as doublé le total : c\'est un début. Ce nombre est un produit de deux entiers qui se suivent.'], [t0 / 2, 'Chaque relation concerne deux éléments du groupe, mais chacun en a plusieurs. Essaie avec un petit groupe.']]);
        }
        case 'Suite issue d\'un motif : relation de récurrence': {
          const M = motif(q), [k] = affiche(q, /passer de l'étape \$(\d+)\$/);
          if (/g\(n\)/.test(s)) return [{ a: repPoly([M.s, M.r - M.s], 'n'), m: 'C\'est ce qu\'on ajoute **après** l\'étape $n$. Ici, $g(n)$ sert à arriver à l\'étape $n$ : contrôle avec $n = 2$.' }, { a: String(M.r), m: 'C\'est l\'ajout entre les étapes $1$ et $2$. Il change ensuite : la réponse dépend de $n$.' }, { a: repPoly([M.s, M.r], 'n'), m: 'Contrôle avec $n = 2$ : ta formule doit donner l\'ajout entre les étapes $1$ et $2$.' }];
          if (/f\(n\)/.test(s)) return [{ a: repPoly([M.s, M.r - M.s - M.s], 'n'), m: 'Contrôle avec $n = 1$ : ta formule doit donner l\'ajout entre les étapes $1$ et $2$.' }, { a: repPoly([M.s, M.r], 'n'), m: 'Contrôle avec $n = 1$ : ta formule doit donner l\'ajout entre les étapes $1$ et $2$.' }, { a: repPoly(M.s === 1 ? ['1/2', '1/2', 0] : [M.s / 2, M.r - 3 * M.s / 2, M.a - M.r + M.s], 'n'), m: 'C\'est le nombre total de points de l\'étape $n$. On demande seulement les points ajoutés.' }, { a: String(M.r), m: 'C\'est l\'ajout entre les étapes $1$ et $2$. Il change ensuite : la réponse dépend de $n$.' }];
          if (k) return listes(q, [[M.U(+k + 1), 'C\'est le nombre total de points de la nouvelle étape. On demande seulement ce qu\'on ajoute.'], [M.r, 'C\'est l\'ajout entre les étapes $1$ et $2$. Regarde s\'il reste le même ensuite.'], [M.r + M.s * (k - 2), 'As-tu décalé d\'une étape ? Écris les ajouts dans l\'ordre, avec les deux numéros d\'étape.']]);
          return listes(q, [[M.a, 'C\'est le nombre d\'objets de l\'étape $1$. On cherche ce qu\'on ajoute pour passer à l\'étape suivante.'], [M.U(2), 'C\'est le nombre d\'objets de l\'étape $2$. On cherche ce qu\'on ajoute d\'une étape à la suivante.'], [M.r === 2 ? NaN : 2, 'Regarde la différence entre deux étapes voisines, pas leur rapport.']]);
        }
        case 'Suite issue d\'un motif : formule explicite': {
          const M = motif(q);
          return M.s ? [{ a: 'n^2', m: 'Contrôle avec l\'étape $2$ : combien y a-t-il de lignes, combien de colonnes, et y a-t-il des points à part ?' }, { a: repPoly([M.r, M.a - M.r], 'n'), m: 'C\'est une formule qui augmente toujours du même nombre. Contrôle-la avec l\'étape $3$.' }, { a: repPoly([M.s, M.r - M.s], 'n'), m: 'C\'est le nombre de points ajoutés pour passer à l\'étape suivante, pas le nombre total.' }]
            : [{ a: repPoly([M.r, M.a], 'n'), m: 'Contrôle avec $n = 1$ : ta formule ajoute déjà une fois, alors qu\'on est à l\'étape de départ.' }, { a: [repPoly([1, M.r], 'n'), `u_n+${M.r}`], m: 'Tu as traduit « on ajoute à chaque étape ». C\'est la récurrence : ici, on veut le total d\'après le numéro $n$.' }, { a: repPoly([M.a, 0], 'n'), m: 'Tu as multiplié l\'étape $1$ par $n$. Contrôle cette formule avec l\'étape $2$.' }];
        }
        case 'Suite issue d\'un motif : plus grande étape': {
          const M = motif(q), [N] = affiche(q, /On dispose de \$(\d+)\$/), n = Number(q.answer);
          return listes(q, [[M.U(n), 'C\'est le nombre d\'objets utilisés. On demande le numéro de l\'étape.'], [Math.floor(N / M.r), 'As-tu tenu compte des objets du départ ? Reprends la formule de $u_n$, puis contrôle ton étape.'], [n + 1, `Calcule le nombre d'objets de cette étape : la réserve de $${N}$ suffit-elle ?`], [n - 1, 'Cette étape est possible. Essaie aussi la suivante avant de conclure.']]);
        }
        case 'Différence de deux termes consécutifs': {
          const [f] = affiche(q, /Soit \$u_n = (.*?)\$ pour/), [a, b, c] = lire(f);
          const l = [[[0, 1], 'Ta différence ne dépend pas de $n$. As-tu calculé $u_n + 1 - u_n$ ? Le terme $u_{n+1}$ s\'obtient en remplaçant $n$ par $n + 1$ dans la formule.'], [[2 * a, b], 'Le développement de $(n + 1)^2$ a trois termes. Le dernier, $1$, est aussi multiplié par le coefficient de $n^2$.'], [[a, a + b], 'Le double produit de $(n + 1)^2$ est $2n$, et non $n$.'], [[0, a + b], 'Le développement de $(n + 1)^2$ contient un double produit. Il ne vaut pas $n^2 + 1$.'],
            [[2 * a, a + b + c], 'La constante est la même dans $u_{n+1}$ et dans $u_n$ : elle disparaît dans la différence.'], [[2 * a, b - a], 'Reprends les signes : dans $(n + 1)^2 = n^2 + 2n + 1$, le $1$ garde le signe du coefficient de $n^2$.'], [[2 * a, a], 'Dans $u_{n+1}$, le terme en $n$ devient aussi un terme en $n + 1$ : il laisse une constante dans la différence.'], [[2 * a + 2 * b, a + b + 2 * c], 'Mets $u_n$ entre parenthèses : le signe $-$ change le signe de **tous** ses termes.']];
          return q.options ? q.options.map((t) => { const [, u, v] = lire(t.split('= ').pop()), e = l.find(([p]) => p[0] === u && p[1] === v); return e && { a: t, m: e[1] }; }).filter(Boolean) : l.map(([p, m]) => ({ a: repPoly(p, 'n'), m }));
        }
        case 'Rang à partir duquel une suite croît': {
          const k = -lire(affiche(q, /Soit \$u_n = (.*?)\$ pour/)[0])[1], n0 = Number(q.answer);
          return listes(q, [[k / 2, 'C\'est là que la fonction change de sens, pour un réel $x$. Pour la suite, résous $u_{n+1} - u_n \\geqslant 0$ avec $n$ entier.'], [(k - 1) / 2, 'Ta résolution est bien partie, mais un rang est un entier. Quel est le plus petit qui convient ?'], [n0 - 1, 'Contrôle ce rang : calcule les termes de part et d\'autre. La suite augmente-t-elle déjà ?'], [k - 1, 'Il manque une division : la différence contient $2n$, pas $n$.'], [n0 + 1, 'La suite augmente bien à ce rang. Existe-t-il un rang plus petit qui convient ?']]);
        }
        case 'Sens de variation d\'une suite récurrente': case 'Sens de variation par le quotient': {
          const quo = /quotient/.test(q.title), V = ['strictement croissante', 'strictement décroissante', 'constante', 'ni croissante ni décroissante'], juste = String(q.options ? q.options[q.correctIndex] : q.answer).toLowerCase(), n = V.indexOf(juste);
          const deux = quo ? 'Écris le quotient $\\dfrac{u_{n+1}}{u_n}$ : est-il plus grand que $1$, plus petit que $1$ ou égal à $1$ ? Vérifie pour de petits et de grands rangs.' : 'Étudie le signe de $u_{n+1} - u_n$ pour **tous** les rangs $n$, et pas seulement pour les premiers.';
          const M = [deux, deux, 'Une suite est constante si tous ses termes sont égaux. Compare $u_0$ et $u_1$.', quo ? 'Pour ce choix, il faut un rang où la suite augmente et un rang où elle diminue. Le quotient passe-t-il vraiment d\'un côté à l\'autre de $1$ ?' : 'Pour ce choix, il faut un rang où la suite augmente et un rang où elle diminue. En trouves-tu un de chaque sorte ?'];
          return V.map((v, i) => i !== n && { a: [v, v[0].toUpperCase() + v.slice(1), ...(i < 2 ? [v.replace('strictement ', '')] : [])], m: M[i] }).filter(Boolean).concat(!(q.options || []).includes('Cela dépend de la valeur de $u_0$') ? [] : { a: 'Cela dépend de la valeur de $u_0$', m: 'Calcule $u_{n+1} - u_n$ : $u_n$ s\'élimine. Cette différence contient-elle encore $u_0$ ?' });
        }
        case 'Sens de variation lu sur un nuage de points': {
          const P = [...legende(q).matchAll(/\((\d+) ; (-?[\d,]+)\)/g)].map((m) => Number(m[2].replace(',', '.'))), monte = P[1] > P[0];
          return q.options.map((t) => ({ a: t, m: /semble croissante/.test(t) !== monte ? 'Regarde le début du nuage : compare la hauteur des deux premiers points, de gauche à droite.' : 'Le début correspond. Suis maintenant le nuage jusqu\'au dernier point, en comparant chaque point au précédent.' }));
        }
        case 'Recherche d\'un seuil': {
          const [f, sg, S0] = affiche(q, /Soit \$u_n = (.*?)\$ pour.*?u_n ([<>]) (-?\d+)/), g = f.match(/^(?:(\d+) \\times )?(\d)\^n$/), h = f.match(/^(\d+) - (\d+)n$/), S = +S0, n = q.options ? lu(q.options[q.correctIndex]) : Number(q.answer);
          const u = g ? (x) => (g[1] || 1) * g[2] ** x : (x) => h[1] - h[2] * x, proche = (x) => [x, `Calcule $u_{${x}}$ et compare-le à $${S}$. Fais de même avec le rang précédent.`];
          return listes(q, [...(g ? [[Math.ceil(S / (g[1] || 1) / g[2]), `Tu as divisé par $${g[2]}$ une seule fois. $${g[2]}^n$ est un produit de $n$ facteurs : essaie les rangs l'un après l'autre.`]] : []), [u(n), 'C\'est la valeur d\'un terme. On demande le rang $n$.'], proche(n - 1), proche(n + 1), proche(n + 2), ...(n > 2 ? [proche(n - 2)] : []), ...(n > 3 ? [proche(n - 3)] : [])]);
        }
        case 'Plus petit terme d\'une suite': {
          const [, B, c] = lire(affiche(q, /par \$u_n = (.*?)\$/)[0]), b = -B, n = Math.floor(b / 2), m = 'C\'est un rang. On demande la valeur du plus petit terme : calcule $u_n$ pour ce rang.';
          return listes(q, [[n, m], [b % 2 ? n + 1 : n, m], [c - b * b / 4, 'C\'est le minimum de la fonction. Il est atteint pour un nombre qui n\'est pas entier : la suite n\'a pas de terme à cet endroit.'], [c, 'C\'est $u_0$. La suite commence-t-elle par augmenter ou par diminuer ? Compare $u_0$ et $u_1$.'], [val([1, B, c], n - 1), 'Le terme suivant est encore plus petit : étudie le signe de $u_{n+1} - u_n$.'], [n * n + c, 'Il manque le terme en $n$ dans ton calcul du terme.']]);
        }
        case 'Trouver l\'erreur : terme suivant d\'une suite':
          return [{ a: ['1', '2', '3', '4'], m: 'Remplace $n$ par $0$, puis par $1$, dans chaque ligne, en commençant par la première. Laquelle cesse d\'être vraie ?' }];
        case 'Corriger l\'erreur : terme suivant d\'une suite': {
          const l = [...s.matchAll(/u_\{n\+1\} - u_n = ([^$]*)\$/g)].pop();
          return l ? [{ a: val(lire(l[1]), /u_2 - u_1/.test(s) ? 1 : 0) || '0', m: 'C\'est ce que donne la dernière ligne du travail, qui contient une erreur. Calcule les deux termes avec la formule de $u_n$.' }] : [];
        }
        case 'Sens de variation d\'une suite':
          return [{ a: 'Strictement décroissante', m: 'Calcule $u_1$ et $u_2$ : le deuxième est-il plus petit ? Le terme en $n^2$ finit par l\'emporter.' }, { a: 'Constante', m: 'Une suite est constante si tous ses termes sont égaux. Compare $u_1$ et $u_2$.' }, { a: 'Non monotone', m: 'Développe $u_{n+1} - u_n$, puis cherche son signe pour $n \\geqslant 1$. Change-t-il ?' }];
        case 'Calculer les termes d\'une suite définie par récurrence':
          return [{ a: '$8$', m: 'C\'est $u_2$. Il reste une étape : applique encore la relation.' }, { a: '$3$', m: 'C\'est $u_1$. Il reste deux étapes : applique la relation à ce terme, puis au suivant.' }, { a: '$15$', m: 'Reprends terme par terme : écris $u_1$, puis $u_2$, puis $u_3$. Chaque terme s\'obtient en élevant le précédent au carré.' }];
        case 'Sens de variation par le quotient de deux termes consécutifs':
          return [{ a: /est décroissante$/, m: 'Un seul facteur décroît. L\'autre, $3^n$, augmente beaucoup : il faut étudier la suite entière.' }, { a: /< 1/, m: 'Calcule ce quotient pour $n = 1$ : on obtient $\\frac{3}{2}$. Est-il plus petit que $1$ ?' }, { a: /^Ni/, m: 'Calcule $u_1$, $u_2$ et $u_3$, puis compare le quotient à $1$ pour tout $n \\geqslant 1$.' }];
        case 'Suite récurrente et suite auxiliaire':
          return [{ a: /v_n \+ 3/, m: 'Calcule $v_0$, $v_1$ et $v_2$ : ajoute-t-on toujours $3$ ? Remplace $u_{n+1}$ par son expression dans $u_{n+1} - 6$.' }, { a: /= 3/, m: 'Calcule $v_0$ et $v_1$ : le deuxième est-il le triple du premier ? Remplace $u_{n+1}$ par son expression dans $u_{n+1} - 6$.' }, { a: /pas de limite/, m: 'Les termes de $(v_n)$ sont divisés par $2$ à chaque rang. De quel nombre $u_n = v_n + 6$ se rapproche-t-il ?' }];
        case 'Sens de variation par disjonction des cas':
          return [{ a: /^Pour tout/, m: 'Le facteur $(-1)^n$ change de signe d\'un rang au suivant : il ne disparaît pas dans la différence.' }, { a: /= 8 ; si/, m: 'Contrôle avec $n = 0$, qui est pair : $u_0 = 3$ et $u_1 = -1$.' }, { a: /car 8 > 4/, m: 'Une suite croissante ne baisse jamais. Ici, une différence sur deux est négative.' }];
        case 'Raisonnement par l\'absurde sur une suite':
          return [{ a: /^On a/, m: 'Trois termes ne renseignent pas sur tous les autres : ce n\'est pas une preuve.' }, { a: /^Supposons que la suite n'a pas/, m: 'Un raisonnement par l\'absurde suppose le **contraire** de ce qu\'on veut démontrer.' }, { a: /est décroissante à partir/, m: 'Une seule inégalité entre deux termes ne donne pas le sens de variation à partir du rang $p$. Où est la contradiction ?' }];
        default: return [];
      }
    },

    familles_1A5() {
      /** Évolutions : relation u_{n+1} = c u_n + k */
      const COUPLES = [
        ['Dans une forêt, on coupe chaque année {p} des arbres, puis on en plante {k}.', 'd\'arbres', 'année', 'ans', [4, 5, 8, 10], [200, 400, 600, 800], -1],
        ['Chaque année, {p} des adhérents d\'une médiathèque la quittent, puis {k} personnes s\'inscrivent.', 'd\'adhérents', 'année', 'ans', [10, 20, 25, 40], [120, 160, 200, 240, 300], -1],
        ['Chaque semaine, {p} des vélos en libre-service d\'une ville partent en réparation, puis {k} vélos réparés reviennent.', 'de vélos', 'semaine', 'semaines', [5, 10, 20], [40, 60, 80, 100], -1],
        ['Dans un étang, le nombre de poissons augmente de {p} chaque année, puis on en pêche {k}.', 'de poissons', 'année', 'ans', [10, 20, 25, 40], [100, 160, 200, 240], 1]
      ];
      const dit = (c, p, k) => c[0].replace('{p}', `$${p}\\,\\%$`).replace('{k}', `$${nb(k)}$`);
      return {
        1: [
          () => { // tableau : terme suivant ou terme augmenté
            const n = rnd(1, 3);
            const F = { 'u_{n+1}': (t) => t[n + 1], 'u_n + 1': (t) => t[n] + 1, 'u_{n-1}': (t) => t[n - 1], 'u_n - 1': (t) => t[n] - 1, 'u_{2n}': (t) => t[2 * n], '2u_n': (t) => 2 * t[n] };
            const E = pick([['u_{n+1}', 'u_n + 1'], ['u_n + 1', 'u_{n+1}'], ['u_{n-1}', 'u_n - 1'], ['u_n - 1', 'u_{n-1}'], ['u_{2n}', '2u_n'], ['2u_n', 'u_{2n}']]), [q, faux] = E, indice = /\{/.test(q);
            const u = cherche(() => tire(Array.from({ length: 52 }, (_, i) => i + 8), 7), (t) => { const l = [F[q](t), F[faux](t), t[n], n]; return new Set(l).size === 4 && (q !== 'u_{2n}' || n > 1 || t[2] !== t[1] + 1); });
            const calcul = { 'u_{n+1}': `n + 1 = ${n + 1}`, 'u_{n-1}': `n - 1 = ${n - 1}`, 'u_{2n}': `2n = ${2 * n}` }[q];
            return exo({
              title: 'Changer de rang ou changer de valeur', skill: 'Distinguer le rang et la valeur d\'un terme',
              statement: `Voici les premiers termes d'une suite $(u_n)$.${tableau([['$n$', ...u.map((_, i) => `$${i}$`)], ['$u_n$', ...u.map((x) => `$${x}$`)]])}Pour $n = ${n}$, que vaut $${q}$ ?`, answer: String(F[q](u)),
              hint1: 'Regarde où se trouve l\'opération : dans l\'indice, ou à côté de $u_n$ ?', hint2: indice ? `L'opération est dans l'indice : elle donne le rang $${calcul}$.` : `L'opération est à côté de $u_n$ : lis d'abord $u_{${n}}$, puis calcule.`,
              solution: indice ? `L'opération est **dans l'indice** : elle change le rang. Pour $n = ${n}$, on a $${calcul}$.\n\nDans le tableau, on lit $u_{${calcul.split('= ')[1]}} = ${F[q](u)}$.` : `L'opération est **à côté** de $u_n$ : elle change la valeur du terme. On lit $u_{${n}} = ${u[n]}$.\n\nDonc $${q.replace('u_n', q[0] === '2' ? ` \\times ${u[n]}` : u[n])} = ${F[q](u)}$.`,
              fautes: [{ a: String(F[faux](u)), m: indice ? 'Tu as fait l\'opération sur la valeur du terme. Ici, elle est dans l\'indice : elle change le rang.' : 'Tu as changé de rang. Ici, l\'opération est à côté de $u_n$ : elle porte sur la valeur du terme.' },
                { a: String(u[n]), m: `C'est $u_{${n}}$, le terme de rang $${n}$. Il reste à tenir compte de l'opération écrite.` }, { a: [String(n), String(n + 1), String(n - 1), String(2 * n)], m: 'Tu as peut-être donné un rang. On demande un terme : il se lit sur la deuxième ligne du tableau.' }]
            });
          },
          () => { // de la phrase à la relation
            const t = pick([0, 1, 1, 2, 2, 3, 3]), R = (d) => `$u_{n+1} = ${d}$`;
            let phrase, quoi, duree, bon, faux, pourquoi;
            if (t === 0) {
              const [ph, de, d, k] = pick([['Une médiathèque achète $K$ livres chaque année, et n\'en retire aucun.', 'de livres', 'ans', rnd(8, 30) * 25], ['Un coureur allonge sa séance de $K$ minutes chaque semaine.', 'de minutes d\'une séance', 'semaines', rnd(3, 6)], ['Un immeuble en construction gagne $K$ étages chaque mois.', 'd\'étages', 'mois', rnd(2, 4)]]);
              [phrase, quoi, duree] = [ph.replace('$K$', `$${k}$`), de, d]; bon = R(`u_n + ${k}`);
              faux = [[R(`${k}u_n`), 'Tu as multiplié. Ici, on ajoute toujours la même quantité.'], [R(`u_n + ${k}n`), 'Avec cette relation, l\'ajout serait de plus en plus grand. L\'énoncé dit qu\'il est toujours le même.'], [R(`${nb(1 + k / 100)}u_n`), 'Ce serait une augmentation en pourcentage. L\'énoncé donne un nombre, sans le signe %.'], [R(`n + ${k}`), 'Tu es parti du rang $n$. On ajoute à la quantité précédente, $u_n$.']];
              pourquoi = `On ajoute $${k}$ au terme précédent.`;
            } else if (t < 3) {
              const s = t === 1 ? 1 : -1, [ph, de, d, p] = pick(s > 0 ? [['Le loyer d\'un logement augmente de P chaque année.', 'le loyer en euros', 'ans', rnd(2, 4)], ['Le nombre d\'abonnés d\'une chaîne de vidéos augmente de P chaque mois.', 'le nombre d\'abonnés', 'mois', rnd(5, 18, [10])]] : [['La valeur d\'une voiture baisse de P chaque année.', 'sa valeur en euros', 'ans', rnd(11, 19)], ['La fréquentation d\'un cinéma baisse de P chaque année.', 'le nombre annuel de spectateurs', 'ans', rnd(3, 9)]]);
              [phrase, quoi, duree] = [ph.replace('P', `$${p}\\,\\%$`), de, d]; bon = R(`${nb(Math.round(100 + s * p) / 100)}u_n`);
              faux = [[R(`u_n ${plus(s * p)}`), `Tu as traité $${p}\\,\\%$ comme $${p}$ unités. Un pourcentage de $u_n$ se calcule avec une multiplication.`], [R(`${nb(p / 100)}u_n`), `Cette relation ne garde que les $${p}\\,\\%$. Où est passé le reste de $u_n$ ?`], [R(`${nb(Math.round(100 - s * p) / 100)}u_n`), 'Regarde si la quantité augmente ou diminue : le coefficient est-il plus grand ou plus petit que $1$ ?'], [R(`u_n ${s > 0 ? '+' : '-'} ${nb(p / 100)}`), `$${p}\\,\\%$ de $u_n$, c'est une multiplication par $u_n$, pas un nombre fixe.`]];
              pourquoi = `${s > 0 ? 'Augmenter' : 'Baisser'} de $${p}\\,\\%$, c'est multiplier par $1 ${s > 0 ? '+' : '-'} ${nb(p / 100)} = ${nb(Math.round(100 + s * p) / 100)}$.`;
            } else {
              const c = pick(COUPLES), p = pick(c[4]), k = pick(c[5]), s = c[6], q = nb((100 + s * p) / 100), g = (x) => `${x} ${s < 0 ? '+' : '-'} ${k}`;
              [phrase, quoi, duree] = [dit(c, p, k), `le nombre ${c[1]}`, c[3]]; bon = R(g(`${q}u_n`));
              faux = [[R(`${q}(u_n ${s < 0 ? '+' : '-'} ${k})`), 'Relis l\'ordre des deux événements : le pourcentage s\'applique avant l\'autre changement.'], [R(g(`${nb(p / 100)}u_n`)), `Tu as gardé seulement les $${p}\\,\\%$. Quelle part de $u_n$ y a-t-il après cette évolution ?`], [R(`u_n ${plus(s * (p - k))}`), `Tu as compté $${p}\\,\\%$ comme $${p}$ unités. Un pourcentage de $u_n$ se calcule avec une multiplication.`], [R(`${q}u_n ${s < 0 ? '-' : '+'} ${k}`), `Relis ce que représente $${k}$ : ce nombre s'ajoute-t-il, ou se retire-t-il ?`]];
              pourquoi = `${s < 0 ? 'Retirer' : 'Ajouter'} $${p}\\,\\%$, c'est multiplier par $${q}$. Ensuite, on ${s < 0 ? 'ajoute' : 'retire'} $${k}$.`;
            }
            const nom = /^(le|sa|la) /.test(quoi) ? quoi : `le nombre ${quoi}`;
            return qcm({
              title: 'Traduire une évolution par une relation', skill: 'Modéliser une évolution par une relation de récurrence',
              statement: `${phrase} On note $u_n$ ${nom} au bout de $n$ ${duree}. Quelle relation traduit cette évolution ?`, bon, faux: melange(faux),
              hint1: 'Comment calcule-t-on la nouvelle valeur à partir de la précédente : avec une addition, une multiplication, ou les deux ?', hint2: 'Essaie avec $u_n = 1\\,000$ : calcule la valeur suivante à la main, puis avec chaque relation.',
              solution: `${pourquoi}\n\nLa relation est ${bon}.`
            });
          },
          () => { // rang et année
            const [quoi, deb] = pick([['la population d\'un village', 2005], ['le nombre de visiteurs d\'un musée', 2003], ['la récolte d\'un verger', 2008], ['la surface d\'un glacier', 1990], ['le nombre de licenciés d\'un club', 2001]]), A = deb + rnd(0, 9), d = rnd(0, 1), k = rnd(6, Math.min(15, 2025 - A)), inverse = Math.random() < 0.5, n = k + d;
            const debut = `On note $u_{${d}}$ ${quoi} en $${A}$, $u_{${d + 1}}$ celle de $${A + 1}$, et ainsi de suite, année après année.`.replace(/celle/, /^le nombre/.test(quoi) ? 'celui' : 'celle');
            const essai = `Vérifie ta règle sur le début : le rang $${d}$ correspond à $${A}$, et le rang $${d + 1}$ à $${A + 1}$.`;
            return exo({
              title: 'Relier un rang à une année', skill: 'Interpréter le rang d\'un terme dans une situation',
              statement: inverse ? `${debut}\n\nÀ quelle année correspond $u_{${n}}$ ?` : `${debut}\n\nQuel est le rang du terme qui correspond à $${A + k}$ ?`, answer: String(inverse ? A + k : n),
              hint1: 'Quel est le rang du premier terme ? De combien le rang augmente-t-il chaque année ?', hint2: inverse ? `Du rang $${d}$ au rang $${n}$, combien d'années passent ?` : `De $${A}$ à $${A + k}$, il passe $${k}$ ans.`,
              solution: inverse ? `Du rang $${d}$ au rang $${n}$, on avance de $${k}$ rangs, donc de $${k}$ ans.\n\n$${A} + ${k} = ${A + k}$ : le terme $u_{${n}}$ correspond à l'année $${A + k}$.` : `De $${A}$ à $${A + k}$, on avance de $${k}$ ans, donc de $${k}$ rangs.\n\nLe premier terme est $u_{${d}}$ : le rang cherché est $${d} + ${k} = ${n}$.`,
              fautes: inverse ? [{ a: [String(A + k + 1), String(A + k - 1)], m: essai }, { a: String(n), m: 'C\'est le rang, déjà écrit dans l\'énoncé. On demande une année.' }]
                : [{ a: [String(n + 1), String(n - 1)], m: essai }, { a: [String(A + k), String(A)], m: 'C\'est une année. Le rang est le numéro du terme, écrit en indice.' }]
            });
          }
        ],
        2: [
          () => { // u_{n+1}, u_{n-1}, u_{2n} en fonction de n
            const carre = Math.random() < 0.65, cible = pick(['n + 1', 'n + 1', 'n - 1', '2n', 'n + 2']), d = { 'n + 1': 1, 'n - 1': -1, 'n + 2': 2 }[cible] || 0;
            const de = ([a, b, c]) => (d ? [a, 2 * a * d + b, a * d * d + b * d + c] : [4 * a, 2 * b, c]);
            const voisin = ([a, b, c]) => (d ? [a, b, c + d] : [2 * a, 2 * b, 2 * c]);
            const oubli = ([a, b, c]) => (!carre ? (d ? [0, b, c + b * d * 2] : [0, 2 * b, c * 2 + 1]) : d ? [a, b, a * d * d + b * d + c] : [2 * a, 2 * b, c]), signe = ([a, b, c]) => (d === -1 ? [a, b - 2 * a, c - b - a] : [a, b + 2 * a * d, a * d * d + c]);
            const f = cherche(() => [carre ? pick([1, 1, 2, 3, -1, -2]) : 0, rnd(-6, 7, [0]), rnd(-9, 9, [0])], (p) => [voisin, ...(carre ? [oubli, ...(d ? [signe] : [])] : [])].every((g, i, l) => l.concat(de).filter((h) => String(h(p)) === String(g(p))).length === 1));
            const ecrit = (p) => repPoly(carre ? p : p.slice(1), 'n'), tex = (p) => poly(carre ? p : p.slice(1), 'n'), ind = cible.replace(/ /g, ''), [a, b, c] = f;
            const pose = `${a ? `${a === 1 ? '' : a === -1 ? '-' : a}(${cible})^2 ` : ''}${a ? plus(b).replace(/(^[+-] )1$/, '$1') : b === 1 ? '' : b === -1 ? '-' : b}(${cible}) ${plus(c)}`;
            const M = d ? [`Tu as ${d > 0 ? 'ajouté' : 'retiré'} $${Math.abs(d)}$ au terme. Ici, c'est le rang qui change : remplace $n$ par $${cible}$ dans la formule.`, `Reprends le carré : $(${cible})^2$ n'est pas égal à $n^2 + ${d * d}$. Il y a un double produit.`, d === -1 ? 'Le carré de $-1$ est $1$, et non $-1$ : reprends le développement de $(n - 1)^2$.' : `Le terme en $n$ est aussi concerné : il devient un terme en $${cible}$.`]
              : ['Tu as doublé le terme. Ici, c\'est le rang qui double : remplace $n$ par $2n$ dans la formule.', 'Dans $(2n)^2$, le $2$ est aussi au carré.', ''];
            return exo({
              title: 'Exprimer un autre terme en fonction de $n$', skill: 'Remplacer le rang dans une formule explicite', answerType: 'developpement',
              statement: `Soit $u_n = ${tex(f)}$ pour tout entier naturel $n$. Exprimer $u_{${ind}}$ en fonction de $n$${d < 0 ? ', pour $n \\geqslant 1$' : ''}.\n\n*Écrire une expression développée et réduite.*`, answer: ecrit(de(f)),
              hint1: 'Le terme demandé a un autre rang. Par quoi faut-il remplacer $n$ dans la formule ?', hint2: `Écris $${cible}$ entre parenthèses à la place de chaque $n$.`,
              solution: `On remplace chaque $n$ par $${cible}$, entre parenthèses, puis on développe :\n\n$$\\begin{aligned} u_{${ind}} &= ${pose} \\\\ &= ${tex(de(f))} \\end{aligned}$$`,
              fautes: [{ a: ecrit(voisin(f)), m: M[0] }, ...(carre ? [{ a: ecrit(oubli(f)), m: M[1] }, ...(d ? [{ a: ecrit(signe(f)), m: M[2] }] : [])] : [])]
            });
          },
          () => { // escalier ou toile d'araignée à continuer
            // pente p de (d), point fixe l, écart de départ e : les premiers termes sont entiers
            const [l, p, u0, f, t, max, k] = cherche(() => {
              const [m, e, n] = pick([[0.5, -8, 3], [0.5, -8, 2], [0.5, 8, 3], [0.5, 8, 2], [0.5, -4, 2], [0.5, 4, 2], [-0.5, -8, 3], [-0.5, 8, 3], [-0.5, -8, 2], [-0.5, 8, 2], [-0.5, -4, 2], [-0.5, 4, 2], [2, 1, 2], [2, 1, 3], [2, -1, 2]]), y = rnd(1, 11), g = (x) => y + m * (x - y), T4 = termes(y + e, g, n + 1);
              return [y, m, y + e, g, T4, Math.max(...T4.slice(0, n + 1), 8) + 1, n];
            }, ([, , , g, v, M, n]) => M < 15 && v.slice(0, n + 1).every((x) => x >= 0) && !v.includes(g(n)) && v[n] !== n);
            return exo({
              title: 'Continuer l\'escalier d\'une suite récurrente', skill: 'Représenter graphiquement une suite récurrente',
              statement: `Une suite vérifie $u_{n+1} = f(u_n)$ pour tout entier naturel $n$, avec $u_0 = ${u0}$. La fonction $f$ est représentée par la droite $(d)$. Le début du tracé, en pointillés, donne $u_1$.${repere({
                x: [0, max], y: [0, max], pasX: 1, pasY: 1, l: 285, norme: true, courbes: [{ f, c: C.bleu }, { f: (x) => x, c: C.vert }],
                plus: ({ X, Y }) => L(X(u0), Y(0), X(u0), Y(t[1]), { c: C.orange, w: 2.6, d: '5 4' }) + L(X(u0), Y(t[1]), X(t[1]), Y(t[1]), { c: C.orange, w: 2.6, d: '5 4' })
                  + [['(d)', f, (x) => x, C.bleu, 9], ['y = x', (x) => x, f, C.vert, 18]].map(([nom, g, h, c, w], i, l) => { // nom placé le long de sa droite, là où il est le plus loin des autres traits
                    const u = X(1) - X(0), m = g(1) - g(0), n = Math.hypot(1, m), loin = (x, y, z) => Math.abs(y - z(x)) / Math.hypot(1, z(1) - z(0)), D = (w * Math.abs(m) + 8) / n / u + 0.35;
                    const seg = (x, y) => Math.min(Math.hypot((x - u0) * u, Math.max(0, y - t[1]) * u), Math.hypot(Math.max(0, Math.min(u0, t[1]) - x, x - Math.max(u0, t[1])) * u, (y - t[1]) * u)) - w;
                    const [, x, y] = Array.from({ length: 8 * max }, (_, i) => i / 4).map((z) => { const e = z >= max ? -1 : 1, x0 = z % max, X0 = x0 - e * D * m / n, Y0 = g(x0) + e * D / n; return [X0 < w / u + 0.6 || X0 > max - w / u || Y0 < 0.8 || Y0 > max - 0.4 || (i && Math.hypot(X0 - l[0].x, Y0 - l[0].y) * u < 36) ? -9 : Math.min(loin(X0, Y0, h) * u - w, seg(X0, Y0), 26) + x0 / 9, X0, Y0]; }).sort((p1, p2) => p2[0] - p1[0])[0];
                    Object.assign(l[i], { x, y });
                    return T(X(x), Y(y) + 5, nom, { c, h: 1 });
                  }).join(''),
                dit: `Repère gradué de 1 en 1. La droite (d) passe par les points (${l} ; ${l}) et (${u0} ; ${t[1]}). La droite d'équation y = x est aussi tracée. En pointillés : on part de ${u0} sur l'axe des abscisses, on va verticalement jusqu'à (d), puis horizontalement jusqu'à la droite y = x, au point (${t[1]} ; ${t[1]}).`
              })}Déterminer $u_{${k}}$ par lecture graphique.\n\n*Saisir un nombre entier.*`, answer: String(t[k]),
              hint1: 'Chaque terme se place comme $u_1$ : une fois verticalement vers $(d)$, une fois horizontalement vers la droite $y = x$.', hint2: `Repars du point $(${t[1]} ; ${t[1]})$ : va verticalement jusqu'à $(d)$, et lis la hauteur atteinte.`,
              solution: `On lit $u_1 = f(${u0}) = ${t[1]}$ sur le tracé donné.\n\nÀ partir de l'abscisse $${t[1]}$, on rejoint $(d)$ à la hauteur $${t[2]}$ : $u_2 = f(${t[1]}) = ${t[2]}$.${k === 3 ? `\n\nÀ partir de l'abscisse $${t[2]}$, on rejoint $(d)$ à la hauteur $${t[3]}$ : $u_3 = f(${t[2]}) = ${t[3]}$.` : ''}`,
              fautes: [{ a: String(t[1]), m: 'C\'est $u_1$, déjà donné par les pointillés. Continue le tracé à partir de ce terme.' }, { a: String(t[k + 1]), m: `Compte les passages : un déplacement vertical vers $(d)$ donne $u_1$, le suivant $u_2$, et ainsi de suite.` }, ...(k === 3 ? [{ a: String(t[2]), m: 'C\'est $u_2$. Il reste un passage à faire.' }] : []),
                { a: rep(f(k)), m: `Tu as lu l'image de $${k}$. Mais $${k}$ est un rang : il faut partir du terme précédent.` }, { a: String(u0), m: 'C\'est $u_0$, le point de départ. Chaque passage par $(d)$ donne le terme suivant.' }]
            });
          },
          () => { // boucle for
            if (Math.random() < 0.35) {
              const d = rnd(0, 1), k = rnd(8, 24), a = pick([2, 3, 4]), b = rnd(1, 9), u0 = rnd(2, 5);
              return exo({
                title: 'Suivre une boucle for', skill: 'Calculer un terme avec un programme Python',
                statement: `La suite $(u_n)$ est définie par $u_{${d}} = ${u0}$ et $u_{n+1} = ${a}u_n + ${b}$. Ce programme doit afficher $u_{${k}}$, mais un nombre a été effacé dans la parenthèse de « range ».${programme([`u = ${u0}`, 'for i in range(...):', `    u = ${a} * u + ${b}`, 'print(u)'], 'python')}Quel nombre faut-il écrire à la place des points ?`, answer: String(k - d),
                hint1: 'Avant la boucle, quel terme la variable u contient-elle ?', hint2: `Un tour de boucle fait avancer d'un rang. On part de $u_{${d}}$.`,
                solution: `Avant la boucle, u contient $u_{${d}}$. Chaque tour fait avancer d'un rang.\n\nPour aller du rang $${d}$ au rang $${k}$, il faut $${k} - ${d} = ${k - d}$ tours : on écrit range(${k - d}).`,
                fautes: [{ a: [String(k - d + 1), String(k - d - 1)], m: `Compte les tours sur un exemple : après un tour, u contient $u_{${d + 1}}$. Après deux tours, $u_{${d + 2}}$.` }, { a: String(u0), m: 'C\'est la valeur du premier terme. On cherche un nombre de tours de boucle.' }]
              });
            }
            const N = rnd(3, 4), genre = rnd(0, 1), [u0, a, b] = cherche(() => [rnd(1, 6), genre ? pick([2, 3, 4]) : pick([2, 2, 3, -2]), rnd(-4, 5, [0])], ([u, x, y]) => { const t = termes(u, genre ? (v, i) => v + x * i + y : (v) => x * v + y, N + 1); return new Set(t.slice(1)).size === N + 1 && Math.abs(t[N]) < 400; });
            const F = genre ? (v, i) => v + a * i + b : (v) => a * v + b, t = termes(u0, F, N + 1), k = b > 0 ? `+ ${b}` : `- ${-b}`;
            return exo({
              title: 'Suivre une boucle for', skill: 'Calculer un terme avec un programme Python',
              statement: `On exécute ce programme.${programme([`u = ${u0}`, `for i in range(${N}):`, genre ? `    u = u + ${a} * i ${k}` : `    u = ${a} * u ${k}`, 'print(u)'], 'python')}Quel nombre s'affiche ?`, answer: String(t[N]),
              hint1: `Combien de fois la ligne décalée est-elle exécutée ? ${genre ? 'Quelles valeurs i prend-il ?' : 'Note la valeur de u après chaque tour.'}`, hint2: genre ? `i vaut $0$, puis $1$, et s'arrête à $${N - 1}$. Après le premier tour, u vaut $${t[1]}$.` : `La boucle fait $${N}$ tours. Après le premier, u vaut $${t[1]}$.`,
              solution: `La boucle fait $${N}$ tours${genre ? `, avec i égal à ${Array.from({ length: N }, (_, i) => `$${i}$`).join(', ')}` : ''}.${tableau([['Tour', ...t.slice(1, N + 1).map((_, i) => `$${i + 1}$`)], ['u', ...t.slice(1, N + 1).map((x) => `$${x}$`)]])}Le programme affiche $${t[N]}$.`,
              fautes: [{ a: String(t[N - 1]), m: `Combien de tours as-tu faits ? range(${N}) donne $${N}$ valeurs, à partir de $0$.` }, { a: String(t[N + 1]), m: `Combien de tours as-tu faits ? range(${N}) donne $${N}$ valeurs, à partir de $0$.` }, { a: String(t[1]), m: 'C\'est la valeur de u après un seul tour. La ligne décalée est répétée.' },
                genre ? { a: String(t[N] + a * N), m: 'Tu as commencé avec i égal à $1$. En Python, range commence à $0$.' } : { a: String(a ** N * u0 + b), m: 'La multiplication **et** l\'addition sont répétées à chaque tour.' }]
            });
          }
        ],
        3: [
          () => { // affirmations sur le sens de variation
            const k = rnd(2, 6), a = rnd(2, 7), m = rnd(2, 5), z = rnd(3, 9), c = pick([0.4, 0.5, 0.8, 0.9]), h = pick([1.2, 1.5, 2, 3]), T0 = 'pour tout entier naturel $n$';
            const S = [
              [[`Si $u_{n+1} - u_n = n + ${a}$ ${T0}, alors la suite est strictement croissante.`, 'cette différence est strictement positive, car $n \\geqslant 0$'], [`Si $u_{n+1} - u_n = n - ${k}$ ${T0}, alors la suite est strictement croissante.`, `pour $n = 0$, la différence vaut $-${k}$ : la suite commence par baisser`]],
              [['Si $u_2 < u_1$, alors la suite n\'est pas croissante.', 'une suite croissante ne baisse jamais, et une seule baisse suffit pour le contredire'], ['Si $u_0 < u_1 < u_2$, alors la suite est croissante.', 'elle peut baisser ensuite : trois termes ne renseignent pas sur les autres']],
              [[`Si tous les termes sont strictement positifs et si $\\dfrac{u_{n+1}}{u_n} = ${nb(h)}$ ${T0}, alors la suite est strictement croissante.`, 'le quotient est supérieur à $1$ et les termes sont strictement positifs'], [`Si tous les termes sont non nuls et si $\\dfrac{u_{n+1}}{u_n} = ${nb(h)}$ ${T0}, alors la suite est strictement croissante.`, `avec $u_0 = -1$, on obtient $u_1 = ${nb(-h)}$, qui est plus petit`]],
              [['Si $f$ est croissante sur $[0 ; +\\infty[$, alors la suite définie par $u_n = f(n)$ est croissante.', 'comme $n < n + 1$, on a $f(n) \\leqslant f(n + 1)$'], ['Si $f$ est croissante sur $[0 ; +\\infty[$, alors toute suite de termes positifs telle que $u_{n+1} = f(u_n)$ est croissante.', 'avec $f(x) = 0{,}5x$ et $u_0 = 1$, les termes diminuent']],
              [['Il existe des suites qui ne sont ni croissantes ni décroissantes.', 'par exemple, la suite de terme général $(-1)^n$'], ['Une suite qui n\'est pas croissante est décroissante.', 'une suite peut monter, puis descendre']],
              [[`Si $u_{n+1} = u_n - ${z}$ ${T0}, alors la suite est strictement décroissante, quel que soit $u_0$.`, `la différence vaut $-${z}$, un nombre strictement négatif`], [`Si $u_{n+1} = ${nb(c)}u_n$ ${T0}, alors la suite est strictement décroissante, quel que soit $u_0$.`, `avec $u_0 = -1$, on obtient $u_1 = ${nb(-c)}$, qui est plus grand`]],
              [[`Si $u_{n+1} - u_n = 2n - ${2 * m}$ ${T0}, alors la suite est croissante à partir du rang $${m}$.`, `pour $n \\geqslant ${m}$, on a $2n - ${2 * m} \\geqslant 0$`], [`Si $u_{n+1} - u_n = 2n - ${2 * m}$ ${T0}, alors la suite est croissante à partir du rang $${m - 1}$.`, `pour $n = ${m - 1}$, la différence vaut $-2$ : le terme suivant est plus petit`]]
            ];
            const v = cherche(() => Array.from({ length: 5 }, () => Math.random() < 0.5), (l) => { const n = l.filter(Boolean).length; return n > 0 && n < 5; });
            return multi({
              titre: 'Conclusions à juger sur le sens de variation', competence: 'Raisonner sur le sens de variation d\'une suite', sujet: 'Soit $(u_n)$ une suite.', question: 'Quelles affirmations sont vraies ?',
              propositions: tire(S, 5).map((x, i) => ({ t: x[v[i] ? 0 : 1][0], v: v[i], p: maj(x[v[i] ? 0 : 1][1]) })),
              indice: 'Pour chaque affirmation, cherche un contre-exemple : une suite qui vérifie la condition, mais pas la conclusion.', indice2: 'Une condition sur quelques termes ne dit rien des autres. Avec un quotient, pense aux termes négatifs.'
            });
          },
          () => { // condition du while
            const monte = Math.random() < 0.55, strict = Math.random() < 0.5, r = rnd(3, 5);
            const [u0, a, b, t] = cherche(() => { const u = monte ? rnd(2, 9) : rnd(12, 30) * 5, x = monte ? pick([2, 3]) : 1, y = monte ? rnd(-3, 6, [0]) : -rnd(4, 17); return [u, x, y, termes(u, (v) => x * v + y, r + 2)]; }, ([u, x, y, l]) => (monte ? l[1] > u : l[r + 1] > 5) && l[r] !== u && l[r] < 1000);
            const S = t[r], op = monte ? (strict ? '>' : '\\geqslant') : strict ? '<' : '\\leqslant', W = (o) => `while u ${o} ${S}:`;
            const bon = monte ? (strict ? '<=' : '<') : strict ? '>=' : '>', limite = monte ? (strict ? '<' : '<=') : strict ? '>' : '>=', contre = monte ? (strict ? '>' : '>=') : strict ? '<' : '<=';
            return qcm({
              title: 'Condition d\'une boucle de seuil', skill: 'Écrire un algorithme de recherche de seuil',
              statement: `La suite $(u_n)$ est définie par $u_0 = ${u0}$ et $u_{n+1} = ${poly([a, b], 'u_n')}$. Elle est strictement ${monte ? 'croissante' : 'décroissante'}. Le programme doit afficher le plus petit entier $n$ tel que $u_n ${op} ${S}$.${programme([`u = ${u0}`, 'n = 0', 'while ... :', `    u = ${a === 1 ? 'u' : `${a} * u`} ${b > 0 ? '+' : '-'} ${Math.abs(b)}`, '    n = n + 1', 'print(n)'], 'python')}Quelle est la bonne troisième ligne ?`,
              bon: W(bon), faux: melange([[W(limite), `Que se passe-t-il quand u vaut exactement $${S}$ ? Regarde si la boucle doit continuer ou s'arrêter.`], [W(contre), 'C\'est la condition cherchée. La boucle, elle, tourne **tant que** le but n\'est pas atteint. Ici, elle ne démarrerait même pas.'], [`while n < ${S}:`, 'La boucle compare le rang au seuil. C\'est le terme, dans la variable u, qu\'il faut surveiller.']]),
              hint1: '« while » veut dire « tant que ». La boucle doit-elle continuer quand le but est atteint, ou quand il ne l\'est pas encore ?', hint2: `Le terme $u_{${r}}$ vaut exactement $${S}$. Vérifie-t-il $u_n ${op} ${S}$ ?`,
              solution: `La boucle continue tant que $u_n ${op} ${S}$ est **faux**. La bonne ligne est « ${W(bon)} ».\n\nContrôle : $u_{${r - 1}} = ${t[r - 1]}$, $u_{${r}} = ${S}$ et $u_{${r + 1}} = ${t[r + 1]}$. ${strict ? `Au rang $${r}$, le terme est égal à $${S}$ : il faut continuer, et le programme affiche $${r + 1}$.` : `Au rang $${r}$, le terme est égal à $${S}$ : le but est atteint, et le programme affiche $${r}$.`}`
            });
          },
          () => { // retrouver a et b
            const [a, b, u0] = cherche(() => [pick([2, 3, 4, 5, -2, -3]), rnd(-9, 9, [0]), rnd(-4, 7, [0])], ([x, y, u]) => { const v = x * u + y; return v !== u && v !== 0 && x !== y && !(v % u === 0 && v / u === x) && v - u !== y; }), [, u1, u2] = termes(u0, (x) => a * x + b, 2);
            const eq = (x, y) => `${y} = a \\times ${par(x)} + b`;
            return exo({
              title: 'Retrouver une relation de récurrence', skill: 'Déterminer une relation de récurrence à partir de termes',
              statement: `Une suite vérifie $u_{n+1} = au_n + b$ pour tout entier naturel $n$, où $a$ et $b$ sont deux nombres fixes. On sait que $u_0 = ${u0}$, $u_1 = ${u1}$ et $u_2 = ${u2}$. Déterminer $a$ et $b$.\n\n*Saisir (a ; b), par exemple (6 ; -11).*`, answer: `(${a};${b})`,
              hint1: 'Écris la relation pour $n = 0$, puis pour $n = 1$. Combien d\'inconnues reste-t-il ?', hint2: `On obtient $${eq(u0, u1)}$ et $${eq(u1, u2)}$. Soustrais ces deux égalités pour éliminer $b$.`,
              solution: `Avec $n = 0$, puis $n = 1$, on obtient deux équations :\n\n$$\\begin{aligned} ${eq(u0, u1).replace(' =', ' &=')} \\\\ ${eq(u1, u2).replace(' =', ' &=')} \\end{aligned}$$\n\nOn soustrait la première de la deuxième pour éliminer $b$ : $${u2 - u1} = a \\times ${par(u1 - u0)}$, donc $a = ${a}$.\n\nLa première équation donne ensuite $b$ :\n\n$$b = ${u1} - ${par(a)} \\times ${par(u0)} = ${b}$$`,
              fautes: [{ a: `(1;${u1 - u0})`, m: `Cette relation donne bien $u_1$, mais donne-t-elle $u_2 = ${u2}$ ? Il faut vérifier les **deux** égalités.` }, ...(u1 % u0 === 0 ? [{ a: `(${u1 / u0};0)`, m: `Cette relation donne bien $u_1$, mais donne-t-elle $u_2 = ${u2}$ ? Il faut vérifier les **deux** égalités.` }] : []), { a: `(${b};${a})`, m: 'As-tu échangé les deux nombres ? On écrit $a$, le coefficient de $u_n$, en premier.' }]
            });
          }
        ],
        4: [
          () => { // effectif qui reste stable
            const [c, p, k] = cherche(() => { const x = pick(COUPLES); return [x, pick(x[4]), pick(x[5])]; }, ([, x, y]) => (100 * y) % x === 0 && x !== 50), s = c[6], N = 100 * k / p, q = nb((100 + s * p) / 100), g = s < 0 ? '+' : '-';
            return exo({
              title: 'Une quantité qui reste stable', skill: 'Chercher le premier terme qui rend une suite constante',
              statement: `${dit(c, p, k)}\n\nLe gestionnaire voudrait que le nombre ${c[1]} soit le même d'une ${c[2]} à l'autre. Quel doit être ce nombre au départ ?`, answer: String(N),
              hint1: 'Note $u_n$ la quantité à l\'étape $n$. Quelle égalité entre $u_{n+1}$ et $u_n$ traduit « rester le même » ?', hint2: `La relation est $u_{n+1} = ${q}u_n ${g} ${k}$. Cherche $x$ tel que $x = ${q}x ${g} ${k}$.`,
              solution: `Soit $u_n$ le nombre ${c[1]} au bout de $n$ ${c[3]}. On a $u_{n+1} = ${q}u_n ${g} ${k}$ pour tout $n$.\n\nLa quantité reste la même si $u_1 = u_0$. On résout $x = ${q}x ${g} ${k}$, c'est-à-dire $${nb(p / 100)}x = ${k}$, donc $x = ${nb(N)}$.\n\nContrôle : $${p}\\,\\%$ de $${nb(N)}$ font $${k}$. Ce qu'on ajoute compense exactement ce qu'on retire.`,
              fautes: [{ a: [100 * k / (100 + s * p)], m: `Tu as résolu $${q}x = ${k}$. Il faut que la quantité soit la même avant et après : l'inconnue apparaît des deux côtés.` }, { a: String(k), m: `C'est la quantité ${s < 0 ? 'ajoutée' : 'retirée'} à chaque étape. Que se passerait-il en partant de ce nombre ?` }, { a: [k * p / 100], m: `Le pourcentage ne porte pas sur $${k}$ : il porte sur la quantité totale, qui est l'inconnue.` }]
            });
          },
          () => { // plus grand terme par le quotient
            const [q, k] = cherche(() => [pick([0.7, 0.78, 0.82, 0.83, 0.85, 0.86, 0.87, 0.88, 0.89, 0.91, 0.93, 0.94]), rnd(1, 4)], ([x, y]) => x / (1 - x) - y > 1.1), lim = q / (1 - q), n0 = Math.ceil(lim - k), Q = nb(q), z = Math.round(100 * (1 - q)) / 100, droite = Math.round((q - k * z) * 1e4) / 1e4;
            const reste = droite / z, S = Math.round((q * (k + 1) - k) * 1e4) / 1e4;
            return exo({
              title: 'Rang du plus grand terme', skill: 'Utiliser le quotient de deux termes consécutifs',
              statement: `Soit $u_n = (n + ${k}) \\times ${Q}^n$ pour tout entier naturel $n$. La suite augmente d'abord, puis diminue. Pour quel rang $n$ le terme $u_n$ est-il le plus grand ?\n\n*Saisir un nombre entier.*`, answer: String(n0),
              hint1: 'Les termes sont strictement positifs, et la formule contient une puissance : quelle méthode compare le mieux deux termes qui se suivent ?', hint2: `$\\dfrac{u_{n+1}}{u_n} = \\dfrac{${Q}(n + ${k + 1})}{n + ${k}}$. Pour quels entiers $n$ ce quotient est-il supérieur à $1$ ?`,
              solution: `Les termes sont strictement positifs. On calcule le quotient :\n\n$$\\frac{u_{n+1}}{u_n} = \\frac{(n + ${k + 1}) \\times ${Q}^{n+1}}{(n + ${k}) \\times ${Q}^n} = \\frac{${Q}(n + ${k + 1})}{n + ${k}}$$\n\nIl est supérieur à $1$ quand $${Q}(n + ${k + 1}) > n + ${k}$, c'est-à-dire $${nb(S)} > ${nb(z)}n$, soit $n < \\dfrac{${nb(S)}}{${nb(z)}}$. Ce quotient vaut environ $${nb(Math.round(reste * 100) / 100)}$.\n\nPour $n \\leqslant ${n0 - 1}$, on a donc $u_{n+1} > u_n$, et le dernier de ces passages mène à $u_{${n0}}$. À partir du rang $${n0}$, les termes diminuent. Le plus grand terme est $u_{${n0}}$.`,
              fautes: [{ a: String(n0 - 1), m: 'À ce rang, compare $u_{n+1}$ et $u_n$ : le terme suivant est-il plus grand ou plus petit ?' }, { a: String(n0 + 1), m: 'À ce rang, compare $u_n$ avec le terme précédent : lequel est le plus grand ?' }, ...(k > 1 ? [{ a: String(Math.ceil(lim)), m: `C'est le rang obtenu pour $n \\times ${Q}^n$. As-tu gardé le nombre $${k}$ du facteur $n + ${k}$ ?` }] : []), { a: '0', m: 'La puissance diminue, mais l\'autre facteur augmente. Compare $u_0$ et $u_1$.' }]
            });
          },
          () => { // dénombrement : récurrence sur le dernier pas
            const P = pick([[1, 2], [1, 2], [1, 3], [1, 2, 3]]), n = rnd(P.length > 2 ? 6 : P[1] === 3 ? 7 : 5, P.length > 2 ? 8 : 9), u = [1];
            for (let i = 1; i <= n + 1; i++) u.push(P.reduce((x, p) => x + (i >= p ? u[i - p] : 0), 0));
            const sauts = P.length > 2 ? '$1$, $2$ ou $3$' : `$1$ ou $${P[1]}$`, m = P[P.length - 1];
            const pet = m === 2 ? '$u_3 = 3$ : $1 + 1 + 1$, $1 + 2$ et $2 + 1$' : P.length > 2 ? '$u_3 = 4$ : $1 + 1 + 1$, $1 + 2$, $2 + 1$ et $3$' : '$u_4 = 3$ : $1 + 1 + 1 + 1$, $1 + 3$ et $3 + 1$';
            const [decor, objet, dernier] = pick([[`On monte un escalier de $n$ marches. À chaque pas, on monte ${sauts} marches.`, 'façons de monter', 'dernier pas'], [`On remplit une bande de $n$ cases avec des briques de longueur ${sauts}, sans trou.`, 'façons de remplir la bande', 'dernière brique'], [`Un rythme de musique dure $n$ temps. Il est formé de notes de ${sauts} temps.`, 'rythmes possibles', 'dernière note']]);
            const rel = P.map((p) => `u_{n-${p}}`).join(' + '), av = dernier[7] === ' ' && dernier.startsWith('dernier ') ? `le ${dernier}` : `la ${dernier}`;
            return exo({
              title: 'Compter avec une récurrence', skill: 'Trouver une relation de récurrence dans un dénombrement',
              statement: `${decor} On note $u_n$ le nombre de ${objet}. L'ordre compte : par exemple, ${pet}.\n\nCalculer $u_{${n}}$.`, answer: String(u[n]),
              hint1: `Regarde ${av} : quelles longueurs peut-${/^le/.test(av) ? 'il' : 'elle'} avoir ? Dans chaque cas, que reste-t-il à compter ?`, hint2: `On obtient $u_n = ${rel}$ pour $n \\geqslant ${m + 1}$. Pars des premiers termes, puis avance.`,
              solution: `On classe selon la longueur ${av.replace(/^le /, 'du ').replace(/^la /, 'de la ')} : ${sauts}. Il y a ${P.map((p) => `$u_{n-${p}}$`).join(P.length > 2 ? ', ' : ' et ')} façons, dans cet ordre, de compléter ce qui précède. Donc $u_n = ${rel}$ pour $n \\geqslant ${m + 1}$.${tableau([['$n$', ...u.slice(1, n + 1).map((_, i) => `$${i + 1}$`)], ['$u_n$', ...u.slice(1, n + 1).map((x) => `$${x}$`)]])}Les $${m}$ premiers termes se comptent à la main. On trouve $u_{${n}} = ${u[n]}$.`,
              fautes: [{ a: [String(u[n - 1]), String(u[n + 1])], m: 'Es-tu au bon rang ? Écris le numéro du terme au-dessus de chaque résultat.' }, { a: [String(2 ** (n - 1)), String(2 ** n)], m: 'Tu as doublé à chaque étape. Vérifie cette idée sur un petit cas, en écrivant toutes les possibilités.' }, ...(u[n - 1] === n ? [] : [{ a: String(n), m: 'Tu as peut-être supposé que $u_n = n$. Vérifie sur les premiers cas, en écrivant toutes les possibilités, dans tous les ordres.' }])]
            });
          }
        ]
      };
    }
  });
})();
