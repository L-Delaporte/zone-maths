// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateOrg2(tier = 1, mastery = 0) {
    return this._h3a_run('Org2', tier, mastery, {
      1: ['L', 'freq1', 'bar1', 'med1', 'hist1'],
      2: ['L', 'wmean2', 'medtab2', 'even2', 'hist2'],
      3: ['L', 'medeven3', 'addval3', 'interp3', 'hist3'],
      4: ['L', 'merge4', 'missing4', 'vf4', 'hist4']
    });
  },
_h3a_barSvg(labels, values, unitLabel = 'Effectif') {
    const vmax = Math.max(...values);
    const step = vmax <= 10 ? 1 : vmax <= 20 ? 2 : vmax <= 50 ? 5 : 10;
    const top = Math.ceil(vmax / step) * step;
    const bw = 34, gap = 16, left = 40, H = 190, bottom = 160, hTop = 20;
    const W = left + labels.length * (bw + gap) + 10;
    const Y = v => +(bottom - (v / top) * (bottom - hTop)).toFixed(1);
    const ax = 'var(--text-main, #334155)';
    let g = '';
    for (let v = 0; v <= top; v += step) {
      g += `<line x1="${left}" y1="${Y(v)}" x2="${W - 5}" y2="${Y(v)}" stroke="#cbd5e1" stroke-width="0.7"/>`;
      g += `<text x="${left - 5}" y="${Y(v) + 3.5}" text-anchor="end" font-family="system-ui, sans-serif" font-size="10" fill="${ax}">${v}</text>`;
    }
    labels.forEach((lab, i) => {
      const x = left + gap / 2 + i * (bw + gap);
      g += `<rect x="${x}" y="${Y(values[i])}" width="${bw}" height="${(bottom - Y(values[i])).toFixed(1)}" fill="rgba(37, 99, 235, 0.55)" stroke="var(--primary, #2563eb)" stroke-width="1"/>`;
      g += `<text x="${x + bw / 2}" y="${bottom + 14}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="${ax}">${lab}</text>`;
    });
    g += `<line x1="${left}" y1="${bottom}" x2="${W - 5}" y2="${bottom}" stroke="${ax}" stroke-width="1.3"/><line x1="${left}" y1="${bottom}" x2="${left}" y2="${hTop - 8}" stroke="${ax}" stroke-width="1.3"/>`;
    g += `<text x="${left + 4}" y="${hTop - 10}" font-family="system-ui, sans-serif" font-size="10" fill="${ax}">${unitLabel}</text>`;
    return this._h3a_svgWrap(W, H, g, 380);
  },
_h3a_histSvg(b, effs, xLabel, hide = -1) {
    const shown = effs.filter((_, i) => i !== hide);
    const vmax = Math.max(...shown);
    const step = vmax > 20 && shown.every(e => e % 5 === 0) ? 5 : vmax > 14 && shown.every(e => e % 2 === 0) ? 2 : 1;
    const top = Math.ceil(vmax / step) * step;
    const every = top / step > 14 ? 2 : 1;
    const k = effs.length, bw = 48, left = 40, H = 205, bottom = 160, hTop = 20;
    const W = left + 12 + k * bw + 24;
    const Y = v => +(bottom - (v / top) * (bottom - hTop)).toFixed(1);
    const X = i => left + 12 + i * bw;
    const ax = 'var(--text-main, #334155)', font = 'font-family="system-ui, sans-serif"';
    let g = '';
    for (let n = 0, v = 0; v <= top; n++, v += step) {
      g += `<line x1="${left}" y1="${Y(v)}" x2="${W - 8}" y2="${Y(v)}" stroke="#cbd5e1" stroke-width="0.7"/>`;
      if (n % every === 0) g += `<text x="${left - 5}" y="${Y(v) + 3.5}" text-anchor="end" ${font} font-size="10" fill="${ax}">${v}</text>`;
    }
    effs.forEach((e, i) => {
      if (i === hide) {
        g += `<text x="${X(i) + bw / 2}" y="${bottom - 8}" text-anchor="middle" ${font} font-size="16" font-weight="700" fill="#d97706">?</text>`;
      } else {
        g += `<rect x="${X(i)}" y="${Y(e)}" width="${bw}" height="${(bottom - Y(e)).toFixed(1)}" fill="rgba(37, 99, 235, 0.55)" stroke="var(--primary, #2563eb)" stroke-width="1"/>`;
      }
    });
    b.forEach((v, i) => {
      g += `<line x1="${X(i)}" y1="${bottom}" x2="${X(i)}" y2="${bottom + 4}" stroke="${ax}" stroke-width="1.1"/>`;
      g += `<text x="${X(i)}" y="${bottom + 16}" text-anchor="middle" ${font} font-size="11" fill="${ax}">${v}</text> `;
    });
    g += `<line x1="${left}" y1="${bottom}" x2="${W - 8}" y2="${bottom}" stroke="${ax}" stroke-width="1.3"/><line x1="${left}" y1="${bottom}" x2="${left}" y2="${hTop - 8}" stroke="${ax}" stroke-width="1.3"/>`;
    g += `<text x="${left + 4}" y="${hTop - 10}" ${font} font-size="10" fill="${ax}">Effectif</text>`;
    g += `<text x="${X(k / 2)}" y="${bottom + 36}" text-anchor="middle" ${font} font-size="11" fill="${ax}">${xLabel}</text>`;
    return this._h3a_svgWrap(W, H, g, 400);
  },
_h3a_Org2_table(head, vals, effs, effLabel = 'Effectif') {
    return `$$\\begin{array}{|l|${vals.map(() => 'c').join('|')}|}\\hline \\text{${head}} & ${vals.map(v => this.formatDecimal(v)).join(' & ')} \\\\ \\hline \\text{${effLabel}} & ${effs.join(' & ')} \\\\ \\hline \\end{array}$$`;
  },
_h3a_Org2_median(sorted) {
    const n = sorted.length;
    return n % 2 ? sorted[(n - 1) / 2] : this.roundNum((sorted[n / 2 - 1] + sorted[n / 2]) / 2);
  },
_h3a_Org2_freq1(t) {
    const N = this.randChoice([20, 25, 50]);
    const k = this.randChoice([4, 5]);
    const vals = this.randChoice([[0, 1, 2, 3, 4], ['A', 'B', 'C', 'D', 'E'], [1, 2, 3, 4, 5]]).slice(0, k);
    let effs;
    do { effs = []; let r = N; for (let i = 0; i < k - 1; i++) { const e = this.randInt(1, Math.max(1, Math.floor(r / 2))); effs.push(e); r -= e; } effs.push(r); } while (effs.some(e => e <= 0));
    const i = this.randInt(0, k - 1);
    const pct = effs[i] * 100 / N;
    const ctx = typeof vals[0] === 'string' ? 'Groupe sanguin (simplifié)' : 'Nombre de frères et sœurs';
    const shown = typeof vals[0] === 'string' ? vals.map(v => `\\text{${v}}`) : vals;
    return {
      title: 'Calculer une fréquence en pourcentage',
      statement: `On a interrogé ${N} élèves. Résultats :\n$$\\begin{array}{|l|${vals.map(() => 'c').join('|')}|}\\hline \\text{${ctx}} & ${shown.join(' & ')} \\\\ \\hline \\text{Effectif} & ${effs.join(' & ')} \\\\ \\hline \\end{array}$$\n**Quelle est la fréquence de la valeur « ${vals[i]} », en pourcentage ?** (nombre seul, sans le symbole %)`,
      answer: `${this.roundNum(pct)}`,
      hint1: `Divise l'effectif de la valeur « ${vals[i]} » par l'effectif total ${N}, puis multiplie par 100.`,
      hint2: `Le quotient à calculer est $\\dfrac{${effs[i]}}{${N}}$ : écris-le sous forme décimale, puis multiplie par 100.`,
      solution: `$$\\dfrac{${effs[i]}}{${N}} \\times 100 = ${this.formatDecimal(pct)}$$\n**Conclusion** : la fréquence est de ${this.formatDecimal(pct, { text: true })} %.`,
      _v: { k: '3Org2.freq', e: effs[i], N }
    };
  },
