// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6numberLine({ start = 0, step = 1, nTicks = 10, points = [], shown = null, sub = 1 }) {
      const W = 340, H = 80, x0 = 20, x1 = 320, y = 46;
      const total = nTicks * sub;
      const px = (v) => x0 + ((v - start) / (step * nTicks)) * (x1 - x0);
      let inner = `<line x1="${x0}" y1="${y}" x2="${x1 + 12}" y2="${y}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
      inner += `<polygon points="${x1 + 12},${y - 4} ${x1 + 18},${y} ${x1 + 12},${y + 4}" fill="var(--text-main, #334155)"/>`;
      for (let i = 0; i <= total; i++) {
        const v = start + (i * step) / sub;
        const x = px(v);
        const major = i % sub === 0;
        inner += `<line x1="${x}" y1="${y - (major ? 7 : 4)}" x2="${x}" y2="${y + (major ? 7 : 4)}" stroke="var(--text-main, #334155)" stroke-width="${major ? 1.6 : 1}"/>`;
      }
      const shownVals = shown || [start, start + step];
      for (const v of shownVals) {
        inner += this._6svgText(px(v), y + 24, this._6txt(v), { size: 11 });
      }
      for (const p of points) {
        const x = px(p.value);
        inner += `<circle cx="${x}" cy="${y}" r="3.5" fill="#dc2626"/>`;
        inner += this._6svgText(x, y - 14, p.label, { size: 13, fill: '#dc2626', weight: '800' });
      }
      return this._6svg(W, H, inner, 340);
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate6N6(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const F = (n, d) => `\\frac{${n}}{${d}}`;
      const mk = (o) => this._6qB('6N6', t, o);
      if (t === 1) {
        const sub = this.randChoice(['quotient', 'decimal', 'part', 'vocab', 'compare_one']);
        if (sub === 'quotient') {
          let a, b;
          do { b = this.randInt(2, 12); a = this.randInt(1, 30); } while (a % b === 0 || this.gcd(a, b) !== 1);
          return mk({
            title: 'La fraction comme quotient',
            statement: `Quel nombre faut-il multiplier par $${b}$ pour obtenir $${a}$ ?\n$$${b} \\times \\square = ${a}$$\nDonner la réponse sous forme de fraction.`,
            type: 'exact', answer: this._6fracAns(a, b), placeholder: 'Ex : 3/4',
            hint1: `Par définition, le quotient de $${a}$ par $${b}$ est le nombre qui, multiplié par $${b}$, donne $${a}$.`,
            hint2: 'Rappel : le quotient d\'un nombre entier par un autre (non nul) peut s\'écrire sous la forme d\'une fraction, avec le dividende au numérateur et le diviseur au dénominateur.',
            solution: `Le nombre cherché est le quotient de $${a}$ par $${b}$ :\n$$${b} \\times ${F(a, b)} = ${a}$$\nLa réponse est $${F(a, b)}$.`,
            _v: { k: '6N6.quotient', a, b }
          });
        }
        if (sub === 'decimal') {
          const b = this.randChoice([2, 4, 5, 10, 20, 25, 100]);
          let a;
          do { a = this.randInt(1, 3 * b); } while (a % b === 0);
          const val = this._6r(a / b);
          return mk({
            title: 'Écriture décimale d\'une fraction',
            statement: `Donner l'écriture décimale de la fraction :\n$$${F(a, b)}$$`,
            type: 'exact', answer: this._6ans(val), placeholder: 'Ex : 0,75',
            hint1: `$${F(a, b)}$ est le quotient de $${a}$ par $${b}$ : effectue la division $${a} \\div ${b}$.`,
            hint2: b === 10 || b === 100 ? 'Une fraction décimale se lit directement : dixièmes ou centièmes.' : `Tu peux aussi chercher une fraction égale de dénominateur $10$ ou $100$.`,
            solution: `$$${F(a, b)} = ${a} \\div ${b} = ${this._6tex(val)}$$`,
            _v: { k: '6N6.decimal', a, b }
          });
        }
        if (sub === 'part') {
          const objs = [['une pizza', 'parts'], ['une tablette de chocolat', 'carrés'], ['une tarte', 'parts'], ['un ruban', 'morceaux'], ['un jardin', 'parcelles']];
          const [obj, unit] = this.randChoice(objs);
          const name = this.randChoice(['Léa', 'Malo', 'Inès', 'Noé', 'Jade', 'Yanis', 'Lina', 'Hugo']);
          let a, b;
          do { b = this.randInt(3, 12); a = this.randInt(1, b - 1); } while (2 * a === b);
          const q = mk({
            title: 'Fraction d\'un partage',
            statement: `On partage ${obj} en $${b}$ ${unit} égales. ${name} en prend $${a}$.\n**Quelle fraction de l'ensemble a été prise par ${name} ?**`,
            hint1: 'Le dénominateur indique en combien de parts égales on partage ; le numérateur, combien on en prend.',
            hint2: `Il y a $${b}$ parts au total et on en prend $${a}$.`,
            solution: `On partage l'unité en $${b}$ parts égales et on en prend $${a}$ : c'est $${F(a, b)}$.`,
            skill: 'Représenter',
            _v: { k: '6N6.part', a, b }
          });
          return this._6mcq(q, `$${F(a, b)}$`, [`$${F(b, a)}$`, `$${F(a, b - a)}$`, `$${F(b - a, b)}$`]);
        }
        if (sub === 'vocab') {
          let a, b;
          do { a = this.randInt(1, 40); b = this.randInt(2, 40); } while (a === b);
          const askNum = Math.random() < 0.5;
          return mk({
            title: 'Vocabulaire : numérateur et dénominateur',
            statement: `On considère la fraction $${F(a, b)}$.\n**Quel est son ${askNum ? 'numérateur' : 'dénominateur'} ?**`,
            type: 'exact', answer: String(askNum ? a : b),
            hint1: 'Le numérateur est écrit au-dessus du trait de fraction, le dénominateur en dessous.',
            hint2: 'Le dénominateur « dénomme » le nombre de parts égales.',
            solution: `Dans $${F(a, b)}$, le numérateur est $${a}$ et le dénominateur est $${b}$.`,
            skill: 'Connaître',
            _v: { k: '6N6.vocab', a, b, askNum }
          });
        }
        let a, b;
        do { b = this.randInt(2, 15); a = this.randInt(1, 2 * b + 3); } while (false);
        const q = mk({
          title: 'Comparer une fraction à 1',
          statement: `Compléter avec le bon symbole :\n$$${F(a, b)} \\; \\dots \\; 1$$`,
          hint1: 'Une fraction est inférieure à 1 quand son numérateur est plus petit que son dénominateur.',
          hint2: `Compare $${a}$ et $${b}$.`,
          solution: a < b ? `$${a} < ${b}$ donc $${F(a, b)} < 1$.` : (a > b ? `$${a} > ${b}$ donc $${F(a, b)} > 1$.` : `Numérateur et dénominateur sont égaux : $${F(a, b)} = 1$.`),
          skill: 'Comparer',
          _v: { k: '6N6.cmp1', a, b }
        });
        const c = a < b ? '$<$' : (a > b ? '$>$' : '$=$');
        return this._6mcq(q, c, ['$<$', '$>$', '$=$']);
      }
      if (t === 2) {
        const sub = this.randChoice(['numberline', 'equal', 'simplify', 'nature']);
        if (sub === 'numberline') {
          const d = this.randChoice([2, 3, 4, 5, 6, 8]);
          let n;
          do { n = this.randInt(1, 3 * d - 1); } while (this.gcd(n, d) !== 1);
          const L = this.randChoice(['A', 'B', 'C', 'M', 'K', 'P']);
          const fig = this._6numberLine({ start: 0, step: 1, nTicks: 3, sub: d, points: [{ label: L, value: n / d }], shown: [0, 1, 2, 3] });
          return mk({
            title: 'Repérer une fraction sur une demi-droite graduée',
            statement: `Sur la demi-droite graduée ci-dessous, chaque unité est partagée en $${d}$ parts égales.\n${fig}**Quelle est l'abscisse du point ${L} ?** Donner la réponse sous forme de fraction.`,
            type: 'exact', answer: this._6fracAns(n, d), placeholder: 'Ex : 5/3',
            hint1: `Chaque unité est partagée en $${d}$ parts égales : repère ce que vaut une petite graduation.`,
            hint2: `Compte le nombre de graduations entre $0$ et le point ${L}.`,
            solution: `Le point ${L} est à $${n}$ graduation${n > 1 ? 's' : ''} de l'origine, chacune valant $${F(1, d)}$ : son abscisse est $${F(n, d)}$.`,
            skill: 'Représenter',
            _v: { k: '6N6.line', n, d }
          });
        }
        if (sub === 'equal') {
          let a, b;
          do { b = this.randInt(2, 9); a = this.randInt(1, 12); } while (this.gcd(a, b) !== 1);
          const k = this.randInt(2, 9);
          const askNum = Math.random() < 0.6;
          return mk({
            title: 'Fractions égales',
            statement: askNum
              ? `Compléter l'égalité :\n$$${F(a, b)} = ${F('\\square', b * k)}$$`
              : `Compléter l'égalité :\n$$${F(a, b)} = ${F(a * k, '\\square')}$$`,
            type: 'exact', answer: String(askNum ? a * k : b * k),
            hint1: 'On ne change pas une fraction en multipliant son numérateur et son dénominateur par un même nombre non nul.',
            hint2: askNum ? `Par combien a-t-on multiplié $${b}$ pour obtenir $${b * k}$ ?` : `Par combien a-t-on multiplié $${a}$ pour obtenir $${a * k}$ ?`,
            solution: `$$${F(a, b)} = ${F(`${a} \\times ${k}`, `${b} \\times ${k}`)} = ${F(a * k, b * k)}$$`,
            _v: { k: '6N6.equal', a, b, kk: k, askNum }
          });
        }
        if (sub === 'simplify') {
          let a, b;
          do { b = this.randInt(2, 10); a = this.randInt(1, 15); } while (this.gcd(a, b) !== 1);
          const k = this.randInt(2, 9);
          return mk({
            title: 'Simplifier une fraction',
            statement: `Simplifier au maximum la fraction suivante :\n$$${F(a * k, b * k)}$$`,
            type: 'exact', answer: this._6fracAns(a, b), placeholder: 'Ex : 2/3',
            hint1: `Cherche un diviseur commun à $${a * k}$ et $${b * k}$ (pense aux tables de multiplication).`,
            hint2: `$${a * k}$ et $${b * k}$ sont tous les deux dans la table de $${k}$.`,
            solution: `$$${F(a * k, b * k)} = ${F(`${a} \\times ${k}`, `${b} \\times ${k}`)} = ${b === 1 ? a : F(a, b)}$$`,
            _v: { k: '6N6.simplify', a: a * k, b: b * k }
          });
        }
        const kind = this.randChoice(['ent', 'dec', 'non']);
        let a, b;
        if (kind === 'ent') { b = this.randInt(2, 12); a = b * this.randInt(1, 9); }
        else if (kind === 'dec') { b = this.randChoice([2, 4, 5, 8, 10, 20, 25]); do { a = this.randInt(1, 50); } while (a % b === 0); }
        else {
          const notDec = (n, d) => { let m = this.simplifyFraction(n, d)[1]; while (m % 2 === 0) m /= 2; while (m % 5 === 0) m /= 5; return m !== 1; };
          b = this.randChoice([3, 6, 7, 9, 11, 12, 15]);
          do { a = this.randInt(1, 50); } while (!notDec(a, b));
        }
        const [, rd] = this.simplifyFraction(a, b);
        let m = rd; while (m % 2 === 0) m /= 2; while (m % 5 === 0) m /= 5;
        const correct = rd === 1 ? 'Un nombre entier' : (m === 1 ? 'Un nombre décimal non entier' : 'Un nombre non décimal');
        const q = mk({
          title: 'Nature du nombre représenté par une fraction',
          statement: `Le nombre $${F(a, b)}$ est :`,
          hint1: `Effectue la division $${a} \\div ${b}$ : tombe-t-elle juste ? S'arrête-t-elle après la virgule ?`,
          hint2: 'Si la division ne s\'arrête jamais (des chiffres se répètent sans fin), le nombre n\'est pas décimal.',
          solution: rd === 1 ? `$${a} \\div ${b} = ${a / b}$ : c'est un nombre entier.`
            : (m === 1 ? `$${a} \\div ${b} = ${this._6tex(a / b)}$ : la division s'arrête, c'est un nombre décimal non entier.`
              : `La division $${a} \\div ${b}$ ne s'arrête jamais (des chiffres se répètent) : $${F(a, b)}$ n'est pas un nombre décimal.`),
          skill: 'Raisonner',
          _v: { k: '6N6.nature', a, b }
        });
        return this._6mcq(q, correct, ['Un nombre entier', 'Un nombre décimal non entier', 'Un nombre non décimal']);
      }
      if (t === 3) {
        const sub = this.randChoice(['compare', 'mixed', 'frame']);
        if (sub === 'compare') {
          const b = this.randInt(2, 9), k = this.randInt(2, 5);
          const a = this.randInt(1, 2 * b);
          let c;
          do { c = this.randInt(1, 2 * b * k); } while (Math.random() < 0.7 && c === a * k);
          const left = Math.random() < 0.5;
          const [n1, d1, n2, d2] = left ? [a, b, c, b * k] : [c, b * k, a, b];
          const cmp = n1 * d2 - n2 * d1;
          const q = mk({
            title: 'Comparer deux fractions',
            statement: `Compléter avec le bon symbole :\n$$${F(n1, d1)} \\; \\dots \\; ${F(n2, d2)}$$`,
            hint1: `Écris les deux fractions avec le même dénominateur $${b * k}$.`,
            hint2: 'Rappel : deux fractions de même dénominateur sont rangées dans le même ordre que leurs numérateurs.',
            solution: `$${F(a, b)} = ${F(a * k, b * k)}$. On compare $${a * k}$ et $${c}$ : donc $${F(n1, d1)} ${cmp < 0 ? '<' : (cmp > 0 ? '>' : '=')} ${F(n2, d2)}$.`,
            skill: 'Comparer',
            _v: { k: '6N6.cmp', n1, d1, n2, d2 }
          });
          return this._6mcq(q, cmp < 0 ? '$<$' : (cmp > 0 ? '$>$' : '$=$'), ['$<$', '$>$', '$=$']);
        }
        if (sub === 'mixed') {
          let n, d;
          do { d = this.randInt(2, 9); n = this.randInt(d + 1, 9 * d); } while (n % d === 0);
          const e = Math.floor(n / d), r = n % d;
          const q = mk({
            title: 'Écrire une fraction sous forme de nombre mixte',
            statement: `Parmi les écritures suivantes, laquelle est égale à $${F(n, d)}$ ?`,
            hint1: `Combien de fois $${d}$ est-il contenu dans $${n}$ ? C'est la partie entière.`,
            hint2: `Rappel : si $${n} = ${d} \\times e + r$ avec $r < ${d}$, alors $${F(n, d)} = e + ${F('r', d)}$.`,
            solution: `Étape 1 : division euclidienne de $${n}$ par $${d}$ : $${n} = ${d} \\times ${e} + ${r}$ avec $${r} < ${d}$.\nÉtape 2 : donc $${F(n, d)} = ${F(d * e, d)} + ${F(r, d)} = ${e} + ${F(r, d)}$.\nLa bonne écriture est $${e} + ${F(r, d)}$.`,
            skill: 'Représenter',
            _v: { k: '6N6.mixed', n, d }
          });
          return this._6mcq(q, `$${e} + ${F(r, d)}$`, [`$${e + 1} + ${F(r, d)}$`, `$${e} + ${F(d - r, d)}$`, `$${r} + ${F(e, d)}$`, `$${e - 1} + ${F(r, d)}$`]);
        }
        let n, d;
        do { d = this.randInt(2, 12); n = this.randInt(d + 1, 12 * d); } while (n % d === 0);
        return mk({
          title: 'Encadrer une fraction entre deux entiers',
          statement: `On encadre $${F(n, d)}$ entre deux nombres entiers consécutifs.\n**Quel est le plus petit de ces deux entiers ?**`,
          type: 'exact', answer: String(Math.floor(n / d)),
          hint1: `Cherche le plus grand multiple de $${d}$ inférieur à $${n}$.`,
          hint2: 'Rappel : un entier s\'écrit comme une fraction de même dénominateur ; deux fractions de même dénominateur se rangent comme leurs numérateurs.',
          solution: `Étape 1 : $${d} \\times ${Math.floor(n / d)} = ${d * Math.floor(n / d)}$ et $${d} \\times ${Math.floor(n / d) + 1} = ${d * (Math.floor(n / d) + 1)}$, donc $${d * Math.floor(n / d)} < ${n} < ${d * (Math.floor(n / d) + 1)}$.\nÉtape 2 : $${F(d * Math.floor(n / d), d)} < ${F(n, d)} < ${F(d * (Math.floor(n / d) + 1), d)}$, c'est-à-dire $${Math.floor(n / d)} < ${F(n, d)} < ${Math.floor(n / d) + 1}$.\nLe plus petit des deux entiers est $${Math.floor(n / d)}$.`,
          skill: 'Comparer',
          _v: { k: '6N6.frame', n, d }
        });
      }
      const sub = this.randChoice(['order', 'between', 'from_mixed', 'percent']);
      if (sub === 'order') {
        const b = this.randInt(2, 5);
        const dens = [b, 2 * b, 4 * b, this.randChoice([b, 2 * b, 4 * b])];
        const list = [];
        const vals = new Set();
        for (const d of dens) {
          let n, tries = 0;
          do { n = this.randInt(1, 2 * d); tries++; } while ((vals.has(n * 4 * b / d) || this.gcd(n, d) !== 1) && tries < 50);
          if (vals.has(n * 4 * b / d)) continue;
          vals.add(n * 4 * b / d);
          list.push([n, d]);
        }
        const askMax = Math.random() < 0.5;
        const best = list.reduce((acc, f) => ((askMax ? f[0] / f[1] > acc[0] / acc[1] : f[0] / f[1] < acc[0] / acc[1]) ? f : acc));
        const q = mk({
          title: `Défi : la plus ${askMax ? 'grande' : 'petite'} fraction`,
          statement: `Quelle est la plus ${askMax ? 'grande' : 'petite'} des fractions suivantes ?\n$$${list.map(f => F(f[0], f[1])).join(' \\; ; \\; ')}$$`,
          hint1: `Écris toutes les fractions avec le dénominateur commun $${4 * b}$.`,
          hint2: 'Avec le même dénominateur, la plus grande fraction est celle qui a le plus grand numérateur.',
          solution: `Avec le dénominateur $${4 * b}$ : $${list.map(f => `${F(f[0], f[1])} = ${F(f[0] * 4 * b / f[1], 4 * b)}`).join(' \\; ; \\; ')}$.\nLa plus ${askMax ? 'grande' : 'petite'} est $${F(best[0], best[1])}$.`,
          skill: 'Comparer',
          _v: { k: '6N6.order', list, askMax }
        });
        return this._6mcq(q, `$${F(best[0], best[1])}$`, list.filter(f => f !== best).map(f => `$${F(f[0], f[1])}$`));
      }
      if (sub === 'between') {
        const b = this.randInt(2, 12), a = this.randInt(1, 3 * b);
        return mk({
          title: 'Défi : intercaler une fraction',
          statement: `Quel nombre entier faut-il écrire à la place de $\\square$ pour que :\n$$${F(a, b)} < ${F('\\square', 2 * b)} < ${F(a + 1, b)}$$`,
          type: 'exact', answer: String(2 * a + 1),
          hint1: `Écris les deux fractions encadrantes avec le dénominateur $${2 * b}$.`,
          hint2: 'Rappel : on obtient une fraction égale en multipliant le numérateur et le dénominateur par un même nombre ; à dénominateur égal, on compare les numérateurs.',
          solution: `Étape 1 : $${F(a, b)} = ${F(2 * a, 2 * b)}$ et $${F(a + 1, b)} = ${F(2 * a + 2, 2 * b)}$ (on multiplie par $2$).\nÉtape 2 : on veut $${F(2 * a, 2 * b)} < ${F('\\square', 2 * b)} < ${F(2 * a + 2, 2 * b)}$ : le nombre écrit à la place de $\\square$ doit être compris entre $${2 * a}$ et $${2 * a + 2}$.\nLe seul entier qui convient est $${2 * a + 1}$.`,
          skill: 'Raisonner',
          _v: { k: '6N6.between', a, b }
        });
      }
      if (sub === 'from_mixed') {
        let d, r;
        do { d = this.randInt(2, 12); r = this.randInt(1, d - 1); } while (this.gcd(r, d) !== 1);
        const e = this.randInt(1, 9);
        return mk({
          title: 'Défi : du nombre mixte à la fraction',
          statement: `Écrire le nombre suivant sous la forme d'une seule fraction simplifiée au maximum :\n$$${e} + ${F(r, d)}$$`,
          type: 'exact', answer: this._6fracAns(e * d + r, d), placeholder: 'Ex : 17/5',
          hint1: `Écris l'entier $${e}$ sous la forme d'une fraction de dénominateur $${d}$.`,
          hint2: 'Rappel : un entier s\'écrit comme une fraction de dénominateur choisi : le numérateur est l\'entier multiplié par ce dénominateur.',
          solution: `Étape 1 : $${e} = ${F(`${e} \\times ${d}`, d)} = ${F(e * d, d)}$.\nÉtape 2 : $${F(e * d, d)} + ${F(r, d)} = ${F(`${e * d} + ${r}`, d)} = ${F(e * d + r, d)}$.\nDonc $${e} + ${F(r, d)} = ${F(e * d + r, d)}$ (on ne peut plus la simplifier).`,
          _v: { k: '6N6.frommixed', e, r, d }
        });
      }
      const b = this.randChoice([2, 4, 5, 10, 20, 25, 50]);
      const a = this.randInt(1, b - 1);
      return mk({
        title: 'Défi : fraction et pourcentage',
        statement: `Écrire la fraction $${F(a, b)}$ sous la forme d'un pourcentage.\n**Compléter : $${F(a, b)} = \\square \\, \\%$** (donner le nombre seul).`,
        type: 'exact', answer: this._6ans(a * 100 / b),
        hint1: 'Un pourcentage est une fraction de dénominateur $100$.',
        hint2: 'Rappel : on obtient une fraction égale en multipliant le numérateur et le dénominateur par un même nombre : choisis celui qui transforme le dénominateur en 100.',
        solution: `$$${F(a, b)} = ${F(`${a} \\times ${100 / b}`, `${b} \\times ${100 / b}`)} = ${F(a * 100 / b, 100)} = ${a * 100 / b} \\, \\%$$`,
        _v: { k: '6N6.percent', a, b }
      });
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N6'];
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
const mk = (id, t, o) => {
    const q = Object.assign({ chapterId: id, tier: t, skill: 'Calculer' }, o);
    if (t === 4 && q.title && !/^Défi/.test(q.title)) q.title = `Défi : ${q.title}`;
    if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12';
    return q;
  };
