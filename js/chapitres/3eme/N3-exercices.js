// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateN3(tier = 1, mastery = 0) {
    return this._h3a_run('N3', tier, mastery, {
      1: [[2, 'L'], 'sci1', 'dec1', 'sign1'],
      2: [[2, 'L'], 'sci2', 'pref2', 'rules2'],
      3: ['L', 'ctx3', 'prod3', 'mixb3'],
      4: ['L', 'comp4', 'eq4', 'data4']
    });
  },
_h3a_cnt(B, num, den) {
    const pw = e => `${B}^{${e}}`;
    const prod = l => (l.length ? l.map(pw).join(' \\times ') : '1');
    const frac = (n, d) => (d.length ? `\\dfrac{${prod(n)}}{${prod(d)}}` : prod(n));
    const N = num.filter(e => e > 0).concat(den.filter(e => e < 0).map(e => -e));
    const D = den.filter(e => e > 0).concat(num.filter(e => e < 0).map(e => -e));
    const moved = num.some(e => e < 0) || den.some(e => e < 0);
    const sN = N.reduce((s, e) => s + e, 0), sD = D.reduce((s, e) => s + e, 0);
    const k = sN - sD;
    const pl = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
    const steps = [frac(num, den)];
    if (moved) steps.push(frac(N, D));
    if (N.length > 1 || D.length > 1) steps.push(frac(sN ? [sN] : [], sD ? [sD] : []));
    if (k > 0) steps.push(pw(k));
    else if (k < 0) steps.push(`\\dfrac{1}{${pw(-k)}}`, pw(k));
    else steps.push('1', pw(0));
    const tex = steps.filter((s, i) => i === 0 || s !== steps[i - 1]).join(' = ');
    let expl = moved ? `Un exposant négatif place les facteurs $${B}$ de l'autre côté de la fraction : $${pw(-2)} = \\dfrac{1}{${pw(2)}}$ et $\\dfrac{1}{${pw(-2)}} = ${pw(2)}$. ` : '';
    if (sD === 0) expl += `On compte ${pl(sN, 'facteur')} $${B}$ : le résultat est $${pw(k)}$.`;
    else if (sN === 0) expl += `On compte ${pl(sD, 'facteur')} $${B}$ au dénominateur et aucun au numérateur : le résultat est $\\dfrac{1}{${pw(sD)}} = ${pw(k)}$.`;
    else {
      const s = Math.min(sN, sD);
      expl += `On compte ${pl(sN, 'facteur')} $${B}$ au numérateur et ${sD} au dénominateur ; on en simplifie ${s}, `
        + (k > 0 ? `il en reste ${k} au numérateur : $${pw(k)}$.` : k < 0 ? `il en reste ${-k} au dénominateur : $\\dfrac{1}{${pw(-k)}} = ${pw(k)}$.` : `il n'en reste aucun : le quotient vaut $1 = ${pw(0)}$.`);
    }
    return { k, tex, expl };
  },
_h3a_N3_sci(m, e) {
    return { tex: `${this.formatDecimal(m)} \\times 10^{${e}}`, ans: `${this.roundNum(m)}*10^${e}` };
  },
_h3a_N3_sci1(t) {
    const digits = this.randChoice([[4, 5], [3, 2], [1, 2, 5], [7], [6, 0, 8], [2, 7], [9, 1]]);
    const e = this.randInt(digits.length + 1, 8);
    const m = this.roundNum(+(digits.join('')) / Math.pow(10, digits.length - 1));
    const N = Math.round(m * Math.pow(10, e));
    const s = this._h3a_N3_sci(m, e);
    return {
      title: "Notation scientifique d'un grand nombre",
      statement: `Donner la notation scientifique du nombre $${this.formatThousands(N)}$.\n*(Saisir par exemple \`4,2*10^5\`.)*`,
      answer: s.ans,
      placeholder: 'Ex : 4,2*10^5',
      hint1: "Place la virgule juste après le premier chiffre non nul, puis compte de combien de rangs elle s'est déplacée.",
      hint2: "Rappel : la notation scientifique d'un nombre positif est $a \\times 10^n$ avec $1 \\leq a < 10$ et $n$ entier relatif.",
      solution: `On place la virgule après le premier chiffre : $${this.formatDecimal(m)}$. Elle s'est déplacée de ${e} rangs vers la gauche, donc on multiplie par $10^{${e}}$.\n$$${this.formatThousands(N)} = ${s.tex}$$\n**Conclusion** : la notation scientifique est $${s.tex}$.`,
      _v: { k: '3N3.sci', x: N }
    };
  },
_h3a_N3_dec1(t) {
    const m = this.randChoice([2.5, 3.7, 1.2, 4.08, 6.3, 9.1, 7.25, 5.06]);
    const e = this.randChoice([-4, -3, -2, -1, 2, 3, 4]);
    const val = this.roundNum(m * Math.pow(10, e));
    return {
      title: "Écriture décimale d'un nombre en notation scientifique",
      statement: `Donner l'écriture décimale du nombre $${this.formatDecimal(m)} \\times 10^{${e}}$.`,
      answer: this.formatDecimal(val, { text: true }),
      placeholder: 'Ex : 0,042',
      hint1: e > 0 ? `Multiplier par $10^{${e}}$, c'est décaler la virgule de ${e} rangs vers la droite.` : `Multiplier par $10^{${e}}$, c'est diviser par $10^{${-e}}$ : décale la virgule de ${-e} rangs vers la gauche.`,
      hint2: "Rappel : $10^n$ ($n > 0$) s'écrit 1 suivi de $n$ zéros ; $10^{-n} = \\dfrac{1}{10^n}$ s'écrit avec le chiffre 1 en $n$-ième position après la virgule.",
      solution: `${e > 0 ? `On décale la virgule de ${e} rangs vers la droite` : `On décale la virgule de ${-e} rangs vers la gauche`} : $$${this.formatDecimal(m)} \\times 10^{${e}} = ${this.formatDecimal(val)}$$\n**Conclusion** : l'écriture décimale est $${this.formatDecimal(val)}$.`,
      _v: { k: '3N3.dec', m, e }
    };
  },