_h3a_Org2_bar1(t) {
    const start = this.randInt(8, 12);
    const labels = [0, 1, 2, 3, 4, 5].map(i => start + i);
    const effs = labels.map(() => this.randInt(1, 9));
    const ask = this.randChoice(['N', 'mode']);
    const mx = Math.max(...effs);
    if (ask === 'mode' && effs.filter(e => e === mx).length > 1) return this._h3a_Org2_bar1(t);
    const N = effs.reduce((a, b) => a + b, 0);
    const mode = labels[effs.indexOf(mx)];
    return {
      title: ask === 'N' ? 'Lire un diagramme en barres : effectif total' : 'Lire un diagramme en barres : valeur la plus fréquente',
      statement: `Le diagramme ci-dessous donne les notes (sur 20) obtenues par les élèves d'une classe à un contrôle.${this._h3a_barSvg(labels, effs)}**${ask === 'N' ? 'Combien d\'élèves ont passé ce contrôle ?' : 'Quelle est la note obtenue par le plus grand nombre d\'élèves ?'}**`,
      answer: `${ask === 'N' ? N : mode}`,
      hint1: ask === 'N' ? 'Lis la hauteur de chaque barre (effectif de chaque note), puis additionne tous ces effectifs.' : 'Repère la barre la plus haute, puis lis la note écrite sous cette barre.',
      hint2: ask === 'N' ? `Les deux premières barres donnent $${effs[0]} + ${effs[1]} = ${effs[0] + effs[1]}$ élèves. Ajoute les effectifs des quatre autres barres.` : `L'effectif le plus grand est $${mx}$ : cherche la barre de cette hauteur, puis lis la note écrite sous elle.`,
      solution: ask === 'N' ? `Effectifs lus : $${effs.join(' + ')} = ${N}$.\n**Conclusion** : ${N} élèves ont passé le contrôle.` : `La barre la plus haute correspond à la note ${mode} (effectif ${mx}).\n**Conclusion** : la note la plus fréquente est ${mode}.`,
      _v: { k: '3Org2.bar', labels, effs, ask }
    };
  },
_h3a_Org2_med1(t) {
    const n = this.randChoice([5, 7, 9]);
    const L = []; for (let i = 0; i < n; i++) L.push(this.randInt(2, 30));
    const S = [...L].sort((a, b) => a - b);
    const med = this._h3a_Org2_median(S);
    return {
      title: 'Médiane d\'une série non rangée (effectif impair)',
      statement: `Voici les distances (en km) parcourues à vélo par ${n} élèves pour venir au collège : $${L.join(' ~;~ ')}$.\n**Déterminer la médiane de cette série.**`,
      answer: `${med}`,
      hint1: 'Commence par ranger les valeurs dans l\'ordre croissant : la médiane ne se lit jamais sur une série non rangée.',
      hint2: `L'effectif est $${n}$ : la médiane est la valeur de rang $\\dfrac{${n} + 1}{2} = ${(n + 1) / 2}$. Compte ${(n + 1) / 2} valeurs depuis le début de la série rangée.`,
      solution: `Série rangée : $${S.join(' \\leq ')}$.\nL'effectif ${n} est impair : la médiane est la ${(n + 1) / 2}e valeur.\n**Conclusion** : la médiane est ${med} km.`,
      _v: { k: '3Org2.med', L }
    };
  },
_h3a_Org2_wmean2(t) {
    let vals, effs, N, S;
    do {
      const v0 = this.randInt(8, 14);
      vals = [v0, v0 + 1, v0 + 2, v0 + 3, v0 + 4];
      effs = vals.map(() => this.randInt(1, 8));
      N = effs.reduce((a, b) => a + b, 0); S = vals.reduce((a, v, i) => a + v * effs[i], 0);
    } while (!Number.isInteger(S * 100 / N));
    const m = this.roundNum(S / N);
    return {
      title: 'Moyenne pondérée par les effectifs',
      statement: `Le tableau donne l'âge (en années) des participants à un stage :\n${this._h3a_Org2_table('Âge', vals, effs)}\n**Calculer l'âge moyen des participants.**`,
      answer: `${m}`,
      hint1: 'Multiplie chaque âge par son effectif, additionne ces produits, puis divise par l\'effectif total.',
      hint2: "Rappel : moyenne $= \\dfrac{v_1 \\times n_1 + v_2 \\times n_2 + \\ldots}{n_1 + n_2 + \\ldots}$ où $n_i$ est l'effectif de la valeur $v_i$.",
      solution: `**Effectif total** : $${effs.join(' + ')} = ${N}$.\n**Somme des produits** : $${vals.map((v, i) => `${v} \\times ${effs[i]}`).join(' + ')} = ${S}$.\n**Moyenne** : $\\dfrac{${S}}{${N}} = ${this.formatDecimal(m)}$.\n**Conclusion** : l'âge moyen est ${this.formatDecimal(m, { text: true })} ans.`,
      _v: { k: '3Org2.wmean', vals, effs }
    };
  },
