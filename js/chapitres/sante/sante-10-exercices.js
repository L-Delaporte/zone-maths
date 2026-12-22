// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSante.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2S1(tier) {
    const xq = this._lyX('2S1', tier, [2, 2, 2, 3][tier - 1]);
    if (xq) return xq;
    const fmtMean = (num, den) => {
      const v = num / den;
      if (this.isDecimal(v, 2)) return { rel: '=', txt: this.dec(v, 2), exact: true };
      return { rel: '\\approx', txt: this.dec(v, 2), exact: false };
    };
    if (tier === 1) {
      if (Math.random() < 0.55) {
        const n = this.randInt(4, 7);
        const notes = Array.from({ length: n }, () => this.randInt(4, 20));
        const sum = notes.reduce((a, b) => a + b, 0);
        const m = fmtMean(sum, n);
        const med = [...notes].sort((a, b) => a - b);
        return this.makeMcq('2S1', 1, 'Moyenne d\'une série',
          'Calculer la moyenne d\'une série de valeurs',
          `Calculer la moyenne de la série de notes suivante : ${notes.join(' ; ')}${m.exact ? '' : ' (arrondir au centième)'}.`,
          `$\\bar{x} ${m.rel} ${m.txt}$`,
          [`$\\bar{x} ${fmtMean(sum, n - 1).rel} ${fmtMean(sum, n - 1).txt}$`, `$\\bar{x} = ${sum}$`, `$\\bar{x} ${fmtMean(sum + 10, n).rel} ${fmtMean(sum + 10, n).txt}$`, `$\\bar{x} = ${this.dec((med[0] + med[n - 1]) / 2)}$`],
          'La moyenne est la somme des valeurs divisée par l\'effectif total.',
          `Somme : $${notes.join(' + ')} = ${sum}$ ; effectif : $${n}$.`,
          `$\\bar{x} = \\frac{${sum}}{${n}} ${m.rel} ${m.txt}$.`.replace(`\\frac{${sum}}{${n}}`, this.gcd(sum, n) === 1 ? `\\frac{${sum}}{${n}}` : `${sum} \\div ${n}`)
        );
      }
      const k = this.randInt(3, 4);
      const vals = this.pickDistinct([5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18], k).sort((a, b) => a - b);
      const eff = vals.map(() => this.randInt(1, 8));
      const N = eff.reduce((a, b) => a + b, 0);
      const S = vals.reduce((s, v, i) => s + v * eff[i], 0);
      const m = fmtMean(S, N);
      const simple = vals.reduce((a, b) => a + b, 0);
      const ms = fmtMean(simple, k);
      return this.makeMcq('2S1', 1, 'Moyenne pondérée',
        'Calculer une moyenne à partir d\'un tableau d\'effectifs',
        `Dans une classe, on relève les notes suivantes (valeur : effectif) : ${vals.map((v, i) => `${v} : ${eff[i]}`).join(' ; ')}. Calculer la moyenne${m.exact ? '' : ' (arrondir au centième)'}.`,
        `$\\bar{x} ${m.rel} ${m.txt}$`,
        [`$\\bar{x} ${ms.rel} ${ms.txt}$`, `$\\bar{x} ${fmtMean(S, k).rel} ${fmtMean(S, k).txt}$`, `$\\bar{x} ${fmtMean(S, N + 1).rel} ${fmtMean(S, N + 1).txt}$`],
        'Chaque valeur est multipliée par son effectif.',
        `L'effectif total est $${N}$.`,
        `$\\bar{x} = \\frac{${vals.map((v, i) => `${eff[i]} \\times ${v}`).join(' + ')}}{${N}} = \\frac{${S}}{${N}} ${m.rel} ${m.txt}$.`.replace(`\\frac{${S}}{${N}}`, this.gcd(S, N) === 1 && N > 1 ? `\\frac{${S}}{${N}}` : `${S} \\div ${N}`)
      );
    }
    if (tier === 2) {
      const n = this.randInt(5, 10);
      const vals = Array.from({ length: n }, () => this.randInt(1, 30));
      const s = [...vals].sort((a, b) => a - b);
      const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
      const medT = this.dec(med);
      const mean = vals.reduce((a, b) => a + b, 0) / n;
      const wrongUnsorted = n % 2 ? vals[(n - 1) / 2] : (vals[n / 2 - 1] + vals[n / 2]) / 2;
      return this.makeMcq('2S1', 2, 'Médiane d\'une série',
        'Ordonner la série puis déterminer la médiane',
        `Déterminer la médiane de la série : ${vals.join(' ; ')}.`,
        `$Me = ${medT}$`,
        [`$Me = ${this.dec(wrongUnsorted)}$`, `$Me = ${this.dec(mean, 2)}$`, `$Me = ${n % 2 ? this.dec((s[(n - 1) / 2] + s[(n + 1) / 2]) / 2) : s[n / 2]}$`, `$Me = ${this.dec((s[0] + s[n - 1]) / 2)}$`, `$Me = ${n % 2 ? s[(n + 1) / 2] : s[n / 2 - 1]}$`],
        'Commence par ranger les valeurs dans l\'ordre croissant.',
        n % 2 ? `L'effectif $${n}$ est impair : la médiane est la valeur de rang $${(n + 1) / 2}$.` : `L'effectif $${n}$ est pair : la médiane est la moyenne des valeurs de rangs $${n / 2}$ et $${n / 2 + 1}$.`,
        `Série ordonnée : ${s.join(' ; ')}. ${n % 2 ? `La valeur de rang $${(n + 1) / 2}$ est $${medT}$.` : `Les valeurs de rangs $${n / 2}$ et $${n / 2 + 1}$ sont $${s[n / 2 - 1]}$ et $${s[n / 2]}$, d'où $Me = ${medT}$.`}`
      );
    }
    if (tier === 3) {
      const n = this.randInt(8, 15);
      const vals = Array.from({ length: n }, () => this.randInt(1, 40));
      const s = [...vals].sort((a, b) => a - b);
      const r1 = Math.ceil(n / 4);
      const r3 = Math.ceil((3 * n) / 4);
      const q1 = s[r1 - 1];
      const q3 = s[r3 - 1];
      const ask = this.randInt(0, 2);
      const label = ask === 0 ? 'Q_1' : ask === 1 ? 'Q_3' : 'Q_3 - Q_1';
      const val = ask === 0 ? q1 : ask === 1 ? q3 : q3 - q1;
      const w = ask === 0 ? [s[r1], s[r1 - 2] !== undefined ? s[r1 - 2] : s[r1 + 1], q3, this.dec((s[Math.floor(n / 4) - 1] + s[Math.floor(n / 4)]) / 2)]
        : ask === 1 ? [s[r3], s[r3 - 2], q1, this.dec((s[Math.floor(3 * n / 4) - 1] + s[Math.floor(3 * n / 4)]) / 2)]
          : [s[n - 1] - s[0], q3 + q1, s[r3] - s[r1 - 1], (s[r3 - 2] - s[r1])];
      return this.makeMcq('2S1', 3, 'Quartiles',
        'Déterminer les quartiles d\'une série',
        `On considère la série de ${n} valeurs : ${vals.join(' ; ')}. Déterminer $${label}$.`,
        `$${label} = ${val}$`,
        w.map((x) => `$${label} = ${x}$`),
        '$Q_1$ est la plus petite valeur telle qu\'au moins 25 % des valeurs lui soient inférieures ou égales (de même $Q_3$ avec 75 %).',
        `Rang de $Q_1$ : $\\frac{${n}}{4}$ arrondi à l'entier supérieur, soit ${r1} ; rang de $Q_3$ : ${r3}.`.replace(`\\frac{${n}}{4}`, this.gcd(n, 4) === 1 ? `\\frac{${n}}{4}` : `${n} \\div 4`),
        `Série ordonnée : ${s.join(' ; ')}. $Q_1$ est la valeur de rang ${r1} : $Q_1 = ${q1}$ ; $Q_3$ est la valeur de rang ${r3} : $Q_3 = ${q3}$.${ask === 2 ? ` Écart interquartile : $Q_3 - Q_1 = ${q3 - q1}$.` : ''}`
      );
    }
    const kind = this.randInt(0, 2);
    if (kind === 0) {
      const n1 = this.randInt(10, 30);
      const n2 = this.randInt(10, 30);
      const m1 = this.randInt(8, 16);
      const m2 = this.randInt(8, 16);
      if (m1 === m2) return this.gen_2S1(4);
      const m = fmtMean(n1 * m1 + n2 * m2, n1 + n2);
      const naive = fmtMean(m1 + m2, 2);
      return this.makeMcq('2S1', 4, 'Moyenne de deux groupes',
        'Combiner des moyennes avec des effectifs différents',
        `Un groupe A de ${n1} élèves a une moyenne de ${m1}, un groupe B de ${n2} élèves a une moyenne de ${m2}. Quelle est la moyenne de l'ensemble des ${n1 + n2} élèves${m.exact ? '' : ' (arrondie au centième)'} ?`,
        `$\\bar{x} ${m.rel} ${m.txt}$`,
        [`$\\bar{x} ${naive.rel} ${naive.txt}$`, `$\\bar{x} ${fmtMean(n2 * m1 + n1 * m2, n1 + n2).rel} ${fmtMean(n2 * m1 + n1 * m2, n1 + n2).txt}$`, `$\\bar{x} = ${m1 + m2}$`],
        'La moyenne globale n\'est pas la moyenne des deux moyennes si les effectifs diffèrent.',
        'Calcule la somme totale des notes de chaque groupe.',
        `Somme totale : $${n1} \\times ${m1} + ${n2} \\times ${m2} = ${n1 * m1 + n2 * m2}$ pour ${n1 + n2} élèves, donc $\\bar{x} ${m.rel} ${m.txt}$.`
      );
    }
    if (kind === 1) {
      const n = this.randInt(5, 8);
      const vals = Array.from({ length: n }, () => this.randInt(2, 20));
      const S = vals.reduce((a, b) => a + b, 0);
      const k = this.randNonZero(-5, 5);
      const mult = Math.random() < 0.5;
      const c = mult ? this.randChoice([2, 3, 10]) : k;
      const m = fmtMean(S, n);
      const newM = mult ? fmtMean(S * c, n) : fmtMean(S + c * n, n);
      const transform = mult ? `on multiplie toutes les valeurs par ${c}` : `on ${c > 0 ? 'ajoute' : 'retranche'} ${Math.abs(c)} ${c > 0 ? 'à' : 'de'} toutes les valeurs`;
      return this.makeMcq('2S1', 4, 'Transformation d\'une série',
        'Effet d\'une transformation affine sur la moyenne et l\'étendue',
        `La série ${vals.join(' ; ')} a pour moyenne $${m.txt}$${m.exact ? '' : ' environ'} et pour étendue $${Math.max(...vals) - Math.min(...vals)}$. Si ${transform}, que deviennent la moyenne et l'étendue ?`,
        `Moyenne $${newM.rel === '=' ? '' : '\\approx '}${newM.txt}$, étendue $${(Math.max(...vals) - Math.min(...vals)) * (mult ? c : 1)}$`,
        [`Moyenne $${newM.rel === '=' ? '' : '\\approx '}${newM.txt}$, étendue $${(Math.max(...vals) - Math.min(...vals)) * (mult ? 1 : 1) + (mult ? 0 : c)}$`, `Moyenne $${m.rel === '=' ? '' : '\\approx '}${m.txt}$, étendue $${(Math.max(...vals) - Math.min(...vals)) * (mult ? c : 1)}$`, `Moyenne $${mult ? fmtMean(S + c * n, n).txt : fmtMean(S * 2, n).txt}$, étendue $${(Math.max(...vals) - Math.min(...vals)) * 2}$`],
        mult ? 'Multiplier toutes les valeurs par $k$ multiplie la moyenne et l\'étendue par $k$.' : 'Ajouter une constante à toutes les valeurs décale la moyenne mais ne change pas les écarts.',
        'L\'étendue est la différence entre la plus grande et la plus petite valeur.',
        mult
          ? `Toutes les valeurs sont multipliées par ${c} : la moyenne et l'étendue aussi. Nouvelle moyenne : $${c} \\times ${m.txt}${m.exact ? '' : '...'}$, soit ${newM.rel === '=' ? '' : 'environ '}$${newM.txt}$ ; nouvelle étendue : $${(Math.max(...vals) - Math.min(...vals)) * c}$.`
          : `Toutes les valeurs sont décalées de $${c}$ : la moyenne aussi (nouvelle moyenne ${newM.rel === '=' ? '' : 'environ '}$${newM.txt}$), mais les écarts entre valeurs, donc l'étendue, ne changent pas.`
      );
    }
    const q1 = this.randInt(6, 12);
    const q3 = q1 + this.randInt(3, 10);
    const mn = q1 - this.randInt(1, 5);
    const mx = q3 + this.randInt(1, 8);
    const askE = Math.random() < 0.5;
    const ans = askE ? `$${mx - mn}$` : `$${q3 - q1}$`;
    return this.makeMcq('2S1', 4, askE ? 'Étendue' : 'Écart interquartile',
      'Distinguer les indicateurs de dispersion',
      `Une série a pour minimum $${mn}$, premier quartile $Q_1 = ${q1}$, troisième quartile $Q_3 = ${q3}$ et maximum $${mx}$. ${askE ? 'Quelle est son étendue' : 'Quel est son écart interquartile'} ?`,
      ans,
      [`$${askE ? q3 - q1 : mx - mn}$`, `$${q3 + q1}$`, `$${mx - q1}$`, `$${q3 - mn}$`].filter((s) => s !== ans),
      askE ? 'L\'étendue est « maximum moins minimum ».' : 'L\'écart interquartile est $Q_3 - Q_1$.',
      askE ? 'Elle mesure la dispersion de toute la série.' : 'Il mesure la dispersion des 50 % de valeurs centrales.',
      askE ? `Étendue $= ${mx} - ${mn} = ${mx - mn}$.` : `$Q_3 - Q_1 = ${q3} - ${q1} = ${q3 - q1}$.`
    );
  },