_h3a_N3_sign1(t) {
    const a = this.randInt(2, 5), n = this.randInt(2, a === 2 ? 6 : 4);
    const form = this.randChoice(['par', 'nopar']);
    const val = form === 'par' ? Math.pow(-a, n) : -Math.pow(a, n);
    const tex = form === 'par' ? `(-${a})^{${n}}` : `-${a}^{${n}}`;
    return {
      title: "Puissance d'un nombre négatif : attention aux parenthèses",
      statement: `Calculer $${tex}$.`,
      answer: `${val}`,
      hint1: form === 'par' ? `Ici, c'est le nombre $-${a}$ tout entier qui est élevé à la puissance ${n} : compte le nombre de facteurs négatifs.` : `Sans parenthèses, l'exposant ne porte que sur ${a} : calcule d'abord $${a}^{${n}}$, puis prends l'opposé.`,
      hint2: "Rappel : $(-a)^n$ est le produit de $n$ facteurs égaux à $-a$ (positif si $n$ est pair, négatif si $n$ est impair) ; $-a^n$ est l'opposé de $a^n$.",
      solution: form === 'par'
        ? `$$(-${a})^{${n}} = ${Array(n).fill(`(-${a})`).join(' \\times ')} = ${val}$$\nIl y a ${n} facteurs négatifs (nombre ${n % 2 ? 'impair : résultat négatif' : 'pair : résultat positif'}).\n**Conclusion** : $${tex} = ${val}$.`
        : `$$-${a}^{${n}} = -(${Array(n).fill(a).join(' \\times ')}) = ${val}$$\nL'exposant ne s'applique qu'à ${a}.\n**Conclusion** : $${tex} = ${val}$.`,
      _v: { k: '3N3.sign', a, n, form }
    };
  },
_h3a_N3_sci2(t) {
    if (Math.random() < 0.5) {
      const digits = this.randChoice([[5, 2], [3], [7, 5], [1, 2, 5], [8, 4], [6]]);
      const z = this.randInt(1, Math.min(5, 7 - digits.length));
      const m = this.roundNum(+(digits.join('')) / Math.pow(10, digits.length - 1));
      const expo = -z;
      const val = this.roundNum(m * Math.pow(10, expo));
      const s = this._h3a_N3_sci(m, expo);
      return {
        title: "Notation scientifique d'un petit nombre",
        statement: `Donner la notation scientifique du nombre $${this.formatDecimal(val)}$.\n*(Saisir par exemple \`4,2*10^-3\`.)*`,
        answer: s.ans,
        placeholder: 'Ex : 4,2*10^-3',
        hint1: "Place la virgule juste après le premier chiffre non nul ; elle se déplace vers la droite, donc l'exposant sera négatif.",
        hint2: "Rappel : $a \\times 10^n$ avec $1 \\leq a < 10$ ; décaler la virgule de $n$ rangs vers la droite revient à multiplier par $10^n$, il faut donc compenser par $10^{-n}$.",
        solution: `La virgule se place après le premier chiffre non nul : $${this.formatDecimal(m)}$ ; elle s'est déplacée de ${z} rang${z > 1 ? 's' : ''} vers la droite.\n$$${this.formatDecimal(val)} = ${s.tex}$$\n**Conclusion** : $${s.tex}$.`,
        _v: { k: '3N3.sci', x: val }
      };
    }
    const m = this.randChoice([3.4, 4.5, 2.7, 8.1, 1.6, 5.25]);
    const sh = this.randChoice([-2, -1, 1, 2, 3]);
    const e0 = this.randInt(-6, 6, [0]);
    const coef = this.roundNum(m * Math.pow(10, sh)), e1 = e0 - sh;
    const s = this._h3a_N3_sci(m, e0);
    return {
      title: 'Rendre une écriture scientifique normalisée',
      statement: `Le nombre $${this.formatDecimal(coef)} \\times 10^{${e1}}$ n'est pas écrit en notation scientifique. Donner sa notation scientifique.\n*(Saisir par exemple \`4,2*10^-3\`.)*`,
      answer: s.ans,
      placeholder: 'Ex : 4,2*10^-3',
      hint1: `Écris d'abord $${this.formatDecimal(coef)}$ lui-même sous la forme $a \\times 10^p$ avec $1 \\leq a < 10$, puis regroupe les puissances de 10.`,
      hint2: "Rappel : pour regrouper deux puissances de 10, compte les facteurs $10$ (un exposant négatif les place au dénominateur) ; dans la notation scientifique $a \\times 10^n$, on doit avoir $1 \\leq a < 10$.",
      solution: `$$${this.formatDecimal(coef)} = ${this.formatDecimal(m)} \\times 10^{${sh}}$$ donc $$${this.formatDecimal(coef)} \\times 10^{${e1}} = ${this.formatDecimal(m)} \\times 10^{${sh}} \\times 10^{${e1}} = ${this.formatDecimal(m)} \\times 10^{${e0}}$$\n**Conclusion** : $${s.tex}$.`,
      _v: { k: '3N3.sci2', c: coef, e: e1 }
    };
  },