_h3a_Org2_medtab2(t, even = false) {
    let vals, effs, N;
    do {
      const v0 = this.randInt(0, 3);
      vals = [v0, v0 + 1, v0 + 2, v0 + 3, v0 + 4, v0 + 5];
      effs = vals.map(() => this.randInt(1, 9));
      N = effs.reduce((a, b) => a + b, 0);
    } while ((N % 2 === 0) !== even);
    const S = []; vals.forEach((v, i) => { for (let k = 0; k < effs[i]; k++) S.push(v); });
    const med = this._h3a_Org2_median(S);
    const cum = []; effs.reduce((a, e) => { cum.push(a + e); return a + e; }, 0);
    const r1 = even ? N / 2 : (N + 1) / 2;
    return {
      title: even ? 'Médiane d\'une série donnée par un tableau (effectif pair)' : 'Médiane d\'une série donnée par un tableau (effectif impair)',
      statement: `Le tableau donne le nombre de buts marqués par une équipe lors de ses matchs :\n${this._h3a_Org2_table('Nombre de buts', vals, effs, 'Nombre de matchs')}\n**Déterminer la médiane du nombre de buts.**`,
      answer: `${med}`,
      hint1: even ? 'Calcule l\'effectif total, puis les effectifs cumulés croissants : repère les deux valeurs « du milieu ».' : 'Calcule l\'effectif total, puis les effectifs cumulés croissants pour repérer la valeur située au rang du milieu.',
      hint2: "Rappel : pour $N$ impair, la médiane est la valeur de rang $\\dfrac{N + 1}{2}$ ; pour $N$ pair, c'est la moyenne des valeurs de rangs $\\dfrac{N}{2}$ et $\\dfrac{N}{2} + 1$.",
      solution: `**Effectif total** : $N = ${effs.join(' + ')} = ${N}$.\n**Effectifs cumulés** : ${cum.join(' ; ')}.\n` + (even
        ? `$N$ est pair : on prend les valeurs de rangs ${r1} et ${r1 + 1}, qui sont ${S[r1 - 1]} et ${S[r1]} ; médiane $= \\dfrac{${S[r1 - 1]} + ${S[r1]}}{2} = ${this.formatDecimal(med)}$.`
        : `$N$ est impair : la médiane est la valeur de rang ${r1}, c'est-à-dire ${med}.`) + `\n**Conclusion** : la médiane est ${this.formatDecimal(med, { text: true })} but${med > 1 ? 's' : ''}.`,
      _v: { k: '3Org2.medtab', vals, effs }
    };
  },
_h3a_Org2_even2(t) {
    const n = this.randChoice([6, 8, 10]);
    const L = []; for (let i = 0; i < n; i++) L.push(this.randInt(5, 40));
    const S = [...L].sort((a, b) => a - b);
    const med = this._h3a_Org2_median(S);
    return {
      title: 'Médiane d\'une série non rangée (effectif pair)',
      statement: `Voici les temps (en minutes) passés sur les écrans un mercredi par ${n} élèves : $${L.join(' ~;~ ')}$.\n**Déterminer la médiane de cette série.**`,
      answer: `${med}`,
      hint1: 'Range d\'abord les valeurs dans l\'ordre croissant. L\'effectif est pair : il y a deux valeurs au milieu.',
      hint2: "Rappel : pour un effectif $N$ pair, la médiane est la moyenne des valeurs de rangs $\\dfrac{N}{2}$ et $\\dfrac{N}{2} + 1$ de la série rangée.",
      solution: `Série rangée : $${S.join(' \\leq ')}$.\nValeurs de rangs ${n / 2} et ${n / 2 + 1} : ${S[n / 2 - 1]} et ${S[n / 2]}.\nMédiane : $\\dfrac{${S[n / 2 - 1]} + ${S[n / 2]}}{2} = ${this.formatDecimal(med)}$.\n**Conclusion** : la médiane est ${this.formatDecimal(med, { text: true })} min.`,
      _v: { k: '3Org2.med', L }
    };
  },
_h3a_Org2_medeven3(t) {
    return this._h3a_Org2_medtab2(t, true);
  },
_h3a_Org2_addval3(t) {
    const n = this.randInt(3, 7), m = this.randInt(9, 14), x = this.randInt(Math.max(0, m - 6), 20);
    const S = n * m + x;
    if (S % (n + 1) !== 0 || x === m) return this._h3a_Org2_addval3(t);
    const m2 = S / (n + 1);
    return {
      title: 'Moyenne : retrouver une note manquante',
      statement: `Après ${n} contrôles, la moyenne de Lina est de $${m}$ sur 20. Après un contrôle de plus, sa moyenne passe à $${m2}$ sur 20 (tous les contrôles ont le même coefficient).\n**Quelle note a-t-elle obtenue au dernier contrôle ?**`,
      answer: `${x}`,
      hint1: `Calcule le total des points avant le dernier contrôle (avec ${n} notes), puis le total nécessaire avec ${n + 1} notes ; la différence est la note cherchée.`,
      hint2: "Rappel : somme des valeurs $=$ moyenne $\\times$ effectif.",
      solution: `Total avant : $${n} \\times ${m} = ${n * m}$ points.\nTotal après : $${n + 1} \\times ${m2} = ${S}$ points.\nNote du dernier contrôle : $${S} - ${n * m} = ${x}$.\n**Conclusion** : Lina a obtenu ${x} sur 20.`,
      _v: { k: '3Org2.addval', n, m, m2 }
    };
  },
_h3a_Org2_interp3(t) {
    let L, mean;
    do { L = []; for (let i = 0; i < 10; i++) L.push(this.randInt(8, 24)); mean = L.reduce((a, b) => a + b, 0) / 10; } while (!Number.isInteger(mean * 10) || L.includes(mean));
    const above = L.filter(v => v > mean).length;
    return {
      title: 'Interpréter une série : comparaison à la moyenne',
      statement: `Températures maximales (en °C) relevées pendant 10 jours : $${L.join(' ~;~ ')}$.\n**Pendant quel pourcentage de ces 10 jours la température maximale a-t-elle été strictement supérieure à la moyenne de la série ?** (nombre seul, sans le symbole %)`,
      answer: `${above * 10}`,
      hint1: 'Calcule d\'abord la moyenne des 10 températures, puis compte les jours où la température la dépasse.',
      hint2: "Rappel : moyenne $= \\dfrac{\\text{somme des valeurs}}{\\text{effectif total}}$ ; pourcentage $= \\dfrac{\\text{effectif concerné}}{\\text{effectif total}} \\times 100$.",
      solution: `Somme : $${L.join(' + ')} = ${L.reduce((a, b) => a + b, 0)}$ ; moyenne : $${L.reduce((a, b) => a + b, 0)} \\div 10 = ${this.formatDecimal(mean)}$ °C.\nValeurs strictement supérieures : ${L.filter(v => v > mean).join(' ; ') || 'aucune'}, soit ${above} jours sur 10.\n**Conclusion** : $\\dfrac{${above}}{10} \\times 100 = ${above * 10}$, donc ${above * 10} % des jours.`,
      _v: { k: '3Org2.interp', L }
    };
  },
_h3a_Org2_merge4(t) {
    let a, b, ma, mb, m;
    do { a = this.randInt(15, 30); b = this.randInt(15, 30); ma = this.randInt(90, 150) / 10; mb = this.randInt(90, 150) / 10; m = (a * ma + b * mb) / (a + b); }
    while (!Number.isInteger(this.roundNum(m * 100)) || ma === mb || a === b);
    m = this.roundNum(m);
    return {
      title: 'Défi : moyenne de deux groupes réunis',
      statement: `Au brevet blanc, les ${a} élèves de 3e A ont obtenu une moyenne de $${this.formatDecimal(ma)}$ sur 20 et les ${b} élèves de 3e B une moyenne de $${this.formatDecimal(mb)}$ sur 20.\n**Quelle est la moyenne de l'ensemble des élèves des deux classes ?** (valeur exacte)`,
      answer: `${m}`,
      hint1: 'Attention, ce n\'est pas la moyenne des deux moyennes : les classes n\'ont pas le même effectif. Calcule le total des points de chaque classe.',
      hint2: "Rappel : somme des notes $=$ moyenne $\\times$ effectif ; moyenne globale $= \\dfrac{\\text{total des points}}{\\text{effectif total}}$.",
      solution: `Total 3e A : $${a} \\times ${this.formatDecimal(ma)} = ${this.formatDecimal(this.roundNum(a * ma))}$ ; total 3e B : $${b} \\times ${this.formatDecimal(mb)} = ${this.formatDecimal(this.roundNum(b * mb))}$.\nMoyenne globale : $\\dfrac{${this.formatDecimal(this.roundNum(a * ma))} + ${this.formatDecimal(this.roundNum(b * mb))}}{${a} + ${b}} = ${this.formatDecimal(m)}$.\n**Conclusion** : la moyenne des deux classes est ${this.formatDecimal(m, { text: true })} sur 20.`,
      _v: { k: '3Org2.merge', a, b, ma, mb }
    };
  },