const simpTxt = (g, n, d) => {
    const [a, b] = g.simplifyFraction(n, d);
    return a === n ? '' : ` $= ${b === 1 ? a : F(a, b)}$ (fraction simplifiée)`;
  };
const gridSvg = (g, r, c, set) => {
    const s = 32; let inner = '';
    for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) {
      const k = i * c + j;
      inner += `<rect x="${10 + j * s}" y="${10 + i * s}" width="${s}" height="${s}" fill="${set.has(k) ? 'rgba(59, 130, 246, 0.55)' : 'var(--bg-surface, #ffffff)'}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
    }
    return g._6svg(20 + c * s, 20 + r * s, inner, 300);
  };
G._6X_origWeight('6N6', 1, 5);
G._6X_add('6N6', 1, function () {
    const [r, c] = this.randChoice([[2, 3], [2, 4], [3, 3], [2, 5], [3, 4], [1, 6], [1, 8], [2, 6], [1, 5], [3, 5]]);
    const n = r * c, a = this.randInt(1, n - 1);
    const set = new Set(this.shuffle([...Array(n).keys()]).slice(0, a));
    return mk('6N6', 1, {
      title: 'Fraction d\'une figure coloriée',
      statement: `La figure ci-dessous est partagée en parts égales.\n${gridSvg(this, r, c, set)}**Quelle fraction de la figure est coloriée ?** Donner la réponse sous forme de fraction.`,
      type: 'exact', answer: this._6fracAns(a, n), placeholder: 'Ex : 3/8',
      hint1: 'Compte d\'abord le nombre total de parts égales, puis le nombre de parts coloriées.',
      hint2: 'Dans une fraction, le dénominateur indique en combien de parts égales on partage l\'unité ; le numérateur indique combien de parts on prend.',
      solution: `Étape 1 : la figure est partagée en $${r} \\times ${c} = ${n}$ parts égales (c'est le dénominateur).\nÉtape 2 : $${a}$ parts sont coloriées (c'est le numérateur).\nLa partie coloriée représente $${F(a, n)}$ de la figure${simpTxt(this, a, n)}.`,
      skill: 'Représenter',
      _v: { k: '6N6.shaded', r, c, a }
    });
  });
G._6X_origWeight('6N6', 2, 4);
G._6X_add('6N6', 2, function () {
    const d = this.randChoice([2, 4, 5, 20, 25, 50]);
    let n; do { n = this.randInt(1, 3 * d); } while (n % d === 0);
    const N = n * 100 / d, m = 100 / d;
    return mk('6N6', 2, {
      title: 'Du nombre décimal à la fraction',
      statement: `Compléter l'égalité :\n$$${this._6tex(N / 100)} = ${F('\\square', d)}$$`,
      type: 'exact', answer: String(n), placeholder: 'Ex : 3',
      hint1: 'Écris d\'abord le nombre décimal sous la forme d\'une fraction de dénominateur 100.',
      hint2: 'On obtient une fraction égale en divisant (ou multipliant) le numérateur et le dénominateur par un même nombre non nul.',
      solution: `Étape 1 : ${N % 10 === 0 ? `on écrit le nombre avec deux chiffres après la virgule : $${this._6tex(N / 100)} = ${this._6tex(N / 100)}0 = ${F(N, 100)}$ (le $0$ ajouté est au rang des centièmes).` : `$${this._6tex(N / 100)} = ${F(N, 100)}$ (le dernier chiffre est au rang des centièmes).`}\nÉtape 2 : $100 \\div ${d} = ${m}$, donc on divise aussi le numérateur par $${m}$ : $${N} \\div ${m} = ${n}$.\nAinsi $${this._6tex(N / 100)} = ${F(n, d)}$ : le nombre manquant est $${n}$.`,
      skill: 'Représenter',
      _v: { k: '6N6.dec2frac', N, d }
    });
  });
