// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5G3(tier = 1, mastery = 0) {
    return this._h5_run('5G3', tier, mastery);
  },
_h5_secant(theta, marks, tilt = 0) {
    const r = Math.PI / 180, A = [150, 60], dy = 100, B = [A[0] - dy / Math.tan(theta * r), A[1] + dy];
    const tl = Math.tan(tilt * r);
    let s = this._h5_ln(20, A[1], 320, A[1], { w: 2 }) + this._h5_ln(20, B[1] - (20 - B[0]) * tl, 320, B[1] - (320 - B[0]) * tl, { w: 2 });
    s += this._h5_tx(326, A[1] + 4, '(d)', { anchor: 'start', size: 11 }) + this._h5_tx(326, B[1] - (320 - B[0]) * tl + 4, "(d')", { anchor: 'start', size: 11 });
    const ext = 45;
    s += this._h5_ln(A[0] + ext * Math.cos(theta * r), A[1] - ext * Math.sin(theta * r), B[0] - ext * Math.cos(theta * r), B[1] + ext * Math.sin(theta * r), { w: 1.8, stroke: '#7c3aed' });
    s += this._h5_tx(A[0] - 12, A[1] - 6, 'A', { size: 12 }) + this._h5_tx(B[0] + 14, B[1] + 16, 'B', { size: 12 });
    for (const m of marks) {
      const P = m.at === 'A' ? A : B, base = m.at === 'A' ? 0 : tilt;
      const dirs = [base, theta, 180 + base, 180 + theta, 360 + base];
      const a0 = dirs[m.q - 1], a1 = dirs[m.q], mid = (a0 + a1) / 2, rr = 16;
      const p0 = [P[0] + rr * Math.cos(a0 * r), P[1] - rr * Math.sin(a0 * r)], p1 = [P[0] + rr * Math.cos(a1 * r), P[1] - rr * Math.sin(a1 * r)];
      s += `<path d="M ${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A ${rr} ${rr} 0 0 0 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" fill="none" stroke="#dc2626" stroke-width="1.6"/>`;
      s += this._h5_tx(P[0] + 30 * Math.cos(mid * r), P[1] - 30 * Math.sin(mid * r) + 4, m.lab, { fill: '#dc2626', size: 12 });
    }
    return this._h5_svg(350, 210, s);
  },
_h5_arc(cx, cy, a0, a1, lab, o = {}) {
    const r = Math.PI / 180, rr = o.r || 18, col = o.col || '#dc2626', mid = (a0 + a1) / 2, lr = o.lr || rr + 14;
    const p0 = [cx + rr * Math.cos(a0 * r), cy - rr * Math.sin(a0 * r)], p1 = [cx + rr * Math.cos(a1 * r), cy - rr * Math.sin(a1 * r)];
    return `<path d="M ${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A ${rr} ${rr} 0 0 0 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.6"/>` +
      (lab ? this._h5_tx(cx + lr * Math.cos(mid * r), cy - lr * Math.sin(mid * r) + 4, lab, { fill: col, size: 12 }) : '');
  },