_h3a_Org2_missing4(t) {
    let vals, effs, j, x, m;
    do {
      vals = [1, 2, 3, 4, 5]; effs = vals.map(() => this.randInt(2, 9));
      j = this.randInt(0, 4); x = effs[j];
      const N = effs.reduce((a, b) => a + b, 0), S = vals.reduce((a, v, i) => a + v * effs[i], 0);
      m = S / N;
    } while (!Number.isInteger(m * 10) || vals[j] === m);
    const shown = effs.map((e, i) => (i === j ? 'x' : e));
    const N0 = effs.reduce((a, b, i) => a + (i === j ? 0 : b), 0), S0 = vals.reduce((a, v, i) => a + (i === j ? 0 : v * effs[i]), 0);
    return {
      title: 'Défi : effectif manquant',
      statement: `Une enquête porte sur le nombre de pièces des logements d'un immeuble :\n${this._h3a_Org2_table('Nombre de pièces', vals, shown, 'Nombre de logements')}\nLe nombre moyen de pièces par logement est $${this.formatDecimal(m)}$. **Combien vaut $x$ ?**`,
      answer: `${x}`,
      hint1: `Exprime la somme des produits et l'effectif total en fonction de $x$, puis écris que leur quotient vaut $${this.formatDecimal(m)}$.`,
      hint2: "Rappel : moyenne $= \\dfrac{\\text{somme des valeurs} \\times \\text{effectifs}}{\\text{effectif total}}$ ; si $\\dfrac{A}{B} = m$, alors $A = m \\times B$.",
      solution: `Somme des produits : $${S0} + ${this.formatCoef(vals[j])}x$ ; effectif total : $${N0} + x$.\n$$\\dfrac{${S0} + ${this.formatCoef(vals[j])}x}{${N0} + x} = ${this.formatDecimal(m)} \\iff ${S0} + ${this.formatCoef(vals[j])}x = ${this.formatDecimal(this.roundNum(m * N0))} + ${this.formatDecimal(m)}x$$\nDonc $${this.formatCoef(this.roundNum(vals[j] - m))}x = ${this.formatDecimal(this.roundNum(m * N0 - S0))}$${this.roundNum(vals[j] - m) === 1 ? '' : ` et $x = ${x}$`}.\n**Conclusion** : $x = ${x}$.`,
      _v: { k: '3Org2.missing', vals, effs: shown, j, m }
    };
  },
_h3a_Org2_histCtx(noZero = false) {
    const C = this.randChoice([
      { who: 'élèves', cb: "d'élèves", grp: "d'un groupe d'élèves", gr: 'une taille', gn: 'la taille', f: 'e', unit: 'cm', en: 'en cm', xL: 'Taille (en cm)', starts: [145, 150, 155], amps: [5] },
      { who: 'élèves', cb: "d'élèves", grp: "d'un groupe d'élèves", gr: 'un temps de trajet', gn: 'le temps de trajet', f: '', unit: 'min', en: 'en minutes', xL: 'Temps de trajet (en min)', starts: [0, 5, 10], amps: [5, 10] },
      { who: 'coureurs', cb: 'de coureurs', grp: 'd\'un groupe de coureurs', gr: 'un temps de course', gn: 'le temps de course', f: '', unit: 'min', en: 'en minutes', xL: 'Temps de course (en min)', starts: [20, 25, 30], amps: [5, 10] },
      { who: 'adhérents', cb: "d'adhérents", grp: "d'un groupe d'adhérents", gr: 'un âge', gn: "l'âge", f: '', unit: 'ans', en: 'en années', xL: 'Âge (en années)', starts: [10, 20], amps: [10] },
      { who: 'colis', cb: 'de colis', grp: "d'un lot de colis", gr: 'une masse', gn: 'la masse', f: 'e', unit: 'kg', en: 'en kg', xL: 'Masse (en kg)', starts: [0, 5, 10], amps: [5] }
    ]);
    const amp = this.randChoice(C.amps);
    const starts = noZero ? C.starts.filter(s => s > 0) : C.starts;
    return { ...C, amp, start: this.randChoice(starts) };
  },
_h3a_Org2_bornes(C, k) {
    return Array.from({ length: k + 1 }, (_, i) => C.start + i * C.amp);
  },
_h3a_Org2_classTex(b, i) {
    return `[${b[i]} ; ${b[i + 1]}[`;
  },
_h3a_Org2_classTable(b, effs, head) {
    const cols = effs.map((_, i) => this._h3a_Org2_classTex(b, i));
    return `$$\\begin{array}{|l|${cols.map(() => 'c').join('|')}|}\\hline \\text{${head}} & ${cols.join(' & ')} \\\\ \\hline \\text{Effectif} & ${effs.join(' & ')} \\\\ \\hline \\end{array}$$`;
  },
_h3a_Org2_partition(N, k, unit, maxVal) {
    let effs;
    do {
      effs = [];
      let r = N / unit;
      for (let i = 0; i < k - 1; i++) {
        const e = this.randInt(1, Math.max(1, Math.floor(2 * r / (k - i))));
        effs.push(e * unit);
        r -= e;
      }
      effs.push(r * unit);
    } while (effs.some(e => e < unit || e > maxVal));
    return effs;
  },
_h3a_Org2_hist1(t) {
    const C = this._h3a_Org2_histCtx();
    const k = this.randChoice([4, 5]);
    const b = this._h3a_Org2_bornes(C, k);
    const effs = b.slice(1).map(() => this.randInt(2, 12));
    const i = this.randInt(0, k - 1);
    const cl = j => `$${this._h3a_Org2_classTex(b, j)}$`;
    const fig = this._h3a_histSvg(b, effs, C.xL);
    const intro = `L'histogramme ci-dessous donne la répartition ${C.grp} selon ${C.gn}.${fig}`;
    if (this.randInt(1, 3) === 1) {
      return {
        title: 'Lire un histogramme : amplitude des classes',
        statement: `${intro}**Quelle est l'amplitude des classes, ${C.en} ?** (nombre seul)`,
        answer: `${C.amp}`,
        hint1: "L'amplitude d'une classe est l'écart entre ses deux bornes.",
        hint2: `Prends la première classe, ${cl(0)} : calcule sa borne de droite moins sa borne de gauche.`,
        solution: `Les classes ont toutes la même amplitude. Pour la première : $${b[1]} - ${b[0]} = ${C.amp}$.\n**Conclusion** : l'amplitude des classes est ${C.amp} ${C.unit}.`,
        _v: { k: '3Org2.hist', ask: 'amp', b, effs }
      };
    }
    return {
      title: "Lire un histogramme : effectif d'une classe",
      statement: `${intro}**Combien ${C.cb} ont ${C.gr} dans la classe ${cl(i)} ?**`,
      answer: `${effs[i]}`,
      hint1: `Repère sur l'axe horizontal le rectangle posé entre les bornes ${b[i]} et ${b[i + 1]}.`,
      hint2: "Lis sur l'axe vertical la hauteur de ce rectangle : elle donne l'effectif de la classe.",
      solution: `Le rectangle situé entre les graduations ${b[i]} et ${b[i + 1]} a pour hauteur ${effs[i]}.\n**Conclusion** : la classe ${cl(i)} contient ${effs[i]} ${C.who}.`,
      _v: { k: '3Org2.hist', ask: 'eff', b, effs, i }
    };
  },