G._6X_add('6N6', 2, function () {
    if (Math.random() < 0.2) {
      const [rang, ans, suivant, chiffre, p] = this.randChoice([['dixième', '3,1', 'des centièmes', 4, 10], ['centième', '3,14', 'des millièmes', 1, 100], ['millième', '3,142', 'des dix-millièmes', 5, 1000]]);
      return mk('6N6', 2, {
        title: 'Arrondir le nombre π',
        statement: `Le nombre $\\pi$ n'est pas un nombre décimal : il a une infinité de décimales, et il commence par $3{,}14159\\ldots$\n**Donner l'arrondi de $\\pi$ au ${rang}.**`,
        type: 'exact', answer: ans, placeholder: 'Ex : 3,1',
        hint1: 'Pour arrondir, regarde le chiffre juste après le rang demandé.',
        hint2: `Ici, il faut lire le chiffre ${suivant} de $3{,}14159\\ldots$`,
        solution: `Le chiffre ${suivant} est $${chiffre}$ : ${chiffre >= 5 ? 'on prend la valeur supérieure' : 'on garde la valeur inférieure'}.\nDonc $\\pi \\approx ${ans.replace(',', '{,}')}$ (arrondi au ${rang}).`,
        skill: 'Calculer',
        _v: { k: '6N6.arrpi', p }
      });
    }
    let a, b;
    do { b = this.randChoice([3, 6, 7, 9, 11]); a = this.randInt(1, 12 * b); } while (a % b === 0 || (b === 6 && a % 3 === 0));
    const [rang, p] = this.randChoice([['dixième', 10], ['centième', 100]]);
    const debut = (Math.floor(a / b * 10000) / 10000).toFixed(4).replace('.', '{,}');
    const chiffre = Math.floor(a / b * p * 10) % 10;
    const r = this._6r(Math.round(a / b * p) / p);
    return mk('6N6', 2, {
      title: 'Arrondir un quotient non décimal',
      statement: `Le nombre $${F(a, b)}$ n'est pas un nombre décimal : la division de $${a}$ par $${b}$ ne s'arrête jamais.\n**Donner l'arrondi de $${F(a, b)}$ au ${rang}.**`,
      type: 'exact', answer: this._6ans(r), placeholder: 'Ex : 0,33',
      hint1: 'Pose la division sur quelques décimales, puis regarde le chiffre juste après le rang demandé.',
      hint2: `Repère dans ta division le chiffre juste après le rang des ${rang}s : il indique si tu gardes la valeur inférieure ou si tu prends la valeur supérieure.`,
      solution: `Étape 1 : $${a} \\div ${b} = ${debut}\\ldots$\nÉtape 2 : le chiffre juste après le rang des ${rang}s est $${chiffre}$, donc on ${chiffre >= 5 ? 'prend la valeur supérieure' : 'garde la valeur inférieure'}.\nConclusion : $${F(a, b)} \\approx ${this._6tex(r)}$ (arrondi au ${rang}).`,
      skill: 'Calculer',
      _v: { k: '6N6.arrq', a, b, p }
    });
  });
