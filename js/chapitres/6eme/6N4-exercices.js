// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const PH_DEC = 'Ex : 12,5';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate6N4(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const id = '6N4';
      const sk = 'Calculer';
      const tx = v => this._6tex(v);
      if (t === 1) {
        const sub = this.randChoice(['x10', 'x01', 'entier']);
        if (sub === 'x10') {
          const x = this.randInt(1, 99999) / this.randChoice([10, 100, 1000]);
          const m = this.randChoice([10, 100, 1000]);
          const op = this.randChoice(['times', 'div']);
          const res = op === 'times' ? this._6r(x * m) : this._6r(x / m);
          return this._6A_q(id, t, sk, {
            title: op === 'times' ? 'Multiplier par 10, 100 ou 1 000' : 'Diviser par 10, 100 ou 1 000',
            statement: `Calculer :\n$$${tx(x)} \\${op} ${tx(m)}$$`,
            type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
            hint1: op === 'times' ? `Multiplier par $${tx(m)}$ : chaque chiffre prend une valeur $${tx(m)}$ fois plus grande.` : `Diviser par $${tx(m)}$ : chaque chiffre prend une valeur $${tx(m)}$ fois plus petite.`,
            hint2: `Les chiffres se décalent de ${String(m).length - 1} rang${String(m).length > 2 ? 's' : ''} vers la ${op === 'times' ? 'gauche' : 'droite'}.`,
            solution: `${op === 'times' ? 'Multiplier' : 'Diviser'} par $${tx(m)}$ rend chaque chiffre $${tx(m)}$ fois plus ${op === 'times' ? 'grand' : 'petit'} : les chiffres se décalent de ${String(m).length - 1} rang${String(m).length > 2 ? 's' : ''} vers la ${op === 'times' ? 'gauche' : 'droite'} (on complète par des zéros si besoin).\n$$${tx(x)} \\${op} ${tx(m)} = ${tx(res)}$$`,
            _hintLeakOk: res === String(m).length - 1,
            _v: { k: '6N4.prod', f: [[Math.round(x * 1000), 1000], op === 'times' ? [m, 1] : [1, m]] }
          });
        }
        if (sub === 'x01') {
          const x = this.randInt(1, 99999) / this.randChoice([1, 10, 100]);
          const m = this.randChoice([10, 100, 1000]);
          const res = this._6r(x / m);
          return this._6A_q(id, t, sk, {
            title: 'Multiplier par 0,1 ; 0,01 ou 0,001',
            statement: `Calculer :\n$$${tx(x)} \\times ${tx(1 / m)}$$`,
            type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
            hint1: `Multiplier par $${tx(1 / m)}$, c'est diviser par $${tx(m)}$.`,
            hint2: `Les chiffres se décalent de ${String(m).length - 1} rang${String(m).length > 2 ? 's' : ''} vers la droite.`,
            solution: `Multiplier par $${tx(1 / m)}$, c'est prendre $${tx(1 / m)}$ fois le nombre, c'est-à-dire le diviser par $${tx(m)}$ : les chiffres se décalent de ${String(m).length - 1} rang${String(m).length > 2 ? 's' : ''} vers la droite.\n$$${tx(x)} \\times ${tx(1 / m)} = ${tx(x)} \\div ${tx(m)} = ${tx(res)}$$`,
            _hintLeakOk: res === m || res === String(m).length - 1,
            _v: { k: '6N4.prod', f: [[Math.round(x * 100), 100], [1, m]] }
          });
        }
        const n = this.randInt(2, 9), a = this.randInt(11, 99);
        const res = this._6r(n * a / 10);
        return this._6A_q(id, t, sk, {
          title: 'Multiplier un décimal par un entier',
          statement: `Calculer :\n$$${n} \\times ${tx(a / 10)}$$`,
          type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
          hint1: 'Calcule d\'abord le produit sans tenir compte de la virgule, puis place-la.',
          hint2: 'Le facteur décimal a un chiffre après la virgule : le produit aussi.',
          solution: `**Étape 1 :** on calcule sans la virgule : $${n} \\times ${a} = ${n * a}$.\n**Étape 2 :** $${tx(a / 10)}$ a un chiffre après la virgule, donc le produit aussi : $${n} \\times ${tx(a / 10)} = ${tx(res)}$.\nContrôle : $${n} \\times ${Math.round(a / 10)} = ${n * Math.round(a / 10)}$, proche du résultat.`,
          _v: { k: '6N4.prod', f: [[n, 1], [a, 10]] }
        });
      }
      if (t === 2) {
        const sub = this.randChoice(['dec_dec', 'connu', 'prix']);
        if (sub === 'dec_dec') {
          const a = this.randInt(2, 99), b = this.randInt(2, 99);
          const res = this._6r(a * b / 100);
          return this._6A_q(id, t, sk, {
            title: 'Produit de deux décimaux',
            statement: `Calculer :\n$$${tx(a / 10)} \\times ${tx(b / 10)}$$`,
            type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
            hint1: 'Calcule le produit des deux nombres sans tenir compte des virgules.',
            hint2: 'Il y a un chiffre après la virgule dans chaque facteur : le produit en a deux au total.',
            solution: `$${a} \\times ${b} = ${a * b}$ ; on place 2 chiffres après la virgule : $${tx(a / 10)} \\times ${tx(b / 10)} = ${tx(res)}$.`,
            _v: { k: '6N4.prod', f: [[a, 10], [b, 10]] }
          });
        }
        if (sub === 'connu') {
          const a = this.randInt(12, 99), b = this.randInt(12, 99);
          const s1 = this.randInt(0, 2), s2 = this.randInt(1, 2);
          const A = a / Math.pow(10, s1), B = b / Math.pow(10, s2);
          const res = this._6r(a * b / Math.pow(10, s1 + s2));
          return this._6A_q(id, t, 'Raisonner', {
            title: 'Utiliser un produit connu',
            statement: `On sait que $${a} \\times ${b} = ${tx(a * b)}$.\nEn déduire :\n$$${tx(A)} \\times ${tx(B)}$$`,
            type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
            hint1: 'Compte le nombre total de chiffres après la virgule dans les deux facteurs.',
            hint2: 'Le nombre de chiffres après la virgule du produit est la somme des nombres de chiffres après la virgule des deux facteurs.',
            solution: `**Étape 1 :** $${tx(A)}$ a ${s1} chiffre${s1 > 1 ? 's' : ''} après la virgule et $${tx(B)}$ en a ${s2}.\n**Étape 2 :** le produit en a donc $${s1} + ${s2} = ${s1 + s2}$ : on place la virgule dans $${tx(a * b)}$.\n$$${tx(A)} \\times ${tx(B)} = ${tx(res)}$$`,
            _v: { k: '6N4.prod', f: [[a, Math.pow(10, s1)], [b, Math.pow(10, s2)]] }
          });
        }
        const p = this.randInt(105, 999);
        const n = this.randInt(2, 9);
        const prod = this.randChoice([['kg de pommes', 'kg'], ['kg de carottes', 'kg'], ['m de tissu', 'm'], ['L de jus d\'orange', 'L'], ['m de ruban', 'm']]);
        const res = this._6r(p * n / 100);
        return this._6A_q(id, t, 'Modéliser', {
          title: 'Problème : prix de plusieurs unités',
          statement: `1 ${prod[0]} coûte ${this._6A_money(p)} €.\n**Combien coûtent ${n} ${prod[1]} ?** (en euros)`,
          type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
          hint1: 'Le prix est proportionnel à la quantité achetée : on multiplie.',
          hint2: `Calcule $${n} \\times ${tx(p / 100)}$.`,
          solution: `Le prix est proportionnel à la quantité : ${n} fois plus de marchandise coûte ${n} fois plus cher.\n$$${n} \\times ${tx(p / 100)} = ${tx(res)}$$\n${n} ${prod[1]} coûtent **${this._6txt(res)} €**.`,
          _v: { k: '6N4.prod', f: [[n, 1], [p, 100]] }
        });
      }
      if (t === 3) {
        const sub = this.randChoice(['ordre', 'dec_dec2', 'prix_masse']);
        if (sub === 'ordre') {
          let a, b;
          do { a = this.randInt(110, 999); b = this.randInt(110, 999); } while (a % 100 === 50 || b % 100 === 50);
          const ra = Math.round(a / 100) * 10, rb = Math.round(b / 100) * 10;
          const og = ra * rb;
          const q = this._6A_q(id, t, 'Calculer', {
            title: 'Ordre de grandeur d\'un produit',
            statement: `En arrondissant chaque facteur à la dizaine, donner un ordre de grandeur de :\n$$${tx(a / 10)} \\times ${tx(b / 10)}$$`,
            hint1: 'Arrondis chaque facteur à la dizaine la plus proche.',
            hint2: 'Pour arrondir à la dizaine, on regarde le chiffre des unités : de 0 à 4, dizaine inférieure ; de 5 à 9, dizaine supérieure.',
            solution: `**Étape 1 :** on arrondit chaque facteur à la dizaine : $${tx(a / 10)} \\approx ${ra}$ et $${tx(b / 10)} \\approx ${rb}$.\n**Étape 2 :** $${ra} \\times ${rb} = ${tx(og)}$.\nL'ordre de grandeur est **$${tx(og)}$**.`,
            _v: { k: '6N4.ordre', a, b }
          });
          return this._6mcq(q, String(og), [String(og * 10), String(og / 10), String(ra + rb), String(og + ra * 10)]);
        }
        if (sub === 'dec_dec2') {
          const a = this.randInt(101, 999), b = this.randInt(11, 99);
          const res = this._6r(a * b / 1000);
          return this._6A_q(id, t, sk, {
            title: 'Produit de deux décimaux',
            statement: `Calculer :\n$$${tx(a / 100)} \\times ${tx(b / 10)}$$`,
            type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
            hint1: 'Calcule le produit sans les virgules, puis place la virgule.',
            hint2: 'Le produit a autant de chiffres après la virgule que les deux facteurs réunis.',
            solution: `**Étape 1 :** sans les virgules : $${a} \\times ${b} = ${tx(a * b)}$.\n**Étape 2 :** les facteurs ont $2 + 1 = 3$ chiffres après la virgule, donc le produit aussi :\n$$${tx(a / 100)} \\times ${tx(b / 10)} = ${tx(res)}$$\nContrôle : $${Math.round(a / 100)} \\times ${Math.round(b / 10)} = ${Math.round(a / 100) * Math.round(b / 10)}$, ordre de grandeur cohérent.`,
            _v: { k: '6N4.prod', f: [[a, 100], [b, 10]] }
          });
        }
        const p = this.randInt(21, 199) * 5;
        const m = this.randInt(3, 49) * 2;
        const res = this._6r(p * m / 1000);
        const prod = this.randChoice(['fromage', 'cerises', 'raisin', 'tomates', 'poisson', 'café']);
        return this._6A_q(id, t, 'Modéliser', {
          title: 'Problème : prix au kilogramme',
          statement: `Le kilogramme de ${prod} coûte ${this._6A_money(p)} €. On en achète ${this._6txt(m / 10)} kg.\n**Quel est le prix à payer ?** (en euros)`,
          type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
          hint1: 'Prix à payer = prix d\'un kilogramme × masse en kilogrammes.',
          hint2: `Calcule $${tx(p / 100)} \\times ${tx(m / 10)}$.`,
          solution: `Le prix est proportionnel à la masse : prix à payer = prix d'un kilogramme × masse.\n$$${tx(p / 100)} \\times ${tx(m / 10)} = ${tx(res)}$$\nLe prix à payer est **${this._6txt(res)} €**.`,
          _v: { k: '6N4.prod', f: [[p, 100], [m, 10]] }
        });
      }
      const sub = this.randChoice(['facteur', 'produit3', 'comparaison']);
      if (sub === 'facteur') {
        const nz = () => { let v; do { v = this.randInt(12, 98); } while (v % 10 === 0); return v; };
        const a = nz(), b = nz(), c = a * b;
        const [ea, ec] = this.randChoice([[-1, 1], [-1, -3], [-1, -2], [-2, -1], [-2, -3], [-2, 1], [1, -1], [1, -2], [1, 2]]);
        const p10 = e => Math.pow(10, e);
        const A = this._6r(a * p10(ea)), C = this._6r(c * p10(ec)), m = this._6r(b * p10(ec - ea));
        const rel = e => (e > 0 ? `en multipliant par $${tx(p10(e))}$` : `en divisant par $${tx(p10(-e))}$`);
        return this._6A_q(id, t, 'Raisonner', {
          title: 'Facteur manquant',
          statement: `On sait que $${a} \\times ${b} = ${tx(c)}$.\nSans poser de multiplication, compléter :\n$$${tx(A)} \\times \\dots = ${tx(C)}$$`,
          type: 'exact', answer: this._6ans(m), placeholder: PH_DEC,
          hint1: `Compare $${tx(A)}$ avec $${a}$, puis $${tx(C)}$ avec $${tx(c)}$ : par combien chaque nombre a-t-il été multiplié ou divisé ?`,
          hint2: `On passe de $${a}$ à $${tx(A)}$ ${rel(ea)}. Cherche comment passer de $${tx(c)}$ à $${tx(C)}$, puis déduis-en ce que devient le facteur $${b}$.`,
          solution: `**Étape 1 :** on passe de $${a}$ à $${tx(A)}$ ${rel(ea)}.\n**Étape 2 :** on passe de $${tx(c)}$ à $${tx(C)}$ ${rel(ec)}.\n**Étape 3 :** pour que le produit devienne $${tx(C)}$ alors que le premier facteur est devenu $${tx(A)}$, on obtient le facteur manquant à partir de $${b}$ ${rel(ec - ea)}.\n$$${tx(A)} \\times ${tx(m)} = ${tx(C)}$$`,
          _v: { k: '6N4.facteur', x100: Math.round(A * 100), y1e5: Math.round(C * 1e5) }
        });
      }
      if (sub === 'produit3') {
        const a = this.randChoice([5, 25, 4, 2, 125]);
        const den = a === 125 ? 1000 : a === 25 ? 100 : 10;
        const c = a === 125 ? 8 : a === 25 ? 4 : a === 5 ? 2 : a === 4 ? 25 : 5;
        const b = this.randInt(11, 999);
        const res = this._6r(a / den * b / 10 * c);
        return this._6A_q(id, t, 'Calculer', {
          title: 'Produit astucieux de trois facteurs',
          statement: `Calculer astucieusement :\n$$${tx(a / den)} \\times ${tx(b / 10)} \\times ${c}$$`,
          type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
          hint1: 'Dans un produit, on peut changer l\'ordre des facteurs.',
          hint2: 'Cherche deux facteurs dont le produit est un nombre « rond » (entier).',
          solution: `$$${tx(a / den)} \\times ${c} \\times ${tx(b / 10)} = ${tx(this._6r(a / den * c))} \\times ${tx(b / 10)} = ${tx(res)}$$`,
          _v: { k: '6N4.prod', f: [[a, den], [b, 10], [c, 1]] }
        });
      }
      const x = this.randInt(11, 999) / 10;
      const kind = this.randChoice(['lt', 'gt', 'eq']);
      const f = kind === 'lt' ? this.randInt(1, 9) / 10 : kind === 'gt' ? this.randInt(11, 39) / 10 : 1;
      const correct = kind === 'lt' ? 'plus petit que' : kind === 'gt' ? 'plus grand que' : 'égal à';
      const q = this._6A_q(id, t, 'Raisonner', {
        title: 'Multiplier par un nombre plus petit que 1',
        statement: `Sans effectuer le calcul, compléter : le produit $${tx(x)} \\times ${tx(f)}$ est … $${tx(x)}$.`,
        hint1: 'Compare le second facteur à 1.',
        hint2: 'Pour un nombre de départ positif non nul, multiplier par un nombre inférieur à 1 donne un résultat inférieur à ce nombre ; multiplier par un nombre supérieur à 1 donne un résultat supérieur.',
        solution: `Comme $${tx(f)}$ est ${kind === 'lt' ? 'plus petit que 1' : kind === 'gt' ? 'plus grand que 1' : 'égal à 1'}, le produit est **${correct}** $${tx(x)}$ (il vaut $${tx(this._6r(x * f))}$).`,
        _v: { k: '6N4.compare', x10: Math.round(x * 10), f10: Math.round(f * 10) }
      });
      return this._6mcq(q, correct, ['plus petit que', 'plus grand que', 'égal à']);
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N4'];
const REG = G._6X_reg = G._6X_reg || {};
const slot = (id, t) => {
    REG[id] = REG[id] || {};
    REG[id][t] = REG[id][t] || { fams: [], w: 3, drop: new Set() };
    return REG[id][t];
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6X_drop(id, t, keys) { keys.forEach(k => slot(id, t).drop.add(k)); }
});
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
const PH_DEC = 'Ex : 12,5';
const PRENOMS = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina', 'Yanis', 'Emma'];
G._6X_add('6N4', 1, function () {
    const f = this.randChoice([[5, 2, 'la moitié', '0,5'], [5, 2, 'la moitié', '0,5'], [25, 4, 'le quart', '0,25']]);
    const k = f[1];
    let n = this.randInt(3, 60) * k;
    if (Math.random() < 0.4 && k === 2) n = this.randInt(11, 199) * 2 / 10;
    const res = this._6r(n / k);
    const tx = v => this._6tex(v);
    return this._6A_q('6N4', 1, 'Calculer', {
      title: `Multiplier par ${f[3]}`,
      statement: `Calculer mentalement :\n$$${tx(n)} \\times ${tx(f[0] / (k === 2 ? 10 : 100))}$$`,
      type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
      hint1: `Écris $${tx(f[0] / (k === 2 ? 10 : 100))}$ sous la forme d'une fraction simple.`,
      hint2: `Multiplier par $${tx(f[0] / (k === 2 ? 10 : 100))}$, c'est prendre ${f[2]} du nombre.`,
      solution: `$${tx(f[0] / (k === 2 ? 10 : 100))} = \\frac{1}{${k}}$ : multiplier par $${tx(f[0] / (k === 2 ? 10 : 100))}$, c'est prendre ${f[2]}, donc diviser par ${k}.\n$$${tx(n)} \\times ${tx(f[0] / (k === 2 ? 10 : 100))} = ${tx(n)} \\div ${k} = ${tx(res)}$$`,
      _v: { k: '6N4.moitie', n100: Math.round(n * 100), div: k }
    });
  });
