/**
 * 1T7 (1re technologique, Probabilités et variables aléatoires) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/1T7.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, cherche, prenom, nb, txt, rep, exo: exoBrut, qcm, multi, tableau, programme } = G.atelier;
  const { C, fig, rect, L, T } = G.atelierFigures;
  const { arbre } = G.atelierTableaux;

  /** Exercice dont chaque réponse fausse n'a qu'un message : le premier, et jamais celui de la bonne réponse */
  const exo = (d) => {
    const v = (x) => { const [a, b] = String(x).replace(',', '.').split('/').map(Number); return b ? a / b : a; }, vus = [v(d.answer), ...(d.acceptedAnswers || []).map(v)];
    const neuf = (x) => { const y = v(x), ok = !vus.some((w) => Math.abs(w - y) < 1e-9); if (ok) vus.push(y); return ok; };
    return exoBrut({ ...d, fautes: d.fautes.map(({ a, m }) => ({ m, a: [].concat(a).filter(neuf) })).filter((t) => t.a.length) });
  };
  const DEC = '\n\n*Écrire un nombre décimal, sans arrondir.*';
  const ar = (x, k = 6) => Math.round(x * 10 ** k) / 10 ** k;
  const maj = (s) => s[0].toUpperCase() + s.slice(1);
  /** Toutes les valeurs sont nettement différentes */
  const distincts = (l) => l.every((x, i) => l.every((y, j) => i === j || Math.abs(x - y) > 1e-9));
  /** Nombre écrit en LaTeX */
  const lu = (s) => Number(String(s).replace(/\\,/g, '').replace('{,}', '.'));
  const val = (s, re) => { const m = s.match(re); return m ? lu(m[1]) : NaN; };
  const N = '(-?[\\d{},\\\\]+)';
  const branches = (X, Y, p, u, v, c = {}) => arbre([
    { nom: X, p: txt(p), suites: [{ nom: Y, p: c.a ? undefined : txt(u) }, { nom: `!${Y}`, p: c.b ? undefined : txt(ar(1 - u)) }] },
    { nom: `!${X}`, p: txt(ar(1 - p)), suites: [{ nom: Y, p: c.c ? undefined : txt(v) }, { nom: `!${Y}`, p: c.d ? undefined : txt(ar(1 - v)) }] }
  ]);

  Object.assign(G, {
    fautes_1T7(q, o) {
      const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' '), dit = (q.statement.match(/aria-label="([^"]*)"/) || [])[1] || '';
      const pa = val(s, new RegExp(`P\\(A\\) = ${N}\\$`)), b = val(s, new RegExp(`P_A\\(B\\) = ${N}\\$`)), c = val(s, new RegExp(`P_\\{\\\\(?:overline|bar)\\{A\\}\\}\\(B\\) = ${N}\\$`)), ab = val(s, new RegExp(`P\\(A \\\\cap B\\) = ${N}\\$`)), pb = val(s, new RegExp(`P\\(B\\) = ${N}\\$`));
      /** Réponse écrite, ou choix d'un QCM : « $v$ », « $avant = v$ » */
      const E = (v, m, avant) => ({ a: [rep(ar(v, 4)), `$${nb(ar(v, 4))}$`, ...(avant ? [`$${avant} = ${nb(ar(v, 4))}$`] : [])], m });
      const rangs = s.split('\n').filter((l) => /^\|/.test(l) && !/-{3}/.test(l)).map((l) => l.split('|').slice(1, -1).map((x) => x.replace(/[$\s]/g, '')));
      /** Effectifs de l'arbre : [total, A, contraire, A et B, A et non B, contraire et B, contraire et non B] */
      const eff = () => (dit.match(/: (\?|\d+)/g) || []).map((x) => (x === ': ?' ? null : Number(x.slice(2)))), total = Number((dit.match(/Total : (\d+)/) || [])[1]);
      const reste = (m) => (q.options ? [{ a: /./, m }] : []);
      switch (q.title) {
        case 'Évènement associé à une variable aléatoire': {
          const x = rangs[0].slice(1).map(lu), p = rangs[1].slice(1).map(lu), [, sym, a] = s.match(/P\(X \\(leqslant|geqslant) (-?\d+)\)/), i = x.indexOf(Number(a)), le = sym === 'leqslant';
          const som = (f) => p.reduce((t, v, k) => (f(k) ? t + v : t), 0);
          return [
            E(som((k) => (le ? k < i : k > i)), `Le symbole contient « ou égal » : la valeur $${a}$ compte aussi. As-tu ajouté sa probabilité ?`),
            E(p[i], `C'est $P(X = ${a})$. L'événement demandé regroupe plusieurs valeurs de $X$ : additionne leurs probabilités.`),
            E(som((k) => (le ? k > i : k < i)), `Vérifie le sens du symbole : on cherche les valeurs de $X$ ${le ? 'plus petites que' : 'plus grandes que'} $${a}$, ou égales à $${a}$.`),
            E(som((k) => (le ? k >= i : k <= i)), `Vérifie le sens du symbole : on cherche les valeurs de $X$ ${le ? 'plus petites que' : 'plus grandes que'} $${a}$, ou égales à $${a}$.`)
          ];
        }
        case 'Probabilité d\'une intersection':
          return [
            E(b, 'C\'est $P_A(B)$, la probabilité de $B$ **parmi** les cas où $A$ est réalisé. Ici, on part de tous les cas : il faut suivre le chemin entier.', 'P(A \\cap B)'),
            E(pa + b, 'Tu as additionné les deux branches. Le long d\'un chemin, les probabilités se multiplient.', 'P(A \\cap B)'),
            E((1 - pa) * b, `Tu as utilisé $1 - ${nb(pa)}$ : c'est la probabilité de $\\overline{A}$. Le chemin demandé passe par $A$.`, 'P(A \\cap B)'),
            E(b / pa, 'Tu as divisé. Pour la probabilité d\'un chemin, on multiplie les probabilités de ses branches.', 'P(A \\cap B)'),
            E(pa, 'C\'est $P(A)$ : on ne sait pas encore si $B$ est réalisé. Continue le chemin jusqu\'à $B$.', 'P(A \\cap B)')
          ];
        case 'Probabilité conditionnelle':
          return [
            E(ab, 'C\'est $P(A \\cap B)$, une donnée de l\'énoncé : elle compare à **tous** les cas. Pour $P_A(B)$, on compare seulement aux cas où $A$ est réalisé.', 'P_A(B)'),
            E(pa * ab, 'Tu as multiplié les deux données. La probabilité de l\'intersection est déjà connue : c\'est le numérateur d\'un quotient.', 'P_A(B)'),
            E(pa / ab, 'Le quotient est renversé : une probabilité ne dépasse jamais $1$. Au dénominateur, on met la probabilité de l\'événement écrit en indice.', 'P_A(B)'),
            E(pa - ab, 'Tu as soustrait : tu obtiens $P(A \\cap \\overline{B})$. Pour une probabilité « sachant $A$ », on divise.', 'P_A(B)'),
            E(1 - ab / pa, 'C\'est $P_A(\\overline{B})$. Relis la question : quel événement cherche-t-on, sachant $A$ ?', 'P_A(B)'),
            E(pa + ab, 'Tu as additionné les deux données. Pour une probabilité « sachant $A$ », on divise.', 'P_A(B)')
          ];
        case 'Lire un programme qui simule des échantillons': {
          const [, n, M] = s.match(/frequence\((\d+)\)\s+for k in range\((\d+)\)/).map(Number), quoi = /taille/.test(s) ? 0 : /en tout/.test(s) ? 2 : 1;
          return [
            ...(quoi === 0 ? [] : [{ a: String(n), m: `$${n}$ est la valeur donnée à \`n\` : c'est le nombre d'épreuves dans **un** échantillon.` }]),
            ...(quoi === 1 ? [] : [{ a: String(M), m: `$${nb(M)}$ est le nombre d'appels de la fonction, donc le nombre d'échantillons.` }]),
            ...(quoi === 2 ? [{ a: String(M + n), m: 'Tu as additionné. Chaque échantillon contient plusieurs épreuves : quelle opération donne le total ?' }] : [{ a: String(M * n), m: 'C\'est le nombre total d\'épreuves simulées. Relis la question : que compte-t-on ?' }])
          ];
        }
        case 'Compléter un arbre d\'effectifs': {
          const [, A, B, x, x2, y, y2] = eff();
          const [parent, voisin] = A === null ? [total, B] : x === null ? [A, x2] : y === null ? [B, y2] : [0, 0];
          return parent ? [
            { a: String(voisin), m: 'C\'est l\'effectif de la case voisine. Les deux cases du bas se partagent la case placée au-dessus.' },
            { a: String(parent + voisin), m: 'Tu as additionné. La case du haut est déjà le total des deux cases du bas : l\'effectif cherché est plus petit.' },
            ...(parent === total ? [] : [{ a: String(total - voisin), m: `Tu es parti du total général. Les cases du bas se partagent seulement la case qui est juste au-dessus d'elles.` }])
          ] : [];
        }
        case 'Formule des probabilités totales': case 'Probabilités totales':
          return [
            E(b + c, 'Tu as additionné les deux probabilités conditionnelles. Elles ne portent pas sur le même groupe : multiplie d\'abord chacune par la probabilité de son groupe.', 'P(B)'),
            E(pa * b, 'C\'est un seul chemin, $P(A \\cap B)$. $B$ peut aussi se réaliser en passant par $\\overline{A}$.', 'P(B)'),
            E((1 - pa) * c, 'C\'est un seul chemin, $P(\\overline{A} \\cap B)$. $B$ peut aussi se réaliser en passant par $A$.', 'P(B)'),
            E(pa * c + (1 - pa) * b, 'Les branches du second niveau ne sont pas à leur place : $P_A(B)$ se trouve **après** $A$.', 'P(B)'),
            E((b + c) / 2, 'Tu as fait la moyenne des deux probabilités. Les deux groupes n\'ont pas la même taille : chacun doit compter selon sa probabilité.', 'P(B)'),
            E(pa * b + c, 'Le second chemin est incomplet : multiplie aussi par $P(\\overline{A})$.', 'P(B)'),
            E(b * c, 'Tu as multiplié deux branches qui ne sont pas sur le même chemin. Un chemin part toujours du début de l\'arbre.', 'P(B)')
          ];
        case 'Évènements indépendants': {
          if (/Quelle doit être la valeur/.test(s)) return [
            E(pb, 'C\'est $P(B)$. Pour l\'intersection, il faut aussi que $A$ soit réalisé.', 'P(A \\cap B)'), E(pa, 'C\'est $P(A)$. Pour l\'intersection, il faut aussi que $B$ soit réalisé.', 'P(A \\cap B)'),
            E(pa + pb, 'Tu as additionné. $P(A \\cap B)$ se calcule le long d\'un chemin de l\'arbre : les probabilités s\'y multiplient.', 'P(A \\cap B)'),
            E(pb / pa, 'Tu as divisé. Ce quotient n\'est pas la probabilité d\'un chemin : que fait-on des deux branches ?', 'P(A \\cap B)'),
            E(Math.abs(pa - pb), 'Tu as soustrait les deux données. Imagine l\'arbre : quel chemin mène à $A$, puis à $B$ ?', 'P(A \\cap B)'),
            { a: '0', m: 'Tu penses à des évènements **incompatibles**. Indépendants veut dire que l\'un ne change pas la probabilité de l\'autre.' },
            ...reste('Si $A$ et $B$ sont indépendants, $P_A(B)$ est égal à $P(B)$. Suis alors le chemin qui passe par $A$, puis par $B$.')
          ];
          if (/Quelle est la valeur de \$P\(B\)\$/.test(s)) return [
            E(pa * ab, 'Tu as multiplié les deux données. L\'intersection est déjà un produit : quelle opération permet de revenir en arrière ?', 'P(B)'),
            E(ab, 'C\'est $P(A \\cap B)$, une donnée de l\'énoncé. On demande la probabilité de $B$ seul.', 'P(B)'), E(pa, 'C\'est $P(A)$, une donnée de l\'énoncé. On demande la probabilité de $B$.', 'P(B)'),
            E(pa - ab, 'Tu as soustrait : tu obtiens $P(A \\cap \\overline{B})$. Utilise plutôt $P_A(B)$.', 'P(B)'),
            E(pa / ab, 'Le quotient est renversé : une probabilité ne dépasse jamais $1$.', 'P(B)'),
            E(1 - ab / pa, 'C\'est la probabilité de $\\overline{B}$. Relis la question.', 'P(B)')
          ];
          const X = !Number.isNaN(b), Y = !Number.isNaN(pb);
          return [
            { a: /neq 0/, m: '$P(A \\cap B) \\neq 0$ montrerait seulement que les deux évènements peuvent se produire ensemble. Cela ne dit rien de leur indépendance.' },
            { a: /P\(A\) \\neq P\(B\)/, m: 'Deux évènements indépendants peuvent avoir des probabilités différentes. On compare plutôt $P_A(B)$ et $P(B)$.' },
            { a: /ne peut pas conclure/, m: 'Fais la liste des données, puis cherche $P_A(B)$ et $P(B)$ : chacun est-il donné, ou peut-on le calculer avec un arbre ?' },
            { a: /./, m: X && Y ? `Compare les deux nombres de l'énoncé : $P_A(B) = ${nb(b)}$ et $P(B) = ${nb(pb)}$.`
              : X && !Number.isNaN(c) ? 'Compare $P_A(B)$ et $P_{\\overline{A}}(B)$ : la probabilité de $B$ change-t-elle selon que $A$ est réalisé ou non ?'
                : Y && !Number.isNaN(ab) ? `Calcule le quotient $\\dfrac{${nb(ab)}}{${nb(pa)}}$, puis compare-le à $P(B) = ${nb(pb)}$. As-tu bien fait cette division ?`
                  : 'Il faut deux nombres à comparer, $P_A(B)$ et $P(B)$. Sais-tu trouver chacun d\'eux avec les données de l\'énoncé ?' }
          ];
        }
        case 'Espérance d\'un gain': {
          const x = rangs[0].slice(1).map(lu), p = rangs[1].slice(1).map(lu), m = -x[3], r = 1 - p[0] - p[1] - p[2], S = x[0] * p[0] + x[1] * p[1] + x[2] * p[2];
          return [
            E(S, `Il manque la dernière colonne : la valeur $${x[3]}$ compte aussi, avec la probabilité $p$.`, 'E(X)'),
            E(S + m * r, `Vérifie le signe du dernier produit : quand on perd, la valeur de $X$ est $${x[3]}$.`, 'E(X)'),
            E(S - m * r + m, 'C\'est l\'espérance du **lot**. Les valeurs du tableau tiennent déjà compte de la participation : utilise-les telles quelles.', 'E(X)'),
            E(S - m * r - m, 'Tu as retiré la participation une deuxième fois : les valeurs du tableau en tiennent déjà compte.', 'E(X)'),
            E((x[0] + x[1] + x[2] + x[3]) / 4, 'Tu as fait la moyenne simple des quatre valeurs. Elles n\'ont pas la même probabilité : multiplie chacune par la sienne.', 'E(X)'),
            E(x[0] + x[1] + x[2] + x[3], 'Tu as additionné les valeurs sans leurs probabilités. Multiplie chaque valeur par sa probabilité, puis additionne.', 'E(X)'),
            E(r, 'C\'est la probabilité $p$ manquante. Il reste à calculer l\'espérance.', 'E(X)')
          ];
        }
        case 'Probabilité conditionnelle sur un arbre d\'effectifs': {
          const [, A, B, x, , y] = eff();
          return [
            { a: o.fraction(x, A), m: 'Tu as pris comme total un groupe du **milieu** de l\'arbre. Ici, on choisit parmi une catégorie du bas : elle est répartie dans deux cases.' },
            { a: o.fraction(x, total), m: 'Tu as divisé par le total général. On ne choisit que dans une seule catégorie : quel est son effectif ?' },
            { a: o.fraction(y, x + y), m: 'Le dénominateur convient, mais relis la fin de la question : quelle case faut-il compter ?' },
            { a: o.fraction(x + y, total), m: 'C\'est la part de la catégorie dans l\'ensemble. Ici, on choisit **dans** cette catégorie : elle devient le dénominateur.' },
            { a: o.fraction(x, y), m: 'Tu as comparé deux cases entre elles. Le dénominateur est le total de la catégorie, les deux cases réunies.' },
            { a: o.fraction(A, total), m: 'Cette part ne tient pas compte de l\'information donnée. On choisit seulement dans une catégorie du bas de l\'arbre.' },
            { a: o.fraction(y, B), m: 'Tu as pris comme total un groupe du **milieu** de l\'arbre. Ici, on choisit parmi une catégorie du bas : elle est répartie dans deux cases.' }
          ];
        }
        case 'Trouver l\'erreur : gain moyen à un jeu': case 'Corriger l\'erreur : gain moyen à un jeu': {
          if (/Trouver/.test(q.title)) return [{ a: ['1', '2', '3', '4', '5'].filter((k) => k !== String(q.answer)), m: 'Refais ce calcul toi-même, avec le bénéfice réel dans chaque cas, et compare ligne par ligne. On cherche la **première** ligne fausse.' }];
          const [, m, g] = s.match(/coûte \$(\d+)\$ €\. On gagne un lot de \$(\d+)\$/).map(Number), n = Number(s.match(/probabilité \$\\dfrac\{1\}\{(\d+)\}/)[1]);
          return [
            { a: rep(g / n), m: 'C\'est la somme reçue en moyenne. Le **bénéfice** tient aussi compte du prix de la partie.' },
            { a: rep(g - m), m: 'C\'est le bénéfice d\'une partie gagnée. L\'espérance tient compte aussi des parties perdues.' },
            { a: rep(ar((g - m) / n)), m: 'Il manque les parties perdues : le joueur y perd le prix de la partie.' },
            { a: rep(ar((g - m + m * (n - 1)) / n)), m: 'Vérifie le signe du second produit : dans une partie perdue, le bénéfice est négatif.' },
            { a: rep(ar((g - m * (n - 1)) / n)), m: 'Le prix de la partie est payé aussi quand on gagne : quel est alors le bénéfice ?' }
          ];
        }
        case 'Calculer l\'intervalle $[p - 2s ; p + 2s]$': case 'Fluctuation d\'échantillonnage': {
          const p = val(s, new RegExp(`paramètre \\$p = ${N}\\$`)), e = val(s, new RegExp(`\\$s = ${N}\\$`)), F = /Fluct/.test(q.title);
          const I = (k, m) => { const [u, v] = [ar(p - k, 5), ar(p + k, 5)]; return { a: F ? [`(${txt(u)};${txt(v)})`, `$(${nb(u)} ; ${nb(v)})$`] : [`[${txt(u)};${txt(v)}]`], m }; };
          return [
            I(e, `Tu as utilisé $s$. L'intervalle demandé va de $p - 2s$ à $p + 2s$ : calcule d'abord $2s$.`),
            I(3 * e, 'Tu as utilisé $3s$. Relis l\'intervalle demandé : combien de fois $s$ de chaque côté de $p$ ?'),
            I(e / 2, 'Tu as divisé $s$ par $2$. On retire et on ajoute **deux fois** $s$.'),
            I(2 * e * e, 'Tu as calculé $2s^2$. On cherche $2s$, le double de $s$.')
          ];
        }
        case 'Nombre d\'échantillons attendus dans $[p - 2s ; p + 2s]$': {
          const n = val(s, new RegExp(`simule \\$N = ${N}\\$`));
          return [
            { a: rep(ar(0.05 * n)), m: 'C\'est le nombre d\'échantillons attendus **hors** de l\'intervalle.' },
            ...(n === 100 ? [] : [{ a: '95', m: '$95$ est un pourcentage. Applique-le au nombre d\'échantillons simulés.' }]),
            { a: String(n), m: 'Presque toutes les fréquences y sont, mais pas toutes : quel pourcentage le cours donne-t-il pour $2s$ ?' },
            { a: rep(ar(0.68 * n)), m: 'Tu as utilisé $68\\,\\%$ : c\'est la part des fréquences à moins de $s$ de $p$, et non de $2s$.' }
          ];
        }
        case 'Probabilité conditionnelle « inversée »': case 'Origine d\'une pièce défectueuse': {
          const [u, v, w] = /inversée/.test(q.title) ? [pa, b, c] : [0.3, 0.05, 0.02], t = u * v + (1 - u) * w, P = 'P_B(A)';
          return [
            E(v, 'C\'est la donnée « sachant $A$ ». Ici, le groupe de référence a changé : on part des cas où le second événement est réalisé.', P),
            E(u * v, 'C\'est la probabilité que les deux événements se réalisent. Il reste à la comparer au nouveau groupe de référence.', P),
            { a: /\{14\}\{29\}/, m: 'C\'est la probabilité que la pièce vienne de $B$. Relis la question.' },
            E(t, 'C\'est la probabilité du groupe de référence : elle va au dénominateur. Quel chemin faut-il mettre au numérateur ?', P),
            E(1 - u * v / t, 'C\'est la probabilité de l\'événement contraire $\\overline{A}$, sachant $B$. Vérifie le chemin mis au numérateur.', P),
            E(u, 'C\'est $P(A)$, avant toute information. Savoir que $B$ est réalisé change cette probabilité.', P),
            E(u * v / ((1 - u) * w), 'Tu as divisé un chemin par l\'autre. Le dénominateur réunit **tous** les chemins qui mènent à $B$.', P)
          ];
        }
        case 'Répétition d\'épreuves de Bernoulli': case 'Exactement deux succès sur trois': {
          const g = /Exact/.test(q.title), p = g ? 0.7 : val(s, new RegExp(`probabilité \\$${N}\\$`)), k = g ? 2 : Number(s.match(/égal à \$(\d)\$/)[1]), r = 1 - p;
          return [
            E(p ** k * r ** (3 - k), 'C\'est la probabilité d\'**un seul** chemin. Les succès peuvent arriver à des places différentes : combien de chemins conviennent ?'),
            E(p ** k, k === 1 ? 'C\'est la probabilité d\'un succès en une seule épreuve. Ici, il y a trois épreuves : que se passe-t-il pour les autres ?' : 'Tu as oublié l\'épreuve ratée : un chemin compte trois branches.'),
            E(3 * p ** k, 'Le chemin est incomplet : les échecs ont aussi une probabilité, à multiplier avec les autres.'),
            E(3 * p ** (3 - k) * r ** k, 'Vérifie les exposants : combien de succès et combien d\'échecs le chemin contient-il ?'),
            E(p ** (3 - k) * r ** k, 'Vérifie les exposants : combien de succès et combien d\'échecs le chemin contient-il ? Compte aussi les chemins.'),
            E(p ** 3, 'C\'est la probabilité de trois succès. On en veut un autre nombre : il y a donc aussi des échecs.'),
            E(p * r, 'Un chemin compte trois branches, une par épreuve. Tu n\'en as pris que deux.')
          ];
        }
        case 'Compter les fréquences dans $[p - 2s ; p + 2s]$': {
          const p = val(s, new RegExp(`paramètre \\$p = ${N}\\$`)), e = val(s, new RegExp(`\\$s = ${N}\\$`));
          if (rangs.length > 1) {
            const f = rangs[0].slice(1).map(lu), n = rangs[1].slice(1).map(lu), M = n.reduce((t, x) => t + x, 0), dans = (k) => n.reduce((t, x, i) => (Math.abs(f[i] - p) <= k * e + 1e-9 ? t + x : t), 0);
            return [
              { a: rep(ar(100 * (M - dans(2)) / M)), m: 'C\'est le pourcentage d\'échantillons situés **hors** de l\'intervalle.' },
              ...(M === 100 ? [] : [{ a: String(dans(2)), m: `C'est un nombre d'échantillons. Il y en a $${M}$ en tout : transforme-le en pourcentage.` }]),
              { a: rep(ar(100 * dans(1) / M)), m: 'C\'est le pourcentage obtenu avec $[p - s ; p + s]$. L\'intervalle demandé est plus large : calcule $2s$.' },
              { a: '95', m: 'C\'est la valeur approchée du cours. Ici, on demande le pourcentage exact dans **cette** simulation : compte dans le tableau.' }
            ];
          }
          const F = s.match(/F = \[([^\]]*)\]/)[1].split(',').map(Number), k = (t) => F.filter((x) => Math.abs(x - p) <= t * e + 1e-9).length, prop = /len\(F\)\)/.test(s), R = (x) => rep(prop ? x / F.length : x);
          return [
            { a: rep(prop ? k(2) : k(2) / F.length), m: prop ? 'C\'est la valeur de `c`. Le programme affiche `c / len(F)` : que vaut `len(F)` ?' : 'C\'est une proportion. Le programme affiche `c`, un nombre de fréquences.' },
            { a: R(F.length - k(2)), m: 'Tu as compté les fréquences situées **hors** de l\'intervalle. Le compteur augmente quand la condition est vraie.' },
            { a: R(k(1)), m: 'Tu as compté avec $[p - s ; p + s]$. Relis la condition : on s\'éloigne de $p$ de $2s$ au plus.' },
            { a: R(F.length), m: 'Toutes les fréquences ne sont pas dans l\'intervalle : calcule les deux bornes et contrôle chaque valeur.' }
          ];
        }
        case 'Jeu équitable': case 'Mise équitable': {
          const g = [...s.matchAll(/\$(\d+)\$ € avec (?:la )?probabilité \$([\d{},]+)\$/g)].map((m) => [lu(m[1]), lu(m[2])]), k = /Mise/.test(q.title), tot = g.reduce((t, x) => t + x[0], 0), esp = g.reduce((t, x) => t + x[0] * x[1], 0);
          if (/gros lot de/.test(s)) { // le gros lot ou sa probabilité
            const prix = val(s, new RegExp(`participation coûte \\$${N}\\$`)), G1 = val(s, /gros lot de \$(\d+)\$/), p1 = val(s, new RegExp(`avec une probabilité de \\$${N}\\$`)), k1 = Number.isNaN(G1) ? p1 : G1, v = Number.isNaN(G1) ? 'g' : 'p';
            return [
              E(prix / k1, 'Tu as oublié les deux petits lots : eux aussi rapportent quelque chose en moyenne au joueur.', v),
              E(prix - esp, 'C\'est ce que le gros lot doit rapporter **en moyenne**, en euros. Écris ce nombre comme le produit « lot × probabilité ».', v),
              E((prix + esp) / k1, 'Vérifie le signe : ce que rapportent les petits lots se retire du prix de la participation.', v),
              ...(v === 'g' ? [E(prix, 'C\'est le prix de la participation. Le gros lot est rare : il doit valoir bien plus.', v)] : [E(1 - g.reduce((t, x) => t + x[1], 0), 'C\'est la probabilité de ne gagner aucun des deux petits lots. Elle réunit le gros lot **et** les parties perdues.', v)]),
              ...reste('Remplace la lettre par cette valeur, puis calcule ce que le joueur reçoit en moyenne : est-ce le prix de la participation ?')
            ];
          }
          const F = (v, m) => ({ a: [rep(ar(v, 4)), `$m = ${nb(ar(v, 4))}$`, `$${nb(ar(v, 4))}$ €`], m });
          return [
            F(tot, 'Tu as additionné les lots sans tenir compte de leurs probabilités. Multiplie chaque lot par la sienne.'),
            F(tot / (g.length + (k ? 0 : 1)), 'Tu as fait une moyenne simple des lots. Certains sont bien plus rares que d\'autres : utilise les probabilités.'),
            ...g.map((x) => F(x[0] * x[1], 'C\'est ce que rapporte en moyenne **un seul** lot. Additionne les produits « lot × probabilité » pour tous les lots.')),
            ...(g.length > 2 ? [F(esp - g[2][0] * g[2][1], 'Il manque un lot dans ta somme. Même un petit lot compte, surtout s\'il est fréquent.')] : []),
            F(esp / g.reduce((t, x) => t + x[1], 0), 'C\'est ce que rapporte en moyenne une partie **gagnée**. Le joueur paie aussi les parties perdues : elles comptent dans la moyenne.'),
            F(0, 'Sans mise, le joueur ne peut que gagner : le jeu lui serait favorable. Équitable veut dire que l\'espérance du **gain algébrique** est nulle.'),
            F(1 - g.reduce((t, x) => t + x[1], 0), 'C\'est la probabilité de ne rien gagner. On cherche une somme en euros : l\'espérance du lot.'),
            ...reste('Calcule ce que le joueur reçoit en moyenne : chaque lot multiplié par sa probabilité. Compare ensuite avec cette mise.')
          ];
        }
        case 'Retrouver une probabilité conditionnelle': {
          const P = 'P_{\\overline{A}}(B)';
          return [
            E(pb - pa * b, 'C\'est $P(\\overline{A} \\cap B)$, la probabilité du chemin entier. Il reste à diviser par la probabilité de sa première branche.', P),
            E((pb - pa * b) / pa, 'Tu as divisé par $P(A)$. Le chemin qui reste commence par $\\overline{A}$.', P),
            E(pb, 'C\'est $P(B)$, une donnée. On cherche la probabilité de $B$ dans un seul des deux groupes.', P),
            E(1 - b, 'C\'est $P_A(\\overline{B})$. Changer $B$ en son contraire n\'est pas changer $A$ en son contraire.', P),
            E(1 - pb, 'C\'est $P(\\overline{B})$. On cherche la probabilité de $B$, sachant $\\overline{A}$.', P),
            E(Math.abs(pb - b), 'Tu as soustrait $P_A(B)$ et $P(B)$. On soustrait des chemins entiers : calcule d\'abord $P(A \\cap B)$.', P),
            E(pa * b, 'C\'est $P(A \\cap B)$, le chemin déjà connu. Retire-le de $P(B)$ pour trouver l\'autre chemin.', P),
            E(pb / (1 - pa), 'Tu as gardé $P(B)$ en entier au numérateur. Une partie vient du groupe $A$ : retire-la d\'abord.', P)
          ];
        }
        case 'Taille d\'échantillon et dispersion': {
          const g = /n = 100/.test(s), n = g ? 100 : val(s, /de taille \$(\d+)\$/), k = g ? 2 : val(s, /par \$(\d)\$ \?/), F = (v, m) => ({ a: [rep(v), `$${v}$`, `$${nb(v)}$`], m });
          return [
            F(n * k, `Tu as multiplié la taille par $${k}$. La dispersion dépend de $\\sqrt{n}$, pas de $n$ : quelle taille multiplie $\\sqrt{n}$ par $${k}$ ?`),
            F(n / k, 'Un échantillon plus petit fluctue davantage. Pour réduire la dispersion, il faut augmenter la taille.'),
            F(n / k / k, 'Un échantillon plus petit fluctue davantage. Pour réduire la dispersion, il faut augmenter la taille.'),
            ...(n === k * k ? [] : [F(n * n, 'Tu as pris le carré de la taille. C\'est le nombre par lequel on divise la dispersion qu\'il faut élever au carré.')]),
            F(k * k, 'C\'est le nombre par lequel il faut multiplier la taille. Il reste à l\'appliquer à la taille de départ.'),
            F(n + k * k, 'Le carré doit **multiplier** la taille de départ, et non s\'y ajouter.'),
            F(n * k ** 3, 'L\'exposant est trop grand : pour annuler une racine carrée, un carré suffit.'),
            ...(k === 2 ? [] : [F(2 * n * k, 'Le carré d\'un nombre n\'est pas son double. Multiplie ce nombre par lui-même.')])
          ];
        }
        case 'Au moins un succès': {
          const p = val(s, new RegExp(`probabilité \\$${N}\\$`)), r = 1 - p;
          return [
            E(r ** 4, 'C\'est la probabilité de n\'avoir **aucun** succès. On cherche l\'événement contraire.'),
            E(p ** 4, 'C\'est la probabilité d\'avoir quatre succès. « Au moins un » contient bien d\'autres cas.'),
            E(1 - p ** 4, 'C\'est le contraire de « quatre succès ». Quel est le contraire de « au moins un succès » ?'),
            E(4 * p * r ** 3, 'C\'est la probabilité d\'**exactement** un succès. « Au moins un » comprend aussi deux, trois ou quatre succès.'),
            E(4 * p, 'Tu as multiplié par le nombre d\'épreuves : le résultat pourrait dépasser $1$. Pense à l\'événement contraire.'),
            E(p, 'C\'est la probabilité d\'un succès en une seule épreuve. Ici, il y en a quatre.'),
            E(1 - r ** 3, 'C\'est le résultat pour trois épreuves. Relis l\'énoncé : combien y en a-t-il ?'),
            ...reste('Le contraire de « au moins un succès » est « aucun succès ». Calcule d\'abord la probabilité de ce seul chemin.')
          ];
        }
        case 'Au moins deux succès sur trois': {
          const p = val(s, new RegExp(`probabilité \\$${N}\\$`)), r = 1 - p, P = 'P(X \\geqslant 2)', t = 3 * p * p * r + p ** 3;
          return [
            E(3 * p * p * r, 'C\'est la probabilité d\'**exactement** deux succès. « Deux ou plus » comprend aussi un autre cas.', P),
            E(p ** 3, 'C\'est la probabilité de trois succès. Il manque les chemins qui en comptent deux.', P),
            E(p * p * r + p ** 3, 'Tu n\'as compté qu\'un seul chemin à deux succès. L\'échec peut arriver à la première, à la deuxième ou à la troisième épreuve.', P),
            E(1 - t, 'C\'est la probabilité d\'avoir **moins** de deux succès : l\'événement contraire.', P),
            E(1 - r ** 3, 'C\'est la probabilité d\'**au moins un** succès. Relis la valeur demandée.', P)
          ];
        }
        case 'Espérance':
          return [
            { a: '$2$', m: 'C\'est la moyenne simple des deux valeurs. Elles n\'ont pas la même probabilité : multiplie chacune par la sienne.' },
            { a: '$0{,}25$', m: 'C\'est la probabilité d\'obtenir $4$. L\'espérance utilise aussi la valeur obtenue.' },
            { a: '$4$', m: 'C\'est la plus grande valeur de $X$. L\'espérance est une moyenne : elle tient compte de la valeur $0$, bien plus fréquente.' }
          ];
        case 'Probabilité conditionnelle dans un tableau':
          return [
            { a: '$0{,}1$', m: 'Tu as divisé par l\'effectif du lycée. L\'élève est choisi **parmi les internes** : quel est leur effectif ?' },
            { a: '$0{,}4$', m: 'C\'est la part des internes dans le lycée. On demande la part des sportifs parmi les internes.' },
            { a: '$0{,}5$', m: 'Compare le nombre d\'internes sportifs au nombre d\'internes, et rien d\'autre.' }
          ];
        default: return [];
      }
    },

    familles_1T7() {
      return {
        1: [
          () => { // une phrase chiffrée : quelle probabilité ?
            const f = pick([
              { on: 'un abonné d\'une salle de sport', X: 'M', x: 'il vient le matin', Y: 'N', y: 'il nage', et: ['des abonnés viennent le matin et nagent', 10, 20], yx: ['des abonnés du matin nagent', 30, 45], xy: ['des nageurs viennent le matin', 50, 65], s: ['des abonnés nagent', 22, 28] },
              { on: 'un colis d\'un transporteur', X: 'E', x: 'il est express', Y: 'R', y: 'il arrive en retard', et: ['des colis sont express et arrivent en retard', 1, 3], yx: ['des colis express arrivent en retard', 4, 8], xy: ['des colis en retard sont des colis express', 10, 25], s: ['des colis arrivent en retard', 9, 14] },
              { on: 'un client d\'une assurance auto', X: 'J', x: 'il a moins de 25 ans', Y: 'S', y: 'il a eu un accident dans l\'année', et: ['des clients ont moins de 25 ans et ont eu un accident', 1, 2], yx: ['des clients de moins de 25 ans ont eu un accident', 9, 14], xy: ['des clients qui ont eu un accident ont moins de 25 ans', 18, 28], s: ['des clients ont eu un accident', 4, 7] },
              { on: 'une pièce produite par une usine', X: 'N', x: 'elle est fabriquée la nuit', Y: 'R', y: 'elle est rejetée au contrôle', et: ['des pièces sont fabriquées la nuit et rejetées', 1, 2], yx: ['des pièces fabriquées la nuit sont rejetées', 5, 9], xy: ['des pièces rejetées ont été fabriquées la nuit', 35, 60], s: ['des pièces sont rejetées', 3, 4] },
              { on: 'un client d\'une boutique', X: 'L', x: 'il commande en ligne', Y: 'R', y: 'il rend un article', et: ['des clients commandent en ligne et rendent un article', 5, 9], yx: ['des clients qui commandent en ligne rendent un article', 15, 25], xy: ['des clients qui rendent un article ont commandé en ligne', 55, 80], s: ['des clients rendent un article', 10, 13] }
            ]), { X, Y } = f, k = pick(['et', 'yx', 'yx', 'xy', 'xy', 's']), [phrase, u, v] = f[k], t = rnd(u, v);
            const P = { et: `$P(${X} \\cap ${Y})$`, yx: `$P_{${X}}(${Y})$`, xy: `$P_{${Y}}(${X})$`, s: `$P(${Y})$` };
            const M = {
              et: 'L\'intersection demande que les deux événements se réalisent, en comptant parmi **tous**. Dans la phrase, de quel groupe donne-t-on le pourcentage ?',
              yx: `Cette écriture se lit « sachant $${X}$ » : on compte seulement parmi les cas où $${X}$ est réalisé. Est-ce le groupe qui suit « $\\%$ » dans la phrase ?`,
              xy: `Cette écriture se lit « sachant $${Y}$ » : on compte seulement parmi les cas où $${Y}$ est réalisé. Est-ce le groupe qui suit « $\\%$ » dans la phrase ?`,
              s: `Cette écriture ne parle que de $${Y}$, sans rien dire de $${X}$. Relis la phrase : quel groupe étudie-t-on, et que compte-t-on ?`
            };
            const groupe = { et: 'tous les cas', s: 'tous les cas', yx: `les cas où $${X}$ est réalisé`, xy: `les cas où $${Y}$ est réalisé` }[k];
            return qcm({
              title: 'Traduire une phrase par une probabilité', skill: 'Distinguer une intersection et deux probabilités conditionnelles',
              statement: `On choisit au hasard ${f.on}. On note $${X}$ : « ${f.x} » et $${Y}$ : « ${f.y} ».\n\nUn rapport affirme : « $${t}\\,\\%$ ${phrase} ».\n\nQuelle probabilité vaut $${nb(t / 100)}$ d'après cette phrase ?`,
              bon: P[k], faux: melange(Object.keys(P).filter((j) => j !== k)).map((j) => [P[j], M[j]]),
              hint1: 'Le groupe placé juste après « $\\%$ » est-il l\'ensemble de départ, ou seulement une partie ?', hint2: `Ici, on prend un pourcentage parmi ${groupe}.`,
              solution: `Le pourcentage est pris parmi ${groupe}.\n\n${{ et: `On compte ceux qui réalisent $${X}$ **et** $${Y}$ : c'est une intersection.`, s: `On compte tous ceux qui réalisent $${Y}$, sans condition.`, yx: `Dans ce groupe, on compte ceux qui réalisent $${Y}$ : c'est une probabilité sachant $${X}$.`, xy: `Dans ce groupe, on compte ceux qui réalisent $${X}$ : c'est une probabilité sachant $${Y}$.` }[k]}\n\nLa phrase donne ${P[k]}.`
            });
          },
          () => { // une branche de l'arbre, en français
            const f = pick([
              { on: 'Un atelier utilise deux machines, une ancienne et une récente. On prélève une pièce au hasard.', X: 'N', x: 'elle vient de la machine récente', Y: 'F', y: 'elle a un défaut', gx: 'une pièce de la machine récente', gn: 'une pièce de l\'ancienne machine', o: 'qu\'elle ait un défaut', n: 'qu\'elle n\'ait pas de défaut', p: [60, 80], u: [2, 5], v: [6, 12] },
              { on: 'Un hôtel prend ses réservations sur Internet ou par téléphone. On en choisit une au hasard.', X: 'W', x: 'elle est faite sur Internet', Y: 'N', y: 'elle est annulée', gx: 'une réservation faite sur Internet', gn: 'une réservation faite par téléphone', o: 'qu\'elle soit annulée', n: 'qu\'elle ne soit pas annulée', p: [65, 85], u: [15, 25], v: [4, 9] },
              { on: 'Un magasin étudie ses clients. On en choisit un au hasard.', X: 'F', x: 'il a la carte de fidélité', Y: 'R', y: 'il revient dans le mois', gx: 'un client qui a la carte', gn: 'un client qui n\'a pas la carte', o: 'qu\'il revienne dans le mois', n: 'qu\'il ne revienne pas dans le mois', p: [30, 45], u: [60, 80], v: [15, 35] },
              { on: 'Un site étudie ses vidéos. On en choisit une au hasard.', X: 'K', x: 'elle dure moins d\'une minute', Y: 'V', y: 'elle est regardée jusqu\'au bout', gx: 'une vidéo de moins d\'une minute', gn: 'une vidéo d\'une minute ou plus', o: 'qu\'elle soit regardée jusqu\'au bout', n: 'qu\'elle ne soit pas regardée jusqu\'au bout', p: [55, 75], u: [58, 72], v: [12, 28] }
            ]), [p, u, v] = [f.p, f.u, f.v].map(([m, n]) => rnd(m, n) / 100), dansX = Math.random() < 0.5, oui = Math.random() < 0.5, q = dansX ? u : v, bon = oui ? q : ar(1 - q), cachee = Math.random() < 0.65;
            const c = cachee ? { [dansX ? (oui ? 'a' : 'b') : (oui ? 'c' : 'd')]: 1 } : { [dansX ? (oui ? 'b' : 'a') : (oui ? 'd' : 'c')]: 1 }, r = dansX ? p : ar(1 - p), autre = dansX ? v : u, nx = dansX ? f.X : `\\overline{${f.X}}`, ny = oui ? f.Y : `\\overline{${f.Y}}`;
            return exo({
              title: 'Lire un arbre en situation', skill: 'Lire et compléter une branche d\'un arbre pondéré', answer: rep(bon),
              statement: `${f.on} On note $${f.X}$ : « ${f.x} » et $${f.Y}$ : « ${f.y} ». Une branche n'est pas complétée.${branches(f.X, f.Y, p, u, v, c)}On choisit ${dansX ? f.gx : f.gn}. Quelle est la probabilité ${oui ? f.o : f.n} ?`,
              hint1: 'On connaît déjà le groupe choisi : place-toi au bon endroit de l\'arbre, au premier niveau.', hint2: `Regarde les deux branches qui partent de $${nx}$ : que vaut leur somme ?`,
              solution: `Le groupe est connu : on se place en $${nx}$. On lit la branche qui mène à $${ny}$.\n\n${cachee ? `Elle n'est pas complétée, mais les deux branches issues de $${nx}$ ont pour somme $1$ : $1 - ${nb(ar(1 - bon))} = ${nb(bon)}$.` : `Elle porte $${nb(bon)}$.`}\n\nLa probabilité cherchée est $P_{${nx}}(${ny}) = ${nb(bon)}$.`,
              fautes: [
                { a: rep(ar(1 - bon)), m: 'C\'est la probabilité de l\'événement contraire, sur l\'autre branche. Relis bien la question.' },
                { a: [rep(autre), rep(ar(1 - autre))], m: 'Cette valeur se lit dans l\'autre groupe. Vérifie d\'où vient ce que l\'on a choisi.' },
                { a: rep(ar(r * bon)), m: 'Tu as calculé la probabilité du chemin entier. Ici, le groupe est déjà connu : il n\'y a plus de hasard au premier niveau.' },
                { a: [rep(r), rep(ar(1 - r))], m: 'Cette probabilité est celle d\'une branche du premier niveau. On cherche ce qui se passe **ensuite**.' }
              ]
            });
          },
          () => { // diagramme en bâtons
            const f = pick([
              { on: 'Un robot de tri tombe parfois en panne. On note $X$ le nombre de pannes en une semaine.', q: (t) => `qu'il y ait ${t} dans la semaine`, n: 'panne', x0: 0, fe: 1 },
              { on: 'On choisit au hasard un ticket de caisse dans un petit commerce. On note $X$ le nombre d\'articles achetés.', q: (t) => `que le ticket compte ${t}`, n: 'article', x0: 1 },
              { on: 'Une équipe de football joue un match. On note $X$ le nombre de buts qu\'elle marque.', q: (t) => `qu'elle marque ${t}`, n: 'but', x0: 0 },
              { on: 'Un pâtissier prend des commandes de pièces montées. On note $X$ le nombre de commandes reçues en une journée.', q: (t) => `qu'il reçoive ${t}`, n: 'commande', x0: 0, fe: 1 }
            ]), nom = (k) => `${k === 1 ? (f.fe ? 'une' : 'un') : ['', '', 'deux', 'trois', 'quatre'][k]} ${f.n}${k > 1 ? 's' : ''}`;
            const S = ['au moins', 'plus de', 'au plus', 'moins de'], [p, sens, k] = cherche(() => {
              const w = [rnd(2, 8), rnd(3, 8), rnd(2, 6), rnd(1, 4)]; w.push(20 - w[0] - w[1] - w[2] - w[3]);
              return [w.map((x) => x / 20), rnd(0, 3), f.x0 + rnd(1, 3)];
            }, ([w, a, m]) => {
              if (w[4] < 0.05 || w[4] > w[3]) return false;
              const c = (g) => w.reduce((t, x, i) => (g(i + f.x0) ? t + x : t), 0), l = [c((i) => i >= m), c((i) => i > m), c((i) => i <= m), c((i) => i < m), w[m - f.x0]];
              const n = [0, 1, 2, 3, 4].filter((i) => [i + f.x0 >= m, i + f.x0 > m, i + f.x0 <= m, i + f.x0 < m][a]).length;
              return n > 1 && distincts(l) && Math.abs(l[a] - 0.5) > 0.01;
            });
            const V = p.map((_, i) => i + f.x0), garde = (x) => [x >= k, x > k, x <= k, x < k][sens], som = (g) => ar(V.reduce((t, x, i) => (g(x) ? t + p[i] : t), 0)), bon = som(garde), dans = V.filter(garde);
            const bord = som((x) => [x > k, x >= k, x < k, x <= k][sens]), texte = sens === 1 && k === 1 ? `plus d'${nom(1)}` : sens === 3 && k === 1 ? `moins d'${nom(1)}` : `${S[sens]} ${nom(k)}`;
            const x = (i) => 26 + 54 * i, dessin = L(0, 130, 270, 130, { w: 1.6 }) + p.map((v, i) => rect(x(i) - 9, 130 - 230 * v, 18, 230 * v, { fond: C.bleu, f: 0.4, c: C.bleu, w: 1.4 }) + T(x(i), 122 - 230 * v, txt(v), { t: 14, g: 700, c: C.bleu }) + T(x(i), 148, V[i], { t: 14 })).join('');
            return exo({
              title: 'Lire une loi sur un diagramme en bâtons', skill: 'Traduire « au moins », « au plus », « plus de », « moins de »', answer: rep(bon),
              statement: `${f.on} Ce diagramme donne la loi de $X$.${fig(`Diagramme en bâtons de la loi de X. ${V.map((v, i) => `P(X = ${v}) = ${txt(p[i])}`).join(' ; ')}.`, dessin)}Quelle est la probabilité ${f.q(texte)} ?`,
              hint1: `Écris la liste des valeurs de $X$ qui conviennent. La valeur $${k}$ en fait-elle partie ?`, hint2: 'Additionne les hauteurs des bâtons des valeurs retenues.',
              solution: `« ${maj(texte)} » se traduit par $X ${['\\geqslant', '>', '\\leqslant', '<'][sens]} ${k}$. Les valeurs qui conviennent sont ${dans.map((v) => `$${v}$`).join(', ')}.\n\n$${dans.map((v) => nb(p[v - f.x0])).join(' + ')} = ${nb(bon)}$\n\nLa probabilité est $${nb(bon)}$.`,
              fautes: [
                { a: rep(bord), m: `Vérifie la valeur $${k}$ : avec « ${S[sens]} », faut-il la compter ou non ?` },
                { a: rep(p[k - f.x0]), m: `C'est $P(X = ${k})$, la probabilité d'une seule valeur. L'expression « ${S[sens]} » en désigne plusieurs.` },
                { a: [rep(ar(1 - bon)), rep(ar(1 - bord))], m: `Tu obtiens la probabilité des valeurs situées de l'autre côté. Cherche si « ${S[sens]} » désigne de grandes ou de petites valeurs.` },
                { a: V.filter((v) => v !== k).map((v) => rep(p[v - f.x0])), m: 'C\'est la hauteur d\'un seul bâton. Plusieurs valeurs de $X$ conviennent : additionne leurs probabilités.' }
              ]
            });
          }
        ],
        2: [
          () => { // deux épreuves différentes et indépendantes
            const f = pick([
              { on: (p, q) => `Un livreur rencontre deux feux tricolores, réglés indépendamment l'un de l'autre. Le premier est vert avec la probabilité $${p}$, le second avec la probabilité $${q}$.`, les: ['que les deux feux soient verts', 'qu\'aucun des deux feux ne soit vert', 'qu\'un seul des deux feux soit vert'], s: 'vert', d: 'pas vert', w: [35, 40, 45, 55, 60, 65] },
              { on: (p, q) => `Une entreprise répond à deux appels d'offres, pour deux clients qui ne se connaissent pas. Elle estime remporter le premier avec la probabilité $${p}$ et, indépendamment, le second avec la probabilité $${q}$.`, les: ['qu\'elle remporte les deux', 'qu\'elle n\'en remporte aucun', 'qu\'elle en remporte un seul'], s: 'remporté', d: 'perdu', w: [15, 20, 25, 30, 35, 40] },
              { on: (p, q) => `Un traiteur attend deux livraisons de transporteurs différents. La première arrive à l'heure avec la probabilité $${p}$ et, indépendamment, la seconde avec la probabilité $${q}$.`, les: ['que les deux arrivent à l\'heure', 'qu\'aucune n\'arrive à l\'heure', 'qu\'une seule arrive à l\'heure'], s: 'à l\'heure', d: 'en retard', w: [70, 75, 80, 85, 90, 95] },
              { on: (p, q) => `Une archère tire une flèche sur une cible proche, puis une autre sur une cible éloignée. Elle touche la première avec la probabilité $${p}$ et, indépendamment, la seconde avec la probabilité $${q}$.`, les: ['qu\'elle touche les deux cibles', 'qu\'elle ne touche aucune cible', 'qu\'elle touche une seule cible'], s: 'touché', d: 'raté', w: [90, 80, 85, 70, 65, 60], tri: 1 }
            ]), k = rnd(0, 2);
            const [p, q] = cherche(() => { const l = [pick(f.w) / 100, pick(f.w) / 100]; return f.tri ? l.sort((a, b) => b - a) : l; }, ([a, b]) => a !== b && !(a === 0.95 && b === 0.8) && distincts([a * b, (1 - a) * (1 - b), a * (1 - b) + b * (1 - a), 1 - a * b, a * (1 - b), b * (1 - a)]));
            const [pn, qn] = [ar(1 - p), ar(1 - q)], R = [ar(p * q), ar(pn * qn), ar(p * qn + pn * q)];
            const calc = [`${nb(p)} \\times ${nb(q)}`, `${nb(pn)} \\times ${nb(qn)}`][k], [un, deux] = [ar(p * qn), ar(pn * q)];
            return exo({
              title: 'Deux épreuves indépendantes', skill: 'Calculer une probabilité avec deux épreuves indépendantes', answer: rep(R[k]),
              statement: `${f.on(nb(p), nb(q))} Quelle est la probabilité ${f.les[k]} ?${DEC}`,
              hint1: 'Dessine un arbre à deux niveaux. Repère le ou les chemins qui correspondent à la question.', hint2: ['Un seul chemin convient : le succès, puis le succès.', 'Un seul chemin convient. Quelles sont les probabilités des deux échecs ?', 'Deux chemins conviennent, selon l\'épreuve qui réussit.'][k],
              solution: k < 2 ? `Les épreuves sont indépendantes : les branches du second niveau sont les mêmes partout.\n\nUn seul chemin convient : « ${k ? f.d : f.s}, puis ${k ? f.d : f.s} ».${k ? ` Ses branches portent $1 - ${nb(p)} = ${nb(pn)}$ et $1 - ${nb(q)} = ${nb(qn)}$.` : ''}\n\n$${calc} = ${nb(R[k])}$\n\nLa probabilité est $${nb(R[k])}$.`
                : `Deux chemins conviennent.\n\n• « ${maj(f.s)}, puis ${f.d} » : $${nb(p)} \\times ${nb(qn)} = ${nb(un)}$.\n• « ${maj(f.d)}, puis ${f.s} » : $${nb(pn)} \\times ${nb(q)} = ${nb(deux)}$.\n\nOn additionne : $${nb(un)} + ${nb(deux)} = ${nb(R[2])}$.`,
              fautes: [
                ...(k === 2 ? [{ a: [rep(un), rep(deux)], m: 'C\'est la probabilité d\'un seul chemin. Le succès peut venir de la première épreuve **ou** de la seconde.' }] : []),
                { a: rep(ar(p + q)), m: 'Tu as additionné les deux données. Pour que deux résultats se suivent sur un chemin, on multiplie.' },
                { a: rep(ar(1 - p * q)), m: 'C\'est la probabilité que les deux ne réussissent pas **ensemble**. Ce cas contient plusieurs chemins : lesquels veut-on ?' },
                { a: rep(ar(1 - pn * qn)), m: 'C\'est la probabilité d\'**au moins un** succès. Relis la question : quels chemins faut-il garder ?' },
                { a: R.filter((_, i) => i !== k).map((v) => rep(v)), m: 'Ce calcul correspond à d\'autres chemins de l\'arbre. Écris pour chaque chemin ce qui réussit et ce qui échoue, puis relis la question.' },
                { a: rep(ar((p + q) / 2)), m: 'Tu as fait la moyenne des deux probabilités. Sur un arbre, on suit des chemins : on multiplie leurs branches.' },
                { a: rep(ar(pn + qn)), m: 'Tu as additionné les probabilités des deux échecs. Le long d\'un chemin, on multiplie.' }
              ]
            });
          },
          () => { // sens d'une espérance
            const [m, g, p, E] = cherche(() => { const a = rnd(2, 5), l = pick([6, 8, 10, 12, 15, 20, 25, 30]), t = pick([5, 10, 15, 20, 25, 30]) / 100; return [a, l, t, ar(l * t - a)]; }, ([a, l, , e]) => Math.abs(e) >= 0.2 && Math.abs(e) <= 1.5 && Math.abs(e) !== 1 && l > 2 * a && ar(e * 10) === Math.round(e * 10));
            const perd = E < 0, x = Math.abs(E), n = pick([500, 1000, 2000]), tot = ar(x * n), V = () => Math.random() < 0.5, eu = (v) => `$${nb(v)}$ €`, verbe = perd ? 'perdre' : 'gagner', nom = perd ? 'perte' : 'gain';
            const pool = () => [
              V() ? { t: `Sur $${nb(n)}$ parties, on peut prévoir ${perd ? 'une perte totale' : 'un gain total'} d'environ ${eu(tot)}.`, v: true, p: `En moyenne, on ${perd ? 'perd' : 'gagne'} ${eu(x)} par partie, et $${nb(n)} \\times ${nb(x)} = ${nb(tot)}$.` }
                : { t: `Sur $${nb(n)}$ parties, on peut prévoir ${perd ? 'une perte totale' : 'un gain total'} d'environ ${eu(x)}.`, v: false, p: `${eu(x)} est une moyenne **par partie**. Sur $${nb(n)}$ parties, le total est d'environ ${eu(tot)}.` },
              V() ? { t: `À chaque partie, le joueur va ${verbe} ${eu(x)}.`, v: false, p: `À chaque partie, $X$ vaut $${g - m}$ ou $${-m}$, et jamais $${nb(E)}$.` }
                : { t: `À la prochaine partie, le joueur ne peut pas ${verbe} exactement ${eu(x)}.`, v: true, p: `$X$ ne prend que les valeurs $${g - m}$ et $${-m}$.` },
              V() ? { t: `Un joueur ${perd ? 'peut gagner' : 'peut perdre'} de l'argent à sa prochaine partie.`, v: true, p: perd ? `Il gagne $${g - m}$ € avec la probabilité $${nb(p)}$.` : `Il perd $${m}$ € avec la probabilité $${nb(ar(1 - p))}$.` }
                : { t: `Un joueur est sûr de ${verbe} de l'argent à sa prochaine partie.`, v: false, p: perd ? `Il peut gagner $${g - m}$ €, avec la probabilité $${nb(p)}$.` : `Il peut perdre $${m}$ €, avec la probabilité $${nb(ar(1 - p))}$.` },
              V() ? { t: `Si le prix de la partie augmente de $1$ €, l'espérance de $X$ diminue de $1$.`, v: true, p: 'Chaque valeur de $X$ diminue de $1$ : la moyenne aussi.' }
                : { t: 'Si le prix de la partie augmente de $1$ €, l\'espérance de $X$ ne change pas.', v: false, p: 'Chaque valeur de $X$ diminue de $1$ : la moyenne aussi.' },
              V() ? { t: `À long terme, le jeu est favorable ${perd ? 'à l\'organisateur' : 'au joueur'}.`, v: true, p: `L'espérance du gain du joueur est ${perd ? 'négative' : 'positive'}.` }
                : { t: V() ? 'Le jeu est équitable.' : `À long terme, le jeu est favorable ${perd ? 'au joueur' : 'à l\'organisateur'}.`, v: false, p: `L'espérance du gain du joueur est ${perd ? 'négative' : 'positive'} : il ${perd ? 'perd' : 'gagne'} en moyenne ${eu(x)} par partie.` }
            ];
            const l = cherche(() => melange(pool()).slice(0, 4), (t) => t.some((y) => y.v) && t.some((y) => !y.v));
            return multi({
              titre: 'Ce que dit une espérance', competence: 'Interpréter l\'espérance d\'un gain algébrique',
              sujet: `Une partie coûte $${m}$ €. On reçoit $${g}$ € avec la probabilité $${nb(p)}$, et rien sinon. Le gain algébrique $X$ du joueur a pour espérance $E(X) = ${nb(E)}$ €.`, propositions: l,
              indice: 'L\'espérance est une moyenne sur un grand nombre de parties. Quelles sont les valeurs possibles de $X$ pour **une** partie ?', indice2: `Une partie gagnée donne $X = ${g} - ${m}$ ; une partie perdue donne $X = ${-m}$.`
            });
          },
          () => { // situer une fréquence observée
            const f = pick([
              { on: 'Une machine à sachets est bien réglée si la proportion de sachets mal fermés est', o: 'sachets', q: 'sont mal fermés', p: [0.05, 0.08, 0.1] },
              { on: 'Un fournisseur annonce que la proportion de fruits abîmés est', o: 'fruits', q: 'sont abîmés', p: [0.06, 0.08, 0.1] },
              { on: 'Dans un pays, la proportion de gauchers est', o: 'habitants', q: 'sont gauchers', p: [0.1, 0.12] },
              { on: 'Une chaîne affirme que la proportion de foyers qui regardent son journal est', o: 'foyers', q: 'regardent ce journal', p: [0.15, 0.2, 0.25] }
            ]), k = rnd(0, 3);
            const [p, n, e, c, h] = cherche(() => { const a = pick(f.p), t = pick([200, 250, 400, 500, 800, 1000]), sd = ar(Math.sqrt(a * (1 - a) / t), 3), z = (k + rnd(25, 75) / 100 + (k === 3 ? 0.2 : 0)) * pick([-1, 1]), y = Math.round(t * (a + z * sd)); return [a, t, sd, y, ar(y / t)]; },
              ([a, t, sd, y, b]) => { const z = Math.abs(b - a) / sd; return y > 0 && ar(b, 4) === b && z > k + 0.15 && (k === 3 ? z < 4.2 : z < k + 0.85); });
            const B = [[`moins de $s$`, 'C\'est une fréquence très courante.'], ['entre $s$ et $2s$', 'C\'est encore une fréquence courante.'], ['entre $2s$ et $3s$', 'C\'est une fréquence rare.'], ['plus de $3s$', 'C\'est une fréquence très rare.']], d = ar(Math.abs(h - p));
            const Mz = (j) => `${['Cette réponse demande un écart inférieur à', 'Cette réponse demande un écart compris entre', 'Cette réponse demande un écart compris entre', 'Cette réponse demande un écart supérieur à'][j]} $${[nb(e), `${nb(e)}$ et $${nb(ar(2 * e))}`, `${nb(ar(2 * e))}$ et $${nb(ar(3 * e))}`, nb(ar(3 * e))][j]}$. Calcule la fréquence observée, puis son écart à $p$.`;
            return qcm({
              title: 'Situer une fréquence observée', skill: 'Interpréter la distance entre une fréquence observée et p',
              statement: `${f.on} $p = ${nb(p)}$. Des simulations d'échantillons de $${nb(n)}$ ${f.o} donnent des fréquences d'écart type $s = ${nb(e)}$.\n\nDans un échantillon réel de $${nb(n)}$ ${f.o}, on observe que $${c}$ ${f.q}.\n\nOù se situe l'écart entre la fréquence observée et $p$ ?`,
              bon: maj(B[k][0]), faux: melange([0, 1, 2, 3].filter((j) => j !== k)).map((j) => [maj(B[j][0]), Mz(j)]),
              hint1: 'Calcule d\'abord la fréquence observée dans l\'échantillon réel.', hint2: `Compare ensuite l'écart à $s = ${nb(e)}$, à $2s = ${nb(ar(2 * e))}$ et à $3s = ${nb(ar(3 * e))}$.`,
              solution: `La fréquence observée est $\\dfrac{${c}}{${nb(n)}} = ${nb(h)}$.\n\nSon écart à $p$ : $${h > p ? `${nb(h)} - ${nb(p)}` : `${nb(p)} - ${nb(h)}`} = ${nb(d)}$\n\nOr $s = ${nb(e)}$, $2s = ${nb(ar(2 * e))}$ et $3s = ${nb(ar(3 * e))}$ : l'écart est ${['inférieur à $s$', 'compris entre $s$ et $2s$', 'compris entre $2s$ et $3s$', 'supérieur à $3s$'][k]}. ${B[k][1]}${k > 1 ? ` Si $p$ vaut bien $${nb(p)}$, elle s'observe peu souvent : on peut avoir un doute, sans rien prouver.` : ''}`
            });
          },
          () => { // vocabulaire des tests, tableau d'effectifs
            const f = pick([
              { on: 'On essaie un test rapide d\'angine sur des patients.', a: 'Atteints', b: 'Non atteints', p: 'Test positif', n: 'Test négatif', X: 'patients' },
              { on: 'On essaie un détecteur de faux billets.', a: 'Faux billets', b: 'Vrais billets', p: 'Alarme', n: 'Pas d\'alarme', X: 'billets' },
              { on: 'On essaie un test antidopage sur des échantillons préparés à l\'avance.', a: 'Dopés', b: 'Non dopés', p: 'Test positif', n: 'Test négatif', X: 'échantillons' }
            ]), k = rnd(0, 2);
            const [A, B, u, v] = cherche(() => [pick([50, 80, 100, 120, 150, 200, 250]), pick([200, 250, 300, 400, 500]), rnd(80, 98) / 100, rnd(3, 15) / 100], ([a, b, s, t]) => a < b && Number.isInteger(ar(a * s)) && Number.isInteger(ar(b * t)) && ar(s + t) !== 1 && ar((100 * a * s) / (a * s + b * t), 1) > 40);
            const x = ar(A * u), y = ar(B * v), S = [u, ar(1 - v), v], quoi = ['la **sensibilité** du test', 'la **spécificité** du test', `la probabilité que le test donne un **faux positif**, quand il est utilisé sur ${{ patients: 'une personne non atteinte', billets: 'un vrai billet', 'échantillons': 'un échantillon non dopé' }[f.X]}`][k];
            const bas = [A, B, B][k], haut = [x, B - y, y][k];
            return exo({
              title: 'Sensibilité et spécificité d\'un test', skill: 'Utiliser le vocabulaire des tests', answer: rep(S[k]),
              statement: `${f.on} Voici les résultats.${tableau([['', f.p, f.n, 'Total'], [f.a, `$${x}$`, `$${A - x}$`, `$${A}$`], [f.b, `$${y}$`, `$${B - y}$`, `$${B}$`]])}Calculer ${quoi}.${DEC}`,
              hint1: ['La sensibilité est la probabilité que le test réagisse, sachant qu\'il le doit.', 'La spécificité est la probabilité que le test ne réagisse pas, sachant qu\'il ne le doit pas.', 'Un faux positif est une réaction du test qui n\'aurait pas dû se produire.'][k], hint2: `Travaille seulement sur la ligne « ${k ? f.b : f.a} » du tableau.`,
              solution: `On travaille sur la ligne « ${k ? f.b : f.a} », qui compte $${bas}$ ${f.X}.\n\n${[`Le test réagit pour $${x}$ d'entre eux.`, `Le test ne réagit pas pour $${B - y}$ d'entre eux.`, `Le test réagit à tort pour $${y}$ d'entre eux.`][k]}\n\nLa probabilité est $\\dfrac{${haut}}{${bas}} = ${nb(S[k])}$.`,
              fautes: [
                { a: rep(ar(1 - S[k])), m: 'La ligne du tableau est la bonne, mais pas la case. Le test doit-il réagir ou non dans ce que l\'on cherche ?' },
                { a: [u, ar(1 - u), v, ar(1 - v)].filter((t) => t !== S[k] && t !== ar(1 - S[k])).map((t) => rep(t)), m: 'Tu as utilisé l\'autre ligne du tableau. Quel groupe étudie-t-on : ceux pour qui le test doit réagir, ou les autres ?' },
                { a: rep(haut, A + B), m: 'Tu as divisé par l\'effectif total. On étudie un seul groupe, donc une seule ligne du tableau.' },
                { a: rep(haut, k === 1 ? A - x + B - y : x + y), m: 'Tu as divisé par le total d\'une colonne. Le groupe de référence est une ligne du tableau.' }
              ]
            });
          }
        ],
        3: [
          () => { // assurance
            const f = pick([
              { on: 'Une compagnie assure des téléphones pour un an', a: 'une casse', A: 'elle verse', b: 'un vol', p: [60, 90], pa: [6, 7, 8, 9, 12], ca: [150, 200, 250], pb: [1, 2, 3], cb: [500, 600, 700] },
              { on: 'Une compagnie assure des vélos électriques pour un an', a: 'un accident', b: 'un vol', p: [110, 160], pa: [4, 6, 7, 8], ca: [200, 300, 400], pb: [2, 3, 4], cb: [1500, 1800, 2000] },
              { on: 'Une compagnie assure des voyages', a: 'une perte de bagages', b: 'une annulation', p: [45, 70], pa: [2, 3, 6], ca: [200, 300, 400], pb: [2, 3, 4], cb: [700, 800, 900] }
            ]), inverse = Math.random() < 0.4;
            const [m, p1, c1, p2, c2] = cherche(() => [rnd(f.p[0], f.p[1]), pick(f.pa) / 100, pick(f.ca), pick(f.pb) / 100, pick(f.cb)], ([x, a, y, b, z]) => { const e = x - a * y - b * z; return a !== b && e >= 5 && e <= 40 && distincts([x, a * y, b * z, e, a * y + b * z]); });
            const [u, v] = [ar(p1 * c1), ar(p2 * c2)], E = ar(m - u - v), base = `${f.on}. Dans l'année, chaque client déclare ${f.a} avec la probabilité $${nb(p1)}$ (la compagnie verse alors $${nb(c1)}$ €), ou ${f.b} avec la probabilité $${nb(p2)}$ (elle verse $${nb(c2)}$ €), ou rien.`;
            return exo({
              title: 'Le prix d\'une assurance', skill: 'Utiliser une espérance pour fixer un prix', answer: rep(inverse ? m : E),
              statement: inverse ? `${base.replace('Dans l\'année, c', f.on.includes('voyages') ? 'C' : 'Dans l\'année, c')} Quel prix, en euros, doit-elle demander pour gagner en moyenne $${nb(E)}$ € par contrat ?`
                : `${base.replace('Dans l\'année, c', f.on.includes('voyages') ? 'C' : 'Dans l\'année, c')} Un contrat coûte $${m}$ €. On note $X$ le bénéfice de la compagnie sur un contrat, en euros. Calculer $E(X)$.`,
              hint1: 'Combien la compagnie verse-t-elle en moyenne par contrat ?', hint2: `Calcule $${nb(c1)} \\times ${nb(p1)}$ et $${nb(c2)} \\times ${nb(p2)}$, puis tiens compte du prix payé par le client.`,
              solution: `Somme versée en moyenne par contrat : $${nb(c1)} \\times ${nb(p1)} + ${nb(c2)} \\times ${nb(p2)} = ${nb(u)} + ${nb(v)} = ${nb(ar(u + v))}$ €.\n\n${inverse ? `Le prix doit couvrir cette somme et laisser $${nb(E)}$ € : $${nb(ar(u + v))} + ${nb(E)} = ${m}$.\n\nLe contrat doit coûter $${m}$ €.` : `La compagnie reçoit $${m}$ € à chaque contrat : $E(X) = ${m} - ${nb(ar(u + v))} = ${nb(E)}$.\n\nEn moyenne, elle gagne $${nb(E)}$ € par contrat. Sur un seul contrat, elle peut pourtant perdre $${nb(c2 - m)}$ €.`}`,
              fautes: [
                { a: rep(ar(u + v)), m: inverse ? 'Avec ce prix, la compagnie ne gagnerait rien en moyenne : il couvre seulement ce qu\'elle verse.' : 'C\'est ce que la compagnie **verse** en moyenne. Son bénéfice tient compte aussi du prix payé par le client.' },
                { a: [rep(inverse ? ar(u + E) : ar(m - u)), rep(inverse ? ar(v + E) : ar(m - v))], m: 'Tu n\'as compté qu\'un des deux cas où la compagnie verse de l\'argent.' },
                { a: rep(inverse ? ar(u + v - E) : ar(u + v - m)), m: 'Vérifie l\'ordre des calculs : bénéfice = somme reçue − somme versée.' },
                { a: rep(inverse ? c1 + c2 + E : m - c1 - c2), m: 'Tu as compté les sommes versées comme si elles étaient certaines. Multiplie chacune par sa probabilité.' },
                { a: rep(ar(m * (1 - p1 - p2) - u - v)), m: 'Le client paie son contrat dans **tous** les cas, même quand la compagnie lui verse de l\'argent.' }
              ]
            });
          },
          () => { // compléter une simulation
            const f = pick([
              { on: 'un client sur dix rend son achat', p: 0.1, n: 'rend' }, { on: 'une réservation sur cinq est annulée', p: 0.2 }, { on: 'une graine sur quatre ne germe pas', p: 0.25 },
              { on: 'trois appels sur dix aboutissent à une vente', p: 0.3 }, { on: 'deux spectateurs sur cinq ont moins de 25 ans', p: 0.4 }, { on: 'trois colis sur vingt arrivent en retard', p: 0.15 }
            ]), n = pick([50, 100, 200, 400]), k = rnd(0, 3), p = f.p;
            const R = [
              [`random() < ${p}`, [[`random() > ${p}`, `\`random()\` dépasse ${txt(p)} avec la probabilité $${nb(ar(1 - p))}$ : le programme compterait autre chose.`], [`random() == ${p}`, `\`random()\` peut donner n'importe quel nombre entre $0$ et $1$ : tomber exactement sur cette valeur n'arrive presque jamais.`], [`random() < ${ar(100 * p)}`, '`random()` est toujours inférieur à $1$ : cette condition serait toujours vraie.']], `\`random()\` donne un nombre au hasard entre $0$ et $1$. Il est inférieur à $${nb(p)}$ avec la probabilité $${nb(p)}$, celle du succès.`],
              ['c / n', [['c', 'La fonction renverrait un **nombre** de succès. On veut une fréquence, comprise entre $0$ et $1$.'], ['n / c', 'Ce quotient dépasse $1$ : une fréquence est la part des succès dans l\'échantillon.'], ['p / n', 'La variable `p` n\'existe pas dans ce programme. La fréquence se calcule avec les succès comptés.']], 'La fréquence est le nombre de succès `c`, divisé par la taille `n` de l\'échantillon.'],
              ['range(n)', [['range(c)', 'Au départ, `c` vaut $0$ : la boucle ne tournerait pas une seule fois.'], ['range(1, n)', `Avec \`n = ${n}\`, cette boucle ne tourne que $${n - 1}$ fois : on ne simule pas l'échantillon entier.`], ['range(1000)', `La boucle doit tourner une fois par épreuve. Combien d'épreuves l'échantillon contient-il quand on appelle \`frequence(${n})\` ?`]], `La boucle tourne une fois par épreuve : il en faut \`n\` pour un échantillon de taille \`n\`.`],
              ['c + 1', [['1', 'Après un premier succès, `c` resterait égal à $1$ : les succès suivants ne seraient pas comptés.'], ['c + n', `Un succès doit compter une seule fois. Avec \`n = ${n}\`, chaque succès compterait $${n}$ fois.`], ['c + random()', 'Un succès doit toujours compter de la même façon, et non d\'une valeur prise au hasard.']], 'Chaque succès augmente le compteur `c` de $1$.']
            ][k];
            const trou = '______', l = ['from random import random', '', 'def frequence(n):', '    c = 0', `    for i in ${k === 2 ? trou : 'range(n)'}:`, `        if ${k === 0 ? trou : `random() < ${p}`}:`, `            c = ${k === 3 ? trou : 'c + 1'}`, `    return ${k === 1 ? trou : 'c / n'}`];
            return qcm({
              title: 'Compléter une simulation en Python', skill: 'Écrire une fonction qui simule un échantillon',
              statement: `On admet ${/^un/.test(f.on) ? "qu'" : 'que '}${f.on}. L'appel \`frequence(${n})\` doit simuler un échantillon de taille $${n}$ et renvoyer la fréquence observée de ce cas.${programme(l, 'python')}Que faut-il écrire à la place des tirets ?`,
              bon: `\`${R[0]}\``, faux: R[1].map(([a, m]) => [`\`${a}\``, m]),
              hint1: ['La condition doit être vraie avec la probabilité de l\'énoncé.', 'Que doit renvoyer la fonction : un nombre de cas ou une part de l\'échantillon ?', 'Combien de fois faut-il répéter l\'épreuve pour un échantillon ?', 'À quoi sert la variable `c`, qui vaut $0$ au départ ?'][k],
              hint2: ['`random()` donne un nombre entre $0$ et $1$. Quelle part de cet intervalle faut-il garder ?', 'Une fréquence se calcule avec le nombre de succès et la taille de l\'échantillon.', 'La taille de l\'échantillon est l\'entrée de la fonction.', 'La ligne ne s\'exécute que si l\'épreuve est un succès.'][k],
              solution: `${R[2]}\n\nIl faut écrire \`${R[0]}\`.`
            });
          },
          () => { // la première ligne fausse
            const f = pick([
              { on: 'Sur une ligne de production', x: 'pièces', X: 'M', gx: 'mal montées', Y: 'A', dx: 'la pièce est mal montée', dy: 'le capteur sonne', p: [2, 3, 4, 5, 6, 8], u: [80, 85, 90, 95], v: [2, 3, 4, 5] },
              { on: 'Dans une banque', x: 'paiements', X: 'F', gx: 'frauduleux', Y: 'S', dx: 'le paiement est frauduleux', dy: 'le logiciel le signale', p: [1, 2, 3, 4, 5], u: [75, 80, 85, 90], v: [2, 3, 4, 5] },
              { on: 'Dans une messagerie', x: 'messages', X: 'I', gx: 'indésirables', Y: 'B', dx: 'le message est indésirable', dy: 'le filtre le bloque', p: [5, 6, 8, 10, 12], u: [75, 80, 82, 85, 90], v: [4, 5, 6, 7, 8] }
            ]), z = rnd(1, 5), g = prenom();
            const [p, u, v] = cherche(() => [pick(f.p) / 100, pick(f.u) / 100, pick(f.v) / 100], ([a, b, c]) => a !== c && ar(b + c) !== 1 && ar(a + b) !== 1 && (z !== 2 || a + b + (1 - a) * c < 1) && (z !== 4 || a * b < 0.98 * (1 - a) * c) && (z !== 5 || a < 0.98 * (a * b + (1 - a) * c)));
            const nX = `\\overline{${f.X}}`, r = z === 1 ? ar(1 - u) : ar(1 - p), l2 = z === 2 ? ar(p + u) : ar(p * u), l3 = z === 3 ? ar(r * (1 - v)) : ar(r * v), l4 = z === 4 ? ar((l2 + l3) / 2, 7) : ar(l2 + l3), l5 = z === 5 ? ar(p / l4, 2) : ar(l2 / l4, 2);
            const vrai = [ar(1 - p), ar(p * u), ar((1 - p) * v)], total = ar(vrai[1] + vrai[2]), fin = ar(vrai[1] / total, 2), q = `$\\approx ${nb(l5)}$`.replace(/\$/g, '');
            const lignes = [
              z === 1 ? `$P(${nX}) = 1 - ${nb(u)} = ${nb(r)}$` : `$P(${nX}) = 1 - ${nb(p)} = ${nb(r)}$`,
              z === 2 ? `$P(${f.X} \\cap ${f.Y}) = ${nb(p)} + ${nb(u)} = ${nb(l2)}$` : `$P(${f.X} \\cap ${f.Y}) = ${nb(p)} \\times ${nb(u)} = ${nb(l2)}$`,
              z === 3 ? `$P(${nX} \\cap ${f.Y}) = ${nb(r)} \\times ${nb(ar(1 - v))} = ${nb(l3)}$` : `$P(${nX} \\cap ${f.Y}) = ${nb(r)} \\times ${nb(v)} = ${nb(l3)}$`,
              z === 4 ? `$P(${f.Y}) = \\dfrac{${nb(l2)} + ${nb(l3)}}{2} = ${nb(l4)}$` : `$P(${f.Y}) = ${nb(l2)} + ${nb(l3)} = ${nb(l4)}$`,
              z === 5 ? `$P_{${f.Y}}(${f.X}) = \\dfrac{${nb(p)}}{${nb(l4)}} ${q}$` : `$P_{${f.Y}}(${f.X}) = \\dfrac{${nb(l2)}}{${nb(l4)}} ${q}$`
            ];
            const pourquoi = [
              `$${nb(u)}$ est $P_{${f.X}}(${f.Y})$, une branche du second niveau. Le contraire de $${f.X}$ se calcule avec $P(${f.X}) = ${nb(p)}$.`, 'Le long d\'un chemin, on **multiplie** les probabilités.',
              `Le chemin mène à $${f.Y}$ : après $${nX}$, la branche porte $${nb(v)}$, et non $${nb(ar(1 - v))}$.`, 'Pour réunir deux chemins, on **additionne** leurs probabilités, sans faire de moyenne.', `Au numérateur, il faut la probabilité du chemin entier, $P(${f.X} \\cap ${f.Y})$, et non celle de $${f.X}$.`][z - 1];
            return exo({
              title: 'Trouver l\'erreur : une alerte est-elle fiable ?', skill: 'Contrôler un calcul de probabilité conditionnelle', answer: String(z),
              statement: `${f.on}, $${nb(ar(100 * p))}\\,\\%$ des ${f.x} sont ${f.gx}. On note $${f.X}$ : « ${f.dx} » et $${f.Y}$ : « ${f.dy} ». On sait que $P_{${f.X}}(${f.Y}) = ${nb(u)}$ et $P_{${nX}}(${f.Y}) = ${nb(v)}$. ${g.nom} calcule $P_{${f.Y}}(${f.X})$.\n\n${lignes.map((t, i) => `**Ligne ${i + 1}** : ${t}`).join('\n\n')}\n\nQuelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*`,
              hint1: 'Dessine l\'arbre avec les données de l\'énoncé, puis compare chaque ligne à cet arbre.', hint2: 'Pour chaque ligne, demande-toi : quel chemin, quelles branches, quelle opération ?',
              solution: `La première ligne fausse est la **ligne ${z}**. ${pourquoi}\n\n**Travail corrigé.**\n\n$P(${f.X} \\cap ${f.Y}) = ${nb(p)} \\times ${nb(u)} = ${nb(vrai[1])}$\n\n$P(${nX} \\cap ${f.Y}) = ${nb(vrai[0])} \\times ${nb(v)} = ${nb(vrai[2])}$\n\n$P(${f.Y}) = ${nb(total)}$\n\n$P_{${f.Y}}(${f.X}) = \\dfrac{${nb(vrai[1])}}{${nb(total)}} \\approx ${nb(fin)}$.`,
              fautes: [{ a: [1, 2, 3, 4, 5].filter((i) => i !== z).map(String), m: 'Refais le calcul de ton côté, à partir de l\'arbre, puis compare ligne par ligne. Une ligne qui reprend un résultat faux n\'est pas la première erreur.' }]
            });
          }
        ],
        4: [
          () => { // combien d'appareils ?
            const f = pick([
              { on: (p) => `Un capteur de fumée détecte un départ de feu avec la probabilité $${p}$.`, q: 'Combien de capteurs faut-il installer, au minimum, pour qu\'un départ de feu soit détecté par au moins un capteur', un: 'capteur', p: [60, 65, 70, 75, 80, 85, 90] },
              { on: (p) => `Une caméra repère un intrus avec la probabilité $${p}$.`, q: 'Combien de caméras faut-il installer, au minimum, pour qu\'un intrus soit repéré par au moins une caméra', un: 'caméra', fe: 'e', p: [55, 60, 65, 70, 75, 80, 85] },
              { on: (p) => `Un message envoyé par radio est bien reçu avec la probabilité $${p}$. On l'envoie plusieurs fois.`, q: 'Combien d\'envois faut-il prévoir, au minimum, pour que le message soit bien reçu au moins une fois', un: 'envoi', p: [45, 55, 60, 65, 70, 75, 80] }
            ]);
            const [p, sl, n] = cherche(() => { const a = pick(f.p) / 100, t = pick([0.9, 0.95, 0.99, 0.995, 0.999]); let k = 1; while (1 - (1 - a) ** k < t) k++; return [a, t, k]; }, ([a, t, k]) => k > 1 && k < 7 && [k - 1, k].every((j) => Math.abs(1 - (1 - a) ** j - t) > 0.0004));
            const r = ar(1 - p), P = (k) => 1 - r ** k, av = (k) => (ar(P(k), 4) === ar(P(k), 10) ? `= ${nb(ar(P(k), 4))}` : `\\approx ${nb(ar(P(k), 4))}`);
            return exo({
              title: 'Combien d\'appareils pour être presque sûr ?', skill: 'Utiliser « au moins un » pour atteindre un seuil', answer: String(n),
              statement: `${f.on(nb(p))} Les résultats sont indépendants. ${f.q}, avec une probabilité d'au moins $${nb(sl)}$ ?`,
              hint1: 'Quel est le contraire de « au moins une fois » ? Sa probabilité est plus simple à calculer.', hint2: `Calcule $1 - ${nb(r)}^n$ pour $n = 1$, puis $n = 2$, et ainsi de suite.`,
              solution: `La probabilité d'un échec est $1 - ${nb(p)} = ${nb(r)}$. Avec $n$ épreuves indépendantes, « au moins un succès » a pour probabilité $1 - ${nb(r)}^n$.${tableau([['$n$', 'Au moins un succès'], ...[...Array(n).keys()].map((i) => [`$${i + 1}$`, `$${av(i + 1)}$`])]).replace(/\$(= |\\approx )/g, (_, t) => `$${t === '= ' ? '' : t}`)}Le seuil $${nb(sl)}$ est atteint pour la première fois avec $n = ${n}$ : il faut au moins $${n}$ ${f.un}s.`,
              fautes: [
                { a: [...Array(n - 1).keys()].map((i) => String(i + 1)), m: `Calcule la probabilité d'au moins un succès avec ce nombre de ${f.un}s : elle est encore inférieure à $${nb(sl)}$.` },
                { a: [1, 2, 3, 4, 5, 6].map((i) => String(n + i)), m: `Le seuil est bien dépassé avec ce nombre de ${f.un}s, mais on demande le **plus petit** nombre qui convient.` }
              ]
            });
          },
          () => { // contrôle en deux temps
            const f = pick([
              { on: (g) => `Une usine contrôle des lots de batteries. Chaque batterie testée fonctionne avec la probabilité $${g}$, indépendamment des autres.`, un: 'une batterie', deux: 'deux batteries', x: (k) => `${['', 'une autre', 'deux autres', 'trois autres'][k]}`, ok: 'fonctionne', oks: 'fonctionnent', fe: 1 },
              { on: (g) => `Un magasin contrôle des lots d'ampoules. Chaque ampoule testée s'allume avec la probabilité $${g}$, indépendamment des autres.`, un: 'une ampoule', deux: 'deux ampoules', x: (k) => `${['', 'une autre', 'deux autres', 'trois autres'][k]}`, ok: 's\'allume', oks: 's\'allument', fe: 1 },
              { on: (g) => `Une coopérative contrôle des lots de noix. Chaque noix ouverte est saine avec la probabilité $${g}$, indépendamment des autres.`, un: 'une noix', deux: 'deux noix', x: (k) => `${['', 'une autre', 'deux autres', 'trois autres'][k]}`, ok: 'est saine', oks: 'sont saines', fe: 1 }
            ]), g = pick([70, 75, 80, 85, 90, 95]) / 100, d = ar(1 - g), deux = Math.random() < 0.5, k = deux ? rnd(1, 2) : rnd(2, 3), refus = Math.random() < 0.35;
            const dernier = k === 1 ? `si elle ${f.ok}` : `si les ${k === 2 ? 'deux' : 'trois'} ${f.oks}`, plan = deux ? `On teste ${f.deux}. Si les deux ${f.oks}, on accepte le lot. Si une seule ${f.ok}, on en teste ${f.x(k)}, et on accepte le lot ${dernier}. Dans tous les autres cas, on refuse le lot.` : `On teste ${f.un}. Si elle ${f.ok}, on accepte le lot. Sinon, on en teste ${f.x(k)}, et on accepte le lot ${dernier}. Dans les autres cas, on refuse le lot.`;
            const direct = ar(deux ? g * g : g, 8), mil = ar(deux ? 2 * g * d : d, 8), suite = ar(mil * g ** k, 8), acc = ar(direct + suite, 8), bon = refus ? ar(1 - acc, 8) : acc, R = (x) => ar(x, 3), eg = (x) => (R(x) === ar(x, 8) ? '=' : '\\approx');
            const e4 = (x) => (ar(x, 5) === ar(x, 9) ? `= ${nb(ar(x, 5))}` : `\\approx ${nb(ar(x, 5))}`);
            return exo({
              title: 'Contrôler un lot en deux temps', skill: 'Construire un arbre à partir d\'un protocole', answer: rep(R(bon)), acceptedAnswers: [rep(ar(bon, 6))],
              statement: `${f.on(nb(g))}\n\n${plan}\n\nQuelle est la probabilité que le lot soit **${refus ? 'refusé' : 'accepté'}** ?\n\n*Arrondir au millième si besoin.*`,
              hint1: 'Représente le protocole par un arbre. À la fin de chaque chemin, écris « accepté » ou « refusé ».', hint2: `${deux ? 'Une seule bonne sur deux : combien de chemins cela fait-il ?' : 'Deux façons d\'accepter : tout de suite, ou après le second contrôle.'}${refus ? ' Calcule d\'abord la probabilité d\'accepter.' : ''}`,
              solution: `**Accepté tout de suite** : $${deux ? `${nb(g)}^2` : nb(g)}${deux ? ` = ${nb(direct)}` : ''}$.\n\n**Accepté au second contrôle** : ${deux ? `une seule des deux premières ${f.ok}, ce qui fait deux chemins, de probabilité totale $2 \\times ${nb(g)} \\times ${nb(d)} = ${nb(mil)}$` : `la première est mauvaise, avec la probabilité $${nb(d)}$`}. Ensuite, ${k === 1 ? `la suivante ${f.ok}` : `les $${k}$ suivantes ${f.oks}`} : $${nb(mil)} \\times ${nb(g)}${k > 1 ? `^${k}` : ''} ${e4(suite)}$.\n\nLe lot est accepté avec la probabilité $${nb(direct)} + ${nb(ar(suite, 5))} ${eg(acc)} ${nb(R(acc))}$.${refus ? `\n\nIl est refusé dans les autres cas : $1 - ${nb(R(acc))} = ${nb(R(1 - acc))}$.` : ''}`,
              fautes: [
                { a: [rep(R(1 - bon)), rep(ar(1 - bon, 6))], m: 'Tu as calculé la probabilité de la décision contraire. Relis la dernière question.' },
                { a: [rep(R(direct)), rep(ar(direct, 6)), ...(refus ? [rep(R(1 - direct)), rep(ar(1 - direct, 6))] : [])], m: 'Tu n\'as compté que le premier contrôle. Le lot peut aussi être accepté après le second.' },
                ...(deux ? [{ a: [direct + suite / 2, 1 - direct - suite / 2].filter((_, i) => i === (refus ? 1 : 0)).flatMap((x) => [rep(R(x)), rep(ar(x, 6))]), m: 'Tu n\'as pris qu\'un seul des chemins où une seule des deux premières est bonne : la mauvaise peut être la première ou la seconde.' }] : []),
                { a: [rep(R(suite)), rep(ar(suite, 6))], m: 'C\'est la probabilité d\'accepter au **second** contrôle seulement. Ajoute les cas acceptés tout de suite.' },
                { a: (refus ? [1 - direct - g ** k] : [direct + g ** k]).filter((x) => x > 0).flatMap((x) => [rep(R(x)), rep(ar(x, 6))]), m: 'Le second contrôle n\'a lieu que dans certains cas : multiplie par la probabilité d\'y arriver.' }
              ]
            });
          },
          () => { // régler un jeu
            const lot = Math.random() < 0.5, f = pick([['Un club organise une tombola à la fête du quartier', 'ticket'], ['Un lycée tient un stand de jeu pour financer un voyage', 'partie'], ['Une association propose des cartes à gratter lors d\'un concert', 'carte']]);
            const [m, L1, p1, L2, p2, b] = cherche(() => [pick([2, 3, 4, 5]), pick([20, 25, 30, 40, 50]), pick([1, 2, 3, 4]) / 100, pick([4, 5, 6, 8, 10]), pick([5, 10, 15, 20, 25]) / 100, 0], (t) => { t[5] = ar(t[0] - t[1] * t[2] - t[3] * t[4]); return t[5] >= 0.3 && t[5] <= 2 && t[3] > t[0] && ar(t[5] * 10) === Math.round(t[5] * 10) && t[1] !== t[3] && distincts([t[1] * t[2], t[3] * t[4], t[5], t[0], t[0] - t[5], t[0] + t[5]]); });
            const u = ar(L1 * p1), v = ar(L2 * p2), M = `${{ ticket: 'Un ticket', partie: 'Une partie', carte: 'Une carte' }[f[1]]} coûte $${m}$ €.`, cible = lot ? L2 : p2, div = lot ? p2 : L2, but = `${{ ticket: 'un ticket', partie: 'une partie', carte: 'une carte' }[f[1]]}`;
            return exo({
              title: 'Régler un jeu pour un bénéfice donné', skill: 'Traduire une espérance par une équation', answer: rep(cible),
              statement: `${f[0]}. ${M} On gagne un gros lot de $${L1}$ € avec la probabilité $${nb(p1)}$, un petit lot ${lot ? `de $L$ euros avec la probabilité $${nb(p2)}$` : `de $${L2}$ € avec la probabilité $p$`}, et rien sinon.\n\nLes organisateurs veulent gagner en moyenne $${nb(b)}$ € sur ${but}. Quelle doit être la valeur de $${lot ? 'L' : 'p'}$ ?${lot ? '' : DEC}`,
              hint1: 'Sur le prix payé, combien peut-on redistribuer en moyenne pour obtenir ce bénéfice ?', hint2: `On redistribue en moyenne $${m} - ${nb(b)} = ${nb(ar(m - b))}$ €. Retire la part du gros lot.`,
              solution: `Pour gagner $${nb(b)}$ € en moyenne, on redistribue en moyenne $${m} - ${nb(b)} = ${nb(ar(m - b))}$ €.\n\nLe gros lot en représente $${L1} \\times ${nb(p1)} = ${nb(u)}$ €. Il reste $${nb(ar(m - b))} - ${nb(u)} = ${nb(v)}$ € pour le petit lot.\n\n${lot ? `$${nb(p2)} \\times L = ${nb(v)}$, donc $L = \\dfrac{${nb(v)}}{${nb(p2)}} = ${L2}$. Le petit lot doit valoir $${L2}$ €.` : `$${L2} \\times p = ${nb(v)}$, donc $p = \\dfrac{${nb(v)}}{${L2}} = ${nb(p2)}$.`}`,
              fautes: [
                { a: rep(ar((m - b) / div, 4)), m: 'Tu as oublié le gros lot : lui aussi coûte de l\'argent, en moyenne, aux organisateurs.' },
                { a: rep(ar((m - u) / div, 4)), m: 'Avec cette valeur, le jeu serait équitable : les organisateurs ne gagneraient rien en moyenne.' },
                { a: rep(v), m: `C'est la somme moyenne réservée au petit lot. Il reste à trouver ${lot ? 'sa valeur' : 'sa probabilité'}.` },
                { a: rep(ar((m + b - u) / div, 4)), m: 'Tu as ajouté le bénéfice à ce qui est redistribué. Ce bénéfice est gardé par les organisateurs.' },
                { a: rep(ar(m - b)), m: 'C\'est la somme redistribuée en moyenne pour l\'ensemble des lots.' },
                { a: rep(ar(b / div, 4)), m: 'Tu as utilisé seulement le bénéfice voulu. Écris l\'égalité complète : prix payé, somme redistribuée, bénéfice.' }
              ]
            });
          },
          () => { // changer la taille de l'échantillon
            const f = pick([
              { on: 'Un sondage étudie une ville où la proportion de cyclistes est supposée égale à', o: 'habitants', w: [10, 12, 15, 20] }, { on: 'Un fabricant affirme que la proportion d\'écrans défectueux est', o: 'écrans', w: [5, 8, 10] },
              { on: 'Une radio affirme que la proportion d\'auditeurs de moins de 30 ans est', o: 'auditeurs', w: [20, 25, 30, 35] }, { on: 'Un site affirme que la proportion de clients satisfaits est', o: 'clients', w: [70, 75, 80, 85, 90] }
            ]);
            const [p, n, e, k, plus, z, sg] = cherche(() => [pick(f.w) / 100, pick([100, 200, 400, 900]), 0, pick([2, 3, 4, 5]), Math.random() < 0.65, pick([1.5, 2.5, 3.5, 4]), pick([-1, 1])], (t) => {
              const j = t[3]; t[2] = ar(Math.sqrt(t[0] * (1 - t[0]) / t[1]), 3); const e2 = t[4] ? t[2] / j : t[2] * j, n2 = t[4] ? t[1] * j * j : t[1] / j / j, q = t[0] + t[6] * t[5] * e2;
              return Number.isInteger(n2) && n2 >= 50 && n2 <= 6400 && ar(e2, 4) === ar(e2, 9) && ar(q, 4) === ar(q, 9) && q > 0.01 && q < 0.99 && !(p100(t[0]) === 80 && t[1] === 400);
            });
            const n2 = plus ? n * k * k : n / k / k, e2 = ar(plus ? e / k : e * k), h = ar(p + sg * z * e2), d = ar(z * e2);
            const verdict = z < 2 ? 'cette fréquence est courante' : z < 3 ? 'cette fréquence est rare' : 'cette fréquence est très rare';
            return exo({
              title: 'Changer la taille de l\'échantillon', skill: 'Relier la taille, la dispersion et une fréquence observée', answer: rep(z),
              statement: `${f.on} $p = ${nb(p)}$. Des simulations d'échantillons de $${n}$ ${f.o} donnent des fréquences d'écart type $s = ${nb(e)}$.\n\nOn interroge finalement un échantillon de $${nb(n2)}$ ${f.o} et on obtient la fréquence $f = ${nb(h)}$. On admet que l'écart type est proportionnel à $\\dfrac{1}{\\sqrt{n}}$.\n\nL'écart entre $f$ et $p$ vaut combien de fois le **nouvel** écart type ?`.replace('On interroge finalement un échantillon de', f.o === 'écrans' ? 'On contrôle finalement un échantillon de' : 'On interroge finalement un échantillon de'),
              hint1: `La taille est ${plus ? 'multipliée' : 'divisée'} par $${k * k}$. Que devient l'écart type ?`, hint2: `Si la taille est ${plus ? 'multipliée' : 'divisée'} par $k^2$, l'écart type est ${plus ? 'divisé' : 'multiplié'} par $k$.`,
              solution: `La taille passe de $${n}$ à $${nb(n2)}$ : elle est ${plus ? 'multipliée' : 'divisée'} par $${k * k} = ${k}^2$. L'écart type est donc ${plus ? 'divisé' : 'multiplié'} par $${k}$ : $${plus ? `\\dfrac{${nb(e)}}{${k}}` : `${nb(e)} \\times ${k}`} = ${nb(e2)}$.\n\nL'écart entre $f$ et $p$ est $${sg > 0 ? `${nb(h)} - ${nb(p)}` : `${nb(p)} - ${nb(h)}`} = ${nb(d)}$, et $\\dfrac{${nb(d)}}{${nb(e2)}} = ${nb(z)}$.\n\nIl vaut $${nb(z)}$ fois le nouvel écart type : si $p = ${nb(p)}$, ${verdict}.`,
              fautes: [
                { a: [rep(ar(d / e)), rep(ar(d / e, 2)), rep(ar(d / e, 1))], m: 'Tu as utilisé l\'ancien écart type. La taille de l\'échantillon a changé : la dispersion des fréquences aussi.' },
                { a: [6, 2, 1].map((j) => rep(ar(plus ? d * k * k / e : d / e / k / k, j))), m: 'L\'écart type ne varie pas comme la taille, mais comme sa racine carrée : par quel nombre faut-il vraiment le multiplier ou le diviser ?' },
                { a: [6, 2, 1].map((j) => rep(ar(plus ? d / (e * k) : d * k / e, j))), m: 'Un grand échantillon fluctue moins qu\'un petit. Le nouvel écart type varie-t-il dans le bon sens ?' },
                { a: rep(e2), m: 'C\'est le nouvel écart type. Compare-lui maintenant l\'écart entre $f$ et $p$.' },
                { a: rep(d), m: 'C\'est l\'écart entre $f$ et $p$. Combien de fois contient-il le nouvel écart type ?' }
              ]
            });
          }
        ]
      };
    }
  });
  function p100(x) { return Math.round(100 * x); }
})();
