// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
gen_capes_14(t) {
    if (this._cp_static()) return null;
    const C = 'capes-14';
    const list = (a) => a.join(' ; ');
    if (t === 1) {
      const br14 = this.randInt(0, 2);
      if (br14 === 2) {
        const n = this.randInt(4, 6), M = this.randInt(8, 15);
        let xs, x;
        do { xs = Array.from({ length: n - 1 }, () => this.randInt(4, 20)); x = n * M - xs.reduce((s, v) => s + v, 0); } while (x < 0 || x > 20);
        const S = xs.reduce((s, v) => s + v, 0);
        return this.makeExact(C, 1, 'Valeur manquante pour une moyenne donnée',
          'Utiliser la définition de la moyenne pour retrouver une valeur',
          `Un élève a obtenu les notes $${list(xs)}$ et il lui reste un devoir. Quelle note doit-il obtenir à ce dernier devoir pour que la moyenne (non pondérée) de ses $${n}$ notes soit exactement $${M}$ ?`,
          String(x),
          'Traduis la moyenne en somme : une moyenne de $n$ notes égale à $M$ signifie que leur somme vaut $n \\times M$.',
          `La somme des $${n}$ notes doit valoir $${n} \\times ${M} = ${n * M}$ ; calcule la somme des notes déjà obtenues.`,
          `La somme des $${n}$ notes doit valoir $${n} \\times ${M} = ${n * M}$. Les notes déjà obtenues totalisent $${xs.join(' + ')} = ${S}$, donc la note manquante vaut $${n * M} - ${S} = ${x}$.`,
          { instruction: 'Saisir un nombre entier.' });
      }
      if (br14 === 1) {
        const k = this.randInt(3, 4);
        const xs = []; while (xs.length < k) { const v = this.randInt(1, 20); if (!xs.includes(v)) xs.push(v); }
        xs.sort((a, b) => a - b);
        const ns = xs.map(() => this.randInt(1, 9));
        const N = ns.reduce((s, v) => s + v, 0); const S = xs.reduce((s, v, i) => s + v * ns[i], 0);
        return this.makeExact(C, 1, 'Moyenne pondérée',
          'Calculer une moyenne à partir d\'un tableau d\'effectifs',
          `Dans une série statistique, les valeurs $${list(xs)}$ ont respectivement les effectifs $${list(ns)}$. Calculer la moyenne $\\bar{x}$ de la série.`,
          this._cp_q(S, N),
          'Multiplier chaque valeur par son effectif, additionner, puis diviser par l\'effectif total.',
          `L'effectif total vaut $${N}$.`,
          `$\\bar{x} = \\frac{${xs.map((x, i) => `${ns[i]} \\times ${x}`).join(' + ')}}{${N}} = \\frac{${S}}{${N}}${this.frac(S, N) === `\\frac{${S}}{${N}}` ? '' : ` = ${this.frac(S, N)}`}$.`);
      }
      const n = this.randChoice([6, 7, 8, 9]);
      const xs = Array.from({ length: n }, () => this.randInt(1, 30));
      const so = xs.slice().sort((a, b) => a - b);
      const med2 = n % 2 ? 2 * so[(n - 1) / 2] : so[n / 2 - 1] + so[n / 2];
      return this.makeExact(C, 1, 'Médiane d\'une série',
        'Ordonner une série et déterminer sa médiane',
        `Déterminer la médiane de la série : $${list(xs)}$.`,
        this._cp_q(med2, 2),
        'Commencer par ranger les valeurs dans l\'ordre croissant.',
        `L'effectif vaut $${n}$, qui est ${n % 2 ? 'impair' : 'pair'}.`,
        `Série ordonnée : $${list(so)}$. ${n % 2 ? `La médiane est la valeur de rang $${(n + 1) / 2}$, soit $${so[(n - 1) / 2]}$.` : `La médiane est la demi-somme des valeurs de rangs $${n / 2}$ et $${n / 2 + 1}$ : $\\frac{${so[n / 2 - 1]} + ${so[n / 2]}}{2} = ${this.frac(med2, 2).replace(/^(\d+)$/, '$1')}$.`}`);
    }
    if (t === 2) {
      if (this.randInt(0, 1)) {
        const n = this.randChoice([4, 5, 6]);
        const xs = Array.from({ length: n }, () => this.randInt(0, 15));
        const S = xs.reduce((s, v) => s + v, 0); const S2 = xs.reduce((s, v) => s + v * v, 0);
        return this.makeExact(C, 2, 'Variance d\'une série',
          'Calculer une variance par la formule de König-Huygens',
          `Calculer la variance $V$ de la série : $${list(xs)}$.`,
          this._cp_q(n * S2 - S * S, n * n),
          '$V$ est la moyenne des carrés des écarts à la moyenne, ou encore la moyenne des carrés moins le carré de la moyenne.',
          `La moyenne vaut $${this.frac(S, n)}$.`,
          `$\\bar{x} = ${this.frac(S, n)}$ et la moyenne des carrés vaut $${this.frac(S2, n)}$, donc $V = ${this.frac(S2, n)} - \\left(${this.frac(S, n)}\\right)^2 = ${this.frac(n * S2 - S * S, n * n)}$.`);
      }
      const m = this.randInt(5, 20); const s = this.randInt(1, 6);
      const a = this.randChoice([-3, -2, 2, 3, 4, 5]); const b = this.randNonZero(-10, 10);
      return this.makeExact(C, 2, 'Transformation affine des données',
        'Étudier l\'effet d\'une transformation affine sur la moyenne et l\'écart type',
        `Une série a pour moyenne $${m}$ et pour écart type $${s}$. On transforme chaque valeur $x$ en $y = ${a}x ${b >= 0 ? '+' : '-'} ${Math.abs(b)}$. Donner $(\\bar{y} ; \\sigma_y)$.`,
        `(${a * m + b};${Math.abs(a) * s})`,
        'La moyenne est linéaire ; l\'écart type n\'est pas modifié par l\'ajout d\'une constante.',
        `$\\sigma_y = |a|\\sigma_x$.`,
        `$\\bar{y} = ${a} \\times ${m} ${b >= 0 ? '+' : '-'} ${Math.abs(b)} = ${a * m + b}$ et $\\sigma_y = |${a}| \\times ${s} = ${Math.abs(a) * s}$.`,
        { instruction: 'Saisir le couple (moyenne ; écart type), par exemple (12;6).' });
    }
    if (t === 3) {
      if (this.randInt(0, 1)) {
        const n1 = this.randInt(8, 25); const n2 = this.randInt(8, 25);
        const m1 = this.randInt(8, 16); let m2 = this.randInt(8, 16);
        if (m1 === m2) m2 = m1 + 1;
        return this.makeExact(C, 3, 'Moyenne de la réunion de deux groupes',
          'Pondérer des moyennes par les effectifs',
          `Un groupe de $${n1}$ élèves a obtenu une moyenne de $${m1}$, un autre groupe de $${n2}$ élèves une moyenne de $${m2}$. Calculer la moyenne de l'ensemble des élèves.`,
          this._cp_q(n1 * m1 + n2 * m2, n1 + n2),
          'La moyenne des moyennes ne convient pas : il faut pondérer par les effectifs.',
          `La somme des notes du premier groupe vaut $${n1} \\times ${m1}$.`,
          `$\\bar{x} = \\frac{${n1} \\times ${m1} + ${n2} \\times ${m2}}{${n1 + n2}} = \\frac{${n1 * m1 + n2 * m2}}{${n1 + n2}}${this.frac(n1 * m1 + n2 * m2, n1 + n2) === `\\frac{${n1 * m1 + n2 * m2}}{${n1 + n2}}` ? '' : ` = ${this.frac(n1 * m1 + n2 * m2, n1 + n2)}`}$.`);
      }
      const xb = this.randInt(2, 10); const yb = this.randInt(5, 30);
      const vx = this.randChoice([2, 4, 5, 8, 10]); const cov = this.randNonZero(-12, 12);
      const aN = cov; const aD = vx;
      return this.makeExact(C, 3, 'Coefficients de la droite des moindres carrés',
        'Utiliser covariance et variance',
        `Pour une série à deux variables, on a $\\bar{x} = ${xb}$, $\\bar{y} = ${yb}$, $V_x = ${vx}$ et $\\mathrm{cov}(x, y) = ${cov}$. La droite d'ajustement de $y$ en $x$ par les moindres carrés a pour équation $y = ax + b$. Donner $(a ; b)$.`,
        `(${this._cp_q(aN, aD)};${this._cp_q(yb * aD - aN * xb, aD)})`,
        'Le coefficient directeur est $\\frac{\\mathrm{cov}(x, y)}{V_x}$ et la droite passe par le point moyen.',
        `$b = \\bar{y} - a\\bar{x}$.`,
        `$a = ${cov < 0 ? '-' : ''}\\frac{${Math.abs(cov)}}{${vx}}${this.frac(aN, aD) === `${cov < 0 ? '-' : ''}\\frac{${Math.abs(cov)}}{${vx}}` ? '' : ` = ${this.frac(aN, aD)}`}$ et $b = ${yb} - ${this.frac(aN, aD).startsWith('-') ? `\\left(${this.frac(aN, aD)}\\right)` : this.frac(aN, aD)} \\times ${xb} = ${this.frac(yb * aD - aN * xb, aD)}$.`,
        { instruction: 'Saisir le couple (a ; b), par exemple (3/2;-1).' });
    }
    if (this.randInt(0, 1)) {
      const n4 = this.randChoice([4, 5]);
      const xs4 = Array.from({ length: n4 }, (_, i) => i + 1);
      const a4 = this.randNonZero(-3, 3); const b4 = this.randInt(-3, 6);
      let ys4;
      let Dy; let Nxy; let Dx;
      do {
        ys4 = xs4.map((x) => a4 * x + b4 + this.randInt(-2, 2));
        const sx = xs4.reduce((s, v) => s + v, 0); const sy = ys4.reduce((s, v) => s + v, 0);
        const sxy = xs4.reduce((s, v, i) => s + v * ys4[i], 0);
        const sxx = xs4.reduce((s, v) => s + v * v, 0);
        const syy = ys4.reduce((s, v) => s + v * v, 0);
        Nxy = n4 * sxy - sx * sy; Dx = n4 * sxx - sx * sx; Dy = n4 * syy - sy * sy;
      } while (Dy === 0 || Nxy === 0);
      const nd = n4 * n4;
      return this.makeExact(C, 4, 'Coefficient de détermination',
        'Calculer le carré du coefficient de corrélation linéaire',
        `On considère la série à deux variables : $x$ prend les valeurs $${list(xs4)}$ et $y$ les valeurs correspondantes $${list(ys4)}$. On note $r = \\frac{\\mathrm{cov}(x, y)}{\\sigma_x \\sigma_y}$ le coefficient de corrélation linéaire. Donner la valeur exacte de $r^2$.`,
        this._cp_q(Nxy * Nxy, Dx * Dy),
        '$r^2 = \\frac{\\mathrm{cov}(x, y)^2}{V_x V_y}$ : calcule les variances et la covariance à partir des moyennes.',
        `Pour la covariance, utilise $\\mathrm{cov}(x, y) = \\overline{xy} - \\bar{x}\\,\\bar{y}$ ; on trouve $V_x = ${this.frac(Dx, nd)}$.`,
        `$V_x = ${this.frac(Dx, nd)}$, $V_y = ${this.frac(Dy, nd)}$ et $\\mathrm{cov}(x, y) = ${this.frac(Nxy, nd)}$. Donc $r^2 = \\frac{\\mathrm{cov}(x, y)^2}{V_x V_y} = ${this.frac(Nxy * Nxy, Dx * Dy)}$.`,
        { instruction: 'Saisir une fraction irréductible, par exemple 25/28.' });
    }
    const n = this.randChoice([4, 5]);
    const xs = Array.from({ length: n }, (_, i) => i + 1);
    const a0 = this.randInt(1, 4); const b0 = this.randInt(-3, 6);
    const ys = xs.map((x) => a0 * x + b0 + this.randInt(-2, 2));
    const Sx = xs.reduce((s, v) => s + v, 0); const Sy = ys.reduce((s, v) => s + v, 0);
    const Sxy = xs.reduce((s, v, i) => s + v * ys[i], 0); const Sxx = xs.reduce((s, v) => s + v * v, 0);
    const aN = n * Sxy - Sx * Sy; const aD = n * Sxx - Sx * Sx;
    const bN = Sy * aD - aN * Sx; const bD = n * aD;
    return this.makeExact(C, 4, 'Ajustement affine par les moindres carrés',
      'Déterminer la droite des moindres carrés à partir des données',
      `On considère la série à deux variables : $x$ prend les valeurs $${list(xs)}$ et $y$ les valeurs correspondantes $${list(ys)}$. La droite d'ajustement de $y$ en $x$ par les moindres carrés a pour équation $y = ax + b$. Donner $(a ; b)$.`,
      `(${this._cp_q(aN, aD)};${this._cp_q(bN, bD)})`,
      'Calculer le point moyen, la variance de $x$ et la covariance, puis $a = \\frac{\\mathrm{cov}(x, y)}{V_x}$.',
      `$\\bar{x} = ${this.frac(Sx, n)}$ et $\\bar{y} = ${this.frac(Sy, n)}$.`,
      `$\\bar{x} = ${this.frac(Sx, n)}$, $\\bar{y} = ${this.frac(Sy, n)}$, $V_x = ${this.frac(aD, n * n)}$ et $\\mathrm{cov}(x, y) = ${this.frac(aN, n * n)}$. Donc $a = ${this.frac(aN, aD)}$ et $b = \\bar{y} - a\\bar{x} = ${this.frac(bN, bD)}$.`,
      { instruction: 'Saisir le couple (a ; b), par exemple (7/5;1/2).' });
  }
});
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
      `$\\bar{x} = \\dfrac{${cen.map((c, i) => `${eff[i]} \\times ${this.dec(c)}`).join(' + ')}}{${N}} = \\dfrac{${this.dec(S)}}{${N}} ${exact ? '=' : '\\approx'} ${this.dec(m, 2)}$.`,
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
      `$\\bar{x} = \\dfrac{${S}}{${n}} = ${this.dec(m, 4)}$. $V = \\dfrac{${vals.map((x) => `(${x} - ${this.dec(m, 4)})^2`).join(' + ')}}{${n}} ${vEx ? '=' : '\\approx'} ${this.dec(V, 4)}$.${askSd ? ` Donc $\\sigma = \\sqrt{V} \\approx ${this.dec(sd, 2)}$.` : ''}`,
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
      const half = Array.from({ length: n / 2 | 0 }, () => R(1, 4));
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
        `$V = \\dfrac{${devs.reduce((s, d) => s + d * d, 0)}}{${n}} = ${D(v, 4)}$ (jours$^2$). Attention : l'estimateur sans biais divise par $n - 1$.`, inp(v, 4));
    }
});
DEDICATED['pass-11'] = function (t, id) {
    const k = t === 1 ? pick([0, 1, 6, 7]) : t === 2 ? R(0, 3) : R(2, 5);
    if (k === 6) {
      let ys, ybm, essai = 0;
      const x0 = pick([1, 2, 5, 10]), dx = pick([1, 2, 5]);
      const xs = [0, 1, 2, 3, 4].map((i) => x0 + i * dx);
      const base = R(65, 85);
      do {
        ys = xs.map((_, i) => base + 30 - 6 * i + R(-4, 4));
        ybm = ys.reduce((s2, y) => s2 + y, 0) / 5; essai++;
      } while (!Number.isInteger(ybm) && essai < 300);
      if (!Number.isInteger(ybm)) { ys[4] -= ys.reduce((s2, y) => s2 + y, 0) % 5; ybm = ys.reduce((s2, y) => s2 + y, 0) / 5; }
      const xbm = x0 + 2 * dx;
      const sy = ys.reduce((s2, y) => s2 + y, 0);
      return Q(id, t, 'Point moyen', 'Calculer les coordonnées du point moyen d\'un nuage',
        `On mesure la fréquence cardiaque $y$ (en battements par minute) d'un patient $x$ minutes après un effort : $$\\begin{array}{c|ccccc} x & ${xs.join(' & ')} \\\\ \\hline y & ${ys.join(' & ')} \\end{array}$$ Le point moyen du nuage est $G(\\bar x ; \\bar y)$, avec $\\bar x = ${xbm}$. Calculer $\\bar y$.`,
        `$${ybm}$`, distinct(ybm, [ys[2], rd((Math.min(...ys) + Math.max(...ys)) / 2, 1), rd(sy / 4, 2), xbm]).slice(0, 3).map((v) => `$${D(v)}$`),
        'Le point moyen a pour coordonnées la moyenne des abscisses et la moyenne des ordonnées.',
        `Somme des ordonnées : $${ys.join(' + ')} = ${sy}$.`,
        `$\\bar y = \\dfrac{${sy}}{5} = ${ybm}$, donc $G(${xbm} ; ${ybm})$. La droite de régression passe par ce point.`, String(ybm));
    }
    if (k === 7) {
      const [ctx, a, b, xs0, ux, uy] = pick([
        ['la pression artérielle systolique $y$ (en mmHg) en fonction de l\'âge $x$ (en années)', pick([0.4, 0.5, 0.6, 0.8]), pick([95, 100, 105, 110]), [30, 35, 40, 45, 50, 55, 60, 65, 70], 'ans', 'mmHg'],
        ((am) => ['la masse $y$ (en kg) en fonction de la taille $x$ (en cm)', am, rd(70 - 170 * am), [155, 160, 165, 175, 180, 185], 'cm', 'kg'])(pick([0.6, 0.8, 0.9, 1])),
        ['la baisse de glycémie $y$ (en mg/dL) en fonction de la dose $x$ (en mg)', pick([0.15, 0.2, 0.25, 1.2]), pick([2, 3, 4, 5]), [10, 20, 30, 40, 50], 'mg', 'mg/dL']]);
      const x1 = pick(xs0);
      const ans = rd(a * x1 + b, 4);
      return Q(id, t, 'Prédiction', 'Utiliser une droite de régression pour estimer une valeur',
        `Sur un échantillon de patients, la droite de régression de ${ctx} a pour équation $y = ${D(a)}\\,x ${b < 0 ? '-' : '+'} ${Math.abs(b)}$. Quelle valeur de $y$ cette droite prédit-elle pour $x = ${x1}$ ${ux} ?`,
        `$${D(ans)}$`, distinct(ans, [rd(a * x1, 4), rd(a + b * x1, 4), rd((x1 - b) / a, 2), rd(a * x1 - b, 4)]).slice(0, 3).map((v) => `$${D(v)}$`),
        'Il suffit de remplacer $x$ par la valeur donnée dans l\'équation de la droite.',
        `$y = ${D(a)} \\times ${x1} ${b < 0 ? '-' : '+'} ${Math.abs(b)}$, avec $${D(a)} \\times ${x1} = ${D(rd(a * x1, 4))}$.`,
        `$y = ${D(a)} \\times ${x1} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${D(ans)}$ ${uy}. Ce n'est qu'une estimation : les patients se répartissent autour de la droite.`, inp(ans), `Saisir le nombre seul, en ${uy}.`);
    }
    if (k === 0 || k === 1) {
      const [vx, a] = pick([[2, 1.5], [4, 0.5], [5, 2], [2, -1.5], [4, 3], [10, 0.4], [5, -1.2], [8, 0.25], [4, -0.75], [6, 1.5], [3, 2.5], [12, -0.5], [9, 0.8], [16, 1.25]]);
      const cov = rd(a * vx), xb = R(2, 20), yb = R(10, 90);
      const b = rd(yb - a * xb);
      if (k === 0) {
        return Q(id, t, 'Pente de la droite de régression', 'Calculer la pente de la droite des moindres carrés',
          `Pour une série $(x_i ; y_i)$, on a $\\mathrm{cov}(x, y) = ${D(cov)}$ et $s_x^2 = ${vx}$ (variance de $x$). Quelle est la pente $a$ de la droite de régression de $y$ en $x$ ?`,
          `$${D(a)}$`, [`$${D(rd(vx / cov))}$`, `$${D(rd(cov * vx))}$`, `$${D(rd(cov / Math.sqrt(vx), 3))}$`].filter((x) => x !== `$${D(a)}$`),
          'La pente des moindres carrés est un quotient : covariance et variance de la variable explicative.',
          '$a = \\dfrac{\\mathrm{cov}(x, y)}{s_x^2}$.',
          `$a = \\dfrac{${D(cov)}}{${vx}} = ${D(a)}$.`, inp(a));
      }
      return Q(id, t, 'Ordonnée à l\'origine', 'Utiliser le point moyen pour déterminer la droite de régression',
        `La droite de régression de $y$ en $x$ a pour pente $a = ${D(a)}$, et le point moyen du nuage est $G(${xb} ; ${yb})$. Calculer l'ordonnée à l'origine $b$ de cette droite.`,
        `$${D(b)}$`, [`$${D(rd(yb + a * xb))}$`, `$${D(rd(xb - a * yb))}$`, `$${D(rd(yb / a))}$`],
        'La droite des moindres carrés passe toujours par le point moyen.',
        `Écrire $${yb} = ${D(a)} \\times ${xb} + b$.`,
        `$b = \\bar y - a\\bar x = ${yb} - ${a < 0 ? '(' + D(a) + ')' : D(a)} \\times ${xb} = ${D(b)}$.`, inp(b));
    }
    if (k === 2) {
      const [vx, vy, sx, sy, r] = pick([
        ['l\'âge $x$ (en années)', 'la pression artérielle systolique $y$ (en mmHg)', 10, 12, 0.6],
        ['l\'âge $x$ (en années)', 'la pression artérielle systolique $y$ (en mmHg)', 12, 15, 0.75],
        ['l\'âge $x$ (en années)', 'la pression artérielle systolique $y$ (en mmHg)', 8, 16, 0.5],
        ['la durée hebdomadaire d\'activité physique $x$ (en heures)', 'la fréquence cardiaque au repos $y$ (en battements par minute)', 2, 8, -0.6],
        ['la durée hebdomadaire d\'activité physique $x$ (en heures)', 'la fréquence cardiaque au repos $y$ (en battements par minute)', 3, 10, -0.85],
        ['la durée hebdomadaire d\'activité physique $x$ (en heures)', 'la fréquence cardiaque au repos $y$ (en battements par minute)', 2.5, 6, -0.5],
        ['l\'indice de masse corporelle $x$ (en kg/m²)', 'la glycémie à jeun $y$ (en mg/dL)', 4, 12, 0.45],
        ['l\'indice de masse corporelle $x$ (en kg/m²)', 'la glycémie à jeun $y$ (en mg/dL)', 5, 15, 0.8],
        ['l\'indice de masse corporelle $x$ (en kg/m²)', 'la glycémie à jeun $y$ (en mg/dL)', 3, 10, 0.7]]);
      const cov = rd(r * sx * sy);
      return Q(id, t, 'Coefficient de corrélation', 'Calculer un coefficient de corrélation linéaire',
        `Sur un échantillon de patients, ${vx} et ${vy} ont pour écarts types $s_x = ${D(sx)}$ et $s_y = ${D(sy)}$, et $\\mathrm{cov}(x, y) = ${D(cov)}$. Calculer le coefficient de corrélation linéaire $r$.`,
        `$${D(r)}$`, [`$${D(-r)}$`, `$${D(rd(cov / (sx * sx), 3))}$`, `$${D(rd(r * r, 4))}$`],
        '$r$ est la covariance divisée par le produit des écarts types.',
        `$r = \\dfrac{\\mathrm{cov}(x, y)}{s_x s_y}$, ici $s_x s_y = ${D(rd(sx * sy))}$.`,
        `$r = \\dfrac{${D(cov)}}{${D(rd(sx * sy))}} = ${D(r)}$ : liaison linéaire ${r > 0 ? 'positive' : 'négative'} ${Math.abs(r) >= 0.8 ? 'forte' : 'modérée'}.`, inp(r));
    }
    if (k === 3) {
      const r = pick([0.9, -0.8, 0.7, 0.6, -0.5, 0.95, -0.3]);
      const r2 = rd(r * r * 100, 2);
      return Q(id, t, 'Coefficient de détermination', 'Interpréter le coefficient de détermination',
        `Le coefficient de corrélation entre la dose d'un traitement et la baisse de la glycémie vaut $r = ${D(r)}$. Quel pourcentage de la variance de la baisse de glycémie est expliqué par la régression linéaire sur la dose ?`,
        `$${D(r2)}\\,\\%$`, [`$${D(Math.abs(r) * 100)}\\,\\%$`, `$${D(100 - r2)}\\,\\%$`, `$${D(rd(Math.sqrt(Math.abs(r)) * 100, 1))}\\,\\%$`],
        'La part de variance expliquée est le coefficient de détermination.',
        'Le coefficient de détermination vaut $r^2$.',
        `$r^2 = (${D(r)})^2 = ${D(rd(r * r, 4))}$, soit **$${D(r2)}\\,\\%$** de la variance expliquée.`, inp(r2), 'Saisir le pourcentage sans le symbole %.');
    }
    if (k === 4) {
      const a = pick([-3, -2, 2, 3, 4]), yb = R(12, 30), s = R(0, 1);
      const e = [1, -2, 2, -2, 1].map((v) => v * s);
      const ys = [1, 2, 3, 4, 5].map((x, i) => yb + a * (x - 3) + e[i]);
      const askB = Math.random() < 0.5;
      const b = yb - 3 * a;
      const sxy = [1, 2, 3, 4, 5].reduce((acc, x, i) => acc + (x - 3) * (ys[i] - yb), 0);
      return Q(id, t, askB ? 'Droite des moindres carrés' : 'Pente à partir des données', 'Déterminer une droite de régression à partir des données',
        `On relève la masse $y$ (en g) d'une culture au jour $x$ : $\\begin{array}{c|ccccc} x & 1 & 2 & 3 & 4 & 5 \\\\ \\hline y & ${ys.join(' & ')} \\end{array}$. Déterminer ${askB ? 'l\'ordonnée à l\'origine $b$' : 'la pente $a$'} de la droite des moindres carrés $y = ax + b$.`,
        askB ? `$${b}$` : `$${a}$`, askB ? [`$${yb}$`, `$${yb + 3 * a}$`, `$${ys[0]}$`] : [`$${D(sxy / 5)}$`, `$${ys[4] - ys[3]}$`, `$${-a}$`],
        'Calculer d\'abord les moyennes $\\bar x$ et $\\bar y$.',
        '$a = \\dfrac{\\sum (x_i - \\bar x)(y_i - \\bar y)}{\\sum (x_i - \\bar x)^2}$, puis $b = \\bar y - a\\bar x$.',
        `$\\bar x = 3$, $\\bar y = ${yb}$, $\\sum (x_i - \\bar x)(y_i - \\bar y) = ${sxy}$, $\\sum (x_i - \\bar x)^2 = 10$, donc $a = ${a}$ et $b = ${yb} - ${a < 0 ? '(' + a + ')' : a} \\times 3 = ${b}$.`, String(askB ? b : a));
    }
    const ctx = pick([
      ['le nombre de cigognes et le nombre de naissances dans plusieurs communes', 'la taille des communes (facteur de confusion)'],
      ['la consommation de glaces et le nombre de noyades selon les mois', 'la température (facteur de confusion)'],
      ['le nombre de médecins et le nombre de décès dans plusieurs villes', 'la population des villes (facteur de confusion)'],
      ['la pointure et le score en lecture chez des enfants de 6 à 11 ans', 'l\'âge des enfants (facteur de confusion)']
    ]);
    const r = pick([0.82, 0.88, 0.91, 0.76]);
    return Q(id, t, 'Corrélation et causalité', 'Ne pas confondre corrélation et causalité',
      `Une étude trouve un coefficient de corrélation $r = ${D(r)}$ entre ${ctx[0]}. Quelle conclusion est correcte ?`,
      `La liaison linéaire est forte, mais elle peut s'expliquer par ${ctx[1]} : on ne peut pas conclure à une causalité.`,
      ['La première variable cause la seconde, puisque $r$ est proche de 1.',
        `$${D(r * 100)}\\,\\%$ des individus vérifient la relation.`,
        'La corrélation est faible, car $r$ est inférieur à 1.'],
      'Une corrélation mesure une liaison statistique, pas un mécanisme.',
      'Cherchez une troisième variable qui pourrait agir sur les deux.',
      `$r = ${D(r)}$ traduit une liaison linéaire forte, mais une étude observationnelle ne prouve pas la causalité : ${ctx[1]} peut expliquer la liaison.`, null);
  };
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const distinct = (ans, list) => list.filter((v, i) => Number.isFinite(v) && Math.abs(v - ans) > 1e-9 && list.findIndex((w) => Math.abs(w - v) < 1e-9) === i);
const THEMES = {};
const LYC_EXCLUDE = {};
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
'pass-01': ['2S1'],
'pass-11': []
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
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const pick = (arr) => U.randChoice(arr);
const DEDICATED = {};
const RETOUCHES = {};
function sansChi(q) {
    const DET = '\\det(A - \\lambda I_2)';
    const enLambda = (c) => c.replace(/(\\[A-Za-z]+)|X(?![A-Za-z])/g, (m, cmd) => (cmd ? m : '\\lambda '));
    const math = (s) => s.replace(/\$([^$]*)\$/g, (m, c) => {
      if (/^X\^2[^$]*= 0$/.test(c)) return `$${enLambda(c)}$`;
      if (!/\\chi_A/.test(c) || c === '\\chi_A') return m;
      const r = enLambda(c.replace(/\\chi_A\(X\) = \\det\(XI_2 - A\)/g, DET).replace(/\\chi_A\(X\)/g, DET));
      return `$${r}$`;
    });
    const texte = (s) => (typeof s !== 'string' ? s : math(s)
      .replace(/\$\\chi_A\$/g, `le polynôme $${DET}$`)
      .replace(/Polynôme caractéristique/g, `Polynôme $${DET}$`)
      .replace(/le polynôme caractéristique/g, `le polynôme $${DET}$`)
      .replace(/polynôme caractéristique/g, `polynôme $${DET}$`));
    ['title', 'skill', 'statement', 'answer', 'hint1', 'hint2', 'solution'].forEach((k) => { q[k] = texte(q[k]); });
    ['options', 'choices'].forEach((k) => { if (Array.isArray(q[k])) q[k] = q[k].map(texte); });
    if (!/\\det\(A - \\lambda I_2\)/.test(q.statement)) q.statement = `On rappelle que $\\lambda$ est valeur propre de $A$ si et seulement si $${DET} = 0$.\n` + q.statement;
    return q;
  }
