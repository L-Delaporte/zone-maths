/**
 * 5D1 (5e, Statistiques) : erreurs fréquentes reconnues et exercices propres au chapitre.
 * ['fautes_' + id](exercice, outils) et ['familles_' + id]() : voir js/fautes.js et generateForChapter (js/generatorsCore.js).
 * Recalcul indépendant : scripts/tests/familles/5D1.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, nb, txt, frac, liste, pl, rep, exo, qcm, multi, tableau } = G.atelier;
  const { C, fig, barres, rect, polygone, L, T } = G.atelierFigures;
  const som = (l) => l.reduce((s, x) => s + x, 0), moy = (l) => som(l) / l.length;
  /** r entiers au moins égaux à 1, au hasard, de somme n */
  const parts = (n, r) => { const c = [0, ...tire(Array.from({ length: n - 1 }, (_, i) => i + 1), r - 1).sort((a, b) => a - b), n]; return c.slice(1).map((x, i) => x - c[i]); };
  const COUL = [C.bleu, C.orange, C.vert, C.violet, C.rouge];

  // ------------------------------------------------ figures
  const pt = (deg, R) => [R * Math.sin(deg * Math.PI / 180), -R * Math.cos(deg * Math.PI / 180)];
  /** Disque partagé en secteurs, à partir du haut, dans le sens des aiguilles d'une montre. P : [[nom, angle]] ; parts : traits de partage */
  const disque = (P, o) => {
    let a = 0, s = ''; const noms = [];
    P.forEach(([n, d], i) => {
      const N = Math.max(3, Math.ceil(d / 5));
      s += polygone([[0, 0], ...Array.from({ length: N + 1 }, (_, k) => pt(a + d * k / N, 78))], { fond: COUL[i], f: 0.3, c: COUL[i], w: 1.8 });
      const m = a + d / 2, [x, y] = pt(m, 90), cote = Math.abs(x) < 16 ? 'middle' : x > 0 ? 'start' : 'end';
      noms.push(T(x, y + (cote === 'middle' ? (y > 0 ? 12 : -2) : 5), n, { t: 14, a: cote, g: 700 }));
      if (o.angles) { const [u, v] = pt(m, 52); noms.push(T(u, v + 5, `${d}°`, { t: 13 })); }
      a += d;
    });
    if (o.parts) for (let k = 0; k < o.parts; k++) { const [x, y] = pt(360 * k / o.parts, 78); s += L(0, 0, x, y, { c: C.encre, w: 1 }); }
    return fig(o.dit, s + noms.join(''));
  };
  /** Tours de cubes posées sur une même ligne */
  const tours = (noms, v) => fig(`Tours de cubes. ${noms.map((n, i) => `${n} : ${v[i]} ${pl(v[i], 'cube')}`).join(' ; ')}.`,
    v.map((h, i) => Array.from({ length: h }, (_, k) => rect(12 + 60 * i, -20 * (k + 1), 36, 20, { fond: C.bleu, f: 0.35, w: 1.2 })).join('') + T(30 + 60 * i, 18, noms[i], { t: 13 })).join('') + L(0, 0, 60 * v.length, 0, { w: 2 }));

  // ------------------------------------------------ relire un ancien exercice
  const sansFig = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' '); // le cadre d'une figure contient aussi des nombres
  const att = (t, k) => (t.match(new RegExp(` ${k}="([^"]*)"`)) || ['', ''])[1];
  /** Noms et valeurs d'un diagramme en barres ou d'un graphique cartésien, d'après le tracé */
  const lire = (q) => {
    const textes = [...q.statement.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].map((m) => [att(m[1], 'text-anchor'), +att(m[1], 'y'), m[2]]);
    const g = textes.filter((t) => t[0] === 'end' && /^\d+$/.test(t[2])), [a, b] = [g[0], g[1]];
    if (!a || !b) return { v: [], noms: [], pas: 1 };
    const val = (y) => Math.round((+a[2] + (y + 4 - a[1]) * (b[2] - a[2]) / (b[1] - a[1])) * 2 / (b[2] - a[2])) * (b[2] - a[2]) / 2; // à la demi-graduation : le tracé est arrondi
    const rects = [...q.statement.matchAll(/<rect([^>]*)\/>/g)].map((m) => val(+att(m[1], 'y'))), pts = [...q.statement.matchAll(/<circle([^>]*)\/>/g)].map((m) => val(+att(m[1], 'cy')));
    const bas = textes.filter((t) => t[0] === 'middle');
    return { v: rects.length ? rects : pts, noms: bas.map((t) => t[2]), pas: b[2] - a[2] };
  };
  const RELEVES = [['8 h', '10 h', '12 h', '14 h', '16 h', '18 h'], [1, 2, 3, 4, 5, 6].map((k) => `semaine ${k}`), ['janvier', 'février', 'mars', 'avril', 'mai', 'juin'], ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], ['2015', '2017', '2019', '2021', '2023', '2025']];
  /** Rangs des relevés cités dans la question */
  const cites = (s) => { const f = (s.match(/\*\*([^*]*)\*\*/) || ['', ''])[1], l = RELEVES.find((r) => r.some((x) => f.includes(x))) || []; return l.map((x, i) => (new RegExp(`(^|[^\\d])${x}([^\\da-zé]|$)`).test(f) ? i : -1)).filter((i) => i >= 0); };
  /** Retire la bonne réponse et les nombres déjà expliqués */
  const net = (l, juste) => {
    const vu = new Set([String(juste).replace(/\s/g, '')]);
    return l.map((f) => (f.a instanceof RegExp ? f : { a: [].concat(f.a).map(String).filter((x) => /\d/.test(x) && !vu.has(x) && vu.add(x)), m: f.m })).filter((f) => f.a instanceof RegExp || f.a.length);
  };
  const SOMME = 'C\'est la somme de toutes les valeurs. Pour une moyenne, il reste à la partager en parts égales.';

  Object.assign(G, {
    fautes_5D1(q, o) {
      if (q.fautes && q._v && q._v.f) return []; // les erreurs sont déjà décrites par l'exercice
      const s = sansFig(q), N = o.nombres(s), t = q.title, D = (x, k = 2) => o.decimal(x, k), juste = Number(String(q.answer || '').replace(',', '.'));
      const M = (x) => [D(x, 1), D(x, 2), D(x, 3)], PAS = (f) => (f.pas === juste ? '' : ` Sur l'axe vertical, on avance de $${f.pas}$ en $${f.pas}$.`);
      const moyenne = (l) => {
        const S = som(l), n = l.length, nul = l.filter((x) => x === 0).length, tri = l.slice().sort((a, b) => a - b), mil = (tri[Math.floor((n - 1) / 2)] + tri[Math.floor(n / 2)]) / 2;
        return [
          { a: D(S), m: SOMME },
          ...(nul ? [{ a: M(S / (n - nul)), m: 'Tu n\'as pas compté les valeurs égales à $0$. Elles ne changent pas la somme, mais elles comptent dans le nombre de valeurs.' }] : []),
          { a: [...M(S / (n - 1)), ...M(S / (n + 1))], m: 'As-tu bien compté les valeurs ? La somme se divise par le nombre de valeurs de la liste.' },
          { a: M((tri[0] + tri[n - 1]) / 2), m: 'C\'est le milieu entre la plus petite et la plus grande valeur. La moyenne tient compte de toutes les valeurs.' },
          { a: M(mil), m: 'C\'est ce qu\'on trouve au milieu de la liste rangée. Pour la moyenne, on additionne toutes les valeurs, puis on partage.' }
        ];
      };
      const toutes = () => {
        switch (t) {
          case 'Lire un diagramme en barres': case 'Lire un graphique cartésien': {
            const f = lire(q), b = /barres/.test(t);
            return [
              ...f.v.map((v, i) => ({ a: D(v), m: b ? `C'est la hauteur d'une autre barre, « ${f.noms[i]} ». Relis le nom demandé, sous l'axe horizontal.` : `C'est la valeur d'un autre point${String(f.noms[i]).includes(D(juste)) ? '' : `, celui de « ${f.noms[i]} »`}. Pars du bon relevé sur l'axe horizontal.` })),
              { a: D(juste / f.pas), m: `Tu as compté les graduations. Chacune vaut plus que $1$.${PAS(f)}` },
              ...(b ? [{ a: D(som(f.v)), m: 'C\'est l\'effectif total. On demande l\'effectif d\'une seule catégorie.' }] : [])
            ];
          }
          case 'Retrouver un effectif manquant':
            return [{ a: D(N[1] + N[2]), m: 'C\'est l\'effectif des deux langues déjà connues. On cherche ceux qui restent.' }, { a: [D(N[0] - N[1]), D(N[0] - N[2])], m: 'Tu n\'as retiré qu\'un seul des deux groupes connus de l\'effectif total.' }, { a: D(som(N.slice(0, 3))), m: 'Tu as tout additionné. L\'effectif total contient déjà les trois groupes.' }];
          case 'Calcul de l\'effectif total':
            return [{ a: [D(N[0] + N[1]), D(N[1] + N[2]), D(N[0] + N[2])], m: 'Tu as réuni seulement deux des trois groupes. L\'effectif total les compte tous.' }, { a: N.slice(0, 3).map((x) => D(x)), m: 'C\'est l\'effectif d\'un seul groupe. L\'effectif total réunit tous les groupes.' }];
          case 'Lecture d\'un effectif maximal':
            return [{ a: D(som(N)), m: 'C\'est l\'effectif total. On demande l\'effectif d\'un seul sport, le plus pratiqué.' }, { a: N.map((x) => D(x)), m: 'C\'est l\'effectif d\'un autre sport. Compare-le à tous les autres nombres de la liste.' }];
          case 'Repérer un maximum sur un graphique cartésien':
            return [{ a: /./, m: 'À ce relevé, le point n\'est pas le plus haut du graphique. Compare la hauteur de tous les points.' }];
          case 'Comparer deux valeurs sur un graphique cartésien': {
            const f = lire(q), [i, j] = cites(s), x = f.v[i], y = f.v[j];
            return x === undefined || y === undefined ? [] : [{ a: [D(x), D(y)], m: 'C\'est l\'une des deux valeurs lues sur le graphique. Un écart se calcule avec les deux.' }, { a: D(x + y), m: 'Tu as additionné les deux valeurs. Un écart est une différence.' }, { a: D(juste / f.pas), m: `Tu as compté les graduations entre les deux points. Chacune vaut plus que $1$.${PAS(f)}` }];
          }
          case 'Évolution lue sur un graphique cartésien': {
            const f = lire(q), d = f.v.slice(1).map((y, i) => y - f.v[i]), hausses = d.filter((x) => x > 0), baisses = d.filter((x) => x < 0).map((x) => -x);
            return [
              { a: hausses.map((x) => D(x)), m: 'C\'est bien une hausse entre deux relevés qui se suivent, mais il y en a une plus forte.' },
              { a: baisses.map((x) => D(x)), m: 'C\'est ce qu\'on trouve pour une baisse. On cherche seulement les endroits où la ligne monte.' },
              { a: D(Math.max(...f.v) - Math.min(...f.v)), m: 'C\'est l\'écart entre le point le plus haut et le point le plus bas. On demande deux relevés qui se suivent.' },
              { a: f.v.map((x) => D(x)), m: 'C\'est une valeur lue sur le graphique. Une hausse est une différence entre deux valeurs.' },
              { a: D(juste / f.pas), m: `Tu as compté les graduations. Chacune vaut plus que $1$.${PAS(f)}` }
            ];
          }
          case 'Repérer la plus forte hausse sur un graphique cartésien':
            return [{ a: /./, m: 'Entre ces deux relevés, la ligne baisse, reste au même niveau, ou monte moins fort qu\'ailleurs. Calcule chaque différence de hauteur.' }];
          case 'Moyenne de valeurs lues sur un graphique': return moyenne(lire(q).v);
          case 'Calculer une moyenne': case 'Calculer une moyenne en contexte': {
            const l = (s.match(/\$([^$]*;[^$]*)\$/) || ['', ''])[1].split('\\;').map((x) => x.replace(/[{}\s]/g, '').replace(',', '.')).filter((x) => /\d/.test(x)).map(Number);
            return moyenne(l);
          }
          case 'Moyenne d\'une liste de valeurs': return moyenne(N);
          case 'Trouver l\'erreur : moyenne avec un zéro':
            return [{ a: ['1', '2', '3'], m: 'Refais le calcul de cette ligne. Est-elle juste ? Ou l\'erreur vient-elle d\'une ligne placée avant ?' }];
          case 'Corriger l\'erreur : moyenne avec un zéro': {
            const fin = o.nombres(s.split(/\*\*Ligne \d\*\*/).pop().split('\n')[0]).pop();
            return [{ a: D(fin), m: 'C\'est le résultat du travail proposé, et il contient une erreur. Vérifie les lignes l\'une après l\'autre.' }, { a: D(som(N.slice(1, 5))), m: SOMME }];
          }
          case 'Effectif total à partir d\'un diagramme': {
            const f = lire(q), S = som(f.v);
            return [{ a: f.v.map((x) => D(S - x)), m: 'As-tu oublié une barre ? L\'effectif total réunit toutes les catégories du diagramme.' }, { a: D(f.v.length), m: 'C\'est le nombre de catégories. Chaque barre représente plusieurs réponses : lis sa hauteur.' }, { a: D(Math.max(...f.v)), m: 'C\'est la hauteur de la plus grande barre. L\'effectif total réunit toutes les barres.' }, { a: D(S / f.pas), m: `Tu as compté les graduations. Chacune vaut plus que $1$.${PAS(f)}` }];
          }
          case 'Choisir une représentation':
            return [{ a: /circulaire/, m: 'Un diagramme circulaire montre les parts d\'un tout. Ici, est-ce la part de chacun dans un total qu\'on veut montrer ?' }, { a: /barres/, m: 'Un diagramme en barres sert à comparer des catégories. Ici, que veut-on faire voir : un classement, des parts, une évolution ?' }, { a: /cartésien/, m: 'Un graphique cartésien montre comment une grandeur change, souvent au fil du temps. Est-ce le cas ici ?' }].filter((x) => !x.a.test((q.options || [])[q.correctIndex])); // le message du bon choix ne sert jamais
          case 'Fréquence sous forme de fraction': case 'Fréquence sous forme d\'écriture décimale': {
            const [T0, e] = N, x = (a, b) => (/fraction/.test(t) ? o.fraction(a, b) : D(a / b, 3));
            return [{ a: x(T0, e), m: 'Tu as divisé l\'effectif total par l\'effectif du groupe. Une fréquence ne dépasse jamais $1$ : c\'est la division dans l\'autre sens.' },
              { a: x(e, T0 - e), m: 'Tu as comparé ce groupe au reste. Une fréquence compare le groupe à l\'effectif **total**.' },
              { a: x(T0 - e, T0), m: 'C\'est la fréquence de ceux qui ne sont pas dans ce groupe. Relis la question.' },
              { a: D(100 * e / T0), m: 'As-tu donné un pourcentage ? On demande une autre écriture de la fréquence, comprise entre $0$ et $1$.' }, { a: D(e), m: 'C\'est l\'effectif du groupe. Une fréquence compare cet effectif à l\'effectif total.' }];
          }
          case 'Retrouver un effectif à partir d\'une fréquence':
            return [{ a: D(N[0] - juste), m: 'C\'est le nombre d\'élèves qui ne sont pas demi-pensionnaires. Relis la question.' }, { a: D(N[0] / N[1], 1), m: 'Tu as divisé par la fréquence, et le résultat dépasse l\'effectif de la classe. Prendre une part d\'un nombre, c\'est multiplier.' }, { a: D(100 * N[1]), m: 'C\'est la fréquence en pourcentage. On demande un nombre d\'élèves.' }];
          case 'Fréquence exprimée en pourcentage': case 'Fréquence en pourcentage':
            return [{ a: D(N[1] / N[0], 3), m: 'C\'est la fréquence sous forme décimale. On la demande en pourcentage : combien pour $100$ ?' }, { a: D(100 - juste), m: 'C\'est le pourcentage de ceux qui ne portent pas de lunettes. Relis la question.' }, { a: D(N[1]), m: 'C\'est l\'effectif. Le pourcentage dit combien ils seraient si la classe avait $100$ élèves.' }, { a: D(100 * N[1] / (N[0] - N[1]), 0), m: 'Tu as comparé ce groupe au reste de la classe. On le compare à la classe entière.' }, { a: D(N[0] / N[1]), m: 'Tu as divisé dans l\'autre sens. On divise l\'effectif du groupe par l\'effectif total.' }];
          case 'Lecture critique : un diagramme trompeur':
            return [{ a: /^(C'est vrai : la barre|Oui, car la barre)/, m: 'Regarde où commence l\'axe vertical. S\'il ne part pas de $0$, les hauteurs des barres ne sont pas proportionnelles aux valeurs.' }, { a: /^(C'est vrai|Oui)/, m: 'Avoir plus ne veut pas dire avoir plusieurs fois plus. Multiplie la plus petite valeur et compare le résultat à l\'autre valeur.' }, { a: /^(C'est faux|Non)/, m: 'Relis les deux valeurs : laquelle est la plus grande ?' }];
          case 'Lecture critique : un diagramme circulaire':
            return [{ a: /égaux/, m: 'Dans un diagramme circulaire, les secteurs peuvent avoir des tailles différentes. C\'est leur total qui est fixé.' }, { a: /ne peut pas/, m: 'Un diagramme circulaire peut très bien afficher des pourcentages : ce sont les parts du disque.' }, { a: /dépasse/, m: 'Additionne les trois pourcentages de la légende : dépasses-tu vraiment $100\\,\\%$ ?' }, { a: /^Aucune erreur : la somme/, m: 'As-tu fait l\'addition des trois pourcentages ? Compare le résultat au disque entier.' }, { a: /inférieur/, m: 'Chaque part est bien plus petite que le disque entier, mais il faut aussi regarder toutes les parts réunies.' }];
          case 'Fréquence manquante puis effectif': {
            const [n, a, b, c] = N, reste = 100 - a - b - c;
            return [{ a: D(reste), m: 'C\'est la fréquence, en pourcentage. On demande un nombre d\'élèves.' }, { a: D(n * (a + b + c) / 100), m: 'C\'est l\'effectif des trois autres activités réunies. Relis la question.' }, { a: D(n - a - b - c), m: 'Tu as retiré des pourcentages à un nombre d\'élèves. Cherche d\'abord le pourcentage qui manque pour faire $100\\,\\%$.' }, { a: [a, b, c].map((x) => D(n * x / 100)), m: 'C\'est l\'effectif d\'une autre activité. Relis la question.' }];
          }
          case 'Tableur : choisir la bonne formule': case 'Tableur : calculer une moyenne': {
            const m = /fréquence de/.test(s) ? 'f' : /le total/.test(s) ? 's' : 'm';
            return m === 's' ? [{ a: /MOYENNE/, m: 'Cette formule calcule la moyenne des valeurs. On veut leur total.' }, { a: /SOMME\(B1/, m: 'Cette plage est sur la ligne $1$, celle des titres. Repère la ligne des nombres.' }, { a: /\+/, m: 'Cette formule n\'additionne que deux cellules. Le total réunit toutes les valeurs.' }]
              : m === 'm' ? [{ a: /\*/, m: 'Le signe * est une multiplication. Une moyenne est un partage : avec quelle opération partage-t-on ?' }, { a: /^=B2\+/, m: 'Dans un calcul, la division passe avant l\'addition : ici, seule la dernière cellule est divisée.' }, { a: /^=SOMME\([^)]*\)$/, m: 'Cette formule donne seulement la somme. Pour une moyenne, il reste un partage à faire.' }]
                : [{ a: /\*/, m: 'Le signe * est une multiplication. Une fréquence est un quotient.' }, { a: /\+/, m: 'Une fréquence n\'est pas une somme : elle compare un effectif à l\'effectif total.' }, { a: /\//, m: 'Cette formule divise l\'effectif total par l\'effectif : le résultat dépasserait $1$.' }];
          }
          case 'Tableur : prévoir le résultat d\'une formule': {
            const l = o.nombres(s.split('\n').find((x) => /^\| 2 \|/.test(x)) || '').slice(1), f = (s.match(/`=([^`]*)`/) || ['', ''])[1];
            if (/^MOYENNE/.test(f)) return moyenne(l);
            if (/^SOMME/.test(f)) return [{ a: D(moy(l)), m: 'C\'est la moyenne des cellules. La fonction SOMME les additionne, sans partager.' }, { a: l.map((x) => D(som(l) - x)), m: 'As-tu oublié une cellule ? La plage contient toutes les cellules, de la première à la dernière.' }];
            const T0 = l[l.length - 1], e = l[f.charCodeAt(0) - 66];
            return [{ a: D(100 * e / T0), m: 'C\'est la fréquence en pourcentage. La formule fait seulement une division : elle affiche un nombre décimal.' }, { a: D(T0 / e, 3), m: 'Tu as divisé dans l\'autre sens. La formule divise la première cellule écrite par la deuxième.' }, { a: D(e), m: 'C\'est le contenu d\'une seule cellule. La formule en utilise deux.' }];
          }
          case 'Fréquence lue sur un diagramme': {
            const f = lire(q), k = f.noms.indexOf((s.match(/catégorie « ([^»]*) »/) || ['', ''])[1]), S = som(f.v), e = f.v[k];
            return e === undefined ? [] : [{ a: D(e), m: 'C\'est l\'effectif lu sur le diagramme. Il reste à le comparer à l\'effectif total.' }, { a: [D(e / S, 2), D(e / S, 3)], m: 'C\'est la fréquence sous forme décimale. On la demande en pourcentage.' }, { a: D(100 * e / (S - e), 0), m: 'Tu as comparé cette barre aux autres réunies. L\'effectif total compte aussi cette barre.' }, { a: D(100 * (S - e) / S, 0), m: 'C\'est la fréquence de toutes les autres catégories réunies.' }, { a: D(100 * e / Math.max(...f.v), 0), m: 'Tu as comparé cette barre à la plus haute. On la compare à l\'effectif total.' }, { a: D(S), m: 'C\'est l\'effectif total. Il reste à calculer la part de la catégorie demandée.' }];
          }
          case 'Pourcentage complémentaire d\'une série':
            return [{ a: D(N[0] + N[1]), m: 'C\'est la part des options A et B réunies. On cherche ce qui reste pour faire $100\\,\\%$.' }, { a: [D(100 - N[0]), D(100 - N[1])], m: 'Tu n\'as retiré qu\'une seule des deux options connues.' }];
          case 'Défi : Effectif à partir d\'un angle de diagramme circulaire': {
            const [n, d] = N;
            return [{ a: D(n - juste), m: 'C\'est l\'effectif de tous les autres. Relis la question.' }, { a: D(d), m: 'C\'est l\'angle du secteur, en degrés. On demande un effectif.' }, { a: D(360 / n), m: 'C\'est l\'angle qui correspond à une seule personne. Combien de fois tient-il dans le secteur ?' }, { a: D(n * d / 100), m: 'Le disque entier mesure $360$ degrés, et non $100$. Compare l\'angle à $360$.' }, { a: D(360 / d), m: 'Tu as cherché combien de fois ce secteur tient dans le disque. Il reste à partager l\'effectif total par ce nombre.' }, { a: D(100 * d / 360), m: 'C\'est la fréquence en pourcentage. On demande un effectif.' }];
          }
          case 'Défi : Angle dans un diagramme circulaire': case 'Défi : Angle dans un diagramme circulaire (Proportionnalité à 360°)': {
            const [n, e] = N;
            return [{ a: D(360 - juste), m: 'C\'est l\'angle de tout le reste du disque. On demande le secteur de ce groupe.' }, { a: D(100 * e / n), m: 'C\'est la fréquence en pourcentage. Le disque entier mesure $360$ degrés.' }, { a: D(360 / n), m: 'C\'est l\'angle pour une seule personne. Le groupe en compte davantage.' }, { a: D(360 / e), m: 'Tu as partagé le disque entre les seules personnes de ce groupe. Le disque représente toutes les personnes.' }, { a: D(180 * e / n), m: 'Tu as pris un demi-disque. Toutes les personnes réunies occupent le disque entier, soit $360$ degrés.' }];
          }
          case 'Défi : effet d\'un décalage sur la moyenne': {
            const [n, m] = N, d = Math.abs(juste - m);
            return [{ a: D(2 * m - juste), m: 'Le décalage est le bon, mais dans l\'autre sens. Les vraies valeurs sont-elles plus grandes ou plus petites ?' }, { a: D(m), m: 'C\'est l\'ancienne moyenne. Toutes les valeurs changent, donc la somme aussi.' }, { a: [D(m + d / n), D(m - d / n)], m: 'Le changement touche chaque valeur, pas une seule. La somme change donc autant de fois qu\'il y a de valeurs.' }];
          }
          case 'Défi : quelle note pour atteindre une moyenne ?': {
            const l = (s.match(/: \$([^$]*)\$/) || ['', ''])[1].split('\\;').filter((x) => /\d/.test(x)).map(Number), S = som(l), m = (juste + S) / (l.length + 1);
            return [{ a: D(m), m: 'C\'est la moyenne voulue. La note cherchée dépend aussi des notes déjà obtenues.' }, { a: M(2 * m - S / l.length), m: 'Tu as fait comme s\'il n\'y avait que deux notes : la moyenne actuelle et la nouvelle. Reviens à la somme de toutes les notes.' }, { a: M(S / l.length), m: 'C\'est la moyenne actuelle. On cherche la note du dernier contrôle.' }, { a: D(m * (l.length + 1)), m: 'C\'est la somme qu\'il faut atteindre. Une partie des points est déjà obtenue.' }, { a: D(Math.abs(m * l.length - S)), m: 'Compte aussi le dernier contrôle dans le nombre de notes.' }];
          }
          case 'Pour aller plus loin : moyenne avec des effectifs': {
            const [v, e] = s.split('\n').filter((x) => /^\|.*\d/.test(x)).map((x) => o.nombres(x)), S = som(v.map((x, i) => x * e[i]));
            return [{ a: M(moy(v)), m: 'Tu as fait la moyenne des quatre notes sans regarder les effectifs. Une note obtenue par plusieurs élèves compte plusieurs fois.' }, { a: M(S / v.length), m: 'Tu as divisé par le nombre de colonnes. On divise par le nombre d\'élèves.' }, { a: D(S), m: 'C\'est la somme de toutes les notes. Il reste à la partager entre tous les élèves.' }, { a: M(moy(e)), m: 'C\'est la moyenne des effectifs. On demande celle des notes.' }];
          }
          case 'Pour aller plus loin : moyenne de deux groupes': {
            const [n1, m1, n2, m2] = N.filter((x) => x !== 4 || !/4e/.test(s)).slice(-4);
            return [{ a: M((m1 + m2) / 2), m: 'C\'est la moyenne des deux moyennes. Les deux groupes n\'ont pas le même effectif : le plus nombreux compte davantage.' }, { a: M((n1 * m2 + n2 * m1) / (n1 + n2)), m: 'Tu as échangé les effectifs des deux groupes : chaque moyenne se multiplie par l\'effectif de son groupe.' }, { a: D(n1 * m1 + n2 * m2), m: 'C\'est la somme de toutes les notes. Il reste à la partager entre tous les élèves.' }];
          }
          default: return [];
        }
      };
      return net(toutes(), q.options ? '' : q.answer);
    },

    familles_5D1() {
      return {
        1: [
          () => { // la moyenne, une hauteur commune
            const n = rnd(3, 5), v = cherche(() => Array.from({ length: n }, () => rnd(1, 8)), (l) => som(l) % n === 0 && moy(l) !== (Math.max(...l) + Math.min(...l)) / 2 && moy(l) !== n && new Set(l).size > 2), m = moy(v);
            const noms = tire(['Inès', 'Tom', 'Lila', 'Marc', 'Zoé', 'Paul', 'Aya', 'Hugo'], n), h = Math.max(...v);
            return exo({
              title: 'Égaliser des tours de cubes', skill: 'Comprendre la moyenne comme un partage équitable',
              statement: `Chaque enfant a construit une tour avec des cubes.${tours(noms, v)}Ils déplacent des cubes pour que toutes les tours aient la même hauteur, sans en ajouter ni en enlever. Combien de cubes y aura-t-il dans chaque tour ?`, answer: String(m),
              hint1: 'Imagine que tous les cubes sont réunis, puis partagés en parts égales.', hint2: `Il y a $${som(v)}$ cubes en tout, pour $${n}$ tours.`,
              solution: `On réunit tous les cubes : $${v.join(' + ')} = ${som(v)}$.\n\nOn les partage entre les $${n}$ tours : $${som(v)} \\div ${n} = ${m}$.\n\nChaque tour aura $${m}$ cubes. C'est la **moyenne** des hauteurs.`,
              fautes: [{ a: String(som(v)), m: 'C\'est le nombre total de cubes. Il reste à les partager entre toutes les tours.' }, { a: rep((h + Math.min(...v)) / 2), m: 'C\'est le milieu entre la plus petite tour et la plus grande. Les autres tours comptent aussi.' }, { a: String(h), m: 'C\'est la hauteur de la plus grande tour. Elle doit donner des cubes aux plus petites.' }, { a: String(Math.min(...v)), m: 'C\'est la hauteur de la plus petite tour. Elle doit recevoir des cubes.' }]
            });
          },
          () => { // des données brutes à l'effectif
            const [quoi, mots] = pick([['le temps qu\'il a fait chaque jour', ['soleil', 'nuages', 'pluie', 'brouillard']], ['la couleur des voitures qui passent devant le collège', ['gris', 'noir', 'rouge', 'blanc']], ['le parfum de chaque glace vendue', ['vanille', 'fraise', 'citron', 'menthe']], ['l\'instrument de chaque élève d\'une école de musique', ['piano', 'violon', 'flûte', 'guitare']], ['le genre de chaque livre emprunté', ['roman', 'BD', 'manga', 'conte']]]);
            const e = cherche(() => mots.map(() => rnd(1, 7)), (l) => som(l) >= 13 && som(l) <= 18 && Math.max(...l) > 3), k = pick(e.map((x, i) => i).filter((i) => e[i] > 2)), l = melange(mots.flatMap((m, i) => Array(e[i]).fill(m)));
            const p = prenom(), autres = e.filter((x) => x !== e[k]);
            return exo({
              title: 'Compter dans une liste de réponses', skill: 'Organiser des données brutes',
              statement: `${p.nom} note ${quoi} :\n\n${l.join(', ')}.\n\nQuel est l'effectif de la valeur « ${mots[k]} » ?`, answer: String(e[k]),
              hint1: 'L\'effectif d\'une valeur est le nombre de fois où elle apparaît.', hint2: `Parcours la liste une seule fois, mot par mot, et trace un bâton à chaque « ${mots[k]} ».`,
              solution: `On compte chaque valeur.\n\n${tableau([['Valeur', ...mots], ['Effectif', ...e.map(String)]])}\n\nOn contrôle : $${e.join(' + ')} = ${l.length}$, le nombre de réponses de la liste.\n\nL'effectif de « ${mots[k]} » est $${e[k]}$.`,
              fautes: [{ a: String(l.length), m: 'C\'est l\'effectif total : toutes les réponses de la liste. On demande une seule valeur.' }, { a: autres.map(String), m: `Dans cette liste, une autre valeur apparaît ce nombre de fois. Recompte seulement les « ${mots[k]} », en cochant chaque mot.` }]
            });
          },
          () => { // une part lue sur un disque déjà partagé
            const n = pick([10, 10, 10, 5, 20]), [quoi, noms] = pick([['Le sport préféré des élèves d\'un collège', ['Foot', 'Danse', 'Judo', 'Tennis']], ['Les goûters vendus à la fête du collège', ['Crêpe', 'Gaufre', 'Fruit', 'Glace']], ['Les livres d\'une bibliothèque', ['Roman', 'BD', 'Conte', 'Album']]]);
            const r = n === 5 ? 3 : 4, u = 100 / n, [p, k] = cherche(() => [parts(n, r), rnd(0, r - 1)], ([l, i]) => Math.min(...l) >= n / 10 && Math.max(...l) < n * 0.65 && new Set(l).size > 1 && 2 * l[i] !== n && l[i] !== u);
            return exo({
              title: 'Une part lue sur un disque partagé', skill: 'Lire une fréquence sur un diagramme circulaire',
              statement: `${quoi} :${disque(p.map((x, i) => [noms[i], 360 * x / n]), { parts: n, dit: `Diagramme circulaire. Le disque est partagé en ${n} parts égales. ${p.map((x, i) => `${noms[i]} : ${x} ${pl(x, 'part')}`).join(' ; ')}.` })}Le disque est partagé en $${n}$ parts égales. Quelle est la fréquence de « ${noms[k]} », en % ?`, answer: String(p[k] * u),
              hint1: 'Le disque entier représente $100\\,\\%$. Quel pourcentage représente une seule part ?', hint2: `Une part représente $100 \\div ${n} = ${u}$, donc $${u}\\,\\%$. Compte les parts de « ${noms[k]} ».`,
              solution: `Le disque entier représente $100\\,\\%$. Il est partagé en $${n}$ parts égales : une part représente $${u}\\,\\%$.\n\n« ${noms[k]} » occupe $${p[k]}$ ${pl(p[k], 'part')} : $${p[k]} \\times ${u} = ${p[k] * u}$. La fréquence est $${p[k] * u}\\,\\%$.`,
              fautes: [{ a: String(p[k]), m: 'C\'est le nombre de parts de ce secteur. Quel pourcentage du disque représente chaque part ?' }, ...(p[k] > 1 ? [{ a: String(u), m: 'C\'est le pourcentage d\'une seule part. Combien de parts ce secteur occupe-t-il ?' }] : []), { a: String(100 - p[k] * u), m: 'C\'est la fréquence de tous les autres secteurs réunis. Relis le nom demandé.' }, { a: String(360 * p[k] / n), m: 'C\'est l\'angle du secteur, en degrés. Pour un pourcentage, le disque entier vaut $100$.' }, { a: rep(p[k] / n), m: 'C\'est la fréquence sous forme décimale. On la demande en pourcentage.' }]
            });
          }
        ],
        2: [
          () => { // du diagramme circulaire au tableau
            const F = [[4, 2, 1, 1], [3, 3, 1, 1], [2, 2, 3, 1], [4, 1, 1, 2], [2, 4, 1, 1], [1, 2, 2, 3], [3, 2, 1, 2], [2, 1, 4, 1], [1, 4, 2, 1], [1, 3, 1, 3], [2, 3, 1, 2]];
            const [f, ...reste] = tire(F, 5), k = rnd(2, 6), [quoi, noms] = pick([['Le moyen de transport des élèves', ['Bus', 'Vélo', 'Marche', 'Voiture']], ['Les adhérents d\'un club de sport', ['Judo', 'Danse', 'Foot', 'Tennis']], ['Les arbres d\'un parc', ['Chêne', 'Érable', 'Pin', 'Tilleul']]]);
            const ecrit = (l) => noms.map((n, i) => `${n}\u00a0: ${l[i] * k}`).join('\u00a0; '), part = (x) => ['', 'un huitième', 'un quart', 'trois huitièmes', 'la moitié'][x];
            return qcm({
              title: 'Quels effectifs pour ce diagramme circulaire', skill: 'Passer d\'un diagramme circulaire à des effectifs',
              statement: `${quoi} :${disque(f.map((x, i) => [noms[i], 45 * x]), { dit: `Diagramme circulaire. ${f.map((x, i) => `${noms[i]} : ${45 * x}°`).join(' ; ')}.` })}Quels effectifs ont donné ce diagramme ?`,
              bon: ecrit(f),
              faux: reste.map((l) => { const i = pick([0, 1, 2, 3].filter((j) => l[j] !== f[j])); return [ecrit(l), `Avec ces effectifs, « ${noms[i]} » occuperait ${part(l[i])} du disque. Regarde la taille de son secteur.`]; }),
              hint1: 'Compare les secteurs : lesquels sont égaux ? Lequel est le plus grand ? Les effectifs se rangent dans le même ordre.', hint2: `L'effectif total est $${8 * k}$ dans chaque proposition. La moitié du disque représente $${4 * k}$, un quart représente $${2 * k}$.`,
              solution: `Le disque entier représente $${8 * k}$. L'effectif d'un secteur est proportionnel à son angle.\n\n${noms.map((n, i) => `• « ${n} » occupe ${part(f[i])} du disque : $${f[i] * k}$.`).join('\n')}`
            });
          },
          () => { // la plus grande part, pas le plus grand effectif
            const [noms, tot, quoi] = pick([[['la 5e A', 'la 5e B'], [20, 25, 30], 'viennent au collège à vélo'], [['la 5e C', 'la 5e D'], [20, 25, 30], 'jouent d\'un instrument'], [['le club de judo', 'le club de tennis'], [40, 50, 60, 80], 'ont moins de 12 ans'], [['la chorale', 'l\'atelier théâtre'], [20, 25, 40, 50], 'sont en 5e']]);
            const piege = Math.random() < 0.7, [n1, n2, e1, e2] = cherche(() => [pick(tot), pick(tot), rnd(4, 40), rnd(4, 40)], ([a, b, x, y]) => { const p = 100 * x / a, r = 100 * y / b; return a !== b && p % 1 === 0 && r % 1 === 0 && p >= 15 && r >= 15 && p <= 70 && r <= 70 && Math.abs(p - r) >= 4 && x !== y && (x > y) !== (p > r) === piege; });
            const [p1, p2] = [100 * e1 / n1, 100 * e2 / n2], un = p1 > p2, bon = Math.max(p1, p2), autre = Math.min(p1, p2), Maj = (x) => x[0].toUpperCase() + x.slice(1), mots = /5e [AC]/.test(noms[0]) ? 'élèves' : 'membres';
            return exo({
              title: 'Deux groupes : où la part est-elle la plus grande', skill: 'Comparer deux groupes avec des fréquences',
              statement: `${Maj(noms[0])} compte $${n1}$ ${mots}, dont $${e1}$ ${quoi}. ${Maj(noms[1])} compte $${n2}$ ${mots}, dont $${e2}$ ${quoi}.\n\nCalculer la fréquence de ces ${mots} dans chaque groupe. Quelle est la **plus grande** des deux, en % ?`, answer: String(bon),
              hint1: 'Les deux groupes n\'ont pas la même taille : on ne compare pas les effectifs, mais les parts.', hint2: `Pour ${noms[0]}, calcule $${frac(e1, n1)}$, puis écris le résultat en pourcentage. Fais de même pour ${noms[1]}.`,
              solution: `Pour ${noms[0]} : $${frac(e1, n1)} = ${nb(e1 / n1)} = ${p1}\\,\\%$.\n\nPour ${noms[1]} : $${frac(e2, n2)} = ${nb(e2 / n2)} = ${p2}\\,\\%$.\n\nLa plus grande fréquence est $${bon}\\,\\%$, pour ${noms[un ? 0 : 1]}.${piege ? ` Pourtant, ces ${mots} sont plus nombreux dans l'autre groupe.` : ''}`,
              fautes: [{ a: String(autre), m: 'C\'est la fréquence dans l\'autre groupe. Compare les deux fréquences, et non les deux effectifs.' }, { a: [String(e1), String(e2)], m: 'C\'est un effectif. On demande une fréquence en pourcentage : combien pour $100$ ?' }, { a: rep(bon / 100), m: 'C\'est la fréquence sous forme décimale. On la demande en pourcentage.' }, { a: String(p1 + p2), m: 'Tu as additionné les deux fréquences. On demande seulement la plus grande.' }]
            });
          },
          () => { // ordre de grandeur d'une moyenne
            const [quoi, a, b, u] = pick([['Durée des trajets de Noé cette semaine, en minutes', 12, 38, 'min'], ['Points marqués par Assia à ses derniers matchs', 4, 27, 'points'], ['Températures relevées à midi, en °C', 9, 24, '°C'], ['Longueur des truites pêchées, en cm', 21, 46, 'cm'], ['Nombre de pages lues chaque jour par Élise', 8, 45, 'pages']]);
            const v = cherche(() => Array.from({ length: 5 }, () => rnd(a, b)), (l) => new Set(l).size === 5 && Math.max(...l) - Math.min(...l) >= 8 && Math.abs(moy(l) - Math.max(...l)) > 2 && Math.abs(moy(l) - Math.min(...l)) > 2), m = moy(v), lo = Math.min(...v), hi = Math.max(...v), E = (x) => `${txt(x)} ${u}`;
            const HAUT = 'C\'est plus que la plus grande valeur de la liste. Un partage équitable ne peut pas donner plus que cela.', BAS = 'C\'est moins que la plus petite valeur de la liste. Un partage équitable ne peut pas donner moins que cela.';
            const bas = lo - rnd(1, 3) + 0.4, haut = hi + rnd(1, 4) - 0.4;
            return qcm({
              title: 'Quel nombre peut être la moyenne', skill: 'Contrôler une moyenne sans la calculer',
              statement: `${quoi} : $${v.join(' \\; ; \\; ')}$.\n\nSans poser l'addition, trouver le seul nombre qui peut être la moyenne de cette liste.`,
              bon: E(m), faux: melange([[E(bas), BAS], [E(haut), HAUT], [E(hi), 'C\'est la plus grande valeur. Toutes les autres sont plus petites : la moyenne ne peut pas atteindre ce nombre.'], [E(lo), 'C\'est la plus petite valeur. Toutes les autres sont plus grandes : la moyenne dépasse ce nombre.'], [E(som(v)), 'C\'est beaucoup trop grand pour une moyenne : ce nombre ressemble plutôt à la somme.']]),
              hint1: 'Entre quelles valeurs de la liste la moyenne est-elle forcément comprise ?', hint2: `La plus petite valeur est $${lo}$ et la plus grande est $${hi}$.`,
              solution: `La moyenne est comprise entre la plus petite valeur, $${lo}$, et la plus grande, $${hi}$. Elle ne peut pas être égale à l'une des deux, car les valeurs ne sont pas toutes égales.\n\nUn seul nombre convient : ${E(m)}. On vérifie : $${som(v)} \\div 5 = ${nb(m)}$.`
            });
          }
        ],
        3: [
          () => { // remonter à l'effectif total
            const [f, tot] = pick([[(e, p) => `Dans un club, $${e}$ adhérents sont mineurs. Ils représentent $${p}\\,\\%$ des adhérents. Combien le club a-t-il d'adhérents ?`, [40, 240]], [(e, p) => `Au collège, $${e}$ élèves viennent en bus. Ils représentent $${p}\\,\\%$ des élèves. Combien d'élèves y a-t-il dans ce collège ?`, [300, 800]], [(e, p) => `Dans une bibliothèque, $${e}$ livres sont des bandes dessinées. Elles représentent $${p}\\,\\%$ des livres. Combien de livres y a-t-il dans cette bibliothèque ?`, [400, 3000]], [(e, p) => `À un concert, $${e}$ spectateurs sont venus en train. Ils représentent $${p}\\,\\%$ des spectateurs. Combien de spectateurs y a-t-il à ce concert ?`, [200, 1500]]]);
            const p = pick([5, 10, 15, 20, 30, 40, 60]), n = cherche(() => 20 * rnd(tot[0] / 20, tot[1] / 20), (x) => x * p % 100 === 0 && x !== 100), e = n * p / 100, d = p % 10 ? 5 : 10;
            return exo({
              title: 'Retrouver l\'effectif total', skill: 'Utiliser une fréquence pour retrouver le total',
              statement: f(nb(e), p), answer: String(n),
              hint1: 'L\'effectif total correspond à $100\\,\\%$. Doit-il être plus grand ou plus petit que l\'effectif donné ?', hint2: p === d ? `$${p}\\,\\%$ correspondent à $${nb(e)}$. Combien de fois $${p}\\,\\%$ dans $100\\,\\%$ ?` : `$${p}\\,\\%$ correspondent à $${nb(e)}$. Cherche d'abord à combien correspondent $${d}\\,\\%$.`,
              solution: `${p === d ? `$${p}\\,\\%$ du total correspondent à $${nb(e)}$.` : `$${p}\\,\\%$ du total correspondent à $${nb(e)}$, donc $${d}\\,\\%$ correspondent à $${nb(e)} \\div ${p / d} = ${nb(e * d / p)}$.`}\n\n$100\\,\\%$, c'est $${100 / d}$ fois plus : $${nb(e * d / p)} \\times ${100 / d} = ${nb(n)}$.\n\nL'effectif total est $${nb(n)}$. On vérifie : $${nb(n)} \\times ${nb(p / 100)} = ${nb(e)}$.`,
              fautes: [{ a: rep(Math.round(e * p) / 100), m: `Tu as pris $${p}\\,\\%$ de l'effectif donné. Or cet effectif est déjà une partie : le total est plus grand.` }, { a: rep(n - e), m: 'C\'est l\'effectif de tous les autres. L\'effectif total réunit les deux groupes.' }, { a: rep(e * d / p), m: `C'est ce que représentent $${d}\\,\\%$. Continue jusqu'à $100\\,\\%$.` }, { a: rep(e + 100 - p), m: 'Tu as ajouté des pourcentages à un effectif. Cherche plutôt à combien de personnes ou d\'objets correspondent $100\\,\\%$.' }, { a: String(100 * e), m: 'Tu as multiplié par $100$ comme si l\'effectif donné représentait $1\\,\\%$ du total.' }].filter((x, i) => i !== 2 || p !== d)
            });
          },
          () => { // un tableau de fréquences à contrôler
            const [quoi, noms] = pick([['le petit-déjeuner', ['Céréales', 'Pain', 'Fruit', 'Rien']], ['la saison préférée', ['Printemps', 'Été', 'Automne', 'Hiver']], ['le genre de film préféré', ['Comédie', 'Action', 'Animation', 'Horreur']], ['la durée de sommeil', ['7 h', '8 h', '9 h', '10 h']]]);
            const N = pick([20, 25, 40, 50]), g = N === 40 ? 2 : 1, e = cherche(() => parts(N / g, 4).map((x) => g * x), (l) => new Set(l).size === 4 && Math.min(...l) > 1 && Math.max(...l) <= N / 2), P = e.map((x) => 100 * x / N);
            const [k, faux] = cherche(() => { const i = rnd(0, 3); return [i, pick([e[i], e[i], 100 - P[i], P[i] + 10, P[i] - 10, P[i] + 100 / N * 2])]; }, ([i, f]) => { const x = Math.abs(f - P[i]); return f > 0 && f <= 90 && x >= 4 && !P.includes(f) && !P.includes(x) && x !== f && x !== e[i]; }), vu = P.map((x, i) => (i === k ? faux : x)), S = som(vu);
            return exo({
              title: 'Contrôler un tableau de fréquences', skill: 'Repérer et corriger une fréquence fausse',
              statement: `Une enquête auprès de $${N}$ élèves porte sur ${quoi}. Dans ce tableau, **une seule fréquence est fausse**.\n\n${tableau([['', ...noms], ['Effectif', ...e.map((x) => `$${x}$`)], ['Fréquence', ...vu.map((x) => `$${x}\\,\\%$`)]])}\n\nPar quel nombre faut-il la remplacer ? *Écrire le nombre sans le signe %.*`, answer: String(P[k]),
              hint1: 'Que doit valoir la somme des quatre fréquences ? Calcule-la.', hint2: `La somme affichée est $${S}\\,\\%$ au lieu de $100\\,\\%$. Recalcule chaque fréquence : l'effectif divisé par $${N}$.`,
              solution: `La somme des fréquences affichées est $${S}\\,\\%$ : il y a bien une erreur. On recalcule chaque fréquence.\n\n${noms.map((n, i) => `• ${n} : $${frac(e[i], N)} = ${P[i]}\\,\\%$${i === k ? `, et non $${faux}\\,\\%$` : ''}.`).join('\n')}\n\nIl faut remplacer $${faux}$ par $${P[k]}$. La somme vaut alors $100\\,\\%$.`,
              fautes: [{ a: String(faux), m: 'C\'est la fréquence fausse. On demande le nombre qui doit la remplacer.' }, { a: String(Math.abs(100 - S)), m: 'C\'est l\'écart entre la somme affichée et $100$. Il reste à corriger la fréquence fausse avec cet écart.' }, { a: String(S), m: 'C\'est la somme des fréquences affichées. Elle montre qu\'il y a une erreur : cherche maintenant où elle est.' }, { a: P.filter((x, i) => i !== k).map(String), m: 'Cette fréquence est déjà dans le tableau, et elle est juste. Recalcule les autres.' }, ...(e[k] === faux || P.includes(e[k]) ? [] : [{ a: String(e[k]), m: 'C\'est un effectif. On demande une fréquence en pourcentage.' }])]
            });
          },
          () => { // plusieurs affirmations sur un diagramme en barres
            const [axe, noms, qui, un] = pick([['Nombre d\'élèves', ['Échecs', 'Chorale', 'Théâtre', 'Robots'], 'élèves inscrits à un atelier', 'élève'], ['Nombre de livres', ['Roman', 'BD', 'Manga', 'Conte'], 'livres empruntés', 'livre'], ['Nombre de visiteurs', ['Lions', 'Singes', 'Ours', 'Loups'], 'visiteurs qui ont voté pour un animal du zoo', 'visiteur']]);
            const [N, u, pas] = pick([[20, 1, 2], [40, 2, 4], [50, 5, 5], [80, 4, 8]]), v = cherche(() => parts(N / u, 4).map((x) => u * x), (l) => new Set(l).size === 4 && Math.max(...l) <= 0.65 * N), [a, b, c, d] = melange([0, 1, 2, 3]), P = (i) => 100 * v[i] / N, nm = (i) => `« ${noms[i]} »`;
            const grand = v.indexOf(Math.max(...v)), h = [0, 1].map(() => Math.random() < 0.5), ec = Math.abs(v[a] - v[b]), [x, y] = v[a] > v[b] ? [a, b] : [b, a], fauxEc = ec + pick([-1, 1]) * u, [i, j] = v[c] > v[d] ? [c, d] : [d, c];
            const T0 = [
              () => (h[0] ? { t: `Il y a $${N}$ ${qui}.`, v: true, p: `Les quatre barres réunies donnent $${v.join(' + ')} = ${N}$.` } : { t: `Il y a $${N + pick([-2, 2]) * u}$ ${qui}.`, v: false, p: `Les quatre barres réunies donnent $${v.join(' + ')} = ${N}$.` }),
              () => (v[i] === 2 * v[j] || v[i] === 3 * v[j] ? { t: `L'effectif de ${nm(i)} est ${v[i] === 2 * v[j] ? 'le double' : 'le triple'} de celui de ${nm(j)}.`, v: true, p: `$${v[i]} = ${v[i] / v[j]} \\times ${v[j]}$.` } : { t: `L'effectif de ${nm(i)} est le double de celui de ${nm(j)}.`, v: false, p: `Le double de $${v[j]}$ est $${2 * v[j]}$, et on lit $${v[i]}$.` }),
              () => ({ t: `${nm(grand)} réunit plus de la moitié des ${un}s.`, v: 2 * v[grand] > N, p: `La moitié de $${N}$ est $${N / 2}$, et la barre ${nm(grand)} est à $${v[grand]}$.` }),
              () => ({ t: `${nm(x)} compte $${h[1] || fauxEc <= 0 ? ec : fauxEc}$ ${pl(h[1] || fauxEc <= 0 ? ec : fauxEc, un)} de plus que ${nm(y)}.`, v: h[1] || fauxEc <= 0, p: `L'écart est $${v[x]} - ${v[y]} = ${ec}$.` }),
              () => { const f = pick([P(d), v[d], P(d) + 10]); return { t: `La fréquence de ${nm(d)} est $${f}\\,\\%$.`, v: f === P(d), p: `La fréquence est $${frac(v[d], N)} = ${P(d)}\\,\\%$.` }; }
            ];
            const choix = cherche(() => tire(T0, 4).map((f) => f()), (l) => l.some((z) => z.v) && l.some((z) => !z.v));
            return multi({
              titre: 'Vrai ou faux sur un diagramme en barres', competence: 'Interpréter un diagramme en barres',
              sujet: `Ce diagramme représente les ${qui}.${barres({ noms, valeurs: v, pas, axe })}`, propositions: choix,
              indice: 'Commence par lire l\'effectif de chaque barre sur l\'axe vertical, puis calcule l\'effectif total.', indice2: `Les effectifs, de gauche à droite : $${v.join('$, $')}$.`
            });
          }
        ],
        4: [
          () => { // un secteur connu suffit
            const [quoi, noms, un, des] = pick([['les langues apprises dans un club', ['Anglais', 'Espagnol', 'Italien', 'Chinois'], 'personne', 'personnes'], ['les médailles d\'une équipe', ['Or', 'Argent', 'Bronze'], 'médaille', 'médailles'], ['les arbres d\'un verger', ['Pommier', 'Poirier', 'Prunier', 'Cerisier'], 'arbre', 'arbres']]);
            const r = noms.length, w = pick([3, 4, 5, 6, 8, 9, 10, 12]), e = cherche(() => parts(360 / w, r), (l) => l.every((x) => x * w >= 36 && x * w <= 190) && new Set(l).size === r), total = Math.random() < 0.35, [a, b] = cherche(() => tire(noms.map((_, i) => i), 2), ([i, j]) => e[i] !== w && (total || e[j] !== w));
            const A = e.map((x) => x * w), rq = total ? 360 / w : e[b], angle = total ? 360 : A[b], dif = e[a] + angle - A[a];
            return exo({
              title: 'Un secteur connu pour trouver les autres', skill: 'Utiliser la proportionnalité entre angles et effectifs',
              statement: `Ce diagramme circulaire représente ${quoi}.${disque(noms.map((n, i) => [n, A[i]]), { angles: true, dit: `Diagramme circulaire. ${noms.map((n, i) => `${n} : ${A[i]}°`).join(' ; ')}.` })}Le secteur « ${noms[a]} » représente $${e[a]}$ ${pl(e[a], un, des)}. ${total ? `Combien ${/^[aeiou]/.test(des) ? 'd\'' : 'de '}${des} y a-t-il **en tout** ?` : `Combien ${/^[aeiou]/.test(des) ? 'd\'' : 'de '}${des} le secteur « ${noms[b]} » représente-t-il ?`}`, answer: String(rq),
              hint1: 'Les angles sont proportionnels aux effectifs. Quel angle correspond à un effectif de $1$ ?', hint2: `$${e[a]}$ ${pl(e[a], un, des)} pour $${A[a]}$ degrés : un effectif de $1$ occupe $${A[a]} \\div ${e[a]} = ${w}$ degrés.`,
              solution: `Le secteur « ${noms[a]} » mesure $${A[a]}$ degrés pour un effectif de $${e[a]}$. Un effectif de $1$ occupe donc $${A[a]} \\div ${e[a]} = ${w}$ degrés.\n\n${total ? 'Le disque entier mesure $360$ degrés' : `Le secteur « ${noms[b]} » mesure $${A[b]}$ degrés`} : $${angle} \\div ${w} = ${rq}$.\n\nIl y a $${rq}$ ${pl(rq, un, des)}${total ? ' en tout' : ` pour « ${noms[b]} »`}.`,
              fautes: [...(dif > 0 ? [{ a: String(dif), m: 'Tu as ajouté ou retiré la différence des angles. Un degré ne correspond pas à un effectif de $1$ : pense à la proportionnalité.' }] : []), { a: String(w), m: 'C\'est l\'angle, en degrés, qui correspond à un effectif de $1$. Combien de fois tient-il dans l\'angle étudié ?' }, { a: String(angle), m: 'C\'est un angle, en degrés. On demande un effectif.' }, { a: String(e[a]), m: 'C\'est l\'effectif déjà donné. Il sert à trouver l\'angle qui correspond à un effectif de $1$.' }, ...(total ? [{ a: String(360 / w - e[a]), m: 'C\'est l\'effectif de tous les autres secteurs. On demande tout le disque.' }] : [{ a: String(360 / w), m: 'C\'est l\'effectif total, pour tout le disque. On demande un seul secteur.' }])]
            });
          },
          () => { // une valeur de plus
            const p = prenom(), [f, a, b, lo, hi, u] = pick([
              [(n, m, x) => `${p.nom} a marqué en moyenne $${m}$ points par match pendant $${n}$ matchs. Au match suivant, ${p.il} marque $${x}$ points. Quelle est sa nouvelle moyenne de points par match ?`, 8, 18, 2, 34, 'points'],
              [(n, m, x) => `Pendant $${n}$ jours, ${p.nom} a mis en moyenne $${m}$ minutes pour venir au collège. Le jour suivant, ${x > m ? 'le bus est bloqué' : 'il y a peu de circulation'} et le trajet dure $${x}$ minutes. Quelle est la nouvelle durée moyenne du trajet, en minutes ?`, 15, 25, 10, 60, 'minutes'],
              [(n, m, x) => `Un musée a reçu en moyenne $${m}$ visiteurs par jour pendant $${n}$ jours. Le jour suivant, il en reçoit $${x}$. Quel est le nouveau nombre moyen de visiteurs par jour ?`, 60, 120, 20, 400, 'visiteurs']]);
            const [n, m, x] = cherche(() => [rnd(3, 9), rnd(a, b), rnd(lo, hi)], ([k, y, z]) => (k * y + z) % (k + 1) === 0 && Math.abs(z - y) >= 2 * (k + 1) && (y + z) * k !== 2 * (k * y + z)), r = (n * m + x) / (n + 1);
            return exo({
              title: 'Une valeur de plus dans une moyenne', skill: 'Recalculer une moyenne à partir de la somme',
              statement: f(n, m, x), answer: String(r),
              hint1: 'La moyenne ne suffit pas : retrouve d\'abord la somme de toutes les premières valeurs.', hint2: `La somme des $${n}$ premières valeurs est $${m} \\times ${n} = ${m * n}$. Ajoute la nouvelle, puis compte combien il y a de valeurs.`,
              solution: `**La somme des $${n}$ premières valeurs.** $${m} \\times ${n} = ${m * n}$.\n\n**La nouvelle somme.** $${m * n} + ${x} = ${m * n + x}$, pour $${n + 1}$ valeurs.\n\n**La nouvelle moyenne.** $${m * n + x} \\div ${n + 1} = ${r}$, donc $${r}$ ${u}.\n\nElle est plus proche de $${m}$ que de $${x}$ : l'ancienne moyenne résume $${n}$ valeurs, et $${x}$ n'en est qu'une.`,
              fautes: [{ a: rep((m + x) / 2), m: `Tu as fait la moyenne de deux nombres. Mais $${m}$ résume déjà $${n}$ valeurs : il pèse plus lourd que la nouvelle.` }, { a: [rep(Math.round((m * n + x) / n * 10) / 10), rep(Math.round((m * n + x) / n * 100) / 100)], m: 'Ta somme est juste, mais il y a une valeur de plus qu\'au départ. Par combien faut-il diviser ?' }, { a: String(m * n + x), m: 'C\'est la somme de toutes les valeurs. Il reste à la partager.' }, { a: [rep(Math.round((m + x) / (n + 1) * 10) / 10), rep(Math.round((m + x) / (n + 1) * 100) / 100)], m: `Tu as ajouté la moyenne et la nouvelle valeur. Il faut la somme des $${n}$ premières valeurs, pas leur moyenne.` }]
            });
          },
          () => { // deux fréquences ne se moyennent pas
            const [A, B, quoi, tailles] = pick([['un collège', 'un lycée', 'élèves viennent en bus', [200, 300, 400, 500, 600, 800]], ['un premier village', 'un village voisin', 'habitants trient leurs déchets', [100, 200, 300, 400, 600, 900]], ['la première séance d\'un film', 'la deuxième séance', 'spectateurs ont moins de 18 ans', [50, 100, 150, 200, 250, 300]]]), mot = quoi.split(' ')[0];
            const [n1, n2, p1, p2] = cherche(() => [pick(tailles), pick(tailles), 5 * rnd(4, 16), 5 * rnd(4, 16)], ([a, b, p, r]) => a !== b && Math.abs(p - r) >= 15 && a * p % 100 === 0 && b * r % 100 === 0 && (a * p + b * r) % (a + b) === 0 && Math.max(a, b) <= 5 * Math.min(a, b) && ![p, r, (p + r) / 2, (a * p + b * r) / (a + b)].includes(Math.abs(p - r))), e1 = n1 * p1 / 100, e2 = n2 * p2 / 100, N = n1 + n2, r = 100 * (e1 + e2) / N, Dans = (x) => (/séance/.test(x) ? `À ${x}` : `Dans ${x}`);
            return exo({
              title: 'Réunir deux groupes : la fréquence du tout', skill: 'Calculer une fréquence sur deux groupes réunis',
              statement: `${Dans(A)}, il y a $${n1}$ ${mot} : $${p1}\\,\\%$ ${quoi.slice(mot.length + 1)}. ${Dans(B)}, il y a $${n2}$ ${mot} : $${p2}\\,\\%$ ${quoi.slice(mot.length + 1)}.\n\nOn réunit les deux groupes. Quelle est, en %, la fréquence de ces ${mot} dans l'ensemble ?`, answer: String(r),
              hint1: 'Une fréquence se calcule avec deux effectifs. Trouve d\'abord combien de personnes sont concernées dans chaque groupe.', hint2: `Dans le premier groupe : $${n1} \\times ${nb(p1 / 100)} = ${e1}$. Fais de même pour le deuxième, puis cherche l'effectif total.`,
              solution: `On calcule les effectifs.\n\n• Premier groupe : $${n1} \\times ${nb(p1 / 100)} = ${e1}$.\n• Deuxième groupe : $${n2} \\times ${nb(p2 / 100)} = ${e2}$.\n\nEnsemble, cela fait $${e1 + e2}$ personnes sur $${nb(N)}$ :\n\n$$\\frac{${e1 + e2}}{${nb(N)}} = ${nb(r / 100)} = ${r}\\,\\%$$\n\nLa fréquence est $${r}\\,\\%$. Elle est plus proche de $${n1 > n2 ? p1 : p2}\\,\\%$, la fréquence du groupe le plus nombreux.`,
              fautes: [{ a: rep((p1 + p2) / 2), m: 'C\'est le milieu des deux pourcentages. Il conviendrait si les deux groupes avaient le même effectif.' }, { a: String(p1 + p2), m: 'Les pourcentages de deux groupes différents ne s\'additionnent pas : ils ne portent pas sur le même total.' }, { a: String(e1 + e2), m: 'C\'est le nombre de personnes concernées dans les deux groupes réunis. Il reste à le comparer à l\'effectif total.' }, { a: [String(p1), String(p2)], m: 'C\'est la fréquence dans un seul des deux groupes.' }, { a: rep(Math.abs(p1 - p2)), m: 'Tu as soustrait les deux pourcentages. On cherche la part des personnes concernées dans l\'ensemble.' }, { a: rep(r / 100), m: 'C\'est la fréquence sous forme décimale. On la demande en pourcentage.' }]
            });
          }
        ]
      };
    }
  });
})();
