// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5N2(tier = 1, mastery = 0) {
    return this._h5_run('5N2', tier, mastery);
  },
_h5_old5N2(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['two_neg', 'pos_neg_easy', 'opposites', 'opp_def', 'zero_dist', 'compare_rel']);
      if (subType === 'two_neg') {
        const a = this.randInt(2, 25);
        const b = this.randInt(2, 25);
        const ans = -(a + b);
        return {
          chapterId: '5N2',
          tier: 1,
          title: "Addition de deux nombres relatifs négatifs",
          statement: `Calculer la somme de deux nombres de même signe :\n$$S = (-${a}) + (-${b})$$`,
          type: "exact",
          answer: String(ans),
          hint1: "Pour additionner deux nombres négatifs, on garde le signe '-' et on additionne les distances à zéro.",
          solution: `$$S = -(${a} + ${b}) = ${ans}$$`
        };
      } else if (subType === 'pos_neg_easy') {
        const isPosFirst = Math.random() < 0.5;
        const pos = this.randInt(5, 30);
        const neg = this.randInt(2, 25);
        const ans = pos - neg;
        return {
          chapterId: '5N2',
          tier: 1,
          title: "Addition d'un nombre positif et d'un nombre négatif",
          statement: isPosFirst
            ? `Calculer la somme suivante :\n$$S = ${pos} + (-${neg})$$`
            : `Calculer la somme suivante :\n$$S = (-${neg}) + ${pos}$$`,
          type: "exact",
          answer: String(ans),
          hint1: "Ajouter un nombre négatif revient à reculer sur la droite graduée : cela équivaut à soustraire sa distance à zéro.",
          solution: isPosFirst
            ? `$$S = ${pos} - ${neg} = ${ans}$$`
            : `$$S = (-${neg}) + ${pos} = ${pos} - ${neg} = ${ans}$$`
        };
      } else if (subType === 'opposites') {
        const a = this.randInt(3, 40);
        return {
          chapterId: '5N2',
          tier: 1,
          title: "Somme de deux nombres opposés",
          statement: `Calculer la somme suivante :\n$$S = (-${a}) + (+${a})$$`,
          type: "exact",
          answer: "0",
          placeholder: "Ex: 0",
          hint1: "Deux nombres opposés ont des signes contraires et la même distance à zéro. Leur somme est toujours nulle.",
          solution: `$$(-${a}) + (+${a}) = 0$$\nLa somme de deux nombres opposés est toujours égale à $0$.`
        };
      } else if (subType === 'opp_def') {
        const isNeg = Math.random() < 0.5;
        const n = this.randInt(3, 50);
        const numStr = isNeg ? `-${n}` : `+${n}`;
        const ans = isNeg ? String(n) : `-${n}`;
        return {
          chapterId: '5N2',
          tier: 1,
          title: "Opposé d'un nombre relatif",
          statement: `**Quel est l'opposé du nombre relatif $${numStr}$ ?**`,
          type: "exact",
          answer: ans,
          hint1: "Deux nombres opposés ont la même distance à zéro mais des signes contraires.",
          solution: `L'opposé de $${numStr}$ est **$${ans}$** car $(${numStr}) + (${ans}) = 0$.`
        };
      } else if (subType === 'zero_dist') {
        const x = this.randInt(2, 40);
        const y = x + this.randInt(1, 25);
        const [p, q] = Math.random() < 0.5 ? [x, y] : [y, x];
        const ans = `$-${x} > -${y}$, car $-${x}$ est le plus proche de zéro`;
        const opts = this.shuffle([
          ans,
          `$-${x} < -${y}$, car $-${x}$ est le plus proche de zéro`,
          `$-${y} > -${x}$, car $-${y}$ est le plus loin de zéro`,
          `$-${x} < -${y}$, car $${x} < ${y}$`
        ]);
        return {
          chapterId: '5N2',
          tier: 1,
          title: "Comparaison à l'aide de la distance à zéro",
          statement: `On compare les nombres négatifs $-${p}$ et $-${q}$.\n**Quelle affirmation est juste ?**`,
          type: "mcq",
          options: opts,
          answer: ans,
          correctIndex: opts.indexOf(ans),
          hint1: "Place les deux nombres sur une droite graduée : le plus proche de zéro est-il à gauche ou à droite de l'autre ?",
          solution: `Les distances à zéro sont $${x}$ et $${y}$, et $${x} < ${y}$ : $-${x}$ est le plus proche de zéro, donc le plus à droite sur la droite graduée. Ainsi, $-${x} > -${y}$.`
        };
      } else {
        const isTwoNeg = Math.random() < 0.6;
        let n1, n2;
        if (isTwoNeg) {
          n1 = -this.randInt(2, 35);
          do { n2 = -this.randInt(2, 35); } while (n1 === n2);
        } else {
          n1 = -this.randInt(1, 30);
          n2 = this.randInt(1, 30);
        }
        const maxVal = Math.max(n1, n2);
        const minVal = Math.min(n1, n2);
        const askMax = Math.random() < 0.5;
        const target = askMax ? maxVal : minVal;
        const label = askMax ? "le plus grand" : "le plus petit";
        const n1Str = n1 > 0 ? `+${n1}` : `${n1}`;
        const n2Str = n2 > 0 ? `+${n2}` : `${n2}`;
        const targetStr = target > 0 ? `+${target}` : `${target}`;
        const opts = [`$${n1Str}$`, `$${n2Str}$`];
        return {
          chapterId: '5N2',
          tier: 1,
          title: `Comparaison de nombres relatifs (${label})`,
          statement: `Entre les deux nombres relatifs $${n1Str}$ et $${n2Str}$ :\n**Quel est le nombre ${label} ?**`,
          type: "mcq",
          options: opts,
          answer: `$${targetStr}$`,
          correctIndex: opts.indexOf(`$${targetStr}$`),
          hint1: isTwoNeg
            ? "Entre deux nombres négatifs, le plus grand est celui qui est le plus proche de zéro (la plus petite distance à zéro)."
            : "Tout nombre positif est toujours strictement supérieur à tout nombre négatif.",
          solution: `Sur la droite graduée, $${minVal} < ${maxVal}$.\nLe nombre ${label} est donc **$${targetStr}$**.`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['neg_dominant', 'pos_dominant', 'sub_easy', 'trou']);
      if (subType === 'neg_dominant') {
        const a = this.randInt(7, 35);
        const b = this.randInt(2, a - 1);
        const ans = -a + b;
        return {
          chapterId: '5N2',
          tier: 2,
          title: "Addition de signes contraires (résultat négatif)",
          statement: `Calculer la somme suivante :\n$$S = (-${a}) + ${b}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Le nombre négatif ($-${a}$) a la plus grande distance à zéro ($${a} > ${b}$). Le résultat est donc négatif : $-(${a} - ${b})$.`,
          solution: `$$(-${a}) + ${b} = -(${a} - ${b}) = ${ans}$$`
        };
      } else if (subType === 'pos_dominant') {
        const a = this.randInt(3, 25);
        const b = a + this.randInt(3, 25);
        const ans = -a + b;
        return {
          chapterId: '5N2',
          tier: 2,
          title: "Addition de signes contraires (résultat positif)",
          statement: `Calculer la somme suivante :\n$$S = (-${a}) + ${b}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Le nombre positif ($${b}$) a la plus grande distance à zéro ($${b} > ${a}$). Le résultat est positif : $${b} - ${a}$.`,
          solution: `$$(-${a}) + ${b} = ${b} - ${a} = ${ans}$$`
        };
      } else if (subType === 'sub_easy') {
        const a = this.randInt(2, 25);
        const diff = this.randInt(3, 25);
        const b = a + diff;
        const ans = -diff;
        return {
          chapterId: '5N2',
          tier: 2,
          title: "Soustraction simple aboutissant à un nombre négatif",
          statement: `Calculer la différence suivante :\n$$D = ${a} - ${b}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Comme $${a} < ${b}$, le résultat est négatif : $-(${b} - ${a})$.`,
          solution: `$$D = ${a} - ${b} = -(${b} - ${a}) = ${ans}$$`
        };
      } else {
        const a = this.randInt(3, 25);
        const ans = this.randInt(-15, 25);
        const b = -a + ans;
        return {
          chapterId: '5N2',
          tier: 2,
          title: "Compléter une égalité avec un nombre relatif",
          statement: `Trouver le nombre manquant $x$ qui vérifie l'égalité :\n$$(-${a}) + x = ${b}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Pour trouver $x$, calcule $${b} - (-${a}) = ${b} + ${a}$.`,
          solution: `$$x = ${b} - (-${a}) = ${b} + ${a} = ${ans}$$`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['sub_neg', 'sub_pos_from_neg', 'sub_two_neg', 'sum_three']);
      if (subType === 'sub_neg') {
        const a = this.randInt(2, 30);
        const b = this.randInt(3, 30);
        const ans = a + b;
        return {
          chapterId: '5N2',
          tier: 3,
          title: "Soustraction d'un nombre négatif : $a - (-b)$",
          statement: `Calculer la différence suivante :\n$$D = ${a} - (-${b})$$`,
          type: "exact",
          answer: String(ans),
          hint1: "Soustraire un nombre relatif revient à ajouter son opposé : $a - (-b) = a + b$.",
          solution: `$$D = ${a} - (-${b}) = ${a} + ${b} = ${ans}$$`
        };
      } else if (subType === 'sub_pos_from_neg') {
        const a = this.randInt(3, 25);
        const b = this.randInt(4, 25);
        const ans = -a - b;
        return {
          chapterId: '5N2',
          tier: 3,
          title: "Soustraction d'un nombre positif à un négatif : $(-a) - b$",
          statement: `Calculer la différence suivante :\n$$D = (-${a}) - ${b}$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Soustraire $${b}$ revient à ajouter $-${b}$ : $(-${a}) + (-${b})$.`,
          solution: `$$D = (-${a}) - ${b} = (-${a}) + (-${b}) = -(${a} + ${b}) = ${ans}$$`
        };
      } else if (subType === 'sub_two_neg') {
        const a = this.randInt(3, 30);
        const b = this.randInt(3, 30);
        const ans = -a + b;
        return {
          chapterId: '5N2',
          tier: 3,
          title: "Soustraction de deux nombres négatifs : $(-a) - (-b)$",
          statement: `Calculer la différence suivante :\n$$D = (-${a}) - (-${b})$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Transforme la soustraction en addition de l'opposé : $(-${a}) + (+${b})$.`,
          solution: `$$D = (-${a}) - (-${b}) = (-${a}) + ${b} = ${ans}$$`
        };
      } else {
        const a = this.randInt(2, 25);
        const b = this.randInt(2, 25);
        const c = this.randInt(2, 25);
        const ans = -a + b - c;
        return {
          chapterId: '5N2',
          tier: 3,
          title: "Enchaînement d'additions et soustractions de relatifs",
          statement: `Calculer la valeur de la somme algébrique :\n$$E = (-${a}) + ${b} - (+${c})$$`,
          type: "exact",
          answer: String(ans),
          hint1: `Effectue les calculs de gauche à droite : commence par $(-${a}) + ${b} = ${-a + b}$.`,
          solution: `1. Première somme : $(-${a}) + ${b} = ${-a + b}$.\n2. Soustraction finale :\n$$E = (${-a + b}) - ${c} = ${ans}$$`
        };
      }
    } else {
      const a = this.randChoice([-30, -25, -20, -15, 15, 20, 25, 30, 35, 40]);
      const x1 = this.randInt(5, 22);
      const x2 = this.randInt(4, 20);
      const x3 = this.randInt(3, 18, [x1 - x2]);
      const valCrochet = -x1 + x2 + x3;
      const c = this.randChoice([-20, -15, -12, -10, 10, 12, 15, 20]);
      const ans = a - valCrochet + c;
      const cStr = c < 0 ? `+ (${c})` : `- (-${c})`;
      const expr = `${a < 0 ? `(${a})` : a} - [(-${x1}) + ${x2} - (-${x3})] ${cStr}`;
      const stepCrochet = `(-${x1}) + ${x2} + ${x3} = ${valCrochet}`;
      const stepFinal = `${a < 0 ? `(${a})` : a} - (${valCrochet}) ${cStr} = ${ans}`;
      return {
        chapterId: '5N2',
        tier: 4,
        title: "Défi : Chaîne de calculs de relatifs avec crochets",
        statement: `Calculer la valeur exacte de l'expression numérique :\n$$A = ${expr}$$`,
        type: "exact",
        answer: String(ans),
        hint1: "Étape 1 : Calcule d'abord la valeur entre crochets en transformant toutes les soustractions en additions d'opposés.\nÉtape 2 : Effectue la suite d'additions de gauche à droite.",
        solution: `1. Calcul de l'intérieur des crochets :\n$$${stepCrochet}$$\n2. Remplacement et calcul final :\n$$A = ${stepFinal}$$`
      };
    }
  },
