// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/premiereVoiesGenerators.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xprod(k, facs) {
    const fs = [];
    for (const [a, b] of facs) {
      const g = (this.gcd(Math.abs(a), Math.abs(b)) || 1) * (a < 0 ? -1 : 1);
      k *= g;
      fs.push([a / g, b / g]);
    }
    const groups = [];
    for (const f of fs) {
      const gr = groups.find((x) => x.f[0] === f[0] && x.f[1] === f[1]);
      if (gr) gr.n++; else groups.push({ f, n: 1 });
    }
    groups.sort((u, v) => (u.f[1] === 0 ? 0 : 1) - (v.f[1] === 0 ? 0 : 1));
    const body = groups.map(({ f, n }) => {
      const base = f[1] === 0 && f[0] === 1 ? 'x' : `(${this.poly([[f[0], 'x'], [f[1], '']])})`;
      return n > 1 ? `${base}^${n}` : base;
    }).join('');
    const tex = `${k === 1 ? '' : k === -1 ? '-' : k}${body}`;
    return { tex, plain: tex.replace(/\s+/g, ''), k };
  },
_parabPick(aList = [1, -1, 2, -2]) {
    const a = this.randChoice(aList);
    const al = this.randInt(-3, 3);
    const be = a > 0 ? this.randInt(-4, 2) : this.randInt(-2, 4);
    return { a, al, be };
  },
