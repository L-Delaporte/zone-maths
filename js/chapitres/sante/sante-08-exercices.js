// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2S2(tier) {
    const xq = this._lyX('2S2', tier, [2, 2, 2, 1][tier - 1]);
    if (xq) return xq;
    const P = (x) => this.dec(x / 100, 2);
    if (tier === 1) {
      if (Math.random() < 0.5) {
        const p = this.randInt(1, 99);
        if (p === 50) return this.gen_2S2(1);
        return this.makeMcq('2S2', 1, 'Événement contraire',
          'Appliquer $P(\\bar{A}) = 1 - P(A)$',
          `Soit $A$ un événement tel que $P(A) = ${P(p)}$. Calculer $P(\\bar{A})$.`,
          `$P(\\bar{A}) = ${P(100 - p)}$`,
          [`$P(\\bar{A}) = ${P(p)}$`, `$P(\\bar{A}) = -${P(p)}$`, `$P(\\bar{A}) = ${P(100 - p + 10 > 100 ? 100 - p - 10 : 100 - p + 10)}$`, `$P(\\bar{A}) = ${this.dec(1 / (p / 100), 2)}$`],
          'Un événement et son contraire ont des probabilités de somme 1.',
          `$P(\\bar{A}) = 1 - ${P(p)}$.`,
          `$P(\\bar{A}) = 1 - P(A) = 1 - ${P(p)} = ${P(100 - p)}$.`
        );
      }
      const r = this.randInt(1, 12);
      const b = this.randInt(1, 12);
      const v = this.randInt(0, 8);
      const tot = r + b + v;
      const col = this.randChoice(['rouge', 'bleue']);
      const k = col === 'rouge' ? r : b;
      return this.makeMcq('2S2', 1, 'Équiprobabilité',
        'Calculer une probabilité dans une situation d\'équiprobabilité',
        `Une urne contient ${r} boule${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''}, ${b} boule${b > 1 ? 's' : ''} bleue${b > 1 ? 's' : ''}${v ? ` et ${v} boule${v > 1 ? 's' : ''} verte${v > 1 ? 's' : ''}` : ''}, indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité qu'elle soit ${col} ?`,
        `$${this.frac(k, tot)}$`,
        [`$${this.frac(k, tot - k || 1)}$`, `$${this.frac(tot - k, tot)}$`, `$${this.frac(1, tot)}$`, `$${this.frac(k + 1, tot + 1)}$`, `$${this.frac(k, tot + 1)}$`, `$${this.frac(k, 2 * tot)}$`].filter((o) => !/^\$-?\d+\$$/.test(o)),
        'En situation d\'équiprobabilité : $P(A) = \\frac{\\text{nombre d\'issues favorables}}{\\text{nombre total d\'issues}}$.',
        `Il y a ${tot} boules au total.`,
        `$P = \\frac{${k}}{${tot}}${this.frac(k, tot) === `\\frac{${k}}{${tot}}` ? '' : ` = ${this.frac(k, tot)}`}$.`.replace(`\\frac{${k}}{${tot}} = `, this.frac(k, tot) === `\\frac{${k}}{${tot}}` ? `\\frac{${k}}{${tot}}` : `${k} \\div ${tot} = `)
      );
    }
    if (tier === 2) {
      const pa = this.randInt(10, 70);
      const pb = this.randInt(10, 70);
      const pab = this.randInt(1, Math.min(pa, pb) - 1);
      if (pa + pb - pab > 100) return this.gen_2S2(2);
      const pu = pa + pb - pab;
      if (Math.random() < 0.5) {
        return this.makeMcq('2S2', 2, 'Probabilité d\'une réunion',
          'Calculer $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$',
          `On donne $P(A) = ${P(pa)}$, $P(B) = ${P(pb)}$ et $P(A \\cap B) = ${P(pab)}$. Calculer $P(A \\cup B)$.`,
          `$P(A \\cup B) = ${P(pu)}$`,
          [`$P(A \\cup B) = ${P(pa + pb)}$`, `$P(A \\cup B) = ${P(pa + pb + pab)}$`, `$P(A \\cup B) = ${P(Math.abs(pa - pb) + pab)}$`, `$P(A \\cup B) = ${P(pab)}$`].filter((s) => !s.includes('= 1{,}') && !/= [2-9]/.test(s)),
          'Formule : $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
          'On retire l\'intersection pour ne pas la compter deux fois.',
          `$P(A \\cup B) = ${P(pa)} + ${P(pb)} - ${P(pab)} = ${P(pu)}$.`
        );
      }
      return this.makeMcq('2S2', 2, 'Probabilité d\'une intersection',
        'Utiliser la formule de la réunion pour trouver $P(A \\cap B)$',
        `On donne $P(A) = ${P(pa)}$, $P(B) = ${P(pb)}$ et $P(A \\cup B) = ${P(pu)}$. Calculer $P(A \\cap B)$.`,
        `$P(A \\cap B) = ${P(pab)}$`,
        [`$P(A \\cap B) = ${P(pa + pb + pu > 100 ? Math.abs(pu - pa) : pa + pb - pu + 5)}$`, `$P(A \\cap B) = ${P(Math.round(pa * pb / 100))}$`, `$P(A \\cap B) = ${P(Math.abs(pu - pb) === pab ? pab + 3 : Math.abs(pu - pb))}$`, `$P(A \\cap B) = ${P(pab + 10)}$`],
        'Écris $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ et isole $P(A \\cap B)$.',
        '$P(A \\cap B) = P(A) + P(B) - P(A \\cup B)$.',
        `$P(A \\cap B) = ${P(pa)} + ${P(pb)} - ${P(pu)} = ${P(pab)}$.`
      );
    }
    if (tier === 3) {
      const n = this.randChoice([6, 8, 10, 12, 20]);
      const m = this.randChoice([2, 3, 4, 5]);
      const k = this.randInt(2, n - 1);
      const A = [];
      const B = [];
      for (let i = 1; i <= n; i++) { if (i % m === 0) A.push(i); if (i >= k) B.push(i); }
      const inter = A.filter((x) => B.includes(x)).length;
      const union = A.length + B.length - inter;
      const ask = this.randInt(0, 1);
      const num = ask ? union : inter;
      const lab = ask ? 'A \\cup B' : 'A \\cap B';
      return this.makeMcq('2S2', 3, ask ? 'Réunion d\'événements' : 'Intersection d\'événements',
        'Décrire des événements par leurs issues et dénombrer',
        `On lance un dé équilibré à ${n} faces numérotées de 1 à ${n}. On note $A$ : « obtenir un multiple de ${m} » et $B$ : « obtenir un nombre supérieur ou égal à ${k} ». Calculer $P(${lab})$.`,
        `$P(${lab}) = ${this.frac(num, n)}$`,
        [`$P(${lab}) = ${this.frac(ask ? A.length + B.length : inter + 1, n)}$`, `$P(${lab}) = ${this.frac(ask ? inter : union, n)}$`, `$P(${lab}) = ${this.frac(A.length * B.length, n * n)}$`, `$P(${lab}) = ${this.frac(num + 1, n)}$`, `$P(${lab}) = ${this.frac(A.length, n)}$`, `$P(${lab}) = ${this.frac(B.length, n)}$`, `$P(${lab}) = ${this.frac(Math.max(num - 1, 1), n)}$`],
        ask
          ? 'Écris la liste des issues de $A$ et de $B$, puis regroupe-les sans compter deux fois les issues communes.'
          : 'Écris la liste des issues de $A$ et de $B$, puis garde seulement celles qui sont dans les deux listes.',
        `$A = \\{${A.join(' ; ')}\\}$ et $B = \\{${B.join(' ; ')}\\}$.`,
        `$${lab} = \\{${(ask ? [...new Set([...A, ...B])].sort((x, y) => x - y) : A.filter((x) => B.includes(x))).join(' ; ')}\\}$ contient ${num} issue${num > 1 ? 's' : ''} sur ${n} équiprobables, donc $P(${lab}) = ${this.frac(num, n)}$.`.replace('\\{\\}', '\\emptyset')
      );
    }
    const r = this.randInt(2, 7);
    const b = this.randInt(2, 7);
    const T = r + b;
    const remise = Math.random() < 0.5;
    const eff = { R: r, B: b };
    const nom = { R: 'rouge', B: 'bleue' };
    const autre = { R: 'B', B: 'R' };
    const suite = (c1, c2, avec) => (avec || c1 !== c2 ? eff[c2] : eff[c2] - 1);
    const d2 = remise ? T : T - 1;
    const altD2 = remise ? T - 1 : T;
    const den = T * d2;
    const altDen = T * altD2;
    const opt = (a, c) => (a > 0 && a < c ? `$${this.frac(a, c)}$` : null);
    const titre = 'Arbre à deux épreuves';
    const skill = 'Calculer une probabilité avec un arbre (tirages successifs)';
    const urne = `Une urne contient ${r} boules rouges et ${b} boules bleues. On tire successivement deux boules ${remise ? 'avec remise' : 'sans remise'}.`;
    const rappel = remise ? 'Avec remise, la composition de l\'urne ne change pas au second tirage.' : 'Sans remise, il reste une boule de moins au second tirage.';
    const kind = this.randInt(0, 2);
    const c1 = this.randChoice(['R', 'B']);
    const c2 = this.randChoice(['R', 'B']);
    const k1 = eff[c1];
    const k2 = suite(c1, c2, remise);
    const altK2 = suite(c1, c2, !remise);
    if (kind === 2) {
      const brut = `\\frac{${k2}}{${d2}}`;
      const reduit = this.frac(k2, d2);
      const compo = remise
        ? `La première boule est remise : l'urne contient de nouveau ${T} boules, dont ${k2} ${nom[c2]}${k2 > 1 ? 's' : ''}.`
        : `Une fois la boule ${nom[c1]} retirée, il reste ${d2} boules, dont ${k2} ${nom[c2]}${k2 > 1 ? 's' : ''}.`;
      return this.makeMcq('2S2', 4, titre, skill,
        `${urne} Sachant que la première boule tirée est ${nom[c1]}, quelle est la probabilité que la seconde soit ${nom[c2]} ?`,
        `$${reduit}$`,
        [opt(k1 * k2, den), opt(altK2, altD2), opt(k1, T), opt(d2 - k2, d2), opt(k2, den)],
        'Le premier tirage est connu : lis la probabilité portée par la branche correspondante du second niveau de l\'arbre.',
        rappel,
        `${compo} Cette probabilité est portée par la branche du second niveau : $P = ${brut === reduit ? reduit : `${brut} = ${reduit}`}$.`
      );
    }
    if (kind === 1) {
      const kc = suite(c1, c1, remise);
      const numC = k1 * kc;
      const altNumC = k1 * suite(c1, c1, !remise);
      const numT = den - numC;
      return this.makeMcq('2S2', 4, titre, skill,
        `${urne} Quelle est la probabilité d'obtenir au moins une boule ${nom[autre[c1]]} ?`,
        `$${this.frac(numT, den)}$`,
        [opt(numC, den), opt(altDen - altNumC, altDen), opt(numT + 1, den), opt(eff[autre[c1]], T), opt(numT - 1, den)],
        'Pour « au moins une », passe par l\'événement contraire : il est réalisé par un seul chemin de l\'arbre.',
        `L'événement contraire est « obtenir deux boules ${nom[c1]}s ». ${rappel}`,
        `L'événement contraire est « obtenir deux boules ${nom[c1]}s », réalisé par un seul chemin : $P = 1 - ${this.frac(k1, T)} \\times ${this.frac(kc, d2)} = 1 - ${this.frac(numC, den)} = ${this.frac(numT, den)}$.`
      );
    }
    const num = k1 * k2;
    const lab = c1 === c2 ? `obtenir deux boules ${nom[c1]}s` : `obtenir une boule ${nom[c1]} au premier tirage, puis une boule ${nom[c2]} au second`;
    return this.makeMcq('2S2', 4, titre, skill,
      `${urne} Quelle est la probabilité d'${lab} ?`,
      `$${this.frac(num, den)}$`,
      [opt(k1 * altK2, altDen), opt(k1 * d2 + k2 * T, den), opt(k1, T), opt(k2, d2), opt(den - num, den), opt(num + 1, den)],
      'Sur un chemin de l\'arbre, on multiplie les probabilités portées par les branches.',
      rappel,
      `Sur le chemin « ${nom[c1]} puis ${nom[c2]} » : $P = ${this.frac(k1, T)} \\times ${this.frac(k2, d2)} = ${this.frac(num, den)}$.`
    );
  },
