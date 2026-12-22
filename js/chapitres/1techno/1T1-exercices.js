// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/generators1T8.js, js/complementsLycee.js : ne pas modifier.
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_TX: 'Saisir le taux en pourcentage, sans le symbole %, précédé du signe « - » pour une baisse (par exemple -12,5).',
_PC: 'Saisir le pourcentage sans le symbole % (par exemple 12,5).',
_pct(x, d = 2) { return `${this.dec(x, d)}\\,\\%`; },
_sg(x, d = 2) { return `${x > 0 ? '+' : '-'}${this._pct(Math.abs(x), d)}`; },
_1T1_set(arr) {
    const s = [...new Set(arr)].sort((a, b) => a - b);
    return s.length ? `\\{${s.join(' ; ')}\\}` : '\\varnothing';
  },
_1T1_iv(lo, a, b, hi) { return `${lo ? '[' : ']'}${a} ; ${b}${hi ? ']' : '['}`; },
_1T1_de(w) { return /^[aeiouéèêh]/i.test(w) ? `d'${w}` : `de ${w}`; },
_1T1_que(s) { return /^(il|elle|on|un|une)\b/.test(s) ? `qu'${s}` : `que ${s}`; },
_1T1_PROPS: [
    { t: 'pair', f: (n) => n % 2 === 0 },
    { t: 'impair', f: (n) => n % 2 === 1 },
    { t: 'multiple de $3$', f: (n) => n % 3 === 0 },
    { t: 'multiple de $4$', f: (n) => n % 4 === 0 },
    { t: 'multiple de $5$', f: (n) => n % 5 === 0 },
    { t: 'supérieur ou égal à $20$', f: (n) => n >= 20 },
    { t: 'strictement inférieur à $15$', f: (n) => n < 15 }
  ],
_1T1_EVO: [
    { s: 'Le chiffre d\'affaires mensuel d\'une boulangerie (en euros)', v: [12000, 15000, 18000, 20000, 24000] },
    { s: 'La consommation électrique annuelle d\'un gymnase (en MWh)', v: [80, 120, 150, 200, 250] },
    { s: 'Le nombre de voyageurs quotidiens d\'une ligne de tramway', v: [8000, 12000, 15000, 20000] },
    { s: 'Le prix d\'un ordinateur portable (en euros)', v: [500, 600, 800, 900, 1200] },
    { s: 'Le nombre de colis traités chaque jour par un entrepôt', v: [2000, 2500, 4000, 5000] }
  ],
_1T1_POP: [
    { pre: 'Un club omnisports compte', who: 'adhérents', A: 'pratiquent la natation', B: 'pratiquent le cyclisme', AB: 'pratiquent les deux sports', onlyA: 'pratiquent seulement la natation', cup: 'pratiquent au moins un des deux sports', none: 'ne pratiquent aucun de ces deux sports', N: [120, 150, 180, 200] },
    { pre: 'Une entreprise de transport emploie', who: 'salariés', A: 'ont le permis poids lourd', B: 'ont le permis transport en commun', AB: 'ont les deux permis', onlyA: 'ont seulement le permis poids lourd', cup: 'ont au moins un des deux permis', none: 'n\'ont aucun de ces deux permis', N: [60, 80, 90, 120] },
    { pre: 'Un samedi, une médiathèque a accueilli', who: 'visiteurs', A: 'ont emprunté un livre', B: 'ont emprunté un DVD', AB: 'ont emprunté les deux', onlyA: 'ont emprunté seulement un livre', cup: 'ont emprunté au moins un livre ou un DVD', none: 'n\'ont emprunté ni livre ni DVD', N: [150, 200, 240, 300] },
    { pre: 'Une classe de Première STMG compte', who: 'élèves', A: 'pratiquent un sport en club', B: 'jouent d\'un instrument de musique', AB: 'sont dans les deux cas', onlyA: 'pratiquent un sport en club sans jouer d\'un instrument', cup: 'pratiquent un sport en club ou jouent d\'un instrument', none: 'ne sont dans aucun des deux cas', N: [28, 30, 32, 35] }
  ],
