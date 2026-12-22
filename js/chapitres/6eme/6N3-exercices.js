// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const PRENOMS6 = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina', 'Yanis', 'Emma'];
const PH_DEC = 'Ex : 12,5';
const PH_INT = 'Ex : 24';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6A_fix2(h) {
      return `${Math.floor(h / 100)}{,}${String(h % 100).padStart(2, '0')}`;
    },
generate6N3(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const id = '6N3';
      const sk = 'Calculer';
      const tx = v => this._6tex(v);
      if (t === 1) {
        const sub = this.randChoice(['add', 'sub', 'complement']);
        if (sub === 'add') {
          const a = this.randInt(11, 999), b = this.randInt(11, 999);
          const s = (a + b) / 10;
          return this._6A_q(id, t, sk, {
            title: 'Additionner deux décimaux',
            statement: `Calculer :\n$$${tx(a / 10)} + ${tx(b / 10)}$$`,
            type: 'exact', answer: this._6ans(s), placeholder: PH_DEC,
            hint1: 'Pose l\'addition en alignant les virgules (unités sous unités, dixièmes sous dixièmes).',
            hint2: 'Additionne d\'abord les dixièmes, sans oublier la retenue.',
            solution: `On pose l'addition en alignant les virgules, puis on calcule de droite à gauche (dixièmes, unités, dizaines…) en reportant les retenues :\n$$${tx(a / 10)} + ${tx(b / 10)} = ${tx(s)}$$\nContrôle : $${Math.round(a / 10)} + ${Math.round(b / 10)} = ${Math.round(a / 10) + Math.round(b / 10)}$, proche du résultat.`,
            _v: { k: '6N3.lin', terms: [[1, a, 10], [1, b, 10]] }
          });
        }
        if (sub === 'sub') {
          const b = this.randInt(11, 499), a = b + this.randInt(5, 500);
          return this._6A_q(id, t, sk, {
            title: 'Soustraire deux décimaux',
            statement: `Calculer :\n$$${tx(a / 10)} - ${tx(b / 10)}$$`,
            type: 'exact', answer: this._6ans((a - b) / 10), placeholder: PH_DEC,
            hint1: 'Pose la soustraction en alignant les virgules.',
            hint2: 'Commence par les dixièmes ; si le chiffre du haut est trop petit, fais une retenue.',
            solution: `On pose la soustraction en alignant les virgules, en commençant par les dixièmes :\n$$${tx(a / 10)} - ${tx(b / 10)} = ${tx((a - b) / 10)}$$\nVérification par l'addition : $${tx((a - b) / 10)} + ${tx(b / 10)} = ${tx(a / 10)}$.`,
            _v: { k: '6N3.lin', terms: [[1, a, 10], [-1, b, 10]] }
          });
        }
        const target = this.randChoice([1, 10]);
        const x = target === 1 ? this.randInt(1, 99) / 100 : this.randInt(1, 99) / 10;
        const ans = this._6r(target - x);
        return this._6A_q(id, t, sk, {
          title: `Compléter à ${target}`,
          statement: `Compléter :\n$$${tx(x)} + \\dots = ${target}$$`,
          type: 'exact', answer: this._6ans(ans), placeholder: PH_DEC,
          hint1: `Cherche ce qu'il manque à $${tx(x)}$ pour atteindre $${target}$ : c'est une soustraction.`,
          hint2: `Calcule $${target} - ${tx(x)}$.`,
          solution: `Le nombre manquant est l'écart entre $${tx(x)}$ et $${target}$ : on calcule une soustraction.\n$$${target} - ${tx(x)} = ${tx(ans)} \\quad \\text{donc} \\quad ${tx(x)} + ${tx(ans)} = ${target}$$\nLe nombre manquant est **$${tx(ans)}$**.`,
          _v: { k: '6N3.lin', terms: [[1, target, 1], [-1, Math.round(x * 100), 100]] }
        });
      }
      if (t === 2) {
        const sub = this.randChoice(['add_mixed', 'sub_int', 'monnaie']);
        if (sub === 'add_mixed') {
          const a = this.randInt(101, 9999), b = this.randInt(11, 999);
          const op = this.randChoice(['+', '-']);
          const A = a / 100, B = b / 10;
          if (op === '-' && A <= B) {
            return this._6A_q(id, t, sk, {
              title: 'Soustraire des décimaux',
              statement: `Calculer :\n$$${tx(B)} - ${tx(A)}$$`,
              type: 'exact', answer: this._6ans(this._6r(B - A)), placeholder: PH_DEC,
              hint1: 'Aligne les virgules et complète par des zéros si besoin.',
              hint2: `$${tx(B)} = ${this._6A_fix2(b * 10)}$.`,
              solution: `On écrit les deux nombres avec deux chiffres après la virgule, puis on pose la soustraction virgules alignées :\n$$${this._6A_fix2(b * 10)} - ${tx(A)} = ${tx(this._6r(B - A))}$$\nVérification : $${tx(this._6r(B - A))} + ${tx(A)} = ${tx(B)}$.`,
              _v: { k: '6N3.lin', terms: [[1, b, 10], [-1, a, 100]] }
            });
          }
          const res = op === '+' ? this._6r(A + B) : this._6r(A - B);
          return this._6A_q(id, t, sk, {
            title: op === '+' ? 'Additionner des décimaux' : 'Soustraire des décimaux',
            statement: `Calculer :\n$$${tx(A)} ${op} ${tx(B)}$$`,
            type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
            hint1: 'Aligne les virgules et complète par des zéros si besoin.',
            hint2: `$${tx(B)} = ${this._6A_fix2(b * 10)}$.`,
            solution: `On complète $${tx(B)}$ par un zéro pour avoir deux chiffres après la virgule, puis on pose l'opération virgules alignées :\n$$${tx(A)} ${op} ${this._6A_fix2(b * 10)} = ${tx(res)}$$`,
            _v: { k: '6N3.lin', terms: [[1, a, 100], [op === '+' ? 1 : -1, b, 10]] }
          });
        }
        if (sub === 'sub_int') {
          const n = this.randInt(5, 60);
          const x = this.randInt(101, n * 100 - 1);
          const res = this._6r(n - x / 100);
          return this._6A_q(id, t, sk, {
            title: 'Soustraire un décimal à un entier',
            statement: `Calculer :\n$$${n} - ${tx(x / 100)}$$`,
            type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
            hint1: `Écris $${n}$ sous la forme $${n}{,}00$ pour aligner les virgules.`,
            hint2: 'Fais attention aux retenues successives.',
            solution: `Un entier a une virgule « invisible » : $${n} = ${n}{,}00$. On pose la soustraction virgules alignées, en gérant les retenues :\n$$${n}{,}00 - ${tx(x / 100)} = ${tx(res)}$$\nVérification : $${tx(res)} + ${tx(x / 100)} = ${n}$.`,
            _v: { k: '6N3.lin', terms: [[1, n, 1], [-1, x, 100]] }
          });
        }
        const nom = this.randChoice(PRENOMS6);
        const p1 = this.randInt(450, 2999), p2 = this.randInt(120, 999);
        const billet = [5, 10, 20, 50].find(b => b * 100 > p1 + p2);
        const rendu = this._6r((billet * 100 - p1 - p2) / 100);
        const art = this.randChoice([['un livre', 'un cahier'], ['une place de cinéma', 'du pop-corn'], ['un T-shirt', 'une casquette'], ['un ballon', 'une gourde'], ['une BD', 'un stylo']]);
        return this._6A_q(id, t, 'Modéliser', {
          title: 'Problème : rendu de monnaie',
          statement: `${nom} achète ${art[0]} à ${this._6A_money(p1)} € et ${art[1]} à ${this._6A_money(p2)} €. ${nom} paie avec un billet de ${billet} €.\n**Combien d'euros lui rend-on ?**`,
          type: 'exact', answer: this._6ans(rendu), placeholder: PH_DEC,
          hint1: 'Calcule d\'abord le prix total des deux achats.',
          hint2: `Puis soustrais ce total à ${billet} €.`,
          solution: `Total : $${tx(p1 / 100)} + ${tx(p2 / 100)} = ${tx((p1 + p2) / 100)}$ €.\nRendu : $${billet} - ${tx((p1 + p2) / 100)} = ${tx(rendu)}$ €.`,
          _v: { k: '6N3.lin', terms: [[1, billet, 1], [-1, p1, 100], [-1, p2, 100]] }
        });
      }
      if (t === 3) {
        const sub = this.randChoice(['ordre', 'somme3', 'manquant']);
        if (sub === 'ordre') {
          let a, b;
          do { a = this.randInt(1000, 9999); b = this.randInt(1000, 9999); } while (a % 1000 === 500 || b % 1000 === 500 || Math.round(a / 1000) === 0);
          const ra = Math.round(a / 1000) * 100, rb = Math.round(b / 1000) * 100;
          const op = ra > rb && Math.random() < 0.5 ? '-' : '+';
          const og = op === '+' ? ra + rb : ra - rb;
          const q = this._6A_q(id, t, 'Calculer', {
            title: 'Ordre de grandeur',
            statement: `En arrondissant chaque nombre à la centaine, donner un ordre de grandeur de :\n$$${tx(a / 10)} ${op} ${tx(b / 10)}$$`,
            hint1: 'Arrondis chaque terme à la centaine la plus proche.',
            hint2: 'Pour arrondir à la centaine, on regarde le chiffre des dizaines : de 0 à 4, on garde la centaine inférieure ; de 5 à 9, on passe à la centaine supérieure.',
            solution: `**Étape 1 :** on arrondit chaque terme à la centaine : $${tx(a / 10)} \\approx ${ra}$ et $${tx(b / 10)} \\approx ${rb}$.\n**Étape 2 :** on calcule mentalement $${ra} ${op} ${rb} = ${og}$.\nL'ordre de grandeur est **${og}**.`,
            _v: { k: '6N3.ordre', a, b, op }
          });
          return this._6mcq(q, String(og), [String(og * 10), String(og + 100), String(Math.abs(og - 100) || 1000), String(og * 100)]);
        }
        if (sub === 'somme3') {
          const a = this.randInt(101, 9999), b = this.randInt(11, 999), c = this.randInt(1, 99);
          const s = this._6r(a / 100 + b / 10 + c);
          return this._6A_q(id, t, sk, {
            title: 'Somme de trois nombres',
            statement: `Calculer :\n$$${tx(a / 100)} + ${tx(b / 10)} + ${c}$$`,
            type: 'exact', answer: this._6ans(s), placeholder: PH_DEC,
            hint1: 'Pose l\'addition en colonnes, virgules alignées (un entier a une virgule « invisible » après les unités).',
            hint2: `$${c} = ${c}{,}00$.`,
            solution: `On écrit tous les nombres avec deux chiffres après la virgule : $${c} = ${c}{,}00$, puis on additionne virgules alignées :\n$$${tx(a / 100)} + ${tx(b / 10)} + ${c} = ${tx(s)}$$`,
            _v: { k: '6N3.lin', terms: [[1, a, 100], [1, b, 10], [1, c, 1]] }
          });
        }
        const a = this.randInt(101, 9999);
        const d = this.randInt(11, 999);
        if (Math.random() < 0.5) {
          const b = a + d * 10;
          return this._6A_q(id, t, sk, {
            title: 'Terme manquant',
            statement: `Compléter :\n$$${tx(a / 100)} + \\dots = ${tx(b / 100)}$$`,
            type: 'exact', answer: this._6ans(this._6r((b - a) / 100)), placeholder: PH_DEC,
            hint1: 'Le terme manquant est la différence entre le résultat et le terme connu.',
            hint2: `Calcule $${tx(b / 100)} - ${tx(a / 100)}$.`,
            solution: `Le terme manquant est la différence entre la somme et le terme connu :\n$$${tx(b / 100)} - ${tx(a / 100)} = ${tx((b - a) / 100)}$$\nVérification : $${tx(a / 100)} + ${tx((b - a) / 100)} = ${tx(b / 100)}$.`,
            _v: { k: '6N3.lin', terms: [[1, b, 100], [-1, a, 100]] }
          });
        }
        return this._6A_q(id, t, sk, {
          title: 'Nombre de départ manquant',
          statement: `Compléter :\n$$\\dots - ${tx(a / 100)} = ${tx(d / 10)}$$`,
          type: 'exact', answer: this._6ans(this._6r(a / 100 + d / 10)), placeholder: PH_DEC,
          hint1: 'Pour retrouver le nombre de départ d\'une soustraction, on fait l\'addition inverse.',
          hint2: `Calcule $${tx(d / 10)} + ${tx(a / 100)}$.`,
          solution: `L'addition est l'opération inverse de la soustraction : le nombre de départ vaut le résultat plus le nombre retranché.\n$$${tx(d / 10)} + ${tx(a / 100)} = ${tx(this._6r(a / 100 + d / 10))}$$\nVérification : $${tx(this._6r(a / 100 + d / 10))} - ${tx(a / 100)} = ${tx(d / 10)}$.`,
          _v: { k: '6N3.lin', terms: [[1, a, 100], [1, d, 10]] }
        });
      }
      const sub = this.randChoice(['enchaine', 'probleme', 'astucieux']);
      if (sub === 'enchaine') {
        const a = this.randInt(2000, 9999), b = this.randInt(101, 1999), c = this.randInt(11, 999), d = this.randInt(101, 999);
        const res = this._6r((a - b) / 100 + c / 10 - d / 100);
        return this._6A_q(id, t, sk, {
          title: 'Calcul enchaîné',
          statement: `Calculer (de gauche à droite) :\n$$${tx(a / 100)} - ${tx(b / 100)} + ${tx(c / 10)} - ${tx(d / 100)}$$`,
          type: 'exact', answer: this._6ans(res), placeholder: PH_DEC,
          hint1: 'Sans parenthèses, additions et soustractions se calculent de gauche à droite.',
          hint2: 'Effectue la première opération, puis utilise son résultat pour la suivante, et ainsi de suite.',
          solution: `$${tx(a / 100)} - ${tx(b / 100)} = ${tx((a - b) / 100)}$ ; puis $${tx((a - b) / 100)} + ${tx(c / 10)} = ${tx(this._6r((a - b) / 100 + c / 10))}$ ; enfin $${tx(this._6r((a - b) / 100 + c / 10))} - ${tx(d / 100)} = ${tx(res)}$.`,
          _v: { k: '6N3.lin', terms: [[1, a, 100], [-1, b, 100], [1, c, 10], [-1, d, 100]] }
        });
      }
      if (sub === 'probleme') {
        const total = this.randInt(12, 30);
        const m = this.randInt(250, total * 30);
        const ap = this.randInt(150, total * 100 - m - 50);
        const ctx = this.randChoice([
          ['Une randonneuse prévoit un parcours de', 'km', 'Le matin, elle parcourt', 'l\'après-midi', 'km', 'Combien de kilomètres lui reste-t-il à parcourir ?'],
          ['Un cycliste doit parcourir', 'km', 'Il parcourt d\'abord', 'puis', 'km', 'Combien de kilomètres lui reste-t-il ?'],
          ['Une citerne contient', 'L', 'On en retire', 'puis', 'L', 'Combien de litres reste-t-il dans la citerne ?']
        ]);
        const rest = this._6r(total - m / 100 - ap / 100);
        return this._6A_q(id, t, 'Modéliser', {
          title: 'Problème à étapes',
          statement: `${ctx[0]} ${total} ${ctx[1]}. ${ctx[2]} ${this._6txt(m / 100)} ${ctx[4]}, ${ctx[3]} ${this._6txt(ap / 100)} ${ctx[4]}.\n**${ctx[5]}**`,
          type: 'exact', answer: this._6ans(rest), placeholder: PH_DEC,
          hint1: 'Calcule d\'abord ce qui a déjà été fait (somme des deux étapes).',
          hint2: `Puis soustrais ce résultat à ${total}.`,
          solution: `Déjà fait : $${tx(m / 100)} + ${tx(ap / 100)} = ${tx((m + ap) / 100)}$.\nReste : $${total} - ${tx((m + ap) / 100)} = ${tx(rest)}$ ${ctx[4]}.`,
          _v: { k: '6N3.lin', terms: [[1, total, 1], [-1, m, 100], [-1, ap, 100]] }
        });
      }
      const x = this.randInt(11, 89), k1 = this.randInt(1, 5);
      const y = this.randInt(101, 899), k2 = this.randInt(1, 5);
      const terms = this.shuffle([[1, x, 10], [1, k1 * 100 - x, 10], [1, y, 100], [1, k2 * 1000 - y, 100]]);
      const ans = k1 * 10 + k2 * 10;
      return this._6A_q(id, t, 'Calculer', {
        title: 'Calcul astucieux',
        statement: `Calculer astucieusement (en regroupant les termes) :\n$$${terms.map(([, n, d]) => tx(n / d)).join(' + ')}$$`,
        type: 'exact', answer: String(ans), placeholder: PH_INT,
        hint1: 'Cherche deux termes dont la somme est un nombre entier.',
        hint2: 'Dans une somme, on peut changer l\'ordre des termes et les regrouper : cherche deux termes dont les parties décimales se complètent.',
        solution: `$$(${tx(x / 10)} + ${tx((k1 * 100 - x) / 10)}) + (${tx(y / 100)} + ${tx((k2 * 1000 - y) / 100)}) = ${k1 * 10} + ${k2 * 10} = ${ans}$$`,
        _v: { k: '6N3.lin', terms }
      });
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N3'];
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
const PH_DEC = 'Ex : 12,5';
const PRENOMS = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina', 'Yanis', 'Emma'];
G._6X_add('6N3', 1, function () {
    const d = this.randChoice([1, 10, 100]);
    const op = this.randChoice(['+', '-']);
    let a = this.randInt(101, 9999);
    if (Math.random() < 0.6) {
      const rank = d === 1 ? 1 : d === 10 ? 10 : 100;
      const digit = Math.floor(a / rank) % 10;
      a += ((op === '+' ? 9 : 0) - digit) * rank;
      if (op === '-' && a < 200) a += 1000;
    }
    const res = op === '+' ? a + d : a - d;
    const tx = v => this._6tex(v);
    const nomD = { 1: 'un centième', 10: 'un dixième', 100: 'une unité' }[d];
    return this._6A_q('6N3', 1, 'Calculer', {
      title: 'Calcul mental : ajouter ou retrancher 1 ; 0,1 ; 0,01',
      statement: `Calculer mentalement :\n$$${tx(a / 100)} ${op} ${tx(d / 100)}$$`,
      type: 'exact', answer: this._6ans(res / 100), placeholder: PH_DEC,
      hint1: `Repère le rang concerné par $${tx(d / 100)}$, puis ${op === '+' ? 'ajoute' : 'retire'} une unité à ce rang.`,
      hint2: 'Si le chiffre de ce rang dépasse neuf (ou passe sous zéro), il faut une retenue : dix unités d\'un rang font une unité du rang de gauche.',
      solution: `${op === '+' ? 'Ajouter' : 'Retrancher'} $${tx(d / 100)}$, c'est ${op === '+' ? 'ajouter' : 'retirer'} ${nomD} au nombre.\n$$${tx(a / 100)} ${op} ${tx(d / 100)} = ${tx(res / 100)}$$`,
      _v: { k: '6N3.mental', a, d, op }
    });
  });
G._6X_origWeight('6N3', 1, 3);
G._6X_add('6N3', 2, function () {
    let a, b, A, B, correct, opts;
    do {
      a = this.randInt(201, 999); b = this.randInt(101, 999);
      A = a / 10; B = b / 100;
      correct = this._6r(A + B);
      opts = [correct, this._6r((a + b) / 100), this._6r(correct * 10), this._6r(correct / 10)];
    } while (new Set(opts).size < 4);
    const fmt = v => `$${this._6tex(v)}$`;
    const q = this._6A_q('6N3', 2, 'Calculer', {
      title: 'Contrôler un résultat par un ordre de grandeur',
      statement: `Sans poser l'opération, choisir le résultat exact de :\n$$${this._6tex(A)} + ${this._6tex(B)}$$`,
      hint1: 'Arrondis chaque terme à l\'unité et calcule mentalement un ordre de grandeur.',
      hint2: 'Un ordre de grandeur s\'obtient en remplaçant chaque nombre par une valeur proche, simple à calculer.',
      solution: `**Ordre de grandeur :** $${this._6tex(A)} \\approx ${Math.round(A)}$ et $${this._6tex(B)} \\approx ${Math.round(B)}$, donc la somme est proche de $${Math.round(A) + Math.round(B)}$.\nLe seul résultat proposé de cet ordre de grandeur est **${fmt(correct)}**.\n(Le résultat $${this._6tex(opts[1])}$ vient d'une erreur classique : chiffres alignés à droite au lieu d'aligner les virgules.)`,
      _v: { k: '6N3.bonresultat', a, b }
    });
    return this._6mcq(q, fmt(correct), opts.slice(1).map(fmt));
  });
G._6X_add('6N3', 2, function () {
    const V = this.randChoice([[99, 'dix', 100, -1], [199, 'vingt', 200, -1], [49, 'cinq', 50, -1], [99, 'un', 100, -1, 100]]);
    const den = V[4] || 10;
    const v = V[0];
    const op = this.randChoice(['+', '-']);
    let x = this.randInt(110, 999) * (den === 100 ? 10 : 1);
    if (op === '-' && x <= v + 10) x += v + 100;
    const res = op === '+' ? x + v : x - v;
    const tx = n => this._6tex(n);
    const round = V[2] / den;
    const eps = this._6r((V[2] - v) / den);
    return this._6A_q('6N3', 2, 'Calculer', {
      title: 'Calcul mental astucieux',
      statement: `Calculer mentalement :\n$$${tx(x / den)} ${op} ${tx(v / den)}$$`,
      type: 'exact', answer: this._6ans(res / den), placeholder: PH_DEC,
      hint1: `$${tx(v / den)}$ est très proche d'un nombre « rond » : ${op === '+' ? 'ajoute' : 'retire'} ce nombre rond, puis corrige.`,
      hint2: `Remplacer $${tx(v / den)}$ par un nombre rond oblige à corriger : si on ${op === '+' ? 'ajoute trop, on retire ensuite l\'excédent' : 'retire trop, on rajoute ensuite l\'excédent'}.`,
      solution: `$${tx(v / den)} = ${tx(round)} - ${tx(eps)}$.\n${op === '+' ? `On ajoute $${tx(round)}$ puis on retire $${tx(eps)}$` : `On retire $${tx(round)}$ puis on rajoute $${tx(eps)}$`} :\n$$${tx(x / den)} ${op} ${tx(round)} ${op === '+' ? '-' : '+'} ${tx(eps)} = ${tx(this._6r(op === '+' ? x / den + round : x / den - round))} ${op === '+' ? '-' : '+'} ${tx(eps)} = ${tx(res / den)}$$`,
      _v: { k: '6N3.astuce', x, v, den, op }
    });
  });
G._6X_origWeight('6N3', 2, 3);
G._6X_add('6N3', 3, function () {
    const items = this.shuffle([['un cahier', 'cahier'], ['un classeur', 'classeur'], ['une trousse', 'trousse'], ['un compas', 'compas'], ['une gomme', 'gomme'], ['un feutre', 'feutre']]).slice(0, 3);
    const p = [this.randInt(95, 899), this.randInt(95, 899), this.randInt(95, 899)];
    const miss = this.randInt(0, 2);
    const total = p[0] + p[1] + p[2];
    const nom = this.randChoice(PRENOMS);
    const lignes = items.map((it, i) => `• ${it[1]} : ${i === miss ? '**…** €' : this._6A_money(p[i]) + ' €'}`).join('\n');
    const known = p.filter((_, i) => i !== miss);
    return this._6A_q('6N3', 3, 'Modéliser', {
      title: 'Problème : ticket de caisse incomplet',
      statement: `Le ticket de caisse ${/^[AEIOUH]/.test(nom) ? "d'" : 'de '}${nom} est taché :\n${lignes}\n• **Total : ${this._6A_money(total)} €**\n**Quel est le prix effacé (${items[miss][1]}) ?** (en euros)`,
      type: 'exact', answer: this._6ans(p[miss] / 100), placeholder: PH_DEC,
      hint1: 'Calcule d\'abord le prix des articles connus.',
      hint2: 'Le prix manquant est la différence entre le total et la somme des prix connus.',
      solution: `**Étape 1 :** articles connus : $${this._6tex(known[0] / 100)} + ${this._6tex(known[1] / 100)} = ${this._6tex((known[0] + known[1]) / 100)}$ €.\n**Étape 2 :** prix effacé : $${this._6tex(total / 100)} - ${this._6tex((known[0] + known[1]) / 100)} = ${this._6tex(p[miss] / 100)}$ €.\nLe prix effacé est **${this._6A_money(p[miss])} €**.`,
      _v: { k: '6N3.ticket', p, miss }
    });
  });
G._6X_add('6N3', 3, function () {
    const OPTS = {
      droite: 'Les derniers chiffres ont été alignés au lieu des virgules.',
      retenue: 'Une retenue a été oubliée.',
      virgule: 'La virgule du résultat est mal placée.',
      juste: 'Aucune : le résultat est juste.'
    };
    const noCarry = (x, y) => {
      let r = 0, m = 1;
      while (x > 0 || y > 0) { r += ((x % 10 + y % 10) % 10) * m; x = Math.floor(x / 10); y = Math.floor(y / 10); m *= 10; }
      return r;
    };
    let a, b, vals;
    do {
      a = this.randInt(1001, 9999); b = this.randInt(11, 999);
      const c = a + 10 * b;
      vals = { juste: c / 100, droite: (a + b) / 100, virgule: c / 1000, retenue: noCarry(a, 10 * b) / 100 };
    } while (a % 10 === 0 || b % 10 === 0 || new Set(Object.values(vals)).size < 4);
    const kind = this.randChoice(['droite', 'retenue', 'virgule', 'juste']);
    const shown = this._6r(vals[kind]);
    const nom = this.randChoice(PRENOMS);
    const tx = v => this._6tex(v);
    const q = this._6A_q('6N3', 3, 'Raisonner', {
      title: 'Analyser une erreur de calcul',
      statement: `${nom} a calculé $${tx(a / 100)} + ${tx(b / 10)}$ et a trouvé $${tx(shown)}$.\n**Quelle erreur a été commise ?**`,
      hint1: 'Calcule toi-même la somme en alignant les virgules, puis compare avec son résultat.',
      hint2: 'Pour additionner des décimaux, on aligne les virgules (unités sous unités, dixièmes sous dixièmes) et on reporte les retenues.',
      solution: `Le résultat exact est $${tx(a / 100)} + ${tx(b / 10)} = ${tx(vals.juste)}$.\n${kind === 'juste' ? `Le résultat trouvé est identique : **${OPTS.juste}**` : kind === 'droite' ? `En alignant les derniers chiffres, on calcule en fait $${tx(a / 100)} + ${tx(b / 100)} = ${tx(vals.droite)}$ : **${OPTS.droite}**` : kind === 'virgule' ? `Les chiffres sont les bons mais le résultat est 10 fois trop petit : **${OPTS.virgule}**` : `Les chiffres diffèrent du résultat exact à cause d'une retenue non reportée : **${OPTS.retenue}**`}`,
      _v: { k: '6N3.erreur', a, b, shown100: Math.round(shown * 1000) }
    });
    return this._6mcq(q, OPTS[kind], Object.values(OPTS).filter(o => o !== OPTS[kind]));
  });
G._6X_origWeight('6N3', 3, 3);
const pyramidSvg = (vals) => {
    const W = 50, H = 28;
    let inner = '';
    const brick = (x, y, txt) => {
      inner += `<rect x="${x}" y="${y}" width="${W * 2}" height="${H}" rx="3" fill="var(--bg-card, #fff7ed)" stroke="#b45309" stroke-width="1.6"/>`;
      inner += G._6svgText(x + W, y + H / 2 + 5, txt, { size: 13 });
    };
    vals[0].forEach((v, i) => brick(10 + i * W * 2, 10 + 2 * H, v));
    vals[1].forEach((v, i) => brick(10 + W + i * W * 2, 10 + H, v));
    brick(10 + 2 * W, 10, vals[2][0]);
    return G._6svg(W * 6 + 20, 3 * H + 20, inner, 320);
  };
G._6X_add('6N3', 4, function () {
    const a = this.randInt(11, 99), b = this.randInt(11, 99), c = this.randInt(11, 99);
    const top = a + 2 * b + c;
    const tx = v => this._6tex(v);
    const fig = pyramidSvg([[tx(a / 10), '?', tx(c / 10)], ['', ''], [tx(top / 10)]]);
    return this._6A_q('6N3', 4, 'Chercher', {
      title: 'Pyramide de nombres décimaux',
      statement: `Dans cette pyramide, chaque brique contient la **somme des deux briques situées juste en dessous**.\n${fig}\n**Quel nombre faut-il écrire à la place de « ? » ?**`,
      type: 'exact', answer: this._6ans(b / 10), placeholder: PH_DEC,
      hint1: 'Exprime les deux briques du milieu à l\'aide de la brique inconnue, puis la brique du sommet.',
      hint2: 'La brique inconnue intervient dans les deux briques du milieu : elle compte deux fois dans le sommet.',
      solution: `Notons $?$ la brique inconnue. Milieu : $${tx(a / 10)} + ?$ et $? + ${tx(c / 10)}$. Sommet : $${tx(a / 10)} + ? + ? + ${tx(c / 10)} = ${tx(top / 10)}$.\n**Étape 1 :** $? + ? = ${tx(top / 10)} - ${tx(a / 10)} - ${tx(c / 10)} = ${tx(2 * b / 10)}$.\n**Étape 2 :** $? = ${tx(2 * b / 10)} \\div 2 = ${tx(b / 10)}$.\nVérification : $${tx((a + b) / 10)} + ${tx((b + c) / 10)} = ${tx(top / 10)}$.`,
      _v: { k: '6N3.pyramide', a, c, top }
    });
  });
G._6X_add('6N3', 4, function () {
    let c, x, y, M;
    do {
      c = this.randInt(30, 90); x = this.randInt(1, 12); y = this.randInt(1, 12);
      M = [[c + x, c - x - y, c + y], [c - x + y, c, c + x - y], [c - y, c + x + y, c - x]];
    } while (x === y || new Set(M.flat()).size < 9 || Math.min(...M.flat()) < 5);
    const r = this.randInt(0, 2), col = this.randInt(0, 2);
    let r2, c2;
    do { r2 = this.randInt(0, 2); c2 = this.randInt(0, 2); } while (r2 === r || c2 === col);
    const tx = v => this._6tex(v / 10);
    const cell = (i, j) => (i === r && j === col ? '?' : i === r2 && j === c2 ? '…' : tx(M[i][j]));
    let inner = '';
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      inner += `<rect x="${10 + j * 60}" y="${10 + i * 40}" width="60" height="40" fill="none" stroke="var(--text-main, #334155)" stroke-width="1.6"/>`;
      inner += this._6svgText(40 + j * 60, 35 + i * 40, cell(i, j), { size: 14, fill: cell(i, j) === '?' ? '#dc2626' : undefined });
    }
    const fig = this._6svg(200, 140, inner, 220);
    const full = [0, 1, 2].find(i => i !== r && i !== r2);
    return this._6A_q('6N3', 4, 'Chercher', {
      title: 'Carré magique décimal',
      statement: `Dans ce carré magique, la somme des trois nombres de chaque ligne, de chaque colonne et de chaque diagonale est la même.\n${fig}\n**Quel nombre faut-il écrire à la place de « ? » ?**`,
      type: 'exact', answer: this._6ans(M[r][col] / 10), placeholder: PH_DEC,
      hint1: 'Commence par une ligne complète pour trouver la somme magique.',
      hint2: 'Dans la ligne (ou la colonne) qui contient « ? », le nombre manquant = somme magique − somme des deux autres nombres.',
      solution: `**Étape 1 :** la ligne ${full + 1} est complète : $${M[full].map(tx).join(' + ')} = ${tx(3 * c)}$ ; la somme magique est $${tx(3 * c)}$.\n**Étape 2 :** dans la ligne ${r + 1}, les deux autres nombres sont $${M[r].filter((_, j) => j !== col).map(tx).join('$ et $')}$.\n$$${tx(3 * c)} - ${M[r].filter((_, j) => j !== col).map(tx).join(' - ')} = ${tx(M[r][col])}$$`,
      _v: { k: '6N3.magique', M, r, col }
    });
  });