G._6X_origWeight('6N6', 3, 3);
G._6X_add('6N6', 3, function () {
    const d = this.randInt(3, 12), k = this.randInt(1, 6), below = Math.random() < 0.5;
    const ans = below ? k * d - 1 : k * d + 1;
    return mk('6N6', 3, {
      title: 'Comparer une fraction à un entier',
      statement: `Quel est le **${below ? 'plus grand' : 'plus petit'}** nombre entier que l'on peut écrire à la place de $\\square$ pour que :\n$$${F('\\square', d)} ${below ? '<' : '>'} ${k}$$`,
      type: 'exact', answer: String(ans),
      hint1: `Écris l'entier $${k}$ sous la forme d'une fraction de dénominateur $${d}$.`,
      hint2: 'Deux fractions de même dénominateur sont rangées dans le même ordre que leurs numérateurs.',
      solution: `Étape 1 : $${k} = ${F(k * d, d)}$.\nÉtape 2 : on veut $${F('\\square', d)} ${below ? '<' : '>'} ${F(k * d, d)}$ : le nombre écrit à la place de $\\square$ doit être ${below ? 'plus petit' : 'plus grand'} que $${k * d}$.\nLe ${below ? 'plus grand' : 'plus petit'} entier qui convient est $${ans}$.`,
      skill: 'Comparer',
      _v: { k: '6N6.maxnum', d, kk: k, below }
    });
  });
