// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateN2(tier = 1, mastery = 0) {
    return this._h3a_run('N2', tier, mastery, {
      1: ['L', 'dist1', 'red1', 'mono1'],
      2: ['L', 'dbl2', 'fill2', 'mental2'],
      3: ['L', 'dbl3', 'sum3', 'prog3'],
      4: ['L', 'prog4', 'prove4', 'area4']
    });
  },
_h3a_N2_lin(a, b) {
    return this.formatPoly([a, b]);
  },
_h3a_N2_askWord(deg) {
    return deg === 2 ? 'le coefficient de $x^2$' : (deg === 1 ? 'le coefficient de $x$' : 'le terme constant');
  },
_h3a_N2_dist1(t) {
    const k = this.randInt(-9, 9, [0, 1, -1]), a = this.randInt(1, 9) * this.randChoice([1, -1]), b = this.randInt(-12, 12, [0]);
    const m = k * a, p = k * b;
    return {
      title: 'Développer avec la distributivité simple',
      statement: `Développer et réduire l'expression $A = ${k}(${this._h3a_N2_lin(a, b)})$.\n**Écrire l'expression développée et réduite.**`,
      answer: this.formatPoly([m, p]).replace(/\s+/g, ''),
      answerType: 'developpement',
      hint1: `Multiplie $${k}$ par chacun des deux termes de la parenthèse, sans oublier les signes.`,
      hint2: "Rappel (distributivité simple) : $k(a + b) = k \\times a + k \\times b$. Règle des signes : deux facteurs de signes contraires donnent un produit négatif.",
      solution: `**Étape 1 — Distribuer** : $$A = ${k} \\times ${this._h3a_p(a)}x + ${this._h3a_p(k)} \\times ${this._h3a_p(b)}$$\n**Étape 2 — Calculer** : $A = ${this.formatPoly([m, p])}$.`,
      _v: { k: '3N2.poly', P: [[[k], [a, b]]] }
    };
  },
_h3a_N2_red1(t) {
    const a = this.randInt(1, 9), b = this.randInt(-12, 12, [0]), c = this.randInt(1, 9) * this.randChoice([1, -1]), d = this.randInt(-12, 12, [0]);
    const s = this.randChoice([1, -1]);
    const m = a + s * c, p = b + s * d;
    const inner = `${this.formatPoly([s * c, s * d])}`;
    return {
      title: s < 0 ? 'Supprimer des parenthèses précédées de « − »' : 'Supprimer des parenthèses et réduire',
      statement: `Supprimer les parenthèses et réduire $B = (${this._h3a_N2_lin(a, b)}) ${s > 0 ? '+' : '-'} (${this._h3a_N2_lin(c, d)})$.\n**Écrire l'expression réduite.**`,
      answer: this.formatPoly([m, p]).replace(/\s+/g, ''),
      answerType: 'developpement',
      hint1: s < 0 ? 'Le signe « − » devant la seconde parenthèse change le signe de chacun de ses termes. Regroupe ensuite les termes en $x$ et les nombres.' : 'Une parenthèse précédée de « + » se supprime sans rien changer. Regroupe ensuite les termes en $x$ et les nombres.',
      hint2: "Rappel : $+(a + b) = a + b$ et $-(a + b) = -a - b$. On ne peut additionner que des termes de même nature (des $x$ avec des $x$, des nombres avec des nombres).",
      solution: `**Étape 1 — Supprimer les parenthèses** : $$B = ${this.formatPoly([a, b])} ${s * c > 0 ? '+' : '-'} ${inner.replace(/^-/, '')}$$\n**Étape 2 — Réduire** : $B = ${this.formatPoly([m, p])}$.`,
      _v: { k: '3N2.lin', a, b, c: s * c, d: s * d }
    };
  },
_h3a_N2_mono1(t) {
    if (Math.random() < 0.5) {
      const a = this.randInt(-9, 9, [0, 1, -1]), b = this.randInt(-9, 9, [0, 1, -1]);
      return {
        title: 'Réduire un produit',
        statement: `Réduire le produit $C = ${a}x \\times ${this._h3a_p(b)}x$.\n**Écrire l'expression réduite.**`,
        answer: `${this.formatCoef(a * b)}x^2`,
        answerType: 'developpement',
        hint1: 'Multiplie les nombres entre eux, puis les lettres entre elles.',
        hint2: "Rappel : $x \\times x = x^2$, et le produit de deux nombres de même signe est positif, de signes contraires est négatif.",
        solution: `$$C = ${a} \\times ${this._h3a_p(b)} \\times x \\times x = ${this.formatCoef(a * b)}x^2$$`,
        _v: { k: '3N2.mono', a, b }
      };
    }
    const c = [this.randInt(-9, 9, [0]), this.randInt(-9, 9, [0]), this.randInt(-9, 9, [0]), this.randInt(-9, 9, [0])];
    const terms = [`${this.formatCoef(c[0])}x`, `${c[1] > 0 ? '+' : '-'} ${Math.abs(c[1])}`, `${c[2] > 0 ? '+' : '-'} ${Math.abs(c[2]) === 1 ? '' : Math.abs(c[2])}x`, `${c[3] > 0 ? '+' : '-'} ${Math.abs(c[3])}`];
    const m = c[0] + c[2], p = c[1] + c[3];
    return {
      title: 'Réduire une somme',
      statement: `Réduire l'expression $D = ${terms.join(' ')}$.\n**Écrire l'expression réduite.**`,
      answer: this.formatPoly([m, p]).replace(/\s+/g, ''),
      answerType: 'developpement',
      hint1: 'Regroupe d\'un côté les termes en $x$, de l\'autre les nombres sans $x$, chacun avec le signe qui le précède.',
      hint2: "Rappel : réduire, c'est regrouper les termes de même nature : $ax + bx = (a + b)x$.",
      solution: `**Termes en $x$** : $${this.formatCoef(c[0])}x ${c[2] > 0 ? '+' : '-'} ${Math.abs(c[2]) === 1 ? '' : Math.abs(c[2])}x = ${m === 0 ? '0' : `${this.formatCoef(m)}x`}$.\n**Nombres** : $${c[1]} ${c[3] > 0 ? '+' : '-'} ${Math.abs(c[3])} = ${p}$.\n**Conclusion** : $D = ${this.formatPoly([m, p])}$.`,
      _v: { k: '3N2.lin', a: c[0], b: c[1], c: c[2], d: c[3] }
    };
  },