_parabRoots(withRoots = true) {
    if (!withRoots) {
      const a = this.randChoice([1, -1, 2, -2]);
      return { a, al: this.randInt(-3, 3), be: a > 0 ? this.randInt(1, 3) : -this.randInt(1, 3), roots: [] };
    }
    const [a, d] = this.randChoice([[1, 1], [-1, 1], [1, 2], [-1, 2], [2, 1], [-2, 1]]);
    const al = this.randInt(-2, 2);
    return { a, al, be: -a * d * d, roots: [al - d, al + d] };
  }
});
window.MathsPremiereVoiesGenerators = Object.assign(window.MathsPremiereVoiesGenerators || {}, {
_1TC5_fx(r) { return r === 0 ? 'x' : `x ${r < 0 ? '+' : '-'} ${this.dec(Math.abs(r), 4)}`; },
_1TC5_fact(a, x1, x2) {
    const c = a === 1 ? '' : a === -1 ? '-' : this.dec(a, 4);
    if (x1 === 0) return `${c}x(${this._1TC5_fx(x2)})`;
    if (x2 === 0) return `${c}x(${this._1TC5_fx(x1)})`;
    return `${c}(${this._1TC5_fx(x1)})(${this._1TC5_fx(x2)})`;
  },
_1TC5_factIn(a, x1, x2) {
    const c = a === 1 ? '' : a === -1 ? '-' : this.decText(a, 4);
    const f = (r) => (r === 0 ? 'x' : `x${r < 0 ? '+' : '-'}${this.decText(Math.abs(r), 4)}`);
    if (x1 === 0) return `${c}x(${f(x2)})`;
    if (x2 === 0) return `${c}x(${f(x1)})`;
    return `${c}(${f(x1)})(${f(x2)})`;
  },
_1TC5_tri(a, b, c) {
    const lead = a === 1 ? '' : a === -1 ? '-' : this.dec(a, 4);
    let s = `${lead}x^2`;
    if (b) s += ` ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : this.dec(Math.abs(b), 4)}x`;
    if (c) s += ` ${c < 0 ? '-' : '+'} ${this.dec(Math.abs(c), 4)}`;
    return s;
  },
_1TC5_roots(min = -6, max = 7) {
    let x1; let x2;
    do { x1 = this.randInt(min, max); x2 = this.randInt(min, max); } while (x1 === x2);
    return x1 < x2 ? [x1, x2] : [x2, x1];
  },
gen_1TC5(tier) {
    const g4 = this._g4X('1TC5', tier, 4);
    if (g4) return g4;
    const T = '1TC5';
    const D = (x) => this.dec(x, 4);
    const I = (x) => this._int(x);
    const pr = (x) => (x < 0 ? `(${D(x)})` : D(x));
    const F = (a, x1, x2) => this._1TC5_fact(a, x1, x2);
    const val = (a, x1, x2, x) => this._r(a * (x - x1) * (x - x2));
    const NEG = '\\left]-\\infty ; ';
    const POS = ' ; +\\infty\\right[';
    const ca = (p) => (p === 1 ? 'a' : p === -1 ? '-a' : `${p}a`);
    const COUPLE = 'Saisir les coordonnées sous la forme (x ; y), par exemple (2 ; -4,5).';
    if (tier === 1) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const [x1, x2] = this._1TC5_roots();
        const a = this.randChoice([-3, -2, -1, 2, 3, 4, 5, -0.5, 0.5]);
        const sw = Math.random() < 0.5;
        const fx = sw ? F(a, x2, x1) : F(a, x1, x2);
        return this._xa('keep', T, 1, 'Racines d\'une forme factorisée',
          'Lire les racines d\'une fonction donnée sous forme factorisée',
          `On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${fx}$. Quelles sont les solutions de l'équation $f(x) = 0$ ?`,
          `$${x1}$ et $${x2}$`,
          [`$${-x2}$ et $${-x1}$`, a === x1 || a === x2 ? `$${D(a)}$ seulement` : `$${D(a)}$, $${x1}$ et $${x2}$`,`$${x1}$ et $${-x2}$`, `$${-x1}$ et $${x2}$`],
          'Un produit de facteurs est nul si, et seulement si, l\'un de ses facteurs est nul ; le coefficient constant devant les parenthèses ne s\'annule jamais.',
          `Résous séparément $${this._1TC5_fx(x1)} = 0$ et $${this._1TC5_fx(x2)} = 0$.`,
          `D'après la règle du produit nul, $f(x) = 0$ lorsque $${this._1TC5_fx(x1)} = 0$, soit $x = ${x1}$, ou lorsque $${this._1TC5_fx(x2)} = 0$, soit $x = ${x2}$. Le facteur $${D(a)}$ n'est jamais nul. Les solutions sont $${x1}$ et $${x2}$.`
        );
      }
      if (fam === 1) {
        const a = this.randChoice([-3, -2, -1, -0.5, 0.5, 1, 2, 4]);
        const c = this.randChoice([-6, -4, -3, -1, 0, 1, 2, 5, 7]);
        const up = a > 0;
        const top = `$\\left(0 ; ${c}\\right)$`;
        return this._xa('keep', T, 1, 'Allure d\'une parabole',
          'Associer une parabole à une fonction x ↦ ax² + c',
          `La courbe représentative de la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${this._1TC5_tri(a, 0, c)}$ est une parabole. Laquelle de ces descriptions est correcte ?`,
          `Parabole tournée vers ${up ? 'le haut' : 'le bas'}, de sommet ${top}`,
          [`Parabole tournée vers ${up ? 'le bas' : 'le haut'}, de sommet ${top}`, `Parabole tournée vers ${up ? 'le haut' : 'le bas'}, de sommet $\\left(${c} ; 0\\right)$`, `Parabole tournée vers ${up ? 'le bas' : 'le haut'}, de sommet $\\left(0 ; ${D(a)}\\right)$`],
          'L\'orientation de la parabole dépend du signe du coefficient de $x^2$ ; la courbe est symétrique par rapport à l\'axe des ordonnées, donc son sommet a pour abscisse $0$.',
          `Le coefficient de $x^2$ vaut $${D(a)}$ ; calcule ensuite $f(0)$.`,
          `Le coefficient de $x^2$ est $${D(a)}$, ${up ? 'positif : la parabole est tournée vers le haut' : 'négatif : la parabole est tournée vers le bas'}. Elle est symétrique par rapport à l'axe des ordonnées et $f(0) = ${c}$ : le sommet est ${top}${up ? ', point le plus bas de la courbe' : ', point le plus haut de la courbe'}.`
        );
      }
      if (fam === 2) {
        const [x1, x2] = this._1TC5_roots(-5, 6);
        const a = this.randChoice([-3, -2, -1, 2, 3, 0.5]);
        let x0; do { x0 = this.randInt(-4, 7); } while (x0 === x1 || x0 === x2);
        const ans = val(a, x1, x2, x0);
        return this._xa([this.decText(ans), this._VAL], T, 1, 'Image par une forme factorisée',
          'Calculer une image à partir de la forme factorisée',
          `On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${F(a, x1, x2)}$. Calculer $f(${x0})$.`,
          `$${D(ans)}$`,
          [`$${D(-ans)}$`, `$${D(this._r((x0 - x1) * (x0 - x2)))}$`, `$${D(this._r(a * (x0 + x1) * (x0 + x2)))}$`, `$${D(this._r(a * (x0 - x1) + (x0 - x2)))}$`],
          'On remplace $x$ par la valeur donnée dans chaque facteur, puis on multiplie les nombres obtenus (attention aux signes).',
          `Calcule d'abord chacune des parenthèses pour $x = ${x0}$.`,
          `$f(${x0}) = ${D(a)} \\times ${pr(x0 - x1)} \\times ${pr(x0 - x2)} = ${D(ans)}$.`
        );
      }
      const [x1, x2] = this._1TC5_roots(-5, 6);
      const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
      const up = a > 0;
      const opp = x1 === -x2;
      const sq = (k) => `${k === 1 ? '' : k === -1 ? '-' : D(k)}(x^2 + ${x2 * x2})`;
      const wrong = opp ? [F(-a, x1, x2), sq(a), sq(-a)] : [F(-a, x1, x2), F(a, -x1, -x2), F(-a, -x1, -x2)];
      return this._xa('keep', T, 1, 'Expression d\'une parabole décrite',
        'Associer une parabole à une forme factorisée',
        `Une parabole tournée vers ${up ? 'le haut' : 'le bas'} coupe l'axe des abscisses aux points d'abscisses $${x1}$ et $${x2}$. Laquelle de ces fonctions peut-elle représenter ?`,
        `$f(x) = ${F(a, x1, x2)}$`,
        wrong.map((w) => `$f(x) = ${w}$`),
        'Les abscisses des points d\'intersection avec l\'axe des abscisses sont les racines ; le signe du coefficient placé devant les parenthèses donne l\'orientation de la parabole.',
        `Cherche une expression qui s'annule en $${x1}$ et en $${x2}$, puis regarde le signe du coefficient devant les parenthèses.`,
        `$${F(a, x1, x2)}$ s'annule pour $x = ${x1}$ et pour $x = ${x2}$ (produit nul), et son coefficient $${a}$ est ${up ? 'positif : la parabole est tournée vers le haut' : 'négatif : la parabole est tournée vers le bas'}. ${opp ? `En revanche, $x^2 + ${x2 * x2}$ est toujours strictement positif : $${sq(a)}$ et $${sq(-a)}$ ne s'annulent jamais.` : `L'expression $${F(a, -x1, -x2)}$, elle, s'annule en $${-x1}$ et en $${-x2}$.`}`
      );
    }
    if (tier === 2) {
      const fam = this.randInt(0, 3);
      const [x1, x2] = this._1TC5_roots();
      const a = this.randChoice([-3, -2, -1, -0.5, 0.5, 1, 2, 3]);
      const al = this._r((x1 + x2) / 2);
      const be = val(a, x1, x2, al);
      if (fam === 0) {
        return this._xa([this.decText(al), this._VAL], T, 2, 'Abscisse du sommet',
          'Déterminer l\'axe de symétrie d\'une parabole',
          `On considère $f(x) = ${F(a, x1, x2)}$. Quelle est l'abscisse du sommet de la parabole représentant $f$ ?`,
          `$${D(al)}$`,
          [`$${D(-al)}$`, `$${D(this._r((x2 - x1) / 2))}$`, `$${D(x1 + x2)}$`, `$${D(be)}$`],
          'La parabole est symétrique par rapport à la droite verticale qui passe au milieu des deux racines : l\'abscisse du sommet est la moyenne des racines.',
          `Les racines sont $${x1}$ et $${x2}$ ; calcule leur moyenne.`,
          `$f$ s'annule en $${x1}$ et en $${x2}$. Par symétrie, l'abscisse du sommet est $\\alpha = \\frac{${x1} + ${pr(x2)}}{2} = ${D(al)}$ ; l'axe de symétrie est la droite d'équation $x = ${D(al)}$.`
        );
      }
      if (fam === 1) {
        return this._xa([`(${this.decText(al)};${this.decText(be)})`, COUPLE], T, 2, 'Coordonnées du sommet',
          'Déterminer le sommet d\'une parabole',
          `On considère $f(x) = ${F(a, x1, x2)}$. Quelles sont les coordonnées du sommet $S$ de la parabole représentant $f$ ?`,
          `$S\\left(${D(al)} ; ${D(be)}\\right)$`,
          [`$S\\left(${D(al)} ; ${D(-be)}\\right)$`, `$S\\left(${D(be)} ; ${D(al)}\\right)$`, `$S\\left(${D(-al)} ; ${D(be)}\\right)$`],
          'L\'abscisse du sommet est la moyenne des racines ; son ordonnée est l\'image de cette abscisse.',
          `L'abscisse du sommet est $\\alpha = \\frac{${x1} + ${pr(x2)}}{2}$ ; calcule ensuite $f(\\alpha)$.`,
          `Les racines sont $${x1}$ et $${x2}$, donc $\\alpha = \\frac{${x1} + ${pr(x2)}}{2} = ${D(al)}$. Puis $f(${D(al)}) = ${D(a)} \\times ${pr(this._r(al - x1))} \\times ${pr(this._r(al - x2))} = ${D(be)}$. Le sommet est $S\\left(${D(al)} ; ${D(be)}\\right)$, ${a > 0 ? 'minimum' : 'maximum'} de $f$ puisque $${D(a)} ${a > 0 ? '> 0' : '< 0'}$.`
        );
      }
      if (fam === 2) {
        const inside = `$\\left[${x1} ; ${x2}\\right]$`;
        const outside = `$${NEG}${x1}\\right] \\cup \\left[${x2}${POS}$`;
        return this._xa('keep', T, 2, 'Signe d\'une forme factorisée',
          'Déterminer le signe d\'une fonction donnée sous forme factorisée',
          `On considère $f(x) = ${F(a, x1, x2)}$. Sur quel ensemble a-t-on $f(x) \\geqslant 0$ ?`,
          a > 0 ? outside : inside,
          [a > 0 ? inside : outside, `$\\left[${-x2} ; ${-x1}\\right]$`, a > 0 ? `$\\left]${x1} ; ${x2}\\right[$` : `$${NEG}${x1}\\right[ \\cup \\left]${x2}${POS}$`],
          'Une expression $a(x - x_1)(x - x_2)$ est du signe de $a$ à l\'extérieur des racines et du signe contraire entre les racines.',
          `Les racines sont $${x1}$ et $${x2}$ et le coefficient $a$ vaut $${D(a)}$.`,
          `Les racines sont $${x1}$ et $${x2}$ et $a = ${D(a)}$ est ${a > 0 ? 'positif' : 'négatif'}. Donc $f(x)$ est ${a > 0 ? 'positif à l\'extérieur des racines et négatif entre elles' : 'négatif à l\'extérieur des racines et positif entre elles'}, et nul en $${x1}$ et $${x2}$ : $f(x) \\geqslant 0$ sur ${a > 0 ? outside : inside}.`
        );
      }
      const inc = a > 0 ? `$\\left[${D(al)}${POS}$` : `$${NEG}${D(al)}\\right]$`;
      const dec = a > 0 ? `$${NEG}${D(al)}\\right]$` : `$\\left[${D(al)}${POS}$`;
      return this._xa('keep', T, 2, 'Sens de variation',
        'Dresser le tableau de variations d\'une fonction du second degré',
        `On considère $f(x) = ${F(a, x1, x2)}$. Sur quel intervalle la fonction $f$ est-elle croissante ?`,
        inc,
        [dec, `$\\left[${x1} ; ${x2}\\right]$`, a > 0 ? `$\\left[${x2}${POS}$` : `$${NEG}${x1}\\right]$`],
        'Le sommet de la parabole a pour abscisse la moyenne des racines ; la fonction change de sens de variation en cette abscisse, dans un sens qui dépend du signe de $a$.',
        `L'abscisse du sommet est $\\frac{${x1} + ${pr(x2)}}{2}$ ; la parabole est tournée vers ${a > 0 ? 'le haut' : 'le bas'}.`,
        `L'abscisse du sommet est $\\alpha = \\frac{${x1} + ${pr(x2)}}{2} = ${D(al)}$. Comme $a = ${D(a)}$ est ${a > 0 ? 'positif, $f$ est décroissante puis croissante' : 'négatif, $f$ est croissante puis décroissante'} : $f$ est croissante sur ${inc} et décroissante sur ${dec}.`
      );
    }
    if (tier === 3) {
      const fam = this.randInt(0, 3);
      if (fam === 0) {
        const a = this.randChoice([-3, -2, -1, 1, 2, 3, -0.5, 0.5]);
        const al = this.randChoice([-4, -3, -2, -1, 1, 2, 3, 4, 5]);
        const b = this._r(-2 * a * al);
        let c = 0; while (c === 0) c = this.randInt(-9, 12);
        const lead = a === 1 ? '' : a === -1 ? '-' : D(a);
        const lin = `${lead}x ${b < 0 ? '-' : '+'} ${D(Math.abs(b))}`;
        return this._xa([String(al), this._VAL], T, 3, 'Axe de symétrie sans formule',
          'Déterminer l\'axe de symétrie à l\'aide de deux points de même ordonnée',
          `On considère $f(x) = ${this._1TC5_tri(a, b, c)}$. En résolvant l'équation $f(x) = ${c}$, déterminer l'abscisse $\\alpha$ du sommet de la parabole représentant $f$.`,
          `$${al}$`,
          [`$${2 * al}$`, `$${-al}$`, `$${D(this._r(-b))}$`, `$${D(this._r(b / (2 * a)))}$`],
          'Deux points de la parabole qui ont la même ordonnée sont symétriques par rapport à l\'axe : l\'axe passe au milieu de leurs abscisses.',
          `$f(x) = ${c} \\iff ${this._1TC5_tri(a, b, 0)} = 0$ : factorise par $x$.`,
          `$f(x) = ${c} \\iff ${this._1TC5_tri(a, b, 0)} = 0 \\iff x(${lin}) = 0$, donc $x = 0$ ou $x = ${2 * al}$. Les points d'abscisses $0$ et $${2 * al}$ ont la même ordonnée $${c}$ : ils sont symétriques par rapport à l'axe de la parabole. Donc $\\alpha = \\frac{0 + ${pr(2 * al)}}{2} = ${al}$ : l'axe de symétrie est la droite d'équation $x = ${al}$.`
        );
      }
      if (fam === 1) {
        const [x1, x2] = this._1TC5_roots();
        const a = this.randChoice([-3, -2, -1, 1, 2, 3, 0.5]);
        const op = this.randChoice(['\\geqslant', '\\leqslant', '>', '<']);
        const wantPos = op === '\\geqslant' || op === '>';
        const strict = op === '>' || op === '<';
        const posOutside = a > 0;
        const outside = strict ? `$S = ${NEG}${x1}\\right[ \\cup \\left]${x2}${POS}$` : `$S = ${NEG}${x1}\\right] \\cup \\left[${x2}${POS}$`;
        const inside = strict ? `$S = \\left]${x1} ; ${x2}\\right[$` : `$S = \\left[${x1} ; ${x2}\\right]$`;
        const outside2 = !strict ? `$S = ${NEG}${x1}\\right[ \\cup \\left]${x2}${POS}$` : `$S = ${NEG}${x1}\\right] \\cup \\left[${x2}${POS}$`;
        const inside2 = !strict ? `$S = \\left]${x1} ; ${x2}\\right[$` : `$S = \\left[${x1} ; ${x2}\\right]$`;
        const ans = wantPos === posOutside ? outside : inside;
        return this._xa(null, T, 3, 'Inéquation et forme factorisée',
          'Résoudre une inéquation à l\'aide d\'une forme factorisée',
          `Résoudre dans $\\mathbb{R}$ l'inéquation $${F(a, x1, x2)} ${op} 0$.`,
          ans,
          [ans === outside ? inside : outside, ans === outside ? outside2 : inside2, `$S = \\left[${-x2} ; ${-x1}\\right]$`],
          'Une expression $a(x - x_1)(x - x_2)$ est du signe de $a$ à l\'extérieur des racines et du signe contraire entre elles ; attention aux crochets selon que l\'inégalité est stricte ou large.',
          `Les racines sont $${x1}$ et $${x2}$, et le coefficient devant les parenthèses est ${a > 0 ? 'positif' : 'négatif'}.`,
          `Les racines sont $${x1}$ et $${x2}$. Comme $${D(a)}$ est ${a > 0 ? 'positif' : 'négatif'}, l'expression est ${a > 0 ? 'positive' : 'négative'} à l'extérieur de l'intervalle $\\left[${x1} ; ${x2}\\right]$ et ${a > 0 ? 'négative' : 'positive'} entre les racines, où elle s'annule. ${strict ? 'L\'inégalité est stricte : les racines sont exclues.' : 'L\'inégalité est large : les racines sont incluses.'} ${ans}.`
        );
      }
      if (fam === 2) {
        let x1; let x2;
        do { [x1, x2] = this._1TC5_roots(-6, 8); } while ((x2 - x1) % 2 !== 0);
        const a = this.randChoice([-3, -2, -1, -0.5, 0.5, 1, 2, 3]);
        const al = (x1 + x2) / 2;
        const be = val(a, x1, x2, al);
        const kind = a > 0 ? 'minimum' : 'maximum';
        return this._xa([this.decText(be), this._VAL], T, 3, 'Extremum d\'un modèle factorisé',
          'Déterminer l\'extremum d\'une fonction du second degré',
          `On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${F(a, x1, x2)}$. Elle admet un ${kind}. Quelle est la valeur de ce ${kind} ?`,
          `$${D(be)}$`,
          [`$${D(-be)}$`, `$${D(al)}$`, `$${D(val(a, x1, x2, 0)) === D(be) ? D(be + 1) : D(val(a, x1, x2, 0))}$`],
          'L\'extremum est atteint au sommet de la parabole, dont l\'abscisse est la moyenne des racines ; il vaut l\'image de cette abscisse.',
          `L'abscisse du sommet est $\\frac{${x1} + ${pr(x2)}}{2} = ${D(al)}$ ; calcule son image.`,
          `Les racines sont $${x1}$ et $${x2}$, donc le sommet a pour abscisse $\\alpha = ${D(al)}$. Puis $f(${D(al)}) = ${D(a)} \\times ${pr(al - x1)} \\times ${pr(al - x2)} = ${D(be)}$. Comme $a = ${D(a)}$ est ${a > 0 ? 'positif' : 'négatif'}, c'est un ${kind} : il vaut $${D(be)}$, atteint en $x = ${D(al)}$.`
        );
      }
      const [x1, x2] = this._1TC5_roots(-5, 6);
      const a = this.randChoice([-3, -2, -1.5, -1, -0.5, 0.5, 1.5, 2, 3]);
      let x0; do { x0 = this.randInt(-4, 7); } while (x0 === x1 || x0 === x2);
      const y0 = val(a, x1, x2, x0);
      const p = (x0 - x1) * (x0 - x2);
      return this._xa([this.decText(a), this._VAL], T, 3, 'Retrouver le coefficient a',
        'Déterminer une forme factorisée à partir de la courbe',
        `Une fonction du second degré $f$ s'écrit $f(x) = a${F(1, x1, x2)}$, et sa parabole passe par le point de coordonnées $\\left(${x0} ; ${D(y0)}\\right)$. Quelle est la valeur de $a$ ?`,
        `$${D(a)}$`,
        [`$${D(-a)}$`, `$${D(this._r(y0 * p))}$`, `$${D(this._r(y0 - p))}$`],
        'Les coordonnées d\'un point de la courbe vérifient l\'équation $y = f(x)$ : on remplace $x$ et $f(x)$ par ces coordonnées, puis on isole $a$.',
        `Remplace $x$ par $${x0}$ : $f(${x0}) = a \\times ${pr(x0 - x1)} \\times ${pr(x0 - x2)}$.`,
        `$f(${x0}) = a \\times ${pr(x0 - x1)} \\times ${pr(x0 - x2)} = ${ca(p)}$. Or $f(${x0}) = ${D(y0)}$, donc $${ca(p)} = ${D(y0)}$ et $a = ${D(y0)} \\div ${pr(p)} = ${D(a)}$.`
      );
    }
    const fam = this.randInt(0, 3);
    if (fam === 0) {
      let x1; let x2;
      do { x1 = this.randChoice([0, 0, -1, -2]); x2 = this.randChoice([6, 8, 10, 12, 14, 16, 20]); } while ((x2 - x1) % 2 !== 0);
      const a = this.randChoice([-0.1, -0.2, -0.25, -0.5]);
      const al = (x1 + x2) / 2;
      const be = val(a, x1, x2, al);
      const ctx = this.randChoice([
        'Un ballon est lancé ; sa hauteur, en mètres, est modélisée par',
        'Le jet d\'eau d\'une fontaine suit une trajectoire dont la hauteur, en mètres, est modélisée par',
        'Lors d\'un lancer de poids, la hauteur du poids, en mètres, est modélisée par'
      ]);
      return this._xa([this.decText(be), this._VAL], T, 4, 'Hauteur maximale d\'une trajectoire',
        'Utiliser un modèle quadratique pour résoudre un problème',
        `${ctx} $h(x) = ${F(a, x1, x2)}$, où $x$ est la distance horizontale parcourue, en mètres ($0 \\leqslant x \\leqslant ${x2}$). Quelle hauteur maximale, en mètres, est atteinte ?`,
        `$${D(be)}$`,
        [`$${D(al)}$`, `$${D(val(a, x1, x2, 0)) === D(be) ? D(be * 2) : D(val(a, x1, x2, 0))}$`, `$${D(this._r(-a * al * al))}$`, `$${D(this._r(be / 2))}$`],
        'Le maximum est atteint au sommet de la parabole ; son abscisse est la moyenne des racines de la forme factorisée.',
        `Les racines de $h$ sont $${x1}$ et $${x2}$ : calcule leur moyenne, puis son image par $h$.`,
        `$h(x) = 0$ pour $x = ${x1}$ et $x = ${x2}$. Le sommet a pour abscisse $\\alpha = \\frac{${x1} + ${x2}}{2} = ${D(al)}$, et $h(${D(al)}) = ${D(a)} \\times ${pr(al - x1)} \\times ${pr(al - x2)} = ${D(be)}$. Comme $${D(a)} < 0$, la parabole est tournée vers le bas : la hauteur maximale est $${D(be)}$ m, atteinte à $${D(al)}$ m du point de départ (horizontalement).`
      );
    }
    if (fam === 1) {
      const wall = Math.random() < 0.5;
      const L = wall ? this.randChoice([40, 48, 60, 80, 100, 120]) : this.randChoice([24, 32, 40, 48, 60, 80]);
      const k = wall ? 2 : 1;
      const r2 = wall ? L / 2 : L / 2;
      const al = r2 / 2;
      const be = this._r(k * al * (r2 - al));
      const expr = wall ? `x(${L} - 2x)` : `x(${L / 2} - x)`;
      const fact = wall ? `-2x(x - ${r2})` : `-x(x - ${r2})`;
      return this._xa([this.decText(be), this._VAL], T, 4, 'Aire maximale d\'un enclos',
        'Utiliser un modèle quadratique pour résoudre un problème',
        wall
          ? `Avec $${L}$ m de grillage, on veut clôturer un enclos rectangulaire adossé à un mur (le côté le long du mur ne nécessite pas de grillage). On note $x$ la longueur, en mètres, de chacun des deux côtés perpendiculaires au mur. On admet que l'aire de l'enclos est $A(x) = ${expr}$, pour $0 \\leqslant x \\leqslant ${r2}$. Quelle est l'aire maximale, en m², de l'enclos ?`
          : `Avec $${L}$ m de grillage, on veut clôturer un enclos rectangulaire. On note $x$ la longueur, en mètres, d'un côté. On admet que l'aire de l'enclos est $A(x) = ${expr}$, pour $0 \\leqslant x \\leqslant ${r2}$. Quelle est l'aire maximale, en m², de l'enclos ?`,
        `$${I(be)}$`,
        [`$${I(al)}$`, `$${I(this._r(L * L / 4))}$`, `$${I(this._r(be * 2))}$`, `$${I(this._r(al * al))}$`],
        'Écris $A(x)$ sous la forme $a(x - x_1)(x - x_2)$ : le maximum est atteint au milieu des deux racines.',
        `$A(x) = ${fact}$ : les racines sont $0$ et $${r2}$.`,
        `$A(x) = ${expr} = ${fact}$, qui s'annule en $0$ et en $${r2}$. Comme le coefficient $${wall ? -2 : -1}$ est négatif, $A$ admet un maximum en $\\alpha = \\frac{0 + ${r2}}{2} = ${D(al)}$. Puis $A(${D(al)}) = ${D(al)} \\times ${wall ? `(${L} - ${2 * al})` : `(${L / 2} - ${D(al)})`} = ${I(be)}$. L'aire maximale est $${I(be)}$ m², obtenue pour $x = ${D(al)}$ m.`
      );
    }
    if (fam === 2) {
      const q1 = this.randInt(2, 25);
      const q2 = this.randInt(8, 19) * 5;
      const a = this.randChoice([-0.5, -1, -2]);
      const Q = 100;
      const ans = `$\\left[${q1} ; ${q2}\\right]$`;
      return this._xa(null, T, 4, 'Production rentable',
        'Étudier le signe d\'un modèle quadratique',
        `Un artisan fabrique entre $0$ et $${Q}$ objets par semaine. Son bénéfice hebdomadaire, en euros, pour $x$ objets fabriqués et vendus est modélisé par $B(x) = ${F(a, q1, q2)}$. Pour quelles quantités $x$ de l'intervalle $\\left[0 ; ${Q}\\right]$ le bénéfice est-il positif ou nul ?`,
        ans,
        [`$\\left[0 ; ${q1}\\right] \\cup \\left[${q2} ; ${Q}\\right]$`, `$\\left]${q1} ; ${q2}\\right[$`, `$\\left[${q1} ; ${Q}\\right]$`],
        'Repère les racines de la forme factorisée, puis utilise la règle des signes : du signe de $a$ à l\'extérieur des racines, du signe contraire entre elles.',
        `Les racines sont $${q1}$ et $${q2}$, et le coefficient devant les parenthèses est négatif.`,
        `$B(x) = 0$ pour $x = ${q1}$ et $x = ${q2}$. Comme $${D(a)} < 0$, $B(x)$ est négatif à l'extérieur des racines et positif entre elles. Sur $\\left[0 ; ${Q}\\right]$, le bénéfice est positif ou nul pour $x \\in ${ans.slice(1, -1)}$ : entre $${q1}$ et $${q2}$ objets par semaine.`
      );
    }
    let x1; let x2;
    do { [x1, x2] = this._1TC5_roots(-5, 7); } while ((x2 - x1) % 2 !== 0);
    const a = this.randChoice([-3, -2, -1, 1, 2, 3]);
    const al = (x1 + x2) / 2;
    const be = val(a, x1, x2, al);
    const h = (x2 - x1) / 2;
    return this._xa([this._1TC5_factIn(a, x1, x2), 'Écrire f(x) sous forme factorisée, par exemple -3(x+1)(x-4).', null, 'factorisation'], T, 4, 'Forme factorisée à partir du sommet',
      'Déterminer une forme factorisée à partir des éléments d\'une parabole',
      `Une parabole coupe l'axe des abscisses aux points d'abscisses $${x1}$ et $${x2}$, et son sommet a pour ordonnée $${be}$. Elle représente une fonction du second degré $f$. Déterminer la forme factorisée de $f(x)$.`,
      `$f(x) = ${F(a, x1, x2)}$`,
      [`$f(x) = ${F(-a, x1, x2)}$`, `$f(x) = ${F(a, -x2, -x1)}$`, `$f(x) = ${F(be, x1, x2)}$`],
      'Les racines donnent $f(x) = a(x - x_1)(x - x_2)$ ; l\'abscisse du sommet est leur moyenne, et l\'ordonnée connue du sommet permet de trouver $a$.',
      `L'abscisse du sommet est $\\frac{${x1} + ${pr(x2)}}{2} = ${D(al)}$ : écris l'équation $f(${D(al)}) = ${be}$.`,
      `On a $f(x) = a${F(1, x1, x2)}$. Le sommet a pour abscisse $\\alpha = ${D(al)}$, donc $f(${D(al)}) = a \\times ${pr(al - x1)} \\times ${pr(al - x2)} = ${ca(-h * h)}$. Comme $f(${D(al)}) = ${be}$, on obtient $a = ${be} \\div ${pr(-h * h)} = ${a}$. Donc $f(x) = ${F(a, x1, x2)}$.`
    );
  },