G._6X_add('6N6', 3, function () {
    let a, b; do { b = this.randInt(2, 8); a = this.randInt(1, 2 * b); } while (this.gcd(a, b) !== 1 || a === b);
    const m = this.randInt(1, 4), x = a * m;
    return mk('6N6', 3, {
      title: 'Retrouver la longueur de l\'unité',
      statement: `Sur une demi-droite graduée d'origine O, le point A a pour abscisse $${F(a, b)}$.\nSur le dessin, la longueur OA mesure $${x}$ cm.\n**Quelle est la longueur de l'unité (de O au point d'abscisse 1), en cm ?**`,
      type: 'exact', answer: String(b * m), placeholder: 'Ex : 6',
      hint1: `$${F(a, b)}$, c'est $${a}$ fois $${F(1, b)}$ : cherche d'abord la longueur qui correspond à $${F(1, b)}$.`,
      hint2: `L'unité est partagée en $${b}$ parts égales de longueur $${F(1, b)}$ d'unité.`,
      solution: `Étape 1 : $${F(a, b)}$ de l'unité mesure $${x}$ cm, donc $${F(1, b)}$ de l'unité mesure $${x} \\div ${a} = ${m}$ cm.\nÉtape 2 : l'unité contient $${b}$ fois $${F(1, b)}$ : $${b} \\times ${m} = ${b * m}$ cm.\nL'unité mesure $${b * m}$ cm.`,
      skill: 'Représenter',
      _v: { k: '6N6.unitlen', a, b, x }
    });
  });