_FIG_INK: 'var(--text-main, #334155)',
_FIG_GRID: 'var(--border-color, #cbd5e1)',
_figNum(x) { return String(x).replace('-', '−'); },
_figWrap(w, h, inner, label, maxW = 340) {
    return `<div class="geo-figure-wrapper" style="text-align:center; margin:0.6rem auto;"><svg class="geo-svg-figure" role="img" aria-label="${label}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:${maxW}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">${inner}</svg></div>\n`;
  },
_figT(x, y, s, o = {}) {
    return `<text x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}" font-size="${o.size || 12}"${o.weight ? ` font-weight="${o.weight}"` : ''} fill="${o.fill || this._FIG_INK}">${s}</text>`;
  },
_figL(x1, y1, x2, y2, stroke = this._FIG_INK, w = 1) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"/>`;
  },
_figTip(x, y, angle) {
    return `<polygon points="0,0 -8,-3.5 -8,3.5" transform="translate(${x} ${y}) rotate(${angle})" fill="${this._FIG_INK}"/>`;
  },
_x2S1cls() {
    const h = this.randChoice([2, 4, 5, 10, 20]);
    const a0 = h * this.randInt(0, 5);
    const k = this.randInt(3, 5);
    const eff = Array.from({ length: k }, () => this.randInt(2, 15));
    const N = eff.reduce((s, x) => s + x, 0);
    const cen = eff.map((_, i) => a0 + h * i + h / 2);
    const S = cen.reduce((s, c, i) => s + c * eff[i], 0);
    const m = S / N;
    const exact = this.isDecimal(m, 2);
    const rows = eff.map((e, i) => [`$[${a0 + h * i} ; ${a0 + h * (i + 1)}[$`, `$${e}$`]);
    return this.makeExact('2S1', 2, 'Moyenne de données regroupées en classes',
      'Calculer une moyenne pondérée à l\'aide des centres des classes',
      `On a regroupé les valeurs d'une série en classes de même amplitude :${this._xtab(['Classe', 'Effectif'], rows)}En supposant la répartition uniforme dans chaque classe, calculer la moyenne de la série${exact ? '' : ' (arrondir au centième)'}.`,
      this._xd(m, 2),
      'Chaque classe est représentée par son centre.',
      `Le centre de $[${a0} ; ${a0 + h}[$ est $${this.dec(a0 + h / 2)}$ ; l'effectif total est $${N}$.`,
      `On multiplie chaque centre par son effectif, puis on additionne.${this._xtab(['Centre', 'Effectif', 'Produit'], cen.map((c, i) => [`$${this.dec(c)}$`, `$${eff[i]}$`, `$${this.dec(c * eff[i])}$`]).concat([['Total', `$${N}$`, `$${this.dec(S)}$`]]))}$\\bar{x} = \\dfrac{${this.dec(S)}}{${N}} ${exact ? '=' : '\\approx'} ${this.dec(m, 2)}$.`,
      { instruction: exact ? 'Saisir la moyenne (entier ou décimal).' : 'Saisir la valeur arrondie au centième, par exemple 12,35.' });
  },
_x2S1add() {
    const n = this.randInt(4, 24);
    const m = this.randInt(8, 15);
    const v = this.randInt(1, 20);
    if (v === m) return this._x2S1add();
    const nm = (n * m + v) / (n + 1);
    const exact = this.isDecimal(nm, 2);
    return this.makeExact('2S1', 2, 'Ajout d\'une valeur à une série',
      'Étudier l\'influence de l\'ajout d\'une valeur sur la moyenne',
      `Une série de $${n}$ notes a pour moyenne $${m}$. On ajoute la note $${v}$. Quelle est la nouvelle moyenne${exact ? '' : ' (arrondie au centième)'} ?`,
      this._xd(nm, 2),
      'Retrouve d\'abord la somme des notes à partir de la moyenne.',
      `La somme des $${n}$ notes vaut $${n} \\times ${m}$.`,
      `Somme initiale : $${n} \\times ${m} = ${n * m}$. Nouvelle somme : $${n * m} + ${v} = ${n * m + v}$ pour $${n + 1}$ notes, donc $\\bar{x} = \\dfrac{${n * m + v}}{${n + 1}}${exact ? ' =' : ' \\approx'} ${this.dec(nm, 2)}$. La moyenne ${v > m ? 'augmente' : 'diminue'} car la note ajoutée est ${v > m ? 'supérieure' : 'inférieure'} à l'ancienne moyenne.`,
      { instruction: exact ? 'Saisir la moyenne (entier ou décimal).' : 'Saisir la valeur arrondie au centième, par exemple 12,35.' });
  },
_x2S1var(tier) {
    const n = this.randInt(4, 6);
    const vals = Array.from({ length: n }, () => this.randInt(2, 18));
    const S = vals.reduce((s, x) => s + x, 0);
    const m = S / n;
    const V = vals.reduce((s, x) => s + (x - m) ** 2, 0) / n;
    if (V === 0) return this._x2S1var(tier);
    const askSd = tier >= 4 || Math.random() < 0.4;
    const vEx = this.isDecimal(V, 2);
    if (!askSd && !vEx) return this._x2S1var(tier);
    const sd = Math.sqrt(V);
    const res = askSd ? sd : V;
    return this.makeExact('2S1', tier, askSd ? 'Écart type d\'une série' : 'Variance d\'une série',
      'Calculer un indicateur de dispersion : variance et écart type',
      `On considère la série : ${vals.join(' ; ')}. Calculer ${askSd ? 'son écart type $\\sigma$ (arrondir au centième)' : 'sa variance $V$'}.`,
      this._xd(res, 2),
      askSd
        ? 'Calcule d\'abord la moyenne $\\bar{x}$, puis la variance $V$ : l\'écart type est sa racine carrée.'
        : 'Calcule d\'abord la moyenne $\\bar{x}$, puis le carré de l\'écart de chaque valeur à $\\bar{x}$.',
      '$V$ est la moyenne des carrés des écarts à la moyenne, et $\\sigma = \\sqrt{V}$.',
      `**Moyenne.** $\\bar{x} = \\dfrac{${S}}{${n}} ${this.isDecimal(m, 4) ? '=' : '\\approx'} ${this.dec(m, 4)}$.\n\n**Carrés des écarts à la moyenne.**${this._xtab(['Valeur $x$', '$(x - \\bar{x})^2$'], vals.map((x) => [`$${x}$`, `$${this.isDecimal((x - m) ** 2, 4) ? '' : '\\approx '}${this.dec((x - m) ** 2, 4)}$`]))}**Variance.** $V$ est la moyenne de ces ${n} carrés : $V ${vEx ? '=' : '\\approx'} ${this.dec(V, 4)}$.${askSd ? ` Donc $\\sigma = \\sqrt{V} \\approx ${this.dec(sd, 2)}$.` : ''}`,
      { instruction: askSd ? 'Saisir la valeur arrondie au centième, par exemple 3,47.' : 'Saisir la valeur exacte (entier ou décimal).' });
  },
_x2S1cm() {
    const h = this.randChoice([5, 10, 20, 50]);
    const a0 = h * this.randInt(0, 6);
    const k = this.randInt(4, 6);
    const eff = Array.from({ length: k }, () => this.randInt(2, 20));
    const N = eff.reduce((s, x) => s + x, 0);
    let cum = 0;
    let idx = -1;
    for (let i = 0; i < k; i++) {
      cum += eff[i];
      if (cum === N / 2) return this._x2S1cm();
      if (idx < 0 && cum > N / 2) idx = i;
    }
    const rows = eff.map((e, i) => [`$[${a0 + h * i} ; ${a0 + h * (i + 1)}[$`, `$${e}$`]);
    let c2 = 0;
    const cums = eff.map((e) => (c2 += e));
    return this.makeExact('2S1', 3, 'Classe médiane',
      'Déterminer la classe médiane à partir des effectifs cumulés',
      `On donne la répartition d'une série en classes :${this._xtab(['Classe', 'Effectif'], rows)}La classe médiane est $[a ; b[$. Donner $a$.`,
      String(a0 + h * idx),
      'La classe médiane contient la valeur située au milieu de la série ordonnée.',
      `Calcule les effectifs cumulés croissants et compare-les à la moitié de l'effectif total $${N}$.`,
      `Effectif total : $${N}$, moitié : $${this.dec(N / 2)}$. Effectifs cumulés : $${cums.join(' ; ')}$. Le premier effectif cumulé qui dépasse $${this.dec(N / 2)}$ est $${cums[idx]}$, celui de la classe $[${a0 + h * idx} ; ${a0 + h * (idx + 1)}[$ : c'est la classe médiane, et $a = ${a0 + h * idx}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2S1need() {
    const n = this.randInt(3, 7);
    const target = this.randInt(9, 15);
    const x = this.randInt(4, 20);
    const S = target * (n + 1) - x;
    const m = S / n;
    const ex = this.isDecimal(m, 2);
    return this.makeExact('2S1', 4, 'Note nécessaire pour une moyenne',
      'Exploiter la définition de la moyenne pour résoudre un problème',
      `Après $${n}$ devoirs de même coefficient, la moyenne d'un élève est $${ex ? '' : '\\approx '}${this.dec(m, 2)}$${ex ? '' : ` (la somme de ses notes vaut exactement $${S}$)`}. Quelle note doit-il obtenir au devoir suivant pour que sa moyenne soit exactement $${target}$ ?`,
      String(x),
      `Avec $${n + 1}$ devoirs, la somme des notes doit valoir $${n + 1} \\times ${target}$.`,
      'La note cherchée est la différence entre la somme visée et la somme actuelle.',
      `Somme actuelle : $${ex ? `${n} \\times ${this.dec(m, 2)} = ` : ''}${S}$. Somme visée : $${n + 1} \\times ${target} = ${(n + 1) * target}$. Note nécessaire : $${(n + 1) * target} - ${S} = ${x}$.`,
      { instruction: 'Saisir un nombre (entier ou décimal).' });
  },
_S1CTX: [
    { x: 'Temps d\'attente (en min)', what: 'temps d\'attente de clients à un guichet', a0: [0], h: [2, 4, 5, 10] },
    { x: 'Taille (en cm)', what: 'tailles d\'élèves', a0: [140, 150, 155], h: [5] },
    { x: 'Masse (en kg)', what: 'masses de colis', a0: [0, 10], h: [2, 5] },
    { x: 'Âge (en ans)', what: 'âges de spectateurs', a0: [10, 20], h: [5, 10] },
    { x: 'Distance (en km)', what: 'distances parcourues par des livreurs', a0: [0, 20], h: [10, 20] }
  ],