_h3a_N2_dbl2(t) {
    const a = this.randInt(-9, 9, [0]), b = this.randInt(-9, 9, [0, -a]);
    const B = a + b, C = a * b;
    return {
      title: 'Double distributivité $(x + a)(x + b)$',
      statement: `Développer et réduire l'expression $E = (${this.formatPoly([1, a])})(${this.formatPoly([1, b])})$.\n**Écrire l'expression développée et réduite.**`,
      answer: this.formatPoly([1, B, C]).replace(/\s+/g, ''),
      answerType: 'developpement',
      hint1: 'Multiplie chaque terme de la première parenthèse par chaque terme de la seconde : tu dois obtenir 4 produits.',
      hint2: "Rappel : $(a + b)(c + d) = ac + ad + bc + bd$. Ensuite, on réduit les termes en $x$.",
      solution: `**Étape 1 — Les 4 produits** : $$E = x \\times x + x \\times ${this._h3a_p(b)} + ${this._h3a_p(a)} \\times x + ${this._h3a_p(a)} \\times ${this._h3a_p(b)}$$\n**Étape 2 — Réduire** : $E = ${this.formatPoly([1, B, C])}$.`,
      _v: { k: '3N2.poly', P: [[[1, a], [1, b]]] }
    };
  },
_h3a_N2_fill2(t) {
    const form = this.randInt(0, 2);
    const a = this.randInt(1, 6), b = this.randInt(1, 12);
    let lhs, rhs, ans, sol, hint1;
    if (form === 0) {
      lhs = `(${this.formatCoef(a)}x + ${b})^2`; rhs = `${a * a === 1 ? '' : a * a}x^2 + \\square\\, x + ${b * b}`; ans = 2 * a * b;
      sol = `On écrit le carré comme un produit : $${lhs} = (${this.formatCoef(a)}x + ${b})(${this.formatCoef(a)}x + ${b}) = ${a * a === 1 ? '' : a * a}x^2 + ${this.formatCoef(a * b)}x + ${this.formatCoef(a * b)}x + ${b * b}$. Les deux produits croisés donnent $${ans}x$.`;
      hint1 = `Écris le carré comme un produit : $(${this.formatCoef(a)}x + ${b})(${this.formatCoef(a)}x + ${b})$. Le terme en $x$ vient des deux produits croisés.`;
    } else if (form === 1) {
      lhs = `(${this.formatCoef(a)}x - ${b})^2`; rhs = `${a * a === 1 ? '' : a * a}x^2 - \\square\\, x + ${b * b}`; ans = 2 * a * b;
      sol = `On écrit le carré comme un produit : $${lhs} = (${this.formatCoef(a)}x - ${b})(${this.formatCoef(a)}x - ${b}) = ${a * a === 1 ? '' : a * a}x^2 - ${this.formatCoef(a * b)}x - ${this.formatCoef(a * b)}x + ${b * b}$. Les deux produits croisés donnent $-${ans}x$.`;
      hint1 = `Écris le carré comme un produit : $(${this.formatCoef(a)}x - ${b})(${this.formatCoef(a)}x - ${b})$. Le terme en $x$ vient des deux produits croisés.`;
    } else {
      lhs = `(${this.formatCoef(a)}x - ${b})(${this.formatCoef(a)}x + ${b})`; rhs = `${a * a === 1 ? '' : a * a}x^2 - \\square`; ans = b * b;
      sol = `$(u - v)(u + v) = u^2 - v^2$ avec $u = ${this.formatCoef(a)}x$ et $v = ${b}$ : $v^2 = ${b}^2 = ${ans}$.`;
      hint1 = `Reconnais le produit d'une somme par une différence des deux mêmes termes $${this.formatCoef(a)}x$ et $${b}$.`;
    }
    return {
      title: form === 2 ? "Produit d'une somme par une différence" : 'Développer un carré',
      statement: `${form === 2 ? 'Développer et réduire' : 'En écrivant le carré comme un produit, développer et réduire'} :\n$$${lhs}$$\n**Écrire l'expression développée et réduite.**`,
      answer: (form === 2 ? this.formatPoly([a * a, 0, -b * b]) : this.formatPoly([a * a, form === 0 ? ans : -ans, b * b])).replace(/\s+/g, ''),
      answerType: 'developpement',
      hint1,
      hint2: form === 2 ? "Rappel : $(a - b)(a + b) = a^2 - b^2$." : "Rappel : $(a + b)(c + d) = ac + ad + bc + bd$. Ici, les deux parenthèses sont identiques, donc les deux produits croisés sont égaux.",
      solution: `${sol}\n**Conclusion** : $${lhs} = ${rhs.replace(/\\square(\\, )?/, ans)}$.`,
      _v: { k: '3N2.fill', form, a, b }
    };
  },
_h3a_N2_mental2(t) {
    const form = this.randInt(0, 2);
    const base = this.randChoice([10, 20, 30, 40, 50, 60, 100]);
    const e = this.randInt(1, base === 100 ? 4 : 3);
    let tex, ans, sol, h1, h2;
    if (form === 0) {
      const n = base + e; tex = `${n}^2`; ans = n * n;
      sol = `$${n}^2 = (${base} + ${e})(${base} + ${e}) = ${this.formatThousands(base * base)} + ${this.formatThousands(base * e)} + ${this.formatThousands(base * e)} + ${e * e} = ${this.formatThousands(ans)}$`;
      h1 = `Écris $${n}$ comme la somme d'un nombre « rond » et d'un petit nombre.`; h2 = 'Rappel : un carré est un produit, $(a + b)^2 = (a + b)(a + b)$, que l\'on développe par double distributivité.';
    } else if (form === 1) {
      const n = base - e; tex = `${n}^2`; ans = n * n;
      sol = `$${n}^2 = (${base} - ${e})(${base} - ${e}) = ${this.formatThousands(base * base)} - ${this.formatThousands(base * e)} - ${this.formatThousands(base * e)} + ${e * e} = ${this.formatThousands(ans)}$`;
      h1 = `Écris $${n}$ comme la différence d'un nombre « rond » et d'un petit nombre.`; h2 = 'Rappel : un carré est un produit, $(a - b)^2 = (a - b)(a - b)$, que l\'on développe par double distributivité.';
    } else {
      tex = `${base + e} \\times ${base - e}`; ans = base * base - e * e;
      sol = `$${base + e} \\times ${base - e} = (${base} + ${e})(${base} - ${e}) = ${base}^2 - ${e}^2 = ${base * base} - ${e * e} = ${this.formatThousands(ans)}$`;
      h1 = `Remarque que $${base + e}$ et $${base - e}$ sont à égale distance d'un même nombre « rond ».`; h2 = 'Rappel : $(a + b)(a - b) = a^2 - b^2$.';
    }
    return {
      title: 'Calcul mental et développement',
      statement: `Sans calculatrice, en décomposant les nombres et en développant, calculer :\n$$${tex}$$`,
      answer: `${ans}`,
      hint1: h1, hint2: h2,
      solution: `${sol}.\n**Conclusion** : $${tex} = ${this.formatThousands(ans)}$.`,
      _v: { k: '3N2.mental', form, base, e }
    };
  },