_1T1_IMP: [
    ['l\'entier $n$ est multiple de $6$', 'l\'entier $n$ est multiple de $3$', 'l\'entier $n$ n\'est pas multiple de $6$', 'l\'entier $n$ n\'est pas multiple de $3$', 'imp', '$n = 9$ est multiple de $3$ sans être multiple de $6$'],
    ['l\'entier $n$ se termine par $0$', 'l\'entier $n$ est multiple de $5$', 'l\'entier $n$ ne se termine pas par $0$', 'l\'entier $n$ n\'est pas multiple de $5$', 'imp', '$n = 15$ est multiple de $5$ mais ne se termine pas par $0$'],
    ['le réel $x$ est strictement supérieur à $5$', 'le réel $x$ est strictement supérieur à $2$', 'le réel $x$ est inférieur ou égal à $5$', 'le réel $x$ est inférieur ou égal à $2$', 'imp', '$x = 3$ est strictement supérieur à $2$ sans être strictement supérieur à $5$'],
    ['le quadrilatère $ABCD$ est un carré', 'le quadrilatère $ABCD$ est un rectangle', 'le quadrilatère $ABCD$ n\'est pas un carré', 'le quadrilatère $ABCD$ n\'est pas un rectangle', 'imp', 'un rectangle de côtés $2$ et $5$ n\'est pas un carré'],
    ['le réel $x$ est égal à $3$', 'le réel $x$ vérifie $x^2 = 9$', 'le réel $x$ est différent de $3$', 'le réel $x$ vérifie $x^2 \\neq 9$', 'imp', '$x = -3$ vérifie $x^2 = 9$ mais n\'est pas égal à $3$'],
    ['l\'entier $n$ est multiple de $4$', 'l\'entier $n$ est pair', 'l\'entier $n$ n\'est pas multiple de $4$', 'l\'entier $n$ est impair', 'imp', '$n = 6$ est pair sans être multiple de $4$'],
    ['le triangle $ABC$ est équilatéral', 'le triangle $ABC$ est isocèle', 'le triangle $ABC$ n\'est pas équilatéral', 'le triangle $ABC$ n\'est pas isocèle', 'imp', 'un triangle de côtés $5$, $5$ et $3$ est isocèle sans être équilatéral'],
    ['le réel $x$ vérifie $2x + 1 = 7$', 'le réel $x$ est égal à $3$', 'le réel $x$ vérifie $2x + 1 \\neq 7$', 'le réel $x$ est différent de $3$', 'eq', '$2x + 1 = 7$ équivaut à $2x = 6$, c\'est-à-dire à $x = 3$'],
    ['l\'entier $n$ est multiple de $2$ et de $5$', 'l\'entier $n$ est multiple de $10$', 'l\'entier $n$ n\'est pas multiple à la fois de $2$ et de $5$', 'l\'entier $n$ n\'est pas multiple de $10$', 'eq', 'être multiple de $2$ et de $5$ revient à être multiple de $2 \\times 5 = 10$'],
    ['le réel $x$ vérifie $x - 4 > 0$', 'le réel $x$ est strictement supérieur à $4$', 'le réel $x$ vérifie $x - 4 \\leqslant 0$', 'le réel $x$ est inférieur ou égal à $4$', 'eq', '$x - 4 > 0$ équivaut à $x > 4$ (on ajoute $4$ aux deux membres)'],
    ['l\'entier $n$ est pair', 'l\'entier $n$ est multiple de $3$', 'l\'entier $n$ est impair', 'l\'entier $n$ n\'est pas multiple de $3$', 'ni', '$n = 4$ est pair sans être multiple de $3$, et $n = 9$ est multiple de $3$ sans être pair'],
    ['le quadrilatère $ABCD$ est un rectangle', 'le quadrilatère $ABCD$ est un losange', 'le quadrilatère $ABCD$ n\'est pas un rectangle', 'le quadrilatère $ABCD$ n\'est pas un losange', 'ni', 'un rectangle de côtés $2$ et $5$ n\'est pas un losange, et un losange non carré n\'est pas un rectangle']
  ],
_1T1_DED: [
    ['Si un entier est multiple de $6$, alors il est multiple de $3$.', 'l\'entier $m$', '$m$ est multiple de $6$', '$m$ est multiple de $3$', '$m$ n\'est pas multiple de $6$', '$m$ n\'est pas multiple de $3$'],
    ['Si un quadrilatère est un carré, alors ses diagonales ont la même longueur.', 'le quadrilatère $ABCD$', '$ABCD$ est un carré', 'les diagonales de $ABCD$ ont la même longueur', '$ABCD$ n\'est pas un carré', 'les diagonales de $ABCD$ n\'ont pas la même longueur'],
    ['Si un réel est strictement supérieur à $4$, alors son carré est strictement supérieur à $16$.', 'le réel $a$', '$a$ est strictement supérieur à $4$', '$a^2$ est strictement supérieur à $16$', '$a$ est inférieur ou égal à $4$', '$a^2$ est inférieur ou égal à $16$'],
    ['Si une pièce est conforme, alors sa masse est comprise entre $48$ g et $52$ g.', 'une pièce tirée de la production', 'la pièce est conforme', 'sa masse est comprise entre $48$ g et $52$ g', 'la pièce n\'est pas conforme', 'sa masse n\'est pas comprise entre $48$ g et $52$ g'],
    ['S\'il pleut, alors le terrain de football est mouillé.', 'ce matin', 'il pleut', 'le terrain est mouillé', 'il ne pleut pas', 'le terrain n\'est pas mouillé'],
    ['Si un entier se termine par $5$, alors il est multiple de $5$.', 'l\'entier $m$', '$m$ se termine par $5$', '$m$ est multiple de $5$', '$m$ ne se termine pas par $5$', '$m$ n\'est pas multiple de $5$']
  ],
