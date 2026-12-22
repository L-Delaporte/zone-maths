// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5P2(tier = 1, mastery = 0) {
    return this._h5_run('5P2', tier, mastery);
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
_h5_old5P2(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const vtype = this.randChoice(['dist_vt', 'speed_dt', 'time_dv', 'fuel_calc']);
      if (vtype === 'dist_vt') {
        const v = this.randChoice([30, 40, 50, 60, 70, 80, 90, 110]);
        const temps = this.randInt(2, 5);
        const dist = v * temps;
        return {
          chapterId: '5P2',
          tier: 1,
          title: "Calcul de distance (5ème)",
          statement: `Un véhicule roule à la vitesse constante de $v = ${v}\\text{ km/h}$.\n**Quelle distance parcourt-il en $${temps}\\text{ heures}$ en km ?**`,
          type: "exact",
          answer: String(dist),
          hint1: "Formule fondamentale : $d = v \\times t$.",
          solution: `$$d = ${v} \\times ${temps} = ${dist}\\text{ km}$$`
        };
      } else if (vtype === 'speed_dt') {
        const speed = this.randChoice([45, 55, 60, 75, 80, 90]);
        const temps = this.randInt(2, 4);
        const dist = speed * temps;
        return {
          chapterId: '5P2',
          tier: 1,
          title: "Calcul de vitesse moyenne (5ème)",
          statement: `Un motard parcourt une distance de $${dist}\\text{ km}$ en une durée de $${temps}\\text{ heures}$.\n**Quelle est sa vitesse moyenne en km/h ?**`,
          type: "exact",
          answer: String(speed),
          hint1: "Formule : $v = \\frac{d}{t}$.",
          solution: `$$v = \\frac{${dist}}{${temps}} = ${speed}\\text{ km/h}$$`
        };
      } else if (vtype === 'time_dv') {
        const v = this.randChoice([40, 50, 60, 80, 100]);
        const temps = this.randInt(2, 5);
        const dist = v * temps;
        return {
          chapterId: '5P2',
          tier: 1,
          title: "Calcul de durée de trajet (5ème)",
          statement: `Un camion roule à une vitesse moyenne de $${v}\\text{ km/h}$ pour effectuer un trajet de $${dist}\\text{ km}$.\n**Combien d'heures dure ce trajet ?**`,
          type: "exact",
          answer: String(temps),
          hint1: "Formule : $t = \\frac{d}{v}$.",
          solution: `$$t = \\frac{${dist}}{${v}} = ${temps}\\text{ h}$$`
        };
      } else {
        const conso = this.randChoice([5, 6, 7, 8]);
        const k = this.randChoice([2, 3, 4, 5]);
        const dist = k * 100;
        const ans = conso * k;
        return {
          chapterId: '5P2',
          tier: 1,
          title: "Consommation proportionnelle de carburant (5ème)",
          statement: `Une voiture consomme en moyenne $${conso}\\text{ litres}$ d'essence pour $100\\text{ km}$.\n**Combien de litres consommera-t-elle pour parcourir $${dist}\\text{ km}$ ?**`,
          type: "exact",
          answer: String(ans),
          hint1: `$${dist}\\text{ km}$ correspond à $${k} \\times 100\\text{ km}$. Multiplie la consommation par $${k}$.`,
          solution: `$$\\text{Consommation} = ${conso} \\times \\frac{${dist}}{100} = ${conso} \\times ${k} = ${ans}\\text{ litres}$$`
        };
      }
    } else if (t === 2) {
      const vtype = this.randChoice(['perim_rect', 'area_rect', 'perim_square', 'tank_flow']);
      if (vtype === 'perim_rect') {
        const larg = this.randInt(3, 9);
        const correct = `$2x + ${larg * 2}$`;
        const opts = this.shuffle([
          correct,
          `$${larg}x$`,
          `$x + ${larg * 2}$`,
          `$2x + ${larg}$`
        ]);
        return {
          chapterId: '5P2',
          tier: 2,
          title: "Périmètre en fonction de la longueur (5ème)",
          statement: `Un rectangle a une largeur fixe de $${larg}\\text{ cm}$ et une longueur variable notée $x$.\n**Quelle est l'expression de son périmètre en fonction de $x$ ?**`,
          type: "mcq",
          options: opts,
          answer: correct,
          correctIndex: opts.indexOf(correct),
          hint1: "$P = 2 \\times (x + \\text{largeur}) = 2x + 2 \\times \\text{largeur}$.",
          solution: `$$P = 2 \\times (x + ${larg}) = 2x + ${larg * 2}$$`
        };
      } else if (vtype === 'area_rect') {
        const larg = this.randInt(3, 9);
        const correct = `$${larg}x$`;
        const opts = this.shuffle([
          correct,
          `$2x + ${larg * 2}$`,
          `$x + ${larg}$`,
          `$${larg}x^2$`
        ]);
        return {
          chapterId: '5P2',
          tier: 2,
          title: "Aire en fonction de la longueur (5ème)",
          statement: `Un rectangle a une largeur fixe de $${larg}\\text{ cm}$ et une longueur variable notée $x$.\n**Quelle est l'expression de son aire en $\\text{cm}^2$ en fonction de $x$ ?**`,
          type: "mcq",
          options: opts,
          answer: correct,
          correctIndex: opts.indexOf(correct),
          hint1: "L'aire d'un rectangle se calcule par : $\\text{Longueur} \\times \\text{largeur}$.",
          solution: `$$\\mathcal{A} = x \\times ${larg} = ${larg}x$$`
        };
      } else if (vtype === 'perim_square') {
        const isTri = Math.random() > 0.5;
        const shape = isTri ? "triangle équilatéral" : "carré";
        const nSides = isTri ? 3 : 4;
        const correct = `$${nSides}x$`;
        const opts = this.shuffle([correct, `$x + ${nSides}$`, `$${nSides * 2}x$`, `$x^${nSides}$`]);
        return {
          chapterId: '5P2',
          tier: 2,
          title: `Périmètre d'un ${shape} (5ème)`,
          statement: `On considère un ${shape} dont chaque côté mesure une longueur variable notée $x$.\n**Quelle est l'expression littérale de son périmètre en fonction de $x$ ?**`,
          type: "mcq",
          options: opts,
          answer: correct,
          correctIndex: opts.indexOf(correct),
          hint1: `Le ${shape} possède ${nSides} côtés de même longueur $x$.`,
          solution: `$$P = ${nSides} \\times x = ${nSides}x$$`
        };
      } else {
        const debit = this.randInt(3, 8);
        const correct = `$${debit}t$`;
        const opts = this.shuffle([correct, `$t + ${debit}$`, `$${debit * 2}t$`, `$\\frac{${debit}}{t}$`]);
        return {
          chapterId: '5P2',
          tier: 2,
          title: "Volume d'eau écoulé en fonction du temps (5ème)",
          statement: `Un robinet remplit un récipient à un débit régulier de $${debit}\\text{ L/min}$.\n**Quelle est la formule donnant le volume d'eau $V$ en litres écoulé au bout de $t\\text{ minutes}$ ?**`,
          type: "mcq",
          options: opts,
          answer: correct,
          correctIndex: opts.indexOf(correct),
          hint1: "Volume = Débit × Temps.",
          solution: `$$V(t) = ${debit} \\times t = ${debit}t\\text{ litres}$$`
        };
      }
    } else if (t === 3) {
      const vtype = this.randChoice(['fixed_daily', 'taxi_fare', 'annual_sub']);
      if (vtype === 'fixed_daily') {
        const fixe = this.randInt(15, 35);
        const taux = this.randInt(8, 20);
        const j = this.randInt(2, 6);
        const total = fixe + taux * j;
        return {
          chapterId: '5P2',
          tier: 3,
          title: "Calcul d'un coût avec forfait fixe (5ème)",
          statement: `Une location de matériel coûte un forfait fixe de $${fixe}$ € plus $${taux}$ € par jour d'utilisation.\n**Quel est le coût total en euros pour $${j}\\text{ jours}$ ?**`,
          type: "exact",
          answer: String(total),
          hint1: `Calcule $${fixe} + ${taux} \\times ${j}$.`,
          solution: `$$\\text{Coût} = ${fixe} + ${taux} \\times ${j} = ${fixe} + ${taux * j} = ${total}\\text{ euros}$$`
        };
      } else if (vtype === 'taxi_fare') {
        const priseEnCharge = this.randInt(4, 8);
        const prixKm = 2;
        const km = this.randInt(10, 30);
        const total = priseEnCharge + prixKm * km;
        return {
          chapterId: '5P2',
          tier: 3,
          title: "Course de taxi (5ème)",
          statement: `Un taxi facture une prise en charge forfaitaire de $${priseEnCharge}$ € puis $${prixKm}$ € par kilomètre parcouru.\n**Quel est le montant total de la course pour un trajet de $${km}\\text{ km}$ ?**`,
          type: "exact",
          answer: String(total),
          hint1: `Ajoute la prise en charge au coût kilométrique : $${priseEnCharge} + ${prixKm} \\times ${km}$.`,
          solution: `$$\\text{Total} = ${priseEnCharge} + (${prixKm} \\times ${km}) = ${priseEnCharge} + ${prixKm * km} = ${total}\\text{ euros}$$`
        };
      } else {
        const abonnement = this.randChoice([20, 30, 40]);
        const prixSeance = this.randInt(4, 7);
        const nbSeances = this.randInt(5, 12);
        const total = abonnement + prixSeance * nbSeances;
        return {
          chapterId: '5P2',
          tier: 3,
          title: "Abonnement et tarif réduit (5ème)",
          statement: `Une carte d'abonnement au cinéma coûte $${abonnement}$ € par an. Avec cette carte, la place ne coûte que $${prixSeance}$ € par séance.\n**Combien dépense un abonné qui assiste à $${nbSeances}\\text{ séances}$ dans l'année ?**`,
          type: "exact",
          answer: String(total),
          hint1: `Calcule le prix de l'abonnement plus les ${nbSeances} places : $${abonnement} + ${prixSeance} \\times ${nbSeances}$.`,
          solution: `$$\\text{Total} = ${abonnement} + (${prixSeance} \\times ${nbSeances}) = ${abonnement} + ${prixSeance * nbSeances} = ${total}\\text{ euros}$$`
        };
      }
    } else {
      const vtype = this.randChoice(['min_30', 'min_15', 'min_45', 'h_1_5']);
      if (vtype === 'min_30') {
        const dist = this.randChoice([30, 45, 55, 65, 75]);
        const v = dist * 2;
        return {
          chapterId: '5P2',
          tier: 4,
          title: "Défi : Vitesse en 30 minutes (5ème)",
          statement: `Un train parcourt $${dist}\\text{ km}$ en 30 minutes.\n**Quelle est sa vitesse moyenne en km/h ?**`,
          type: "exact",
          answer: String(v),
          hint1: "30 minutes correspondent à 0,5 heure (la moitié d'une heure). En 1 heure entière, il parcourt le double.",
          solution: `$$v = \\frac{${dist}}{0{,}5} = ${dist} \\times 2 = ${v}\\text{ km/h}$$`
        };
      } else if (vtype === 'min_15') {
        const dist = this.randChoice([15, 20, 25, 30]);
        const v = dist * 4;
        return {
          chapterId: '5P2',
          tier: 4,
          title: "Défi : Vitesse en 15 minutes (5ème)",
          statement: `Un automobiliste parcourt $${dist}\\text{ km}$ en 15 minutes.\n**Quelle est sa vitesse moyenne en km/h ?**`,
          type: "exact",
          answer: String(v),
          hint1: "15 minutes correspondent à un quart d'heure (0,25 h). En 1 heure (4 quarts d'heure), il parcourt 4 fois plus.",
          solution: `$$v = ${dist} \\times 4 = ${v}\\text{ km/h}\\quad\\left(\\text{ou } \\frac{${dist}}{0{,}25} = ${v}\\right)$$`
        };
      } else if (vtype === 'min_45') {
        const k = this.randChoice([10, 15, 20]);
        const dist = 3 * k;
        const v = 4 * k;
        return {
          chapterId: '5P2',
          tier: 4,
          title: "Défi : Vitesse en 45 minutes (5ème)",
          statement: `Un cycliste parcourt $${dist}\\text{ km}$ en 45 minutes.\n**Quelle est sa vitesse moyenne en km/h ?**`,
          type: "exact",
          answer: String(v),
          hint1: "45 minutes = 3/4 d'heure = 0,75 heure. $v = d / t$.",
          solution: `$$v = \\frac{${dist}}{0{,}75} = \\frac{${dist} \\times 4}{3} = ${v}\\text{ km/h}$$`
        };
      } else {
        const v = this.randChoice([60, 80, 90, 100]);
        const dist = v * 1.5;
        return {
          chapterId: '5P2',
          tier: 4,
          title: "Défi : Distance en 1 heure 30 minutes (5ème)",
          statement: `Une voiture roule à $${v}\\text{ km/h}$ pendant 1 heure et 30 minutes.\n**Quelle distance a-t-elle parcourue en km ?**`,
          type: "exact",
          answer: String(dist),
          hint1: `1 heure et 30 minutes = 1,5 heure. Calcule $d = v \\times t = ${v} \\times 1{,}5$.`,
          solution: `$$d = ${v} \\times 1{,}5 = ${dist}\\text{ km}$$`
        };
      }
    }
  },
