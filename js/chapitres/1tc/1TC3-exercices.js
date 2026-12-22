// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_1TC2_TAB: [
    { pop: 'salariés d\'une entreprise', u: 'salariés', one: 'un salarié', rows: ['Cadres', 'Non-cadres'], cols: ['Télétravail', 'Pas de télétravail'], r: ['cadres', 'non-cadres'], c: ['salariés en télétravail', 'salariés sans télétravail'] },
    { pop: 'clients d\'une agence de voyages', u: 'clients', one: 'un client', rows: ['Moins de 40 ans', '40 ans ou plus'], cols: ['Réservation en ligne', 'Réservation en agence'], r: ['clients de moins de 40 ans', 'clients de 40 ans ou plus'], c: ['clients ayant réservé en ligne', 'clients ayant réservé en agence'] },
    { pop: 'élèves de Première d\'un lycée', u: 'élèves', one: 'un élève', rows: ['Demi-pensionnaires', 'Externes'], cols: ['Transport scolaire', 'Autre moyen'], r: ['demi-pensionnaires', 'externes'], c: ['élèves venant en transport scolaire', 'élèves venant par un autre moyen'] },
    { pop: 'habitants d\'une commune interrogés lors d\'une enquête', u: 'habitants interrogés', one: 'un habitant', rows: ['Moins de 30 ans', '30 ans ou plus'], cols: ['Pratique un sport', 'Ne pratique pas de sport'], r: ['habitants de moins de 30 ans', 'habitants de 30 ans ou plus'], c: ['sportifs', 'non-sportifs'] },
    { pop: 'adhérents d\'une médiathèque', u: 'adhérents', one: 'un adhérent', rows: ['Moins de 18 ans', '18 ans ou plus'], cols: ['Emprunte des BD', 'N\'emprunte pas de BD'], r: ['adhérents de moins de 18 ans', 'adhérents de 18 ans ou plus'], c: ['emprunteurs de BD', 'adhérents qui n\'empruntent pas de BD'] }
  ],
_1TC2_mk() {
    for (let k = 0; k < 500; k++) {
      const N = this.randChoice([200, 250, 400, 500, 800, 1000]);
      const n1 = N * this.randChoice([30, 40, 45, 55, 60, 70]) / 100;
      const n2 = N - n1;
      const f1 = this.randInt(2, 18) * 5; const f2 = this.randInt(2, 18) * 5;
      const a = n1 * f1 / 100; const c = n2 * f2 / 100;
      if (!Number.isInteger(n1) || !Number.isInteger(a) || !Number.isInteger(c) || f1 === f2) continue;
      return { N, n1, n2, a, b: n1 - a, c, d: n2 - c, k1: a + c, k2: N - a - c, f1, f2 };
    }
    return { N: 200, n1: 80, n2: 120, a: 20, b: 60, c: 60, d: 60, k1: 80, k2: 120, f1: 25, f2: 50 };
  },
_1TC2_tab(C, t) {
    const I = (x) => `$${this._int(x)}$`;
    return this._xtab(['', C.cols[0], C.cols[1], 'Total'], [
      [C.rows[0], I(t.a), I(t.b), I(t.n1)],
      [C.rows[1], I(t.c), I(t.d), I(t.n2)],
      ['Total', I(t.k1), I(t.k2), I(t.N)]
    ]);
  },
_1TC3_ARB: [
    { pop: 'des clients d\'un magasin', A: 'possèdent une carte de fidélité', nA: 'n\'en possèdent pas', B: 'achètent un produit en promotion', one: 'un client', Ad: 'le client possède une carte de fidélité', Bd: 'le client achète un produit en promotion', qAB: 'qu\'un client possède une carte de fidélité et achète un produit en promotion', qBA: 'qu\'un client possédant une carte de fidélité achète un produit en promotion', qAsB: 'qu\'un client ayant acheté un produit en promotion possède une carte de fidélité' },
    { fem: true, pop: 'des pièces produites par une usine', A: 'proviennent de l\'atelier 1', nA: 'proviennent de l\'atelier 2', B: 'sont soumises à un contrôle renforcé', one: 'une pièce', Ad: 'la pièce provient de l\'atelier 1', Bd: 'la pièce est soumise à un contrôle renforcé', qAB: 'qu\'une pièce provienne de l\'atelier 1 et soit soumise à un contrôle renforcé', qBA: 'qu\'une pièce de l\'atelier 1 soit soumise à un contrôle renforcé', qAsB: 'qu\'une pièce soumise à un contrôle renforcé provienne de l\'atelier 1' },
    { pop: 'des abonnés d\'une plateforme de vidéo', A: 'ont un forfait premium', nA: 'ont un forfait standard', B: 'regardent au moins un documentaire par semaine', one: 'un abonné', Ad: 'l\'abonné a un forfait premium', Bd: 'l\'abonné regarde au moins un documentaire par semaine', qAB: 'qu\'un abonné ait un forfait premium et regarde au moins un documentaire par semaine', qBA: 'qu\'un abonné premium regarde au moins un documentaire par semaine', qAsB: 'qu\'un abonné qui regarde au moins un documentaire par semaine ait un forfait premium' },
    { pop: 'des visiteurs d\'un salon', A: 'viennent en train', nA: 'viennent par un autre moyen', B: 'assistent à une conférence', one: 'un visiteur', Ad: 'le visiteur vient en train', Bd: 'le visiteur assiste à une conférence', qAB: 'qu\'un visiteur vienne en train et assiste à une conférence', qBA: 'qu\'un visiteur venu en train assiste à une conférence', qAsB: 'qu\'un visiteur ayant assisté à une conférence soit venu en train' },
    { pop: 'des jours de l\'année dans une ville', A: 'sont pluvieux', nA: 'sont secs', B: 'connaissent un retard du bus de 8 h', one: 'un jour', Ad: 'le jour est pluvieux', Bd: 'le bus de 8 h est en retard', qAB: 'qu\'un jour soit pluvieux et que le bus de 8 h soit en retard', qBA: 'que le bus de 8 h soit en retard un jour de pluie', qAsB: 'qu\'un jour où le bus de 8 h est en retard soit pluvieux' }
  ],
_1TC3_BER: [
    { s: 'À chaque tir, un archer atteint la cible avec une probabilité de $P$, indépendamment des autres tirs.', S: 'la flèche atteint la cible', tr: 'tirs', d: [0.6, 0.7, 0.8, 0.9] },
    { s: 'Une graine de tomate germe avec une probabilité de $P$ ; les graines germent indépendamment les unes des autres.', S: 'la graine germe', tr: 'graines semées', d: [0.7, 0.8, 0.9] },
    { s: 'Une machine produit une pièce défectueuse avec une probabilité de $P$ ; les pièces sont défectueuses ou non indépendamment les unes des autres.', S: 'la pièce est défectueuse', tr: 'pièces contrôlées', d: [0.1, 0.2, 0.3] },
    { s: 'On lance un dé équilibré à six faces ; les lancers sont indépendants.', S: 'on obtient $6$', tr: 'lancers', f: [1, 6] },
    { s: 'On lance une pièce de monnaie équilibrée ; les lancers sont indépendants.', S: 'on obtient pile', tr: 'lancers', f: [1, 2] },
    { s: 'Une roue de loterie équilibrée comporte $K$ secteurs identiques dont un seul est gagnant ; les parties sont indépendantes.', S: 'le secteur gagnant sort', tr: 'parties', f: [1, 0] }
  ],
