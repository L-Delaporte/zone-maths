// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate6G4(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const ch = '6G4';
      const A = x => this._6ans(x), W = x => this._6tex(x);
      const hat = v => `\\widehat{${v}}`;
      if (t === 1) {
        const sub = this.randChoice(['somme', 'somme', 'nature', 'equi']);
        const [P, Q, R] = this._6E_pts(3);
        if (sub === 'somme') {
          let a, b;
          do { a = this.randInt(15, 120); b = this.randInt(15, 120); } while (a + b > 165);
          return this._6E_q(ch, t, {
            title: 'Somme des angles d’un triangle',
            statement: `Dans le triangle $${P}${Q}${R}$, on a $${hat(P)} = ${a}^\\circ$ et $${hat(Q)} = ${b}^\\circ$. **Calcule la mesure de l'angle $${hat(R)}$, en degrés.**`,
            type: 'exact', answer: A(180 - a - b),
            hint1: 'Additionne les deux angles connus, puis cherche ce qu’il manque pour atteindre la somme des angles d’un triangle.',
            hint2: 'Propriété : dans un triangle, la somme des mesures des trois angles est égale à 180°.',
            solution: `**Étape 1 :** dans un triangle, la somme des angles vaut $180^\\circ$.\n**Étape 2 :** $${hat(P)} + ${hat(Q)} = ${a}^\\circ + ${b}^\\circ = ${a + b}^\\circ$.\n**Étape 3 :** $${hat(R)} = 180^\\circ - ${a + b}^\\circ = ${180 - a - b}^\\circ$.\n**Conclusion :** $${hat(R)} = ${180 - a - b}^\\circ$.`,
            _v: { k: '6G4.sub', tot: 180, parts: [a, b] }
          });
        }
        if (sub === 'nature') {
          const kind = this.randInt(0, 2);
          let s;
          if (kind === 0) { const c = this.randInt(3, 12); s = [c, c, c]; }
          else if (kind === 1) { let c, d; do { c = this.randInt(3, 12); d = this.randInt(2, 2 * c - 1); } while (d === c); s = this.shuffle([c, c, d]); }
          else { let x, y, z; do { x = this.randInt(3, 12); y = this.randInt(3, 12); z = this.randInt(3, 12); } while (x === y || y === z || x === z || Math.max(x, y, z) >= x + y + z - Math.max(x, y, z)); s = [x, y, z]; }
          const opts = ['équilatéral', 'isocèle (non équilatéral)', 'quelconque (aucun côté égal)'];
          return this._6E_mcq(ch, t, {
            title: 'Nature d’un triangle d’après ses côtés',
            statement: `Le triangle $${P}${Q}${R}$ vérifie $${P}${Q} = ${s[0]}$ cm, $${Q}${R} = ${s[1]}$ cm et $${P}${R} = ${s[2]}$ cm. **Ce triangle est :**`,
            hint1: 'Isocèle : au moins deux côtés de même longueur. Équilatéral : trois côtés de même longueur.',
            hint2: 'Compare les trois longueurs deux à deux.',
            solution: `Les longueurs sont $${s[0]}$, $${s[1]}$ et $${s[2]}$ : le triangle est **${opts[kind]}**.`,
            _v: { k: '6G4.nature', s }
          }, opts[kind], opts.filter((_, i) => i !== kind));
        }
        const c = Math.random() < 0.6 ? this.randInt(2, 20) : this.randInt(21, 99) / 10;
        return this._6E_q(ch, t, {
          title: 'Périmètre d’un triangle équilatéral',
          statement: `Le triangle $${P}${Q}${R}$ est équilatéral et $${P}${Q} = ${W(c)}$ cm. **Calcule son périmètre, en cm.**`,
          type: 'exact', answer: A(3 * c),
          hint1: 'Trouve d’abord la longueur de chacun des trois côtés, puis additionne-les.',
          hint2: 'Un triangle équilatéral a ses trois côtés de même longueur ; le périmètre d’un polygone est la somme des longueurs de ses côtés.',
          solution: `**Étape 1 :** le triangle est équilatéral : ses trois côtés mesurent $${W(c)}$ cm.\n**Étape 2 :** périmètre $= ${W(c)} + ${W(c)} + ${W(c)} = 3 \\times ${W(c)} = ${W(this._6r(3 * c))}$.\n**Conclusion :** le périmètre est $${W(this._6r(3 * c))}$ cm.`,
          _v: { k: '6G4.mul', a: 3, b: c }
        });
      }
      if (t === 2) {
        const sub = this.randChoice(['rect', 'iso_base', 'iso_sommet']);
        const [P, Q, R] = this._6E_pts(3);
        if (sub === 'rect') {
          const x = this.randInt(10, 80);
          return this._6E_q(ch, t, {
            title: 'Angles d’un triangle rectangle',
            statement: `Le triangle $${P}${Q}${R}$ est rectangle en $${P}$ et $${hat(Q)} = ${x}^\\circ$. **Calcule $${hat(R)}$, en degrés.**`,
            type: 'exact', answer: A(90 - x),
            hint1: `Le triangle est rectangle en $${P}$ : tu connais donc deux angles sur trois.`,
            hint2: 'Dans un triangle, la somme des angles vaut 180° ; un angle droit mesure 90°.',
            solution: `**Étape 1 :** rectangle en $${P}$ : $${hat(P)} = 90^\\circ$.\n**Étape 2 :** somme des angles : $${hat(R)} = 180^\\circ - 90^\\circ - ${x}^\\circ = ${90 - x}^\\circ$.\n**Conclusion :** $${hat(R)} = ${90 - x}^\\circ$ (les deux angles aigus d'un triangle rectangle ont pour somme $90^\\circ$).`,
            _v: { k: '6G4.sub', tot: 180, parts: [90, x] }
          });
        }
        if (sub === 'iso_base') {
          const x = 2 * this.randInt(10, 80);
          return this._6E_q(ch, t, {
            title: 'Triangle isocèle : angles à la base',
            statement: `Le triangle $${P}${Q}${R}$ est isocèle en $${P}$ et $${hat(P)} = ${x}^\\circ$. **Calcule la mesure de l'angle $${hat(Q)}$, en degrés.**`,
            type: 'exact', answer: A((180 - x) / 2),
            hint1: 'Calcule d’abord ce que valent ensemble les deux angles à la base, puis partage équitablement.',
            hint2: 'Dans un triangle isocèle, les deux angles à la base ont la même mesure ; dans tout triangle, la somme des angles vaut 180°.',
            solution: `$${hat(Q)} + ${hat(R)} = 180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$ et ces deux angles sont égaux : $${hat(Q)} = ${180 - x}^\\circ \\div 2 = ${(180 - x) / 2}^\\circ$.`,
            _v: { k: '6G4.isobase', x }
          });
        }
        const x = this.randInt(20, 85);
        return this._6E_q(ch, t, {
          title: 'Triangle isocèle : angle au sommet principal',
          statement: `Le triangle $${P}${Q}${R}$ est isocèle en $${P}$ et $${hat(Q)} = ${x}^\\circ$. **Calcule la mesure de l'angle $${hat(P)}$, en degrés.**`,
          type: 'exact', answer: A(180 - 2 * x),
          hint1: `Commence par trouver la mesure de l'angle $${hat(R)}$, puis utilise les trois angles du triangle.`,
          hint2: 'Dans un triangle isocèle, les deux angles à la base ont la même mesure ; dans tout triangle, la somme des angles vaut 180°.',
          solution: `**Étape 1 :** isocèle en $${P}$ : les angles à la base sont égaux, $${hat(R)} = ${hat(Q)} = ${x}^\\circ$.\n**Étape 2 :** $${hat(Q)} + ${hat(R)} = 2 \\times ${x}^\\circ = ${2 * x}^\\circ$.\n**Étape 3 :** $${hat(P)} = 180^\\circ - ${2 * x}^\\circ = ${180 - 2 * x}^\\circ$.\n**Conclusion :** $${hat(P)} = ${180 - 2 * x}^\\circ$.`,
          _v: { k: '6G4.sub', tot: 180, parts: [x, x] }
        });
      }
      if (t === 3) {
        const sub = this.randChoice(['construct', 'iso_perim', 'angles_possible']);
        const [P, Q, R] = this._6E_pts(3);
        if (sub === 'construct') {
          const ok = Math.random() < 0.5;
          let s;
          do {
            s = [this.randInt(2, 15), this.randInt(2, 15), this.randInt(2, 15)];
            const m = Math.max(...s), rest = s[0] + s[1] + s[2] - m;
            if (ok ? m < rest : m > rest) break;
          } while (true);
          const yes = 'Oui, ce triangle est constructible.', no = "Non, ce triangle n'est pas constructible.";
          const m = Math.max(...s), rest = s[0] + s[1] + s[2] - m;
          return this._6E_mcq(ch, t, {
            title: 'Peut-on construire ce triangle ?',
            statement: `**Peut-on construire un triangle $${P}${Q}${R}$ tel que $${P}${Q} = ${s[0]}$ cm, $${Q}${R} = ${s[1]}$ cm et $${P}${R} = ${s[2]}$ cm ?**`,
            hint1: 'Compare la plus grande longueur à la somme des deux autres.',
            hint2: 'Le triangle est constructible si la plus grande longueur est strictement inférieure à la somme des deux autres.',
            solution: `Plus grande longueur : $${m}$ cm ; somme des deux autres : $${rest}$ cm.\n` + (ok ? `$${m} < ${rest}$ : le triangle est constructible.` : `$${m} > ${rest}$ : les deux arcs de cercle ne se coupent pas, le triangle n'est pas constructible.`),
            skill: 'Raisonner',
            _v: { k: '6G4.construct', s }
          }, ok ? yes : no, [ok ? no : yes]);
        }
        if (sub === 'iso_perim') {
          const x = this.randInt(3, 15);
          const b = this.randInt(2, 2 * x - 1);
          const per = 2 * x + b;
          return this._6E_q(ch, t, {
            title: 'Triangle isocèle et périmètre',
            statement: `Le triangle $${P}${Q}${R}$ est isocèle en $${P}$, avec $${P}${Q} = ${x}$ cm. Son périmètre est $${per}$ cm. **Calcule la longueur $${Q}${R}$, en cm.**`,
            type: 'exact', answer: A(b),
            hint1: `Trouve d'abord la longueur de $[${P}${R}]$, puis retire du périmètre les deux côtés connus.`,
            hint2: `Un triangle isocèle en $${P}$ a deux côtés de même longueur, ceux qui partent de $${P}$ ; le périmètre est la somme des longueurs des trois côtés.`,
            solution: `**Étape 1 :** isocèle en $${P}$ : $${P}${R} = ${P}${Q} = ${x}$ cm.\n**Étape 2 :** $${P}${Q} + ${P}${R} = ${2 * x}$ cm.\n**Étape 3 :** $${Q}${R} = ${per} - ${2 * x} = ${b}$ cm.\n**Conclusion :** $${Q}${R} = ${b}$ cm.`,
            _v: { k: '6G4.sub', tot: per, parts: [x, x] }
          });
        }
        const ok = Math.random() < 0.5;
        let a, b, c;
        do {
          a = this.randInt(20, 110); b = this.randInt(20, 110);
          c = 180 - a - b + (ok ? 0 : this.randChoice([-10, -5, 5, 10, 20]));
        } while (c < 10);
        const yes = 'Oui, car la somme des angles vaut 180°.', no = 'Non, car la somme des angles ne vaut pas 180°.';
        return this._6E_mcq(ch, t, {
          title: 'Ces angles peuvent-ils être ceux d’un triangle ?',
          statement: `**Existe-t-il un triangle dont les angles mesurent $${a}^\\circ$, $${b}^\\circ$ et $${c}^\\circ$ ?**`,
          hint1: 'Additionne les trois mesures.',
          hint2: 'La somme des angles d’un triangle est toujours 180°.',
          solution: `$${a} + ${b} + ${c} = ${a + b + c}$. ` + (a + b + c === 180 ? 'La somme vaut 180° : un tel triangle existe.' : 'La somme ne vaut pas 180° : un tel triangle n’existe pas.'),
          _v: { k: '6G4.possible', list: [a, b, c] }
        }, ok ? yes : no, [ok ? no : yes]);
      }
      const sub = this.randChoice(['cercle', 'ext', 'deux']);
      const [P, Q, R, D, O] = this._6E_pts(5);
      if (sub === 'cercle') {
        const r = Math.random() < 0.6 ? this.randInt(3, 15) : this.randInt(31, 99) / 10;
        const c = this.randInt(2, Math.floor(2 * r) - 1);
        const d = this.randInt(2, Math.floor(2 * r) - 1);
        const p = this._6r(2 * r + c);
        const ask = this.randInt(0, 2);
        const q = [`la somme $${O}${P} + ${O}${Q} + ${O}${R}$`, `le périmètre du triangle $${O}${Q}${R}$`, `le diamètre du cercle circonscrit au triangle $${P}${Q}${R}$`][ask];
        const val = this._6r([3 * r, 2 * r + d, 2 * r][ask]);
        return this._6E_q(ch, t, {
          title: 'Médiatrices et cercle circonscrit',
          statement: `Les médiatrices des côtés du triangle $${P}${Q}${R}$ se coupent en $${O}$. Le triangle $${O}${P}${Q}$ a pour périmètre $${W(p)}$ cm et $${P}${Q} = ${c}$ cm.${ask === 1 ? ` De plus, $${Q}${R} = ${d}$ cm.` : ''} **Calcule ${q}, en cm.**`,
          type: 'exact', answer: A(val),
          hint1: `$${O}$ est sur chaque médiatrice : il est à la même distance des trois sommets. Sers-toi ensuite du périmètre de $${O}${P}${Q}$.`,
          hint2: `$${O}${P} = ${O}${Q}$, donc $${O}${P} + ${O}${Q} = ${W(p)} - ${c}$ : déduis-en la longueur $${O}${P}$, qui est le rayon du cercle circonscrit.`,
          solution: `**Étape 1 :** $${O}$ est sur les médiatrices des côtés, donc $${O}${P} = ${O}${Q} = ${O}${R}$.\n**Étape 2 :** dans le triangle $${O}${P}${Q}$, $${O}${P} + ${O}${Q} = ${W(p)} - ${c} = ${W(this._6r(2 * r))}$ cm, donc $${O}${P} = ${W(this._6r(2 * r))} \\div 2 = ${W(r)}$ cm.\n**Étape 3 :** ${ask === 0 ? `$${O}${P} + ${O}${Q} + ${O}${R} = 3 \\times ${W(r)}$` : ask === 1 ? `le périmètre de $${O}${Q}${R}$ vaut $${W(r)} + ${W(r)} + ${d}$` : `le diamètre vaut $2 \\times ${W(r)}$`}, soit **$${W(val)}$ cm**.`,
          _v: { k: '6G4.circ', p, c, d, ask }
        });
      }
      if (sub === 'ext') {
        const apex = 2 * this.randInt(10, 75);
        const base = (180 - apex) / 2;
        return this._6E_q(ch, t, {
          title: 'Triangle isocèle et angle extérieur',
          statement: `Le triangle $${P}${Q}${R}$ est isocèle en $${P}$ avec $${hat(P)} = ${apex}^\\circ$. Le point $${D}$ est placé sur la demi-droite $[${Q}${R})$, au-delà de $${R}$. **Calcule la mesure de l'angle $\\widehat{${P}${R}${D}}$, en degrés.**`,
          type: 'exact', answer: A(180 - base),
          hint1: `Calcule d'abord les angles à la base : $(180^\\circ - ${apex}^\\circ) \\div 2$.`,
          hint2: `$\\widehat{${P}${R}${Q}}$ et $\\widehat{${P}${R}${D}}$ forment un angle plat.`,
          solution: `$${hat(Q)} = \\widehat{${P}${R}${Q}} = (180^\\circ - ${apex}^\\circ) \\div 2 = ${base}^\\circ$.\n$${Q}$, $${R}$, $${D}$ alignés : $\\widehat{${P}${R}${D}} = 180^\\circ - ${base}^\\circ = ${180 - base}^\\circ$.`,
          _v: { k: '6G4.ext', apex }
        });
      }
      let b, c;
      do { b = this.randInt(25, 100); c = this.randInt(15, 80); } while (b + c > 165);
      const askAdb = Math.random() < 0.5;
      const val = askAdb ? 180 - b - c : b + c;
      return this._6E_q(ch, t, {
        title: 'Deux triangles imbriqués',
        statement: `Dans le triangle $${P}${Q}${R}$, le point $${D}$ appartient au segment $[${Q}${R}]$. On sait que $\\widehat{${P}${Q}${R}} = ${b}^\\circ$ et $\\widehat{${Q}${P}${D}} = ${c}^\\circ$. **Calcule la mesure de l'angle $\\widehat{${P}${D}${askAdb ? Q : R}}$, en degrés.**`,
        type: 'exact', answer: A(val),
        hint1: `Dans le triangle $${P}${Q}${D}$ : $\\widehat{${P}${D}${Q}} = 180^\\circ - ${b}^\\circ - ${c}^\\circ$.`,
        hint2: `$\\widehat{${P}${D}${Q}}$ et $\\widehat{${P}${D}${R}}$ forment un angle plat.`,
        solution: `Dans $${P}${Q}${D}$ : $\\widehat{${P}${D}${Q}} = 180^\\circ - ${b}^\\circ - ${c}^\\circ = ${180 - b - c}^\\circ$.` +
          (askAdb ? '' : `\nComme $${Q}$, $${D}$, $${R}$ sont alignés : $\\widehat{${P}${D}${R}} = 180^\\circ - ${180 - b - c}^\\circ = ${b + c}^\\circ$.`),
        _v: { k: '6G4.deux', b, c, adb: askAdb }
      });
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6G4'];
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
const sum = a => a.reduce((s, v) => s + v, 0);
G._6X_origWeight('6G4', 1, 4);
G._6X_add('6G4', 1, function () {
    const [P, Q, R] = this._6E_pts(3);
    const x = this.randInt(3, 15);
    let b; do { b = this.randInt(2, 2 * x - 1); } while (b === x);
    return this._6E_q('6G4', 1, {
      title: 'Périmètre d’un triangle isocèle',
      statement: `Le triangle $${P}${Q}${R}$ est isocèle en $${P}$, avec $${P}${Q} = ${x}$ cm et $${Q}${R} = ${b}$ cm. **Calcule son périmètre, en cm.**`,
      type: 'exact', answer: String(2 * x + b), placeholder: 'Ex : 17',
      hint1: `Cherche d'abord la longueur du troisième côté $[${P}${R}]$.`,
      hint2: `Un triangle isocèle en $${P}$ a deux côtés de même longueur : ceux qui partent du sommet principal $${P}$. Le périmètre est la somme des longueurs des côtés.`,
      solution: `**Étape 1 :** isocèle en $${P}$ : $${P}${R} = ${P}${Q} = ${x}$ cm.\n**Étape 2 :** périmètre $= ${x} + ${x} + ${b} = ${2 * x + b}$ cm.\n**Conclusion :** le périmètre de $${P}${Q}${R}$ est $${2 * x + b}$ cm.`,
      skill: 'Calculer',
      _v: { k: '6G4.isoper', x, b }
    });
  });
