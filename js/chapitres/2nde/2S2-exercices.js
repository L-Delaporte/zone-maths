// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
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
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2S2': { 1: ['_x2S2loi'], 2: ['_x2S2tc'], 3: ['_x2S2arb', '_x2S2tc'], 4: ['_x2S2tp'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
'use strict';
const L = window.MathsLyceeGenerators;
if (!L) return;
const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    const list = (t[tier] = t[tier] || []);
    if (!list.includes(name)) list.push(name);
  };
const RED = 'var(--danger, #dc2626)';
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_g2Ev(e, ch) {
      if (!e.bar) return e.e;
      return ch === '1S1' ? `\\overline{${e.e}}` : `\\bar{${e.e}}`;
    },
_g2EvSvg(e, x, y, col) {
      let s = this._figT(x, y + 5, e.e, { size: 15, weight: 700, fill: col });
      if (e.bar) s += this._figL(x - 5.5, y - 9, x + 5.5, y - 9, col, 1.4);
      return s;
    },
_g2PrSvg(txt, x, y) {
      if (txt === '?') return this._figT(x, y + 5, '?', { size: 15, weight: 700, fill: RED });
      const m = txt.match(/^(\d+)\/(\d+)$/);
      if (!m) return this._figT(x, y + 4.5, txt, { size: 13 });
      const w = Math.max(m[1].length, m[2].length) * 7 + 4;
      return this._figT(x, y - 3, m[1], { size: 12 }) + this._figL(x - w / 2, y + 1, x + w / 2, y + 1, this._FIG_INK, 1) + this._figT(x, y + 13, m[2], { size: 12 });
    },
