// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5G5(tier = 1, mastery = 0) {
    return this._h5_run('5G5', tier, mastery);
  },
_h5_old5G5(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['opp_side', 'perimeter', 'opp_angle', 'consec_angle']);
      if (subType === 'opp_side') {
        const L = this.randInt(4, 28);
        const quadSet = this.randChoice([
          { name: 'ABCD', side1: 'AB', side2: 'CD' },
          { name: 'ABCD', side1: 'BC', side2: 'AD' },
          { name: 'EFGH', side1: 'EF', side2: 'GH' },
          { name: 'KLMN', side1: 'KL', side2: 'MN' },
          { name: 'PQRS', side1: 'PQ', side2: 'RS' }
        ]);
        return {
          chapterId: '5G5',
          tier: 1,
          title: "Côtés opposés d'un parallélogramme",
          statement: `Dans un parallélogramme $${quadSet.name}$, on donne $${quadSet.side1} = ${L}\\text{ cm}$.\n**Quelle est la longueur du côté opposé $${quadSet.side2}$ en cm ?**`,
          type: "exact",
          answer: String(L),
          hint1: "Dans un parallélogramme, les côtés opposés ont la même longueur.",
          solution: `Les côtés opposés d'un parallélogramme sont de même longueur : $${quadSet.side2} = ${quadSet.side1} = ${L}\\text{ cm}$.`
        };
      } else if (subType === 'perimeter') {
        const a = this.randInt(4, 25);
        let b = this.randInt(3, 20);
        if (b === a) b = a + 3;
        const perim = 2 * (a + b);
        return {
          chapterId: '5G5',
          tier: 1,
          title: "Périmètre d'un parallélogramme",
          statement: `Dans un parallélogramme $EFGH$, les côtés consécutifs mesurent $EF = ${a}\\text{ cm}$ et $FG = ${b}\\text{ cm}$.\n**Quel est le périmètre du parallélogramme en cm ?**`,
          type: "exact",
          answer: String(perim),
          hint1: "Les côtés opposés ont la même longueur : $\\mathcal{P} = 2 \\times (\\text{somme de deux côtés consécutifs})$.",
          solution: `$$\\mathcal{P} = 2 \\times (${a} + ${b}) = 2 \\times ${a + b} = ${perim}\\text{ cm}$$`
        };
      } else if (subType === 'opp_angle') {
        let angleA = this.randInt(25, 155);
        if (angleA === 90) angleA = 85;
        return {
          chapterId: '5G5',
          tier: 1,
          title: "Angles opposés d'un parallélogramme",
          statement: `Dans un parallélogramme $ABCD$, l'angle $\\widehat{A}$ mesure $${angleA}^\\circ$.\n**Quelle est la mesure de l'angle opposé $\\widehat{C}$ en degrés ?**`,
          type: "exact",
          answer: String(angleA),
          hint1: "Dans un parallélogramme, les angles opposés ont la même mesure.",
          solution: `Les angles opposés sont égaux : $\\widehat{C} = \\widehat{A} = ${angleA}^\\circ$.`
        };
      } else {
        let angleA = this.randInt(25, 155);
        if (angleA === 90) angleA = 75;
        const angleB = 180 - angleA;
        return {
          chapterId: '5G5',
          tier: 1,
          title: "Angles consécutifs d'un parallélogramme",
          statement: `Dans un parallélogramme $ABCD$, l'angle $\\widehat{A}$ mesure $${angleA}^\\circ$.\n**Quelle est la mesure de l'angle consécutif $\\widehat{B}$ en degrés ?**`,
          type: "exact",
          answer: String(angleB),
          hint1: "Dans un parallélogramme, deux angles consécutifs sont supplémentaires ($180^\\circ$).",
          solution: `$$\\widehat{B} = 180^\\circ - ${angleA}^\\circ = ${angleB}^\\circ$$`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['area_direct', 'height_from_area', 'base_from_area']);
      const b = this.randInt(4, 25);
      const h = this.randInt(3, 16);
      const aire = b * h;
      if (subType === 'area_direct') {
        return {
          chapterId: '5G5',
          tier: 2,
          title: "Aire d'un parallélogramme",
          statement: `Un parallélogramme a pour base $b = ${b}\\text{ cm}$ et pour hauteur correspondante $h = ${h}\\text{ cm}$.\n**Calculer son aire en $\\text{cm}^2$ :**`,
          type: "exact",
          answer: String(aire),
          hint1: "Formule : $\\text{Aire} = \\text{base} \\times \\text{hauteur}$.",
          solution: `$$\\text{Aire} = b \\times h = ${b} \\times ${h} = ${aire}\\text{ cm}^2$$`
        };
      } else if (subType === 'height_from_area') {
        return {
          chapterId: '5G5',
          tier: 2,
          title: "Hauteur d'un parallélogramme connaissant son aire",
          statement: `Un parallélogramme a une aire de $${aire}\\text{ cm}^2$ et une base $b = ${b}\\text{ cm}$.\n**Quelle est sa hauteur relative $h$ en cm ?**`,
          type: "exact",
          answer: String(h),
          hint1: "Formule inverse : $h = \\frac{\\text{Aire}}{\\text{base}}$.",
          solution: `$$h = \\frac{${aire}}{${b}} = ${h}\\text{ cm}$$`
        };
      } else {
        return {
          chapterId: '5G5',
          tier: 2,
          title: "Base d'un parallélogramme connaissant son aire",
          statement: `Un parallélogramme a une aire de $${aire}\\text{ cm}^2$ et une hauteur $h = ${h}\\text{ cm}$.\n**Quelle est la longueur de sa base $b$ en cm ?**`,
          type: "exact",
          answer: String(b),
          hint1: "Formule inverse : $b = \\frac{\\text{Aire}}{\\text{hauteur}}$.",
          solution: `$$b = \\frac{${aire}}{${h}} = ${b}\\text{ cm}$$`
        };
      }
    } else if (t === 3) {
      const L = this.shuffle('ABCDEFGHIJKLMNPRSTUVZ'.split('')).slice(0, 4), [P1, P2, P3, P4] = L, Q = L.join('');
      const dec = () => (this.randInt(30, 120) / 10).toString().replace('.', '{,}');
      const x = dec(), y = dec();
      const ang = this.randChoice([`\\widehat{${P1}${P2}${P3}}`, `\\widehat{${P2}${P3}${P4}}`, `\\widehat{${P3}${P4}${P1}}`, `\\widehat{${P4}${P1}${P2}}`]);
      const NC = "On ne peut pas conclure";
      const cases = [
        { st: `$${Q}$ est un parallélogramme dont les diagonales $[${P1}${P3}]$ et $[${P2}${P4}]$ mesurent toutes les deux $${x}$ cm.`, a: "Un rectangle", s: `Les diagonales du parallélogramme $${Q}$ ont la même longueur : c'est un **rectangle** (rien n'indique qu'elles soient perpendiculaires, donc on ne peut pas affirmer que c'est un carré).` },
        { st: `$${Q}$ est un parallélogramme dont les diagonales $(${P1}${P3})$ et $(${P2}${P4})$ sont perpendiculaires.`, a: "Un losange", s: `Les diagonales du parallélogramme $${Q}$ sont perpendiculaires : c'est un **losange** (rien n'indique qu'elles aient la même longueur).` },
        { st: `$${Q}$ est un parallélogramme tel que $${P1}${P2} = ${P2}${P3} = ${x}$ cm.`, a: "Un losange", s: `$[${P1}${P2}]$ et $[${P2}${P3}]$ sont deux côtés **consécutifs** de même longueur ; dans un parallélogramme, les côtés opposés sont aussi égaux, donc les quatre côtés mesurent $${x}$ cm : c'est un **losange**.` },
        { st: `$${Q}$ est un parallélogramme tel que $${ang} = 90°$.`, a: "Un rectangle", s: `Un parallélogramme qui possède un angle droit a ses quatre angles droits (deux angles consécutifs sont supplémentaires) : $${Q}$ est un **rectangle**.` },
        { st: `$${Q}$ est un parallélogramme dont les diagonales sont perpendiculaires et mesurent toutes les deux $${x}$ cm.`, a: "Un carré", s: `Diagonales perpendiculaires : c'est un losange ; diagonales de même longueur : c'est un rectangle. À la fois losange et rectangle, $${Q}$ est un **carré**.` },
        { st: `$${Q}$ est un rectangle tel que $${P1}${P2} = ${P2}${P3} = ${x}$ cm.`, a: "Un carré", s: `Un rectangle qui a deux côtés consécutifs de même longueur a ses quatre côtés égaux : c'est aussi un losange, donc $${Q}$ est un **carré**.` },
        { st: `$${Q}$ est un losange tel que $${ang} = 90°$.`, a: "Un carré", s: `Un losange est un parallélogramme : avec un angle droit, il a ses quatre angles droits. C'est donc aussi un rectangle : $${Q}$ est un **carré**.` },
        { st: `$${Q}$ est un losange dont les diagonales $[${P1}${P3}]$ et $[${P2}${P4}]$ mesurent toutes les deux $${x}$ cm.`, a: "Un carré", s: `Un losange est un parallélogramme ; ses diagonales ont la même longueur, c'est donc aussi un rectangle : $${Q}$ est un **carré**.` },
        { st: `$${Q}$ est un rectangle dont les diagonales $(${P1}${P3})$ et $(${P2}${P4})$ sont perpendiculaires.`, a: "Un carré", s: `Un rectangle est un parallélogramme ; ses diagonales sont perpendiculaires, c'est donc aussi un losange : $${Q}$ est un **carré**.` },
        { st: `$${Q}$ est un parallélogramme tel que $${P1}${P2} = ${P3}${P4} = ${x}$ cm et $${P2}${P3} = ${P4}${P1} = ${y}$ cm.`, a: NC, s: `$[${P1}${P2}]$ et $[${P3}${P4}]$ sont des côtés **opposés**, de même que $[${P2}${P3}]$ et $[${P4}${P1}]$ : dans tout parallélogramme, les côtés opposés ont la même longueur. Ces données n'apportent rien : **on ne peut pas conclure** que $${Q}$ est un rectangle, un losange ou un carré.` },
        { st: `$${Q}$ est un parallélogramme de centre $O$ tel que $O${P1} = O${P3} = ${x}$ cm.`, a: NC, s: `Dans tout parallélogramme, les diagonales se coupent en leur milieu, donc $O${P1} = O${P3}$ est toujours vrai. Rien n'est dit sur l'autre diagonale : **on ne peut pas conclure**.` },
        { st: `$${Q}$ est un parallélogramme tel que $(${P1}${P2})$ est parallèle à $(${P3}${P4})$.`, a: NC, s: `Dans tout parallélogramme, les côtés opposés sont parallèles : cette donnée n'apporte rien, **on ne peut pas conclure**.` }
      ];
      const c = this.randChoice(cases);
      const opts = this.shuffle(["Un losange", "Un rectangle", "Un carré", NC]);
      return {
        chapterId: '5G5',
        tier: 3,
        title: "Caractérisation des quadrilatères particuliers (5ème)",
        statement: `${c.st}\n**Quelle est la conclusion la plus précise que l'on peut en tirer ?**`,
        type: "mcq",
        options: opts,
        answer: c.a,
        correctIndex: opts.indexOf(c.a),
        hint1: "Repère si la donnée porte sur les côtés, les angles ou les diagonales, et si elle est déjà vraie pour tout parallélogramme.",
        solution: c.s
      };
    } else {
      const challengeType = this.randChoice(['rect_half_diag', 'rect_full_diag', 'rhombus_diag_angle', 'rhombus_same_perim']);
      if (challengeType === 'rect_half_diag') {
        const d = this.randInt(5, 25) * 2;
        return {
          chapterId: '5G5',
          tier: 4,
          title: "Défi : Diagonales d'un rectangle (5ème)",
          statement: `Dans un rectangle $ABCD$ de centre $O$, la diagonale $[AC]$ mesure $${d}\\text{ cm}$.\n**Quelle est la longueur du segment $[OB]$ en cm ?**`,
          type: "exact",
          answer: String(d / 2),
          hint1: "Les diagonales d'un rectangle ont la même longueur et se coupent en leur milieu.",
          solution: `Dans un rectangle, les diagonales sont égales ($BD = AC = ${d}\\text{ cm}$) et se coupent en leur milieu $O$ :\n$$OB = \\frac{BD}{2} = \\frac{${d}}{2} = ${d / 2}\\text{ cm}$$`
        };
      } else if (challengeType === 'rect_full_diag') {
        const half = this.randInt(4, 20);
        const full = 2 * half;
        return {
          chapterId: '5G5',
          tier: 4,
          title: "Défi : Diagonales d'un rectangle (5ème)",
          statement: `Dans un rectangle $EFGH$ de centre $O$, on a $OE = ${half}\\text{ cm}$.\n**Quelle est la longueur de la diagonale $[HF]$ en cm ?**`,
          type: "exact",
          answer: String(full),
          hint1: "Les diagonales ont la même longueur et se coupent en leur milieu, donc $HF = EG = 2 \\times OE$.",
          solution: `$$HF = EG = 2 \\times OE = 2 \\times ${half} = ${full}\\text{ cm}$$`
        };
      } else if (challengeType === 'rhombus_diag_angle') {
        return {
          chapterId: '5G5',
          tier: 4,
          title: "Défi : Diagonales d'un losange (5ème)",
          statement: `Soit $ABCD$ un losange de centre $O$.\n**Quelle est la mesure de l'angle $\\widehat{AOB}$ en degrés ?**`,
          type: "exact",
          answer: "90",
          placeholder: "Ex: 90",
          hint1: "Les diagonales d'un losange sont perpendiculaires.",
          solution: "Les diagonales d'un losange se coupent perpendiculairement, donc $\\widehat{AOB} = 90^\\circ$."
        };
      } else {
        const c = this.randInt(6, 20);
        const e = this.randInt(1, c - 3);
        const a = c + e, b = c - e, perim = 4 * c;
        return {
          chapterId: '5G5',
          tier: 4,
          title: "Défi : Losange et parallélogramme de même périmètre (5ème)",
          statement: `Le parallélogramme $EFGH$ a pour côtés consécutifs $EF = ${a}\\text{ cm}$ et $FG = ${b}\\text{ cm}$. Le losange $KLMN$ a le même périmètre que $EFGH$.\n**Quelle est la longueur d'un côté du losange en cm ?**`,
          type: "exact",
          answer: String(c),
          hint1: "Calcule d'abord le périmètre du parallélogramme, puis utilise le fait qu'un losange a quatre côtés de même longueur.",
          hint2: `Le périmètre de $EFGH$ s'écrit $2 \\times (${a} + ${b})$ : il reste à le partager entre les quatre côtés du losange.`,
          solution: `**Étape 1** : $\\mathcal{P}_{EFGH} = 2 \\times (${a} + ${b}) = 2 \\times ${a + b} = ${perim}$ cm.\n**Étape 2** : les quatre côtés du losange ont la même longueur et leur somme vaut $${perim}$ cm, donc un côté mesure $${perim} \\div 4 = ${c}$ cm.\n**Conclusion** : le côté du losange $KLMN$ mesure $${c}$ cm.`
        };
      }
    }
  },
