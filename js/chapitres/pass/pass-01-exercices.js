// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/complementsSanteB.js, js/complementsSanteC.js : ne pas modifier.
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
_xa(ex, ...args) {
    const q = this.makeMcq(...args);
    if (ex === 'keep') q.keepMcq = true;
    else if (ex) {
      const v = this.numValue(`$${String(ex[0]).replace(/^(-?\d+)\/(\d+)$/, '\\frac{$1}{$2}').replace(',', '{,}')}$`);
      const clash = v !== null && (q.options || []).some((o) => {
        if (o === q.answer) return false;
        const r = window.MathsGenUtils.texToInput(o);
        const ov = r ? this.numValue(`$${r.input.replace(/^(-?\d+)\/(\d+)$/, '\\frac{$1}{$2}').replace(',', '{,}')}$`) : null;
        return ov !== null && Math.abs(ov - v) < 1e-4;
      });
      if (!clash || ex[3]) {
        q.exactAnswer = ex[0];
        if (ex[1]) q.exactInstruction = ex[1];
        if (ex[2] && ex[2].length) q.acceptedAnswers = ex[2];
        if (ex[3]) q.exactAnswerType = ex[3];
      }
    }
    return q;
  },
_xf(n, d = 1) {
    if (d < 0) { n = -n; d = -d; }
    const g = this.gcd(Math.abs(n), d) || 1;
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n}/${d}`;
  },
_xtab(head, rows) {
    const line = (r) => `| ${r.join(' | ')} |`;
    return `\n\n${line(head)}\n|${head.map(() => ':---:').join('|')}|\n${rows.map(line).join('\n')}\n\n`;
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
const DEDICATED = {};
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
Object.assign(DEDICATED, {
'pass-01'(t, id) {
      const n = pick([5, 6, 8]);
      const m = pick([4, 5, 6, 10, 12]);
      let half;
      do { half = Array.from({ length: n / 2 | 0 }, () => R(1, 4)); } while (n === 6 && half.reduce((s, x) => s + x * x, 0) % 3);
      let devs = half.concat(half.map((x) => -x));
      if (n % 2) devs.push(0);
      devs = U.shuffleArray(devs);
      const xs = devs.map((d) => m + d);
      const mean = m;
      const v = devs.reduce((s, d) => s + d * d, 0) / n;
      const list = xs.join(' ; ');
      const fam1 = t <= 2 ? pick(['moy', 'med', 'pond', 'grp', 'aff']) : 'var';
      if (fam1 === 'aff') return tempAffine(t, id);
      if (fam1 === 'grp') return groupMean(t, id);
      if (fam1 === 'med') {
        const nm = pick([6, 7, 8]);
        const ys = Array.from({ length: nm }, () => R(2, 15));
        const so = ys.slice().sort((x, y) => x - y);
        const med = nm % 2 ? so[(nm - 1) / 2] : (so[nm / 2 - 1] + so[nm / 2]) / 2;
        const moy = ys.reduce((s2, x) => s2 + x, 0) / nm;
        return Q(id, t, 'Médiane', 'Déterminer la médiane d\'une série',
          `Voici la durée d'hospitalisation (en jours) de ${nm} patients : $${ys.join(' ; ')}$. Quelle est la durée médiane ?`,
          `$${D(med)}$`, distinct(med, [rd(moy, 1), ys[Math.floor(nm / 2)], (so[0] + so[nm - 1]) / 2, so[Math.floor(nm / 2)] + 1]).slice(0, 3).map((v) => `$${D(v)}$`),
          'Ranger d\'abord les valeurs dans l\'ordre croissant.',
          nm % 2 ? `La série compte ${nm} valeurs : la médiane est la ${(nm + 1) / 2}e valeur de la série ordonnée.` : `La série compte ${nm} valeurs (nombre pair) : la médiane est la moyenne des ${nm / 2}e et ${nm / 2 + 1}e valeurs de la série ordonnée.`,
          `Série ordonnée : $${so.join(' ; ')}$. ${nm % 2 ? `La médiane est la ${(nm + 1) / 2}e valeur : $${med}$ jours.` : `La médiane est $\\dfrac{${so[nm / 2 - 1]} + ${so[nm / 2]}}{2} = ${D(med)}$ jours.`}`, inp(med));
      }
      if (fam1 === 'pond') {
        let vals, effs, Np, Sp, essai = 0;
        do {
          const v0 = R(1, 3);
          vals = [v0, v0 + R(1, 2), v0 + R(3, 4), v0 + R(5, 8)];
          effs = vals.map(() => R(2, 12));
          Np = effs.reduce((s2, x) => s2 + x, 0); Sp = vals.reduce((s2, v, i) => s2 + v * effs[i], 0); essai++;
        } while (!Number.isInteger(rd(10 * Sp / Np, 6)) && essai < 300);
        const ans = rd(Sp / Np, 1);
        return Q(id, t, 'Moyenne pondérée', 'Calculer une moyenne à partir d\'un tableau d\'effectifs',
          `Le tableau donne la durée d'hospitalisation (en jours) des patients d'un service : $$\\begin{array}{c|cccc} \\text{Durée (jours)} & ${vals.join(' & ')} \\\\ \\hline \\text{Effectif} & ${effs.join(' & ')} \\end{array}$$ Calculer la durée moyenne d'hospitalisation, arrondie au dixième si nécessaire.`,
          `$${D(ans)}$`, distinct(ans, [rd(vals.reduce((s2, v) => s2 + v, 0) / 4, 2), rd(Sp / 4, 1), rd(Np / 4, 2)]).map((v) => `$${D(v)}$`),
          'Chaque durée compte autant de fois que son effectif : $\\bar x = \\dfrac{\\sum n_i x_i}{\\sum n_i}$.',
          `Effectif total : $${Np}$ ; somme des produits $n_i x_i$ : $${vals.map((v, i) => `${effs[i]} \\times ${v}`).join(' + ')} = ${Sp}$.`,
          `$\\bar x = \\dfrac{${Sp}}{${Np}} = ${D(ans)}$ jours.`, inp(ans, 1));
      }
      if (t <= 2) {
        return Q(id, t, 'Moyenne', 'Calculer la moyenne d\'une série',
          `Voici la durée d'hospitalisation (en jours) de ${n} patients : $${list}$. Quelle est la durée moyenne ?`,
          `$${mean}$`, [`$${D(xs.reduce((s, x) => s + x, 0) / (n - 1), 2)}$`, `$${mean + 1}$`, `$${D(v, 2)}$`],
          'Additionner les valeurs, puis diviser par l\'effectif.',
          `Somme des valeurs : $${xs.reduce((s, x) => s + x, 0)}$.`,
          `$\\bar x = \\dfrac{${xs.reduce((s, x) => s + x, 0)}}{${n}} = ${mean}$ jours.`, String(mean));
      }
      return Q(id, t, 'Variance', 'Calculer la variance d\'une série (variance de la série, divisée par $n$)',
        `Voici la durée d'hospitalisation (en jours) de ${n} patients : $${list}$. Leur moyenne vaut $${mean}$. Calculer la variance de cette série $V = \\dfrac{1}{n}\\sum (x_i - \\bar x)^2$. Donner la valeur exacte.`,
        `$${D(v, 4)}$`, [`$${D(v * n / (n - 1), 4)}$`, `$${D(Math.sqrt(v), 4)}$`, `$${D(v * n, 4)}$`],
        'Calculer chaque écart $x_i - \\bar x$, puis la moyenne de leurs carrés.',
        `Écarts : $${devs.join(' ; ')}$ ; somme des carrés : $${devs.reduce((s, d) => s + d * d, 0)}$.`,
        `Écarts à la moyenne : $${devs.join(' ; ')}$. Leurs carrés : $${devs.map((d) => d * d).join(' ; ')}$, de somme $${devs.reduce((s, d) => s + d * d, 0)}$. Donc $V = \\dfrac{${devs.reduce((s, d) => s + d * d, 0)}}{${n}} = ${D(v, 4)}$ (en jours$^2$). Attention : pour estimer la variance d'une population, on divise par $n - 1$ et non par $n$.`, inp(v, 4));
    }
});
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
const THEMES = {};
const LYC_EXCLUDE = {
'pass-01': /\.csv|athlètes|piste de ski|guichet|spectateurs|salariés|livreurs|livres|notes|la note|Quelle note|noté sur|élèves|machines|villes|colis|judo|sport|lycée|étiquette|pointure/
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
'pass-01': ['2S1']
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
const clair = (x, d) => Math.abs(Math.abs(x) * 10 ** d % 1 - 0.5) > 0.03;
const calc = (d) => `\n\n*Calculatrice utile. Arrondir ${ARR[d]}.*`;
const cinq = (dep, pas) => { let x = dep + pas * rnd(0, 2); return [0, 1, 2, 3, 4].map((i) => (x += i ? pas * rnd(1, 3) : 0)); };
const boites = (series, pas, unit) => {
    const m0 = Math.min(...series.map((x) => x[1][0])) - pas, m1 = Math.max(...series.map((x) => x[1][4])) + pas, X = (v) => 40 + (v - m0) / (m1 - m0) * 380, h = 60 * series.length + 45; let b = '';
    for (let v = m0; v <= m1 + 1e-9; v += pas) b += L(X(v), 12, X(v), h - 38, { c: SOFT, w: 0.5 }) + (Math.round((v - m0) / pas) % 2 && m1 - m0 > 9 * pas ? '' : T(X(v), h - 20, dec(v), { s: 12, c: SOFT }));
    series.forEach(([n, q], i) => { const y = 45 + 60 * i; b += T(38, y + 5, n, { a: 'end', s: 14 }) + L(X(q[0]), y, X(q[1]), y) + L(X(q[3]), y, X(q[4]), y) + L(X(q[0]), y - 9, X(q[0]), y + 9) + L(X(q[4]), y - 9, X(q[4]), y + 9) + `<rect x="${R1(X(q[1]))}" y="${y - 17}" width="${R1(X(q[3]) - X(q[1]))}" height="34" fill="${i ? ROUGE : BLEU}" fill-opacity="0.2" stroke="${INK}" stroke-width="1.5"/>` + L(X(q[2]), y - 17, X(q[2]), y + 17, { w: 3 }); });
    return svg(440, h, `Diagramme${series.length > 1 ? 's' : ''} en boîte (${unit}). ${series.map(([n, q]) => `${n ? `Série ${n} : ` : ''}minimum ${dec(q[0])}, premier quartile ${dec(q[1])}, médiane ${dec(q[2])}, troisième quartile ${dec(q[3])}, maximum ${dec(q[4])}`).join('. ')}.`, b + T(430, h - 3, unit, { a: 'end', s: 12 }));
  };
const VARS = [['glycémie à jeun', 'mg/dL', 70, 5], ['pression systolique', 'mmHg', 100, 5], ['fréquence cardiaque', 'battements par minute', 50, 5], ['durée d\'intervention', 'min', 30, 5], ['durée de séjour', 'jours', 2, 1]];
const decalage = () => {
    const [app, u, m, sg] = pick([['Un pèse-personne', 'kg', rnd(600, 850) / 10, rnd(60, 140) / 10], ['Un tensiomètre', 'mmHg', rnd(118, 145), rnd(10, 22)], ['Un thermomètre', '°C', rnd(368, 390) / 10, rnd(3, 9) / 10], ['Une toise', 'cm', rnd(1600, 1780) / 10, rnd(60, 110) / 10]]), d = u === '°C' ? pick([0.2, 0.3, 0.4]) : u === 'mmHg' ? rnd(2, 6) : pick([0.4, 0.5, 0.8, 1.5]), plus = Math.random() < 0.5, mu = arr(plus ? m - d : m + d, 2);
    return ex('Appareil décalé', 'Prévoir l\'effet d\'un décalage constant', `${app} mal réglé${/^Une/.test(app) ? 'e' : ''} affiche toujours $${nb(d)}$ ${u} de ${plus ? 'trop' : 'moins que la vraie valeur'}. Sur une série de patients, les valeurs affichées ont pour moyenne $${nb(m)}$ ${u} et pour écart type $${nb(sg)}$ ${u}.\n\n**Donne le couple (vraie moyenne ; vrai écart type).**`.replace(/(Une? \S+) mal réglée?/, (x, a) => `${a} mal réglé${/^Une /.test(a) ? 'e' : ''}`), `(${txt(mu)} ; ${txt(sg)})`,
      'Pour corriger, on ajoute la même quantité à toutes les valeurs. Que deviennent les écarts entre elles ?', 'Pour $y = x + b$ : $\\bar{y} = \\bar{x} + b$ et $s_y = s_x$.',
      `Vraie valeur $=$ valeur affichée $${plus ? '-' : '+'} ${nb(d)}$.\n\nMoyenne : $${nb(m)} ${plus ? '-' : '+'} ${nb(d)} = ${nb(mu)}$ ${u}.\n\nÉcart type : inchangé, $${nb(sg)}$ ${u}, car un décalage constant ne modifie pas les écarts à la moyenne.\n\nCe défaut est une erreur systématique : augmenter le nombre de mesures ne le corrige pas.`, { placeholder: '(moyenne ; écart type)' });
  };
const eiqBoite = () => {
    const [v, u, dep, pas] = pick(VARS), q = cinq(dep, pas);
    return ex('Écart interquartile lu sur une boîte', 'Lire un diagramme en boîte', `Le diagramme en boîte résume la ${v} (en ${u}) d'un groupe de patients.${boites([['', q]], pas, u)}**Quel est l'écart interquartile, en ${u} ?**`, q[3] - q[1],
      'Repère les deux bords de la boîte, et non les extrémités des moustaches.', 'Écart interquartile : $Q_3 - Q_1$.',
      `$Q_1 = ${q[1]}$ et $Q_3 = ${q[3]}$ : écart interquartile $${q[3]} - ${q[1]} = ${q[3] - q[1]}$ ${u}.\n\nIl mesure l'étalement de la moitié centrale des patients. L'étendue, $${q[4]} - ${q[0]} = ${q[4] - q[0]}$, dépend des deux valeurs extrêmes.`);
  };
const totalJours = () => {
    let n, m; do { n = pick([20, 25, 40, 50, 80, 120]); m = pick([3.2, 4.5, 5.4, 6.1, 7.5, 2.8]); } while (!Number.isInteger(arr(n * m, 4)));
    const [q, u] = pick([['patients d\'un service sont restés', 'jours en moyenne'], ['internes ont fait', 'gardes en moyenne'], ['patients ont eu', 'consultations en moyenne']]), t = u.split(' ')[0];
    return ex('Total à partir d\'une moyenne', 'Retrouver une somme', `$${n}$ ${q} $${nb(m)}$ ${u} dans ${t === 'gardes' ? 'le mois' : 'l\'année'}.\n\n**Combien cela fait-il de ${t} au total ?**`, n * m,
      'La moyenne est le total partagé entre tous.', 'Total $= n \\times \\bar{x}$.', `Total : $${n} \\times ${nb(m)} = ${nb(n * m)}$ ${t}.\n\nPasser par le total est la bonne méthode pour réunir deux groupes ou retirer une valeur : les totaux s'additionnent, pas les moyennes.`);
  };
const jugerBoites2 = () => {
    const [v, u, dep, pas] = pick(VARS); let A, B; do { A = cinq(dep, pas); B = cinq(dep, pas); } while (A[2] === B[2] || A[3] - A[1] === B[3] - B[1] || A[4] - A[0] === B[4] - B[0]);
    const ea = A[3] - A[1], eb = B[3] - B[1], n = 4 * rnd(10, 40);
    return juger('Deux diagrammes en boîte : juger une comparaison', 'Comparer deux distributions', `Les diagrammes résument la ${v} (en ${u}) de deux groupes, A et B, de $${n}$ patients chacun.${boites([['A', A], ['B', B]], pas, u)}`,
      () => [
        P('Au niveau de la médiane, les valeurs du groupe A sont plus élevées que celles du groupe B.', A[2] > B[2], `Médianes : $${A[2]}$ pour A, $${B[2]}$ pour B.`),
        P('La moitié centrale des patients est plus dispersée dans le groupe A que dans le groupe B.', ea > eb, `Écarts interquartiles : $${ea}$ pour A, $${eb}$ pour B.`),
        C((y) => `L'étendue du groupe B est de $${y}$ ${u}.`, B[4] - B[0], [eb, A[4] - A[0]], `$${B[4]} - ${B[0]} = ${B[4] - B[0]}$.`),
        C((y) => `Environ $${y}$ patients du groupe A ont une valeur supérieure ou égale à $${A[3]}$ ${u}.`, n / 4, [n / 2, 3 * n / 4], `$${A[3]}$ est le troisième quartile : environ un quart des $${n}$ patients, soit $${n / 4}$.`),
        P(`Le diagramme permet d'affirmer que la moyenne du groupe B est égale à $${B[2]}$ ${u}.`, false, `$${B[2]}$ est la médiane. La moyenne ne se lit pas sur ce diagramme.`),
        P('Un segment plus long de la boîte contient plus de patients.', false, 'Chaque partie contient environ $25$ % des patients : un segment long traduit une dispersion plus grande.')
      ], 'Lis les cinq nombres de chaque série avant de juger.', 'Position : médiane. Dispersion : écart interquartile ou étendue. Effectif : un quart par partie.', 4);
  };
const varianceSB = () => {
    let n, V, s2; do { n = pick([5, 6, 8, 9, 10, 11, 16, 21, 25, 26]); V = pick([1.2, 2.4, 3.6, 4, 4.5, 6, 7.2, 8, 9, 12, 15]); s2 = V * n / (n - 1); } while (arr(s2, 2) !== G.roundNum(s2, 8) || Math.abs(s2 - V) < 0.01);
    return ex('Estimer la variance d\'une population', 'Distinguer deux formules de variance', `On mesure un paramètre biologique chez $${n}$ patients tirés au sort. La moyenne des carrés des écarts à la moyenne, calculée en divisant par $${n}$, vaut $${nb(V)}$.\n\n**Quelle est l'estimation sans biais $s^{2}$ de la variance dans la population ?**`, s2,
      'L\'échantillon est, en moyenne, un peu moins dispersé que la population.', `Pour estimer, on divise la somme des carrés des écarts par $n - 1 = ${n - 1}$.`,
      `Somme des carrés des écarts : $${n} \\times ${nb(V)} = ${nb(n * V)}$.\n\n$s^{2} = \\dfrac{${nb(n * V)}}{${n - 1}} = ${nb(s2)}$.\n\nL'estimation est un peu plus grande que $${nb(V)}$ : c'est le rôle du dénominateur $n - 1$. La différence devient négligeable quand $n$ est grand.`);
  };
const jugerResume = () => juger('Type de variable et résumé : juger des affirmations', 'Choisir un résumé adapté à une variable', 'On prépare la description des patients d\'une étude.',
    () => [
      P('Le groupe sanguin se décrit par des effectifs et des pourcentages.', true, 'C\'est une variable qualitative nominale : une moyenne n\'aurait aucun sens.'),
      P('Le stade d\'un cancer (I, II, III, IV) est une variable qualitative ordinale.', true, 'Les modalités sont ordonnées, mais l\'écart entre deux stades n\'est pas mesurable.'),
      P('Pour une durée de séjour très étalée vers les grandes valeurs, la médiane et les quartiles sont préférables à la moyenne.', true, 'Quelques très longs séjours tirent la moyenne vers le haut, pas la médiane.'),
      P('Le nombre d\'hospitalisations par an est une variable quantitative discrète.', true, 'C\'est un nombre, qui ne prend que des valeurs entières.'),
      P('La créatininémie est une variable quantitative continue.', true, 'Elle peut prendre toute valeur d\'un intervalle.'),
      P('Coder « homme » par $0$ et « femme » par $1$ rend la variable quantitative.', false, 'Le code est arbitraire : la variable reste qualitative.'),
      P('Un score de douleur noté de $0$ à $10$ garantit que passer de $2$ à $4$ représente la même aggravation que passer de $7$ à $9$.', false, 'L\'échelle est ordinale : l\'ordre a un sens, pas forcément les écarts.'),
      P('Dans une distribution étalée à droite, la moyenne est en général inférieure à la médiane.', false, 'C\'est l\'inverse : les grandes valeurs tirent la moyenne vers le haut.'),
      P('L\'écart type s\'exprime dans l\'unité de la variable au carré.', false, 'C\'est la variance. L\'écart type a la même unité que la variable.'),
      P('Pour décrire un code postal, on calcule sa moyenne.', false, 'Un code postal est une étiquette, écrite avec des chiffres : la variable est qualitative.')
    ], 'Pour chaque variable, demande-toi : est-ce une étiquette, un rang ou une mesure ?', 'Moyenne et écart type : mesures assez symétriques. Médiane et quartiles : distributions étalées ou variables ordinales.', 4);
const jugerTransfo = () => {
    const [q, u, v, a, b, m, sg] = pick([['températures en °C', '°C', '°F', 1.8, 32, rnd(365, 385) / 10, pick([0.4, 0.5, 0.6])], ['glycémies en g/L', 'g/L', 'mg/dL', 100, 0, pick([0.9, 0.95, 1.1, 1.2]), pick([0.1, 0.15, 0.2])], ['durées en heures', 'h', 'min', 60, 0, pick([2.5, 3, 4.5]), pick([0.5, 0.75, 1.2])], ['notes sur $20$', 'points sur $20$', 'points sur $100$', 5, 0, pick([9, 11, 12.5]), pick([2, 3, 4])]]);
    const M = arr(a * m + b, 4), S = arr(a * sg, 4), f = b ? `${nb(a)}x + ${b}` : `${nb(a)}x`;
    return juger('Changement d\'unité : juger des affirmations', 'Prévoir l\'effet d\'un changement d\'unité', `Une série de ${q} a pour moyenne $${nb(m)}$ et pour écart type $${nb(sg)}$. On convertit chaque valeur en ${v} par $y = ${f}$.`,
      () => [
        C((y) => `La moyenne devient $${y}$.`, M, [arr(a * m, 4), arr(m + b + a, 4)], `$${nb(a)} \\times ${nb(m)}${b ? ` + ${b}` : ''} = ${nb(M)}$.`),
        C((y) => `L'écart type devient $${y}$.`, S, [arr(S + b, 4), arr(a * a * sg, 4), sg], `$${nb(a)} \\times ${nb(sg)} = ${nb(S)}$${b ? ` : le terme $${b}$ n'agit pas sur la dispersion` : ''}.`),
        C((y) => `La variance devient $${y}$.`, arr(S * S, 6), [arr(a * sg * sg, 6), S], `$\\left(${nb(S)}\\right)^{2} = ${nb(arr(S * S, 6))}$ : la variance est multipliée par $${nb(a)}^{2}$.`),
        P('Le coefficient de variation ne change pas.', !b, b ? `La moyenne et l'écart type ne sont pas multipliés par le même nombre, à cause du terme $${b}$.` : `La moyenne et l'écart type sont tous deux multipliés par $${nb(a)}$ : leur quotient ne change pas.`),
        P('La médiane suit la même formule que la moyenne.', true, 'La transformation est croissante : elle conserve l\'ordre des valeurs.'),
        P('L\'étendue ne change pas.', false, `Elle est multipliée par $${nb(a)}$.`),
        P('Une valeur supérieure à la moyenne reste, une fois transformée, supérieure à la nouvelle moyenne.', true, 'La transformation est croissante et la moyenne se transforme de la même façon.')
      ], 'Distingue les indicateurs de position et les indicateurs de dispersion.', '$\\bar{y} = a\\bar{x} + b$, $s_y = |a|\\,s_x$, $V_y = a^{2}V_x$.');
  };
const chaineKonig = () => {
    let x, S, S2, m, V; do { x = [1, 2, 3, 4, 5].map(() => rnd(2, 12)); S = x.reduce((a, b) => a + b, 0); S2 = x.reduce((a, b) => a + b * b, 0); m = S / 5; V = arr(S2 / 5 - m * m, 4); } while (V < 2 || V === 4 || !clair(Math.sqrt(V), 2) || !clair(Math.sqrt(S2 / 5 - m), 2) || arr(S2 / 5 - m, 4) === V);
    return travail({
      sujet: 'formule de König-Huygens', corriger: Math.random() < 0.5 && '**Quel est le bon écart type, arrondi au centième ?**',
      intro: `On calcule l'écart type (diviseur $n$) de la série : $${x.join('$, $')}$.`,
      etapes: [
        { juste: () => m, dire: (v) => `moyenne : $\\bar{x} = \\dfrac{${S}}{5} = ${nb(v[0])}$` },
        { juste: () => S2 / 5, faux: () => S * S / 5, dire: (v, f) => (f ? `moyenne des carrés : $\\dfrac{${S}^{2}}{5} = ${nb(v[1])}$` : `moyenne des carrés : $\\dfrac{${S2}}{5} = ${nb(v[1])}$`), pourquoi: `Il faut additionner les carrés, $${x.map((y) => `${y}^{2}`).join(' + ')} = ${S2}$, et non prendre le carré de la somme.` },
        { juste: (v) => arr(v[1] - m * m, 4), faux: (v) => arr(v[1] - m, 4), dire: (v, f) => (f ? `variance : $${nb(v[1])} - ${nb(m)} = ${nb(v[2])}$` : `variance : $${nb(v[1])} - ${nb(m)}^{2} = ${nb(v[2])}$`), pourquoi: 'On retranche le **carré** de la moyenne.' },
        { juste: (v) => arr(Math.sqrt(v[2]), 2), faux: (v) => arr(v[2] / 2, 2), dire: (v, f) => (f ? `écart type : $${nb(v[2])} \\div 2 \\approx ${nb(v[3])}$` : `écart type : $\\sqrt{${nb(v[2])}} \\approx ${nb(v[3])}$`), pourquoi: 'L\'écart type est la **racine carrée** de la variance, pas sa moitié.' }
      ],
      indice: 'Distingue bien la moyenne des carrés et le carré de la moyenne.', indice2: '$V = \\overline{x^{2}} - \\bar{x}^{2}$, puis $\\sigma = \\sqrt{V}$.',
      controle: `L'écart type doit être plus petit que l'étendue, $${Math.max(...x) - Math.min(...x)}$ ; il est ici de $${nb(arr(Math.sqrt(V), 2))}$.`
    });
  };
const comparerCV = () => {
    let a, b, sa, sb, ca, cb; do { a = pick([60, 70, 75, 80]); sa = pick([6, 9, 12, 14, 15]); b = pick([120, 125, 130, 140, 150]); sb = pick([10, 12, 14, 18, 20]); ca = sa / a * 100; cb = sb / b * 100; } while (!clair(ca, 1) || !clair(cb, 1) || Math.abs(ca - cb) < 1.5);
    const [A, uA, B, uB] = pick([['la masse', 'kg', 'la pression systolique', 'mmHg'], ['la fréquence cardiaque', 'battements par minute', 'la taille d\'enfants', 'cm']]), plus = ca > cb;
    return ex('Laquelle varie le plus, en proportion ?', 'Comparer des dispersions relatives', `Dans un groupe, ${A} a pour moyenne $${a}$ ${uA} et pour écart type $${sa}$ ${uA} ; ${B} a pour moyenne $${b}$ ${uB} et pour écart type $${sb}$ ${uB}.\n\n**Donne le coefficient de variation, en pourcentage, de la variable la plus dispersée en proportion de sa moyenne.**${calc(1)}`, arr(Math.max(ca, cb), 1),
      'Les unités sont différentes : comparer les écarts types n\'a pas de sens.', '$CV = \\dfrac{s}{\\bar{x}}$, à calculer pour les deux variables.',
      `Première variable : $\\dfrac{${sa}}{${a}} ${eg(ca / 100, 3)}$, soit $${nb(arr(ca, 1))}$ %.\n\nSeconde : $\\dfrac{${sb}}{${b}} ${eg(cb / 100, 3)}$, soit $${nb(arr(cb, 1))}$ %.\n\nLa plus dispersée, en proportion, est ${plus ? A : B} : $${nb(arr(Math.max(ca, cb), 1))}$ %. Le coefficient de variation n'a pas d'unité, ce qui permet la comparaison.`);
  };
const ordreVar = () => {
    const y = pick(['x', 'y']);
    return G._orderQuestion({
      titre: 'Démontrer la formule de König-Huygens', competence: 'Ordonner une démonstration', sujet: `On note $\\bar{${y}}$ la moyenne de $n$ valeurs $${y}_i$ et $V = \\dfrac{1}{n}\\displaystyle\\sum (${y}_i - \\bar{${y}})^{2}$. On veut démontrer que $V = \\dfrac{1}{n}\\displaystyle\\sum ${y}_i^{2} - \\bar{${y}}^{2}$.`,
      etapes: [`On développe chaque carré : $(${y}_i - \\bar{${y}})^{2} = ${y}_i^{2} - 2\\bar{${y}}\\,${y}_i + \\bar{${y}}^{2}$.`, `On additionne sur $i$ et on divise par $n$ : $V = \\dfrac{1}{n}\\displaystyle\\sum ${y}_i^{2} - 2\\bar{${y}} \\times \\dfrac{1}{n}\\sum ${y}_i + \\bar{${y}}^{2}$.`, `On reconnaît la moyenne dans le terme du milieu, qui vaut donc $-2\\bar{${y}} \\times \\bar{${y}} = -2\\bar{${y}}^{2}$.`, `On réduit $-2\\bar{${y}}^{2} + \\bar{${y}}^{2} = -\\bar{${y}}^{2}$, ce qui donne la formule.`],
      retenir: '« Moyenne des carrés moins carré de la moyenne. »', indice: 'On développe avant d\'additionner.'
    });
  };
const jugerReunion = () => {
    let n1, n2, m1, m2, v1, v2, m, V, W; do { n1 = pick([10, 20, 30, 40, 60]); n2 = pick([10, 20, 30, 40, 60]); m1 = 2 * rnd(20, 40); m2 = m1 + 2 * rnd(2, 6); v1 = rnd(4, 30); v2 = rnd(4, 30); m = (n1 * m1 + n2 * m2) / (n1 + n2); W = (n1 * v1 + n2 * v2) / (n1 + n2); V = W + (n1 * (m1 - m) ** 2 + n2 * (m2 - m) ** 2) / (n1 + n2); } while (n1 === n2 || v1 === v2 || arr(m, 1) !== G.roundNum(m, 8) || arr(V, 2) !== G.roundNum(V, 8) || arr(W, 2) !== G.roundNum(W, 8));
    const n = n1 + n2;
    return juger('Réunir deux groupes : juger des affirmations', 'Décomposer une variance', `Groupe A : $${n1}$ patients, moyenne $${m1}$, variance $${v1}$. Groupe B : $${n2}$ patients, moyenne $${m2}$, variance $${v2}$ (variances avec le diviseur $n$). On réunit les deux groupes. Calculatrice utile.`,
      () => [
        C((y) => `La moyenne de l'ensemble est $${y}$.`, m, [(m1 + m2) / 2, (n2 * m1 + n1 * m2) / n], `$\\dfrac{${n1} \\times ${m1} + ${n2} \\times ${m2}}{${n}} = ${nb(m)}$.`),
        C((y) => `La moyenne pondérée des deux variances (variance intra-groupe) est $${y}$.`, W, [(v1 + v2) / 2, arr((n2 * v1 + n1 * v2) / n, 2)], `$\\dfrac{${n1} \\times ${v1} + ${n2} \\times ${v2}}{${n}} = ${nb(W)}$.`),
        C((y) => `La variance de l'ensemble est $${y}$.`, V, [W, v1 + v2, arr(V + 4, 2)], `Variance intra-groupe $${nb(W)}$, plus variance entre les moyennes $${nb(V - W)}$ : $${nb(V)}$.`),
        P(`La moyenne de l'ensemble est plus proche de $${n1 > n2 ? m1 : m2}$ que de $${n1 > n2 ? m2 : m1}$.`, true, 'Le groupe le plus nombreux attire la moyenne.'),
        P('Si les deux groupes avaient la même moyenne, la variance de l\'ensemble serait la moyenne pondérée des deux variances.', true, 'Le terme qui mesure l\'écart entre les moyennes serait nul.'),
        P('L\'écart type de l\'ensemble est la moyenne des deux écarts types.', false, 'Il faut passer par les variances, et tenir compte de l\'écart entre les deux moyennes.'),
        P('La variance de l\'ensemble est toujours comprise entre les deux variances.', false, 'Si les moyennes sont très différentes, elle peut dépasser les deux.')
      ], 'Calcule d\'abord la moyenne de l\'ensemble.', 'Variance totale $=$ moyenne pondérée des variances $+$ variance des moyennes, pondérée par les effectifs.');
  };
const retirerValeur = () => {
    let n, m, x, V, m2, V2; do { n = pick([5, 6, 9, 11, 16, 21, 26]); m = rnd(8, 30); x = m + (n - 1) * pick([-2, -1, 1, 2, 3]); V = rnd(10, 90); m2 = (n * m - x) / (n - 1); V2 = (n * (V + m * m) - x * x) / (n - 1) - m2 * m2; } while (x <= 0 || V2 < 1 || arr(V2, 2) !== G.roundNum(V2, 8) || (x - m) ** 2 > n * V * 0.95);
    return ex('Retirer un patient de la série', 'Recalculer une variance', `Une série de $${n}$ mesures a pour moyenne $${m}$ et pour variance $${V}$ (diviseur $n$). On retire une mesure égale à $${x}$, due à une erreur de tube.\n\n**Quelle est la variance des $${n - 1}$ mesures restantes (diviseur $${n - 1}$) ?**`, arr(V2, 2),
      'Reviens aux sommes : somme des valeurs et somme des carrés.', '$\\sum x_i = n\\bar{x}$ et $\\sum x_i^{2} = n(V + \\bar{x}^{2})$.',
      `$\\sum x_i = ${n} \\times ${m} = ${n * m}$, puis $${n * m} - ${x} = ${n * m - x}$ : nouvelle moyenne $\\dfrac{${n * m - x}}{${n - 1}} = ${nb(m2)}$.\n\n$\\sum x_i^{2} = ${n}(${V} + ${m}^{2}) = ${nb(n * (V + m * m))}$, puis $${nb(n * (V + m * m))} - ${x}^{2} = ${nb(n * (V + m * m) - x * x)}$.\n\nNouvelle variance : $\\dfrac{${nb(n * (V + m * m) - x * x)}}{${n - 1}} - ${nb(m2)}^{2} = ${nb(arr(V2, 2))}$.\n\nUne seule valeur éloignée peut modifier fortement la variance.`);
  };
const varGroupe = () => {
    let n1, n2, m1, m2, v1, v2, m, V; do { n1 = pick([10, 20, 30, 40]); n2 = pick([10, 20, 30, 40]); m1 = 2 * rnd(20, 35); m2 = m1 + 2 * rnd(1, 5); v1 = rnd(4, 25); v2 = rnd(4, 25); m = (n1 * m1 + n2 * m2) / (n1 + n2); V = (n1 * (v1 + (m1 - m) ** 2) + n2 * (v2 + (m2 - m) ** 2)) / (n1 + n2); } while (arr(m, 1) !== G.roundNum(m, 8) || arr(V, 2) !== G.roundNum(V, 8) || v1 === v2);
    return ex('Retrouver la variance d\'un groupe', 'Exploiter la décomposition de la variance', `Une étude réunit $${n1}$ hommes (moyenne $${m1}$, variance $${v1}$) et $${n2}$ femmes (moyenne $${m2}$, variance inconnue). L'ensemble a pour moyenne $${nb(m)}$ et pour variance $${nb(V)}$. Toutes les variances sont calculées avec le diviseur $n$.\n\n**Quelle est la variance du groupe des femmes ?**`, v2,
      'Écris la somme des carrés de l\'ensemble, puis celle de chaque groupe.', 'Pour chaque groupe : $\\sum x_i^{2} = n(V + \\bar{x}^{2})$. Ces sommes s\'additionnent.',
      `Ensemble : $${n1 + n2}(${nb(V)} + ${nb(m)}^{2}) = ${nb((n1 + n2) * (V + m * m))}$.\n\nHommes : $${n1}(${v1} + ${m1}^{2}) = ${nb(n1 * (v1 + m1 * m1))}$.\n\nFemmes, par différence : $${nb(n2 * (v2 + m2 * m2))}$, soit $\\dfrac{${nb(n2 * (v2 + m2 * m2))}}{${n2}} = ${nb(v2 + m2 * m2)}$ par femme.\n\nVariance : $${nb(v2 + m2 * m2)} - ${m2}^{2} = ${v2}$.`);
  };
const intervalle = () => {
    let mx, mn, T, v; do { mx = pick([10, 12, 15, 20, 24, 30]); mn = pick([2, 3, 4, 5, 6]); T = pick([3, 4, 5, 6, 8]); v = T * Math.log2(mx / mn); } while (!clair(v, 1) || mx / mn < 1.9);
    return ex('Intervalle maximal entre deux injections', 'Choisir un rythme d\'administration', `À l'équilibre, on veut que la concentration du médicament A ne dépasse pas $${mx}$ mg/L et ne descende pas sous $${mn}$ mg/L. Sa demi-vie est de $${T}$ h.\n\n**Quel est l'intervalle maximal entre deux injections, en heures ?**${calc(1)}`, arr(v, 1),
      'Pendant cet intervalle, la concentration passe du maximum au minimum.', `Résous $${mx}\\,e^{-k\\tau} = ${mn}$, avec $k = \\dfrac{\\ln 2}{${T}}$.`,
      `$e^{-k\\tau} = \\dfrac{${mn}}{${mx}}$, donc $\\tau = \\dfrac{\\ln(${mx}/${mn})}{k} = ${T} \\times \\dfrac{\\ln(${mx}/${mn})}{\\ln 2} ${eg(v, 1)}$ h.\n\nContrôle : la concentration est divisée par $${nb(arr(mx / mn, 2))}$ environ, ce qui représente $${nb(arr(v / T, 2))}$ demi-vies.\n\nEn pratique, on choisit un intervalle plus court et facile à respecter, comme $6$, $8$, $12$ ou $24$ h.`.replace('environ, ce', Number.isInteger(mx / mn * 100) ? ', ce' : 'environ, ce').replace('$ ,', '$,'));
  };
const droite = (a, b) => `y = ${nb(a)}x ${b < 0 ? '-' : '+'} ${nb(Math.abs(b))}`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_pass-01'(tier) {
      return tire(tier, { 1: [decalage, eiqBoite, totalJours], 2: [jugerBoites2, varianceSB, jugerResume, decalage], 3: [jugerTransfo, chaineKonig, chaineKonig, comparerCV, ordreVar], 4: [jugerReunion, retirerValeur, varGroupe] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["pass-01"] = "a943a5";