_1T4_iv(lo, a, b, hi) {
    const A = a === -Infinity ? '-\\infty' : a;
    const B = b === Infinity ? '+\\infty' : b;
    return `${lo && a !== -Infinity ? '[' : ']'}${A} ; ${B}${hi && b !== Infinity ? ']' : '['}`;
  },
_g4ParIneq(ch, tier) {
    const L = this._g4L();
    const { a, al, be, roots } = L._parabRoots(true);
    const [r1, r2] = roots;
    const [op, strict, wantPos] = this.randChoice([['>', true, true], ['<', true, false], ['\\geqslant', false, true], ['\\leqslant', false, false]]);
    const iv = this._1T4_iv.bind(this);
    const inside = (a > 0) !== wantPos;
    const ins = iv(!strict, r1, r2, !strict);
    const outs = `${iv(false, -Infinity, r1, !strict)} \\cup ${iv(!strict, r2, Infinity, false)}`;
    const ans = `$S = ${inside ? ins : outs}$`;
    const where = wantPos ? 'au-dessus de' : 'en dessous de';
    return this._xa('keep', ch, tier, 'Inéquation lue sur une parabole',
      'Résoudre graphiquement une inéquation du second degré',
      `La parabole ci-dessous représente une fonction polynôme du second degré $f$.\n${L._figParab(a, al, be)}Résoudre graphiquement dans $\\mathbb{R}$ l'inéquation $f(x) ${op} 0$.`,
      ans,
      this._g4d(ans, [`$S = ${inside ? outs : ins}$`, inside ? `$S = ${iv(strict, r1, r2, strict)}$` : `$S = ${iv(false, -Infinity, r1, strict)} \\cup ${iv(strict, r2, Infinity, false)}$`, `$S = ${iv(!strict, al, Infinity, false)}$`]),
      `Résoudre $f(x) ${op} 0$ revient à chercher les abscisses des points de la parabole situés ${where} l'axe des abscisses${strict ? '' : ' ou sur cet axe'}.`,
      'Lis les abscisses des deux points où la parabole coupe l\'axe des abscisses, puis repère de quel côté de l\'axe se trouve la courbe.',
      `La parabole coupe l'axe des abscisses en $${r1}$ et $${r2}$ (les racines de $f$). Elle est tournée vers ${a > 0 ? 'le haut : elle est en dessous de l\'axe entre les racines et au-dessus à l\'extérieur' : 'le bas : elle est au-dessus de l\'axe entre les racines et en dessous à l\'extérieur'}. On cherche les points ${where} l'axe : ${inside ? 'entre les racines' : 'à l\'extérieur des racines'}${strict ? ', racines exclues (inégalité stricte)' : ', racines incluses (inégalité large)'}. Donc ${ans}.`
    );
  },