_h3a_Org2_hist2(t) {
    const C = this._h3a_Org2_histCtx();
    const k = this.randChoice([4, 5]);
    const b = this._h3a_Org2_bornes(C, k);
    const N = this.randChoice([20, 25, 50]);
    const effs = this._h3a_Org2_partition(N, k, N === 50 ? 2 : 1, N === 50 ? 28 : 14);
    const i = this.randInt(0, k - 1);
    const ask = this.randChoice(['N', 'pct', 'low', 'high']);
    const cl = j => `$${this._h3a_Org2_classTex(b, j)}$`;
    const fig = this._h3a_histSvg(b, effs, C.xL);
    if (ask === 'N') {
      return {
        title: 'Lire un histogramme : effectif total',
        statement: `L'histogramme ci-dessous donne la répartition ${C.grp} selon ${C.gn}.${fig}**Combien ${C.cb} sont représentés ?**`,
        answer: `${N}`,
        hint1: "Lis la hauteur de chaque rectangle : c'est l'effectif de la classe correspondante.",
        hint2: "L'effectif total est la somme des effectifs de toutes les classes.",
        solution: `Effectifs lus : $${effs.join(' + ')} = ${N}$.\n**Conclusion** : ${N} ${C.who} sont représentés.`,
        _v: { k: '3Org2.hist', ask, b, effs }
      };
    }
    const intro = `L'histogramme ci-dessous donne la répartition de ${N} ${C.who} selon ${C.gn}.${fig}`;
    if (ask === 'pct') {
      const p = effs[i] * 100 / N;
      return {
        title: "Histogramme : fréquence d'une classe",
        statement: `${intro}**Quelle est la fréquence de la classe ${cl(i)}, en pourcentage ?** (nombre seul, sans le symbole %)`,
        answer: `${p}`,
        hint1: "Lis l'effectif de cette classe, divise-le par l'effectif total, puis multiplie par 100.",
        hint2: `L'effectif total est ${N} : il reste à lire la hauteur du rectangle compris entre ${b[i]} et ${b[i + 1]}.`,
        solution: `L'effectif de la classe ${cl(i)} est ${effs[i]}.\n$$\\dfrac{${effs[i]}}{${N}} \\times 100 = ${p}$$\n**Conclusion** : la fréquence de cette classe est de ${p} %.`,
        _v: { k: '3Org2.hist', ask, b, effs, i }
      };
    }
    if (ask === 'low') {
      const j = this.randInt(2, k - 1);
      const sel = effs.slice(0, j), S = sel.reduce((x, y) => x + y, 0);
      return {
        title: 'Histogramme : regrouper des classes',
        statement: `${intro}**Combien ${C.cb} ont ${C.gr} strictement inférieur${C.f} à ${b[j]} ${C.unit} ?**`,
        answer: `${S}`,
        hint1: `Repère les classes dont la borne de droite est inférieure ou égale à ${b[j]}, puis additionne leurs effectifs.`,
        hint2: `Les rectangles à prendre sont ceux situés à gauche de la graduation ${b[j]}.`,
        solution: `Les valeurs strictement inférieures à ${b[j]} sont dans les classes ${sel.map((_, c) => cl(c)).join(', ')}.\nEffectifs : $${sel.join(' + ')} = ${S}$.\n**Conclusion** : ${S} ${C.who} sont concernés.`,
        _v: { k: '3Org2.hist', ask, b, effs, B: b[j] }
      };
    }
    const j = this.randInt(1, k - 2);
    const sel = effs.slice(j), S = sel.reduce((x, y) => x + y, 0);
    return {
      title: 'Histogramme : regrouper des classes',
      statement: `${intro}**Combien ${C.cb} ont ${C.gr} supérieur${C.f} ou égal${C.f} à ${b[j]} ${C.unit} ?**`,
      answer: `${S}`,
      hint1: `Repère les classes dont la borne de gauche est supérieure ou égale à ${b[j]}, puis additionne leurs effectifs.`,
      hint2: `Les rectangles à prendre sont ceux situés à droite de la graduation ${b[j]}.`,
      solution: `Les valeurs supérieures ou égales à ${b[j]} sont dans les classes ${sel.map((_, c) => cl(j + c)).join(', ')}.\nEffectifs : $${sel.join(' + ')} = ${S}$.\n**Conclusion** : ${S} ${C.who} sont concernés.`,
      _v: { k: '3Org2.hist', ask, b, effs, B: b[j] }
    };
  },
_h3a_Org2_hist3(t) {
    const C = this._h3a_Org2_histCtx(true);
    const k = 4;
    const b = this._h3a_Org2_bornes(C, k);
    const cl = j => `$${this._h3a_Org2_classTex(b, j)}$`;
    if (this.randInt(1, 3) === 1) {
      const effs = b.slice(1).map(() => this.randInt(2, 14));
      const q = this.randChoice([2, 4, 5]);
      const i = this.randInt(0, k - 1);
      const h = effs[i] / q;
      return {
        title: "Construire un histogramme : hauteur d'un rectangle",
        statement: `Le tableau donne la répartition ${C.grp} selon ${C.gn} (${C.en}) :\n${this._h3a_Org2_classTable(b, effs, 'Classe')}\nPour tracer l'histogramme de cette série, on représente ${q} ${C.who} par une hauteur de 1 cm.\n**Quelle hauteur, en cm, doit avoir le rectangle de la classe ${cl(i)} ?**`,
        answer: this.formatDecimal(h, { text: true }),
        hint1: "Dans un histogramme à classes de même amplitude, la hauteur d'un rectangle est proportionnelle à l'effectif de la classe.",
        hint2: `Lis dans le tableau l'effectif de la classe ${cl(i)}, puis divise-le par ${q}.`,
        solution: `L'effectif de la classe ${cl(i)} est ${effs[i]} et 1 cm représente ${q} ${C.who}.\n$$\\dfrac{${effs[i]}}{${q}} = ${this.formatDecimal(h)}$$\n**Conclusion** : le rectangle doit avoir une hauteur de ${this.formatDecimal(h, { text: true })} cm.`,
        _v: { k: '3Org2.hist', ask: 'height', e: effs[i], q }
      };
    }
    const i = this.randInt(0, k - 2);
    const effs = b.slice(1).map(() => this.randInt(2, 5));
    const raw = [];
    effs.forEach((e, c) => {
      for (let m = 0; m < e; m++) raw.push((c === i || c === i + 1) && m === 0 ? b[c] : this.randInt(b[c], b[c + 1] - 1));
    });
    const L = this.shuffle(raw);
    const lo = b[i], hi = b[i + 1];
    const sel = raw.filter(x => x >= lo && x < hi).sort((x, y) => x - y);
    return {
      title: 'Construire un histogramme : compter dans une classe',
      statement: `On a relevé ${C.gn} (${C.en}) de ${L.length} ${C.who} :\n${L.join(' ; ')}.\nPour construire un histogramme, on regroupe ces valeurs en classes d'amplitude ${C.amp} : ${effs.map((_, c) => cl(c)).join(', ')}.\n**Quel est l'effectif de la classe ${cl(i)} ?**`,
      answer: `${sel.length}`,
      hint1: `Une valeur $x$ appartient à la classe ${cl(i)} si $${lo} \\le x < ${hi}$ : la borne de gauche est incluse, la borne de droite est exclue.`,
      hint2: `Attention à la valeur ${hi} : elle n'appartient pas à cette classe, mais à la suivante.`,
      solution: `Les valeurs $x$ telles que $${lo} \\le x < ${hi}$ sont : ${sel.join(' ; ')}, soit ${sel.length} valeurs.\nLa valeur ${hi} est rangée dans la classe suivante.\n**Conclusion** : l'effectif de la classe ${cl(i)} est ${sel.length}.`,
      _v: { k: '3Org2.hist', ask: 'count', L, lo, hi }
    };
  },