G._6X_origWeight('6G4', 2, 3);
G._6X_add('6G4', 2, function () {
    const [P, Q, R] = this._6E_pts(3);
    const c = Math.random() < 0.6 ? this.randInt(2, 30) : this.randInt(11, 99) / 10;
    const per = Math.round(3 * c * 10) / 10;
    return this._6E_q('6G4', 2, {
      title: 'Triangle équilatéral : côté à partir du périmètre',
      statement: `Le triangle $${P}${Q}${R}$ est équilatéral et son périmètre mesure $${this._6tex(per)}$ cm. **Quelle est la longueur d'un côté, en cm ?**`,
      type: 'exact', answer: this._6ans(c), placeholder: 'Ex : 4,5',
      hint1: 'Le périmètre est partagé en parts égales : combien de côtés a le triangle ?',
      hint2: 'Un triangle équilatéral a ses trois côtés de même longueur.',
      solution: `**Étape 1 :** les trois côtés ont la même longueur $c$, donc $3 \\times c = ${this._6tex(per)}$.\n**Étape 2 :** $c = ${this._6tex(per)} \\div 3 = ${this._6tex(c)}$.\n**Conclusion :** chaque côté mesure $${this._6tex(c)}$ cm.`,
      skill: 'Calculer',
      _v: { k: '6G4.equicote', per }
    });
  });