G._6X_add('6N4', 1, function () {
    let n;
    do { n = this.randInt(2, 99); } while (n % 10 === 0);
    const res = this._6r(n / 100);
    const tx = v => this._6tex(v);
    return this._6A_q('6N4', 1, 'Calculer', {
      title: 'Un dixième d\'un dixième',
      statement: `Calculer :\n$$${n} \\times 0{,}1 \\times 0{,}1$$`,
      type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
      hint1: 'Commence par calculer $0{,}1 \\times 0{,}1$.',
      hint2: '$0{,}1 \\times 0{,}1 = 0{,}01$, et multiplier par $0{,}01$ revient à diviser par $100$.',
      solution: `Un dixième d'un dixième, c'est un centième : $0{,}1 \\times 0{,}1 = 0{,}01$.\n$$${n} \\times 0{,}01 = ${n} \\div 100 = ${tx(res)}$$`,
      _v: { k: '6N4.dix', n }
    });
  });
G._6X_origWeight('6N4', 1, 3);
G._6X_add('6N4', 2, function () {
    const L = this.randInt(21, 99), l = this.randInt(11, Math.min(39, L - 1));
    const ctx = this.randChoice(['un potager', 'une terrasse', 'une chambre', 'un tapis']);
    const A = this._6r(L * l / 100);
    const tx = v => this._6tex(v);
    return this._6A_q('6N4', 2, 'Modéliser', {
      title: 'Aire d\'un rectangle aux dimensions décimales',
      statement: `${ctx.charAt(0).toUpperCase() + ctx.slice(1)} rectangulaire mesure $${tx(L / 10)}$ m de long et $${tx(l / 10)}$ m de large.\n**Quelle est son aire, en m² ?**`,
      type: 'exact', answer: this._6ans(A), placeholder: PH_DEC,
      hint1: 'Calcule le produit sans les virgules, puis place la virgule.',
      hint2: 'Aire d\'un rectangle = longueur × largeur (dans la même unité).',
      solution: `**Étape 1 :** $\\mathcal{A} = L \\times \\ell = ${tx(L / 10)} \\times ${tx(l / 10)}$.\n**Étape 2 :** $${L} \\times ${l} = ${L * l}$ ; les facteurs ont $1 + 1 = 2$ chiffres après la virgule.\n$$${tx(L / 10)} \\times ${tx(l / 10)} = ${tx(A)}$$\nL'aire est **${this._6txt(A)} m²**.`,
      _v: { k: '6N4.aire', L, l }
    });
  });