_h3a_Org2_hist4(t) {
    const C = this._h3a_Org2_histCtx();
    const ask = this.randChoice(['miss', 'miss', 'pctHigh', 'prop']);
    if (ask === 'prop') {
      const [s, e1s] = this.randChoice([[0.5, [4, 6, 8, 10]], [0.2, [5, 10, 15]], [0.25, [4, 8, 12]]]);
      const e1 = this.randChoice(e1s), h1 = this.roundNum(e1 * s);
      const e2 = this.randInt(3, 14, [e1]), h2 = this.roundNum(e2 * s);
      const fd = (x, o) => this.formatDecimal(x, o);
      return {
        title: 'Construire un histogramme : respecter la proportionnalité',
        statement: `Dans un histogramme à classes de même amplitude, le rectangle d'une classe de ${e1} ${C.who} a une hauteur de ${fd(h1, { text: true })} cm.\n**Sur le même histogramme, quelle hauteur, en cm, doit avoir le rectangle d'une classe de ${e2} ${C.who} ?**`,
        answer: fd(h2, { text: true }),
        hint1: "Les hauteurs des rectangles sont proportionnelles aux effectifs des classes : cherche la hauteur qui correspond à un effectif de 1.",
        hint2: `Pour un effectif de 1, la hauteur est $\\dfrac{${fd(h1)}}{${e1}}$ cm. Il reste à multiplier par ${e2}.`,
        solution: `Les hauteurs sont proportionnelles aux effectifs. Pour un effectif de 1 : $\\dfrac{${fd(h1)}}{${e1}} = ${fd(s)}$ cm.\n$$${fd(s)} \\times ${e2} = ${fd(h2)}$$\n**Conclusion** : le rectangle doit avoir une hauteur de ${fd(h2, { text: true })} cm.`,
        _v: { k: '3Org2.hist', ask, e1, h1, e2 }
      };
    }
    const k = this.randChoice([4, 5]);
    const b = this._h3a_Org2_bornes(C, k);
    const N = this.randChoice([20, 25, 50]);
    const effs = this._h3a_Org2_partition(N, k, N === 50 ? 2 : 1, N === 50 ? 28 : 14);
    const cl = j => `$${this._h3a_Org2_classTex(b, j)}$`;
    if (ask === 'miss') {
      const i = this.randInt(0, k - 1);
      const others = effs.filter((_, j) => j !== i), S = others.reduce((x, y) => x + y, 0);
      return {
        title: 'Histogramme : retrouver un rectangle effacé',
        statement: `L'histogramme ci-dessous donne la répartition de ${N} ${C.who} selon ${C.gn}. Le rectangle de la classe ${cl(i)} a été effacé.${this._h3a_histSvg(b, effs, C.xL, i)}**Quel est l'effectif de la classe ${cl(i)} ?**`,
        answer: `${effs[i]}`,
        hint1: `La somme des effectifs de toutes les classes est égale à l'effectif total, ${N}.`,
        hint2: `Additionne les effectifs lus sur les rectangles visibles, puis soustrais ce résultat de ${N}.`,
        solution: `Somme des effectifs lus : $${others.join(' + ')} = ${S}$.\nEffectif de la classe ${cl(i)} : $${N} - ${S} = ${N - S}$.\n**Conclusion** : l'effectif de la classe ${cl(i)} est ${N - S}.`,
        _v: { k: '3Org2.hist', ask, b, effs, i, N }
      };
    }
    const j = this.randInt(1, k - 2);
    const sel = effs.slice(j), S = sel.reduce((x, y) => x + y, 0), p = S * 100 / N;
    return {
      title: 'Histogramme : pourcentage sur plusieurs classes',
      statement: `L'histogramme ci-dessous donne la répartition de ${N} ${C.who} selon ${C.gn}.${this._h3a_histSvg(b, effs, C.xL)}**Quel pourcentage de ces ${C.who} ont ${C.gr} supérieur${C.f} ou égal${C.f} à ${b[j]} ${C.unit} ?** (nombre seul, sans le symbole %)`,
      answer: `${p}`,
      hint1: `Additionne les effectifs des classes situées à droite de la graduation ${b[j]}, puis calcule la part qu'ils représentent dans l'effectif total.`,
      hint2: `La première classe à prendre est ${cl(j)} et l'effectif total est ${N}.`,
      solution: `Effectif des classes concernées : $${sel.join(' + ')} = ${S}$.\n$$\\dfrac{${S}}{${N}} \\times 100 = ${p}$$\n**Conclusion** : ${p} % de ces ${C.who} sont concernés.`,
      _v: { k: '3Org2.hist', ask, b, effs, B: b[j] }
    };
  },