G._6X_origWeight('6N6', 4, 4);
G._6X_add('6N6', 4, function () {
    const notDec = (n, d) => { let m = this.simplifyFraction(n, d)[1]; while (m % 2 === 0) m /= 2; while (m % 5 === 0) m /= 5; return m !== 1; };
    let a, b; do { b = this.randChoice([3, 6, 7, 9, 11, 12]); a = this.randInt(1, 5 * b); } while (!notDec(a, b));
    const r = Math.round(a / b * 10) / 10;
    const h = Math.floor(a * 1000 / b) / 1000;
    const cent = Math.floor(a * 100 / b) % 10;
    return mk('6N6', 4, {
      title: 'Arrondir le quotient d\'une fraction',
      statement: `Le nombre $${F(a, b)}$ n'est pas un nombre décimal.\n**Donner son arrondi au dixième.**`,
      type: 'exact', answer: this._6ans(r), placeholder: 'Ex : 2,3',
      hint1: `$${F(a, b)}$ est le quotient de $${a}$ par $${b}$ : pose la division décimale jusqu'au chiffre des centièmes.`,
      hint2: 'Pour arrondir au dixième, on regarde le chiffre des centièmes : de 0 à 4, on garde le chiffre des dixièmes ; de 5 à 9, on l\'augmente de 1.',
      solution: `Étape 1 : la division de $${a}$ par $${b}$ donne $${F(a, b)} \\approx ${this._6tex(h)}\\dots$\nÉtape 2 : le chiffre des centièmes est $${cent}$, ${cent >= 5 ? 'on augmente donc le chiffre des dixièmes de 1' : 'on garde donc le chiffre des dixièmes'}.\nL'arrondi au dixième de $${F(a, b)}$ est $${this._6tex(r)}$.`,
      skill: 'Calculer',
      _v: { k: '6N6.round10', a, b }
    });
  });
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6N6() {
      const [d, r, v] = pick([[2, 1, 5], [4, 1, 25], [4, 3, 75], [5, 1, 2], [5, 2, 4], [5, 3, 6]]);
      const e = rnd(2, 9), n = e * d + r;
      const faux = v === d ? `${r}` : `${d}`;
      return {
        type: 'relations', sujet: 'de la fraction au décimal', intro: `${nom()} cherche l'écriture décimale de $${fr(n, d)}$.`, fausse: 3,
        lignes: [`$${fr(n, d)} = ${fr(e * d, d)} + ${fr(r, d)}$`, `$${fr(n, d)} = ${e} + ${fr(r, d)}$`, `$${fr(n, d)} = ${e}{,}${faux}$`],
        pourquoi: `$${fr(r, d)}$, c'est $${r} \\div ${d} = 0{,}${v}$. Le dénominateur ne se place pas après la virgule.`,
        correction: `$${fr(n, d)} = ${e} + 0{,}${v} = ${e}{,}${v}$.`,
        demande: `Quelle est l'écriture décimale de $${fr(n, d)}$ ?`, reponse: `${e},${v}`, cible: `${n}/${d}`,
        indice: 'Pense à la fraction comme à une division.', indice2: 'Multiplie chaque résultat décimal proposé par le dénominateur : retrouves-tu le numérateur ?'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N6"] = "e3afbc";