_h3a_N2_dbl3(t) {
    const a = this.randInt(2, 7) * this.randChoice([1, -1]), b = this.randInt(-9, 9, [0]), c = this.randInt(2, 7), d = this.randInt(-9, 9, [0]);
    const co = [a * c, a * d + b * c, b * d];
    return {
      title: 'Double distributivité',
      statement: `Développer et réduire l'expression $F = (${this.formatPoly([a, b])})(${this.formatPoly([c, d])})$.\n**Écrire l'expression développée et réduite.**`,
      answer: this.formatPoly(co).replace(/\s+/g, ''),
      answerType: 'developpement',
      hint1: 'Écris les quatre produits obtenus par double distributivité avec leur signe ; deux d\'entre eux sont des termes en $x$ à additionner.',
      hint2: "Rappel : $(a + b)(c + d) = ac + ad + bc + bd$ ; puis on réduit en regroupant les termes de même degré.",
      solution: `**Étape 1 — Les 4 produits** : $$F = ${this.formatCoef(a * c)}x^2 ${a * d >= 0 ? '+' : '-'} ${Math.abs(a * d)}x ${b * c >= 0 ? '+' : '-'} ${Math.abs(b * c)}x ${b * d >= 0 ? '+' : '-'} ${Math.abs(b * d)}$$\n**Étape 2 — Réduire** : $F = ${this.formatPoly(co)}$.`,
      _v: { k: '3N2.poly', P: [[[a, b], [c, d]]] }
    };
  },
_h3a_N2_sum3(t) {
    const a = this.randInt(1, 5), b = this.randInt(-7, 7, [0]), c = this.randInt(1, 5), d = this.randInt(-7, 7, [0]), e = this.randInt(1, 4), f = this.randInt(-7, 7, [0]);
    const sq = [a * a, 2 * a * b, b * b], pr = [c * e, c * f + d * e, d * f];
    const r = [sq[0] - pr[0], sq[1] - pr[1], sq[2] - pr[2]];
    const L = `(${this.formatPoly([a, b])})^2`;
    return {
      title: 'Développer et réduire une expression',
      statement: `On considère $G = ${L} - (${this.formatPoly([c, d])})(${this.formatPoly([e, f])})$.\nDévelopper et réduire $G$.\n**Écrire l'expression développée et réduite.**`,
      answer: this.formatPoly(r).replace(/\s+/g, ''),
      answerType: 'developpement',
      hint1: `Écris $${L}$ comme un produit et développe-le, développe aussi l'autre produit, puis soustrais en mettant le second développement entre parenthèses.`,
      hint2: "Rappel : un carré s'écrit comme un produit, $(a + b)^2 = (a + b)(a + b)$, que l'on développe par double distributivité ; un signe « − » devant une parenthèse change tous les signes à l'intérieur.",
      solution: `**Étape 1** : $${L} = (${this.formatPoly([a, b])})(${this.formatPoly([a, b])}) = ${a * a === 1 ? '' : a * a}x^2 ${b > 0 ? '+' : '-'} ${this.formatCoef(Math.abs(a * b))}x ${b > 0 ? '+' : '-'} ${this.formatCoef(Math.abs(a * b))}x + ${b * b} = ${this.formatPoly(sq)}$.\n**Étape 2** : $(${this.formatPoly([c, d])})(${this.formatPoly([e, f])}) = ${this.formatPoly(pr)}$.\n**Étape 3** : $G = ${this.formatPoly(sq)} - (${this.formatPoly(pr)}) = ${this.formatPoly(r)}$.`,
      _v: { k: '3N2.poly', P: [[[a, b], [a, b]], [[-c, -d], [e, f]]] }
    };
  },
_h3a_N2_prog3(t) {
    const a = this.randInt(2, 9), b = this.randInt(1, 9, [a]);
    const s = this.randChoice([1, -1]);
    const k = a + s * b, p = s * a * b;
    return {
      title: 'Programme de calcul et développement',
      statement: `Voici un programme de calcul :\n- Choisir un nombre $x$.\n- Calculer le produit de ($x$ plus ${a}) par ($x$ ${s > 0 ? 'plus' : 'moins'} ${b}).\n- Soustraire le carré du nombre choisi.\n\n**Exprimer le résultat en fonction de $x$, sous forme développée et réduite.**`,
      answer: this.formatPoly([k, p]).replace(/\s+/g, ''),
      answerType: 'developpement',
      hint1: 'Traduis le programme par une expression en $x$, puis développe le produit avant de soustraire $x^2$.',
      hint2: "Rappel : $(x + a)(x + b) = x^2 + bx + ax + ab$ ; le carré du nombre choisi est $x^2$.",
      solution: `**Étape 1 — Expression** : $R = (x + ${a})(${this.formatPoly([1, s * b])}) - x^2$.\n**Étape 2 — Développement** : $(x + ${a})(${this.formatPoly([1, s * b])}) = ${this.formatPoly([1, k, p])}$.\n**Étape 3** : $R = ${this.formatPoly([1, k, p])} - x^2 = ${this.formatPoly([k, p])}$.`,
      _v: { k: '3N2.poly', P: [[[1, a], [1, s * b]], [[-1, 0], [1, 0]]] }
    };
  },