_h3a_N3_pref2(t) {
    const P = [['giga', 'G', 9], ['méga', 'M', 6], ['kilo', 'k', 3], ['milli', 'm', -3], ['micro', 'µ', -6], ['nano', 'n', -9]];
    const U = [['mètre', 'm'], ['gramme', 'g'], ['watt', 'W'], ['octet', 'o'], ['hertz', 'Hz'], ['seconde', 's']];
    const [pn, ps, pe] = this.randChoice(P);
    const [un, us] = this.randChoice(U);
    const m = this.randChoice([2.5, 4.7, 3, 1.8, 6.2, 7.5, 9]);
    const s = this._h3a_N3_sci(m, pe);
    return {
      title: "Préfixes et puissances de 10",
      statement: `Convertir $${this.formatDecimal(m)}$ ${ps}${us} (${pn}${un}${m >= 2 && un !== 'hertz' ? 's' : ''}) en ${un}${un !== 'hertz' ? 's' : ''} (${us}).\nDonner le résultat en notation scientifique. *(Saisir par exemple \`4,2*10^-3\`.)*`,
      answer: s.ans,
      placeholder: 'Ex : 4,2*10^-3',
      hint1: `Remplace le préfixe « ${pn} » par la puissance de 10 qui lui correspond.`,
      hint2: "Rappel des préfixes : giga $= 10^9$, méga $= 10^6$, kilo $= 10^3$, milli $= 10^{-3}$, micro $= 10^{-6}$, nano $= 10^{-9}$.",
      solution: `Le préfixe ${pn} (${ps}) signifie $\\times 10^{${pe}}$.\nDonc $${this.formatDecimal(m)}$ ${ps}${us} $= ${s.tex}$ ${us}.\n**Conclusion** : $${s.tex}$ ${us}.`,
      _v: { k: '3N3.pref', m, pe }
    };
  },
_h3a_N3_rules2(t) {
    const a = this.randChoice([2, 3, 5, 7]);
    const n = this.randInt(2, 5), m = this.randInt(2, 3), p = this.randInt(-4, 6, [0, 1]), q = this.randInt(-3, 7, [0, 1]);
    const k = n * m + p - q;
    return {
      title: "Puissances d'un même nombre",
      statement: `On écrit $$A = \\dfrac{(${a}^{${n}})^{${m}} \\times ${a}^{${p}}}{${a}^{${q}}}$$ sous la forme $${a}^k$. **Donner la valeur de $k$.**`,
      answer: `${k}`,
      hint1: 'Commence par la puissance de puissance, puis le produit au numérateur, et termine par le quotient.',
      hint2: `Rappel : $(${a}^{${n}})^{${m}}$ est le produit de ${m} puissances égales à $${a}^{${n}}$. Compte ensuite les facteurs $${a}$ : un exposant négatif les place au dénominateur, et un quotient en simplifie.`,
      solution: `**Étape 1** : $(${a}^{${n}})^{${m}}$ est le produit de ${m} puissances égales à $${a}^{${n}}$, soit $${n} \\times ${m} = ${n * m}$ facteurs : $(${a}^{${n}})^{${m}} = ${a}^{${n * m}}$.\n**Étape 2** : $$A = ${this._h3a_cnt(a, [n * m, p], [q]).tex}$$\n${this._h3a_cnt(a, [n * m, p], [q]).expl}\n**Conclusion** : $k = ${k}$.`,
      _v: { k: '3N3.rules', n, m, p, q }
    };
  },
_h3a_N3_ctx3(t) {
    const kind = this.randInt(0, 2);
    if (kind === 0) {
      const tt = this.randInt(4, 30) * 50;
      const d = 3 * tt;
      const e = 5 + Math.floor(Math.log10(d));
      const m = this.roundNum(d / Math.pow(10, Math.floor(Math.log10(d))));
      return {
        title: 'Problème : vitesse de la lumière',
        statement: `La lumière se déplace à environ $3 \\times 10^{5}$ km/s. Une sonde spatiale se trouve à $${this.formatDecimal(m)} \\times 10^{${e}}$ km de la Terre.\n**Combien de secondes met un signal lumineux pour aller de la sonde à la Terre ?**`,
        answer: `${tt}`,
        hint1: 'Utilise la relation durée = distance ÷ vitesse, en traitant séparément les nombres et les puissances de 10.',
        hint2: "Rappel : divise les nombres entre eux, puis simplifie les facteurs $10$ communs au numérateur et au dénominateur.",
        solution: `$$t = \\dfrac{${this.formatDecimal(m)} \\times 10^{${e}}}{3 \\times 10^{5}} = \\dfrac{${this.formatDecimal(m)}}{3} \\times 10^{${e - 5}} = ${tt}$$\n**Conclusion** : le signal met ${tt} secondes.`,
        _v: { k: '3N3.ctx', kind, a: m * Math.pow(10, e), b: 3e5 }
      };
    }
    if (kind === 1) {
      const s = this.randChoice([10, 20, 25, 40, 50, 80]), L = this.randChoice([1, 2, 3, 4, 5, 6]);
      const n = L * 1e4 / s;
      return {
        title: 'Problème : cellules alignées',
        statement: `Une cellule mesure $${s}$ µm (micromètres) de diamètre. On aligne des cellules identiques, côte à côte, sur une longueur de $${L}$ cm.\n**Combien de cellules peut-on aligner ?**`,
        answer: `${n}`,
        hint1: `Convertis les deux longueurs dans la même unité (le mètre) à l'aide des puissances de 10, puis divise.`,
        hint2: "Rappel : 1 cm $= 10^{-2}$ m et 1 µm $= 10^{-6}$ m ; divise les nombres entre eux, puis les puissances de 10 entre elles.",
        solution: `$${L}$ cm $= ${L} \\times 10^{-2}$ m et $${s}$ µm $= ${s} \\times 10^{-6}$ m.\n$$\\dfrac{${L} \\times 10^{-2}}{${s} \\times 10^{-6}} = \\dfrac{${L}}{${s}} \\times 10^{4} = ${this.formatThousands(n)}$$\n**Conclusion** : on peut aligner $${this.formatThousands(n)}$ cellules.`,
        _v: { k: '3N3.ctx', kind, a: L * 1e-2, b: s * 1e-6 }
      };
    }
    const C = this.randChoice([250, 500, 128, 256, 64]), ph = this.randChoice([2, 4, 5, 8]);
    const n = C * 1e3 / ph;
    return {
      title: 'Problème : stockage numérique',
      statement: `Une carte mémoire a une capacité de $${C}$ Go (gigaoctets). Une photo occupe $${ph}$ Mo (mégaoctets).\n**Combien de photos peut-on stocker au maximum sur la carte ?**`,
      answer: `${n}`,
      hint1: 'Exprime les deux capacités en octets avec des puissances de 10, puis divise.',
      hint2: "Rappel : giga (G) $= 10^9$ et méga (M) $= 10^6$ ; dans le quotient, simplifie les facteurs $10$ communs.",
      solution: `$${C}$ Go $= ${C} \\times 10^{9}$ o et $${ph}$ Mo $= ${ph} \\times 10^{6}$ o.\n$$\\dfrac{${C} \\times 10^{9}}{${ph} \\times 10^{6}} = \\dfrac{${C}}{${ph}} \\times 10^{3} = ${this.formatThousands(n)}$$\n**Conclusion** : on peut stocker $${this.formatThousands(n)}$ photos.`,
      _v: { k: '3N3.ctx', kind, a: C * 1e9, b: ph * 1e6 }
    };
  },