_h5_cfg5P2() {
    const VIT = "**Vitesse moyenne** : $v = \\dfrac{d}{t}$, donc $d = v \\times t$ et $t = \\dfrac{d}{v}$ (avec des unités cohérentes : km, h, km/h).";
    const FCT = "**Grandeur en fonction d'une autre** : une formule permet de calculer la valeur d'une grandeur (par exemple un prix ou une aire) pour chaque valeur de l'autre grandeur (le nombre d'articles, une longueur…).";
    return {
      old: [2, 2, 2, 1],
      h1: [
        [/vitesse moyenne/, "La vitesse moyenne est la distance parcourue en une heure : divise la distance par la durée."],
        [/Consommation proportionnelle/, "Cherche combien de fois la distance de référence est contenue dans le trajet."],
        [/Calcul de distance/, "En une heure, le véhicule parcourt une distance égale à sa vitesse : multiplie par le nombre d'heures."],
        [/durée de trajet/, "Cherche combien d'heures il faut pour parcourir la distance, à raison de la vitesse donnée par heure."],
        [/Périmètre en fonction de la longueur/, "Écris le périmètre comme la somme des quatre côtés, puis réduis l'expression."],
        [/triangle équilatéral/, "Le triangle équilatéral a trois côtés de même longueur."],
        [/Aire en fonction/, "L'aire d'un rectangle est le produit de sa longueur par sa largeur."],
        [/Périmètre d'un carré/, "Le carré a quatre côtés de même longueur."],
        [/Volume d'eau/, "Chaque minute, le volume augmente du débit : multiplie le débit par le nombre de minutes."],
        [/Abonnement/, "Ajoute le prix de l'abonnement au prix de toutes les séances."],
        [/taxi/, "Ajoute la prise en charge au prix des kilomètres parcourus."],
        [/forfait fixe/, "Ajoute le forfait au prix de tous les jours d'utilisation."],
        [/Vitesse en/, "Convertis la durée en heures (fraction ou décimal), puis divise la distance par cette durée."],
        [/Distance en/, "Convertis la durée en heures décimales, puis multiplie par la vitesse."]
      ],
      h2: [
        [/[Vv]itesse|distance|durée|Distance|Consommation/, VIT]
      ],
      h2def: [FCT, FCT, FCT, VIT],
      f: {
        1: ['tableau_formule', 'lire_tableau'],
        2: ['lire_courbe', 'formule_ctx', 'point_tableau', 'courbe_max'],
        3: ['lire_courbe_antecedent', 'comparer_tarifs', 'tableau_formule'],
        4: ['seuil_tarifs', 'nuage_prevision', 'formule_trouver']
      }
    };
  },
_h5_gen5P2(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
    const FCT = "**Grandeur en fonction d'une autre** : à chaque valeur de la première grandeur correspond une seule valeur de la seconde, calculée par une formule ou lue dans un tableau ou sur un graphique.";
    const GR = "**Lecture graphique** : un point de la courbe a pour abscisse une valeur de la grandeur en abscisse (axe horizontal) et pour ordonnée la valeur correspondante de l'autre grandeur (axe vertical).";
    if (fam === 'tableau_formule') {
      const a = R(2, 9), b = R(1, 15), xs = [1, 2, 3, 4, 5].map(x => x * (t >= 3 ? 2 : 1)), k = R(0, 4), x = xs[k];
      const tab = `| $x$ | ${xs.map((v, i) => (i === k ? `$${v}$` : `$${v}$`)).join(' | ')} |\n|:-:|${xs.map(() => ':-:').join('|')}|\n| $y$ | ${xs.map((v, i) => (i === k ? '$?$' : `$${a * v + b}$`)).join(' | ')} |`;
      return this._h5_q({
        title: 'Compléter un tableau de valeurs',
        statement: `La grandeur $y$ est donnée en fonction de $x$ par la formule $y = ${a}x + ${b}$.\n\n${tab}\n\n**Quelle valeur doit remplacer le point d'interrogation ?**`,
        answer: String(a * x + b),
        hint1: `Remplace $x$ par la valeur de la colonne incomplète dans la formule.`,
        hint2: FCT + ' Ici, on remplace $x$ par sa valeur dans la formule (en rétablissant le signe ×).',
        solution: `Pour $x = ${x}$ : $y = ${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${a * x + b}$.`,
        _v: { k: '5P2.f', a, b, x }
      });
    }
    if (fam === 'lire_tableau') {
      const h = [8, 10, 12, 14, 16, 18], T = h.map(() => R(4, 22)), k = R(0, 5), inv = Math.random() < 0.4 && new Set(T).size === 6;
      const tab = `| Heure (h) | ${h.map(v => `$${v}$`).join(' | ')} |\n|:-:|${h.map(() => ':-:').join('|')}|\n| Température (°C) | ${T.map(v => `$${v}$`).join(' | ')} |`;
      return this._h5_q({
        title: inv ? "Lire l'heure pour une température donnée" : 'Lire la température pour une heure donnée',
        statement: `Le tableau donne la température relevée au cours d'une journée.\n\n${tab}\n\n${inv ? `**À quelle heure la température était-elle de $${T[k]}$ °C ?**` : `**Quelle était la température à $${h[k]}$ h ?**`}`,
        answer: String(inv ? h[k] : T[k]),
        hint1: inv ? 'Cherche la valeur de température dans la deuxième ligne, puis lis l\'heure au-dessus.' : 'Cherche l\'heure dans la première ligne, puis lis la température juste en dessous.',
        hint2: inv ? `**Tableau de valeurs** : chaque colonne associe une heure à une température. Ici, repère la colonne où figure $${T[k]}$ °C.` : `**Tableau de valeurs** : chaque colonne associe une heure à une température. Ici, repère la colonne de $${h[k]}$ h.`,
        solution: inv ? `Dans la ligne des températures, $${T[k]}$ °C est sous $${h[k]}$ h.\n**Conclusion** : à $${h[k]}$ h.` : `Dans la colonne de $${h[k]}$ h, on lit $${T[k]}$ °C.\n**Conclusion** : $${T[k]}$ °C.`,
        _v: { k: '5P2.tab', h, T, kk: k, inv }
      });
    }
    const mkCurve = () => { const pts = []; let y = R(2, 6) * 2; for (let x = 0; x <= 12; x++) { pts.push([x, y]); y = Math.max(0, Math.min(24, y + this.randChoice([-2, 0, 2, 2, 4]) * (x < 7 ? 1 : -1))); } return pts; };
    if (fam === 'lire_courbe' || fam === 'lire_courbe_antecedent' || fam === 'courbe_max') {
      let pts = mkCurve();
      if (fam === 'courbe_max') {
        const top = c => Math.max(...c.map(q => q[1]));
        while (pts.filter(p => p[1] === top(pts)).length !== 1 || pts[0][1] === top(pts)) pts = mkCurve();
      }
      const fig = this._h5_curve(pts, 1, 2, 'Durée (h)', 'Température (°C)', 12, 24);
      if (fam === 'lire_courbe') {
        const x = R(1, 11);
        return this._h5_q({
          title: 'Lire la température pour une durée donnée',
          statement: `La courbe représente la température d'un four en fonction de la durée de chauffe.\n**Quelle est la température au bout de $${x}$ h ?**\n${fig}`,
          answer: String(pts[x][1]),
          hint1: 'Pars de la durée sur l\'axe horizontal, monte verticalement jusqu\'à la courbe, puis va horizontalement jusqu\'à l\'axe vertical.',
          hint2: GR + ` Ici, cherche le point de la courbe d'abscisse $${x}$ et lis son ordonnée (une graduation verticale vaut $2$ °C).`,
          solution: `Le point de la courbe d'abscisse $${x}$ a pour ordonnée $${pts[x][1]}$.\n**Conclusion** : la température est de $${pts[x][1]}$ °C au bout de $${x}$ h.`,
          _v: { k: '5P2.img', pts, x }
        });
      }
      if (fam === 'lire_courbe_antecedent') {
        const cand = pts.filter((p, i) => pts.filter(q => q[1] === p[1]).length === 1 && i > 0);
        if (!cand.length) return this._h5_gen5P2(t, 'tableau_formule');
        const p = this.randChoice(cand);
        return this._h5_q({
          title: 'Lire la durée pour une température donnée',
          statement: `La courbe représente la température d'un four en fonction de la durée de chauffe.\n**Au bout de combien d'heures la température vaut-elle $${p[1]}$ °C ?** (une seule réponse possible)\n${fig}`,
          answer: String(p[0]),
          hint1: 'Pars cette fois de la température sur l\'axe vertical, va horizontalement jusqu\'à la courbe, puis descends jusqu\'à l\'axe horizontal.',
          hint2: GR + ` Ici, cherche le point de la courbe d'ordonnée $${p[1]}$ et lis son abscisse.`,
          solution: `La droite horizontale d'ordonnée $${p[1]}$ coupe la courbe au point d'abscisse $${p[0]}$.\n**Conclusion** : au bout de $${p[0]}$ h.`,
          _v: { k: '5P2.ant', pts, y: p[1] }
        });
      }
      const M = Math.max(...pts.map(q => q[1])), xm = pts.find(q => q[1] === M)[0];
      return this._h5_q({
        title: 'Maximum sur un graphique',
        statement: `La courbe représente la température d'un four en fonction de la durée de chauffe.\n**Au bout de combien d'heures la température est-elle la plus élevée ?**\n${fig}`,
        answer: String(xm),
        hint1: 'Repère le point le plus haut de la courbe, puis lis son abscisse (et non son ordonnée).',
        hint2: GR + " Le maximum correspond au point le plus haut de la courbe : ici, c'est son abscisse qui répond à la question (une graduation horizontale vaut $1$ h).",
        solution: `Le point le plus haut de la courbe a pour ordonnée $${M}$ (température maximale) et pour abscisse $${xm}$.\n**Conclusion** : au bout de $${xm}$ h.`,
        _v: { k: '5P2.max', pts }
      });
    }
    if (fam === 'nuage_prevision') {
      const k = R(2, 8), N2 = R(12, 25), ctx = this.randChoice([
        { d: 'la distance parcourue par un robot en fonction de la durée', x: 'Durée (s)', y: 'Distance (m)', q: (n) => `quelle distance (en m) peut-on prévoir au bout de $${n}$ s`, u: 'm', px: 's' },
        { d: "l'allongement d'un ressort en fonction de la masse accrochée", x: 'Masse accrochée (kg)', y: 'Allongement (cm)', q: (n) => `quel allongement (en cm) peut-on prévoir pour une masse de $${n}$ kg`, u: 'cm', px: 'kg' }
      ]);
      let xs;
      do { xs = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5).sort((p, q) => p - q); } while (!xs.slice(1, 4).some(x => x >= 3 && x <= 8));
      const io = this.randChoice([1, 2, 3].filter(i => xs[i] >= 3 && xs[i] <= 8)), sg = this.randChoice([-2, 2]);
      const pts = xs.map((x, i) => [x, k * x + (i === io ? sg * k : 0)]);
      const ref = this.randChoice(xs.filter((x, i) => i !== io));
      const fig = this._h5_curve(pts, 1, k, ctx.x, ctx.y, 10, k * 10, true);
      return this._h5_q({
        title: 'Nuage de points : prévoir une valeur',
        statement: `On a mesuré ${ctx.d}. Chaque point du nuage ci-dessous représente une mesure ; l'un d'eux est manifestement une erreur de mesure.\n**En écartant ce point, ${ctx.q(N2)} ?**\n${fig}`,
        answer: String(k * N2),
        hint1: "Repère le point qui s'écarte des autres et ne t'en sers pas : les autres sont alignés avec l'origine, la situation est donc proportionnelle.",
        hint2: `Lis les coordonnées du point d'abscisse $${ref}$, qui est bien aligné avec les autres : divise son ordonnée par $${ref}$ pour obtenir le coefficient de proportionnalité, puis utilise-le pour $${N2}$.`,
        solution: `**Étape 1** : le point d'abscisse $${xs[io]}$ s'écarte nettement de la droite formée par les autres : on ne le prend pas en compte.\n**Étape 2** : les autres points sont alignés avec l'origine. Le point $(${ref} ; ${k * ref})$ donne le coefficient $${k * ref} \\div ${ref} = ${k}$.\n**Étape 3** : $${N2} \\times ${k} = ${k * N2}$.\n**Conclusion** : on peut prévoir $${k * N2}$ ${ctx.u}.`,
        _v: { k: '5P2.nuage', kk: k, xs, io, sg, N2 }
      });
    }
    if (fam === 'formule_ctx') {
      const p = R(3, 9) / 2, f = R(2, 10), n = R(2, 12);
      return this._h5_q({
        title: 'Calculer avec une formule « en fonction de »',
        statement: `Le prix $P$ (en €) d'une commande de $n$ photos est donné en fonction de $n$ par : $P = ${N(p)} \\times n + ${f}$ (frais d'envoi compris).\n**Quel est le prix (en €) de $${n}$ photos ?**`,
        answer: this._h5_a(p * n + f),
        hint1: 'Remplace $n$ par le nombre de photos dans la formule, puis calcule en respectant les priorités.',
        hint2: FCT,
        solution: `$P = ${N(p)} \\times ${n} + ${f} = ${N(p * n)} + ${f} = ${N(p * n + f)}$.\n**Conclusion** : $${n}$ photos coûtent $${N(p * n + f)}$ €.`,
        _v: { k: '5P2.ctx', p, f, n }
      });
    }
    if (fam === 'point_tableau') {
      const a = R(2, 5), xs = [0, 1, 2, 3, 4], ys = xs.map(x => a * x), k = R(1, 4);
      const tab = `| Côté $c$ (cm) | ${xs.map(v => `$${v}$`).join(' | ')} |\n|:-:|${xs.map(() => ':-:').join('|')}|\n| Périmètre (cm) | ${ys.map(v => `$${v}$`).join(' | ')} |`;
      return this._h5_q({
        title: 'Point à placer pour tracer une courbe',
        statement: `Le tableau donne le périmètre d'un polygone régulier en fonction de la longueur $c$ de son côté.\n\n${tab}\n\nOn représente le périmètre en fonction du côté dans un repère (côté en abscisse, périmètre en ordonnée).\n**Quelles sont les coordonnées du point associé à la colonne $c = ${xs[k]}$ ?** (sous la forme $(x;y)$)`,
        answer: `(${xs[k]};${ys[k]})`,
        hint1: 'Chaque colonne du tableau donne un point : la valeur de la première ligne est l\'abscisse, celle de la seconde l\'ordonnée.',
        hint2: "**Représentation graphique** : pour représenter une grandeur en fonction d'une autre, on place les points de coordonnées (valeur de la grandeur en abscisse ; valeur correspondante en ordonnée), puis on les relie si cela a du sens.",
        solution: `Pour $c = ${xs[k]}$, le périmètre vaut $${ys[k]}$ : on place le point de coordonnées $(${xs[k]} ; ${ys[k]})$.`,
        _v: { k: '5P2.pt', x: xs[k], y: ys[k] }
      });
    }
    if (fam === 'comparer_tarifs') {
      const pA = R(6, 10), fB = R(10, 40), pB = R(2, pA - 2), n = R(2, 15);
      const A = pA * n, B = fB + pB * n;
      return this._h5_q({
        title: 'Comparer deux tarifs',
        statement: `Une piscine propose deux tarifs :\n- **tarif A** : $${pA}$ € l'entrée ;\n- **tarif B** : abonnement de $${fB}$ € puis $${pB}$ € l'entrée.\nLéa compte aller $${n}$ fois à la piscine. **Quelle somme (en €) économise-t-elle en choisissant le tarif le plus avantageux ?** (0 si les deux tarifs sont égaux)`,
        answer: String(Math.abs(A - B)),
        hint1: 'Calcule le prix payé avec chacun des deux tarifs pour ce nombre d\'entrées, puis compare.',
        hint2: "Exprimer chaque prix **en fonction du nombre d'entrées** $n$ : tarif A $= p_A \\times n$, tarif B $=$ abonnement $+ p_B \\times n$.",
        solution: `**Étape 1** : tarif A : $${pA} \\times ${n} = ${A}$ €.\n**Étape 2** : tarif B : $${fB} + ${pB} \\times ${n} = ${B}$ €.\n**Conclusion** : ${A === B ? 'les deux tarifs sont égaux : aucune économie' : `le tarif ${A < B ? 'A' : 'B'} est le plus avantageux ; elle économise $${Math.abs(A - B)}$ €`}.`,
        _v: { k: '5P2.cmp', pA, fB, pB, n }
      });
    }
    if (fam === 'seuil_tarifs') {
      const pA = R(6, 10), pB = R(2, pA - 2), fB = R(10, 50); let n = 1; while (fB + pB * n >= pA * n) n++;
      return this._h5_q({
        title: 'Défi : à partir de combien ?',
        statement: `Un cinéma propose : **tarif A** : $${pA}$ € la séance ; **tarif B** : carte annuelle de $${fB}$ € puis $${pB}$ € la séance.\n**À partir de combien de séances le tarif B devient-il strictement moins cher que le tarif A ?**`,
        answer: String(n),
        hint1: 'Construis un tableau de valeurs des deux prix en fonction du nombre de séances, ou compare l\'écart gagné à chaque séance avec le prix de la carte.',
        hint2: "Chaque prix s'exprime **en fonction du nombre de séances** $n$ : $A = p_A \\times n$ et $B =$ carte $+ p_B \\times n$ ; on cherche le plus petit $n$ tel que $B < A$.",
        solution: `**Étape 1** : à chaque séance, le tarif B fait économiser $${pA} - ${pB} = ${pA - pB}$ € par rapport au tarif A.\n**Étape 2** : il faut que ces économies dépassent strictement le prix de la carte ($${fB}$ €) : $${pA - pB} \\times ${n - 1} = ${(pA - pB) * (n - 1)}$ ne suffit pas, $${pA - pB} \\times ${n} = ${(pA - pB) * n}$ convient.\n**Vérification** : pour $${n}$ séances, A $= ${pA * n}$ € et B $= ${fB + pB * n}$ €.\n**Conclusion** : à partir de $${n}$ séances.`,
        _v: { k: '5P2.seuil', pA, pB, fB }
      });
    }
    const a = R(2, 9), b = R(3, 30), x1 = R(1, 4), x2 = x1 + R(1, 4);
    return this._h5_q({
      title: 'Défi : retrouver la part fixe',
      statement: `Le prix $P$ (en €) d'une location de vélo est de la forme $P = a \\times h + b$, où $h$ est la durée en heures, $a$ le prix d'une heure et $b$ une part fixe.\nPour $${x1}$ h on paie $${a * x1 + b}$ €, et pour $${x2}$ h on paie $${a * x2 + b}$ €.\n**Quelle est la part fixe $b$ (en €) ?**`,
      answer: String(b),
      hint1: 'La différence entre les deux prix ne vient que des heures supplémentaires : déduis-en le prix d\'une heure.',
      hint2: FCT + " Ici, quand $h$ augmente de 1, le prix augmente toujours de $a$.",
      solution: `**Étape 1** : $${x2 - x1}$ ${x2 - x1 > 1 ? 'heures de plus coûtent' : 'heure de plus coûte'} $${a * x2 + b} - ${a * x1 + b} = ${a * (x2 - x1)}$ €, donc $a = ${a * (x2 - x1)} \\div ${x2 - x1} = ${a}$.\n**Étape 2** : $${a * x1 + b} = ${a} \\times ${x1} + b$, donc $b = ${a * x1 + b} - ${a * x1} = ${b}$.\n**Conclusion** : la part fixe est de $${b}$ €.`,
      _v: { k: '5P2.b', x1, y1: a * x1 + b, x2, y2: a * x2 + b }
    });
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_5P2() {
      const a = rnd(2, 6), b = rnd(2, 9), c = rnd(2, 9);
      return {
        type: 'relations', sujet: 'remplacer une lettre', intro: `Le prix $P$ d'une location, en euros, dépend du nombre $h$ d'heures : $P = ${a}h + ${b}$. ${nom()} calcule $P$ pour $h = ${c}$.`, fausse: 2, v: { P: a * c + b, h: c },
        lignes: [`$P = ${a}h + ${b}$`, `$P = ${a}${c} + ${b}$`, `$P = ${a * 10 + c + b}$`],
        pourquoi: `$${a}h$ veut dire $${a} \\times h$ : il faut écrire $${a} \\times ${c}$.`,
        correction: `$P = ${a} \\times ${c} + ${b} = ${a * c} + ${b} = ${a * c + b}$.`,
        demande: 'Combien vaut $P$, en euros ?', reponse: a * c + b, cible: 'P',
        indice: 'Quel signe est sous-entendu entre un nombre et une lettre ?', indice2: 'Réécris la formule avec tous les signes $\\times$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5P2"] = "4b2ba2";
