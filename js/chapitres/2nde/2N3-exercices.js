// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures2nde.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
gen_2N3(tier) {
    const xq = this._lyX('2N3', tier, [1, 5, 1, 0][tier - 1]);
    if (xq) return xq;
    const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
    if (tier === 1) {
      const a = this.randInt(-9, 6);
      const b = a + this.randInt(1, 9);
      const kind = this.randInt(0, 5);
      let ineq;
      let ans;
      let d;
      if (kind <= 3) {
        const lc = kind % 2 === 0;
        const rc = kind >= 2;
        ineq = `${a} ${lc ? '\\le' : '<'} x ${rc ? '\\le' : '<'} ${b}`;
        ans = iv(lc, a, b, rc);
        d = [iv(!lc, a, b, rc), iv(lc, a, b, !rc), iv(!lc, a, b, !rc), iv(lc, b, a, rc)];
      } else if (kind === 4) {
        const lc = Math.random() < 0.5;
        ineq = `x ${lc ? '\\ge' : '>'} ${a}`;
        ans = iv(lc, a, '+\\infty', false);
        d = [iv(!lc, a, '+\\infty', false), iv(false, '-\\infty', a, lc), iv(false, '-\\infty', a, !lc)];
      } else {
        const rc = Math.random() < 0.5;
        ineq = `x ${rc ? '\\le' : '<'} ${b}`;
        ans = iv(false, '-\\infty', b, rc);
        d = [iv(false, '-\\infty', b, !rc), iv(rc, b, '+\\infty', false), iv(!rc, b, '+\\infty', false)];
      }
      return this.makeMcq('2N3', 1, 'Traduire une inégalité en intervalle',
        'Associer inégalités et crochets d\'un intervalle',
        `À quel intervalle appartient le réel $x$ si $${ineq}$ ?`,
        `$${ans}$`, d.map((s) => `$${s}$`),
        'Une inégalité large ($\\le$, $\\ge$) donne un crochet fermé ; une inégalité stricte ($<$, $>$) donne un crochet ouvert.',
        'Du côté de l\'infini, le crochet est toujours ouvert.',
        `$${ineq} \\iff x \\in ${ans}$.`
      );
    }
    if (tier === 2 && Math.random() < 0.6) {
      const kind = this.randInt(0, 2);
      if (kind === 0) {
        const a = this.randNonZero(-12, 12);
        let b = this.randNonZero(-12, 12);
        while (b === a) b = this.randNonZero(-12, 12);
        const dist = Math.abs(a - b);
        return this.makeMcq('2N3', 2, 'Distance entre deux réels',
          'Calculer $|a - b|$ comme une distance sur la droite graduée',
          `Calculer la distance entre les réels $${a}$ et $${b}$, c'est-à-dire $|${a} - ${this.paren(b)}|$.`,
          `$${dist}$`,
          [`$${Math.abs(a + b) === dist ? dist + 2 : Math.abs(a + b)}$`, `$${a - b === dist ? -dist : a - b}$`, `$${Math.abs(a) + Math.abs(b) === dist ? dist + 1 : Math.abs(a) + Math.abs(b)}$`, `$${dist + 1}$`],
          'La distance entre $a$ et $b$ vaut $|a - b|$, toujours positive.',
          `Calcule d'abord la différence $${a} - ${this.paren(b)}$, puis prends sa valeur absolue.`,
          `$|${a} - ${this.paren(b)}| = |${a - b}| = ${dist}$.`
        );
      }
      const c = this.randNonZero(-8, 8);
      const r = this.randInt(1, 9);
      const absx = `|x ${this.formatSign(-c)}|`;
      if (kind === 1) {
        const large = Math.random() < 0.5;
        const ans = iv(large, c - r, c + r, large);
        return this.makeMcq('2N3', 2, 'Valeur absolue et intervalle',
          'Interpréter $|x - c| \\le r$ comme une distance au centre $c$',
          `Quel est l'ensemble des réels $x$ tels que $${absx} ${large ? '\\le' : '<'} ${r}$ ?`,
          `$${ans}$`,
          [`$${iv(large, -c - r, -c + r, large)}$`, `$${iv(large, c - r, c + r, large).replace(/^./, large ? ']' : '[').replace(/.$/, large ? '[' : ']')}$`, `$${iv(large, -r, r, large)}$`, `$${iv(large, c, c + r, large)}$`],
          `$${absx}$ est la distance entre $x$ et $${c}$.`,
          `Les réels à distance ${large ? 'au plus' : 'strictement inférieure à'} ${r} de $${c}$ forment un intervalle centré en $${c}$.`,
          `$${absx} ${large ? '\\le' : '<'} ${r} \\iff ${c - r} ${large ? '\\le' : '<'} x ${large ? '\\le' : '<'} ${c + r}$, donc $x \\in ${ans}$.`
        );
      }
      const ans = `S = \\{${c - r} ; ${c + r}\\}`;
      return this._xa([`(${c - r};${c + r})`, 'Saisir les deux solutions dans l\'ordre croissant : (x1 ; x2).'], '2N3', 2, 'Équation avec valeur absolue',
        'Résoudre $|x - c| = r$ par la distance',
        `Résoudre dans $\\mathbb{R}$ l'équation $${absx} = ${r}$.`,
        `$${ans}$`,
        [`$S = \\{${-c - r} ; ${-c + r}\\}$`, `$S = \\{${c + r}\\}$`, `$S = \\{${-r} ; ${r}\\}$`, `$S = ${iv(true, c - r, c + r, true)}$`],
        `$${absx} = ${r}$ signifie que la distance entre $x$ et $${c}$ vaut ${r}.`,
        `Place-toi en $${c}$ et avance ou recule de ${r}.`,
        `Les deux réels à distance ${r} de $${c}$ sont $${c} - ${r} = ${c - r}$ et $${c} + ${r} = ${c + r}$. Donc $${ans}$.`
      );
    }
    if (tier === 3) {
      const kind = this.randInt(0, 2);
      const large = Math.random() < 0.5;
      const op = large ? '\\le' : '<';
      if (kind === 2) {
        const ctx = this.randChoice([['la longueur', 'L', 'mm'], ['la masse', 'm', 'g'], ['le diamètre', 'D', 'mm']]);
        const c10 = this.randInt(60, 300);
        const r10 = this.randInt(1, 9);
        const [cs, rs, low, high] = [c10, r10, c10 - r10, c10 + r10].map((v) => this.dec(v / 10));
        const ans = iv(true, low, high, true);
        return this.makeMcq('2N3', 3, 'Tolérance et valeur absolue',
          'Traduire une tolérance $|x - c| \\le r$ par un intervalle',
          `Une usine contrôle ${ctx[0]} $${ctx[1]}$ d'un produit, en ${ctx[2]}. Le produit est accepté lorsque $|${ctx[1]} - ${cs}| \\le ${rs}$. Quelles sont les valeurs acceptées pour $${ctx[1]}$ ?`,
          `$${ans}$`,
          [`$${iv(true, low, cs, true)}$`, `$${iv(true, cs, high, true)}$`, `$${iv(false, low, high, false)}$`, `$${iv(true, this.dec((c10 - 2 * r10) / 10), this.dec((c10 + 2 * r10) / 10), true)}$`, `$${iv(false, '-\\infty', low, true)} \\cup ${iv(true, high, '+\\infty', false)}$`],
          `$|${ctx[1]} - ${cs}|$ est la distance entre $${ctx[1]}$ et la valeur visée $${cs}$.`,
          `Les valeurs acceptées s'écartent d'au plus $${rs}$ de part et d'autre de $${cs}$, bornes comprises.`,
          `$|${ctx[1]} - ${cs}| \\le ${rs} \\iff ${cs} - ${rs} \\le ${ctx[1]} \\le ${cs} + ${rs}$, donc $${ctx[1]} \\in ${ans}$.`
        );
      }
      const c = this.randNonZero(-7, 7);
      const r = this.randInt(1, 8);
      const absAt = (t) => (t === 0 ? '|x|' : `|x ${this.formatSign(-t)}|`);
      const absx = absAt(c);
      if (kind === 0) {
        const I = iv(large, c - r, c + r, large);
        return this.makeMcq('2N3', 3, 'Traduire un intervalle par une valeur absolue',
          'Associer un intervalle à son centre et à son rayon',
          `Quelle inégalité caractérise l'appartenance du réel $x$ à l'intervalle $${I}$ ?`,
          `$${absx} ${op} ${r}$`,
          [`$${absAt(-c)} ${op} ${r}$`, `$${absx} ${op} ${2 * r}$`, `$${absAt(c - r)} ${op} ${r}$`, `$${absx} ${large ? '<' : '\\le'} ${r}$`, `$${absx} ${large ? '>' : '\\ge'} ${r}$`],
          'Le centre d\'un intervalle est la moyenne de ses bornes ; son rayon est la moitié de sa longueur.',
          `Ici, le centre vaut $\\dfrac{${c - r} + ${this.paren(c + r)}}{2}$. Regarde aussi si les bornes sont incluses.`,
          `Le centre vaut $\\dfrac{${c - r} + ${this.paren(c + r)}}{2} = ${c}$ et le rayon vaut $\\dfrac{${c + r} - ${this.paren(c - r)}}{2} = ${r}$. Donc $x \\in ${I} \\iff ${absx} ${op} ${r}$.`
        );
      }
      const absc = `|${c} - x|`;
      const ans = iv(large, c - r, c + r, large);
      return this.makeMcq('2N3', 3, 'Inéquation avec valeur absolue',
        'Résoudre $|c - x| \\le r$ par la distance au centre $c$',
        `Quel est l'ensemble des réels $x$ tels que $${absc} ${op} ${r}$ ?`,
        `$${ans}$`,
        [`$${iv(large, -c - r, -c + r, large)}$`, `$${iv(!large, c - r, c + r, !large)}$`, `$${iv(large, -r, r, large)}$`, `$${iv(large, c, c + r, large)}$`],
        'La distance entre deux réels ne dépend pas de leur ordre : $|c - x| = |x - c|$.',
        `On cherche les réels à distance ${large ? 'au plus' : 'strictement inférieure à'} $${r}$ de $${c}$, qui est le centre de l'intervalle.`,
        `$${absc} = ${absx}$ et $${absx} ${op} ${r} \\iff ${c} - ${r} ${op} x ${op} ${c} + ${r}$, donc $x \\in ${ans}$.`
      );
    }
    const a = this.randInt(-9, 2);
    const c = a + this.randInt(1, 5);
    const b = c + this.randInt(1, 5);
    const d = b + this.randInt(1, 6);
    const l1 = Math.random() < 0.5;
    const r1 = Math.random() < 0.5;
    const l2 = Math.random() < 0.5;
    const r2 = Math.random() < 0.5;
    const infinite = Math.random() < 0.3;
    let I;
    let J;
    let inter;
    let union;
    if (infinite) {
      I = iv(false, '-\\infty', b, r1);
      J = iv(l2, c, '+\\infty', false);
      inter = iv(l2, c, b, r1);
      union = '\\mathbb{R}';
    } else {
      I = iv(l1, a, b, r1);
      J = iv(l2, c, d, r2);
      inter = iv(l2, c, b, r1);
      union = iv(l1, a, d, r2);
    }
    const askInter = Math.random() < 0.55;
    const ans = askInter ? inter : union;
    const dist = askInter
      ? [iv(!l2, c, b, !r1), union, iv(l2, c, b, !r1), iv(!l2, c, b, r1), infinite ? '\\emptyset' : iv(l1, a, c, !l2)]
      : [inter, infinite ? iv(false, '-\\infty', c, !l2) + ' \\cup ' + iv(r1 ? false : true, b, '+\\infty', false) : iv(!l1, a, d, !r2), infinite ? iv(l2, c, b, r1).replace(/./, ']') : iv(l1, a, d, !r2), infinite ? '\\emptyset' : iv(!l1, a, d, r2)];
    return this.makeMcq('2N3', 2, askInter ? 'Intersection d\'intervalles' : 'Réunion d\'intervalles',
      'Déterminer intersection et réunion d\'intervalles',
      `On donne $I = ${I}$ et $J = ${J}$. Déterminer $I ${askInter ? '\\cap' : '\\cup'} J$.`,
      `$${ans}$`, dist.map((s) => `$${s}$`),
      askInter
        ? 'Représente $I$ et $J$ sur une même droite graduée, puis repère la zone colorée deux fois.'
        : 'Représente $I$ et $J$ sur une même droite graduée, puis repère toute la zone colorée au moins une fois.',
      askInter ? 'L\'intersection contient les réels appartenant aux DEUX intervalles à la fois.' : 'La réunion contient les réels appartenant à AU MOINS un des deux intervalles.',
      `Sur la droite graduée, $I = ${I}$ et $J = ${J}$ se chevauchent entre $${c}$ et $${b}$. Donc $I ${askInter ? '\\cap' : '\\cup'} J = ${ans}$.`
    );
  },