_XDEC: 'Saisir la valeur exacte (nombre décimal), par exemple 0,35.',
_x1S1arb(tier) {
    const a = this.randInt(2, 18) * 5; const b = this.randInt(2, 18) * 5; const c = this.randInt(2, 18) * 5;
    const ask = this.randInt(0, 2);
    const p = (x) => this.dec(x / 100);
    const lab = ['P(\\overline{A})', 'P_A(\\overline{B})', 'P_{\\overline{A}}(\\overline{B})'][ask];
    const v = [100 - a, 100 - b, 100 - c][ask];
    const rule = ['$P(\\overline{A}) = 1 - P(A)$', '$P_A(\\overline{B}) = 1 - P_A(B)$ : les deux branches issues de $A$ ont une somme égale à $1$', '$P_{\\overline{A}}(\\overline{B}) = 1 - P_{\\overline{A}}(B)$ : les deux branches issues de $\\overline{A}$ ont une somme égale à $1$'][ask];
    const given = [`$P(A) = ${p(a)}$`, `$P(A) = ${p(a)}$ et $P_A(B) = ${p(b)}$`, `$P(A) = ${p(a)}$, $P_A(B) = ${p(b)}$ et $P_{\\overline{A}}(B) = ${p(c)}$`][ask];
    const base = [a, b, c][ask];
    return this.makeExact('1S1', tier, 'Compléter un arbre pondéré',
      'Utiliser les règles de construction d\'un arbre pondéré',
      `Dans un arbre pondéré, le premier niveau porte les événements $A$ et $\\overline{A}$, le second les événements $B$ et $\\overline{B}$. On sait que ${given}. Calculer $${lab}$.`,
      this._xd(v / 100),
      'La somme des probabilités portées par les branches issues d\'un même nœud est égale à $1$.',
      rule + '.',
      `${rule}, donc $${lab} = 1 - ${p(base)} = ${p(v)}$.`,
      { instruction: this._XDEC });
  },
