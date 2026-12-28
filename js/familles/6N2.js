/** 6N2 (6e, comparer, ranger, encadrer, arrondir) : erreurs reconnues, ['fautes_' + id], et exercices propres au chapitre, ['familles_' + id]. Recalcul : scripts/tests/familles/6N2.js. */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const { rnd, pick, melange, tire, cherche, prenom, prenoms, nb, pl, rep, exo, qcm, multi, tableau } = G.atelier;
  const { C, droite, fig, T, L, fleche, point } = G.atelierFigures;
  const ent = Math.round, P10 = [1, 10, 100, 1000];
  /** n millièmes, centièmes… en LaTeX : d(1250, 2) donne 12{,}5 ; f garde les zéros : 12{,}50 */
  const d = (n, k) => nb(n / P10[k]);
  const f = (n, k) => (k ? `${Math.floor(n / P10[k])}{,}${String(n % P10[k]).padStart(k, '0')}` : String(n));
  const r = (n, k) => rep(n / P10[k]);
  /** La partie décimale lue comme un entier : 3,12 donne 12 */
  const suite = (x) => Number((String(ent(x * 1000) / 1000).split('.')[1]) || 0);
  const differents = (l) => new Set(l.map(String)).size === l.length;
  const RANGS = ['à l\'unité', 'au dixième', 'au centième', 'au millième'], SUIVANT = ['dixièmes', 'centièmes', 'millièmes'];
  const sansFigure = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');

  /** Erreurs d'arrondi : x en millièmes, u le rang demandé en millièmes (1000 : unité, 100 : dixième…) */
  const arrondis = (o, x, u) => {
    const A = (v) => Math.floor(v / u + 0.5) * u, bon = A(x), bas = Math.floor(x / u) * u, haut = bas + u, dec = (v) => o.decimal(v / 1000, 3), l = [];
    const deux = A(Math.floor(x / (u / 10) + 0.5) * (u / 10)); // 3,149 devient 3,15 puis 3,2 : la borne du haut
    if (bas !== bon) l.push({ a: dec(bas), m: 'Tu as gardé la borne du bas, comme si on coupait le nombre. Regarde le chiffre juste après le rang demandé : quelle borne est la plus proche ?' });
    else if (deux === haut) l.push({ a: dec(haut), m: 'As-tu arrondi en deux fois ? On regarde un seul chiffre du nombre de départ : celui qui est juste après le rang demandé.' });
    else l.push({ a: dec(haut), m: 'Tu as pris la borne du haut. Regarde le chiffre juste après le rang demandé : quelle borne est la plus proche ?' });
    const autres = [100000, 10000, 1000, 100, 10].filter((v) => v !== u).map((v) => Math.floor(x / v + 0.5) * v).filter((v) => ![bon, bas, haut, deux, x, 0].includes(v));
    if (autres.length) l.push({ a: autres.map(dec), m: 'C\'est un arrondi du nombre, mais pas au rang demandé. Relis la question : unité, dixième, centième, dizaine ou centaine ?' });
    l.push({ a: dec(x), m: 'C\'est le nombre de départ. L\'arrondi s\'écrit avec moins de chiffres : il s\'arrête au rang demandé.' });
    return l;
  };
  /** Erreurs de lecture : point à k graduations de s, une graduation vaut p (tout en millièmes) */
  const lectures = (o, s, k, p) => {
    const dec = (v) => o.decimal(v / 1000, 4), v = s + k * p;
    return [
      { a: dec(s + k * p * 10), m: 'La valeur de ta graduation est dix fois trop grande. Calcule l\'écart entre les deux nombres écrits, puis partage-le.' },
      { a: dec(s + k * p / 10), m: 'La valeur de ta graduation est dix fois trop petite. Calcule l\'écart entre les deux nombres écrits, puis partage-le.' },
      { a: [dec(v - p), dec(v + p)], m: 'Tu es sur une graduation voisine. Pars d\'un nombre écrit et compte les pas : le premier pas mène à la graduation suivante.' },
      { a: [dec(v - 10 * p), dec(v + 10 * p)], m: 'Les petites graduations sont bien comptées, mais pas à partir de la bonne grande graduation.' }
    ].filter((e) => String(e.a) !== dec(v));
  };
  const extremum = (o, q, grand) => {
    const val = q.options.map((t) => o.nombres(t)[0]), bon = val[q.correctIndex], inverse = grand ? Math.min(...val) : Math.max(...val);
    const naif = val.slice().sort((a, b) => (grand ? suite(b) - suite(a) : suite(a) - suite(b)))[0];
    return q.options.map((t, i) => (val[i] === bon ? null : {
      a: t, m: val[i] === inverse ? `C'est l'autre bout de la liste. Relis la question : cherche-t-on le plus grand ou le plus petit ?`
        : val[i] === naif ? 'As-tu comparé les parties décimales comme des entiers ? Compare d\'abord les chiffres des dixièmes.'
          : 'Écris tous les nombres avec autant de chiffres après la virgule, puis compare-les un par un avec celui-ci.'
    })).filter(Boolean);
  };

  Object.assign(G, {
    fautes_6N2(q, o) {
      const titre = q.title.replace(/^Défi : /, ''), s = q.statement, N = o.nombres(sansFigure(s)), x = N[0], y = N[1], M = (v) => ent(v * 1000);
      const ecrits = [...s.matchAll(/<text[^>]*>\s*([\d\s]+(?:,\d+)?)\s*<\/text>/g)].map((m) => Number(m[1].replace(/\s/g, '').replace(',', '.')));
      switch (titre) {
        case 'Comparer deux nombres décimaux': case 'Comparer deux décimaux': {
          if (x === y) return [{ a: /[<>]/, m: 'Que change un zéro écrit à la fin de la partie décimale ? Écris les deux nombres avec deux chiffres après la virgule.' }];
          const m = Math.floor(x) !== Math.floor(y) ? 'Compare d\'abord les parties entières. Le signe $<$ se lit « est plus petit que ».'
            : (suite(x) < suite(y)) !== (x < y) ? 'As-tu comparé les parties décimales comme des entiers ? Compare d\'abord les chiffres des dixièmes.'
              : 'Compare rang par rang : dixièmes, puis centièmes. Le signe $<$ se lit « est plus petit que ».';
          return [{ a: /=/, m: 'Écris les deux nombres avec deux chiffres après la virgule : sont-ils vraiment identiques ?' }, { a: /[<>]/, m }];
        }
        case 'Repérer un point d\'abscisse donnée':
          return [{ a: /./, m: 'Pars du nombre entier, puis avance vers la droite : chaque petite graduation vaut un dixième.' }];
        case 'Lire une abscisse sur une demi-droite graduée': {
          const v = Number(q.answer.replace(',', '.')), a = ecrits[0], k = ent((v - a) * 10), e = Math.floor(v), p = ent((v - e) * 10);
          return [
            { a: String(k), m: 'C\'est le nombre de petites graduations. Chacune vaut un dixième, et on part d\'un nombre écrit sur la figure.' },
            { a: o.decimal(e + p / 100, 2), m: 'L\'unité est partagée en $10$, pas en $100$ : chaque petite graduation vaut un dixième.' },
            { a: [String(e), String(e + 1)].filter((t) => t !== String(k)), m: 'C\'est un nombre entier voisin. Le point est entre deux nombres entiers : compte aussi les petites graduations.' },
            { a: [v - 0.1, v + 0.1].map((t) => o.decimal(t, 1)).filter((t) => /,/.test(t)), m: 'Tu es sur une graduation voisine. Pars d\'un nombre écrit et compte les pas : le premier pas mène à la graduation suivante.' },
            ...lectures(o, M(a), k, 100).slice(3)
          ];
        }
        case 'Lire une abscisse au centième': case 'Lire une abscisse au millième': {
          const v = Number(q.answer.replace(',', '.')), p = /millième/.test(titre) ? 1 : 10;
          return lectures(o, M(ecrits[0]), ent((v - ecrits[0]) * 1000 / p), p);
        }
        case 'Lire une abscisse':
          return [{ a: '5,3', m: 'Tu as compté $0{,}1$ par graduation. Ici, l\'unité est partagée en $4$ : que vaut une graduation ?' },
            { a: '0,75', m: 'C\'est la distance entre le repère $5$ et le point. L\'abscisse se compte depuis l\'origine.' },
            { a: ['5,25', '5,5', '6'], m: 'Tu es sur une autre graduation. Avance de $3$ graduations à partir de $5$.' }, { a: '8', m: 'Tu as compté $1$ par graduation. Il faut $4$ graduations pour faire une unité.' }];
        case 'Intercaler un nombre à un chiffre après la virgule': {
          const [a, b] = N.slice(-2).map((v) => ent(v * 100)), bas = Math.floor(a / 10), entre = [];
          for (let i = a + 1; i < b; i++) if (i % 10) entre.push(o.decimal(i / 100, 2));
          return [{ a: o.decimal(bas / 10, 1), m: `Ce nombre est plus petit que $${nb(a / 100)}$ : écris-le avec deux chiffres après la virgule pour comparer.` },
            { a: [o.decimal((bas + 2) / 10, 1), o.decimal((bas + 3) / 10, 1)], m: `Ce nombre est plus grand que $${nb(b / 100)}$ : écris-le avec deux chiffres après la virgule pour comparer.` },
            ...(entre.length ? [{ a: entre, m: 'Ce nombre est bien entre les deux, mais il a deux chiffres après la virgule. On en veut un seul.' }] : [])];
        }
        case 'Arrondir à l\'unité': return arrondis(o, M(x), 1000);
        case 'Arrondir au dixième': return arrondis(o, M(x), 100);
        case 'Arrondir au centième': return arrondis(o, M(x), 10);
        case 'Arrondir à la dizaine': return arrondis(o, M(x), 10000);
        case 'Arrondir à la centaine': return arrondis(o, M(x), 100000);
        case 'Encadrer à l\'unité': case 'Encadrer au dixième': case 'Encadrer au centième': {
          const [a0, , b0] = o.nombres(q.options[q.correctIndex]), u = M(b0 - a0);
          return q.options.map((t, i) => {
            const [a, v, b] = o.nombres(t);
            return i === q.correctIndex ? null : { a: t, m: a < v && v < b ? (M(b - a) === 2 * u ? 'L\'encadrement est vrai, mais les deux bornes ne se suivent pas.' : `L'encadrement est vrai, mais pas ${titre.replace('Encadrer ', '')} : regarde le nombre de chiffres des bornes.`) : `Relis cette écriture : $${nb(v)}$ est-il vraiment entre ces deux bornes ?` };
          }).filter(Boolean);
        }
        case 'Trouver le plus grand décimal': return extremum(o, q, true);
        case 'Trouver le plus petit décimal': case 'Le plus petit d\'une liste': return extremum(o, q, false);
        case 'Trouver le pas d\'une graduation': {
          const [a, b, n] = N;
          return [{ a: String(b - a), m: 'C\'est l\'écart entre les deux nombres. Il reste à le partager entre toutes les parts.' },
            { a: String(n), m: 'C\'est le nombre de parts. On demande la valeur d\'une seule part.' },
            { a: o.decimal(n / (b - a), 4), m: 'Tu as divisé le nombre de parts par l\'écart. On partage l\'écart : c\'est lui que l\'on divise.' },
            { a: o.decimal(b / n, 4), m: `Tu as partagé $${nb(b)}$. Il faut partager seulement l'écart entre les deux nombres.` }].filter((e, i, l) => e.a !== q.answer && l.findIndex((g) => g.a === e.a) === i);
        }
        case 'Intercaler un nombre décimal':
          return q.options.filter((t, i) => i !== q.correctIndex).map((t) => { const v = o.nombres(t)[0]; return { a: t, m: v < N[0] ? `Ce nombre est plus petit que $${nb(N[0])}$. Écris les bornes avec deux chiffres après la virgule.` : `Ce nombre est plus grand que $${nb(N[1])}$. Écris les bornes avec deux chiffres après la virgule.` }; });
        case 'Ranger des décimaux dans l\'ordre croissant':
          return q.options.filter((t, i) => i !== q.correctIndex).map((t) => {
            const l = o.nombres(t), i = l.findIndex((v, j) => j && v < l[j - 1]);
            return { a: t, m: l.every((v, j) => !j || v < l[j - 1]) ? 'C\'est l\'ordre décroissant. « Croissant » veut dire du plus petit au plus grand.'
              : l.every((v, j) => !j || suite(v) >= suite(l[j - 1])) ? 'As-tu comparé les parties décimales comme des entiers ? Compare d\'abord les chiffres des dixièmes.'
                : `Vérifie les signes un par un : a-t-on vraiment $${nb(l[i - 1])} < ${nb(l[i])}$ ?` };
          });
        case 'Corriger l\'erreur : comparer des décimaux':
          return [{ a: N.slice(0, 3).filter((v) => o.decimal(v, 3) !== q.answer).map((v) => o.decimal(v, 3)), m: 'Écris les trois nombres avec deux chiffres après la virgule, puis compare-les. Relis aussi ce que la question demande.' }];
        case 'Trouver l\'erreur : comparer des décimaux':
          return [{ a: ['1', '2', '3'].filter((v) => v !== q.answer), m: 'Contrôle chaque ligne séparément : écris les nombres avec deux chiffres après la virgule, puis compare-les.' }];
        case 'Chiffre manquant': {
          if (/arrondi/.test(s)) return [{ a: '8', m: 'Avec $8$, on obtient $2{,}87$. Il est plus grand que $2{,}86$, mais arrondis-le au dixième.' }, { a: ['0', '1', '2', '3', '4', '5', '6', '7'], m: 'Remplace $c$ par ce chiffre : le nombre obtenu est-il plus grand que $2{,}86$ ?' }];
          const [, e, t1, rel, b] = s.match(/(\d+)\{,\}\\square\s*(\d)\s*([<>])\s*([\d{},]+)/), B = o.nombres(`$${b}$`)[0], ok = [], ko = [];
          for (let c = 0; c < 10; c++) { const v = Number(`${e}.${c}${t1}`); if (String(c) !== q.answer) ((rel === '<' ? v < B - 1e-9 : v > B + 1e-9) ? ok : ko).push(String(c)); }
          return [ok.length && { a: ok, m: `Ce chiffre convient, mais on cherche le plus ${rel === '<' ? 'grand' : 'petit'} possible. Essaie ses voisins.` }, ko.length && { a: ko, m: 'Écris le nombre obtenu avec ce chiffre : l\'inégalité est-elle vraie ? Pense à comparer aussi les centièmes.' }].filter(Boolean);
        }
        case 'Combien de décimaux entre deux nombres ?':
          if (/un seul chiffre/.test(s)) return [{ a: /./, m: 'Écris les nombres à un seul chiffre après la virgule, dans l\'ordre, à partir de la borne du bas. Quel est le suivant ?' }];
          if (/deux chiffres/.test(s)) return [{ a: /infinité/, m: 'Ici, on n\'accepte que deux chiffres après la virgule : on peut écrire la liste.' }, { a: /./, m: 'Écris les bornes avec deux chiffres après la virgule, puis fais la liste. Les bornes ne comptent pas.' }];
          return [{ a: /Aucun/, m: 'Écris les deux bornes avec un zéro de plus à la fin : des nombres apparaissent entre elles.' }, { a: /./, m: 'As-tu compté seulement les centièmes ? Un nombre décimal peut avoir trois chiffres après la virgule, ou plus.' }];
        case 'Combien de nombres au centième entre deux décimaux ?': {
          const [a, b] = N.slice(-2), w = ent((b - a) * 10);
          return [{ a: String(w * 10), m: 'C\'est l\'écart entre les bornes, en centièmes. Les nombres cherchés sont strictement entre elles.' },
            { a: String(w * 10 + 1), m: 'As-tu compté les deux bornes ? « Strictement compris » veut dire sans les bornes.' },
            { a: [String(w), String(w - 1)].filter((v) => v !== '0'), m: 'As-tu compté seulement les dixièmes ? Entre deux dixièmes, il y a aussi des centièmes.' },
            { a: String(w * 9), m: 'As-tu oublié les nombres à un seul chiffre après la virgule ? L\'énoncé dit « au plus deux chiffres ».' }].filter((e, i, l) => l.findIndex((g) => String(g.a) === String(e.a)) === i);
        }
        case 'Retrouver un nombre à partir de son arrondi':
          return q.options.filter((t, i) => i !== q.correctIndex).map((t) => { const v = ent(o.nombres(t)[0] * 100); return { a: t, m: `Arrondis $${d(v, 2)}$ au dixième : son chiffre des centièmes est $${v % 10}$. On obtient $${d(Math.floor(v / 10 + 0.5), 1)}$.` }; });
        default: return [];
      }
    },

    familles_6N2() {
      /** Épreuves de sport : le plus petit temps ou la plus grande longueur gagne */
      const EPREUVES = [
        { quoi: 'Voici les temps d\'une course de $60$ mètres.', u: 's', e: [8, 10], min: 1 }, { quoi: 'Voici les temps d\'une course de natation de $25$ mètres.', u: 's', e: [19, 26], min: 1 },
        { quoi: 'Voici les résultats d\'un concours de saut en longueur.', u: 'm', e: [2, 3], min: 0 }, { quoi: 'Voici les résultats d\'un concours de lancer de balle.', u: 'm', e: [17, 29], min: 0 }
      ];
      const REGLE = (E) => (E.min ? 'Dans une course, on gagne quand on met **le moins** de temps.' : 'Dans ce concours, on gagne avec la **plus grande** longueur.');
      /** n mesures de même partie entière, en centièmes, à un ou deux chiffres après la virgule */
      const mesures = (E, n) => { const e = rnd(...E.e) * 100; return cherche(() => melange([rnd(2, 8) * 10, ...Array.from({ length: n - 1 }, () => (rnd(1, 4) === 1 ? rnd(1, 9) * 10 : rnd(3, 97)))]).map((v) => v + e), (l) => differents(l) && l.filter((v) => v % 10).length >= 2); };
      const affiche = (P, V, u) => tableau([['', ...P.map((p) => p.nom)].slice(1), V.map((v) => `$${d(v, 2)}$ ${u}`)]);
      const enOrdre = (V, sens) => V.slice().sort((a, b) => sens * (a - b));
      const naifs = (V, sens) => V.slice().sort((a, b) => sens * (suite(a / 100) - suite(b / 100)));

      return {
        1: [
          () => { // l'unité n'est pas partagée en dix
            const n = pick([2, 5, 5]), e = rnd(0, 12), k = cherche(() => rnd(1, 3 * n - 1), (v) => v % n), a = e + Math.floor(k / n), j = k % n, v = a * 10 + j * 10 / n, x = pick(['E', 'K', 'M', 'R']);
            return exo({
              title: 'Lire une abscisse avec d\'autres graduations', skill: 'Représenter',
              statement: `Voici une partie d'une demi-droite graduée. Chaque unité est partagée en $${n}$ parts égales.${droite({ min: e, max: e + 3, sous: n, points: [[v / 10, x]] })}**Quelle est l'abscisse du point ${x} ?**`,
              answer: r(v, 1), hint1: `Une unité est partagée en $${n}$. Combien vaut une petite graduation ?`, hint2: `$1 \\div ${n} = ${d(10 / n, 1)}$. Pars de $${a}$ et avance jusqu'au point.`,
              solution: `Une petite graduation vaut $1 \\div ${n} = ${d(10 / n, 1)}$.\n\nLe point est à $${j}$ ${pl(j, 'graduation')} après $${a}$. Son abscisse est $${a} + ${d(j * 10 / n, 1)} = ${d(v, 1)}$.`,
              fautes: [{ a: r(a * 10 + j, 1), m: `As-tu compté $0{,}1$ par graduation ? Ici, l'unité est partagée en $${n}$, et non en $10$.` },
                { a: [String(a), String(a + 1)], m: 'C\'est un nombre entier voisin. Le point est entre deux entiers : il faut compter les petites graduations.' },
                ...(n === 5 ? [{ a: [r(v - 2, 1), r(v + 2, 1)].filter((t) => Number(t.replace(',', '.')) % 1 && t !== r(a * 10 + j, 1)), m: 'Tu es sur une graduation voisine. Pars du nombre entier à gauche du point et compte les pas.' }] : [])]
            });
          },
          () => { // le sens de la comparaison dépend de l'épreuve
            const E = pick(EPREUVES), V = mesures(E, 4), P = prenoms(4), sens = E.min ? 1 : -1, O = enOrdre(V, sens), naif = naifs(V, sens)[0], q = (v) => P[V.indexOf(v)].nom;
            return qcm({
              title: 'Qui gagne l\'épreuve ?', skill: 'Comparer', statement: `${E.quoi}${affiche(P, V, E.u)}**Qui gagne ?**`, bon: q(O[0]),
              faux: melange(O.slice(1)).map((v) => [q(v), v === O[3] ? 'C\'est la dernière place. Pour gagner, faut-il ici le plus grand nombre ou le plus petit ?' : v === naif ? 'As-tu comparé les parties décimales comme des entiers ? Compare d\'abord les dixièmes.' : 'Quelqu\'un a fait mieux. Écris tous les nombres avec deux chiffres après la virgule.']),
              hint1: E.min ? 'Pour gagner une course, faut-il mettre beaucoup ou peu de temps ?' : 'Pour gagner, faut-il une grande ou une petite longueur ?', hint2: `Écris tous les nombres avec deux chiffres après la virgule : $${f(V[0], 2)}$ ; $${f(V[1], 2)}$…`,
              solution: `${REGLE(E)}\n\nOn écrit deux chiffres après la virgule, puis on range : $${O.map((v) => f(v, 2)).join(E.min ? ' < ' : ' > ')}$.\n\n${q(O[0])} gagne, avec $${d(O[0], 2)}$ ${E.u}.`
            });
          },
          () => { // comparer à un nombre donné
            const e = rnd(1, 30), t = rnd(3, 7), a = rnd(1, t - 1), b = rnd(t + 1, 9), S = `${e}{,}${t}`, c = rnd(t + 1, 9), z = rnd(1, 9), h = `$${S} = ${S}0$`;
            const vrais = [[`${e}{,}${b}`, `Mêmes parties entières, et $${b}$ dixièmes, c'est plus que $${t}$ dixièmes.`], [`${e}{,}${t}${z}`, `${h}, et $${t}${z}$ centièmes, c'est plus que $${t}0$ centièmes.`], [`${e + 1}{,}0${z}`, `La partie entière est plus grande : $${e + 1} > ${e}$.`]];
            const faux = [[`${e}{,}${a}${c}`, `$${a}$ ${pl(a, 'dixième')}, c'est moins que $${t}$ dixièmes.`], [`${e}{,}0${c}`, `$0$ dixième, c'est moins que $${t}$ dixièmes.`], [`${S}0`, `${h} : ces deux nombres sont égaux.`], [`${e - 1}{,}9${z}`, `La partie entière est plus petite : $${e - 1} < ${e}$.`]];
            const n = rnd(1, 3);
            return multi({
              titre: 'Plus grand qu\'un nombre donné', competence: 'Comparer', sujet: `On compare des nombres avec $${S}$.`, question: `Quels nombres sont plus grands que $${S}$ ?`,
              propositions: [...tire(vrais, n).map(([u, p]) => ({ t: `$${u}$`, v: true, p })), ...tire(faux, 4 - n).map(([u, p]) => ({ t: `$${u}$`, v: false, p }))],
              indice: 'Compare d\'abord les parties entières, puis les dixièmes.', indice2: `Écris $${S}$ avec deux chiffres après la virgule : $${S}0$.`
            });
          }
        ],

        2: [
          () => { // l'arrondi, c'est la grande graduation la plus proche
            const k = pick([0, 1, 1]), a = k ? rnd(2, 95) : rnd(3, 40), i = cherche(() => rnd(6, 24), (v) => v % 10 && v % 5), v = a * 10 + i, bon = Math.floor(v / 10 + 0.5), bas = Math.floor(v / 10), autre = bon === bas ? bas + 1 : bas, x = pick(['E', 'K', 'M', 'R']), u = P10[k];
            return exo({
              title: 'Arrondir à l\'aide d\'une figure', skill: 'Représenter',
              statement: `Voici une partie d'une demi-droite graduée. Deux nombres seulement sont écrits.${droite({ min: a / u, max: (a + 3) / u, pas: 1 / u, sous: 10, muets: [(a + 1) / u, (a + 2) / u], points: [[v / 10 / u, x]] })}**Quel est l'arrondi ${RANGS[k]} de l'abscisse du point ${x} ?**`,
              answer: r(bon, k), hint1: `Écris d'abord les nombres qui manquent sous les grandes graduations.`, hint2: 'L\'arrondi est la grande graduation la plus proche du point.',
              solution: `Les grandes graduations sont $${d(a, k)}$ ; $${d(a + 1, k)}$ ; $${d(a + 2, k)}$ et $${d(a + 3, k)}$.\n\nLe point est entre $${d(bas, k)}$ et $${d(bas + 1, k)}$. Il est plus proche de $${d(bon, k)}$.\n\nPar le calcul : l'abscisse est $${d(v, k + 1)}$, son chiffre des ${SUIVANT[k]} est $${v % 10}$, donc l'arrondi ${RANGS[k]} est $${d(bon, k)}$.`,
              fautes: [{ a: r(v, k + 1), m: `C'est l'abscisse du point. On demande son arrondi ${RANGS[k]} : quelle grande graduation est la plus proche ?` },
                { a: r(autre, k), m: 'Le point est bien à côté de cette grande graduation, mais il y en a une plus proche.' },
                { a: [a, a + 3].filter((t) => t !== autre).map((t) => r(t, k)), m: 'C\'est un nombre écrit sur la figure. Il y a d\'autres grandes graduations, sans nombre : trouve leurs valeurs.' }]
            });
          },
          () => { // le rang dans un classement
            const E = pick(EPREUVES), V = mesures(E, 5), P = prenoms(5), sens = E.min ? 1 : -1, O = enOrdre(V, sens), Z = naifs(V, sens), k = pick([1, 3]), q = (v) => P[V.indexOf(v)].nom, naif = Z[k];
            const place = ['première', 'deuxième', 'troisième', 'quatrième', 'cinquième'];
            const suspects = [O[4 - k], naif, ...melange(O)].filter((v, i, l) => v !== O[k] && l.indexOf(v) === i);
            return qcm({
              title: 'Une place dans un classement', skill: 'Raisonner', statement: `${E.quoi}${affiche(P, V, E.u)}**Qui est à la ${place[k]} place ?**`, bon: q(O[k]),
              faux: suspects.map((v) => [q(v), v === O[4 - k] ? `As-tu rangé dans le bon sens ? ${E.min ? 'Dans une course, on est premier quand on met le moins de temps.' : 'Ici, on est premier quand on va le plus loin.'}` : v === naif ? 'As-tu comparé les parties décimales comme des entiers ? $1$ dixième, c\'est $10$ centièmes.' : 'Range les cinq nombres du premier au dernier, avec deux chiffres après la virgule, puis compte les places.']),
              hint1: E.min ? 'On est premier avec le plus petit temps.' : 'On est premier avec la plus grande longueur.', hint2: 'Écris les cinq nombres avec deux chiffres après la virgule, puis range-les.',
              solution: `${REGLE(E)}\n\nOn range du premier au dernier :\n\n${O.map((v, i) => `${i + 1}. ${q(v)} : $${f(v, 2)}$ ${E.u}`).join('\n')}\n\n${q(O[k])} est à la ${place[k]} place.`
            });
          },
          () => { // atteindre ou dépasser une limite
            const Q = pick([
              { t: (l, L) => `Pour monter dans un manège, il faut mesurer **au moins** $${L}$ m. Voici les tailles de six enfants, en mètres : ${l}.`, q: 'Combien d\'enfants peuvent monter ?', lim: [12, 14], ec: 17, ok: (v, m) => v >= m, u: 'm', de: 'monter' },
              { t: (l, L) => `Pour la finale du saut en longueur, il faut sauter **au moins** $${L}$ m. Voici six sauts, en mètres : ${l}.`, q: 'Combien de sauts permettent d\'aller en finale ?', lim: [28, 37], ec: 45, ok: (v, m) => v >= m, u: 'm' },
              { t: (l, L) => `Un colis paie un supplément s'il pèse **plus de** $${L}$ kg. Voici les masses de six colis, en kilogrammes : ${l}.`, q: 'Combien de colis paient un supplément ?', lim: [23, 58], ec: 60, ok: (v, m) => v > m, u: 'kg' },
              { t: (l, L) => `Pour être qualifié, il faut nager $25$ m en **moins de** $${L}$ s. Voici les temps de six élèves, en secondes : ${l}.`, q: 'Combien d\'élèves sont qualifiés ?', lim: [203, 268], ec: 60, ok: (v, m) => v < m, u: 's' }
            ]);
            const cible = pick([1, 2, 2, 3, 3, 4, 4, Q.u === 'kg' ? 1 : 5]), gros = (v) => Math.floor(v / 100) * 1000 + suite(v / 100);
            const [m, V] = cherche(() => { const l = rnd(...Q.lim) * 10; return [l, melange([l, ...Array.from({ length: 5 }, () => { const v = l + rnd(-Q.ec, Q.ec); return rnd(1, 3) === 1 ? ent(v / 10) * 10 : v; })])]; },
              ([l, w]) => l % 100 && differents(w) && w.filter((v) => v % 10).length >= 3 && w.some((v) => Q.ok(v, l) !== Q.ok(gros(v), gros(l))) && differents([w.filter((v) => Q.ok(v, l)).length, w.filter((v) => Q.ok(gros(v), gros(l))).length]) && w.filter((v) => Q.ok(v, l)).length === cible);
            const bons = V.filter((v) => Q.ok(v, m)), n = bons.length, naif = V.filter((v) => Q.ok(gros(v), gros(m))).length, bord = Q.ok(m, m), autre = bord ? n - 1 : n + 1, contraire = 6 - n;
            return exo({
              title: 'Compter ceux qui respectent la règle', skill: 'Comparer', statement: `${Q.t(V.map((v) => `$${d(v, 2)}$`).join(' ; '), d(m, 2))}\n\n**${Q.q}**`, answer: String(n),
              hint1: `Compare chaque nombre à $${d(m, 2)}$, un par un.`, hint2: `Écris les nombres avec deux chiffres après la virgule : la limite s'écrit $${f(m, 2)}$. Et quand il y a égalité ?`,
              solution: `On compare chaque nombre à $${f(m, 2)}$.\n\nLe nombre $${d(m, 2)}$ est égal à la limite : il ${bord ? 'convient, car la règle dit « au moins »' : `ne convient pas, car la règle dit « ${/plus de/.test(Q.t('', '')) ? 'plus de' : 'moins de'} »`}.\n\n${n > 1 ? `Les nombres qui conviennent sont ${bons.map((v) => `$${d(v, 2)}$`).join(' ; ')}. Il y en a $${n}$.` : `Un seul nombre convient : $${d(bons[0], 2)}$. La réponse est $1$.`}`,
              fautes: [{ a: String(naif), m: 'As-tu comparé les parties décimales comme des entiers ? Écris tous les nombres avec deux chiffres après la virgule, puis recommence.' },
                ...(autre && autre !== naif ? [{ a: String(autre), m: 'Regarde bien le nombre égal à la limite. Que dit la règle : « au moins », « plus de » ou « moins de » ?' }] : []),
                ...(![n, naif, autre].includes(contraire) && contraire ? [{ a: String(contraire), m: 'As-tu compté ceux qui ne respectent pas la règle ? Relis la question.' }] : [])]
            });
          }
        ],

        3: [
          () => { // deux nombres écrits, le pas est à trouver
            const [p, kp] = pick([[1, 1], [2, 1], [5, 1], [2, 1], [5, 2], [2, 2], [2, 0], [5, 0]]), n = 10;
            const [i, j, k, s] = cherche(() => [rnd(0, 6), rnd(2, 9), rnd(1, 10), rnd(1, 30)], ([a, b, c, z]) => b - a >= 2 && b - a <= 5 && c !== a && c !== b && (c - a !== 1 || b - a > 2) && (kp === 0 || (z * 5 * p) % 10 === 0 || rnd(1, 3) === 1));
            const V = (t) => s * p + t * p, u = 29, x = pick(['E', 'K', 'M', 'R']), w = d(p, kp), av = k - i;
            let g = fleche([-14, 0], [306, 0]); for (let t = 0; t <= n; t++) g += L(t * u, -5, t * u, 5, { w: 1.6 });
            g += [i, j].map((t) => T(t * u, 24, r(V(t), kp), { t: 13 })).join('') + point([k * u, 0], C.rouge) + T(k * u, -13, x, { c: C.rouge, g: 700 });
            const loin = Math.abs(av), sens = av > 0 ? 'après' : 'avant';
            return exo({
              title: 'Trouver la graduation, puis l\'abscisse', skill: 'Représenter',
              statement: `Voici une partie d'une demi-droite graduée régulièrement.${fig(`Partie d'une demi-droite graduée avec 11 graduations régulières. En partant de la gauche, la graduation numéro ${i + 1} porte le nombre ${r(V(i), kp)}, la graduation numéro ${j + 1} porte le nombre ${r(V(j), kp)} et le point ${x} est sur la graduation numéro ${k + 1}.`, g)}**Quelle est l'abscisse du point ${x} ?**`,
              answer: r(V(k), kp), hint1: 'Quel est l\'écart entre les deux nombres écrits ? En combien de parts est-il partagé ?', hint2: `L'écart est $${d(V(j) - V(i), kp)}$. Il est partagé en $${j - i}$ parts égales.`,
              solution: `De $${d(V(i), kp)}$ à $${d(V(j), kp)}$, l'écart est $${d(V(j) - V(i), kp)}$. Il est partagé en $${j - i}$ parts égales : une graduation vaut $${d(V(j) - V(i), kp)} \\div ${j - i} = ${w}$.\n\nLe point est à $${loin}$ ${pl(loin, 'graduation')} ${sens} $${d(V(i), kp)}$. Son abscisse est $${d(V(i), kp)} ${av > 0 ? '+' : '-'} ${d(loin * p, kp)} = ${d(V(k), kp)}$.`,
              fautes: [{ a: r(p, kp), m: 'C\'est la valeur d\'une graduation. Il reste à trouver le nombre placé sous le point.' }, { a: r(V(j) - V(i), kp), m: 'C\'est l\'écart entre les deux nombres écrits. Partage-le pour trouver la valeur d\'une graduation.' },
                ...(p * 10 === P10[kp] ? [] : [{ a: r(V(i) / P10[kp] * 10 + av, 1), m: 'As-tu compté $0{,}1$ par graduation ? Calcule d\'abord l\'écart entre les deux nombres écrits.' }]),
                ...(p === P10[kp] ? [] : [{ a: r(V(i) + av * P10[kp], kp), m: 'As-tu compté $1$ par graduation ? Calcule d\'abord l\'écart entre les deux nombres écrits.' }]),
                { a: [r(V(k - 1), kp), r(V(k + 1), kp)], m: 'Tu es sur une graduation voisine. Pars d\'un nombre écrit et compte les pas jusqu\'au point.' }]
                .filter((e, t, l) => { const vu = l.slice(0, t).flatMap((h) => h.a); e.a = [].concat(e.a).filter((h) => !vu.includes(h) && h !== r(V(k), kp) && !/^-/.test(h)); return e.a.length; })
            });
          },
          () => { // arrondir un nombre dont l'écriture ne s'arrête pas
            const p = prenom(), Q = pick([
              { t: (N, n) => `$${n}$ amis partagent équitablement une dépense de $${N}$ €.`, q: 'Quelle est la part de chacun, en euros, arrondie au centime ?', N: [16, 95], k: 2, u: '€', dire: 'Un centime est un centième d\'euro : on arrondit au centième.' },
              { t: (N, n) => `${p.nom} coupe un ruban de $${N}$ m en $${n}$ morceaux de même longueur.`, q: 'Quelle est la longueur d\'un morceau, en mètres, arrondie au centimètre ?', N: [4, 25], k: 2, u: 'm', dire: 'Un centimètre est un centième de mètre : on arrondit au centième.' },
              { t: (N, n) => `Un sac de $${N}$ kg de terreau remplit $${n}$ pots identiques.`, q: 'Quelle masse de terreau y a-t-il dans un pot, en kilogrammes, arrondie au dixième ?', N: [20, 50], k: 1, u: 'kg', dire: 'On arrondit au dixième.' }
            ]);
            const haut = rnd(1, 3) < 3, [N, n] = cherche(() => [rnd(...Q.N), pick([3, 6, 7, 9, 11, 12, 13])], ([a, b]) => { const w = P10[Q.k], z = a / b * w, c = Math.floor((z % 1) * 10), R = Math.floor(z + 0.5); return a > b && a * 1000 % b && (c >= 5) === haut && R % 10 && Math.floor(z) % 10 && Math.abs(z % 1 - 0.5) > 0.02; });
            const w = P10[Q.k], z = N / n * w, bon = Math.floor(z + 0.5), bas = Math.floor(z), chiffre = Math.floor(z % 1 * 10), ecran = (Math.floor(N / n * 1e8) / 1e8).toFixed(8).replace('.', '{,}');
            const A = (k) => Math.floor(N / n * P10[k] + 0.5), autres = [0, 1, 2, 3].filter((k) => k !== Q.k).map((k) => r(A(k), k)).filter((t) => ![r(bon, Q.k), r(bas, Q.k), r(bas + 1, Q.k)].includes(t));
            return exo({
              title: 'Arrondir l\'affichage d\'une calculatrice', skill: 'Calculer',
              statement: `${Q.t(N, n)} Pour $${N} \\div ${n}$, la calculatrice affiche :\n\n$$${ecran}$$\n\n**${Q.q}**`, answer: r(bon, Q.k),
              hint1: Q.k === 2 ? `Un ${Q.u === 'm' ? 'centimètre, c\'est quelle partie d\'un mètre' : 'centime, c\'est quelle partie d\'un euro'} ? Combien de chiffres gardes-tu après la virgule ?` : 'Combien de chiffres gardes-tu après la virgule ? Quel chiffre regardes-tu ensuite ?',
              hint2: `La réponse est entre $${f(bas, Q.k)}$ et $${f(bas + 1, Q.k)}$. Regarde le chiffre des ${SUIVANT[Q.k]}.`,
              solution: `${Q.dire}\n\nLe nombre est entre $${f(bas, Q.k)}$ et $${f(bas + 1, Q.k)}$. Son chiffre des ${SUIVANT[Q.k]} est $${chiffre}$ : on prend la borne du ${chiffre < 5 ? 'bas' : 'haut'}.\n\nLa réponse est environ $${d(bon, Q.k)}$ ${Q.u}.`,
              fautes: [{ a: r(bon === bas ? bas + 1 : bas, Q.k), m: `Tu es sur l'autre borne. Regarde le chiffre des ${SUIVANT[Q.k]} : de laquelle le nombre est-il le plus proche ?` },
                ...(autres.length ? [{ a: autres, m: `C'est un arrondi du nombre, mais pas au rang demandé. ${Q.k === 2 ? `Un ${Q.u === 'm' ? 'centimètre est un centième de mètre' : 'centime est un centième d\'euro'}.` : 'Le dixième est le premier chiffre après la virgule.'}` }] : [])]
            });
          },
          () => { // contrôler des arrondis
            const e = rnd(2, 40), X = () => rnd(1, 8), g = rnd(6, 9), m = rnd(1, 4), [a, b, c, h, i, j] = [X(), X(), X(), X(), X(), X()];
            const P = (rang, x, y, v, p) => ({ t: `L'arrondi ${RANGS[rang]} de $${x}$ est $${y}$.`, v, p }), D = (...l) => `${e}{,}${l.join('')}`;
            const vrais = [P(1, D(a, g), D(a + 1), true, `Le chiffre des centièmes est $${g}$ : on prend la borne du haut.`), P(1, D(b, m, g), D(b), true, `Le chiffre des centièmes est $${m}$ : on garde la borne du bas. On ne regarde pas le chiffre suivant.`),
              P(1, D(9, g), String(e + 1), true, `$${D(9, g)}$ est entre $${D(9)}$ et $${e + 1}$, plus près de $${e + 1}$.`), P(0, D(m, g), String(e), true, `Le chiffre des dixièmes est $${m}$ : on garde la borne du bas.`), P(2, D(c, h, g), D(c, h + 1), true, `Le chiffre des millièmes est $${g}$ : on prend la borne du haut.`)];
            const faux = [P(1, D(h, g), D(h), false, `On a coupé le nombre. Le chiffre des centièmes est $${g}$ : l'arrondi est $${D(h + 1)}$.`), P(1, D(i, 4, g), D(i + 1), false, `On a arrondi en deux fois. Le chiffre des centièmes est $4$ : l'arrondi est $${D(i)}$.`),
              P(0, D(g, m), String(e), false, `On a coupé le nombre. Le chiffre des dixièmes est $${g}$ : l'arrondi est $${e + 1}$.`), P(1, D(j, m), D(j + 1), false, `Le chiffre des centièmes est $${m}$ : l'arrondi est $${D(j)}$.`), P(0, D(4, g), String(e + 1), false, `Le chiffre des dixièmes est $4$ : l'arrondi est $${e}$. On ne regarde pas le chiffre suivant.`)];
            const n = rnd(1, 3);
            return multi({
              titre: 'Des arrondis à contrôler', competence: 'Raisonner', sujet: 'Voici des arrondis trouvés dans un cahier. Certains sont faux.', question: 'Quels arrondis sont justes ?',
              propositions: [...tire(vrais, n), ...tire(faux, 4 - n)], indice: 'Pour chaque nombre, repère le rang demandé, puis le chiffre juste après.', indice2: 'De $0$ à $4$, on garde la borne du bas. De $5$ à $9$, on prend celle du haut. Un seul chiffre décide.'
            });
          }
        ],

        4: [
          () => { // plus petite ou plus grande mesure possible
            const [k, Q] = pick([[1, { t: (a) => `Un tableau affiche le temps d'un coureur : $${a}$ s. C'est l'arrondi **au dixième** du temps réel. Le temps réel a deux chiffres après la virgule.`, q: ['petit', 'grand'], n: 'temps réel possible', v: [81, 159], u: 's' }],
              [1, { t: (a) => `Une fiche indique la taille d'un élève : $${a}$ m. C'est l'arrondi **au dixième** de sa taille. Sa taille exacte a deux chiffres après la virgule.`, q: ['petite', 'grande'], n: 'taille exacte possible', v: [13, 17], u: 'm' }],
              [0, { t: (a) => `Une balance affiche $${a}$ kg. C'est l'arrondi **à l'unité** de la masse d'un chien. La masse exacte a un chiffre après la virgule.`, q: ['petite', 'grande'], n: 'masse exacte possible', v: [6, 38], u: 'kg' }],
              [2, { t: (a) => `Un reçu indique $${a}$ kg de cerises. C'est l'arrondi **au centième** de la masse. La masse exacte a trois chiffres après la virgule.`, q: ['petite', 'grande'], n: 'masse exacte possible', v: [51, 249], u: 'kg' }]]);
            const g = rnd(0, 1), A = cherche(() => rnd(...Q.v), (v) => v % 10 || !k), bon = g ? A * 10 + 4 : A * 10 - 5, i = k + 1, l = (v) => r(v, i), R = SUIVANT[k];
            return exo({
              title: 'Une mesure cachée par un arrondi', skill: 'Raisonner', statement: `${Q.t(d(A, k))}\n\n**${/e$/.test(Q.q[0]) ? 'Quelle est la' : 'Quel est le'} plus ${Q.q[g]} ${Q.n} ?**`, answer: l(bon),
              hint1: `Essaie des nombres un peu plus ${g ? 'grands' : 'petits'} que $${d(A, k)}$, et arrondis-les.`, hint2: g ? `Quel chiffre des ${R} peut-on mettre au maximum pour garder la borne du bas ?` : `Quel chiffre des ${R} faut-il au minimum pour prendre la borne du haut ?`,
              solution: g ? `Les nombres un peu plus grands que $${d(A, k)}$ s'arrondissent à $${d(A, k)}$ si leur chiffre des ${R} est au plus $4$.\n\nLe plus grand est $${f(bon, i)}$. Le suivant, $${f(bon + 1, i)}$, s'arrondit à $${d(A + 1, k)}$.\n\nLa réponse est $${f(bon, i)}$ ${Q.u}.`
                : `Les nombres un peu plus petits que $${d(A, k)}$ montent à $${d(A, k)}$ si leur chiffre des ${R} est au moins $5$.\n\nLe plus petit est $${f(bon, i)}$. Celui d'avant, $${f(bon - 1, i)}$, s'arrondit à $${d(A - 1, k)}$.\n\nLa réponse est $${f(bon, i)}$ ${Q.u}.`,
              fautes: [{ a: l(g ? A * 10 + 5 : A * 10 - 4), m: g ? 'Arrondis ton nombre : avec un $5$, prend-on la borne du bas ou celle du haut ?' : 'Ce nombre est possible, mais en existe-t-il un plus petit ?' }, { a: l(g ? A * 10 - 5 : A * 10 + 4), m: `Cette valeur est possible, mais relis la question : on demande la plus ${g ? 'grande' : 'petite'}.` },
                { a: l(g ? A * 10 + 9 : A * 10 - 9), m: 'Arrondis ton nombre au rang demandé : retrouves-tu bien la valeur affichée ?' }, { a: l(A * 10), m: 'C\'est la valeur affichée. Mais plusieurs nombres ont cet arrondi : cherche plus loin.' }]
            });
          },
          () => { // indices à croiser
            const T4 = Array.from({ length: 99 }, (_, n) => n + 1), dz = (n) => Math.floor(n / 10), ce = (n) => n % 10;
            const e = rnd(2, 12), somme = (n) => [...String(e)].reduce((t, c) => t + Number(c), 0) + dz(n) + ce(n);
            const R = cherche(() => {
              const n = rnd(11, 98), l = rnd(2, 8), I = [
                dz(n) >= 5 ? [`Mon arrondi à l'unité est $${e + 1}$.`, (v) => dz(v) >= 5] : [`Mon arrondi à l'unité est $${e}$.`, (v) => dz(v) < 5],
                ce(n) >= 5 ? ['Mon arrondi au dixième est plus grand que moi.', (v) => ce(v) >= 5] : ['Mon arrondi au dixième est plus petit que moi.', (v) => ce(v) >= 1 && ce(v) < 5],
                [`La somme de tous mes chiffres est $${somme(n)}$.`, (v) => somme(v) === somme(n)],
                pick([n < l * 10 ? [`Je suis plus petit que $${e}{,}${l}$.`, (v) => v < l * 10] : [`Je suis plus grand que $${e}{,}${l}$.`, (v) => v > l * 10], ce(n) % 2 ? ['Mon chiffre des centièmes est impair.', (v) => ce(v) % 2 === 1] : ['Mon chiffre des centièmes est pair.', (v) => ce(v) % 2 === 0],
                  ce(n) > dz(n) ? ['Mon chiffre des centièmes est plus grand que celui des dixièmes.', (v) => ce(v) > dz(v)] : ['Mon chiffre des dixièmes est plus grand que celui des centièmes.', (v) => dz(v) > ce(v)]])];
              return [n, I];
            }, ([n, I]) => ce(n) && I.every(([, ok]) => ok(n)) && T4.filter((v) => ce(v) && I.every(([, ok]) => ok(v))).length === 1 && ce(n) !== dz(n) && [2, 3].every((i) => T4.filter((v) => ce(v) && I.every(([, ok], j) => i === j || ok(v))).length > 1));
            const [n, I] = R, W = (v) => r(e * 100 + v, 2), rate = I.map((x, i) => T4.filter((v) => ce(v) && !x[1](v) && I.every(([, ok], j) => i === j || ok(v))));
            const sans = T4.filter((v) => ce(v) && I[0][1](v) && I[2][1](v));
            return exo({
              title: 'Portrait d\'un nombre', skill: 'Raisonner', statement: `Je suis compris entre $${e}$ et $${e + 1}$. J'ai exactement deux chiffres après la virgule, et le dernier n'est pas $0$.\n\n${I.map(([t]) => `• ${t}`).join('\n')}\n\n**Qui suis-je ?**`, answer: W(n),
              hint1: 'Que t\'apprend mon arrondi à l\'unité sur mon chiffre des dixièmes ?', hint2: `La somme de mes chiffres est $${somme(n)}$. Fais la liste des nombres possibles, puis élimine avec les autres indices.`,
              solution: `L'arrondi à l'unité est $${dz(n) >= 5 ? e + 1 : e}$ : le chiffre des dixièmes est au ${dz(n) >= 5 ? 'moins $5$' : 'plus $4$'}.\n\nAvec la somme des chiffres, il reste : ${sans.map((v) => `$${e}{,}${String(v).padStart(2, '0')}$`).join(' ; ')}.\n\nL'arrondi au dixième est plus ${ce(n) >= 5 ? 'grand : le chiffre des centièmes est au moins $5$' : 'petit : le chiffre des centièmes est au plus $4$'}. Avec le dernier indice, il ne reste que $${d(e * 100 + n, 2)}$.`,
              fautes: I.map(([t], i) => ({ a: rate[i].map(W), m: `Trois indices sont respectés, mais relis celui-ci : « ${t} »` })).filter((x) => x.a.length)
            });
          },
          () => { // s'approcher d'un entier avec des étiquettes
            const [t, c, x, tous] = cherche(() => {
              const u = rnd(2, 9), z = rnd(1, 9), l = [], E = [u - 1, u, z];
              for (const i of [0, 1, 2]) for (const j of [0, 1, 2]) for (const k of [0, 1, 2]) if (differents([i, j, k])) { const s = Number(`${E[i]}${E[j]}${E[k]}`); l.push([s * 10, 1], [s, 2]); }
              const S = l.sort((a, b) => Math.abs(a[0] - u * 100) - Math.abs(b[0] - u * 100));
              return [u, E, S, S.map((v) => v[0])];
            }, ([u, E, S]) => differents(E) && Math.abs(Math.abs(S[0][0] - u * 100) - Math.abs(S[1][0] - u * 100)) > 3);
            const bon = tous[0], cote = Math.sign(bon - t * 100), B = tous.find((v) => Math.sign(v - t * 100) !== cote), E = melange(c), ec = (v) => Math.abs(v - t * 100), [haut, bas] = cote > 0 ? [bon, B] : [B, bon];
            const calc = (v) => (v > t * 100 ? `$${d(v, 2)} - ${t} = ${d(ec(v), 2)}$` : `$${t} - ${d(v, 2)} = ${d(ec(v), 2)}$`);
            return exo({
              title: 'Des étiquettes pour s\'approcher d\'un nombre', skill: 'Chercher',
              statement: `On a trois étiquettes avec les chiffres $${E[0]}$ ; $${E[1]}$ et $${E[2]}$, et une étiquette avec une virgule. On utilise les quatre étiquettes pour écrire un nombre décimal. La virgule n'est ni au début ni à la fin.\n\n**Quel est le nombre le plus proche de $${t}$ ?**`, answer: r(bon, 2),
              hint1: `Cherche d'abord le plus proche parmi les nombres plus grands que $${t}$, puis parmi les nombres plus petits.`, hint2: `Compare les écarts : lequel des deux nombres est à la plus petite distance de $${t}$ ?`,
              solution: `Au-dessus de $${t}$, le plus proche est $${d(haut, 2)}$. On calcule l'écart : ${calc(haut)}.\n\nEn dessous de $${t}$, le plus proche est $${d(bas, 2)}$. On calcule l'écart : ${calc(bas)}.\n\nLe plus petit écart est $${d(ec(bon), 2)}$ : la réponse est $${d(bon, 2)}$.`,
              fautes: [{ a: r(B, 2), m: `C'est le plus proche d'un seul côté de $${t}$. Cherche aussi de l'autre côté, puis compare les écarts.` }, { a: tous.filter((v) => v !== bon && v !== B).map((v) => r(v, 2)), m: `On peut écrire un nombre plus proche de $${t}$. Essaie de changer la place des chiffres après la virgule, ou celui des unités.` }]
            });
          },
          () => { // garder la plus grande borne du bas et la plus petite borne du haut
            const [A, B] = prenoms(2), e = rnd(2, 30) * 100, [lo, hi, lo2, hi2] = cherche(() => { const l = rnd(12, 78), h = l + rnd(4, 16); return [l, h, l - rnd(3, 11), h + rnd(3, 11)]; }, (l) => l.every((v) => v > 0 && v < 100) && l.filter((v) => v % 10 === 0).length === 2 && (l[0] % 10 === 0) !== (l[1] % 10 === 0)).map((v) => v + e), n = hi - lo - 1;
            const l = melange([[lo, 'grand'], [hi, 'petit'], [lo2, 'grand'], [hi2, 'petit']]);
            return exo({
              title: 'Le jeu du nombre caché', skill: 'Raisonner',
              statement: `${A.nom} pense à un nombre qui a **au plus deux chiffres** après la virgule. ${B.nom} propose des nombres. Voici les réponses :\n\n${l.map(([v, t]) => `• « $${d(v, 2)}$ ? » « Mon nombre est plus ${t}. »`).join('\n')}\n\n**Combien de nombres sont encore possibles ?**`, answer: String(n),
              hint1: 'Deux réponses suffisent pour encadrer le nombre caché. Lesquelles sont les plus utiles ?', hint2: `Le nombre caché est plus grand que $${f(lo, 2)}$. Cherche maintenant la borne du haut, puis compte.`,
              solution: `Il est plus grand que $${d(lo2, 2)}$ et que $${d(lo, 2)}$ : on garde $${d(lo, 2)}$. Il est plus petit que $${d(hi, 2)}$ et que $${d(hi2, 2)}$ : on garde $${d(hi, 2)}$.\n\nOn écrit $${f(lo, 2)}$ et $${f(hi, 2)}$. Les nombres possibles vont de $${f(lo + 1, 2)}$ à $${f(hi - 1, 2)}$ : il y en a $${n}$.`,
              fautes: [{ a: String(hi - lo), m: 'C\'est l\'écart entre les bornes, en centièmes. Le nombre caché est-il égal à une borne ? Écris la liste.' }, { a: String(hi - lo + 1), m: 'As-tu compté les deux bornes ? Le nombre caché est strictement entre elles.' },
                { a: [...new Set([hi2 - lo2 - 1, hi2 - lo2, hi2 - lo2 + 1, hi2 - lo - 1, hi - lo2 - 1])].filter((v) => ![n, n + 1, n + 2].includes(v)).map(String), m: 'Tes bornes sont trop éloignées. Pour chaque côté, garde le nombre le plus proche du nombre caché.' }]
            });
          }
        ]
      };
    }
  });
})();