_h5_old5G3(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['triangle_any', 'triangle_right', 'triangle_equi', 'triangle_right_iso']);
      if (subType === 'triangle_any') {
        const a = this.randInt(35, 75);
        const b = this.randInt(35, 75);
        const c = 180 - (a + b);
        return {
          chapterId: '5G3',
          tier: 1,
          title: "Somme des angles d'un triangle",
          statement: `Dans un triangle $ABC$, la mesure de l'angle $\\widehat{A} = ${a}^\\circ$ et celle de $\\widehat{B} = ${b}^\\circ$.\n**Quelle est la mesure de l'angle $\\widehat{C}$ en degrés ?**`,
          type: "exact",
          answer: String(c),
          hint1: "La somme des trois angles dans n'importe quel triangle est toujours égale à $180^\\circ$.",
          solution: `$$\\widehat{C} = 180^\\circ - (${a}^\\circ + ${b}^\\circ) = 180^\\circ - ${a + b}^\\circ = ${c}^\\circ$$`
        };
      } else if (subType === 'triangle_right') {
        const a = this.randInt(20, 70);
        const b = 90 - a;
        return {
          chapterId: '5G3',
          tier: 1,
          title: "Angles d'un triangle rectangle",
          statement: `Soit un triangle $MNP$ rectangle en $M$. L'angle aigu $\\widehat{N}$ mesure $${a}^\\circ$.\n**Quelle est la mesure de l'autre angle aigu $\\widehat{P}$ en degrés ?**`,
          type: "exact",
          answer: String(b),
          hint1: "Dans un triangle rectangle, les deux angles aigus sont complémentaires (leur somme vaut $90^\\circ$).",
          solution: `$$\\widehat{P} = 90^\\circ - \\widehat{N} = 90^\\circ - ${a}^\\circ = ${b}^\\circ$$`
        };
      } else if (subType === 'triangle_equi') {
        return {
          chapterId: '5G3',
          tier: 1,
          title: "Angles d'un triangle équilatéral",
          statement: `Dans un triangle équilatéral $ABC$, **quelle est la mesure en degrés de chacun de ses trois angles ?**`,
          type: "exact",
          answer: "60",
          placeholder: "Ex: 60",
          hint1: "Un triangle équilatéral possède 3 angles égaux dont la somme vaut $180^\\circ$. Calcule $180 \\div 3$.",
          solution: `Les trois angles d'un triangle équilatéral sont égaux :\n$$\\frac{180^\\circ}{3} = 60^\\circ$$`
        };
      } else {
        return {
          chapterId: '5G3',
          tier: 1,
          title: "Angles d'un triangle rectangle isocèle",
          statement: `Dans un triangle $RST$ rectangle et isocèle en $R$, **quelle est la mesure en degrés des deux angles aigus à la base ?**`,
          type: "exact",
          answer: "45",
          placeholder: "Ex: 45",
          hint1: "L'angle droit mesure $90^\\circ$. Les deux autres angles sont égaux et leur somme vaut $90^\\circ$ ($90 \\div 2$).",
          solution: `$$\\frac{180^\\circ - 90^\\circ}{2} = \\frac{90^\\circ}{2} = 45^\\circ$$`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['sommet_donne', 'base_donnee', 'adjacent_angle']);
      if (subType === 'sommet_donne') {
        const sommet = this.randChoice([30, 40, 50, 70, 80, 100, 110]);
        const base = (180 - sommet) / 2;
        return {
          chapterId: '5G3',
          tier: 2,
          title: "Angles d'un triangle isocèle (Sommet principal connu)",
          statement: `Soit un triangle $EFG$ isocèle en $E$. L'angle au sommet principal mesure $\\widehat{E} = ${sommet}^\\circ$.\n**Quelle est la mesure de l'angle à la base $\\widehat{EFG}$ en degrés ?**`,
          type: "exact",
          answer: String(base),
          hint1: `Dans un triangle isocèle, les deux angles à la base sont égaux : $\\frac{180^\\circ - ${sommet}^\\circ}{2}$.`,
          solution: `$$\\widehat{EFG} = \\frac{180^\\circ - ${sommet}^\\circ}{2} = \\frac{${180 - sommet}^\\circ}{2} = ${base}^\\circ$$`
        };
      } else if (subType === 'base_donnee') {
        const base = this.randInt(35, 75);
        const sommet = 180 - 2 * base;
        return {
          chapterId: '5G3',
          tier: 2,
          title: "Angles d'un triangle isocèle (Angle à la base connu)",
          statement: `Soit un triangle $EFG$ isocèle en $E$. L'un des angles à la base mesure $\\widehat{EFG} = ${base}^\\circ$.\n**Quelle est la mesure de l'angle au sommet principal $\\widehat{E}$ en degrés ?**`,
          type: "exact",
          answer: String(sommet),
          hint1: `Les deux angles à la base sont égaux à $${base}^\\circ$. Soustrais deux fois cet angle à $180^\\circ$ : $180 - 2 \\times ${base}$.`,
          solution: `$$\\widehat{E} = 180^\\circ - 2 \\times ${base}^\\circ = 180^\\circ - ${2 * base}^\\circ = ${sommet}^\\circ$$`
        };
      } else {
        const alpha = this.randInt(40, 80);
        const adj = 180 - alpha;
        return {
          chapterId: '5G3',
          tier: 2,
          title: "Angles adjacents supplémentaires",
          statement: `Sur une droite, deux angles adjacents forment un angle plat ($180^\\circ$). L'un des angles mesure $${alpha}^\\circ$.\n**Quelle est la mesure de l'autre angle en degrés ?**`,
          type: "exact",
          answer: String(adj),
          hint1: "Deux angles supplémentaires ont une somme égale à $180^\\circ$.",
          solution: `$$\\text{Mesure} = 180^\\circ - ${alpha}^\\circ = ${adj}^\\circ$$`
        };
      }
    } else if (t === 3) {
      const a = this.randInt(4, 9);
      const b = this.randInt(4, 9);
      const canBuild = Math.random() > 0.5;
      const c = canBuild ? this.randInt(Math.abs(a - b) + 1, a + b - 1) : a + b + this.randInt(1, 3);
      const maxSide = Math.max(a, b, c);
      const sumOthers = a + b + c - maxSide;
      const actualCanBuild = maxSide < sumOthers;
      const correctOpt = actualCanBuild ? "Oui, le triangle est constructible" : "Non, le triangle n'est pas constructible";
        const opts = ["Oui, le triangle est constructible", "Non, le triangle n'est pas constructible"];
        return {
          chapterId: '5G3',
          tier: 3,
          title: "Inégalité triangulaire (Constructibilité)",
          statement: `On souhaite construire un triangle de côtés $AB = ${a}\\text{ cm}$, $BC = ${b}\\text{ cm}$ et $AC = ${c}\\text{ cm}$.\n**Ce triangle est-il constructible ?**`,
          type: "mcq",
          options: opts,
          answer: correctOpt,
          correctIndex: opts.indexOf(correctOpt),
          hint1: `Vérifie l'inégalité triangulaire : le plus grand côté ($${maxSide}\\text{ cm}$) doit être strictement inférieur à la somme des deux autres ($${sumOthers}\\text{ cm}$).`,
          solution: `Le plus long côté mesure $${maxSide}\\text{ cm}$.\nLa somme des deux autres côtés est $${sumOthers}\\text{ cm}$.\nComme $${maxSide} ${actualCanBuild ? '<' : '\\ge'} ${sumOthers}$, le triangle **${actualCanBuild ? 'est' : "n'est pas"} constructible**.`
        };
    } else {
      let beta, gamma, delta, angleACB, angleDCE, angleFinal;
      do {
        beta = this.randInt(4, 14) * 5;
        gamma = this.randInt(6, 18) * 5;
        delta = this.randInt(5, 20) * 5;
        angleACB = 90 - beta;
        angleDCE = 180 - angleACB - gamma;
        angleFinal = 180 - angleDCE - delta;
      } while (angleDCE < 20 || angleFinal < 15);
      return {
        chapterId: '5G3',
        tier: 4,
        title: "Défi : Déduction d'angle sur figure combinée en plusieurs étapes",
        statement: `Les points $B$, $C$ et $E$ sont alignés dans cet ordre. Les points $A$ et $D$ sont situés du même côté de la droite $(BE)$, et l'angle $\\widehat{ACD}$ est compris entre $\\widehat{BCA}$ et $\\widehat{DCE}$.\n- Le triangle $ABC$ est rectangle en $A$ et $\\widehat{ABC} = ${beta}^\\circ$.\n- $\\widehat{ACD} = ${gamma}^\\circ$.\n- Dans le triangle $CDE$, $\\widehat{CDE} = ${delta}^\\circ$.\n\n**Calculer la mesure de l'angle $\\widehat{CED}$ en degrés.**`,
        type: "exact",
        answer: String(angleFinal),
        hint1: `1. Dans le triangle $ABC$ rectangle en $A$, calcule $\\widehat{BCA}$.\n2. Les angles $\\widehat{BCA}$, $\\widehat{ACD}$ et $\\widehat{DCE}$ forment un angle plat ($180^\\circ$) : déduis $\\widehat{DCE}$.`,
        hint2: `3. Dans le triangle $CDE$, la somme des 3 angles vaut $180^\\circ$.`,
        solution: `1. Dans le triangle $ABC$ rectangle en $A$ :\n$$\\widehat{BCA} = 90^\\circ - ${beta}^\\circ = ${angleACB}^\\circ$$\n2. $B$, $C$, $E$ sont alignés, donc $\\widehat{BCA} + \\widehat{ACD} + \\widehat{DCE} = 180^\\circ$ :\n$$\\widehat{DCE} = 180^\\circ - ${angleACB}^\\circ - ${gamma}^\\circ = ${angleDCE}^\\circ$$\n3. Dans le triangle $CDE$ :\n$$\\widehat{CED} = 180^\\circ - (${angleDCE}^\\circ + ${delta}^\\circ) = ${angleFinal}^\\circ$$`
      };
    }
  },