_x1S1ret(tier) {
    const a = this.randInt(2, 8); const b = this.randInt(1, 9); const c = this.randInt(1, 9);
    const PB = a * b + (10 - a) * c;
    const d = (x, k) => this.dec(x, k);
    return this.makeExact('1S1', tier, 'Retrouver une probabilité conditionnelle',
      'Utiliser la formule des probabilités totales',
      `$A$ et $B$ sont deux événements tels que $P(A) = ${d(a / 10)}$, $P_A(B) = ${d(b / 10)}$ et $P(B) = ${d(PB / 100)}$. Calculer $P_{\\overline{A}}(B)$.`,
      this._xd(c / 10),
      'Écris la formule des probabilités totales $P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)$ et résous l\'équation obtenue.',
      `$${d(PB / 100)} = ${d(a / 10)} \\times ${d(b / 10)} + ${d(1 - a / 10)} \\times P_{\\overline{A}}(B)$.`,
      `D'après la formule des probabilités totales, $${d(PB / 100)} = ${d(a / 10)} \\times ${d(b / 10)} + ${d((10 - a) / 10)} \\times P_{\\overline{A}}(B) = ${d(a * b / 100)} + ${d((10 - a) / 10)} \\times P_{\\overline{A}}(B)$. Donc $P_{\\overline{A}}(B) = \\frac{${d((PB - a * b) / 100)}}{${d((10 - a) / 10)}} = ${d(c / 10)}$.`,
      { instruction: this._XDEC });
  },
_x1S1tot3(tier) {
    let p;
    do { p = [this.randInt(2, 6) * 10, this.randInt(2, 6) * 10]; p.push(100 - p[0] - p[1]); } while (p[2] < 10);
    const q = [this.randInt(1, 8), this.randInt(1, 8), this.randInt(1, 8)];
    const S = p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
    const d = (x) => this.dec(x, 4);
    return this.makeExact('1S1', tier, 'Probabilités totales avec trois événements',
      'Utiliser une partition en trois événements et la formule des probabilités totales',
      `Une usine fabrique des pièces sur trois machines : la machine 1 produit $${p[0]}\\,\\%$ des pièces, la machine 2 en produit $${p[1]}\\,\\%$ et la machine 3 le reste. Les proportions de pièces défectueuses sont respectivement $${q[0]}\\,\\%$, $${q[1]}\\,\\%$ et $${q[2]}\\,\\%$. On choisit une pièce au hasard et on note $D$ l'événement « la pièce est défectueuse ». Calculer $P(D)$.`,
      this._xd(S / 10000, 4),
      'Les événements $M_1$, $M_2$, $M_3$ (« la pièce vient de la machine 1, 2, 3 ») forment une partition : applique la formule des probabilités totales.',
      `$P(D) = P(M_1)P_{M_1}(D) + P(M_2)P_{M_2}(D) + P(M_3)P_{M_3}(D)$ avec $P(M_3) = ${d(p[2] / 100)}$.`,
      `$P(D) = ${d(p[0] / 100)} \\times ${d(q[0] / 100)} + ${d(p[1] / 100)} \\times ${d(q[1] / 100)} + ${d(p[2] / 100)} \\times ${d(q[2] / 100)} = ${d(p[0] * q[0] / 10000)} + ${d(p[1] * q[1] / 10000)} + ${d(p[2] * q[2] / 10000)} = ${d(S / 10000)}$.`,
      { instruction: this._XDEC });
  },
_x2S2loi() {
    const k = this.randInt(3, 5);
    let ps;
    do {
      ps = Array.from({ length: k - 1 }, () => this.randInt(1, 40));
    } while (ps.reduce((s, x) => s + x, 0) >= 95);
    const last = 100 - ps.reduce((s, x) => s + x, 0);
    const issues = ['A', 'B', 'C', 'D', 'E'].slice(0, k).map((x) => `$${x}$`);
    const rows = [['Issue', ...issues], ['Probabilité', ...ps.map((p) => `$${this.dec(p / 100)}$`), '$p$']];
    return this.makeExact('2S2', 1, 'Probabilité d\'une issue manquante',
      'Savoir que la somme des probabilités des issues vaut 1',
      `Une expérience aléatoire a ${k} issues dont les probabilités sont données dans le tableau :${this._xtab(rows[0], [rows[1].slice(1)].map((r) => [rows[1][0], ...r]))}Calculer $p$.`,
      this._xd(last / 100),
      'La somme des probabilités de toutes les issues vaut 1.',
      `Additionne les probabilités connues, puis complète jusqu'à 1.`,
      `$p = 1 - (${ps.map((x) => this.dec(x / 100)).join(' + ')}) = 1 - ${this.dec((100 - last) / 100)} = ${this.dec(last / 100)}$.`,
      { instruction: 'Saisir un nombre décimal, par exemple 0,15.' });
  },
