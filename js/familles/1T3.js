/**
 * 1T3 (1re technologique, Suites arithmétiques et géométriques) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/1T3.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, plus, rep, exo, qcm, multi, ordre, tableau, programme } = G.atelier;
  const { C, fig, rect, L, T, cercle, ligne } = G.atelierFigures;
  const r6 = (x) => Math.round(x * 1e6) / 1e6;
  const suite = (n, u, f) => { const l = [u]; for (let i = 1; i < n; i++) l.push(r6(f(l[i - 1], i))); return l; };
  const somme = (l) => r6(l.reduce((s, x) => s + x, 0));
  /** Nombre lu dans un énoncé en LaTeX : « 12\,500{,}5 » ; NaN si l'expression ne trouve rien */
  const lu = (s, e) => { const m = e.exec(s); return m ? Number(m[1].replace('{,}', '.').replace(/[\\,]/g, '')) : NaN; };
  const NB = '(-?\\d[\\d\\\\,{}]*)', apres = (s, avant) => lu(s, new RegExp(avant + NB));
  const PCT = '\\,\\%';

  // ------------------------------------------------------------------ figures
  /** Feuille de calcul : colonnes A et B, lignes (textes), formule de B3 dans la barre du haut */
  const feuille = (lignes, f) => {
    const Y = (i) => 40 + 26 * i, bas = Y(lignes.length), W = [26, 60, 96], X = [26, 86], g = { c: C.gris, w: 1 };
    return fig(`Feuille de calcul. ${lignes.map((l, i) => `Ligne ${i + 1} : ${l.map((x) => x || 'vide').join(', ')}`).join('. ')}. ${f ? `La cellule B3 est choisie, sa formule est ${f}` : 'La cellule B3 est choisie'}.`,
      rect(0, -20, 182, 26, { w: 1.2, c: C.gris }) + T(20, -2, 'B3', { g: 700 }) + L(40, -20, 40, 6, g) + T(50, -2, f || '= …', { a: 'start', c: C.bleu, g: 700 })
      + rect(0, 14, 182, 26, { fond: C.gris, f: 0.15, w: 0 }) + rect(0, 14, 26, bas - 14, { fond: C.gris, f: 0.15, w: 0 }) + rect(0, 14, 182, bas - 14, { c: C.gris, w: 1.4 })
      + ['A', 'B'].map((s, j) => T(X[j] + W[j + 1] / 2, 32, s, { t: 13, c: C.gris }) + L(X[j], 14, X[j], bas, g)).join('')
      + lignes.map((l, i) => L(0, Y(i), 182, Y(i), g) + T(13, Y(i) + 18, i + 1, { t: 13, c: C.gris }) + l.map((s, j) => T(X[j] + W[j + 1] - 8, Y(i) + 18, s, { a: 'end', g: i ? 400 : 700 })).join('')).join('')
      + rect(86, Y(2), 96, 26, { c: C.bleu, w: 2.6 }));
  };
  /** Nuage de points sur quadrillage : S = [[valeurs, 'ronds' ou 'carrés', nom]] ; ym : haut de l'axe ; px : écart entre deux nombres écrits */
  const nuage = (S, ym, px, h = 200) => {
    const n = S[0][0].length - 1, l = 260, x = (i) => 14 + i * (l - 28) / n, y = (v) => h - v * h / ym, lignes = Math.round(ym / px);
    let d = '';
    for (let i = 0; i <= n; i++) d += L(x(i), 0, x(i), h, { c: C.gris, w: 0.5 }) + T(x(i), h + 19, i, { t: 14 });
    for (let i = 0; i <= lignes; i++) d += L(0, y(i * px), l, y(i * px), { c: C.gris, w: i ? 0.6 : 1.8 }) + T(-7, y(i * px) + 5, txt(i * px), { a: 'end', t: 13 });
    S.forEach(([V, forme]) => V.forEach((v, i) => { d += forme === 'carrés' ? rect(x(i) - 5, y(v) - 5, 10, 10, { fond: C.fond, f: 1, c: C.rouge, w: 2.2 }) : cercle(x(i), y(v), 5, { fond: C.bleu, f: 1, c: C.bleu, w: 1 }); }));
    return fig(`Nuage de points, une ligne horizontale tous les ${txt(px)}. ${S.map(([V, forme, nom]) => `${S.length > 1 ? `Points ${forme}, suite ${nom}` : 'Points'} : ${V.map((v, i) => `(${i} ; ${txt(v)})`).join(', ')}`).join('. ')}.`,
      d + T(l + 12, h + 19, 'n', { t: 14 }) + (S.length === 1 ? T(0, -12, 'u(n)', { t: 14 }) : ''));
  };

  // ------------------------------------------------------------------ messages communs
  const PAS = 'C\'est un terme voisin de celui que l\'on cherche. Écris les rangs sous les termes, en partant du premier, et compte les passages de l\'un à l\'autre.';
  const PREMIER = [
    'À ce rang, calcule le terme : la condition demandée est-elle déjà remplie ?',
    'À ce rang, la condition est bien remplie. Est-ce le premier rang où cela arrive ? Calcule aussi les termes d\'avant.'
  ];
  const seuil = (n) => [{ a: String(n - 1), m: PREMIER[0] }, { a: String(n + 1), m: PREMIER[1] }];

  Object.assign(G, {
    fautes_1T3(q, o) {
      const s = q.statement, choix = !!q.options, bon = choix ? null : Number(String(q.answer).replace(',', '.')), D = (x) => o.decimal(r6(x));
      const t0 = apres(s, 'premier terme \\$[uv](?:_0|\\(0\\)) = '), rang = lu(s, /Calculer \$[uv](?:_\{|\()(\d+)[})]\$/), raison = apres(s, 'de raison \\$');
      switch (q.title) {
        case 'Terme d\'une suite arithmétique': return [
          { a: [t0 + (rang - 1) * raison, t0 + (rang + 1) * raison].map(D), m: PAS },
          ...(t0 ? [{ a: D(rang * raison), m: 'C\'est ce que l\'on ajoute en tout. Il faut partir du premier terme.' }] : []),
          ...(!t0 || t0 === raison ? [] : [{ a: D(t0 * rang + raison), m: 'Tu as multiplié le premier terme par le rang. C\'est la raison que l\'on ajoute plusieurs fois.' }]),
          ...(t0 ? [{ a: D(t0 - rang * raison), m: `Vérifie le signe : à chaque pas, on ajoute $${raison}$.` }] : []),
          { a: D(t0 + raison), m: 'C\'est le terme de rang $1$. Continue de proche en proche.' },
          ...(choix ? [{ a: /./, m: 'Pars du premier terme et ajoute la raison, une étape après l\'autre, jusqu\'au rang demandé.' }] : [])];
        case 'Terme d\'une suite géométrique': return [
          { a: [t0 * raison ** (rang - 1), t0 * raison ** (rang + 1)].map(D), m: PAS },
          { a: D(t0 * raison * rang), m: 'C\'est ce qu\'on obtient en multipliant la raison par le rang. Or on multiplie plusieurs fois de suite par la raison : c\'est une puissance.' },
          { a: D(t0 + rang * raison), m: 'C\'est ce qu\'on obtient en ajoutant la raison à chaque pas. C\'est la règle d\'une suite arithmétique.' },
          ...(t0 === 1 ? [] : [{ a: D((t0 * raison) ** rang), m: 'Tu as mis tout le produit à la puissance. Le premier terme ne compte qu\'une fois.' },
            { a: D(raison ** rang), m: 'C\'est la puissance de la raison. Il reste à tenir compte du premier terme.' }]),
          ...(choix ? [{ a: /./, m: 'Pars du premier terme et multiplie par la raison, une étape après l\'autre, jusqu\'au rang demandé.' }] : [])];
        case 'Suite définie explicitement': {
          const e = /par \$u_n = ([^$]+)\$/.exec(s)[1].replace(/\s/g, ''), c = (x) => (x === '' || x === '+' ? 1 : x === '-' ? -1 : Number(x)), m2 = /^(-?\d*)n\^2/.exec(e), m1 = /([+-]\d*)n(?!\^)/.exec(e), m0 = /([+-]\d+)$/.exec(e.replace(/n\^2/, 'n'));
          const [a, b, d] = [c(m2[1]), m1 ? c(m1[1]) : 0, m0 ? Number(m0[1]) : 0], f = (n) => a * n * n + b * n + d;
          return [
            { a: D(a * 2 * rang + b * rang + d), m: `$${rang}^2$ n'est pas $2 \\times ${rang}$ : c'est $${rang} \\times ${rang}$.` },
            ...(a === 1 ? [] : [{ a: D((a * rang) ** 2 + b * rang + d), m: 'Le carré ne porte que sur $n$, pas sur le nombre écrit devant. Calcule d\'abord le carré.' }]),
            { a: [f(rang - 1), f(rang + 1)].map(D), m: `Tu as remplacé $n$ par un rang voisin. Ici, $n$ vaut $${rang}$.` },
            ...(b ? [{ a: D(a * rang * rang + d), m: 'Tu as oublié un terme : la lettre $n$ apparaît deux fois dans l\'expression.' }] : []),
            ...(choix ? [{ a: /./, m: `Remplace $n$ par $${rang}$ partout, puis calcule dans cet ordre : le carré, les produits, les sommes.` }] : [])];
        }
        case 'Suite définie par récurrence': {
          const u0 = lu(s, /u_0 = (-?\d+)/), [, x, y] = /= (-?\d*)u_n ([+-] \d+)/.exec(s), a = x === '-' ? -1 : Number(x), b = Number(y.replace(' ', '')), U = suite(rang + 2, u0, (u) => a * u + b);
          return [
            ...[U[rang - 1], U[rang + 1]].filter((x) => x !== U[rang]).map((x) => ({ a: D(x), m: PAS })),
            ...(a * rang + b === U[rang] ? [] : [{ a: D(a * rang + b), m: 'Tu as remplacé $u_n$ par le rang. $u_n$ est le terme précédent, et non son numéro.' }]),
            { a: D(a * U[rang - 1]), m: `Il manque la fin du dernier calcul : après le produit, il reste $${y}$.` },
            ...(choix ? [{ a: /./, m: `Reprends le dernier passage : on multiplie le terme précédent par $${a}$, puis on termine par $${y}$.` }] : [])];
        }
        case 'Reconnaître une suite': case 'Nature d\'une suite': case 'Démontrer qu\'une suite est arithmétique': case 'Démontrer qu\'une suite est géométrique':
          return [
            { a: /ni arithm/, m: 'Calcule les premiers termes, puis leurs différences et leurs quotients. L\'une de ces deux listes est-elle constante ?' },
            { a: /arithm/, m: 'Écris les premiers termes et ajoute ce nombre à chacun d\'eux : retrouves-tu à chaque fois le terme suivant ?' },
            { a: /géom/, m: 'Écris les premiers termes et multiplie chacun d\'eux par ce nombre : retrouves-tu à chaque fois le terme suivant ?' }];
        case 'Raison d\'une suite arithmétique': {
          const m = [...s.matchAll(/u_\{(\d+)\} = (-?\d+)/g)].map((z) => [+z[1], +z[2]]), [[p, a], [n, b]] = m;
          return [
            { a: D(b - a), m: `C'est l'écart entre les deux termes. Il correspond à plusieurs pas, du rang $${p}$ au rang $${n}$.` },
            { a: D((a - b) / (n - p)), m: 'Tu as soustrait dans l\'autre sens. On calcule « terme de plus grand rang moins terme de plus petit rang ».' },
            { a: D((b - a) / n), m: `Tu as divisé par $${n}$. Compte les pas à partir du rang $${p}$, et non du rang $0$.` },
            ...(choix ? [{ a: /./, m: `Vérifie : en partant de $${a}$ et en ajoutant ce nombre à chaque pas, arrives-tu à $${b}$ au rang $${n}$ ?` }] : [])];
        }
        case 'Raison d\'une suite géométrique': {
          const [a, b] = [lu(s, /u_0 = (\d+)/), lu(s, /u_2 = (\d+)/)], k = b / a;
          return [
            { a: D(k), m: 'C\'est le quotient des deux termes. Entre eux, on multiplie deux fois de suite par la raison.' },
            { a: D(k / 2), m: 'Tu as divisé par $2$. On cherche plutôt le nombre qui, multiplié par lui-même, donne ce quotient.' },
            { a: D((b - a) / 2), m: 'Tu as partagé l\'écart en deux : c\'est la méthode pour une suite arithmétique.' },
            ...(choix ? [{ a: /./, m: `Vérifie : multiplie $${a}$ deux fois de suite par ce nombre. Arrives-tu à $${b}$ ?` }] : [])];
        }
        case 'Variations d\'une suite arithmétique': return [
          { a: /ni crois|constante/, m: 'Que fait-on pour passer d\'un terme au suivant ? Écris trois termes qui se suivent, puis compare-les.' },
          { a: /crois/, m: 'Seul compte ce que l\'on ajoute pour passer d\'un terme au suivant. Ce nombre est-il positif, négatif ou nul ?' }];
        case 'Variations d\'une suite géométrique': case 'Sens de variation': return [
          { a: /ni crois|ni décrois|constante/, m: 'Calcule les trois premiers termes, puis compare-les.' },
          ...(/Chaque année/.test(s) ? [{ a: /crois/, m: 'Les deux pourcentages ne portent pas sur la même valeur. Calcule les deux coefficients multiplicateurs, puis leur produit : est-il plus grand que $1$, plus petit que $1$ ou égal à $1$ ?' }] : /\^n \\times/.test(s) ? [{ a: /crois/, m: 'Deux puissances de même exposant se regroupent en une seule. Compare ensuite la raison obtenue à $1$.' }] : []),
          { a: /crois/, m: 'On compare la raison à $1$. Prends le premier terme et multiplie-le par la raison : le résultat est-il plus grand ou plus petit ?' }];
        case 'Trouver l\'erreur : terme d\'une suite géométrique':
          return ['1', '2', '3', '4'].filter((x) => x !== String(q.answer)).map((a) => ({ a, m: 'Ce n\'est pas la première ligne fausse. Pars du premier terme et refais chaque calcul toi-même, une ligne après l\'autre.' }));
        case 'Corriger l\'erreur : terme d\'une suite géométrique': {
          const l = s.split('\n').filter((x) => /^\*\*Ligne/.test(x)).map((x) => /(\d[\d\\,]*)\$$/.exec(x.trim())).filter(Boolean).pop(), n = lu(s, /calcule \$u_\{(\d+)\}/);
          return [
            ...(l ? [{ a: l[1].replace(/\\,/g, ''), m: 'C\'est le résultat du travail proposé. Or il contient une erreur : cherche la première ligne fausse, puis reprends à partir de là.' }] : []),
            { a: [t0 * raison ** (n - 1), t0 * raison ** (n + 1)].map(D), m: PAS },
            ...(l && lu(l[1], /(.+)/) === t0 * raison * n || n === raison ** (n - 2) ? [] : [{ a: D(t0 * raison * n), m: 'Tu as multiplié la raison par le rang. On multiplie plusieurs fois de suite par la raison.' }])];
        }
        case 'Seuil d\'une suite arithmétique': {
          if (/réservoir/.test(s)) return [
            { a: '15', m: 'Au bout de $15$ jours, il reste $1200 - 45 \\times 15 = 525$ litres. Compare ce volume au seuil.' },
            { a: '27', m: 'Tu as cherché quand le réservoir est presque vide. Le seuil est de $500$ litres.' },
            { a: '11', m: 'Tu as divisé le seuil par la perte quotidienne. C\'est la quantité perdue depuis le départ qu\'il faut partager.' }];
          const [a, r, S] = [apres(s, 'compte \\$'), apres(s, 'augmente de \\$'), apres(s, 'dépasse-t-il \\$')], n = Math.floor((S - a) / r) + 1;
          return [...seuil(n), { a: String(2025 + n), m: 'C\'est une année. On demande le rang $n$, compté à partir de 2025.' },
            { a: D(r6((S - a) / r)), m: 'Un rang est un nombre entier. Calcule les termes pour les entiers les plus proches.' },
            { a: [Math.ceil(S / r), Math.floor(S / r)].map(String), m: `Tu as divisé le seuil entier par $${r}$. La suite ne part pas de $0$, mais de $${a}$.` }];
        }
        case 'Seuil d\'une suite arithmétique décroissante': {
          const [a, r, S] = [apres(s, 'contient \\$'), apres(s, 'perd \\$'), apres(s, 'inférieur à \\$')], n = Math.floor((a - S) / r) + 1;
          return [...seuil(n), { a: D(a - n * r), m: 'C\'est le volume restant. On demande un nombre de semaines.' },
            ...[Math.floor(S / r), Math.floor(S / r) + 1].filter((x) => Math.abs(x - n) > 1).map((x) => ({ a: String(x), m: 'Tu as divisé le seuil par la perte d\'une semaine. C\'est le volume perdu depuis le départ qu\'il faut partager.' }))];
        }
        case 'Évolution à taux constant': {
          const V = apres(s, ' est de \\$'), t = apres(s, '(?:augmente|diminue) de \\$') / 100 * (/diminue/.test(s) ? -1 : 1);
          return [
            { a: D(V * (1 + rang * t)), m: 'Tu as additionné les pourcentages. Chaque année, le pourcentage porte sur la quantité de l\'année d\'avant, qui a changé.' },
            { a: [V * (1 + t) ** (rang - 1), V * (1 + t) ** (rang + 1)].map(D), m: PAS },
            { a: D(V * (1 - t) ** rang), m: 'Relis l\'énoncé : la quantité augmente-t-elle, ou diminue-t-elle ?' },
            { a: D(V * Math.abs(t) ** rang), m: 'Tu as multiplié par le taux seul. La raison tient compte de toute la quantité, à laquelle on ajoute ou retire le pourcentage.' }];
        }
        case 'Seuil d\'une suite géométrique': {
          const t = lu(s, /de \$(\d+)\\,/), k = /quatre/.test(s) ? 0.75 : /divisée/.test(s) ? 0.5 : /doublé/.test(s) ? 1 : /triplé/.test(s) ? 2 : 3;
          const m = bon || lu(q.options[q.correctIndex], /(\d+)/);
          return [...seuil(m),
            ...[...new Set([Math.ceil(100 * k / t), Math.floor(100 * k / t)])].filter((x) => Math.abs(x - m) !== 1).map((x) => ({ a: String(x), m: 'Tu as raisonné comme si la quantité changeait toujours d\'autant. Ici, le pourcentage porte sur une quantité qui change à chaque étape.' })),
            ...(choix ? [{ a: /./, m: 'Calcule la quantité au bout de ce nombre d\'étapes, puis juste avant, et compare avec l\'objectif.' }] : [])];
        }
        case 'Croissance linéaire et exponentielle': {
          const [, a, r, b] = /u_n = (\d+) \+ (\d+)n\$ et \$v_n = (\d+) /.exec(s).map(Number), n = bon || lu(q.options[q.correctIndex], /(\d+)/), e = Math.ceil((a - b) / r);
          return [...seuil(n), ...(Math.abs(e - n) <= 1 ? [] : [{ a: String(e), m: 'Tu as partagé l\'écart de départ par ce que gagne $u_n$ à chaque étape. Mais les deux suites changent en même temps : calcule-les côte à côte.' }]),
            ...(choix ? [{ a: /./, m: 'Calcule $u_n$ et $v_n$ à ce rang, puis au rang d\'avant. Que constates-tu ?' }] : [])];
        }
        case 'Somme de termes d\'une suite arithmétique': {
          const [a, r, n] = [apres(s, 'dépose \\$'), apres(s, 'chaque mois \\$'), apres(s, 'bout de \\$')], z = a + (n - 1) * r, S = n * (a + z) / 2;
          return [
            { a: D(z), m: 'C\'est le dernier dépôt. On demande le total de tous les dépôts.' },
            { a: D(n * a), m: 'Tu as compté le même dépôt chaque mois. Or il augmente.' },
            { a: [S - z, S + z + r].map(D), m: `Compte les dépôts que tu as additionnés : il y en a un par mois, pendant $${n}$ mois.` },
            { a: D(n * (a + z)), m: 'En regroupant les dépôts deux par deux, combien de paires obtient-on ?' },
            ...(choix ? [{ a: /./, m: 'Écris tous les dépôts l\'un sous l\'autre, puis additionne-les pas à pas.' }] : [])];
        }
        case 'Somme de termes d\'une suite géométrique': {
          const a = apres(s, 'on gagne \\$'), k = /double/.test(s) ? 2 : 3, n = apres(s, 'les \\$'), U = suite(n + 1, a, (u) => u * k), S = somme(U.slice(0, n));
          return [
            { a: D(U[n - 1]), m: 'Ce sont les points du dernier niveau. On demande le total de tous les niveaux.' },
            { a: D(U[n]), m: `Ce sont les points d'un seul niveau. On demande le total des $${n}$ premiers.` },
            { a: [S - U[n - 1], S + U[n]].map(D), m: `Compte les niveaux que tu as additionnés : il en faut $${n}$, en commençant par $u_0$.` }];
        }
        case 'Modéliser une évolution à taux constant': return [
          { a: /0\{?,\}?04n/, m: 'Avec cette formule, il n\'y aurait même pas un adhérent de plus après dix ans. Une hausse de $4\\,\\%$ se traduit par une multiplication.' },
          { a: /times 0\{?,\}?04/, m: 'Multiplier par $0{,}04$, c\'est ne garder que $4\\,\\%$ des adhérents.' },
          { a: /80n/, m: 'Cette formule ajoute $80$ adhérents chaque année. Or les $4\\,\\%$ portent sur un effectif qui grandit.' }];
        case 'Somme de termes arithmétiques': return [
          { a: '144', m: 'De $u(0)$ à $u(9)$, combien y a-t-il de termes ? Compte-les, sans oublier le premier.' },
          { a: '190', m: 'Vérifie le dernier terme : pour aller de $u(0)$ à $u(9)$, combien de fois ajoute-t-on la raison ?' },
          { a: '35', m: 'C\'est la somme du premier et du dernier terme : une seule paire. Combien y a-t-il de paires ?' }];
        case 'Somme de termes géométriques': return [
          { a: '1024', m: 'C\'est $2^{10}$. Relis la formule rappelée : il reste une soustraction au numérateur.' },
          { a: '511', m: 'Dans la formule, l\'exposant est $n + 1$. Que vaut $n$ dans cette somme ?' },
          { a: '2047', m: 'Dans la formule, l\'exposant est $n + 1$. Que vaut $n$ dans cette somme ?' }];
        default: return [];
      }
    },

    familles_1T3() {
      return {
        1: [
          () => { // recopier une formule vers le bas
            const [u, dit, f] = pick([
              () => { const r = rnd(3, 25); return [10 * rnd(2, 30), `+${r}`, (x) => x + r]; },
              () => { const r = rnd(3, 15); return [10 * rnd(12, 40), `-${r}`, (x) => x - r]; },
              () => { const k = pick([2, 3]); return [rnd(3, 12), `*${k}`, (x) => x * k]; },
              () => [16 * rnd(3, 20), '/2', (x) => x / 2]
            ])();
            const l = rnd(5, 7), U = suite(9, u, f), n = l - 2;
            return exo({
              title: 'Une formule recopiée vers le bas', skill: 'Calculer les termes d\'une suite avec un tableur', answer: rep(U[n]),
              statement: `On calcule les termes d'une suite $u$ avec un tableur. La formule de la cellule B3 est recopiée vers le bas.${feuille([['n', 'u(n)'], ...[0, 1, 2, 3, 4, 5].map((i) => [String(i), i ? (i === 1 ? txt(U[1]) : '') : txt(u)])], `=B2${dit}`)}Quel nombre s'affiche dans la cellule B${l} ?`,
              hint1: 'Recopiée d\'une ligne vers le bas, la formule utilise toujours la cellule juste au-dessus.', hint2: `En B4, la formule devient \`=B3${dit}\` : elle affiche $${nb(U[2])}$.`,
              solution: `Chaque cellule se calcule avec celle du dessus :\n\n${U.slice(1, n + 1).map((x, i) => `• B${i + 3} affiche $${nb(x)}$`).join('\n')}\n\nLa cellule B${l} affiche $${nb(U[n])}$. C'est $u(${n})$, le terme de rang $${n}$.`,
              fautes: [
                { a: [U[n + 1], U[n + 2]].map((x) => rep(x)), m: 'Le rang n\'est pas le numéro de la ligne : lis le rang dans la colonne A, sur la même ligne.' },
                { a: rep(U[n - 1]), m: 'C\'est le nombre d\'une autre cellule. Écris les valeurs de B3, B4 et des suivantes, une par ligne.' },
                { a: rep(U[1]), m: 'C\'est le nombre de la cellule B3. En la recopiant, la formule change de cellule de départ à chaque ligne.' }]
            });
          },
          () => { // lire un nuage, sans confondre u(k + 1) et u(k) + 1
            const g = pick(['valeur', 'rang', 'suivant', 'plus']), [V, k] = cherche(() => [Array.from({ length: 7 }, () => rnd(1, 9)), rnd(1, 5)],
              ([l, i]) => new Set(l).size > 4 && l[i] !== i && l[i] !== i + 1 && l[i + 1] !== l[i] && l[i + 1] !== l[i] + 1 && (g !== 'rang' || (l[i] < 7 && l[l[i]] !== i && l.filter((x) => x === l[i]).length === 1))), v = V[k];
            const [quoi, bon, sol, fautes] = {
              valeur: [`Combien vaut $u(${k})$ ?`, v, `On se place au rang $n = ${k}$ sur l'axe horizontal. Le point a pour ordonnée $${v}$ : $u(${k}) = ${v}$.`, V.indexOf(k) >= 0 && V.indexOf(k) !== v ? [{ a: String(V.indexOf(k)), m: `Tu as cherché le point de hauteur $${k}$. Entre les parenthèses, on lit le rang, sur l'axe horizontal.` }] : []],
              rang: [`Quel est le rang du terme égal à $${v}$ ?`, k, `Le point d'ordonnée $${v}$ est au-dessus de $n = ${k}$ : c'est le terme de rang $${k}$.`, [{ a: String(V[v]), m: `Tu as lu $u(${v})$. Ici, $${v}$ est la valeur du terme : on la cherche sur l'axe vertical.` }]],
              suivant: [`Combien vaut $u(${k} + 1)$ ?`, V[k + 1], `$u(${k} + 1) = u(${k + 1})$ : c'est le terme de rang $${k + 1}$. On lit $${V[k + 1]}$.`, [{ a: String(v + 1), m: `Tu as calculé $u(${k}) + 1$. Ici, on ajoute $1$ au rang, entre les parenthèses, avant de lire.` }, { a: String(v), m: `Tu as lu $u(${k})$. Quel est le rang, une fois le calcul entre parenthèses effectué ?` }]],
              plus: [`Combien vaut $u(${k}) + 1$ ?`, v + 1, `On lit d'abord $u(${k}) = ${v}$, puis on ajoute $1$ : $u(${k}) + 1 = ${v + 1}$.`, [{ a: String(V[k + 1]), m: `Tu as lu $u(${k + 1})$. Ici, le $+ 1$ est hors des parenthèses : on l'ajoute au terme, et non au rang.` }, { a: String(v), m: 'C\'est la valeur lue sur la figure. Il reste un calcul à faire.' }]]
            }[g];
            return exo({
              title: 'Lire une suite sur un nuage de points', skill: 'Exploiter la représentation graphique d\'une suite', answer: String(bon),
              statement: `Voici le nuage des premiers points $(n\\ ;\\ u(n))$ d'une suite $u$.${nuage([[V, 'ronds']], 10, 1, 210)}${quoi}`,
              hint1: 'Le rang se lit sur l\'axe horizontal, la valeur du terme sur l\'axe vertical.', hint2: g === 'rang' ? `Cherche le point placé à la hauteur $${v}$.` : g === 'suivant' ? 'Calcule d\'abord le nombre entre parenthèses : c\'est le rang.' : `Commence par le point placé au-dessus de $n = ${k}$.`,
              solution: sol, fautes
            });
          },
          () => { // taux d'évolution et raison, dans les deux sens
            const [sujet, sens, taux] = pick([['Le nombre d\'abonnés d\'une salle de sport', 1, [2, 5, 8, 9, 11, 2.5]], ['Le loyer d\'un local', 1, [0.5, 1, 2, 1.5, 2.5]], ['La valeur d\'une voiture', -1, [8, 14, 16, 18, 22]], ['La masse d\'un produit dans un réacteur', -1, [2, 5, 9, 35, 45]], ['Le nombre de spectateurs d\'une série', -1, [5, 9, 11, 25, 30]], ['La consommation d\'eau d\'une usine', -1, [1, 2, 5, 8, 2.5]]]);
            const t = pick(taux), q = r6(1 + sens * t / 100), inverse = rnd(0, 2) === 0, [verbe, mot] = sens > 0 ? ['augmente', 'hausse'] : ['diminue', 'baisse'], temps = /réacteur/.test(sujet) ? 'heure' : /série/.test(sujet) ? 'semaine' : 'année';
            return exo({
              title: 'D\'un pourcentage à la raison', skill: 'Relier un taux d\'évolution et la raison d\'une suite géométrique', answer: rep(inverse ? t : q),
              statement: inverse ? `${sujet} suit une suite géométrique de raison $${nb(q)}$ : on passe d'un terme au suivant chaque ${temps}. Quel est, en %, le taux de la ${mot} ${temps === 'année' ? 'annuelle' : `à chaque ${temps}`} ?\n\n*Écrire seulement le nombre, sans signe.*`
                : `${sujet} ${verbe} de $${nb(t)}${PCT}$ chaque ${temps}. Cette évolution est modélisée par une suite géométrique. Quelle est sa raison ?\n\n*Écrire un nombre décimal.*`,
              hint1: inverse ? 'Compare la raison à $1$ : $1$ représente $100\\,\\%$ de la quantité.' : 'Quelle part de la quantité a-t-on après l\'évolution, si l\'on part de $100\\,\\%$ ?',
              hint2: inverse ? `Calcule l'écart entre $${nb(q)}$ et $1$, puis écris-le en pourcentage.` : `Après la ${mot}, on a $100\\,\\% ${sens > 0 ? '+' : '-'} ${nb(t)}${PCT}$ de la quantité.`,
              solution: inverse ? `$1$ représente toute la quantité. ${sens > 0 ? `$${nb(q)} - 1` : `$1 - ${nb(q)}`} = ${nb(t / 100)} = ${nb(t)}${PCT}$.\n\nLa ${mot} est de $${nb(t)}${PCT}$.`
                : `Après la ${mot}, on a $100\\,\\% ${sens > 0 ? '+' : '-'} ${nb(t)}${PCT} = ${nb(100 + sens * t)}${PCT}$ de la quantité.\n\nLa raison est donc $q = ${nb(q)}$.`,
              fautes: inverse ? [{ a: rep(r6(100 * q)), m: 'C\'est la part de la quantité que l\'on a après une étape. On demande de combien elle a changé.' }, { a: rep(t / 100), m: 'On demande un pourcentage : le nombre $1$ représente $100\\,\\%$.' }]
                : [{ a: rep(t / 100), m: `Multiplier par ce nombre, c'est ne garder que $${nb(t)}${PCT}$ de la quantité.` }, { a: rep(r6(1 - sens * t / 100)), m: 'Relis l\'énoncé : est-ce une hausse ou une baisse ? La raison est plus grande que $1$ dans un cas, plus petite dans l\'autre.' },
                  ...(t < 10 ? [{ a: rep(r6(1 + sens * t / 10)), m: `$${nb(t)}${PCT}$ s'écrit $\\dfrac{${nb(t)}}{100}$, et non $\\dfrac{${nb(t)}}{10}$.` }] : []), { a: rep(100 + sens * t), m: 'C\'est un pourcentage. Écris-le en nombre décimal.' }]
            });
          },
          () => { // situation et relation de récurrence
            const [dit, sens, abs, val] = pick([
              ['Une cuve se remplit : son volume augmente de § L par minute', 1, 1, [8, 12, 15, 25]], ['Un stock de vis diminue de § par jour', -1, 1, [20, 35, 40, 60]], ['Un atelier produit chaque mois § meubles de plus que le mois d\'avant', 1, 1, [5, 8, 12, 20]], ['Une batterie perd § mAh par heure', -1, 1, [15, 20, 25, 40]],
              ['Une culture de levures augmente de § % par heure', 1, 0, [5, 8, 20, 30]], ['Une machine perd § % de sa valeur chaque année', -1, 0, [8, 20, 25, 30]], ['Les ventes d\'un magasin augmentent de § % par mois', 1, 0, [2, 5, 8]], ['À chaque lavage, un tissu perd § % de sa couleur', -1, 0, [2, 5, 8, 20]]
            ]), x = pick(val), sg = sens > 0 ? '+' : '-', R = (e) => `$u(n + 1) = ${e}$`, t = nb(x / 100);
            const bon = abs ? R(`u(n) ${sg} ${x}`) : R(`${nb(1 + sens * x / 100)} \\times u(n)`);
            const faux = abs ? [
              [R(`${x} \\times u(n)`), `Avec cette relation, la quantité est multipliée par $${x}$ à chaque étape. Relis ce que dit l'énoncé.`],
              [R(`u(n) ${sg === '+' ? '-' : '+'} ${x}`), 'Relis l\'énoncé : la quantité augmente-t-elle, ou diminue-t-elle ?'],
              [R(`u(n) ${sg} ${x}n`), `Avec $${x}n$, on changerait de $0$, puis de $${x}$, puis de $${2 * x}$ : le changement ne serait pas toujours le même.`],
              [R(`${nb(1 + sens * x / 100)} \\times u(n)`), `Cette relation traduit une évolution de $${x}${PCT}$. L'énoncé donne-t-il un pourcentage ?`]]
              : [[R(`${t} \\times u(n)`), `Multiplier par $${t}$, c'est ne garder que $${x}${PCT}$ de la quantité.`],
                [R(`u(n) ${sg} ${t}`), `Un pourcentage se prend **sur** une quantité. Ici, on change toujours de $${t}$, quelle que soit la quantité.`.replace(/\*\*/g, '')],
                [R(`u(n) ${sg} ${x}`), `Cette relation change la quantité de $${x}$ unités à chaque étape. L'énoncé parle de $${x}${PCT}$.`],
                [R(`${nb(1 - sens * x / 100)} \\times u(n)`), 'Relis l\'énoncé : la quantité augmente-t-elle, ou diminue-t-elle ?']];
            return qcm({
              title: 'Choisir la relation de récurrence', skill: 'Modéliser une situation par une relation de récurrence',
              statement: `${dit.replace('§ %', `$${x}${PCT}$`).replace('§', `$${x}$`)}. On note $u(n)$ la quantité étudiée, à l'étape $n$.\n\nQuelle relation de récurrence traduit cette situation ?`, bon, faux: melange(faux),
              hint1: 'Change-t-on toujours de la même quantité, ou toujours du même pourcentage ?', hint2: abs ? 'Le changement est le même à chaque étape : on part de $u(n)$, et on ajoute ou on retire.' : `Une évolution en pourcentage se traduit par une multiplication. Que devient $100\\,\\%$ après l'évolution ?`,
              solution: abs ? `On ${sens > 0 ? 'ajoute' : 'retire'} toujours $${x}$ : ${bon}.\n\nLa suite est arithmétique, de raison $${sens * x}$.` : `Une ${sens > 0 ? 'hausse' : 'baisse'} de $${x}${PCT}$, c'est multiplier par $1 ${sg} ${t} = ${nb(1 + sens * x / 100)}$ : ${bon}.\n\nLa suite est géométrique, de raison $${nb(1 + sens * x / 100)}$.`
            });
          }
        ],
        2: [
          () => { // situations à trier
            const geo = rnd(0, 1) > 0, x = rnd(2, 9), t = pick([2, 5, 8, 10]);
            const A = [
              [`Un loyer augmente de $${10 * x}$ € chaque année.`, `On ajoute toujours $${10 * x}$ : suite arithmétique.`],
              [`Un camion se vide de $${100 * x}$ kg de sable par minute.`, `On retire toujours $${100 * x}$ : suite arithmétique.`],
              ['Une bougie raccourcit de $2$ cm par heure.', 'On retire toujours $2$ : suite arithmétique.'],
              [`Chaque jour, une couturière coud $${x}$ pièces de plus que la veille.`, `On ajoute toujours $${x}$ : suite arithmétique.`]];
            const B = [
              [`Une facture augmente de $${t}${PCT}$ chaque année.`, `On multiplie toujours par $${nb(1 + t / 100)}$ : suite géométrique.`],
              ['Le nombre de cellules d\'une culture double toutes les heures.', 'On multiplie toujours par $2$ : suite géométrique.'],
              ['Chaque filtre arrête la moitié des poussières qui lui arrivent.', 'On multiplie toujours par $0{,}5$ : suite géométrique.'],
              [`Une photocopieuse perd $${t + 10}${PCT}$ de sa valeur chaque année.`, `On multiplie toujours par $${nb(0.9 - t / 100)}$ : suite géométrique.`]];
            const Z = [
              [`Chaque mois, un club perd $${t}${PCT}$ de ses membres, puis en accueille $${10 * x}$.`, 'On multiplie, puis on ajoute : la suite n\'est en général ni arithmétique ni géométrique.'],
              ['On note l\'aire d\'un carré dont le côté mesure $1$ cm, puis $2$ cm, puis $3$ cm, etc.', 'Les aires sont $1$, $4$, $9$ : ni les différences ni les quotients ne sont égaux.']];
            const [oui, non] = geo ? [B, A] : [A, B], k = rnd(1, 3);
            const P = [...tire(oui, k).map((l) => [...l, true]), ...tire(non, 4 - k).map((l) => [...l, false]), [...pick(Z), false]];
            return multi({
              titre: 'Trier des situations', competence: 'Reconnaître si une situation relève d\'une suite arithmétique ou géométrique',
              sujet: 'Dans chaque situation, on note la quantité obtenue à chaque étape. On obtient une suite.', question: `Quelles situations donnent une suite ${geo ? 'géométrique' : 'arithmétique'} ?`,
              propositions: P.map(([a, p, v]) => ({ t: a, v, p })),
              indice: 'Pour chaque situation, demande-toi quel calcul mène d\'une étape à la suivante.', indice2: 'Toujours la même quantité en plus ou en moins : suite arithmétique. Toujours la même multiplication : suite géométrique.'
            });
          },
          () => { // formule à écrire dans le tableur
            const [dit, u, x, p, sens] = pick([['Une ville achète $§$ vélos la première année. Ce nombre augmente ensuite chaque année de', 200, [5, 10, 20], 1, 1], ['Une usine rejette $§$ tonnes de déchets. Cette masse diminue chaque année de', 400, [5, 10, 20], 1, -1], ['Un forfait coûte $§$ € par mois. Son prix augmente chaque année de', 40, [5, 2], 1, 1],
              ['Une réserve contient $§$ sacs de ciment. Ce nombre diminue chaque jour de', 400, [5, 8, 20], 0, -1], ['Un atelier fabrique $§$ lampes le premier mois. Ce nombre augmente ensuite chaque mois de', 80, [5, 8, 20], 0, 1]]), t = pick(x), sg = sens > 0 ? '+' : '-', c = (e) => `\`${e}\``;
            const u0 = u * rnd(1, 3), q = txt(1 + sens * t / 100), bon = p ? c(`=B2*${q}`) : c(`=B2${sg}${t}`), fixe = p ? c(`=${u0}*${q}`) : c(`=${u0}${sg}${t}`);
            const faux = [[fixe, 'Cette formule ne cite aucune cellule. Recopiée vers le bas, elle affiche le même nombre à toutes les lignes.'],
              ...(p ? [[c(`=B2*${txt(t / 100)}`), `Cette formule calcule $${t}${PCT}$ du terme précédent : c'est la variation, et non le nouveau terme.`], [c(`=B2${sg}${t}`), `Cette formule ${sens > 0 ? 'ajoute' : 'retire'} toujours $${t}$. L'énoncé parle de $${t}${PCT}$.`], [c(`=B2${sg}${txt(t / 100)}`), `Dans un tableur, un pourcentage n'est qu'un nombre : ici, on ${sens > 0 ? 'ajoute' : 'retire'} seulement $${nb(t / 100)}$.`]]
                : [[c(`=A2${sg}${t}`), 'La colonne A contient les rangs. Dans quelle colonne sont les termes de la suite ?'], [c(`=B2*${t}`), `Cette formule multiplie par $${t}$. Relis ce que l'on fait à chaque étape.`], [c(`=B2${sg}${t}*A3`), `Avec cette formule, on changerait de $${t}$, puis de $${2 * t}$, puis de $${3 * t}$ : relis l'énoncé.`]])];
            return qcm({
              title: 'Choisir la formule à recopier', skill: 'Générer les termes d\'une suite avec un tableur',
              statement: `${dit.replace('§', () => nb(u0))} $${t}${p ? PCT : ''}$. On veut calculer les termes de cette suite avec un tableur.${feuille([['n', 'u(n)'], ['0', txt(u0)], ['1', ''], ['2', ''], ['3', '']])}Quelle formule saisir en B3, avant de la recopier vers le bas ?`, bon, faux: melange(faux),
              hint1: 'La formule doit partir du terme précédent. Dans quelle cellule est-il ?', hint2: p ? `Une ${sens > 0 ? 'hausse' : 'baisse'} de $${t}${PCT}$ se traduit par une seule multiplication.` : `À chaque étape, on ${sens > 0 ? 'ajoute' : 'retire'} la même quantité.`,
              solution: `${p ? `Une ${sens > 0 ? 'hausse' : 'baisse'} de $${t}${PCT}$, c'est multiplier par $${nb(1 + sens * t / 100)}$` : `À chaque étape, on ${sens > 0 ? 'ajoute' : 'retire'} $${t}$`}. Le terme précédent est en B2 : on saisit ${bon}.\n\nRecopiée en B4, la formule devient ${bon.replace('B2', 'B3')} : elle part bien du terme précédent.`
            });
          },
          () => { // premier terme de rang 1
            const add = rnd(0, 2) > 0, p = prenom(), n = add ? rnd(6, 15) : rnd(4, 7);
            const [dit, u, r] = add ? pick([
              [`${p.nom} apprend la soudure : § pièces le premier jour, puis ¤ de plus chaque jour`, rnd(5, 14), rnd(2, 4)], ['Dans un théâtre, le premier rang a § sièges. Chaque rang en a ¤ de plus que le rang d\'avant', rnd(12, 24), rnd(2, 4)],
              ['Une borne de recharge est utilisée § fois la première semaine, puis ¤ fois de plus chaque semaine', rnd(15, 40), rnd(3, 9)]
            ]) : pick([['Une vidéo est vue § fois le premier jour. Ce nombre est multiplié par ¤ chaque jour', pick([20, 30, 50]), pick([2, 3])], ['Une culture compte § bactéries la première heure. Ce nombre est multiplié par ¤ chaque heure', rnd(3, 9), 2]]);
            const f = (k) => (add ? u + k * r : u * r ** k), U = suite(n, u, (x) => (add ? x + r : x * r));
            return exo({
              title: 'Une suite qui commence au rang 1', skill: 'Tenir compte du rang de départ d\'une suite', answer: String(f(n - 1)),
              statement: `${dit.replace('§', `$${u}$`).replace('¤', `$${r}$`)}. On note $u(1) = ${u}$, puis $u(2)$, $u(3)$, etc.\n\nCombien vaut $u(${n})$ ?`,
              hint1: `Combien de passages y a-t-il du rang $1$ au rang $2$ ? Du rang $1$ au rang $3$ ? Et du rang $1$ au rang $${n}$ ?`, hint2: `Commence ainsi : $u(2) = ${f(1)}$, $u(3) = ${f(2)}$. Compte les étapes au fur et à mesure.`,
              solution: `Du rang $1$ au rang $${n}$, il y a $${n} - 1 = ${n - 1}$ passages. À chacun, on ${add ? 'ajoute' : 'multiplie par'} $${r}$ :\n\n$u(${n}) = ${u} ${add ? `+ ${n - 1} \\times ${r}` : `\\times ${r}^{${n - 1}}`} = ${nb(f(n - 1))}$.`,
              fautes: [{ a: String(f(n)), m: `On part de $u(1)$, et non de $u(0)$. Compte les passages d'un terme au suivant, du rang $1$ au rang $${n}$.` }, { a: String(f(n - 2)), m: 'C\'est un terme voisin. Écris les termes un par un, avec leur rang au-dessous.' },
                { a: String(somme(U)), m: 'Tu as additionné tous les termes. On demande seulement le dernier.' }, { a: String(add ? (n - 1) * r : r ** (n - 1)), m: 'Il manque le premier terme : c\'est de lui que l\'on part.' }]
            });
          }
        ],
        3: [
          () => { // boucle while exécutée à la main
            const [dit, u, op, S, calc, f, n, compteur] = cherche(() => {
              const [a, b, c, g, sens] = pick([
                () => { const r = pick([15, 20, 25, 30]); return ['Le niveau d\'une cuve, en litres, minute après minute', 10 * rnd(5, 15), `u + ${r}`, (x) => x + r, 1]; },
                () => { const r = pick([15, 20, 30, 35]); return ['Le stock d\'un atelier, jour après jour', 10 * rnd(20, 40), `u - ${r}`, (x) => x - r, -1]; },
                () => { const k = pick([2, 3]); return ['Le nombre de vues d\'une vidéo, jour après jour', rnd(3, 25), `u * ${k}`, (x) => x * k, 1]; }
              ])(), m = rnd(3, 5), U = suite(8, b, g), egal = rnd(0, 2) === 0, s = egal ? U[m] : r6(U[m - 1] + (U[m] - U[m - 1]) / 2), o = pick(sens > 0 ? ['<', '<='] : ['>', '>=']);
              const va = (x) => (o === '<' ? x < s : o === '<=' ? x <= s : o === '>' ? x > s : x >= s);
              let k = 0; while (k < 7 && va(U[k])) k++;
              return [a, b, o, s, c, g, k, rnd(0, 2) > 0];
            }, ([, u0, , s, , g, k]) => Number.isInteger(s) && k > 2 && k < 7 && u0 > 9 && suite(k + 2, u0, g).every((x) => x > 0 && x !== k));
            const U = suite(n + 2, u, f), bon = compteur ? n : U[n];
            return exo({
              title: 'Prévoir l\'affichage d\'une boucle while', skill: 'Déterminer un seuil avec un programme', answer: String(bon),
              statement: `${dit}, est calculé par ce programme.${programme([`u = ${u}`, 'n = 0', `while u ${op} ${S}:`, `    u = ${calc}`, '    n = n + 1', `print(${compteur ? 'n' : 'u'})`], 'python')}Quel nombre affiche-t-il ?`,
              hint1: 'Fais un tableau avec une colonne pour `n` et une colonne pour `u`. Avant chaque tour, la condition est-elle vraie ?', hint2: `Au départ, \`u\` vaut $${u}$. Après un tour, \`n\` vaut $1$ et \`u\` vaut $${U[1]}$. Continue.`,
              solution: `On suit la boucle, tour après tour.${tableau([['`n`', '`u`', `\`u ${op} ${S}\``], ...U.slice(0, n + 1).map((x, i) => [i, `$${nb(x)}$`, i < n ? 'vrai' : '**faux**'])])}La condition est fausse quand \`u\` vaut $${nb(U[n])}$ : la boucle s'arrête. Le programme affiche $${nb(bon)}$, ${compteur ? 'le nombre de tours' : 'la dernière valeur de `u`'}.`,
              fautes: [{ a: String(compteur ? U[n] : n), m: `Regarde la dernière ligne : quelle variable affiche-t-elle ?` },
                { a: compteur ? [String(n - 1), String(n + 1)] : [String(U[n - 1]), String(U[n + 1])], m: `Reprends ton tableau à partir du dernier tour. La boucle continue tant que la condition est vraie.${U.includes(S) ? ' Est-elle vraie quand les deux nombres comparés sont égaux ?' : ''}` },
                { a: U.includes(S) ? '' : String(S), m: 'C\'est le nombre auquel on compare `u`. La boucle s\'arrête quand la condition devient fausse : que vaut alors `u` ?' }].filter((x) => x.a && x.a !== String(bon))
            });
          },
          () => { // d'un nuage à une relation de récurrence
            const [genre, V, x] = cherche(() => pick([
              () => { const r = rnd(1, 3), a = rnd(1, 6); return ['+', suite(6, a, (u) => u + r), r]; }, () => { const r = rnd(1, 3), a = rnd(5 * r + 1, 18); return ['-', suite(6, a, (u) => u - r), r]; },
              () => ['*', suite(5, 1, (u) => 2 * u), 2], () => ['*', suite(4, pick([2, 3]), (u) => 2 * u), 2], () => ['*', suite(3, pick([1, 2]), (u) => 3 * u), 3], () => ['*', suite(4, pick([8, 16, 24]), (u) => u / 2), 0.5],
              () => ['*', suite(4, 8, (u) => u * 1.5), 1.5]
            ])(), ([g, l, r]) => Math.max(...l) <= 27 && l[0] !== r);
            const R = (e) => `$u(n + 1) = ${e}$`, a = V[0], d = V[1] - V[0], sg = d > 0 ? '+' : '-', bon = genre === '*' ? R(`${nb(x)} \\times u(n)`) : R(`u(n) ${genre} ${x}`);
            const rate = (f) => V.slice(1).findIndex((v, n) => Math.abs(f(V[n], n) - v) > 1e-9), passe = (f, n) => `Essaie cette relation sur les points : à partir de $u(${n}) = ${nb(V[n])}$, elle donnerait $u(${n + 1}) = ${nb(r6(f(V[n], n)))}$.`;
            const autres = [[`u(n) ${sg} ${nb(Math.abs(d))}`, (u) => u + d], [`${nb(d > 0 ? 2 : 0.5)} \\times u(n)`, (u) => u * (d > 0 ? 2 : 0.5)], [`${nb(d > 0 ? 3 : 0.8)} \\times u(n)`, (u) => u * (d > 0 ? 3 : 0.8)], [`u(n) ${sg} ${nb(Math.abs(d) + 1)}`, (u) => u + d + Math.sign(d)],
              [`u(n) ${sg} ${a}`, (u) => u + Math.sign(d) * a], [`u(n) ${sg} ${nb(Math.abs(d))}n`, (u, n) => u + d * n]].filter(([, f]) => rate(f) >= 0);
            const vus = new Set(), faux = autres.filter(([e]) => !vus.has(e) && vus.add(e)).map(([e, f]) => [R(e), passe(f, rate(f))]), haut = Math.max(...V) > 10 ? 2 * Math.ceil((Math.max(...V) + 1) / 2) : 10;
            return qcm({
              title: 'Du nuage de points à la relation', skill: 'Conjecturer la nature d\'une suite à partir de sa représentation graphique',
              statement: `Voici les premiers points $(n\\ ;\\ u(n))$ d'une suite $u$.${nuage([[V, 'ronds']], haut, haut > 10 ? 2 : 1, haut > 10 ? 220 : 200)}Quelle relation de récurrence convient à tous ces points ?`, bon, faux: melange(faux),
              hint1: 'Les points sont-ils alignés ? Lis les valeurs des termes, l\'une après l\'autre.', hint2: `On lit $u(0) = ${nb(V[0])}$ et $u(1) = ${nb(V[1])}$. Plusieurs calculs mènent de l'un à l'autre : vérifie ensuite sur $u(2)$.`,
              solution: `On lit ${V.map((v, i) => `$u(${i}) = ${nb(v)}$`).join(', ')}.\n\n${genre === '*' ? `Les points ne sont pas alignés. Chaque terme est égal au précédent multiplié par $${nb(x)}$` : `Les points sont alignés. À chaque rang, on ${genre === '+' ? 'ajoute' : 'retire'} $${x}$`} : la relation qui convient est ${bon}.`
            });
          },
          () => { // un pourcentage, puis une quantité fixe
            const [dit, p, u, c, quoi] = cherche(() => {
              const [a, t, l, m, q] = pick([
                ['Une coopérative possède § tonnes de bois. Chaque année, elle en vend ¤, puis en coupe £ tonnes', [20, 25, 40], [100, 200, 300, 400], [30, 120], 'le stock de bois, en tonnes'],
                ['Un parking à vélos compte § abonnés. Chaque année, ¤ des abonnés partent, puis £ personnes s\'abonnent', [10, 20, 30, 40], [100, 200, 300, 400, 500], [20, 90], 'le nombre d\'abonnés'],
                ['Un patient reçoit § mg d\'un médicament. En six heures, son corps en élimine ¤ ; on lui en injecte alors £ mg, et ainsi de suite toutes les six heures', [30, 40, 60], [100, 200], [20, 60], 'la masse de médicament, en mg'],
                ['Un étang contient § truites. Chaque saison, les pêcheurs en prennent ¤, puis on en remet £', [20, 30, 40], [100, 200, 300, 500], [30, 120], 'le nombre de truites']]);
              return [a, pick(t), pick(l), 10 * rnd(m[0] / 10, m[1] / 10), q];
            }, ([, t, a, k]) => { const g = 1 - t / 100, [y, z] = [a * g + k, (a * g + k) * g + k]; return Number.isInteger(r6(y)) && Number.isInteger(r6(z)) && a !== k && r6(z) !== t && r6(z) !== 100 - t && Math.abs(y - a) > 5 && r6(z) !== r6(a + 2 * (y - a)) && t !== k; });
            const q = r6(1 - p / 100), v = r6(u * q + c), w = r6(v * q + c), l = [];
            const F0 = [[v, 'C\'est $u(1)$. Il reste une étape complète à faire.'], [r6((r6((u + c) * q) + c) * q), 'Tu as ajouté avant de prendre le pourcentage. Relis l\'ordre des deux changements.'], [r6(u + 2 * (v - u)), 'Tu as supposé que le changement était le même aux deux étapes. Or le pourcentage porte sur une quantité qui a changé.'],
              [r6(u * q * q + c), 'Tu as oublié la quantité ajoutée à la fin de la première étape.'], [r6((u * p / 100 + c) * p / 100 + c), `Tu as gardé $${p}${PCT}$ de la quantité. Quelle part reste-t-il quand $${p}${PCT}$ s'en vont ?`]].filter(([x]) => x > 0 && !l.includes(x) && l.push(x));
            return exo({
              title: 'Un pourcentage, puis une quantité fixe', skill: 'Calculer les termes d\'une suite ni arithmétique ni géométrique', answer: rep(w),
              statement: `${dit.replace('§', `$${u}$`).replace('¤', `$${p}${PCT}$`).replace('£', `$${c}$`)}. On note $u(n)$ ${quoi}, après $n$ étapes complètes : $u(0) = ${u}$.\n\nCombien vaut $u(2)$ ?`,
              hint1: 'Une étape complète comporte deux changements. Traduis-les dans l\'ordre de l\'énoncé.', hint2: `Quand $${p}${PCT}$ s'en vont, on multiplie par $${nb(q)}$ : $u(n + 1) = ${nb(q)} \\times u(n) + ${c}$.`,
              solution: `Il reste $${100 - p}${PCT}$ de la quantité, puis on ajoute $${c}$ : $u(n + 1) = ${nb(q)} \\times u(n) + ${c}$.\n\n• $u(1) = ${nb(q)} \\times ${u} + ${c} = ${nb(v)}$\n• $u(2) = ${nb(q)} \\times ${nb(v)} + ${c} = ${nb(w)}$\n\nCette suite n'est ni arithmétique ni géométrique : on n'ajoute pas toujours la même quantité, et on ne fait pas que multiplier.`,
              fautes: F0.map(([x, m]) => ({ a: rep(x), m }))
            });
          },
          () => { // justification à remettre dans l'ordre
            const sens = pick([1, -1]), abs = rnd(0, 1) > 0, [quoi, val, quand] = pick(abs ? (sens > 0 ? [['Le nombre de clients d\'un traiteur', [6, 12, 25], 'mois'], ['La hauteur d\'eau dans un bassin, en cm,', [2, 3, 5], 'jour']] : [['Le stock de papier d\'un imprimeur, en rames,', [15, 25, 40], 'semaine'], ['La longueur d\'un ruban sur sa bobine, en m,', [4, 6, 9], 'jour']])
              : (sens > 0 ? [['Le salaire d\'une technicienne', [2, 3, 5], 'année'], ['Le prix d\'une matière première', [4, 8, 11], 'année']] : [['La pression dans une bouteille de gaz', [4, 9, 14], 'jour'], ['La valeur d\'un ordinateur', [18, 24, 35], 'année']])), x = pick(val), q = nb(1 + sens * x / 100), [mot, verbe] = sens > 0 ? ['croissante', 'augmente'] : ['décroissante', 'diminue'], sg = sens > 0 ? '+' : '-';
            return ordre({
              titre: 'Une justification à remettre dans l\'ordre', competence: 'Démontrer la nature et le sens de variation d\'une suite', redaction: true,
              sujet: `${quoi} ${verbe} de $${x}${abs ? '' : PCT}$ chaque ${quand}. On note $u(n)$ cette quantité${abs ? '' : ', strictement positive,'} après $n$ étapes. On justifie que la suite $u$ est ${mot}.`,
              etapes: abs ? [`Pour passer d'un terme au suivant, on ${sens > 0 ? 'ajoute' : 'retire'} $${x}$.`, `On a donc, pour tout $n$, $u(n + 1) = u(n) ${sg} ${x}$.`, `Cette relation est celle d'une suite arithmétique, de raison $${sens * x}$.`, `Or cette raison est ${sens > 0 ? 'positive' : 'négative'}.`, `La suite $u$ est donc ${mot}.`]
                : [`Après une ${sens > 0 ? 'hausse' : 'baisse'} de $${x}${PCT}$, on a $${100 + sens * x}${PCT}$ de la quantité.`, `Avoir $${100 + sens * x}${PCT}$ de la quantité, c'est la multiplier par $${q}$.`, `On a donc, pour tout $n$, $u(n + 1) = ${q} \\times u(n)$.`, `Cette relation est celle d'une suite géométrique, de raison $${q}$.`, `Cette raison est ${sens > 0 ? 'plus grande que $1$' : 'comprise entre $0$ et $1$'}, et les termes sont positifs : la suite $u$ est donc ${mot}.`],
              indice: 'On part de la situation, on écrit une relation, on reconnaît le type de suite, puis on conclut avec la raison.', retenir: 'La nature de la suite se lit sur la relation de récurrence. Le sens de variation se lit ensuite sur la raison.'
            });
          }
        ],
        4: [
          () => { // deux contrats : comparer des totaux
            const k = rnd(3, 4), T2 = (a, r) => suite(k + 1, a, (x) => x + r), Q = (a, t) => suite(k + 1, a, (x) => x * (1 + t / 100)), tot = (l) => somme(l.slice(0, k));
            const [a, r, b, t] = cherche(() => [50 * rnd(4, 16), 10 * rnd(2, 9), 50 * rnd(4, 16), pick([5, 10])], ([x, y, z, w]) => { const e = Math.abs(tot(T2(x, y)) - tot(Q(z, w))), h = Math.abs(x - z); return h >= 50 && h <= 150 && e >= 20 && e <= 300 && r6(e * 10) % 1 === 0 && Math.abs(e - h) > 5; });
            const A = T2(a, r), B = Q(b, t), [tA, tB] = [tot(A), tot(B)], bon = r6(Math.abs(tA - tB)), l = (U) => U.slice(0, k).map((x) => nb(x)).join(' + '), quoi = pick(['une nacelle', 'une mini-pelle', 'un échafaudage', 'une imprimante 3D professionnelle']), mois = k === 3 ? 'trois' : 'quatre';
            const vus = [], F0 = [[A[k - 1] - B[k - 1], 'C\'est l\'écart entre les deux prix du dernier mois. L\'entreprise paie aussi les mois précédents.'], [a - b, 'C\'est l\'écart entre les deux prix du premier mois. Il change ensuite.'], [somme(A) - somme(B), `Compte les mois : l'entreprise loue pendant ${mois} mois, premier mois compris.`],
              [tA - somme(suite(k, b, (x) => x + b * t / 100)), `Avec le contrat B, les $${t}${PCT}$ se calculent sur le prix du mois d'avant, et non toujours sur $${b}$ €.`], [k * (a - b), 'Tu as compté le même prix chaque mois. Or les deux prix augmentent.']].map(([x, m]) => [r6(Math.abs(x)), m]).filter(([x]) => x && x !== bon && !vus.includes(x) && vus.push(x));
            return exo({
              title: 'Deux contrats de location', skill: 'Comparer les sommes de termes de deux suites', answer: rep(bon),
              statement: `Une entreprise loue ${quoi} pendant ${mois} mois. Elle hésite entre deux contrats.${tableau([['', 'Premier mois', 'Ensuite, chaque mois'], ['Contrat A', `$${a}$ €`, `$${r}$ € de plus`], ['Contrat B', `$${b}$ €`, `$${t}${PCT}$ de plus`]])}Sur les ${mois} mois, combien d'euros économise-t-elle en choisissant le contrat le moins cher au total ?`,
              hint1: 'Pour chaque contrat, écris le prix de chaque mois. Que faut-il calculer ensuite, avant de comparer ?', hint2: `Les prix du contrat A forment une suite arithmétique : $${nb(A[0])}$, $${nb(A[1])}$, etc. Ceux du contrat B, une suite géométrique : $${nb(B[0])}$, $${nb(B[1])}$, etc.`,
              solution: `Contrat A : on ajoute $${r}$ chaque mois.\n$$${l(A)} = ${nb(tA)}$$\n\nContrat B : on multiplie par $${nb(1 + t / 100)}$ chaque mois.\n$$${l(B)} = ${nb(tB)}$$\n\nLe contrat ${tA < tB ? 'A' : 'B'} est le moins cher. L'entreprise économise $${nb(Math.max(tA, tB))} - ${nb(Math.min(tA, tB))} = ${nb(bon)}$ €.`,
              fautes: F0.map(([x, m]) => ({ a: rep(x), m }))
            });
          },
          () => { // remonter une croissance géométrique
            const [q, e] = pick([[2, 2], [2, 3], [2, 4], [3, 2], [3, 3]]), p = q ** e, nom = { 4: ['quart', 'quatre'], 8: ['huitième', 'huit'], 16: ['seizième', 'seize'], 9: ['neuvième', 'neuf'], 27: ['vingt-septième', 'vingt-sept'] }[p], N = cherche(() => rnd(e + 5, 24), (x) => x - e !== x / p && x - e !== p);
            const [chose, du, u] = pick([['Des bactéries se développent sur une plaque de culture', 'de la plaque', 'heure'], ['Des algues envahissent un bassin', 'du bassin', 'jour'], ['Une moisissure gagne une cloison humide', 'de la cloison', 'semaine']]), [mot, inv] = q === 2 ? ['double', 'la moitié'] : ['triple', 'le tiers'], des = u === 'heure' ? 'd\'heures' : `de ${u}s`, depart = rnd(0, 1) > 0;
            return exo({
              title: 'Remonter une croissance exponentielle', skill: 'Raisonner à rebours sur une suite géométrique', answer: String(N - e),
              statement: `${chose}. La surface occupée ${mot} chaque ${u}. Au bout de $${N}$ ${u}s, il ne reste plus de place.\n\n` + (depart ? `On recommence l'expérience avec une surface de départ ${nom[1]} fois plus grande. Au bout de combien ${des} n'y aura-t-il plus de place ?` : `Au bout de combien ${des} un ${nom[0]} ${du} était-il occupé ?`),
              hint1: depart ? 'Dans la première expérience, à quel moment la surface occupée atteint-elle cette nouvelle surface de départ ?' : 'Pars de la fin et recule, étape par étape. Quelle part était occupée juste avant ?', hint2: depart ? `Au bout d'une ${u}, la surface de départ est multipliée par $${q}$. Continue jusqu'à $${p}$.`.replace('une jour', 'un jour') : `Au bout de $${N - 1}$ ${u}s, la surface occupée valait ${inv} de la surface totale.`,
              solution: depart ? `Dans la première expérience, la surface est multipliée par $${Array(e).fill(q).join(' \\times ')} = ${p}$ après $${e}$ ${u}s.\n\nPartir d'une surface ${nom[1]} fois plus grande fait donc gagner $${e}$ ${u}s : il en faut $${N} - ${e} = ${N - e}$.`
                : `En reculant d'une étape, on divise la surface par $${q}$.\n\n${Array.from({ length: e }, (_, i) => `• Au bout de $${N - i - 1}$ ${u}s : $\\dfrac{1}{${q ** (i + 1)}}$ de la surface.`).join('\n')}\n\nC'était donc au bout de $${N - e}$ ${u}s.`,
              fautes: [[N / p, `Tu as divisé la durée par $${p}$. Cela marcherait si la surface augmentait toujours d'autant. Ici, elle est multipliée à chaque étape.`], ...(e > 2 ? [[N - 1, `Reculer d'une étape divise la surface par $${q}$ seulement.`]] : [[N - 1, `Une étape ne fait que multiplier ou diviser la surface par $${q}$. Est-ce assez ?`]]), [N - p, `On ne retire pas $${p}$ étapes : cherche combien de fois il faut multiplier par $${q}$ pour obtenir $${p}$.`], [N + e, 'Il faut moins de temps, pas davantage : relis la question.']].filter(([x]) => x > 0).map(([x, m]) => ({ a: [...new Set([Math.round(x * 100) / 100, r6(x)])].map((y) => rep(y)), m }))
            });
          },
          () => { // motif soudé : combien de cadres, combien de barres
            const c = pick([3, 4, 6]), nomC = { 3: 'triangulaires', 4: 'carrés', 6: 'hexagonaux' }[c], pas = c - 1, s = 54, g = { c: C.bleu, w: 3.4 };
            let d = '';
            if (c === 4) d = [0, 1, 2].map((i) => L(i * s, 0, i * s + s, 0, g) + L(i * s, s, i * s + s, s, g)).join('') + [0, 1, 2, 3].map((i) => L(i * s, 0, i * s, s, g)).join('');
            else if (c === 3) { const P = (i) => [i * s / 2 * 1.2, i % 2 ? 0 : s]; d = [0, 1, 2, 3].map((i) => L(...P(i), ...P(i + 1), g)).join('') + [0, 1, 2].map((i) => L(...P(i), ...P(i + 2), g)).join(''); }
            else { const w = 62, h = 18, v = 36; d = [0, 1, 2].map((i) => ligne([[i * w, h], [i * w + w / 2, 0], [i * w + w, h]], g) + ligne([[i * w, h + v], [i * w + w / 2, 2 * h + v], [i * w + w, h + v]], g)).join('') + [0, 1, 2, 3].map((i) => L(i * w, h, i * w, h + v, g)).join(''); }
            const [B, bon] = cherche(() => { const x = rnd(40, 120); return [x, Math.floor((x - 1) / pas)]; }, ([x, y]) => Math.floor(x / pas) !== y || Math.floor(x / c) !== y && rnd(0, 2) === 0), n = rnd(12, 40), inverse = rnd(0, 2) > 0, u = (k) => 1 + pas * k;
            return exo({
              title: 'Des cadres soudés en ligne', skill: 'Modéliser un motif par une suite arithmétique', answer: String(inverse ? bon : u(n)),
              statement: `Un métallier soude des barres de même longueur pour former des cadres ${nomC} en ligne. Deux cadres voisins ont une barre en commun. Voici une ligne de $3$ cadres.${fig(`Trois cadres ${nomC} en ligne, chacun à ${c} côtés. Deux cadres voisins partagent une barre. Il y a ${u(3)} barres en tout.`, d)}` + (inverse ? `Il dispose de $${B}$ barres. Combien de cadres peut-il former, au maximum, sur une seule ligne ?` : `Combien de barres faut-il pour une ligne de $${n}$ cadres ?`),
              hint1: 'Combien de barres faut-il pour le premier cadre ? Et pour chaque cadre ajouté ensuite ?', hint2: `Le premier cadre demande $${c}$ barres. Chaque cadre ajouté en utilise une déjà posée.`,
              solution: `On note $u(n)$ le nombre de barres pour $n$ cadres. $u(1) = ${c}$, et chaque nouveau cadre demande $${pas}$ barres : $u(n + 1) = u(n) + ${pas}$. La suite est arithmétique, de raison $${pas}$.\n\n` + (inverse ? `Après le premier cadre, il reste $${B} - ${c} = ${B - c}$ barres. Or $${B - c} = ${pas} \\times ${bon - 1}${B - u(bon) ? ` + ${B - u(bon)}` : ''}$ : on ajoute $${bon - 1}$ cadres.\n\nIl peut former $${bon}$ cadres. On vérifie : $u(${bon}) = ${u(bon)}$ et $u(${bon + 1}) = ${u(bon + 1)}$, pour $${B}$ barres.`
                : `Du rang $1$ au rang $${n}$, on ajoute $${n - 1}$ fois $${pas}$ :\n\n$u(${n}) = ${c} + ${n - 1} \\times ${pas} = ${u(n)}$ barres.`),
              fautes: (inverse ? [[Math.floor(B / c), `Tu as compté $${c}$ barres pour chaque cadre. Or deux cadres voisins ont une barre en commun.`], [Math.floor(B / pas), `Tu as compté $${pas}$ barres pour chaque cadre. Est-ce vrai pour le premier ?`], [Math.floor((B - c) / pas), 'C\'est le nombre de cadres ajoutés. As-tu compté le premier ?']]
                : [[c * n, `Tu as compté $${c}$ barres pour chaque cadre. Or deux cadres voisins ont une barre en commun.`], [pas * n, `Tu as compté $${pas}$ barres pour chaque cadre. Est-ce vrai pour le premier ?`], [c + pas * n, `Le premier cadre est déjà compté : combien de cadres ajoute-t-on ensuite pour en avoir $${n}$ ?`]]).filter(([x], i, l) => x !== (inverse ? bon : u(n)) && l.findIndex((y) => y[0] === x) === i).map(([x, m]) => ({ a: String(x), m }))
            });
          },
          () => { // deux nuages et des affirmations
            const [q, b, m, a, r] = cherche(() => [...pick([[2, 1, 5], [2, 2, 4], [2, 3, 4], [3, 1, 4]]), rnd(3, 12), rnd(1, 4)], ([k, v0, n, u0, s]) => { const x = Array.from({ length: n }, (_, i) => i).findIndex((i) => v0 * k ** i > u0 + s * i); return x > 1 && x < n && Array.from({ length: n }, (_, i) => i).every((i) => v0 * k ** i !== u0 + s * i); });
            const U = suite(m, a, (x) => x + r), W = suite(m, b, (x) => x * q), k = U.findIndex((x, i) => W[i] > x), der = W[m - 1], haut = 2 * Math.ceil((Math.max(...W, ...U) + 1) / 2), sg = () => pick([1, -1]);
            const props = [0, 1, 2, 3, 4].map((g) => {
              const v = rnd(0, 1) > 0, s = sg();
              return [
                () => { const x = v ? r : r === 1 ? 2 : r + s; return { t: `D'un rang au suivant, $u$ augmente de $${x}$.`, p: `Les termes de $u$ sont ${U.map((y) => `$${y}$`).join(', ')} : on ajoute $${r}$ à chaque rang.` }; },
                () => ({ t: `D'un rang au suivant, $v$ augmente de $${v ? 100 * (q - 1) : s > 0 ? 100 * q : q === 2 ? 50 : 100}${PCT}$.`, p: `Chaque terme de $v$ est ${q === 2 ? 'le double' : 'le triple'} du précédent. C'est une hausse de $${100 * (q - 1)}${PCT}$.` }),
                () => ({ t: `Le premier rang où $v$ dépasse $u$ est le rang $${v ? k : k + s}$.`, p: `$v(${k - 1}) = ${W[k - 1]}$ et $u(${k - 1}) = ${U[k - 1]}$ ; $v(${k}) = ${W[k]}$ et $u(${k}) = ${U[k]}$. C'est donc au rang $${k}$.` }),
                () => ({ t: `Au rang $${m}$, on aura $v(${m}) = ${v ? der * q : s > 0 ? der * (q + 1) : 2 * der - W[m - 2]}$.`, p: `$v(${m}) = ${q} \\times v(${m - 1}) = ${q} \\times ${der} = ${der * q}$.` }),
                () => ({ t: `Au rang $10$, on aura $u(10) = ${v ? a + 10 * r : a + (10 + s) * r}$.`, p: `De $u(0)$ à $u(10)$, on ajoute $10$ fois $${r}$ : $u(10) = ${a} + 10 \\times ${r} = ${a + 10 * r}$.` })
              ].map((f) => ({ ...f(), v }))[g];
            });
            if (!props.some((x) => x.v)) return this.familles_1T3()[4][3]();
            if (props.every((x) => x.v)) return this.familles_1T3()[4][3]();
            return multi({
              titre: 'Juger des affirmations sur deux suites', competence: 'Exploiter les représentations graphiques de deux suites',
              sujet: `La suite $u$ (points ronds) est arithmétique. La suite $v$ (points carrés) est géométrique. Voici leurs premiers termes.${nuage([[U, 'ronds', 'u'], [W, 'carrés', 'v']], haut, 2, 230)}`, propositions: props,
              indice: 'Écris les termes de chaque suite dans un tableau, rang par rang, avant de juger.', indice2: `On lit $u(0) = ${U[0]}$ et $u(1) = ${U[1]}$, puis $v(0) = ${W[0]}$ et $v(1) = ${W[1]}$.`
            });
          }
        ]
      };
    }
  });
})();