_g4ParFac(ch, tier) {
    const L = this._g4L();
    const { a, al, be, roots } = L._parabRoots(true);
    const [r1, r2] = roots;
    const y0 = a * r1 * r2;
    const useY = Math.abs(y0) <= 5 && r1 !== 0 && r2 !== 0;
    const P = useY ? [0, y0, 'B'] : [al, be, 'S'];
    const fac = L._xprod(a, [[1, -r1], [1, -r2]]);
    const k = (P[0] - r1) * (P[0] - r2);
    const q = this.makeExact(ch, tier, 'Forme factorisée lue sur une parabole',
      'Retrouver la forme factorisée d\'une fonction du second degré à partir de sa courbe',
      `La parabole ci-dessous représente une fonction polynôme du second degré $f$. Elle coupe l'axe des abscisses en deux points et passe par le point $${P[2]}$.\n${L._figParab(a, al, be, [[r1, 0, ''], [r2, 0, ''], P])}Déterminer la forme factorisée de $f(x)$.`,
      fac.plain,
      'Si $f$ s\'annule en $x_1$ et en $x_2$, alors $f(x) = a(x - x_1)(x - x_2)$, avec $a$ à déterminer.',
      `Lis les racines sur l'axe des abscisses, puis écris que le point $${P[2]}(${P[0]} ; ${P[1]})$ est sur la courbe pour trouver $a$.`,
      `Les racines sont $${r1}$ et $${r2}$, donc $f(x) = a(x ${this.formatSign(-r1)})(x ${this.formatSign(-r2)})$. Le point $${P[2]}(${P[0]} ; ${P[1]})$ est sur la parabole : $a \\times ${this.paren(P[0] - r1)} \\times ${this.paren(P[0] - r2)} = ${P[1]}$, soit $${this.coefStr(k, 'a')} = ${P[1]}$ et $a = ${a}$ (${a > 0 ? 'positif : la parabole est bien tournée vers le haut' : 'négatif : la parabole est bien tournée vers le bas'}). Donc $f(x) = ${fac.tex}$.`.replace(/\(x \+ 0\)|\(x - 0\)/g, 'x'),
      { instruction: ch === '1TC5' ? 'Écrire f(x) sous forme factorisée, par exemple -3(x+1)(x-4).' : 'Écrire la forme factorisée, par exemple 2(x+1)(x-3).' });
    q.answerType = 'factorisation';
    return q;
  },