_x2S2tc(tier) {
    const ctx = this.randChoice([
      ['élèves d\'un lycée', 'demi-pensionnaire', 'externe', 'fille', 'garçon', 'F', 'D'],
      ['salariés d\'une entreprise', 'cadre', 'non cadre', 'femme', 'homme', 'F', 'C'],
      ['clients d\'un magasin', 'ayant la carte de fidélité', 'sans carte', 'ayant acheté en ligne', 'ayant acheté en boutique', 'L', 'C']]);
    const a = this.randInt(10, 90); const b = this.randInt(10, 90);
    const c = this.randInt(10, 90); const d = this.randInt(10, 90);
    const N = a + b + c + d;
    const rows = [[`**${ctx[3]}**`, `$${a}$`, `$${b}$`, `$${a + b}$`], [`**${ctx[4]}**`, `$${c}$`, `$${d}$`, `$${c + d}$`], ['**Total**', `$${a + c}$`, `$${b + d}$`, `$${N}$`]];
    const Ev1 = ctx[5]; const Ev2 = ctx[6];
    if (tier >= 3) {
      const vide = '$\\ldots$';
      const incomplet = [[`**${ctx[3]}**`, `$${a}$`, vide, `$${a + b}$`], [`**${ctx[4]}**`, vide, vide, vide], ['**Total**', `$${a + c}$`, vide, `$${N}$`]];
      const surLigne = Math.random() < 0.5;
      const cond = surLigne ? Ev1 : Ev2;
      const cible = surLigne ? Ev2 : Ev1;
      const num3 = surLigne ? c : b;
      const den3 = surLigne ? c + d : b + d;
      const lab3 = `P_{\\overline{${cond}}}(${cible})`;
      const g3 = this.frac(num3, den3) === `\\frac{${num3}}{${den3}}` ? '' : ` = ${this.frac(num3, den3)}`;
      return this.makeExact('2S2', tier, 'Tableau croisé à compléter',
        'Compléter un tableau croisé et calculer une probabilité conditionnelle',
        `On a interrogé des ${ctx[0]}. Certaines cases du tableau ne sont pas remplies :${this._xtab(['', ctx[1], ctx[2], 'Total'], incomplet)}On choisit une personne au hasard. On note $${Ev1}$ : « ${ctx[3]} » et $${Ev2}$ : « ${ctx[1]} ». Calculer $${lab3}$.`,
        this._xf(num3, den3),
        'Complète d\'abord le tableau à l\'aide des totaux de lignes et de colonnes, puis repère la ligne ou la colonne de l\'événement qui conditionne : c\'est un événement contraire.',
        surLigne ? `La ligne « ${ctx[4]} » contient $${N} - ${a + b} = ${c + d}$ personnes.` : `La colonne « ${ctx[2]} » contient $${N} - ${a + c} = ${b + d}$ personnes.`,
        surLigne
          ? `La ligne « ${ctx[4]} » contient $${N} - ${a + b} = ${c + d}$ personnes, dont $${a + c} - ${a} = ${c}$ dans la colonne « ${ctx[1]} ». Donc $${lab3} = \\dfrac{${c}}{${c + d}}${g3}$.`
          : `La colonne « ${ctx[2]} » contient $${N} - ${a + c} = ${b + d}$ personnes, dont $${a + b} - ${a} = ${b}$ dans la ligne « ${ctx[3]} ». Donc $${lab3} = \\dfrac{${b}}{${b + d}}${g3}$.`,
        { instruction: 'Saisir une fraction irréductible, par exemple 7/12.' });
    }
    const ask = this.randInt(0, 2);
    let lab; let num; let den; let expl;
    if (ask === 0) { lab = `P(${Ev1} \\cap ${Ev2})`; num = a; den = N; expl = `Il y a $${a}$ individus à la fois « ${ctx[3]} » et « ${ctx[1]} » sur $${N}$.`; }
    else if (ask === 1) { lab = `P_{${Ev1}}(${Ev2})`; num = a; den = a + b; expl = `Parmi les $${a + b}$ individus « ${ctx[3]} », $${a}$ sont « ${ctx[1]} ».`; }
    else { lab = `P_{${Ev2}}(${Ev1})`; num = a; den = a + c; expl = `Parmi les $${a + c}$ individus « ${ctx[1]} », $${a}$ sont « ${ctx[3]} ».`; }
    return this.makeExact('2S2', tier, 'Tableau croisé et probabilité conditionnelle',
      'Calculer une probabilité (conditionnelle) à partir d\'un tableau croisé d\'effectifs',
      `On a interrogé des ${ctx[0]} :${this._xtab(['', ctx[1], ctx[2], 'Total'], rows)}On choisit une personne au hasard. On note $${Ev1}$ : « ${ctx[3]} » et $${Ev2}$ : « ${ctx[1]} ». Calculer $${lab}$.`,
      this._xf(num, den),
      ask === 0 ? 'Une intersection correspond à une case du tableau, rapportée à l\'effectif total.' : `$P_A(B) = \\dfrac{\\text{Card}(A \\cap B)}{\\text{Card}(A)}$ : on se restreint à la sous-population $${ask === 1 ? Ev1 : Ev2}$.`,
      ask === 0 ? 'Repère la case à l\'intersection de la ligne et de la colonne.' : `Repère l'effectif total de la ${ask === 1 ? 'ligne' : 'colonne'} correspondant à l'événement qui conditionne.`,
      `${expl} Donc $${lab} = \\dfrac{${num}}{${den}}${this.frac(num, den) === `\\frac{${num}}{${den}}` ? '' : ` = ${this.frac(num, den)}`}$.`,
      { instruction: 'Saisir une fraction irréductible, par exemple 7/12.' });
  },
_x2S2arb() {
    const pA = this.randInt(1, 9) / 10;
    const pBA = this.randInt(1, 19) / 20;
    const pBnA = this.randInt(1, 19) / 20;
    const ask = this.randInt(0, 1);
    const res = ask === 0 ? pA * pBA : (1 - pA) * pBnA;
    return this.makeExact('2S2', 3, 'Arbre pondéré : probabilité d\'un chemin',
      'Multiplier les probabilités le long d\'un chemin d\'un arbre pondéré',
      `On donne $P(A) = ${this.dec(pA)}$, $P_A(B) = ${this.dec(pBA)}$ et $P_{\\bar{A}}(B) = ${this.dec(pBnA)}$. Calculer $P(${ask === 0 ? 'A' : '\\bar{A}'} \\cap B)$.`,
      this._xd(res, 6),
      'La probabilité d\'un chemin est le produit des probabilités portées par ses branches.',
      ask === 0 ? '$P(A \\cap B) = P(A) \\times P_A(B)$.' : `Commence par $P(\\bar{A}) = 1 - ${this.dec(pA)}$.`,
      ask === 0 ? `$P(A \\cap B) = P(A) \\times P_A(B) = ${this.dec(pA)} \\times ${this.dec(pBA)} = ${this.dec(res, 6)}$.` : `$P(\\bar{A}) = 1 - ${this.dec(pA)} = ${this.dec(1 - pA)}$, puis $P(\\bar{A} \\cap B) = P(\\bar{A}) \\times P_{\\bar{A}}(B) = ${this.dec(1 - pA)} \\times ${this.dec(pBnA)} = ${this.dec(res, 6)}$.`,
      { instruction: 'Saisir un nombre décimal, par exemple 0,225.' });
  },
_x2S2tp() {
    const N = 10000;
    const prev = this.randChoice([1, 2, 4, 5, 8, 10]);
    const se = this.randChoice([80, 90, 95, 98]);
    const sp = this.randChoice([90, 95, 98, 99]);
    const M = (N * prev) / 100;
    const VP = (M * se) / 100;
    const FP = ((N - M) * (100 - sp)) / 100;
    const FN = M - VP;
    const VN = N - M - FP;
    const ask = this.randInt(0, 2);
    const negatif = ask === 2;
    const num = ask === 0 ? VP : ask === 1 ? FP : FN;
    const den = negatif ? FN + VN : VP + FP;
    const reduite = this.frac(num, den);
    const egalite = reduite === `\\frac{${num}}{${den}}` ? '' : ` = ${reduite}`;
    const sol = negatif
      ? `Malades : $${M}$, dont $${FN}$ testés négatifs (faux négatifs). Non malades : $${N - M}$, dont $${VN}$ testés négatifs. Total des négatifs : $${den}$. Donc $P_{\\bar{T}}(M) = \\dfrac{${num}}{${den}}${egalite}$.`
      : `Malades : $${M}$, dont $${VP}$ testés positifs. Non malades : $${N - M}$, dont $${FP}$ testés positifs (faux positifs). Total des positifs : $${den}$. Donc $P_{T}(${ask === 0 ? 'M' : '\\bar{M}'}) = \\dfrac{${num}}{${den}}${egalite}$${ask === 0 ? ` $\\approx ${this.dec(num / den, 3)}$ : à ne pas confondre avec la sensibilité $P_M(T) = ${this.dec(se / 100)}$` : ''}.`;
    return this.makeExact('2S2', 4, negatif ? 'Test de dépistage : faux négatifs' : 'Test de dépistage : faux positifs',
      'Distinguer $P_A(B)$ et $P_B(A)$ dans une situation de dépistage',
      `Une maladie touche $${prev}\\,\\%$ d'une population. Un test est positif chez $${se}\\,\\%$ des malades (sensibilité) et négatif chez $${sp}\\,\\%$ des non-malades (spécificité). On note $M$ l'événement « la personne est malade » et $T$ l'événement « le test est positif ». Sur un échantillon de $10\\,000$ personnes représentatif, on choisit au hasard une personne dont le test est ${negatif ? 'négatif' : 'positif'}. Quelle est la probabilité qu'elle ${ask === 0 ? 'soit malade' : ask === 1 ? 'ne soit pas malade (faux positif)' : 'soit malade (faux négatif)'} ?`,
      this._xf(num, den),
      negatif
        ? 'Construis le tableau croisé des effectifs (malades / non malades, test positif / négatif), puis lis la colonne des tests négatifs.'
        : 'Construis le tableau croisé des effectifs (malades / non malades, test positif / négatif), puis lis la colonne des tests positifs.',
      negatif ? 'On cherche une probabilité sachant « test négatif » : on se restreint aux personnes testées négatives.' : 'On cherche une probabilité sachant « test positif » : on se restreint aux personnes testées positives.',
      sol,
      { instruction: 'Saisir une fraction irréductible, par exemple 19/68.' });
  },
