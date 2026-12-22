// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateN4(tier = 1, mastery = 0) {
    return this._h3a_run('N4', tier, mastery, {
      1: [[2, 'L'], 'check1', 'model1', 'sq1'],
      2: ['L', 'lin2', 'pn2', 'model2'],
      3: ['L', 'frac3', 'pn3', 'model3'],
      4: ['L', 'sq4', 'dev4', 'geo4']
    });
  },
_h3a_N4_check1(t) {
    const a = this.randInt(2, 7), c = this.randInt(1, 6, [a]), x0 = this.randInt(-6, 9, [0]);
    const b = this.randInt(-10, 10, [0]);
    let d = (a - c) * x0 + b;
    if (d === 0) return this._h3a_N4_check1(t);
    const test = Math.random() < 0.5 ? x0 : x0 + this.randChoice([1, -1, 2]);
    const L = a * test + b, R = c * test + d;
    return {
      title: "Tester si un nombre est solution d'une équation",
      statement: `Le nombre $${test}$ est-il solution de l'équation $${this.formatPoly([a, b])} = ${this.formatPoly([c, d])}$ ?\nRépondre par oui ou non.`,
      answer: L === R ? 'oui' : 'non',
      placeholder: 'oui ou non',
      hint1: `Remplace $x$ par $${test}$ dans chacun des deux membres, séparément, puis compare les deux résultats.`,
      hint2: "Rappel : un nombre est solution d'une équation si, en remplaçant l'inconnue par ce nombre, l'égalité est vraie (les deux membres ont la même valeur).",
      solution: `**Membre de gauche** : $${a} \\times ${this._h3a_p(test)} ${b > 0 ? '+' : '-'} ${Math.abs(b)} = ${L}$.\n**Membre de droite** : $${c === 1 ? '' : `${c} \\times `}${this._h3a_p(test)} ${d >= 0 ? '+' : '-'} ${Math.abs(d)} = ${R}$.\n**Conclusion** : ${L === R ? `les deux membres sont égaux : **oui**, $${test}$ est solution.` : `$${L} \\neq ${R}$ : **non**, $${test}$ n'est pas solution.`}`,
      _v: { k: '3N4.check', a, b, c, d, x: test }
    };
  },
_h3a_N4_model1(t) {
    const a = this.randInt(2, 9), b = this.randInt(1, 20), x0 = this.randInt(2, 15);
    const s = this.randChoice([1, -1]);
    const c = a * x0 + s * b;
    return {
      title: 'Mettre en équation : nombre mystère',
      statement: `Je pense à un nombre. Je le multiplie par ${a}, puis ${s > 0 ? `j'ajoute ${b}` : `je soustrais ${b}`} au résultat. J'obtiens ${c}.\n**Quel est mon nombre ?**`,
      answer: `${x0}`,
      hint1: `Appelle $x$ le nombre cherché et traduis les phrases par une équation, puis résous-la.`,
      hint2: "Rappel : pour résoudre $ax + b = c$, on soustrait $b$ aux deux membres puis on divise les deux membres par $a$ (non nul).",
      solution: `**Mise en équation** : $${this.formatPoly([a, s * b])} = ${c}$.\n**Résolution** : $${a}x = ${c} ${s > 0 ? '-' : '+'} ${b} = ${a * x0}$, donc $x = \\dfrac{${a * x0}}{${a}} = ${x0}$.\n**Vérification** : $${a} \\times ${x0} ${s > 0 ? '+' : '-'} ${b} = ${c}$.\n**Conclusion** : le nombre est ${x0}.`,
      _v: { k: '3N4.lin', a, b: s * b, c: 0, d: c }
    };
  },
_h3a_N4_sq1(t) {
    const kind = this.randChoice(['pos', 'pos', 'zero', 'neg']);
    const k = kind === 'pos' ? this.randChoice([4, 9, 16, 25, 36, 49, 64, 81, 100, 7, 13]) : kind === 'zero' ? 0 : -this.randInt(1, 30);
    const n = kind === 'pos' ? 2 : kind === 'zero' ? 1 : 0;
    const r = Math.sqrt(Math.abs(k));
    return {
      title: "Nombre de solutions de $x^2 = a$",
      statement: `Combien de solutions l'équation $x^2 = ${k}$ admet-elle ?`,
      answer: `${n}`,
      hint1: "Regarde le signe du nombre situé à droite du signe « = » : un carré peut-il être négatif ?",
      hint2: "Rappel : si $a > 0$, $x^2 = a$ a deux solutions $\\sqrt{a}$ et $-\\sqrt{a}$ ; si $a = 0$, une seule ($x = 0$) ; si $a < 0$, aucune, car un carré est toujours positif ou nul.",
      solution: kind === 'pos' ? `$${k} > 0$, donc l'équation a deux solutions : $${Number.isInteger(r) ? r : `\\sqrt{${k}}`}$ et $${Number.isInteger(r) ? -r : `-\\sqrt{${k}}`}$.\n**Conclusion** : 2 solutions.`
        : kind === 'zero' ? `$x^2 = 0$ seulement pour $x = 0$.\n**Conclusion** : 1 solution.`
          : `Un carré est toujours positif ou nul, il ne peut pas être égal à $${k}$.\n**Conclusion** : 0 solution.`,
      _v: { k: '3N4.sq1', k2: k }
    };
  },