_XPROB: 'Saisir la valeur exacte : écriture décimale, ou fraction si le résultat ne tombe pas juste (par exemple 0,35 ou 7/30).',
_1TC3_v(n, d) {
    const g = this.gcd(Math.abs(n), d); n /= g; d /= g;
    const v = n / d;
    if (Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-9) return { tex: this.dec(v, 4), txt: this.decText(v, 4), v, n, d };
    return { tex: this.frac(n, d), txt: `${n}/${d}`, v, n, d };
  },
_1TC3_ds(r, list) {
    const out = []; const vals = [r.v];
    const push = (tex) => {
      const v = this.numValue(tex);
      if (v === null || !(v > 0 && v < 1) || vals.some((w) => Math.abs(w - v) < 1e-9)) return;
      vals.push(v); out.push(tex);
    };
    list.forEach(push);
    [this._1TC3_v(r.d - r.n, r.d), this._1TC3_v(r.n, 2 * r.d), this._1TC3_v(r.n * r.n, r.d * r.d), this._1TC3_v(r.n, r.d + 1), this._1TC3_v(r.d - r.n, 2 * r.d), this._1TC3_v(r.n + 1, r.d + 2), this._1TC3_v(1, r.d + 1), this._1TC3_v(3 * r.n, 4 * r.d), this._1TC3_v(2 * r.n, 2 * r.d + 1)]
      .forEach((x) => { if (out.length < 3) push(`$${x.tex}$`); });
    return out.slice(0, 3);
  },
_1TC3_p(C) {
    if (C.d) {
      const x = this.randChoice(C.d);
      const n = Math.round(x * 10);
      return { n, d: 10, tex: this.dec(x), s: C.s.replace('$P$', `$${this.dec(x)}$`) };
    }
    if (C.f[1] === 0) {
      const K = this.randChoice([3, 4, 5]);
      return { n: 1, d: K, tex: `\\frac{1}{${K}}`, s: C.s.replace('$K$', `$${K}$`) };
    }
    return { n: C.f[0], d: C.f[1], tex: `\\frac{${C.f[0]}}{${C.f[1]}}`, s: C.s };
  },