_g2Tree(lv1, lv2) {
      const W = 340;
      const fr = lv2.some((b) => b.some((e) => /\//.test(e.p))) || lv1.some((e) => /\//.test(e.p));
      const gap = fr ? 40 : 34;
      const sep = fr ? 18 : 6;
      const nLeaves = lv2.reduce((s, b) => s + b.length, 0);
      const H = nLeaves * gap + (lv2.length - 1) * sep + 12;
      const r = (v) => Math.round(v * 10) / 10;
      const x0 = 14;
      const x1 = 160;
      const x2 = 312;
      let k = 0;
      const nodes = lv2.map((b, g) => {
        const ys = b.map(() => 6 + gap / 2 + gap * k++ + g * sep);
        return { y: (ys[0] + ys[ys.length - 1]) / 2, ys };
      });
      const y0 = (nodes[0].y + nodes[nodes.length - 1].y) / 2;
      const ink = this._FIG_INK;
      let s = `<circle cx="${x0}" cy="${r(y0)}" r="3" fill="${ink}"/>`;
      const weight = (xa, ya, xb, yb, txt) => {
        const len = Math.hypot(xb - xa, yb - ya);
        let nx = (yb - ya) / len;
        let ny = -(xb - xa) / len;
        if (yb > ya) { nx = -nx; ny = -ny; }
        const off = /\//.test(txt) ? 17 : 11;
        const mx = (xa + xb) / 2;
        const my = (ya + yb) / 2;
        return this._g2PrSvg(txt, r(mx + nx * off), r(my + ny * off));
      };
      lv1.forEach((e, i) => {
        const n = nodes[i];
        s += this._figL(x0 + 3, r(y0), x1 - 13, r(n.y), ink, 1.4);
        s += weight(x0 + 3, y0, x1 - 13, n.y, e.p);
        s += this._g2EvSvg(e, x1, r(n.y), ink);
        lv2[i].forEach((f, j) => {
          const y = n.ys[j];
          s += this._figL(x1 + 12, r(n.y), x2 - 13, r(y), ink, 1.4);
          s += weight(x1 + 12, n.y, x2 - 13, y, f.p);
          s += this._g2EvSvg(f, x2, r(y), ink);
        });
      });
      const nm = (e) => (e.bar ? `non ${e.e}` : e.e);
      const label = `Arbre pondéré. Branches issues de la racine : ${lv1.map((e) => `${nm(e)} (${e.p})`).join(', ')}. ${lv1.map((e, i) => `Branches issues de ${nm(e)} : ${lv2[i].map((f) => `${nm(f)} (${f.p})`).join(', ')}`).join('. ')}.`;
      return this._figWrap(W, H, s, label, 340);
    },
_g2Pair(step = 5) {
      const a = this.randInt(1, 100 / step - 1) * step;
      return [a, 100 - a];
    },
_g2TreeData(three, names = ['A', 'B']) {
      let first;
      if (three) {
        let c;
        do { c = [this.randInt(2, 6) * 10, this.randInt(1, 5) * 10]; c.push(100 - c[0] - c[1]); } while (c[2] < 10);
        first = c.map((v, i) => ({ e: ['A', 'B', 'C'][i], bar: false, c: v }));
      } else {
        const [a, na] = this._g2Pair(this.randChoice([5, 10]));
        first = [{ e: names[0], bar: false, c: a }, { e: names[0], bar: true, c: na }];
      }
      const S = three ? 'E' : names[1];
      const second = first.map(() => { const [b, nb] = this._g2Pair(this.randChoice([5, 10])); return [{ e: S, bar: false, c: b }, { e: S, bar: true, c: nb }]; });
      return { lv1: first, lv2: second, S };
    },
_g2TreeFig(T, hide = []) {
      const h = (lv, i, j) => hide.some((t) => t[0] === lv && t[1] === i && (lv === 1 || t[2] === j));
      const txt = (c) => this.decText(c / 100);
      return this._g2Tree(T.lv1.map((e, i) => ({ e: e.e, bar: e.bar, p: h(1, i) ? '?' : txt(e.c) })),
        T.lv2.map((b, i) => b.map((f, j) => ({ e: f.e, bar: f.bar, p: h(2, i, j) ? '?' : txt(f.c) }))));
    },
_g2S2br(tier) {
      const three = Math.random() < 0.3;
      const T = this._g2TreeData(three);
      const lvl = Math.random() < 0.4 ? 1 : 2;
      const i = this.randInt(0, T.lv1.length - 1);
      const j = this.randInt(0, 1);
      const sibs = lvl === 1 ? T.lv1.filter((_, k) => k !== i) : [T.lv2[i][1 - j]];
      const v = lvl === 1 ? T.lv1[i].c : T.lv2[i][j].c;
      const D = (c) => this.dec(c / 100);
      const from = lvl === 1 ? 'du point de départ' : `du nœud $${this._g2Ev(T.lv1[i], '2S2')}$`;
      return this.makeExact('2S2', tier, 'Branche manquante d\'un arbre pondéré',
        'Utiliser la règle des nœuds d\'un arbre pondéré',
        `Une expérience aléatoire à deux épreuves est représentée par l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, [[lvl, i, j]])}Quelle probabilité doit-on inscrire sur la branche marquée d'un point d'interrogation ?`,
        this._xd(v / 100),
        'La somme des probabilités portées par les branches issues d\'un même nœud est égale à $1$.',
        `Repère les autres branches issues ${from} et calcule ce qu'il manque pour atteindre $1$.`,
        `Les branches issues ${from} portent des probabilités de somme $1$, donc la probabilité cherchée vaut $1 - ${sibs.map((s) => D(s.c)).join(' - ')} = ${D(v)}$.`,
        { instruction: this._XDEC });
    },
_g2S2ch(tier) {
      const T = this._g2TreeData(false);
      const i = this.randInt(0, 1);
      const j = this.randInt(0, 1);
      const hide = Math.random() < 0.5 ? [[2, i, j]] : Math.random() < 0.5 ? [[1, i]] : [];
      const a = T.lv1[i];
      const b = T.lv2[i][j];
      const D = (c) => this.dec(c / 100);
      const ev = `${this._g2Ev(a, '2S2')} \\cap ${this._g2Ev(b, '2S2')}`;
      const res = a.c * b.c;
      const miss = hide.length ? (hide[0][0] === 1 ? a : b) : null;
      const pre = miss ? `La branche marquée « ? » se complète d'abord : $1 - ${D(100 - miss.c)} = ${D(miss.c)}$. ` : '';
      return this.makeExact('2S2', tier, 'Probabilité d\'un chemin lue sur un arbre',
        'Multiplier les probabilités le long d\'un chemin',
        `Une expérience aléatoire à deux épreuves est représentée par l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}Calculer $P(${ev})$.`,
        this._xd(res / 10000),
        'La probabilité d\'une issue est le produit des probabilités portées par les branches du chemin qui y mène.',
        `Suis le chemin qui passe par $${this._g2Ev(a, '2S2')}$ puis par $${this._g2Ev(b, '2S2')}$${miss ? ', après avoir complété la branche manquante (somme égale à $1$ en chaque nœud)' : ''}.`,
        `${pre}Le chemin menant à $${ev}$ porte les probabilités $${D(a.c)}$ et $${D(b.c)}$, donc $P(${ev}) = ${D(a.c)} \\times ${D(b.c)} = ${this.dec(res / 10000)}$.`,
        { instruction: this._XDEC });
    },
_g2S2tot(tier) {
      const three = Math.random() < 0.35;
      const T = this._g2TreeData(three);
      const bar = Math.random() < 0.35;
      const j = bar ? 1 : 0;
      const S = { e: T.S, bar };
      const Stex = this._g2Ev(S, '2S2');
      const k = this.randInt(0, T.lv1.length - 1);
      const hide = Math.random() < 0.4 ? [[2, k, j]] : [];
      const D = (c) => this.dec(c / 100);
      const terms = T.lv1.map((e, i) => [e, T.lv2[i][j]]);
      const tot = terms.reduce((s, [e, f]) => s + e.c * f.c, 0);
      const pre = hide.length ? `On complète d'abord la branche marquée « ? », issue de $${this._g2Ev(T.lv1[k], '2S2')}$ : $1 - ${D(T.lv2[k][1 - j].c)} = ${D(T.lv2[k][j].c)}$. ` : '';
      return this.makeExact('2S2', tier, 'Probabilité d\'un événement lue sur un arbre',
        'Additionner les probabilités des chemins qui réalisent un événement',
        `Une expérience aléatoire à deux épreuves est représentée par l'arbre pondéré ci-dessous.\n${this._g2TreeFig(T, hide)}Calculer $P(${Stex})$.`,
        this._xd(tot / 10000),
        `L'événement $${Stex}$ est réalisé par plusieurs chemins : sa probabilité est la somme des probabilités de ces chemins.`,
        `Il y a ${T.lv1.length === 3 ? 'trois' : 'deux'} chemins qui mènent à $${Stex}$ ; calcule la probabilité de chacun (produit le long des branches), puis additionne.`,
        `${pre}Les chemins menant à $${Stex}$ donnent $P(${Stex}) = ${terms.map(([e, f]) => `${D(e.c)} \\times ${D(f.c)}`).join(' + ')} = ${terms.map(([e, f]) => this.dec(e.c * f.c / 10000)).join(' + ')} = ${this.dec(tot / 10000)}$.`,
        { instruction: this._XDEC });
    }
});
reg('2S2', 2, '_g2S2br');
reg('2S2', 3, '_g2S2ch');
reg('2S2', 4, '_g2S2tot');
})();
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
erreur_2S2() {
      const f = rnd(10, 18), fe = rnd(3, 8), ge = rnd(3, 9, [f - fe]), e = fe + ge;
      return {
        type: 'relations', sujet: 'probabilité conditionnelle', intro: `Un club compte $${f}$ filles, dont $${fe}$ font de l'escalade, et des garçons, dont $${ge}$ font de l'escalade. On choisit au hasard une personne **qui fait de l'escalade**. ${nom()} cherche la probabilité $p$ que ce soit une fille.`, fausse: 3, v: { p: fe / e },
        lignes: [{ t: `$${fe} + ${ge} = ${e}$ personnes font de l'escalade.`, c: `${fe}+${ge} = ${e}` }, { t: `Parmi elles, il y a $${fe}$ filles.`, c: `${fe} = ${fe}` }, { t: `Il y a $${f}$ filles, donc $p = ${fr(fe, f)}$.`, c: `p = ${fe}/${f}` }],
        pourquoi: `$${fr(fe, f)}$ est la probabilité qu'une **fille** fasse de l'escalade. Ici, on choisit parmi les $${e}$ personnes qui en font.`,
        correction: `$p = ${fr(fe, e)}$${G.gcd(fe, e) > 1 ? ` $= ${ff(fe, e)}$` : ''}.`,
        demande: `Combien vaut $p$ ?${FRACTION}`, reponse: qa(fe, e), cible: 'p',
        indice: 'Parmi qui choisit-on ? Ce nombre va au dénominateur.', indice2: 'Remplis un tableau croisé et entoure la ligne ou la colonne connue.'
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
schema_2S2(tier) { return tier > 3 ? null : arbreEffectifs('2S2', tier); }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2S2"] = "73cef3";