_1re_p(c) {
    return this.dec(c / 100);
  },
_x1S1bern(tier) {
    const n = tier >= 4 ? this.randInt(3, 4) : this.randInt(2, 3);
    const p = this.randChoice([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]);
    const ask = this.randInt(0, 2);
    const C = (m, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (m - i) / (i + 1); return r; };
    let k; let res; let lab; let sol;
    if (ask === 0) { k = n; res = p ** n; lab = `obtenir ${n} succès`; sol = `Un seul chemin de l'arbre : $P = ${this.dec(p)}^{${n}} = ${this.dec(res, 6)}$.`; }
    else if (ask === 1) { k = 0; res = 1 - (1 - p) ** n; lab = 'obtenir au moins un succès'; sol = `L'événement contraire est « aucun succès », de probabilité $${this.dec(1 - p)}^{${n}} = ${this.dec((1 - p) ** n, 6)}$. Donc $P = 1 - ${this.dec((1 - p) ** n, 6)} = ${this.dec(res, 6)}$.`; }
    else { k = this.randInt(1, n - 1); res = C(n, k) * p ** k * (1 - p) ** (n - k); lab = `obtenir exactement ${k} succès`; sol = `Dans l'arbre, $${C(n, k)}$ chemins comportent exactement ${k} succès ; chacun a pour probabilité $${this.dec(p)}^{${k}} \\times ${this.dec(1 - p)}^{${n - k}}$. Donc $P = ${C(n, k)} \\times ${this.dec(p ** k, 6)} \\times ${this.dec((1 - p) ** (n - k), 6)} = ${this.dec(res, 6)}$.`; }
    return this.makeExact('1S1', tier, 'Répétition d\'épreuves de Bernoulli',
      'Représenter par un arbre la répétition d\'épreuves de Bernoulli indépendantes',
      `On répète $${n}$ fois, de façon indépendante, une épreuve de Bernoulli dont la probabilité de succès est $${this.dec(p)}$. Calculer la probabilité d'${lab}.`,
      this._xd(res, 6),
      `Construis l'arbre à $${n}$ niveaux : chaque branche « succès » porte $${this.dec(p)}$, chaque branche « échec » porte $${this.dec(1 - p)}$.`,
      ask === 1 ? 'Passe par l\'événement contraire.' : 'Multiplie les probabilités le long d\'un chemin, puis additionne les chemins favorables.',
      sol,
      { instruction: 'Saisir la valeur exacte (nombre décimal), par exemple 0,384.' });
  },