_h5_cfg5N2() {
    const ADD = "**Addition de deux relatifs** : de même signe, on garde le signe et on additionne les distances à zéro ; de signes contraires, on prend le signe de celui qui a la plus grande distance à zéro et on soustrait les distances à zéro.";
    const SUB = "**Soustraire un nombre relatif, c'est ajouter son opposé** : $a - b = a + (\\text{opposé de } b)$.";
    return {
      old: [4, 3, 2, 1],
      force1: /opposés|Comparaison/,
      h1: [
        [/Comparaison.*grand/, "Place mentalement les deux nombres sur une droite graduée : le plus grand est le plus à droite."],
        [/Comparaison.*petit/, "Place mentalement les deux nombres sur une droite graduée : le plus petit est le plus à gauche."],
        [/Opposé/, "L'opposé d'un nombre a la même distance à zéro, mais le signe contraire."],
        [/négatifs$/, "Les deux nombres sont négatifs : le résultat garde ce signe."],
        [/opposés/, "Que remarques-tu sur les deux nombres : même distance à zéro, signes contraires ?"],
        [/positif et d'un nombre négatif/, "Ajouter un nombre négatif revient à reculer sur la droite graduée."],
        [/résultat positif/, "Compare les distances à zéro : c'est le nombre positif qui « l'emporte »."],
        [/résultat négatif/, "Compare les distances à zéro : c'est le nombre négatif qui « l'emporte »."],
        [/Compléter une égalité/, "Pour trouver le terme manquant d'une somme, on soustrait le terme connu au résultat."],
        [/Soustraction simple/, "Le nombre soustrait est plus grand que le premier : le résultat sera négatif."],
        [/\(-a\) - b/, "Transforme la soustraction en addition de l'opposé, puis additionne deux nombres de même signe."],
        [/a - \(-b\)/, "Soustraire un nombre négatif revient à ajouter son opposé, qui est positif."],
        [/Enchaînement/, "Transforme chaque soustraction en addition de l'opposé, puis calcule de gauche à droite."],
        [/\(-a\) - \(-b\)/, "Transforme la soustraction en addition de l'opposé avant de calculer."],
        [/crochets/, "Calcule d'abord l'intérieur des crochets, puis transforme les soustractions en additions de l'opposé."]
      ],
      h2: [
        [/Comparaison/, "**Comparer des relatifs** : un nombre positif est plus grand que tout nombre négatif ; entre deux négatifs, le plus grand est celui qui a la plus petite distance à zéro."],
        [/opposés/, "**Deux nombres opposés** ont la même distance à zéro et des signes contraires : sur la droite graduée, ajouter l'un puis l'autre revient à faire un aller-retour depuis l'origine."],
        [/Opposé/, "**Deux nombres opposés** ont la même distance à zéro et des signes contraires (ils sont symétriques par rapport à l'origine)."],
        [/Soustraction|Enchaînement|crochets/, SUB],
        [/Compléter/, "Si $a + x = b$, alors $x = b - a$ (et soustraire, c'est ajouter l'opposé)."]
      ],
      h2def: [ADD, ADD, ADD, ADD],
      f: {
        1: ['lire_abscisse', 'ranger_min'],
        2: ['coord_lire', 'abscisse_pas', 'compter_inf'],
        3: ['temperature', 'somme_regroupe', 'coord_point'],
        4: ['compte', 'trou_sous', 'carre_magique']
      }
    };
  },
_h5_gen5N2(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x), P = x => this._h5_p(x);
    const ADD = "**Addition de deux relatifs** : de même signe, on garde le signe et on additionne les distances à zéro ; de signes contraires, on prend le signe de celui qui a la plus grande distance à zéro et on soustrait les distances à zéro.";
    if (fam === 'lire_abscisse' || fam === 'abscisse_pas') {
      const step = fam === 'lire_abscisse' ? 1 : this.randChoice([0.5, 2, 5]);
      const k = R(3, 7), start = -k * step, n = 10;
      let i; do { i = R(0, n); } while (i === k || Math.abs(i - k) === 1 && fam === 'abscisse_pas');
      const lab = fam === 'lire_abscisse' ? [k, k + 1] : [k, k + 2];
      const val = start + i * step;
      return this._h5_q({
        title: fam === 'lire_abscisse' ? "Lire l'abscisse d'un point" : "Lire une abscisse (trouver le pas)",
        statement: `Sur la droite graduée ci-dessous, **quelle est l'abscisse du point $A$ ?**\n${this._h5_axis(start, step, n, lab, [{ name: 'A', i }])}`,
        answer: this._h5_a(val),
        hint1: fam === 'lire_abscisse' ? "Repère l'origine (zéro), puis compte les graduations jusqu'au point A, en tenant compte du sens." : "Commence par trouver la valeur d'une graduation à partir des deux nombres écrits, puis compte à partir de zéro.",
        hint2: "**Repérage** : sur une droite graduée, les nombres positifs sont à droite de l'origine, les négatifs à gauche ; l'abscisse d'un point est le nombre relatif qui lui correspond.",
        solution: `**Étape 1** : une graduation vaut $${N(step)}$.\n**Étape 2** : le point $A$ est à $${Math.abs(i - k)}$ graduation${Math.abs(i - k) > 1 ? 's' : ''} ${i < k ? 'à gauche' : 'à droite'} de l'origine, soit à ${step === 1 || Math.abs(i - k) === 1 ? `$${N(Math.abs(val))}$` : `$${Math.abs(i - k)} \\times ${N(step)} = ${N(Math.abs(val))}$`} de zéro.\n**Conclusion** : l'abscisse de $A$ est $${N(val)}$.`,
        _v: { k: '5N2.axis', start, step, i }
      });
    }
    if (fam === 'ranger_min') {
      const vals = new Set(); while (vals.size < 4) vals.add(this.randChoice([R(-15, 15), R(-150, 150) / 10]));
      const L = [...vals], mx = Math.random() < 0.5;
      const ans = mx ? Math.max(...L) : Math.min(...L);
      return this._h5_q({
        title: mx ? 'Le plus grand de quatre relatifs' : 'Le plus petit de quatre relatifs',
        statement: `On considère les nombres : $${L.map(N).join(' \\; ; \\; ')}$.\n**Quel est le plus ${mx ? 'grand' : 'petit'} de ces nombres ?**`,
        answer: this._h5_a(ans),
        hint1: mx ? "Cherche d'abord parmi les nombres positifs (s'il y en a) : ce sont les plus grands." : "Cherche d'abord parmi les nombres négatifs (s'il y en a) : ce sont les plus petits.",
        hint2: "**Comparer des relatifs** : tout positif est plus grand que tout négatif ; entre deux négatifs, le plus petit est celui qui a la plus grande distance à zéro.",
        solution: `**Étape 1** : rangement dans l'ordre croissant : $${[...L].sort((a, b) => a - b).map(N).join(' < ')}$.\n**Conclusion** : le plus ${mx ? 'grand' : 'petit'} est $${N(ans)}$.`,
        _v: { k: '5N2.minmax', L, mx }
      });
    }
    if (fam === 'coord_lire') {
      let x, y; do { x = R(-5, 5); y = R(-5, 5); } while (x === 0 || y === 0 || x === y);
      return this._h5_q({
        title: "Lire les coordonnées d'un point",
        statement: `Dans le repère ci-dessous, **quelles sont les coordonnées du point $M$ ?** (écrire sous la forme $(x;y)$)\n${this._h5_grid(5, [{ name: 'M', x, y }])}`,
        answer: `(${x};${y})`,
        hint1: "Descends (ou monte) verticalement jusqu'à l'axe horizontal pour lire l'abscisse, puis horizontalement jusqu'à l'axe vertical pour l'ordonnée.",
        hint2: "**Coordonnées** : on écrit d'abord l'**abscisse** (axe horizontal), puis l'**ordonnée** (axe vertical) : $M(x ; y)$.",
        solution: `**Étape 1** : abscisse (lecture sur l'axe horizontal) : $${x}$.\n**Étape 2** : ordonnée (lecture sur l'axe vertical) : $${y}$.\n**Conclusion** : $M(${x} ; ${y})$.`,
        _v: { k: '5N2.coord', x, y }
      });
    }
    if (fam === 'coord_point') {
      let x, y; do { x = R(-5, 5); y = R(-5, 5); } while (x === 0 || y === 0 || Math.abs(x) === Math.abs(y));
      const cand = [[x, y], [y, x], [-x, y], [x, -y]], names = this.shuffle(['E', 'F', 'G', 'H']);
      const pts = cand.map((c, i) => ({ name: names[i], x: c[0], y: c[1] }));
      return this._h5_mcq({
        title: 'Retrouver un point à partir de ses coordonnées',
        statement: `**Quel point du repère a pour coordonnées $(${x} ; ${y})$ ?**\n${this._h5_grid(5, pts)}`,
        hint1: "Le premier nombre se lit sur l'axe horizontal, le second sur l'axe vertical. Attention aux signes.",
        hint2: "**Coordonnées** $(x ; y)$ : $x$ est l'abscisse (horizontal), $y$ l'ordonnée (vertical). Abscisse négative : à gauche de l'origine ; ordonnée négative : en dessous.",
        solution: `On part de l'origine, on se déplace de $${x}$ horizontalement (${x > 0 ? 'vers la droite' : 'vers la gauche'}) puis de $${y}$ verticalement (${y > 0 ? 'vers le haut' : 'vers le bas'}).\n**Conclusion** : c'est le point $${names[0]}$. (Les autres points correspondent à des erreurs classiques : coordonnées inversées ou signe oublié.)`,
        _v: { k: '5N2.pt', x, y, pts }
      }, names[0], names.slice(1));
    }
    if (fam === 'compter_inf') {
      const L = []; while (L.length < 6) { const v = this.randChoice([R(-12, 12), R(-99, 99) / 10]); if (!L.includes(v)) L.push(v); }
      const k = R(-5, 2), cnt = L.filter(v => v < k).length;
      return this._h5_q({
        title: 'Comparer à un nombre donné',
        statement: `Parmi les nombres $${L.map(N).join(' \\; ; \\; ')}$, **combien sont strictement inférieurs à $${N(k)}$ ?**`,
        answer: String(cnt),
        hint1: `Imagine la droite graduée : les nombres strictement inférieurs à $${N(k)}$ sont ceux situés à sa gauche.`,
        hint2: "**Comparer des relatifs** : entre deux négatifs, le plus petit est celui qui a la plus grande distance à zéro ; tout négatif est inférieur à tout positif.",
        solution: `Nombres strictement inférieurs à $${N(k)}$ : ${cnt ? L.filter(v => v < k).map(v => `$${N(v)}$`).join(', ') : 'aucun'}.\n**Conclusion** : il y en a $${cnt}$.`,
        _v: { k: '5N2.cnt', L, kk: k }
      });
    }
    if (fam === 'temperature') {
      const v = R(0, 2), a = -R(2, 15), b = R(1, 14), c = R(3, 12);
      if (v === 0) return this._h5_q({
        title: 'Problème : écart de températures',
        statement: `Un matin d'hiver, le thermomètre indique $${a}$ °C à 7 h et $${b}$ °C à 15 h.\n**De combien de degrés la température a-t-elle augmenté ?**`,
        answer: String(b - a),
        hint1: "L'écart entre deux valeurs se calcule par une différence : valeur d'arrivée moins valeur de départ.",
        hint2: "**Soustraire un nombre relatif, c'est ajouter son opposé** : $a - (-b) = a + b$.",
        solution: `**Étape 1** : écart $= ${b} - (${a})$.\n**Étape 2** : $${b} - (${a}) = ${b} + ${-a} = ${b - a}$.\n**Conclusion** : la température a augmenté de $${b - a}$ °C.`,
        _v: { k: '5N2.temp', v, a, b }
      });
      if (v === 1) return this._h5_q({
        title: 'Problème : baisse de température',
        statement: `Il fait $${b}$ °C à 18 h. Pendant la nuit, la température baisse de $${b + c}$ °C.\n**Quelle température (en °C) fait-il au lever du jour ?**`,
        answer: String(-c),
        hint1: 'Une baisse se traduit par une soustraction (ou l\'ajout d\'un nombre négatif).',
        hint2: ADD,
        solution: `**Étape 1** : $${b} - ${b + c} = ${b} + (${-(b + c)})$.\n**Étape 2** : signes contraires, la distance à zéro de $${-(b + c)}$ est la plus grande : résultat négatif, $-(${b + c} - ${b}) = ${-c}$.\n**Conclusion** : il fait $${-c}$ °C.`,
        _v: { k: '5N2.temp', v, a: b, b: b + c }
      });
      const alt = R(2, 9) * 100, prof = R(1, 9) * 10;
      return this._h5_q({
        title: 'Problème : altitudes',
        statement: `Un randonneur est au sommet d'une colline d'altitude $${alt}$ m. Un plongeur explore une grotte sous-marine à l'altitude $${-prof}$ m (sous le niveau de la mer).\n**Quelle est la différence d'altitude entre les deux (en m) ?**`,
        answer: String(alt + prof),
        hint1: "Calcule la différence entre l'altitude la plus haute et la plus basse.",
        hint2: "**Soustraire un nombre relatif, c'est ajouter son opposé** : $a - (-b) = a + b$.",
        solution: `**Étape 1** : différence $= ${alt} - (${-prof})$.\n**Étape 2** : $= ${alt} + ${prof} = ${alt + prof}$.\n**Conclusion** : la différence d'altitude est de $${alt + prof}$ m.`,
        _v: { k: '5N2.temp', v, a: -prof, b: alt }
      });
    }
    if (fam === 'somme_regroupe') {
      const L = this.shuffle([-R(2, 19), R(2, 19), -R(2, 19), R(2, 19), -R(2, 19)]);
      const s = L.reduce((x, y) => x + y, 0), pos = L.filter(x => x > 0), neg = L.filter(x => x < 0);
      const sp = pos.reduce((x, y) => x + y, 0), sn = neg.reduce((x, y) => x + y, 0);
      const expr = L.map((x, i) => (i === 0 ? N(x) : `+ ${P(x)}`)).join(' ');
      return this._h5_q({
        title: 'Somme de plusieurs relatifs',
        statement: `Calculer astucieusement :\n$$S = ${expr}$$`,
        answer: String(s),
        hint1: 'Regroupe d\'un côté les nombres positifs, de l\'autre les nombres négatifs.',
        hint2: ADD,
        solution: `**Étape 1** : positifs : $${pos.join(' + ')} = ${sp}$.\n**Étape 2** : négatifs : $${neg.map(P).join(' + ')} = ${sn}$.\n**Étape 3** : $S = ${sp} + ${P(sn)} = ${s}$.\n**Conclusion** : $S = ${s}$.`,
        _v: { k: '5N2.sum', L }
      });
    }
    if (fam === 'compte') {
      const s = R(5, 30) * 10, d1 = R(5, 25) * 10, d2 = R(3, 20) * 10, v = R(2, 15) * 10, f = s - d1 - d2 + v;
      return this._h5_q({
        title: 'Problème : solde d\'un compte',
        statement: `Le compte d'une association affiche un solde de $${s}$ €. On paie une facture de $${d1}$ €, puis une autre de $${d2}$ €, et on reçoit un don de $${v}$ €.\n**Quel est le nouveau solde (en €) ?** (un solde négatif s'écrit avec le signe −)`,
        answer: String(f),
        hint1: 'Traduis chaque opération par l\'ajout d\'un nombre relatif : dépense = nombre négatif, recette = nombre positif.',
        hint2: ADD,
        solution: `**Étape 1** : $${s} + (${-d1}) + (${-d2}) + ${v}$.\n**Étape 2** : dépenses : $(${-d1}) + (${-d2}) = ${-(d1 + d2)}$ ; recettes : $${s} + ${v} = ${s + v}$.\n**Étape 3** : $${s + v} + (${-(d1 + d2)}) = ${f}$.\n**Conclusion** : le nouveau solde est de $${f}$ €.`,
        _v: { k: '5N2.compte', s, d1, d2, v }
      });
    }
    if (fam === 'trou_sous') {
      const a = R(-15, 15), x = R(-15, 15, [0]), b = a - x;
      return this._h5_q({
        title: 'Trouver le nombre manquant (soustraction)',
        statement: `Quel nombre relatif $x$ vérifie l'égalité :\n$$${N(a)} - x = ${N(b)}$$`,
        answer: String(x),
        hint1: `On enlève $x$ à $${N(a)}$ et on obtient $${N(b)}$ : $x$ est donc l'écart entre ces deux nombres. Pense à vérifier ta réponse.`,
        hint2: "Si $a - x = b$, alors $x = a - b$. **Soustraire un relatif, c'est ajouter son opposé.**",
        solution: b === 0
          ? `**Étape 1** : on enlève $x$ à $${N(a)}$ et on obtient $0$ : $x$ est donc égal à $${N(a)}$ lui-même.\n**Vérification** : $${N(a)} - ${P(x)} = 0$.\n**Conclusion** : $x = ${x}$.`
          : `**Étape 1** : $x = ${N(a)} - ${P(b)}$.\n**Étape 2** : $x = ${N(a)} + ${P(-b)} = ${x}$.\n**Vérification** : $${N(a)} - ${P(x)} = ${N(b)}$.\n**Conclusion** : $x = ${x}$.`,
        _v: { k: '5N2.trou', a, b }
      });
    }
    const base = this.randChoice([[2, 7, 6, 9, 5, 1, 4, 3, 8], [6, 1, 8, 7, 5, 3, 2, 9, 4], [4, 9, 2, 3, 5, 7, 8, 1, 6]]);
    const off = this.randChoice([9, 11, 13, 15]), g = base.map(v => 2 * v - off), S = 30 - 3 * off;
    const h1 = this.randChoice([0, 2, 6, 8]), h2 = this.randChoice([1, 3, 5, 7].filter(i => Math.floor(i / 3) !== Math.floor(h1 / 3) && i % 3 !== h1 % 3));
    const cell = i => (i === h1 ? '$x$' : i === h2 ? '$\\dots$' : `$${N(g[i])}$`);
    const tab = `| | | |\n|:-:|:-:|:-:|\n| ${cell(0)} | ${cell(1)} | ${cell(2)} |\n| ${cell(3)} | ${cell(4)} | ${cell(5)} |\n| ${cell(6)} | ${cell(7)} | ${cell(8)} |`;
    const row = Math.floor(h1 / 3), others = [0, 1, 2].map(c => row * 3 + c).filter(i => i !== h1);
    const full = [0, 1, 2].map(r => [r * 3, r * 3 + 1, r * 3 + 2]).find(rw => !rw.includes(h1) && !rw.includes(h2));
    return this._h5_q({
      title: 'Carré magique de relatifs',
      statement: `Dans ce carré magique, les sommes des nombres de chaque ligne, de chaque colonne et de chaque diagonale sont égales.\n\n${tab}\n\n**Quelle est la valeur de $x$ ?**`,
      answer: String(g[h1]),
      hint1: 'Commence par calculer la somme « magique » à l\'aide d\'une ligne complète, puis utilise la ligne qui contient $x$.',
      hint2: ADD,
      solution: `**Étape 1** : somme magique (ligne complète) : $${full.map(i => P(g[i])).join(' + ')} = ${S}$.\n**Étape 2** : sur la ligne de $x$ : $x + ${P(g[others[0]])} + ${P(g[others[1]])} = ${S}$, et $${P(g[others[0]])} + ${P(g[others[1]])} = ${g[others[0]] + g[others[1]]}$.\n**Étape 3** : ${g[others[0]] + g[others[1]] === 0 ? `les deux autres nombres de la ligne sont opposés et s'annulent, donc $x = ${S}$.` : `$x = ${S} - ${P(g[others[0]] + g[others[1]])} = ${g[h1]}$.`}\n**Conclusion** : $x = ${g[h1]}$.`,
      _v: { k: '5N2.magic', g: g.map((v, i) => (i === h1 || i === h2 ? null : v)), h1 }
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
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const NOMBRE = 'Quel est le résultat juste ?';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5N2() {
      const a = rnd(6, 15), b = rnd(2, 5), c = rnd(3, 9);
      if (Math.random() < 0.5) {
        return {
          type: 'calcul', sujet: 'additionner des relatifs', intro: calculDe(), fausse: 3,
          lignes: [`$-${a} + ${b} - (-${c})$`, `$= -${a} + ${b} + ${c}$`, `$= -${a + b} + ${c}$`, `$= ${c - a - b}$`],
          pourquoi: `Les signes de $-${a}$ et de $+${b}$ sont contraires : on soustrait les distances à zéro, $-${a} + ${b} = -${a - b}$.`,
          correction: `$-${a - b} + ${c} = ${c - a + b}$.`,
          demande: NOMBRE, reponse: c - a + b,
          indice: 'Place chaque étape sur une droite graduée.', indice2: 'Partir de $-' + a + '$ et avancer vers la droite : le résultat est-il plus grand ou plus petit ?'
        };
      }
      return {
        type: 'calcul', sujet: 'soustraire un relatif', intro: calculDe(), fausse: 2,
        lignes: [`$${b} - (-${c}) - ${a}$`, `$= ${b} - ${c} - ${a}$`, `$= ${b - c} - ${a}$`, `$= ${b - c - a}$`],
        pourquoi: `Soustraire $-${c}$, c'est ajouter son opposé : $- (-${c}) = + ${c}$.`,
        correction: `$${b} + ${c} - ${a} = ${b + c - a}$.`,
        demande: NOMBRE, reponse: b + c - a,
        indice: 'Que devient une soustraction quand on la remplace par une addition ?', indice2: 'Soustraire un nombre revient à ajouter son opposé.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5N2"] = "4b2ba2";
