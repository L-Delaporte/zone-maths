// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5P1(tier = 1, mastery = 0) {
    return this._h5_run('5P1', tier, mastery);
  },
_h5_curve(pts, gx, gy, xLab, yLab, xMax, yMax, nuage = false) {
    const L = 46, T = 16, Wp = 270, Hp = 170, X = x => L + (x / xMax) * Wp, Y = y => T + Hp - (y / yMax) * Hp;
    let s = '';
    for (let x = 0; x <= xMax + 1e-9; x += gx) s += this._h5_ln(X(x), T, X(x), T + Hp, { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 }) + this._h5_tx(X(x), T + Hp + 14, this._h5_a(x), { size: 10, weight: 500 });
    for (let y = 0; y <= yMax + 1e-9; y += gy) s += this._h5_ln(L, Y(y), L + Wp, Y(y), { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 }) + this._h5_tx(L - 5, Y(y) + 4, this._h5_a(y), { anchor: 'end', size: 10, weight: 500 });
    s += this._h5_ln(L, T + Hp, L + Wp + 8, T + Hp, { w: 1.6 }) + this._h5_ln(L, T + Hp, L, T - 6, { w: 1.6 });
    if (nuage) s += pts.map(p => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3.5" fill="#2563eb"/>`).join('');
    else s += `<polyline points="${pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`;
    s += this._h5_tx(L + Wp + 4, T + Hp + 28, xLab, { anchor: 'end', size: 10 }) + this._h5_tx(4, 10, yLab, { anchor: 'start', size: 10 });
    return this._h5_svg(L + Wp + 14, T + Hp + 34, s, 360);
  },
_h5_old5P1(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['coeff', 'line2', 'line1', 'is_prop']);
      const ctx = this.randChoice([
        { l1: 'Masse de pommes (kg)', l2: 'Prix (€)', coef: '€ par kg', intro: 'Le prix payé est proportionnel à la masse de pommes achetée.' },
        { l1: 'Nombre de classeurs', l2: 'Prix (€)', coef: '€ par classeur', intro: 'Le prix payé est proportionnel au nombre de classeurs achetés.' },
        { l1: 'Nombre de places de cinéma', l2: 'Prix (€)', coef: '€ par place', intro: 'Le prix payé est proportionnel au nombre de places achetées.' },
        { l1: 'Nombre de paquets', l2: 'Nombre de biscuits', coef: 'biscuits par paquet', intro: 'Tous les paquets contiennent le même nombre de biscuits.' },
        { l1: 'Durée (min)', l2: "Volume d'eau (L)", coef: 'L par minute', intro: "Un robinet coule avec un débit constant : le volume d'eau recueilli est proportionnel à la durée." },
        { l1: "Durée d'impression (min)", l2: 'Nombre de pages', coef: 'pages par minute', intro: 'Une imprimante imprime toujours au même rythme.' },
        { l1: 'Volume de peinture (L)', l2: 'Surface peinte (m²)', coef: 'm² par litre', intro: 'La surface peinte est proportionnelle au volume de peinture utilisé.' }
      ]);
      const table = (c, xs, ys) => `| ${c.l1} | ${xs.map(v => `$${v}$`).join(' | ')} |\n|:-:|${xs.map(() => ':-:').join('|')}|\n| ${c.l2} | ${ys.map(v => `$${v}$`).join(' | ')} |`;
      if (subType === 'coeff') {
        const k = this.randInt(3, 9);
        const x = this.randInt(2, 7);
        const x2 = this.randInt(2, 9, [x]);
        const xa = Math.min(x, x2), xb = Math.max(x, x2);
        const ya = xa * k, yb = xb * k;
        return {
          chapterId: '5P1',
          tier: 1,
          title: "Coefficient de proportionnalité",
          statement: `${ctx.intro}\n\n${table(ctx, [xa, xb], [ya, yb])}\n\n**Quel est le coefficient de proportionnalité pour passer de la première ligne à la deuxième (en ${ctx.coef}) ?**`,
          type: "exact",
          answer: String(k),
          hint1: "Le coefficient est le nombre par lequel on multiplie une valeur de la première ligne pour obtenir la valeur de la deuxième ligne, dans la même colonne.",
          hint2: `Prends la première colonne et cherche le nombre manquant : $${xa} \\times \\dots = ${ya}$.`,
          solution: `Dans la première colonne : $${ya} \\div ${xa} = ${k}$.\nOn vérifie avec la deuxième colonne : $${yb} \\div ${xb} = ${k}$.\n**Conclusion** : le coefficient de proportionnalité vaut $${k}$ ${ctx.coef}.`
        };
      } else if (subType === 'line2') {
        const k = this.randInt(3, 8);
        const x = this.randInt(4, 9);
        const x0 = this.randInt(1, 3);
        const y = x * k;
        return {
          chapterId: '5P1',
          tier: 1,
          title: "Calculer une valeur dans un tableau de proportionnalité",
          statement: `${ctx.intro} Le coefficient de proportionnalité vaut $${k}$ ${ctx.coef}.\n\n${table(ctx, [x0, x], [x0 * k, '?'])}\n\n**Quel nombre doit remplacer le point d'interrogation ?**`,
          type: "exact",
          answer: String(y),
          hint1: "Le coefficient indique par quel nombre multiplier une valeur de la première ligne pour obtenir la valeur correspondante de la deuxième ligne.",
          hint2: `Applique-le à la colonne incomplète : $${x} \\times \\dots$.`,
          solution: `On multiplie la valeur de la première ligne par le coefficient :\n$$${x} \\times ${k} = ${y}$$\n**Conclusion** : il faut écrire $${y}$ à la place du point d'interrogation.`
        };
      } else if (subType === 'line1') {
        const k = this.randInt(3, 8);
        const x = this.randInt(3, 8);
        const x0 = this.randInt(1, 2);
        const y = x * k;
        return {
          chapterId: '5P1',
          tier: 1,
          title: "Retrouver la valeur de départ dans un tableau",
          statement: `${ctx.intro} Le coefficient de proportionnalité vaut $${k}$ ${ctx.coef}.\n\n${table(ctx, [x0, '?'], [x0 * k, y])}\n\n**Quel nombre doit remplacer le point d'interrogation ?**`,
          type: "exact",
          answer: String(x),
          hint1: "Pour remonter de la deuxième ligne à la première, effectue l'opération inverse de la multiplication.",
          hint2: `Cherche le nombre manquant : $\\dots \\times ${k} = ${y}$.`,
          solution: `On divise la valeur de la deuxième ligne par le coefficient :\n$$${y} \\div ${k} = ${x}$$\n**Conclusion** : il faut écrire $${x}$ à la place du point d'interrogation.`
        };
      } else {
        const rel = this.randChoice([
          { l1: 'Masse de pommes (kg)', l2: 'Prix (€)', intro: 'Sur un marché, un vendeur affiche les prix suivants pour des pommes.' },
          { l1: 'Nombre de classeurs', l2: 'Prix (€)', intro: 'Une papeterie affiche les prix suivants pour des classeurs.' },
          { l1: 'Nombre de places', l2: 'Prix (€)', intro: 'Un cinéma affiche les tarifs suivants.' },
          { l1: 'Durée (min)', l2: "Volume d'eau (L)", intro: "On a relevé le volume d'eau recueilli sous un robinet." },
          { l1: 'Durée (min)', l2: 'Nombre de pages imprimées', intro: 'On a relevé le nombre de pages imprimées par une imprimante.' }
        ]);
        const k = this.randInt(3, 6);
        const n1 = this.randInt(2, 5);
        const n2 = this.randInt(3, 7, [n1]);
        const isProp = Math.random() > 0.5;
        const m2 = isProp ? n2 * k : n2 * k + this.randChoice([-2, -1, 1, 2]);
        const m1 = n1 * k;
        const [a, b, c, d] = n1 < n2 ? [n1, m1, n2, m2] : [n2, m2, n1, m1];
        const actualProp = a * d === b * c;
        const correctOpt = actualProp ? "Oui, c'est un tableau de proportionnalité" : "Non, ce n'est pas un tableau de proportionnalité";
        const opts = ["Oui, c'est un tableau de proportionnalité", "Non, ce n'est pas un tableau de proportionnalité"];
        return {
          chapterId: '5P1',
          tier: 1,
          title: "Reconnaître un tableau de proportionnalité",
          statement: `${rel.intro}\n\n${table(rel, [a, c], [b, d])}\n\n**Ce tableau est-il un tableau de proportionnalité ?**`,
          type: "mcq",
          options: opts,
          answer: correctOpt,
          correctIndex: opts.indexOf(correctOpt),
          hint1: "Calcule, dans chaque colonne, le quotient du nombre de la deuxième ligne par celui de la première, puis compare les résultats.",
          hint2: `Commence par la première colonne : $${b} \\div ${a}$. Fais de même avec la deuxième colonne.`,
          solution: `Calcul des quotients :\n$$\\frac{${b}}{${a}} ${this.eqOrApprox(b, a)} \\quad \\text{et} \\quad \\frac{${d}}{${c}} ${this.eqOrApprox(d, c)}$$\nComme ces quotients ${actualProp ? 'sont égaux' : 'ne sont pas égaux'}, **il ${actualProp ? "s'agit bien" : "ne s'agit pas"} d'un tableau de proportionnalité**.`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['apples', 'recipe', 'fuel', 'scale']);
      if (subType === 'apples') {
        const a = this.randInt(2, 5);
        const b = this.randInt(4, 9) * a;
        const c = this.randInt(3, 8, [a]);
        const d = (b * c) / a;
        return {
          chapterId: '5P1',
          tier: 2,
          title: "Quatrième proportionnelle dans un tableau",
          statement: `Le prix de $${a}\\text{ kg}$ de pommes est de $${b}$ €.\n**Quel est le prix de $${c}\\text{ kg}$ de ces mêmes pommes ?**`,
          type: "exact",
          answer: String(d),
          hint1: "Calcule d'abord le prix d'un kilogramme, puis celui de la quantité demandée.",
          hint2: `Le prix d'un kilogramme s'obtient par $${b} \\div ${a}$. Il reste à multiplier ce prix par $${c}$.`,
          solution: `**Étape 1** : prix d'un kilogramme : $${b} \\div ${a} = ${b / a}$ €.\n**Étape 2** : prix de $${c}\\text{ kg}$ : $${c} \\times ${b / a} = ${d}$ €.\n**Conclusion** : $${c}\\text{ kg}$ de ces pommes coûtent $${d}$ €.`
        };
      } else if (subType === 'recipe') {
        const p1 = 4;
        const p2 = this.randChoice([6, 8, 10]);
        const g1 = this.randChoice([150, 200, 250, 300]);
        const g2 = (g1 * p2) / p1;
        return {
          chapterId: '5P1',
          tier: 2,
          title: "Adaptation d'une recette (Proportionnalité)",
          statement: `Une recette de gâteau pour $${p1}\\text{ personnes}$ nécessite $${g1}\\text{ g}$ de farine.\n**Quelle masse de farine (en grammes) faut-il pour $${p2}\\text{ personnes}$ ?**`,
          type: "exact",
          answer: String(g2),
          hint1: "Calcule d'abord la quantité de farine pour une personne, puis celle pour le nombre de personnes demandé.",
          hint2: `La masse pour une personne s'obtient par $${g1} \\div ${p1}$. Il reste à multiplier ce résultat par $${p2}$.`,
          solution: `Quantité par personne : $${g1} \\div ${p1} = ${g1 / p1}\\text{ g}$.\nPour $${p2}$ personnes :\n$$m = ${g1 / p1} \\times ${p2} = ${g2}\\text{ g}$$`
        };
      } else if (subType === 'fuel') {
        const conso100 = this.randChoice([5, 6, 8]);
        const dist = this.randChoice([150, 200, 250, 300]);
        const totalFuel = (conso100 * dist) / 100;
        return {
          chapterId: '5P1',
          tier: 2,
          title: "Consommation de carburant",
          statement: `Une voiture consomme en moyenne $${conso100}\\text{ L}$ d'essence pour $100\\text{ km}$.\n**Combien de litres de carburant consommera-t-elle pour un trajet de $${dist}\\text{ km}$ ?**`,
          type: "exact",
          answer: this._h5_a(totalFuel),
          hint1: "Cherche par combien il faut multiplier $100$ km pour obtenir la distance du trajet : la consommation est multipliée par le même nombre.",
          hint2: `Le trajet représente $${dist} \\div 100 = ${this.formatDecimal(dist / 100)}$ fois $100$ km. Il reste à multiplier $${conso100}$ L par ce nombre.`,
          solution: `**Étape 1** : le trajet représente $${dist} \\div 100 = ${this.formatDecimal(dist / 100)}$ fois $100$ km.\n**Étape 2** : la consommation est proportionnelle à la distance : $${conso100} \\times ${this.formatDecimal(dist / 100)} = ${this.formatDecimal(totalFuel)}$ L.\n**Conclusion** : la voiture consommera $${this.formatDecimal(totalFuel)}$ L pour ce trajet.`
        };
      } else {
        const { lieu, ech } = this.randChoice([
          { lieu: "d'une maison", ech: 2 },
          { lieu: "d'un jardin", ech: 2 },
          { lieu: "d'un gymnase", ech: 5 },
          { lieu: "d'un parc", ech: 5 },
          { lieu: "d'un stade", ech: 10 },
          { lieu: "d'un quartier", ech: 10 }
        ]);
        const cm = this.randInt(3, 8);
        const distM = cm * ech;
        return {
          chapterId: '5P1',
          tier: 2,
          title: "Lecture d'un plan à l'échelle",
          statement: `Sur le plan ${lieu}, $1\\text{ cm}$ représente $${ech}\\text{ mètres}$ dans la réalité.\n**Quelle distance réelle en mètres est représentée par une longueur de $${cm}\\text{ cm}$ sur le plan ?**`,
          type: "exact",
          answer: String(distM),
          hint1: "Chaque centimètre du plan représente la même distance réelle : la distance réelle est proportionnelle à la longueur mesurée sur le plan.",
          hint2: `Ici, $${cm}$ cm sur le plan représentent $${cm}$ fois la distance représentée par $1$ cm : pose cette multiplication.`,
          solution: `$$D_{\\text{réelle}} = ${cm} \\times ${ech} = ${distM}\\text{ m}$$`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['pct_quantity', 'pct_discount', 'find_pct', 'pct_increase']);
      if (subType === 'pct_quantity') {
        let total, p, q2, ins, val;
        do {
          total = this.randChoice([200, 300, 400, 500, 600, 800]);
          p = this.randChoice([10, 20, 25, 30, 40, 50]);
          q2 = this.randChoice([10, 20, 25, 50]);
          ins = (total * p) / 100;
          val = (ins * q2) / 100;
        } while (!Number.isInteger(ins) || !Number.isInteger(val) || val < 2);
        const sport = this.randChoice(['le handball', 'le basket-ball', 'le badminton', "l'escalade"]);
        return {
          chapterId: '5P1',
          tier: 3,
          title: "Pourcentage d'une partie d'un effectif",
          statement: `Un collège compte $${total}$ élèves. $${p}\\%$ des élèves sont inscrits à l'association sportive, et $${q2}\\%$ des inscrits pratiquent ${sport}.\n**Combien d'élèves du collège pratiquent ${sport} à l'association sportive ?**`,
          type: "exact",
          answer: String(val),
          hint1: "Calcule d'abord le nombre d'inscrits à l'association sportive (un pourcentage de l'effectif du collège), puis prends le second pourcentage de ce nombre d'inscrits, et non de l'effectif du collège.",
          hint2: `Ici, le nombre d'inscrits est $${total} \\times \\frac{${p}}{100}$. Il restera à en prendre $${q2}\\%$.`,
          solution: `**Étape 1** : nombre d'inscrits à l'association sportive :\n$$${total} \\times \\frac{${p}}{100} = ${ins}\\text{ élèves}$$\n**Étape 2** : parmi eux, $${q2}\\%$ pratiquent ${sport} :\n$$${ins} \\times \\frac{${q2}}{100} = ${val}\\text{ élèves}$$\n**Conclusion** : $${val}$ élèves pratiquent ${sport} à l'association sportive.`
        };
      } else if (subType === 'pct_discount') {
        const p = this.randChoice([10, 20, 30, 50]);
        const prix = this.randChoice([40, 60, 80, 120]);
        const remise = (prix * p) / 100;
        const nouveauPrix = prix - remise;
        return {
          chapterId: '5P1',
          tier: 3,
          title: "Prix soldé après une réduction en pourcentage",
          statement: `Un manteau coûte initialement $${prix}$ €. Pendant les soldes, il bénéficie d'une réduction de $${p}\\%$.\n**Quel est le nouveau prix soldé du manteau en euros ?**`,
          type: "exact",
          answer: String(nouveauPrix),
          hint1: "Calcule d'abord le montant de la remise (un pourcentage du prix initial), puis retire-le du prix initial.",
          hint2: `Ici, la remise vaut $\\frac{${p}}{100} \\times ${prix}$ €. Il restera à la retirer de $${prix}$ €.`,
          solution: `1. Remise : $${prix} \\times \\frac{${p}}{100} = ${remise}$ €.\n2. Nouveau prix :\n$$P = ${prix} - ${remise} = ${nouveauPrix}\\text{ euros}$$`
        };
      } else if (subType === 'find_pct') {
        const items = [
          { num: 12, total: 24, pct: 50 },
          { num: 15, total: 60, pct: 25 },
          { num: 8, total: 40, pct: 20 },
          { num: 6, total: 60, pct: 10 },
          { num: 30, total: 120, pct: 25 },
          { num: 45, total: 90, pct: 50 }
        ];
        const item = this.randChoice(items);
        return {
          chapterId: '5P1',
          tier: 3,
          title: "Calculer un pourcentage",
          statement: `Dans un club de sport comptant $${item.total}$ adhérents, $${item.num}$ pratiquent l'athlétisme.\n**Quel est le pourcentage d'adhérents pratiquant l'athlétisme ?** (Saisir uniquement le nombre, par exemple 25)`,
          type: "exact",
          answer: String(item.pct),
          hint1: "Calcule la proportion (effectif concerné divisé par l'effectif total), puis exprime-la en pourcentage, c'est-à-dire sur 100.",
          hint2: `Ici, la proportion est $\\frac{${item.num}}{${item.total}}$ ; cherche une fraction égale de dénominateur $100$.`,
          solution: `$$\\text{Pourcentage} = \\frac{${item.num}}{${item.total}} \\times 100 = ${item.pct}\\%$$`
        };
      } else {
        const p = this.randChoice([10, 20, 50]);
        const prix = this.randChoice([30, 50, 70, 100]);
        const hausse = (prix * p) / 100;
        const nouveauPrix = prix + hausse;
        return {
          chapterId: '5P1',
          tier: 3,
          title: "Calcul après une hausse en pourcentage",
          statement: `Un abonnement coûte $${prix}$ € par an. Son tarif augmente de $${p}\\%$.\n**Quel est le nouveau tarif de l'abonnement en euros ?**`,
          type: "exact",
          answer: String(nouveauPrix),
          hint1: "Calcule d'abord le montant de l'augmentation (un pourcentage du tarif de départ), puis ajoute-le au tarif de départ.",
          hint2: `Ici, l'augmentation vaut $\\frac{${p}}{100} \\times ${prix}$ €. Il restera à l'ajouter à $${prix}$ €.`,
          solution: `1. Augmentation : $${prix} \\times \\frac{${p}}{100} = ${hausse}$ €.\n2. Nouveau tarif :\n$$P = ${prix} + ${hausse} = ${nouveauPrix}\\text{ euros}$$`
        };
      }
    } else {
      const denom = this.randChoice([10000, 20000, 25000, 50000, 100000, 200000]);
      let cm, km;
      do {
        cm = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 2.5, 3.5, 4.5, 7.5]);
        km = this.roundNum(cm * denom / 100000);
      } while (Math.round(km * 100) / 100 !== km || km < 0.5);
      const fd = (x) => this.formatDecimal(x);
      const T = (x) => this.formatThousands(x);
      const realCm = this.roundNum(cm * denom);
      const scaleTex = `1 / ${T(denom)}`;
      const lieux = this.randChoice(['deux refuges', 'deux villages', 'deux phares', 'deux sommets', 'deux gares']);
      if (Math.random() < 0.4) {
        return {
          chapterId: '5P1',
          tier: 4,
          title: "Défi : Distance sur la carte à partir d'une distance réelle",
          statement: `Une carte est à l'échelle $${scaleTex}$. Sur le terrain, ${lieux} sont distants de $${fd(km)}\\text{ km}$.\n\n**Quelle distance (en cm) les sépare sur la carte ?**`,
          type: "exact",
          answer: String(cm),
          hint1: "Exprime la distance réelle dans la même unité que la carte (en centimètres), puis utilise l'échelle : une distance sur la carte est obtenue en divisant la distance réelle par le dénominateur de l'échelle.",
          hint2: `Ici, $${fd(km)}\\text{ km} = ${fd(km)} \\times 100\\,000\\text{ cm}$. Il restera à diviser par $${T(denom)}$.`,
          solution: `1. Distance réelle en centimètres :\n$$${fd(km)} \\times 100\\,000 = ${T(realCm)}\\text{ cm}$$\n2. Distance sur la carte :\n$$d = \\frac{${T(realCm)}}{${T(denom)}} = ${fd(cm)}\\text{ cm}$$`
        };
      }
      return {
        chapterId: '5P1',
        tier: 4,
        title: "Défi : Calcul de distance réelle à partir d'une échelle",
        statement: `Sur une carte de randonnée à l'échelle $${scaleTex}$, la distance mesurée à la règle entre ${lieux} est de $d = ${fd(cm)}\\text{ cm}$.\n\n**Quelle est la distance réelle sur le terrain en kilomètres (km) ?**`,
        type: "exact",
        answer: String(km),
        hint1: "Utilise l'échelle pour obtenir la distance réelle dans l'unité de la carte (en centimètres), puis convertis-la en kilomètres.",
        hint2: `Ici, la distance réelle en centimètres est $${fd(cm)} \\times ${T(denom)}$. Il restera à convertir : $1\\text{ km} = 100\\,000\\text{ cm}$.`,
        solution: `1. Distance en centimètres :\n$$D = ${fd(cm)} \\times ${T(denom)} = ${T(realCm)}\\text{ cm}$$\n2. Conversion en kilomètres :\n$$D = \\frac{${T(realCm)}}{100\\,000} = ${fd(km)}\\text{ km}$$`
      };
    }
  },