G._6X_add('6N4', 2, function () {
    const m = this.randChoice([10, 100, 1000]);
    const ctx = this.randChoice([
      ['Un paquet de', 'feuilles pèse', 'g', 'Quelle est la masse d\'une feuille, en g ?'],
      ['Un lot de', 'clous coûte', '€', 'Quel est le prix d\'un clou, en euros ?'],
      ['Une pile de', 'pièces identiques mesure', 'mm de haut', 'Quelle est l\'épaisseur d\'une pièce, en mm ?']
    ]);
    let tot, res;
    do { tot = this.randInt(11, 9999) / (Math.random() < 0.5 ? 10 : 1); res = this._6r(tot / m); } while (res === Math.round(res) && res <= 10);
    const tx = v => this._6tex(v);
    return this._6A_q('6N4', 2, 'Modéliser', {
      title: 'Diviser par 10, 100 ou 1 000 dans un problème',
      statement: `${ctx[0]} $${tx(m)}$ ${ctx[1]} $${tx(tot)}$ ${ctx[2]}.\n**${ctx[3]}**`,
      type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
      hint1: 'Pour passer de tout le lot à un seul objet, quelle opération faut-il faire ?',
      hint2: 'Diviser par 10, 100 ou 1 000 décale les chiffres d\'un, deux ou trois rangs vers la droite.',
      solution: `Un objet représente une part sur $${tx(m)}$ : on divise par $${tx(m)}$, les chiffres se décalent de ${String(m).length - 1} rang${String(m).length > 2 ? 's' : ''} vers la droite.\n$$${tx(tot)} \\div ${tx(m)} = ${tx(res)}$$`,
      _hintLeakOk: res === 100,
      _v: { k: '6N4.div10', tot10: Math.round(tot * 10), m }
    });
  });