_h3a_N4_lin2(t) {
    let a, c;
    do { a = this.randInt(-9, 9, [0]); c = this.randInt(-9, 9, [0]); } while (a === c);
    const x0 = this.randInt(-9, 9), b = this.randInt(-15, 15, [0]);
    const d = (a - c) * x0 + b;
    return {
      title: 'Équation $ax + b = cx + d$ avec des relatifs',
      statement: `Résoudre l'équation : $$${this.formatPoly([a, b])} = ${this.formatPoly([c, d])}$$`,
      answer: `${x0}`,
      hint1: `Regroupe les termes en $x$ dans un membre (en soustrayant $${this.formatCoef(c)}x$ aux deux membres) et les nombres dans l'autre.`,
      hint2: "Rappel : on obtient une équation équivalente en ajoutant ou soustrayant un même terme aux deux membres, ou en divisant les deux membres par un même nombre non nul.",
      solution: `**Étape 1** : $${this.formatPoly([a, 0])} - ${this._h3a_p(c)}x = ${d} - ${this._h3a_p(b)}$, soit $${this.formatPoly([a - c, 0])} = ${d - b}$.${a - c === 1 ? '' : `\n**Étape 2** : $x = \\dfrac{${d - b}}{${a - c}} = ${x0}$.`}\n**Conclusion** : la solution est $${x0}$.`,
      _v: { k: '3N4.lin', a, b, c, d }
    };
  },
_h3a_N4_pn2(t) {
    const p = this.randInt(-9, 9, [0]), q = this.randInt(-9, 9, [0, p]);
    const lo = Math.min(p, q), hi = Math.max(p, q);
    return {
      title: 'Équation produit nul (niveau 1)',
      statement: `Résoudre l'équation $$(${this.formatPoly([1, -p])})(${this.formatPoly([1, -q])}) = 0$$ **Donner les deux solutions sous la forme $(x_1 ; x_2)$ avec $x_1 < x_2$.**`,
      answer: `(${lo};${hi})`,
      placeholder: 'Ex : (-3;5)',
      hint1: 'Un produit est nul quand l\'un de ses facteurs est nul : écris deux petites équations, une pour chaque parenthèse.',
      hint2: "Rappel : $A \\times B = 0 \\iff A = 0$ ou $B = 0$.",
      solution: `$${this.formatPoly([1, -p])} = 0$ ou $${this.formatPoly([1, -q])} = 0$, soit $x = ${p}$ ou $x = ${q}$.\n**Conclusion** : les solutions sont $${lo}$ et $${hi}$.`,
      _v: { k: '3N4.pn', r: [[p, 1], [q, 1]], ask: 'both' }
    };
  },
_h3a_N4_model2(t) {
    if (Math.random() < 0.5) {
      const w = this.randInt(3, 25), a = this.randInt(2, 12);
      const P = 2 * (w + w + a);
      return {
        title: 'Mettre en équation : périmètre d\'un rectangle',
        statement: `La longueur d'un rectangle dépasse sa largeur de ${a} cm. Son périmètre est de ${P} cm.\n**Quelle est la largeur du rectangle (en cm) ?**`,
        answer: `${w}`,
        hint1: 'Appelle $x$ la largeur, exprime la longueur en fonction de $x$, puis écris le périmètre en fonction de $x$.',
        hint2: "Rappel : périmètre d'un rectangle $= 2 \\times (\\text{longueur} + \\text{largeur})$.",
        solution: `Largeur $x$, longueur $x + ${a}$.\n$$2(x + x + ${a}) = ${P} \\iff 4x + ${2 * a} = ${P} \\iff 4x = ${P - 2 * a} \\iff x = ${w}$$\n**Vérification** : $2 \\times (${w} + ${w + a}) = ${P}$.\n**Conclusion** : la largeur mesure ${w} cm.`,
        _v: { k: '3N4.lin', a: 4, b: 2 * a, c: 0, d: P }
      };
    }
    const y = this.randInt(5, 15), a = this.randInt(2, 30);
    const S = 2 * y + a;
    return {
      title: 'Mettre en équation : âges',
      statement: `Un père a ${a} ans de plus que sa fille. La somme de leurs âges est ${S} ans.\n**Quel est l'âge de la fille ?**`,
      answer: `${y}`,
      hint1: "Appelle $x$ l'âge de la fille, exprime celui du père en fonction de $x$, puis traduis la somme par une équation.",
      hint2: "Rappel : pour résoudre $ax + b = c$, on soustrait $b$ aux deux membres puis on divise par $a$.",
      solution: `Fille : $x$ ans ; père : $x + ${a}$ ans.\n$$x + x + ${a} = ${S} \\iff 2x = ${S - a} \\iff x = ${y}$$\n**Conclusion** : la fille a ${y} ans.`,
      _v: { k: '3N4.lin', a: 2, b: a, c: 0, d: S }
    };
  },
