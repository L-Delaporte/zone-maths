// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5D1(tier = 1, mastery = 0) {
    return this._h5_run('5D1', tier, mastery);
  },
_h5_bars(cats, vals, g, yLabel = 'Effectif', y0 = 0) {
    const maxV = Math.ceil(Math.max(...vals) / g) * g, H = 150, top = 20, left = 40, bw = 36, gap = 22;
    const W = left + cats.length * (bw + gap) + 10, Y = v => top + H - ((v - y0) / (maxV - y0)) * H;
    let s = '';
    for (let v = y0; v <= maxV; v += g) s += this._h5_ln(left, Y(v), W - 5, Y(v), { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 }) + this._h5_tx(left - 6, Y(v) + 4, String(v), { anchor: 'end', size: 10, weight: 500 });
    s += this._h5_ln(left, top - 5, left, top + H, { w: 1.5 }) + this._h5_ln(left, top + H, W - 5, top + H, { w: 1.5 });
    cats.forEach((c, i) => {
      const x = left + gap / 2 + i * (bw + gap);
      s += `<rect x="${x}" y="${Y(vals[i]).toFixed(1)}" width="${bw}" height="${(top + H - Y(vals[i])).toFixed(1)}" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1"/>`;
      s += this._h5_tx(x + bw / 2, top + H + 16, c, { size: 10, weight: 500 });
    });
    s += this._h5_tx(6, 12, yLabel, { anchor: 'start', size: 10 });
    return this._h5_svg(W, top + H + 26, s, Math.min(360, W * 1.4));
  },