G._6X_add('6G4', 2, function () {
    const [P, Q, R] = this._6E_pts(3);
    let s;
    do { s = [this.randInt(3, 9), this.randInt(3, 9), this.randInt(3, 9)]; } while (new Set(s).size < 3 || Math.max(...s) >= sum(s) - Math.max(...s));
    const [ab, ac, bc] = s;
    const arc = (c, r) => `un arc de cercle de centre $${c}$ et de rayon $${r}$ cm`;
    const correct = arc(P, ac);
    return this._6E_mcq('6G4', 2, {
      title: 'Construire un triangle connaissant ses trois côtés',
      statement: `On veut construire le triangle $${P}${Q}${R}$ tel que $${P}${Q} = ${ab}$ cm, $${P}${R} = ${ac}$ cm et $${Q}${R} = ${bc}$ cm. On a déjà tracé le segment $[${P}${Q}]$. Pour placer le point $${R}$, on trace deux arcs de cercle au compas. **Lequel des arcs suivants faut-il tracer ?**`,
      hint1: `Le point $${R}$ doit être à $${ac}$ cm de $${P}$ et à $${bc}$ cm de $${Q}$.`,
      hint2: 'Les points situés à une distance $r$ d’un point $O$ sont sur le cercle de centre $O$ et de rayon $r$.',
      solution: `**Étape 1 :** $${P}${R} = ${ac}$ cm : $${R}$ est sur le cercle de centre $${P}$ et de rayon $${ac}$ cm.\n**Étape 2 :** $${Q}${R} = ${bc}$ cm : $${R}$ est aussi sur le cercle de centre $${Q}$ et de rayon $${bc}$ cm.\n**Conclusion :** parmi les propositions, il faut tracer **${correct}** ; $${R}$ est un point d'intersection des deux arcs.`,
      skill: 'Représenter',
      _v: { k: '6G4.compas', P, Q, ab, ac, bc }
    }, correct, [arc(P, bc), arc(Q, ac), arc(P, ab)]);
  });
