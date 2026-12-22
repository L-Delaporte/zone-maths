// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4P1(tier = 1, mastery = 0) {
    return this._h4_run('4P1', tier, mastery);
  },
_h4_svgCurve(pts, xs, ys, xLabel = 'x', yLabel = 'y') {
    const W = 300, H = 210, ml = 34, mb = 24, mt = 10, mr = 14;
    const X = x => ml + (x - xs.min) / (xs.max - xs.min) * (W - ml - mr);
    const Y = y => H - mb - (y - ys.min) / (ys.max - ys.min) * (H - mb - mt);
    const fmt = v => String(v).replace('.', ',');
    let s = `<svg viewBox="0 0 ${W} ${H}" width="320" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Représentation graphique">`;
    for (let x = xs.min; x <= xs.max + 1e-9; x += xs.step) s += `<line x1="${X(x)}" y1="${Y(ys.min)}" x2="${X(x)}" y2="${Y(ys.max)}" stroke="#e2e8f0"/><text x="${X(x)}" y="${H - 8}" font-size="10" text-anchor="middle" fill="#475569">${fmt(+x.toFixed(4))}</text>`;
    for (let y = ys.min; y <= ys.max + 1e-9; y += ys.step) s += `<line x1="${X(xs.min)}" y1="${Y(y)}" x2="${X(xs.max)}" y2="${Y(y)}" stroke="#e2e8f0"/><text x="${ml - 4}" y="${Y(y) + 3}" font-size="10" text-anchor="end" fill="#475569">${fmt(+y.toFixed(4))}</text>`;
    s += `<line x1="${X(xs.min)}" y1="${Y(ys.min)}" x2="${X(xs.max)}" y2="${Y(ys.min)}" stroke="#334155" stroke-width="1.4"/><line x1="${X(xs.min)}" y1="${Y(ys.min)}" x2="${X(xs.min)}" y2="${Y(ys.max)}" stroke="#334155" stroke-width="1.4"/>`;
    if (xs.min < 0 && xs.max > 0) s += `<line x1="${X(0)}" y1="${Y(ys.min)}" x2="${X(0)}" y2="${Y(ys.max)}" stroke="#334155" stroke-width="1.2"/>`;
    if (ys.min < 0 && ys.max > 0) s += `<line x1="${X(xs.min)}" y1="${Y(0)}" x2="${X(xs.max)}" y2="${Y(0)}" stroke="#334155" stroke-width="1.2"/>`;
    s += `<polyline points="${pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.4"/>`;
    s += `<text x="${W - 4}" y="${Y(ys.min) - 4}" font-size="11" text-anchor="end" fill="#0f172a">${xLabel}</text><text x="${ml + 4}" y="${mt + 8}" font-size="11" fill="#0f172a">${yLabel}</text>`;
    return s + '</svg>';
  },