_2N5_int(x) {
    const [i, d] = this.dec(x, 2).split('{,}');
    const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
    return d ? `${g}{,}${d}` : g;
  },
_x2N3ent() {
    const a = this.randInt(-9, 5);
    const b = a + this.randInt(2, 9);
    const lc = Math.random() < 0.5;
    const rc = Math.random() < 0.5;
    let cnt = 0;
    for (let x = a; x <= b; x++) if ((x > a || lc) && (x < b || rc)) cnt++;
    const I = this._2nd_iv(lc, a, b, rc);
    return this.makeExact('2N3', 1, 'Entiers d\'un intervalle',
      'Déterminer si un nombre appartient à un intervalle',
      `Combien de nombres entiers relatifs appartiennent à l'intervalle $I = ${I}$ ?`,
      String(cnt),
      'Un crochet tourné vers l\'intérieur inclut la borne, un crochet tourné vers l\'extérieur l\'exclut.',
      `Liste les entiers de $${a}$ à $${b}$, puis retire les bornes exclues.`,
      `De $${a}$ à $${b}$ il y a $${b - a + 1}$ entiers. ${lc ? `$${a}$ est inclus` : `$${a}$ est exclu`} et ${rc ? `$${b}$ est inclus` : `$${b}$ est exclu`}, donc $I$ contient $${cnt}$ entiers.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2N3cr(tier) {
    const a = this.randInt(-9, 6);
    const b = a + (tier >= 3 ? this.randInt(1, 11) : 2 * this.randInt(1, 6));
    const c = (a + b) / 2;
    const r = (b - a) / 2;
    const large = Math.random() < 0.6;
    const I = this._2nd_iv(large, a, b, large);
    return this.makeExact('2N3', tier, 'Centre et rayon d\'un intervalle',
      'Caractériser un intervalle par $|x - c| \\le r$',
      `Déterminer les réels $c$ et $r$ tels que : $x \\in ${I} \\iff |x - c| ${large ? '\\le' : '<'} r$. Saisir $(c ; r)$.`,
      `(${this._xd(c)};${this._xd(r)})`,
      '$|x - c|$ est la distance entre $x$ et $c$ : $c$ est le centre de l\'intervalle.',
      'Le centre est la moyenne des bornes ; le rayon est la moitié de la longueur.',
      `$c = \\dfrac{${a} + ${this.paren(b)}}{2} = ${this.dec(c)}$ et $r = \\dfrac{${b} - ${this.paren(a)}}{2} = ${this.dec(r)}$. On a bien $${I} = ${large ? '[' : ']'}${this.dec(c)} - ${this.dec(r)} ; ${this.dec(c)} + ${this.dec(r)}${large ? ']' : '['}$ (bornes ${large ? 'incluses' : 'exclues'}).`,
      { instruction: 'Saisir (c ; r), par exemple (1,5;4).' });
  },
_x2N3sqrt() {
    let N = this.randInt(2, 99);
    while (Number.isInteger(Math.sqrt(N))) N = this.randInt(2, 99);
    let k = Math.floor(Math.sqrt(N * 100));
    while (k * k > N * 100) k--;
    while ((k + 1) * (k + 1) <= N * 100) k++;
    const e = Math.floor(Math.sqrt(N));
    return this.makeExact('2N3', 3, 'Encadrement d\'une racine carrée (balayage)',
      'Encadrer $\\sqrt{N}$ d\'amplitude $0{,}1$ en comparant des carrés',
      `On cherche le décimal $a$, avec un chiffre après la virgule, tel que $a \\le \\sqrt{${N}} < a + 0{,}1$. Donner $a$.`,
      this._xd(k / 10),
      `Commence par encadrer $\\sqrt{${N}}$ entre deux entiers consécutifs.`,
      `Pour $a \\ge 0$ : $a \\le \\sqrt{${N}} \\iff a^2 \\le ${N}$. Teste $${e}{,}1$, $${e}{,}2$, … (balayage).`,
      `$${e}^2 = ${e * e} \\le ${N} < ${(e + 1) ** 2} = ${e + 1}^2$. Puis $${this.dec(k / 10)}^2 = ${this.dec((k * k) / 100)} \\le ${N} < ${this.dec(((k + 1) * (k + 1)) / 100)} = ${this.dec((k + 1) / 10)}^2$, donc $${this.dec(k / 10)} \\le \\sqrt{${N}} < ${this.dec((k + 1) / 10)}$ et $a = ${this.dec(k / 10)}$.`,
      { instruction: 'Saisir un nombre décimal, par exemple 4,7.' });
  },
_x2N3syn() {
    const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
    const c = this.randNonZero(-6, 6);
    const r = this.randInt(3, 8);
    const s = c - r + this.randInt(1, 2 * r - 1);
    const large = Math.random() < 0.5;
    const up = Math.random() < 0.5;
    const strict = Math.random() < 0.5;
    const absx = `|x ${this.formatSign(-c)}|`;
    const op = large ? '\\le' : '<';
    const opS = up ? (strict ? '>' : '\\ge') : (strict ? '<' : '\\le');
    const centre = iv(large, c - r, c + r, large);
    const demi = up ? iv(!strict, s, '+\\infty', false) : iv(false, '-\\infty', s, !strict);
    const res = up ? iv(!strict, s, c + r, large) : iv(large, c - r, s, !strict);
    let cnt = 0;
    for (let x = c - r; x <= c + r; x++) {
      const inC = large ? Math.abs(x - c) <= r : Math.abs(x - c) < r;
      const inD = up ? (strict ? x > s : x >= s) : (strict ? x < s : x <= s);
      if (inC && inD) cnt++;
    }
    return this.makeExact('2N3', 4, 'Deux conditions sur un réel',
      'Traduire des conditions par des intervalles et les combiner',
      `Un réel $x$ vérifie à la fois $${absx} ${op} ${r}$ et $x ${opS} ${s}$. Combien de nombres entiers vérifient ces deux conditions ?`,
      String(cnt),
      'Traduis chaque condition par un intervalle, puis cherche l\'intersection des deux intervalles.',
      `$${absx} ${op} ${r}$ signifie que $x$ est à une distance de $${c}$ ${large ? 'inférieure ou égale' : 'strictement inférieure'} à $${r}$ : écris l'intervalle correspondant.`,
      `La première condition équivaut à $x \\in ${centre}$ et la seconde à $x \\in ${demi}$. L'intersection de ces deux intervalles est $${res}$, qui contient $${cnt}$ entier${cnt > 1 ? 's' : ''}.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2N3deux() {
    const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
    const lo = this.randInt(-7, 3);
    const hi = lo + this.randInt(2, 8);
    const a = this.randInt(2, 5);
    const b = this.randNonZero(-9, 9);
    const e = this.randChoice([-5, -4, -3, -2, 2, 3, 4, 5]);
    const f = this.randNonZero(-9, 9);
    const lgHi = Math.random() < 0.5;
    const lgLo = Math.random() < 0.5;
    const opHi = lgHi ? '\\le' : '<';
    const opLo = lgLo ? '\\ge' : '>';
    const opE = e > 0 ? opLo : (lgLo ? '\\le' : '<');
    const e1 = this.poly([[a, 'x'], [b, '']]);
    const e2 = this.poly([[e, 'x'], [f, '']]);
    const ans = iv(lgLo, lo, hi, lgHi);
    return this.makeMcq('2N3', 4, 'Deux inéquations à la fois',
      'Résoudre deux inéquations et combiner leurs ensembles de solutions',
      `Déterminer l'ensemble des réels $x$ vérifiant à la fois $${e1} ${opHi} ${a * hi + b}$ et $${e2} ${opE} ${e * lo + f}$.`,
      `$${ans}$`,
      [iv(!lgLo, lo, hi, lgHi), iv(lgLo, lo, hi, !lgHi), iv(!lgLo, lo, hi, !lgHi), iv(false, '-\\infty', lo, !lgLo), iv(!lgHi, hi, '+\\infty', false), '\\emptyset'].map((s) => `$${s}$`),
      'Résous chaque inéquation séparément, puis cherche les réels qui vérifient les deux résultats.',
      `La première inéquation équivaut à $${this.coefStr(a, 'x')} ${opHi} ${a * hi}$. Dans la seconde, regarde le signe du nombre par lequel tu divises.`,
      `$${e1} ${opHi} ${a * hi + b} \\iff ${this.coefStr(a, 'x')} ${opHi} ${a * hi} \\iff x ${opHi} ${hi}$. De plus, $${e2} ${opE} ${e * lo + f} \\iff ${this.coefStr(e, 'x')} ${opE} ${e * lo} \\iff x ${opLo} ${lo}$${e < 0 ? ` (on divise par $${e}$, négatif : le sens de l'inégalité change)` : ''}. Donc $S = ${ans}$.`
    );
  },
_x2N3cnt() {
    const a = this.randInt(-9, 0);
    const c = a + this.randInt(1, 5);
    const b = c + this.randInt(1, 6);
    const d = b + this.randInt(1, 6);
    const [l1, r1, l2, r2] = [0, 0, 0, 0].map(() => Math.random() < 0.5);
    const askInter = Math.random() < 0.6;
    const inI = (x) => (x > a || (x === a && l1)) && (x < b || (x === b && r1));
    const inJ = (x) => (x > c || (x === c && l2)) && (x < d || (x === d && r2));
    let cnt = 0;
    for (let x = a; x <= d; x++) if (askInter ? inI(x) && inJ(x) : inI(x) || inJ(x)) cnt++;
    const I = this._2nd_iv(l1, a, b, r1);
    const J = this._2nd_iv(l2, c, d, r2);
    const res = askInter ? this._2nd_iv(l2, c, b, r1) : this._2nd_iv(l1, a, d, r2);
    return this.makeExact('2N3', 4, askInter ? 'Entiers d\'une intersection d\'intervalles' : 'Entiers d\'une réunion d\'intervalles',
      'Déterminer intersection et réunion d\'intervalles',
      `On donne $I = ${I}$ et $J = ${J}$. Combien de nombres entiers appartiennent à $I ${askInter ? '\\cap' : '\\cup'} J$ ?`,
      String(cnt),
      askInter ? 'Un réel est dans $I \\cap J$ s\'il est à la fois dans $I$ et dans $J$.' : 'Un réel est dans $I \\cup J$ s\'il est dans $I$ ou dans $J$ (au moins l\'un des deux).',
      `Écris d'abord $I ${askInter ? '\\cap' : '\\cup'} J$ sous forme d'intervalle, puis compte ses entiers.`,
      `Sur une droite graduée : $I ${askInter ? '\\cap' : '\\cup'} J = ${res}$. Cet intervalle contient $${cnt}$ entiers.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x2N3sig(tier) {
    const e = this.randInt(-3, 4);
    const k = this.randChoice([2, 3]);
    let m;
    do { m = this.randInt(100000, 999999); } while (m % 10 ** (6 - k) === 5 * 10 ** (5 - k));
    const x = m * 10 ** (e - 5);
    const ord = e;
    const mr = Math.round(m / 10 ** (6 - k)) * 10 ** (6 - k);
    const r = e <= 5 ? mr / 10 ** (5 - e) : mr * 10 ** (e - 5);
    const D = Math.max(0, -(ord - k + 1));
    const ctx = this.randChoice(['une masse (en g)', 'une longueur (en m)', 'une durée (en s)', 'un volume (en L)']);
    return this.makeExact('2N3', tier, 'Arrondi et chiffres significatifs',
      'Arrondir en donnant un nombre de chiffres significatifs adapté',
      `Un calcul donne ${ctx} : $${Number.isInteger(Math.round(x * 1e9) / 1e9) ? this._2N5_int(Math.round(x)) : this.dec(x, 9)}$. Arrondir ce résultat à ${k} chiffres significatifs.`,
      this._xd(r, D),
      'Les chiffres significatifs se comptent à partir du premier chiffre non nul.',
      `Repère le ${k === 2 ? 'deuxième' : 'troisième'} chiffre significatif, puis regarde le suivant pour arrondir.`,
      `Les ${k} premiers chiffres significatifs, après arrondi, donnent $${this.dec(r, D)}$.`,
      { instruction: 'Saisir la valeur arrondie (virgule décimale), par exemple 0,0347.' });
  },
_x2N3cmpDiff() {
    let a, b, c, d;
    do {
      [a, b, c, d] = [this.randInt(1, 12), this.randInt(2, 12), this.randInt(1, 12), this.randInt(2, 12)];
    } while (a * d === b * c || b === d || this.gcd(a, b) !== 1 || this.gcd(c, d) !== 1);
    return this.makeExact('2N3', 2, 'Comparer par la différence',
      'Comparer deux nombres en étudiant le signe de leur différence',
      `On pose $A = \\dfrac{${a}}{${b}}$ et $B = \\dfrac{${c}}{${d}}$. Calculer $A - B$ (fraction irréductible) ; on en déduira lequel est le plus grand.`,
      this._xf(a * d - b * c, b * d),
      'Réduis les deux fractions au même dénominateur.',
      'Le signe de $A - B$ indique lequel des deux nombres est le plus grand.',
      `$A - B = \\dfrac{${a * d} - ${b * c}}{${b * d}} = ${this.frac(a * d - b * c, b * d)}$, ${a * d - b * c > 0 ? 'positif : $A > B$' : 'négatif : $A < B$'}.`,
      { instruction: 'Saisir une fraction irréductible, par exemple -7/12.' });
  },
_x2N3som() {
    const a = this.randInt(-9, 6);
    const b = a + this.randInt(1, 8);
    let c, d;
    do {
      c = this.randInt(-9, 6);
      d = c + this.randInt(1, 8);
    } while (c === 0 || d === 0);
    const op = Math.random() < 0.35 ? '<' : '\\le';
    const kind = this.randInt(0, 2);
    const k = this.randInt(2, 4);
    const expr = kind === 0 ? 'x + y' : kind === 1 ? `x + ${k}y` : 'x - y';
    const [m, n] = kind === 0 ? [a + c, b + d] : kind === 1 ? [a + k * c, b + k * d] : [a - d, b - c];
    const yLow = kind === 0 ? c : kind === 1 ? k * c : -d;
    const yHigh = kind === 0 ? d : kind === 1 ? k * d : -c;
    const hint2 = kind === 0
      ? `Additionne membre à membre : commence par la borne inférieure, $${a} + ${this.paren(c)}$.`
      : kind === 1
        ? `Multiplie d'abord l'encadrement de $y$ par $${k}$, qui est positif : le sens est conservé.`
        : 'Multiplie d\'abord l\'encadrement de $y$ par $-1$ pour obtenir celui de $-y$ : le sens change.';
    const prep = kind === 0 ? '' : kind === 1
      ? `En multipliant par $${k} > 0$ : $${yLow} ${op} ${k}y ${op} ${yHigh}$. `
      : `En multipliant par $-1$ (le sens change) : $${yLow} ${op} -y ${op} ${yHigh}$. `;
    return this.makeExact('2N3', 2, 'Somme d\'inégalités',
      'Encadrer une somme à partir de deux encadrements',
      `On sait que $${a} ${op} x ${op} ${b}$ et $${c} ${op} y ${op} ${d}$. En additionnant des inégalités de même sens, déterminer les réels $m$ et $n$ tels que $m ${op} ${expr} ${op} n$. Saisir $(m ; n)$.`,
      `(${m};${n})`,
      'On peut additionner membre à membre deux inégalités de même sens, mais on ne peut pas les soustraire.',
      hint2,
      `${prep}En additionnant membre à membre : $${a} + ${this.paren(yLow)} ${op} ${expr} ${op} ${b} + ${this.paren(yHigh)}$, soit $${m} ${op} ${expr} ${op} ${n}$. Donc $(m ; n) = (${m} ; ${n})$.`,
      { instruction: 'Saisir (m ; n), par exemple (-3;7).' });
  },
_x2N3ext() {
    const iv = (lc, a, b, rc) => this._2nd_iv(lc, a, b, rc);
    const c = this.randNonZero(-7, 7);
    const r = this.randInt(1, 8);
    const absx = `|x ${this.formatSign(-c)}|`;
    const large = Math.random() < 0.5;
    const op = large ? '\\ge' : '>';
    const ans = `${iv(false, '-\\infty', c - r, large)} \\cup ${iv(large, c + r, '+\\infty', false)}`;
    return this.makeMcq('2N3', 4, 'Pour aller plus loin : inéquation avec valeur absolue',
      'Résoudre $|x - c| > r$ : réunion de deux intervalles',
      `*Pour aller plus loin.* Quel est l'ensemble des solutions de l'inéquation $${absx} ${op} ${r}$ ?`,
      `$${ans}$`,
      [`$${iv(large, c - r, c + r, large)}$`, `$${iv(false, '-\\infty', -c - r, large)} \\cup ${iv(large, -c + r, '+\\infty', false)}$`, `$${iv(false, '-\\infty', c - r, !large)} \\cup ${iv(!large, c + r, '+\\infty', false)}$`, `$${iv(large, c + r, '+\\infty', false)}$`],
      `$${absx}$ est la distance entre $x$ et $${c}$.`,
      `On cherche les réels ${large ? 'à distance au moins' : 'à distance strictement supérieure à'} ${r} de $${c}$ : ils sont « à l'extérieur ».`,
      `$${absx} ${op} ${r} \\iff x ${large ? '\\le' : '<'} ${c - r}$ ou $x ${op} ${c + r}$. Donc $S = ${ans}$.`
    );
  },
_x2N3cmpQuot() {
    let B, r, A;
    do {
      B = this.randChoice([20, 25, 40, 50, 80, 120, 150, 200]);
      r = this.randChoice([0.5, 0.75, 1.2, 1.25, 1.5, 2, 2.5, 3, 0.8, 0.4]);
      A = B * r;
    } while (!Number.isInteger(A));
    const ctx = this.randChoice([['Le prix d\'un vélo électrique', 'celui d\'un modèle de référence'], ['La population d\'une ville', 'celle d\'une ville voisine'], ['La distance d\'un trajet', 'celle d\'un trajet de référence']]);
    return this.makeExact('2N3', 2, 'Comparer par le quotient',
      'Comparer deux quantités positives par leur rapport',
      `${ctx[0]} vaut $A = ${A}$ et ${ctx[1]} vaut $B = ${B}$. Calculer le rapport $\\dfrac{A}{B}$.`,
      this._xd(r),
      'Pour deux nombres strictement positifs, on compare leur quotient à 1.',
      `Calcule $${A} \\div ${B}$.`,
      `$\\dfrac{A}{B} = ${A} \\div ${B} = ${this.dec(r)}$ : ${r > 1 ? `$A$ vaut $${this.dec(r)}$ fois $B$, donc $A > B$` : r < 1 ? `$A$ ne représente que $${this.dec(r)}$ fois $B$, donc $A < B$` : '$A = B$'}.`,
      { instruction: 'Saisir un nombre décimal, par exemple 1,25.' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'2N3': { 1: ['_x2N3ent', '_x2N3sig'], 2: ['_x2N3cr', '_x2N3cmpDiff', '_x2N3cmpQuot', '_x2N3som', '_x2N3sig'], 3: ['_x2N3sqrt', '_x2N3cr'], 4: ['_x2N3syn', '_x2N3deux', '_x2N3cnt', '_x2N3ext'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_2N3() {
      const a = rnd(1, 8), b = a + rnd(2, 9), c = rnd(1, 9, [b - a]);
      return {
        type: 'calcul', sujet: 'valeur absolue', intro: `Voici le calcul ${de(nom())}.`, fausse: 3,
        lignes: [`$|${a} - ${b}| + ${c}$`, `$= |${a - b}| + ${c}$`, `$= ${a - b} + ${c}$`, `$= ${a - b + c}$`],
        pourquoi: `Une valeur absolue est une distance, donc un nombre positif : $|${a - b}| = ${b - a}$.`,
        correction: `$|${a - b}| + ${c} = ${b - a} + ${c} = ${b - a + c}$.`,
        demande: 'Quel est le résultat juste ?', reponse: b - a + c,
        indice: 'Que mesure $|a - b|$ sur la droite graduée ?', indice2: 'Une distance peut-elle être négative ?'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["2N3"] = "bd01ca";
