/**
 * 4D1 (4e, Statistiques : moyenne, médiane, diagrammes) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/4D1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, prenoms, nb, txt, pl, rep, exo, qcm, multi, tableau } = G.atelier;
  const { C, fig, barres, point, T, L } = G.atelierFigures;
  const som = (l) => l.reduce((s, x) => s + x, 0);
  const moy = (l) => som(l) / l.length;
  const tri = (l) => [...l].sort((a, b) => a - b);
  const med = (l) => { const s = tri(l), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  const deplie = (v, e) => v.flatMap((x, i) => Array(e[i]).fill(x));
  const suite = (l) => l.map((x) => nb(x)).join(' ~;~ ');
  const PLUS = '**Pour aller plus loin** (étendue : notion étudiée en 3e).';

  /** Une réponse fausse garde seulement son premier message ; la réponse juste n'en a pas. */
  const uniq = (l, juste) => { const vu = new Set([juste]); return l.map((f) => (f.a instanceof RegExp ? f : { a: [].concat(f.a).filter((x) => !vu.has(x) && vu.add(x)), m: f.m })).filter((f) => f.a instanceof RegExp || f.a.length); };

  // ------------------------------------------------ relire un énoncé
  const sansFig = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' '); // le cadre de la figure contient aussi des nombres
  const lab = (q) => (q.statement.match(/aria-label="([^"]*)"/) || ['', ''])[1];
  /** Nombres écrits entre deux dollars doubles : $$3 ~;~ 5$$ */
  const serie = (q) => ((q.statement.match(/\$\$([^$]+)\$\$/) || ['', ''])[1]).split(';').map((x) => Number(x.replace(/[~\s{}]/g, '').replace(',', '.')));
  /** Valeurs et effectifs lus dans un tableau ou dans la description d'un diagramme en bâtons */
  const effectifs = (q) => {
    const b = [...lab(q).matchAll(/(\d+) : effectif (\d+)/g)];
    if (b.length) return [b.map((m) => +m[1]), b.map((m) => +m[2])];
    return q.statement.split('\n').filter((l) => /^\|.*\d/.test(l)).slice(0, 2).map((l) => l.split('|').slice(2, -1).map(Number));
  };
  const secteurs = (q) => [...lab(q).matchAll(/([^.;:]+) : (\d+)°/g)].map((m) => [m[1].trim(), +m[2]]);

  Object.assign(G, {
    fautes_4D1(q, o) {
      const toutes = () => {
      const t = q.title, s = sansFig(q), N = o.nombres(s), D = (x, k = 2) => o.decimal(x, k);
      /** Une moyenne, telle que l'élève peut l'arrondir */
      const M = (x) => [D(x, 2), D(x, 1), D(x, 3)];
      const SOMME = 'C\'est la somme. Pour une moyenne, il reste à la partager : par quel nombre faut-il diviser ?';
      if (/^Trouver l'erreur/.test(t)) return [{ a: ['1', '2', '3', '4'].filter((x) => x !== String(q.answer)), m: 'Refais le calcul de cette ligne. Est-elle juste ? Ou l\'erreur vient-elle d\'une ligne placée avant ?' }];
      if (/^Corriger l'erreur/.test(t)) {
        const fin = o.nombres(s.split(/\*\*Ligne \d\*\*/).pop().split('\n')[0]).pop(), v = /médiane/.test(t) ? N.slice(0, 5) : null;
        return ([{ a: D(fin), m: 'C\'est le résultat du travail proposé, et il contient une erreur. Vérifie les lignes l\'une après l\'autre.' }]
          .concat(v ? [{ a: String(v[2]), m: 'C\'est la valeur au milieu de la liste donnée. La série a-t-elle été rangée ?' }, { a: M(moy(v)), m: 'C\'est la moyenne des cinq valeurs. On demande la valeur qui partage la série rangée en deux.' }]
            : [{ a: M((N[1] + N[3]) / 2), m: 'Tu as fait la moyenne des deux notes. Elles n\'ont pas été obtenues par le même nombre d\'élèves.' }]));
      }
      /** Médiane d'une série donnée par ses effectifs */
      const tab = (v, e) => {
        const f = deplie(v, e), n = f.length, h = Math.floor(n / 2), mx = Math.max(...e);
        return [
          ...(n % 2 ? [] : [{ a: [String(f[h - 1]), String(f[h])], m: 'C\'est l\'une des deux valeurs du milieu. Quand l\'effectif total est pair, il faut tenir compte des deux.' }]),
          ...(e.filter((x) => x === mx).length === 1 ? [{ a: String(v[e.indexOf(mx)]), m: 'C\'est la valeur la plus fréquente. La médiane se trouve au milieu des rangs : additionne les effectifs de gauche à droite.' }] : []),
          { a: D(med(v)), m: 'C\'est le milieu des valeurs, sans les effectifs. Chaque valeur compte autant de fois que l\'indique son effectif.' },
          { a: M(moy(f)), m: 'C\'est ce qu\'on obtient en calculant la moyenne. On demande la médiane : cherche les rangs du milieu.' },
          { a: [D((n + 1) / 2), D(n / 2)], m: 'As-tu donné un rang ? Il indique la place de la médiane dans la série rangée : lis ensuite la valeur qui occupe cette place.' },
          { a: D(med(e)), m: 'As-tu cherché le milieu des effectifs ? La médiane est un milieu des valeurs : les effectifs servent à compter les rangs.' }
        ];
      };
      /** Moyenne pondérée : valeurs v, coefficients c */
      const pond = (v, c, quoi) => {
        const S = som(v.map((x, i) => x * c[i]));
        return [
          { a: M(moy(v)), m: `Tu as fait la moyenne sans tenir compte des ${quoi}. Multiplie d'abord chaque valeur par le sien.` },
          { a: String(S), m: `C'est la somme des produits. Il reste à diviser par la somme des ${quoi}.` },
          { a: M(S / v.length), m: `Tu as divisé par le nombre de valeurs différentes. On divise par la somme des ${quoi}.` },
          { a: M(som(v) / som(c)), m: `As-tu oublié de multiplier par les ${quoi} avant d'additionner ?` }
        ];
      };
      /** Médiane d'une liste non rangée */
      const liste = (a) => {
        const r = tri(a), n = a.length, h = Math.floor(n / 2);
        return [
          { a: n % 2 ? String(a[h]) : [D((a[h - 1] + a[h]) / 2), String(a[h - 1]), String(a[h])], m: 'C\'est le milieu de la liste telle qu\'elle est donnée. La série doit d\'abord être rangée dans l\'ordre croissant.' },
          ...(n % 2 ? [] : [{ a: [String(r[h - 1]), String(r[h])], m: 'C\'est l\'une des deux valeurs du milieu. Quand le nombre de valeurs est pair, il faut tenir compte des deux.' }]),
          { a: M(moy(a)), m: 'C\'est ce qu\'on obtient en calculant la moyenne. Pour la médiane, on range la série et on cherche le milieu.' },
          { a: D((r[0] + r[n - 1]) / 2), m: 'C\'est le milieu entre la plus petite et la plus grande valeur. La médiane dépend des rangs de toutes les valeurs.' },
          { a: [D((n + 1) / 2), D(n / 2)], m: 'As-tu donné un rang ? Il indique la place de la médiane : cherche la valeur qui occupe cette place.' }
        ];
      };
      const secteur = (nom) => (secteurs(q).find((x) => x[0] === nom) || [0, 0])[1];
      const cites = [...s.matchAll(/« ([^»]+) »/g)].map((m) => m[1].trim());
      switch (t) {
        case 'Calcul de la moyenne d\'une série': case 'Moyenne de 5 notes': {
          const a = /\$\$/.test(s) ? serie(q) : N, z = a[a.length - 1];
          return ([{ a: String(som(a)), m: SOMME },
            { a: M(som(a) - z + z / a.length), m: 'Seule la dernière valeur a été divisée. Sur la calculatrice, écris la somme entre parenthèses, ou appuie sur « = » avant de diviser.' },
            { a: D(med(a)), m: 'C\'est la médiane, le milieu de la série rangée. Pour la moyenne, additionne toutes les valeurs, puis partage.' },
            { a: M((a[0] + z) / 2), m: 'As-tu utilisé seulement deux des valeurs ? Toutes comptent dans la moyenne.' }]);
        }
        case 'Note manquante pour une moyenne cible': case 'Défi : Note nécessaire pour atteindre une moyenne': {
          const [a, b, c, m] = [...s.matchAll(/\$(\d+)\$/g)].map((x) => +x[1]), S = a + b + c;
          return [{ a: String(m), m: 'C\'est la moyenne visée. Une seule note égale à cette moyenne ne suffit pas toujours : compare les totaux de points.' },
            { a: String(3 * m - S), m: 'Tu as calculé le total visé pour trois notes. Avec la nouvelle, combien y en a-t-il ?' },
            { a: String(4 * m), m: 'C\'est le total de points à atteindre. Une partie est déjà obtenue.' },
            { a: String(S), m: 'C\'est le total déjà obtenu. Compare-le au total qu\'il faut atteindre.' },
            { a: M(S / 3), m: 'C\'est la moyenne actuelle. Cherche le total de points nécessaire pour quatre notes.' }];
        }
        case 'Lire un diagramme circulaire': case 'Défi : secteur dont l\'angle n\'est pas indiqué': {
          const n = N[0], cache = /^Défi/.test(t), d = cache ? 360 - som(secteurs(q).map((x) => x[1])) : secteur(cites[0]);
          return [{ a: String(d), m: 'C\'est l\'angle du secteur, en degrés. On demande un nombre d\'élèves.' },
            { a: M(d * n / 100), m: 'Tu as traité l\'angle comme un pourcentage. Le disque entier mesure $360^\\circ$, pas $100$.' },
            { a: D(n - d * n / 360), m: 'C\'est le nombre d\'élèves qui ont donné une autre réponse. Relis la question.' },
            { a: M(d / n), m: 'Tu as divisé l\'angle par l\'effectif total. Cherche plutôt quelle fraction du disque ce secteur occupe.' },
            ...(cache ? [{ a: String(360 - d), m: 'C\'est la somme des angles connus. Il reste à trouver celui qui manque pour faire un tour complet.' }] : [])];
        }
        case 'Médiane d\'une série d\'effectif impair': case 'Médiane d\'une série d\'effectif pair': return (liste(serie(q)));
        case 'Médiane sur un diagramme en bâtons': case 'Médiane à partir d\'un diagramme en bâtons': case 'Médiane sur un diagramme en bâtons : effectifs cumulés': case 'Médiane à partir d\'un tableau d\'effectifs':
          return (tab(...effectifs(q)));
        case 'Défi : médiane sur un diagramme en bâtons complété': {
          const [v, e] = effectifs(q), f = deplie(v, e), [x, y] = N.slice(-2), w = [...new Set(tri([...f, x, y]))];
          return ([{ a: D(med(f)), m: 'C\'est la médiane avant l\'arrivée des deux élèves absents. Ajoute leurs notes, puis cherche de nouveau le milieu.' }]
            .concat(tab(w, w.map((k) => [...f, x, y].filter((z) => z === k).length))));
        }
        case 'Pour aller plus loin : étendue d\'une série': {
          const a = serie(q), r = tri(a), n = a.length;
          return [{ a: String(r[n - 1]), m: 'C\'est la plus grande valeur. L\'étendue est un écart : compare-la à la plus petite.' },
            { a: String(r[0]), m: 'C\'est la plus petite valeur. L\'étendue est l\'écart entre les deux valeurs extrêmes.' },
            { a: String(Math.abs(a[n - 1] - a[0])), m: 'C\'est l\'écart entre la première et la dernière valeur de la liste. La série n\'est pas rangée : cherche les valeurs extrêmes.' },
            { a: String(r[n - 1] + r[0]), m: 'Tu as additionné les deux valeurs extrêmes. L\'étendue est leur différence.' },
            { a: [...M(moy(a)), D(med(a))], m: 'C\'est un indicateur de position. L\'étendue mesure un écart, entre les deux valeurs extrêmes.' }];
        }
        case 'Calculer l\'angle d\'un secteur': {
          const n = N[0], L1 = q.statement.split('\n').filter((l) => /^\|/.test(l)).map((l) => l.split('|').slice(2, -1).map((x) => x.trim())), e = +L1[2][L1[0].indexOf(cites[0])];
          return [{ a: String(e), m: 'C\'est l\'effectif. L\'angle lui est proportionnel : cherche combien de degrés correspondent à une personne.' },
            { a: M(e / n * 100), m: 'C\'est la fréquence en pourcentage. Le disque entier mesure $360^\\circ$, pas $100$.' },
            { a: D(360 - 360 * e / n), m: 'C\'est l\'angle de tout le reste du disque. Relis la question.' },
            { a: D(360 / n), m: 'C\'est l\'angle pour une seule personne. Combien ont donné cette réponse ?' },
            { a: M(360 / e), m: 'Tu as divisé $360$ par l\'effectif de cette réponse. On partage le disque entre toutes les personnes interrogées.' }];
        }
        case 'Moyenne avec coefficients d\'évaluation': {
          const l = [...s.matchAll(/coef (\d+)\) : \$(\d+)\$/g)]; return pond(l.map((m) => +m[2]), l.map((m) => +m[1]), 'coefficients');
        }
        case 'Moyenne pondérée par des coefficients': {
          const l = [...s.matchAll(/\$(\d+)\$ \(coefficient \$(\d+)\$\)/g)]; return pond(l.map((m) => +m[1]), l.map((m) => +m[2]), 'coefficients');
        }
        case 'Moyenne pondérée par les effectifs': {
          const l = [...s.matchAll(/Note (\d+) : (\d+)/g)]; return pond(l.map((m) => +m[1]), l.map((m) => +m[2]), 'effectifs');
        }
        case 'Moyenne pondérée par des effectifs': {
          const l = [...s.matchAll(/(\d+) élèves ont eu (\d+)/g)]; return pond(l.map((m) => +m[2]), l.map((m) => +m[1]), 'effectifs');
        }
        case 'Moyenne à partir de fréquences': {
          const [v, f] = effectifs(q), S = som(v.map((x, i) => x * f[i]));
          return [{ a: String(S), m: 'C\'est la somme des produits. Les fréquences sont en pourcentage : par quel nombre faut-il diviser ?' },
            { a: M(moy(v)), m: 'Tu as fait la moyenne des valeurs sans tenir compte des fréquences : elles ne sont pas toutes aussi courantes.' },
            { a: M(S / v.length), m: 'Tu as divisé par le nombre de colonnes. On divise par la somme des fréquences.' }];
        }
        case 'Pour aller plus loin : comparer la dispersion de deux séries':
          return [{ a: /grande étendue indique/, m: 'Les étendues sont bien calculées, mais une grande étendue veut dire que les notes sont très éloignées les unes des autres.' },
            { a: /meilleure note/, m: 'Une seule note ne dit pas si les résultats sont réguliers. Il faut regarder l\'écart entre les notes.' },
            { a: /ne peut pas conclure/, m: 'La régularité dépend de l\'écart entre les notes, pas de leur moyenne. Compare les étendues.' }];
        case 'Interpréter une médiane':
          return [{ a: String((N[0] - 1) / 2), m: 'Tu as compté les élèves placés après la médiane. La note médiane elle-même convient-elle ?' },
            { a: D(N[0] / 2), m: 'Un nombre d\'élèves est entier. Imagine les notes rangées : quel est le rang de celle du milieu ?' },
            { a: String(N[1]), m: 'C\'est la valeur de la médiane, une note. On demande un nombre d\'élèves.' },
            { a: String(N[0]), m: 'C\'est l\'effectif de toute la classe. La médiane sépare les notes en deux moitiés.' }];
        case 'Comparer deux secteurs d\'un diagramme circulaire': case 'Retrouver l\'effectif total sur un diagramme circulaire': {
          const e = N[0], d = secteur(cites[0]);
          if (/total/.test(t)) return ([{ a: M(e * d / 360), m: 'Tu as pris une fraction de l\'effectif donné. Or c\'est lui qui est une partie du total : le résultat doit être plus grand.' },
            { a: M(360 / e), m: 'Tu as divisé $360$ par l\'effectif du secteur, mais ces élèves n\'occupent pas tout le disque.' },
            { a: M(d / e), m: 'C\'est l\'angle qui représente un élève. Combien de fois tient-il dans le disque entier ?' },
            { a: M(e * 100 / d), m: 'Tu as traité l\'angle comme un pourcentage. Le disque entier mesure $360^\\circ$.' }]);
          const f = secteur(cites[1]);
          return [{ a: String(f), m: 'C\'est l\'angle du secteur, en degrés. On demande un nombre d\'élèves.' },
            { a: String(e), m: 'C\'est l\'effectif de l\'autre secteur. Compare les deux angles.' },
            { a: M(e * d / f), m: 'Le rapport des angles est à l\'envers : au plus grand angle correspond le plus grand effectif.' },
            { a: String(e + f - d), m: 'Tu as ajouté ou retiré la différence des angles. Les effectifs sont proportionnels aux angles : on multiplie ou on divise.' }];
        }
        case 'Défi : moyenne de deux groupes réunis': {
          const [a, x, b, y] = [...s.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]);
          return [{ a: M((x + y) / 2), m: 'Tu as fait la moyenne des deux moyennes. Ce n\'est juste que si les deux groupes ont le même effectif.' },
            { a: String(a * x + b * y), m: 'C\'est le total des points des deux classes. Il reste à le partager entre tous les élèves.' },
            { a: M((a * x + b * y) / 2), m: 'Tu as divisé le total des points par le nombre de classes. On divise par le nombre d\'élèves.' }];
        }
        case 'Défi : moyenne après une note supplémentaire': {
          const [n, m, x] = [...s.matchAll(/\$(\d+)\$/g)].map((k) => +k[1]);
          return [{ a: M((m + x) / 2), m: 'Tu as fait la moyenne de l\'ancienne moyenne et de la nouvelle note. L\'ancienne moyenne représente plusieurs notes : elle compte davantage.' },
            { a: M((n * m + x) / n), m: 'Le total des points est bon, mais il y a une note de plus : par combien faut-il diviser maintenant ?' },
            { a: [String(n * m + x), String(n * m)], m: 'C\'est un total de points. Pour une moyenne, il faut diviser par le nombre de notes.' },
            { a: M((m + x) / (n + 1)), m: 'Reviens au total des points : l\'ancienne moyenne ne remplace pas la somme des notes.' }];
        }
        case 'Défi : note nécessaire pour une moyenne visée': {
          const [a, ca, b, cb, cc, m] = [...s.matchAll(/\$([\d{},]+)\$/g)].map((k) => Number(k[1].replace(/[{}]/g, '').replace(',', '.'))), R = m * (ca + cb + cc) - a * ca - b * cb;
          return [{ a: D(R), m: `C'est le nombre de points qui manquent. Le dernier contrôle a pour coefficient $${cc}$ : chaque point y compte plusieurs fois.` },
            { a: D(3 * m - a - b), m: 'Tu n\'as pas tenu compte des coefficients. Multiplie chaque note par le sien, et compte la somme des coefficients.' },
            { a: D(m), m: 'C\'est la moyenne visée. Compare le total de points nécessaire et le total déjà obtenu.' },
            { a: D(m * (ca + cb + cc)), m: 'C\'est le total de points à atteindre. Une partie est déjà obtenue.' }];
        }
        case 'Défi : médiane après ajout d\'une valeur': {
          const a = serie(q), x = N[N.length - 1];
          return ([{ a: String(med(a)), m: 'C\'est la médiane avant l\'ajout. Place la nouvelle valeur dans la série rangée, puis cherche de nouveau le milieu.' }].concat(liste([...a, x])));
        }
        case 'Défi : moyenne à partir d\'un diagramme circulaire': {
          const l = [...lab(q).matchAll(/(\d+) [^\d:;.]+ : (\d+)°/g)].map((m) => [+m[1], +m[2]]), S = som(l.map(([v, d]) => v * d));
          return [{ a: M(moy(l.map((x) => x[0]))), m: 'Tu as fait la moyenne des valeurs sans tenir compte des angles : un grand secteur compte plus qu\'un petit.' },
            { a: String(S), m: 'C\'est la somme des produits. Il reste à diviser par la somme des angles.' },
            { a: M(S / l.length), m: 'Tu as divisé par le nombre de secteurs. On divise par la somme des angles.' },
            { a: M(S / 100), m: 'Les angles ne sont pas des pourcentages : leur somme vaut $360$, pas $100$.' }];
        }
        default: return [];
      }
      };
      return uniq(toutes(), q.answer);
    },

    familles_4D1() {
      return {
        1: [
          () => { // rang de la médiane
            const n = rnd(9, 40), h = Math.floor(n / 2), imp = n % 2 === 1, [c, d] = pick([['les temps', 'coureuses'], ['les tailles', 'joueurs de basket'], ['les prix', 'articles d\'un magasin'], ['les âges', 'membres d\'un club'], ['les masses', 'colis']]);
            const un = (k) => `la ${k}e valeur`, deux = (k) => `la moyenne de la ${k}e et de la ${k + 1}e valeur`;
            const cote = (k) => `Compte les valeurs placées avant la ${k}e, puis celles placées après : y en a-t-il autant de chaque côté ?`, paire = (k) => `Compte les valeurs placées avant la ${k}e, puis celles placées après la ${k + 1}e : y en a-t-il autant de chaque côté ?`;
            const faux = imp ? [[un(h), cote(h)], [un(h + 2), cote(h + 2)], [deux(h), paire(h)], [deux(h + 1), paire(h + 1)]] : [[un(h), cote(h)], [un(h + 1), cote(h + 1)], [deux(h - 1), paire(h - 1)], [deux(h + 1), paire(h + 1)]];
            return qcm({
              title: 'Où se trouve la médiane ?', skill: 'Trouver le rang de la médiane',
              statement: `On a rangé dans l'ordre croissant ${c} de $${n}$ ${d}. Quelle est la médiane de cette série ?`, bon: imp ? un(h + 1) : deux(h),
              faux: [...melange(faux).slice(0, 2), ['la moyenne de la première et de la dernière valeur', 'C\'est le milieu entre les deux valeurs extrêmes. La médiane dépend des rangs : elle laisse autant de valeurs de chaque côté.'], ...faux],
              hint1: 'Le nombre de valeurs est-il pair ou impair ? Y a-t-il une seule valeur au milieu ?', hint2: imp ? `On met une valeur à part, au milieu : il en reste $${n - 1}$ à partager en deux moitiés.` : `$${n} \\div 2 = ${h}$ : chaque moitié contient $${h}$ valeurs.`,
              solution: imp ? `$${n}$ est impair : il y a une seule valeur au milieu.\n\n$\\dfrac{${n} + 1}{2} = ${h + 1}$. La médiane est la ${h + 1}e valeur : il y a $${h}$ valeurs avant et $${h}$ après.` : `$${n}$ est pair : le milieu tombe entre deux valeurs.\n\nChaque moitié contient $${h}$ valeurs. La coupure passe entre la ${h}e et la ${h + 1}e : la médiane est leur moyenne.`
            });
          },
          () => { // contrôler une moyenne annoncée
            const [c, a, b, u] = pick([['Voici les âges, en années, de cinq joueuses d\'une équipe.', 17, 34, 'ans'], ['Voici les prix, en euros, de cinq places de concert.', 14, 48, '€'], ['Voici le nombre de pages lues chaque jour pendant cinq jours.', 12, 45, 'pages'], ['Voici les durées, en minutes, de cinq trajets en train.', 25, 70, 'min'], ['Voici les masses, en kilogrammes, de cinq valises.', 9, 23, 'kg']]);
            const v = cherche(() => tire(Array.from({ length: b - a + 1 }, (_, i) => a + i), 5), (l) => som(l) % 5 === 0 && Math.max(...l) - Math.min(...l) >= 7 && moy(l) !== Math.max(...l) && moy(l) !== Math.min(...l));
            const m = moy(v), mx = Math.max(...v), mn = Math.min(...v), S = som(v), bas = mn - rnd(1, 4), haut = mx + rnd(1, 9), w = (x) => `$${x}$ ${u}`;
            return qcm({
              title: 'Laquelle peut être la moyenne ?', skill: 'Contrôler une moyenne sans la calculer',
              statement: `${c}\n\n$$${suite(v)}$$\n\nUne seule de ces réponses peut être leur moyenne. Laquelle ? Essayer de répondre sans calculer.`, bon: w(m),
              faux: melange([[w(S), 'C\'est la somme des cinq valeurs. La moyenne s\'obtient en partageant cette somme.'], [w(bas), 'Toutes les valeurs dépassent ce nombre. Un partage égal peut-il donner moins que la plus petite valeur ?'], [w(haut), 'Aucune valeur n\'atteint ce nombre. Un partage égal peut-il donner plus que la plus grande valeur ?'], [w(mx), 'C\'est la plus grande valeur. Pour que la moyenne lui soit égale, il faudrait que toutes les valeurs soient aussi grandes.'], [w(mn), 'C\'est la plus petite valeur. Pour que la moyenne lui soit égale, il faudrait que toutes les valeurs soient aussi petites.']]),
              hint1: 'Quelle est la plus petite valeur ? Et la plus grande ? Où la moyenne se place-t-elle ?', hint2: `La moyenne est comprise entre $${mn}$ et $${mx}$.`,
              solution: `Les valeurs vont de $${mn}$ à $${mx}$ et ne sont pas toutes égales : la moyenne est strictement comprise entre ces deux nombres. Seule la réponse ${w(m)} convient.\n\nOn vérifie : $\\dfrac{${S}}{5} = ${m}$.`
            });
          },
          () => { // au plus, au moins : lire plusieurs bâtons
            const [phrase, mot, axe] = pick([['ont lu', 'livre', 'livres lus'], ['ont vu', 'film', 'films vus'], ['ont joué', 'match', 'matchs joués'], ['ont fait', 'sortie', 'sorties faites']]), k = rnd(1, 3), sens = pick(['au plus', 'au moins', 'moins de', 'plus de']);
            const val = [0, 1, 2, 3, 4], ok = (x, s = sens) => ({ 'au plus': x <= k, 'au moins': x >= k, 'moins de': x < k, 'plus de': x > k }[s]);
            const e = cherche(() => val.map(() => rnd(1, 8)), (l) => { const z = som(val.filter((x) => ok(x)).map((x) => l[x])); return som(l) <= 28 && new Set(l).size >= 4 && 2 * z !== som(l) && z !== l[k] && som(l) - z !== l[k]; }), S = (f) => som(val.filter(f).map((x) => e[x])), A = S((x) => ok(x));
            const seul = val.filter((x) => ok(x)).length === 1, autre = { 'au plus': 'moins de', 'moins de': 'au plus', 'au moins': 'plus de', 'plus de': 'au moins' }[sens], mots = mot === 'match' ? 'matchs' : pl(2, mot), W = `${k} ${k > 1 ? mots : mot}`;
            return exo({
              title: '« Au plus », « au moins » sur un diagramme', skill: 'Additionner des effectifs lus sur un diagramme',
              statement: `Ce diagramme donne le nombre de ${axe} pendant les vacances par les élèves d'un groupe.${barres({ noms: val.map(String), valeurs: e, pas: 2, axe: 'Nombre d\'élèves' })}En bas, on lit le nombre de ${mots} ; à gauche, le nombre d'élèves.\n\nCombien d'élèves ${phrase} **${sens} $${k}$ ${k > 1 ? mots : mot}** ?`, answer: String(A),
              hint1: 'Quelles valeurs, en bas du diagramme, conviennent ?', hint2: `La valeur $${k}$ est-elle comprise dans « ${sens} ${W} » ? Additionne ensuite les effectifs des valeurs qui conviennent.`,
              solution: `« ${sens[0].toUpperCase()}${sens.slice(1)} ${W} » : ${seul ? 'la seule valeur qui convient est' : 'les valeurs qui conviennent sont'} ${G.atelier.liste(val.filter((x) => ok(x)).map((x) => `$${x}$`))}.\n\n${seul ? `Le bâton correspondant donne $${A}$ élèves.` : `On additionne leurs effectifs : $${val.filter((x) => ok(x)).map((x) => e[x]).join(' + ')} = ${A}$ élèves.`}`,
              fautes: [{ a: String(S((x) => ok(x, autre))), m: sens === 'au plus' || sens === 'au moins' ? `« ${sens[0].toUpperCase()}${sens.slice(1)} ${W} » : la valeur $${k}$ convient-elle ? Relis l'expression.` : `« ${sens[0].toUpperCase()}${sens.slice(1)} ${W} » : la valeur $${k}$ elle-même convient-elle ? Relis l'expression.` },
                { a: String(som(e) - A), m: 'Ce sont les élèves qui ne conviennent pas. De quel côté du diagramme faut-il compter ?' },
                { a: String(som(e)), m: 'C\'est l\'effectif de tout le groupe. Certaines valeurs ne conviennent pas.' },
                { a: String(e[k]), m: `C'est l'effectif de la seule valeur $${k}$. Cherche toutes les valeurs qui conviennent.` }]
            });
          }
        ],
        2: [
          () => { // moyenne des moyennes, sans calcul
            const cas = rnd(0, 2), [petit, grand] = [rnd(4, 10), rnd(18, 30)], g = cas === 1 ? Array(2).fill(rnd(5, 28)) : pick([[petit, grand], [grand, petit]]);
            const [txtG, quoi, a, b, u] = pick([
              [(x, y, m, p) => `Dans un club de judo, les $${x}$ filles ont en moyenne $${m}$ ans et les $${y}$ garçons ont en moyenne $${p}$ ans.`, 'l\'âge moyen des membres de ce club', 9, 16, ' ans'],
              [(x, y, m, p) => `Une libraire vend $${x}$ romans à $${m}$ € en moyenne et $${y}$ bandes dessinées à $${p}$ € en moyenne.`, 'le prix moyen de tous ces livres', 7, 19, ' €'],
              [(x, y, m, p) => `À un tournoi, les $${x}$ joueurs débutants marquent en moyenne $${m}$ points, et les $${y}$ joueurs confirmés en marquent en moyenne $${p}$.`, 'la moyenne de tous les joueurs réunis', 6, 24, ' points'],
              [(x, y, m, p) => `Un verger a $${x}$ pommiers, qui donnent en moyenne $${m}$ kg de fruits, et $${y}$ poiriers, qui en donnent en moyenne $${p}$ kg.`, 'la récolte moyenne par arbre', 20, 60, ' kg']
            ]);
            const deb = /joueurs/.test(txtG(1, 2, 3, 4)); let [m, p] = cherche(() => [rnd(a, b), rnd(a, b)], ([x, y]) => x !== y && (x + y) % 2 === 0 && Math.abs(x - y) >= 4 && (!deb || x < y));
            const mi = (m + p) / 2, M = (g[0] * m + g[1] * p) / (g[0] + g[1]), k = M < mi ? 0 : M === mi ? 1 : 2, R = Math.round(M * 10) / 10, X = [0, 1, 2].map((i) => (i === 1 ? `exactement $${mi}$${u}` : `${i ? 'plus' : 'moins'} de $${mi}$${u}`));
            const grd = g[0] === g[1] ? 'Compare les deux effectifs : l\'un des deux groupes compte-t-il plus que l\'autre ?' : 'Compare les deux effectifs : quel groupe tire la moyenne vers lui ?';
            return qcm({
              title: 'Réunir deux groupes, sans calculer', skill: 'Prévoir une moyenne pondérée',
              statement: `${txtG(g[0], g[1], m, p)}\n\nQuel${/^la /.test(quoi) ? 'le' : ''} est ${quoi} ? Répondre sans poser de calcul.`, bon: X[k],
              faux: [0, 1, 2].filter((i) => i !== k).map((i) => [X[i], i === 1 ? 'Tu as fait la moyenne des deux moyennes. Ce n\'est juste que si les deux groupes ont le même effectif.' : grd]),
              hint1: `$${mi}$ est le milieu entre $${m}$ et $${p}$. Les deux groupes comptent-ils autant ?`, hint2: g[0] === g[1] ? 'Les deux groupes ont le même effectif.' : `Le groupe de $${Math.max(...g)}$ compte beaucoup plus que celui de $${Math.min(...g)}$.`,
              solution: `Le milieu entre $${m}$ et $${p}$ est $${mi}$. ${g[0] === g[1] ? 'Les deux groupes ont le même effectif : ils comptent autant, et la moyenne est exactement ce milieu.' : `Le groupe de $${Math.max(...g)}$ est le plus nombreux : la moyenne est plus proche de $${g[0] > g[1] ? m : p}$ que de $${g[0] > g[1] ? p : m}$.`} C'est donc ${X[k]}.\n\nOn vérifie : $${g[0]} \\times ${m} + ${g[1]} \\times ${p} = ${g[0] * m + g[1] * p}$ et $\\dfrac{${g[0] * m + g[1] * p}}{${g[0] + g[1]}} ${Math.abs(R - M) < 1e-9 ? '=' : '\\approx'} ${nb(R)}$.`
            });
          },
          () => { // retrouver une valeur avec la médiane
            const n = pick([6, 8]), h = n / 2, i = h - rnd(0, 1), j = i === h ? h - 1 : h, [c, a, f] = pick([['les temps, en minutes, mis par des élèves pour résoudre une énigme', 4], ['les longueurs, en centimètres, de poissons pêchés', 12, 1], ['les nombres de points marqués à chaque match', 20], ['les âges, en années, des membres d\'une chorale', 15]]);
            const v = cherche(() => { const l = [a + rnd(0, 6)]; while (l.length < n) l.push(l[l.length - 1] + rnd(1, 6)); return l; }, (l) => l[h] - l[h - 1] >= 3 && 2 * l[i] !== l[j] + (i === h ? l[h + 1] : l[h - 2])), x = v[i], y = v[j], m = (x + y) / 2, vois = i === h ? v[h + 1] : v[h - 2]; // voisine de la valeur cachée
            return exo({
              title: 'Une valeur cachée, la médiane connue', skill: 'Utiliser la définition de la médiane',
              statement: `Voici ${c}, ${f ? 'rangées' : 'rangés'} dans l'ordre croissant. ${f ? 'L\'une d\'elles est cachée et notée' : 'L\'un d\'eux est caché et noté'} $x$.\n\n$$${v.map((z, k) => (k === i ? 'x' : z)).join(' ~;~ ')}$$\n\nLa médiane de cette série est $${nb(m)}$. Combien vaut $x$ ?`, answer: String(x),
              hint1: `Il y a $${n}$ valeurs : quelles sont les deux valeurs du milieu ?`, hint2: `La médiane est la moyenne de $x$ et de $${y}$.`,
              solution: `Il y a $${n}$ valeurs. La médiane est la moyenne de la ${h}e et de la ${h + 1}e : ce sont $${i < j ? 'x' : y}$ et $${i < j ? y : 'x'}$.\n\nLeur somme vaut donc $2 \\times ${nb(m)} = ${2 * m}$, et $x = ${2 * m} - ${y} = ${x}$.\n\nOn contrôle : la série reste bien rangée.`,
              fautes: [{ a: rep(m), m: `C'est la médiane. Elle est au milieu entre $x$ et une autre valeur : laquelle ?` }, { a: rep((m + y) / 2), m: 'Tu as fait la moyenne de la médiane et d\'une valeur du milieu. Ici, c\'est la médiane qui est la moyenne de deux valeurs.' }, { a: String(2 * m), m: 'C\'est la somme des deux valeurs du milieu. Il reste à retirer celle que tu connais.' }, { a: rep(2 * m - vois), m: 'Repère bien les deux valeurs du milieu : il doit y avoir autant de valeurs avant qu\'après.' }, { a: rep((y + vois) / 2), m: 'Tu as pris le milieu entre les deux valeurs voisines. L\'énoncé donne une autre information : la médiane.' }]
            });
          },
          () => { // choisir l'indicateur
            const N = rnd(18, 160), p = prenom(), X = ['la moyenne', 'la médiane', 'la valeur la plus fréquente', 'la plus grande valeur'];
            const [t, k, why] = pick([
              [`Une cantine a noté la quantité de pain mangée par $${N}$ élèves. Elle veut prévoir le total pour un collège de $${5 * rnd(50, 130)}$ élèves.`, 0, 'La moyenne donne la part de chacun si tout était partagé également. On la multiplie par le nombre d\'élèves pour estimer le total.'],
              [`Des amis ont dépensé des sommes différentes pendant un week-end. ${p.nom} veut calculer combien chacun aurait payé en partageant tout également.`, 0, 'Partager un total également, c\'est calculer une moyenne.'],
              [`${p.nom} a couru une course avec $${N}$ autres personnes. ${p.il === 'il' ? 'Il' : 'Elle'} veut savoir si son temps est dans la moitié la plus rapide.`, 1, 'La médiane sépare les temps rangés en deux moitiés : on compare son temps à la médiane.'],
              [`Une entreprise de $${N}$ personnes veut annoncer un salaire tel qu'une moitié du personnel gagne au moins cette somme, et l'autre moitié au plus.`, 1, 'C\'est la définition de la médiane : elle partage la série en deux moitiés.'],
              [`Un magasin connaît les tailles des $${N}$ T-shirts vendus ce mois-ci. ${p.nom} veut savoir quelle taille commander en plus grande quantité.`, 2, 'On regarde quelle taille revient le plus souvent.'],
              [`Un théâtre a noté le jour de venue de ses $${N}$ spectateurs. ${p.nom} veut savoir quel jour prévoir le plus de personnel.`, 2, 'On cherche le jour qui revient le plus souvent. On ne peut même pas calculer de moyenne avec des jours !'],
              [`$${N}$ camions doivent passer sous un pont. ${p.nom} connaît leurs hauteurs et veut savoir s'ils passeront tous.`, 3, 'Si le camion le plus haut passe, tous les autres passent aussi.'],
              [`${p.nom} connaît les tailles de $${N}$ visiteurs. ${p.il === 'il' ? 'Il' : 'Elle'} veut fabriquer une porte assez haute pour que personne ne se baisse.`, 3, 'Si la personne la plus grande passe sans se baisser, tout le monde passe.']]);
            const M = ['La moyenne partage un total également. Est-il question d\'un total ou d\'un partage dans cette situation ?', 'La médiane sépare la série rangée en deux moitiés. Est-il question d\'une moitié dans cette situation ?', 'Cette valeur est celle qui revient le plus souvent. Est-ce ce que l\'on cherche ici ?', 'Une seule valeur, la plus élevée, décide-t-elle de la réponse dans cette situation ?'];
            return qcm({
              title: 'Quel nombre répond à la question ?', skill: 'Choisir un indicateur', statement: `${t}\n\nQuel nombre ou quelle information faut-il chercher dans la série ?`, bon: X[k], faux: [0, 1, 2, 3].filter((i) => i !== k).map((i) => [X[i], M[i]]),
              hint1: 'Reformule la question : parle-t-on d\'un partage, d\'une moitié, d\'un cas courant ou d\'un cas extrême ?', hint2: ['Un total est réparti ou reconstitué.', 'La série est coupée en deux groupes de même effectif.', 'On cherche ce qui revient le plus.', 'Il faut que cela convienne à tous, sans exception.'][k],
              solution: `${why}\n\nIl faut chercher ${X[k]}.`
            });
          }
        ],
        3: [
          () => { // effet d'une modification
            const n = pick([5, 5, 7]), h = (n - 1) / 2, but = pick(['+0', '-0', '++', '--', '00']), sg = (x) => (x > 1e-9 ? '+' : x < -1e-9 ? '-' : '0');
            const [obj, un] = pick([['jeux', 'Le jeu'], ['livres', 'Le livre'], ['gâteaux', 'Le gâteau'], ['bouquets', 'Le bouquet']]);
            const [v, w, ph] = cherche(() => {
              const l = tri(tire(Array.from({ length: 34 }, (_, i) => i + 7), n)), z = [...l], r = Math.random();
              if (r < 0.25 && but[0] === but[1] && but !== '00') { const k = rnd(2, 5), s = but[0] === '+' ? 1 : -1; return [l, l.map((x) => x + s * k), `Tous les prix ${s > 0 ? 'augmentent' : 'baissent'} de $${k}$ €.`]; }
              if (but === '00') { const i = rnd(0, h - 1), j = rnd(h + 1, n - 1), k = rnd(2, 6), s = pick([1, -1]); z[i] += s * k; z[j] -= s * k; return [l, z, `${un} à $${l[i]}$ € ${s > 0 ? 'augmente' : 'baisse'} de $${k}$ €, et celui à $${l[j]}$ € ${s > 0 ? 'baisse' : 'augmente'} de $${k}$ €.`]; }
              const i = pick([0, h, n - 1, rnd(0, n - 1)]); z[i] = Math.max(2, l[i] + rnd(3, 30) * pick([1, -1])); return [l, z, `${un} à $${l[i]}$ € passe à $${z[i]}$ €.`];
            }, ([l, z]) => new Set(z).size === n && Math.min(...z) >= 2 && sg(som(z) - som(l)) + sg(med(z) - med(l)) === but);
            const mot = { '+': 'augmente', '-': 'baisse', 0: 'ne change pas' }, P = (c) => `La moyenne ${mot[c[0]]}, la médiane ${mot[c[1]]}.`;
            const faux = melange(['+0', '-0', '++', '--', '00', '0' + pick(['+', '-'])].filter((c) => c !== but)).map((c) => [P(c), c[0] !== but[0] && c[1] !== but[1] ? 'Les deux sont à revoir. Pour la moyenne, compare les totaux ; pour la médiane, range la nouvelle série.' : c[0] !== but[0] ? 'Tu as raison pour la médiane. Pour la moyenne, compare le total des prix avant et après.' : 'Tu as raison pour la moyenne. Pour la médiane, range la nouvelle série et cherche son milieu.']);
            const S = [som(v), som(w)], q2 = tri(w);
            return qcm({
              title: 'Un prix change : moyenne et médiane', skill: 'Prévoir l\'effet d\'un changement sur la moyenne et la médiane',
              statement: `Voici les prix, en euros, de $${n}$ ${obj}, rangés dans l'ordre croissant :\n\n$$${suite(v)}$$\n\n${ph} Que se passe-t-il ?`, bon: P(but), faux,
              hint1: 'La moyenne dépend du total. La médiane dépend seulement de la valeur du milieu, une fois la série rangée.', hint2: `Total avant : $${S[0]}$ € ; total après : $${S[1]}$ €. Range maintenant la nouvelle série.`,
              solution: `**Moyenne.** Le nombre de prix ne change pas. Le total ${S[0] === S[1] ? `reste égal à $${S[0]}$ €` : `passe de $${S[0]}$ € à $${S[1]}$ €`} : la moyenne ${mot[but[0]]}.\n\n**Médiane.** La nouvelle série rangée est $${q2.join('$ ; $')}$. La valeur du milieu ${v[h] === q2[h] ? `est toujours $${v[h]}$ €` : `passe de $${v[h]}$ € à $${q2[h]}$ €`} : la médiane ${mot[but[1]]}.`
            });
          },
          () => { // deux séries placées sur un axe
            const P = prenoms(2), eg = rnd(0, 1) === 1, serre = () => tri(tire([0, 1, 2, 3, 4, 5, 6], 5)), large = () => tri(tire(Array.from({ length: 17 }, (_, i) => i + 3), 5)), et = (l) => l[4] - l[0];
            const [a, b] = cherche(() => { const z = serre(), l2 = large(), c = eg ? Math.round((som(l2) - som(z)) / 5) : rnd(6, 12), l = [z.map((x) => x + c), l2]; return rnd(0, 1) ? l : l.reverse(); }, ([x, y]) => (eg ? som(x) === som(y) : Math.abs(som(x) - som(y)) >= 5) && Math.abs(et(x) - et(y)) >= 4 && med(x) !== med(y));
            const X = (v) => 12 + 15.4 * v, ligne = (l, y, c, nom) => T(17, y - 11, nom, { a: 'start', t: 14, g: 700, c, h: 1 }) + L(X(0), y, X(20), y, { c: C.gris, w: 1 }) + l.map((v) => point([X(v), y], c)).join('');
            const F = fig(`Deux séries de cinq notes placées sur un axe de 0 à 20. ${P[0].nom} : ${a.join(', ')}. ${P[1].nom} : ${b.join(', ')}.`,
              Array.from({ length: 21 }, (_, v) => L(X(v), v % 2 ? 100 : 22, X(v), 110, { c: v % 2 ? C.encre : C.gris, w: v % 2 ? 1 : 0.5 }) + (v % 2 ? '' : T(X(v), 128, v, { t: 13 }))).join('') + ligne(a, 44, C.bleu, P[0].nom) + ligne(b, 84, C.orange, P[1].nom) + L(X(0), 105, X(20), 105));
            const S = [a, b], lire = (l) => `$${l.join('$ ; $')}$`;
            const pool = () => {
              const i = rnd(0, 1), j = 1 - i, faussM = pick(S[i].filter((x) => x !== med(S[i]))), vm = pick([med(S[i]), faussM]), ve = pick([et(S[j]), S[j][4]]), k = rnd(0, 1), nbre = S[j].filter((x) => x >= med(S[i])).length;
              return [
              { t: `La médiane des notes ${P[i].de} est $${vm}$.`, v: vm === med(S[i]), p: `Les notes ${P[i].de} sont ${lire(S[i])} : la 3e est $${med(S[i])}$.` },
              { t: `${P[0].nom} et ${P[1].nom} ont la même moyenne.`, v: som(a) === som(b), p: `Les totaux sont $${som(a)}$ et $${som(b)}$, pour cinq notes chacun.` },
              { t: `L'étendue des notes ${P[j].de} est $${ve}$.`, v: ve === et(S[j]), p: `$${S[j][4]} - ${S[j][0]} = ${et(S[j])}$.` },
              { t: `Les notes ${P[k].de} sont plus étalées que celles ${P[1 - k].de}.`, v: et(S[k]) > et(S[1 - k]), p: `Les étendues sont $${et(a)}$ pour ${P[0].nom} et $${et(b)}$ pour ${P[1].nom}.` },
              { t: `Au moins trois notes ${P[j].de} sont supérieures ou égales à $${med(S[i])}$.`, v: nbre >= 3, p: `Parmi ses notes, ${lire(S[j])}, il y en a $${nbre}$.` },
              { t: `L'élève dont l'étendue est la plus ${pick(['grande', 'petite'])} a forcément la meilleure moyenne.`, v: false, p: 'L\'étendue mesure un écart, pas un niveau : elle ne permet pas de savoir qui a la meilleure moyenne.' }];
            };
            const choix = cherche(() => tire(pool(), 4), (l) => l.some((x) => x.v) && l.filter((x) => !x.v).length >= 1);
            return multi({
              titre: 'Pour aller plus loin : deux séries sur un axe', competence: 'Comparer deux séries', sujet: `${PLUS}\n\nChaque point est une note sur 20.${F}`, propositions: choix,
              indice: 'Lis d\'abord les cinq notes de chaque élève, dans l\'ordre.', indice2: 'Médiane : la 3e note. Étendue : la plus grande note moins la plus petite. Moyennes : compare les totaux.'
            });
          }
        ],
        4: [
          () => { // effectif caché
            const [obj, tete, ligne, lo, hi] = pick([['les notes d\'un groupe à un devoir', 'Note', 'Élèves', 7, 18], ['les âges des membres d\'un club', 'Âge (ans)', 'Membres', 10, 17], ['les buts d\'une équipe à chaque match', 'Buts', 'Matchs', 0, 6], ['la durée des morceaux d\'une liste de musique', 'Durée (min)', 'Morceaux', 2, 8]]);
            const { v, e, k, m } = cherche(() => { const V = tri(tire(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i), 4)), E = V.map(() => rnd(1, 9)); return { v: V, e: E, k: rnd(0, 3), m: moy(deplie(V, E)) }; },
              (d) => Number.isInteger(d.m * 2) && Math.abs(d.v[d.k] - d.m) > 1 && d.e[d.k] >= 2 && !d.e.some((x, i) => i !== d.k && x === d.e[d.k]) && ![d.e[d.k], d.e[d.k] * Math.abs(d.v[d.k] - d.m)].includes(som(d.e) - d.e[d.k]));
            const n = e[k], autres = som(e) - n, bas = som(v.map((x, i) => (i !== k && x < m ? (m - x) * e[i] : 0))), haut = som(v.map((x, i) => (i !== k && x > m ? (x - m) * e[i] : 0))), D = Math.abs(bas - haut), d = Math.abs(v[k] - m), sup = v[k] > m;
            return exo({
              title: 'Un effectif caché par une tache', skill: 'Utiliser une moyenne pour retrouver un effectif',
              statement: `Ce tableau donne ${obj}. Une tache cache un effectif.\n\n${tableau([[tete, ...v.map(String)], [ligne, ...e.map((x, i) => (i === k ? '?' : String(x)))]])}\n\nLa moyenne de la série est exactement $${nb(m)}$. Quel est l'effectif caché ?`, answer: String(n),
              hint1: 'Compare chaque valeur à la moyenne. Ce qui dépasse la moyenne doit compenser exactement ce qui manque.', hint2: `Sans la colonne cachée, il manque $${nb(bas)}$ au total sous la moyenne, et il y a $${nb(haut)}$ en trop au-dessus.`,
              solution: `On compare chaque valeur à la moyenne $${nb(m)}$, sans la colonne cachée.\n\n• Au-dessous, il manque en tout $${nb(bas)}$.\n• Au-dessus, il y a en tout $${nb(haut)}$ de trop.\n\nPour équilibrer, la valeur $${v[k]}$ doit ${sup ? 'apporter' : 'faire manquer'} $${nb(D)}$. Chaque fois qu'elle apparaît, elle est ${sup ? 'au-dessus' : 'au-dessous'} de la moyenne de $${nb(d)}$ : il en faut $${nb(D)} \\div ${nb(d)} = ${n}$.\n\nOn vérifie : la somme des valeurs est $${som(deplie(v, e))}$, l'effectif total est $${som(e)}$, et $\\dfrac{${som(deplie(v, e))}}{${som(e)}} = ${nb(m)}$.\n\nAutre méthode : on note $n$ l'effectif caché et on résout une équation.`,
              fautes: [{ a: String(autres), m: 'C\'est l\'effectif des autres colonnes. Il faut utiliser la moyenne pour trouver celui qui est caché.' }, { a: String(som(e)), m: 'C\'est l\'effectif total de la série. On demande seulement celui de la colonne tachée.' }, { a: rep(D), m: 'C\'est l\'écart total à compenser. Combien chaque valeur de la colonne cachée en compense-t-elle ?' }, { a: String(som(deplie(v, e)) - n * v[k]), m: 'C\'est la somme des valeurs connues. Compare-la à ce qu\'elle devrait être avec cette moyenne.' }]
            });
          },
          () => { // optimisation sous contraintes
            const n = pick([5, 5, 7]), h = (n - 1) / 2, [amis, obj, act] = pick([['amis', 'champignons', 'ont ramassé'], ['amies', 'coquillages', 'ont ramassé'], ['enfants', 'œufs en chocolat', 'ont trouvé'], ['pêcheurs', 'poissons', 'ont pris']]), nom = { 5: 'Cinq', 7: 'Sept' }[n];
            const f = amis === 'amies' ? 'e' : '', [m, M] = cherche(() => [rnd(3, 9), rnd(3, 12)], ([x, y]) => { const z = n * y - h - h * x; return z >= x + 3 && z <= 45 && y !== x && x !== n - 1 && (n === 5 || x > 3); }), S = n * M, x = S - h - h * m, dist = som(Array.from({ length: h }, (_, i) => i + 1)) + som(Array.from({ length: h }, (_, i) => m + i));
            return exo({
              title: 'La plus grande valeur possible', skill: 'Raisonner avec une moyenne et une médiane',
              statement: `${nom} ${amis} ${act} des ${obj}. Chacun${f} en a au moins un. La **médiane** des $${n}$ nombres est $${m}$ et leur **moyenne** est $${M}$.\n\n**Au maximum**, combien ${/^œ/.test(obj) ? 'd\'' : 'de '}${obj} une seule de ces personnes peut-elle avoir ?`, answer: String(x),
              hint1: 'Calcule le total. Pour que le plus grand nombre soit le plus grand possible, comment choisir les autres ?', hint2: `Le total est $${S}$. Range les $${n}$ nombres : celui du milieu vaut $${m}$, et ceux placés après lui valent au moins $${m}$.`,
              solution: `Le total est $${n} \\times ${M} = ${S}$. On range les $${n}$ nombres dans l'ordre croissant et on prend tous les autres **les plus petits possible**.\n\n• Les $${h}$ premiers valent au moins $1$ : on prend $1$.\n• Celui du milieu est la médiane : $${m}$.\n• ${h === 2 ? 'Le suivant vaut' : `Les $${h - 1}$ suivants valent`} au moins $${m}$ : on prend $${m}$.\n\nLe plus grand vaut alors $${S} - ${h} \\times 1 - ${h} \\times ${m} = ${x}$.\n\nLa série $${[...Array(h).fill(1), ...Array(h).fill(m), x].join('$ ; $')}$ convient, et on ne peut pas faire mieux.`,
              fautes: [{ a: String(S), m: `C'est le total. Les autres en ont aussi : chacun${f} en a au moins un.` }, { a: String(S - n + 1), m: 'Si tous les autres n\'en ont qu\'un, le nombre du milieu vaut $1$. La médiane donnée est-elle respectée ?' }, { a: String(S - (n - 1) * m), m: 'As-tu donné à tous les autres la valeur de la médiane ? Ceux placés avant elle peuvent avoir moins.' }, { a: String(S - h * m), m: `As-tu oublié ceux qui en ont le moins ? Chacun${f} en a au moins un.` }, { a: String(S - dist), m: 'Rien n\'oblige les nombres à être tous différents : plusieurs peuvent être égaux.' }, { a: String(S - m), m: 'Seul le nombre du milieu a été retiré du total. Que peuvent valoir les autres, au minimum ?' }]
            });
          },
          () => { // ajouter deux valeurs sans changer la médiane
            const n = pick([5, 7]), h = (n - 1) / 2, r = tri(tire(Array.from({ length: 30 }, (_, i) => i + 8), n)), m = r[h];
            const s = cherche(() => melange(r), (l) => l[h] !== m), bas = () => rnd(1, m - 1, r), haut = () => rnd(m + 1, m + 30, r);
            const V = [() => [bas(), haut()], () => [bas(), rnd(60, 90)], () => [m, haut()], () => [m, bas()]], F = [() => [bas(), bas()], () => [haut(), haut()], () => [haut(), rnd(60, 90)]];
            const k = rnd(1, 3), paires = cherche(() => [...tire(V, k).map((g) => [g(), true]), ...tire(F, 4 - k).map((g) => [g(), false])], (l) => l.every(([p]) => p[0] !== p[1]) && new Set(l.map(([p]) => tri(p).join())).size === 4);
            return multi({
              titre: 'Ajouter deux valeurs sans changer la médiane', competence: 'Raisonner sur la médiane',
              sujet: `Voici une série de $${n}$ valeurs :\n\n$$${suite(s)}$$\n\nOn lui ajoute deux valeurs.`, question: 'Quelles paires laissent la médiane inchangée ?',
              propositions: melange(paires).map(([p, v]) => { const l = tri(p), nv = med([...r, ...p]); return { t: `$${l[0]}$ et $${l[1]}$`, v, p: v ? (l.includes(m) ? `L'une des valeurs est égale à la médiane $${m}$ : le milieu reste $${m}$.` : `Une valeur de chaque côté de $${m}$ : le milieu reste $${m}$.`) : `Les deux valeurs sont ${l[0] > m ? 'plus grandes' : 'plus petites'} que $${m}$ : le milieu se décale, la médiane devient $${nv}$.` }; }),
              indice: 'Commence par ranger la série et par trouver sa médiane.', indice2: `La médiane est $${m}$. Où se placent les deux nouvelles valeurs par rapport à elle ?`
            });
          }
        ]
      };
    }
  });
})();
