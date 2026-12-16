// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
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
(window.MathsChapitres = window.MathsChapitres || {})["capes-14"] = "263852";