G._6X_add('6N4', 2, function () {
    let p, q;
    do { p = this.randInt(2, 9); q = this.randInt(2, 9); } while (p * q === 10);
    const eb = this.randChoice([1, 1, 2]);
    const tx = v => this._6tex(v);
    const B = eb === 1 ? q / 10 : q / 100, u = eb === 1 ? '0{,}1' : '0{,}01', pv = eb === 1 ? '0{,}01' : '0{,}001';
    const res = this._6r(p * q / Math.pow(10, 1 + eb));
    return this._6A_q('6N4', 2, 'Calculer', {
      title: 'Un produit par décomposition',
      statement: `En décomposant chaque facteur, calculer :\n$$${tx(p / 10)} \\times ${tx(B)}$$`,
      type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
      hint1: 'Écris chaque facteur comme un entier multiplié par $0{,}1$ ou par $0{,}01$.',
      hint2: `$${tx(p / 10)} \\times ${tx(B)} = (${p} \\times ${q}) \\times (0{,}1 \\times ${u})$.`,
      solution: `$${tx(p / 10)} = ${p} \\times 0{,}1$ et $${tx(B)} = ${q} \\times ${u}$. On regroupe les entiers d'un côté et le reste de l'autre :\n$$${tx(p / 10)} \\times ${tx(B)} = (${p} \\times ${q}) \\times (0{,}1 \\times ${u}) = ${p * q} \\times ${pv} = ${tx(res)}$$`,
      _v: { k: '6N4.decomp', p, q, eb }
    });
  });