_h3a_Org2_vf4(t) {
    const k = this.randInt(2, 6);
    const L = [
      [`Si on ajoute ${k} points à toutes les notes d'une série, la moyenne augmente de ${k} points.`, true, `Chaque valeur augmente de ${k}, donc la somme augmente de ${k} fois l'effectif ; en divisant par l'effectif, la moyenne augmente de ${k}.`],
      [`Si on ajoute ${k} points à toutes les notes d'une série, l'étendue augmente de ${k} points.`, false, `La plus grande et la plus petite valeur augmentent toutes les deux de ${k} : leur différence (l'étendue) ne change pas.`],
      ['Si on remplace la plus grande valeur d\'une série (d\'au moins trois valeurs) par une valeur encore plus grande, la médiane change.', false, "La médiane ne dépend que des valeurs du milieu de la série rangée : la plus grande valeur reste en dernière position, la médiane est inchangée (contrairement à la moyenne)."],
      ['La moyenne d\'une série est toujours l\'une des valeurs de la série.', false, "Contre-exemple : la série 1 ; 2 a pour moyenne 1,5, qui n'est pas une valeur de la série."],
      ['Au moins la moitié des valeurs d\'une série sont inférieures ou égales à sa médiane.', true, "C'est la définition de la médiane : elle partage la série rangée en deux groupes de même effectif."],
      [`Si on multiplie toutes les valeurs d'une série par ${k}, la moyenne est multipliée par ${k}.`, true, `La somme des valeurs est multipliée par ${k} et l'effectif ne change pas, donc la moyenne est multipliée par ${k}.`],
      ['Deux séries qui ont la même moyenne ont forcément la même médiane.', false, "Contre-exemple : 1 ; 2 ; 9 (moyenne 4, médiane 2) et 3 ; 4 ; 5 (moyenne 4, médiane 4)."]
    ];
    const i = this.randInt(0, L.length - 1);
    const [aff, truth, why] = L[i];
    return {
      title: 'Défi : vrai ou faux en statistiques',
      statement: `**Affirmation** : « ${aff} »\nCette affirmation est-elle vraie ou fausse ? (Répondre par vrai ou faux ; justifier sur une feuille par un raisonnement ou un contre-exemple.)`,
      answer: truth ? 'vrai' : 'faux',
      placeholder: 'vrai ou faux',
      hint1: 'Teste l\'affirmation sur une petite série de ton choix (trois ou quatre valeurs simples), puis cherche à comprendre pourquoi le résultat est général… ou trouve un contre-exemple.',
      hint2: "Rappel : moyenne $= \\dfrac{\\text{somme}}{\\text{effectif}}$ ; médiane : valeur du milieu de la série rangée ; étendue $=$ plus grande valeur $-$ plus petite valeur.",
      solution: `${why}\n**Conclusion** : l'affirmation est **${truth ? 'vraie' : 'fausse'}**.`,
      _v: { k: '3Org2.vf', i }
    };
  },