_h5_cfg5G3() {
    const TRI = "**Somme des angles d'un triangle** : dans tout triangle, la somme des mesures des trois angles est égale à $180°$.";
    return {
      old: [3, 2, 0, 1],
      ban: /Inégalité triangulaire/,
      force1: /équilatéral|isocèle|Somme des angles|triangle rectangle$/,
      h1: [
        [/équilatéral/, "Les trois angles d'un triangle équilatéral ont la même mesure : partage la somme des angles en trois."],
        [/rectangle isocèle/, "Retire l'angle droit de la somme des angles, puis partage le reste entre les deux angles égaux."],
        [/Somme des angles/, "Additionne les deux angles connus, puis retire ce total de la somme des angles du triangle."],
        [/Angles d'un triangle rectangle/, "Les deux angles aigus d'un triangle rectangle se partagent ce qui reste une fois l'angle droit retiré."],
        [/Sommet principal connu/, "Retire l'angle au sommet principal de la somme des angles, puis partage le reste entre les deux angles à la base."],
        [/supplémentaires/, "Les deux angles forment ensemble un angle plat : retire l'angle connu de l'angle plat."],
        [/Angle à la base connu/, "Les deux angles à la base ont la même mesure : retire-les tous les deux de la somme des angles."],
        [/Déduction d'angle/, "Procède par étapes : d'abord le triangle rectangle, puis l'angle plat, enfin le second triangle."]
      ],
      h2: [
        [/équilatéral/, TRI + " Un triangle équilatéral a ses trois angles de même mesure."],
        [/isocèle/, TRI + " Dans un triangle isocèle, les deux angles à la base ont la même mesure."],
        [/rectangle/, "Dans un triangle rectangle, les deux angles aigus sont **complémentaires** (leur somme vaut $90°$)."],
        [/supplémentaires/, "Deux angles **supplémentaires** ont une somme de $180°$ ; deux angles adjacents dont les côtés extérieurs sont dans le prolongement l'un de l'autre forment un angle plat."]
      ],
      h2def: [TRI, TRI, TRI, TRI],
      f: {
        1: ['vocab_paire', 'oppose_sommet'],
        2: ['parallel_angle', 'supplementaire', 'vocab_paire'],
        3: ['prouver_parallel', 'angle_2etapes', 'mesure_pour_parallel', 'parallel_angle'],
        4: ['zigzag', 'isocele_parallel', 'prouver_parallel']
      }
    };
  },
_h5_gen5G3(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex);
    const PAR = "**Angles et parallèles** : si deux droites parallèles sont coupées par une sécante, alors les angles **alternes-internes** sont de même mesure et les angles **correspondants** sont de même mesure.";
    const REC = "**Réciproque** : si deux droites coupées par une sécante forment deux angles alternes-internes (ou correspondants) de même mesure, alors ces deux droites sont **parallèles**.";
    const VOC = "**Vocabulaire** : deux angles **alternes-internes** sont situés entre les deux droites, de part et d'autre de la sécante ; deux angles **correspondants** sont du même côté de la sécante, l'un entre les droites et l'autre à l'extérieur, « à la même place » ; deux angles **opposés par le sommet** ont le même sommet et des côtés dans le prolongement l'un de l'autre ; deux angles **adjacents supplémentaires** ont le même sommet, un côté commun, et forment ensemble un angle plat.";
    const theta = this.randChoice([R(50, 75), R(105, 130)]);
    const meas = q => (q % 2 ? theta : 180 - theta);
    const pairs = {
      alt: () => this.randChoice([[['A', 3], ['B', 1]], [['A', 4], ['B', 2]]]),
      corr: () => { const k = R(1, 4); return [['A', k], ['B', k]]; },
      opp: () => { const P = this.randChoice(['A', 'B']); return this.randChoice([[[P, 1], [P, 3]], [[P, 2], [P, 4]]]); },
      adj: () => { const P = this.randChoice(['A', 'B']), k = R(1, 4); return [[P, k], [P, k % 4 + 1]]; }
    };
    const NAMES = { alt: 'alternes-internes', corr: 'correspondants', opp: 'opposés par le sommet', adj: 'adjacents supplémentaires' };
    const fig = (pr, l1, l2, tilt = 0) => this._h5_secant(theta, [{ at: pr[0][0], q: pr[0][1], lab: l1 }, { at: pr[1][0], q: pr[1][1], lab: l2 }], tilt);
    if (fam === 'vocab_paire') {
      const ty = this.randChoice(['alt', 'corr', 'opp', 'adj']), pr = pairs[ty]();
      return this._h5_mcq({
        title: 'Reconnaître une paire d\'angles',
        statement: `Les droites $(d)$ et $(d')$ sont coupées par une sécante. **Comment appelle-t-on les deux angles marqués $x$ et $y$ ?**\n${fig(pr, 'x', 'y')}`,
        hint1: 'Regarde si les deux angles ont le même sommet ; sinon, regarde s\'ils sont entre les deux droites et de quel côté de la sécante ils se trouvent.',
        hint2: VOC,
        solution: ty === 'opp' || ty === 'adj' ? `Les deux angles ont le même sommet $${pr[0][0]}$${ty === 'opp' ? ' et leurs côtés sont dans le prolongement l\'un de l\'autre' : ', un côté commun, et ils forment ensemble un angle plat'}.\n**Conclusion** : ce sont des angles **${NAMES[ty]}**.` : `Les deux angles ont des sommets différents ($A$ et $B$). ${ty === 'alt' ? 'Ils sont tous les deux entre les droites $(d)$ et $(d\')$, et de part et d\'autre de la sécante.' : 'Ils sont du même côté de la sécante et occupent la même position par rapport à chaque droite.'}\n**Conclusion** : ce sont des angles **${NAMES[ty]}**.`,
        _v: { k: '5G3.voc', pr }
      }, NAMES[ty], Object.keys(NAMES).filter(k => k !== ty).map(k => NAMES[k]));
    }
    if (fam === 'oppose_sommet') {
      const pr = pairs.opp(), m = meas(pr[0][1]);
      return this._h5_q({
        title: 'Angles opposés par le sommet',
        statement: `Sur la figure, **quelle est la mesure de l'angle marqué $x$ (en degrés) ?**\n${fig(pr, `${m}°`, 'x')}`,
        answer: String(m),
        hint1: 'Les deux angles marqués ont le même sommet et leurs côtés sont dans le prolongement l\'un de l\'autre : comment s\'appellent-ils ?',
        hint2: "**Angles opposés par le sommet** : deux angles opposés par le sommet ont la même mesure.",
        solution: `Les deux angles marqués sont **opposés par le sommet** (même sommet, côtés dans le prolongement l'un de l'autre).\nOr deux angles opposés par le sommet ont la même mesure.\n**Conclusion** : $x = ${m}°$.`,
        _v: { k: '5G3.eq', m, rel: 'eq' }
      });
    }
    if (fam === 'parallel_angle') {
      const ty = this.randChoice(['alt', 'corr']), pr = pairs[ty](), m = meas(pr[0][1]);
      return this._h5_q({
        title: 'Angles et droites parallèles',
        statement: `Sur la figure, les droites $(d)$ et $(d')$ sont **parallèles**.\n**Quelle est la mesure de l'angle marqué $x$ (en degrés) ?**\n${fig(pr, `${m}°`, 'x')}`,
        answer: String(m),
        hint1: 'Identifie d\'abord la position des deux angles marqués par rapport aux deux droites et à la sécante.',
        hint2: PAR,
        solution: `**Étape 1** : les deux angles marqués sont **${NAMES[ty]}**.\n**Étape 2** : les droites $(d)$ et $(d')$ sont parallèles, donc ces angles ont la même mesure.\n**Conclusion** : $x = ${m}°$.`,
        _v: { k: '5G3.eq', m, rel: 'eq' }
      });
    }
    if (fam === 'supplementaire') {
      const k = R(1, 4), k2 = k % 4 + 1, pr = [['A', k], ['B', k2]], m = meas(k);
      return this._h5_q({
        title: 'Parallèles et angle supplémentaire',
        statement: `Sur la figure, les droites $(d)$ et $(d')$ sont **parallèles**.\n**Quelle est la mesure de l'angle marqué $x$ (en degrés) ?**\n${fig(pr, `${m}°`, 'x')}`,
        answer: String(180 - m),
        hint1: `Cherche, au point $B$, l'angle qui correspond à l'angle connu en $A$ ; l'angle $x$ lui est adjacent.`,
        hint2: PAR + ' Deux angles adjacents qui forment un angle plat sont supplémentaires (somme $180°$).',
        solution: `**Étape 1** : en $B$, l'angle correspondant à l'angle de $${m}°$ mesure aussi $${m}°$ (droites parallèles).\n**Étape 2** : cet angle et l'angle $x$ forment un angle plat : $x = 180° - ${m}° = ${180 - m}°$.\n**Conclusion** : $x = ${180 - m}°$.`,
        _v: { k: '5G3.eq', m, rel: 'sup' }
      });
    }
    if (fam === 'mesure_pour_parallel') {
      const sup = Math.random() < 0.4, pr = sup ? [['A', 4], ['B', 1]] : pairs[this.randChoice(['alt', 'corr'])](), m = meas(pr[0][1]);
      return this._h5_q({
        title: 'Quelle mesure pour que les droites soient parallèles ?',
        statement: `Sur la figure (qui n'est pas en vraie grandeur), **quelle doit être la mesure de l'angle $x$ (en degrés) pour que les droites $(d)$ et $(d')$ soient parallèles ?**\n${fig(pr, `${m}°`, 'x')}`,
        answer: String(sup ? 180 - m : m),
        hint1: sup ? 'Les deux angles marqués ne forment pas une paire « classique » : passe par l\'angle adjacent à l\'angle connu.' : 'Identifie la paire d\'angles formée par les deux angles marqués.',
        hint2: REC,
        solution: sup ? `**Étape 1** : l'angle adjacent à l'angle de $${m}°$ en $A$, situé entre les droites, mesure $180° - ${m}° = ${180 - m}°$.\n**Étape 2** : cet angle et $x$ sont alternes-internes ; ils doivent être égaux pour que les droites soient parallèles.\n**Conclusion** : $x = ${180 - m}°$.` : `Les deux angles sont des angles particuliers (alternes-internes ou correspondants). D'après la réciproque, les droites sont parallèles s'ils ont la même mesure.\n**Conclusion** : $x = ${m}°$.`,
        _v: { k: '5G3.eq', m, rel: sup ? 'sup' : 'eq' }
      });
    }
    if (fam === 'prouver_parallel') {
      const ty = this.randChoice(['alt', 'corr']), par = Math.random() < 0.5, hard = t === 4;
      let pr = pairs[ty](); const m1 = meas(pr[0][1]); const m2 = par ? m1 : m1 + this.randChoice([-4, -3, -2, 2, 3, 4]);
      let lab1 = `${m1}°`, given = m1, txtPair = NAMES[ty], extra = '';
      if (hard) { const q = pr[0][1], q2 = q % 2 ? q + 1 : q - 1; pr = [[pr[0][0], q2], pr[1]]; lab1 = `${180 - m1}°`; given = 180 - m1; extra = `l'angle adjacent à l'angle de $${given}°$ mesure $180° - ${given}° = ${m1}°$ ; `; }
      const good = par ? `Oui : les angles ${txtPair} sont de même mesure` : `Non : les angles ${txtPair} n'ont pas la même mesure`;
      return this._h5_mcq({
        title: hard ? 'Défi : les droites sont-elles parallèles ?' : 'Démontrer que deux droites sont parallèles',
        statement: `Sur la figure (qui n'est pas en vraie grandeur), on lit les mesures des angles marqués.\n**Les droites $(d)$ et $(d')$ sont-elles parallèles ?**\n${this._h5_secant(theta, [{ at: pr[0][0], q: pr[0][1], lab: lab1 }, { at: pr[1][0], q: pr[1][1], lab: `${m2}°` }], 0)}`,
        hint1: hard ? 'Les deux angles marqués ne forment pas une paire particulière : calcule d\'abord un angle adjacent à l\'un d\'eux.' : 'Repère la nature de la paire d\'angles marqués, puis compare leurs mesures.',
        hint2: REC + " Et si ces angles n'ont pas la même mesure, les droites ne sont pas parallèles (sinon, ils seraient égaux).",
        solution: `${hard ? `**Étape 1** : ${extra}cet angle et l'angle de $${m2}°$ sont ${txtPair}.\n**Étape 2** : ` : `Les deux angles marqués sont ${txtPair}. `}${par ? `Ils ont la même mesure ($${m1}°$), donc d'après la réciproque, **les droites sont parallèles**.` : `$${m1}° \\neq ${m2}°$ : si les droites étaient parallèles, ces angles seraient égaux. **Les droites ne sont donc pas parallèles.**`}`,
        _v: { k: '5G3.par', m1, m2, ty }
      }, good, [par ? `Non : les angles ${txtPair} n'ont pas la même mesure` : `Oui : les angles ${txtPair} sont de même mesure`, 'Oui : la somme des deux angles marqués est égale à 180°', 'On ne peut pas savoir sans mesurer l\'écart entre les deux droites'].filter(o => !(o.startsWith('Oui : la somme') && m1 + m2 === 180)));
    }
    const triFig = (al, ga, labA1, labC, labA2) => {
      const h = 130, r = Math.PI / 180, dB = h / Math.tan(al * r), dC = h / Math.tan(ga * r), xA = 30 + dB + (300 - dB - dC) / 2;
      const A = [xA, 40], B = [xA - dB, 170], C = [xA + dC, 170];
      let s = this._h5_ln(10, 40, 340, 40, { w: 2 }) + this._h5_ln(10, 170, 340, 170, { w: 2 }) + this._h5_tx(345, 44, '(d)', { anchor: 'end', size: 11 }) + this._h5_tx(345, 165, "(d')", { anchor: 'end', size: 11 });
      s += `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')}" fill="rgba(124,58,237,0.08)" stroke="#7c3aed" stroke-width="1.8"/>`;
      s += this._h5_tx(A[0], A[1] - 8, 'A') + this._h5_tx(B[0] - 4, B[1] + 18, 'B') + this._h5_tx(C[0] + 4, C[1] + 18, 'C');
      const dirAB = 180 + al, dirAC = 360 - ga;
      s += this._h5_arc(A[0], A[1], 180, dirAB, labA1, { r: 22 });
      s += this._h5_arc(C[0], C[1], 180 - ga, 180, labC, { r: 20 });
      s += this._h5_arc(A[0], A[1], dirAB, dirAC, labA2, { r: 16, col: '#2563eb', lr: 34 });
      return this._h5_svg(350, 200, s);
    };
    if (fam === 'angle_2etapes') {
      const al = R(40, 75), ga = R(40, 75), x = 180 - al - ga;
      return this._h5_q({
        title: 'Parallèles et somme des angles d\'un triangle',
        statement: `Les droites $(d)$ et $(d')$ sont parallèles ; $A$ est sur $(d)$, $B$ et $C$ sur $(d')$.\nL'angle formé par $(d)$ et $[AB]$ mesure $${al}°$ et $\\widehat{ACB} = ${ga}°$.\n**Quelle est la mesure de l'angle $\\widehat{BAC}$ (en degrés) ?**\n${triFig(al, ga, `${al}°`, `${ga}°`, '?')}`,
        answer: String(x),
        hint1: 'Trouve d\'abord la mesure de l\'angle $\\widehat{ABC}$ grâce aux parallèles, puis utilise le triangle $ABC$.',
        hint2: PAR + ' Dans un triangle, la somme des angles vaut $180°$.',
        solution: `**Étape 1** : l'angle de $${al}°$ et $\\widehat{ABC}$ sont alternes-internes (sécante $(AB)$) ; comme $(d) \\parallel (d')$, $\\widehat{ABC} = ${al}°$.\n**Étape 2** : dans le triangle $ABC$ : $\\widehat{BAC} = 180° - ${al}° - ${ga}° = ${x}°$.\n**Conclusion** : $\\widehat{BAC} = ${x}°$.`,
        _v: { k: '5G3.tri', al, ga }
      });
    }
    if (fam === 'isocele_parallel') {
      const al = R(40, 75);
      return this._h5_q({
        title: 'Défi : triangle isocèle entre deux parallèles',
        statement: `Les droites $(d)$ et $(d')$ sont parallèles ; $A$ est sur $(d)$, $B$ et $C$ sur $(d')$, et le triangle $ABC$ est **isocèle en $A$**.\nL'angle formé par $(d)$ et $[AB]$ mesure $${al}°$.\n**Quelle est la mesure de l'angle $\\widehat{BAC}$ (en degrés) ?**\n${triFig(al, al, `${al}°`, '', '?')}`,
        answer: String(180 - 2 * al),
        hint1: 'Utilise les parallèles pour trouver $\\widehat{ABC}$, puis la propriété du triangle isocèle pour $\\widehat{ACB}$.',
        hint2: PAR + ' Dans un triangle isocèle, les angles à la base ont la même mesure ; la somme des angles d\'un triangle vaut $180°$.',
        solution: `**Étape 1** : angles alternes-internes et $(d) \\parallel (d')$ : $\\widehat{ABC} = ${al}°$.\n**Étape 2** : $ABC$ est isocèle en $A$, donc $\\widehat{ACB} = \\widehat{ABC} = ${al}°$.\n**Étape 3** : $\\widehat{BAC} = 180° - 2 \\times ${al}° = ${180 - 2 * al}°$.\n**Conclusion** : $\\widehat{BAC} = ${180 - 2 * al}°$.`,
        _v: { k: '5G3.iso', al }
      });
    }
    const a = R(25, 60), b = R(25, 60), r = Math.PI / 180, D = 130 / (Math.tan(a * r) + Math.tan(b * r)), xM = 250, ym = 40 + D * Math.tan(a * r);
    const A = [xM - D, 40], Bp = [xM - (170 - ym) / Math.tan(b * r), 170];
    let s = this._h5_ln(10, 40, 340, 40, { w: 2 }) + this._h5_ln(10, 170, 340, 170, { w: 2 }) + this._h5_tx(345, 34, '(d)', { anchor: 'end', size: 11 }) + this._h5_tx(345, 188, "(d')", { anchor: 'end', size: 11 });
    s += this._h5_ln(A[0], A[1], xM, ym, { w: 1.8, stroke: '#7c3aed' }) + this._h5_ln(Bp[0], Bp[1], xM, ym, { w: 1.8, stroke: '#7c3aed' });
    s += this._h5_tx(A[0] - 6, A[1] - 8, 'A') + this._h5_tx(Bp[0] - 6, Bp[1] + 18, 'B') + this._h5_tx(xM + 12, ym + 4, 'M');
    s += this._h5_arc(A[0], A[1], -a, 0, `${a}°`, { r: 26, lr: 44 }) + this._h5_arc(Bp[0], Bp[1], 0, b, `${b}°`, { r: 26, lr: 44 });
    s += this._h5_arc(xM, ym, 180 - a, 180 + b, '?', { r: 16, col: '#2563eb', lr: 30 });
    return this._h5_q({
      title: 'Défi : angle entre deux parallèles',
      statement: `Les droites $(d)$ et $(d')$ sont parallèles. Le point $M$ est situé entre elles, $A$ est sur $(d)$ et $B$ sur $(d')$ (voir figure).\n**Quelle est la mesure de l'angle $\\widehat{AMB}$ (en degrés) ?**\n${this._h5_svg(350, 200, s)}`,
      answer: String(a + b),
      hint1: 'Trace (au brouillon) la droite passant par $M$ et parallèle à $(d)$ : elle partage l\'angle $\\widehat{AMB}$ en deux angles.',
      hint2: PAR + " Une droite parallèle à l'une de deux droites parallèles est parallèle à l'autre.",
      solution: `**Étape 1** : on trace la droite $(\\Delta)$ passant par $M$, parallèle à $(d)$ (donc aussi à $(d')$).\n**Étape 2** : avec la sécante $(AM)$, l'angle entre $(\\Delta)$ et $[MA]$ est alterne-interne avec l'angle de $${a}°$ : il mesure $${a}°$.\n**Étape 3** : de même avec la sécante $(BM)$ : l'angle entre $(\\Delta)$ et $[MB]$ mesure $${b}°$.\n**Conclusion** : $\\widehat{AMB} = ${a}° + ${b}° = ${a + b}°$.`,
      _v: { k: '5G3.zig', a, b }
    });
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5G3() {
      const a = rnd(35, 80), autre = pick(['alternes-internes', 'correspondants']);
      return {
        type: 'relations', sujet: 'angles et parallèles', intro: `Deux droites parallèles sont coupées par une sécante. $x$ et un angle de $${a}^\\circ$ sont ${autre} ; $x$ et $y$ sont côte à côte et forment un angle plat. ${nom()} cherche $y$.`, fausse: 2, v: { x: a, y: 180 - a },
        lignes: [{ t: `Les droites sont parallèles et les angles sont ${autre}, donc $x = ${a}^\\circ$.`, c: `x = ${a}` }, { t: '$x$ et $y$ forment un angle plat, donc $x + y = 90^\\circ$.', c: 'x + y = 90' }, `$y = ${90 - a}^\\circ$`],
        pourquoi: 'Un angle plat mesure $180^\\circ$ : $x + y = 180^\\circ$.',
        correction: `$y = 180 - ${a} = ${180 - a}^\\circ$.`,
        demande: 'Combien mesure $y$, en degrés ?', reponse: 180 - a, cible: 'y',
        indice: 'Vérifie séparément chaque propriété citée.', indice2: 'Droit, plat, plein : quelles sont les mesures ?'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5G3"] = "4b2ba2";