G._6X_add('6N4', 2, function () {
    let a, b;
    do { a = this.randInt(13, 79); b = this.randInt(12, 49); } while (a % 10 === 0 || b % 10 === 0 || a <= b || a * b % 100 === 0);
    const obj = this.randChoice(['Une affiche rectangulaire', 'Un panneau rectangulaire', 'Une planche rectangulaire', 'Un set de table rectangulaire']);
    const tx = v => this._6tex(v);
    const res = this._6r(a * b / 100);
    return this._6A_q('6N4', 2, 'Modéliser', {
      title: 'Un produit de décimaux lu dans une aire',
      statement: `${obj} mesure $${tx(a / 10)}\\text{ dm}$ de long et $${tx(b / 10)}\\text{ dm}$ de large.\nEn passant par les centimètres, **quelle est son aire, en dm² ?**`,
      type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
      hint1: 'Convertis chaque longueur en centimètres, calcule l\'aire en cm², puis utilise $1\\text{ dm}^2 = 100\\text{ cm}^2$.',
      hint2: `En centimètres, les dimensions sont $${tx(a / 10)} \\times 10$ et $${tx(b / 10)} \\times 10$.`,
      solution: `**Étape 1 :** en centimètres, les dimensions sont $${a}\\text{ cm}$ et $${b}\\text{ cm}$.\n**Étape 2 :** l'aire est $${a} \\times ${b} = ${tx(a * b)}\\text{ cm}^2$.\n**Étape 3 :** comme $1\\text{ dm}^2 = 100\\text{ cm}^2$, l'aire est $${tx(res)}\\text{ dm}^2$.\nOn retrouve ainsi $${tx(a / 10)} \\times ${tx(b / 10)} = ${tx(res)}$.`,
      _v: { k: '6N4.airedm', a, b }
    });
  });