G._6X_origWeight('6G4', 3, 3);
G._6X_add('6G4', 3, function () {
    const [P, Q, R] = this._6E_pts(3);
    const k = this.randChoice([2, 3, 4]);
    let x; do { x = this.randInt(10, 40); } while ((k + 1) * x >= 170);
    const c = 180 - (k + 1) * x;
    return this._6E_q('6G4', 3, {
      title: 'Angles liés par une relation',
      statement: `Dans le triangle $${P}${Q}${R}$, $\\widehat{${P}} = ${x}^\\circ$ et l'angle $\\widehat{${Q}}$ mesure ${['', '', 'le double', 'le triple', 'le quadruple'][k]} de l'angle $\\widehat{${P}}$. **Calcule la mesure de l'angle $\\widehat{${R}}$, en degrés.**`,
      type: 'exact', answer: String(c), placeholder: 'Ex : 70',
      hint1: `Calcule d'abord $\\widehat{${Q}}$, puis utilise les trois angles du triangle.`,
      hint2: 'Dans un triangle, la somme des mesures des trois angles est égale à $180^\\circ$.',
      solution: `**Étape 1 :** $\\widehat{${Q}} = ${k} \\times ${x}^\\circ = ${k * x}^\\circ$.\n**Étape 2 :** $\\widehat{${P}} + \\widehat{${Q}} = ${x}^\\circ + ${k * x}^\\circ = ${(k + 1) * x}^\\circ$.\n**Étape 3 :** $\\widehat{${R}} = 180^\\circ - ${(k + 1) * x}^\\circ = ${c}^\\circ$.\n**Conclusion :** $\\widehat{${R}} = ${c}^\\circ$.`,
      skill: 'Calculer',
      _v: { k: '6G4.relation', x, m: k }
    });
  });