_S1_ACCENT: '#2563eb',
_S1_SOFT: 'rgba(37, 99, 235, 0.22)',
_figStatHist(a0, h, eff, step, xName) {
    const W = 360; const left = 46; const right = 14; const top = 18; const base = 176;
    const k = eff.length;
    const vmax = Math.ceil(Math.max(...eff) / step) * step;
    const Y = (v) => base - ((base - top) * v) / vmax;
    const cw = (W - left - right) / k;
    let s = '';
    for (let v = 0; v <= vmax; v += step) s += this._figL(left, Y(v), W - right, Y(v), this._FIG_GRID) + this._figT(left - 6, Y(v) + 4, this._figNum(v), { size: 11, anchor: 'end' });
    eff.forEach((e, i) => { s += `<rect x="${left + i * cw}" y="${Y(e)}" width="${cw}" height="${base - Y(e)}" fill="${this._S1_SOFT}" stroke="${this._S1_ACCENT}" stroke-width="1.5"/>`; });
    for (let i = 0; i <= k; i++) s += this._figL(left + i * cw, base, left + i * cw, base + 4) + this._figT(left + i * cw, base + 17, this._figNum(a0 + i * h), { size: 11 });
    s += this._figL(left, base, W - right, base, this._FIG_INK, 1.5) + this._figL(left, top - 8, left, base, this._FIG_INK, 1.5);
    s += this._figT(left - 40, 11, 'Effectif', { size: 11, anchor: 'start' }) + this._figT(W - right, base + 33, xName, { size: 11, anchor: 'end' });
    const label = `Histogramme. ${eff.map((e, i) => `Classe [${a0 + i * h} ; ${a0 + (i + 1) * h}[ : effectif ${e}`).join(', ')}.`;
    return this._figWrap(W, base + 38, s, label, 360);
  },
_figStatPoly(a0, h, cum, xName) {
    const W = 360; const left = 46; const right = 14; const base = 214;
    const k = cum.length;
    const X = (i) => left + (i * (W - left - right)) / k;
    const Y = (p) => base - 2 * p;
    let s = '';
    for (let p = 0; p <= 100; p += 10) s += this._figL(left, Y(p), W - right, Y(p), this._FIG_GRID) + this._figT(left - 6, Y(p) + 4, `${p} %`, { size: 11, anchor: 'end' });
    for (let i = 0; i <= k; i++) s += this._figL(X(i), Y(0), X(i), Y(100), this._FIG_GRID) + this._figL(X(i), base, X(i), base + 4) + this._figT(X(i), base + 17, this._figNum(a0 + i * h), { size: 11 });
    s += this._figL(left, base, W - right, base, this._FIG_INK, 1.5) + this._figL(left, 8, left, base, this._FIG_INK, 1.5);
    const pts = [[X(0), Y(0)], ...cum.map((c, i) => [X(i + 1), Y(c)])];
    s += `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${this._S1_ACCENT}" stroke-width="2"/>`;
    pts.forEach((p) => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${this._S1_ACCENT}"/>`; });
    s += this._figT(W - right, base + 33, xName, { size: 11, anchor: 'end' });
    const label = `Polygone des fréquences cumulées croissantes. Points : (${a0} ; 0 %), ${cum.map((c, i) => `(${a0 + (i + 1) * h} ; ${c} %)`).join(', ')}.`;
    return this._figWrap(W, base + 38, s, label, 360);
  },
_figStatBoxes(series, lo, hi) {
    const W = 360; const left = 16; const right = 22; const rowH = 58; const ay = 14 + series.length * rowH;
    const X = (x) => left + ((x - lo) * (W - left - right)) / (hi - lo);
    let s = this._figL(left, ay, W - right + 6, ay, this._FIG_INK, 1.5) + this._figTip(W - right + 8, ay, 0);
    for (let x = lo; x <= hi; x += 2) s += this._figL(X(x), ay - 3, X(x), ay + 3) + this._figT(X(x), ay + 17, this._figNum(x), { size: 11 });
    series.forEach((se, r) => {
      const [min, q1, med, q3, max] = se.v;
      const top = 22 + r * rowH; const bot = top + 26; const mid = top + 13;
      s += this._figT(left, top - 6, se.name, { size: 11, anchor: 'start', weight: 'bold' });
      s += this._figL(X(min), mid, X(q1), mid, this._S1_ACCENT, 1.8) + this._figL(X(q3), mid, X(max), mid, this._S1_ACCENT, 1.8);
      s += this._figL(X(min), top + 5, X(min), bot - 5, this._S1_ACCENT, 1.8) + this._figL(X(max), top + 5, X(max), bot - 5, this._S1_ACCENT, 1.8);
      s += `<rect x="${X(q1)}" y="${top}" width="${X(q3) - X(q1)}" height="${bot - top}" fill="${this._S1_SOFT}" stroke="${this._S1_ACCENT}" stroke-width="1.8"/>`;
      s += this._figL(X(med), top, X(med), bot, this._S1_ACCENT, 2.6);
    });
    const label = `Diagrammes en boîte. ${series.map((se) => `${se.name} : minimum ${se.v[0]}, Q1 ${se.v[1]}, médiane ${se.v[2]}, Q3 ${se.v[3]}, maximum ${se.v[4]}`).join(' ; ')}.`;
    return this._figWrap(W, ay + 24, s, label, 360);
  },
_x2S1hist(tier) {
    const c = this.randChoice(this._S1CTX);
    const a0 = this.randChoice(c.a0);
    const h = this.randChoice(c.h);
    const k = this.randInt(4, 6);
    const step = this.randChoice([2, 5, 10]);
    const eff = Array.from({ length: k }, () => step * this.randInt(1, 8));
    const N = eff.reduce((s, x) => s + x, 0);
    const B = (i) => a0 + h * i;
    const cl = (i) => `$[${B(i)} ; ${B(i + 1)}[$`;
    const intro = `L'histogramme ci-dessous représente une série statistique regroupée en classes de même amplitude (${c.what}).\n${this._figStatHist(a0, h, eff, step, c.x)}`;
    const T = 'Lire un histogramme';
    const SK = 'Lire un histogramme à classes de même amplitude';
    const ask = this.randChoice(tier === 1 ? ['eff', 'total'] : ['deux', 'freq', 'moy']);
    const INT = { instruction: 'Saisir un nombre entier.' };
    if (ask === 'eff') {
      const i = this.randInt(0, k - 1);
      return this.makeExact('2S1', tier, T, SK, `${intro}Quel est l'effectif de la classe ${cl(i)} ?`, String(eff[i]),
        'Avec des classes de même amplitude, la hauteur du rectangle d\'une classe donne son effectif, lu sur l\'axe vertical.',
        `Repère le rectangle compris entre $${B(i)}$ et $${B(i + 1)}$ sur l'axe horizontal.`,
        `Le rectangle de la classe ${cl(i)} a pour hauteur $${eff[i]}$ : l'effectif de cette classe est $${eff[i]}$.`, INT);
    }
    if (ask === 'total') {
      return this.makeExact('2S1', tier, T, SK, `${intro}Quel est l'effectif total de la série ?`, String(N),
        'L\'effectif total est la somme des effectifs de toutes les classes, lus sur l\'axe vertical.',
        `Il y a $${k}$ classes ; la première a pour effectif $${eff[0]}$.`,
        `Effectif total : $${eff.join(' + ')} = ${N}$.`, INT);
    }
    if (ask === 'deux') {
      const i = this.randInt(0, k - 2);
      const s = eff[i] + eff[i + 1];
      return this.makeExact('2S1', tier, T, SK, `${intro}Combien de valeurs appartiennent à l'intervalle $[${B(i)} ; ${B(i + 2)}[$ ?`, String(s),
        'Cet intervalle regroupe deux classes consécutives : on additionne leurs effectifs.',
        `La classe ${cl(i)} a pour effectif $${eff[i]}$.`,
        `Les classes ${cl(i)} et ${cl(i + 1)} ont pour effectifs $${eff[i]}$ et $${eff[i + 1]}$, soit $${eff[i]} + ${eff[i + 1]} = ${s}$ valeurs.`, INT);
    }
    if (ask === 'freq') {
      const i = this.randInt(0, k - 1);
      const g = this.gcd(eff[i], N);
      return this.makeExact('2S1', tier, T, SK, `${intro}Quelle est la fréquence de la classe ${cl(i)} (fraction irréductible) ?`, this._xf(eff[i], N),
        'La fréquence d\'une classe est son effectif divisé par l\'effectif total.',
        `L'effectif total est $${N}$.`,
        `L'effectif de la classe est $${eff[i]}$ sur un total de $${N}$ : fréquence $\\dfrac{${eff[i]}}{${N}}${g === 1 ? '' : ` = \\dfrac{${eff[i] / g}}{${N / g}}`}$.`,
        { instruction: 'Saisir une fraction irréductible, par exemple 7/20.' });
    }
    const cen = eff.map((_, i) => B(i) + h / 2);
    const S = cen.reduce((s, x, i) => s + x * eff[i], 0);
    const m = S / N;
    const exact = this.isDecimal(m, 2);
    return this.makeExact('2S1', tier, T, SK,
      `${intro}En supposant la répartition uniforme dans chaque classe, calculer la moyenne de la série${exact ? '' : ' (arrondir au centième)'}.`,
      this._xd(m, 2),
      'Remplace chaque classe par son centre, puis calcule une moyenne pondérée par les effectifs lus sur l\'histogramme.',
      `Le centre de la première classe est $${this.dec(cen[0])}$ et son effectif $${eff[0]}$.`,
      `$\\bar{x} = \\dfrac{${cen.map((x, i) => `${eff[i]} \\times ${this.dec(x)}`).join(' + ')}}{${N}} = \\dfrac{${this.dec(S)}}{${N}} ${exact ? '=' : '\\approx'} ${this.dec(m, 2)}$.`,
      { instruction: exact ? 'Saisir la moyenne (entier ou décimal).' : 'Saisir la valeur arrondie au centième, par exemple 12,35.' });
  },
_x2S1poly(tier) {
    const c = this.randChoice(this._S1CTX);
    const a0 = this.randChoice(c.a0);
    const h = this.randChoice(c.h);
    const k = this.randInt(4, 5);
    const cum = [...this.pickDistinct([10, 20, 30, 40, 50, 60, 70, 80, 90], k - 1).sort((u, v) => u - v), 100];
    const B = (i) => a0 + h * i;
    const ask = this.randChoice(tier === 2 ? ['inf', 'sup', 'entre'] : tier === 3 ? ['effinf', 'classe', 'entre'] : ['med', 'effcl', 'effsup']);
    if ((ask === 'classe' || ask === 'med') && cum.includes(50)) return this._x2S1poly(tier);
    let med = 0; let mi = 0; let prev = 0;
    if (ask === 'med') {
      mi = cum.findIndex((x) => x >= 50);
      prev = mi ? cum[mi - 1] : 0;
      med = B(mi) + (h * (50 - prev)) / (cum[mi] - prev);
      if (mi === 0 || !this.isDecimal(med, 2)) return this._x2S1poly(tier);
    }
    const N = this.randChoice([50, 100, 200, 400, 500, 1000]);
    const withN = ['effinf', 'effcl', 'effsup'].includes(ask);
    const intro = `Le polygone des fréquences cumulées croissantes ci-dessous représente une série statistique${withN ? ` d'effectif total $${N}$` : ''}, regroupée en classes de même amplitude (${c.what}).\n${this._figStatPoly(a0, h, cum, c.x)}`;
    const T = 'Lire un polygone des fréquences cumulées';
    const SK = 'Lire et exploiter un polygone des fréquences cumulées croissantes';
    const PCT = { instruction: 'Saisir le pourcentage sans le signe %, par exemple 35.' };
    const INT = { instruction: 'Saisir un nombre entier.' };
    const i = this.randInt(1, k - 1);
    const b = B(i);
    const v = cum[i - 1];
    if (ask === 'inf') {
      return this.makeExact('2S1', tier, T, SK, `${intro}Quel pourcentage des valeurs est strictement inférieur à $${b}$ ?`, String(v),
        'L\'ordonnée du point d\'abscisse $x$ donne le pourcentage de valeurs strictement inférieures à $x$.',
        `Place-toi en $x = ${b}$ sur l'axe horizontal et rejoins le polygone.`,
        `Le point du polygone d'abscisse $${b}$ a pour ordonnée $${v}\\,\\%$ : $${v}\\,\\%$ des valeurs sont strictement inférieures à $${b}$.`, PCT);
    }
    if (ask === 'sup') {
      return this.makeExact('2S1', tier, T, SK, `${intro}Quel pourcentage des valeurs est supérieur ou égal à $${b}$ ?`, String(100 - v),
        'Le polygone donne le pourcentage de valeurs strictement inférieures à une borne ; le reste des valeurs est supérieur ou égal à cette borne.',
        `Lis d'abord l'ordonnée du point d'abscisse $${b}$.`,
        `Le point d'abscisse $${b}$ a pour ordonnée $${v}\\,\\%$, donc $100 - ${v} = ${100 - v}\\,\\%$ des valeurs sont supérieures ou égales à $${b}$.`, PCT);
    }
    if (ask === 'entre') {
      const j = this.randInt(i + 1, k);
      const w = cum[j - 1];
      return this.makeExact('2S1', tier, T, SK, `${intro}Quel pourcentage des valeurs appartient à l'intervalle $[${b} ; ${B(j)}[$ ?`, String(w - v),
        'Le pourcentage de valeurs dans un intervalle est la différence des ordonnées lues à ses deux bornes.',
        `Lis l'ordonnée du point d'abscisse $${b}$.`,
        `Ordonnées lues : $${v}\\,\\%$ en $${b}$ et $${w}\\,\\%$ en $${B(j)}$. Donc $${w} - ${v} = ${w - v}\\,\\%$ des valeurs appartiennent à l'intervalle.`, PCT);
    }
    if (ask === 'effinf') {
      const e = (N * v) / 100;
      return this.makeExact('2S1', tier, T, SK, `${intro}Combien de valeurs de la série sont strictement inférieures à $${b}$ ?`, String(e),
        'Le polygone donne une fréquence cumulée : l\'effectif s\'obtient en multipliant cette fréquence par l\'effectif total.',
        `Lis d'abord l'ordonnée du point d'abscisse $${b}$.`,
        `L'ordonnée du point d'abscisse $${b}$ est $${v}\\,\\%$, et $${v}\\,\\%$ de $${N}$ donne $${e}$ valeurs.`, INT);
    }
    if (ask === 'classe') {
      const idx = cum.findIndex((x) => x > 50);
      return this.makeExact('2S1', tier, T, SK, `${intro}La classe médiane est $[a ; b[$. Donner $a$.`, String(B(idx)),
        'La classe médiane est celle dans laquelle la fréquence cumulée atteint ou dépasse $50\\,\\%$.',
        'Cherche sur le polygone le premier point dont l\'ordonnée dépasse $50\\,\\%$.',
        `Le premier point d'ordonnée supérieure à $50\\,\\%$ est celui d'abscisse $${B(idx + 1)}$ (ordonnée $${cum[idx]}\\,\\%$) : la classe médiane est $[${B(idx)} ; ${B(idx + 1)}[$, et $a = ${B(idx)}$.`, INT);
    }
    if (ask === 'med') {
      const ptA = `(${B(mi)} ; ${prev}\\,\\%)`;
      const ptB = `(${B(mi + 1)} ; ${cum[mi]}\\,\\%)`;
      return this.makeExact('2S1', tier, T, SK, `${intro}En supposant la répartition uniforme dans la classe médiane, estimer la médiane de la série par proportionnalité.`, this._xd(med, 2),
        'La médiane estimée est l\'abscisse du point du polygone d\'ordonnée $50\\,\\%$ ; entre deux points, le polygone est un segment.',
        `Repère les deux points du polygone qui encadrent l'ordonnée $50\\,\\%$ : ici le segment joint $${ptA}$ à $${ptB}$.`,
        `Sur ce segment, l'ordonnée passe de $${prev}\\,\\%$ à $${cum[mi]}\\,\\%$ quand l'abscisse passe de $${B(mi)}$ à $${B(mi + 1)}$. Par proportionnalité : $Me \\approx ${B(mi)} + ${h} \\times \\dfrac{50 - ${prev}}{${cum[mi]} - ${prev}} = ${this.dec(med, 2)}$.`,
        { instruction: 'Saisir la médiane (entier ou décimal).' });
    }
    if (ask === 'effcl') {
      const p = this.randInt(0, k - 1);
      const low = p ? cum[p - 1] : 0;
      const e = (N * (cum[p] - low)) / 100;
      return this.makeExact('2S1', tier, T, SK, `${intro}Combien de valeurs appartiennent à la classe $[${B(p)} ; ${B(p + 1)}[$ ?`, String(e),
        'La fréquence d\'une classe est la différence des fréquences cumulées lues à ses deux bornes ; on la multiplie ensuite par l\'effectif total.',
        `Lis les ordonnées des points d'abscisses $${B(p)}$ et $${B(p + 1)}$.`,
        `Ordonnées lues : $${low}\\,\\%$ et $${cum[p]}\\,\\%$. La classe regroupe $${cum[p] - low}\\,\\%$ des valeurs ; $${cum[p] - low}\\,\\%$ de $${N}$ donne $${e}$ valeurs.`, INT);
    }
    const e = (N * (100 - v)) / 100;
    return this.makeExact('2S1', tier, T, SK, `${intro}Combien de valeurs de la série sont supérieures ou égales à $${b}$ ?`, String(e),
      'Le polygone donne le pourcentage de valeurs strictement inférieures à une borne : on en déduit le pourcentage complémentaire, puis un effectif.',
      `Lis d'abord l'ordonnée du point d'abscisse $${b}$.`,
      `L'ordonnée du point d'abscisse $${b}$ est $${v}\\,\\%$ : $100 - ${v} = ${100 - v}\\,\\%$ des valeurs sont supérieures ou égales à $${b}$ ; $${100 - v}\\,\\%$ de $${N}$ donne $${e}$ valeurs.`, INT);
  },
_x2S1cmp(tier) {
    const c = this.randChoice([
      { pop: 'deux classes A et B ont passé le même contrôle, noté sur 20', lab: ['Classe A', 'Classe B'], m: [8, 12], s: [1.5, 5], lo: 0, span: 20 },
      { pop: 'deux machines A et B remplissent des sachets de même masse annoncée, en grammes', lab: ['Machine A', 'Machine B'], m: [245, 255], s: [1.5, 6], lo: 240, span: 24 },
      { pop: 'on relève, en °C, les températures maximales de deux villes A et B sur un même mois', lab: ['Ville A', 'Ville B'], m: [14, 26], s: [1.5, 6], lo: 4, span: 24 },
      { pop: 'on relève, en mètres, les lancers de javelot de deux athlètes A et B', lab: ['Athlète A', 'Athlète B'], m: [40, 60], s: [1.5, 6], lo: 40, span: 24 }
    ]);
    const [A, Bn] = c.lab;
    const D = (name) => (/^Athl/.test(name) ? 'l\'' : 'la ') + name.charAt(0).toLowerCase() + name.slice(1);
    const T = 'Comparer deux séries';
    const SK = 'Comparer deux séries à l\'aide de leurs indicateurs ou de leurs diagrammes en boîte';
    const form = this.randChoice(tier === 3 ? ['ind', 'ei', 'box'] : ['ind', 'ei', 'box', 'raw']);
    const pick = (v1, v2, smaller, tie) => (v1 === v2 ? tie : (v1 < v2) === smaller ? A : Bn);
    const NOCON = 'On ne peut pas conclure sans connaître toutes les valeurs';
    if (form === 'ind') {
      const m1 = this.randInt(c.m[0] * 10, c.m[1] * 10) / 10;
      const m2 = this.randInt(c.m[0] * 10, c.m[1] * 10) / 10;
      const s1 = this.randInt(c.s[0] * 10, c.s[1] * 10) / 10;
      let s2 = s1;
      if (Math.random() >= 0.12) do { s2 = this.randInt(c.s[0] * 10, c.s[1] * 10) / 10; } while (Math.abs(s2 - s1) < 0.3);
      const TIE = 'Les deux séries sont aussi homogènes';
      const ans = pick(s1, s2, true, TIE);
      return this._xa('keep', '2S1', tier, T, SK,
        `On compare deux séries : ${c.pop}. On dispose des indicateurs suivants :${this._xtab(['', 'Moyenne', 'Écart type'], [[`**${A}**`, `$${this.dec(m1)}$`, `$${this.dec(s1)}$`], [`**${Bn}**`, `$${this.dec(m2)}$`, `$${this.dec(s2)}$`]])}Quelle série est la plus homogène, c'est-à-dire la moins dispersée autour de sa moyenne ?`,
        ans, [A, Bn, TIE, NOCON].filter((x) => x !== ans),
        'Pour le couple (moyenne ; écart type), c\'est l\'écart type qui mesure la dispersion autour de la moyenne.',
        `L'écart type de ${D(A)} vaut $${this.dec(s1)}$ ; compare-le à celui de l'autre série.`,
        `Écarts types : $${this.dec(s1)}$ pour ${D(A)} et $${this.dec(s2)}$ pour ${D(Bn)}. ${ans === TIE ? 'Ils sont égaux : les deux séries sont aussi dispersées autour de leur moyenne.' : `Le plus petit écart type est celui de ${D(ans)} : c'est la série la plus homogène.`} La valeur de la moyenne n'intervient pas dans cette comparaison.`);
    }
    if (form === 'ei') {
      const q1a = this.randInt(c.m[0], c.m[1]);
      const wa = this.randInt(2, 8);
      const mea = q1a + this.randInt(1, wa - 1);
      const q1b = this.randInt(c.m[0], c.m[1]);
      let wb = wa;
      if (Math.random() >= 0.12) do { wb = this.randInt(2, 8); } while (wb === wa);
      const meb = q1b + this.randInt(1, wb - 1);
      const TIE = 'Les deux séries ont le même écart interquartile';
      const ans = pick(wa, wb, true, TIE);
      return this._xa('keep', '2S1', tier, T, SK,
        `On compare deux séries : ${c.pop}. On dispose des indicateurs suivants :${this._xtab(['', '$Q_1$', 'Médiane', '$Q_3$'], [[`**${A}**`, `$${q1a}$`, `$${mea}$`, `$${q1a + wa}$`], [`**${Bn}**`, `$${q1b}$`, `$${meb}$`, `$${q1b + wb}$`]])}Quelle série a les valeurs centrales les plus resserrées, c'est-à-dire le plus petit écart interquartile ?`,
        ans, [A, Bn, TIE, NOCON].filter((x) => x !== ans),
        'L\'écart interquartile $Q_3 - Q_1$ mesure la largeur de l\'intervalle contenant la moitié centrale des valeurs.',
        `Pour ${D(A)} : $Q_3 - Q_1 = ${q1a + wa} - ${q1a}$.`,
        `Écarts interquartiles : $${q1a + wa} - ${q1a} = ${wa}$ pour ${D(A)} et $${q1b + wb} - ${q1b} = ${wb}$ pour ${D(Bn)}. ${ans === TIE ? 'Ils sont égaux.' : `Le plus petit est celui de ${D(ans)} : ses valeurs centrales sont les plus resserrées.`}`);
    }
    if (form === 'box') {
      const R = (u, v) => this.randInt(u, v);
      const mk = () => {
        for (;;) {
          const a = c.lo + 2 * R(1, 2); const q = a + 2 * R(1, 3); const m = q + 2 * R(1, 3); const r = m + 2 * R(1, 3); const z = r + 2 * R(1, 2);
          if (z <= c.lo + c.span) return [a, q, m, r, z];
        }
      };
      const kind = this.randChoice(tier === 3 ? ['med', 'ei', 'etendue'] : ['med', 'ei', 'etendue', 'moy']);
      const ind = (v) => (kind === 'med' ? v[2] : kind === 'ei' ? v[3] - v[1] : v[4] - v[0]);
      let va = mk();
      let vb = mk();
      while (kind !== 'moy' && ind(va) === ind(vb) && Math.random() >= 0.12) { va = mk(); vb = mk(); }
      const lowM = (v) => (v[0] + v[1] + v[2] + v[3]) / 4;
      const upM = (v) => (v[1] + v[2] + v[3] + v[4]) / 4;
      while (kind === 'moy' && (upM(va) - lowM(vb) < 1 || upM(vb) - lowM(va) < 1)) { va = mk(); vb = mk(); }
      const hi = Math.min(Math.max(va[4], vb[4]) + 2, c.lo + c.span);
      const fig = this._figStatBoxes([{ name: A, v: va }, { name: Bn, v: vb }], c.lo, hi);
      const TIE = 'La même valeur pour les deux séries';
      const UNK = 'On ne peut pas répondre avec ce diagramme';
      const Q = {
        med: 'Quelle série a la médiane la plus élevée ?',
        ei: 'Quelle série a le plus petit écart interquartile ?',
        etendue: 'Quelle série a la plus grande étendue ?',
        moy: 'Quelle série a la moyenne la plus élevée ?'
      }[kind];
      const ans = kind === 'moy' ? UNK : pick(ind(va), ind(vb), kind === 'ei', TIE);
      const hint1 = {
        med: 'La médiane se lit sur le trait intérieur de chaque boîte.',
        ei: 'L\'écart interquartile est la largeur de la boîte : $Q_3 - Q_1$.',
        etendue: 'L\'étendue est la distance entre les extrémités des moustaches : maximum moins minimum.',
        moy: 'Un diagramme en boîte ne représente que cinq valeurs : le minimum, $Q_1$, la médiane, $Q_3$ et le maximum.'
      }[kind];
      const hint2 = {
        med: `Sur le diagramme de ${D(A)}, la médiane vaut $${va[2]}$.`,
        ei: `Pour ${D(A)} : $Q_1 = ${va[1]}$ et $Q_3 = ${va[3]}$.`,
        etendue: `Pour ${D(A)} : le minimum est $${va[0]}$ et le maximum $${va[4]}$.`,
        moy: 'Demande-toi si ces cinq valeurs permettent de calculer la somme de toutes les valeurs de la série.'
      }[kind];
      const det = (v) => (kind === 'med' ? `$${v[2]}$` : kind === 'ei' ? `$${v[3]} - ${v[1]} = ${v[3] - v[1]}$` : `$${v[4]} - ${v[0]} = ${v[4] - v[0]}$`);
      const sol = kind === 'moy'
        ? 'Le diagramme en boîte donne le minimum, les quartiles, la médiane et le maximum, mais pas toutes les valeurs : on ne peut pas calculer les moyennes, donc on ne peut pas les comparer.'
        : `${kind === 'med' ? 'Médianes lues' : kind === 'ei' ? 'Écarts interquartiles lus' : 'Étendues lues'} : ${det(va)} pour ${D(A)} et ${det(vb)} pour ${D(Bn)}. ${ans === TIE ? 'Les deux valeurs sont égales.' : `La réponse est donc : ${D(ans)}.`}`;
      return this._xa('keep', '2S1', tier, T, SK,
        `On compare deux séries à l'aide de leurs diagrammes en boîte : ${c.pop}.\n${fig}${Q}`,
        ans, [A, Bn, TIE, UNK].filter((x) => x !== ans), hint1, hint2, sol);
    }
    const dev = () => {
      for (;;) {
        const d = Array.from({ length: 4 }, () => this.randInt(-5, 5));
        const last = -d.reduce((s, x) => s + x, 0);
        const sq = d.reduce((s, x) => s + x * x, 0) + last * last;
        if (Math.abs(last) <= 5 && sq >= 10) return { d: [...d, last], sq };
      }
    };
    const da = dev();
    let db;
    do { db = dev(); } while (db.sq === da.sq);
    const m = this.randInt(8, 14);
    const va = da.d.map((x) => m + x);
    const vb = db.d.map((x) => m + x);
    const sa = Math.sqrt(da.sq / 5);
    const sb = Math.sqrt(db.sq / 5);
    const TIE = 'Les deux séries ont le même écart type';
    const DIF = 'Les moyennes sont différentes : on ne peut pas comparer';
    const ans = da.sq < db.sq ? 'Série A' : 'Série B';
    return this._xa('keep', '2S1', tier, T, SK,
      `On considère les deux séries suivantes :\n\n- série A : ${va.join(' ; ')}\n- série B : ${vb.join(' ; ')}\n\nComparer les moyennes de ces deux séries, puis déterminer la série la plus homogène (celle de plus petit écart type).`,
      ans, ['Série A', 'Série B', TIE, DIF].filter((x) => x !== ans),
      'Calcule la moyenne de chaque série, puis les carrés des écarts à la moyenne.',
      `La moyenne de la série A vaut $${m}$ : calcule aussi celle de la série B.`,
      `Les deux séries ont pour moyenne $${m}$. Série A : $V = \\dfrac{${da.sq}}{5} = ${this.dec(da.sq / 5)}$, donc $\\sigma ${Number.isInteger(sa) ? '=' : '\\approx'} ${this.dec(sa, 2)}$. Série B : $V = \\dfrac{${db.sq}}{5} = ${this.dec(db.sq / 5)}$, donc $\\sigma ${Number.isInteger(sb) ? '=' : '\\approx'} ${this.dec(sb, 2)}$. La plus petite dispersion est celle de la série ${ans.slice(-1)} : c'est la plus homogène.`);
  },
_x2S1typ() {
    const NOM = ['la couleur des yeux', 'le mode de transport utilisé pour venir au lycée', 'le groupe sanguin', 'le sport pratiqué', 'la langue vivante choisie', 'la commune de résidence'];
    const ORD = ['la mention obtenue à un examen', 'le niveau de satisfaction (pas satisfait, satisfait, très satisfait)', 'la taille de vêtement (S, M, L, XL)', 'l\'étiquette énergétique d\'un logement (de A à G)', 'la difficulté d\'une piste de ski (verte, bleue, rouge, noire)', 'la ceinture obtenue au judo'];
    const QUA = ['le nombre de frères et sœurs', 'la taille en centimètres', 'la masse d\'un colis en kilogrammes', 'le temps de trajet en minutes', 'le nombre de livres lus dans l\'année', 'la température en degrés Celsius'];
    const DATA = { nom: { list: NOM, lab: 'qualitative nominale' }, ord: { list: ORD, lab: 'qualitative ordinale' }, qua: { list: QUA, lab: 'quantitative' } };
    const [ka, kb] = this.shuffleArray(['nom', 'ord', 'qua']).slice(0, 2);
    const A = this.randChoice(DATA[ka].list);
    const B = this.randChoice(DATA[kb].list);
    const kc = ['nom', 'ord', 'qua'].find((x) => x !== ka && x !== kb);
    const opt = (x, y) => `« ${A} » est ${DATA[x].lab} et « ${B} » est ${DATA[y].lab}`;
    const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    const why = {
      nom: 'ses modalités sont des catégories sans ordre naturel',
      ord: 'ses modalités sont des catégories qui peuvent être rangées naturellement',
      qua: 'ses valeurs sont des nombres, sur lesquels les calculs ont un sens'
    };
    return this._xa('keep', '2S1', 1, 'Nature d\'une variable statistique',
      'Distinguer variables quantitatives, qualitatives nominales et qualitatives ordinales',
      `On étudie deux variables statistiques : « ${A} » et « ${B} ». Quelle affirmation est exacte ?`,
      opt(ka, kb), [opt(kb, ka), opt(ka, kc), opt(kc, kb)],
      'Une variable est quantitative si ses valeurs sont des nombres ; sinon elle est qualitative. Une variable qualitative est ordinale si ses modalités se rangent naturellement, nominale sinon.',
      `« ${A} » : ${ka === 'qua' ? 'ses valeurs sont des nombres et on peut en calculer une moyenne, donc elle est quantitative' : `ses modalités ne sont pas des nombres, donc elle est qualitative ; ${ka === 'ord' ? 'elles se rangent dans un ordre naturel, donc elle est ordinale' : 'elles ne se rangent pas dans un ordre naturel, donc elle est nominale'}`}. Fais de même pour « ${B} ».`,
      `« ${cap(A)} » est une variable ${DATA[ka].lab} : ${why[ka]}. « ${cap(B)} » est une variable ${DATA[kb].lab} : ${why[kb]}.`);
  },
_x2S1csv(tier) {
    const c = this.randChoice([
      { f: 'eleves.csv', c1: 'genre', c2: 'regime', m1: ['F', 'G'], m2: ['interne', 'externe'] },
      { f: 'sport.csv', c1: 'niveau', c2: 'sport', m1: ['seconde', 'premiere'], m2: ['oui', 'non'] },
      { f: 'enquete.csv', c1: 'transport', c2: 'avis', m1: ['bus', 'velo'], m2: ['bon', 'moyen'] }
    ]);
    const n = this.randInt(6, 9);
    const lines = Array.from({ length: n }, () => [this.randChoice(c.m1), this.randChoice(c.m2)]);
    const a = this.randChoice(c.m1);
    const b = this.randChoice(c.m2);
    const nA = lines.filter((l) => l[0] === a).length;
    const nAB = lines.filter((l) => l[0] === a && l[1] === b).length;
    const file = `\n\`\`\`\n${lines.map((l) => l.join(';')).join('\n')}\n\`\`\`\n`;
    const code = (init, inner, fin) => `\n\`\`\`python\n${[...init, `fichier = open("${c.f}", "r")`, 'for ligne in fichier:', `    ${c.c1}, ${c.c2} = ligne.strip().split(";")`, ...inner, 'fichier.close()', ...fin].join('\n')}\n\`\`\`\n`;
    const T = 'Tableau croisé depuis un fichier';
    const SK = 'Lire un programme qui construit un tableau croisé à partir d\'un fichier de données';
    const intro = `Le fichier \`${c.f}\` contient une ligne par individu, avec deux variables séparées par un point-virgule :${file}On exécute le programme suivant :`;
    const first = lines[0];
    if (tier === 3) {
      const kind = this.randInt(0, 2);
      const cond = kind === 0
        ? `${c.c1} == "${a}" and ${c.c2} == "${b}"`
        : kind === 1
          ? `${c.c1} == "${a}" or ${c.c2} == "${b}"`
          : `${c.c1} == "${a}" and not (${c.c2} == "${b}")`;
      const test = (l) => (kind === 0 ? l[0] === a && l[1] === b : kind === 1 ? l[0] === a || l[1] === b : l[0] === a && l[1] !== b);
      const count = lines.filter(test).length;
      const prog = code(['n = 0'], [`    if ${cond}:`, '        n = n + 1'], ['print(n)']);
      const lab = [`la ligne contient à la fois \`${a}\` et \`${b}\``, `la ligne contient \`${a}\` ou \`${b}\` (ou les deux)`, `la ligne contient \`${a}\` sans contenir \`${b}\``][kind];
      const nums = lines.map((l, idx) => (test(l) ? idx + 1 : 0)).filter((x) => x);
      return this.makeExact('2S1', tier, T, SK,
        `${intro}${prog}Quel nombre ce programme affiche-t-il ?`,
        String(count),
        'Le programme lit le fichier ligne par ligne et compte les lignes pour lesquelles la condition du `if` est vraie : examine les lignes une à une.',
        `Pour la première ligne (\`${first.join(';')}\`), la condition est ${test(first) ? 'vraie : le compteur passe à $1$' : 'fausse : le compteur reste à $0$'}.`,
        `La condition est vraie quand ${lab}. ${count ? `Dans le fichier, cela concerne ${count === 1 ? 'la ligne' : 'les lignes'} $${nums.join(' ; ')}$ (numérotée${count === 1 ? '' : 's'} à partir de $1$).` : 'Aucune ligne du fichier ne vérifie la condition.'} Le programme affiche donc $${count}$.`,
        { instruction: 'Saisir un nombre entier.' });
    }
    if (nA === 0 || nAB === 0 || nAB === nA) return this._x2S1csv(tier);
    const prog = code(['nA = 0', 'nAB = 0'], [`    if ${c.c1} == "${a}":`, '        nA = nA + 1', `        if ${c.c2} == "${b}":`, '            nAB = nAB + 1'], ['print(nAB / nA)']);
    return this.makeExact('2S1', tier, T, SK,
      `${intro}${prog}Ce programme calcule une fréquence conditionnelle. Donner sa valeur sous forme de fraction irréductible.`,
      this._xf(nAB, nA),
      '`nA` compte les lignes de la sous-population de référence et `nAB` celles qui vérifient en plus la seconde condition.',
      `Repère d'abord dans le fichier les lignes dont la première valeur est \`${a}\` : c'est la valeur finale de \`nA\`.`,
      `Parmi les $${nA}$ lignes dont la première valeur est \`${a}\`, $${nAB}$ ${nAB > 1 ? 'ont' : 'a'} pour seconde valeur \`${b}\`. Le programme calcule la fréquence conditionnelle $\\dfrac{${nAB}}{${nA}}${this.gcd(nAB, nA) === 1 ? '' : ` = \\dfrac{${nAB / this.gcd(nAB, nA)}}{${nA / this.gcd(nAB, nA)}}`}$.`,
      { instruction: 'Saisir une fraction irréductible, par exemple 7/20.' });
  },
_x2S1fc(tier) {
    const ctx = this.randChoice([
      ['élèves', 'pratiquent un sport', 'ne pratiquent pas de sport', 'Seconde', 'Première'],
      ['salariés', 'télétravaillent', 'ne télétravaillent pas', 'Cadres', 'Non-cadres'],
      ['spectateurs', 'sont venus en train', 'sont venus autrement', 'Moins de 30 ans', '30 ans et plus']]);
    const a = this.randInt(5, 60); const b = this.randInt(5, 60);
    const c = this.randInt(5, 60); const d = this.randInt(5, 60);
    const N = a + b + c + d;
    const rows = [[`**${ctx[3]}**`, `$${a}$`, `$${b}$`, `$${a + b}$`], [`**${ctx[4]}**`, `$${c}$`, `$${d}$`, `$${c + d}$`], ['**Total**', `$${a + c}$`, `$${b + d}$`, `$${N}$`]];
    const ask = this.randInt(0, 2);
    let q; let num; let den;
    if (ask === 0) { q = `la fréquence marginale des ${ctx[0]} qui ${ctx[1]}`; num = a + c; den = N; }
    else if (ask === 1) { q = `la fréquence des ${ctx[0]} qui ${ctx[1]} parmi les « ${ctx[3]} »`; num = a; den = a + b; }
    else { q = `la fréquence des « ${ctx[4]} » parmi les ${ctx[0]} qui ${ctx[1]}`; num = c; den = a + c; }
    return this.makeExact('2S1', tier, ask === 0 ? 'Fréquence marginale' : 'Fréquence conditionnelle',
      'Calculer des fréquences marginales et conditionnelles dans un tableau croisé',
      `Le tableau croisé suivant répartit des ${ctx[0]} selon deux caractères :${this._xtab(['', ctx[1], ctx[2], 'Total'], rows)}Calculer ${q} (fraction irréductible).`,
      this._xf(num, den),
      ask === 0 ? 'Une fréquence marginale se calcule sur l\'effectif total, à partir d\'une marge (total de ligne ou de colonne).' : 'Une fréquence conditionnelle se calcule à l\'intérieur d\'une sous-population : son effectif est le dénominateur.',
      ask === 0 ? 'Utilise le total de la colonne concernée.' : `Repère d'abord l'effectif de la sous-population de référence.`,
      `${ask === 0 ? `Total de la colonne : $${num}$ sur $${den}$` : `Sous-population de référence : $${den}$ individus, dont $${num}$ conviennent`}. Fréquence : $\\dfrac{${num}}{${den}}${this.frac(num, den) === `\\frac{${num}}{${den}}` ? '' : ` = ${this.frac(num, den)}`}$ $\\approx ${this.dec(num / den, 3)}$.`,
      { instruction: 'Saisir une fraction irréductible, par exemple 7/20.' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2S1': { 1: ['_x2S1typ', '_x2S1hist'], 2: ['_x2S1cls', '_x2S1add', '_x2S1hist', '_x2S1poly'], 3: ['_x2S1var', '_x2S1cm', '_x2S1fc', '_x2S1poly', '_x2S1cmp', '_x2S1csv'], 4: ['_x2S1need', '_x2S1var', '_x2S1fc', '_x2S1poly', '_x2S1cmp', '_x2S1csv'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const rd = (x, d = 6) => U.round(x, d);
const inp = (x, d = 6) => String(rd(x, d));
const D = (x, d = 4) => U.dec(x, d);
function Q(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
    const q = U.makeMcq(chapterId, tier, title, skill, statement, answer, distractors, h1, h2, sol);
    if (exact === null) q.keepMcq = true;
    else if (exact !== undefined) {
      q.exactAnswer = exact;
      if (instruction) q.exactInstruction = instruction;
    }
    return U.applyExactPolicy(q, tier);
  }
const DEDICATED = {
'sante-10'(t, id) {
      const n = t <= 2 ? 5 : 7;
      const base = pick([60, 70, 80, 90, 120]);
      const xs = Array.from({ length: n }, () => base + R(-15, 15));
      const sorted = xs.slice().sort((a, b) => a - b);
      const med = sorted[(n - 1) / 2];
      const mean = xs.reduce((s, x) => s + x, 0) / n;
      const list = xs.join(' ; ');
      const fam10 = t === 1 ? pick(['med', 'moy', 'grp']) : t === 2 ? pick(['moy', 'grp', 'aff']) : (Math.random() < 0.4 ? 'med' : 'moy');
      if (fam10 === 'grp') return groupMean(t, id);
      if (fam10 === 'aff') return tempAffine(t, id);
      if (fam10 === 'med') {
        return Q(id, t, 'Médiane', 'Déterminer la médiane d\'une série',
          `Voici les fréquences cardiaques au repos (en battements par minute) de ${n} patients : $${list}$. Quelle est la médiane de cette série ?`,
          `$${med}$`, [`$${xs[(n - 1) / 2]}$`, `$${D(mean, 2)}$`, `$${sorted[n - 1] - sorted[0]}$`],
          'Ranger d\'abord les valeurs dans l\'ordre croissant.',
          `La série compte ${n} valeurs : la médiane est la ${(n + 1) / 2}e valeur de la série ordonnée.`,
          `Série ordonnée : $${sorted.join(' ; ')}$. La médiane est $${med}$.`, String(med));
      }
      return Q(id, t, 'Moyenne', 'Calculer une moyenne',
        `Voici les fréquences cardiaques au repos (en battements par minute) de ${n} patients : $${list}$. Calculer la moyenne de cette série, arrondie au dixième.`,
        `$${D(mean, 1)}$`, [`$${D(med, 1)}$` === `$${D(mean, 1)}$` ? `$${D(mean + 1, 1)}$` : `$${D(med, 1)}$`, `$${D(mean * n / (n - 1), 1)}$`, `$${D((sorted[0] + sorted[n - 1]) / 2 + 0.3, 1)}$`],
        'Moyenne $= \\dfrac{\\text{somme des valeurs}}{\\text{effectif}}$.',
        `La somme des valeurs vaut $${xs.reduce((s, x) => s + x, 0)}$.`,
        `$\\bar x = \\dfrac{${xs.reduce((s, x) => s + x, 0)}}{${n}} \\approx ${D(mean, 1)}$.`, inp(mean, 1));
    }
};
function tempAffine(t, id) {
    const mC = rd(36 + R(5, 25) / 10, 1), s = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]);
    const askSd = Math.random() < 0.5;
    const mF = rd(1.8 * mC + 32, 2), sF = rd(1.8 * s, 2);
    const intro = `La température corporelle de patients d'un service a pour moyenne $${D(mC)}$ °C et pour écart type $${D(s)}$ °C. On convertit chaque température en degrés Fahrenheit par $F = 1{,}8\\,C + 32$.`;
    if (askSd) {
      return Q(id, t, 'Changement d\'unité : écart type', 'Connaître l\'effet d\'une transformation affine sur l\'écart type',
        `${intro} Quel est l'écart type des températures en °F ?`,
        `$${D(sF)}$`, distinct(sF, [rd(sF + 32, 2), s, rd(3.24 * s, 3)]).map((v) => `$${D(v)}$`),
        'Si $Y = aX + b$, alors $\\bar y = a\\,\\bar x + b$ et $s_Y = |a|\\,s_X$.',
        'Le décalage $+32$ déplace toutes les valeurs de la même quantité : il ne change pas la dispersion. Seul le coefficient $1{,}8$ agit.',
        `$s_F = 1{,}8 \\times ${D(s)} = ${D(sF)}$ °F : le $+32$ n'intervient pas dans l'écart type.`, inp(sF), 'Saisir le nombre seul, en °F.');
    }
    return Q(id, t, 'Changement d\'unité : moyenne', 'Connaître l\'effet d\'une transformation affine sur la moyenne',
      `${intro} Quelle est la température moyenne en °F ?`,
      `$${D(mF)}$`, distinct(mF, [rd(1.8 * mC, 2), rd(mC + 32, 2), rd(1.8 * (mC + 32), 2)]).map((v) => `$${D(v)}$`),
      'Si $Y = aX + b$, alors $\\bar y = a\\,\\bar x + b$ : on applique la même transformation à la moyenne.',
      `Calculer d'abord $1{,}8 \\times ${D(mC)} = ${D(rd(1.8 * mC, 2))}$.`,
      `$\\bar F = 1{,}8 \\times ${D(mC)} + 32 = ${D(rd(1.8 * mC, 2))} + 32 = ${D(mF)}$ °F.`, inp(mF), 'Saisir le nombre seul, en °F.');
  }
function groupMean(t, id) {
    let n1, n2, m1, m2, S, N, essai = 0;
    const [lab, unit, base] = pick([['la masse', 'kg', 70], ['la fréquence cardiaque', 'battements par minute', 72], ['la glycémie à jeun', 'mg/dL', 95]]);
    do {
      n1 = pick([10, 12, 15, 20, 25, 30, 40]); n2 = pick([10, 12, 15, 20, 25, 30, 40]);
      m1 = base + R(-12, 12); m2 = base + R(-12, 12);
      S = n1 * m1 + n2 * m2; N = n1 + n2; essai++;
    } while ((n1 === n2 || Math.abs(m1 - m2) < 4 || !Number.isInteger(rd(10 * S / N, 6))) && essai < 300);
    const ans = rd(S / N, 1);
    return Q(id, t, 'Moyenne de deux groupes', 'Calculer une moyenne pondérée par les effectifs',
      `Dans un premier service, ${lab} moyenne des $${n1}$ patients est de $${m1}$ ${unit} ; dans un second service, ${lab} moyenne des $${n2}$ patients est de $${m2}$ ${unit}. Quelle est ${lab} moyenne de l'ensemble des $${N}$ patients ?`,
      `$${D(ans)}$`, distinct(ans, [rd((m1 + m2) / 2, 1), rd((n2 * m1 + n1 * m2) / N, 1), rd(S / 2, 1)]).map((v) => `$${D(v)}$`),
      'La moyenne de l\'ensemble est la somme de toutes les valeurs divisée par l\'effectif total : on pondère chaque moyenne par l\'effectif de son groupe.',
      `Somme des valeurs : $${n1} \\times ${m1} + ${n2} \\times ${m2} = ${NB(S)}$.`,
      `$\\bar x = \\dfrac{${n1} \\times ${m1} + ${n2} \\times ${m2}}{${N}} = \\dfrac{${NB(S)}}{${N}} = ${D(ans)}$ ${unit}. Attention : la moyenne des deux moyennes, $${D(rd((m1 + m2) / 2, 1))}$, ne tient pas compte des effectifs.`, inp(ans, 1), `Saisir le nombre seul, en ${unit}.`);
  }
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
const THEMES = {};
const LYC_EXCLUDE = {
'sante-10': /\.csv|athlètes|piste de ski|guichet|spectateurs|salariés|livreurs|livres|notes|la note|Quelle note|noté sur|élèves|machines|villes|colis|judo|sport|lycée|étiquette|pointure/
};
const LYC_ONLY = {};
function lyceeDraw(chapterId, t, lycee) {
    const L = window.MathsLyceeGenerators, theme = L && THEMES[chapterId];
    const saved = {};
    if (theme) Object.keys(theme).forEach((k) => { saved[k] = L[k]; L[k] = theme[k]; });
    try {
      for (let essai = 0; essai < 30; essai++) {
        const src = pick(lycee);
        const srcTier = t >= 3 && Math.random() < 0.5 ? Math.min(4, t + 1) : t;
        let q = null;
        try {
          q = window.MathsAdvancedGenerators.generate(src, srcTier);
        } catch (e) {
          q = null;
        }
        if (!q || !q.statement) continue;
        const txt = `${q.title || ''} ${q.statement}`;
        const ex = LYC_EXCLUDE[chapterId], only = (LYC_ONLY[chapterId] || {})[src];
        if ((ex && ex.test(txt)) || (only && !only.test(txt))) continue;
        return q;
      }
      return null;
    } finally {
      if (theme) Object.keys(saved).forEach((k) => { L[k] = saved[k]; });
    }
  }
const SOURCES = {
'sante-10': ['2S1']
};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.4, 4: 0.55 };
const api = {
    SANTE_SOURCES: Object.assign({}, window.MathsGenerators.SANTE_SOURCES, SOURCES),
    SANTE_DEDICATED: Object.assign({}, window.MathsGenerators.SANTE_DEDICATED, DEDICATED),
    _santeGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
      const lycee = (SOURCES[chapterId] || []).filter(() => window.MathsAdvancedGenerators);
      const ded = DEDICATED[chapterId];
      let useDed = ded && (!lycee.length || Math.random() < 0.67);
      let q = null;
      try {
        if (useDed) q = ded(t, chapterId);
        else if (lycee.length) {
          q = lyceeDraw(chapterId, t, lycee);
          if (!q && ded) { useDed = true; q = ded(t, chapterId); }
        }
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${useDed ? 'ded' : 'lyc'}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._santeGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const arr = (x, d = 0) => G.roundNum(Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-7) / 10 ** d, 8);
const nb = (v) => { const x = G.roundNum(v, 8), [e, f] = String(Math.abs(x)).split('.'); return (x < 0 ? '-' : '') + e.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (f ? `{,}${f}` : ''); };
const txt = (x) => String(G.roundNum(x, 8)).replace('.', ',');
const eg = (x, d = 2) => (Math.abs(arr(x, d) - x) < 1e-9 ? '= ' : r`\approx `) + nb(arr(x, d));
const ARR = ['à l\'unité', 'au dixième', 'au centième', 'au millième'];
const arrondi = (d) => `\n\n*Arrondir ${ARR[d]}.*`;
const s = (n) => (n >= 2 ? 's' : '');
const ex = (title, skill, statement, answer, hint1, hint2, solution, plus) => Object.assign({ type: 'exact', title, skill, statement, answer: typeof answer === 'number' ? txt(answer) : answer, placeholder: 'Un nombre', hint1, hint2, solution }, plus);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const P = (t, v, p) => ({ t, v, p });
const Ct = (dire, juste, faux, p) => { const f = faux.filter((x) => x !== juste), v = !f.length || Math.random() < 0.5; return { t: dire(v ? juste : pick(f)), v, p }; };
const C = (dire, juste, faux, p) => Ct(dire, nb(juste), faux.filter(Number.isFinite).map(nb), p);
const juger = (titre, competence, sujet, faire, indice, indice2, n = 5) => {
    let l, i = 0;
    do l = melange(faire()).slice(0, n); while (++i < 60 && (!l.some((x) => x.v) || l.every((x) => x.v)));
    return G._multiQuestion({ titre, competence, sujet, propositions: l, indice, indice2 });
  };
const travail = (o) => {
    const calc = (err) => o.etapes.reduce((v, e, i) => v.concat(i === err ? e.faux(v) : e.juste(v)), []), fin = (err) => calc(err).pop();
    const ks = o.etapes.map((e, i) => (e.faux ? i : -1)).filter((i) => i >= 0), utiles = ks.filter((i) => txt(fin(i)) !== txt(fin(-1)));
    if (!utiles.length) o.corriger = false;
    const k = pick(o.corriger ? utiles : ks);
    const dits = calc(k), bons = calc(-1), der = bons[bons.length - 1];
    return Object.assign({
      type: 'exact', title: `${o.corriger ? 'Corriger' : 'Trouver'} l'erreur : ${o.sujet}`, skill: 'Repérer et corriger une erreur',
      statement: `${o.intro}\n\n${o.etapes.map((e, i) => `**Ligne ${i + 1}** : ${e.dire(dits, i === k)}`).join('\n\n')}\n\n${o.corriger ? `Une des lignes est fausse. ${o.corriger}` : 'Une des lignes est fausse, et les suivantes utilisent son résultat. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*'}`,
      hint1: o.indice, hint2: o.indice2,
      solution: `La première ligne fausse est la **ligne ${k + 1}**. ${o.etapes[k].pourquoi}\n\n**Calcul corrigé.**\n\n${o.etapes.map((e, i) => `• ${e.dire(bons, false)}`).join('\n\n')}${o.controle ? `\n\n**Contrôle.** ${o.controle}` : ''}`
    }, o.corriger ? { answer: txt(der), placeholder: 'Le résultat juste' } : { answer: String(k + 1), acceptedAnswers: [`ligne ${k + 1}`], placeholder: 'Numéro de la ligne' });
  };
const R1 = (v) => Math.round(v * 10) / 10;
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, t, o = {}) => `<text x="${R1(x)}" y="${R1(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 13}" fill="${o.c || INK}">${t}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dec = (v) => String(G.roundNum(v, 6)).replace('.', ',');
const repere = (xm, px, ym, py, nomX, nomY) => {
    const w = 440, h = 270, X = (x) => 50 + x / xm * 370, Y = (y) => 225 - y / ym * 195;
    let b = '';
    for (let i = 0; i <= Math.round(xm / px); i++) b += L(X(i * px), Y(0), X(i * px), Y(ym), { c: SOFT, w: 0.5 }) + T(X(i * px), Y(0) + 17, dec(i * px), { c: SOFT });
    for (let i = 0; i <= Math.round(ym / py); i++) b += L(X(0), Y(i * py), X(xm), Y(i * py), { c: SOFT, w: 0.5 }) + T(X(0) - 6, Y(i * py) + 4.5, dec(i * py), { a: 'end', c: SOFT });
    b += L(X(0), Y(0), X(xm), Y(0)) + L(X(0), Y(0), X(0), Y(ym)) + T(X(xm), Y(0) + 36, nomX, { a: 'end' }) + T(X(0) - 40, 16, nomY, { a: 'start' });
    return { X, Y, b, w, h };
  };
const barres = () => {
    let v, i, j, t; do { v = [0, 1, 2, 3].map(() => 100 * rnd(2, 10)); i = rnd(0, 2); j = rnd(i + 1, 3); t = (v[j] - v[i]) / v[i] * 100; } while (!t || t % 5 || new Set(v).size < 3);
    const Y = (y) => 215 - y / 1000 * 190; let b = '';
    for (let y = 0; y <= 1000; y += 100) b += L(52, Y(y), 400, Y(y), { c: SOFT, w: 0.5 }) + T(46, Y(y) + 4.5, y === 1000 ? '1 000' : y, { a: 'end', s: 12, c: SOFT });
    v.forEach((y, k) => { b += `<rect x="${78 + 84 * k}" y="${R1(Y(y))}" width="44" height="${R1(Y(0) - Y(y))}" fill="${BLEU}" fill-opacity="0.75"/>` + T(100 + 84 * k, 233, 2021 + k); });
    b += L(52, Y(0), 400, Y(0));
    return ex('Taux d\'évolution lu sur un diagramme', 'Lire un diagramme et calculer un taux d\'évolution', `Le diagramme donne le nombre de consultations d'un centre de santé.${svg(410, 242, `Diagramme en barres du nombre de consultations. ${v.map((y, k) => `${2021 + k} : ${y}`).join(' ; ')}.`, b)}**Quel est le taux d'évolution entre ${2021 + i} et ${2021 + j}, en pourcentage ?**\n\n*Écrire un nombre négatif pour une baisse.*`, t,
      `Lis la hauteur des barres de ${2021 + i} et de ${2021 + j} seulement.`, 'Divise la différence par la valeur de **départ**.',
      `En ${2021 + i} : $${nb(v[i])}$ consultations. En ${2021 + j} : $${nb(v[j])}$.\n\n$\\dfrac{${nb(v[j])} - ${nb(v[i])}}{${nb(v[i])}} = \\dfrac{${nb(v[j] - v[i])}}{${nb(v[i])}} = ${nb(t / 100)}$, soit $${nb(t)}$ %.`);
  };
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const effectifs = (tier) => {
    let N, p, q, n; do { N = pick([500, 1000, 2000, 5000, 10000]); p = pick([1, 2, 4, 5, 8, 10, 20]); q = pick([60, 75, 80, 85, 90, 95]); n = N * p / 100 * q / 100; } while (n % 1);
    if (tier === 1) return ex('Effectif attendu', 'Traduire une probabilité en effectif', `Dans une population de $${nb(N)}$ personnes, $${p}$ % ont une maladie. Le test de dépistage est positif chez $${q}$ % des malades.\n\n**Combien de malades auront un test positif, en moyenne ?**`, n,
      'Commence par le nombre de malades.', `$${q}$ % s'applique aux malades, et non à la population entière.`, `Malades : $${nb(p / 100)} \\times ${nb(N)} = ${nb(N * p / 100)}$.\n\nParmi eux, tests positifs : $${nb(q / 100)} \\times ${nb(N * p / 100)} = ${nb(n)}$.\n\nLes $${nb(N * p / 100 - n)}$ autres malades ont un test négatif : ce sont les faux négatifs.`, { placeholder: 'Un entier' });
    const f = pick([4, 5, 10]), fp = (N - N * p / 100) * f / 100;
    return ex('Nombre de tests positifs attendu', 'Additionner vrais et faux positifs', `On dépiste $${nb(N)}$ personnes, dont $${p}$ % sont malades. Le test est positif chez $${q}$ % des malades et chez $${f}$ % des non-malades.\n\n**Combien de tests positifs attend-on en tout ?**\n\n*Donner la valeur exacte, sans arrondir.*`, n + fp,
      'Sépare la population en deux groupes : malades et non-malades.', 'Tests positifs $=$ vrais positifs $+$ faux positifs.',
      `Malades : $${nb(N * p / 100)}$, dont $${nb(n)}$ tests positifs. Non-malades : $${nb(N - N * p / 100)}$, dont $${nb(f / 100)} \\times ${nb(N - N * p / 100)} = ${nb(fp)}$ tests positifs.\n\nTotal : $${nb(n)} + ${nb(fp)} = ${nb(n + fp)}$.${fp > n ? '\n\nIci, il y a plus de faux positifs que de vrais positifs : la maladie est peu fréquente.' : ''}`);
  };
const VARS = [['glycémie à jeun', 'mg/dL', 70, 5], ['tension systolique', 'mmHg', 100, 5], ['fréquence cardiaque', 'battements par minute', 50, 5], ['durée d\'attente', 'min', 10, 5], ['durée de séjour', 'jours', 2, 1]];
const cinq = (dep, pas) => { let x = dep + pas * rnd(0, 2); return [0, 1, 2, 3, 4].map((i) => (x += i ? pas * rnd(1, 3) : 0)); };
const boites = (series, pas, unit) => {
    const m0 = Math.min(...series.map((x) => x[1][0])) - pas, m1 = Math.max(...series.map((x) => x[1][4])) + pas, X = (v) => 40 + (v - m0) / (m1 - m0) * 380, h = 60 * series.length + 45; let b = '';
    for (let v = m0; v <= m1 + 1e-9; v += pas) b += L(X(v), 12, X(v), h - 38, { c: SOFT, w: 0.5 }) + (Math.round((v - m0) / pas) % 2 && m1 - m0 > 9 * pas ? '' : T(X(v), h - 20, dec(v), { s: 12, c: SOFT }));
    series.forEach(([n, q], i) => { const y = 45 + 60 * i; b += T(38, y + 5, n, { a: 'end', s: 14 }) + L(X(q[0]), y, X(q[1]), y) + L(X(q[3]), y, X(q[4]), y) + L(X(q[0]), y - 9, X(q[0]), y + 9) + L(X(q[4]), y - 9, X(q[4]), y + 9) + `<rect x="${R1(X(q[1]))}" y="${y - 17}" width="${R1(X(q[3]) - X(q[1]))}" height="34" fill="${i ? ROUGE : BLEU}" fill-opacity="0.2" stroke="${INK}" stroke-width="1.5"/>` + L(X(q[2]), y - 17, X(q[2]), y + 17, { w: 3 }); });
    return svg(440, h, `Diagramme${series.length > 1 ? 's' : ''} en boîte (${unit}). ${series.map(([n, q]) => `${n ? `Série ${n} : ` : ''}minimum ${dec(q[0])}, premier quartile ${dec(q[1])}, médiane ${dec(q[2])}, troisième quartile ${dec(q[3])}, maximum ${dec(q[4])}`).join('. ')}.`, b + T(430, h - 3, unit, { a: 'end', s: 12 }));
  };
const partBoite = (tier) => {
    const [v, u, dep, pas] = pick(VARS), q = cinq(dep, pas), i = rnd(0, 2), j = rnd(i + 1, 4), p = 25 * (j - i);
    if (p === 100) return partBoite(tier);
    const f = boites([['', q]], pas, u), ph = i === 0 ? `inférieure ou égale à $${q[j]}$` : j === 4 ? `supérieure ou égale à $${q[i]}$` : `comprise entre $${q[i]}$ et $${q[j]}$`;
    if (tier === 1) return ex('Part des patients lue sur une boîte', 'Interpréter un diagramme en boîte', `Le diagramme en boîte résume la ${v} (en ${u}) d'un grand groupe de patients.${f}**Environ quel pourcentage des patients a une valeur ${ph} ?**`, p,
      'Repère à quelles parties de la boîte et des moustaches correspondent ces valeurs.', 'Chacune des quatre parties (moustache, moitié de boîte, moitié de boîte, moustache) contient environ $25$ % des patients, quelle que soit sa longueur.',
      `Lecture : minimum $${q[0]}$, $Q_1 = ${q[1]}$, médiane $${q[2]}$, $Q_3 = ${q[3]}$, maximum $${q[4]}$.\n\nL'intervalle demandé couvre $${j - i}$ partie${s(j - i)} sur $4$ : environ $${j - i} \\times 25 = ${p}$ % des patients.\n\nUne partie longue ne contient pas plus de patients : ses valeurs sont seulement plus dispersées.`);
    const N = 4 * rnd(15, 100);
    return ex('Effectif estimé à partir d\'une boîte', 'Exploiter un diagramme en boîte', `Le diagramme en boîte résume la ${v} (en ${u}) de $${N}$ patients.${f}**Environ combien de patients ont une valeur ${ph} ?**`, N * p / 100,
      `Quelle part des patients se trouve dans cette zone du diagramme ?`, 'Chaque partie du diagramme contient environ un quart de l\'effectif.',
      `$${q[i]}$ est ${['le minimum', 'le premier quartile', 'la médiane'][i]} et $${q[j]}$ est ${['', 'le premier quartile', 'la médiane', 'le troisième quartile', 'le maximum'][j]} : la zone contient environ $${p}$ % des patients.\n\n$${nb(p / 100)} \\times ${N} = ${N * p / 100}$ patients.`);
  };
const tabEff = () => {
    const [nom, vals, u] = pick([['Nombre de prises oubliées en un mois', [0, 1, 2, 3, 4], 'prises oubliées'], ['Nombre de grossesses', [0, 1, 2, 3, 4], 'grossesses'], ['Durée de séjour, en jours', [2, 3, 4, 5, 6], 'jours'], ['Score de douleur', [1, 2, 3, 4, 5], 'points']]);
    return { nom, vals, u, eff: vals.map(() => rnd(2, 15)) };
  };
const tableau = (a, la, b, lb) => `| ${la} | ${a.map((x) => `$${x}$`).join(' | ')} |\n|${' --- |'.repeat(a.length + 1)}\n| ${lb} | ${b.map((x) => `$${x}$`).join(' | ')} |`;
const moyenneTab = () => {
    let t, N, S; do { t = tabEff(); N = t.eff.reduce((a, b) => a + b, 0); S = t.vals.reduce((a, v, i) => a + v * t.eff[i], 0); } while (arr(S / N, 2) !== G.roundNum(S / N, 8));
    return ex('Moyenne d\'un tableau d\'effectifs', 'Calculer une moyenne pondérée', `${tableau(t.vals, t.nom, t.eff, 'Nombre de patients')}\n\n**Quelle est la moyenne de cette série ?**`, S / N,
      'Chaque valeur compte autant de fois que son effectif.', 'Somme des produits valeur $\\times$ effectif, divisée par l\'effectif total.',
      `Somme : $${t.vals.map((v, i) => `${v} \\times ${t.eff[i]}`).join(' + ')} = ${S}$.\n\nEffectif total : $${t.eff.join(' + ')} = ${N}$.\n\nMoyenne : $\\dfrac{${S}}{${N}} = ${nb(S / N)}$ ${t.u}. On divise par le nombre de patients, pas par le nombre de colonnes.`);
  };
const rangQuartile = () => {
    const N = rnd(18, 150), k = pick([1, 3]), r0 = Math.ceil(k * N / 4 - 1e-9);
    return ex('Rang d\'un quartile', 'Déterminer la position d\'un quartile', `On range dans l'ordre croissant les glycémies de $${N}$ patients. Le ${k === 1 ? 'premier' : 'troisième'} quartile est la plus petite valeur telle qu'au moins $${25 * k}$ % des valeurs lui soient inférieures ou égales.\n\n**Quel est le rang de la valeur qui donne le ${k === 1 ? 'premier' : 'troisième'} quartile ?**\n\n*Répondre par un entier.*`, r0,
      `Combien de valeurs représentent au moins $${25 * k}$ % des $${N}$ valeurs ?`, `Calcule $\\dfrac{${k === 1 ? N : `3 \\times ${N}`}}{4}$, puis arrondis à l'entier supérieur si nécessaire.`,
      `$\\dfrac{${k === 1 ? N : `3 \\times ${N}`}}{4} = ${nb(k * N / 4)}$.\n\n${(k * N) % 4 ? `Ce n'est pas un entier : on prend l'entier supérieur, $${r0}$.` : `C'est un entier : le rang est $${r0}$.`}\n\nLe quartile est la valeur de ce rang dans la série rangée, et non le rang lui-même.`, { placeholder: 'Un entier' });
  };
const jugerBoites = (tier) => {
    const [v, u, dep, pas] = pick(VARS); let A, B; do { A = cinq(dep, pas); B = cinq(dep, pas); } while (A[2] === B[2] || A[3] - A[1] === B[3] - B[1] || A[4] - A[0] === B[4] - B[0]);
    const ea = A[3] - A[1], eb = B[3] - B[1], seuil = pick([A[1], A[3]]);
    return juger('Deux boîtes : juger une comparaison', 'Comparer deux séries à partir de leurs boîtes', `Les diagrammes résument la ${v} (en ${u}) de deux groupes de patients, A et B, de même effectif.${boites([['A', A], ['B', B]], pas, u)}`,
      () => [
        P(`La médiane du groupe A est supérieure à celle du groupe B.`, A[2] > B[2], `Médianes : $${A[2]}$ pour A et $${B[2]}$ pour B.`),
        P(`L'écart interquartile est plus grand dans le groupe A.`, ea > eb, `A : $${A[3]} - ${A[1]} = ${ea}$ ; B : $${B[3]} - ${B[1]} = ${eb}$.`),
        C((y) => `L'étendue du groupe B est de $${y}$ ${u}.`, B[4] - B[0], [eb, A[4] - A[0]], `$${B[4]} - ${B[0]} = ${B[4] - B[0]}$.`),
        C((y) => `Dans le groupe A, environ $${y}$ % des patients ont une valeur inférieure ou égale à $${seuil}$.`, seuil === A[1] ? 25 : 75, seuil === A[1] ? [50, 75] : [50, 25], `$${seuil}$ est le ${seuil === A[1] ? 'premier' : 'troisième'} quartile du groupe A.`),
        P(`Au moins la moitié des patients du groupe B ont une valeur inférieure ou égale à $${B[2]}$.`, true, `$${B[2]}$ est la médiane du groupe B.`),
        P(`Le diagramme permet d'affirmer que la moyenne du groupe A est de $${A[2]}$ ${u}.`, false, `$${A[2]}$ est la **médiane**. La boîte ne donne pas la moyenne.`),
        P(`Dans le groupe B, il y a plus de patients entre $Q_1$ et la médiane qu'entre la médiane et $Q_3$.`, false, 'Chacune de ces deux parties contient environ $25$ % des patients, quelle que soit sa longueur.')
      ], 'Lis d\'abord les cinq nombres de chaque boîte.', 'Écart interquartile : $Q_3 - Q_1$. Étendue : maximum $-$ minimum. Chaque partie contient environ un quart des patients.', tier === 2 ? 4 : 5);
  };
const quartilesTab = (tier) => {
    let t, N, R, k, v; do { t = tabEff(); N = t.eff.reduce((a, b) => a + b, 0); k = tier === 2 ? pick([1, 3]) : 0; const val = (r0) => { let c = 0; return t.vals.find((x, i) => (c += t.eff[i]) >= r0); }; R = [Math.ceil(N / 4), Math.ceil(3 * N / 4)]; v = k ? val(k === 1 ? R[0] : R[1]) : val(R[1]) - val(R[0]); t.q = R.map(val); } while (!k && v < 1);
    let c = 0; const cc = t.eff.map((x) => (c += x));
    return ex(k ? 'Quartile d\'un tableau d\'effectifs' : 'Écart interquartile d\'un tableau d\'effectifs', 'Utiliser les effectifs cumulés', `${tableau(t.vals, t.nom, t.eff, 'Nombre de patients')}\n\n${k ? `Le ${k === 1 ? 'premier' : 'troisième'} quartile est la plus petite valeur telle qu'au moins $${25 * k}$ % des valeurs lui soient inférieures ou égales.` : '$Q_1$ et $Q_3$ sont les plus petites valeurs telles qu\'au moins $25$ % et $75$ % des valeurs leur soient inférieures ou égales.'}\n\n**Quel est ${k ? `le ${k === 1 ? 'premier' : 'troisième'} quartile` : 'l\'écart interquartile'} de cette série ?**`, v,
      'Calcule l\'effectif total et les effectifs cumulés croissants.', k ? `Le quartile est la valeur de rang $\\dfrac{${k === 1 ? '' : '3'}N}{4}$, arrondi à l'entier supérieur.` : 'Cherche $Q_1$ (rang $\\frac{N}{4}$) et $Q_3$ (rang $\\frac{3N}{4}$), arrondis à l\'entier supérieur, puis soustrais.',
      `Effectif total : $N = ${N}$. Effectifs cumulés : $${cc.join('$, $')}$.\n\n${k !== 3 ? `$Q_1$ : rang $${R[0]}$ (car $\\frac{${N}}{4} = ${nb(N / 4)}$), donc $Q_1 = ${t.q[0]}$.\n\n` : ''}${k !== 1 ? `$Q_3$ : rang $${R[1]}$ (car $\\frac{3 \\times ${N}}{4} = ${nb(3 * N / 4)}$), donc $Q_3 = ${t.q[1]}$.\n\n` : ''}${k ? 'On lit la première valeur dont l\'effectif cumulé atteint ce rang.' : `Écart interquartile : $${t.q[1]} - ${t.q[0]} = ${v}$ ${t.u}.`}`);
  };
const moyenneDiag = () => {
    let e, N, S; do { e = [0, 1, 2, 3, 4].map(() => rnd(1, 10)); N = e.reduce((a, b) => a + b, 0); S = e.reduce((a, x, i) => a + i * x, 0); } while (arr(S / N, 2) !== G.roundNum(S / N, 8));
    const g = repere(5, 1, 10, 1, 'nombre d\'épisodes', 'patients'); let b = '';
    for (let y = 0; y <= 10; y++) b += L(g.X(0), g.Y(y), g.X(5), g.Y(y), { c: SOFT, w: 0.5 }) + T(g.X(0) - 6, g.Y(y) + 4.5, y, { a: 'end', s: 12, c: SOFT });
    e.forEach((y, i) => { b += `<rect x="${R1(g.X(i + 0.25))}" y="${R1(g.Y(y))}" width="${R1(g.X(0.5) - g.X(0))}" height="${R1(g.Y(0) - g.Y(y))}" fill="${BLEU}" fill-opacity="0.75"/>` + T(g.X(i + 0.5), g.Y(0) + 17, i); });
    b += L(g.X(0), g.Y(0), g.X(5), g.Y(0)) + T(g.X(5), g.Y(0) + 36, 'nombre d\'épisodes', { a: 'end' }) + T(12, 16, 'patients', { a: 'start' });
    return ex('Moyenne lue sur un diagramme', 'Calculer une moyenne à partir d\'un graphique', `Le diagramme donne le nombre de patients selon leur nombre d'épisodes de migraine en un mois.${svg(g.w, g.h, `Diagramme en barres. ${e.map((y, i) => `${i} épisode${s(i)} : ${y} patient${s(y)}`).join(' ; ')}.`, b)}**Quel est le nombre moyen d'épisodes par patient ?**`, S / N,
      'La hauteur d\'une barre est un nombre de patients.', 'Calcule le nombre total d\'épisodes, puis divise par le nombre total de patients.',
      `Patients : $${e.join(' + ')} = ${N}$.\n\nÉpisodes : $${e.map((y, i) => `${i} \\times ${y}`).join(' + ')} = ${S}$.\n\nMoyenne : $\\dfrac{${S}}{${N}} = ${nb(S / N)}$ épisode${s(S / N)} par patient.`);
  };
const corrigerValeur = () => {
    let n, m, a, b, v; do { n = pick([10, 20, 25, 40, 50]); m = rnd(80, 140); a = rnd(150, 260); b = rnd(70, 140); v = m + (b - a) / n; } while (arr(v, 2) !== G.roundNum(v, 8));
    return ex('Corriger une erreur de saisie', 'Recalculer une moyenne', `La moyenne de $${n}$ mesures de tension est de $${m}$ mmHg. On s'aperçoit qu'une valeur a été mal saisie : on a écrit $${a}$ au lieu de $${b}$.\n\n**Quelle est la vraie moyenne, en mmHg ?**`, v,
      'De combien la somme des mesures change-t-elle ?', `La somme était $${n} \\times ${m}$. Retire $${a}$, ajoute $${b}$, puis divise de nouveau par $${n}$.`,
      `Somme saisie : $${n} \\times ${m} = ${nb(n * m)}$.\n\nSomme juste : $${nb(n * m)} - ${a} + ${b} = ${nb(n * m - a + b)}$.\n\nMoyenne : $\\dfrac{${nb(n * m - a + b)}}{${n}} = ${nb(v)}$ mmHg.\n\nLa médiane, elle, aurait très peu changé, ou pas du tout : elle est moins sensible à une valeur aberrante.`);
  };
const chaineMoy = (tier) => {
    let t, N, S; do { t = tabEff(); N = t.eff.reduce((a, b) => a + b, 0); S = t.vals.reduce((a, v, i) => a + v * t.eff[i], 0); } while (!clair(S / N, 2) || !clair(S / 5, 2) || !clair(t.vals.reduce((a, b) => a + b, 0) / N, 2) || S === N || !clair((S + 0) / (N - t.eff[0]), 2));
    const sv = t.vals.reduce((a, b) => a + b, 0);
    return travail({
      sujet: 'moyenne pondérée', corriger: tier === 3 && Math.random() < 0.5 && '**Quelle est la bonne moyenne, arrondie au centième ?**',
      intro: `${tableau(t.vals, t.nom, t.eff, 'Nombre de patients')}\n\nOn calcule la moyenne de cette série.`,
      etapes: [
        { juste: () => S, faux: () => sv, dire: (v, f) => (f ? `somme : $${t.vals.join(' + ')} = ${v[0]}$` : `somme : $${t.vals.map((x, i) => `${x} \\times ${t.eff[i]}`).join(' + ')} = ${v[0]}$`), pourquoi: 'Chaque valeur doit être multipliée par le nombre de patients concernés.' },
        { juste: () => N, faux: () => 5, dire: (v, f) => (f ? 'on divise par le nombre de valeurs différentes : $5$' : `on divise par l'effectif total : $${t.eff.join(' + ')} = ${v[1]}$`), pourquoi: `On compte des **patients** : il faut diviser par l'effectif total, $${N}$.` },
        { juste: (v) => arr(v[0] / v[1], 2), faux: (v) => arr(v[1] / v[0], 2), dire: (v, f) => `moyenne : $${f ? `${v[1]} \\div ${v[0]}` : `${v[0]} \\div ${v[1]}`} ${eg(f ? v[1] / v[0] : v[0] / v[1], 2)}$`, pourquoi: 'On divise la somme par l\'effectif, et non l\'inverse.' }
      ],
      indice: 'Combien de patients y a-t-il en tout ?', indice2: 'Moyenne $= \\dfrac{\\text{somme des produits valeur} \\times \\text{effectif}}{\\text{effectif total}}$.',
      controle: `La moyenne doit être comprise entre $${t.vals[0]}$ et $${t.vals[4]}$, et proche des valeurs les plus fréquentes.`
    });
  };
const medianeInterp = () => {
    let e, N, i, c, v; const h = pick([5, 10, 20]), dep = pick(h === 20 ? [0, 20] : [20, 30, 40, 50, 60]); do { e = [0, 1, 2, 3].map(() => rnd(3, 30)); N = e.reduce((a, b) => a + b, 0); c = 0; i = 0; while (c + e[i] < N / 2) c += e[i++]; v = dep + h * i + h * (N / 2 - c) / e[i]; } while (!clair(v, 1) || N / 2 === c + e[i]);
    const b = [0, 1, 2, 3, 4].map((k) => dep + h * k);
    return ex('Médiane d\'une série groupée en classes', 'Estimer une médiane par interpolation', `Âge de $${N}$ patients :\n\n| Âge | ${e.map((_, k) => `$[${b[k]} ; ${b[k + 1]}[$`).join(' | ')} |\n| --- | --- | --- | --- | --- |\n| Effectif | ${e.map((x) => `$${x}$`).join(' | ')} |\n\nOn suppose les patients régulièrement répartis dans chaque classe.\n\n**Quel âge médian obtient-on par interpolation ?**${calc(1)}`, arr(v, 1),
      `Dans quelle classe se trouve le patient qui partage l'effectif en deux, à $${nb(N / 2)}$ ?`, 'Dans la classe médiane, avance en proportion : (effectif manquant $\\div$ effectif de la classe) $\\times$ amplitude.',
      `$\\dfrac{${N}}{2} = ${nb(N / 2)}$. Effectif cumulé avant la classe $[${b[i]} ; ${b[i + 1]}[$ : $${c}$ ; après : $${c + e[i]}$. C'est la classe médiane.\n\nIl manque $${nb(N / 2)} - ${c} = ${nb(N / 2 - c)}$ patients sur les $${e[i]}$ de la classe.\n\nMédiane : $${b[i]} + \\dfrac{${nb(N / 2 - c)}}{${e[i]}} \\times ${h} \\approx ${nb(arr(v, 1))}$ ans.`);
  };
const effManquant = () => {
    let v, e, k, x, S, N, m; do { v = [0, 1, 2, 3]; e = v.map(() => rnd(2, 20)); k = rnd(0, 3); x = e[k]; N = e.reduce((a, b) => a + b, 0); S = v.reduce((a, y, i) => a + y * e[i], 0); m = S / N; } while (arr(m, 2) !== G.roundNum(m, 8) || Math.abs(m - k) < 0.2 || /1$/.test(txt(m)) || /1$/.test(txt(m - k)));
    const N0 = N - x, S0 = S - k * x;
    return ex('Retrouver un effectif effacé', 'Mettre un problème de moyenne en équation', `Nombre de consultations par patient en un trimestre. Un effectif est effacé ; on le note $x$.\n\n${tableau(v, 'Consultations', e.map((y, i) => (i === k ? 'x' : y)), 'Patients')}\n\nLa moyenne est de $${nb(m)}$ consultation${s(m)} par patient.\n\n**Combien vaut $x$ ?**`, x,
      'Écris la moyenne en fonction de $x$, au numérateur et au dénominateur.', `$\\dfrac{${S0}${k ? ` + ${k === 1 ? '' : k}x` : ''}}{${N0} + x} = ${nb(m)}$.`,
      `Total des consultations : $${S0}${k ? ` + ${k === 1 ? '' : k}x` : ''}$. Nombre de patients : $${N0} + x$.\n\n$${S0}${k ? ` + ${k === 1 ? '' : k}x` : ''} = ${nb(m)}(${N0} + x) = ${nb(m * N0)} + ${m === 1 ? '' : nb(m)}x$.\n\nEn regroupant : $${k > m ? `${nb(k - m)}x = ${nb(m * N0 - S0)}` : `${nb(m - k)}x = ${nb(S0 - m * N0)}`}$, donc $x = ${x}$.\n\n**Contrôle.** $\\dfrac{${S}}{${N}} = ${nb(m)}$.`, { placeholder: 'Un entier' });
  };
const groupeInconnu = () => {
    let a, b, m, n1, n2; do { a = rnd(20, 60); b = a + rnd(5, 25); n1 = 10 * rnd(2, 12); n2 = 10 * rnd(2, 12); m = (n1 * a + n2 * b) / (n1 + n2); } while (arr(m, 1) !== G.roundNum(m, 8) || n1 === n2);
    return ex('Retrouver l\'effectif d\'un groupe', 'Exploiter la moyenne de deux groupes réunis', `Une étude réunit deux groupes. Le groupe A compte $${n1}$ patients, d'âge moyen $${a}$ ans. L'âge moyen du groupe B est de $${b}$ ans. L'âge moyen de l'ensemble est de $${nb(m)}$ ans.\n\n**Combien de patients le groupe B compte-t-il ?**`, n2,
      'Note $n$ l\'effectif du groupe B et écris la somme de tous les âges de deux façons.', `$${n1} \\times ${a} + ${b}n = ${nb(m)}(${n1} + n)$.`,
      `$${nb(n1 * a)} + ${b}n = ${nb(n1 * m)} + ${nb(m)}n$, donc $${nb(b - m)}n = ${nb(n1 * (m - a))}$ et $n = \\dfrac{${nb(n1 * (m - a))}}{${nb(b - m)}} = ${n2}$.\n\n**Contrôle.** La moyenne d'ensemble est plus proche de celle du groupe le plus nombreux : ici, le groupe ${n2 > n1 ? 'B' : 'A'}.`, { placeholder: 'Un entier' });
  };
const jugerTransfo = () => {
    const m = pick([36, 37, 38, 40]), sg = pick([0.4, 0.5, 0.6, 0.8]), a = pick([1.8, 2, 0.5, 10]), b = pick([32, 5, 20]), n = pick([20, 30, 50]);
    return juger('Moyenne et écart type : juger des transformations', 'Prévoir l\'effet d\'une transformation', `Une série de $${n}$ mesures $x_i$ a pour moyenne $${m}$ et pour écart type $${nb(sg)}$. On transforme chaque mesure en $y_i = ${nb(a)}x_i + ${b}$.`,
      () => [
        C((y) => `La moyenne des $y_i$ est $${y}$.`, a * m + b, [a * m, m + b, a * (m + b)], `La moyenne suit la même formule : $${nb(a)} \\times ${m} + ${b} = ${nb(a * m + b)}$.`),
        C((y) => `L'écart type des $y_i$ est $${y}$.`, a * sg, [a * sg + b, sg, a * a * sg], `Ajouter $${b}$ ne change pas les écarts ; multiplier par $${nb(a)}$ les multiplie par $${nb(a)}$ : $${nb(a)} \\times ${nb(sg)} = ${nb(a * sg)}$.`),
        C((y) => `La variance des $y_i$ est $${y}$.`, a * a * sg * sg, [a * sg * sg, a * sg], `$V = (${nb(a * sg)})^{2} = ${nb(a * a * sg * sg)}$.`),
        P(`La médiane des $y_i$ est ${`$${nb(a)}$`} fois celle des $x_i$, augmentée de $${b}$.`, true, `La transformation est croissante : elle garde l'ordre des mesures, donc la valeur du milieu.`),
        P(`Si on ajoute une mesure égale à $${m}$ à la série des $x_i$, l'écart type des $x_i$ augmente.`, false, 'La nouvelle mesure est égale à la moyenne : son écart est nul, l\'écart type diminue.'),
        P(`Si on ajoute une mesure égale à $${m}$ à la série des $x_i$, leur moyenne ne change pas.`, true, `$\\dfrac{${n} \\times ${m} + ${m}}{${n + 1}} = ${m}$.`),
        P('L\'écart interquartile des $y_i$ est égal à celui des $x_i$.', false, `Il est multiplié par $${nb(a)}$, comme toutes les mesures de dispersion.`)
      ], 'Sépare l\'effet de l\'addition et celui de la multiplication.', 'Pour $y = ax + b$ avec $a > 0$ : $\\bar{y} = a\\bar{x} + b$ et $\\sigma_y = a\\,\\sigma_x$.');
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_sante-10'(tier) {
      return tire(tier, { 1: [partBoite, moyenneTab, rangQuartile], 2: [partBoite, jugerBoites, quartilesTab, moyenneDiag, chaineMoy], 3: [jugerBoites, quartilesTab, corrigerValeur, chaineMoy, chaineMoy, medianeInterp], 4: [medianeInterp, effManquant, groupeInconnu, jugerTransfo] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["sante-10"] = "7f033f";