_h5_cfg5G5() {
    const PARA = "**Parallélogramme** : ses côtés opposés sont parallèles et de même longueur, ses angles opposés ont la même mesure, deux angles consécutifs sont supplémentaires, et ses diagonales se coupent en leur milieu.";
    const AIRE = "**Aire du parallélogramme** : $\\mathcal{A} = \\text{base} \\times \\text{hauteur relative à cette base}$.";
    const QP = "**Quadrilatères particuliers** : un parallélogramme qui a un angle droit ou des diagonales de même longueur est un **rectangle** ; deux côtés consécutifs de même longueur ou des diagonales perpendiculaires, c'est un **losange** ; à la fois rectangle et losange, c'est un **carré**.";
    return {
      old: [3, 2, 1, 2],
      force1: /Caractérisation/,
      h1: [
        [/Angles consécutifs/, "Deux angles consécutifs d'un parallélogramme forment ensemble un angle plat."],
        [/Côtés opposés/, "Les côtés opposés d'un parallélogramme sont superposables."],
        [/Périmètre d'un parallélogramme/, "Le périmètre est la somme des quatre côtés ; les côtés opposés sont égaux deux à deux."],
        [/Angles opposés/, "Un parallélogramme a un centre de symétrie : les angles opposés sont symétriques l'un de l'autre."],
        [/Aire d'un parallélogramme/, "Multiplie la base par la hauteur qui lui est relative."],
        [/Base d'un parallélogramme/, "L'aire est le produit de la base par la hauteur : divise l'aire par la hauteur."],
        [/Hauteur d'un parallélogramme/, "L'aire est le produit de la base par la hauteur : divise l'aire par la base."],
        [/Caractérisation/, "Rappelle-toi quelle propriété des diagonales ou des côtés caractérise chacun des quadrilatères particuliers."],
        [/Diagonales d'un losange/, "Quelle est la position relative des diagonales d'un losange ?"],
        [/même périmètre/, "Calcule d'abord le périmètre du parallélogramme, puis utilise le fait qu'un losange a quatre côtés de même longueur."],
        [/Diagonales d'un rectangle/, "Les diagonales d'un rectangle ont la même longueur et se coupent en leur milieu."]
      ],
      h2: [
        [/même périmètre/, "**Périmètres** : un parallélogramme a pour périmètre le double de la somme de deux côtés consécutifs ; un losange a quatre côtés de même longueur, son périmètre vaut quatre fois son côté."],
        [/Aire|Base|Hauteur/, AIRE],
        [/Caractérisation|losange|rectangle/, QP]
      ],
      h2def: [PARA, AIRE, QP, QP],
      f: {
        1: ['diag_milieu', 'conv_aire'],
        2: ['diag_double', 'angles_para', 'aire_para_fig', 'conv_aire'],
        3: ['nature_quad', 'aire_para_fig', 'angle_losange', 'aire_unite'],
        4: ['perimetre_aire', 'angle_diag_losange', 'nature_quad', 'dalles']
      }
    };
  },
_h5_paraFig(dx, lab) {
    const A = [40, 160], B = [220, 160], C = [220 + dx, 50], D = [40 + dx, 50], H = [D[0], 160];
    let s = `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')} ${D.join(',')}" fill="rgba(16,185,129,0.1)" stroke="#047857" stroke-width="1.8"/>`;
    s += this._h5_ln(D[0], D[1], H[0], H[1], { dash: '5 3', stroke: '#dc2626', w: 1.6 }) + `<path d="M ${H[0] + 9} 160 L ${H[0] + 9} 151 L ${H[0]} 151" fill="none" stroke="#334155" stroke-width="1"/>`;
    s += this._h5_tx(A[0] - 10, A[1] + 6, 'A') + this._h5_tx(B[0] + 10, B[1] + 6, 'B') + this._h5_tx(C[0] + 10, C[1] - 2, 'C') + this._h5_tx(D[0] - 10, D[1] - 2, 'D') + this._h5_tx(H[0], 176, 'H', { size: 11 });
    s += this._h5_tx(130, 178, lab.base, { fill: '#047857' }) + this._h5_tx(H[0] + 26, 110, lab.h, { fill: '#dc2626' }) + this._h5_tx((B[0] + C[0]) / 2 + 30, 108, lab.side);
    return this._h5_svg(340, 190, s);
  },
_h5_gen5G5(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
    const PARA = "**Parallélogramme** : ses diagonales se coupent en leur **milieu** ; ses côtés opposés sont de même longueur ; ses angles opposés sont égaux et deux angles consécutifs sont supplémentaires.";
    const AIRE = "**Aire du parallélogramme** : $\\mathcal{A} = \\text{base} \\times \\text{hauteur relative à cette base}$ (la hauteur est perpendiculaire à la base).";
    const QP = "**Quadrilatères particuliers** : un parallélogramme qui a un angle droit ou des diagonales de même longueur est un **rectangle** ; deux côtés consécutifs de même longueur ou des diagonales perpendiculaires, c'est un **losange** ; à la fois rectangle et losange, c'est un **carré**.";
    if (fam === 'conv_aire') {
      const two = t >= 2 && Math.random() < 0.5, f = two ? 10000 : 100;
      const [gr, pe] = this.randChoice(two ? [['m', 'cm'], ['dm', 'mm']] : [['m', 'dm'], ['dm', 'cm'], ['cm', 'mm']]);
      const n = R(2, 95), desc = Math.random() < 0.5;
      const big = n / 10, small = n * (f / 10), res = desc ? small : big;
      const de = desc ? `${N(big)}\\text{ ${gr}}^2` : `${N(small)}\\text{ ${pe}}^2`;
      const vers = desc ? pe : gr;
      return this._h5_q({
        title: 'Convertir une aire',
        statement: `Compléter l'égalité (donner le nombre seul) :\n$$${de} = \\ldots\\text{ ${vers}}^2$$`,
        answer: this._h5_a(res),
        hint1: "Chaque unité d'aire vaut 100 fois l'unité immédiatement inférieure (et non 10 fois). Compte les rangs entre les deux unités.",
        hint2: two ? `Entre $\\text{${gr}}^2$ et $\\text{${pe}}^2$, il y a deux rangs : le facteur est $100 \\times 100 = 10\\,000$. Ici, on ${desc ? 'multiplie' : 'divise'} par ce facteur.` : `Entre $\\text{${gr}}^2$ et $\\text{${pe}}^2$, il y a un rang : on ${desc ? 'multiplie' : 'divise'} par $100$.`,
        solution: `**Étape 1** : de $\\text{${desc ? gr : pe}}^2$ à $\\text{${vers}}^2$, il y a ${two ? 'deux rangs' : 'un rang'} : on ${desc ? 'multiplie' : 'divise'} par $${N(f)}$.\n**Étape 2** : $${de} = ${N(res)}\\text{ ${vers}}^2$.\n**Conclusion** : le nombre manquant est $${N(res)}$.`,
        _v: { k: '5G5.conv', n, f, desc }
      });
    }
    if (fam === 'aire_unite') {
      const [u1, u2, f] = this.randChoice([['m', 'dm', 10], ['cm', 'mm', 10], ['m', 'cm', 100]]);
      const b = R(2, 12), h = f === 100 ? 5 * R(4, 30) : R(3, 15);
      const conv = b * f, res = conv * h;
      return this._h5_q({
        title: "Aire d'un parallélogramme : changer d'unité",
        statement: `Un parallélogramme a une base de $${b}$ ${u1} et une hauteur relative à cette base de $${h}$ ${u2}.\n**Quelle est son aire, en $\\text{${u2}}^2$ ?**`,
        answer: String(res),
        hint1: "La base et la hauteur ne sont pas dans la même unité : convertis d'abord la base dans l'unité de la hauteur.",
        hint2: `$${b}$ ${u1} $= ${N(conv)}$ ${u2}.`,
        solution: `**Étape 1** : $${b}\\text{ ${u1}} = ${N(conv)}\\text{ ${u2}}$.\n**Étape 2** : $\\mathcal{A} = ${N(conv)} \\times ${h} = ${N(res)}\\text{ ${u2}}^2$.\n**Conclusion** : l'aire est $${N(res)}\\text{ ${u2}}^2$.`,
        _v: { k: '5G5.unit', b, h, f }
      });
    }
    if (fam === 'dalles') {
      const b = R(2, 9), h = R(2, 6), c = this.randChoice([10, 20, 25, 50]);
      const aCm = b * h * 10000, aDalle = c * c, nb = aCm / aDalle;
      return this._h5_q({
        title: 'Défi : carreler un parallélogramme',
        statement: `Une terrasse a la forme d'un parallélogramme de base $${b}$ m et de hauteur relative à cette base $${h}$ m. On la recouvre de dalles carrées de $${c}$ cm de côté, et on considère que les morceaux découpés sont réutilisés.\n**Combien de dalles faut-il ?**`,
        answer: String(nb),
        hint1: "Calcule l'aire de la terrasse et l'aire d'une dalle dans la même unité, puis divise.",
        hint2: `L'aire d'une dalle est $${c} \\times ${c} = ${N(aDalle)}\\text{ cm}^2$.`,
        solution: `**Étape 1** : aire de la terrasse : $${b} \\times ${h} = ${b * h}\\text{ m}^2$, soit $${N(aCm)}\\text{ cm}^2$ car $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$.\n**Étape 2** : aire d'une dalle : $${c} \\times ${c} = ${N(aDalle)}\\text{ cm}^2$.\n**Étape 3** : $${N(aCm)} \\div ${N(aDalle)} = ${N(nb)}$.\n**Conclusion** : il faut $${N(nb)}$ dalles.`,
        _v: { k: '5G5.dal', b, h, c }
      });
    }
    if (fam === 'diag_milieu' || fam === 'diag_double') {
      const d = R(3, 12) + this.randChoice([0, 0.5]), dbl = fam === 'diag_double';
      return this._h5_q({
        title: dbl ? 'Diagonales du parallélogramme (longueur totale)' : 'Diagonales du parallélogramme (moitié)',
        statement: dbl ? `$EFGH$ est un parallélogramme de centre $O$, et $OF = ${N(d)}$ cm.\n**Quelle est la longueur de la diagonale $[FH]$ (en cm) ?**` : `$EFGH$ est un parallélogramme de centre $O$, et la diagonale $[EG]$ mesure $${N(2 * d)}$ cm.\n**Quelle est la longueur $OE$ (en cm) ?**`,
        answer: this._h5_a(dbl ? 2 * d : d),
        hint1: 'Où se trouve le centre $O$ sur chacune des diagonales ?',
        hint2: PARA,
        solution: dbl ? `Les diagonales se coupent en leur milieu, donc $O$ est le milieu de $[FH]$ : $FH = 2 \\times ${N(d)} = ${N(2 * d)}$ cm.` : `Les diagonales se coupent en leur milieu, donc $O$ est le milieu de $[EG]$ : $OE = ${N(2 * d)} \\div 2 = ${N(d)}$ cm.`,
        _v: { k: '5G5.diag', d, dbl }
      });
    }
    if (fam === 'angles_para') {
      const a = R(35, 145, [90]);
      return this._h5_q({
        title: 'Angles d\'un parallélogramme',
        statement: `$ABCD$ est un parallélogramme tel que $\\widehat{DAB} = ${a}°$.\n**Quelle est la mesure de l'angle $\\widehat{ADC}$ (en degrés) ?**`,
        answer: String(180 - a),
        hint1: 'Les angles $\\widehat{DAB}$ et $\\widehat{ADC}$ sont-ils opposés ou consécutifs ?',
        hint2: PARA,
        solution: `$\\widehat{DAB}$ et $\\widehat{ADC}$ sont deux angles consécutifs (ils ont en commun le côté $[AD]$), donc ils sont supplémentaires :\n$\\widehat{ADC} = 180° - ${a}° = ${180 - a}°$.`,
        _v: { k: '5G5.sup', a }
      });
    }
    if (fam === 'aire_para_fig') {
      const b = R(4, 12), h = R(3, 8), side = h + R(1, 3), dx = R(30, 70);
      return this._h5_q({
        title: 'Aire d\'un parallélogramme sur une figure',
        statement: `Sur la figure (qui n'est pas en vraie grandeur), $ABCD$ est un parallélogramme avec $AB = ${b}$ cm, $BC = ${side}$ cm et $DH = ${h}$ cm.\n**Quelle est l'aire de $ABCD$ (en cm²) ?**\n${this._h5_paraFig(dx, { base: `${b} cm`, h: `${h} cm`, side: `${side} cm` })}`,
        answer: String(b * h),
        hint1: 'Repère la hauteur tracée et la base à laquelle elle est perpendiculaire ; le côté oblique ne sert pas.',
        hint2: AIRE,
        solution: `**Étape 1** : $[DH]$ est la hauteur relative à la base $[AB]$.\n**Étape 2** : $\\mathcal{A} = AB \\times DH = ${b} \\times ${h} = ${b * h}$.\n**Conclusion** : l'aire est $${b * h}$ cm² (et non $${b} \\times ${side}$ : $BC$ n'est pas une hauteur).`,
        _v: { k: '5G5.aire', b, h }
      });
    }
    if (fam === 'nature_quad') {
      const ty = this.randChoice(['quelconque', 'rectangle', 'losange', 'carré']), c1 = R(3, 9), c2 = c1 + R(1, 4), d1 = R(5, 12), d2 = d1 + R(1, 4);
      let data;
      if (ty === 'quelconque') data = `$\\widehat{ABC} = ${this.randChoice([R(50, 80), R(100, 130)])}°$ et $AB = ${c1}$ cm, $BC = ${c2}$ cm`;
      if (ty === 'rectangle') data = this.randChoice([`$AC = BD = ${c2 + R(1, 3)}$ cm et $AB = ${c1}$ cm (avec $AB \\neq BC$)`, `$\\widehat{ABC} = 90°$ et $AB = ${c1}$ cm, $BC = ${c2}$ cm`]);
      if (ty === 'losange') data = this.randChoice([`$AB = BC = ${c1}$ cm et $\\widehat{ABC} = ${this.randChoice([R(50, 80), R(100, 130)])}°$`, `ses diagonales sont perpendiculaires et $AC = ${d1}$ cm, $BD = ${d2}$ cm`]);
      if (ty === 'carré') data = this.randChoice([`$AB = BC = ${c1}$ cm et $AC = BD$`, `ses diagonales sont perpendiculaires et de même longueur`, `$\\widehat{ABC} = 90°$ et $AB = BC = ${c1}$ cm`]);
      const NM = { quelconque: 'Un parallélogramme (ni rectangle, ni losange)', rectangle: 'Un rectangle (non carré)', losange: 'Un losange (non carré)', 'carré': 'Un carré' };
      return this._h5_mcq({
        title: 'Nature d\'un parallélogramme',
        statement: `$ABCD$ est un **parallélogramme** tel que : ${data}.\n**Quelle est la nature la plus précise de $ABCD$ ?**`,
        hint1: 'Examine les données une par une : concernent-elles un angle, les côtés consécutifs ou les diagonales ? Chacune peut faire de $ABCD$ un quadrilatère particulier.',
        hint2: QP,
        solution: ty === 'quelconque' ? `Les côtés consécutifs n'ont pas la même longueur (pas un losange) et il n'y a ni angle droit ni diagonales de même longueur (pas un rectangle).\n**Conclusion** : ${NM[ty].toLowerCase()}.` : ty === 'rectangle' ? `Un parallélogramme ayant un angle droit ou des diagonales de même longueur est un rectangle ; ses côtés consécutifs sont différents, ce n'est donc pas un carré.\n**Conclusion** : ${NM[ty].toLowerCase()}.` : ty === 'losange' ? `Un parallélogramme ayant deux côtés consécutifs égaux ou des diagonales perpendiculaires est un losange ; ses diagonales n'ont pas la même longueur, ce n'est donc pas un carré.\n**Conclusion** : ${NM[ty].toLowerCase()}.` : `Les données font de $ABCD$ à la fois un rectangle et un losange.\n**Conclusion** : c'est un carré.`,
        _v: { k: '5G5.nat', ty }
      }, NM[ty], Object.keys(NM).filter(k => k !== ty).map(k => NM[k]));
    }
    if (fam === 'angle_losange') {
      const a = R(40, 140, [90]);
      return this._h5_q({
        title: 'Angles d\'un losange',
        statement: `$KLMN$ est un losange tel que $\\widehat{NKL} = ${a}°$.\n**Quelle est la mesure de l'angle $\\widehat{KLM}$ (en degrés) ?**`,
        answer: String(180 - a),
        hint1: 'Un losange est un parallélogramme particulier : les angles $\\widehat{NKL}$ et $\\widehat{KLM}$ sont-ils opposés ou consécutifs ?',
        hint2: 'Un losange est un parallélogramme : deux angles consécutifs sont **supplémentaires** et deux angles opposés sont **égaux**.',
        solution: `Le losange est un parallélogramme ; $\\widehat{NKL}$ et $\\widehat{KLM}$ sont consécutifs (côté commun $[KL]$), donc supplémentaires :\n$\\widehat{KLM} = 180° - ${a}° = ${180 - a}°$.`,
        _v: { k: '5G5.sup', a }
      });
    }
    if (fam === 'perimetre_aire') {
      const a = R(4, 12), b = R(4, 12), h = R(2, a - 1), P = 2 * (a + b);
      return this._h5_q({
        title: 'Défi : du périmètre à l\'aire',
        statement: `$ABCD$ est un parallélogramme de périmètre $${P}$ cm, avec $AB = ${a}$ cm. La hauteur relative au côté $[BC]$ mesure $${h}$ cm.\n**Quelle est l'aire de $ABCD$ (en cm²) ?**`,
        answer: String(b * h),
        hint1: 'Commence par trouver la longueur $BC$ grâce au périmètre, puis utilise la hauteur relative à $[BC]$.',
        hint2: "**Parallélogramme** : les côtés opposés sont de même longueur, donc $\\mathcal{P} = 2 \\times (AB + BC)$. **Aire** : base × hauteur relative à cette base.",
        solution: `**Étape 1** : $AB + BC = ${P} \\div 2 = ${P / 2}$, donc $BC = ${P / 2} - ${a} = ${b}$ cm.\n**Étape 2** : $\\mathcal{A} = BC \\times h = ${b} \\times ${h} = ${b * h}$.\n**Conclusion** : l'aire est $${b * h}$ cm².`,
        _v: { k: '5G5.pa', P, a, h }
      });
    }
    const a = 2 * R(20, 70, [45]);
    return this._h5_q({
      title: 'Défi : angle et diagonale d\'un losange',
      statement: `$ABCD$ est un losange tel que $\\widehat{DAB} = ${a}°$.\n**Quelle est la mesure de l'angle $\\widehat{ABD}$ (en degrés) ?**`,
      answer: String((180 - a) / 2),
      hint1: 'Regarde le triangle $ABD$ : que peut-on dire des côtés $[AB]$ et $[AD]$ d\'un losange ?',
      hint2: "Un losange a ses quatre côtés de même longueur. Dans un triangle isocèle, les angles à la base sont égaux ; la somme des angles d'un triangle vaut $180°$.",
      solution: `**Étape 1** : $AB = AD$ (côtés du losange), donc le triangle $ABD$ est isocèle en $A$.\n**Étape 2** : ses angles à la base sont égaux : $\\widehat{ABD} = \\widehat{ADB} = \\dfrac{180° - ${a}°}{2} = ${(180 - a) / 2}°$.\n**Conclusion** : $\\widehat{ABD} = ${(180 - a) / 2}°$.`,
      _v: { k: '5G5.los', a }
    });
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5G5() {
      const a = rnd(3, 9), b = rnd(3, 9, [a]);
      return {
        type: 'relations', sujet: 'diagonales d\'un parallélogramme', intro: `$ABCD$ est un parallélogramme de centre $O$, avec $AC = ${2 * a}$ cm et $BD = ${2 * b}$ cm. ${nom()} cherche $OB$.`, fausse: 2, v: { OA: a, OC: a, OB: b, OD: b, AC: 2 * a, BD: 2 * b },
        lignes: [{ t: `$O$ est le milieu de $[AC]$, donc $OA = ${a}$ cm.`, c: `OA = ${a}` }, { t: 'Les diagonales d\'un parallélogramme ont la même longueur, donc $OB = OA$.', c: 'OB = OA' }, `$OB = ${a}$`],
        pourquoi: 'Les diagonales d\'un parallélogramme se coupent en leur milieu, mais elles n\'ont la même longueur que si c\'est un rectangle.',
        correction: `$O$ est aussi le milieu de $[BD]$ : $OB = ${2 * b} \\div 2 = ${b}$ cm.`,
        demande: 'Combien mesure $OB$, en centimètres ?', reponse: b, cible: 'OB',
        indice: 'Compare les données $AC$ et $BD$ avec ce qui est affirmé.', indice2: 'Quelle propriété des diagonales est vraie pour tous les parallélogrammes ?'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y) => `<circle cx="${R(x)}" cy="${R(y)}" r="3.4" fill="${INK}"/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_5G5(tier) {
      if (tier > 2) return null;
      const a = rnd(3, 9), b = rnd(2, 8, [a]);
      const P = { A: [35, 135], B: [185, 135], C: [245, 35], D: [95, 35] }, O = [140, 85];
      const base = `<polygon points="${P.A} ${P.B} ${P.C} ${P.D}" fill="${BLUE}" fill-opacity="0.08" stroke="${INK}" stroke-width="2"/>`
        + T(24, 146, 'A') + T(196, 146, 'B') + T(256, 32, 'C') + T(84, 30, 'D');
      if (tier === 1) {
        const versMoitie = Math.random() < 0.5, d = pick(['AC', 'BD']), m = d[0], L1 = d === 'AC' ? a : b;
        const fig = svg(280, 160, `Parallélogramme ABCD de centre O. ${versMoitie ? `${d} = ${2 * L1} cm` : `O${m} = ${L1} cm`}.`, base + L(...P.A, ...P.C, { c: d === 'AC' ? RED : INK }) + L(...P.B, ...P.D, { c: d === 'BD' ? RED : INK }) + dot(...O) + T(140, 108, 'O')
          + T(140, 155, versMoitie ? `${d} = ${2 * L1} cm` : `O${m} = ${L1} cm`, { s: 13, c: RED }));
        return exo({
          title: 'Diagonales d\'un parallélogramme sur une figure', skill: 'Utiliser le centre d\'un parallélogramme',
          statement: `${fig}$ABCD$ est un parallélogramme de centre $O$. Combien mesure $${versMoitie ? `O${m}` : d}$, en centimètres ?`, answer: String(versMoitie ? L1 : 2 * L1),
          hint1: 'Que représente le point $O$ pour chaque diagonale ?', hint2: 'Les diagonales d\'un parallélogramme se coupent en leur milieu.',
          solution: versMoitie ? `$O$ est le milieu de $[${d}]$ : $O${m} = ${2 * L1} \\div 2 = ${L1}$ cm.` : `$O$ est le milieu de $[${d}]$ : $${d} = 2 \\times ${L1} = ${2 * L1}$ cm.`
        });
      }
      const x = rnd(48, 72), v = pick(['B', 'C', 'D']);
      const fig = svg(280, 160, `Parallélogramme ABCD. Angle A : ${x} degrés.`, base + `<path d="M 65 135 A 30 30 0 0 0 ${R(35 + 30 * Math.cos(Math.atan2(100, 60)))} ${R(135 - 30 * Math.sin(Math.atan2(100, 60)))}" fill="none" stroke="${RED}" stroke-width="2"/>` + T(84, 122, `${x}°`, { s: 13, c: RED }));
      return exo({
        title: 'Angles d\'un parallélogramme sur une figure', skill: 'Calculer les angles d\'un parallélogramme',
        statement: `${fig}$ABCD$ est un parallélogramme (la figure n'est pas à l'échelle). Combien mesure l'angle de sommet $${v}$, en degrés ?`, answer: String(v === 'C' ? x : 180 - x),
        hint1: `L'angle de sommet $${v}$ est-il opposé à celui de sommet $A$, ou voisin ?`, hint2: 'Deux angles opposés sont égaux ; deux angles qui se suivent ont pour somme $180^\\circ$.',
        solution: v === 'C' ? `$C$ est le sommet opposé à $A$ : les deux angles sont égaux, et l'angle mesure $${x}^\\circ$.` : `$A$ et $${v}$ sont deux sommets qui se suivent : la somme des angles est $180^\\circ$, et $180 - ${x} = ${180 - x}^\\circ$.`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5G5"] = "4b2ba2";