_h3a_origOrg2(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const vtype = this.randChoice(['moyenne', 'etendue']);
      if (vtype === 'moyenne') {
        const target = this.randInt(11, 16);
        const d1 = this.randInt(-3, 3);
        const d2 = this.randInt(-3, 3);
        const d3 = this.randInt(-3, 3);
        const d4 = -(d1 + d2 + d3);
        const v1 = target + d1;
        const v2 = target + d2;
        const v3 = target + d3;
        const v4 = target + d4;
        const vals = [v1, v2, v3, v4];
        return {
          chapterId: 'Org2',
          tier: 1,
          title: "Calcul de la moyenne simple",
          h2: `La somme des 4 notes vaut $${vals.reduce((a, b) => a + b, 0)}$. Il reste à la diviser par le nombre de notes.`,
          statement: `Voici la liste des notes obtenues par un élève : $${vals.join('~;~')}$.\n**Calculer la note moyenne de cet élève.**`,
          type: 'exact',
          answer: String(target),
          hint1: `Calcule la somme des 4 notes ($${vals.join(' + ')}$) puis divise par le nombre total de notes ($4$).`,
          solution: `$$\\bar{x} = \\frac{${vals.join(' + ')}}{4} = \\frac{${vals.reduce((a, b) => a + b, 0)}}{4} = ${target}$$`
        };
      } else {
        const minVal = this.randInt(4, 9);
        const maxVal = minVal + this.randInt(8, 14);
        const mid1 = this.randInt(minVal + 1, maxVal - 1);
        const mid2 = this.randInt(minVal + 1, maxVal - 1);
        const mid3 = this.randInt(minVal + 1, maxVal - 1);
        const vals = this.shuffle([minVal, mid1, mid2, mid3, maxVal]);
        const etendue = maxVal - minVal;
        return {
          chapterId: 'Org2',
          tier: 1,
          title: "Étendue d'une série statistique",
          h2: `La plus petite température relevée est $${minVal}^\\circ\\text{C}$. Repère la plus grande, puis calcule leur différence.`,
          statement: `Voici les températures relevées au cours d'une semaine : $${vals.join('^\\circ\\text{C}~;~')}^\\circ\\text{C}$.\n**Quelle est l'étendue de cette série statistique ?**`,
          type: 'exact',
          answer: String(etendue),
          hint1: "L'étendue est la différence entre la plus grande valeur et la plus petite valeur de la série.",
          solution: `$$\\text{Étendue} = \\text{Valeur maximale} - \\text{Valeur minimale} = ${maxVal} - ${minVal} = ${etendue}$$`
        };
      }
    } else if (t === 2) {
      const vtype = this.randChoice(['mediane_odd', 'mediane_even']);
      const N = vtype === 'mediane_odd' ? this.randChoice([5, 7, 9, 11]) : this.randChoice([6, 8, 10, 12]);
      const [ctx, lo, hi, e] = this.randChoice([
        ['notes sur 20 obtenues par un élève', 4, 20, 'e'], ['températures relevées à midi (en °C)', -3, 25, 'e'],
        ['nombres de buts marqués par une équipe à chaque match', 0, 7, ''], ['tailles de plants de tomates (en cm)', 15, 60, 'e'],
        ['temps de trajet domicile-collège de quelques élèves (en minutes)', 5, 45, ''], ['nombres de SMS envoyés dans la journée', 0, 40, '']
      ]);
      const p = x => (x < 0 ? `(${x})` : x);
      const sorted = Array.from({ length: N }, () => this.randInt(lo, hi)).sort((a, b) => a - b);
      const rang = this.randInt(0, 1) === 1; const shown = rang ? sorted : this.shuffle([...sorted]);
      const odd = N % 2 === 1; const m = Math.floor(N / 2);
      const med = odd ? sorted[m] : (sorted[m - 1] + sorted[m]) / 2;
      const ord = rang ? '' : `Étape 1 : on range les valeurs dans l'ordre croissant :\n$$${sorted.join(' \\le ')}$$\n`;
      return {
        chapterId: 'Org2',
        tier: 2,
        title: `Détermination de la médiane (effectif ${odd ? 'impair' : 'pair'})`,
        h2: `${rang ? '' : `Série rangée : $${sorted.join(' \\le ')}$. `}${odd ? `Compte ${m + 1} valeurs depuis le début de la série rangée : il y en aura ${m} avant la médiane et ${m} après.` : `Compte ${m} valeurs depuis le début de la série rangée : les deux valeurs centrales sont la ${m}e et la suivante.`}`,
        statement: `Voici les ${ctx}${rang ? `, rangé${e}s dans l'ordre croissant` : ''} :\n$$${shown.join('~;~')}$$\n**Quelle est la médiane de cette série ?**`,
        type: 'exact',
        answer: this.formatDecimal(med, { text: true }),
        hint1: `${rang ? '' : "Commence par ranger les valeurs dans l'ordre croissant. "}L'effectif total est ${odd ? 'impair' : 'pair'} ($N = ${N}$) : ${odd ? `la médiane est la valeur de rang $\\frac{${N} + 1}{2} = ${m + 1}$.` : `la médiane est la moyenne des valeurs de rangs $${m}$ et $${m + 1}$.`}`,
        solution: `${ord}${rang ? '' : 'Étape 2 : '}L'effectif est $N = ${N}$ (${odd ? 'impair' : 'pair'}). ${odd ? `La médiane est la valeur de rang $\\frac{${N} + 1}{2} = ${m + 1}$ :\n$$\\text{Médiane} = ${sorted[m]}$$` : `La médiane est la moyenne des valeurs de rangs $${m}$ et $${m + 1}$ :\n$$\\text{Médiane} = \\frac{${sorted[m - 1]} + ${p(sorted[m])}}{2} = \\frac{${sorted[m - 1] + sorted[m]}}{2} = ${this.formatDecimal(med)}$$`}\nAu moins la moitié des valeurs sont inférieures ou égales à $${this.formatDecimal(med)}$, et au moins la moitié lui sont supérieures ou égales.`
      };
    } else if (t === 3) {
      let c1, c2, c3, n1, n2, n3, totalCoeff, actualSum;
      do {
        [c1, c2, c3] = this.shuffle([1, 2, 3, 4, 5]).slice(0, 3);
        n1 = this.randInt(6, 20);
        n2 = this.randInt(6, 20);
        n3 = this.randInt(6, 20);
        totalCoeff = c1 + c2 + c3;
        actualSum = n1 * c1 + n2 * c2 + n3 * c3;
      } while ((actualSum * 10) % totalCoeff !== 0 || actualSum === totalCoeff * totalCoeff || actualSum === n1 * c1 * totalCoeff);
      const moy = this.roundNum(actualSum / totalCoeff);
      const moyTex = this.formatDecimal(moy);
      return {
        chapterId: 'Org2',
        tier: 3,
        title: "Moyenne pondérée avec coefficients",
        h2: `Première note : $${n1} \\times ${c1} = ${n1 * c1}$ points. Calcule de même $${n2} \\times ${c2}$ et $${n3} \\times ${c3}$, additionne les trois produits, puis divise par $${totalCoeff}$.`,
        statement: `Un élève a obtenu :\n- Note $${n1}/20$ (coefficient $${c1}$)\n- Note $${n2}/20$ (coefficient $${c2}$)\n- Note $${n3}/20$ (coefficient $${c3}$)\n\n**Calculer sa moyenne générale pondérée.**`,
        type: 'exact',
        answer: String(moy),
        hint1: `Multiplie chaque note par son coefficient, fais la somme, puis divise par la somme des coefficients ($${c1} + ${c2} + ${c3} = ${totalCoeff}$).`,
        solution: `$$\\bar{x} = \\frac{${n1} \\times ${c1} + ${n2} \\times ${c2} + ${n3} \\times ${c3}}{${c1} + ${c2} + ${c3}} = \\frac{${actualSum}}{${totalCoeff}} = ${moyTex}$$`
      };
    } else {
      let c1, c2, c3, cx, n1, n2, n3, xVal, totalCoeff, currentPoints, targetPoints;
      do {
        [c1, c2, c3] = [this.randInt(1, 3), this.randInt(1, 3), this.randInt(1, 3)];
        cx = this.randInt(2, 5);
        n1 = this.randInt(7, 18);
        n2 = this.randInt(7, 18);
        n3 = this.randInt(7, 18);
        xVal = this.randInt(5, 20);
        totalCoeff = c1 + c2 + c3 + cx;
        currentPoints = n1 * c1 + n2 * c2 + n3 * c3;
        targetPoints = currentPoints + xVal * cx;
      } while ((targetPoints * 10) % totalCoeff !== 0);
      const target = this.roundNum(targetPoints / totalCoeff);
      const targetTex = this.formatDecimal(target);
      return {
        chapterId: 'Org2',
        tier: 4,
        title: "Défi Seconde : Rétro-calcul statistique (Équation de moyenne cible)",
        h2: `Les points déjà obtenus, augmentés de $${cx}x$, doivent être égaux au total de points visé. Isole $${cx}x$ par une soustraction, puis divise par le coefficient de $x$.`,
        statement: `Un étudiant a obtenu 3 notes ce trimestre :\n- $${n1}/20$ (coeff $${c1}$)\n- $${n2}/20$ (coeff $${c2}$)\n- $${n3}/20$ (coeff $${c3}$)\n\nIl lui reste un examen final de coefficient $${cx}$.\n**Quelle note $x$ (sur 20) doit-il obtenir à cet examen final pour que sa moyenne générale pondérée soit exactement $${targetTex}/20$ ?**`,
        type: 'exact',
        answer: String(xVal),
        hint1: `Total des coefficients : $${c1} + ${c2} + ${c3} + ${cx} = ${totalCoeff}$.\nPour avoir une moyenne de $${targetTex}$, le total des points doit être : $${totalCoeff} \\times ${targetTex} = ${targetPoints}$.\nPose l'équation : $${currentPoints} + ${cx}x = ${targetPoints}$.`,
        solution: `1. Somme des coefficients :\n$$C = ${c1} + ${c2} + ${c3} + ${cx} = ${totalCoeff}$$\n2. Total des points requis pour une moyenne de $${targetTex}$ :\n$$P_{\\text{total}} = ${totalCoeff} \\times ${targetTex} = ${targetPoints}$$\n3. Points déjà cumulés :\n$$P_{\\text{actuel}} = ${n1} \\times ${c1} + ${n2} \\times ${c2} + ${n3} \\times ${c3} = ${currentPoints}$$\n4. Résolution pour la note $x$ :\n$$${currentPoints} + ${cx}x = ${targetPoints} \\implies ${cx}x = ${targetPoints - currentPoints} \\implies x = \\frac{${targetPoints - currentPoints}}{${cx}} = ${xVal}$$`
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
const txt = (x) => G.formatDecimal(x, { text: true });
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_Org2() {
      const s = [rnd(2, 5), rnd(6, 8), rnd(9, 10), rnd(12, 14), rnd(15, 16), rnd(17, 20)];
      const m = (s[2] + s[3]) / 2;
      return {
        type: 'relations', sujet: 'médiane d\'une série paire', intro: `Voici une série ordonnée de six valeurs : $${s.join('$ ; $')}$. ${nom()} cherche la médiane.`, fausse: 2, v: { m },
        lignes: [{ t: 'Il y a $6$ valeurs, et $6 \\div 2 = 3$.', c: '6/2 = 3' }, { t: `La médiane est la troisième valeur : $${s[2]}$.`, c: `m = ${s[2]}` }],
        pourquoi: `Avec $${s[2]}$, il y aurait deux valeurs avant et trois après. La série se partage **entre** la 3e et la 4e valeur.`,
        correction: `On prend le milieu de $${s[2]}$ et de $${s[3]}$ : $(${s[2]} + ${s[3]}) \\div 2 = ${dec(m)}$.`,
        demande: 'Quelle médiane obtient-on en prenant le milieu des deux valeurs centrales ?', reponse: txt(m), cible: 'm',
        indice: 'Combien de valeurs y a-t-il de chaque côté de la réponse proposée ?', indice2: 'Quand l\'effectif est pair, la médiane se place entre les deux valeurs centrales.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["Org2"] = "16bca6";