_h3a_N4_frac3(t) {
    let a, c, m, n;
    do { m = this.randInt(2, 6); n = this.randInt(2, 6, [m]); a = this.randInt(1, 5); c = this.randInt(1, 5); } while (a * n === c * m);
    const x0 = this.randInt(-8, 10), v = this.randInt(-5, 6);
    const b = m * v - a * x0, d = n * v - c * x0;
    const A = a * n - c * m, B = m * d - n * b;
    return {
      title: 'Équation avec des quotients',
      statement: `Résoudre l'équation : $$\\dfrac{${this.formatPoly([a, b])}}{${m}} = \\dfrac{${this.formatPoly([c, d])}}{${n}}$$`,
      answer: `${x0}`,
      hint1: `Multiplie les deux membres par un multiple commun de ${m} et ${n} (par exemple leur produit) pour supprimer les dénominateurs.`,
      hint2: "Rappel : si $\\dfrac{A}{m} = \\dfrac{B}{n}$ (avec $m, n \\neq 0$), alors $nA = mB$ (égalité des produits en croix).",
      solution: `**Étape 1 — Produits en croix** : $${n}(${this.formatPoly([a, b])}) = ${m}(${this.formatPoly([c, d])})$.\n**Étape 2 — Développer** : $${this.formatPoly([a * n, b * n])} = ${this.formatPoly([c * m, d * m])}$.\n**Étape 3 — Regrouper** : $${this.formatPoly([A, 0])} = ${B}$${A === 1 ? '' : `, donc $x = \\dfrac{${B}}{${A}} = ${x0}$`}.\n**Conclusion** : la solution est $${x0}$.`,
      _v: { k: '3N4.frac', a, b, m, c, d, n }
    };
  },
_h3a_N4_pn3(t) {
    let a, b, c, d;
    do {
      a = this.randInt(2, 7); b = this.randInt(-9, 9, [0]); c = this.randInt(1, 5); d = this.randInt(-9, 9, [0]);
    } while (b * c === a * d);
    const r1 = [-b, a], r2 = [-d, c];
    const [lo, hi] = r1[0] / r1[1] < r2[0] / r2[1] ? [r1, r2] : [r2, r1];
    return {
      title: 'Équation produit nul (coefficients quelconques)',
      statement: `Résoudre l'équation $$(${this.formatPoly([a, b])})(${this.formatPoly([c, d])}) = 0$$ **Donner les deux solutions sous la forme $(x_1 ; x_2)$ avec $x_1 < x_2$** (fractions irréductibles si besoin).`,
      answer: `(${this.fracAnswer(lo[0], lo[1])};${this.fracAnswer(hi[0], hi[1])})`,
      placeholder: 'Ex : (-7/6;2)',
      hint1: 'Applique la propriété du produit nul : écris une équation du premier degré pour chaque facteur, résous-les, puis range les deux solutions dans l\'ordre croissant.',
      hint2: "Rappel : $A \\times B = 0 \\iff A = 0$ ou $B = 0$ ; l'équation $ax + b = 0$ (avec $a \\neq 0$) a pour solution $x = -\\dfrac{b}{a}$.",
      solution: `$${this.formatPoly([a, b])} = 0 \\iff x = ${this._h3a_fr(-b, a)}$ ; $${this.formatPoly([c, d])} = 0 \\iff x = ${this._h3a_fr(-d, c)}$.\n**Conclusion** : les solutions, rangées dans l'ordre croissant, sont $${this._h3a_fr(lo[0], lo[1])}$ et $${this._h3a_fr(hi[0], hi[1])}$.`,
      _v: { k: '3N4.pn', r: [r1, r2], ask: 'both' }
    };
  },