G._6X_add('6G4', 3, function () {
    const [P, Q, R] = this._6E_pts(3);
    let a, b;
    do { a = this.randInt(3, 12); b = this.randInt(2, 12); } while (a === b || Math.abs(a - b) < 2);
    const lo = Math.abs(a - b), hi = a + b;
    const good = this.randInt(lo + 1, hi - 1);
    const bads = this.shuffle([hi, hi + this.randInt(1, 4), lo, Math.max(1, lo - 1)].filter((v, i, arr) => arr.indexOf(v) === i && (v <= lo || v >= hi)));
    const f = v => `$${v}$ cm`;
    return this._6E_mcq('6G4', 3, {
      title: 'Inégalité triangulaire : longueur possible',
      statement: `On veut construire un triangle $${P}${Q}${R}$ (non aplati) avec $${P}${Q} = ${a}$ cm et $${Q}${R} = ${b}$ cm. **Parmi ces longueurs, laquelle peut être celle de $[${P}${R}]$ ?**`,
      hint1: 'Pour chaque proposition, compare la plus grande des trois longueurs à la somme des deux autres.',
      hint2: 'Un triangle (non aplati) est constructible lorsque la plus grande longueur est strictement inférieure à la somme des deux autres.',
      solution: `On teste chaque proposition :\n${[good].concat(bads.slice(0, 3)).sort((u, v) => u - v).map(v => { const m = Math.max(a, b, v), r = a + b + v - m; return `• $${v}$ cm : plus grande longueur $${m}$, somme des deux autres $${r}$ : ${m < r ? `$${m} < ${r}$, **constructible**` : `$${m} \\geq ${r}$, impossible`}.`; }).join('\n')}\n**Conclusion :** $${P}${R}$ peut mesurer $${good}$ cm.`,
      skill: 'Raisonner',
      _v: { k: '6G4.ineg', a, b, good }
    }, f(good), bads.map(f));
  });