if (RETOUCHES['veto-09']) ['Polynôme caractéristique d\'une matrice 2x2', 'Polynôme caractéristique d\'une matrice 2×2', 'Valeurs propres d\'une matrice 2×2',
    'Valeurs propres d\'une matrice 2x2', 'Valeurs propres et polynôme caractéristique 2x2', 'Spectre d\'un polynôme en A',
    'Critère de diagonalisabilité', 'Trace d\'une puissance par diagonalisation'].forEach((t) => { RETOUCHES['veto-09'][t] = sansChi; });
const REMPLACES = {};
const SOURCES = {
'veto-13': { sup: ['capes-14'], lyc: ['2S1'], sante: ['pass-11', 'pass-01'] }
};
const EXCLUDED = {};
const AUTORISES = {};
const AUTORISES_SET = {};
Object.keys(AUTORISES).forEach((c) => { AUTORISES_SET[c] = new Set(AUTORISES[c]); });
const DEDICATED_TIERS = {};
const DED_WEIGHT = {};
const STATIC_SHARE = { 1: 0.15, 2: 0.2, 3: 0.35, 4: 0.5 };
const api = {
    VETO_SOURCES: Object.assign({}, window.MathsGenerators.VETO_SOURCES, SOURCES),
    _vetoGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
      const src = SOURCES[chapterId] || {};
      const AG = window.MathsAdvancedGenerators;
      const SD = window.MathsGenerators.SANTE_DEDICATED || {};
      const pool = [];
      if (DEDICATED[chapterId] && (!DEDICATED_TIERS[chapterId] || DEDICATED_TIERS[chapterId].includes(t))) {
        const poids = DED_WEIGHT[chapterId] || 2;
        for (let i = 0; i < poids; i++) pool.push(['ded', () => DEDICATED[chapterId](t, chapterId)]);
      }
      if (AG) {
        (src.sup || []).forEach((s) => pool.push(['sup', () => AG.generate(s, t)]));
        if (t <= 2) (src.lyc || []).forEach((s) => pool.push(['lyc', () => AG.generate(s, t + 1)]));
      }
      (src.sante || []).filter((s) => SD[s]).forEach((s) => pool.push(['ded', () => SD[s](Math.min(4, t + 1), chapterId)]));
      if (!pool.length) return null;
      const exclu = EXCLUDED[chapterId];
      let kind, q = null;
      for (let essai = 0; essai < 40; essai++) {
        const [k, fn] = pick(pool);
        kind = k;
        try {
          q = fn();
        } catch (e) {
          q = null;
        }
        if (!q || !q.statement) return null;
        const remplace = REMPLACES[chapterId] && REMPLACES[chapterId][q.title];
        if (remplace) {
          q = remplace(t, chapterId);
          kind = 'ded';
          break;
        }
        if ((k === 'sup' || k === 'lyc') && AUTORISES_SET[chapterId] && !AUTORISES_SET[chapterId].has(q.title)) {
          q = null;
          continue;
        }
        if (!exclu || !exclu.test([q.title, q.skill, q.statement, q.hint1, q.hint2, q.solution].concat(q.options || []).join(' '))) break;
        q = null;
      }
      if (!q) return null;
      const retouche = kind !== 'ded' && RETOUCHES[chapterId] && RETOUCHES[chapterId][q.title];
      if (retouche) q = retouche(q);
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${kind}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._vetoGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["veto-13"] = "d0de9a";