_h3a_N4_model3(t) {
    const pA = this.randChoice([3, 4, 5, 6, 8]), pB = pA + this.randChoice([2, 3, 4, 5]), n0 = this.randInt(6, 25);
    const ab = (pB - pA) * n0;
    const ctx = this.randChoice([['une piscine', 'entrées', "d'entrées"], ['un cinéma', 'séances', 'de séances'], ['une salle d\'escalade', 'séances', 'de séances']]);
    return {
      title: 'Problème : comparer deux tarifs',
      statement: `Pour ${ctx[0]}, deux tarifs sont proposés :\n- **Tarif A** : abonnement annuel de ${ab} €, puis ${pA} € par ${ctx[1].slice(0, -1)} ;\n- **Tarif B** : ${pB} € par ${ctx[1].slice(0, -1)}, sans abonnement.\n**Pour combien ${ctx[2]} les deux tarifs coûtent-ils exactement le même prix ?**`,
      answer: `${n0}`,
      hint1: `Appelle $x$ le nombre ${ctx[2]}, exprime le prix payé avec chaque tarif en fonction de $x$, puis écris que les deux prix sont égaux.`,
      hint2: "Rappel : pour résoudre $ax + b = cx$, on regroupe les termes en $x$ dans un même membre : $(a - c)x = -b$.",
      solution: `Tarif A : $${pA}x + ${ab}$ ; tarif B : $${pB}x$.\n$$${pA}x + ${ab} = ${pB}x \\iff ${ab} = ${pB - pA}x \\iff x = \\dfrac{${ab}}{${pB - pA}} = ${n0}$$\n**Conclusion** : les deux tarifs sont égaux pour ${n0} ${ctx[1]}.`,
      _v: { k: '3N4.lin', a: pA, b: ab, c: pB, d: 0 }
    };
  },
_h3a_N4_sq4(t) {
    const a = this.randInt(1, 4), b = this.randInt(-9, 9, [0]), c = this.randInt(1, 9);
    const r1 = [c - b, a], r2 = [-c - b, a];
    return {
      title: 'Défi : équation $(ax + b)^2 = k$',
      statement: `Résoudre l'équation $$(${this.formatPoly([a, b])})^2 = ${c * c}$$ **Donner les deux solutions sous la forme $(x_1 ; x_2)$ avec $x_1 < x_2$** (fractions irréductibles si besoin).`,
      answer: `(${this.fracAnswer(r2[0], r2[1])};${this.fracAnswer(r1[0], r1[1])})`,
      placeholder: 'Ex : (-3/2;5/2)',
      hint1: `Pose $X = ${this.formatPoly([a, b])}$ : l'équation devient $X^2 = ${c * c}$. Trouve les deux valeurs possibles de $X$, puis celles de $x$.`,
      hint2: "Rappel : si $k > 0$, $X^2 = k \\iff X = \\sqrt{k}$ ou $X = -\\sqrt{k}$.",
      solution: `$$${this.formatPoly([a, b])} = ${c} \\quad \\text{ou} \\quad ${this.formatPoly([a, b])} = -${c}$$\nDonc $x = ${this._h3a_fr(r1[0], r1[1])}$ ou $x = ${this._h3a_fr(r2[0], r2[1])}$.\n**Conclusion** : les solutions, rangées dans l'ordre croissant, sont $${this._h3a_fr(r2[0], r2[1])}$ et $${this._h3a_fr(r1[0], r1[1])}$.`,
      _v: { k: '3N4.pn', r: [r1, r2], ask: 'both' }
    };
  },
_h3a_N4_dev4(t) {
    let a, b, c;
    do { a = this.randInt(-9, 9, [0]); b = this.randInt(-9, 9, [0]); c = this.randInt(-9, 9, [0]); } while (2 * a - b - c === 0 || (b * c - a * a) === 0);
    const N = b * c - a * a, D = 2 * a - b - c;
    return {
      title: 'Défi : équation qui se ramène au premier degré',
      statement: `Résoudre l'équation $$(${this.formatPoly([1, a])})^2 = (${this.formatPoly([1, b])})(${this.formatPoly([1, c])})$$ (solution sous forme d'entier ou de fraction irréductible)`,
      answer: this.fracAnswer(N, D),
      placeholder: 'Ex : -7/3',
      hint1: 'Développe les deux membres : les termes en $x^2$ se simplifient et il reste une équation du premier degré.',
      hint2: "Rappel : $(x + a)^2 = (x + a)(x + a)$, que l'on développe par double distributivité, comme $(x + b)(x + c) = x^2 + cx + bx + bc$.",
      solution: `**Étape 1** : $${this.formatPoly([1, 2 * a, a * a])} = ${this.formatPoly([1, b + c, b * c])}$.\n**Étape 2** : on soustrait $x^2$ : $${this.formatPoly([2 * a, a * a])} = ${this.formatPoly([b + c, b * c])}$, puis $${this.formatPoly([D, 0])} = ${N}$.${D === 1 ? '' : `\n**Étape 3** : $x = \\dfrac{${N}}{${D}} = ${this._h3a_fr(N, D)}$.`}\n**Conclusion** : $x = ${this._h3a_fr(N, D)}$.`,
      _v: { k: '3N4.dev', a, b, c }
    };
  },