G._6X_add('6G4', 3, function () {
    const [P, Q, R] = this._6E_pts(3);
    const OPT = {
      equi: 'équilatéral',
      iso: 'isocèle, mais ni équilatéral ni rectangle',
      rect: 'rectangle, mais pas isocèle',
      rectiso: 'rectangle et isocèle',
      quel: 'quelconque (ni isocèle ni rectangle)'
    };
    const kind = this.randChoice(['equi', 'iso', 'iso', 'rect', 'rectiso', 'quel']);
    let a = 60, b = 60;
    if (kind === 'rectiso') [a, b] = this.randChoice([[90, 45], [45, 90], [45, 45]]);
    else if (kind === 'iso') {
      let x; do { x = this.randInt(20, 85); } while (x === 45 || x === 60);
      [a, b] = this.randChoice([[x, x], [x, 180 - 2 * x], [180 - 2 * x, x]]);
    } else if (kind === 'rect') {
      let x; do { x = this.randInt(10, 80); } while (x === 45);
      [a, b] = this.randChoice([[90, x], [x, 90], [x, 90 - x]]);
    } else if (kind === 'quel') {
      let c;
      do { a = this.randInt(20, 110); b = this.randInt(20, 110); c = 180 - a - b; }
      while (c < 15 || a === b || a === c || b === c || a === 90 || b === 90 || c === 90);
    }
    const c = 180 - a - b;
    const reason = {
      equi: 'les trois angles ont la même mesure, donc, d\'après la réciproque, les trois côtés ont la même longueur',
      iso: 'deux angles, et deux seulement, ont la même mesure, et aucun ne mesure $90^\\circ$',
      rect: 'un angle mesure $90^\\circ$ et les trois mesures sont différentes',
      rectiso: 'un angle mesure $90^\\circ$ et les deux autres ont la même mesure',
      quel: 'les trois mesures sont différentes et aucune ne vaut $90^\\circ$'
    }[kind];
    const others = Object.keys(OPT).filter(k => k !== kind).map(k => OPT[k]);
    return this._6E_mcq('6G4', 3, {
      title: 'Nature d’un triangle d’après ses angles',
      statement: `Dans le triangle $${P}${Q}${R}$, on a $\\widehat{${P}} = ${a}^\\circ$ et $\\widehat{${Q}} = ${b}^\\circ$.\n**Quelle est la nature de ce triangle ?**`,
      hint1: `Calcule d'abord la mesure du troisième angle, puis compare les trois mesures.`,
      hint2: `Ici, $\\widehat{${R}} = 180^\\circ - ${a}^\\circ - ${b}^\\circ$. Regarde ensuite si des mesures sont égales (des angles égaux correspondent à des côtés égaux) et si l'une d'elles vaut $90^\\circ$.`,
      solution: `**Étape 1 :** la somme des angles vaut $180^\\circ$, donc $\\widehat{${R}} = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ$.\n**Étape 2 :** les angles mesurent $${a}^\\circ$, $${b}^\\circ$ et $${c}^\\circ$ : ${reason}.\n**Conclusion :** ce triangle est **${OPT[kind]}**.`,
      skill: 'Raisonner',
      _v: { k: '6G4.natangles', a, b }
    }, OPT[kind], this.shuffle(others));
  });
