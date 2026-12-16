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
_xf(n, d = 1) {
    if (d < 0) { n = -n; d = -d; }
    const g = this.gcd(Math.abs(n), d) || 1;
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n}/${d}`;
  },
_xtab(head, rows) {
    const line = (r) => `| ${r.join(' | ')} |`;
    return `\n\n${line(head)}\n|${head.map(() => ':---:').join('|')}|\n${rows.map(line).join('\n')}\n\n`;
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
_TS3_fact(n) { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; },
_TS3_A(n, k) { let r = 1; for (let i = 0; i < k; i++) r *= n - i; return r; },
_TS3_C(n, k) {
    if (k < 0 || k > n) return 0;
    let r = 1;
    for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
    return Math.round(r);
  },
_TS3_n(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); },
_TS3_mcq(tier, title, skill, statement, val, wrongs, h1, h2, sol) {
    const F = (x) => `$N = ${this._TS3_n(x)}$`;
    const ws = [...new Set(wrongs.filter((w) => Number.isInteger(w) && w > 0 && w !== val))].map(F);
    const q = this.makeMcq('TS3', tier, title, skill, statement, F(val), ws, h1, h2, sol);
    if (q) q.exactInstruction = 'Saisir un nombre entier.';
    return q;
  },
gen_TS3(tier) {
    const fa = (n) => this._TS3_fact(n);
    const A = (n, k) => this._TS3_A(n, k);
    const C = (n, k) => this._TS3_C(n, k);
    const N = (v) => this._TS3_n(v);
    const pw = (n, k) => n ** k;
    const sg = (i, t) => (i > 1 ? t : { as: 'as', rois: 'roi', 'cœurs': 'cœur', piques: 'pique', 'boules rouges': 'boule rouge' }[t]);
    if (tier === 1) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const n = this.randInt(2, 10);
        const k = this.randInt(2, 5);
        const ctx = this.randChoice([
          `Avec un alphabet de ${n} lettres, on forme des mots de ${k} lettres (ayant un sens ou non), une même lettre pouvant être répétée.`,
          `Un cadenas possède des molettes portant chacune ${n} symboles ; il comporte ${k} molettes, et un code est la liste des symboles affichés (répétitions possibles).`,
          `Chaque question d'un QCM propose ${n} réponses dont on coche exactement une ; le QCM comporte ${k} questions et l'on s'intéresse aux grilles de réponses possibles.`
        ]);
        return this._TS3_mcq(1, 'Listes avec répétition (k-uplets)', 'Dénombrer des $k$-uplets : $n^k$',
          `${ctx} Déterminer le nombre $N$ de possibilités.`,
          pw(n, k), [pw(k, n), A(n, k), C(n, k), n * k, pw(n, k - 1)],
          'Chaque position se choisit indépendamment des autres, parmi les mêmes possibilités.',
          `Il y a ${n} choix pour chacune des ${k} positions : principe multiplicatif.`,
          `On dénombre des ${k}-uplets d'un ensemble à ${n} éléments : $N = ${n}^{${k}} = ${N(pw(n, k))}$.`);
      }
      if (fam === 1) {
        const n = this.randInt(4, 9);
        const ctx = this.randChoice([
          `De combien de façons peut-on ranger ${n} livres distincts côte à côte sur une étagère ?`,
          `${n} élèves passent un oral l'un après l'autre. Combien d'ordres de passage sont possibles ?`,
          `${n} personnes s'assoient sur ${n} chaises alignées. Combien de placements sont possibles ?`
        ]);
        return this._TS3_mcq(1, 'Permutations', 'Dénombrer les permutations : $n!$',
          `${ctx} On note $N$ ce nombre.`,
          fa(n), [pw(n, n), fa(n - 1), n * (n - 1), fa(n + 1), pw(n, 2)],
          'On ordonne tous les éléments : c\'est une permutation.',
          `$N = ${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(' \\times ')}$.`,
          `Il y a ${n} choix pour la première place, ${n - 1} pour la deuxième, etc. : $N = ${n}! = ${N(fa(n))}$.`);
      }
      if (fam === 2) {
        const n = this.randInt(6, 20);
        const k = this.randInt(2, 4);
        const ctx = this.randChoice([
          `Une association de ${n} membres élit un bureau de ${k} personnes occupant des postes tous différents.`,
          `Une course oppose ${n} concurrents ; on s'intéresse au classement des ${k} premiers (sans ex æquo).`,
          `Parmi ${n} candidats, un jury attribue ${k} prix différents (premier prix, deuxième prix, etc.), chaque candidat recevant au plus un prix.`
        ]);
        return this._TS3_mcq(1, 'Arrangements', 'Dénombrer des arrangements : $\\frac{n!}{(n-k)!}$',
          `${ctx} Déterminer le nombre $N$ de résultats possibles.`,
          A(n, k), [C(n, k), pw(n, k), n * k, A(n, k - 1), A(n, k + 1)],
          'L\'ordre compte et il n\'y a pas de répétition : c\'est un arrangement.',
          `$N = ${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}$.`,
          `On choisit successivement ${k} personnes distinctes parmi ${n}, l'ordre comptant : $N = \\frac{${n}!}{${n - k}!} = ${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')} = ${N(A(n, k))}$.`);
      }
      const n = this.randInt(8, 35);
      const k = this.randInt(2, 4);
      const ctx = this.randChoice([
        `Une classe de ${n} élèves désigne ${k} représentants, sans distinction de rôle.`,
        `Un restaurant propose ${n} desserts ; un menu dégustation en comporte ${k} différents (l'ordre de service n'importe pas).`,
        `Dans un sac de ${n} jetons tous différents, on prend une poignée de ${k} jetons.`
      ]);
      return this._TS3_mcq(1, 'Combinaisons', 'Dénombrer des combinaisons : $\\binom{n}{k}$',
        `${ctx} Déterminer le nombre $N$ de choix possibles.`,
        C(n, k), [A(n, k), pw(n, k), n * k, C(n, k - 1), C(n, k + 1)],
        'L\'ordre ne compte pas et il n\'y a pas de répétition : c\'est une combinaison.',
        `$N = \\binom{${n}}{${k}} = \\frac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${k}!}$.`,
        `On choisit une partie à ${k} éléments d'un ensemble à ${n} éléments : $N = \\binom{${n}}{${k}} = \\frac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${Array.from({ length: k }, (_, i) => k - i).join(' \\times ')}} = ${N(C(n, k))}$.`);
    }
    if (tier === 2) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const word = this.randChoice(['MATHS', 'CHIEN', 'PIANO', 'FLEUR', 'NOMBRE', 'POMME', 'LYCEE', 'BANANE', 'ANANAS', 'CALCUL', 'PAPILLON', 'ELEVE', 'RADAR', 'COLLEGE', 'ALGEBRE', 'TOMATE', 'CERISE', 'VECTEUR']);
        const cnt = {};
        for (const ch of word) cnt[ch] = (cnt[ch] || 0) + 1;
        const reps = Object.entries(cnt).filter(([, m]) => m > 1);
        const den = reps.reduce((p, [, m]) => p * fa(m), 1);
        const val = fa(word.length) / den;
        const denTex = reps.map(([, m]) => `${m}!`).join(' \\times ');
        const sol = reps.length
          ? `Le mot a ${word.length} lettres ; ${reps.map(([c, m]) => `la lettre ${c} apparaît ${m} fois`).join(', ')}. Permuter des lettres identiques ne change pas le mot, d'où $N = \\frac{${word.length}!}{${denTex}} = \\frac{${N(fa(word.length))}}{${den}} = ${N(val)}$.`
          : `Les ${word.length} lettres sont distinctes : $N = ${word.length}! = ${N(val)}$.`;
        return this._TS3_mcq(2, 'Anagrammes', 'Dénombrer les permutations d\'un mot',
          `Déterminer le nombre $N$ d'anagrammes (ayant un sens ou non, le mot lui-même compris) du mot « ${word} ».`,
          val, [fa(word.length), pw(word.length, word.length), fa(word.length - 1), val * 2, fa(Object.keys(cnt).length)],
          'Commence par compter les permutations des lettres comme si elles étaient toutes distinctes.',
          'Divise ensuite par le nombre de façons de permuter entre elles les lettres répétées.',
          sol);
      }
      if (fam === 1) {
        const n = this.randInt(5, 12);
        const k = this.randInt(2, 4);
        const mode = this.randInt(0, 2);
        const val = mode === 0 ? pw(n, k) : mode === 1 ? A(n, k) : C(n, k);
        const how = ['successivement et avec remise', 'successivement et sans remise', 'simultanément'][mode];
        const what = mode === 2 ? 'tirages (ensembles de boules) possibles' : 'tirages (listes ordonnées de numéros) possibles';
        const sol = mode === 0 ? `Avec remise, chaque tirage offre ${n} possibilités : $N = ${n}^{${k}} = ${N(val)}$ ($${k}$-uplets).`
          : mode === 1 ? `Sans remise et dans l'ordre : arrangements, $N = ${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')} = ${N(val)}$.`
            : `Simultanément, l'ordre ne compte pas : $N = \\binom{${n}}{${k}} = ${N(val)}$.`;
        return this._TS3_mcq(2, 'Tirages dans une urne', 'Choisir le bon modèle de dénombrement',
          `Une urne contient ${n} boules numérotées de 1 à ${n}. On tire ${how} ${k} boules. Déterminer le nombre $N$ de ${what}.`,
          val, [pw(n, k), A(n, k), C(n, k), pw(k, n), n * k],
          'Demande-toi si l\'ordre compte et si les répétitions sont possibles.',
          'Avec remise : $n^k$ ; sans remise et ordonné : $\\frac{n!}{(n-k)!}$ ; simultané : $\\binom{n}{k}$.',
          sol);
      }
      if (fam === 2) {
        const n = this.randInt(5, 14);
        const k = this.randInt(1, n - 2);
        const a = C(n, k); const b = C(n, k + 1);
        return this._TS3_mcq(2, 'Relation de Pascal', 'Utiliser $\\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}$',
          `On donne $\\binom{${n}}{${k}} = ${N(a)}$ et $\\binom{${n}}{${k + 1}} = ${N(b)}$. Déterminer $N = \\binom{${n + 1}}{${k + 1}}$.`,
          a + b, [a * b, Math.abs(b - a), C(n + 1, k), 2 * b, a + b + 1],
          'Pense au triangle de Pascal : chaque coefficient est la somme des deux coefficients situés au-dessus.',
          `$\\binom{${n + 1}}{${k + 1}} = \\binom{${n}}{${k}} + \\binom{${n}}{${k + 1}}$.`,
          `Par la relation de Pascal, $N = ${N(a)} + ${N(b)} = ${N(a + b)}$.`);
      }
      const n = this.randInt(3, 12);
      const mode = this.randInt(0, 2);
      const k = this.randInt(2, n - 1);
      const val = mode === 0 ? pw(2, n) : mode === 1 ? pw(2, n) - 1 : C(n, k);
      const what = mode === 0 ? 'parties de $E$ (y compris l\'ensemble vide et $E$ lui-même)' : mode === 1 ? 'parties non vides de $E$' : `parties de $E$ à ${k} éléments`;
      return this._TS3_mcq(2, 'Parties d\'un ensemble', 'Dénombrer les parties d\'un ensemble fini',
        `Un ensemble $E$ possède ${n} éléments. Déterminer le nombre $N$ de ${what}.`,
        val, [pw(2, n), pw(2, n) - 1, pw(n, 2), C(n, k), 2 * n, fa(n)],
        'Pour former une partie, chaque élément est soit pris, soit laissé.',
        mode === 2 ? 'Une partie à $k$ éléments est une combinaison.' : `Il y a $2^{${n}}$ parties au total.`,
        mode === 0 ? `Chaque élément est pris ou non : $N = 2^{${n}} = ${N(val)}$.` : mode === 1 ? `Il y a $2^{${n}} = ${N(val + 1)}$ parties, dont une seule est vide : $N = ${N(val)}$.` : `$N = \\binom{${n}}{${k}} = ${N(val)}$.`);
    }
    if (tier === 3) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const k = this.randInt(3, 5);
        const f = this.randInt(k, 12); const g = this.randInt(k + 1, 12);
        const mode = this.randInt(0, 2);
        let val; let what; let sol;
        if (mode === 0) {
          const i = this.randInt(1, Math.min(k - 1, f));
          val = C(f, i) * C(g, k - i);
          what = `exactement ${i} fille${i > 1 ? 's' : ''}`;
          sol = `On choisit les ${i} fille${i > 1 ? 's' : ''} parmi ${f} puis les ${k - i} garçon${k - i > 1 ? 's' : ''} parmi ${g} : $N = \\binom{${f}}{${i}} \\times \\binom{${g}}{${k - i}} = ${C(f, i)} \\times ${C(g, k - i)} = ${N(val)}$.`;
        } else if (mode === 1) {
          val = C(f + g, k) - C(g, k);
          what = 'au moins une fille';
          sol = `On passe par le contraire « aucune fille » : $N = \\binom{${f + g}}{${k}} - \\binom{${g}}{${k}} = ${N(C(f + g, k))} - ${N(C(g, k))} = ${N(val)}$.`;
        } else {
          val = C(g, k) + f * C(g, k - 1);
          what = 'au plus une fille';
          sol = `Aucune fille : $\\binom{${g}}{${k}} = ${N(C(g, k))}$ ; exactement une fille : $${f} \\times \\binom{${g}}{${k - 1}} = ${N(f * C(g, k - 1))}$. Cas disjoints : $N = ${N(val)}$.`;
        }
        return this._TS3_mcq(3, 'Délégation avec contrainte', 'Combiner principe multiplicatif, additif et complémentaire',
          `Un groupe est formé de ${f} filles et ${g} garçons. On choisit une délégation de ${k} personnes (sans rôle particulier). Déterminer le nombre $N$ de délégations comprenant ${what}.`,
          val, [C(f + g, k), C(f + g, k) - C(g, k), C(g, k) + f * C(g, k - 1), C(f, 1) * C(g, k - 1), A(f + g, k), C(f, 2) * C(g, k - 2) || 0],
          'Découpe le problème : choix des filles, puis choix des garçons.',
          mode === 1 ? 'Le contraire de « au moins une fille » est « aucune fille ».' : 'Utilise le principe multiplicatif pour chaque cas, puis additionne les cas disjoints.',
          sol);
      }
      if (fam === 1) {
        const deck = this.randChoice([[32, 4, 'as'], [52, 4, 'rois'], [32, 8, 'cœurs'], [52, 13, 'piques']]);
        const [D, a, type] = deck;
        const k = this.randInt(3, 5);
        const i = this.randInt(1, Math.min(3, k - 1));
        const val = C(a, i) * C(D - a, k - i);
        return this._TS3_mcq(3, 'Mains de cartes', 'Dénombrer des mains avec une condition',
          `Un jeu de ${D} cartes contient ${a} ${type}. On tire simultanément ${k} cartes. Déterminer le nombre $N$ de mains contenant exactement ${i} ${sg(i, type)}.`,
          val, [C(D, k), C(a, i), C(a, i) + C(D - a, k - i), C(a, i) * C(D, k - i), A(a, i) * A(D - a, k - i), C(a, i) * C(D - a, k)],
          'Une main est une partie de l\'ensemble des cartes : l\'ordre ne compte pas.',
          `Choisis ${i} ${sg(i, type)} parmi ${a}, puis ${k - i > 1 ? `les ${k - i} autres cartes` : 'la dernière carte'} parmi les ${D - a} restantes.`,
          `$N = \\binom{${a}}{${i}} \\times \\binom{${D - a}}{${k - i}} = ${N(C(a, i))} \\times ${N(C(D - a, k - i))} = ${N(val)}$.`);
      }
      if (fam === 2) {
        const l = this.randInt(1, 3); const c = this.randInt(1, 4);
        const distinct = Math.random() < 0.5;
        const val = (distinct ? A(26, l) : pw(26, l)) * pw(10, c);
        return this._TS3_mcq(3, 'Codes mixtes', 'Appliquer le principe multiplicatif à des codes',
          `Un identifiant est formé de ${l} lettre${l > 1 ? 's' : ''} (choisie${l > 1 ? 's' : ''} dans l'alphabet de 26 lettres) suivie${l > 1 ? 's' : ''} de ${c} chiffre${c > 1 ? 's' : ''} (de 0 à 9). ${distinct && l > 1 ? 'Les lettres sont deux à deux distinctes, les chiffres peuvent se répéter.' : 'Les répétitions sont autorisées.'} Déterminer le nombre $N$ d'identifiants possibles.`,
          val, [pw(26, l) * pw(10, c), A(26, l) * pw(10, c), A(26, l) * A(10, c), pw(26, l) + pw(10, c), pw(36, l + c), C(26, l) * pw(10, c)],
          'Les choix des lettres et des chiffres sont successifs : on multiplie.',
          distinct && l > 1 ? 'Pour les lettres distinctes : $26 \\times 25 \\times \\dots$' : 'Chaque position offre 26 (lettre) ou 10 (chiffre) possibilités.',
          `$N = ${distinct && l > 1 ? Array.from({ length: l }, (_, i) => 26 - i).join(' \\times ') : (l > 1 ? `26^{${l}}` : '26')} \\times ${c > 1 ? `10^{${c}}` : '10'} = ${N(val)}$.`);
      }
      const k = this.randInt(2, 6);
      const ev = Math.random() < 0.5;
      const val = ev ? 9 * A(9, k - 1) : 9 * pw(10, k - 1);
      return this._TS3_mcq(3, 'Nombres entiers et chiffres', 'Dénombrer avec une contrainte sur la première position',
        `On considère les entiers naturels qui s'écrivent avec exactement ${k} chiffres (le premier chiffre n'est donc pas 0). Déterminer le nombre $N$ de ces entiers ${ev ? 'dont les chiffres sont deux à deux distincts' : '(sans autre contrainte)'}.`,
        val, [9 * A(9, k - 1), 9 * pw(10, k - 1), A(10, k), pw(10, k), 9 * pw(9, k - 1)],
        'Traite d\'abord le premier chiffre, qui ne peut pas être 0.',
        ev ? 'Le premier chiffre : 9 choix ; ensuite il reste 9, puis 8, … chiffres disponibles.' : 'Le premier chiffre : 9 choix ; chacun des autres : 10 choix.',
        ev ? `$N = 9 \\times ${Array.from({ length: k - 1 }, (_, i) => 9 - i).join(' \\times ')} = ${N(val)}$.` : `$N = 9 \\times ${k - 1 > 1 ? `10^{${k - 1}}` : '10'} = ${N(val)}$.`);
    }
    const fam = this.randInt(0, 4);
    if (fam === 0) {
      const deck = this.randChoice([[32, 4, 'as'], [52, 4, 'rois'], [32, 8, 'cœurs'], [52, 13, 'piques'], [10, 4, 'boules rouges'], [12, 5, 'boules rouges']]);
      const [D, a, type] = deck;
      const k = this.randInt(2, 4);
      const i = this.randInt(1, Math.min(2, k));
      const fav = C(a, i) * C(D - a, k - i); const tot = C(D, k);
      const Fr = (x, y) => `$${this.frac(x, y)}$`;
      return this.makeMcq('TS3', 4, 'Probabilité par dénombrement', 'Calculer une probabilité dans une situation d\'équiprobabilité',
        `Un ${D <= 12 ? 'sac' : 'jeu'} de ${D} ${D <= 12 ? 'boules' : 'cartes'} contient ${a} ${type}. On tire simultanément et au hasard ${k} ${D <= 12 ? 'boules' : 'cartes'}. Quelle est la probabilité d'obtenir exactement ${i} ${sg(i, type)} ?`,
        Fr(fav, tot),
        [[C(a, i), tot], [a, D], [fav, A(D, k)], [C(D - a, k), tot], [tot - fav, tot], [i, k]].filter(([x, y]) => x > 0 && x < y).map(([x, y]) => Fr(x, y)),
        'Équiprobabilité : $P = \\frac{\\text{nombre de cas favorables}}{\\text{nombre de cas possibles}}$.',
        `Cas possibles : $\\binom{${D}}{${k}} = ${N(tot)}$.`,
        `Cas possibles : $\\binom{${D}}{${k}} = ${N(tot)}$. Cas favorables : $\\binom{${a}}{${i}} \\times \\binom{${D - a}}{${k - i}} = ${N(fav)}$. Donc $P = \\frac{${N(fav)}}{${N(tot)}}${this.gcd(fav, tot) > 1 ? ' = ' + this.frac(fav, tot) : ''}$.`);
    }
    if (fam === 1) {
      const a = this.randInt(2, 7); const b = this.randInt(2, 7);
      return this._TS3_mcq(4, 'Chemins dans un quadrillage', 'Modéliser un chemin par une combinaison',
        `Dans un repère, on va du point $O(0 ; 0)$ au point $B(${a} ; ${b})$ en se déplaçant uniquement d'une unité vers la droite ou d'une unité vers le haut. Déterminer le nombre $N$ de chemins possibles.`,
        C(a + b, a), [pw(2, a + b), a * b, A(a + b, a), fa(a + b), C(a + b, a) * 2],
        `Un chemin compte ${a + b} pas au total, dont ${a} vers la droite.`,
        `Un chemin est déterminé par le choix des positions des ${a} pas vers la droite parmi les ${a + b} pas.`,
        `$N = \\binom{${a + b}}{${a}} = ${N(C(a + b, a))}$.`);
    }
    if (fam === 2) {
      const n = this.randInt(5, 30);
      const diag = Math.random() < 0.5;
      const val = diag ? n * (n - 3) / 2 : C(n, 2);
      return this._TS3_mcq(4, diag ? 'Diagonales d\'un polygone' : 'Poignées de main', 'Modéliser par des paires (combinaisons de 2 éléments)',
        diag ? `Un polygone convexe possède ${n} sommets. Déterminer le nombre $N$ de ses diagonales.`
          : `Lors d'une réunion de ${n} personnes, chacune serre une fois la main de chacune des autres. Déterminer le nombre $N$ de poignées de main échangées.`,
        val, [C(n, 2), n * (n - 3) / 2, n * (n - 1), n * n, C(n, 2) + n],
        diag ? 'Un segment joignant deux sommets correspond à une paire de sommets, sans ordre.' : 'Une poignée de main correspond à une paire de personnes, sans ordre.',
        diag ? `Parmi les $\\binom{${n}}{2}$ segments joignant deux sommets, ${n} sont des côtés.` : `Il s'agit de $\\binom{${n}}{2}$.`,
        diag ? `$N = \\binom{${n}}{2} - ${n} = ${C(n, 2)} - ${n} = ${val}$.` : `$N = \\binom{${n}}{2} = \\frac{${n} \\times ${n - 1}}{2} = ${val}$.`);
    }
    if (fam === 3) {
      const n = this.randChoice([6, 8, 10]);
      const k = this.randInt(2, 4);
      const fav = A(n, k); const tot = pw(n, k);
      const Fr = (x, y) => `$${this.frac(x, y)}$`;
      return this.makeMcq('TS3', 4, 'Probabilité et listes', 'Comparer arrangements et $k$-uplets',
        `On lance ${k} fois un dé équilibré à ${n} faces numérotées de 1 à ${n} et on note la liste des résultats. Quelle est la probabilité que les ${k} résultats soient deux à deux distincts ?`,
        Fr(fav, tot),
        [Fr(C(n, k), tot), Fr(fav, tot * 2), Fr(tot - fav, tot), Fr(1, fa(k)), Fr(n - k, n)],
        `Il y a $${n}^{${k}}$ listes équiprobables.`,
        `Les listes sans répétition sont des arrangements : $${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}$.`,
        `$P = \\frac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${n}^{${k}}} = \\frac{${fav}}{${tot}}${this.gcd(fav, tot) > 1 ? ` = ${this.frac(fav, tot)}` : ''}$.`);
    }
    const n = this.randInt(4, 14);
    const val = pw(2, n) - 1 - n;
    return this._TS3_mcq(4, 'Parties d\'au moins deux éléments', 'Utiliser $\\sum \\binom{n}{k} = 2^n$',
      `Un ensemble $E$ possède ${n} éléments. Déterminer le nombre $N$ de parties de $E$ comportant au moins deux éléments.`,
      val, [pw(2, n), pw(2, n) - 1, pw(2, n) - n, C(n, 2), pw(2, n) - 2],
      'Compte toutes les parties, puis retire celles qui ont 0 ou 1 élément.',
      `Il y a $2^{${n}}$ parties, dont $\\binom{${n}}{0} = 1$ à 0 élément et $\\binom{${n}}{1} = ${n}$ à 1 élément.`,
      `$N = 2^{${n}} - 1 - ${n} = ${N(pw(2, n))} - ${n + 1} = ${N(val)}$.`);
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
const R = (a, b) => U.randInt(a, b);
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
DEDICATED['pass-02'] = function (t, id) {
    if (Math.random() < 0.5) return denombSante(t, id);
    const q = DEDICATED['sante-08'](Math.min(4, t + 1), id);
    if (q) { q.tier = t; q.chapterId = id; }
    return q;
  };
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const Cnk = (n, k) => (k < 0 || k > n ? 0 : Math.round(fact(n) / (fact(k) * fact(n - k))));
const Ank = (n, k) => Math.round(fact(n) / fact(n - k));
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const gcdI = (a, b) => (b ? gcdI(b, a % b) : Math.abs(a) || 1);
const FR = (a, b) => {
    const g = gcdI(a, b), n = a / g, d = b / g;
    return d === 1 ? [String(n), String(n)] : [`\\dfrac{${n}}{${d}}`, `${n}/${d}`];
  };
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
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
function denombSante(t, id) {
    const fam = t === 1 ? pick(['perm', 'adn', 'comb']) : t === 2 ? pick(['comb', 'arr', 'adn', 'perm'])
      : pick(['comb', 'arr', 'aumoins', 'aumoins', 'tubes', 'tubes']);
    if (fam === 'perm') {
      const n = R(4, 8), N = fact(n);
      return Q(id, t, 'Ordre de passage', 'Dénombrer des permutations',
        `$${n}$ patients attendent leur consultation. Combien d'ordres de passage différents le médecin peut-il choisir ?`,
        `$${NB(N)}$`, distinct(N, [fact(n - 1), n * n, n * (n + 1) / 2]).map((v) => `$${NB(v)}$`),
        `Un ordre de passage est une permutation des $${n}$ patients.`,
        `Il y a $${n}$ choix pour le premier patient, puis $${n - 1}$ pour le deuxième, et ainsi de suite.`,
        `$${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(' \\times ')} = ${NB(N)}$ ordres de passage.`, String(N));
    }
    if (fam === 'adn') {
      const k = R(3, 7), N = 4 ** k;
      return Q(id, t, 'Séquences d\'ADN', 'Dénombrer des listes (p-uplets)',
        `Une séquence d'ADN est une suite de nucléotides, chacun portant l'une des quatre bases A, C, G ou T. Combien de séquences différentes de $${k}$ nucléotides existe-t-il ?`,
        `$${NB(N)}$`, distinct(N, [4 * k, k ** 4, 4 ** (k - 1), Cnk(k + 3, 3)]).slice(0, 3).map((v) => `$${NB(v)}$`),
        'Chaque position de la séquence se choisit indépendamment des autres, et une même base peut se répéter.',
        `Il y a $4$ choix pour chacune des $${k}$ positions.`,
        `On compte les $${k}$-uplets de l'ensemble $\\{A, C, G, T\\}$ : $4^{${k}} = ${NB(N)}$ séquences${k === 3 ? ' (ce sont les $64$ codons du code génétique)' : ''}.`, String(N));
    }
    if (fam === 'comb') {
      const n = R(8, 15), k = R(2, 4), N = Cnk(n, k);
      return Q(id, t, 'Groupe de patients', 'Dénombrer des combinaisons',
        `Pour un essai clinique, on doit choisir $${k}$ patients parmi $${n}$ volontaires, sans tenir compte de l'ordre du choix. Combien de groupes différents peut-on former ?`,
        `$${NB(N)}$`, distinct(N, [Ank(n, k), n * k, Cnk(n, k - 1), n ** k]).slice(0, 3).map((v) => `$${NB(v)}$`),
        `Un groupe est une partie à $${k}$ éléments d'un ensemble à $${n}$ éléments : l'ordre ne compte pas.`,
        `Calculer $\\dbinom{${n}}{${k}} = \\dfrac{${n}!}{${k}!\\,${n - k}!}$.`,
        `$\\dbinom{${n}}{${k}} = \\dfrac{${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')}}{${Array.from({ length: k }, (_, i) => k - i).join(' \\times ')}} = ${NB(N)}$ groupes.`, String(N));
    }
    if (fam === 'arr') {
      const n = R(6, 12), k = pick([2, 3]), N = Ank(n, k);
      return Q(id, t, 'Tableau de garde', 'Dénombrer des arrangements',
        `Un service hospitalier compte $${n}$ internes. On désigne un interne de garde le samedi, un autre le dimanche${k === 3 ? ' et un troisième le lundi' : ''}, ${k === 3 ? 'les trois' : 'les deux'} internes étant différents. Combien de tableaux de garde sont possibles ?`,
        `$${NB(N)}$`, distinct(N, [Cnk(n, k), n ** k, n * k]).map((v) => `$${NB(v)}$`),
        `L'ordre compte (samedi, dimanche${k === 3 ? ', lundi' : ''}) et un interne ne peut pas être choisi deux fois : c'est un arrangement.`,
        `Il y a $${n}$ choix pour le samedi, puis $${n - 1}$ pour le dimanche${k === 3 ? `, puis $${n - 2}$ pour le lundi` : ''}.`,
        `$A_{${n}}^{${k}} = ${Array.from({ length: k }, (_, i) => n - i).join(' \\times ')} = ${NB(N)}$ tableaux de garde.`, String(N));
    }
    if (fam === 'aumoins') {
      const m = R(2, 5), i = R(4, 8), k = pick([2, 3]);
      const tot = Cnk(m + i, k), sans = Cnk(i, k), N = tot - sans;
      return Q(id, t, 'Au moins un médecin', 'Dénombrer en passant par le complémentaire',
        `Une équipe de $${k}$ soignants est choisie parmi $${m}$ médecins et $${i}$ infirmiers (l'ordre ne compte pas). Combien d'équipes comportent au moins un médecin ?`,
        `$${NB(N)}$`, distinct(N, [tot, sans, m * Cnk(m + i - 1, k - 1)]).map((v) => `$${NB(v)}$`),
        'Compter toutes les équipes, puis retirer celles qui ne comportent aucun médecin.',
        `Il y a $\\dbinom{${m + i}}{${k}}$ équipes en tout et $\\dbinom{${i}}{${k}}$ équipes formées uniquement d'infirmiers.`,
        `$\\dbinom{${m + i}}{${k}} - \\dbinom{${i}}{${k}} = ${tot} - ${sans} = ${N}$ équipes.`, String(N));
    }
    const n = R(8, 15), c = R(2, 4), tot = Cnk(n, 2);
    const aucun = Math.random() < 0.5;
    const fav = aucun ? Cnk(n - c, 2) : c * (n - c);
    const [ansT, ansI] = FR(fav, tot);
    const alt = aucun ? [[(n - c) ** 2, n * n], [c * (n - c), tot], [tot - fav, tot]] : [[c * (n - c), n * n], [c, n], [tot - fav, tot]];
    const dis = alt.filter(([a, b]) => Math.abs(a / b - fav / tot) > 1e-9).map(([a, b]) => `$${FR(a, b)[0]}$`);
    return Q(id, t, 'Tubes contaminés', 'Calculer une probabilité par dénombrement',
      `Un lot de $${n}$ tubes de prélèvement contient $${c}$ tubes contaminés. On prélève simultanément et au hasard $2$ tubes. Quelle est la probabilité ${aucun ? 'qu\'aucun des deux tubes ne soit contaminé' : 'qu\'un seul des deux tubes soit contaminé'} ? Donner le résultat sous forme de fraction irréductible.`,
      `$${ansT}$`, dis,
      `Les $\\dbinom{${n}}{2}$ tirages possibles sont équiprobables : compter les tirages favorables.`,
      aucun ? `Les tirages favorables sont les paires choisies parmi les $${n - c}$ tubes sains.` : `Un tirage favorable associe un des $${c}$ tubes contaminés à un des $${n - c}$ tubes sains.`,
      `$\\dbinom{${n}}{2} = ${tot}$ tirages possibles et ${aucun ? `$\\dbinom{${n - c}}{2} = ${fav}$` : `$${c} \\times ${n - c} = ${fav}$`} tirages favorables, donc $p = \\dfrac{${fav}}{${tot}} = ${ansT}$.`, ansI,
      'Saisir la fraction irréductible, par exemple 7/15.');
  }
const THEMES = {};
const LYC_EXCLUDE = {
'pass-02': /cartes|la main|restaurant|élèves|jetons|alphabet|anagramme|chaises|livres|identifiant|cadenas|QCM|dé équilibré|[Uu]rne|course|jury|association|filles|polygone|pièce|boules|entiers naturels|menu/
};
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
'sante-08': ['1S1', '2S2'],
'pass-02': ['TS3', '1S1']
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
(window.MathsChapitres = window.MathsChapitres || {})["pass-02"] = "ea282b";