gen_1TC3(tier) {
    const T = '1TC3';
    const D = (x) => this.dec(x, 4);
    const P = (x) => this._pct(x, 2);
    const arb = () => {
      const C = this.randChoice(this._1TC3_ARB);
      const a = this.randInt(2, 8) * 10 + this.randChoice([0, 0, 5]);
      const b = this.randInt(1, 18) * 5;
      let c; do { c = this.randInt(1, 18) * 5; } while (c === b);
      const st = `On s'intéresse aux ${C.pop.replace(/^des /, '')} : $${P(a)}$ d'entre ${C.fem ? 'elles' : 'eux'} ${C.A} et les autres ${C.nA}. Parmi ${C.fem ? 'celles' : 'ceux'} qui ${C.A}, $${P(b)}$ ${C.B} ; parmi ${C.fem ? 'celles' : 'ceux'} qui ${C.nA}, $${P(c)}$ ${C.B}. On choisit ${C.one} au hasard et l'on note $A$ l'événement « ${C.Ad} » et $B$ l'événement « ${C.Bd} ».`;
      return { C, a, b, c, st };
    };
    const c2 = (x) => D(x / 100);
    if (tier === 1) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const { a, b, st } = arb();
        const r = a * b;
        return this._xa([this.decText(r / 10000, 4), this._XPROB], T, 1, 'Probabilité d\'une intersection',
          'Calculer la probabilité d\'un chemin de l\'arbre',
          `${st} Calculer $P(A \\cap B)$.`,
          `$${D(r / 10000)}$`,
          this._1TC3_ds(this._1TC3_v(r, 10000), [`$${c2(b)}$`, `$${D((a + b) / 100) === D(r / 10000) ? D(a * (100 - b) / 10000) : D((a + b) / 100)}$`, `$${D(a * (100 - b) / 10000)}$`, `$${D(this._r(b / a))}$`]),
          'La probabilité d\'un chemin d\'un arbre pondéré est le produit des probabilités portées par ses branches : $P(A \\cap B) = P(A) \\times P_A(B)$.',
          `Sur l'arbre, $P(A) = ${c2(a)}$ et $P_A(B) = ${c2(b)}$.`,
          `$P(A \\cap B) = P(A) \\times P_A(B) = ${c2(a)} \\times ${c2(b)} = ${D(r / 10000)}$.`
        );
      }
      if (fam === 1) {
        const { a, b, c, st } = arb();
        const k = this.randInt(0, 2);
        const lab = ['P(\\overline{A})', 'P_A(\\overline{B})', 'P_{\\overline{A}}(\\overline{B})'][k];
        const base = [a, b, c][k];
        const r = 100 - base;
        return this._xa([this.decText(r / 100), this._XPROB], T, 1, 'Branches complémentaires',
          'Compléter un arbre pondéré',
          `${st} Déterminer $${lab}$.`,
          `$${c2(r)}$`,
          this._1TC3_ds(this._1TC3_v(r, 100), [`$${c2(base)}$`, `$${c2(100 - [b, c, a][k])}$`, `$${D(this._r(base * r / 10000))}$`]),
          'Les probabilités portées par les branches issues d\'un même nœud ont une somme égale à $1$.',
          `La branche voisine, issue du même nœud, porte la probabilité $${c2(base)}$.`,
          `$${lab} = 1 - ${c2(base)} = ${c2(r)}$.`
        );
      }
      if (fam === 2) {
        const C = this.randChoice(this._1TC3_BER);
        const p = this._1TC3_p(C);
        const fail = Math.random() < 0.4;
        const n = fail ? p.d - p.n : p.n;
        const r = this._1TC3_v(n * n, p.d * p.d);
        const q = this._1TC3_v(p.d - p.n, p.d);
        const pk = fail ? q.tex : p.tex;
        return this._xa([r.txt, this._XPROB], T, 1, 'Deux épreuves indépendantes',
          'Calculer la probabilité d\'une issue de deux épreuves indépendantes',
          `${p.s} On répète $2$ fois l'expérience et l'on note $S$ l'événement « ${C.S} ». Quelle est la probabilité que $S$ ${fail ? 'ne soit réalisé à aucune des deux épreuves' : 'soit réalisé aux deux épreuves'} ?`,
          `$${r.tex}$`,
          this._1TC3_ds(r, [`$${this._1TC3_v(2 * n, p.d).tex}$`, `$${fail ? p.tex : q.tex}$`, `$${this._1TC3_v(n, p.d).tex}$`]),
          'Pour des épreuves indépendantes, la probabilité d\'une suite de résultats est le produit des probabilités de chaque résultat.',
          fail ? `À chaque épreuve, $S$ n'est pas réalisé avec la probabilité $1 - ${p.tex} = ${q.tex}$.` : `À chaque épreuve, $S$ est réalisé avec la probabilité $${p.tex}$ ; il faut multiplier deux facteurs.`,
          `${fail ? `$P(\\overline{S}) = 1 - ${p.tex} = ${q.tex}$, d'où` : 'Par indépendance,'} la probabilité cherchée vaut $${pk} \\times ${pk} = ${r.tex}$.`
        );
      }
      const C = this.randChoice(this._1TC3_ARB);
      const k = this.randInt(0, 2);
      const opts = ['$P(A \\cap B)$', '$P_A(B)$', '$P_B(A)$'];
      const why = [
        'on demande que les deux événements soient réalisés simultanément, sur l\'ensemble de la population : c\'est l\'intersection',
        'on se restreint à la sous-population où $A$ est réalisé et l\'on cherche la probabilité de $B$ : c\'est la probabilité de $B$ sachant $A$',
        'on se restreint à la sous-population où $B$ est réalisé et l\'on cherche la probabilité de $A$ : c\'est la probabilité de $A$ sachant $B$'
      ];
      return this._xa('keep', T, 1, 'Choisir la bonne notation',
        'Distinguer $P(A \\cap B)$, $P_A(B)$ et $P_B(A)$',
        `On choisit ${C.one} au hasard parmi l'ensemble ${C.pop} et l'on note $A$ l'événement « ${C.Ad} » et $B$ l'événement « ${C.Bd} ». Quelle notation désigne la probabilité ${[C.qAB, C.qBA, C.qAsB][k]} ?`,
        opts[k],
        [...opts.filter((o, i) => i !== k), '$P(A) + P(B)$'],
        'Repère si l\'énoncé impose une condition (« parmi », « sachant que », un sujet déjà restreint) ou demande que deux événements se produisent à la fois.',
        `Demande-toi : la phrase restreint-elle la population de départ ?`,
        `Ici, ${why[k]} : ${opts[k]}.`
      );
    }
    if (tier === 2) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        let o; let r;
        do { o = arb(); r = o.a * o.b + (100 - o.a) * o.c; } while ([o.a, 100 - o.a, o.b, o.c].some((x) => x * 100 === r));
        const { a, b, c, st } = o;
        return this._xa([this.decText(r / 10000, 4), this._XPROB], T, 2, 'Formule des probabilités totales',
          'Calculer une probabilité totale à l\'aide d\'un arbre',
          `${st} Calculer $P(B)$.`,
          `$${D(r / 10000)}$`,
          this._1TC3_ds(this._1TC3_v(r, 10000), [`$${D(a * b / 10000)}$`, `$${D((b + c) / 100)}$`, `$${D((b + c) / 200)}$`]),
          'L\'événement $B$ est réalisé en passant par $A$ ou par $\\overline{A}$ : on additionne les probabilités des deux chemins qui mènent à $B$.',
          `$P(A \\cap B) = ${c2(a)} \\times ${c2(b)}$ et $P(\\overline{A} \\cap B) = ${c2(100 - a)} \\times ${c2(c)}$.`,
          `$P(B) = P(A \\cap B) + P(\\overline{A} \\cap B) = ${c2(a)} \\times ${c2(b)} + ${c2(100 - a)} \\times ${c2(c)} = ${D(a * b / 10000)} + ${D((100 - a) * c / 10000)} = ${D(r / 10000)}$.`
        );
      }
      if (fam === 1) {
        const C = this.randChoice(this._1TC2_TAB);
        const t = this._1TC2_mk();
        const k = this.randInt(0, 2);
        const lab = ['P_A(B)', 'P_B(A)', 'P(A \\cap B)'][k];
        const den = [t.n1, t.k1, t.N][k];
        const r = this._1TC3_v(t.a, den);
        const wrong = [t.k1, t.n1, t.n1][k];
        return this._xa([r.txt, this._XPROB], T, 2, 'Probabilité conditionnelle et tableau',
          'Calculer une probabilité conditionnelle à partir d\'un tableau croisé',
          `Le tableau croisé ci-dessous répartit les ${C.pop}.${this._1TC2_tab(C, t)}On choisit ${C.one} au hasard. On note $A$ l'événement « faire partie des ${C.r[0]} » et $B$ l'événement « faire partie des ${C.c[0]} ». Calculer $${lab}$.`,
          `$${r.tex}$`,
          this._1TC3_ds(r, [`$${this._1TC3_v(t.a, wrong).tex}$`, `$${this._1TC3_v(t.a, k === 2 ? t.k1 : t.N).tex}$`, `$${this._1TC3_v([t.k1, t.n1, t.k1][k], t.N).tex}$`]),
          'En situation d\'équiprobabilité, une probabilité conditionnelle se calcule comme une fréquence : effectif de l\'intersection divisé par l\'effectif de l\'événement qui sert de condition.',
          k === 2 ? `L'intersection compte $${t.a}$ personnes sur un total de $${t.N}$.` : `L'événement qui sert de condition compte $${den}$ personnes.`,
          `$${lab} = \\frac{${t.a}}{${den}}${r.tex === this.frac(t.a, den) && this.gcd(t.a, den) === 1 ? '' : ` = ${r.tex}`}$.`
        );
      }
      if (fam === 2) {
        const C = this.randChoice(this._1TC3_BER);
        const p = this._1TC3_p(C);
        const none = Math.random() < 0.5;
        const n = none ? p.d - p.n : p.n;
        const r = this._1TC3_v(n ** 3, p.d ** 3);
        const q = this._1TC3_v(p.d - p.n, p.d);
        const pk = none ? q.tex : p.tex;
        return this._xa([r.txt, this._XPROB], T, 2, 'Trois épreuves indépendantes',
          'Utiliser un arbre de trois épreuves de Bernoulli',
          `${p.s} On répète $3$ fois l'expérience et l'on note $S$ l'événement « ${C.S} ». Quelle est la probabilité que $S$ ${none ? 'ne soit réalisé à aucune des trois épreuves' : 'soit réalisé aux trois épreuves'} ?`,
          `$${r.tex}$`,
          this._1TC3_ds(r, [`$${this._1TC3_v(3 * n, p.d).tex}$`, `$${this._1TC3_v(n * n, p.d * p.d).tex}$`, `$${this._1TC3_v(p.d ** 3 - n ** 3, p.d ** 3).tex}$`]),
          'Un seul chemin de l\'arbre convient : sa probabilité est le produit des probabilités de ses trois branches.',
          `Le chemin cherché est ${none ? '$\\overline{S}\\,\\overline{S}\\,\\overline{S}$' : '$SSS$'} ; chaque branche porte la probabilité $${pk}$.`,
          `${none ? `$P(\\overline{S}) = 1 - ${p.tex} = ${q.tex}$. ` : ''}Par indépendance, la probabilité vaut $\\left(${pk}\\right)^3 = ${r.tex}$.`
        );
      }
      const { C } = arb();
      const a = this.randChoice([20, 25, 40, 50, 60, 75, 80]);
      let b; do { b = this.randInt(1, 19) * 5; } while (b === a || b === 100 - a);
      const inter = a * b;
      return this._xa([this.decText(b / 100), this._XPROB], T, 2, 'Calcul de $P_A(B)$',
        'Calculer une probabilité conditionnelle',
        `On choisit ${C.one} au hasard parmi l'ensemble ${C.pop} et l'on note $A$ l'événement « ${C.Ad} » et $B$ l'événement « ${C.Bd} ». On sait que $P(A) = ${c2(a)}$ et $P(A \\cap B) = ${D(inter / 10000)}$. Calculer $P_A(B)$.`,
        `$${c2(b)}$`,
        this._1TC3_ds(this._1TC3_v(b, 100), [`$${D(inter / 10000)}$`, `$${D(this._r(a / 100 - inter / 10000))}$`, `$${c2(100 - b)}$`, `$${D(this._r(inter / 10000 + a / 100))}$`]),
        'Par définition, $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$ lorsque $P(A) \\neq 0$.',
        `Il faut diviser $${D(inter / 10000)}$ par $${c2(a)}$.`,
        `$P_A(B) = \\frac{P(A \\cap B)}{P(A)} = \\frac{${D(inter / 10000)}}{${c2(a)}} = ${c2(b)}$.`
      );
    }
    if (tier === 3) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const { C } = arb();
        const a = this.randChoice([20, 30, 40, 50, 60, 80]);
        const b = this.randChoice([10, 20, 25, 30, 40, 50, 70]);
        const ind = Math.random() < 0.5;
        const prod = a * b;
        const inter = ind ? prod : prod + this.randChoice([-1, 1]) * this.randChoice([100, 200, 300, 500]);
        if (inter <= 0 || inter >= Math.min(a, b) * 100) return this.gen_1TC3(3);
        const yes = `Oui, car $P(A) \\times P(B) = P(A \\cap B)$.`;
        const no = `Non, car $P(A) \\times P(B) \\neq P(A \\cap B)$.`;
        return this._xa('keep', T, 3, 'Événements indépendants ?',
          'Justifier l\'indépendance de deux événements',
          `On choisit ${C.one} au hasard parmi l'ensemble ${C.pop} et l'on note $A$ l'événement « ${C.Ad} » et $B$ l'événement « ${C.Bd} ». On sait que $P(A) = ${c2(a)}$, $P(B) = ${c2(b)}$ et $P(A \\cap B) = ${D(inter / 10000)}$. Les événements $A$ et $B$ sont-ils indépendants ?`,
          ind ? yes : no,
          [ind ? no : yes, 'Non, car $A$ et $B$ peuvent être réalisés en même temps.', `${ind ? 'Non' : 'Oui'}, car $P(A) + P(B) \\neq 1$.`],
          'Deux événements $A$ et $B$ sont indépendants lorsque $P(A \\cap B) = P(A) \\times P(B)$.',
          `Calcule le produit $${c2(a)} \\times ${c2(b)}$ et compare-le à $P(A \\cap B)$.`,
          `$P(A) \\times P(B) = ${c2(a)} \\times ${c2(b)} = ${D(prod / 10000)}$ ${ind ? '$=$' : '$\\neq$'} $${D(inter / 10000)}$ : $A$ et $B$ ${ind ? 'sont' : 'ne sont pas'} indépendants.${ind ? ' Autrement dit, $P_A(B) = P(B)$ : savoir que $A$ est réalisé ne change pas la probabilité de $B$.' : ` On le voit aussi avec $P_A(B) = \\frac{${D(inter / 10000)}}{${c2(a)}} = ${D(this._r(inter / a / 100))}$, différent de $P(B) = ${c2(b)}$.`}`
        );
      }
      if (fam === 1) {
        const C = this.randChoice(this._1TC3_BER);
        const p = this._1TC3_p(C);
        const k = this.randChoice([1, 2]);
        const qn = p.d - p.n;
        const num = 3 * p.n ** k * qn ** (3 - k);
        const r = this._1TC3_v(num, p.d ** 3);
        const one = this._1TC3_v(p.n ** k * qn ** (3 - k), p.d ** 3);
        const q = this._1TC3_v(qn, p.d);
        const chem = k === 1 ? '$S\\overline{S}\\,\\overline{S}$, $\\overline{S}S\\overline{S}$ et $\\overline{S}\\,\\overline{S}S$' : '$SS\\overline{S}$, $S\\overline{S}S$ et $\\overline{S}SS$';
        const prodTex = k === 1 ? `${p.tex} \\times ${q.tex} \\times ${q.tex}` : `${p.tex} \\times ${p.tex} \\times ${q.tex}`;
        return this._xa([r.txt, this._XPROB], T, 3, 'Exactement $k$ succès sur trois épreuves',
          'Dénombrer les chemins d\'un arbre de trois épreuves',
          `${p.s} On répète $3$ fois l'expérience et l'on note $S$ l'événement « ${C.S} ». Quelle est la probabilité que $S$ soit réalisé exactement ${k === 1 ? 'une fois' : 'deux fois'} ?`,
          `$${r.tex}$`,
          this._1TC3_ds(r, [`$${one.tex}$`, `$${this._1TC3_v(3 * p.n ** k, p.d ** k).tex === r.tex ? this._1TC3_v(num * 2, p.d ** 3).tex : this._1TC3_v(p.n ** k, p.d ** k).tex}$`, `$${this._1TC3_v(p.d ** 3 - num, p.d ** 3).tex}$`]),
          'Repère dans l\'arbre tous les chemins qui comportent le nombre de succès voulu : ils ont tous la même probabilité, qu\'on multiplie par leur nombre.',
          `Les chemins qui conviennent sont ${chem}.`,
          `Il y a $3$ chemins favorables (${chem}), chacun de probabilité $${prodTex} = ${one.tex}$. La probabilité cherchée vaut $3 \\times ${one.tex} = ${r.tex}$.`
        );
      }
      if (fam === 2) {
        const { a, b, c, st } = arb();
        const num = a * b; const den = a * b + (100 - a) * c;
        const r = this._1TC3_v(num, den);
        return this._xa([r.txt, this._XPROB], T, 3, 'Retourner un arbre',
          'Calculer $P_B(A)$ à partir d\'un arbre pondéré',
          `${st} Calculer $P_B(A)$.`,
          `$${r.tex}$`,
          this._1TC3_ds(r, [`$${c2(b)}$`, `$${D(num / 10000)}$`, `$${this._1TC3_v(den - num, den).tex}$`]),
          'On calcule $P(B)$ par la formule des probabilités totales, puis on applique la définition $P_B(A) = \\frac{P(A \\cap B)}{P(B)}$.',
          `$P(A \\cap B) = ${c2(a)} \\times ${c2(b)} = ${D(num / 10000)}$ ; calcule ensuite $P(B)$.`,
          `$P(A \\cap B) = ${D(num / 10000)}$ et $P(B) = ${D(num / 10000)} + ${c2(100 - a)} \\times ${c2(c)} = ${D(den / 10000)}$. Donc $P_B(A) = \\frac{${D(num / 10000)}}{${D(den / 10000)}} = ${r.tex}$${r.tex.includes('frac') ? ` (environ $${this.dec(r.v, 3)}$)` : ''}.`
        );
      }
      const C = this.randChoice(this._1TC3_BER);
      const p = this._1TC3_p(C);
      const n = this.randInt(2, 4);
      const qn = p.d - p.n;
      const r = this._1TC3_v(p.d ** n - qn ** n, p.d ** n);
      const q = this._1TC3_v(qn, p.d);
      return this._xa([r.txt, this._XPROB], T, 3, 'Au moins un succès',
        'Utiliser l\'événement contraire',
        `${p.s} On répète $${n}$ fois l'expérience et l'on note $S$ l'événement « ${C.S} ». Quelle est la probabilité que $S$ soit réalisé au moins une fois ?`,
        `$${r.tex}$`,
        this._1TC3_ds(r, [`$${this._1TC3_v(qn ** n, p.d ** n).tex}$`, `$${this._1TC3_v(p.n ** n, p.d ** n).tex}$`, `$${this._1TC3_v(n * p.n, p.d).tex === r.tex ? this._1TC3_v(1, 1).tex : this._1TC3_v(n * p.n, p.d).tex}$`]),
        'L\'événement contraire de « au moins un succès » est « aucun succès », qui correspond à un seul chemin de l\'arbre.',
        `La probabilité de n'obtenir aucun succès est $\\left(${q.tex}\\right)^${n}$.`,
        `Aucun succès : $\\left(${q.tex}\\right)^${n} = ${this._1TC3_v(qn ** n, p.d ** n).tex}$. Donc la probabilité d'au moins un succès vaut $1 - ${this._1TC3_v(qn ** n, p.d ** n).tex} = ${r.tex}$.`
      );
    }
    const fam = this.randInt(0, 3);
    if (fam === 0) {
      const pr = this.randChoice([1, 2, 4, 5, 10]);
      const se = this.randChoice([90, 95, 98, 99]);
      const sp = this.randChoice([90, 95, 96, 98, 99]);
      const M = 100 * pr; const VP = pr * se; const FP = (100 - pr) * (100 - sp);
      const faux = Math.random() < 0.4;
      const r = this._1TC3_v(faux ? FP : VP, VP + FP);
      const I = (x) => this._int(x);
      return this._xa([r.txt, this._XPROB], T, 4, 'Test de dépistage',
        'Interpréter un test de dépistage (faux positifs)',
        `Une maladie touche $${P(pr)}$ d'une population. Un test de dépistage est positif chez $${P(se)}$ des personnes malades et négatif chez $${P(sp)}$ des personnes non malades. On choisit au hasard une personne dont le test est positif. Quelle est la probabilité qu'elle ${faux ? 'ne soit pas malade (faux positif)' : 'soit malade'} ?`,
        `$${r.tex}$`,
        this._1TC3_ds(r, [`$${c2(faux ? 100 - sp : se)}$`, `$${this._1TC3_v(VP, 10000).tex}$`, `$${this._1TC3_v(faux ? VP : FP, VP + FP).tex}$`]),
        'Raisonne sur une population fictive (par exemple $10\\,000$ personnes) : compte les malades positifs et les non-malades positifs, puis rapporte au nombre total de positifs.',
        `Sur $10\\,000$ personnes, il y a $${I(M)}$ malades, dont $${I(VP)}$ ont un test positif.`,
        `Sur $10\\,000$ personnes : $${I(M)}$ malades, dont $${D(se / 100)} \\times ${I(M)} = ${I(VP)}$ positifs ; $${I(10000 - M)}$ non-malades, dont $${D((100 - sp) / 100)} \\times ${I(10000 - M)} = ${I(FP)}$ positifs. Il y a donc $${I(VP + FP)}$ tests positifs, et la probabilité cherchée vaut $\\frac{${faux ? FP : VP}}{${VP + FP}}${this.gcd(faux ? FP : VP, VP + FP) > 1 || !r.tex.includes('frac') ? ` = ${r.tex}` : ''}$${r.tex.includes('frac') ? ` (environ $${this.dec(r.v, 3)}$)` : ''}. ${faux ? `Environ $${P(Math.round(100 * r.v))}$ des tests positifs sont donc de faux positifs${pr <= 5 ? ' : la maladie étant peu répandue, les non-malades sont très nombreux et leurs erreurs de test pèsent lourd' : ''}.` : 'Un test positif ne signifie pas qu\'on est certainement malade.'}`
      );
    }
    if (fam === 1) {
      const C = this.randChoice(this._1TC3_BER);
      const p = this._1TC3_p(C);
      const k = this.randChoice([2, 3]);
      const nb = k === 2 ? 6 : 4;
      const qn = p.d - p.n;
      const one = this._1TC3_v(p.n ** k * qn ** (4 - k), p.d ** 4);
      const r = this._1TC3_v(nb * p.n ** k * qn ** (4 - k), p.d ** 4);
      const q = this._1TC3_v(qn, p.d);
      return this._xa([r.txt, this._XPROB], T, 4, 'Exactement $k$ succès sur quatre épreuves',
        'Dénombrer les chemins d\'un arbre de quatre épreuves',
        `${p.s} On répète $4$ fois l'expérience et l'on note $S$ l'événement « ${C.S} ». Quelle est la probabilité que $S$ soit réalisé exactement ${k === 2 ? 'deux' : 'trois'} fois ?`,
        `$${r.tex}$`,
        this._1TC3_ds(r, [`$${one.tex}$`, `$${this._1TC3_v((k === 2 ? 4 : 6) * p.n ** k * qn ** (4 - k), p.d ** 4).tex}$`, `$${this._1TC3_v(p.n ** k, p.d ** k).tex}$`]),
        'Compte les chemins de l\'arbre qui comportent exactement le nombre de succès voulu (en listant les positions possibles des succès), puis multiplie ce nombre par la probabilité commune de ces chemins.',
        k === 2 ? 'Les deux succès peuvent occuper les positions 1-2, 1-3, 1-4, 2-3, 2-4 ou 3-4.' : 'L\'unique échec peut se produire à la 1re, 2e, 3e ou 4e épreuve.',
        `Il y a $${nb}$ chemins favorables (${k === 2 ? 'positions des deux succès : 1-2, 1-3, 1-4, 2-3, 2-4, 3-4' : 'position de l\'échec : 1, 2, 3 ou 4'}), chacun de probabilité ${k === 2 ? `$\\left(${p.tex}\\right)^2 \\times \\left(${q.tex}\\right)^2$` : `$\\left(${p.tex}\\right)^3 \\times ${q.tex}$`} $= ${one.tex}$. Probabilité cherchée : $${nb} \\times ${one.tex} = ${r.tex}$.`
      );
    }
    if (fam === 2) {
      const { C } = arb();
      const a = this.randChoice([20, 25, 40, 50, 60, 75, 80]);
      const b = this.randInt(1, 18) * 5;
      let c; do { c = this.randInt(1, 18) * 5; } while (c === b || c === a || c === 100 - a || c * 100 === a * b);
      const PB = a * b + (100 - a) * c;
      return this._xa([this.decText(c / 100), this._XPROB], T, 4, 'Retrouver une probabilité conditionnelle',
        'Utiliser la formule des probabilités totales pour retrouver une branche',
        `On choisit ${C.one} au hasard parmi l'ensemble ${C.pop} et l'on note $A$ l'événement « ${C.Ad} » et $B$ l'événement « ${C.Bd} ». On sait que $P(A) = ${c2(a)}$, $P_A(B) = ${c2(b)}$ et $P(B) = ${D(PB / 10000)}$. Calculer $P_{\\overline{A}}(B)$.`,
        `$${c2(c)}$`,
        this._1TC3_ds(this._1TC3_v(c, 100), [`$${D(this._r((PB - a * b) / 10000))}$`, `$${D(this._r(PB / 10000 - b / 100)) === c2(c) ? c2(100 - c) : D(this._r(Math.abs(PB / 10000 - b / 100)))}$`, `$${c2(100 - c)}$`]),
        'Écris la formule des probabilités totales, $P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)$, puis isole l\'inconnue.',
        `$P(A \\cap B) = ${c2(a)} \\times ${c2(b)} = ${D(a * b / 10000)}$ et $P(\\overline{A}) = ${c2(100 - a)}$.`,
        `$${D(PB / 10000)} = ${D(a * b / 10000)} + ${c2(100 - a)} \\times P_{\\overline{A}}(B)$, donc $P_{\\overline{A}}(B) = \\frac{${D(PB / 10000)} - ${D(a * b / 10000)}}{${c2(100 - a)}} = \\frac{${D((PB - a * b) / 10000)}}{${c2(100 - a)}} = ${c2(c)}$.`
      );
    }
    let C; let p; let th; let n; let k = 0;
    do {
      C = this.randChoice(this._1TC3_BER.filter((x) => x.d && x.d[0] >= 0.3 || x.f));
      p = this._1TC3_p(C);
      th = this.randChoice([75, 80, 85, 90, 95]);
      const qv = (p.d - p.n) / p.d;
      n = 1; while (1 - qv ** n < th / 100 - 1e-12 && n < 10) n++;
      k++;
    } while (k < 200 && (n < 2 || n > 4 || Math.abs(1 - ((p.d - p.n) / p.d) ** n - th / 100) < 1e-9));
    const qn = p.d - p.n;
    const lines = [];
    for (let m = 1; m <= n; m++) lines.push(`pour $${m}$ répétition${m > 1 ? 's' : ''}, $1 - ${m === 1 ? this._1TC3_v(qn, p.d).tex : `\\left(${this._1TC3_v(qn, p.d).tex}\\right)^${m}`} = ${this._1TC3_v(p.d ** m - qn ** m, p.d ** m).tex}$`);
    return this._xa([String(n), 'Saisir un nombre entier.'], T, 4, 'Nombre minimal de répétitions',
      'Déterminer un seuil avec des épreuves répétées',
      `${p.s} On note $S$ l'événement « ${C.S} ». Combien de fois au minimum faut-il répéter l'expérience pour que la probabilité que $S$ soit réalisé au moins une fois soit supérieure ou égale à $${c2(th)}$ ?`,
      `$${n}$`,
      [`$${n - 1}$`, `$${n + 1}$`, `$${n + 2}$`],
      'Avec $n$ répétitions indépendantes, la probabilité d\'au moins un succès vaut $1$ moins la probabilité de n\'avoir que des échecs ; on la calcule pour $n = 1, 2, 3\\ldots$ jusqu\'à atteindre le seuil.',
      `La probabilité d'un échec vaut $${this._1TC3_v(qn, p.d).tex}$.`,
      `La probabilité d'au moins un succès vaut $1$ moins la probabilité de n'obtenir que des échecs : ${lines.join(' ; ')}. Avec $${n - 1}$ répétition${n - 1 > 1 ? 's' : ''}, on reste sous $${c2(th)}$ ; le seuil est atteint pour $${n}$ répétitions.`
    );
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const essais = (...s) => Array.from({ length: 121 }, (_, i) => i / 2 - 30).concat(s);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1TC3() {
      const p = rnd(1, 5), q = 10 - p;
      return {
        type: 'relations', sujet: 'au moins un succès', intro: `On répète deux fois, de façon indépendante, une expérience qui réussit avec la probabilité $0{,}${p}$. ${nom()} cherche la probabilité $p$ d'obtenir au moins un succès.`, fausse: 2, v: { p: 1 - (q / 10) ** 2 },
        lignes: [{ t: `À chaque essai, la probabilité d'échec est $1 - 0{,}${p} = 0{,}${q}$.`, c: `1-0.${p} = 0.${q}` }, { t: `Il y a deux essais, donc $p = 0{,}${p} + 0{,}${p}$.`, c: `p = 0.${p}+0.${p}` }, `$p = ${dec(2 * p / 10)}$`],
        pourquoi: `En ajoutant, on compte deux fois le cas où les deux essais réussissent.${p === 5 ? ' Et le succès serait certain, ce qui est faux.' : ''}`,
        correction: `Le contraire est « deux échecs » : $p = 1 - 0{,}${q} \\times 0{,}${q} = ${dec(r4(1 - (q / 10) ** 2))}$.`,
        demande: 'Combien vaut $p$ ?', reponse: txt(r4(1 - (q / 10) ** 2)), cible: 'p',
        indice: 'Dessine l\'arbre des deux essais.', indice2: '« Au moins un » : passe par l\'événement contraire.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const ff = (n, d) => G.formatFraction(n, d);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--danger, #dc2626)';
const FRACTION = '\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${o.f || 0.18}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const CONTEXTES = [
    { gens: 'personnes', A: 'malades', nA: 'non malades', B: 'test positif', nB: 'test négatif', intro: 'On fait passer un test de dépistage à', q: 'dont le test est positif', cible: 'soit malade', a: [40, 50, 80, 100], pa: [80, 90], pb: [5, 10, 20] },
    { gens: 'messages', A: 'indésirables', nA: 'normaux', B: 'bloqués', nB: 'non bloqués', intro: 'Un filtre examine', q: 'bloqué par le filtre', cible: 'soit indésirable', a: [200, 300, 400], pa: [80, 90, 95], pb: [5, 10] },
    { gens: 'pièces', A: 'défectueuses', nA: 'conformes', B: 'rejetées', nB: 'acceptées', intro: 'Une machine contrôle', q: 'rejetée', cible: 'soit défectueuse', a: [50, 100, 150], pa: [80, 90], pb: [2, 4, 10] }
  ];
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
const arbreEffectifs = (chapitre, palier) => {
    const c = pick(CONTEXTES), N = 1000, a = pick(c.a), b = N - a, x = a * pick(c.pa) / 100, y = b * pick(c.pb) / 100;
    if (!Number.isInteger(x) || !Number.isInteger(y)) return arbreEffectifs(chapitre, palier);
    const cache = palier === 1 ? pick(['a', 'x', 'y']) : '';
    const val = { N, a, b, x, x2: a - x, y, y2: b - y };
    const S = (k) => (k === cache ? '?' : String(val[k]));
    const box = (cx, cy, n, s, c2) => rect(cx - 50, cy - 17, 100, 38, c2, { f: 0.12 }) + T(cx, cy, n, { s: 15 }) + T(cx, cy + 15, s, { s: 11.5, w: 500 });
    const Lk = (x1, y1, x2, y2) => L(x1, y1 + 21, x2, y2 - 17, { c: SOFT, w: 1.6 });
    const fig = svg(460, 210, `Arbre d'effectifs. Total : ${N} ${c.gens}. ${c.A} : ${S('a')} ; ${c.nA} : ${S('b')}. Parmi les ${c.A}, ${c.B} : ${S('x')} ; ${c.nB} : ${S('x2')}. Parmi les ${c.nA}, ${c.B} : ${S('y')} ; ${c.nB} : ${S('y2')}.`,
      Lk(230, 28, 120, 100) + Lk(230, 28, 340, 100) + Lk(120, 100, 64, 178) + Lk(120, 100, 176, 178) + Lk(340, 100, 284, 178) + Lk(340, 100, 396, 178)
      + box(230, 28, String(N), c.gens, SOFT) + box(120, 100, S('a'), c.A, BLUE) + box(340, 100, S('b'), c.nA, SOFT)
      + box(64, 178, S('x'), c.B, RED) + box(176, 178, S('x2'), c.nB, SOFT) + box(284, 178, S('y'), c.B, RED) + box(396, 178, S('y2'), c.nB, SOFT));
    const intro = `${c.intro} $1\\,000$ ${c.gens}. Voici la répartition :${fig}`;
    if (palier === 1) {
      const ou = { a: [`le total $1\\,000$ et l'effectif $${b}$`, `$1\\,000 - ${b} = ${a}$`], x: [`l'effectif $${a}$ et la case voisine $${a - x}$`, `$${a} - ${a - x} = ${x}$`], y: [`l'effectif $${b}$ et la case voisine $${b - y}$`, `$${b} - ${b - y} = ${y}$`] }[cache];
      return exo({
        title: 'Compléter un arbre d\'effectifs', skill: 'Organiser des effectifs dans un arbre', statement: `${intro}Quel effectif doit remplacer le point d'interrogation ?`, answer: String(val[cache]),
        hint1: 'Chaque case se partage entre les deux cases placées en dessous.', hint2: 'La somme des deux cases du bas donne la case du haut.',
        solution: `On utilise ${ou[0]} : ${ou[1]}.`
      });
    }
    return exo({
      title: 'Probabilité conditionnelle sur un arbre d\'effectifs', skill: 'Calculer une probabilité conditionnelle à partir d\'effectifs',
      statement: `${intro}On choisit au hasard ${un[c.gens]} ${c.q}. Quelle est la probabilité qu'${c.gens === 'messages' ? 'il' : 'elle'} ${c.cible} ?${FRACTION}`, answer: qa(x, x + y),
      hint1: `On choisit seulement parmi les ${c.gens} de la catégorie « ${c.B} ». Où sont-${c.gens === 'messages' ? 'ils' : 'elles'} dans l'arbre ?`, hint2: `Additionne les deux cases « ${c.B} » : ce total va au dénominateur.`,
      solution: `Catégorie « ${c.B} » : $${x} + ${y} = ${x + y}$ ${c.gens}.\n\nParmi ${c.gens === 'messages' ? 'eux' : 'elles'}, $${x}$ sont ${c.A}.\n\nLa probabilité est $${fr(x, x + y)}$${G.gcd(x, x + y) > 1 ? ` $= ${ff(x, x + y)}$` : ''}, soit environ $${Math.round(100 * x / (x + y))}\\,\\%$. Elle dépend beaucoup du nombre de ${c.nA}, bien plus grand que celui des ${c.A}.`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_1TC3(tier) { return tier > 3 ? null : arbreEffectifs('1TC3', tier); }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1TC3(tier) {
      const EXP = [['lancers d\'un dé équilibré', 'le résultat est $6$', 1 / 6], ['lancers d\'une pièce équilibrée', 'on obtient « pile »', 0.5], ['tirages dans une urne', 'la boule tirée est rouge', 0.3], ['tirs au but', 'le but est marqué', 0.75], ['passages à un carrefour', 'le feu est vert', 0.4]];
      const frequence = () => {
        const [quoi, ev, p] = pick(EXP), n = pick([50, 200, 500, 1000, 2000]), k = Math.round(n * p + (Math.random() - 0.5) * 2.4 * Math.sqrt(n * p * (1 - p))), retour = Math.random() < 0.4;
        const c = { title: 'Fréquence observée dans une simulation', skill: 'Calculer et utiliser une fréquence observée' };
        if (retour) return exo(Object.assign(c, {
          statement: `On simule $${nb(n)}$ ${quoi}. La fréquence observée de l'événement « ${ev} » est $${nb(k / n)}$.\n\nCombien de fois cet événement a-t-il été réalisé ?`, answer: String(k),
          hint1: 'La fréquence observée est le quotient du nombre de réalisations par le nombre d\'essais.', hint2: 'Multiplie la fréquence par le nombre d\'essais.', solution: `$${nb(k / n)} \\times ${nb(n)} = ${nb(k)}$ : l'événement a été réalisé $${nb(k)}$ fois.`
        }));
        return exo(Object.assign(c, {
          statement: `On simule $${nb(n)}$ ${quoi}. L'événement « ${ev} » est réalisé $${nb(k)}$ fois.\n\nQuelle est la fréquence observée de cet événement ?\n\n*Donner un nombre décimal.*`, answer: txt(k / n),
          hint1: 'La fréquence observée est comprise entre $0$ et $1$.', hint2: 'Divise le nombre de réalisations par le nombre d\'essais.', solution: `$f = \\dfrac{${nb(k)}}{${nb(n)}} = ${nb(k / n)}$.\n\nUne autre simulation donnerait une fréquence un peu différente : c'est la fluctuation d'échantillonnage.`
        }));
      };
      const urne = () => {
        const M = pick([10, 20]), r = rnd(1, M - 1), n = pick([10000, 20000, 50000]), k = Math.round(n * r / M + (Math.random() - 0.5) * 2 * Math.sqrt(n * r / M * (1 - r / M))), c = pick(['rouge', 'bleue', 'verte']);
        return exo({
          title: 'Estimer une composition par la fréquence', skill: 'Utiliser la loi des grands nombres pour estimer une probabilité',
          statement: `Une urne contient $${M}$ boules indiscernables au toucher, de plusieurs couleurs. On tire une boule au hasard, on note sa couleur et on la remet dans l'urne. On répète l'expérience $${nb(n)}$ fois : une boule ${c} est obtenue $${nb(k)}$ fois.\n\nCombien l'urne contient-elle de boules ${c}s, selon toute vraisemblance ?`, answer: String(r),
          hint1: 'Le nombre de tirages est très grand : la fréquence observée est proche de la probabilité.', hint2: `Si l'urne contient $r$ boules ${c}s, la probabilité d'en tirer une est $\\dfrac{r}{${M}}$.`,
          solution: `La fréquence observée est $\\dfrac{${nb(k)}}{${nb(n)}} = ${nb(k / n)}$.\n\nD'après la loi des grands nombres, elle est proche de la probabilité $\\dfrac{r}{${M}}$ de tirer une boule ${c}. On calcule $${M} \\times ${nb(k / n)} = ${nb(M * k / n)}$ : l'entier le plus proche est $${r}$.\n\nL'urne contient donc très vraisemblablement $${r}$ boule${r > 1 ? 's' : ''} ${c}${r > 1 ? 's' : ''}.`
        });
      };
      const interpreter = () => {
        const p = rnd(3, 17) / 20, F = [0.08, 0.021, 0.004, 0.0013].map((e, i) => G.roundNum(p + pick([-1, 1]) * e * (0.6 + 0.4 * Math.random()), i < 2 ? i + 2 : i + 2)), n = [100, 1000, 10000, 100000];
        F.forEach((f, i) => { F[i] = G.roundNum(f, i + 2); });
        return qcm({
          title: 'Interpréter les fréquences d\'une simulation', skill: 'Interpréter la fluctuation et la loi des grands nombres',
          statement: `On simule la même expérience aléatoire avec des nombres d'essais de plus en plus grands. Voici les fréquences observées d'un événement $A$ :\n\n| Nombre d'essais | ${n.map((x) => `$${nb(x)}$`).join(' | ')} |\n|:---:|:---:|:---:|:---:|:---:|\n| Fréquence de $A$ | ${F.map((f) => `$${nb(f)}$`).join(' | ')} |\n\nQuelle conclusion est correcte ?`,
          options: [`La probabilité de $A$ est sans doute voisine de $${nb(p)}$ ; les écarts entre les fréquences viennent de la fluctuation.`, 'La probabilité de $A$ change lorsque le nombre d\'essais augmente.', `La probabilité de $A$ est exactement égale à $${nb(F[3])}$, car le nombre d'essais est très grand.`, `La probabilité de $A$ est sans doute voisine de $${nb(F[0])}$ : la première simulation donne la valeur à retenir.`],
          hint1: 'Quand le nombre d\'essais est petit, la fréquence observée peut s\'éloigner nettement de la probabilité.', hint2: 'À quelle fréquence peut-on se fier le plus ? Donne-t-elle une valeur exacte ou une estimation ?',
          solution: `La probabilité de $A$ ne dépend pas du nombre d'essais. Ce sont les fréquences observées qui varient : c'est la fluctuation d'échantillonnage.\n\nD'après la loi des grands nombres, la fréquence obtenue avec $${nb(100000)}$ essais est, sauf exception, proche de la probabilité. Elle vaut $${nb(F[3])}$ : la probabilité est voisine de $${nb(p)}$.\n\nCe n'est qu'une estimation : une nouvelle simulation donnerait une fréquence légèrement différente.`
        });
      };
      const tailles = () => {
        const p = rnd(4, 16) / 20, serie = (e, d) => { let t; do { t = suite(6, () => G.roundNum(p + (Math.random() - 0.5) * 2 * e, d)); } while (Math.max(...t) - Math.min(...t) < e); return t; };
        const petite = serie(0.13, 2), grande = serie(0.02, 3), gA = Math.random() < 0.5, [A, B] = gA ? [grande, petite] : [petite, grande], [b, m] = gA ? ['A', 'B'] : ['B', 'A'], [n1, n2] = pick([[50, 2000], [40, 2500], [60, 3000]]);
        const et = (t) => `$${nb(Math.min(...t))}$ et $${nb(Math.max(...t))}$`;
        return qcm({
          title: 'Fluctuation et taille des échantillons', skill: 'Relier la fluctuation à la taille des échantillons',
          statement: `On simule six échantillons d'une même expérience et l'on relève la fréquence observée d'un événement dans chacun. On le fait une fois avec des échantillons de taille $${n1}$, une fois avec des échantillons de taille $${nb(n2)}$. Les deux séries ont été mélangées :\n\n- Série A : ${ligne(A)}\n- Série B : ${ligne(B)}\n\nQuelle série correspond aux échantillons de taille $${nb(n2)}$ ?`,
          options: [`La série ${b}, car ses fréquences sont moins dispersées.`, `La série ${m}, car ses fréquences sont plus dispersées.`, `La série ${m}, car elle contient la plus grande fréquence.`, 'On ne peut pas savoir : la fluctuation ne dépend pas de la taille des échantillons.'],
          hint1: 'Compare l\'étendue des deux séries de fréquences.', hint2: 'Comment évolue en général la fluctuation quand la taille des échantillons augmente ?',
          solution: `Les fréquences de la série A sont comprises entre ${et(A)} ; celles de la série B entre ${et(B)}.\n\nPlus les échantillons sont grands, plus la fluctuation est faible en général. La série ${b}, la moins dispersée, correspond donc aux échantillons de taille $${nb(n2)}$.`
        });
      };
      const utiliser = () => {
        const p = rnd(1, 12) / 100, n = 100000, k = Math.round(n * p + pick([-1, 1]) * rnd(5, 45)), m = rnd(2, 30) * 100, [q, d] = pick([['pièces', 'défectueuses'], ['graines', 'qui ne germent pas'], ['colis', 'livrés en retard']]);
        return exo({
          title: 'Utiliser une probabilité estimée par simulation', skill: 'Exploiter une estimation obtenue par simulation',
          statement: `Une simulation portant sur $${nb(n)}$ ${q} en donne $${nb(k)}$ ${d}. On arrondit la fréquence observée au centième pour estimer la probabilité.\n\nAvec cette estimation, combien de ${q} ${d} peut-on prévoir en moyenne sur $${nb(m)}$ ?`, answer: String(Math.round(m * p)),
          hint1: 'Calcule d\'abord la fréquence observée, arrondie au centième.', hint2: `Applique ensuite cette proportion aux $${nb(m)}$ ${q}.`,
          solution: `La fréquence observée est $\\dfrac{${nb(k)}}{${nb(n)}} = ${nb(k / n)}$, soit environ $${nb(p)}$.\n\n$${nb(p)} \\times ${nb(m)} = ${nb(m * p)}$ : on peut prévoir en moyenne $${nb(m * p)}$ ${q} ${d}.\n\nLe nombre réel sera sans doute un peu différent, à cause de la fluctuation.`
        });
      };
      return tire(tier, { 1: [frequence], 2: [urne, interpreter], 3: [tailles, utiliser] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1TC3"] = "311812";