_h3a_N4_geo4(t) {
    const C = this.randChoice([[2, 1], [2, 2], [2, 4], [3, 1], [3, 3], [3, 9], [4, 2], [4, 4], [4, 8], [5, 5], [6, 4], [6, 9], [6, 12]]);
    const [b, x0] = C;
    const a = 2 * b + (b * b) / x0;
    return {
      title: 'Défi : deux figures de même aire',
      statement: `Un rectangle a pour dimensions $x$ cm et $(x + ${a})$ cm. Un carré a pour côté $(x + ${b})$ cm, avec $x > 0$.\n**Pour quelle valeur de $x$ (en cm) le rectangle et le carré ont-ils la même aire ?**`,
      answer: `${x0}`,
      hint1: 'Écris l\'aire de chaque figure en fonction de $x$, pose l\'égalité, développe : les $x^2$ se simplifient.',
      hint2: "Rappel : aire d'un rectangle $= L \\times \\ell$ ; aire d'un carré $= c^2$ ; $(x + b)^2 = (x + b)(x + b)$, à développer par double distributivité.",
      solution: `$$x(x + ${a}) = (x + ${b})^2 \\iff x^2 + ${a}x = x^2 + ${2 * b}x + ${b * b} \\iff ${a - 2 * b === 1 ? '' : a - 2 * b}x = ${b * b}${a - 2 * b === 1 ? '' : ` \\iff x = ${x0}`}$$\n**Vérification** : $${x0} \\times ${x0 + a} = ${x0 * (x0 + a)}$ et $${x0 + b}^2 = ${(x0 + b) * (x0 + b)}$.\n**Conclusion** : $x = ${x0}$ cm.`,
      _v: { k: '3N4.geo', a, b }
    };
  },