G._6X_origWeight('6N3', 4, 3);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6N3() {
      const a = rnd(3, 30), b = rnd(2, 20), d = rnd(2, 8), c = rnd(11, 19);
      const faux = (d + c) / 100, juste = Math.round((d / 10 + c / 100) * 100) / 100;
      return {
        type: 'relations', sujet: 'additionner des décimaux', intro: `${nom()} calcule $${a}{,}${d} + ${b}{,}${c}$ en séparant les entiers et les parties décimales.`, fausse: 2,
        lignes: [`$${a} + ${b} = ${a + b}$`, `$0{,}${d} + 0{,}${c} = ${dec(faux)}$`, `$${a + b} + ${dec(faux)} = ${dec(a + b + faux)}$`],
        pourquoi: `$${d}$ dixièmes et $${c}$ centièmes ne s'ajoutent pas comme $${d} + ${c}$ : $0{,}${d} = 0{,}${d}0$.`,
        correction: `$0{,}${d}0 + 0{,}${c} = ${dec(juste)}$, puis $${a + b} + ${dec(juste)} = ${dec(a + b + juste)}$.`,
        demande: `Combien vaut $${a}{,}${d} + ${b}{,}${c}$ ?`, reponse: txt(a + b + juste), cible: `${a}.${d}+${b}.${c}`,
        indice: 'Vérifie chaque addition en posant l\'opération, virgule sous virgule.', indice2: 'On ajoute des dixièmes avec des dixièmes, des centièmes avec des centièmes.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N3"] = "e3afbc";