G._6X_origWeight('6N4', 2, 3);
G._6X_add('6N4', 3, function () {
    const K = this.randChoice([[99, 100, -1], [101, 100, 1], [9, 10, -1], [11, 10, 1], [999, 1000, -1]]);
    const x = this.randInt(11, 99) / 10;
    const tx = v => this._6tex(v);
    const big = this._6r(x * K[1]);
    const res = this._6r(x * K[0]);
    return this._6A_q('6N4', 3, 'Calculer', {
      title: 'Produit astucieux (distributivité)',
      statement: `Calculer astucieusement, sans poser l'opération :\n$$${tx(x)} \\times ${K[0]}$$`,
      type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
      hint1: `Écris $${K[0]}$ comme un nombre rond ${K[2] < 0 ? 'moins' : 'plus'} 1.`,
      hint2: 'Multiplier un nombre par une somme (ou une différence), c\'est multiplier par chaque terme puis additionner (ou soustraire) les produits.',
      solution: `$${K[0]} = ${tx(K[1])} ${K[2] < 0 ? '-' : '+'} 1$, donc :\n$$${tx(x)} \\times ${K[0]} = ${tx(x)} \\times ${tx(K[1])} ${K[2] < 0 ? '-' : '+'} ${tx(x)} = ${tx(big)} ${K[2] < 0 ? '-' : '+'} ${tx(x)} = ${tx(res)}$$`,
      _v: { k: '6N4.distrib', x10: Math.round(x * 10), m: K[0] }
    });
  });
G._6X_add('6N4', 3, function () {
    const pk = this.randInt(13, 69) * 10;
    const mk = this.randInt(12, 39);
    const n = this.randInt(2, 6), pu = this.randInt(45, 299);
    const fruit = this.randChoice(['pommes', 'poires', 'tomates', 'clémentines', 'pêches']);
    const art = this.randChoice(['bouteilles de jus', 'paquets de gâteaux', 'yaourts à boire', 'baguettes']);
    const c1 = pk * mk / 10;
    const tot = c1 + n * pu;
    const billet = [10, 20, 50].find(bb => bb * 100 > tot);
    const rendu = billet * 100 - tot;
    const nom = this.randChoice(PRENOMS);
    const tx = v => this._6tex(v);
    return this._6A_q('6N4', 3, 'Modéliser', {
      title: 'Problème : courses et rendu de monnaie',
      statement: `${nom} achète $${tx(mk / 10)}$ kg de ${fruit} à ${this._6A_money(pk)} € le kilogramme et ${n} ${art} à ${this._6A_money(pu)} € l'unité. Il paie avec un billet de ${billet} €.\n**Combien d'euros lui rend-on ?**`,
      type: 'exact', answer: this._6ans(rendu / 100), placeholder: PH_DEC,
      hint1: 'Calcule séparément le prix des fruits et celui des autres articles, puis le total.',
      hint2: 'Prix = prix unitaire × quantité ; monnaie rendue = somme donnée − prix total.',
      solution: `**Étape 1 :** fruits : $${tx(pk / 100)} \\times ${tx(mk / 10)} = ${tx(c1 / 100)}$ €.\n**Étape 2 :** articles : $${n} \\times ${tx(pu / 100)} = ${tx(n * pu / 100)}$ €.\n**Étape 3 :** total : $${tx(c1 / 100)} + ${tx(n * pu / 100)} = ${tx(tot / 100)}$ €.\n**Étape 4 :** rendu : $${billet} - ${tx(tot / 100)} = ${tx(rendu / 100)}$ €.\nOn lui rend **${this._6A_money(rendu)} €**.`,
      _v: { k: '6N4.courses', pk, mk, n, pu, billet }
    });
  });
G._6X_add('6N4', 3, function () {
    let p, q;
    do { p = this.randInt(2, 9); q = this.randInt(2, 9); } while (p * q === p + q);
    const ea = this.randChoice([1, 1, 2]), eb = this.randChoice([1, 2, 2]), e = ea + eb;
    const POW = ['1', '0{,}1', '0{,}01', '0{,}001', '0{,}0001', '0{,}00001'];
    const tx = v => this._6tex(v);
    const A = p / Math.pow(10, ea), B = q / Math.pow(10, eb);
    const opt = (s, k) => `$(${p} ${s} ${q}) \\times ${POW[k]}$`;
    const q0 = this._6A_q('6N4', 3, 'Raisonner', {
      title: 'Reconnaître la bonne décomposition',
      statement: `Quel calcul est égal à $${tx(A)} \\times ${tx(B)}$ ?`,
      hint1: 'Écris chaque facteur comme un entier multiplié par $0{,}1$ ou par $0{,}01$.',
      hint2: 'Regroupe les deux entiers d\'un côté, et les $0{,}1$ ou $0{,}01$ de l\'autre.',
      solution: `$${tx(A)} = ${p} \\times ${POW[ea]}$ et $${tx(B)} = ${q} \\times ${POW[eb]}$. On regroupe :\n$$${tx(A)} \\times ${tx(B)} = (${p} \\times ${q}) \\times (${POW[ea]} \\times ${POW[eb]}) = (${p} \\times ${q}) \\times ${POW[e]}$$`,
      _v: { k: '6N4.decompmcq', p, q, e }
    });
    return this._6mcq(q0, opt('\\times', e), [opt('\\times', e - 1), opt('\\times', e + 1), opt('+', e)]);
  });