_h3a_N3_prod3(t) {
    let a, b;
    do { a = this.randChoice([2, 2.5, 3, 4, 5, 6, 8, 1.5]); b = this.randChoice([2, 3, 4, 5, 6, 8, 1.2, 7]); } while (a * b < 10);
    const n = this.randInt(-8, 9, [0]), m = this.randInt(-8, 9, [0]);
    const p = this.roundNum(a * b), mm = this.roundNum(p / 10), e = n + m + 1;
    const s = this._h3a_N3_sci(mm, e);
    return {
      title: 'Produit en notation scientifique',
      statement: `Calculer et donner le résultat en notation scientifique :\n$$B = ${this.formatDecimal(a)} \\times 10^{${n}} \\times ${this.formatDecimal(b)} \\times 10^{${m}}$$\n*(Saisir par exemple \`4,2*10^-3\`.)*`,
      answer: s.ans,
      placeholder: 'Ex : 4,2*10^-3',
      hint1: `Regroupe les nombres $${this.formatDecimal(a)}$ et $${this.formatDecimal(b)}$ d'un côté et les puissances de 10 de l'autre. Vérifie ensuite que le premier facteur est bien compris entre 1 et 10.`,
      hint2: "Rappel : en multipliant des puissances de 10, on compte tous les facteurs $10$ (un exposant négatif les place au dénominateur) ; la notation scientifique est $a \\times 10^n$ avec $1 \\leq a < 10$.",
      solution: `**Étape 1** : $$B = (${this.formatDecimal(a)} \\times ${this.formatDecimal(b)}) \\times (10^{${n}} \\times 10^{${m}}) = ${this.formatDecimal(p)} \\times 10^{${n + m}}$$\nPour les puissances de 10 : $${this._h3a_cnt(10, [n, m], []).tex}$. ${this._h3a_cnt(10, [n, m], []).expl}\n**Étape 2** : $${this.formatDecimal(p)} = ${this.formatDecimal(mm)} \\times 10^{1}$, donc $B = ${this.formatDecimal(mm)} \\times 10^{${e}}$.\n**Conclusion** : $B = ${s.tex}$.`,
      _v: { k: '3N3.prod', a, b, n, m }
    };
  },
_h3a_N3_mixb3(t) {
    const C = this.randChoice([[2, 4, 2], [2, 8, 3], [3, 9, 2], [5, 25, 2], [2, 16, 4], [3, 27, 3]]);
    const [a, B, r] = C;
    const n = this.randInt(2, 6), m = this.randInt(2, 5);
    const op = this.randChoice(['mul', 'div']);
    const k = op === 'mul' ? n + r * m : n - r * m;
    return {
      title: 'Puissances de bases différentes',
      statement: `On écrit $$C = ${op === 'mul' ? `${a}^{${n}} \\times ${B}^{${m}}` : `\\dfrac{${a}^{${n}}}{${B}^{${m}}}`}$$ sous la forme $${a}^k$. **Donner la valeur de $k$.**`,
      answer: `${k}`,
      hint1: `Écris d'abord $${B}$ comme une puissance de $${a}$.`,
      hint2: `Rappel : $${B}^{${m}}$ contient ${m} facteurs égaux à $${B}$ ; remplace chacun par une puissance de $${a}$, puis compte les facteurs $${a}$.`,
      solution: `$${B} = ${a}^{${r}}$ donc $${B}^{${m}} = (${a}^{${r}})^{${m}}$ : ce sont ${m} puissances égales à $${a}^{${r}}$, soit $${r} \\times ${m} = ${r * m}$ facteurs $${a}$, et $${B}^{${m}} = ${a}^{${r * m}}$.\n$$C = ${this._h3a_cnt(a, op === 'mul' ? [n, r * m] : [n], op === 'mul' ? [] : [r * m]).tex}$$\n${this._h3a_cnt(a, op === 'mul' ? [n, r * m] : [n], op === 'mul' ? [] : [r * m]).expl}\n**Conclusion** : $k = ${k}$.`,
      _v: { k: '3N3.mixb', a, B, n, m, op }
    };
  },