_g4ParSom(ch, tier) {
    const L = this._g4L();
    const { a, al, be } = L._parabPick([1, -1, 2, -2]);
    const ext = a > 0 ? 'minimum' : 'maximum';
    return this.makeExact(ch, tier, 'Sommet lu sur une parabole',
      'Lire graphiquement le sommet d\'une parabole et l\'extremum associé',
      `La parabole ci-dessous représente une fonction polynôme du second degré $f$.\n${L._figParab(a, al, be)}Lire graphiquement les coordonnées du sommet $S$ de la parabole.`,
      `(${al};${be})`,
      'Le sommet est le point où la parabole change de sens : son point le plus bas si elle est tournée vers le haut, son point le plus haut sinon.',
      `La parabole est tournée vers ${a > 0 ? 'le haut' : 'le bas'} : cherche son point le plus ${a > 0 ? 'bas' : 'haut'}, puis lis son abscisse et son ordonnée.`,
      `La parabole est tournée vers ${a > 0 ? 'le haut' : 'le bas'} ; son point le plus ${a > 0 ? 'bas' : 'haut'} est $S(${al} ; ${be})$. La fonction $f$ admet donc un ${ext} égal à $${be}$, atteint en $x = ${al}$ ; la droite d'équation $x = ${al}$ est l'axe de symétrie de la parabole.`,
      { instruction: 'Saisir les coordonnées du sommet sous la forme (x ; y), par exemple (2;-3).' });
  }
});
window.MathsPremiereVoiesGenerators = window.MathsPremiereVoiesGenerators || {};
window.MathsPremiereVoiesGenerators._G4X = Object.assign({
'1TC5': { 1: ['_g4ParSom'], 2: ['_g4ParIneq'], 3: ['_g4ParFac'] }
}, window.MathsPremiereVoiesGenerators._G4X);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const essais = (...s) => Array.from({ length: 121 }, (_, i) => i / 2 - 30).concat(s);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1TC5() {
      const a = rnd(2, 5), r = rnd(1, 8), s = rnd(1, 8, [r]);
      return {
        type: 'equivalence', sujet: 'lire les racines', intro: `Soit $f(x) = ${a}(x - ${r})(x + ${s})$. ${nom()} résout l'équation $f(x) = 0$.`, fausse: 3, v: { xs: essais(r, -s, s) },
        lignes: [`$${a}(x - ${r})(x + ${s}) = 0$`, `$x - ${r} = 0$ ou $x + ${s} = 0$`, `$x = ${r}$ ou $x = ${s}$`],
        pourquoi: `$x + ${s} = 0$ donne $x = -${s}$ : la racine est l'opposé du nombre ajouté à $x$.`,
        correction: `Les racines sont $${r}$ et $-${s}$.`,
        demande: `Une racine est $${r}$. Quelle est l'autre ?`, reponse: -s, cible: String(-s),
        indice: 'Calcule $f$ pour chacune des racines annoncées.', indice2: 'Résous séparément chaque petite équation.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1TC5"] = "9ef482";