_h3a_N2_prog4(t) {
    const a = this.randInt(2, 9), x0 = this.randInt(-12, 15, [0]);
    const R = 2 * a * x0 + a * a;
    return {
      title: 'Défi : retrouver le nombre de départ',
      statement: `Voici un programme de calcul :\n- Choisir un nombre.\n- Lui ajouter ${a}.\n- Élever le résultat au carré.\n- Soustraire le carré du nombre de départ.\n\nLe résultat obtenu est $${R}$. **Quel nombre a-t-on choisi au départ ?**`,
      answer: `${x0}`,
      hint1: 'Appelle $x$ le nombre de départ, écris le résultat en fonction de $x$ et développe : les termes en $x^2$ disparaissent.',
      hint2: "Rappel : $(x + a)^2 = (x + a)(x + a)$, que l'on développe par double distributivité. Pour résoudre $mx + p = q$, on soustrait $p$ puis on divise par $m$.",
      solution: `**Étape 1 — Mise en équation** : $(x + ${a})^2 - x^2 = ${R}$.\n**Étape 2 — Développement** : $(x + ${a})(x + ${a}) - x^2 = x^2 + ${a}x + ${a}x + ${a * a} - x^2 = ${2 * a}x + ${a * a}$.\n**Étape 3 — Résolution** : $${2 * a}x + ${a * a} = ${R}$ donc $${2 * a}x = ${R - a * a}$ et $x = \\dfrac{${R - a * a}}{${2 * a}} = ${x0}$.\n**Conclusion** : le nombre de départ est $${x0}$.`,
      _v: { k: '3N2.prog4', a, R }
    };
  },
_h3a_N2_prove4(t) {
    if (Math.random() < 0.5) {
      const a = this.randInt(1, 6), b = this.randInt(1, 9);
      return {
        title: 'Défi : démontrer une égalité',
        statement: `Pour tout nombre $x$, on pose $A = (${this.formatCoef(a)}x + ${b})^2 - (${this.formatCoef(a)}x - ${b})^2$.\n**Développer et réduire $A$.** (On doit obtenir un seul terme.)`,
        answer: `${4 * a * b}x`,
        answerType: 'developpement',
        hint1: 'Écris chacun des deux carrés comme un produit et développe-le, puis soustrais en faisant attention aux signes : plusieurs termes s\'éliminent.',
        hint2: "Rappel : $(u + v)^2 = (u + v)(u + v)$ et $(u - v)^2 = (u - v)(u - v)$, que l'on développe par double distributivité. Variante : $U^2 - V^2 = (U - V)(U + V)$.",
        solution: `**Étape 1** : $(${this.formatCoef(a)}x + ${b})(${this.formatCoef(a)}x + ${b}) = ${a * a === 1 ? '' : a * a}x^2 + ${this.formatCoef(a * b)}x + ${this.formatCoef(a * b)}x + ${b * b} = ${this.formatPoly([a * a, 2 * a * b, b * b])}$ et $(${this.formatCoef(a)}x - ${b})(${this.formatCoef(a)}x - ${b}) = ${a * a === 1 ? '' : a * a}x^2 - ${this.formatCoef(a * b)}x - ${this.formatCoef(a * b)}x + ${b * b} = ${this.formatPoly([a * a, -2 * a * b, b * b])}$.\n**Étape 2** : $A = ${this.formatPoly([a * a, 2 * a * b, b * b])} - ${a * a === 1 ? '' : a * a}x^2 + ${2 * a * b}x - ${b * b} = ${4 * a * b}x$.`,
        _v: { k: '3N2.poly', P: [[[a, b], [a, b]], [[-a, b], [a, -b]]] }
      };
    }
    const a = this.randInt(1, 9), b = this.randInt(1, 9, [a]);
    return {
      title: 'Défi : expression indépendante de $x$',
      statement: `Pour tout nombre $x$, on pose $B = (x + ${a})(x - ${a}) - (x + ${b})(x - ${b})$.\nMontrer que $B$ ne dépend pas de $x$. **Quelle est la valeur de $B$ ?**`,
      answer: `${b * b - a * a}`,
      hint1: 'Chacun des deux produits est le produit d\'une somme par une différence des mêmes termes : développe-les directement.',
      hint2: "Rappel : $(u + v)(u - v) = u^2 - v^2$ ; un signe « − » devant une parenthèse change tous les signes à l'intérieur.",
      solution: `**Étape 1** : $(x + ${a})(x - ${a}) = x^2 - ${a * a}$ et $(x + ${b})(x - ${b}) = x^2 - ${b * b}$.\n**Étape 2** : $B = x^2 - ${a * a} - (x^2 - ${b * b}) = x^2 - ${a * a} - x^2 + ${b * b} = ${b * b - a * a}$.\n**Conclusion** : $B = ${b * b - a * a}$ quel que soit $x$.`,
      _v: { k: '3N2.poly', P: [[[1, a], [1, -a]], [[-1, -b], [1, -b]]], deg: 0 }
    };
  },