_h3a_origN4(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['ax_eq_b', 'x_plus_a', 'x_minus_a', 'minus_x', 'a_minus_x']);
      if (subType === 'ax_eq_b') {
        const a = this.randInt(2, 12);
        const xSol = this.randInt(-12, 15, [0, a, -a]);
        const b = a * xSol;
        return {
          chapterId: 'N4',
          tier: 1,
          title: "Équation linéaire élémentaire $ax = b$",
          statement: `Résoudre l'équation :\n$$${a}x = ${b}$$\nQuelle est la valeur de $x$ ?`,
          type: 'exact',
          answer: String(xSol),
          hint1: `Divise les deux membres par ${a}.`,
          solution: `$$${a}x = ${b} \\implies x = \\frac{${b}}{${a}} = ${xSol}$$`
        };
      } else if (subType === 'x_plus_a') {
        const a = this.randInt(2, 25);
        const b = this.randInt(-15, 30);
        const xSol = b - a;
        return {
          chapterId: 'N4',
          tier: 1,
          title: "Équation élémentaire $x + a = b$",
          statement: `Résoudre l'équation :\n$$x + ${a} = ${b}$$`,
          type: 'exact',
          answer: String(xSol),
          hint1: `Soustrais $${a}$ des deux côtés de l'égalité : $x = ${b} - ${a}$.`,
          solution: `$$x + ${a} = ${b} \\implies x = ${b} - ${a} = ${xSol}$$`
        };
      } else if (subType === 'x_minus_a') {
        const a = this.randInt(2, 25);
        const b = this.randInt(-15, 30);
        const xSol = b + a;
        return {
          chapterId: 'N4',
          tier: 1,
          title: "Équation élémentaire $x - a = b$",
          statement: `Résoudre l'équation :\n$$x - ${a} = ${b}$$`,
          type: 'exact',
          answer: String(xSol),
          hint1: `Ajoute $${a}$ des deux côtés de l'égalité : $x = ${b} + ${a}$.`,
          solution: `$$x - ${a} = ${b} \\implies x = ${b} + ${a} = ${xSol}$$`
        };
      } else if (subType === 'minus_x') {
        const a = this.randInt(-20, 25, [0]);
        const xSol = -a;
        return {
          chapterId: 'N4',
          tier: 1,
          title: "Équation avec opposé $-x = a$",
          statement: `Résoudre l'équation :\n$$-x = ${a}$$`,
          type: 'exact',
          answer: String(xSol),
          hint1: "Multiplie ou divise par $-1$ pour trouver $x$.",
          solution: `$$-x = ${a} \\implies x = -(${a}) = ${xSol}$$`
        };
      } else {
        const a = this.randInt(5, 30);
        const b = this.randInt(-10, a - 1);
        const xSol = a - b;
        return {
          chapterId: 'N4',
          tier: 1,
          title: "Équation élémentaire $a - x = b$",
          statement: `Résoudre l'équation :\n$$${a} - x = ${b}$$`,
          type: 'exact',
          answer: String(xSol),
          hint1: `Isole $-x = ${b} - ${a} = ${b - a}$, donc $x = ${a} - ${b}$.`,
          solution: `$$${a} - x = ${b} \\implies -x = ${b} - ${a} = ${b - a} \\implies x = ${xSol}$$`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['ax_plus_c', 'ax_minus_c', 'c_minus_ax', 'x_square', 'x_div_a']);
      if (subType === 'ax_plus_c') {
        const a = this.randInt(2, 9);
        const xSol = this.randInt(-6, 12, [0]);
        const c = this.randInt(1, 20);
        const b = a * xSol + c;
        return {
          chapterId: 'N4',
          tier: 2,
          title: "Équation du type $ax + c = b$",
          statement: `Résoudre l'équation :\n$$${a}x + ${c} = ${b}$$`,
          type: 'exact',
          answer: String(xSol),
          hint1: `Isole $${a}x$ en soustrayant $${c}$ de chaque côté : $${a}x = ${b} - ${c}$.`,
          solution: `$$${a}x + ${c} = ${b} \\implies ${a}x = ${b - c} \\implies x = \\frac{${b - c}}{${a}} = ${xSol}$$`
        };
      } else if (subType === 'ax_minus_c') {
        const a = this.randInt(2, 9);
        const xSol = this.randInt(-8, 12, [0]);
        const c = this.randInt(2, 20);
        const b = a * xSol - c;
        return {
          chapterId: 'N4',
          tier: 2,
          title: "Équation du type $ax - c = b$",
          statement: `Résoudre l'équation :\n$$${a}x - ${c} = ${b}$$`,
          type: 'exact',
          answer: String(xSol),
          hint1: `Ajoute $${c}$ des deux côtés : $${a}x = ${b} + ${c}$. Puis divise par $${a}$.`,
          solution: `$$${a}x - ${c} = ${b} \\implies ${a}x = ${b + c} \\implies x = \\frac{${b + c}}{${a}} = ${xSol}$$`
        };
      } else if (subType === 'c_minus_ax') {
        const a = this.randInt(2, 8);
        const xSol = this.randInt(-6, 10, [0]);
        const c = this.randInt(10, 40);
        const b = c - a * xSol;
        return {
          chapterId: 'N4',
          tier: 2,
          title: "Équation du type $c - ax = b$",
          statement: `Résoudre l'équation :\n$$${c} - ${a}x = ${b}$$`,
          type: 'exact',
          answer: String(xSol),
          hint1: `Isole $-${a}x = ${b} - ${c} = ${b - c}$, puis divise par $-${a}$.`,
          solution: `$$-${a}x = ${b} - ${c} = ${b - c} \\implies x = \\frac{${b - c}}{-${a}} = ${xSol}$$`
        };
      } else if (subType === 'x_square') {
        const r = this.randInt(2, 20);
        const sq = r * r;
        return {
          chapterId: 'N4',
          tier: 2,
          title: "Solution positive de l'équation $x^2 = a$",
          statement: `On considère l'équation $x^2 = ${sq}$.\n**Quelle est sa solution positive ?**`,
          type: 'exact',
          answer: String(r),
          hint1: `Les solutions de $x^2 = k$ ($k > 0$) sont $\\sqrt{k}$ et $-\\sqrt{k}$.`,
          solution: `$$x^2 = ${sq} \\implies x = \\sqrt{${sq}} = ${r} \\quad \\text{(ou } x = -${r}\\text{)}$$\nLa solution positive est **${r}**.`
        };
      } else {
        const a = this.randInt(2, 8);
        const step = this.randInt(-6, 12, [0]);
        const xSol = step * a;
        const b = this.randInt(1, 15);
        const c = step + b;
        return {
          chapterId: 'N4',
          tier: 2,
          title: "Équation avec quotient $\\frac{x}{a} + b = c$",
          statement: `Résoudre l'équation :\n$$\\frac{x}{${a}} + ${b} = ${c}$$`,
          type: 'exact',
          answer: String(xSol),
          hint1: `Isole $\\frac{x}{${a}} = ${c} - ${b} = ${c - b}$, puis multiplie par $${a}$.`,
          solution: `$$\\frac{x}{${a}} = ${c} - ${b} = ${c - b} \\implies x = ${c - b} \\times ${a} = ${xSol}$$`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['prod_nul_simple', 'prod_nul_coeff', 'two_sides_std', 'two_sides_neg']);
      if (subType === 'prod_nul_simple') {
        const u = this.randInt(1, 15);
        const v = this.randInt(1, 15, [u]);
        return {
          chapterId: 'N4',
          tier: 3,
          title: "Équation produit nul $(x - a)(x + b) = 0$",
          statement: `Quelles sont les solutions de l'équation :\n$$(x - ${u})(x + ${v}) = 0$$`,
          type: 'mcq',
          options: [
            `$x = ${u}$ et $x = -${v}$`,
            `$x = -${u}$ et $x = ${v}$`,
            `$x = ${u}$ et $x = ${v}$`,
            `Seulement $x = ${u}$`
          ],
          correctIndex: 0,
          explanations: [
            `Exact ! Un produit de facteurs est nul si au moins un des facteurs est nul.`,
            `Attention aux signes : pour résoudre $x - ${u} = 0$, on ajoute $${u}$ aux deux membres.`,
            `$x + ${v} = 0 \\implies x = -${v}$.`,
            `Une équation produit nul a deux solutions.`
          ],
          hint1: "Résous séparément $x - a = 0$ et $x + b = 0$.",
          solution: `$$x - ${u} = 0 \\implies x = ${u} \\quad \\text{ou} \\quad x + ${v} = 0 \\implies x = -${v}$$`
        };
      } else if (subType === 'prod_nul_coeff') {
        const a = this.randInt(2, 7);
        const b = this.randInt(1, 15);
        const c = this.randInt(1, 15);
        const [sN, sD] = this.simplifyFraction(b, a);
        const fracStr = this.formatFraction(sN, sD);
        return {
          chapterId: 'N4',
          tier: 3,
          title: "Équation produit nul $(ax - b)(x + c) = 0$",
          statement: `Quelles sont les solutions de l'équation :\n$$(${a}x - ${b})(x + ${c}) = 0$$`,
          type: 'mcq',
          options: [
            `$x = ${fracStr}$ et $x = -${c}$`,
            `$x = -${fracStr}$ et $x = ${c}$`,
            `$x = ${b}$ et $x = -${c}$`,
            `$x = 0$ et $x = -${c}$`
          ],
          correctIndex: 0,
          hint1: `Équation produit nul : $${a}x - ${b} = 0 \\implies x = \\frac{${b}}{${a}}$ ou $x + ${c} = 0 \\implies x = -${c}$.`,
          solution: `$$${a}x - ${b} = 0 \\implies x = ${fracStr} \\quad \\text{ou} \\quad x + ${c} = 0 \\implies x = -${c}$$`
        };
      } else if (subType === 'two_sides_std') {
        const a = this.randInt(4, 12);
        const c = this.randInt(1, a - 1);
        let xSol, d, b;
        do {
          xSol = this.randInt(-8, 12);
          d = this.randInt(1, 20);
          b = d - (a - c) * xSol;
        } while (b === 0);
        return {
          chapterId: 'N4',
          tier: 3,
          title: "Équation avec $x$ des deux côtés",
          statement: `Résoudre l'équation :\n$$${this.formatPoly([a, b])} = ${c}x + ${d}$$`,
          type: 'exact',
          answer: String(xSol),
          _hintLeakOk: xSol === c,
          hint1: `Regroupe les termes en $x$ à gauche (en soustrayant $${c}x$) et les constantes à droite.`,
          solution: `$$${a}x - ${c}x = ${d} ${this.formatSigned(-b)} \\implies ${a - c}x = ${d - b}${a - c === 1 ? '' : ` \\implies x = \\frac{${d - b}}{${a - c}} = ${xSol}`}$$`
        };
      } else {
        const c = this.randInt(5, 14);
        const a = this.randInt(2, c - 1);
        let xSol, d, b;
        do {
          xSol = this.randInt(-8, 10);
          d = this.randInt(1, 20);
          b = (c - a) * xSol + d;
        } while (b === 0);
        return {
          chapterId: 'N4',
          tier: 3,
          title: "Équation avec l'inconnue des deux côtés (terme en $x$ négatif)",
          statement: `Résoudre l'équation :\n$$${this.formatPoly([a, b])} = ${c}x + ${d}$$`,
          type: 'exact',
          answer: String(xSol),
          hint1: `Regroupe les $x$ à gauche : $${a}x - ${c}x = ${a - c}x$, et les nombres à droite : $${d} ${this.formatSigned(-b)}$.`,
          solution: `$$${a}x - ${c}x = ${d} ${this.formatSigned(-b)} \\implies ${a - c}x = ${d - b}${a - c === 1 ? '' : ` \\implies x = \\frac{${d - b}}{${a - c}} = ${xSol}`}$$`
        };
      }
    } else {
      const a = this.randInt(2, 6);
      const b = this.randInt(1, 9);
      const c = this.randInt(3, 8);
      const d = this.randInt(1, 7);
      const e = this.randInt(1, c - 1);
      const f = this.randInt(d + 1, d + 8);
      const cPrime = c - e;
      const dPrime = d - f;
      const [sN1, sD1] = this.simplifyFraction(-b, a);
      const sol1Str = this.formatFraction(sN1, sD1);
      const [sN2, sD2] = this.simplifyFraction(f - d, c - e);
      const sol2Str = this.formatFraction(sN2, sD2);
      return {
        chapterId: 'N4',
        tier: 4,
        title: "Défi Seconde : Équation avec factorisation préalable",
        statement: `Résoudre l'équation :\n$$(${a}x + ${b})(${c}x + ${d}) - (${a}x + ${b})(${e}x + ${f}) = 0$$`,
        type: 'mcq',
        options: [
          `$x = ${sol1Str}$ et $x = ${sol2Str}$`,
          `$x = ${this.formatFraction(b, a)}$ et $x = ${sol2Str}$`,
          `$x = ${sol1Str}$ uniquement`,
          `$x = 0$ et $x = ${sol2Str}$`
        ],
        correctIndex: 0,
        explanations: [
          `Magistral ! On factorise d'abord par le facteur commun $(${a}x+${b})$, ce qui donne une équation produit-nul à deux solutions.`,
          `Attention au signe : $${a}x + ${b} = 0 \\implies x = -\\frac{${b}}{${a}}$.`,
          `Une équation de degré 2 factorisable admet deux solutions.`,
          `$x = 0$ n'est pas solution ici.`
        ],
        hint1: "Ne développe surtout pas ! Factorise par le facteur commun $(ax + b)$ pour te ramener à une équation produit nul.",
        solution: `1. Factorisation par $(${a}x + ${b})$ :\n$$(${a}x + ${b})[(${c}x + ${d}) - (${e}x + ${f})] = 0$$\n$$(${a}x + ${b})[${this.formatPoly([c - e, d - f])}] = 0$$\n2. Résolution du produit nul :\n$$${a}x + ${b} = 0 \\implies x = ${sol1Str} \\quad \\text{ou} \\quad ${this.formatPoly([c - e, d - f])} = 0 \\implies x = ${sol2Str}$$`
      };
    }
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_N4() {
      const x = rnd(2, 9), k = rnd(2, 6), b = rnd(2, 9), d = b - k * x;
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'dernière étape d\'une équation', intro: `${nom()} résout l'équation $-${k}x + ${b} = ${d}$.`, fausse: 3, v: { x },
          lignes: [`$-${k}x + ${b} = ${d}$`, `$-${k}x = ${d - b}$`, `$x = ${d - b} + ${k}$`, `$x = ${d - b + k}$`],
          pourquoi: `$-${k}x$ est un **produit** : on divise les deux membres par $-${k}$.`,
          correction: `$x = ${fr(d - b, -k)} = ${x}$.`,
          demande: 'Quelle est la solution de l\'équation ?', reponse: x, cible: 'x',
          indice: 'Quelle opération relie $-' + k + '$ et $x$ ?', indice2: 'Vérifie la solution trouvée dans l\'équation de départ.'
        };
      }
      const c = rnd(2, 5), n = -x, s = k * n + b, dd = s + c * n;
      if (s === 0) return this.erreur_N4();
      return {
        type: 'relations', sujet: 'équation avec parenthèses', intro: `${nom()} résout l'équation $${k + c}x + ${b} = ${c}x ${pm(dd - c * n)}$.`, fausse: 2, v: { x: n },
        lignes: [`$${k + c}x + ${b} = ${c}x ${pm(dd - c * n)}$`, `$${G.formatPoly(k, 0)} = ${dd - c * n} + ${b}$`, `$${G.formatPoly(k, 0)} = ${dd - c * n + b}$`],
        pourquoi: `Pour faire disparaître $+${b}$ à gauche, on **soustrait** $${b}$ aux deux membres.`,
        correction: `$${G.formatPoly(k, 0)} = ${dd - c * n} - ${b} = ${dd - c * n - b}$, donc $x = ${n}$.`,
        demande: 'Quelle est la solution de l\'équation ?', reponse: n, cible: 'x',
        indice: 'Que fait-on aux deux membres à chaque ligne ?', indice2: 'Un terme ajouté se supprime par une soustraction.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const sg = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const comparer = (o) => ({
    type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
    statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
    answer: o.answer, hint1: o.indice1, hint2: o.indice2,
    solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
  });
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_N4(tier) {
      if (tier > 3) return null;
      const a = rnd(1, 9), b = rnd(1, 9, [a]), u = a + b, v = a - b;
      return comparer({
        sujet: `On résout l'équation $(x - ${a})^2 = ${b * b}$.`,
        lea: `Elle écrit $(x - ${a})^2 - ${b}^2 = 0$ et factorise : $(x - ${u})(x ${sg(-v)}) = 0$. Les solutions sont $${v}$ et $${u}$.`,
        tom: `Il cherche les nombres dont le carré est $${b * b}$ : $x - ${a} = \\square$ ou $x - ${a} = ${b}$. Il trouve les mêmes solutions.`,
        answer: String(-b), indice1: `Deux nombres ont pour carré $${b * b}$ : lesquels ?`, indice2: 'Un nombre et son opposé ont le même carré.',
        solution: `$${b}^2 = ${b * b}$ et $(${-b})^2 = ${b * b}$ : le nombre caché est $${-b}$. On obtient $${a} - ${b} = ${v}$ et $${a} + ${b} = ${u}$.`,
        choix: 'La méthode de Tom est plus courte, mais on y oublie souvent la solution qui vient du nombre négatif. La factorisation fait apparaître les deux solutions sans risque d\'oubli.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["N4"] = "16bca6";