_h4_base4P1(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['tableau', 'recette', 'prix_kg']);
      if (subType === 'tableau') {
        const a = this.randInt(2, 6);
        const mult = this.randInt(3, 7);
        const b = a * mult;
        const c = this.randInt(3, 8);
        const d = c * mult;
        return {
          chapterId: '4P1',
          tier: 1,
          title: "Quatrième proportionnelle",
          statement: `Dans un tableau de proportionnalité :\n$${a}$ correspond à $${b}$.\n**Quelle valeur correspond à $${c}$ ?**`,
          type: "exact",
          answer: String(d),
          hint1: `Le coefficient de proportionnalité est $\\frac{${b}}{${a}} = ${mult}$. Multiplie $${c}$ par ce coefficient.`,
          solution: `$$x = \\frac{${b} \\times ${c}}{${a}} = ${d}$$`
        };
      } else if (subType === 'recette') {
        const persInit = 4;
        const persFinal = this.randChoice([6, 8, 10, 12]);
        const farineBase = this.randChoice([200, 250, 300]);
        const farineAns = (farineBase / persInit) * persFinal;
        return {
          chapterId: '4P1',
          tier: 1,
          title: "Proportionnalité dans une recette de cuisine",
          statement: `Une recette de gâteau pour $${persInit}$ personnes nécessite $${farineBase}\\text{ g}$ de farine.\n**Quelle quantité de farine en grammes faut-il pour $${persFinal}$ personnes ?**`,
          type: "exact",
          answer: String(farineAns),
          hint1: `Calcule la quantité pour 1 personne : $\\frac{${farineBase}}{${persInit}} = ${farineBase / persInit}\\text{ g}$, puis multiplie par $${persFinal}$.`,
          solution: `Quantité pour 1 personne : $\\frac{${farineBase}}{${persInit}} = ${farineBase / persInit}\\text{ g}$.\nPour $${persFinal}$ personnes : $${farineBase / persInit} \\times ${persFinal} = ${farineAns}\\text{ g}$.`
        };
      } else {
        const kg = this.randInt(3, 7);
        const prixUnitaire = this.randInt(2, 6);
        const total = kg * prixUnitaire;
        const targetKg = this.randInt(8, 15);
        const targetPrix = targetKg * prixUnitaire;
        return {
          chapterId: '4P1',
          tier: 1,
          title: "Prix proportionnel à la quantité",
          statement: `$${kg}\\text{ kg}$ de pommes coûtent $${total}$ €.\n**Combien coûtent $${targetKg}\\text{ kg}$ de ces mêmes pommes en euros ?**`,
          type: "exact",
          answer: String(targetPrix),
          hint1: `Prix au kilo : $\\frac{${total}}{${kg}} = ${prixUnitaire}$ €/kg. Multiplie par $${targetKg}$.`,
          solution: `Prix au kilo : $${total} \\div ${kg} = ${prixUnitaire}$ €/kg.\nPrix pour $${targetKg}\\text{ kg}$ : $${targetKg} \\times ${prixUnitaire} = ${targetPrix}$ €.`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['remise_euros', 'prix_apres_remise', 'augmentation', 'trouver_pct']);
      if (subType === 'remise_euros') {
        const p = this.randChoice([10, 15, 20, 25, 30, 40, 50]);
        const prix = this.randChoice([60, 80, 120, 140, 160, 200]);
        const remise = (prix * p) / 100;
        return {
          chapterId: '4P1',
          tier: 2,
          title: "Calcul du montant d'une réduction",
          statement: `Un article coûte $${prix}$ €. Le magasin offre une remise de $${p}\\%$.\n**Quel est le montant de la remise en euros ?**`,
          type: "exact",
          answer: String(remise),
          hint1: `Calcule $\\frac{${p}}{100} \\times ${prix}$.`,
          solution: `$$\\text{Remise} = ${prix} \\times \\frac{${p}}{100} = ${remise}\\text{ euros}$$`
        };
      } else if (subType === 'prix_apres_remise') {
        const p = this.randChoice([10, 20, 30, 50]);
        const prix = this.randChoice([50, 70, 80, 100, 150]);
        const remise = (prix * p) / 100;
        const prixFinal = prix - remise;
        return {
          chapterId: '4P1',
          tier: 2,
          title: "Prix final après réduction",
          statement: `Une veste affichée à $${prix}$ € bénéficie d'une réduction de $${p}\\%$.\n**Quel est son nouveau prix en euros après réduction ?**`,
          type: "exact",
          answer: String(prixFinal),
          hint1: `Montant de la réduction : $\\frac{${p}}{100} \\times ${prix} = ${remise}$ €. Nouveau prix = $${prix} - ${remise}$.`,
          solution: `$$\\text{Réduction} = ${prix} \\times \\frac{${p}}{100} = ${remise}\\text{ euros}$$\n$$\\text{Prix final} = ${prix} - ${remise} = ${prixFinal}\\text{ euros}$$`
        };
      } else if (subType === 'augmentation') {
        const p = this.randChoice([5, 10, 15, 20]);
        const loyer = this.randChoice([400, 500, 600, 700, 800]);
        const hausse = (loyer * p) / 100;
        return {
          chapterId: '4P1',
          tier: 2,
          title: "Montant d'une augmentation en pourcentage",
          statement: `Un loyer de $${loyer}$ € augmente de $${p}\\%$.\n**Quel est le montant de l'augmentation en euros ?**`,
          type: "exact",
          answer: String(hausse),
          hint1: `Calcule $\\frac{${p}}{100} \\times ${loyer}$.`,
          solution: `$$\\text{Augmentation} = ${loyer} \\times \\frac{${p}}{100} = ${hausse}\\text{ euros}$$`
        };
      } else {
        const classe = Math.random() < 0.7;
        const total = classe ? this.randChoice([20, 25, 30]) : this.randChoice([300, 400, 500, 600, 800]);
        const pct = total === 25 ? this.randChoice([12, 16, 20, 24, 28, 32, 36, 40, 48, 60])
          : total === 30 ? this.randChoice([10, 20, 30, 40, 50, 60, 70])
            : this.randChoice([10, 15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 70]);
        const count = (total * pct) / 100;
        return {
          chapterId: '4P1',
          tier: 2,
          title: "Calculer un pourcentage",
          statement: `Dans ${classe ? 'une classe' : 'un collège'} de $${total}$ élèves, $${count}$ élèves sont demi-pensionnaires.\n**Quel est le pourcentage d'élèves demi-pensionnaires ?**`,
          type: "exact",
          answer: String(pct),
          hint1: `Formule : $\\frac{${count}}{${total}} \\times 100$.`,
          solution: `$$\\text{Pourcentage} = \\frac{${count}}{${total}} \\times 100 = ${pct}\\%$$`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['vitesse_1h30', 'vitesse_45min', 'distance_trajet', 'duree_minutes']);
      if (subType === 'vitesse_1h30') {
        const speed = this.randChoice([60, 80, 90, 100]);
        const dist = speed * 1.5;
        return {
          chapterId: '4P1',
          tier: 3,
          title: "Vitesse moyenne sur un trajet de 1h30",
          statement: `Un automobiliste parcourt une distance de $d = ${dist}\\text{ km}$ en une durée de $1\\text{ h } 30\\text{ min}$.\n**Quelle est sa vitesse moyenne en km/h ?**`,
          type: "exact",
          answer: String(speed),
          hint1: "Convertis la durée en heures décimales : $1\\text{ h } 30\\text{ min} = 1{,}5\\text{ h}$. Formule : $v = d / t$.",
          solution: `$$t = 1{,}5\\text{ h}$$\n$$v = \\frac{d}{t} = \\frac{${dist}}{1{,}5} = ${speed}\\text{ km/h}$$`
        };
      } else if (subType === 'vitesse_45min') {
        const speed = this.randChoice([40, 60, 80, 100, 120]);
        const dist = (speed * 45) / 60;
        return {
          chapterId: '4P1',
          tier: 3,
          title: "Vitesse moyenne sur un trajet de 45 minutes",
          statement: `Un train effectue un trajet de $d = ${dist}\\text{ km}$ en une durée de $45\\text{ minutes}$.\n**Quelle est sa vitesse moyenne en km/h ?**`,
          type: "exact",
          answer: String(speed),
          hint1: "$45\\text{ min} = \\frac{45}{60}\\text{ h} = 0{,}75\\text{ h}$. Formule : $v = \\frac{d}{t}$.",
          solution: `$$t = 0{,}75\\text{ h}$$\n$$v = \\frac{${dist}}{0{,}75} = ${speed}\\text{ km/h}$$`
        };
      } else if (subType === 'distance_trajet') {
        const speed = this.randChoice([70, 80, 90, 110]);
        const dureeH = 2.5;
        const dist = speed * dureeH;
        return {
          chapterId: '4P1',
          tier: 3,
          title: "Distance parcourue connaissant vitesse et durée",
          statement: `Une voiture roule à une vitesse constante de $${speed}\\text{ km/h}$ pendant $2\\text{ h } 30\\text{ min}$.\n**Quelle distance parcourt-elle en km ?**`,
          type: "exact",
          answer: String(dist),
          hint1: "Convertis la durée en heures : $2\\text{ h } 30\\text{ min} = 2{,}5\\text{ h}$. Formule : $d = v \\times t$.",
          solution: `$$d = ${speed} \\times 2{,}5 = ${dist}\\text{ km}$$`
        };
      } else {
        const speed = this.randChoice([30, 45, 60, 75, 90, 120]);
        const minutes = this.randChoice([10, 12, 15, 20, 30, 36, 40, 45, 48, 50]);
        const dist = (speed * minutes) / 60;
        return {
          chapterId: '4P1',
          tier: 3,
          title: "Durée d'un trajet en minutes",
          statement: `Un motard roule à une vitesse moyenne de $${speed}\\text{ km/h}$ et parcourt une distance de $${this.formatDecimal(dist)}\\text{ km}$.\n**Combien de minutes a duré son trajet ?**`,
          type: "exact",
          answer: String(minutes),
          hint1: `Temps en heures : $t = \\frac{d}{v} = \\frac{${this.formatDecimal(dist)}}{${speed}}\\text{ h}$. Multiplie par 60 pour obtenir les minutes.`,
          solution: `$$t = \\frac{${this.formatDecimal(dist)}}{${speed}}\\text{ h} = \\frac{${this.formatDecimal(dist)}}{${speed}} \\times 60\\text{ min} = \\frac{${this.formatDecimal(dist)} \\times 60}{${speed}}\\text{ min} = ${minutes}\\text{ minutes}$$`
        };
      }
    } else {
      const who = this.randChoice([
        { name: 'Un cycliste', vmin: 10, vmax: 35, dmax: 60 },
        { name: 'Un automobiliste', vmin: 40, vmax: 130, dmax: 300 },
        { name: 'Un motard', vmin: 30, vmax: 110, dmax: 200 },
        { name: 'Un coureur à pied', vmin: 6, vmax: 18, dmax: 15 }
      ]);
      let d, v1, v2, t1, t2, vMoy;
      do {
        t1 = this.randChoice([0.5, 1, 1.5, 2, 2.5, 3]);
        t2 = this.randChoice([0.5, 1, 1.5, 2, 2.5, 3, 4]);
        v1 = this.randInt(who.vmin, who.vmax);
        d = v1 * t1;
        v2 = d / t2;
        vMoy = this.roundNum((2 * d) / (t1 + t2));
      } while (t1 === t2 || !Number.isInteger(d) || d > who.dmax || !Number.isInteger(v2) || v2 < who.vmin || v2 > who.vmax || Math.round(vMoy * 10) / 10 !== vMoy);
      const fd = (x) => this.formatDecimal(x);
      const tt = this.roundNum(t1 + t2);
      return {
        chapterId: '4P1',
        tier: 4,
        title: "Défi : Vitesse moyenne sur deux étapes (Le piège de la moyenne)",
        statement: `${who.name} parcourt un trajet de $${2 * d}\\text{ km}$ en deux tronçons égaux :\n- Il parcourt les premiers $${d}\\text{ km}$ à la vitesse de $${v1}\\text{ km/h}$.\n- Il parcourt les $${d}\\text{ km}$ restants à la vitesse de $${v2}\\text{ km/h}$.\n\n**Quelle est sa vitesse moyenne sur l'ensemble des $${2 * d}\\text{ km}$ en km/h ?**`,
        type: "exact",
        answer: String(vMoy),
        hint1: `Attention : la vitesse moyenne n'est PAS la moyenne de $${v1}$ et $${v2}$ !\nCalcule le temps passé sur chaque tronçon : $t_1 = \\frac{${d}}{${v1}} = ${fd(t1)}\\text{ h}$ et $t_2 = \\frac{${d}}{${v2}} = ${fd(t2)}\\text{ h}$. Puis applique $v = \\frac{d_{\\text{total}}}{t_{\\text{total}}}$.`,
        solution: `1. Durée du premier tronçon :\n$$t_1 = \\frac{${d}\\text{ km}}{${v1}\\text{ km/h}} = ${fd(t1)}\\text{ h}$$\n2. Durée du second tronçon :\n$$t_2 = \\frac{${d}\\text{ km}}{${v2}\\text{ km/h}} = ${fd(t2)}\\text{ h}$$\n3. Durée totale : $t_{\\text{total}} = ${fd(t1)} + ${fd(t2)} = ${fd(tt)}\\text{ h}$.\n4. Vitesse moyenne globale :\n$$v_{\\text{moy}} = \\frac{${2 * d}\\text{ km}}{${fd(tt)}\\text{ h}} = ${fd(vMoy)}\\text{ km/h}$$`
      };
    }
  },