_h3a_N2_area4(t) {
    const a = this.randInt(1, 6), b = this.randInt(1, 6), x0 = this.randInt(3, 20);
    const S = (a + b) * x0 + a * b;
    const W = 230, H = 170, s = 100, ox = 30, oy = 30, ea = 14 + a * 8, eb = 10 + b * 6;
    const fig = this._h3a_svgWrap(W, H,
      `<rect x="${ox}" y="${oy}" width="${s + ea}" height="${s + eb}" fill="rgba(37, 99, 235, 0.12)" stroke="var(--primary, #2563eb)" stroke-width="1.6"/>` +
      `<rect x="${ox}" y="${oy}" width="${s}" height="${s}" fill="rgba(234, 179, 8, 0.25)" stroke="#b45309" stroke-width="1.6"/>` +
      `<text x="${ox - 8}" y="${oy + s / 2 + 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-main, #334155)">x</text>` +
      `<text x="${ox + s + ea / 2}" y="${oy - 6}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-main, #334155)">${a}</text>` +
      `<text x="${ox + s + ea + 6}" y="${oy + s + eb / 2 + 4}" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-main, #334155)">${b}</text>` +
      `<text x="${ox + s / 2}" y="${oy - 6}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="var(--text-main, #334155)">x</text>`);
    return {
      title: 'Défi : aire et développement',
      statement: `Un carré de côté $x$ cm est agrandi en un rectangle : on ajoute ${a} cm à sa longueur et ${b} cm à sa largeur (voir figure).${fig}**Pour quelle valeur de $x$ l'aire augmente-t-elle de $${S}$ cm² ?** (réponse en cm)`,
      answer: `${x0}`,
      hint1: 'Exprime l\'aire du rectangle en fonction de $x$, développe-la, puis soustrais l\'aire du carré : tu obtiens une expression du premier degré.',
      hint2: "Rappel : $(x + a)(x + b) = x^2 + (a + b)x + ab$ ; l'aire d'un carré de côté $x$ est $x^2$.",
      solution: `**Étape 1 — Augmentation d'aire** : $(x + ${a})(x + ${b}) - x^2 = x^2 + ${a + b}x + ${a * b} - x^2 = ${a + b}x + ${a * b}$.\n**Étape 2 — Équation** : $${a + b}x + ${a * b} = ${S}$ donc $${a + b}x = ${S - a * b}$ et $x = \\dfrac{${S - a * b}}{${a + b}} = ${x0}$.\n**Conclusion** : il faut $x = ${x0}$ cm.`,
      _v: { k: '3N2.area4', a, b, S }
    };
  },