G._6X_origWeight('6N4', 3, 3);
G._6X_add('6N4', 4, function () {
    const r = this.randChoice([[2, 9], [11, 19], [21, 30]]);
    let a;
    do { a = this.randInt(r[0], r[1]); } while (a % 10 === 0);
    const s = this.randChoice([10, 100]);
    const sq = a * a;
    const tx = v => this._6tex(v);
    return this._6A_q('6N4', 4, 'Chercher', {
      title: 'Le nombre caché',
      statement: `Je suis un nombre décimal positif. Quand on me multiplie par moi-même, on obtient $${tx(sq / (s * s))}$.\n**Qui suis-je ?**`,
      type: 'exact', answer: this._6ans(a / s), placeholder: PH_DEC,
      hint1: 'Oublie d\'abord la virgule : quel entier, multiplié par lui-même, donne ce nombre sans virgule ?',
      hint2: 'Le produit d\'un nombre par lui-même a deux fois plus de chiffres après la virgule que ce nombre.',
      solution: `**Étape 1 :** sans la virgule, $${a} \\times ${a} = ${sq}$.\n**Étape 2 :** $${tx(sq / (s * s))}$ a ${2 * String(s).length - 2} chiffres après la virgule (en comptant les zéros), donc le nombre cherché en a ${String(s).length - 1}.\n$$${tx(a / s)} \\times ${tx(a / s)} = ${tx(sq / (s * s))}$$`,
      _v: { k: '6N4.carre', a, s }
    });
  });
G._6X_add('6N4', 4, function () {
    const N = this.randInt(12, 95);
    const F = this.shuffle([9, 99, 101, 11, 5, 15, 102, 98, 90, 50, 120, 150]).slice(0, 4);
    const ask = this.randChoice(['grand', 'petit']);
    const best = ask === 'grand' ? Math.max(...F) : Math.min(...F);
    const fmt = f => `$${N} \\times ${this._6tex(f / 100)}$`;
    const q = this._6A_q('6N4', 4, 'Raisonner', {
      title: 'Comparer des produits sans les calculer',
      statement: this.randChoice([
        `Sans effectuer les calculs, quel est le **plus ${ask}** de ces produits ?`,
        `Les quatre produits proposés ont le même premier facteur, $${N}$. Sans les calculer, quel est le **plus ${ask}** ?`,
        `Un article coûte $${N}$ €. On multiplie son prix par l'un des nombres $${this.shuffle(F.slice()).map(f => this._6tex(f / 100)).join('$ ; $')}$. Sans calculer, quel produit donne le prix le **plus ${ask === 'grand' ? 'élevé' : 'bas'}** ?`,
        `${this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam'])} affirme qu'on peut trouver le **plus ${ask}** de ces produits sans poser aucune multiplication. Lequel est-ce ?`
      ]),
      hint1: 'Tous les produits ont le même premier facteur : compare seulement les seconds facteurs.',
      hint2: 'Pour un nombre de départ positif non nul, multiplier par un nombre inférieur à 1 donne un résultat inférieur à ce nombre ; par un nombre supérieur à 1, un résultat supérieur.',
      solution: `Le premier facteur $${N}$ est le même partout : le produit le plus ${ask} est celui dont le second facteur est le plus ${ask}.\nSeconds facteurs rangés : $${F.slice().sort((x, y) => x - y).map(f => this._6tex(f / 100)).join(' < ')}$.\nRéponse : **${fmt(best)}**.`,
      _v: { k: '6N4.cmpprod', N, F, ask }
    });
    return this._6mcq(q, fmt(best), F.filter(f => f !== best).map(fmt));
  });
G._6X_add('6N4', 4, function () {
    let a, b;
    do { a = this.randInt(10, 39) * 10 + 5; b = this.randInt(2, 9) * 10; } while (a * b % 10000 === 0);
    const tx = v => this._6tex(v);
    const res = this._6r(a * b / 10000);
    return this._6A_q('6N4', 4, 'Modéliser', {
      title: 'Un produit de décimaux lu dans une aire',
      statement: `Une plaque rectangulaire mesure $${tx(a / 100)}\\text{ m}$ de long et $${tx(b / 100)}\\text{ m}$ de large.\nEn passant par les centimètres, **quelle est son aire, en m² ?**`,
      type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
      hint1: 'Convertis chaque longueur en centimètres, calcule l\'aire en cm², puis utilise $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$.',
      hint2: `En centimètres, les dimensions sont $${tx(a / 100)} \\times 100$ et $${tx(b / 100)} \\times 100$.`,
      solution: `**Étape 1 :** en centimètres, la plaque mesure $${a}\\text{ cm}$ sur $${b}\\text{ cm}$.\n**Étape 2 :** son aire est $${a} \\times ${b} = ${tx(a * b)}\\text{ cm}^2$.\n**Étape 3 :** comme $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$, l'aire est $${tx(res)}\\text{ m}^2$.\nOn retrouve ainsi $${tx(a / 100)} \\times ${tx(b / 100)} = ${tx(res)}$.`,
      _v: { k: '6N4.airem', a, b }
    });
  });