_h5_cfg5P1() {
    const PROP = "**Proportionnalité** : deux grandeurs sont proportionnelles lorsqu'on obtient les valeurs de l'une en multipliant celles de l'autre par un même nombre, le **coefficient de proportionnalité** (les quotients sont tous égaux).";
    const PCT = "**Pourcentage** : prendre $t\\,\\%$ d'une quantité $Q$, c'est calculer $Q \\times \\dfrac{t}{100}$. Une baisse de $t\\,\\%$ : on retire ce montant ; une hausse : on l'ajoute.";
    const ECH = "**Échelle** : sur un plan à l'échelle $\\frac{1}{n}$, les distances réelles sont $n$ fois plus grandes que sur le plan (exprimées dans la même unité).";
    return {
      old: [3, 2, 2, 1],
      h1: [
        [/valeur de départ/, "Pour remonter de la deuxième ligne à la première, effectue l'opération inverse de la multiplication."],
        [/Calculer une valeur dans un tableau/, "Multiplie la valeur de la première ligne par le coefficient."],
        [/Reconnaître un tableau/, "Calcule le quotient de chaque nombre de la deuxième ligne par le nombre correspondant de la première, puis compare."],
        [/Coefficient de proportionnalité/, "Divise le nombre de la deuxième ligne par celui de la première."],
        [/carburant/, "Cherche par combien il faut multiplier la distance de référence pour obtenir la distance du trajet."],
        [/plan à l'échelle/, "Chaque centimètre du plan représente la même distance réelle : multiplie."],
        [/Quatrième proportionnelle/, "Calcule d'abord le prix d'un kilogramme, puis celui de la quantité demandée."],
        [/recette/, "Calcule d'abord la quantité pour une personne."],
        [/pourcentage d'une quantité/, "Prendre un pourcentage, c'est multiplier par une fraction de dénominateur 100."],
        [/Calculer un pourcentage/, "Calcule la proportion (partie sur total), puis exprime-la sur 100."],
        [/réduction/, "Calcule le montant de la remise, puis retire-le du prix de départ."],
        [/hausse/, "Calcule le montant de l'augmentation, puis ajoute-le au tarif de départ."],
        [/Distance sur la carte/, "Convertis la distance réelle en centimètres, puis divise par le dénominateur de l'échelle."],
        [/distance réelle/, "Multiplie la distance sur la carte par le dénominateur de l'échelle, puis convertis en kilomètres."]
      ],
      h2: [
        [/pourcentage|réduction|hausse/, PCT],
        [/échelle|carte/, ECH]
      ],
      h2def: [PROP, PROP, PCT, ECH],
      f: {
        1: ['prix_unitaire'],
        2: ['tableau_lineaire', 'pourcentage_simple', 'coef_decimal'],
        3: ['reconnaitre', 'graphique_lecture', 'tableau_lineaire', 'nuage_plausible'],
        4: ['echelle_trouver', 'pourcentage_evolution', 'graphique_coef']
      }
    };
  },
_h5_gen5P1(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
    const PROP = "**Proportionnalité** : les valeurs d'une grandeur s'obtiennent en multipliant celles de l'autre par un même nombre (le coefficient). On peut aussi additionner deux colonnes ou multiplier une colonne par un nombre.";
    const PCT = "**Pourcentage** : prendre $t\\,\\%$ d'une quantité $Q$, c'est calculer $Q \\times \\dfrac{t}{100}$.";
    if (fam === 'prix_unitaire') {
      const p = R(3, 25) / (Math.random() < 0.5 ? 1 : 2), n = R(3, 9), m = this.randInt(2, 12, [n]);
      return this._h5_q({
        title: 'Passage à l\'unité',
        statement: `$${n}$ cahiers identiques coûtent $${N(p * n)}$ €.\n**Combien coûtent $${m}$ de ces cahiers (en €) ?**`,
        answer: this._h5_a(p * m),
        hint1: 'Calcule d\'abord le prix d\'un seul cahier.',
        hint2: "**Passage à l'unité** : quand deux grandeurs sont proportionnelles, on calcule la valeur pour 1, puis on multiplie.",
        solution: `**Étape 1** : prix d'un cahier : $${N(p * n)} \\div ${n} = ${N(p)}$ €.\n**Étape 2** : $${m} \\times ${N(p)} = ${N(p * m)}$ €.\n**Conclusion** : $${m}$ cahiers coûtent $${N(p * m)}$ €.`,
        _v: { k: '5P1.unit', p, m }
      });
    }
    if (fam === 'tableau_lineaire') {
      const k = R(3, 9) / 2, a = 2 * R(1, 5), b = 2 * this.randInt(1, 6, [a / 2]), c = this.randChoice([a + b, 2 * a, a + 2 * b].filter(v => v !== b));
      const tab = `| Quantité (kg) | $${a}$ | $${b}$ | $${c}$ |\n|:-:|:-:|:-:|:-:|\n| Prix (€) | $${N(a * k)}$ | $${N(b * k)}$ | $?$ |`;
      return this._h5_q({
        title: 'Compléter un tableau de proportionnalité',
        statement: `Le prix payé est proportionnel à la masse achetée.\n\n${tab}\n\n**Quel nombre doit remplacer le point d'interrogation ?**`,
        answer: this._h5_a(c * k),
        hint1: `Observe comment $${c}$ s'obtient à partir de $${a}$ et de $${b}$ (somme ? double ?), ou calcule le prix d'un kilogramme.`,
        hint2: PROP,
        solution: `**Méthode 1** (linéarité) : ${c === a + b ? `$${c} = ${a} + ${b}$, donc le prix est $${N(a * k)} + ${N(b * k)}$` : c === 2 * a ? `$${c} = 2 \\times ${a}$, donc le prix est $2 \\times ${N(a * k)}$` : `$${c} = ${a} + 2 \\times ${b}$, donc le prix est $${N(a * k)} + 2 \\times ${N(b * k)}$`} $= ${N(c * k)}$.\n**Méthode 2** (coefficient) : $${N(a * k)} \\div ${a} = ${N(k)}$ € par kg, et $${c} \\times ${N(k)} = ${N(c * k)}$.\n**Conclusion** : $${N(c * k)}$ €.`,
        _v: { k: '5P1.lin', a, ka: a * k, c }
      });
    }
    if (fam === 'pourcentage_simple') {
      const t = this.randChoice([10, 20, 25, 50, 75]), Q = R(2, 30) * 20;
      return this._h5_q({
        title: 'Pourcentage simple (calcul mental)',
        statement: `Dans un collège de $${Q}$ élèves, $${t}$ % sont demi-pensionnaires.\n**Combien d'élèves sont demi-pensionnaires ?**`,
        answer: this._h5_a(Q * t / 100),
        hint1: t === 50 ? 'Prendre la moitié.' : t === 25 ? 'Prendre le quart.' : t === 75 ? 'Prendre trois quarts : le quart, puis trois fois le quart.' : t === 10 ? 'Prendre le dixième.' : 'Prendre le dixième, puis le doubler.',
        hint2: PCT,
        solution: `$${Q} \\times \\dfrac{${t}}{100} = ${N(Q * t / 100)}$.\n**Conclusion** : $${N(Q * t / 100)}$ élèves sont demi-pensionnaires.`,
        _v: { k: '5P1.pct', Q, t }
      });
    }
    if (fam === 'coef_decimal') {
      const k = this.randChoice([1.5, 2.5, 0.5, 1.2, 0.8]), x = R(2, 20) * 2, y = this.randInt(2, 20, [x / 2]) * 2;
      const [but, base] = k > 1 ? ['farine', 'sucre'] : ['sucre', 'farine'];
      return this._h5_q({
        title: 'Coefficient de proportionnalité décimal',
        statement: `Dans une recette, la masse de ${but} (en g) est proportionnelle à la masse de ${base} : pour $${x * 10}$ g de ${base}, il faut $${N(x * 10 * k)}$ g de ${but}.\n**Quelle masse de ${but} (en g) faut-il pour $${y * 10}$ g de ${base} ?**`,
        answer: this._h5_a(y * 10 * k),
        hint1: `Calcule le coefficient de proportionnalité (${but} ÷ ${base}), puis applique-le.`,
        hint2: "**Coefficient de proportionnalité** : quotient d'une grandeur par l'autre ; il peut être un nombre décimal.",
        solution: `**Étape 1** : coefficient : $${N(x * 10 * k)} \\div ${x * 10} = ${N(k)}$.\n**Étape 2** : $${y * 10} \\times ${N(k)} = ${N(y * 10 * k)}$.\n**Conclusion** : il faut $${N(y * 10 * k)}$ g de ${but}.`,
        _v: { k: '5P1.coef', x: x * 10, sx: x * 10 * k, y: y * 10 }
      });
    }
    if (fam === 'reconnaitre') {
      const k = R(3, 9) / 2, xs = [R(2, 5), R(6, 9), R(10, 14)], prop = Math.random() < 0.5;
      const ys = xs.map((x, i) => (!prop && i === 2 ? x * k + this.randChoice([-1, 1]) : x * k));
      const tab = `| Durée (min) | ${xs.map(x => `$${x}$`).join(' | ')} |\n|:-:|:-:|:-:|:-:|\n| Prix (€) | ${ys.map(y => `$${N(y)}$`).join(' | ')} |`;
      const good = prop ? `Oui, car les quotients prix ÷ durée sont tous égaux à ${this._h5_a(k)}` : 'Non, car les quotients prix ÷ durée ne sont pas tous égaux';
      return this._h5_mcq({
        title: 'Reconnaître la proportionnalité par les quotients',
        statement: `Un parking affiche les tarifs suivants :\n\n${tab}\n\n**Le prix est-il proportionnel à la durée ?**`,
        hint1: 'Calcule, pour chaque colonne, le quotient du prix par la durée, puis compare les résultats.',
        hint2: `**Reconnaître la proportionnalité** : un tableau est de proportionnalité si et seulement si tous les quotients (2e ligne ÷ 1re ligne) sont égaux. Ici, commence par la première colonne : $${N(ys[0])} \\div ${xs[0]}$.`,
        solution: `Quotients : ${xs.map((x, i) => `$${N(ys[i])} \\div ${x} ${Math.abs(ys[i] / x * 100 - Math.round(ys[i] / x * 100)) < 1e-9 ? '=' : '\\approx'} ${N(Math.round(ys[i] / x * 100) / 100)}$`).join(' ; ')}.\n**Conclusion** : ${good.toLowerCase()}.`,
        _v: { k: '5P1.rec', xs, ys }
      }, good, [prop ? 'Non, car les quotients prix ÷ durée ne sont pas tous égaux' : `Oui, car les quotients prix ÷ durée sont tous égaux à ${this._h5_a(k)}`, 'Oui, car le prix augmente quand la durée augmente', "Non, car il faudrait ajouter le même nombre à chaque durée pour obtenir le prix"]);
    }
    if (fam === 'nuage_plausible') {
      const cas = this.randChoice(['origine', 'decale', 'courbe']);
      const CTX = {
        origine: [
          { d: "la masse de différents blocs d'un même matériau en fonction de leur volume", x: 'Volume (dm³)', y: 'Masse (kg)' },
          { d: "la distance parcourue par un robot roulant à vitesse constante en fonction de la durée", x: 'Durée (s)', y: 'Distance (m)' },
          { d: "la hauteur d'eau dans un récipient cylindrique vide au départ en fonction du volume versé", x: 'Volume versé (L)', y: "Hauteur d'eau (cm)" }
        ],
        decale: [
          { d: "la longueur d'un ressort en fonction de la masse accrochée", x: 'Masse accrochée (kg)', y: 'Longueur (cm)', e: 'la longueur du ressort à vide' },
          { d: "la hauteur d'eau dans un bassin déjà en partie rempli en fonction de la durée de remplissage", x: 'Durée (min)', y: "Hauteur d'eau (cm)", e: "la hauteur d'eau présente au départ" }
        ],
        courbe: [
          { d: "l'aire de plusieurs carrés en fonction de la longueur de leur côté", x: 'Côté (cm)', y: 'Aire (cm²)', a: 1, yMax: 100, gy: 10 },
          { d: "la distance de freinage d'un vélo en fonction de sa vitesse", x: 'Vitesse (m/s)', y: 'Distance (m)', a: 0.1, yMax: 10, gy: 1 }
        ]
      }[cas];
      const c = this.randChoice(CTX);
      let xs;
      do { xs = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 6).sort((p, q) => p - q); } while (xs[0] > 3 || xs[5] < 8);
      const bruit = u => this.randChoice([-0.3, -0.15, 0, 0.15, 0.3]) * u;
      const k = R(2, 5), kd = R(1, 3), b = kd * R(4, 6);
      let pts, yMax, gy;
      if (cas === 'origine') { yMax = k * 10; gy = k; pts = xs.map(x => [x, Math.max(0.1, k * x + bruit(k))]); }
      else if (cas === 'decale') { yMax = kd * 16; gy = kd * 2; pts = xs.map(x => [x, b + kd * x + bruit(kd)]); }
      else { yMax = c.yMax; gy = c.gy; pts = xs.map(x => [x, Math.max(c.a * x * x * (1 + bruit(0.15)), 0.05)]); }
      pts = pts.map(([x, y]) => [x, Math.min(y, yMax)]);
      const fig = this._h5_curve(pts, 1, gy, c.x, c.y, 10, yMax, true);
      const OK = "Oui : les points sont pratiquement alignés avec l'origine du repère";
      const DEC = "Non : les points sont pratiquement alignés, mais sur une droite qui ne passe pas par l'origine";
      const PAS = 'Non : les points ne sont pas alignés';
      const FAUX = "Oui : il suffit que les deux grandeurs augmentent en même temps";
      const good = { origine: OK, decale: DEC, courbe: PAS }[cas];
      const sol = {
        origine: `Les points sont pratiquement alignés (les petits écarts s'expliquent par la précision des mesures) et la droite qui les approche passe par l'origine du repère.\n**Conclusion** : il est plausible que ces deux grandeurs soient proportionnelles.`,
        decale: `Les points sont pratiquement alignés, mais la droite qui les approche coupe l'axe vertical nettement au-dessus de $0$, vers $${N(b)}$ : c'est ${c.e || ''}.\n**Conclusion** : ces deux grandeurs ne sont pas proportionnelles.`,
        courbe: `Les points ne sont pas alignés : ils dessinent une courbe qui monte de plus en plus vite.\n**Conclusion** : ces deux grandeurs ne sont pas proportionnelles.`
      }[cas];
      return this._h5_mcq({
        title: 'Nuage de points : la proportionnalité est-elle plausible ?',
        statement: `On a mesuré ${c.d}. Chaque point du nuage ci-dessous représente une mesure.\n**Ces mesures permettent-elles de penser que les deux grandeurs sont proportionnelles ?**\n${fig}`,
        hint1: "Regarde d'abord si les points sont à peu près alignés, puis si la droite qui les approche passe par l'origine du repère.",
        hint2: `Pose ta règle sur les points d'abscisses $${xs[0]}$ et $${xs[5]}$ : les autres points sont-ils tout près de la règle ? Si oui, prolonge-la jusqu'à l'axe vertical et regarde où elle le coupe.`,
        solution: sol,
        _v: { k: '5P1.nuage', cas, xs, kk: cas === 'origine' ? k : kd, b: cas === 'decale' ? b : 0, c: c.x }
      }, good, [OK, DEC, PAS, FAUX].filter(o => o !== good));
    }
    if (fam === 'graphique_lecture' || fam === 'graphique_coef') {
      const k = this.randChoice([2, 3, 4, 5, 6, 8]), xMax = 10, x = R(2, 9), xo = R(12, 30);
      const fig = this._h5_curve([[0, 0], [xMax, k * xMax]], 1, k, 'Volume (L)', 'Masse (kg)', xMax, k * xMax);
      if (fam === 'graphique_lecture') return this._h5_q({
        title: 'Lire un graphique de proportionnalité',
        statement: `Le graphique représente la masse d'un liquide en fonction de son volume.\n**Quelle est la masse (en kg) de $${x}$ L de ce liquide ?**\n${fig}`,
        answer: String(k * x),
        hint1: 'Place-toi sur l\'axe horizontal à la valeur du volume, monte jusqu\'à la droite, puis lis la valeur sur l\'axe vertical.',
        hint2: `**Graphique et proportionnalité** : deux grandeurs sont proportionnelles lorsque leur représentation graphique est une **droite passant par l'origine**. Ici, cherche le point de cette droite d'abscisse $${x}$ et lis son ordonnée.`,
        solution: `En partant de $${x}$ sur l'axe des volumes, on rejoint la droite puis on lit $${k * x}$ sur l'axe des masses.\n**Conclusion** : $${x}$ L pèsent $${k * x}$ kg.`,
        _v: { k: '5P1.gr', kk: k, x }
      });
      return this._h5_q({
        title: 'Défi : au-delà du graphique',
        statement: `Le graphique représente la masse d'un liquide en fonction de son volume.\n**Quelle est la masse (en kg) de $${xo}$ L de ce liquide ?** (la valeur n'est pas lisible directement)\n${fig}`,
        answer: String(k * xo),
        hint1: 'La droite passe par l\'origine : la situation est proportionnelle. Lis un point de la droite pour trouver le coefficient de proportionnalité.',
        hint2: "**Graphique et proportionnalité** : une droite passant par l'origine représente une situation de proportionnalité ; le coefficient est le quotient « ordonnée ÷ abscisse » d'un point de la droite.",
        solution: `**Étape 1** : la droite passe par l'origine et par le point $(${xMax} ; ${k * xMax})$ : coefficient $= ${k * xMax} \\div ${xMax} = ${k}$ kg par litre.\n**Étape 2** : $${xo} \\times ${k} = ${k * xo}$.\n**Conclusion** : $${xo}$ L pèsent $${k * xo}$ kg.`,
        _v: { k: '5P1.gr', kk: k, x: xo }
      });
    }
    if (fam === 'echelle_trouver') {
      const n = this.randChoice([1000, 2000, 5000, 10000, 25000, 50000, 100000]), d = R(2, 15), D = d * n;
      return this._h5_q({
        title: 'Défi : retrouver l\'échelle',
        statement: `Sur une carte, deux villages sont distants de $${d}$ cm. En réalité, ils sont distants de $${N(D / 100000)}$ km.\nL'échelle de la carte s'écrit $\\frac{1}{n}$. **Quelle est la valeur de $n$ ?**`,
        answer: String(n),
        hint1: 'Exprime la distance réelle en centimètres, puis cherche combien de fois elle contient la distance sur la carte.',
        hint2: "**Échelle** $=\\dfrac{\\text{distance sur la carte}}{\\text{distance réelle}}$, les deux distances étant exprimées **dans la même unité**. $1\\text{ km} = 100\\,000\\text{ cm}$.",
        solution: `**Étape 1** : $${N(D / 100000)}\\text{ km} = ${N(D)}\\text{ cm}$.\n**Étape 2** : $\\dfrac{${d}}{${N(D)}} = \\dfrac{1}{${N(n)}}$ (car $${N(D)} \\div ${d} = ${N(n)}$).\n**Conclusion** : $n = ${N(n)}$.`,
        _v: { k: '5P1.ech', d, D }
      });
    }
    if (fam === 'pourcentage_evolution') {
      const P0 = R(2, 20) * 10, t = this.randChoice([10, 15, 20, 25, 30, 40]), down = Math.random() < 0.6, P1 = P0 * (down ? 100 - t : 100 + t) / 100;
      return this._h5_q({
        title: 'Défi : retrouver un pourcentage',
        statement: `Le prix d'un article passe de $${P0}$ € à $${N(P1)}$ €.\n**De quel pourcentage a-t-il ${down ? 'baissé' : 'augmenté'} ?** (donner le nombre)`,
        answer: String(t),
        hint1: `Calcule d'abord la variation du prix en euros, puis exprime-la en proportion du prix de départ.`,
        hint2: "**Pourcentage d'évolution** : $t = \\dfrac{\\text{variation}}{\\text{valeur de départ}} \\times 100$.",
        solution: `**Étape 1** : variation : $${down ? `${P0} - ${N(P1)}` : `${N(P1)} - ${P0}`} = ${N(Math.abs(P1 - P0))}$ €.\n**Étape 2** : $\\dfrac{${N(Math.abs(P1 - P0))}}{${P0}} \\times 100 = ${t}$.\n**Conclusion** : le prix a ${down ? 'baissé' : 'augmenté'} de $${t}$ %.`,
        _v: { k: '5P1.evo', P0, P1 }
      });
    }
    return this._h5_gen5P1(t, 'prix_unitaire');
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5P1() {
      const k = pick([1.5, 2.5, 3, 4]), a = 2 * rnd(1, 4), d = 2 * rnd(1, 3), b = a + d;
      return {
        type: 'relations', sujet: 'coefficient de proportionnalité', intro: `Une recette pour $${a}$ personnes demande $${dec(a * k * 10)}$ g de sucre. ${nom()} l'adapte pour $${b}$ personnes.`, fausse: 2,
        lignes: [{ t: `Il y a $${d}$ personnes de plus.`, c: `${b}-${a} = ${d}` }, { t: `Il faut donc $${d}$ g de sucre de plus.`, c: `${d} = ${d * k * 10}` }, { t: `Il faut $${dec(a * k * 10 + d)}$ g de sucre.`, c: `${a * k * 10 + d} = ${b * k * 10}` }],
        pourquoi: `Chaque personne en plus demande sa **part** de sucre, $${dec(a * k * 10)} \\div ${a} = ${dec(k * 10)}$ g.`,
        correction: `$${b} \\times ${dec(k * 10)} = ${dec(b * k * 10)}$ g.`,
        demande: `Combien de grammes de sucre faut-il pour $${b}$ personnes ?`, reponse: b * k * 10, cible: `${b}*${k * 10}`,
        indice: 'Quelle quantité faut-il pour une personne ?', indice2: 'Les quantités sont proportionnelles au nombre de personnes.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5P1"] = "4b2ba2";