gen_1T1(tier) {
    const T = '1T1';
    const P = (x, d) => this._pct(x, d);
    const S = (x, d) => this._sg(x, d);
    const I = (x) => this._int(x);
    const D = (x) => this.dec(x, 4);
    const fam = this.randInt(0, 2);
    if (tier === 1) {
      if (fam === 0) {
        const v = this.randInt(0, 2);
        if (v === 0) {
          const N = this.randChoice([400, 500, 600, 800, 1000, 1200]);
          const p = this.randChoice([15, 20, 25, 30, 35, 40, 45, 60]);
          const n = N * p / 100;
          const [grp, what] = this.randChoice([['lycée technologique', 'sont en série STMG'], ['lycée technologique', 'sont demi-pensionnaires'], ['lycée technologique', 'viennent en transport scolaire'], ['entreprise', 'travaillent en équipe de nuit']]);
          const u = grp === 'entreprise' ? 'salariés' : 'élèves';
          return this._xa([String(n), this._VAL], T, 1, 'Appliquer un pourcentage',
            'Calculer un pourcentage d\'un effectif',
            `Un${grp === 'entreprise' ? 'e' : ''} ${grp} compte $${I(N)}$ ${u}, dont $${P(p)}$ ${what}. Combien ${this._1T1_de(u)} cela représente-t-il ?`,
            `$${I(n)}$`,
            [`$${I(N - n)}$`, `$${I(N * p / 10)}$`, `$${I(N + n)}$`],
            'Prendre $t\\,\\%$ d\'un effectif revient à le multiplier par $\\frac{t}{100}$.',
            `Multiplie l'effectif total $${I(N)}$ par $${D(p / 100)}$.`,
            `$${P(p)}$ de $${I(N)}$ : $${D(p / 100)} \\times ${I(N)} = ${I(n)}$ ${u}.`
          );
        }
        if (v === 1) {
          const N = this.randChoice([20, 25, 40, 50, 200, 250, 400, 500]);
          let p;
          do { p = this.randChoice([4, 8, 10, 12, 15, 20, 24, 30, 35, 40, 45, 60, 64, 75, 80]); } while (!Number.isInteger(N * p / 100));
          const n = N * p / 100;
          const [a, b] = this.randChoice([['Sur', 'pièces contrôlées, $X$ sont défectueuses'], ['Sur', 'clients interrogés, $X$ se déclarent satisfaits'], ['Sur', 'trajets d\'une ligne de bus, $X$ sont arrivés à l\'heure']]);
          return this._xa([String(p), this._PC], T, 1, 'Proportion en pourcentage',
            'Exprimer une proportion en pourcentage',
            `${a} $${I(N)}$ ${b.replace('$X$', `$${I(n)}$`)}. Quelle proportion cela représente-t-il, en pourcentage ?`,
            `$${P(p)}$`,
            [`$${P(this._r(100 * N / n) > 100 ? this._r(100 - p) : this._r(100 * N / n))}$`, `$${P(this._r(100 - p))}$`, `$${P(n)}$`],
            'La proportion d\'une partie dans un tout est $\\frac{\\text{effectif de la partie}}{\\text{effectif total}}$ ; on la multiplie par $100$ pour l\'exprimer en pourcentage.',
            `Calcule le quotient $${I(n)} \\div ${I(N)}$, puis multiplie par $100$.`,
            `$${I(n)} \\div ${I(N)} = ${D(p / 100)}$, soit $${P(p)}$.`
          );
        }
        const [num, den] = this.randChoice([[1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8], [7, 8], [1, 20], [3, 20], [7, 20], [9, 25], [1, 40]]);
        const p = this._r(100 * num / den);
        const who = this.randChoice(['des adhérents d\'une association utilisent l\'application de réservation', 'des salariés d\'une PME viennent au travail à vélo', 'des foyers d\'une commune trient leurs biodéchets', 'des élèves d\'un lycée déjeunent à la cantine']);
        return this._xa([this.decText(p), this._PC], T, 1, 'Fraction et pourcentage',
          'Passer d\'une fraction à un pourcentage',
          `Les $\\frac{${num}}{${den}}$ ${who}. Quel pourcentage cela représente-t-il ?`,
          `$${P(p)}$`,
          [`$${P(this._r(num * 100 / (den * 10)) === p ? p + 10 : this._r(num * 10 / den))}$`, `$${P(den)}$`, `$${P(this._r(100 - p))}$`],
          'Un pourcentage est une fraction de dénominateur $100$ : on écrit la fraction sous forme décimale, puis on multiplie par $100$.',
          `Calcule $${num} \\div ${den}$.`,
          `$\\frac{${num}}{${den}} = ${num} \\div ${den} = ${D(num / den)}$, soit $${P(p)}$.`
        );
      }
      if (fam === 1) {
        let A; let B; let inter;
        do {
          A = this.pickDistinct([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 5);
          B = this.pickDistinct([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], this.randInt(4, 5));
          inter = A.filter((x) => B.includes(x));
        } while (inter.length < 1 || inter.length > 3);
        const op = this.randChoice(['cap', 'cup', 'comp']);
        const st = this._1T1_set.bind(this);
        const cup = [...new Set([...A, ...B])];
        const AmB = A.filter((x) => !B.includes(x));
        const BmA = B.filter((x) => !A.includes(x));
        const E = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
        const comp = E.filter((x) => !A.includes(x));
        const a0 = [...A].sort((x, y) => x - y)[0];
        if (op === 'comp') {
          const extra = [...A].sort((x, y) => x - y)[1];
          return this._xa('keep', T, 1, 'Complémentaire d\'un ensemble',
            'Déterminer le complémentaire d\'un ensemble',
            `On note $E$ l'ensemble des entiers de $1$ à $12$ et $A = ${st(A)}$. Quel est le complémentaire $\\bar{A}$ de $A$ dans $E$ ?`,
            `$\\bar{A} = ${st(comp)}$`,
            [`$\\bar{A} = ${st(comp.slice(1))}$`, `$\\bar{A} = ${st([...comp, extra])}$`, `$\\bar{A} = ${st(E.filter((x) => !B.includes(x)))}$`, `$\\bar{A} = ${st(comp.filter((x) => x % 2 === 0))}$`],
            'Le complémentaire $\\bar{A}$ contient exactement les éléments de $E$ qui n\'appartiennent pas à $A$.',
            `Parcours les entiers de $1$ à $12$ et barre ceux de $A$ : $${a0}$ est barré, par exemple.`,
            `On retire de $E$ les éléments de $A$, à savoir ${[...A].sort((x, y) => x - y).map((x) => `$${x}$`).join(', ')} : $\\bar{A} = ${st(comp)}$. Ces deux ensembles n'ont aucun élément commun et leur réunion est $E$.`
          );
        }
        const isCap = op === 'cap';
        const ans = isCap ? inter : cup;
        const sym = isCap ? '\\cap' : '\\cup';
        const wr = isCap
          ? [cup, AmB, BmA, [...inter, ...AmB.slice(0, 1)]]
          : [inter, [...AmB, ...BmA], cup.filter((x) => x !== a0), A];
        return this._xa('keep', T, 1, isCap ? 'Intersection de deux ensembles' : 'Réunion de deux ensembles',
          isCap ? 'Déterminer une intersection' : 'Déterminer une réunion',
          `On considère les ensembles $A = ${st(A)}$ et $B = ${st(B)}$. Quel est l'ensemble $A ${sym} B$ ?`,
          `$A ${sym} B = ${st(ans)}$`,
          wr.filter((w) => st(w) !== st(ans)).map((w) => `$A ${sym} B = ${st(w)}$`),
          isCap ? 'L\'intersection $A \\cap B$ est formée des éléments qui appartiennent à la fois à $A$ et à $B$.' : 'La réunion $A \\cup B$ est formée des éléments qui appartiennent à $A$ ou à $B$ (ou aux deux), chacun écrit une seule fois.',
          isCap ? `Pour chaque élément de $A$, regarde s'il figure aussi dans $B$ : commence par $${a0}$.` : `Écris tous les éléments de $A$, puis ajoute ceux de $B$ qui n'y figurent pas encore.`,
          isCap
            ? `Les éléments communs à $A$ et à $B$ sont ${inter.sort((x, y) => x - y).map((x) => `$${x}$`).join(', ')} : $A \\cap B = ${st(inter)}$.`
            : `On réunit les éléments des deux ensembles sans répéter les éléments communs (${inter.sort((x, y) => x - y).map((x) => `$${x}$`).join(', ')}) : $A \\cup B = ${st(cup)}$.`
        );
      }
      for (let k = 0; k < 200; k++) {
        const [p, q] = this.pickDistinct(this._1T1_PROPS, 2);
        const et = Math.random() < 0.5;
        const R = Array.from({ length: 40 }, (_, i) => i + 1);
        const both = R.filter((n) => p.f(n) && q.f(n));
        const onlyP = R.filter((n) => p.f(n) && !q.f(n));
        const onlyQ = R.filter((n) => !p.f(n) && q.f(n));
        const none = R.filter((n) => !p.f(n) && !q.f(n));
        let ans; let wr;
        if (et) {
          if (!both.length || !onlyP.length || !onlyQ.length || !none.length) continue;
          ans = this.randChoice(both);
          wr = [this.randChoice(onlyP), this.randChoice(onlyQ), this.randChoice(none)];
        } else {
          if (none.length < 3 || !(onlyP.length + onlyQ.length)) continue;
          ans = this.randChoice([...onlyP, ...onlyQ]);
          wr = this.pickDistinct(none, 3);
        }
        const conn = et ? 'et' : 'ou';
        const desc = (n) => `$${n}$ ${p.f(n) ? 'est' : 'n\'est pas'} ${p.t} et ${q.f(n) ? 'est' : 'n\'est pas'} ${q.t}`;
        const all = [ans, ...wr].sort((x, y) => x - y);
        return this._xa('keep', T, 1, `Connecteur « ${conn} »`,
          `Utiliser le connecteur logique « ${conn} »`,
          `Lequel des entiers suivants vérifie la proposition « $n$ est ${p.t} ${conn} $n$ est ${q.t} » ?`,
          `$${ans}$`,
          wr.map((w) => `$${w}$`),
          et ? 'Une proposition « $P$ et $Q$ » est vraie seulement lorsque $P$ et $Q$ sont vraies toutes les deux.' : 'Une proposition « $P$ ou $Q$ » est vraie dès que l\'une au moins des deux est vraie : le « ou » mathématique est inclusif.',
          `Pour chacun des quatre entiers, teste d'abord la condition « $n$ est ${p.t} ».`,
          `${all.map(desc).join(' ; ')}. ${et ? `Seul $${ans}$ vérifie les deux conditions à la fois.` : `Seul $${ans}$ vérifie au moins l'une des deux conditions.`}`
        );
      }
      return this.gen_1T1(1);
    }
    if (tier === 2) {
      if (fam === 0) {
        const c = this.randChoice(this._1T1_EVO);
        const V0 = this.randChoice(c.v);
        const t = this.randChoice([-30, -25, -20, -15, -12, -10, -8, -5, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40]);
        const V1 = this._r(V0 * (1 + t / 100));
        if (Math.random() < 0.5) {
          return this._xa([String(t), this._TX], T, 2, 'Taux d\'évolution',
            'Calculer un taux d\'évolution entre deux valeurs',
            `${c.s} passe de $${I(V0)}$ à $${I(V1)}$. Quel est le taux d'évolution ?`,
            `$${S(t)}$`,
            [`$${S(-t)}$`, `$${S(this._r((V1 - V0) / V1 * 100))}$`, `$${S(this._r(100 * V1 / V0))}$`],
            'Le taux d\'évolution d\'une valeur $V_0$ à une valeur $V_1$ est $\\frac{V_1 - V_0}{V_0}$, à écrire ensuite en pourcentage.',
            `Calcule d'abord la variation $V_1 - V_0 = ${I(V1)} - ${I(V0)}$, puis divise par la valeur de départ.`,
            `$\\frac{${I(V1)} - ${I(V0)}}{${I(V0)}} = \\frac{${I(this._r(V1 - V0))}}{${I(V0)}} = ${D(t / 100)}$, soit un taux de $${S(t)}$.`
          );
        }
        return this._xa([this.decText(V1), this._VAL], T, 2, 'Valeur après une évolution',
          'Appliquer un taux d\'évolution',
          `${c.s} vaut $${I(V0)}$, puis ${t > 0 ? 'augmente' : 'diminue'} de $${P(Math.abs(t))}$. Quelle est sa nouvelle valeur ?`,
          `$${I(V1)}$`,
          [`$${I(this._r(V0 * (1 - t / 100)))}$`, `$${I(this._r(V0 * Math.abs(t) / 100))}$`, `$${I(V0 + t)}$`],
          `${t > 0 ? 'Augmenter' : 'Diminuer'} de $t\\,\\%$ revient à multiplier par le coefficient multiplicateur $1 ${t > 0 ? '+' : '-'} \\frac{t}{100}$.`,
          `Le coefficient multiplicateur vaut $${D(1 + t / 100)}$ ; multiplie $${I(V0)}$ par ce nombre.`,
          `$${I(V0)} \\times ${D(1 + t / 100)} = ${I(V1)}$.`
        );
      }
      if (fam === 1) {
        const c = this.randChoice(this._1T1_POP);
        let N; let a; let b; let ab;
        do {
          N = this.randChoice(c.N);
          a = this.randInt(Math.round(N * 0.25), Math.round(N * 0.6));
          b = this.randInt(Math.round(N * 0.2), Math.round(N * 0.5));
          ab = this.randInt(2, Math.min(a, b) - 2);
        } while (a + b - ab >= N || a === b);
        const cupN = a + b - ab;
        const v = this.randInt(0, 2);
        const q = v === 0 ? c.cup : v === 1 ? c.none : c.onlyA;
        const r = v === 0 ? cupN : v === 1 ? N - cupN : a - ab;
        const st = `${c.pre} $${N}$ ${c.who}. Parmi eux, $${a}$ ${c.A}, $${b}$ ${c.B} et $${ab}$ ${c.AB}. Combien ${this._1T1_de(c.who)} ${q} ?`;
        const sol0 = `Notons $A$ l'ensemble des ${c.who} qui ${c.A.replace(/^(\S+)/, '$1')} et $B$ celui des ${c.who} qui ${c.B}. $\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B) = ${a} + ${b} - ${ab} = ${cupN}$.`;
        return this._xa([String(r), this._VAL], T, 2, v === 0 ? 'Cardinal d\'une réunion' : v === 1 ? 'Complémentaire d\'une réunion' : 'Éléments d\'un seul ensemble',
          'Dénombrer à l\'aide d\'une réunion et d\'une intersection',
          st,
          `$${r}$`,
          v === 0 ? [`$${a + b}$`, `$${N - cupN}$`, `$${a + b - 2 * ab}$`] : v === 1 ? [`$${cupN}$`, `$${N - a - b}$` , `$${N - a - b + 2 * ab}$`] : [`$${a}$`, `$${b - ab}$`, `$${a + ab}$`],
          v === 2 ? 'Les éléments de $A$ se partagent entre ceux qui sont aussi dans $B$ et ceux qui n\'y sont pas : $\\text{Card}(A) = \\text{Card}(A \\cap B) + \\text{Card}(A \\cap \\bar{B})$.' : v === 1 ? 'On dénombre d\'abord la réunion $A \\cup B$ grâce à $\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B)$, puis on passe au complémentaire dans la population totale.' : 'Pour deux ensembles finis : $\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B)$, car les éléments communs sont comptés deux fois dans la somme.',
          v === 2 ? `Parmi les $${a}$ ${c.who} concernés, retire ceux qui ${c.AB}.` : `Les $${ab}$ ${c.who} qui ${c.AB} sont comptés deux fois dans $${a} + ${b}$.`,
          v === 0 ? sol0 : v === 1 ? `${sol0} Les autres ${c.who} ${c.none} : $${N} - ${cupN} = ${r}$.` : `Parmi les $${a}$ ${c.who} qui ${c.A}, $${ab}$ ${c.AB} : il en reste $${a} - ${ab} = ${r}$ qui ${c.onlyA}.`
        );
      }
      let a; let b; let c; let d;
      do {
        [a, c, b, d] = this.pickDistinct([-9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 4).sort((x, y) => x - y);
      } while (b - c < 1);
      const [il, ih, jl, jh] = [0, 0, 0, 0].map(() => Math.random() < 0.5);
      const iv = this._1T1_iv.bind(this);
      const Itx = iv(il, a, b, ih); const Jtx = iv(jl, c, d, jh);
      const isCap = Math.random() < 0.5;
      const capT = iv(jl, c, b, ih); const cupT = iv(il, a, d, jh);
      const ans = isCap ? capT : cupT;
      const wr = isCap ? [cupT, iv(!jl, c, b, !ih), iv(il, a, c, !jl)] : [capT, iv(!il, a, d, !jh), Itx];
      const sym = isCap ? '\\cap' : '\\cup';
      const inc = (x) => (x ? 'incluse' : 'exclue');
      return this._xa('keep', T, 2, isCap ? 'Intersection d\'intervalles' : 'Réunion d\'intervalles',
        isCap ? 'Déterminer l\'intersection de deux intervalles' : 'Déterminer la réunion de deux intervalles',
        `On considère les intervalles $I = ${Itx}$ et $J = ${Jtx}$. Quel est l'ensemble $I ${sym} J$ ?`,
        `$I ${sym} J = ${ans}$`,
        wr.filter((w) => w !== ans).map((w) => `$I ${sym} J = ${w}$`),
        isCap ? 'Un réel appartient à $I \\cap J$ lorsqu\'il appartient aux deux intervalles : on garde la partie commune, avec ses crochets d\'origine.' : 'Un réel appartient à $I \\cup J$ lorsqu\'il appartient à l\'un au moins des deux intervalles : on regroupe les deux parties.',
        `Place les bornes $${a}$, $${c}$, $${b}$ et $${d}$ sur une droite graduée et colorie chacun des deux intervalles.`,
        isCap
          ? `Les deux intervalles se chevauchent entre $${c}$ et $${b}$. La borne $${c}$ vient de $J$ (${inc(jl)}) et la borne $${b}$ vient de $I$ (${inc(ih)}) : $I \\cap J = ${capT}$.`
          : `Comme $${c} < ${b}$, les deux intervalles se chevauchent et leur réunion est d'un seul tenant, de $${a}$ (borne de $I$, ${inc(il)}) à $${d}$ (borne de $J$, ${inc(jh)}) : $I \\cup J = ${cupT}$.`
      );
    }
    if (tier === 3) {
      if (fam === 0) {
        const c = this.randChoice(this._1T1_EVO);
        if (Math.random() < 0.6) {
          let t1; let t2; let g;
          do {
            t1 = this.randChoice([-40, -30, -25, -20, -10, -5, 5, 10, 20, 25, 30, 40, 50]);
            t2 = this.randChoice([-40, -30, -20, -10, -5, 5, 10, 20, 30, 50]);
            g = this._r(((1 + t1 / 100) * (1 + t2 / 100) - 1) * 100);
          } while (g === 0 || g === t1 + t2);
          return this._xa([this.decText(g), this._TX], T, 3, 'Deux évolutions successives',
            'Calculer un taux d\'évolution global',
            `${c.s} ${t1 > 0 ? 'augmente' : 'diminue'} de $${P(Math.abs(t1))}$ une première année, puis ${t2 > 0 ? 'augmente' : 'diminue'} de $${P(Math.abs(t2))}$ l'année suivante. Quel est le taux d'évolution global sur les deux années ?`,
            `$${S(g)}$`,
            [`$${S(t1 + t2 === 0 ? -g : t1 + t2)}$`, `$${S(-g)}$`, `$${S(this._r(t1 * t2 / 100) || 3)}$`],
            'Le coefficient multiplicateur global d\'évolutions successives est le produit des coefficients multiplicateurs.',
            `Les coefficients sont $${D(1 + t1 / 100)}$ et $${D(1 + t2 / 100)}$ : multiplie-les.`,
            `$CM = ${D(1 + t1 / 100)} \\times ${D(1 + t2 / 100)} = ${D(1 + g / 100)}$, donc le taux global est $${D(1 + g / 100)} - 1 = ${D(g / 100)}$, soit $${S(g)}$. Les taux ne s'additionnent pas : $${S(t1 + t2)}$ serait faux.`
          );
        }
        const [t, r] = this.randChoice([[25, -20], [100, -50], [150, -60], [300, -75], [400, -80], [60, -37.5], [-20, 25], [-50, 100], [-60, 150], [-75, 300], [-80, 400], [-37.5, 60], [-90, 900], [-10, 11.1111]]).filter(() => true);
        if (Math.abs(r - 11.1111) < 1e-3) return this.gen_1T1(3);
        return this._xa([this.decText(r), this._TX], T, 3, 'Évolution réciproque',
          'Calculer un taux réciproque',
          `${c.s} a ${t > 0 ? 'augmenté' : 'diminué'} de $${P(Math.abs(t))}$. De quel pourcentage cette grandeur doit-elle évoluer pour revenir à sa valeur de départ ?`,
          `$${S(r)}$`,
          [`$${S(-t)}$`, `$${S(-r)}$`, `$${S(this._r(-t / 2))}$`],
          'L\'évolution réciproque a pour coefficient multiplicateur l\'inverse du coefficient de départ.',
          `Le coefficient de départ vaut $${D(1 + t / 100)}$ ; calcule son inverse.`,
          `$\\frac{1}{${D(1 + t / 100)}} = ${D(1 + r / 100)}$, donc il faut une évolution de $${D(1 + r / 100)} - 1 = ${D(r / 100)}$, soit $${S(r)}$ (et non $${S(-t)}$).`
        );
      }
      if (fam === 1) {
        const row = this.randChoice(this._1T1_IMP);
        const [p, q, np, nq, kind, why] = row;
        if (Math.random() < 0.5 || kind !== 'imp') {
          const swap = kind === 'imp' && Math.random() < 0.5;
          const [X, Y] = swap ? [q, p] : [p, q];
          const ans = kind === 'eq' ? 'nécessaire et suffisante' : kind === 'ni' ? 'ni nécessaire ni suffisante' : swap ? 'nécessaire mais pas suffisante' : 'suffisante mais pas nécessaire';
          const all = ['suffisante mais pas nécessaire', 'nécessaire mais pas suffisante', 'nécessaire et suffisante', 'ni nécessaire ni suffisante'];
          const expl = kind === 'eq'
            ? `Les deux propositions sont équivalentes : ${why}. Chacune implique l'autre, donc $P$ est une condition nécessaire et suffisante pour $Q$.`
            : kind === 'ni'
              ? `Aucune des deux implications n'est vraie : ${why}. La condition $P$ n'est donc ni nécessaire ni suffisante pour $Q$.`
              : swap
                ? `L'implication « $Q \\Rightarrow P$ » est vraie : dès que ${p}, on a ${q}. Donc $P$ est nécessaire pour $Q$. En revanche « $P \\Rightarrow Q$ » est fausse : ${why}. Donc $P$ n'est pas suffisante.`
                : `L'implication « $P \\Rightarrow Q$ » est vraie : dès que ${p}, on a ${q}. Donc $P$ est suffisante pour $Q$. La réciproque est fausse : ${why}. Donc $P$ n'est pas nécessaire.`;
          return this._xa('keep', T, 3, 'Condition nécessaire, condition suffisante',
            'Distinguer condition nécessaire et condition suffisante',
            `On considère les propositions $P$ : « ${X} » et $Q$ : « ${Y} ». Pour que $Q$ soit vraie, la condition $P$ est :`,
            ans,
            all.filter((x) => x !== ans),
            '$P$ est suffisante pour $Q$ lorsque « $P \\Rightarrow Q$ » est vraie ; $P$ est nécessaire pour $Q$ lorsque « $Q \\Rightarrow P$ » est vraie.',
            'Examine séparément les deux implications « $P \\Rightarrow Q$ » et « $Q \\Rightarrow P$ », en cherchant un contre-exemple pour chacune.',
            expl
          );
        }
        const rec = Math.random() < 0.5;
        const cap = (s) => `Si ${s.replace(/^le /, 'le ').replace(/^l'/, 'l\'')}`;
        const imp = (u, v) => `${cap(u)}, alors ${v}.`;
        const opts = { rec: imp(q, p), contra: imp(nq, np), inv: imp(np, nq), neg: imp(p, nq) };
        const ans = rec ? opts.rec : opts.contra;
        return this._xa('keep', T, 3, rec ? 'Réciproque d\'une implication' : 'Contraposée d\'une implication',
          rec ? 'Écrire la réciproque d\'une implication' : 'Écrire la contraposée d\'une implication',
          `On considère l'implication « ${imp(p, q).slice(0, -1)} ». Quelle est sa ${rec ? 'réciproque' : 'contraposée'} ?`,
          ans,
          Object.values(opts).filter((x) => x !== ans),
          rec ? 'La réciproque de « si $P$, alors $Q$ » est « si $Q$, alors $P$ » : on échange l\'hypothèse et la conclusion.' : 'La contraposée de « si $P$, alors $Q$ » est « si non $Q$, alors non $P$ » : on échange et on nie l\'hypothèse et la conclusion.',
          `Repère l'hypothèse « ${p} » et la conclusion « ${q} ».`,
          rec
            ? `On échange l'hypothèse et la conclusion : « ${opts.rec} » Ici l'implication de départ est vraie mais sa réciproque est fausse : ${why}.`
            : `On échange l'hypothèse et la conclusion en les niant : « ${opts.contra} » Une implication et sa contraposée sont toujours vraies ou fausses en même temps.`
        );
      }
      if (Math.random() < 0.5) {
        const [a, b] = this.randChoice([[6, 4], [4, 8], [9, 6], [10, 4], [15, 10], [6, 9], [8, 12], [12, 8], [10, 15], [14, 4]]);
        const M = 60;
        const ok = (n) => n % a === 0 && n % b !== 0;
        const all = Array.from({ length: M }, (_, i) => i + 1).filter(ok);
        const wr = [b, a * b / this.gcd(a, b), a + 1, 2 * b].filter((x) => x <= M && !ok(x));
        return this._xa([String(a), 'Saisir un entier.', all.slice(1).map(String)], T, 3, 'Trouver un contre-exemple',
          'Réfuter une affirmation par un contre-exemple',
          `On considère l'affirmation : « tout entier multiple de $${a}$ est multiple de $${b}$ ». Quel entier compris entre $1$ et $${M}$ est un contre-exemple à cette affirmation ?`,
          `$${a}$`,
          wr.map((x) => `$${x}$`),
          'Un contre-exemple à « tout objet qui vérifie $P$ vérifie $Q$ » est un objet qui vérifie $P$ mais pas $Q$.',
          `Cherche un multiple de $${a}$ qui n'est pas multiple de $${b}$ : essaie les premiers multiples de $${a}$.`,
          `$${a}$ est multiple de $${a}$ mais n'est pas multiple de $${b}$ : c'est un contre-exemple, et l'affirmation est fausse. (Tout multiple de $${a}$ non multiple de $${b}$ convient, par exemple ${all.slice(1, 3).map((x) => `$${x}$`).join(' ou ')}.)`
        );
      }
      const k = this.randInt(3, 9);
      const all = Array.from({ length: k + 1 }, (_, i) => i);
      return this._xa([String(k), 'Saisir un entier naturel.', all.slice(0, -1).map(String)], T, 3, 'Contre-exemple et inégalité',
        'Réfuter une affirmation par un contre-exemple',
        `On considère l'affirmation : « pour tout entier naturel $n$, $n^2 > ${k}n$ ». Quel entier naturel est un contre-exemple à cette affirmation ?`,
        `$${k}$`,
        [`$${k + 1}$`, `$${k + 2}$`, `$${2 * k}$`],
        'Un contre-exemple est une valeur de $n$ pour laquelle l\'inégalité annoncée est fausse.',
        `Compare $n^2$ et $${k}n$ pour quelques entiers, par exemple $n = 1$, puis $n = ${k + 1}$.`,
        `Pour $n = ${k}$ : $n^2 = ${k * k}$ et $${k}n = ${k * k}$, donc $n^2 > ${k}n$ est fausse. L'affirmation est fausse. (Les entiers de $0$ à $${k}$ sont tous des contre-exemples : pour $n \\geqslant 1$, $n^2 > ${k}n$ équivaut à $n > ${k}$.)`
      );
    }
    if (fam === 0) {
      const c = this.randChoice(this._1T1_POP);
      let N; let a; let b; let ab; let none;
      do {
        N = this.randChoice(c.N);
        a = this.randInt(Math.round(N * 0.3), Math.round(N * 0.6));
        b = this.randInt(Math.round(N * 0.25), Math.round(N * 0.55));
        ab = this.randInt(2, Math.min(a, b) - 2);
        none = N - (a + b - ab);
      } while (none < 1 || a === b);
      return this._xa([String(ab), this._VAL], T, 4, 'Retrouver une intersection',
        'Dénombrer une intersection à partir d\'une réunion',
        `${c.pre} $${N}$ ${c.who}. On sait que $${a}$ ${c.A}, que $${b}$ ${c.B} et que $${none}$ ${c.none}. Combien ${this._1T1_de(c.who)} ${c.AB} ?`,
        `$${ab}$`,
        [a + b - N, N - a - b + none, a + b - none].map((v) => `$${v > 0 ? v : a + b}$`),
        'On calcule d\'abord le nombre d\'éléments de la réunion à l\'aide du complémentaire, puis on utilise $\\text{Card}(A \\cap B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cup B)$.',
        `Les ${c.who} qui ${c.cup} sont au nombre de $${N} - ${none}$.`,
        `$\\text{Card}(A \\cup B) = ${N} - ${none} = ${N - none}$. Donc $\\text{Card}(A \\cap B) = ${a} + ${b} - ${N - none} = ${ab}$ : $${ab}$ ${c.who} ${c.AB}.`
      );
    }
    if (fam === 1) {
      const [t1, t2] = this.randChoice([[20, -25], [-20, 50], [10, -20], [50, -40], [-10, -20], [20, 25], [-25, 20], [40, -50], [-30, 50], [60, -25], [-40, 25], [25, -12], [-20, -25], [30, 10]]);
      const g = this._r(((1 + t1 / 100) * (1 + t2 / 100) - 1) * 100);
      const c = this.randChoice(this._1T1_EVO);
      return this._xa([this.decText(t2), this._TX], T, 4, 'Évolution manquante',
        'Déterminer une évolution connaissant le taux global',
        `${c.s} ${t1 > 0 ? 'augmente' : 'diminue'} de $${P(Math.abs(t1))}$ une première année. Sur les deux années, l'évolution globale est ${g > 0 ? 'une hausse' : 'une baisse'} de $${P(Math.abs(g))}$. Quel a été le taux d'évolution la deuxième année ?`,
        `$${S(t2)}$`,
        [`$${S(this._r(g - t1) || 2)}$`, `$${S(-t2)}$`, `$${S(this._r(t1 - g) || 3)}$`],
        'Le coefficient global est le produit des coefficients annuels : on obtient celui de la deuxième année par un quotient.',
        `Le coefficient global vaut $${D(1 + g / 100)}$ et celui de la première année $${D(1 + t1 / 100)}$.`,
        `$CM_2 = \\frac{${D(1 + g / 100)}}{${D(1 + t1 / 100)}} = ${D(1 + t2 / 100)}$, donc le taux de la deuxième année est $${D(t2 / 100)}$, soit $${S(t2)}$ (on ne soustrait pas les taux).`
      );
    }
    const [imp, obj, p, q, np, nq] = this.randChoice(this._1T1_DED);
    const kase = this.randChoice(['P', 'nQ', 'Q', 'nP']);
    const fact = { P: p, nQ: nq, Q: q, nP: np }[kase];
    const rien = 'On ne peut rien en déduire.';
    const ccl = (s) => `On peut en déduire ${this._1T1_que(s)}.`;
    const ans = kase === 'P' ? ccl(q) : kase === 'nQ' ? ccl(np) : rien;
    const pool = [ccl(q), ccl(np), ccl(p), ccl(nq), rien].filter((x) => x !== ans && x !== ccl(fact));
    const objTxt = obj === 'ce matin' ? 'Ce matin' : `Pour ${obj}`;
    const expl = kase === 'P'
      ? `L'hypothèse de l'implication est vérifiée, donc sa conclusion l'est aussi : ${q}.`
      : kase === 'nQ'
        ? `On utilise la contraposée, qui est vraie elle aussi : « si ${nq}, alors ${np} ». Comme ${nq}, on en déduit ${this._1T1_que(np)}.`
        : kase === 'Q'
          ? `Savoir que ${q} ne permet pas de conclure : ce serait utiliser la réciproque, qui n'est pas forcément vraie. On ne peut rien en déduire sur la proposition « ${p} ».`
          : `Savoir que ${np} ne permet pas de conclure : une implication ne dit rien lorsque son hypothèse est fausse. On ne peut rien en déduire sur la proposition « ${q} ».`;
    return this._xa('keep', T, 4, 'Raisonner avec une implication',
      'Utiliser une implication et sa contraposée',
      `On admet la proposition : « ${imp} » ${objTxt}, on sait ${this._1T1_que(fact)}. Que peut-on en déduire ?`,
      ans,
      pool,
      'Une implication vraie « si $P$, alors $Q$ » permet de conclure $Q$ lorsque $P$ est vraie, et non $P$ lorsque $Q$ est fausse (contraposée) ; dans les autres cas, on ne peut rien conclure.',
      `Repère si l'information « ${fact} » correspond à l'hypothèse, à la conclusion ou à la négation de l'une d'elles.`,
      expl
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const ff = (n, d) => G.formatFraction(n, d);
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const FRACTION = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1T1() {
      const a = rnd(2, 6), b = a + rnd(1, 5);
      return {
        type: 'calcul', sujet: 'différence de fractions', intro: `Voici le calcul ${de(nom())}.`, fausse: 2,
        lignes: [`$${fr(1, a)} - ${fr(1, b)} + 1$`, `$= ${fr(1, b - a)} + 1$`.replace(fr(1, 1), '1'), `$= ${ff(1 + b - a, b - a)}$`],
        pourquoi: 'On ne soustrait pas les dénominateurs : il faut d\'abord réduire au même dénominateur.',
        correction: `$${fr(1, a)} - ${fr(1, b)} = ${fr(`${b} - ${a}`, a * b)} = ${fr(b - a, a * b)}$, donc le résultat est $${ff(b - a + a * b, a * b)}$.`,
        demande: `Quel est le résultat juste ?${FRACTION}`, reponse: qa(b - a + a * b, a * b),
        indice: `Compare $${fr(1, a)}$ avec la différence proposée.`, indice2: `Un dénominateur commun est $${a} \\times ${b}$.`
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1T1"] = "24f018";
