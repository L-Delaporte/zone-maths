// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate6N7(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const F = (n, d) => `\\frac{${n}}{${d}}`;
      const mk = (o) => this._6qB('6N7', t, Object.assign({ placeholder: 'Ex : 7/6' }, o));
      const irr = 'Donner le résultat sous forme de fraction simplifiée au maximum (ou d\'un nombre entier).';
      const res = (n, d) => { const [a, b] = this.simplifyFraction(n, d); return b === 1 ? `${a}` : F(a, b); };
      const simpStep = (n, d) => { const [a, b] = this.simplifyFraction(n, d); return (a === n) ? '' : ` = ${b === 1 ? a : F(a, b)}`; };
      if (t === 1) {
        const sub = this.randChoice(['add_same', 'sub_same', 'of_qty', 'mult_int']);
        if (sub === 'add_same' || sub === 'sub_same') {
          const d = this.randInt(3, 15);
          let a = this.randInt(1, d + 5), b = this.randInt(1, d + 5);
          if (sub === 'sub_same') { if (a < b) [a, b] = [b, a]; if (a === b) a++; }
          const n = sub === 'add_same' ? a + b : a - b;
          const op = sub === 'add_same' ? '+' : '-';
          return mk({
            title: sub === 'add_same' ? 'Additionner des fractions de même dénominateur' : 'Soustraire des fractions de même dénominateur',
            statement: `Calculer :\n$$${F(a, d)} ${op} ${F(b, d)}$$\n${irr}`,
            type: 'exact', answer: this._6fracAns(n, d),
            hint1: 'Quand les dénominateurs sont égaux, on garde le dénominateur et on calcule avec les numérateurs.',
            hint2: `Rappel : $\\frac{a}{d} ${op} \\frac{b}{d} = \\frac{a ${op} b}{d}$ ; pense ensuite à simplifier la fraction obtenue.`,
            solution: `$$${F(a, d)} ${op} ${F(b, d)} = ${F(`${a} ${op} ${b}`, d)} = ${F(n, d)}${simpStep(n, d)}$$`,
            _v: { k: '6N7.addsame', a, b, d, op }
          });
        }
        if (sub === 'of_qty') {
          let a, b;
          do { b = this.randInt(2, 10); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
          const N = b * this.randInt(2, 15);
          return mk({
            title: 'Prendre une fraction d\'une quantité',
            statement: `Calculer $${F(a, b)}$ de $${N}$.`,
            type: 'exact', answer: String(N / b * a), placeholder: 'Ex : 12',
            hint1: `Prendre $${F(a, b)}$ de $${N}$, c'est calculer $${F(a, b)} \\times ${N}$ : on peut diviser $${N}$ par $${b}$ puis multiplier par $${a}$.`,
            hint2: 'Rappel : prendre une fraction $\\frac{a}{b}$ d\'une quantité, c\'est partager cette quantité en $b$ parts égales, puis prendre $a$ de ces parts.',
            solution: `$$${F(a, b)} \\times ${N} = (${N} \\div ${b}) \\times ${a} = ${N / b} \\times ${a} = ${N / b * a}$$`,
            _v: { k: '6N7.ofqty', a, b, N }
          });
        }
        const d = this.randInt(2, 12), a = this.randInt(1, d + 3), k = this.randInt(2, 9);
        return mk({
          title: 'Multiplier une fraction par un entier',
          statement: `Calculer :\n$$${k} \\times ${F(a, d)}$$\n${irr}`,
          type: 'exact', answer: this._6fracAns(k * a, d),
          hint1: 'Pour multiplier une fraction par un entier, on multiplie le numérateur par cet entier et on garde le dénominateur.',
          hint2: 'Rappel : $k \\times \\frac{a}{d} = \\frac{k \\times a}{d}$ ; on simplifie ensuite si possible.',
          solution: `$$${k} \\times ${F(a, d)} = ${F(`${k} \\times ${a}`, d)} = ${F(k * a, d)}${simpStep(k * a, d)}$$`,
          _v: { k: '6N7.multint', kk: k, a, d }
        });
      }
      if (t === 2) {
        const sub = this.randChoice(['add_mult', 'sub_mult', 'ctx_qty', 'int_plus']);
        if (sub === 'add_mult' || sub === 'sub_mult') {
          const b = this.randInt(2, 8), k = this.randInt(2, 5);
          const a = this.randInt(1, 2 * b);
          let c = this.randInt(1, 2 * b * k);
          if (sub === 'sub_mult' && c >= a * k) c = this.randInt(1, a * k - 1 || 1);
          if (sub === 'sub_mult' && c >= a * k) return this.generate6N7(2, mastery);
          const op = sub === 'add_mult' ? '+' : '-';
          const n = sub === 'add_mult' ? a * k + c : a * k - c;
          return mk({
            title: 'Fractions de dénominateurs multiples',
            statement: `Calculer :\n$$${F(a, b)} ${op} ${F(c, b * k)}$$\n${irr}`,
            type: 'exact', answer: this._6fracAns(n, b * k),
            hint1: `$${b * k}$ est un multiple de $${b}$ : écris $${F(a, b)}$ avec le dénominateur $${b * k}$.`,
            hint2: 'Rappel : on ne change pas une fraction en multipliant son numérateur et son dénominateur par un même nombre non nul.',
            solution: `Étape 1 : on écrit $${F(a, b)}$ avec le dénominateur $${b * k}$ : $${F(a, b)} = ${F(`${a} \\times ${k}`, `${b} \\times ${k}`)} = ${F(a * k, b * k)}$.\nÉtape 2 : $${F(a * k, b * k)} ${op} ${F(c, b * k)} = ${F(`${a * k} ${op} ${c}`, b * k)} = ${F(n, b * k)}${simpStep(n, b * k)}$.\nLe résultat est $${res(n, b * k)}$.`,
            _v: { k: '6N7.addmult', a, b, c, kk: k, op }
          });
        }
        if (sub === 'ctx_qty') {
          let a, b;
          do { b = this.randChoice([2, 3, 4, 5, 6, 8, 10]); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
          const ctxs = [
            ['Un collège compte', 'élèves', 'sont demi-pensionnaires', 'Combien d\'élèves sont demi-pensionnaires ?'],
            ['Une bibliothèque possède', 'livres', 'sont des romans', 'Combien de romans possède-t-elle ?'],
            ['Un club de sport a', 'adhérents', 'pratiquent le football', 'Combien d\'adhérents pratiquent le football ?'],
            ['Un verger contient', 'arbres', 'sont des pommiers', 'Combien y a-t-il de pommiers ?']
          ];
          const [intro, unit, what, ask] = this.randChoice(ctxs);
          const N = b * this.randInt(5, 60);
          return mk({
            title: 'Problème : fraction d\'une quantité',
            statement: `${intro} $${N}$ ${unit}. Les $${F(a, b)}$ d'entre eux ${what}.\n**${ask}**`,
            type: 'exact', answer: String(N / b * a), placeholder: 'Ex : 120',
            hint1: `Il faut calculer $${F(a, b)}$ de $${N}$.`,
            hint2: 'Rappel : prendre $\\frac{a}{b}$ d\'une quantité, c\'est la diviser par $b$ (une part) puis multiplier le résultat par $a$.',
            solution: `Étape 1 : une part : $${N} \\div ${b} = ${N / b}$.\nÉtape 2 : $${a}$ part${a > 1 ? 's' : ''} : $${N / b} \\times ${a} = ${N / b * a}$.\nLa réponse est $${N / b * a}$ ${unit}.`,
            skill: 'Résoudre',
            _v: { k: '6N7.ofqty', a, b, N }
          });
        }
        let a, b;
        do { b = this.randInt(2, 12); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
        const n = this.randInt(1, 9);
        const left = Math.random() < 0.5;
        return mk({
          title: 'Somme d\'un entier et d\'une fraction',
          statement: `Calculer :\n$$${left ? `${n} + ${F(a, b)}` : `${F(a, b)} + ${n}`}$$\n${irr}`,
          type: 'exact', answer: this._6fracAns(n * b + a, b),
          hint1: `Écris l'entier $${n}$ sous forme de fraction de dénominateur $${b}$.`,
          hint2: 'Rappel : un entier $n$ s\'écrit $\\frac{n \\times b}{b}$ ; on additionne ensuite les numérateurs en gardant le dénominateur.',
          solution: `$$${left ? `${n} + ${F(a, b)}` : `${F(a, b)} + ${n}`} = ${left ? `${F(n * b, b)} + ${F(a, b)}` : `${F(a, b)} + ${F(n * b, b)}`} = ${F(n * b + a, b)}$$`,
          _v: { k: '6N7.intplus', n, a, b }
        });
      }
      if (t === 3) {
        const sub = this.randChoice(['three', 'remaining', 'missing', 'reverse']);
        if (sub === 'three') {
          const b = this.randInt(2, 5), k = this.randInt(2, 4), D = b * k;
          const a = this.randInt(1, 2 * b), c = this.randInt(1, D);
          const e = this.randInt(1, a * k + c - 1);
          const n = a * k + c - e;
          return mk({
            title: 'Enchaîner additions et soustractions de fractions',
            statement: `Calculer :\n$$${F(a, b)} + ${F(c, D)} - ${F(e, D)}$$\n${irr}`,
            type: 'exact', answer: this._6fracAns(n, D),
            hint1: `Mets toutes les fractions au dénominateur $${D}$.`,
            hint2: 'Rappel : on ne change pas une fraction en multipliant son numérateur et son dénominateur par un même nombre ; on calcule ensuite de gauche à droite.',
            solution: `Étape 1 : $${F(a, b)} = ${F(`${a} \\times ${k}`, `${b} \\times ${k}`)} = ${F(a * k, D)}$.\nÉtape 2 : $${F(a * k, D)} + ${F(c, D)} - ${F(e, D)} = ${F(`${a * k} + ${c} - ${e}`, D)} = ${F(n, D)}${simpStep(n, D)}$.\nLe résultat est $${res(n, D)}$.`,
            _v: { k: '6N7.three', a, b, c, e, D }
          });
        }
        if (sub === 'remaining') {
          const b = this.randChoice([2, 3, 4, 5]), k = this.randChoice([2, 3, 4]), D = b * k;
          const a = this.randInt(1, b - 1);
          const c = this.randInt(1, D - a * k - 1 > 0 ? D - a * k - 1 : 1);
          if (a * k + c >= D) return this.generate6N7(3, mastery);
          const name = this.randChoice(['Camille', 'Sacha', 'Nora', 'Timéo', 'Rose', 'Adam']);
          const items = this.randChoice([['son argent de poche', 'un livre', 'une place de cinéma'], ['son temps libre', 'la lecture', 'le sport'], ['sa journée de randonnée', 'la montée', 'la pause du midi']]);
          const n = D - a * k - c;
          return mk({
            title: 'Problème : fraction restante',
            statement: `${name} consacre $${F(a, b)}$ de ${items[0]} à ${items[1]} et $${F(c, D)}$ à ${items[2]}.\n**Quelle fraction de ${items[0]} reste-t-il ?** ${irr}`,
            type: 'exact', answer: this._6fracAns(n, D),
            hint1: `Le tout correspond à $1 = ${F(D, D)}$.`,
            hint2: 'Rappel : pour additionner des fractions, on les écrit avec le même dénominateur ; la fraction restante est l\'écart entre 1 et la fraction utilisée.',
            solution: `Fraction utilisée : $${F(a * k, D)} + ${F(c, D)} = ${F(a * k + c, D)}$.\nFraction restante : $${F(D, D)} - ${F(a * k + c, D)} = ${F(n, D)}${simpStep(n, D)}$.`,
            skill: 'Résoudre',
            _v: { k: '6N7.remaining', a, b, c, D }
          });
        }
        if (sub === 'missing') {
          const b = this.randInt(2, 6), k = this.randInt(2, 4), D = b * k;
          const a = this.randInt(1, 2 * b), x = this.randInt(1, 2 * D);
          return mk({
            title: 'Égalité à compléter',
            statement: `Compléter :\n$$${F(a, b)} + ${F('\\square', D)} = ${F(a * k + x, D)}$$`,
            type: 'exact', answer: String(x), placeholder: 'Ex : 5',
            hint1: `Écris $${F(a, b)}$ avec le dénominateur $${D}$.`,
            hint2: 'Rappel : pour additionner deux fractions de même dénominateur, on additionne les numérateurs : le numérateur manquant est donc une différence.',
            solution: `$${F(a, b)} = ${F(a * k, D)}$ et $${a * k + x} - ${a * k} = ${x}$, donc le nombre manquant est $${x}$.`,
            skill: 'Raisonner',
            _v: { k: '6N7.missing', a, b, D, total: a * k + x }
          });
        }
        let a, b;
        do { b = this.randInt(2, 9); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
        const u = this.randInt(2, 25);
        return mk({
          title: 'Retrouver le tout à partir d\'une fraction',
          statement: `${a > 1 ? 'Les ' : ''}$${F(a, b)}$ d'un nombre ${a > 1 ? 'valent' : 'vaut'} $${a * u}$.\n**Quel est ce nombre ?**`,
          type: 'exact', answer: String(b * u), placeholder: 'Ex : 40',
          hint1: a > 1 ? `$${a}$ parts sur $${b}$ valent $${a * u}$ : combien vaut une part ?` : `Une part sur $${b}$ vaut $${a * u}$ : combien de parts faut-il pour obtenir le nombre entier ?`,
          hint2: `Rappel : $${F(a, b)}$ d'un nombre, ${a > 1 ? 'ce sont' : 'c\'est'} $${a}$ part${a > 1 ? 's' : ''} parmi $${b}$ parts égales ; le nombre entier correspond aux $${b}$ parts.`,
          solution: `Étape 1 : ${a > 1 ? `$${a}$ parts valent $${a * u}$, donc une part vaut $${a * u} \\div ${a} = ${u}$` : `une part vaut $${u}$`}.\nÉtape 2 : le nombre compte $${b}$ parts : $${b} \\times ${u} = ${b * u}$.\nVérification : $${F(a, b)} \\times ${b * u} = ${a * u}$. Le nombre cherché est $${b * u}$.`,
          skill: 'Résoudre',
          _v: { k: '6N7.reverse', a, b, val: a * u }
        });
      }
      const sub = this.randChoice(['money', 'mult_add', 'to_one', 'chain']);
      if (sub === 'money') {
        const b = this.randChoice([2, 3, 4, 5]), k = this.randChoice([2, 3, 4]), D = b * k;
        const a = this.randInt(1, b - 1);
        const c = this.randInt(1, Math.max(1, D - a * k - 1));
        if (a * k + c >= D || this.gcd(a, b) !== 1 || this.gcd(c, D) !== 1) return this.generate6N7(4, mastery);
        const N = D * this.randInt(2, 30);
        const rest = N - N / b * a - N / D * c;
        const name = this.randChoice(['Une association', 'Une famille', 'Une équipe', 'Une classe']);
        return mk({
          title: 'Défi : budget et fractions',
          statement: `${name} dispose de $${N}$ €. Elle dépense les $${F(a, b)}$ de cette somme pour un voyage et les $${F(c, D)}$ pour du matériel.\n**Combien d'euros lui reste-t-il ?**`,
          type: 'exact', answer: String(rest), placeholder: 'Ex : 150',
          hint1: `Calcule chaque dépense : $${F(a, b)}$ de $${N}$, puis $${F(c, D)}$ de $${N}$.`,
          hint2: 'Rappel : prendre $\\frac{a}{b}$ d\'une somme, c\'est la diviser par $b$ puis multiplier par $a$ ; ce qui reste est la somme de départ moins les dépenses.',
          solution: `Voyage : $${F(a, b)} \\times ${N} = ${N / b * a}$ €. Matériel : $${F(c, D)} \\times ${N} = ${N / D * c}$ €.\nReste : $${N} - ${N / b * a} - ${N / D * c} = ${rest}$ €.`,
          skill: 'Résoudre',
          _v: { k: '6N7.money', a, b, c, D, N }
        });
      }
      if (sub === 'mult_add') {
        const d = this.randInt(2, 12), a = this.randInt(1, d), k = this.randInt(2, 6), c = this.randInt(1, 2 * d);
        return mk({
          title: 'Défi : priorités avec des fractions',
          statement: `**Pour aller plus loin** (les priorités sont étudiées en 5e).\n\nCalculer :\n$$${k} \\times ${F(a, d)} + ${F(c, d)}$$\n${irr}`,
          type: 'exact', answer: this._6fracAns(k * a + c, d),
          hint1: 'La multiplication est prioritaire sur l\'addition.',
          hint2: 'Rappel : pour multiplier une fraction par un entier, on multiplie le numérateur par cet entier et on garde le dénominateur.',
          solution: `$$${k} \\times ${F(a, d)} + ${F(c, d)} = ${F(k * a, d)} + ${F(c, d)} = ${F(k * a + c, d)}${simpStep(k * a + c, d)}$$`,
          _v: { k: '6N7.multadd', kk: k, a, c, d }
        });
      }
      if (sub === 'to_one') {
        const b = this.randInt(2, 5), k = this.randInt(2, 4), D = b * k;
        const a = this.randInt(1, b - 1);
        const c = this.randInt(1, Math.max(1, D - a * k - 1));
        if (a * k + c >= D) return this.generate6N7(4, mastery);
        const n = D - a * k - c;
        return mk({
          title: 'Défi : compléter jusqu\'à 1',
          statement: `Quelle fraction faut-il ajouter à $${F(a, b)} + ${F(c, D)}$ pour obtenir $1$ ?\n${irr}`,
          type: 'exact', answer: this._6fracAns(n, D),
          hint1: `$1 = ${F(D, D)}$.`,
          hint2: `Rappel : on additionne d'abord les deux fractions après les avoir écrites avec le dénominateur $${D}$, puis on calcule l'écart avec $1$.`,
          solution: `$${F(a, b)} + ${F(c, D)} = ${F(a * k + c, D)}$ et $${F(D, D)} - ${F(a * k + c, D)} = ${F(n, D)}${simpStep(n, D)}$.`,
          skill: 'Raisonner',
          _v: { k: '6N7.remaining', a, b, c, D }
        });
      }
      const b = this.randInt(2, 4);
      const d1 = b, d2 = 2 * b, d3 = 4 * b;
      const a = this.randInt(1, d1), c = this.randInt(1, d2), e = this.randInt(1, d3);
      const n = a * 4 + c * 2 + e;
      return mk({
        title: 'Défi : somme de trois fractions',
        statement: `Calculer :\n$$${F(a, d1)} + ${F(c, d2)} + ${F(e, d3)}$$\n${irr}`,
        type: 'exact', answer: this._6fracAns(n, d3),
        hint1: `Le dénominateur commun est $${d3}$.`,
        hint2: 'Rappel : pour additionner des fractions, on les écrit d\'abord avec le même dénominateur (en multipliant numérateur et dénominateur par un même nombre).',
        solution: `Étape 1 : $${F(a, d1)} = ${F(`${a} \\times 4`, `${d1} \\times 4`)} = ${F(4 * a, d3)}$ et $${F(c, d2)} = ${F(`${c} \\times 2`, `${d2} \\times 2`)} = ${F(2 * c, d3)}$.\nÉtape 2 : $${F(4 * a, d3)} + ${F(2 * c, d3)} + ${F(e, d3)} = ${F(`${4 * a} + ${2 * c} + ${e}`, d3)} = ${F(n, d3)}${simpStep(n, d3)}$.\nLe résultat est $${res(n, d3)}$.`,
        _v: { k: '6N7.chain', a, c, e, b }
      });
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N7'];
const REG = G._6X_reg = G._6X_reg || {};
for (const id of IDS6) {
    delete REG[id];
    const orig = G['generate' + id];
    if (typeof orig !== 'function') continue;
    G['generate' + id] = function (tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const s = REG[id] && REG[id][t];
      if (!s || !s.fams.length) return orig.call(this, t, mastery);
      const r = Math.random() * (s.w + s.fams.length);
      if (r >= s.w) {
        const q = s.fams[Math.floor(r - s.w)].call(this, mastery);
        if (q) return q;
      }
      for (let i = 0; i < 40; i++) {
        const q = orig.call(this, t, mastery);
        if (!q || !q._v || !s.drop.has(q._v.k)) return q;
      }
      return s.fams[Math.floor(Math.random() * s.fams.length)].call(this, mastery);
    };
  }
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenerators._6X_add) return;
const G = window.MathsGenerators;
const F = (n, d) => `\\frac{${n}}{${d}}`;
const PRENOMS = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina'];
const mk = (id, t, o) => {
    const q = Object.assign({ chapterId: id, tier: t, skill: 'Calculer' }, o);
    if (t === 4 && q.title && !/^Défi/.test(q.title)) q.title = `Défi : ${q.title}`;
    if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12';
    return q;
  };
G._6X_origWeight('6N7', 1, 4);
G._6X_add('6N7', 1, function () {
    const ctx = this.randChoice([
      { tot: 60, big: 'heure', small: 'minutes', dens: [2, 3, 4, 5, 6, 10, 12] },
      { tot: 1000, big: 'kilogramme', small: 'grammes', dens: [2, 4, 5, 8, 10] },
      { tot: 100, big: 'mètre', small: 'centimètres', dens: [2, 4, 5, 10] },
      { tot: 1000, big: 'litre', small: 'millilitres', dens: [2, 4, 5, 10] }
    ]);
    let a, b; do { b = this.randChoice(ctx.dens); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
    const part = ctx.tot / b, ans = part * a;
    return mk('6N7', 1, {
      title: 'Fraction d\'une unité de mesure',
      statement: `Combien de ${ctx.small} y a-t-il dans $${F(a, b)}$ ${ctx.big === 'heure' ? "d'heure" : `de ${ctx.big}`} ?`,
      type: 'exact', answer: String(ans), placeholder: 'Ex : 45',
      hint1: `Commence par écrire combien de ${ctx.small} il y a dans ${ctx.big === 'heure' ? 'une heure entière' : `un ${ctx.big} entier`}.`,
      hint2: `Prendre $${F(a, b)}$ d'une quantité : on la partage en $${b}$ parts égales (division par $${b}$), puis on prend $${a}$ part${a > 1 ? 's' : ''} (multiplication par $${a}$).`,
      solution: `Étape 1 : ${ctx.big === 'heure' ? 'une heure' : `un ${ctx.big}`} vaut $${this._6tex(ctx.tot)}$ ${ctx.small}.\nÉtape 2 : $${this._6tex(ctx.tot)} \\div ${b} = ${this._6tex(part)}$, puis $${this._6tex(part)} \\times ${a} = ${this._6tex(ans)}$.\nIl y a $${this._6tex(ans)}$ ${ctx.small} dans $${F(a, b)}$ ${ctx.big === 'heure' ? "d'heure" : `de ${ctx.big}`}.`,
      skill: 'Calculer',
      _v: { k: '6N7.ofunit', a, b, tot: ctx.tot }
    });
  });
G._6X_origWeight('6N7', 2, 3);
G._6X_add('6N7', 2, function () {
    let a, b; do { b = this.randInt(3, 15); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
    return mk('6N7', 2, {
      title: 'Compléter pour obtenir 1',
      statement: `Quelle fraction faut-il ajouter à $${F(a, b)}$ pour obtenir $1$ ?\nDonner le résultat sous forme de fraction simplifiée au maximum.`,
      type: 'exact', answer: this._6fracAns(b - a, b), placeholder: 'Ex : 3/7',
      hint1: `Écris $1$ sous la forme d'une fraction de dénominateur $${b}$.`,
      hint2: 'Pour soustraire deux fractions de même dénominateur, on soustrait les numérateurs et on garde le dénominateur.',
      solution: `Étape 1 : $1 = ${F(b, b)}$.\nÉtape 2 : $${F(b, b)} - ${F(a, b)} = ${F(`${b} - ${a}`, b)} = ${F(b - a, b)}$.\nIl faut ajouter $${F(b - a, b)}$ (vérification : $${F(a, b)} + ${F(b - a, b)} = ${F(b, b)} = 1$).`,
      _v: { k: '6N7.complete1', a, b }
    });
  });
G._6X_add('6N7', 2, function () {
    let a, b; do { b = this.randInt(2, 12); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
    const n = this.randInt(1, 6);
    return mk('6N7', 2, {
      title: 'Différence d\'un entier et d\'une fraction',
      statement: `Calculer :\n$$${n} - ${F(a, b)}$$\nDonner le résultat sous forme de fraction simplifiée au maximum.`,
      type: 'exact', answer: this._6fracAns(n * b - a, b), placeholder: 'Ex : 7/4',
      hint1: `Écris l'entier $${n}$ sous la forme d'une fraction de dénominateur $${b}$.`,
      hint2: 'Un entier $n$ s\'écrit $\\frac{n \\times b}{b}$ ; on soustrait ensuite les numérateurs en gardant le dénominateur commun.',
      solution: `Étape 1 : $${n} = ${F(n * b, b)}$.\nÉtape 2 : $${F(n * b, b)} - ${F(a, b)} = ${F(`${n * b} - ${a}`, b)} = ${F(n * b - a, b)}$.\nDonc $${n} - ${F(a, b)} = ${F(n * b - a, b)}$.`,
      _v: { k: '6N7.subint', n, a, b }
    });
  });
G._6X_origWeight('6N7', 3, 4);
G._6X_add('6N7', 3, function () {
    let a, b; do { b = this.randChoice([3, 4, 5, 6, 8, 10]); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
    const u = this.randInt(2, 15), R = (b - a) * u;
    const name = this.randChoice(PRENOMS);
    return mk('6N7', 3, {
      title: 'Problème : retrouver le total à partir du reste',
      statement: `${name} a dépensé ${a > 1 ? 'les ' : ''}$${F(a, b)}$ de son argent de poche. Il lui reste $${R}$ €.\n**Quel était le montant de son argent de poche au départ, en euros ?**`,
      type: 'exact', answer: String(b * u), placeholder: 'Ex : 60',
      hint1: 'Commence par trouver la fraction de l\'argent de poche qui reste.',
      hint2: `Le tout correspond à $1 = ${F(b, b)}$. Si plusieurs parts valent une certaine somme, une part vaut cette somme divisée par le nombre de parts.`,
      solution: `Étape 1 : il reste $${F(b, b)} - ${F(a, b)} = ${F(b - a, b)}$ de l'argent de poche.\nÉtape 2 : ${b - a > 1 ? `$${b - a}$ parts sur $${b}$ valent $${R}$ €, donc une part vaut $${R} \\div ${b - a} = ${u}$ €` : `$1$ part sur $${b}$ vaut $${R}$ €`}.\nÉtape 3 : le total compte $${b}$ parts : $${b} \\times ${u} = ${b * u}$ €.\n${name} avait $${b * u}$ € au départ.`,
      skill: 'Résoudre',
      _v: { k: '6N7.whole2', a, b, R }
    });
  });
G._6X_add('6N7', 3, function () {
    let [d1, d2] = this.randChoice([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [5, 6]]);
    if (Math.random() < 0.5) [d1, d2] = [d2, d1];
    let a, c;
    do { a = this.randInt(1, 2 * d1 - 1); } while (this.gcd(a, d1) !== 1);
    do { c = this.randInt(1, 2 * d2 - 1); } while (this.gcd(c, d2) !== 1);
    const moins = Math.random() < 0.4;
    if (moins && a * d2 < c * d1) { [a, c] = [c, a]; [d1, d2] = [d2, d1]; }
    const D = d1 * d2, A = a * d2, C = c * d1, N = moins ? A - C : A + C, op = moins ? '-' : '+';
    return mk('6N7', 3, {
      title: 'Fractions de dénominateurs quelconques',
      statement: `Calculer :\n$$${F(a, d1)} ${op} ${F(c, d2)}$$\nDonner le résultat sous forme de fraction simplifiée au maximum.`,
      type: 'exact', answer: this._6fracAns(N, D), placeholder: 'Ex : 3/4',
      hint1: 'Aucun des deux dénominateurs n\'est multiple de l\'autre : cherche d\'abord un multiple commun aux deux.',
      hint2: `Le produit des dénominateurs convient : $${F(a, d1)} = ${F(`${a} \\times ${d2}`, `${d1} \\times ${d2}`)}$. Fais de même pour l'autre fraction.`,
      solution: `Étape 1 : un multiple commun de $${d1}$ et $${d2}$ est $${d1} \\times ${d2} = ${D}$.\nÉtape 2 : $${F(a, d1)} = ${F(`${a} \\times ${d2}`, `${d1} \\times ${d2}`)} = ${F(A, D)}$ et $${F(c, d2)} = ${F(`${c} \\times ${d1}`, `${d2} \\times ${d1}`)} = ${F(C, D)}$.\nÉtape 3 : $$${F(A, D)} ${op} ${F(C, D)} = ${F(N, D)}$$\nCette fraction ne peut plus être simplifiée.`,
      _v: { k: '6N7.addany', a, d1, c, d2, op }
    });
  });
G._6X_add('6N7', 3, function () {
    const de = u => this._6D1de(u);
    if (Math.random() < 0.5) {
      const [cont, unit] = this.randChoice([['Une boîte', 'billes'], ['Un carton', 'livres'], ['Un sac', 'bonbons'], ['Un panier', 'pommes'], ['Une caisse', 'oranges'], ['Un album', 'images']]);
      const [a, b] = this.randChoice([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8], [5, 8], [7, 10], [3, 10]]);
      const Q = b * this.randInt(4, 12);
      const bon = `${cont} contient $${Q}$ ${unit}. On en retire les $${F(a, b)}$. Combien ${de(unit)} retire-t-on ?`;
      const q = mk('6N7', 3, {
        title: 'Inventer un problème : le bon énoncé',
        statement: `${this.randChoice(PRENOMS)} doit inventer un problème dont la réponse se calcule par $${F(a, b)} \\times ${Q}$.\n**Quel énoncé convient ?**`,
        hint1: `Prendre les $${F(a, b)}$ d'une quantité, c'est multiplier cette quantité par $${F(a, b)}$.`,
        hint2: `Pour chaque énoncé, demande-toi si l'on cherche la part retirée, ce qu'il reste ou autre chose.`,
        solution: `$${F(a, b)} \\times ${Q}$ donne la quantité qui correspond aux $${F(a, b)}$ de $${Q}$ ${unit} : c'est donc la part **retirée**.\nLa question « Combien en reste-t-il ? » se calculerait avec $${F(b - a, b)} \\times ${Q}$, et un partage en $${b}$ parts égales avec $${Q} \\div ${b}$.`,
        skill: 'Modéliser',
        _v: { k: '6N7.invente', bon }
      });
      return this._6mcq(q, bon, [
        `${cont} contient $${Q}$ ${unit}. On en retire les $${F(a, b)}$. Combien en reste-t-il ?`,
        `${cont} contient $${Q}$ ${unit}. On en ajoute $${b}$. Combien y en a-t-il maintenant ?`,
        `On répartit $${Q}$ ${unit} en $${b}$ tas égaux. Combien y en a-t-il dans chaque tas ?`
      ]);
    }
    let a, b, d;
    do { d = this.randInt(5, 12); a = this.randInt(1, d - 2); b = this.randInt(1, d - a - 1); } while (a === b || 2 * (a + b) === d);
    const [p1, p2] = this.shuffle(PRENOMS).slice(0, 2);
    const obj = this.randChoice(['un gâteau', 'une tarte', 'une pizza', 'une tablette de chocolat']);
    const intro = `${p1} mange $${F(a, d)}$ d'${obj} et ${p2} en mange $${F(b, d)}$.`;
    const bon = `${intro} Quelle fraction a été mangée en tout ?`;
    const q = mk('6N7', 3, {
      title: 'Inventer un problème : le bon énoncé',
      statement: `${this.randChoice(PRENOMS)} doit inventer un problème dont la réponse se calcule par $${F(a, d)} + ${F(b, d)}$.\n**Quel énoncé convient ?**`,
      hint1: 'Une somme de fractions sert à regrouper deux parts du même tout.',
      hint2: 'Pour chaque énoncé, écris le calcul qui répond à la question posée.',
      solution: `$${F(a, d)} + ${F(b, d)}$ regroupe les deux parts : c'est la fraction **mangée en tout**.\nCe qu'il reste se calculerait avec $1 - ${F(a, d)} - ${F(b, d)}$, et l'écart entre les deux parts par une soustraction.`,
      skill: 'Modéliser',
      _v: { k: '6N7.invente', bon }
    });
    return this._6mcq(q, bon, [
      `${intro} Quelle fraction en reste-t-il ?`,
      `${intro} Quelle différence y a-t-il entre les deux parts ?`,
      `${intro} Si l'on réunissait ces deux parts pour les partager en deux parts égales, quelle fraction représenterait chaque part ?`
    ]);
  });
G._6X_origWeight('6N7', 4, 4);
G._6X_add('6N7', 4, function () {
    const valides = [];
    for (const [p, q] of [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [5, 6]]) {
      for (let x = 1; x < p; x++) for (let y = 1; y < q; y++) {
        if (this.gcd(x, p) === 1 && this.gcd(y, q) === 1 && x * q + y * p < p * q) valides.push([x, p, y, q]);
      }
    }
    let [a, d1, c, d2] = this.randChoice(valides);
    if (Math.random() < 0.5) [a, d1, c, d2] = [c, d2, a, d1];
    const D = d1 * d2, A = a * d2, C = c * d1, N = A + C, name = this.randChoice(PRENOMS);
    const Fa = F(a, d1), Fc = F(c, d2);
    const ctx = this.randChoice([
      [`On plante des légumes sur $${Fa}$ d'un jardin et des fleurs sur $${Fc}$ de ce jardin.`, 'Quelle fraction du jardin reste-t-il à planter ?'],
      [`Pour aller au collège, ${name} fait $${Fa}$ du trajet à pied et $${Fc}$ du trajet en bus. Le reste se fait à vélo.`, 'Quelle fraction du trajet se fait à vélo ?'],
      [`${name} dépense $${Fa}$ de son argent de poche en livres et $${Fc}$ de son argent de poche en jeux.`, 'Quelle fraction de son argent de poche lui reste-t-il ?'],
      [`${name} lit $${Fa}$ d'un roman le samedi et $${Fc}$ de ce roman le dimanche.`, 'Quelle fraction du roman reste-t-il à lire ?']
    ]);
    return mk('6N7', 4, {
      title: 'Reste d\'un tout avec deux fractions',
      statement: `${ctx[0]}\n**${ctx[1]}** Donner le résultat sous forme de fraction simplifiée au maximum.`,
      type: 'exact', answer: this._6fracAns(D - N, D), placeholder: 'Ex : 3/4',
      hint1: 'Le tout correspond à $1$. Ajoute d\'abord les deux fractions : aucun des deux dénominateurs n\'est multiple de l\'autre, il faut donc un multiple commun.',
      hint2: `Le produit des dénominateurs convient : $${Fa} = ${F(`${a} \\times ${d2}`, `${d1} \\times ${d2}`)}$. Fais de même pour l'autre fraction, puis retire la somme du tout.`,
      solution: `Étape 1 : un multiple commun de $${d1}$ et $${d2}$ est $${d1} \\times ${d2} = ${D}$.\nÉtape 2 : $${Fa} = ${F(A, D)}$ et $${Fc} = ${F(C, D)}$, donc la somme vaut $${F(A, D)} + ${F(C, D)} = ${F(N, D)}$.\nÉtape 3 : le tout vaut $${F(D, D)}$, donc il reste $${F(D, D)} - ${F(N, D)} = ${F(D - N, D)}$.\nCette fraction ne peut plus être simplifiée.`,
      skill: 'Résoudre',
      _v: { k: '6N7.restany', a, d1, c, d2 }
    });
  });
G._6X_add('6N7', 4, function () {
    let a, b; do { b = this.randChoice([3, 4, 5, 6, 8, 10]); a = this.randInt(2, b - 1); } while (this.gcd(a, b) !== 1);
    const u = this.randInt(3, 40), V = a * u;
    const obj = this.randChoice([['Une cuve', 'L', 'e', 'elle', 'la'], ['Un réservoir', 'L', '', 'il', 'le'], ['Une piscine gonflable', 'L', 'e', 'elle', 'la'], ['Un arrosoir géant', 'L', '', 'il', 'le']]);
    return mk('6N7', 4, {
      title: 'Remplir un réservoir',
      statement: `${obj[0]} est rempli${obj[2]} aux $${F(a, b)}$ de sa capacité : ${obj[3]} contient $${V}$ ${obj[1]}.\n**Combien de litres faut-il encore ajouter pour ${obj[4]} remplir complètement ?**`,
      type: 'exact', answer: String((b - a) * u), placeholder: 'Ex : 15',
      hint1: 'Deux étapes : trouve ce que représente une part de la capacité, puis la fraction qui manque.',
      hint2: `Si $${F(a, b)}$ d'une quantité valent un nombre, alors $${F(1, b)}$ de cette quantité vaut ce nombre divisé par $${a}$.`,
      solution: `Étape 1 : $${F(a, b)}$ de la capacité valent $${V}$ L, donc $${F(1, b)}$ vaut $${V} \\div ${a} = ${u}$ L.\nÉtape 2 : il manque $${F(b, b)} - ${F(a, b)} = ${F(b - a, b)}$ de la capacité.\nÉtape 3 : $${b - a} \\times ${u} = ${(b - a) * u}$ L.\nIl faut encore ajouter $${(b - a) * u}$ L (la capacité totale est $${b * u}$ L).`,
      skill: 'Résoudre',
      _v: { k: '6N7.tank', a, b, V }
    });
  });
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const FRACTION = 'Quel est le résultat juste ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6N7() {
      const d = pick([7, 9, 11, 13]), a = rnd(1, 3), b = rnd(1, 3), c = rnd(1, d - a - b - 1);
      const s = a + b + c;
      return {
        type: 'calcul', sujet: 'additionner des fractions', intro: calculDe(), fausse: 3,
        lignes: [`$${fr(a, d)} + ${fr(b, d)} + ${fr(c, d)}$`, `$= ${fr(a + b, d)} + ${fr(c, d)}$`, `$= ${fr(s, 2 * d)}$`],
        pourquoi: 'Le dénominateur dit en combien de parts l\'unité est partagée : il ne s\'additionne pas.',
        correction: `$${fr(a + b, d)} + ${fr(c, d)} = ${fr(s, d)}$.`,
        demande: FRACTION, reponse: qa(s, d),
        indice: 'Imagine des parts de gâteau, toutes de la même taille.', indice2: `Des ${{ 7: 'septièmes', 9: 'neuvièmes', 11: 'onzièmes', 13: 'treizièmes' }[d]} ajoutés à des ${{ 7: 'septièmes', 9: 'neuvièmes', 11: 'onzièmes', 13: 'treizièmes' }[d]} donnent quoi ?`
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N7"] = "e3afbc";