G._6X_origWeight('6G4', 4, 3);
G._6X_add('6G4', 4, function () {
    const [P, Q, R] = this._6E_pts(3);
    const k = this.randChoice([1, 2, 3, 4, 7, 8, 10, 13]);
    const base = 180 / (k + 2);
    return this._6E_q('6G4', 4, {
      title: 'Triangle isocèle : angle au sommet et angles à la base',
      statement: `Le triangle $${P}${Q}${R}$ est isocèle en $${P}$. L'angle au sommet principal $\\widehat{${P}}$ mesure ${k === 1 ? "autant qu'un" : `$${k}$ fois un`} angle à la base. **Calcule la mesure de l'angle $\\widehat{${Q}}$, en degrés.**`,
      type: 'exact', answer: String(base), placeholder: 'Ex : 36',
      hint1: `Appelle $x$ la mesure d'un angle à la base et exprime les trois angles du triangle à l'aide de $x$.`,
      hint2: 'Dans un triangle isocèle, les deux angles à la base ont la même mesure ; la somme des trois angles d’un triangle vaut $180^\\circ$.',
      solution: `**Étape 1 :** isocèle en $${P}$ : $\\widehat{${Q}} = \\widehat{${R}} = x$ et $\\widehat{${P}} = ${k === 1 ? 'x' : `${k}x`}$.\n**Étape 2 :** somme des angles : $x + x + ${k === 1 ? 'x' : `${k}x`} = 180^\\circ$, soit $${k + 2}x = 180^\\circ$.\n**Étape 3 :** $x = 180^\\circ \\div ${k + 2} = ${base}^\\circ$.\n**Conclusion :** $\\widehat{${Q}} = ${base}^\\circ$ (et $\\widehat{${P}} = ${k * base}^\\circ$ ; vérification : $${base} + ${base} + ${k * base} = 180$).`,
      skill: 'Chercher',
      _v: { k: '6G4.isorel', m: k }
    });
  });