_h5_serie(xs, ys, g, y0, yMax, xLab, yLab) {
    const L = 46, T = 22, Wp = 276, Hp = 160, X = i => L + (i + 0.5) * Wp / xs.length, Y = y => T + Hp - ((y - y0) / (yMax - y0)) * Hp;
    const grid = { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 };
    let s = '';
    for (let y = y0; y <= yMax + 1e-9; y += g) s += this._h5_ln(L, Y(y), L + Wp, Y(y), grid) + this._h5_tx(L - 5, Y(y) + 4, this._h5_a(y), { anchor: 'end', size: 10, weight: 500 });
    xs.forEach((c, i) => { s += this._h5_ln(X(i), T, X(i), T + Hp, grid) + this._h5_tx(X(i), T + Hp + 14, c, { size: 10, weight: 500 }); });
    s += this._h5_ln(L, T + Hp, L + Wp + 8, T + Hp, { w: 1.6 }) + this._h5_ln(L, T + Hp, L, T - 6, { w: 1.6 });
    s += `<polyline points="${ys.map((y, i) => `${X(i).toFixed(1)},${Y(y).toFixed(1)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2"/>`;
    ys.forEach((y, i) => { s += `<circle cx="${X(i).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="3.5" fill="#2563eb"/>`; });
    s += this._h5_tx(L + Wp + 8, T + Hp + 28, xLab, { anchor: 'end', size: 10 }) + this._h5_tx(4, 12, yLab, { anchor: 'start', size: 10 });
    return this._h5_svg(L + Wp + 14, T + Hp + 34, s, 360);
  },
_h5_old5D1(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['total_sum', 'missing_count', 'mode_max']);
      if (subType === 'total_sum') {
        const e1 = this.randInt(4, 9);
        const e2 = this.randInt(5, 11);
        const e3 = this.randInt(3, 8);
        const total = e1 + e2 + e3;
        return {
          chapterId: '5D1',
          tier: 1,
          title: "Calcul de l'effectif total",
          statement: `Dans un club de sport, il y a $${e1}$ benjamins, $${e2}$ minimes et $${e3}$ cadets.\n**Quel est l'effectif total d'adhérents de ce club ?**`,
          type: "exact",
          answer: String(total),
          hint1: "L'effectif total est la somme de tous les effectifs.",
          solution: `$$N_{\\text{total}} = ${e1} + ${e2} + ${e3} = ${total}$$`
        };
      } else if (subType === 'missing_count') {
        const total = this.randChoice([25, 28, 30, 32]);
        const e1 = this.randInt(7, 10);
        const e2 = this.randInt(8, 12);
        const e3 = total - e1 - e2;
        return {
          chapterId: '5D1',
          tier: 1,
          title: "Retrouver un effectif manquant",
          statement: `Dans une classe de $${total}$ élèves, $${e1}$ étudient l'espagnol, $${e2}$ étudient l'allemand et le reste étudie l'italien.\n**Combien d'élèves étudient l'italien ?**`,
          type: "exact",
          answer: String(e3),
          hint1: `Soustrais les effectifs connus à l'effectif total : $${total} - ${e1} - ${e2}$.`,
          solution: `$$N_{\\text{italien}} = ${total} - (${e1} + ${e2}) = ${total} - ${e1 + e2} = ${e3}$$`
        };
      } else {
        const sports = ["Football", "Basketball", "Natation", "Tennis"];
        const counts = [this.randInt(6, 9), this.randInt(10, 14), this.randInt(4, 7), this.randInt(2, 5)];
        const maxIdx = counts.indexOf(Math.max(...counts));
        const maxSport = sports[maxIdx];
        return {
          chapterId: '5D1',
          tier: 1,
          title: "Lecture d'un effectif maximal",
          statement: `Voici la répartition des élèves selon leur sport favori :\n- Football : $${counts[0]}$\n- Basketball : $${counts[1]}$\n- Natation : $${counts[2]}$\n- Tennis : $${counts[3]}$\n\n**Quel est l'effectif du sport le plus pratiqué ?**`,
          type: "exact",
          answer: String(counts[maxIdx]),
          hint1: `Repère le plus grand nombre dans la liste (c'est le sport « ${maxSport} »).`,
          solution: `Le sport le plus pratiqué est le ${maxSport} avec un effectif maximal de **${counts[maxIdx]}** élèves.`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['freq_fraction', 'freq_decimal', 'find_count']);
      if (subType === 'freq_fraction') {
        const eff = this.randInt(3, 8);
        const total = this.randChoice([10, 20, 25]);
        const [sN, sD] = this.simplifyFraction(eff, total);
        return {
          chapterId: '5D1',
          tier: 2,
          title: "Fréquence sous forme de fraction",
          statement: `Sur un effectif total de $${total}$ élèves, $${eff}$ ont choisi l'espagnol comme langue vivante.\n**Quelle est la fréquence de ce groupe ?** (Donner le résultat sous forme de fraction)`,
          type: "exact",
          answer: `${sN}/${sD}`,
          placeholder: "Ex: 2/5",
          hint1: "Formule : $\\text{Fréquence} = \\frac{\\text{effectif}}{\\text{effectif total}}$.",
          solution: `$$\\text{Fréquence} = \\frac{${eff}}{${total}} = ${this.formatFraction(eff, total)}$$`
        };
      } else if (subType === 'freq_decimal') {
        const cases = [
          { eff: 5, total: 10, dec: "0,5" },
          { eff: 3, total: 10, dec: "0,3" },
          { eff: 7, total: 10, dec: "0,7" },
          { eff: 5, total: 20, dec: "0,25" },
          { eff: 4, total: 20, dec: "0,2" },
          { eff: 8, total: 20, dec: "0,4" }
        ];
        const item = this.randChoice(cases);
        return {
          chapterId: '5D1',
          tier: 2,
          title: "Fréquence sous forme d'écriture décimale",
          statement: `Dans un groupe de $${item.total}$ personnes, $${item.eff}$ ont les yeux bleus.\n**Donner la fréquence de ce caractère sous forme décimale.**`,
          type: "exact",
          answer: item.dec,
          hint1: `Calcule le quotient décimal : $${item.eff} \\div ${item.total}$.`,
          solution: `$$\\text{Fréquence} = \\frac{${item.eff}}{${item.total}} = ${item.eff} \\div ${item.total} = ${item.dec.replace(',', '{,}')}$$`
        };
      } else {
        const total = this.randChoice([30, 40, 50]);
        const dec0 = this.randChoice([0.2, 0.3, 0.4, 0.5]), dec = this._h5_n(dec0);
        const count = Math.round(total * dec0);
        return {
          chapterId: '5D1',
          tier: 2,
          title: "Retrouver un effectif à partir d'une fréquence",
          statement: `Dans une classe de $${total}$ élèves, la fréquence des demi-pensionnaires est de $${dec}$.\n**Combien d'élèves sont demi-pensionnaires ?**`,
          type: "exact",
          answer: String(count),
          hint1: `Multiplie l'effectif total par la fréquence : $${total} \\times ${dec}$.`,
          solution: `$$\\text{Effectif} = ${total} \\times ${dec} = ${count}\\text{ élèves}$$`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['pct_table', 'missing_pct']);
      if (subType === 'pct_table') {
        const eff = this.randChoice([3, 5, 6, 8, 12]);
        const total = this.randChoice([20, 25, 50]);
        const pct = (eff / total) * 100;
        return {
          chapterId: '5D1',
          tier: 3,
          title: "Fréquence exprimée en pourcentage",
          statement: `Dans une classe de $${total}$ élèves, $${eff}$ portent des lunettes.\n**Quel est le pourcentage d'élèves portant des lunettes ?** (Saisir uniquement le nombre, par exemple 25)`,
          type: "exact",
          answer: String(pct),
          hint1: `Calcule $\\frac{${eff}}{${total}} \\times 100$.`,
          solution: `$$\\text{Fréquence} = \\frac{${eff}}{${total}} \\times 100 = ${pct}\\%$$`
        };
      } else {
        const p1 = this.randChoice([25, 30, 40]);
        const p2 = this.randChoice([20, 30, 35]);
        const p3 = 100 - p1 - p2;
        return {
          chapterId: '5D1',
          tier: 3,
          title: "Pourcentage complémentaire d'une série",
          statement: `Dans une enquête, les personnes interrogées ont voté pour trois options :\n- Option A : $${p1}\\%$\n- Option B : $${p2}\\%$\n- Option C : le reste\n\n**Quel est le pourcentage de personnes ayant choisi l'option C ?** (Saisir uniquement le nombre, par exemple ${p3})`,
          type: "exact",
          answer: String(p3),
          hint1: `La somme de tous les pourcentages d'une population vaut toujours $100\\%$. Soustrais $${p1}$ et $${p2}$ à 100.`,
          solution: `$$\\text{Option C} = 100\\% - (${p1}\\% + ${p2}\\%) = 100\\% - ${p1 + p2}\\% = ${p3}\\%$$`
        };
      }
    } else {
      let tot, eff;
      do {
        tot = this.randChoice([12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120]);
        eff = this.randInt(2, Math.floor(tot * 0.6));
      } while ((360 * eff) % tot !== 0);
      const deg = (360 * eff) / tot;
      const [groupe, pop] = this.randChoice([
        ['qui viennent à vélo', 'élèves'], ['qui viennent en bus', 'élèves'], ['qui viennent à pied', 'élèves'],
        ['qui pratiquent le football', 'adhérents'], ['qui ont choisi l\'option théâtre', 'élèves'], ['qui préfèrent le chocolat noir', 'personnes interrogées']
      ]);
      if (Math.random() < 0.4) {
        return {
          chapterId: '5D1',
          tier: 4,
          title: "Défi : Effectif à partir d'un angle de diagramme circulaire",
          statement: `Un diagramme circulaire représente la répartition de $${tot}$ ${pop}. Le secteur correspondant au groupe de ceux ${groupe} a un angle de $${deg}^\\circ$.\n\n**Combien ${/^[aeiouéè]/i.test(pop) ? "d'" : 'de '}${pop} compte ce groupe ?**`,
          type: "exact",
          answer: String(eff),
          hint1: `Le disque complet ($360^\\circ$) représente les $${tot}$ ${pop}. Utilise la proportionnalité : $\\text{Effectif} = \\frac{${deg}}{360} \\times ${tot}$.`,
          solution: `Par proportionnalité avec les $360^\\circ$ du disque complet :\n$$\\text{Effectif} = \\frac{${deg}}{360} \\times ${tot} = ${eff}$$`
        };
      }
      return {
        chapterId: '5D1',
        tier: 4,
        title: "Défi : Angle dans un diagramme circulaire (Proportionnalité à 360°)",
        statement: `Pour représenter la répartition de $${tot}$ ${pop} dans un diagramme circulaire, on s'intéresse au groupe des $${eff}$ ${pop} ${groupe}.\n\n**Quelle doit être la mesure en degrés de l'angle du secteur circulaire représentant ce groupe ?**`,
        type: "exact",
        answer: String(deg),
        hint1: `Le disque complet représente $360^\\circ$ pour les $${tot}$ ${pop}. Utilise la proportionnalité : $\\text{Angle} = \\frac{${eff}}{${tot}} \\times 360^\\circ$.`,
        solution: `Par proportionnalité avec les $360^\\circ$ du cercle complet :\n$$\\text{Angle} = \\frac{${eff}}{${tot}} \\times 360^\\circ = ${deg}^\\circ$$`
      };
    }
  },
_h5_cfg5D1() {
    const EFF = "**Effectifs** : l'effectif d'une valeur est le nombre de fois où elle apparaît ; l'effectif total est la somme de tous les effectifs.";
    const FREQ = "**Fréquence** : $f = \\dfrac{\\text{effectif}}{\\text{effectif total}}$ ; elle peut s'écrire en fraction, en écriture décimale ou en pourcentage (en multipliant par 100). La somme des fréquences vaut 1 (ou 100 %).";
    const CIRC = "**Diagramme circulaire** : les angles des secteurs sont proportionnels aux effectifs ; le disque entier ($360°$) représente l'effectif total.";
    return {
      old: [2, 2, 2, 2],
      h1: [
        [/effectif manquant/, "Additionne les effectifs connus, puis retire ce total de l'effectif total."],
        [/effectif maximal/, "Repère la plus grande valeur parmi les effectifs donnés."],
        [/effectif total/, "Additionne tous les effectifs."],
        [/écriture décimale/, "Divise l'effectif par l'effectif total."],
        [/à partir d'une fréquence/, "Multiplie l'effectif total par la fréquence."],
        [/forme de fraction/, "Écris la fraction effectif sur effectif total, puis simplifie-la si possible."],
        [/en pourcentage/, "Calcule la fréquence, puis multiplie par 100."],
        [/complémentaire/, "La somme de tous les pourcentages vaut 100 % : retire les pourcentages connus."],
        [/Effectif à partir d'un angle/, "Le disque entier correspond à l'effectif total : utilise la proportionnalité entre angle et effectif."],
        [/Angle dans un diagramme/, "Le disque entier correspond à l'effectif total : utilise la proportionnalité entre effectif et angle."]
      ],
      h2: [
        [/Fréquence|pourcentage|Pourcentage/, FREQ],
        [/diagramme circulaire|Angle dans/, CIRC]
      ],
      h2def: [EFF, FREQ, FREQ, CIRC],
      f: {
        1: ['lire_barres', 'lire_cartesien'],
        2: ['moyenne_simple', 'lire_barres_total', 'choisir_rep', 'cartesien_ecart', 'tableur_formule'],
        3: ['moyenne_contexte', 'freq_barres', 'freq_manquante', 'cartesien_evolution', 'tableur_valeur', 'trompeur'],
        4: ['note_manquante', 'moyenne_decalage', 'trompeur', 'moyenne_ponderee']
      }
    };
  },
_h5_gen5D1(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex), N = x => this._h5_n(x);
    const MOY = "**Moyenne** d'une série : somme de toutes les valeurs divisée par le nombre de valeurs.";
    const MOYP = MOY + " Avec des effectifs : Moyenne $= \\dfrac{\\text{somme des (valeur × effectif)}}{\\text{effectif total}}$.";
    const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const FREQ = "**Fréquence** : $f = \\dfrac{\\text{effectif}}{\\text{effectif total}}$ ; en pourcentage : $f \\times 100$.";
    const ctxs = [
      { q: 'Sport préféré des élèves de 5e', cats: ['Foot', 'Basket', 'Danse', 'Judo', 'Tennis'] },
      { q: 'Moyen de transport pour venir au collège', cats: ['Bus', 'Vélo', 'Pied', 'Voiture'] },
      { q: 'Fruit préféré', cats: ['Pomme', 'Fraise', 'Kiwi', 'Banane', 'Poire'] }
    ];
    if (fam === 'lire_barres' || fam === 'lire_barres_total' || fam === 'freq_barres') {
      const c = this.randChoice(ctxs), g = this.randChoice([1, 2, 5]);
      const vals = c.cats.map(() => R(1, 8) * g);
      const tot = vals.reduce((a, b) => a + b, 0), k = R(0, c.cats.length - 1);
      const fig = this._h5_bars(c.cats, vals, g);
      if (fam === 'lire_barres') return this._h5_q({
        title: 'Lire un diagramme en barres',
        statement: `Le diagramme ci-dessous donne les réponses à l'enquête « ${c.q} ».\n**Quel est l'effectif de la catégorie « ${c.cats[k]} » ?**\n${fig}`,
        answer: String(vals[k]),
        hint1: 'Repère le haut de la barre, puis lis la valeur correspondante sur l\'axe vertical (attention à la graduation).',
        hint2: "**Diagramme en barres** : la hauteur de chaque barre est égale (ou proportionnelle) à l'effectif de la catégorie.",
        solution: `Le haut de la barre « ${c.cats[k]} » est au niveau de $${vals[k]}$ sur l'axe des effectifs.\n**Conclusion** : l'effectif est $${vals[k]}$.`,
        _v: { k: '5D1.bar', vals, i: k, m: 'eff' }
      });
      if (fam === 'lire_barres_total') return this._h5_q({
        title: 'Effectif total à partir d\'un diagramme',
        statement: `Le diagramme ci-dessous donne les réponses à l'enquête « ${c.q} ».\n**Combien de personnes ont répondu à l'enquête ?**\n${fig}`,
        answer: String(tot),
        hint1: 'Lis l\'effectif de chaque barre, puis additionne-les tous.',
        hint2: "**Effectif total** : c'est la somme des effectifs de toutes les catégories.",
        solution: `Effectifs lus : ${vals.join(' ; ')}.\nEffectif total : $${vals.join(' + ')} = ${tot}$.`,
        _v: { k: '5D1.bar', vals, i: k, m: 'tot' }
      });
      return this._h5_q({
        title: 'Fréquence lue sur un diagramme',
        statement: `Le diagramme ci-dessous donne les réponses à l'enquête « ${c.q} ».\n**Quelle est la fréquence de la catégorie « ${c.cats[k]} », en pourcentage (arrondi à l'unité) ?**\n${fig}`,
        answer: String(Math.round(100 * vals[k] / tot)),
        hint1: 'Il te faut l\'effectif de la catégorie et l\'effectif total (somme de toutes les barres).',
        hint2: FREQ,
        solution: `**Étape 1** : effectif de « ${c.cats[k]} » : $${vals[k]}$ ; effectif total : $${vals.join(' + ')} = ${tot}$.\n**Étape 2** : $f = \\dfrac{${vals[k]}}{${tot}} \\times 100 ${(100 * vals[k]) % tot === 0 ? '=' : '\\approx'} ${Math.round(100 * vals[k] / tot)}$.\n**Conclusion** : ${(100 * vals[k]) % tot === 0 ? '' : 'environ '}$${Math.round(100 * vals[k] / tot)}$ %.`,
        _v: { k: '5D1.bar', vals, i: k, m: 'pct' }
      });
    }
    if (fam === 'moyenne_simple') {
      const n = R(4, 6); let L; do { L = Array.from({ length: n }, () => R(5, 20)); } while (L.reduce((a, b) => a + b, 0) % n !== 0 && Math.random() < 0.6);
      const s = L.reduce((a, b) => a + b, 0), m = s / n, ok = Math.abs(m * 10 - Math.round(m * 10)) < 1e-9;
      return this._h5_q({
        title: 'Calculer une moyenne',
        statement: `Voici les notes (sur 20) obtenues par Lina à ses ${n} derniers contrôles : $${L.join(' \\; ; \\; ')}$.\n**Quelle est sa moyenne${ok ? '' : ' (arrondie au dixième)'} ?**`,
        answer: this._h5_a(Math.round(m * 10) / 10),
        hint1: 'Additionne toutes les notes, puis divise par le nombre de notes.',
        hint2: MOY,
        solution: `**Étape 1** : somme : $${L.join(' + ')} = ${s}$.\n**Étape 2** : $${s} \\div ${n} ${ok ? '=' : '\\approx'} ${N(Math.round(m * 10) / 10)}$.\n**Conclusion** : la moyenne est ${ok ? '' : 'environ '}$${N(Math.round(m * 10) / 10)}$.`,
        _v: { k: '5D1.moy', L }
      });
    }
    if (fam === 'moyenne_contexte') {
      const c = this.randChoice([
        { d: n => `la durée, en minutes, du trajet de Sacha pour venir au collège pendant $${n}$ jours`, lo: 8, hi: 35, u: 'minutes' },
        { d: n => `les précipitations, en mm, relevées par une station météo pendant $${n}$ jours`, lo: 0, hi: 18, u: 'mm', z: true },
        { d: n => `le nombre de spectateurs à $${n}$ séances de cinéma`, lo: 35, hi: 180, u: 'spectateurs' },
        { d: n => `la distance, en km, parcourue à vélo par Inès pendant $${n}$ jours`, lo: 15, hi: 120, tenth: true, u: 'km' },
        { d: n => `le prix, en euros, d'un même livre dans $${n}$ librairies`, lo: 120, hi: 240, tenth: true, u: 'euros' },
        { d: n => `la masse, en kg, de $${n}$ colis`, lo: 12, hi: 95, tenth: true, u: 'kg' }
      ]);
      const sc = c.tenth ? 10 : 1, n = c.tenth ? R(4, 5) : R(6, 8);
      let I, Si;
      do { I = Array.from({ length: n }, () => R(c.lo, c.hi)); Si = I.reduce((a, b) => a + b, 0); } while (Math.abs((Si * 10 / sc / n) % 1 - 0.5) < 1e-9 && c.tenth);
      const L = I.map(v => v / sc), S = Si / sc, ok = (Si * 10 / sc) % n === 0, rm = Math.round(Si * 10 / sc / n) / 10;
      return this._h5_q({
        title: 'Calculer une moyenne en contexte',
        statement: `Voici ${c.d(n)} : $${L.map(N).join(' \\; ; \\; ')}$.\n**Quelle est la moyenne de cette série${ok ? '' : ' (arrondie au dixième)'} ?**`,
        answer: this._h5_a(rm),
        hint1: `Additionne toutes les valeurs, puis divise par le nombre de valeurs${c.z ? ' (une valeur égale à $0$ compte aussi)' : ''}.`,
        hint2: `Il y a $${n}$ valeurs : la somme sera divisée par $${n}$. Le résultat garde l'unité des valeurs.`,
        solution: `**Étape 1** : somme : $${L.map(N).join(' + ')} = ${N(S)}$.\n**Étape 2** : $${N(S)} \\div ${n} ${ok ? '=' : '\\approx'} ${N(rm)}$.\n**Conclusion** : la moyenne est ${ok ? '' : 'environ '}$${N(rm)}$ ${c.u}.`,
        _v: { k: '5D1.moy', L }
      });
    }
    if (fam === 'lire_cartesien' || fam === 'cartesien_ecart' || fam === 'cartesien_evolution') {
      const HE = ['8 h', '10 h', '12 h', '14 h', '16 h', '18 h'], SE = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'], AN = ['2015', '2017', '2019', '2021', '2023', '2025'], JO = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], MO = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin'];
      const c = this.randChoice([
        { d: "la température relevée dans un jardin au cours d'une journée", xs: HE, bt: HE, at: HE.map(s => `à ${s}`), xl: 'Heure', yl: 'Température (°C)', g: 2, lo: 3, hi: 12, u: '°C',
          q: a => `Quelle température, en °C, a été relevée ${a} ?`, qm: 'À quel moment la température a-t-elle été la plus élevée ?', e: (a, b) => `Quel est l'écart de température, en °C, entre ${a} et ${b} ?`, h: 'Quelle a été la plus forte hausse de température, en °C, entre deux relevés consécutifs ?' },
        { d: "la hauteur d'une plante, mesurée chaque semaine", xs: SE, bt: SE.map(s => `la semaine ${s.slice(1)}`), at: SE.map(s => `en semaine ${s.slice(1)}`), xl: 'Semaine', yl: 'Hauteur (cm)', g: 5, mono: true, u: 'cm',
          q: a => `Quelle était la hauteur de la plante, en cm, ${a} ?`, e: (a, b) => `De combien de centimètres la plante a-t-elle grandi entre ${a} et ${b} ?`, h: 'Quelle a été la plus forte croissance de la plante, en cm, entre deux semaines consécutives ?' },
        { d: "le nombre de visiteurs d'un musée, mois après mois", xs: ['Janv.', 'Févr.', 'Mars', 'Avril', 'Mai', 'Juin'], bt: MO, at: MO.map(s => `en ${s}`), xl: 'Mois', yl: 'Visiteurs', g: 50, lo: 2, hi: 12, u: 'visiteurs',
          q: a => `Combien de visiteurs le musée a-t-il reçus ${a} ?`, qm: 'Quel mois le musée a-t-il reçu le plus de visiteurs ?', e: (a, b) => `Quel est l'écart du nombre de visiteurs entre ${a} et ${b} ?`, h: "Quelle a été la plus forte hausse du nombre de visiteurs d'un mois au suivant ?" },
        { d: "la hauteur d'eau d'un bassin, mesurée chaque jour", xs: ['Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.'], bt: JO, at: JO, xl: 'Jour', yl: 'Hauteur (cm)', g: 10, lo: 2, hi: 10, u: 'cm',
          q: a => `Quelle était la hauteur d'eau du bassin, en cm, ${a} ?`, qm: "Quel jour la hauteur d'eau a-t-elle été la plus élevée ?", e: (a, b) => `Quel est l'écart de hauteur d'eau, en cm, entre ${a} et ${b} ?`, h: "Quelle a été la plus forte hausse de la hauteur d'eau, en cm, d'un jour au lendemain ?" },
        { d: "le nombre d'habitants d'un village", xs: AN, bt: AN, at: AN.map(s => `en ${s}`), xl: 'Année', yl: 'Habitants', g: 100, lo: 3, hi: 12, u: 'habitants',
          q: a => `Combien d'habitants le village comptait-il ${a} ?`, qm: "En quelle année le village comptait-il le plus d'habitants ?", e: (a, b) => `Quel est l'écart du nombre d'habitants entre ${a} et ${b} ?`, h: "Quelle a été la plus forte hausse du nombre d'habitants entre deux relevés consécutifs ?" }
      ]);
      const n = c.xs.length, g = c.g;
      let ys;
      do {
        if (c.mono) { ys = [R(1, 3) * g]; for (let i = 1; i < n; i++) ys.push(ys[i - 1] + R(0, 3) * g); } else ys = c.xs.map(() => R(c.lo, c.hi) * g);
      } while (ys.filter(y => y === Math.max(...ys)).length !== 1 || ys.slice(1).every((y, i) => y <= ys[i]));
      const yMax = Math.max(...ys), rises = ys.slice(1).map((y, i) => y - ys[i]), best = Math.max(...rises);
      const fig = this._h5_serie(c.xs, ys, g, 0, Math.ceil(yMax / g) * g, c.xl, c.yl);
      const Q = ask => `Le graphique cartésien ci-dessous représente ${c.d}.\n**${ask}**\n${fig}`;
      const unit = v => `$${N(v)}$ ${c.u}`;
      if (fam === 'lire_cartesien') {
        if (!c.mono && Math.random() < 0.35) {
          const kM = ys.indexOf(yMax), others = this.shuffle([...Array(n).keys()].filter(i => i !== kM)).slice(0, 3);
          return this._h5_mcq({
            title: 'Repérer un maximum sur un graphique cartésien',
            statement: Q(c.qm),
            hint1: 'Cherche le point le plus haut du graphique.',
            hint2: "**Graphique cartésien** : chaque point associe une valeur de l'axe horizontal à une valeur de l'axe vertical. Descends du point le plus haut jusqu'à l'axe horizontal.",
            solution: `Le point le plus haut du graphique se trouve au-dessus de « ${c.xs[kM]} », au niveau de ${unit(yMax)}.\n**Conclusion** : ${c.at[kM]}.`,
            _v: { k: '5D1.car', ys, at: c.at, m: 'max' }
          }, Cap(c.at[kM]), others.map(i => Cap(c.at[i])));
        }
        const k = R(0, n - 1);
        return this._h5_q({
          title: 'Lire un graphique cartésien',
          statement: Q(c.q(c.at[k])),
          answer: String(ys[k]),
          hint1: "Repère le moment demandé sur l'axe horizontal, monte jusqu'au point du graphique, puis lis sa valeur sur l'axe vertical.",
          hint2: `**Graphique cartésien** : chaque point associe une valeur de l'axe horizontal à une valeur de l'axe vertical. Ici, l'axe vertical est gradué de $${g}$ en $${g}$.`,
          solution: `Au-dessus de « ${c.xs[k]} », le point du graphique est au niveau de $${N(ys[k])}$ sur l'axe vertical.\n**Conclusion** : la valeur cherchée est ${unit(ys[k])}.`,
          _v: { k: '5D1.car', ys, i: k, m: 'val' }
        });
      }
      if (fam === 'cartesien_ecart') {
        let i, j;
        do { i = R(0, n - 2); j = R(i + 1, n - 1); } while (ys[i] === ys[j]);
        const a = ys[i], b = ys[j], dif = Math.abs(a - b);
        return this._h5_q({
          title: 'Comparer deux valeurs sur un graphique cartésien',
          statement: Q(c.e(c.bt[i], c.bt[j])),
          answer: String(dif),
          hint1: 'Lis les deux valeurs sur le graphique, puis soustrais la plus petite de la plus grande.',
          hint2: `Commence par lire la valeur ${c.at[i]} sur l'axe vertical, puis fais de même ${c.at[j]}.`,
          solution: `${Cap(c.at[i])}, on lit ${unit(a)} ; ${c.at[j]}, on lit ${unit(b)}.\nÉcart : $${N(Math.max(a, b))} - ${N(Math.min(a, b))} = ${N(dif)}$.\n**Conclusion** : l'écart est de ${unit(dif)}.`,
          _v: { k: '5D1.car', ys, i, j, m: 'ecart' }
        });
      }
      const uniq = rises.filter(x => x === best).length === 1;
      const mode = this.randChoice(uniq ? ['hausse', 'periode', 'moyenne'] : ['hausse', 'moyenne']);
      const De = s => (/^[aeiouéè]/i.test(s) ? `d'${s}` : `de ${s}`);
      const detail = rises.map((d, i) => d > 0 ? `${De(c.bt[i])} à ${c.bt[i + 1]} : $${N(ys[i + 1])} - ${N(ys[i])} = ${N(d)}$` : null).filter(Boolean).join(' ; ');
      if (mode === 'hausse') return this._h5_q({
        title: 'Évolution lue sur un graphique cartésien',
        statement: Q(c.h),
        answer: String(best),
        hint1: "Pour chaque intervalle où le graphique monte, calcule la différence entre la valeur d'arrivée et la valeur de départ, puis garde la plus grande.",
        hint2: `Il y a $${n - 1}$ intervalles entre deux relevés consécutifs : ne retiens que ceux où la valeur augmente.`,
        solution: `Hausses entre relevés consécutifs : ${detail}.\n**Conclusion** : la plus forte hausse est de ${unit(best)}.`,
        _v: { k: '5D1.car', ys, m: 'hausse' }
      });
      if (mode === 'periode') {
        const iB = rises.indexOf(best), lab = i => `Entre ${c.bt[i]} et ${c.bt[i + 1]}`;
        return this._h5_mcq({
          title: 'Repérer la plus forte hausse sur un graphique cartésien',
          statement: Q('Entre quels relevés consécutifs la hausse est-elle la plus forte ?'),
          hint1: "Le segment qui monte le plus raide correspond à la plus forte hausse : vérifie-le en calculant les écarts entre relevés consécutifs.",
          hint2: `Il y a $${n - 1}$ intervalles à examiner ; seuls ceux où la valeur augmente sont candidats.`,
          solution: `Hausses entre relevés consécutifs : ${detail}.\n**Conclusion** : la plus forte hausse (${unit(best)}) a lieu entre ${c.bt[iB]} et ${c.bt[iB + 1]}.`,
          _v: { k: '5D1.car', ys, bt: c.bt, m: 'periode' }
        }, lab(iB), this.shuffle([...Array(n - 1).keys()].filter(i => i !== iB)).slice(0, 3).map(lab));
      }
      const s = ys.reduce((a, b) => a + b, 0), m = s / n, ok = Math.abs(m * 10 - Math.round(m * 10)) < 1e-9, rm = Math.round(m * 10) / 10;
      return this._h5_q({
        title: 'Moyenne de valeurs lues sur un graphique',
        statement: Q(`Quelle est la moyenne des $${n}$ valeurs représentées${ok ? '' : ' (arrondie au dixième)'} ?`),
        answer: this._h5_a(rm),
        hint1: 'Lis toutes les valeurs sur le graphique, additionne-les, puis divise par le nombre de relevés.',
        hint2: MOY,
        solution: `**Étape 1** : valeurs lues : $${ys.map(N).join(' \\; ; \\; ')}$.\n**Étape 2** : somme : $${ys.map(N).join(' + ')} = ${N(s)}$.\n**Étape 3** : $${N(s)} \\div ${n} ${ok ? '=' : '\\approx'} ${N(rm)}$.\n**Conclusion** : la moyenne est ${ok ? '' : 'environ '}${unit(rm)}.`,
        _v: { k: '5D1.moy', L: ys }
      });
    }
    if (fam === 'choisir_rep') {
      const kinds = [
        { o: 'Un diagramme circulaire', why: "Il s'agit de montrer des **parts d'un tout** : le disque entier représente le total, et chaque secteur représente une part.", L: [
          "montrer quelle part du budget d'un club est consacrée au matériel, aux transports, aux licences et aux repas",
          'montrer la part de chaque activité (sommeil, collège, loisirs, repas) dans une journée complète',
          "montrer la part de chaque type de déchet (papier, plastique, verre, déchets alimentaires) dans la poubelle d'un collège",
          "montrer comment les élèves d'un collège se répartissent entre externes et demi-pensionnaires",
          "montrer la part de chaque source d'énergie dans l'électricité produite par un pays",
          "montrer la répartition des votes entre les candidats à l'élection des délégués" ] },
        { o: 'Un diagramme en barres', why: "Il s'agit de **comparer** des catégories entre elles : les hauteurs des barres se comparent d'un seul coup d'œil.", L: [
          'comparer le nombre de livres empruntés au CDI par chaque classe de 5e',
          'comparer la hauteur de cinq monuments célèbres',
          'comparer le nombre de médailles remportées par quatre pays',
          "comparer le nombre d'habitants de cinq villes",
          "comparer le prix d'un même vélo dans quatre magasins",
          "comparer les points marqués par chaque joueur d'une équipe lors d'un match" ] },
        { o: 'Un graphique cartésien', why: "Il s'agit de suivre une **évolution** au cours du temps : chaque point correspond à un instant, et la ligne fait apparaître les hausses et les baisses.", L: [
          "suivre l'évolution de la température extérieure, heure par heure, au cours d'une journée",
          "suivre l'évolution de la taille d'un enfant, année après année, de sa naissance à ses dix ans",
          "montrer l'évolution du nombre d'habitants d'une commune depuis l'an 2000",
          "suivre l'évolution de la hauteur d'une rivière, jour après jour, pendant un mois",
          "montrer l'évolution du nombre de visiteurs d'un musée, mois après mois",
          "suivre l'évolution du prix d'un ticket de bus depuis dix ans" ] }
      ];
      const k = this.randChoice(kinds), goal = this.randChoice(k.L);
      return this._h5_mcq({
        title: 'Choisir une représentation',
        statement: `On dispose de données et on veut les représenter pour **${goal}**.\n**Quelle représentation est la plus adaptée ?**`,
        hint1: "Demande-toi ce que l'on veut voir : des parts d'un tout, une comparaison entre catégories, ou une évolution au cours du temps ?",
        hint2: "**Choisir une représentation** : le diagramme circulaire convient aux parts d'un tout, le diagramme en barres à la comparaison de catégories, le graphique cartésien au suivi d'une évolution.",
        solution: `${k.why}\n**Conclusion** : la représentation la plus adaptée est ${k.o.charAt(0).toLowerCase() + k.o.slice(1)}.`,
        _v: { k: '5D1.rep', goal }
      }, k.o, kinds.filter(x => x !== k).map(x => x.o));
    }
    if (fam === 'tableur_formule' || fam === 'tableur_valeur') {
      const c = this.randChoice([
        { t: 'le nombre de tickets de tombola vendus par classe', a: 'Classe', l: 'Tickets', cats: ['5e A', '5e B', '5e C', '5e D', '5e E'], lo: 8, hi: 40, fq: true },
        { t: 'le nombre de livres empruntés au CDI chaque jour', a: 'Jour', l: 'Livres', cats: ['Lundi', 'Mardi', 'Jeudi', 'Vendredi'], lo: 5, hi: 30, fq: true },
        { t: "le nombre d'élèves inscrits à chaque atelier", a: 'Atelier', l: 'Inscrits', cats: ['Théâtre', 'Échecs', 'Chorale', 'Robotique', 'Jardin'], lo: 6, hi: 30, fq: true },
        { t: 'les réponses à un sondage sur le fruit préféré', a: 'Fruit', l: 'Effectif', cats: ['Pomme', 'Fraise', 'Kiwi', 'Poire'], lo: 4, hi: 25, fq: true },
        { t: 'les points marqués par une équipe à chaque match', a: 'Match', l: 'Points', cats: ['M1', 'M2', 'M3', 'M4', 'M5'], lo: 10, hi: 60 },
        { t: 'la distance parcourue à vélo chaque semaine, en km', a: 'Semaine', l: 'Distance', cats: ['S1', 'S2', 'S3', 'S4', 'S5'], lo: 12, hi: 45 }
      ]);
      const m = this.randChoice(c.fq ? ['somme', 'moyenne', 'freq'] : ['somme', 'moyenne']);
      const n = (fam === 'tableur_valeur' && m !== 'somme') ? (c.cats.length >= 5 ? R(4, 5) : 4) : R(3, c.cats.length);
      const col = i => String.fromCharCode(66 + i), T = col(n), r2 = `${col(0)}2:${col(n - 1)}2`, j = R(0, n - 1), cj = col(j);
      const cats = c.cats.slice(0, n);
      let vals = Array.from({ length: n }, () => R(c.lo, c.hi));
      if (fam === 'tableur_valeur' && m === 'freq') {
        const Tot = this.randChoice([20, 25, 50]);
        do { vals = Array.from({ length: n - 1 }, () => R(1, Math.floor(2 * Tot / n))); vals.push(Tot - vals.reduce((a, b) => a + b, 0)); } while (vals[n - 1] < 1);
      }
      const tot = vals.reduce((a, b) => a + b, 0);
      const sheet = rows => {
        const L = ['A', ...Array.from({ length: rows[0].length - 1 }, (_, i) => col(i))];
        return `| | ${L.join(' | ')} |\n|:-:|${L.map(() => ':-:').join('|')}|\n${rows.map((r, i) => `| ${i + 1} | ${r.join(' | ')} |`).join('\n')}`;
      };
      const head = [c.a, ...cats, m === 'moyenne' ? 'Moyenne' : 'Total'];
      if (fam === 'tableur_formule') {
        const rows = m === 'freq' ? [head, [c.l, ...vals, tot], ['Fréquence', ...cats.map((_, i) => i === j ? '?' : ''), '']] : [head, [c.l, ...vals, '?']];
        const cell = m === 'freq' ? `${cj}3` : `${T}2`;
        const what = m === 'somme' ? 'le total' : m === 'moyenne' ? 'la moyenne de ces valeurs' : `la fréquence de « ${cats[j]} »`;
        const sansPar = '=' + Array.from({ length: n }, (_, i) => `${col(i)}2`).join('+') + `/${n}`, alt = m === 'moyenne' ? R(0, 1) : 0;
        const good = m === 'somme' ? `=SOMME(${r2})` : m === 'moyenne' ? (alt ? `=SOMME(${r2})/${n}` : `=MOYENNE(${r2})`) : `=${cj}2/${T}2`;
        const bad = m === 'somme' ? [`=${col(0)}2+${col(n - 1)}2`, `=MOYENNE(${r2})`, `=SOMME(${col(0)}1:${col(n - 1)}1)`]
          : m === 'moyenne' ? [`=SOMME(${r2})`, sansPar, `=SOMME(${r2})*${n}`]
            : [`=${T}2/${cj}2`, `=${cj}2*${T}2`, `=${cj}2+${T}2`];
        const H1 = { somme: "Le total s'obtient en additionnant **toutes** les cellules de la ligne des données.", moyenne: 'La moyenne est la somme des valeurs divisée par leur nombre : la division doit porter sur toute la somme.', freq: "La fréquence est l'effectif divisé par l'effectif total : repère les cellules qui contiennent ces deux nombres." };
        const H2 = { somme: "**Tableur** : une plage de cellules s'écrit « première cellule : dernière cellule », et la fonction SOMME additionne son contenu.", moyenne: "**Tableur** : SOMME additionne les cellules d'une plage et MOYENNE en calcule la moyenne. Dans un calcul, la division passe avant l'addition, comme sur papier.", freq: `**Tableur** : dans une formule, le signe / désigne la division. Attention au sens : ${cj}2 contient l'effectif de « ${cats[j]} » et ${T}2 l'effectif total.` };
        const expl = { somme: `La fonction SOMME additionne toutes les cellules de la plage ${r2} (les données sont en ligne 2).`, moyenne: alt ? `La somme des $${n}$ valeurs est donnée par SOMME(${r2}), puis on la divise par $${n}$.` : `La fonction MOYENNE calcule directement la moyenne des cellules de la plage ${r2}.`, freq: `Fréquence $=$ effectif $\\div$ effectif total : on divise ${cj}2 par ${T}2.` };
        return this._h5_mcq({
          title: 'Tableur : choisir la bonne formule',
          statement: `Une feuille de tableur contient ${c.t}. La cellule ${cell} doit afficher ${what}.\n\n${sheet(rows)}\n\n**Quelle formule faut-il saisir en ${cell} ?**`,
          hint1: H1[m],
          hint2: H2[m],
          solution: `${expl[m]}\n**Conclusion** : on saisit \`${good}\`.`,
          _v: { k: '5D1.tf', m, alt, n, j }
        }, good, bad);
      }
      const f = m === 'somme' ? `=SOMME(${r2})` : m === 'moyenne' ? `=MOYENNE(${r2})` : `=${cj}2/${T}2`;
      const cell = m === 'freq' ? `${cj}3` : `${T}2`;
      const rows = m === 'freq' ? [head, [c.l, ...vals, tot], ['Fréquence', ...cats.map((_, i) => i === j ? '?' : ''), '']] : [head, [c.l, ...vals, '?']];
      const res = m === 'somme' ? tot : m === 'moyenne' ? tot / n : vals[j] / tot;
      const H1 = { somme: 'La fonction SOMME additionne le contenu de toutes les cellules de la plage indiquée.', moyenne: 'La fonction MOYENNE additionne le contenu des cellules de la plage, puis divise par le nombre de cellules.', freq: 'Le signe / indique une division : remplace le nom de chaque cellule par son contenu.' };
      const H2 = { somme: `La plage contient les $${n}$ cellules de ${col(0)}2 à ${col(n - 1)}2.`, moyenne: `La plage contient $${n}$ cellules : leur somme sera divisée par $${n}$.`, freq: `${cj}2 contient l'effectif de « ${cats[j]} », et ${T}2 l'effectif total.` };
      const sol = m === 'somme' ? `La formule additionne les cellules de la plage ${r2} : $${vals.join(' + ')} = ${tot}$.`
        : m === 'moyenne' ? `La formule calcule la moyenne des cellules de la plage ${r2}.\n**Étape 1** : somme : $${vals.join(' + ')} = ${tot}$.\n**Étape 2** : $${tot} \\div ${n} = ${N(res)}$.`
          : `La formule divise le contenu de ${cj}2 par celui de ${T}2 : $${vals[j]} \\div ${tot} = ${N(res)}$.`;
      return this._h5_q({
        title: "Tableur : prévoir le résultat d'une formule",
        statement: `Une feuille de tableur contient ${c.t}.\n\n${sheet(rows)}\n\nOn saisit en ${cell} la formule \`${f}\`.\n**Quel nombre s'affiche alors dans la cellule ${cell} ?**`,
        answer: this._h5_a(res),
        hint1: H1[m],
        hint2: H2[m],
        solution: `${sol}\n**Conclusion** : la cellule ${cell} affiche $${N(res)}$.`,
        _v: { k: '5D1.tv', m, L: vals, j }
      });
    }
    if (fam === 'moyenne_decalage') {
      const c = this.randChoice([
        { d: (n, m) => `Un professeur a corrigé $${n}$ copies : la moyenne des notes est de $${m}$ sur $20$.`, a: (s, d) => s > 0 ? `Il ajoute $${d}$ point${d > 1 ? 's' : ''} à chaque copie, et aucune note ne dépasse alors $20$.` : `À cause d'une erreur de barème, il retire $${d}$ point${d > 1 ? 's' : ''} à chaque copie.`, w: 'la nouvelle moyenne des notes', u: '' },
        { d: (n, m) => `Sur $${n}$ jours, la température moyenne relevée par une station est de $${m}$ °C.`, a: (s, d) => s > 0 ? `On découvre que le thermomètre affichait $${d}$ °C de moins que la température réelle.` : `On découvre que le thermomètre affichait $${d}$ °C de plus que la température réelle.`, w: 'la température moyenne réelle', u: ' °C' },
        { d: (n, m) => `Lors d'une course, $${n}$ coureurs ont réalisé un temps moyen de $${m}$ minutes.`, a: (s, d) => s > 0 ? `Une erreur de chronomètre oblige à ajouter $${d}$ minute${d > 1 ? 's' : ''} à chaque temps.` : `Une erreur de chronomètre oblige à retirer $${d}$ minute${d > 1 ? 's' : ''} à chaque temps.`, w: 'le nouveau temps moyen', u: ' minutes' }
      ]);
      const n = R(20, 30), m = R(20, 30) / 2, d = R(1, 3), s = this.randChoice([1, -1]), nv = m + s * d;
      return this._h5_q({
        title: 'Défi : effet d\'un décalage sur la moyenne',
        statement: `${c.d(n, N(m))} ${c.a(s, d)}\n**${c.w.startsWith('le ') ? 'Quel' : 'Quelle'} est ${c.w} ?**`,
        answer: this._h5_a(nv),
        hint1: 'Imagine que la même quantité soit ajoutée (ou retirée) à chaque valeur : de combien la somme change-t-elle ?',
        hint2: `Si chacune des $${n}$ valeurs change de la même quantité, la somme change de $${n}$ fois cette quantité.`,
        solution: `**Étape 1** : somme des valeurs avant la correction : $${N(m)} \\times ${n} = ${N(m * n)}$.\n**Étape 2** : la somme change de $${n} \\times ${d} = ${n * d}$ : elle devient $${N(m * n)} ${s > 0 ? '+' : '-'} ${n * d} = ${N(m * n + s * n * d)}$.\n**Étape 3** : $${N(m * n + s * n * d)} \\div ${n} = ${N(nv)}$.\n**Conclusion** : la moyenne ${s > 0 ? 'augmente' : 'diminue'} de la même quantité que chaque valeur, elle vaut $${N(nv)}$${c.u}.`,
        _v: { k: '5D1.dec', m, s, d }
      });
    }
    if (fam === 'trompeur') {
      if (Math.random() < 0.7) {
        const c = this.randChoice([
          { a: 'Marque A', b: 'Marque B', v: 'vend', dp: "d'articles", u: 'articles', yl: 'Articles vendus' },
          { a: 'Ville A', b: 'Ville B', v: 'compte', dp: "d'habitants", u: 'habitants', yl: 'Habitants' },
          { a: 'Club A', b: 'Club B', v: 'compte', dp: "d'adhérents", u: 'adhérents', yl: 'Adhérents' },
          { a: 'Site A', b: 'Site B', v: 'reçoit', dp: 'de visites', u: 'visites', yl: 'Visites' },
          { a: 'Magasin A', b: 'Magasin B', v: 'accueille', dp: 'de clients', u: 'clients', yl: 'Clients' }
        ]);
        const g = this.randChoice([5, 10, 20, 50]), a = R(1, 2), k = R(2, 4), y0 = g * R(10, 40), A = y0 + g * a, B = y0 + g * a * k, d = B - A;
        const fig = this._h5_bars([c.a, c.b], [A, B], g, c.yl, y0);
        return this._h5_mcq({
          title: 'Lecture critique : un diagramme trompeur',
          statement: `Une affiche présente ce diagramme et affirme : « ${c.b} ${c.v} ${k} fois plus ${c.dp} que ${c.a} ! »\n**En lisant attentivement le diagramme, que peut-on répondre ?**\n${fig}`,
          hint1: "Regarde où commence la graduation de l'axe vertical : les hauteurs des barres sont-elles proportionnelles aux valeurs ?",
          hint2: "Lis les deux valeurs sur l'axe vertical et compare-les par le calcul, plutôt que de comparer les hauteurs des barres.",
          solution: `L'axe vertical commence à $${N(y0)}$ et non à $0$ : les hauteurs des barres ne sont donc pas proportionnelles aux valeurs.\nValeurs lues : ${c.a} : $${N(A)}$ ; ${c.b} : $${N(B)}$. Écart : $${N(B)} - ${N(A)} = ${N(d)}$.\nOr $${k} \\times ${N(A)} = ${N(k * A)}$ : pour avoir ${k} fois plus ${c.dp}, ${c.b} devrait atteindre $${N(k * A)}$, et on lit seulement $${N(B)}$.\n**Conclusion** : l'affirmation est fausse, ${c.b} n'a que $${N(d)}$ ${c.u} de plus que ${c.a}.`,
          _v: { k: '5D1.tr', a: c.a, b: c.b, u: c.u, y0, g, h: a, r: k }
        }, `C'est faux : ${c.b} n'a que ${d} ${c.u} de plus que ${c.a}, car l'axe vertical ne part pas de 0.`, [
          `C'est vrai : la barre de ${c.b} est ${k} fois plus haute que celle de ${c.a}.`,
          `C'est vrai : ${c.b} a ${d} ${c.u} de plus que ${c.a}, donc ${k} fois plus.`,
          `C'est faux : ${c.a} a plus ${c.dp} que ${c.b}.`
        ]);
      }
      const c = this.randChoice([
        { t: 'le sport préféré des élèves', cats: ['Football', 'Natation', 'Danse'] },
        { t: 'le moyen de transport des élèves', cats: ['Bus', 'Vélo', 'Marche'] },
        { t: 'les dépenses d\'un club', cats: ['Matériel', 'Transport', 'Repas'] },
        { t: 'le genre de film préféré', cats: ['Comédie', 'Action', 'Animation'] }
      ]);
      const p1 = 5 * R(3, 8), p2 = 5 * R(3, 8), rest = 100 - p1 - p2, juste = Math.random() < 0.35, p3 = juste ? rest : rest + 5 * R(2, 4), S = p1 + p2 + p3;
      const good = juste ? 'Aucune erreur : la somme des pourcentages vaut bien 100 %.' : `Il y a une erreur : la somme des pourcentages vaut ${S} %, pas 100 %.`;
      const bad = juste ? ['Il y a une erreur : la somme des pourcentages dépasse 100 %.', 'Il y a une erreur : les trois pourcentages devraient être égaux.', 'Il y a une erreur : un diagramme circulaire ne peut pas afficher de pourcentages.']
        : ['Aucune erreur : chaque pourcentage est inférieur à 100 %.', 'Aucune erreur : la somme des pourcentages vaut bien 100 %.', 'Il y a une erreur : un diagramme circulaire ne peut pas afficher de pourcentages.'];
      return this._h5_mcq({
        title: 'Lecture critique : un diagramme circulaire',
        statement: `La légende d'un diagramme circulaire sur ${c.t} indique : ${c.cats[0]} $${p1}$ %, ${c.cats[1]} $${p2}$ %, ${c.cats[2]} $${p3}$ %.\n**Que peut-on dire de ce diagramme ?**`,
        hint1: 'Que vaut toujours la somme des pourcentages qui représentent les parts d\'un tout ?',
        hint2: 'Additionne les pourcentages de la légende, puis compare le résultat au total attendu pour le disque entier.',
        solution: `Somme des pourcentages : $${p1} + ${p2} + ${p3} = ${S}$ %.\nUn disque entier représente $100$ % de l'effectif : ${juste ? "c'est bien le cas ici, le diagramme est cohérent" : 'ce diagramme contient donc une erreur'}.\n**Conclusion** : ${juste ? 'aucune erreur sur les pourcentages' : "il y a une erreur, la somme n'est pas égale à $100$ %"}.`,
        _v: { k: '5D1.tp', p: [p1, p2, p3] }
      }, good, bad);
    }
    if (fam === 'moyenne_ponderee' && Math.random() < 0.5) {
      const vals = this.shuffle([8, 10, 12, 14, 15, 16, 18]).slice(0, 4).sort((a, b) => a - b), eff = vals.map(() => R(1, 9));
      const n = eff.reduce((a, b) => a + b, 0), s = vals.reduce((a, v, i) => a + v * eff[i], 0), m = s / n, ok = Math.abs(m * 10 - Math.round(m * 10)) < 1e-9;
      const tab = `| Note | ${vals.map(v => `$${v}$`).join(' | ')} |\n|:-:|${vals.map(() => ':-:').join('|')}|\n| Effectif | ${eff.map(v => `$${v}$`).join(' | ')} |`;
      return this._h5_q({
        title: 'Pour aller plus loin : moyenne avec des effectifs',
        statement: `**Pour aller plus loin** (moyenne pondérée, étudiée en 4e). Voici les notes (sur 20) obtenues par un groupe d'élèves :\n\n${tab}\n\n**Quelle est la moyenne du groupe${ok ? '' : ' (arrondie au dixième)'} ?**`,
        answer: this._h5_a(Math.round(m * 10) / 10),
        hint1: 'Multiplie chaque note par son effectif, additionne ces produits, puis divise par l\'effectif total (et non par le nombre de colonnes).',
        hint2: MOYP,
        solution: `**Étape 1** : somme des produits : $${vals.map((v, i) => `${v} \\times ${eff[i]}`).join(' + ')} = ${s}$.\n**Étape 2** : effectif total : $${eff.join(' + ')} = ${n}$.\n**Étape 3** : $${s} \\div ${n} ${ok ? '=' : '\\approx'} ${N(Math.round(m * 10) / 10)}$.\n**Conclusion** : la moyenne est ${ok ? '' : 'environ '}$${N(Math.round(m * 10) / 10)}$.`,
        _v: { k: '5D1.moyE', vals, eff }
      });
    }
    if (fam === 'freq_manquante') {
      const p = [R(1, 6) * 5, R(1, 6) * 5, R(1, 5) * 5]; const rest = 100 - p.reduce((a, b) => a + b, 0);
      const n = this.randChoice([20, 40, 60, 80, 200]);
      return this._h5_q({
        title: 'Fréquence manquante puis effectif',
        statement: `Dans une enquête auprès de $${n}$ élèves sur leur activité du mercredi, les fréquences sont : sport $${p[0]}$ %, musique $${p[1]}$ %, lecture $${p[2]}$ %, et le reste a choisi « jeux vidéo ».\n**Combien d'élèves ont choisi « jeux vidéo » ?**`,
        answer: this._h5_a(n * rest / 100),
        hint1: 'Trouve d\'abord la fréquence (en %) de la catégorie manquante, puis applique-la à l\'effectif total.',
        hint2: "La somme des fréquences vaut $100$ %. **Effectif** $=$ fréquence $\\times$ effectif total.",
        solution: `**Étape 1** : fréquence « jeux vidéo » : $100 - ${p[0]} - ${p[1]} - ${p[2]} = ${rest}$ %.\n**Étape 2** : $${n} \\times \\dfrac{${rest}}{100} = ${N(n * rest / 100)}$.\n**Conclusion** : $${N(n * rest / 100)}$ élèves.`,
        _v: { k: '5D1.fm', p, n }
      });
    }
    if (fam === 'note_manquante') {
      const n = R(3, 5); let L, x, m;
      do { L = Array.from({ length: n }, () => R(6, 18)); m = R(10, 15); x = m * (n + 1) - L.reduce((a, b) => a + b, 0); } while (x < 0 || x > 20);
      return this._h5_q({
        title: 'Défi : quelle note pour atteindre une moyenne ?',
        statement: `Hugo a obtenu les notes (sur 20) : $${L.join(' \\; ; \\; ')}$. Il lui reste un contrôle.\n**Quelle note doit-il obtenir pour avoir exactement $${m}$ de moyenne sur l'ensemble de ses ${n + 1} notes ?**`,
        answer: String(x),
        hint1: 'Quelle doit être la somme de toutes les notes pour que la moyenne soit celle demandée ? Compare avec la somme des notes déjà obtenues.',
        hint2: MOY + " Donc somme des valeurs $=$ moyenne $\\times$ nombre de valeurs.",
        solution: `**Étape 1** : somme nécessaire : $${m} \\times ${n + 1} = ${m * (n + 1)}$.\n**Étape 2** : somme actuelle : $${L.join(' + ')} = ${L.reduce((a, b) => a + b, 0)}$.\n**Étape 3** : note manquante : $${m * (n + 1)} - ${L.reduce((a, b) => a + b, 0)} = ${x}$.\n**Conclusion** : il doit obtenir $${x}$.`,
        _v: { k: '5D1.nm', L, m }
      });
    }
    let n1, n2, m1, m2;
    do { n1 = R(10, 16); n2 = R(10, 16); m1 = R(18, 30) / 2; m2 = R(18, 30) / 2; } while (n1 === n2 || m1 === m2);
    const M = (n1 * m1 + n2 * m2) / (n1 + n2);
    return this._h5_q({
      title: 'Pour aller plus loin : moyenne de deux groupes',
      statement: `**Pour aller plus loin** (moyenne pondérée, étudiée en 4e). Dans un contrôle, les $${n1}$ filles d'une classe ont obtenu $${N(m1)}$ de moyenne et les $${n2}$ garçons $${N(m2)}$ de moyenne.\n**Quelle est la moyenne de la classe entière, arrondie au dixième ?**`,
      answer: this._h5_a(Math.round(M * 10) / 10),
      hint1: 'Attention : la moyenne de la classe n\'est pas forcément la moyenne des deux moyennes. Retrouve d\'abord la somme des notes de chaque groupe.',
      hint2: MOYP + " Somme des notes d'un groupe $=$ moyenne $\\times$ effectif.",
      solution: `**Étape 1** : somme des notes des filles : $${n1} \\times ${N(m1)} = ${N(n1 * m1)}$ ; des garçons : $${n2} \\times ${N(m2)} = ${N(n2 * m2)}$.\n**Étape 2** : somme totale : $${N(n1 * m1 + n2 * m2)}$ pour $${n1 + n2}$ élèves.\n**Étape 3** : $${N(n1 * m1 + n2 * m2)} \\div ${n1 + n2} ${Math.abs(M * 10 - Math.round(M * 10)) < 1e-9 ? '=' : '\\approx'} ${N(Math.round(M * 10) / 10)}$.\n**Conclusion** : la moyenne de la classe est ${Math.abs(M * 10 - Math.round(M * 10)) < 1e-9 ? '' : 'environ '}$${N(Math.round(M * 10) / 10)}$.`,
      _v: { k: '5D1.mg', n1, n2, m1, m2 }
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
erreur_5D1() {
      const M = 3 * rnd(2, 4), S = 4 * M;
      const a = rnd(4, S / 3 | 0), b = rnd(4, S / 3 | 0), c = S - a - b;
      if (c > 20 || c < 1) return this.erreur_5D1();
      return {
        type: 'relations', sujet: 'moyenne avec un zéro', intro: `Quatre notes sur $20$ : $${a}$ ; $0$ ; $${b}$ et $${c}$. ${nom()} calcule leur moyenne.`, fausse: 2,
        lignes: [`$${a} + 0 + ${b} + ${c} = ${S}$`, { t: 'Zéro ne change pas la somme, donc on divise par $3$.', c: '3 = 4' }, { t: `La moyenne est $${S} \\div 3 = ${S / 3}$.`, c: `${S / 3} = ${M}` }],
        pourquoi: 'Le zéro ne change pas la somme, mais c\'est une note : il compte dans l\'**effectif**, qui est $4$.',
        correction: `La moyenne est $${S} \\div 4 = ${M}$.`,
        demande: 'Quelle est la moyenne ?', reponse: M, cible: `${S}/4`,
        indice: 'Combien y a-t-il de notes ?', indice2: 'La moyenne est la note qu\'on aurait si toutes étaient égales, avec le même total et le même nombre de notes.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5D1"] = "4b2ba2";