_h3a_N3_comp4(t) {
    const [A, a, n, B, b, m, u] = this.randChoice([
      ['la masse de la Terre', 6, 24, 'la masse de la Lune', 7.3, 22, 'kg'],
      ['le diamètre du Soleil', 1.4, 6, 'le diamètre de la Terre', 1.3, 4, 'km'],
      ['la distance Terre-Soleil', 1.5, 8, 'la distance Terre-Lune', 3.8, 5, 'km'],
      ['la population mondiale', 8.2, 9, 'la population de la France', 6.8, 7, 'habitants'],
      ["l'épaisseur d'un cheveu", 7, -5, "le diamètre d'un globule rouge", 7, -6, 'm'],
      ["la taille d'une bactérie", 2, -6, "la taille d'un virus", 1.2, -7, 'm'],
      ['la masse de Jupiter', 1.9, 27, 'la masse de la Terre', 6, 24, 'kg'],
      ['le diamètre de Jupiter', 1.4, 5, 'le diamètre de la Terre', 1.3, 4, 'km'],
      ['la superficie de la Terre', 5.1, 8, 'la superficie de la France métropolitaine', 5.5, 5, 'km²'],
      ["la hauteur de l'Everest", 8.8, 3, 'la hauteur de la tour Eiffel', 3.3, 2, 'm'],
      ["la longueur d'une baleine bleue", 3, 1, "la longueur d'une fourmi", 5, -3, 'm']
    ]);
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const q = a / b * Math.pow(10, n - m), r = Math.round(q);
    const p = Math.floor(Math.log10(q) + 1e-9), c = q / Math.pow(10, p);
    const ogExp = c < 5 ? p : p + 1, og = Math.pow(10, ogExp);
    const juste = this.randChoice([true, false]);
    const claimExp = juste ? ogExp : (ogExp > 1 && this.randChoice([true, false]) ? ogExp - 1 : ogExp + 1);
    const who = this.randChoice(['Léa', 'Tom', 'Nina', 'Noah', 'Jade', 'Sacha']);
    const fa = this.formatDecimal(a), fb = this.formatDecimal(b);
    const exact = Math.abs(q - r) < 1e-9, ce = this.formatDecimal(this.roundNum(r / Math.pow(10, p)));
    return {
      title: 'Défi : comparer deux ordres de grandeur',
      statement: `${cap(A)} est d'environ $${fa} \\times 10^{${n}}$ ${u} et ${B} d'environ $${fb} \\times 10^{${m}}$ ${u}.\n${who} affirme : « ${cap(A)} est de l'ordre de $${this.formatThousands(Math.pow(10, claimExp))}$ fois ${B}. »\n**Pour vérifier cette affirmation, donner le quotient de la première quantité par la seconde, arrondi à l'unité.** Conclure ensuite : l'affirmation est-elle juste ?`,
      answer: `${r}`,
      hint1: 'Calcule le quotient de la première quantité par la seconde, en séparant les nombres et les puissances de 10.',
      hint2: `Divise $${fa}$ par $${fb}$, puis simplifie les facteurs $10$ communs. Pour conclure, écris le quotient sous la forme $c \\times 10^p$ avec $1 \\leq c < 10$ : son ordre de grandeur est $10^p$ si $c < 5$ et $10^{p+1}$ sinon.`,
      solution: `$$\\dfrac{${fa} \\times 10^{${n}}}{${fb} \\times 10^{${m}}} = \\dfrac{${fa}}{${fb}} \\times 10^{${n - m}} ${exact ? '=' : '\\approx'} ${this.formatThousands(r)}$$\nLe quotient s'écrit ${exact ? '' : 'environ '}$${ce} \\times 10^{${p}}$ ; comme $${ce} ${c < 5 ? '<' : '\\geq'} 5$, son ordre de grandeur est $10^{${ogExp}}$, soit $${this.formatThousands(og)}$.\n**Conclusion** : le quotient vaut ${exact ? '' : 'environ '}$${this.formatThousands(r)}$ et l'affirmation de ${who} est **${juste ? 'juste' : 'fausse'}**${juste ? '' : ` (il faudrait dire « de l'ordre de $${this.formatThousands(og)}$ fois »)`}.`,
      _v: { k: '3N3.comp', a, n, b, m }
    };
  },
_h3a_N3_eq4(t) {
    const kind = this.randInt(0, 2);
    const x = this.randInt(-3, 6, [0]);
    if (kind === 0) {
      const a = this.randInt(2, 3), b = this.randInt(-4, 4);
      const e = a * x + b;
      return {
        title: 'Défi : équation sur les exposants',
        statement: `Déterminer le nombre $x$ tel que $$10^{${this.formatPoly([a, b])}} = 10^{${e}}$$`,
        answer: `${x}`,
        hint1: 'Deux puissances de 10 sont égales si et seulement si leurs exposants sont égaux : écris l\'équation sur les exposants.',
        hint2: "Rappel : $10^n = 10^m \\iff n = m$ ; pour résoudre $ax + b = c$, on soustrait $b$ puis on divise par $a$.",
        solution: `On égale les exposants : $${this.formatPoly([a, b])} = ${e}$, donc $${a}x = ${e - b}$ et $x = ${x}$.\n**Conclusion** : $x = ${x}$.`,
        _v: { k: '3N3.eq', kind, a, b, e }
      };
    }
    const base = this.randChoice([2, 3]);
    const B = base === 2 ? this.randChoice([4, 8]) : 9, r = B === 4 || B === 9 ? 2 : 3;
    const c = this.randInt(2, 3);
    const xx = Math.abs(x) + 1;
    const e = xx + r * c;
    return {
      title: 'Défi : retrouver un exposant',
      statement: `Déterminer l'entier $x$ tel que $$${base}^{x} \\times ${B}^{${c}} = ${base}^{${e}}$$`,
      answer: `${xx}`,
      hint1: `Écris $${B}^{${c}}$ comme une puissance de $${base}$, puis compare les exposants.`,
      hint2: `Rappel : $${B}^{${c}}$ contient ${c} facteurs égaux à $${B}$ ; remplace chacun par une puissance de $${base}$, puis compte les facteurs $${base}$ de chaque côté de l'égalité.`,
      solution: `$${B} = ${base}^{${r}}$ donc $${B}^{${c}} = ${base}^{${r * c}}$. L'égalité devient $${base}^{x + ${r * c}} = ${base}^{${e}}$, donc $x + ${r * c} = ${e}$ et $x = ${xx}$.\n**Conclusion** : $x = ${xx}$.`,
      _v: { k: '3N3.eq', kind: 1, r, c, e }
    };
  },
_h3a_N3_data4(t) {
    const C = this.randChoice([1, 2, 4]), s = this.randChoice([1.5, 3, 4.5, 6, 7, 2.4]);
    const n = Math.floor(C * 1000 / s + 1e-9);
    return {
      title: 'Défi type brevet : disque dur et vidéos',
      statement: `Un disque dur a une capacité de $${C}$ To (téraoctets, $1$ To $= 10^{12}$ octets). Une heure de vidéo occupe $${this.formatDecimal(s)}$ Go.\n**Combien d'heures complètes de vidéo peut-on enregistrer au maximum sur ce disque ?**`,
      answer: `${n}`,
      hint1: 'Exprime les deux quantités en octets avec des puissances de 10, divise, puis interprète le résultat (on veut un nombre entier d\'heures complètes).',
      hint2: "Rappel : giga (G) $= 10^9$ ; divise les nombres entre eux, puis simplifie les facteurs $10$ communs.",
      solution: `$${C}$ To $= ${C} \\times 10^{12}$ octets et $${this.formatDecimal(s)}$ Go $= ${this.formatDecimal(s)} \\times 10^{9}$ octets.\n$$\\dfrac{${C} \\times 10^{12}}{${this.formatDecimal(s)} \\times 10^{9}} = \\dfrac{${C}}{${this.formatDecimal(s)}} \\times 10^{3} ${this.eqOrApprox(C * 1000, s, 2)}$$\nOn ne garde que les heures complètes : on prend la partie entière.\n**Conclusion** : on peut enregistrer ${n} heures complètes de vidéo.`,
      _v: { k: '3N3.data', C, s }
    };
  },
_h3a_origN3(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['prod_10', 'quot_10', 'pow_pow_10', 'small_base', 'prefix']);
      if (subType === 'prod_10') {
        const n = this.randInt(2, 7);
        const m = this.randInt(2, 6);
        const sum = n + m;
        return {
          chapterId: 'N3',
          tier: 1,
          title: "Produit de puissances de 10",
          statement: `Écrire sous la forme d'une seule puissance de 10 :\n$$A = 10^{${n}} \\times 10^{${m}}$$`,
          type: 'exact',
          answer: `10^${sum}`,
          placeholder: "Ex: 10^7",
          hint1: `Écris les facteurs : $10^{${n}}$ contient ${n} facteurs $10$ et $10^{${m}}$ en contient ${m}. Compte-les tous.`,
          solution: `Il y a $${n} + ${m} = ${sum}$ facteurs $10$ :\n$$A = 10^{${n} + ${m}} = 10^{${sum}}$$`
        };
      } else if (subType === 'quot_10') {
        const n = this.randInt(5, 9);
        const m = this.randInt(2, n - 1);
        const diff = n - m;
        return {
          chapterId: 'N3',
          tier: 1,
          title: "Quotient simple de puissances de 10",
          statement: `Écrire sous la forme d'une seule puissance de 10 :\n$$Q = \\frac{10^{${n}}}{10^{${m}}}$$`,
          type: 'exact',
          answer: `10^${diff}`,
          placeholder: "Ex: 10^3",
          hint1: `Écris les facteurs : ${n} facteurs $10$ au numérateur, ${m} au dénominateur. Simplifie les facteurs communs.`,
          solution: `On simplifie ${m} facteurs $10$, il en reste $${n} - ${m} = ${diff}$ :\n$$Q = 10^{${n} - ${m}} = 10^{${diff}}$$`
        };
      } else if (subType === 'pow_pow_10') {
        const n = this.randInt(2, 5);
        const m = this.randInt(2, 4);
        const prod = n * m;
        return {
          chapterId: 'N3',
          tier: 1,
          title: "Puissance d'une puissance de 10",
          statement: `Écrire sous la forme d'une seule puissance de 10 :\n$$P = (10^{${n}})^{${m}}$$`,
          type: 'exact',
          answer: `10^${prod}`,
          placeholder: "Ex: 10^6",
          hint1: `$(10^{${n}})^{${m}}$ est le produit de ${m} puissances égales à $10^{${n}}$ : compte le nombre total de facteurs $10$.`,
          solution: `$$P = ${Array(m).fill(`10^{${n}}`).join(' \\times ')} = 10^{${prod}}$$\nIl y a $${n} \\times ${m} = ${prod}$ facteurs $10$.`
        };
      } else if (subType === 'small_base') {
        const cases = [
          { a: 2, n: 3, ans: 8 },
          { a: 2, n: 4, ans: 16 },
          { a: 3, n: 2, ans: 9 },
          { a: 3, n: 3, ans: 27 },
          { a: 4, n: 2, ans: 16 },
          { a: 5, n: 2, ans: 25 },
          { a: -2, n: 3, ans: -8 },
          { a: -3, n: 2, ans: 9 }
        ];
        const c = this.randChoice(cases);
        return {
          chapterId: 'N3',
          tier: 1,
          title: "Puissance d'un nombre relatif",
          statement: `Calculer la valeur exacte du nombre :\n$$N = (${c.a})^{${c.n}}$$`,
          type: 'exact',
          answer: String(c.ans),
          hint1: `Élève $${c.a}$ à la puissance ${c.n} ($${c.n}$ facteurs égaux à $${c.a}$).`,
          solution: `$$(${c.a})^{${c.n}} = ${c.ans}$$`
        };
      } else {
        const prefixes = [
          { name: "kilo (k)", e: 3 },
          { name: "méga (M)", e: 6 },
          { name: "giga (G)", e: 9 },
          { name: "milli (m)", e: -3 },
          { name: "micro (µ)", e: -6 },
          { name: "nano (n)", e: -9 }
        ];
        const p = this.randChoice(prefixes);
        if (this.randInt(0, 1)) {
          const [u, nom] = this.randChoice([['m', 'mètres'], ['g', 'grammes'], ['W', 'watts'], ['s', 'secondes'], ['Hz', 'hertz'], ['o', 'octets']]);
          const a = this.randInt(2, 9); const sym = p.name.match(/\((.+)\)/)[1];
          const tx = e => `$${a} \\times 10^{${e}}$ ${u}`;
          const good = tx(p.e);
          const wrongE = [...new Set([-p.e, p.e + 3, p.e - 3, p.e > 0 ? p.e + 6 : p.e - 6])].filter(e => e !== p.e && e !== 0).slice(0, 3);
          const opts = this.shuffle([good, ...wrongE.map(tx)]);
          return {
            chapterId: 'N3',
            tier: 1,
            title: "Préfixes d'unités et puissances de 10",
            statement: `Exprimer $${a}$ ${sym}${u} en ${nom} (${u}).`,
            type: 'mcq',
            options: opts,
            answer: good,
            correctIndex: opts.indexOf(good),
            hint1: "Rappel : kilo = mille ($10^3$), méga = million ($10^6$), milli = millième ($10^{-3}$)...",
            solution: `Le préfixe **${p.name}** correspond à $10^{${p.e}}$, donc $${a}$ ${sym}${u} $= ${a} \\times 10^{${p.e}}$ ${u}.`
          };
        }
        const texOf = (e) => `$10^{${e}}$`;
        const good = texOf(p.e);
        const wrongChoices = prefixes.filter(x => x.name !== p.name).map(x => texOf(x.e));
        const opts = this.shuffle([good, ...this.shuffle(wrongChoices).slice(0, 3)]);
        return {
          chapterId: 'N3',
          tier: 1,
          title: "Préfixes d'unités et puissances de 10",
          statement: `À quelle puissance de 10 correspond le préfixe **${p.name}** ?`,
          type: 'mcq',
          options: opts,
          answer: good,
          correctIndex: opts.indexOf(good),
          hint1: "Rappel : kilo = mille ($10^3$), méga = million ($10^6$), milli = millième ($10^{-3}$)...",
          solution: `Le préfixe **${p.name}** correspond à **${good}**.`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['quot_neg', 'prod_quot_comb', 'pow_pow_quot', 'same_base']);
      if (subType === 'quot_neg') {
        const n = this.randInt(-4, 7);
        const m = this.randInt(-5, 6, [n, 0]);
        const diff = n - m;
        const C = this._h3a_cnt(10, [n], [m]);
        return {
          chapterId: 'N3',
          tier: 2,
          title: "Quotient de puissances de 10 avec exposants relatifs",
          statement: `Écrire sous la forme $10^k$ :\n$$B = \\frac{10^{${n}}}{10^{${m}}}$$`,
          type: 'exact',
          answer: `10^${diff}`,
          placeholder: "Ex: 10^3",
          hint1: "Écris le quotient en comptant les facteurs $10$ : un exposant négatif les place de l'autre côté de la fraction. Attention aux signes !",
          solution: `$$B = ${C.tex}$$\n${C.expl}`
        };
      } else if (subType === 'prod_quot_comb') {
        const a = this.randInt(2, 6);
        const b = this.randInt(-4, 5, [0]);
        const c = this.randInt(-3, 4, [0]);
        const ansExp = a + b - c;
        const C = this._h3a_cnt(10, [a, b], [c]);
        return {
          chapterId: 'N3',
          tier: 2,
          title: "Produit et quotient combinés de puissances de 10",
          statement: `Écrire sous la forme d'une seule puissance de 10 : $10^n$ :\n$$E = \\frac{10^{${a}} \\times 10^{${b}}}{10^{${c}}}$$`,
          type: 'exact',
          answer: `10^${ansExp}`,
          hint1: "Compte les facteurs $10$ : un exposant négatif place les facteurs de l'autre côté de la fraction ($10^{-3} = \\dfrac{1}{10^{3}}$). Simplifie ensuite les facteurs communs au numérateur et au dénominateur.",
          solution: `$$E = ${C.tex}$$\n${C.expl}`
        };
      } else if (subType === 'pow_pow_quot') {
        const a = this.randInt(2, 4);
        const b = this.randInt(2, 3);
        const c = this.randInt(1, 5);
        const ansExp = a * b - c;
        return {
          chapterId: 'N3',
          tier: 2,
          title: "Puissance de puissance et quotient",
          statement: `Écrire sous la forme $10^k$ :\n$$F = \\frac{(10^{${a}})^{${b}}}{10^{${c}}}$$`,
          type: 'exact',
          answer: `10^${ansExp}`,
          hint1: `$(10^{${a}})^{${b}}$ est le produit de ${b} puissances égales à $10^{${a}}$ : compte ses facteurs $10$, puis simplifie ceux du dénominateur.`,
          solution: `$(10^{${a}})^{${b}}$ est le produit de ${b} puissances égales à $10^{${a}}$, soit $${a} \\times ${b} = ${a * b}$ facteurs $10$.\n$$F = \\dfrac{(10^{${a}})^{${b}}}{10^{${c}}} = ${this._h3a_cnt(10, [a * b], [c]).tex}$$\n${this._h3a_cnt(10, [a * b], [c]).expl}`
        };
      } else {
        const base = this.randChoice([2, 3, 5, 7]);
        const a = this.randInt(2, 6);
        const b = this.randInt(2, 5);
        const sum = a + b;
        return {
          chapterId: 'N3',
          tier: 2,
          title: "Produit de puissances d'un même nombre entier",
          statement: `Écrire sous la forme $${base}^k$.\n**Quelle est la valeur de l'exposant $k$ pour le calcul :**\n$$${base}^{${a}} \\times ${base}^{${b}}$$`,
          type: 'exact',
          answer: String(sum),
          hint1: `Écris les facteurs de chaque puissance, puis compte tous les facteurs $${base}$.`,
          solution: `Il y a $${a} + ${b} = ${sum}$ facteurs $${base}$ :\n$$${base}^{${a}} \\times ${base}^{${b}} = ${base}^{${sum}}, \\text{ donc } k = ${sum}$$`
        };
      }
    } else if (t === 3) {
      let a, b, c, m;
      do {
        a = this.randInt(2, 9);
        b = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 12, 15]);
        c = this.randChoice([2, 4, 5, 8]);
        m = a * b / c;
      } while (Number.isInteger(m) && m % 10 === 0 || Math.round(m * 1000) / 1000 !== m || String(m).replace('.', '').replace(/^0+/, '').length > 4);
      const p = this.randInt(2, 6);
      const q = this.randInt(-5, 2, [0]);
      const r = this.randInt(-3, 4, [0, 1]);
      const exp10 = (p + q) - r;
      let k = 0;
      let M = m;
      while (M >= 10) { M = this.roundNum(M / 10); k++; }
      while (M < 1) { M = this.roundNum(M * 10); k--; }
      const finalExp = exp10 + k;
      const fd = (x) => this.formatDecimal(x);
      const pow = (e) => `10^{${e}}`;
      const normStep = k === 0
        ? ''
        : ` = ${fd(M)} \\times ${pow(k)} \\times ${pow(exp10)}`;
      return {
        chapterId: 'N3',
        tier: 3,
        title: "Calcul scientifique type Brevet",
        statement: `Donner la notation scientifique de :\n$$C = \\frac{${a} \\times ${pow(p)} \\times ${b} \\times ${pow(q)}}{${c} \\times ${pow(r)}}$$\n*(Réponse sous la forme $a \\times 10^n$ avec $1 \\leq a < 10$ ; saisir par exemple \`2,5*10^-3\`.)*`,
        type: 'exact',
        answer: `${M}*10^${finalExp}`,
        hint1: "Regroupe d'une part les nombres décimaux et d'autre part les puissances de 10.",
        hint2: `Nombres : $\\frac{${a} \\times ${b}}{${c}} = ${fd(m)}$. Puissances : $\\frac{${pow(p)} \\times ${pow(q)}}{${pow(r)}} = 10^{${p} + (${q}) - (${r})} = ${pow(exp10)}$. Vérifie enfin que le premier facteur est compris entre 1 et 10.`,
        solution: `$$C = \\left(\\frac{${a} \\times ${b}}{${c}}\\right) \\times \\left(\\frac{${pow(p)} \\times ${pow(q)}}{${pow(r)}}\\right)$$\nNombres : $\\dfrac{${a} \\times ${b}}{${c}} = ${fd(m)}$.\nPuissances de 10 : $${this._h3a_cnt(10, [p, q], [r]).tex}$. ${this._h3a_cnt(10, [p, q], [r]).expl}\n$$C = ${fd(m)} \\times ${pow(exp10)}${normStep} = ${fd(M)} \\times ${pow(finalExp)}$$`
      };
    } else {
      const p = this.randInt(2, 4);
      const q = this.randInt(2, 3);
      const r = this.randInt(-6, -2);
      const s = this.randInt(-4, 3, [0]);
      const finalExp = p * q + r - s;
      const a = this.randChoice([2, 5, 8]);
      const b = this.randChoice([4, 6, 9]);
      const c = this.randChoice([3, 12, 15]);
      const [sN, sD] = this.simplifyFraction(a * b, c);
      const coeff = sD === 1 ? `${sN}` : `${sN}/${sD}`;
      return {
        chapterId: 'N3',
        tier: 4,
        title: "Défi Seconde : Puissances imbriquées et exposants négatifs",
        statement: `Simplifier sous la forme d'une seule puissance de 10 :\n$$D = \\frac{(10^{${p}})^{${q}} \\times 10^{${r}}}{10^{${s}}}$$`,
        type: 'exact',
        answer: `10^${finalExp}`,
        placeholder: "Ex: 10^5 ou 10^-3",
        hint1: `Commence par la puissance de puissance : $(10^{${p}})^{${q}}$ est le produit de ${q} puissances égales à $10^{${p}}$.`,
        hint2: `Garde la fraction complète : $D = \\frac{10^{${p * q}} \\times 10^{${r}}}{10^{${s}}} = \\frac{10^{${p * q + r}}}{10^{${s}}} = 10^{${p * q + r} - (${s})}$.` ,
        solution: `$(10^{${p}})^{${q}}$ est le produit de ${q} puissances égales à $10^{${p}}$, soit $${p} \\times ${q} = ${p * q}$ facteurs $10$.\n$$D = \\dfrac{(10^{${p}})^{${q}} \\times 10^{${r}}}{10^{${s}}} = ${this._h3a_cnt(10, [p * q, r], [s]).tex}$$\n${this._h3a_cnt(10, [p * q, r], [s]).expl}`
      };
    }
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_N3() {
      const a = rnd(2, 5), b = rnd(2, 4, a === 2 ? [2] : []), m = pick([12, 15, 24, 35, 48, 56]);
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'puissance de puissance', intro: `${nom()} écrit $A = (10^{${a}})^{${b}} \\times 10^{2}$ sous la forme d'une puissance de $10$.`, fausse: 2, v: { A: 10 ** (a * b + 2) },
          lignes: [`$A = (10^{${a}})^{${b}} \\times 10^{2}$`, `$A = 10^{${a + b}} \\times 10^{2}$`, `$A = 10^{${a + b + 2}}$`],
          pourquoi: `$(10^{${a}})^{${b}}$ est un produit de $${b}$ facteurs égaux à $10^{${a}}$ : les exposants se **multiplient**.`,
          correction: `$A = 10^{${a * b}} \\times 10^{2} = 10^{${a * b + 2}}$.`,
          demande: 'On écrit $A = 10^n$. Combien vaut $n$ ?', reponse: a * b + 2, cible: `${a}*${b}+2`,
          indice: 'Écris la puissance de puissance comme un produit.', indice2: 'Combien de fois écrit-on le facteur $10$ en tout ?'
        };
      }
      const e = rnd(3, 7);
      return {
        type: 'relations', sujet: 'écriture scientifique', intro: `${nom()} cherche l'écriture scientifique de $A = ${m} \\times 10^{${e}}$.`, fausse: 2, v: { A: m * 10 ** e },
        lignes: [`$${m} = ${dec(m / 10)} \\times 10$`, `$A = ${dec(m / 10)} \\times 10^{${e - 1}}$`],
        pourquoi: `On a divisé $${m}$ par $10$ : pour garder le même nombre, l'exposant doit **augmenter** de $1$.`,
        correction: `$A = ${dec(m / 10)} \\times 10 \\times 10^{${e}} = ${dec(m / 10)} \\times 10^{${e + 1}}$.`,
        demande: `L'écriture scientifique est $A = ${dec(m / 10)} \\times 10^n$. Combien vaut $n$ ?`, reponse: e + 1, cible: `${e}+1`,
        indice: 'Compare les deux écritures en revenant à l\'écriture décimale.', indice2: '$10 \\times 10^{n} = 10^{n+1}$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["N3"] = "16bca6";