gen_1S1(tier) {
    const xq = this._lyX('1S1', tier, [2, 1, 2, 2][tier - 1]);
    if (xq) return xq;
    const p = (c) => this._1re_p(c);
    if (tier === 1) {
      const pa = this.randInt(2, 8) * 10;
      const pab = this.randInt(1, 9) * 10;
      const inter = pa * pab / 100;
      const inv = this.randInt(0, 1) === 1;
      const P = (x) => this.dec(x / 100);
      if (!inv) {
        return this.makeMcq('1S1', 1, 'Calcul d\'une probabilité conditionnelle',
          "Appliquer $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$",
          `On donne $P(A) = ${P(pa)}$ et $P(A \\cap B) = ${P(inter)}$. Calculer $P_A(B)$.`,
          `$P_A(B) = ${P(pab)}$`,
          [`$P_A(B) = ${P(pa * inter / 100)}$`, `$P_A(B) = ${P(100 - pab)}$`, `$P_A(B) = ${P(pa - inter)}$`, `$P_A(B) = ${P(pa + inter > 100 ? 100 - inter : pa + inter)}$`],
          "$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$.",
          `Divise $${P(inter)}$ par $${P(pa)}$.`,
          `$P_A(B) = \\frac{${P(inter)}}{${P(pa)}} = ${P(pab)}$.`
        );
      }
      return this.makeMcq('1S1', 1, 'Probabilité d\'une intersection',
        "Appliquer $P(A \\cap B) = P(A) \\times P_A(B)$",
        `On donne $P(A) = ${P(pa)}$ et $P_A(B) = ${P(pab)}$. Calculer $P(A \\cap B)$.`,
        `$P(A \\cap B) = ${P(inter)}$`,
        [`$P(A \\cap B) = ${P(pa + pab > 100 ? Math.abs(pa - pab) : pa + pab)}$`, `$P(A \\cap B) = ${P(Math.round(pab * 100 / pa) > 100 ? 100 - inter / 2 : Math.round(pab * 100 / pa))}$`, `$P(A \\cap B) = ${P(pab)}$`, `$P(A \\cap B) = ${P((100 - pa) * pab / 100)}$`],
        "$P(A \\cap B) = P(A) \\times P_A(B)$.",
        `Multiplie $${P(pa)}$ par $${P(pab)}$.`,
        `$P(A \\cap B) = ${P(pa)} \\times ${P(pab)} = ${P(inter)}$.`
      );
    }
    if (tier === 2) {
      const pa = this.randInt(1, 9) * 10;
      const b1 = this.randInt(1, 19) * 5;
      const b2 = this.randInt(1, 19) * 5;
      const pb = (pa * b1 + (100 - pa) * b2) / 100;
      const P = (x) => this.dec(x / 100);
      return this.makeMcq('1S1', 2, 'Formule des probabilités totales',
        "Appliquer $P(B) = P(A) P_A(B) + P(\\overline{A}) P_{\\overline{A}}(B)$",
        `On donne $P(A) = ${P(pa)}$, $P_A(B) = ${P(b1)}$ et $P_{\\overline{A}}(B) = ${P(b2)}$. Calculer $P(B)$.`,
        `$P(B) = ${P(pb)}$`,
        [`$P(B) = ${P((b1 + b2) / 2)}$`, `$P(B) = ${P(pa * b1 / 100)}$`, `$P(B) = ${P((pa * b1 + pa * b2) / 100)}$`, `$P(B) = ${P((pa * b2 + (100 - pa) * b1) / 100)}$`, `$P(B) = ${P(b1 * b2 / 100)}$`],
        "$A$ et $\\overline{A}$ forment une partition de l'univers : utilise un arbre pondéré.",
        "Calcule $P(\\overline{A}) = 1 - P(A)$, puis additionne les produits des probabilités le long des deux chemins menant à $B$.",
        `$P(B) = ${P(pa)} \\times ${P(b1)} + ${P(100 - pa)} \\times ${P(b2)} = ${P(pa * b1 / 100)} + ${P((100 - pa) * b2 / 100)} = ${P(pb)}$.`
      );
    }
    if (tier === 3) {
      const P = (x) => this.dec(x / 100);
      if (this.randInt(0, 1) === 0) {
        const pa = this.randInt(1, 9) * 10;
        const pb = this.randInt(1, 9) * 10;
        const indep = this.randInt(0, 1) === 1;
        let inter = pa * pb / 100;
        if (!indep) {
          const lo = Math.max(1, pa + pb - 100); const hi = Math.min(pa, pb);
          inter = this.randChoice([-10, -5, 5, 10].map((s) => inter + s).filter((v) => v >= lo && v <= hi));
        }
        const yes = `Oui, car $P(A) \\times P(B) = ${P(pa * pb / 100)} = P(A \\cap B)$`;
        const no = `Non, car $P(A) \\times P(B) = ${P(pa * pb / 100)} \\neq P(A \\cap B)$`;
        return this.makeMcq('1S1', 3, 'Indépendance de deux événements',
          "Comparer $P(A \\cap B)$ et $P(A) \\times P(B)$",
          `On donne $P(A) = ${P(pa)}$, $P(B) = ${P(pb)}$ et $P(A \\cap B) = ${P(inter)}$. Les événements $A$ et $B$ sont-ils indépendants ?`,
          indep ? yes : no,
          [indep ? no : yes, 'Non, car $P(A \\cap B) \\neq 0$', 'Oui, car $P(A \\cap B) \\neq 0$', 'On ne peut pas conclure sans $P(A \\cup B)$'],
          "$A$ et $B$ sont indépendants si et seulement si $P(A \\cap B) = P(A) \\times P(B)$.",
          `Calcule $${P(pa)} \\times ${P(pb)}$.`,
          `$P(A) \\times P(B) = ${P(pa)} \\times ${P(pb)} = ${P(pa * pb / 100)}$ ${indep ? '$=$' : '$\\neq$'} $P(A \\cap B) = ${P(inter)}$ : les événements ${indep ? 'sont' : 'ne sont pas'} indépendants.`
        );
      }
      const pa = this.randInt(1, 9) * 10;
      const pb = this.randInt(1, 9) * 10;
      const u = pa + pb - pa * pb / 100;
      return this.makeMcq('1S1', 3, 'Réunion de deux événements indépendants',
        "Utiliser $P(A \\cup B) = P(A) + P(B) - P(A)P(B)$ si $A$ et $B$ sont indépendants",
        `$A$ et $B$ sont deux événements indépendants avec $P(A) = ${P(pa)}$ et $P(B) = ${P(pb)}$. Calculer $P(A \\cup B)$.`,
        `$P(A \\cup B) = ${P(u)}$`,
        [`$P(A \\cup B) = ${P(pa * pb / 100)}$`, `$P(A \\cup B) = ${P(pa + pb > 100 ? pa + pb - 100 : pa + pb)}$`, `$P(A \\cup B) = ${P(100 - pa * pb / 100)}$`, `$P(A \\cup B) = ${P(u - pa * pb / 100 > 0 ? u - pa * pb / 100 : u / 2)}$`],
        "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
        "Par indépendance, $P(A \\cap B) = P(A) \\times P(B)$.",
        `$P(A \\cap B) = ${P(pa)} \\times ${P(pb)} = ${P(pa * pb / 100)}$, donc $P(A \\cup B) = ${P(pa)} + ${P(pb)} - ${P(pa * pb / 100)} = ${P(u)}$.`
      );
    }
    if (this.randInt(0, 1) === 0) {
      const pa = this.randInt(1, 9) * 10;
      const b1 = this.randInt(1, 19) * 5;
      const b2 = this.randInt(1, 19) * 5;
      const num = pa * b1;
      const den = pa * b1 + (100 - pa) * b2;
      const v = num / den;
      const exact = this.isDecimal(v, 2);
      const sym = exact ? '=' : '\\approx';
      const P = (x) => this.dec(x / 100);
      const r2 = (x) => this.dec(Math.round(x * 100) / 100);
      return this.makeMcq('1S1', 4, 'Inversion du conditionnement (Bayes)',
        "Calculer $P_B(A) = \\frac{P(A \\cap B)}{P(B)}$",
        `On donne $P(A) = ${P(pa)}$, $P_A(B) = ${P(b1)}$ et $P_{\\overline{A}}(B) = ${P(b2)}$. Calculer $P_B(A)$ (arrondie au centième).`,
        `$P_B(A) ${sym} ${r2(v)}$`,
        [`$P_B(A) ${sym} ${r2(b1 / 100)}$`, `$P_B(A) ${sym} ${r2(num / 10000)}$`, `$P_B(A) ${sym} ${r2(1 - v)}$`, `$P_B(A) ${sym} ${r2(den / 10000)}$`, `$P_B(A) ${sym} ${r2(Math.min(0.99, v + 0.1))}$`],
        "Calcule d'abord $P(A \\cap B)$ puis $P(B)$ par la formule des probabilités totales.",
        "$P(A \\cap B) = P(A) \\times P_A(B)$ et $P(B) = P(A \\cap B) + P(\\overline{A}) \\times P_{\\overline{A}}(B)$.",
        `$P(A \\cap B) = ${this.dec(num / 10000)}$ et $P(B) = ${this.dec(num / 10000)} + ${P(100 - pa)} \\times ${P(b2)} = ${this.dec(den / 10000)}$. Donc $P_B(A) = \\frac{${this.dec(num / 10000)}}{${this.dec(den / 10000)}} ${sym} ${r2(v)}$.`
      );
    }
    const nAB = this.randInt(5, 60); const nAnB = this.randInt(5, 60); const nnAB = this.randInt(5, 60); const nnAnB = this.randInt(5, 60);
    const ask = this.randInt(0, 2);
    const N = nAB + nAnB + nnAB + nnAnB;
    const cases = [
      ['P_B(A)', nAB, nAB + nnAB, `parmi les $${nAB + nnAB}$ individus de $B$, $${nAB}$ sont dans $A$`],
      ['P_A(B)', nAB, nAB + nAnB, `parmi les $${nAB + nAnB}$ individus de $A$, $${nAB}$ sont dans $B$`],
      ['P_{\\overline{B}}(A)', nAnB, nAnB + nnAnB, `parmi les $${nAnB + nnAnB}$ individus de $\\overline{B}$, $${nAnB}$ sont dans $A$`]
    ];
    const [lab, n, d, why] = cases[ask];
    return this.makeMcq('1S1', 4, 'Probabilité conditionnelle et tableau d\'effectifs',
      "Restreindre l'univers à l'événement conditionnant",
      `Dans une population de $${N}$ personnes, on note $A$ et $B$ deux caractères. Effectifs : $${nAB}$ ont $A$ et $B$, $${nAnB}$ ont $A$ sans $B$, $${nnAB}$ ont $B$ sans $A$, et $${nnAnB}$ n'ont ni $A$ ni $B$. On choisit une personne au hasard. Calculer $${lab}$.`,
      `$${lab} = ${this.frac(n, d)}$`,
      [`$${lab} = ${this.frac(n, N)}$`, `$${lab} = ${this.frac(n, N - d === 0 ? 1 : N - d)}$`, `$${lab} = ${this.frac(d - n, d)}$`, `$${lab} = ${this.frac(d, N)}$`, `$${lab} = ${this.frac(n, d + 1)}$`, `$${lab} = ${this.frac(n + 1, d + 1)}$`],
      "On restreint l'univers aux individus vérifiant la condition.",
      "Divise l'effectif de l'intersection par l'effectif de l'événement conditionnant.",
      `${why.charAt(0).toUpperCase() + why.slice(1)}, donc $${lab} = ${this.frac(n, d)}$.`
    );
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2S2': { 1: ['_x2S2loi'], 2: ['_x2S2tc'], 3: ['_x2S2arb', '_x2S2tc'], 4: ['_x2S2tp'] },
'1S1': { 1: ['_x1S1arb'], 2: ['_x1S1ret', '_x1S1tot3'], 3: ['_x1S1bern'], 4: ['_x1S1bern'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const pick = (arr) => U.randChoice(arr);
const rd = (x, d = 6) => U.round(x, d);
const inp = (x, d = 6) => String(rd(x, d));
const D = (x, d = 4) => U.dec(x, d);
function Q(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
    const q = U.makeMcq(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol);
    if (exact === null) q.keepMcq = true;
    else if (exact !== undefined) {
      q.exactAnswer = exact;
      if (instruction) q.exactInstruction = instruction;
    }
    return U.applyExactPolicy(q, tier);
  }
const DEDICATED = {
'sante-08'(t, id) {
      const fam = t === 1 ? pick(['inter', 'branche']) : t === 2 ? pick(['tot', 'tot', 'totneg', 'inter']) : t === 3 ? pick(['vpp', 'vpp', 'tot', 'totneg', 'vpn']) : pick(['vpp', 'vpn']);
      let p, se, sp;
      do {
        p = pick([0.01, 0.02, 0.05, 0.1, 0.2]); se = pick([0.9, 0.95, 0.98, 0.99]); sp = pick([0.9, 0.95, 0.97, 0.99]);
      } while (fam === 'vpn' && (1 - p) * sp / (p * (1 - se) + (1 - p) * sp) >= 0.9985);
      const pt = p * se + (1 - p) * (1 - sp);
      const intro = `Une maladie touche $${D(100 * p)}\\,\\%$ d'une population. Un test est positif chez $${D(100 * se)}\\,\\%$ des malades et négatif chez $${D(100 * sp)}\\,\\%$ des non-malades.`;
      const opts6 = (ans, cands) => {
        const out = [];
        cands.forEach((v) => { const str = `$${D(v, 6)}$`; if (v > 0 && v < 1 && str !== `$${D(ans, 6)}$` && !out.includes(str)) out.push(str); });
        return out.slice(0, 3);
      };
      if (fam === 'branche') {
        const kind = pick(['fn', 'fp', 'nm']);
        const v = kind === 'fn' ? rd(1 - se) : kind === 'fp' ? rd(1 - sp) : rd(1 - p);
        const lab = kind === 'fn' ? 'P_M(\\overline{T})' : kind === 'fp' ? 'P_{\\overline{M}}(T)' : 'P(\\overline{M})';
        const q = kind === 'fn' ? 'qu\'une personne malade ait un test négatif' : kind === 'fp' ? 'qu\'une personne non malade ait un test positif' : 'qu\'une personne choisie au hasard ne soit pas malade';
        return Q(id, t, kind === 'nm' ? 'Lire l\'arbre : personne non malade' : kind === 'fn' ? 'Lire l\'arbre : faux négatif chez un malade' : 'Lire l\'arbre : faux positif chez un non-malade', 'Lire et compléter un arbre pondéré',
          `${intro} On représente la situation par un arbre pondéré, avec $M$ : « la personne est malade » et $T$ : « le test est positif ». Quelle est la probabilité ${q} ?`,
          `$${D(v, 6)}$`, kind === 'fn' ? opts6(v, [se, p * (1 - se), 1 - sp, sp, (1 - p) * (1 - se), p * se]) : kind === 'fp' ? opts6(v, [sp, (1 - p) * (1 - sp), 1 - se, se, p * (1 - sp), (1 - p) * sp]) : opts6(v, [p, (1 - p) * sp, sp, se, (1 - p) * (1 - sp), p * se]),
          'Sur un arbre pondéré, les probabilités des branches issues d\'un même nœud ont pour somme $1$.',
          kind === 'nm' ? `La première branche porte $P(M) = ${D(p)}$.` : kind === 'fn' ? `Après le nœud $M$, la branche $T$ porte $P_M(T) = ${D(se)}$.` : `Après le nœud $\\overline{M}$, la branche $\\overline{T}$ porte $P_{\\overline{M}}(\\overline{T}) = ${D(sp)}$.`,
          kind === 'nm' ? `$P(\\overline{M}) = 1 - ${D(p)} = ${D(v, 6)}$.`
            : kind === 'fn' ? `$${lab} = 1 - P_M(T) = 1 - ${D(se)} = ${D(v, 6)}$ : c'est une probabilité conditionnelle (sachant que la personne est malade), à ne pas confondre avec $P(M \\cap \\overline{T})$.`
              : `$${lab} = 1 - P_{\\overline{M}}(\\overline{T}) = 1 - ${D(sp)} = ${D(v, 6)}$ : c'est une probabilité conditionnelle (sachant que la personne n'est pas malade), à ne pas confondre avec $P(\\overline{M} \\cap T)$.`,
          inp(v, 6));
      }
      if (fam === 'inter') {
        const sick = Math.random() < 0.5, v = sick ? p * se : (1 - p) * (1 - sp);
        return Q(id, t, sick ? 'Malade et test positif' : 'Non malade et test positif', 'Calculer la probabilité d\'une intersection sur un arbre',
          `${intro} On choisit une personne au hasard. Quelle est la probabilité qu'elle soit ${sick ? 'malade' : 'non malade'} et que son test soit positif ? Donner la valeur exacte.`,
          `$${D(v, 6)}$`, sick ? opts6(v, [se, p * (1 - se), p * (1 - sp), (1 - p) * se, p]) : opts6(v, [1 - sp, (1 - p) * sp, p * (1 - sp), (1 - p) * (1 - se), 1 - p]),
          'Sur l\'arbre pondéré, la probabilité d\'un chemin est le produit des probabilités de ses branches.',
          sick ? `Le chemin passe par $M$ (probabilité $${D(p)}$), puis par $T$ sachant $M$ (probabilité $${D(se)}$).`
            : `Le chemin passe par $\\overline{M}$ (probabilité $${D(rd(1 - p))}$), puis par $T$ sachant $\\overline{M}$ (probabilité $1 - ${D(sp)} = ${D(rd(1 - sp))}$).`,
          sick ? `$P(M \\cap T) = ${D(p)} \\times ${D(se)} = ${D(v, 6)}$.` : `$P(\\overline{M} \\cap T) = ${D(rd(1 - p))} \\times ${D(rd(1 - sp))} = ${D(v, 6)}$ : ce sont les faux positifs.`,
          inp(v, 6));
      }
      if (fam === 'totneg') {
        const pn = p * (1 - se) + (1 - p) * sp;
        return Q(id, t, 'Probabilité d\'un test négatif', 'Utiliser la formule des probabilités totales',
          `${intro} On teste une personne au hasard. Quelle est la probabilité que le test soit négatif ? Donner la valeur exacte.`,
          `$${D(pn, 6)}$`, opts6(pn, [(1 - p) * sp, sp, 1 - pn, p * (1 - se), p * se + (1 - p) * (1 - se)]),
          'Distinguer deux cas : la personne est malade ou ne l\'est pas (arbre pondéré).',
          `$P(\\overline{T}) = P(M)\\,P_M(\\overline{T}) + P(\\overline{M})\\,P_{\\overline{M}}(\\overline{T})$, avec $P_M(\\overline{T}) = 1 - ${D(se)}$.`,
          `$P(\\overline{T}) = ${D(p)} \\times ${D(rd(1 - se))} + ${D(rd(1 - p))} \\times ${D(sp)} = ${D(pn, 6)}$ (on peut vérifier que $P(T) + P(\\overline{T}) = 1$).`, inp(pn, 6));
      }
      if (fam === 'vpn') {
        const pn = p * (1 - se) + (1 - p) * sp, vpn = (1 - p) * sp / pn;
        const F3 = (x) => rd(x, 3).toFixed(3).replace('.', '{,}');
        return Q(id, t, 'Valeur prédictive négative', 'Inverser un conditionnement (formule de Bayes)',
          `${intro} Le test d'une personne est négatif. Quelle est la probabilité qu'elle ne soit pas malade ? Arrondir au millième.`,
          `$${F3(vpn)}$`, optsMil(vpn, [sp, (1 - p) * sp, 1 - vpn, pn], 0.002),
          'On cherche $P_{\\overline{T}}(\\overline{M})$, et non $P_{\\overline{M}}(\\overline{T})$.',
          `$P_{\\overline{T}}(\\overline{M}) = \\dfrac{P(\\overline{M} \\cap \\overline{T})}{P(\\overline{T})}$, avec $P(\\overline{T}) = ${D(p)} \\times ${D(rd(1 - se))} + ${D(rd(1 - p))} \\times ${D(sp)}$.`,
          `$P(\\overline{M} \\cap \\overline{T}) = ${D((1 - p) * sp, 6)}$ et $P(\\overline{T}) = ${D(pn, 6)}$, donc $P_{\\overline{T}}(\\overline{M}) \\approx ${F3(vpn)}$.${p <= 0.05 ? ' Quand la maladie est rare, un test négatif est très rassurant.' : ''}`, inp(vpn, 3));
      }
      if (fam === 'tot') {
        return Q(id, t, 'Probabilité d\'un test positif', 'Utiliser la formule des probabilités totales',
          `Une maladie touche $${D(100 * p)}\\,\\%$ d'une population. Un test est positif chez $${D(100 * se)}\\,\\%$ des malades et négatif chez $${D(100 * sp)}\\,\\%$ des non-malades. On teste une personne au hasard. Quelle est la probabilité que le test soit positif ? Donner la valeur exacte.`,
          `$${D(pt, 6)}$`, [`$${D(p * se, 6)}$`, `$${D(se * sp, 6)}$`, `$${D(p * se + (1 - p) * sp, 6)}$`],
          'Distinguer deux cas : la personne est malade ou ne l\'est pas (arbre pondéré).',
          `$P(T) = P(M)\\,P_M(T) + P(\\overline{M})\\,P_{\\overline{M}}(T)$, avec $P_{\\overline{M}}(T) = 1 - ${D(sp)}$.`,
          `$P(T) = ${D(p)} \\times ${D(se)} + ${D(1 - p)} \\times ${D(1 - sp)} = ${D(pt, 6)}$.`, inp(pt, 6));
      }
      const vpp = p * se / pt;
      return Q(id, t, 'Valeur prédictive positive', 'Inverser un conditionnement (formule de Bayes)',
        `Une maladie touche $${D(100 * p)}\\,\\%$ d'une population. Un test est positif chez $${D(100 * se)}\\,\\%$ des malades et négatif chez $${D(100 * sp)}\\,\\%$ des non-malades. Le test d'une personne est positif. Quelle est la probabilité qu'elle soit malade ? Arrondir au centième.`,
        `$${D(vpp, 2)}$`, [se, p * se, 1 - vpp, se / (se + 1 - sp), vpp > 0.5 ? vpp - 0.1 : vpp + 0.1].map((v) => `$${D(v, 2)}$`)
          .filter((str, i, arr) => str !== `$${D(vpp, 2)}$` && str !== '$0$' && str !== '$1$' && arr.indexOf(str) === i).slice(0, 3),
        'On cherche $P_T(M)$, et non $P_M(T)$.',
        `$P_T(M) = \\dfrac{P(M \\cap T)}{P(T)}$, avec $P(T) = ${D(p)} \\times ${D(se)} + ${D(1 - p)} \\times ${D(1 - sp)}$.`,
        `$P(M \\cap T) = ${D(p * se, 6)}$ et $P(T) = ${D(pt, 6)}$, donc $P_T(M) = \\dfrac{${D(p * se, 6)}}{${D(pt, 6)}} \\approx ${D(vpp, 2)}$.${vpp < 0.5 ? ' Quand la maladie est rare, une part importante des tests positifs sont des faux positifs.' : ''}`, inp(vpp, 2));
    }
};
function optsMil(ans, cands, minGap) {
    const f3 = (x) => rd(x, 3).toFixed(3).replace('.', '{,}');
    const out = [], seen = new Set([f3(ans)]);
    const add = (v) => {
      if (out.length >= 3 || !Number.isFinite(v)) return;
      const r = rd(v, 3), str = f3(v);
      if (r > 0 && r < 1 && Math.abs(r - rd(ans, 3)) >= minGap - 1e-9 && !seen.has(str)) { seen.add(str); out.push(`$${str}$`); }
    };
    cands.forEach(add);
    [0.05, -0.05, 0.1, -0.1, 0.02, -0.02, 0.2, -0.2].forEach((d) => add(ans + d));
    return out;
  }
const THEMES = {};
const LYC_EXCLUDE = {};
const LYC_ONLY = {};
function lyceeDraw(chapterId, t, lycee) {
    const L = window.MathsLyceeGenerators, theme = L && THEMES[chapterId];
    const saved = {};
    if (theme) Object.keys(theme).forEach((k) => { saved[k] = L[k]; L[k] = theme[k]; });
    try {
      for (let essai = 0; essai < 30; essai++) {
        const src = pick(lycee);
        const srcTier = t >= 3 && Math.random() < 0.5 ? Math.min(4, t + 1) : t;
        let q = null;
        try {
          q = window.MathsAdvancedGenerators.generate(src, srcTier);
        } catch (e) {
          q = null;
        }
        if (!q || !q.statement) continue;
        const txt = `${q.title || ''} ${q.statement}`;
        const ex = LYC_EXCLUDE[chapterId], only = (LYC_ONLY[chapterId] || {})[src];
        if ((ex && ex.test(txt)) || (only && !only.test(txt))) continue;
        return q;
      }
      return null;
    } finally {
      if (theme) Object.keys(saved).forEach((k) => { L[k] = saved[k]; });
    }
  }
const SOURCES = {
'sante-08': ['1S1', '2S2']
};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.4, 4: 0.55 };
const api = {
    SANTE_SOURCES: Object.assign({}, window.MathsGenerators.SANTE_SOURCES, SOURCES),
    SANTE_DEDICATED: Object.assign({}, window.MathsGenerators.SANTE_DEDICATED, DEDICATED),
    _santeGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
      const lycee = (SOURCES[chapterId] || []).filter(() => window.MathsAdvancedGenerators);
      const ded = DEDICATED[chapterId];
      let useDed = ded && (!lycee.length || Math.random() < 0.67);
      let q = null;
      try {
        if (useDed) q = ded(t, chapterId);
        else if (lycee.length) {
          q = lyceeDraw(chapterId, t, lycee);
          if (!q && ded) { useDed = true; q = ded(t, chapterId); }
        }
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${useDed ? 'ded' : 'lyc'}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._santeGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["sante-08"] = "f5caba";