G._6X_origWeight('6N4', 4, 2);
G._6X_drop('6N4', 4, ['6N4.compare']);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const NOMBRE = 'Quel est le résultat juste ?';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6N4() {
      if (Math.random() < 0.5) {
        const a = rnd(13, 45), u = rnd(2, 6);
        return {
          type: 'calcul', sujet: 'multiplier astucieusement', intro: calculDe(), fausse: 2,
          lignes: [`$${a} \\times 1${u}$`, `$= ${a} \\times 10 + ${u}$`, `$= ${a * 10} + ${u}$`, `$= ${a * 10 + u}$`],
          pourquoi: `$1${u}$ fois $${a}$, c'est $10$ fois $${a}$ **plus $${u}$ fois $${a}$**, et non plus $${u}$.`,
          correction: `$${a} \\times 1${u} = ${a} \\times 10 + ${a} \\times ${u} = ${a * 10} + ${a * u} = ${a * (10 + u)}$.`,
          demande: NOMBRE, reponse: a * (10 + u),
          indice: `Que veut dire « $1${u}$ fois $${a}$ » ?`, indice2: 'Quand on décompose un facteur en somme, chaque morceau multiplie l\'autre facteur.'
        };
      }
      const a = rnd(2, 4), b = rnd(2, 9 / a | 0);
      const c = rnd(2, 9);
      return {
        type: 'relations', sujet: 'multiplier des décimaux', intro: `${nom()} calcule $${c} \\times 0{,}${a} \\times 0{,}${b}$.`, fausse: 2,
        lignes: [`$${a} \\times ${b} = ${a * b}$`, `$0{,}${a} \\times 0{,}${b} = 0{,}${a * b}$`, `$${c} \\times 0{,}${a * b} = ${dec(c * a * b / 10)}$`],
        pourquoi: `Un dixième multiplié par un dixième donne un **centième** : $0{,}${a} \\times 0{,}${b} = 0{,}0${a * b}$.`,
        correction: `$${c} \\times 0{,}0${a * b} = ${dec(c * a * b / 100)}$.`,
        demande: NOMBRE, reponse: txt(c * a * b / 100), cible: `${c}*0.${a}*0.${b}`,
        indice: 'Remplace les décimaux par des fractions décimales.', indice2: '$\\frac{1}{10} \\times \\frac{1}{10} = \\frac{1}{100}$.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const ordre = (o) => {
    const n = o.etapes.length, place = [...Array(n).keys()];
    do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i));
    const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
    const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
    return {
      type: 'exact', title: o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`,
      skill: o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement',
      statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} ${o.code ? 'lignes' : 'étapes'} ?**\n\n*Écrire les ${n} lettres à la suite, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
      answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
      hint1: o.indice || 'Cherche d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
      hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
      solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
    };
  };
const comparer = (o) => ({
    type: 'exact', title: 'Comparer deux méthodes', skill: 'Choisir une méthode adaptée',
    statement: `${o.sujet} Léa et Tom trouvent le même résultat par deux méthodes justes.\n\n**Méthode de Léa.** ${o.lea}\n\n**Méthode de Tom.** ${o.tom}\n\n**Quel nombre se cache derrière $\\square$ ?**${o.format ? `\n\n*${o.format}*` : ''}`,
    answer: o.answer, hint1: o.indice1, hint2: o.indice2,
    solution: `${o.solution}\n\n**Quelle méthode choisir ?** ${o.choix}`
  });
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_6N4(tier) {
      if (tier > 3) return null;
      const [a, b, d] = pick([[25, 4, 100], [5, 2, 10], [50, 2, 100], [20, 5, 100]]), k = tier === 1 ? rnd(3, 9) : rnd(12, 48, [20, 25, 30, 40]);
      return comparer({
        sujet: `On calcule $${a} \\times ${k} \\times ${b}$.`,
        lea: `Elle calcule de gauche à droite : $${a} \\times ${k} = ${a * k}$, puis $${a * k} \\times ${b} = ${a * k * b}$.`,
        tom: `Il change l'ordre des facteurs : $${a} \\times ${b} = \\square$, puis il multiplie ce résultat par $${k}$ et trouve $${a * k * b}$.`,
        answer: String(d), indice1: 'Dans une multiplication, on peut changer l\'ordre des facteurs.', indice2: `Calcule seulement $${a} \\times ${b}$.`,
        solution: `$${a} \\times ${b} = ${d}$, puis $${d} \\times ${k} = ${d * k}$.`,
        choix: 'Quand deux facteurs donnent $10$ ou $100$, on les regroupe d\'abord : le calcul se fait de tête. Sinon, on calcule dans l\'ordre.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N4"] = "e3afbc";