_h3a_origN2(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['distrib_pos', 'distrib_neg', 'reduc_sum', 'reduc_diff', 'eval_num']);
      if (subType === 'distrib_pos') {
        const k = this.randInt(2, 9);
        const a = this.randInt(2, 9);
        const b = this.randInt(1, 15);
        const sign = this.randChoice(['+', '-']);
        const bVal = sign === '+' ? b : -b;
        const resA = k * a;
        const resConst = k * bVal;
        const wrongCoeffA = (k + a === resA) ? (k + a + 1) : (k + a);
        const correctText = `$${this.formatPoly([resA, resConst])}$`;
        return {
          chapterId: 'N2',
          tier: 1,
          title: "Simple distributivité",
          statement: `Développer et réduire :\n$$A = ${k}(${a}x ${sign} ${b})$$`,
          type: 'mcq',
          options: [
            correctText,
            `$${resA}x ${sign} ${b}$`,
            `$${wrongCoeffA}x ${sign} ${b}$`,
            `$${resA}x^2 ${this.formatSigned(resConst)}$`
          ],
          correctIndex: 0,
          explanations: [
            `Exact ! $${k} \\times ${a}x = ${resA}x$ et $${k} \\times (${bVal}) = ${resConst}$.`,
            `Attention, tu as oublié de distribuer le ${k} sur le second terme.`,
            `Attention, on multiplie ($${k} \\times ${a} = ${resA}$) et non on n'additionne pas.`,
            `Il n'y a pas de terme au carré $x^2$ ici.`
          ],
          hint1: `Distribue le facteur $${k}$ sur chacun des deux termes dans la parenthèse.`,
          solution: `$$A = ${k} \\times ${a}x + ${k} \\times (${bVal}) = ${this.formatPoly([resA, resConst])}$$`
        };
      } else if (subType === 'distrib_neg') {
        const k = this.randInt(2, 9);
        const a = this.randInt(2, 9);
        const b = this.randInt(1, 15);
        const sign = this.randChoice(['+', '-']);
        const bVal = sign === '+' ? b : -b;
        const resA = -k * a;
        const resConst = -k * bVal;
        const correctText = `$${this.formatPoly([resA, resConst])}$`;
        return {
          chapterId: 'N2',
          tier: 1,
          title: "Distributivité avec facteur négatif",
          statement: `Développer et réduire :\n$$B = -${k}(${a}x ${sign} ${b})$$`,
          type: 'mcq',
          options: [
            correctText,
            `$${resA}x ${sign} ${b}$`,
            `$${this.formatPoly([k * a, -resConst])}$`,
            `$${resA}x^2 ${this.formatSigned(resConst)}$`
          ],
          correctIndex: 0,
          explanations: [
            `Bravo ! $(-${k}) \\times ${a}x = ${resA}x$ et $(-${k}) \\times (${bVal}) = ${resConst}$.`,
            `N'oublie pas de multiplier le second terme par $-${k}$.`,
            `Attention à la règle des signes : $(-k) \\times positive = négatif$.`,
            `Pas de $x^2$ ici.`
          ],
          hint1: `Distribue le nombre négatif $-${k}$ sur chaque terme en faisant attention aux signes.`,
          solution: `$$B = (-${k}) \\times ${a}x + (-${k}) \\times (${bVal}) = ${this.formatPoly([resA, resConst])}$$`
        };
      } else if (subType === 'reduc_sum') {
        const a = this.randInt(2, 9);
        const b = this.randInt(1, 15);
        const c = this.randInt(1, 9);
        const d = this.randInt(1, 15);
        const resA = a + c;
        const resConst = b + d;
        const correctText = `$${resA}x + ${resConst}$`;
        return {
          chapterId: 'N2',
          tier: 1,
          title: "Réduction d'une somme de parenthèses",
          statement: `Supprimer les parenthèses et réduire :\n$$C = (${a}x + ${b}) + (${c}x + ${d})$$`,
          type: 'mcq',
          options: [
            correctText,
            `$${a * c}x^2 + ${b * d}$`,
            `$${resA}x + ${b}$`,
            `$${a + c + b + d}x$`
          ],
          correctIndex: 0,
          explanations: [
            `Parfait ! Regroupe les $x$ ($${a}x + ${c}x = ${resA}x$) et les nombres ($${b} + ${d} = ${resConst}$).`,
            `C'est une addition, pas une multiplication !`,
            `N'oublie pas d'additionner aussi les constantes.`,
            `On ne mélange pas les termes en $x$ et les nombres constants.`
          ],
          hint1: "Comme il y a un signe « + » devant la parenthèse, on supprime simplement les parenthèses.",
          solution: `$$C = ${a}x + ${b} + ${c}x + ${d} = (${a} + ${c})x + (${b} + ${d}) = ${resA}x + ${resConst}$$`
        };
      } else if (subType === 'reduc_diff') {
        const a = this.randInt(4, 12);
        const b = this.randInt(3, 15);
        const c = this.randInt(1, a - 1);
        const d = this.randInt(1, 15);
        const resA = a - c;
        const resConst = b - d;
        const correctText = `$${this.formatPoly([resA, resConst])}$`;
        return {
          chapterId: 'N2',
          tier: 1,
          title: "Suppression de parenthèses précédées d'un signe « - »",
          statement: `Supprimer les parenthèses et réduire :\n$$D = (${a}x + ${b}) - (${c}x + ${d})$$`,
          type: 'mcq',
          options: [
            correctText,
            `$${resA}x + ${b + d}$`,
            `$${this.formatPoly([a + c, resConst])}$`,
            `$${resA}x - ${d}$`
          ],
          correctIndex: 0,
          explanations: [
            `Exact ! Le signe moins change les signes de TOUTE la parenthèse : $-(${c}x + ${d}) = -${c}x - ${d}$.`,
            `Attention, le signe moins change aussi le signe de $+${d}$ en $-${d}$.`,
            `On soustrait $${c}x$ à $${a}x$, on ne l'ajoute pas.`,
            `N'oublie pas le terme $${b}$.`
          ],
          hint1: "Le signe moins devant une parenthèse inverse tous les signes à l'intérieur de celle-ci.",
          solution: `$$D = ${a}x + ${b} - ${c}x - ${d} = (${a} - ${c})x + (${b} - ${d}) = ${this.formatPoly([resA, resConst])}$$`
        };
      } else {
        const a = this.randInt(2, 9);
        const b = this.randInt(1, 15);
        const sign = this.randChoice(['+', '-']);
        const bVal = sign === '+' ? b : -b;
        const xVal = this.randChoice([0, 1, 2, 3, -1, -2, -3]);
        const ans = a * xVal + bVal;
        return {
          chapterId: 'N2',
          tier: 1,
          title: "Valeur numérique d'une expression littérale",
          statement: `On donne l'expression $E = ${a}x ${sign} ${b}$.\n**Calculer la valeur de $E$ pour $x = ${xVal}$ :**`,
          type: 'exact',
          answer: String(ans),
          hint1: `Remplace $x$ par $${xVal}$ dans l'expression : $${a} \\times (${xVal}) ${sign} ${b}$.`,
          solution: `$$E = ${a} \\times (${xVal}) ${sign} ${b} = ${a * xVal} ${bVal >= 0 ? '+ ' + bVal : '- ' + Math.abs(bVal)} = ${ans}$$`
        };
      }
    } else if (t === 2) {
      const type = this.randChoice(['id1', 'id2', 'id3', 'id1_coeff', 'id3_coeff']);
      const b = this.randInt(2, 20);
      const b2 = b * b;
      const twoB = 2 * b;
      if (type === 'id1_coeff') {
        const a = this.randInt(2, 6);
        const cConst = this.randInt(1, 9);
        const a2 = a * a;
        const c2 = cConst * cConst;
        const doubleProd = 2 * a * cConst;
        const correctText = `$${a2}x^2 + ${doubleProd}x + ${c2}$`;
        return {
          chapterId: 'N2',
          tier: 2,
          title: "Développer un carré $(ax + b)^2$",
          statement: `Développer en écrivant le carré comme un produit :\n$$B = (${a}x + ${cConst})^2$$`,
          type: 'mcq',
          options: [
            correctText,
            `$${a2}x^2 + ${c2}$`,
            `$${a}x^2 + ${doubleProd}x + ${c2}$`,
            `$${a2}x^2 + ${a * cConst}x + ${c2}$`
          ],
          correctIndex: 0,
          hint1: "Écris le carré comme un produit : $(ax + b)^2 = (ax + b)(ax + b)$, puis applique la double distributivité. Attention : $ax \\times ax = a^2x^2$.",
          solution: `$$B = (${a}x + ${cConst})(${a}x + ${cConst}) = ${a2}x^2 + ${a * cConst}x + ${a * cConst}x + ${c2} = ${a2}x^2 + ${doubleProd}x + ${c2}$$`
        };
      } else if (type === 'id3_coeff') {
        const a = this.randInt(2, 7);
        const cConst = this.randInt(2, 9);
        const a2 = a * a;
        const c2 = cConst * cConst;
        const correctText = `$${a2}x^2 - ${c2}$`;
        return {
          chapterId: 'N2',
          tier: 2,
          title: "Produit d'une somme par une différence $(ax - b)(ax + b)$",
          statement: `Développer directement :\n$$D = (${a}x - ${cConst})(${a}x + ${cConst})$$`,
          type: 'mcq',
          options: [
            correctText,
            `$${a2}x^2 + ${c2}$`,
            `$${a}x^2 - ${c2}$`,
            `$${a2}x - ${c2}$`
          ],
          correctIndex: 0,
          hint1: "Reconnais la forme $(u-v)(u+v) = u^2 - v^2$ avec $u = ax$ et $v = b$.",
          solution: `$$D = (${a}x)^2 - ${cConst}^2 = ${a2}x^2 - ${c2}$$`
        };
      } else if (type === 'id1') {
        return {
          chapterId: 'N2',
          tier: 2,
          title: "Développer un carré $(x + a)^2$",
          statement: `Développer en écrivant le carré comme un produit :\n$$B = (x + ${b})^2$$`,
          type: 'mcq',
          options: [
            `$x^2 + ${twoB}x + ${b2}$`,
            `$x^2 + ${b2}$`,
            `$x^2 + ${b}x + ${b2}$`,
            `$2x + ${twoB}$`
          ],
          correctIndex: 0,
          explanations: [
            `Parfait ! $(x + ${b})(x + ${b}) = x^2 + ${b}x + ${b}x + ${b2} = x^2 + ${twoB}x + ${b2}$.`,
            `Erreur classique : il manque les deux produits croisés, soit $${twoB}x$ !`,
            `Il y a deux produits croisés : $${b}x + ${b}x = ${twoB}x$, pas $${b}x$.`,
            `Attention, c'est un carré, pas une multiplication par 2.`
          ],
          hint1: "Écris le carré comme un produit : $(x + a)^2 = (x + a)(x + a)$, puis applique la double distributivité.",
          solution: `$$B = (x + ${b})(x + ${b}) = x^2 + ${b}x + ${b}x + ${b2} = x^2 + ${twoB}x + ${b2}$$`
        };
      } else if (type === 'id2') {
        return {
          chapterId: 'N2',
          tier: 2,
          title: "Développer un carré $(x - a)^2$",
          statement: `Développer en écrivant le carré comme un produit :\n$$C = (x - ${b})^2$$`,
          type: 'mcq',
          options: [
            `$x^2 - ${twoB}x + ${b2}$`,
            `$x^2 - ${b2}$`,
            `$x^2 - ${twoB}x - ${b2}$`,
            `$x^2 + ${twoB}x + ${b2}$`
          ],
          correctIndex: 0,
          explanations: [
            `Exact ! $(x - ${b})(x - ${b}) = x^2 - ${b}x - ${b}x + ${b2} = x^2 - ${twoB}x + ${b2}$.`,
            `Il manque les deux produits croisés, soit $-${twoB}x$.`,
            `Attention au dernier terme : $(-${b}) \\times (-${b}) = +${b2}$.`,
            `Les deux produits croisés sont négatifs : $-${b}x - ${b}x = -${twoB}x$.`
          ],
          hint1: "Écris le carré comme un produit : $(x - a)^2 = (x - a)(x - a)$, puis applique la double distributivité.",
          solution: `$$C = (x - ${b})(x - ${b}) = x^2 - ${b}x - ${b}x + ${b2} = x^2 - ${twoB}x + ${b2}$$`
        };
      } else {
        return {
          chapterId: 'N2',
          tier: 2,
          title: "Produit d'une somme par une différence $(x - a)(x + a)$",
          statement: `Développer directement :\n$$D = ${this.randInt(0, 1) ? `(x - ${b})(x + ${b})` : `(x + ${b})(x - ${b})`}$$`,
          type: 'mcq',
          options: [
            `$x^2 - ${b2}$`,
            `$x^2 + ${b2}$`,
            `$x^2 - ${twoB}x - ${b2}$`,
            `$2x - ${b2}$`
          ],
          correctIndex: 0,
          explanations: [
            `Bravo ! $(a-b)(a+b) = a^2 - b^2$ : les termes en $x$ s'annulent.`,
            `Attention, la formule donne $a^2 - b^2$ avec un signe moins.`,
            `Les termes en $x$ s'annulent.`,
            `$x \\times x = x^2$, pas $2x$.`
          ],
          hint1: "Reconnais la forme $(a-b)(a+b)$, qui se développe en $a^2 - b^2$.",
          solution: `$$D = x^2 - ${b}^2 = x^2 - ${b2}$$`
        };
      }
    } else if (t === 3) {
      const a = this.randInt(2, 7);
      const b = this.randInt(1, 9);
      const c = this.randInt(2, 7);
      let d = this.randInt(1, 9);
      while (b * c === a * d) {
        d = this.randInt(1, 9);
      }
      const coeffX2 = a * c;
      const coeffX = b * c - a * d;
      const coeffConst = -(b * d);
      const correctStr = `$${this.formatPoly(coeffX2, coeffX, coeffConst)}$`;
      const wrongCoeffX2 = (a + c === coeffX2) ? (coeffX2 + 2) : (a + c);
      return {
        chapterId: 'N2',
        tier: 3,
        title: "Double distributivité $(ax + b)(cx - d)$",
        statement: `Développer et réduire l'expression :\n$$E = (${a}x + ${b})(${c}x - ${d})$$`,
        type: 'mcq',
        options: [
          correctStr,
          `$${coeffX2}x^2 ${coeffConst > 0 ? '+' : '-'} ${Math.abs(coeffConst)}$`,
          `$${coeffX2}x^2 + ${(b * c + a * d)}x ${coeffConst > 0 ? '+' : '-'} ${Math.abs(coeffConst)}$`,
          `$${wrongCoeffX2}x^2 + ${coeffX}x - ${b * d}$`
        ],
        correctIndex: 0,
        explanations: [
          `Parfait ! $(ax+b)(cx-d) = acx^2 - adx + bcx - bd = ${coeffX2}x^2 ${this.formatSignedTerm(coeffX, 'x')} ${this.formatSigned(coeffConst)}$.`,
          `Attention, tu as oublié les termes croisés en $x$ !`,
          `Attention au signe de $(-${d})$ dans les termes croisés.`,
          `On multiplie les coefficients ($${a} \\times ${c} = ${coeffX2}$).`
        ],
        hint1: "Développe chaque terme : $(ax)(cx) + (ax)(-d) + (b)(cx) + (b)(-d)$.",
        solution: `$$E = (${a}x \\times ${c}x) + (${a}x \\times (-${d})) + (${b} \\times ${c}x) + (${b} \\times (-${d})) = ${coeffX2}x^2 - ${a * d}x + ${b * c}x - ${b * d} = ${this.formatPoly(coeffX2, coeffX, coeffConst)}$$`
      };
    } else {
      let a, b, c, d;
      do {
        a = this.randInt(2, 6);
        b = this.randInt(1, 8);
        c = this.randInt(1, a - 1);
        d = this.randInt(1, 8);
      } while (a * b === c * d || b === d);
      const coeffX2 = a * a - c * c;
      const coeffX = 2 * (a * b - c * d);
      const coeffConst = b * b - d * d;
      const correctStr = `$${this.formatPoly(coeffX2, coeffX, coeffConst)}$`;
      return {
        chapterId: 'N2',
        tier: 4,
        title: "Défi Seconde : Différence de deux carrés $(ax+b)^2 - (cx+d)^2$",
        statement: `Développer et réduire l'expression complexe suivante :\n$$F = (${a}x + ${b})^2 - (${c}x + ${d})^2$$`,
        type: 'mcq',
        options: [
          correctStr,
          `$${this.formatPoly([coeffX2, 0, coeffConst])}$`,
          `$${this.formatPoly([a * a + c * c, 2 * (a * b + c * d), b * b + d * d])}$`,
          `$${this.formatPoly([coeffX2, 2 * a * b, b * b - d * d])}$`
        ],
        correctIndex: 0,
        explanations: [
          `Brillant ! Développe séparément : $(${a}x+${b})^2 = ${a*a}x^2 + ${2*a*b}x + ${b*b}$ et $(${c}x+${d})^2 = ${c*c}x^2 + ${2*c*d}x + ${d*d}$, puis soustrais en distribuant le signe « - ».`,
          `Attention aux termes en $x$ qui ne s'annulent pas !`,
          `Attention, le signe « - » s'applique à TOUS les termes de la seconde parenthèse.`,
          `N'oublie pas de soustraire aussi le terme en $x$ du second carré.`
        ],
        hint1: "Écris chaque carré comme un produit et développe-le, puis soustrais en faisant très attention aux parenthèses après le signe moins.",
        solution: `$$(${a}x+${b})(${a}x+${b}) = ${a*a}x^2 + ${a*b}x + ${a*b}x + ${b*b} = ${a*a}x^2 + ${2*a*b}x + ${b*b}$$\n$$(${c}x+${d})(${c}x+${d}) = ${this.formatCoef(c*c)}x^2 + ${this.formatCoef(c*d)}x + ${this.formatCoef(c*d)}x + ${d*d} = ${this.formatCoef(c*c)}x^2 + ${2*c*d}x + ${d*d}$$\n$$F = (${a*a}x^2 + ${2*a*b}x + ${b*b}) - (${c*c}x^2 + ${2*c*d}x + ${d*d}) = ${this.formatPoly(coeffX2, coeffX, coeffConst)}$$`
      };
    }
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_N2() {
      const a = rnd(2, 9), k = rnd(1, 3), c = rnd(2, 5);
      const T = k === 1 ? 'x' : `${k}x`;
      const juste = [k * k, 2 * k * a + c, a * a], faux = [k * k, c, a * a];
      return {
        type: 'calcul', sujet: 'carré d\'une somme', intro: calculDe(), fausse: 2,
        lignes: [`$(${T} + ${a})^2 + ${c}x$`, `$= ${G.formatPoly(k * k, 0, a * a)} + ${c}x$`, `$= ${G.formatPoly(faux)}$`],
        pourquoi: `Il manque le double produit : $(${T} + ${a})^2 = (${T} + ${a})(${T} + ${a})$ contient deux fois $${T} \\times ${a}$.`,
        correction: `$(${T} + ${a})^2 = ${G.formatPoly(k * k, 2 * k * a, a * a)}$, donc l'expression est égale à $${G.formatPoly(juste)}$.`,
        demande: 'Quelle est l\'expression juste, développée et réduite ?', reponse: G.formatPoly(juste), plus: { answerType: 'developpement', placeholder: 'Par exemple x^2 + 5x + 4' },
        indice: 'Teste les lignes avec $x = 1$.', indice2: 'Écris le carré comme un produit de deux parenthèses et compte les quatre produits.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${o.f || 0.18}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_N2(tier) {
      if (tier > 3) return null;
      const a = rnd(2, 9), b = tier === 3 ? a : rnd(2, 9, [a]);
      const body = (vals) => rect(50, 34, 120, 90, BLUE) + rect(170, 34, 80, 90, RED) + rect(50, 124, 120, 60, RED) + rect(170, 124, 80, 60, SOFT)
        + T(110, 26, 'x') + T(210, 26, String(a)) + T(36, 84, 'x') + T(36, 159, String(b)) + T(110, 84, vals[0]) + T(210, 84, vals[1]) + T(110, 159, vals[2]) + T(210, 159, vals[3]);
      const label = `Rectangle de côtés x + ${a} et x + ${b}, partagé en quatre rectangles.`;
      if (tier === 1) {
        const i = rnd(1, 3), v = ['x²', `${a}x`, `${b}x`, String(a * b)], ans = v[i], shown = v.map((e, j) => (j === i ? '?' : e));
        return exo({
          title: 'Aire manquante dans un produit de sommes', skill: 'Relier double distributivité et aires',
          statement: `${svg(280, 200, `${label} Aires : ${shown.join(' ; ')}.`, body(shown))}Le grand rectangle a pour aire $(x + ${a})(x + ${b})$. Quelle est l'aire marquée d'un point d'interrogation ?`, answer: ans, answerType: i === 3 ? undefined : 'developpement', placeholder: i === 3 ? 'Un nombre' : 'Par exemple 5x',
          hint1: 'Lis les deux côtés de ce petit rectangle.', hint2: 'L\'aire est le produit de la longueur indiquée en haut par celle indiquée à gauche.',
          solution: `Ce rectangle a pour côtés $${i === 2 ? 'x' : a}$ et $${i === 1 ? 'x' : b}$ : son aire est $${ans}$.\n\nEn ajoutant les quatre aires : $(x + ${a})(x + ${b}) = x^2 + ${a}x + ${b}x + ${a * b} = x^2 + ${a + b}x + ${a * b}$.`
        });
      }
      return exo({
        title: tier === 3 ? 'Le carré d\'une somme sur une figure' : 'Développer deux parenthèses avec une figure', skill: 'Relier double distributivité et aires', answerType: 'developpement', placeholder: 'Par exemple x^2 + 5x + 6',
        statement: `${svg(280, 200, label, body(['', '', '', '']))}${tier === 3 ? `Ce carré a pour côté $x + ${a}$, donc pour aire $(x + ${a})^2$.` : `Ce rectangle a pour aire $(x + ${a})(x + ${b})$.`} Écrire cette aire sous forme développée et réduite.`, answer: `x^2 + ${a + b}x + ${a * b}`,
        hint1: 'Calcule l\'aire de chacune des quatre parties.', hint2: 'Deux des quatre parties ont une aire de la forme « nombre fois $x$ » : on peut les réunir.',
        solution: `Les quatre aires sont $x^2$, $${a}x$, $${b}x$ et $${a * b}$.\n\nLeur somme est $x^2 + ${a + b}x + ${a * b}$.${tier === 3 ? ` Les deux rectangles de même aire $${a}x$ donnent le **double produit** $2 \\times ${a} \\times x$.` : ''}`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["N2"] = "16bca6";