G._6X_add('6G4', 4, function () {
    const [P, Q, R] = this._6E_pts(3);
    let a, b; do { a = this.randInt(3, 15); b = this.randInt(2, 12); } while (a === b);
    const ask = this.randChoice(['max', 'min', 'count']);
    const lo = Math.abs(a - b) + 1, hi = a + b - 1;
    const ans = ask === 'max' ? hi : ask === 'min' ? lo : hi - lo + 1;
    const qtxt = ask === 'max' ? 'Quelle est la plus grande valeur possible de $' + P + R + '$, en cm ?' : ask === 'min' ? 'Quelle est la plus petite valeur possible de $' + P + R + '$, en cm ?' : 'Combien de valeurs entières sont possibles pour $' + P + R + '$ ?';
    return this._6E_q('6G4', 4, {
      title: 'Longueurs entières possibles d’un côté',
      statement: `On veut construire un triangle $${P}${Q}${R}$ non aplati tel que $${P}${Q} = ${a}$ cm, $${Q}${R} = ${b}$ cm et dont le côté $[${P}${R}]$ mesure un **nombre entier** de centimètres. **${qtxt}**`,
      type: 'exact', answer: String(ans), placeholder: 'Ex : 9',
      hint1: `Teste des valeurs de $${P}${R}$ : il faut qu'aucune longueur ne soit trop grande par rapport aux deux autres.`,
      hint2: 'Un triangle non aplati existe lorsque chaque longueur est strictement inférieure à la somme des deux autres.',
      solution: `**Étape 1 :** $${P}${R} < ${a} + ${b} = ${a + b}$, donc $${P}${R} \\leq ${hi}$ (entier).\n**Étape 2 :** la plus grande des deux longueurs connues doit aussi être inférieure à la somme des deux autres : $${Math.max(a, b)} < ${Math.min(a, b)} + ${P}${R}$, donc $${P}${R} > ${Math.abs(a - b)}$, soit $${P}${R} \\geq ${lo}$.\n**Étape 3 :** les valeurs possibles vont de $${lo}$ à $${hi}$${ask === 'count' ? ` : il y en a $${hi} - ${lo} + 1 = ${hi - lo + 1}$` : ''}.\n**Conclusion :** ${ask === 'max' ? `la plus grande valeur est **${hi}** cm` : ask === 'min' ? `la plus petite valeur est **${lo}** cm` : `il y a **${hi - lo + 1}** valeurs possibles`}.`,
      skill: 'Raisonner',
      _v: { k: '6G4.entiers', a, b, ask }
    });
  });
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6G4() {
      const a = rnd(5, 12), b = rnd(3, 2 * a - 2, [a]);
      return {
        type: 'relations', sujet: 'triangle isocèle', intro: `Le triangle $ABC$ est isocèle en $A$, avec $AB = ${a}$ cm et $BC = ${b}$ cm. ${nom()} calcule son périmètre.`, fausse: 1, v: { AB: a, AC: a, BC: b },
        lignes: [{ t: '$ABC$ est isocèle en $A$, donc $AC = BC$.', c: 'AC = BC' }, `$AC = ${b}$`, { t: `Le périmètre est $${a} + ${b} + ${b} = ${a + 2 * b}$ cm.`, c: `AB+BC+AC = ${a + 2 * b}` }],
        pourquoi: 'Isocèle en $A$ : les deux côtés égaux sont ceux qui **partent de $A$**, donc $AB = AC$.',
        correction: `$AC = AB = ${a}$ cm, et le périmètre est $${a} + ${a} + ${b} = ${2 * a + b}$ cm.`,
        demande: 'Quel est le périmètre du triangle, en centimètres ?', reponse: 2 * a + b, cible: 'AB+BC+AC',
        indice: 'Dessine le triangle et code les côtés égaux.', indice2: 'Le sommet principal est le point commun aux deux côtés de même longueur.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const tick = (x1, y1, x2, y2) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, l = Math.hypot(x2 - x1, y2 - y1), u = (y2 - y1) / l * 6, v = -(x2 - x1) / l * 6;
    return L(mx - u, my - v, mx + u, my + v, { c: RED });
  };
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_6G4(tier) {
      if (tier > 3) return null;
      const A = 2 * rnd(15, 50, [30]), B = (180 - A) / 2;
      const demi = Math.min(95, 105 * Math.tan(A * Math.PI / 360)), h = demi / Math.tan(A * Math.PI / 360);
      const S = [130, 25], P = [130 - demi, 25 + h], Q = [130 + demi, 25 + h], ask = tier === 1 ? 'A' : pick(['A', 'B']);
      const H = Math.round(25 + h + 34);
      const fig = svg(260, H, `Triangle ABC. AB = AC. ${ask === 'B' ? `Angle A : ${A} degrés` : `Angle B : ${B} degrés`}.`,
        `<polygon points="${S} ${P.map(R)} ${Q.map(R)}" fill="${BLUE}" fill-opacity="0.08" stroke="${INK}" stroke-width="2"/>` + tick(...S, ...P) + tick(...S, ...Q)
        + T(130, 17, 'A') + T(P[0] - 12, P[1] + 8, 'B') + T(Q[0] + 12, Q[1] + 8, 'C') + (ask === 'B' ? T(130, 25 + h + 28, `angle A : ${A}°`, { s: 13, c: RED }) : T(130, 25 + h + 28, `angle B : ${B}°`, { s: 13, c: RED })));
      return exo({
        title: 'Angles d\'un triangle isocèle codé', skill: 'Lire un codage et calculer un angle',
        statement: `${fig}Les traits rouges indiquent deux côtés de même longueur. Combien mesure l'angle $\\widehat{${ask === 'B' ? 'C' : 'A'}}$, en degrés ?`, answer: String(ask === 'B' ? B : A),
        hint1: 'Quels sont les deux angles égaux ? Sers-toi du codage.', hint2: 'La somme des trois angles d\'un triangle est $180^\\circ$.',
        solution: ask === 'B' ? `$AB = AC$ : le triangle est isocèle en $A$, donc $\\widehat{B} = \\widehat{C}$.\n\n$\\widehat{B} + \\widehat{C} = 180 - ${A} = ${180 - A}$, donc $\\widehat{C} = ${180 - A} \\div 2 = ${B}^\\circ$.`
          : `$AB = AC$ : le triangle est isocèle en $A$, donc $\\widehat{C} = \\widehat{B} = ${B}^\\circ$.\n\n$\\widehat{A} = 180 - ${B} - ${B} = ${A}^\\circ$.`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6G4"] = "e3afbc";
