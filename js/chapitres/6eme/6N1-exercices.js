// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const RANGS6 = [
    { p: 3, nom: 'milliers' }, { p: 2, nom: 'centaines' }, { p: 1, nom: 'dizaines' }, { p: 0, nom: 'unités' },
    { p: -1, nom: 'dixièmes' }, { p: -2, nom: 'centièmes' }, { p: -3, nom: 'millièmes' }
  ];
const PRENOMS6 = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina', 'Yanis', 'Emma'];
const PH_DEC = 'Ex : 12,5';
const PH_INT = 'Ex : 24';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate6N1(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const id = '6N1';
      const sk = 'Chercher';
      if (t === 1) {
        const sub = this.randChoice(['chiffre', 'decomposition', 'frac_dec']);
        if (sub === 'chiffre') {
          const digits = [this.randInt(1, 9)];
          for (let i = 0; i < 5; i++) digits.push(this.randInt(0, 9));
          digits.push(this.randInt(1, 9));
          const m = parseInt(digits.join(''), 10);
          const r = this.randChoice(RANGS6);
          const d = digits[3 - r.p];
          return this._6A_q(id, t, sk, {
            title: 'Valeur d\'un chiffre selon son rang',
            statement: `On considère le nombre $${this._6tex(m / 1000)}$.\n**Quel est le chiffre des ${r.nom} ?**`,
            type: 'exact', answer: String(d), placeholder: PH_INT,
            hint1: 'Repère la virgule : le chiffre des unités est juste à sa gauche, celui des dixièmes juste à sa droite.',
            hint2: 'À gauche de la virgule : unités, dizaines, centaines, milliers… À droite : dixièmes, centièmes, millièmes.',
            solution: `Dans $${this._6tex(m / 1000)}$, le chiffre des ${r.nom} est **${d}**.`,
            _v: { k: '6N1.chiffre', m, p: r.p }
          });
        }
        if (sub === 'decomposition') {
          const powers = this.shuffle([2, 1, 0, -1, -2, -3]).slice(0, this.randInt(3, 4)).sort((a, b) => b - a);
          const terms = powers.map(p => [this.randInt(1, 9), p]);
          const texP = p => (p >= 0 ? this._6tex(Math.pow(10, p)) : `\\frac{1}{${this._6tex(Math.pow(10, -p))}}`);
          const expr = terms.map(([c, p]) => `${c} \\times ${texP(p)}`).join(' + ');
          const val = terms.reduce((s, [c, p]) => s + c * Math.pow(10, p + 3), 0) / 1000;
          return this._6A_q(id, t, sk, {
            title: 'Décomposition d\'un nombre décimal',
            statement: `Donner l'écriture décimale du nombre :\n$$${expr}$$`,
            type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
            hint1: 'Chaque produit donne la valeur d\'un chiffre placé au bon rang.',
            hint2: '$\\frac{1}{10}$ correspond au rang des dixièmes, $\\frac{1}{100}$ aux centièmes, $\\frac{1}{1\\,000}$ aux millièmes. Les rangs absents valent 0.',
            solution: `On place chaque chiffre à son rang (les rangs absents valent 0) :\n$$${expr} = ${this._6tex(val)}$$`,
            _v: { k: '6N1.decomp', terms }
          });
        }
        const d = this.randChoice([10, 100, 1000]);
        let n = this.randInt(1, 99999);
        if (n % 10 === 0) n += this.randInt(1, 9);
        const val = this._6r(n / d);
        return this._6A_q(id, t, sk, {
          title: 'Fraction décimale et écriture à virgule',
          statement: `Donner l'écriture décimale (à virgule) de la fraction décimale :\n$$\\frac{${this._6tex(n)}}{${this._6tex(d)}}$$`,
          type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
          hint1: `Diviser par $${this._6tex(d)}$ revient à « décaler » les chiffres de ${String(d).length - 1} rang${String(d).length > 2 ? 's' : ''} vers la droite.`,
          hint2: `Le dernier chiffre du numérateur doit se retrouver au rang des ${d === 10 ? 'dixièmes' : d === 100 ? 'centièmes' : 'millièmes'}.`,
          solution: `Diviser par $${this._6tex(d)}$ rend chaque chiffre $${this._6tex(d)}$ fois plus petit : le chiffre des unités de $${this._6tex(n)}$ passe au rang des ${d === 10 ? 'dixièmes' : d === 100 ? 'centièmes' : 'millièmes'}.\n$$\\frac{${this._6tex(n)}}{${this._6tex(d)}} = ${this._6tex(val)}$$`,
          _v: { k: '6N1.fracdec', n, d }
        });
      }
      if (t === 2) {
        const sub = this.randChoice(['total', 'pct', 'grand', 'dec_frac']);
        if (sub === 'total') {
          const m = this.randInt(1001, 99999);
          const u = this.randChoice([{ nom: 'dixièmes', q: 10 }, { nom: 'centièmes', q: 1 }, { nom: 'unités', q: 100 }, { nom: 'dizaines', q: 1000 }]);
          const ans = Math.floor(m / u.q);
          return this._6A_q(id, t, sk, {
            title: 'Nombre total d\'unités d\'un rang',
            statement: `Combien y a-t-il ${this._6D1de(u.nom)} **en tout** dans le nombre $${this._6tex(m / 100)}$ ?\n*(On compte uniquement les ${u.nom} ${u.q >= 100 ? 'entières' : 'entiers'}.)*`,
            type: 'exact', answer: String(ans), placeholder: PH_INT,
            hint1: `Ne pas confondre « le chiffre des ${u.nom} » et « le nombre ${u.nom === 'unités' ? "d'" : 'de '}${u.nom} ».`,
            hint2: `On lit tous les chiffres situés à gauche du rang des ${u.nom}, ce rang compris.`,
            solution: `On garde les chiffres jusqu'au rang des ${u.nom} inclus : $${this._6tex(m / 100)}$ contient **${ans}** ${u.nom}.`,
            _v: { k: '6N1.total', m, q: u.q }
          });
        }
        if (sub === 'pct') {
          const p = this.randInt(1, 199, [100]);
          if (Math.random() < 0.5) {
            return this._6A_q(id, t, sk, {
              title: 'Pourcentage et écriture décimale',
              statement: `Écrire $${p}\\,\\%$ sous la forme d'un nombre décimal.`,
              type: 'exact', answer: this._6ans(p / 100), placeholder: PH_DEC,
              hint1: `$${p}\\,\\%$ signifie « ${p} pour 100 », c'est-à-dire $\\frac{${p}}{100}$.`,
              hint2: 'Diviser par 100 : le chiffre des unités passe au rang des centièmes.',
              solution: `Un pourcentage est une fraction de dénominateur 100 :\n$$${p}\\,\\% = \\frac{${p}}{100} = ${this._6tex(p / 100)}$$\nDiviser par 100 décale les chiffres de deux rangs vers la droite.`,
              _v: { k: '6N1.pct', p, dir: 'to_dec' }
            });
          }
          return this._6A_q(id, t, sk, {
            title: 'Écriture décimale et pourcentage',
            statement: `Écrire $${this._6tex(p / 100)}$ sous la forme d'un pourcentage.\n*(Donner seulement le nombre placé devant le symbole %.)*`,
            type: 'exact', answer: String(p), placeholder: PH_INT,
            hint1: 'Écris le nombre sous la forme d\'une fraction de dénominateur 100.',
            hint2: `$${this._6tex(p / 100)} = \\frac{\\dots}{100}$.`,
            solution: `Le dernier chiffre de $${this._6tex(p / 100)}$ est au rang des centièmes, donc :\n$$${this._6tex(p / 100)} = \\frac{${p}}{100} = ${p}\\,\\%$$\nLe nombre cherché est **${p}**.`,
            _v: { k: '6N1.pct', p, dir: 'to_pct' }
          });
        }
        if (sub === 'grand') {
          const a = this.randInt(1, 9);
          const b = Math.random() < 0.2 ? 0 : this.randInt(1, 999);
          const c = Math.random() < 0.2 ? 0 : this.randInt(1, 999);
          const d = Math.random() < 0.3 ? 0 : this.randInt(1, 999);
          const n = a * 1e9 + b * 1e6 + c * 1e3 + d;
          const parts = [`$${a}$ milliard${a > 1 ? 's' : ''}`];
          if (b) parts.push(`$${b}$ million${b > 1 ? 's' : ''}`);
          if (c) parts.push(`$${c}$ mille`);
          if (d) parts.push(`$${d}$ unité${d > 1 ? 's' : ''}`);
          return this._6A_q(id, t, sk, {
            title: 'Écrire un grand nombre en chiffres',
            statement: `Écrire en chiffres le nombre :\n**${parts.join(' ')}**\n*(Saisir le nombre sans espace.)*`,
            type: 'exact', answer: String(n), placeholder: 'Ex : 2005000000',
            hint1: 'Un milliard s\'écrit avec 9 zéros, un million avec 6 zéros, mille avec 3 zéros.',
            hint2: 'Remplis les classes de trois chiffres : milliards | millions | milliers | unités, en complétant par des zéros.',
            solution: `Classe par classe (milliards | millions | milliers | unités) :\n$$${this._6tex(n)}$$`,
            _v: { k: '6N1.grand', a, b, c, d }
          });
        }
        const d = this.randChoice([100, 1000]);
        let n = this.randInt(d + 1, 9 * d);
        if (n % 10 === 0) n += 1;
        const f = (num, den) => `$\\frac{${this._6tex(num)}}{${this._6tex(den)}}$`;
        const correct = f(n, d);
        const q = this._6A_q(id, t, sk, {
          title: 'Écrire un décimal sous forme de fraction décimale',
          statement: `Quelle fraction décimale est égale à $${this._6tex(n / d)}$ ?`,
          hint1: 'Compte le nombre de chiffres après la virgule : il donne le nombre de zéros du dénominateur.',
          hint2: `Le dernier chiffre est au rang des ${d === 100 ? 'centièmes' : 'millièmes'}.`,
          solution: `$${this._6tex(n / d)}$ a ${d === 100 ? 'deux' : 'trois'} chiffres après la virgule, donc $${this._6tex(n / d)} = \\frac{${this._6tex(n)}}{${this._6tex(d)}}$.`,
          _v: { k: '6N1.decfrac', n, d }
        });
        return this._6mcq(q, correct, [f(n, d * 10), f(n, d / 10), f(Math.floor(n / d), n % d)]);
      }
      if (t === 3) {
        const sub = this.randChoice(['mixte', 'frac_mixte', 'ecriture', 'pct_frac', 'numeration']);
        if (sub === 'mixte') {
          const b = this.randInt(2, 12), a = this.randInt(1, b - 1), e = this.randInt(1, 9);
          return this._6A_q(id, t, sk, {
            title: 'Nombre mixte et fraction',
            statement: `Compléter l'égalité :\n$$${e} + \\frac{${a}}{${b}} = \\frac{\\dots}{${b}}$$\nQuel est le numérateur manquant ?`,
            type: 'exact', answer: String(e * b + a), placeholder: PH_INT,
            hint1: `Écris d'abord $${e}$ sous la forme d'une fraction de dénominateur $${b}$.`,
            hint2: `Une unité s'écrit $\\frac{${b}}{${b}}$ : chaque unité apporte donc $${b}$ parts au numérateur.`,
            solution: `$$${e} + \\frac{${a}}{${b}} = \\frac{${e * b}}{${b}} + \\frac{${a}}{${b}} = \\frac{${e * b + a}}{${b}}$$`,
            _v: { k: '6N1.mixte', e, a, b }
          });
        }
        if (sub === 'frac_mixte') {
          const b = this.randInt(2, 10), e = this.randInt(1, 9), r = this.randInt(1, b - 1);
          const n = e * b + r;
          const ask = this.randChoice(['e', 'r']);
          return this._6A_q(id, t, sk, {
            title: 'Écrire une fraction sous forme de nombre mixte',
            statement: `On écrit $\\frac{${n}}{${b}}$ sous la forme $e + \\frac{r}{${b}}$ avec $e$ entier et $r < ${b}$.\n**Que vaut ${ask === 'e' ? 'la partie entière $e$' : 'le numérateur $r$'} ?**`,
            type: 'exact', answer: String(ask === 'e' ? e : r), placeholder: PH_INT,
            hint1: `Cherche combien de fois $${b}$ « rentre » dans $${n}$ : c'est la division euclidienne de $${n}$ par $${b}$.`,
            hint2: `Dans la division euclidienne de $${n}$ par $${b}$, le quotient donne la partie entière $e$ et le reste donne le numérateur $r$.`,
            solution: `**Étape 1 :** division euclidienne de $${n}$ par $${b}$ : $${n} = ${b} \\times ${e} + ${r}$ avec $${r} < ${b}$.\n**Étape 2 :** donc $\\frac{${n}}{${b}} = \\frac{${b} \\times ${e}}{${b}} + \\frac{${r}}{${b}} = ${e} + \\frac{${r}}{${b}}$.\nAinsi ${ask === 'e' ? `**$e = ${e}$**` : `**$r = ${r}$**`}.`,
            _v: { k: '6N1.fracmixte', n, b, ask }
          });
        }
        if (sub === 'ecriture') {
          const u = this.randInt(1, 99), d1 = this.randInt(1, 9);
          const d2 = this.randInt(1, 9, [d1]);
          const val = (u * 100 + d1 * 10 + d2) / 100;
          const correct = `$${u} + \\frac{${d1}}{10} + \\frac{${d2}}{100}$`;
          const q = this._6A_q(id, t, sk, {
            title: 'Différentes écritures d\'un nombre décimal',
            statement: `Quelle écriture est égale à $${this._6tex(val)}$ ?`,
            hint1: 'Le premier chiffre après la virgule est celui des dixièmes, le deuxième celui des centièmes.',
            hint2: 'Un dixième s\'écrit $\\frac{1}{10}$ et un centième s\'écrit $\\frac{1}{100}$.',
            solution: `$${this._6tex(val)} = ${u} + \\frac{${d1}}{10} + \\frac{${d2}}{100}$ : ${d1} dixième${d1 > 1 ? 's' : ''} et ${d2} centième${d2 > 1 ? 's' : ''}.`,
            _v: { k: '6N1.ecriture', u, d1, d2 }
          });
          return this._6mcq(q, correct, [
            `$${u} + \\frac{${d2}}{10} + \\frac{${d1}}{100}$`,
            `$\\frac{${this._6tex(u * 100 + d1 * 10 + d2)}}{10}$`,
            `$${u} + \\frac{${d1 * 10 + d2}}{10}$`
          ]);
        }
        if (sub === 'pct_frac') {
          const b = this.randChoice([2, 4, 5, 10, 20, 25, 50]);
          const a = this.randInt(1, b - 1);
          const p = a * 100 / b;
          return this._6A_q(id, t, sk, {
            title: 'Fraction et pourcentage',
            statement: `Écrire $\\frac{${a}}{${b}}$ sous la forme d'un pourcentage.\n*(Donner seulement le nombre placé devant le symbole %.)*`,
            type: 'exact', answer: String(p), placeholder: PH_INT,
            hint1: 'Cherche une fraction égale de dénominateur 100.',
            hint2: 'Un pourcentage est une fraction de dénominateur 100 ; on obtient une fraction égale en multipliant le numérateur et le dénominateur par un même nombre.',
            solution: `$$\\frac{${a}}{${b}} = \\frac{${a} \\times ${100 / b}}{${b} \\times ${100 / b}} = \\frac{${p}}{100} = ${p}\\,\\%$$`,
            _v: { k: '6N1.pctfrac', a, b }
          });
        }
        const x = this.randInt(11, 999, [100]) / (Math.random() < 0.5 ? 10 : 100);
        const u = this.randChoice([{ nom: 'dizaines', un: 'Une dizaine', m: 10 }, { nom: 'centaines', un: 'Une centaine', m: 100 }, { nom: 'milliers', un: 'Un millier', m: 1000 }]);
        const ans = this._6r(x * u.m);
        return this._6A_q(id, t, sk, {
          title: 'Changer d\'unité de numération',
          statement: `Combien d'unités représentent $${this._6tex(x)}$ ${u.nom} ?`,
          type: 'exact', answer: this._6ans(ans), placeholder: PH_INT,
          hint1: `${u.un} vaut $${this._6tex(u.m)}$ unités.`,
          hint2: `Calcule $${this._6tex(x)} \\times ${this._6tex(u.m)}$.`,
          solution: `${u.un} vaut $${this._6tex(u.m)}$ unités, donc $${this._6tex(x)}$ ${u.nom} valent :\n$$${this._6tex(x)} \\times ${this._6tex(u.m)} = ${this._6tex(ans)}$$\nCela représente **${this._6txt(ans)}** unités.`,
          _v: { k: '6N1.numeration', x100: Math.round(x * 100), m: u.m }
        });
      }
      const sub = this.randChoice(['devinette', 'somme_frac', 'conversion', 'plus_grand']);
      if (sub === 'devinette') {
        const u = this.randInt(1, 4), f = this.randInt(0, 9), g = this.randInt(1, 9);
        const d = 2 * u, c = d + 1, e = c - u;
        const val = (c * 100000 + d * 10000 + u * 1000 + e * 100 + f * 10 + g) / 1000;
        return this._6A_q(id, t, 'Raisonner', {
          title: 'Nombre mystère',
          statement: `Je suis un nombre décimal avec trois chiffres avant la virgule et trois chiffres après.\n• Mon chiffre des unités est $${u}$.\n• Mon chiffre des dizaines est le double de mon chiffre des unités.\n• Mon chiffre des centaines vaut un de plus que mon chiffre des dizaines.\n• Mon chiffre des dixièmes est la différence entre mon chiffre des centaines et celui des unités.\n• Mon chiffre des centièmes est $${f}$ et mon chiffre des millièmes est $${g}$.\n**Qui suis-je ?**`,
          type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
          hint1: 'Trouve les chiffres dans l\'ordre des indices : unités, dizaines, centaines, puis dixièmes.',
          hint2: `Dizaines : $2 \\times ${u} = ${d}$ ; centaines : $${d} + 1 = ${c}$.`,
          solution: `Unités ${u}, dizaines ${d}, centaines ${c}, dixièmes $${c} - ${u} = ${e}$, centièmes ${f}, millièmes ${g}.\nLe nombre est **$${this._6tex(val)}$**.`,
          _v: { k: '6N1.devinette', u, f, g }
        });
      }
      if (sub === 'somme_frac') {
        const a = this.randInt(1, 99), b = this.randInt(1, 99), c = this.randInt(1, 999);
        const val = (a * 100 + b * 10 + c) / 1000;
        return this._6A_q(id, t, 'Calculer', {
          title: 'Somme de fractions décimales',
          statement: `Donner l'écriture décimale de :\n$$\\frac{${a}}{10} + \\frac{${b}}{100} + \\frac{${c}}{1\\,000}$$`,
          type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
          hint1: 'Écris chaque fraction sous forme décimale, puis additionne en alignant les virgules.',
          hint2: 'Diviser par 10, 100 ou 1 000 décale les chiffres d\'un, deux ou trois rangs vers la droite.',
          solution: `**Étape 1 :** on écrit chaque fraction décimale à virgule : $\\frac{${a}}{10} = ${this._6tex(a / 10)}$ ; $\\frac{${b}}{100} = ${this._6tex(b / 100)}$ ; $\\frac{${c}}{1\\,000} = ${this._6tex(c / 1000)}$.\n**Étape 2 :** on additionne en alignant les virgules :\n$$${this._6tex(a / 10)} + ${this._6tex(b / 100)} + ${this._6tex(c / 1000)} = ${this._6tex(val)}$$`,
          _v: { k: '6N1.sommefrac', a, b, c }
        });
      }
      if (sub === 'conversion') {
        const a = this.randInt(1, 20), b = this.randInt(1, 9);
        const tgt = this.randChoice([{ nom: 'centièmes', m: 100 }, { nom: 'millièmes', m: 1000 }]);
        const ans = a * tgt.m + b * tgt.m / 10;
        return this._6A_q(id, t, 'Raisonner', {
          title: 'Unités de numération',
          statement: `Combien faut-il de ${tgt.nom} pour faire $${a}$ unité${a > 1 ? 's' : ''} et $${b}$ dixième${b > 1 ? 's' : ''} ?`,
          type: 'exact', answer: String(ans), placeholder: PH_INT,
          hint1: `Convertis séparément les unités puis les dixièmes en ${tgt.nom}, puis additionne.`,
          hint2: `Une unité vaut $${this._6tex(tgt.m)}$ ${tgt.nom} et un dixième vaut $${tgt.m / 10}$ ${tgt.nom}.`,
          solution: `$$${a} \\times ${this._6tex(tgt.m)} + ${b} \\times ${tgt.m / 10} = ${this._6tex(ans)}$$ Il faut **${ans}** ${tgt.nom}.`,
          _v: { k: '6N1.conversion', a, b, m: tgt.m }
        });
      }
      const FR = [[1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8], [7, 8], [1, 2]];
      let vals, fr, p, dec, n;
      do {
        fr = this.randChoice(FR);
        p = this.randInt(30, 95);
        dec = Math.random() < 0.35 ? 100 * this.randInt(3, 9) : this.randInt(300, 950);
        n = this.randInt(300, 999);
        vals = [1000 * fr[0] / fr[1], 10 * p, dec, n];
      } while (new Set(vals).size < 4);
      const sDec = `$${this._6tex(dec / 1000)}$`, sPct = `$${p}\\,\\%$`, sFr = `$\\frac{${fr[0]}}{${fr[1]}}$`, sN = `$\\frac{${n}}{1\\,000}$`;
      const strs = [sFr, sPct, sDec, sN];
      const imax = vals.indexOf(Math.max(...vals));
      const noms = this.shuffle(PRENOMS6).slice(0, 4);
      const ctx = this.randChoice([
        ['ont rempli leur gourde. Chacun indique la part de la gourde qui est remplie', 'Quelle part est la plus grande ?'],
        ['ont répondu à un quiz. Chacun indique la proportion de bonnes réponses obtenue', 'Quelle proportion est la plus grande ?'],
        ['ont lu le même roman. Chacun indique la part du livre déjà lue', 'Quelle part est la plus grande ?'],
        ['chargent leur tablette. Chacun indique la part de la batterie déjà chargée', 'Quelle part est la plus grande ?']
      ]);
      const ordre = this.shuffle([0, 1, 2, 3]);
      const stmt = Math.random() < 0.3
        ? `Parmi les nombres ${ordre.map(i => strs[i]).join(' ; ')}, lequel est **le plus grand** ?`
        : `${noms.slice(0, 3).join(', ')} et ${noms[3]} ${ctx[0]} :\n${ordre.map((i, j) => `• ${noms[j]} : ${strs[i]}`).join('\n')}\n**${ctx[1]}**`;
      const q = this._6A_q(id, t, 'Raisonner', {
        title: 'Comparer des écritures différentes',
        statement: stmt,
        hint1: 'Convertis chaque nombre en écriture décimale.',
        hint2: 'Un pourcentage est une fraction de dénominateur 100 ; une fraction $\\frac{a}{b}$ est égale au quotient $a \\div b$.',
        solution: `En écriture décimale : $\\frac{${fr[0]}}{${fr[1]}} = ${this._6tex(vals[0] / 1000)}$ ; $${p}\\,\\% = ${this._6tex(vals[1] / 1000)}$ ; $${this._6tex(dec / 1000)}$ ; $\\frac{${n}}{1\\,000} = ${this._6tex(n / 1000)}$.\nLe plus grand est **${strs[imax]}**.`,
        _v: { k: '6N1.plusgrand', fa: fr[0], fb: fr[1], p, dec, n }
      });
      return this._6mcq(q, strs[imax], strs.filter((s, i) => i !== imax));
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N1'];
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
const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const TENS = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
const w99 = (n, fin) => {
    if (n < 17) return UNITS[n];
    if (n < 20) return 'dix-' + UNITS[n - 10];
    if (n < 70) {
      const d = Math.floor(n / 10), u = n % 10;
      return u === 0 ? TENS[d] : u === 1 ? `${TENS[d]}-et-un` : `${TENS[d]}-${UNITS[u]}`;
    }
    if (n < 80) return n === 71 ? 'soixante-et-onze' : 'soixante-' + w99(n - 60, true);
    if (n === 80) return fin ? 'quatre-vingts' : 'quatre-vingt';
    return 'quatre-vingt-' + w99(n - 80, true);
  };
const w999 = (n, fin) => {
    const h = Math.floor(n / 100), r = n % 100;
    let s = '';
    if (h === 1) s = 'cent';
    else if (h > 1) s = UNITS[h] + '-cent' + (r === 0 && fin ? 's' : '');
    if (r) s += (s ? '-' : '') + w99(r, fin);
    return s;
  };
const enLettres = (n) => {
    const M = Math.floor(n / 1e6), K = Math.floor(n / 1000) % 1000, U = n % 1000;
    const parts = [];
    if (M) parts.push(M === 1 ? 'un million' : `${w999(M, true)} millions`);
    const low = [];
    if (K) low.push(K === 1 ? 'mille' : `${w999(K, false)}-mille`);
    if (U) low.push(w999(U, true));
    if (low.length) parts.push(low.join('-'));
    return parts.join(' ');
  };
G._6X_add('6N1', 1, function () {
    const RANKS = [[3, 'milliers', 1000], [2, 'centaines', 100], [1, 'dizaines', 10], [0, 'unités', 1], [-1, 'dixièmes', 0.1], [-2, 'centièmes', 0.01], [-3, 'millièmes', 0.001]];
    let digits, p, d;
    do {
      digits = [this.randInt(1, 9)];
      for (let i = 0; i < 6; i++) digits.push(this.randInt(0, 9));
      p = this.randChoice(RANKS);
      d = digits[3 - p[0]];
    } while (d < 2 || digits.filter(x => x === d).length > 1);
    const m = parseInt(digits.join(''), 10);
    const val = this._6r(d * p[2]);
    return this._6A_q('6N1', 1, 'Chercher', {
      title: 'Valeur d\'un chiffre dans un nombre',
      statement: `Dans le nombre $${this._6tex(m / 1000)}$, **quelle valeur représente le chiffre $${d}$ ?**\n*(Exemple : dans $352$, le chiffre $5$ représente $50$.)*`,
      type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
      hint1: `Repère d'abord le rang du chiffre $${d}$ (unités, dizaines, dixièmes…).`,
      hint2: 'Un chiffre au rang des dizaines vaut ce chiffre × 10 ; au rang des dixièmes, ce chiffre × 0,1 ; au rang des centièmes, ce chiffre × 0,01, etc.',
      solution: `**Étape 1 :** dans $${this._6tex(m / 1000)}$, le chiffre $${d}$ est au rang des **${p[1]}**.\n**Étape 2 :** il représente donc $${d}$ ${p[1]}, c'est-à-dire $${d} \\times ${this._6tex(p[2])} = ${this._6tex(val)}$.`,
      _v: { k: '6N1.valeur', m, d }
    });
  });
G._6X_add('6N1', 1, function () {
    let n;
    const r = Math.random();
    if (r < 0.35) n = this.randInt(1001, 99999);
    else if (r < 0.75) n = this.randInt(100001, 999999);
    else n = this.randInt(1, 9) * 1e6 + this.randInt(0, 999) * 1000 + this.randInt(0, 999);
    if (Math.random() < 0.4) n = n - (n % 1000) + this.randChoice([0, 7, 80, 71, 91, 200]);
    const words = enLettres(n);
    return this._6A_q('6N1', 1, 'Chercher', {
      title: 'Écrire en chiffres un nombre donné en lettres',
      statement: `Écrire en chiffres le nombre :\n**${words}**\n*(Saisir le nombre sans espace.)*`,
      type: 'exact', answer: String(n), placeholder: 'Ex : 205030',
      hint1: 'Découpe l\'écriture en lettres autour des mots « million » et « mille » : chaque morceau remplit une classe de trois chiffres.',
      hint2: 'Classes de trois chiffres : millions | milliers | unités. Une classe vide ou incomplète se complète avec des zéros.',
      solution: `On remplit les classes de trois chiffres de gauche à droite (millions | milliers | unités), en complétant par des zéros :\n$$${this._6tex(n)}$$\nRéponse : **${n}**.`,
      _v: { k: '6N1.lettres', words }
    });
  });
G._6X_origWeight('6N1', 1, 3);
G._6X_add('6N1', 2, function () {
    const k = this.randInt(2, 9), u = this.randChoice([80, 200, 300, 280, 500, 180, 700, 380, 81, 205, 480, 900]);
    const n = k * 1000 + u;
    const ok = enLettres(n);
    const agree = /cents/.test(ok) ? ok.replace('cents', 'cent') : /vingts/.test(ok) ? ok.replace('vingts', 'vingt') : /-cent-/.test(ok) ? ok.replace('-cent-', '-cents-') : ok.replace('quatre-vingt-', 'quatre-vingts-');
    const wrongs = [ok.replace('-mille', '-milles'), agree, enLettres(k * 1e6 + u)];
    const q = this._6A_q('6N1', 2, 'Chercher', {
      title: 'Écrire un nombre en lettres',
      statement: `Quelle est l'écriture en lettres correcte du nombre $${this._6tex(n)}$ ?`,
      hint1: 'Lis le nombre classe par classe : d\'abord la classe des milliers, puis celle des unités simples.',
      hint2: '« Mille » est invariable ; « cent » et « vingt » prennent un s quand ils sont multipliés et terminent le nombre ; on relie les mots-nombres par des traits d\'union.',
      solution: `$${this._6tex(n)}$ = ${k} milliers et ${u} unités. On écrit : **${ok}**.\n« Mille » ne prend jamais de s ; « cent » et « vingt » ne prennent un s que s'ils sont multipliés et terminent le nombre.`,
      _v: { k: '6N1.enlettres', n }
    });
    return this._6mcq(q, ok, wrongs);
  });
G._6X_origWeight('6N1', 2, 4);
G._6X_add('6N1', 4, function () {
    const ds = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
    const fmt = this.randChoice([[2, 2], [1, 3], [3, 1]]);
    const ask = this.randChoice(['grand', 'petit']);
    const sorted = ds.slice().sort((x, y) => (ask === 'grand' ? y - x : x - y));
    const str = sorted.join('');
    const val = parseInt(str, 10) / Math.pow(10, fmt[1]);
    return this._6A_q('6N1', 4, 'Raisonner', {
      title: 'Former le plus grand ou le plus petit décimal',
      statement: `Avec les chiffres $${ds.join('$ ; $')}$, utilisés **chacun une seule fois**, on écrit un nombre ayant ${fmt[0]} chiffre${fmt[0] > 1 ? 's' : ''} avant la virgule et ${fmt[1]} chiffre${fmt[1] > 1 ? 's' : ''} après la virgule.\n**Quel est le plus ${ask} nombre que l'on peut écrire ?**`,
      type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
      hint1: `Le chiffre placé le plus à gauche a le plus de poids : choisis-le en premier, puis le suivant, etc.`,
      hint2: 'Pour comparer deux décimaux, on compare les chiffres de même rang en partant de la gauche.',
      solution: `Pour obtenir le plus ${ask} nombre, on place les chiffres du plus ${ask} au plus ${ask === 'grand' ? 'petit' : 'grand'}, du rang le plus fort au rang le plus faible : ${sorted.join(', ')}.\nOn place la virgule après ${fmt[0]} chiffre${fmt[0] > 1 ? 's' : ''} : **$${this._6tex(val)}$**.`,
      _v: { k: '6N1.chiffres', ds, ent: fmt[0], dec: fmt[1], ask }
    });
  });
G._6X_origWeight('6N1', 4, 4);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
const calculDe = () => `Voici le calcul ${de(nom())}.`;
const NOMBRE = 'Quel est le résultat juste ?';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6N1() {
      const a = rnd(2, 48), b = rnd(1, 9), c = rnd(1, 9, [b]);
      if (Math.random() < 0.5) {
        return {
          type: 'calcul', sujet: 'écriture décimale', intro: calculDe(), fausse: 2,
          lignes: [`$${a} + ${fr(b, 100)}$`, `$= ${a} + 0{,}${b}$`, `$= ${a}{,}${b}$`],
          pourquoi: `$${fr(b, 100)}$ se lit « ${b} centième${b > 1 ? 's' : ''} » et s'écrit $0{,}0${b}$. $0{,}${b}$, ce sont des dixièmes.`,
          correction: `$${a} + ${fr(b, 100)} = ${a} + 0{,}0${b} = ${a}{,}0${b}$.`,
          demande: NOMBRE, reponse: `${a},0${b}`,
          indice: 'Lis chaque fraction à voix haute : dixièmes ou centièmes ?', indice2: 'Le chiffre des dixièmes est le premier après la virgule, celui des centièmes est le deuxième.'
        };
      }
      return {
        type: 'calcul', sujet: 'écriture décimale', intro: calculDe(), fausse: 3,
        lignes: [`$${a} + ${fr(b, 100)} + ${fr(c, 10)}$`, `$= ${a} + 0{,}0${b} + 0{,}${c}$`, `$= ${a}{,}${b}${c}$`],
        pourquoi: `Les chiffres ont été écrits dans l'ordre du calcul. Or le chiffre des dixièmes est $${c}$ et celui des centièmes est $${b}$.`,
        correction: `$${a} + 0{,}0${b} + 0{,}${c} = ${a}{,}${c}${b}$.`,
        demande: NOMBRE, reponse: `${a},${c}${b}`,
        indice: 'Pour chaque chiffre du résultat, demande-toi ce qu\'il représente.', indice2: 'Place les nombres dans un tableau : unités, dixièmes, centièmes.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N1"] = "e3afbc";