_h4_fams4P1(t) {
    const Q = o => this._h4_Q('4P1', t, o);
    const fd = v => this.formatDecimal(v);
    const COEF = 'Augmenter une quantité de $t\\,\\%$ revient à la multiplier par $1 + \\frac{t}{100}$ ; la diminuer de $t\\,\\%$ revient à la multiplier par $1 - \\frac{t}{100}$. Ce nombre est le **coefficient multiplicateur**.';
    const RATIO = 'Partager une quantité selon le ratio $a : b$ (ou $a : b : c$), c\'est la partager en $a + b$ (ou $a + b + c$) parts égales et en attribuer $a$ à la première personne, $b$ à la deuxième, etc.';
    const QUOT = 'Une grandeur quotient s\'obtient en divisant deux grandeurs : vitesse $= \\frac{\\text{distance}}{\\text{durée}}$, débit $= \\frac{\\text{volume}}{\\text{durée}}$, prix unitaire $= \\frac{\\text{prix}}{\\text{quantité}}$. On garde les unités : km/h, L/min, €/kg…';
    const MVC = 'Masse volumique $= \\frac{\\text{masse}}{\\text{volume}}$ (en g/cm³) et concentration $= \\frac{\\text{masse dissoute}}{\\text{volume de solution}}$ (en g/L) : ce sont des grandeurs quotients.';
    const names = [['Alice', 'Bruno'], ['Chloé', 'Dylan'], ['Emma', 'Farid'], ['Inès', 'Jules']];
    const PAL = '**Pour aller plus loin** (notion étudiée en 3e).\n';
    const M = (o, good, bad) => this._h4_mcq('4P1', t, o, good, bad);
    const th = n => this.formatThousands(n);
    const TAB_OUI = 'Oui : on multiplie toujours par le même nombre pour passer de la première ligne à la deuxième.';
    const TAB_AJOUT = 'Non : on ajoute toujours le même nombre, et les quotients ne sont pas égaux.';
    const TAB_NON = 'Non : les quotients ne sont pas tous égaux, et on n\'ajoute pas non plus toujours le même nombre.';
    const GRA_OUI = 'Oui : les points sont alignés avec l\'origine du repère.';
    const GRA_DROITE = 'Non : les points sont alignés, mais la droite ne passe pas par l\'origine.';
    const GRA_NON = 'Non : les points ne sont pas alignés.';
    const T = {
      1: [
        () => {
          const [l1, l2] = this.randChoice([['Masse (kg)', 'Prix (en euros)'], ['Durée (h)', 'Distance (km)'], ['Longueur (m)', 'Prix (en euros)'], ['Durée (min)', 'Volume (L)']]);
          const x = this.shuffle([2, 3, 4, 5, 6, 8, 10, 12]).slice(0, 3).sort((u, v) => u - v);
          const k = this.randInt(2, 9), b = this.randInt(1, 9), e = this.randChoice([-1, 1]);
          const j = this.randChoice([1, 2]), o = 3 - j;
          const kind = this.randChoice(['prop', 'ajout', 'rompu']);
          const y = kind === 'prop' ? x.map(v => k * v) : kind === 'ajout' ? x.map(v => v + b) : x.map((v, i) => k * v + (i === j ? e : 0));
          const good = kind === 'prop' ? TAB_OUI : kind === 'ajout' ? TAB_AJOUT : TAB_NON;
          const q0 = `\\frac{${y[0]}}{${x[0]}}`, q1 = `\\frac{${y[1]}}{${x[1]}}`, q2 = `\\frac{${y[2]}}{${x[2]}}`, qo = `\\frac{${y[o]}}{${x[o]}}`;
          const fin = kind === 'prop' ? `**Conclusion :** c'est un tableau de proportionnalité, de coefficient $${k}$.` : '**Conclusion :** ce n\'est pas un tableau de proportionnalité.';
          const sol = kind === 'prop'
            ? `Pour chaque colonne, on calcule le quotient de la deuxième ligne par la première : $${q0} = ${k}$, $${q1} = ${k}$ et $${q2} = ${k}$.\nCes quotients sont tous égaux à $${k}$ : on multiplie toujours par ce nombre.`
            : kind === 'ajout'
              ? `On compare les colonnes : $${x[0]} + ${b} = ${y[0]}$, $${x[1]} + ${b} = ${y[1]}$ et $${x[2]} + ${b} = ${y[2]}$ : on ajoute toujours $${b}$.\nLes quotients ne sont pas égaux : les produits en croix $${y[0]} \\times ${x[1]} = ${y[0] * x[1]}$ et $${y[1]} \\times ${x[0]} = ${y[1] * x[0]}$ sont différents.`
              : `$${q0} = ${k}$ et $${qo} = ${k}$, mais $${k} \\times ${x[j]} = ${k * x[j]}$ alors que le tableau donne $${y[j]}$ : les quotients ne sont pas tous égaux.\nOn n'ajoute pas non plus toujours le même nombre : $${y[0]} - ${x[0]} = ${y[0] - x[0]}$ et $${y[o]} - ${x[o]} = ${y[o] - x[o]}$.`;
          return M({
            title: 'Reconnaître un tableau de proportionnalité',
            statement: `Voici un tableau de valeurs :\n$$\\begin{array}{|c|c|c|c|} \\hline \\text{${l1}} & ${x[0]} & ${x[1]} & ${x[2]} \\\\ \\hline \\text{${l2}} & ${y[0]} & ${y[1]} & ${y[2]} \\\\ \\hline \\end{array}$$\n**Ce tableau est-il un tableau de proportionnalité ?**`,
            hint1: 'Pour chaque colonne, calcule le quotient du nombre de la deuxième ligne par celui de la première, puis compare ces quotients.',
            hint2: `Les quotients à comparer sont $${q0}$, $${q1}$ et $${q2}$. S'ils ne sont pas tous égaux, regarde aussi la différence entre les deux lignes, colonne par colonne.`,
            solution: `${sol}\n${fin}`,
            _v: { k: '4P1.tableau', x, y }
          }, good, [TAB_OUI, TAB_AJOUT, TAB_NON].filter(s => s !== good));
        },
        () => {
          const [xl, yl, dsc, sxs, sys, kmin, kmax] = this.randChoice([
            ['masse (kg)', 'prix (€)', 'le prix de pommes vendues en vrac en fonction de leur masse', [1, 2], [2, 5, 10], 1, 6],
            ['durée (h)', 'distance (km)', 'la distance parcourue par un randonneur en fonction de la durée de marche', [1], [2, 5], 3, 6],
            ['volume (L)', 'prix (€)', 'le prix d\'une huile d\'olive vendue en vrac en fonction du volume acheté', [1, 2], [5, 10], 5, 15],
            ['durée (min)', 'volume (L)', 'le volume d\'eau dans un réservoir en fonction de la durée de remplissage', [1, 2, 5], [2, 5, 10], 1, 20],
            ['longueur (m)', 'prix (€)', 'le prix d\'un ruban en fonction de sa longueur', [1, 2, 5], [2, 5, 10], 0.5, 3]
          ]);
          const kind = this.randChoice(['prop', 'droite', 'courbe']);
          let nx, ny, sx, sy, pts, y0 = 0;
          for (;;) {
            nx = this.randChoice([5, 6, 8]); ny = this.randChoice([5, 6, 8]); sx = this.randChoice(sxs); sy = this.randChoice(sys);
            const okK = (dy) => dy / (nx * sx) >= kmin && dy / (nx * sx) <= kmax;
            const okLoc = (pente) => pente >= kmin / 2 && pente <= 2 * kmax;
            if (kind === 'prop') {
              const js = []; for (let j = 2; j <= ny; j++) if (okK(j * sy)) js.push(j);
              if (!js.length) continue;
              pts = [[0, 0], [nx * sx, this.randChoice(js) * sy]];
            } else if (kind === 'droite') {
              const g = this.randInt(1, Math.floor(ny / 2));
              const js = []; for (let j = g + 1; j <= ny; j++) if (okK((j - g) * sy)) js.push(j);
              if (!js.length) continue;
              y0 = g * sy;
              pts = [[0, y0], [nx * sx, this.randChoice(js) * sy]];
            } else {
              if (!okK(ny * sy)) continue;
              const forme = this.randChoice(['convexe', 'concave', 'brisee']);
              if (forme === 'brisee') {
                const coudes = [];
                for (let m = 1; m < nx; m++) for (let a = 1; a < ny; a++) {
                  if (Math.abs(a * nx - ny * m) >= nx && okLoc((a * sy) / (m * sx)) && okLoc(((ny - a) * sy) / ((nx - m) * sx))) coudes.push([m, a]);
                }
                if (!coudes.length) continue;
                const [m, a] = this.randChoice(coudes);
                pts = [[0, 0], [m * sx, a * sy], [nx * sx, ny * sy]];
              } else {
                const al = this.randChoice([0.6, 0.7]);
                const f = t => (forme === 'convexe' ? (1 - al) * t + al * t * t : (1 + al) * t - al * t * t);
                pts = [];
                for (let i = 0; i <= nx; i++) pts.push([i * sx, this.roundNum(ny * sy * f(i / nx), 4)]);
                if (!pts.slice(1).every((p, i) => okLoc((p[1] - pts[i][1]) / sx))) continue;
              }
            }
            break;
          }
          const xs = { min: 0, max: nx * sx, step: sx }, ys = { min: 0, max: ny * sy, step: sy };
          const good = kind === 'prop' ? GRA_OUI : kind === 'droite' ? GRA_DROITE : GRA_NON;
          const sol = kind === 'prop'
            ? 'La ligne tracée est une droite, donc les points sont alignés, et cette droite passe par l\'origine du repère.\n**Conclusion :** ce graphique traduit une situation de proportionnalité.'
            : kind === 'droite'
              ? `La ligne tracée est bien une droite, mais elle coupe l'axe vertical à la graduation $${y0}$ et non en $0$ : elle ne passe pas par l'origine du repère.\n**Conclusion :** ce graphique ne traduit pas une situation de proportionnalité.`
              : 'La ligne tracée part de l\'origine du repère, mais ce n\'est pas une droite : les points ne sont pas alignés.\n**Conclusion :** ce graphique ne traduit pas une situation de proportionnalité.';
          return M({
            title: 'Reconnaître graphiquement la proportionnalité',
            statement: `Le graphique donne ${dsc}.\n${this._h4_svgCurve(pts, xs, ys, xl, yl)}\n**Ce graphique traduit-il une situation de proportionnalité ?**`,
            hint1: 'Une situation de proportionnalité est représentée par des points alignés avec l\'origine du repère : vérifie les deux conditions, la ligne droite et le passage par l\'origine.',
            hint2: `Pour la valeur $0$ de l'axe horizontal, la ligne tracée se trouve à la graduation $${y0}$ de l'axe vertical. Regarde maintenant si cette ligne est droite.`,
            solution: sol,
            _v: { k: '4P1.graphe', pts }
          }, good, [GRA_OUI, GRA_DROITE, GRA_NON].filter(s => s !== good));
        },
        () => {
          const a = this.randInt(1, 5), b = this.randInt(1, 6, [a]), u = this.randInt(2, 15), tot = (a + b) * u;
          const [n1, n2] = this.randChoice(names); const who = this.randChoice([0, 1]);
          return Q({
            title: 'Partage selon un ratio',
            statement: `${n1} et ${n2} se partagent $${tot}$ € dans le ratio $${a} : ${b}$ (${n1} reçoit $${a}$ part${a > 1 ? 's' : ''} quand ${n2} en reçoit $${b}$).\n**Combien d'euros reçoit ${who ? n2 : n1} ?**`,
            answer: String((who ? b : a) * u),
            hint1: 'Commence par compter le nombre total de parts, puis calcule la valeur d\'une part.',
            hint2: RATIO,
            solution: `**Étape 1 (nombre de parts).** $${a} + ${b} = ${a + b}$ parts.\n**Étape 2 (valeur d'une part).** $${tot} \\div ${a + b} = ${u}$ €.\n**Étape 3.** ${who ? n2 : n1} reçoit $${who ? b : a} \\times ${u} = ${(who ? b : a) * u}$ €.\n**Conclusion :** ${who ? n2 : n1} reçoit $${(who ? b : a) * u}$ €.`,
            _v: { k: '4P1.ratio', parts: [a, b], tot, i: who }
          });
        }
      ],
      2: [
        () => {
          if (Math.random() < 0.35) {
            const p = this.randChoice([5, 10, 12, 15, 20, 25, 30, 40, 3, 8, 50, 2]); const up = Math.random() < 0.5;
            const c = this.roundNum(1 + (up ? p : -p) / 100);
            return Q({
              title: 'Pour aller plus loin : coefficient multiplicateur d\'une évolution',
              statement: `${PAL}${up ? 'Augmenter' : 'Diminuer'} un prix de $${p}$ % revient à le multiplier par quel nombre ? (écriture décimale)`,
              answer: String(c),
              hint1: `Le nouveau prix est l'ancien prix ${up ? 'plus' : 'moins'} $${p}$ % de l'ancien prix : factorise par l'ancien prix.`,
              hint2: COEF,
              solution: `Nouveau prix $= P ${up ? '+' : '-'} \\frac{${p}}{100} \\times P = P \\times \\left(1 ${up ? '+' : '-'} ${fd(p / 100)}\\right) = P \\times ${fd(c)}$.\n**Conclusion :** le coefficient multiplicateur est $${fd(c)}$.`,
              _v: { k: '4P1.coef', p, up }
            });
          }
          const p = this.randChoice([5, 10, 15, 20, 25, 30, 40, 12, 8]); const up = Math.random() < 0.5;
          const P = this.randInt(2, 40) * 10; const c = this.roundNum(1 + (up ? p : -p) / 100); const v = this.roundNum(P * c);
          const obj = this.randChoice(['un vélo', 'un abonnement', 'une console', 'un manteau', 'un loyer mensuel']);
          return Q({
            title: 'Pour aller plus loin : appliquer une évolution avec le coefficient multiplicateur',
            statement: `${PAL}Le prix d'${obj}, qui était de $${P}$ €, ${up ? 'augmente' : 'baisse'} de $${p}$ %.\n**Quel est le nouveau prix (en €) ?** (Utiliser le coefficient multiplicateur.)`,
            answer: String(v),
            hint1: `Détermine d'abord le coefficient multiplicateur associé à ${up ? 'une hausse' : 'une baisse'} de $${p}$ %, puis multiplie l'ancien prix par ce coefficient.`,
            hint2: COEF,
            solution: `**Étape 1 (coefficient).** $1 ${up ? '+' : '-'} \\frac{${p}}{100} = ${fd(c)}$.\n**Étape 2 (nouveau prix).** $${P} \\times ${fd(c)} = ${fd(v)}$.\n**Conclusion :** le nouveau prix est $${fd(v)}$ €.`,
            _v: { k: '4P1.applique', P, p, up }
          });
        },
        () => {
          const a = this.randInt(1, 4), b = this.randInt(1, 5), c = this.randInt(1, 6), u = this.randInt(3, 20), tot = (a + b + c) * u;
          const i = this.randInt(0, 2);
          const what = this.randChoice([['un ciment', 'kg', ['de ciment', 'de sable', 'de gravier'], 'de mortier'], ['une boisson', 'cL', ['de sirop', 'de jus', 'd\'eau gazeuse'], 'de cocktail'], ['un engrais', 'g', ['d\'azote', 'de phosphore', 'de potassium'], 'd\'engrais']]);
          return Q({
            title: 'Ratio à trois termes',
            statement: `Pour préparer $${tot}$ ${what[1]} ${what[3]}, on mélange les ingrédients dans le ratio $${a} : ${b} : ${c}$ (respectivement ${what[2].join(', ')}).\n**Quelle quantité (en ${what[1]}) ${what[2][i]} faut-il ?**`,
            answer: String([a, b, c][i] * u),
            hint1: 'Additionne les trois nombres du ratio pour connaître le nombre de parts, puis cherche ce que vaut une part.',
            hint2: RATIO,
            solution: `**Étape 1.** Nombre de parts : $${a} + ${b} + ${c} = ${a + b + c}$.\n**Étape 2.** Une part vaut $${tot} \\div ${a + b + c} = ${u}$ ${what[1]}.\n**Étape 3.** Il faut $${[a, b, c][i]} \\times ${u} = ${[a, b, c][i] * u}$ ${what[1]} ${what[2][i]}.`,
            _v: { k: '4P1.ratio', parts: [a, b, c], tot, i }
          });
        },
        () => {
          const [xl, yl, dsc, xu, yu, ks, sxs, ext] = this.randChoice([
            ['masse (kg)', 'prix (€)', 'le prix de pommes vendues en vrac en fonction de leur masse', 'kg', '€', [2, 3, 4, 5], [1], 9],
            ['durée (h)', 'distance (km)', 'la distance parcourue par un randonneur en fonction de la durée de marche', 'h', 'km', [3, 4, 5], [1], 2],
            ['longueur (m)', 'prix (€)', 'le prix d\'un ruban en fonction de sa longueur', 'm', '€', [2, 3, 4, 5], [1, 2], 9],
            ['durée (min)', 'volume (L)', 'le volume d\'eau versé par un robinet en fonction de la durée', 'min', 'L', [6, 8, 10, 12], [5, 10], 9]
          ]);
          const k = this.randChoice(ks), sx = this.randChoice(sxs), n = this.randChoice([5, 6]);
          const sy = k * sx, x0 = sx * this.randInt(n + 1, n + ext), y = k * x0;
          const pts = [[0, 0], [n * sx, n * sy]];
          return Q({
            title: 'Exploiter un graphique de proportionnalité',
            statement: `Le graphique donne ${dsc}. C'est une situation de proportionnalité.\n${this._h4_svgCurve(pts, { min: 0, max: n * sx, step: sx }, { min: 0, max: n * sy, step: sy }, xl, yl)}\n**Calculer la valeur (en ${yu}) qui correspond à $${x0}$ ${xu}.**`,
            answer: String(y),
            hint1: 'Lis sur la droite un couple de valeurs facile à repérer (un point à l\'intersection de deux lignes du quadrillage), puis utilise la proportionnalité.',
            hint2: `Sur la droite, on lit le couple ($${sx}$ ${xu} ; $${sy}$ ${yu}). Déduis-en le coefficient de proportionnalité, puis applique-le à la valeur demandée.`,
            solution: `On lit sur le graphique le couple ($${sx}$ ${xu} ; $${sy}$ ${yu}).\nCoefficient de proportionnalité : $${sy} \\div ${sx} = ${k}$.\nValeur cherchée : $${x0} \\times ${k} = ${th(y)}$.\n**Conclusion :** la valeur cherchée est $${th(y)}$ ${yu}.`,
            _v: { k: '4P1.grapheCoef', pts, x0 }
          });
        },
        () => {
          const [obj, un] = this.randChoice([['de tissu', 'm'], ['de peinture', 'L'], ['de cerises', 'kg'], ['de ruban', 'm'], ['de gravier', 'kg']]);
          const a = this.randChoice([2, 4, 6, 8, 10]), u = this.randChoice([1.5, 2.5, 3.5, 4.5, 5.5, 7.5]), b = a * u;
          const c = this.randInt(3, 15, [a]), v = this.roundNum(c * u);
          return Q({
            title: 'Quatrième proportionnelle : choisir sa procédure',
            statement: `$${a}$ ${un} ${obj} coûtent $${b}$ €. Le prix est proportionnel à la quantité.\n**Combien coûtent $${c}$ ${un} ${obj} (en €) ?**`,
            answer: String(v),
            hint1: 'Plusieurs procédures conviennent : passage à l\'unité, coefficient de proportionnalité, linéarité ou produit en croix. Choisis la plus simple pour ces nombres.',
            hint2: `Par le passage à l'unité : $1$ ${un} coûte $${b} \\div ${a} = ${fd(u)}$ €. Il reste à multiplier par la quantité voulue.`,
            solution: `**Passage à l'unité.** $1$ ${un} coûte $${b} \\div ${a} = ${fd(u)}$ €, donc $${c}$ ${un} coûtent $${c} \\times ${fd(u)} = ${fd(v)}$ €.\n**Vérification par le produit en croix.** $\\frac{${b} \\times ${c}}{${a}} = ${fd(v)}$.\n**Conclusion :** cela coûte $${fd(v)}$ €.`,
            _v: { k: '4P1.quatrieme', a, b, c }
          });
        }
      ],
      3: [
        () => {
          const p1 = this.randChoice([10, 20, 25, 30, 50]), p2 = this.randChoice([10, 20, 25, 40]);
          const P = this.randInt(2, 20) * 20;
          const c1 = 1 + p1 / 100, c2 = 1 - p2 / 100, v = this.roundNum(P * c1 * c2);
          return Q({
            title: 'Pour aller plus loin : deux évolutions successives',
            statement: `${PAL}Un article coûte $${P}$ €. Son prix augmente de $${p1}$ %, puis le nouveau prix baisse de $${p2}$ %.\n**Quel est le prix final (en €) ?**`,
            answer: String(v),
            hint1: 'Chaque évolution correspond à une multiplication par un coefficient : applique-les l\'une après l\'autre (la baisse porte sur le prix déjà augmenté).',
            hint2: `${COEF} Deux évolutions successives : on multiplie par les deux coefficients (on n'additionne pas les pourcentages).`,
            solution: `**Étape 1 (hausse).** Coefficient $1 + \\frac{${p1}}{100} = ${fd(c1)}$ : $${P} \\times ${fd(c1)} = ${fd(this.roundNum(P * c1))}$ €.\n**Étape 2 (baisse).** Coefficient $1 - \\frac{${p2}}{100} = ${fd(c2)}$ : $${fd(this.roundNum(P * c1))} \\times ${fd(c2)} = ${fd(v)}$ €.\n**Conclusion :** le prix final est $${fd(v)}$ € ${v === P ? '(identique au prix initial)' : v > P ? '(plus élevé que le prix initial)' : '(plus bas que le prix initial : une hausse puis une baisse ne se compensent pas)'}.`,
            _v: { k: '4P1.succ', P, p1, p2 }
          });
        },
        () => {
          const P = this.randInt(4, 40) * 5; const p = this.randChoice([10, 20, 30, 40, 5, 15, 25, 60]); const up = Math.random() < 0.5;
          const N = this.roundNum(P * (1 + (up ? p : -p) / 100));
          return Q({
            title: 'Pour aller plus loin : retrouver un pourcentage d\'évolution',
            statement: `${PAL}Un abonnement passe de $${P}$ € à $${fd(N)}$ €.\n**De quel pourcentage a-t-il ${up ? 'augmenté' : 'diminué'} ?** (réponse en %)`,
            answer: String(p),
            hint1: 'Calcule le coefficient multiplicateur (nouveau prix divisé par ancien prix), puis compare-le à 1.',
            hint2: `${COEF} Donc $\\text{coefficient} = \\frac{\\text{nouvelle valeur}}{\\text{ancienne valeur}}$.`,
            solution: `**Étape 1 (coefficient).** $\\frac{${fd(N)}}{${P}} = ${fd(this.roundNum(N / P))}$.\n**Étape 2.** $${fd(this.roundNum(N / P))} = 1 ${up ? '+' : '-'} ${fd(p / 100)}$, et $${fd(p / 100)} = \\frac{${p}}{100}$.\n**Conclusion :** l'abonnement a ${up ? 'augmenté' : 'diminué'} de $${p}$ %.`,
            _v: { k: '4P1.taux', P, N }
          });
        },
        () => {
          const d = this.randChoice([4, 5, 6, 8, 10, 12, 15]), m = this.randInt(2, 6), V = d * this.randInt(5, 30);
          const rv = d * m;
          return Q({
            title: 'Grandeur quotient : débit',
            statement: `Un robinet remplit un seau de $${rv}$ L en $${m}$ minutes, avec un débit constant.\n**Combien de minutes faut-il pour remplir une cuve de $${V}$ L ?**`,
            answer: String(V / d),
            hint1: 'Calcule d\'abord le débit du robinet (en litres par minute), puis le temps nécessaire pour la cuve.',
            hint2: QUOT,
            solution: `**Étape 1 (débit).** $\\frac{${rv}\\text{ L}}{${m}\\text{ min}} = ${d}$ L/min.\n**Étape 2 (durée).** $${V} \\div ${d} = ${V / d}$ min.\n**Conclusion :** il faut $${V / d}$ minutes.`,
            _v: { k: '4P1.debit', rv, m, V }
          });
        },
        () => {
          if (Math.random() < 0.6) {
            const [app, P] = this.randChoice([['Un radiateur', 1000], ['Un radiateur', 1500], ['Un radiateur', 2000], ['Un four', 2500], ['Un chauffe-eau', 3000], ['Un ordinateur portable', 50], ['Une lampe', 20], ['Une lampe', 60]]);
            const h = this.randChoice([2, 3, 4, 5, 6, 8, 10]), kW = this.roundNum(P / 1000), E = this.roundNum(P * h / 1000);
            return Q({
              title: 'Grandeur produit : énergie',
              statement: `${app} de puissance $${th(P)}$ W fonctionne pendant $${h}$ h.\n**Quelle énergie cet appareil consomme-t-il, en kWh ?**`,
              answer: String(E),
              hint1: 'L\'énergie est une grandeur produit : énergie = puissance × durée. Exprime la puissance en kilowatts et la durée en heures.',
              hint2: `$${th(P)}$ W $= ${fd(kW)}$ kW. Il reste à multiplier cette puissance par la durée.`,
              solution: `**Étape 1 (conversion).** $${th(P)}$ W $= ${fd(kW)}$ kW.\n**Étape 2 (produit).** $${fd(kW)} \\times ${h} = ${fd(E)}$.\n**Conclusion :** cet appareil consomme $${fd(E)}$ kWh.`,
              _v: { k: '4P1.energie', P, h }
            });
          }
          const n = this.randInt(30, 60), d = this.randChoice([20, 30, 40, 50, 60, 80, 100, 120, 150]);
          return Q({
            title: 'Grandeur produit : trafic',
            statement: `Un autocar transporte $${n}$ passagers sur un trajet de $${d}$ km. Le trafic se mesure en passagers-kilomètres (nombre de passagers multiplié par le nombre de kilomètres parcourus).\n**Quel est le trafic assuré pour ce trajet, en passagers-kilomètres ?**`,
            answer: String(n * d),
            hint1: 'Le trafic est une grandeur produit : multiplie le nombre de passagers par la distance parcourue.',
            hint2: `Il s'agit de calculer le produit de $${n}$ par $${d}$ : tu peux calculer $${n} \\times ${d / 10}$, puis multiplier le résultat par $10$.`,
            solution: `**Produit.** $${n} \\times ${d} = ${th(n * d)}$.\n**Conclusion :** le trafic est de $${th(n * d)}$ passagers-kilomètres.`,
            _v: { k: '4P1.produit', a: n, b: d }
          });
        },
        () => {
          const c = this.randChoice([5, 10, 15, 20, 25, 30, 35, 40, 50]);
          if (this.randChoice([true, false])) {
            const V = this.randChoice([0.5, 1.5, 2, 2.5, 3, 4, 5, 6]), m = this.roundNum(c * V);
            return Q({
              title: 'Concentration : masse à dissoudre',
              statement: `Une eau salée a une concentration en sel de $${c}$ g/L.\n**Quelle masse de sel (en g) contiennent $${fd(V)}$ L de cette eau salée ?**`,
              answer: String(m),
              hint1: 'La masse dissoute est proportionnelle au volume de solution : masse = concentration × volume.',
              hint2: `Chaque litre de solution contient $${c}$ g de sel. Il reste à multiplier par le nombre de litres.`,
              solution: `**Produit.** masse $= ${c} \\times ${fd(V)} = ${fd(m)}$ g.\n**Conclusion :** la solution contient $${fd(m)}$ g de sel.`,
              _v: { k: '4P1.produit', a: c, b: V }
            });
          }
          const V = this.randChoice([2, 3, 4, 5, 6, 8, 12]), m = c * V;
          return Q({
            title: 'Concentration : volume de solution',
            statement: `On dispose de $${m}$ g de sucre, et l'on prépare un sirop de concentration $${c}$ g/L en utilisant tout ce sucre.\n**Quel volume de sirop (en L) obtient-on ?**`,
            answer: String(V),
            hint1: 'Concentration = masse ÷ volume, donc volume = masse ÷ concentration.',
            hint2: `On cherche combien de fois $${c}$ g de sucre, la quantité contenue dans un litre, entrent dans $${m}$ g.`,
            solution: `**Quotient.** volume $= \\frac{${m}}{${c}} = ${V}$ L.\n**Conclusion :** on obtient $${V}$ L de sirop.`,
            _v: { k: '4P1.quotient', a: m, b: c }
          });
        },
        () => {
          const form = this.randChoice(['mv', 'masse', 'conc']);
          if (form === 'conc') {
            const c = this.randChoice([5, 10, 15, 20, 25, 30, 35]), V = this.randChoice([2, 4, 5, 8, 10]), m = c * V;
            return Q({
              title: 'Grandeur quotient : concentration',
              statement: `On prépare $${V}$ L d'eau salée en dissolvant $${m}$ g de sel.\n**Quelle est la concentration en sel de cette solution (en g/L) ?**`,
              answer: String(c),
              hint1: 'La concentration est le quotient de la masse dissoute par le volume de la solution.',
              hint2: MVC,
              solution: `**Quotient.** $\\frac{${m}\\text{ g}}{${V}\\text{ L}} = ${c}$ g/L.\n**Conclusion :** la concentration est de $${c}$ g/L.`,
              _v: { k: '4P1.quotient', a: m, b: V }
            });
          }
          const [mat, rho, nom] = this.randChoice([['d\'aluminium', 2.7, 'L\'aluminium'], ['de fer', 7.8, 'Le fer'], ['de cuivre', 8.9, 'Le cuivre'], ['de glace', 0.9, 'La glace']]);
          const V = this.randChoice([10, 20, 30, 50, 100]), m = this.roundNum(rho * V);
          if (form === 'mv') {
            return Q({
              title: 'Grandeur quotient : masse volumique',
              statement: `Un bloc ${mat} a une masse de $${fd(m)}$ g pour un volume de $${V}$ cm³.\n**Quelle est sa masse volumique (en g/cm³) ?**`,
              answer: String(rho),
              hint1: 'La masse volumique est le quotient de la masse par le volume.',
              hint2: MVC,
              solution: `**Quotient.** $\\frac{${fd(m)}\\text{ g}}{${V}\\text{ cm}^3} = ${fd(rho)}$ g/cm³.\n**Conclusion :** la masse volumique est de $${fd(rho)}$ g/cm³.`,
              _v: { k: '4P1.quotient', a: m, b: V }
            });
          }
          return Q({
            title: 'Grandeur quotient : calculer une masse',
            statement: `${nom} a une masse volumique de $${fd(rho)}$ g/cm³.\n**Quelle est la masse (en g) d'un bloc ${mat} de volume $${V}$ cm³ ?**`,
            answer: String(m),
            hint1: 'Si masse volumique = masse ÷ volume, alors masse = masse volumique × volume.',
            hint2: MVC,
            solution: `**Produit.** $${fd(rho)} \\times ${V} = ${fd(m)}$.\n**Conclusion :** le bloc a une masse de $${fd(m)}$ g.`,
            _v: { k: '4P1.produit', a: rho, b: V }
          });
        },
        () => {
          const q1 = this.randChoice([25, 50, 75, 100, 150, 200, 250, 500]), q2 = this.randChoice([3, 6, 9, 12, 15, 18, 30, 36, 60]);
          if (Math.random() < 0.5) {
            const r = this.roundNum(q1 * 60 / 1000);
            return Q({
              title: 'Conversion composée : débit',
              statement: `Une pompe a un débit de $${q1}$ L/min.\n**Exprimer ce débit en m³/h.** (On rappelle que $1$ m³ $= 1\\,000$ L.)`,
              answer: String(r),
              hint1: 'Convertis chaque unité séparément : calcule le volume versé en une heure, en litres, puis exprime-le en m³.',
              hint2: `En une heure, soit $60$ minutes, la pompe verse $${q1} \\times 60 = ${th(q1 * 60)}$ L. Il reste à convertir ces litres en m³.`,
              solution: `**Étape 1 (durée).** En $60$ minutes : $${q1} \\times 60 = ${th(q1 * 60)}$ L.\n**Étape 2 (volume).** $${th(q1 * 60)}$ L $= ${fd(r)}$ m³.\n**Conclusion :** le débit est de $${fd(r)}$ m³/h.`,
              _v: { k: '4P1.debitConv', q: q1, dir: 0 }
            });
          }
          const r = q2 * 1000 / 60;
          return Q({
            title: 'Conversion composée : débit',
            statement: `Une pompe a un débit de $${q2}$ m³/h.\n**Exprimer ce débit en L/min.** (On rappelle que $1$ m³ $= 1\\,000$ L.)`,
            answer: String(r),
            hint1: 'Convertis chaque unité séparément : le volume en litres, puis la durée en minutes.',
            hint2: `$${q2}$ m³ $= ${th(q2 * 1000)}$ L, versés en $60$ minutes. Il reste à diviser par le nombre de minutes.`,
            solution: `**Étape 1 (volume).** $${q2}$ m³ $= ${th(q2 * 1000)}$ L, versés en une heure.\n**Étape 2 (durée).** $${th(q2 * 1000)} \\div 60 = ${th(r)}$.\n**Conclusion :** le débit est de $${th(r)}$ L/min.`,
            _v: { k: '4P1.debitConv', q: q2, dir: 1 }
          });
        },
        () => {
          const R = this.randChoice([10, 20, 30, 40, 50, 60]), Is = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8];
          const I1 = this.randChoice(Is), I2 = this.randChoice(Is.filter(x => x !== I1)), U1 = this.roundNum(R * I1), U2 = this.roundNum(R * I2);
          const intro = 'Aux bornes d\'un conducteur ohmique, la tension $U$ (en volts) est proportionnelle à l\'intensité $I$ (en ampères) : $U = R \\times I$, où la résistance $R$ est fixée.';
          if (Math.random() < 0.5) {
            return Q({
              title: 'Loi d\'Ohm : une formule de proportionnalité',
              statement: `${intro}\nOn mesure $U = ${U1}$ V pour $I = ${fd(I1)}$ A.\n**Quelle est la tension (en V) pour une intensité de $${fd(I2)}$ A ?**`,
              answer: String(U2),
              hint1: 'La résistance $R$ est le coefficient de proportionnalité entre $I$ et $U$ : calcule-la, puis applique la formule à la nouvelle intensité.',
              hint2: `$R = \\frac{U}{I} = \\frac{${U1}}{${fd(I1)}} = ${R}$. Il reste à multiplier $R$ par la nouvelle intensité.`,
              solution: `**Étape 1 (coefficient).** $R = \\frac{${U1}}{${fd(I1)}} = ${R}$.\n**Étape 2.** $U = ${R} \\times ${fd(I2)} = ${U2}$.\n**Conclusion :** la tension est de $${U2}$ V.`,
              _v: { k: '4P1.ohm', U: U1, I: I1, I2 }
            });
          }
          return Q({
            title: 'Loi d\'Ohm : calculer une résistance',
            statement: `${intro}\nOn mesure $U = ${U1}$ V pour $I = ${fd(I1)}$ A.\n**Quelle est la valeur de la résistance $R$ (en ohms) ?**`,
            answer: String(R),
            hint1: 'Dans $U = R \\times I$, la résistance $R$ est le coefficient de proportionnalité : elle s\'obtient par un quotient.',
            hint2: `$R = \\frac{U}{I}$, avec $U$ en volts et $I$ en ampères. Remplace par les valeurs mesurées.`,
            solution: `**Quotient.** $R = \\frac{U}{I} = \\frac{${U1}}{${fd(I1)}} = ${R}$.\n**Conclusion :** la résistance vaut $${R}$ ohms.`,
            _v: { k: '4P1.quotient', a: U1, b: I1 }
          });
        },
        () => {
          const c = this.randChoice([0.1, 0.15, 0.2, 0.25, 0.5]), a = this.randChoice([20, 30, 40, 60, 80]), b = this.randChoice([50, 70, 90, 100, 120, 150]);
          const l = this.roundNum(a * c), m = this.roundNum(b * c);
          return Q({
            title: 'Longueur d\'un arc : une relation de proportionnalité',
            statement: `La longueur d'un arc de cercle est proportionnelle à l'angle au centre qui l'intercepte. Sur un même cercle, un arc d'angle au centre $${a}^\\circ$ mesure $${fd(l)}$ cm.\n**Quelle est la longueur (en cm) d'un arc d'angle au centre $${b}^\\circ$ ?**`,
            answer: String(m),
            hint1: 'Cherche la longueur de l\'arc qui correspond à un degré, ou utilise un produit en croix.',
            hint2: `Pour un degré : $\\frac{${fd(l)}}{${a}} = ${fd(c)}$ cm. Il reste à multiplier par le nouvel angle.`,
            solution: `**Étape 1 (un degré).** $\\frac{${fd(l)}}{${a}} = ${fd(c)}$ cm.\n**Étape 2.** $${b} \\times ${fd(c)} = ${fd(m)}$.\n**Conclusion :** l'arc mesure $${fd(m)}$ cm.`,
            _v: { k: '4P1.arc', a, l, b }
          });
        }
      ],
      4: [
        () => {
          const p = this.randChoice([10, 20, 25, 30, 40, 15, 35]); const P0 = this.randInt(2, 30) * 20; const P = this.roundNum(P0 * (1 - p / 100));
          return Q({
            title: 'Pour aller plus loin : retrouver le prix avant réduction',
            statement: `${PAL}Pendant les soldes, un article est vendu $${fd(P)}$ € après une réduction de $${p}$ %.\n**Quel était son prix avant la réduction (en €) ?**`,
            answer: String(P0),
            hint1: 'Le prix soldé est le prix initial multiplié par un coefficient : pour remonter au prix initial, il faut faire l\'opération inverse.',
            hint2: `${COEF} Si $\\text{nouveau} = \\text{ancien} \\times c$, alors $\\text{ancien} = \\frac{\\text{nouveau}}{c}$. Attention : ajouter $${p}$ % au prix soldé ne redonne pas le prix initial.`,
            solution: `**Étape 1 (coefficient).** $1 - \\frac{${p}}{100} = ${fd(1 - p / 100)}$.\n**Étape 2.** $\\text{Prix initial} \\times ${fd(1 - p / 100)} = ${fd(P)}$, donc $\\text{Prix initial} = \\frac{${fd(P)}}{${fd(1 - p / 100)}} = ${P0}$.\n**Conclusion :** l'article coûtait $${P0}$ €.`,
            _v: { k: '4P1.avant', P, p }
          });
        },
        () => {
          const a = this.randInt(1, 5), b = this.randInt(2, 7, [a]), u = this.randInt(3, 20);
          const [n1, n2] = this.randChoice(names);
          return Q({
            title: 'Défi : ratio et quantité totale',
            statement: `Un gain est partagé entre ${n1} et ${n2} dans le ratio $${a} : ${b}$. ${n2} reçoit $${b * u}$ €.\n**Quel était le montant total du gain (en €) ?**`,
            answer: String((a + b) * u),
            hint1: `La part de ${n2} correspond à $${b}$ parts : déduis-en la valeur d'une part, puis le nombre total de parts.`,
            hint2: RATIO,
            solution: `**Étape 1 (une part).** $${b * u} \\div ${b} = ${u}$ €.\n**Étape 2 (nombre de parts).** $${a} + ${b} = ${a + b}$.\n**Étape 3 (total).** $${a + b} \\times ${u} = ${(a + b) * u}$ €.\n**Conclusion :** le gain total était de $${(a + b) * u}$ € (dont $${a * u}$ € pour ${n1}).`,
            _v: { k: '4P1.ratioTot', a, b, part: b * u }
          });
        },
        () => {
          const v = this.randChoice([18, 36, 54, 72, 90, 108, 126, 144]);
          return Q({
            title: 'Défi : convertir une vitesse',
            statement: `Un véhicule roule à $${v}$ km/h.\n**Quelle est sa vitesse en mètres par seconde (m/s) ?**`,
            answer: String(v / 3.6),
            hint1: 'Convertis séparément : la distance parcourue en une heure (en mètres), puis le nombre de secondes dans une heure.',
            hint2: `${QUOT} Conversions : $1\\text{ km} = 1\\,000\\text{ m}$ et $1\\text{ h} = 3\\,600\\text{ s}$.`,
            solution: `**Étape 1.** En une heure, le véhicule parcourt $${v}$ km, soit $${this.formatThousands(v * 1000)}$ m.\n**Étape 2.** Une heure dure $3\\,600$ s.\n**Étape 3.** $\\frac{${this.formatThousands(v * 1000)}}{3\\,600} = ${v / 3.6}$.\n**Conclusion :** $${v}$ km/h $= ${v / 3.6}$ m/s.`,
            _v: { k: '4P1.conv', v }
          });
        },
        () => {
          const q = this.randChoice([0.02, 0.05, 0.1, 0.25, 0.3, 0.5, 1.2, 2, 3, 4.5]);
          const Ls = Math.round(q * 1000), Lm = Ls * 60;
          return Q({
            title: 'Défi : conversion composée d\'un débit',
            statement: `Le débit d'un cours d'eau est de $${fd(q)}$ m³/s.\n**Exprimer ce débit en L/min.** (On rappelle que $1$ m³ $= 1\\,000$ L.)`,
            answer: String(Lm),
            hint1: 'Convertis chaque unité séparément : le volume en litres, puis la durée en minutes.',
            hint2: `$${fd(q)}$ m³ $= ${th(Ls)}$ L, donc le cours d'eau débite $${th(Ls)}$ L par seconde. Il reste à compter les litres débités en une minute.`,
            solution: `**Étape 1 (volume).** $${fd(q)}$ m³ $= ${th(Ls)}$ L : le débit est de $${th(Ls)}$ L/s.\n**Étape 2 (durée).** Une minute dure $60$ s : $${th(Ls)} \\times 60 = ${th(Lm)}$.\n**Conclusion :** le débit est de $${th(Lm)}$ L/min.`,
            _v: { k: '4P1.m3s', q }
          });
        },
        () => {
          if (Math.random() < 0.5) {
            const P = this.randChoice([500, 1000, 1500, 2000]), h = this.randChoice([2, 3, 4, 5, 6]), n = this.randChoice([10, 20, 30]), c = this.randChoice([0.15, 0.2, 0.25]);
            const kW = this.roundNum(P / 1000), E = this.roundNum(kW * h * n), C = this.roundNum(E * c);
            return Q({
              title: 'Défi : énergie consommée et coût',
              statement: `Un radiateur de puissance $${th(P)}$ W fonctionne $${h}$ h par jour pendant $${n}$ jours. Le kilowattheure coûte $${fd(c)}$ €.\n**Quel est le coût de ce chauffage (en €) ?**`,
              answer: String(C),
              hint1: 'Calcule la durée totale en heures, puis l\'énergie en kWh (puissance en kW multipliée par durée en heures), puis le coût.',
              hint2: `Durée totale : $${h} \\times ${n} = ${h * n}$ h. Puissance : $${fd(kW)}$ kW. Calcule l'énergie, puis multiplie-la par le prix du kilowattheure.`,
              solution: `**Étape 1 (durée).** $${h} \\times ${n} = ${h * n}$ h.\n**Étape 2 (énergie).** $${th(P)}$ W $= ${fd(kW)}$ kW et $${fd(kW)} \\times ${h * n} = ${fd(E)}$ : l'énergie consommée est de $${fd(E)}$ kWh.\n**Étape 3 (coût).** $${fd(E)} \\times ${fd(c)} = ${fd(C)}$.\n**Conclusion :** le chauffage coûte $${fd(C)}$ €.`,
              _v: { k: '4P1.energieCout', P, h, n, c }
            });
          }
          const n1 = this.randInt(30, 55), d1 = this.randChoice([40, 60, 80, 100]), n2 = this.randInt(20, 50), d2 = this.randChoice([30, 50, 70, 90]);
          const A = n1 * d1, B = n2 * d2;
          return Q({
            title: 'Défi : trafic sur deux trajets',
            statement: `Un autocar effectue deux trajets dans la journée : $${n1}$ passagers sur $${d1}$ km, puis $${n2}$ passagers sur $${d2}$ km. Le trafic se mesure en passagers-kilomètres (nombre de passagers multiplié par le nombre de kilomètres parcourus).\n**Quel est le trafic total de la journée, en passagers-kilomètres ?**`,
            answer: String(A + B),
            hint1: 'Calcule le trafic de chaque trajet (passagers multipliés par kilomètres), puis additionne les deux résultats.',
            hint2: `Premier trajet : $${n1} \\times ${d1} = ${th(A)}$ passagers-kilomètres. Calcule le second de la même façon, puis additionne.`,
            solution: `**Étape 1.** Premier trajet : $${n1} \\times ${d1} = ${th(A)}$ passagers-kilomètres.\n**Étape 2.** Second trajet : $${n2} \\times ${d2} = ${th(B)}$ passagers-kilomètres.\n**Étape 3.** $${th(A)} + ${th(B)} = ${th(A + B)}$.\n**Conclusion :** le trafic total est de $${th(A + B)}$ passagers-kilomètres.`,
            _v: { k: '4P1.traficTot', n1, d1, n2, d2 }
          });
        },
        () => {
          const P = this.randChoice([36, 72, 90, 108, 120, 144, 180]);
          const a = this.randChoice([20, 30, 40, 45, 60, 90, 100, 120, 135, 150].filter(x => Number.isInteger(P * x / 180)));
          const l = this.roundNum(P * a / 360);
          return Q({
            title: 'Défi : longueur d\'un arc de cercle',
            statement: `Un cercle a une longueur de $${P}$ cm. La longueur d'un arc est proportionnelle à son angle au centre, et un tour complet correspond à $360^\\circ$.\n**Quelle est la longueur (en cm) d'un arc d'angle au centre $${a}^\\circ$ ?**`,
            answer: String(l),
            hint1: 'Un tour complet, c\'est $360^\\circ$ et la longueur du cercle : place ces valeurs dans un tableau de proportionnalité.',
            hint2: `La longueur pour un degré est $\\frac{${P}}{360}$ cm. Il reste à multiplier par l'angle donné.`,
            solution: `**Proportionnalité.** $\\ell = \\frac{${a}}{360} \\times ${P} = ${fd(l)}$.\n**Conclusion :** l'arc mesure $${fd(l)}$ cm.`,
            _v: { k: '4P1.arcPer', P, a }
          });
        }
      ]
    };
    return T[t];
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4P1() {
      if (Math.random() < 0.5) {
        const a = rnd(2, 4), b = rnd(3, 7, [a]), part = a * b * rnd(1, 3), T = (a + b) * part;
        return {
          type: 'relations', sujet: 'partager selon un ratio', intro: `Deux amis se partagent $${T}$ € dans le ratio $${a} : ${b}$. ${nom()} calcule la plus petite des deux sommes.`, fausse: 2, v: { x: Math.min(a, b) * part },
          lignes: [{ t: `Le ratio $${a} : ${b}$ correspond à $${a} + ${b} = ${a + b}$ parts égales.`, c: `${a}+${b} = ${a + b}` }, { t: `Une part vaut $${T} \\div ${Math.max(a, b)}$ €.`, c: `${T}/${Math.max(a, b)} = ${part}` }, { t: `La plus petite somme est $${Math.min(a, b)} \\times ${G.formatFraction(T, Math.max(a, b))}$ €.`, c: `x = ${Math.min(a, b)}*${T}/${Math.max(a, b)}` }],
          pourquoi: `On partage la somme entre toutes les parts : il y en a $${a + b}$.`,
          correction: `Une part vaut $${T} \\div ${a + b} = ${part}$ €, et la plus petite somme est $${Math.min(a, b)} \\times ${part} = ${Math.min(a, b) * part}$ €.`,
          demande: 'Quelle est la plus petite des deux sommes, en euros ?', reponse: Math.min(a, b) * part, cible: 'x',
          indice: 'Fais un schéma avec des barres de même taille.', indice2: 'Vérifie que les deux sommes trouvées redonnent le total.'
        };
      }
      const p = pick([10, 20, 30, 40]), P = pick([40, 60, 80, 120, 150, 200]);
      return {
        type: 'relations', sujet: 'appliquer un pourcentage', intro: `Un article à $${P}$ € augmente de $${p}\\,\\%$. ${nom()} calcule son nouveau prix.`, fausse: 1, v: { N: P * (1 + p / 100) },
        lignes: [{ t: `Une hausse de $${p}\\,\\%$, c'est $${p}$ € de plus.`, c: `${p} = ${P}*${p}/100` }, { t: `Le nouveau prix est $${P} + ${p} = ${P + p}$ €.`, c: `N = ${P + p}` }],
        pourquoi: `$${p}\\,\\%$ se calcule **sur le prix** : $${P} \\times ${fr(p, 100)} = ${dec(P * p / 100)}$ €.`,
        correction: `$${P} + ${dec(P * p / 100)} = ${dec(P * (1 + p / 100))}$ €.`,
        demande: 'Quel est le nouveau prix, en euros ?', reponse: txt(P * (1 + p / 100)), cible: 'N',
        indice: `Combien représentent $${p}$ € par rapport au prix de départ ?`, indice2: 'Un pourcentage est une proportion : il faut dire « de quoi ».'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const comparer = (o) => ({
    type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
    statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
    answer: o.answer, hint1: o.indice1, hint2: o.indice2,
    solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
  });
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_4P1(tier) {
      if (tier > 3) return null;
      const t = pick([10, 20, 25, 30, 40, 5, 15]), prix = pick([40, 60, 80, 120, 200, 160]), baisse = Math.random() < 0.5, pct = baisse ? 100 - t : 100 + t, d = prix * t / 100, fin = baisse ? prix - d : prix + d;
      return comparer({
        sujet: `Un article à $${prix}$ € ${baisse ? 'baisse' : 'augmente'} de $${t}\\,\\%$.`,
        lea: `Elle calcule $${t}\\,\\%$ de $${prix}$, soit $${dec(d)}$, puis $${prix} ${baisse ? '-' : '+'} ${dec(d)} = ${dec(fin)}$. Le nouveau prix est $${dec(fin)}$ €.`,
        tom: `Il multiplie $${prix}$ par $\\square$ et trouve directement $${dec(fin)}$ €.`,
        answer: G.formatDecimal(pct / 100, { text: true }), format: 'Donner un nombre décimal.',
        indice1: `Après ${baisse ? 'la baisse' : 'la hausse'}, quel pourcentage de l'ancien prix paie-t-on ?`, indice2: `On paie $${pct}\\,\\%$ de l'ancien prix.`,
        solution: `Le nouveau prix représente $100\\,\\% ${baisse ? '-' : '+'} ${t}\\,\\% = ${pct}\\,\\%$ de l'ancien. On multiplie donc par $${dec(pct / 100)}$ : $${prix} \\times ${dec(pct / 100)} = ${dec(fin)}$.`,
        choix: 'Pour une seule évolution, les deux conviennent. Le coefficient multiplicateur devient plus rapide pour plusieurs évolutions de suite, ou pour retrouver l\'ancien prix.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4P1"] = "004ebf";
