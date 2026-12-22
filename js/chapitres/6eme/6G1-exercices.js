// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate6G1(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const ch = '6G1';
      const W = x => this._6tex(x), A = x => this._6ans(x);
      const len = (lo, hi) => (Math.random() < 0.6 ? this.randInt(lo, hi) : this.randInt(lo * 10, hi * 10) / 10);
      if (t === 1) {
        const sub = this.randChoice(['notation', 'rayon', 'diametre', 'milieu']);
        if (sub === 'notation') {
          const [P, Q] = this._6E_pts(2);
          const kinds = [
            { d: `le segment d'extrémités $${P}$ et $${Q}$`, c: `$[${P}${Q}]$` },
            { d: `la droite passant par les points $${P}$ et $${Q}$`, c: `$(${P}${Q})$` },
            { d: `la demi-droite d'origine $${P}$ passant par $${Q}$`, c: `$[${P}${Q})$` },
            { d: `la longueur du segment d'extrémités $${P}$ et $${Q}$`, c: `$${P}${Q}$` }
          ];
          const kind = this.randInt(0, 3);
          return this._6E_mcq(ch, t, {
            title: 'Notations : droite, segment, demi-droite',
            statement: `Quelle notation désigne **${kinds[kind].d}** ?`,
            hint1: 'Crochets pour un segment, parenthèses pour une droite, un crochet et une parenthèse pour une demi-droite.',
            hint2: "Une longueur s'écrit sans crochets ni parenthèses.",
            solution: `${kinds[kind].d.charAt(0).toUpperCase() + kinds[kind].d.slice(1)} se note ${kinds[kind].c}.`,
            skill: 'Représenter',
            _v: { k: '6G1.notation', kind, P, Q }
          }, kinds[kind].c, kinds.filter((_, i) => i !== kind).map(x => x.c));
        }
        if (sub === 'rayon') {
          const [O] = this._6E_pts(1);
          const d = this.randInt(3, 40);
          return this._6E_q(ch, t, {
            title: 'Rayon et diamètre d’un cercle',
            statement: `Un cercle de centre $${O}$ a un diamètre de $${W(d)}$ cm. **Quel est son rayon, en cm ?**`,
            type: 'exact', answer: A(d / 2),
            hint1: 'Le diamètre est le double du rayon.',
            hint2: 'Le rayon est la moitié du diamètre : un diamètre est formé de deux rayons mis bout à bout.',
            solution: `Le rayon est la moitié du diamètre : $r = ${W(d)} \\div 2 = ${W(d / 2)}$ cm.`,
            _v: { k: '6G1.half', x: d }
          });
        }
        if (sub === 'diametre') {
          const [O] = this._6E_pts(1);
          const r = len(2, 25);
          return this._6E_q(ch, t, {
            title: 'Diamètre d’un cercle',
            statement: `Un cercle de centre $${O}$ a un rayon de $${W(r)}$ cm. **Quel est son diamètre, en cm ?**`,
            type: 'exact', answer: A(2 * r),
            hint1: 'Trace un diamètre : il passe par le centre et il est formé de deux rayons mis bout à bout.',
            hint2: 'Rappel : le diamètre d\'un cercle est le double de son rayon.',
            solution: `$d = 2 \\times r = 2 \\times ${W(r)} = ${W(2 * r)}$ cm.`,
            _v: { k: '6G1.double', x: r }
          });
        }
        const [P, Q, I] = this._6E_pts(3);
        const L = len(4, 30);
        return this._6E_q(ch, t, {
          title: 'Milieu d’un segment',
          statement: `Le point $${I}$ est le milieu du segment $[${P}${Q}]$ et $${P}${Q} = ${W(L)}$ cm. **Calcule la longueur $${P}${I}$, en cm.**`,
          type: 'exact', answer: A(L / 2),
          hint1: 'Fais un schéma à main levée : place le milieu et code les deux segments égaux.',
          hint2: 'Le milieu d\'un segment est le point du segment situé à égale distance de ses extrémités : il le partage en deux moitiés.',
          solution: `$${I}$ est le milieu de $[${P}${Q}]$ donc $${P}${I} = ${I}${Q} = ${W(L)} \\div 2 = ${W(L / 2)}$ cm.`,
          _v: { k: '6G1.half', x: L }
        });
      }
      if (t === 2) {
        const sub = this.randChoice(['milieu_inv', 'somme', 'diff', 'position']);
        if (sub === 'milieu_inv') {
          const [E, F, M] = this._6E_pts(3);
          const a = len(2, 20);
          return this._6E_q(ch, t, {
            title: 'Retrouver la longueur d’un segment à partir de son milieu',
            statement: `$${M}$ est le milieu du segment $[${E}${F}]$ et $${E}${M} = ${W(a)}$ cm. **Quelle est la longueur $${E}${F}$, en cm ?**`,
            type: 'exact', answer: A(2 * a),
            hint1: `Fais un schéma : $[${E}${F}]$ est formé de deux segments, $[${E}${M}]$ et $[${M}${F}]$.`,
            hint2: 'Le milieu d\'un segment le partage en deux segments de même longueur.',
            solution: `$${M}$ est le milieu de $[${E}${F}]$, donc $${M}${F} = ${E}${M} = ${W(a)}$ cm.\n$${E}${F} = ${E}${M} + ${M}${F} = 2 \\times ${W(a)} = ${W(2 * a)}$ cm.`,
            _v: { k: '6G1.double', x: a }
          });
        }
        if (sub === 'somme') {
          const [P, Q, R] = this._6E_pts(3);
          const a = len(2, 15), b = len(2, 15);
          return this._6E_q(ch, t, {
            title: 'Points alignés : somme de longueurs',
            statement: `Les points $${P}$, $${Q}$ et $${R}$ sont alignés dans cet ordre (le point $${Q}$ appartient au segment $[${P}${R}]$). On sait que $${P}${Q} = ${W(a)}$ cm et $${Q}${R} = ${W(b)}$ cm. **Calcule $${P}${R}$, en cm.**`,
            type: 'exact', answer: A(a + b),
            hint1: `Comme $${Q}$ est sur $[${P}${R}]$ : $${P}${R} = ${P}${Q} + ${Q}${R}$.`,
            hint2: 'Si un point appartient à un segment, il le partage en deux segments dont les longueurs s\'additionnent.',
            solution: `$${Q} \\in [${P}${R}]$ donc $${P}${R} = ${P}${Q} + ${Q}${R} = ${W(a)} + ${W(b)} = ${W(this._6r(a + b))}$ cm.`,
            _v: { k: '6G1.sum', a, b }
          });
        }
        if (sub === 'diff') {
          const [P, Q, R] = this._6E_pts(3);
          const a = len(2, 12), c = this._6r(a + len(2, 12));
          return this._6E_q(ch, t, {
            title: 'Points alignés : différence de longueurs',
            statement: `Le point $${Q}$ appartient au segment $[${P}${R}]$. On sait que $${P}${R} = ${W(c)}$ cm et $${P}${Q} = ${W(a)}$ cm. **Calcule $${Q}${R}$, en cm.**`,
            type: 'exact', answer: A(c - a),
            hint1: `$${P}${R} = ${P}${Q} + ${Q}${R}$, donc $${Q}${R} = ${P}${R} - ${P}${Q}$.`,
            hint2: 'Si un point appartient à un segment, il le partage en deux segments dont les longueurs s\'additionnent : on retrouve un morceau par soustraction.',
            solution: `$${Q}${R} = ${P}${R} - ${P}${Q} = ${W(c)} - ${W(a)} = ${W(this._6r(c - a))}$ cm.`,
            _v: { k: '6G1.diff', a: c, b: a }
          });
        }
        const [O, M] = this._6E_pts(2);
        const r = this.randInt(3, 9);
        const d = this._6r(r + this.randChoice([-2, -1, -0.5, 0, 0, 0.5, 1, 2, 3]));
        const opts = ['sur le cercle', "à l'intérieur du disque, mais pas sur le cercle", "à l'extérieur du disque"];
        const correct = d < r ? opts[1] : (d === r ? opts[0] : opts[2]);
        return this._6E_mcq(ch, t, {
          title: 'Position d’un point par rapport à un cercle',
          statement: `On considère le cercle de centre $${O}$ et de rayon $${W(r)}$ cm. Le point $${M}$ vérifie $${O}${M} = ${W(d)}$ cm. **Où se trouve le point $${M}$ ?**`,
          hint1: 'Compare la distance au centre avec le rayon.',
          hint2: 'Sur le cercle : distance égale au rayon. Dans le disque : distance plus petite.',
          solution: `On compare $${O}${M} = ${W(d)}$ cm au rayon $${W(r)}$ cm : le point $${M}$ est donc **${correct}**.`,
          _v: { k: '6G1.position', r, d }
        }, correct, opts.filter(o => o !== correct));
      }
      if (t === 3) {
        const sub = this.randChoice(['vocab', 'triangle_cercles', 'quart']);
        if (sub === 'vocab') {
          const [O, P, Q] = this._6E_pts(3);
          const kind = this.randInt(0, 2);
          const descs = [
            `Les points $${P}$ et $${Q}$ sont sur le cercle de centre $${O}$ et le segment $[${P}${Q}]$ passe par $${O}$.`,
            `Le point $${P}$ est sur le cercle de centre $${O}$. On s'intéresse au segment $[${O}${P}]$.`,
            `Les points $${P}$ et $${Q}$ sont sur le cercle de centre $${O}$ et le segment $[${P}${Q}]$ ne passe pas par $${O}$.`
          ];
          const names = ['un diamètre', 'un rayon', 'une corde (qui n’est pas un diamètre)'];
          const correct = names[kind];
          return this._6E_mcq(ch, t, {
            title: 'Vocabulaire du cercle',
            statement: `${descs[kind]} **Comment appelle-t-on ce segment ?**`,
            hint1: 'Un rayon relie le centre à un point du cercle ; une corde relie deux points du cercle.',
            hint2: 'Un diamètre est une corde qui passe par le centre.',
            solution: `Ce segment est **${correct}** du cercle.`,
            skill: 'Communiquer',
            _v: { k: '6G1.vocab', kind }
          }, correct, names.filter(n => n !== correct).concat(['un arc de cercle']));
        }
        if (sub === 'triangle_cercles') {
          const [P, Q, M] = this._6E_pts(3);
          let r1, r2, d;
          do { r1 = this.randInt(3, 9); r2 = this.randInt(3, 9); d = this.randInt(3, 12); } while (!(d < r1 + r2 && d > Math.abs(r1 - r2)));
          return this._6E_q(ch, t, {
            title: 'Points à une distance donnée et périmètre',
            statement: `On a $${P}${Q} = ${d}$ cm. Le point $${M}$ est sur le cercle de centre $${P}$ et de rayon $${r1}$ cm, et aussi sur le cercle de centre $${Q}$ et de rayon $${r2}$ cm. **Calcule le périmètre du triangle $${P}${Q}${M}$, en cm.**`,
            type: 'exact', answer: A(d + r1 + r2),
            hint1: `$${M}$ est sur le cercle de centre $${P}$ : donc $${P}${M}$ est égal au rayon de ce cercle.`,
            hint2: `$${P}${M} = ${r1}$ cm et $${Q}${M} = ${r2}$ cm.`,
            solution: `$${P}${M} = ${r1}$ cm et $${Q}${M} = ${r2}$ cm (rayons des cercles).\nPérimètre : $${d} + ${r1} + ${r2} = ${d + r1 + r2}$ cm.`,
            _v: { k: '6G1.sum3', a: d, b: r1, c: r2 }
          });
        }
        const [P, Q, R, I] = this._6E_pts(4);
        const c = 4 * this.randInt(2, 15);
        const ask = this.randInt(0, 1);
        const target = ask === 0 ? `${I}${Q}` : `${I}${R}`;
        const val = ask === 0 ? c / 4 : 3 * c / 4;
        return this._6E_q(ch, t, {
          title: 'Milieux successifs',
          statement: `On a $${P}${R} = ${c}$ cm. Le point $${Q}$ est le milieu de $[${P}${R}]$ et le point $${I}$ est le milieu de $[${P}${Q}]$. **Calcule $${target}$, en cm.**`,
          type: 'exact', answer: A(val),
          hint1: `Fais un schéma, puis calcule les longueurs dans l'ordre : d'abord $${P}${Q}$, ensuite $${P}${I}$.`,
          hint2: 'Le milieu d\'un segment le partage en deux segments de même longueur, égale à la moitié du segment.',
          solution: `$${P}${Q} = ${Q}${R} = ${c / 2}$ cm et $${P}${I} = ${I}${Q} = ${c / 4}$ cm.\n` +
            (ask === 0 ? `Donc $${I}${Q} = ${c / 4}$ cm.` : `Donc $${I}${R} = ${I}${Q} + ${Q}${R} = ${c / 4} + ${c / 2} = ${3 * c / 4}$ cm.`),
          _v: { k: '6G1.quart', c, ask }
        });
      }
      const sub = this.randChoice(['milieux', 'tangents', 'intersections']);
      if (sub === 'milieux') {
        const L = 8 * this.randInt(2, 12);
        const [Pa, Pb, Pm, Pn, Pp] = this._6E_pts(5);
        const pos = { [Pa]: 0, [Pp]: 3 * L / 8, [Pm]: L / 2, [Pn]: 3 * L / 4, [Pb]: L };
        const pair = this.shuffle([Pa, Pb, Pm, Pn, Pp]).slice(0, 2).sort((u, v) => pos[u] - pos[v]);
        const val = Math.abs(pos[pair[1]] - pos[pair[0]]);
        return this._6E_q(ch, t, {
          title: 'Chaîne de milieux',
          statement: `Le segment $[${Pa}${Pb}]$ mesure $${L}$ cm. $${Pm}$ est le milieu de $[${Pa}${Pb}]$, $${Pn}$ est le milieu de $[${Pm}${Pb}]$ et $${Pp}$ est le milieu de $[${Pa}${Pn}]$. **Calcule $${pair[0]}${pair[1]}$, en cm.**`,
          type: 'exact', answer: A(val),
          hint1: `Repère chaque point par sa distance à $${Pa}$, en suivant l'ordre de l'énoncé : $${Pm}$, puis $${Pn}$, puis $${Pp}$.`,
          hint2: 'Le milieu d\'un segment le partage en deux segments de même longueur, égale à la moitié du segment.',
          solution: `Distances à $${Pa}$ : $${Pa}${Pp} = ${3 * L / 8}$ ; $${Pa}${Pm} = ${L / 2}$ ; $${Pa}${Pn} = ${3 * L / 4}$ ; $${Pa}${Pb} = ${L}$ (en cm).\nDonc $${pair[0]}${pair[1]} = ${pos[pair[1]]} - ${pos[pair[0]]} = ${val}$ cm.`,
          _v: { k: '6G1.chaine', L, roles: [pair[0] === Pa ? 'A' : pair[0] === Pp ? 'P' : pair[0] === Pm ? 'M' : pair[0] === Pn ? 'N' : 'B', pair[1] === Pa ? 'A' : pair[1] === Pp ? 'P' : pair[1] === Pm ? 'M' : pair[1] === Pn ? 'N' : 'B'] }
        });
      }
      if (sub === 'tangents') {
        const [P, Q, T] = this._6E_pts(3);
        const r1 = len(2, 12), r2 = len(2, 12);
        const mode = this.randInt(0, 1);
        const d = this._6r(r1 + r2);
        if (mode === 0) {
          return this._6E_q(ch, t, {
            title: 'Deux cercles qui se touchent',
            statement: `Deux cercles, de centres $${P}$ et $${Q}$ et de rayons $${W(r1)}$ cm et $${W(r2)}$ cm, se touchent en un seul point $${T}$ qui appartient au segment $[${P}${Q}]$. **Calcule $${P}${Q}$, en cm.**`,
            type: 'exact', answer: A(d),
            hint1: `$${T}$ est sur les deux cercles : $${P}${T}$ et $${Q}${T}$ sont des rayons.`,
            hint2: `$${P}${Q} = ${P}${T} + ${T}${Q}$.`,
            solution: `$${P}${T} = ${W(r1)}$ cm et $${T}${Q} = ${W(r2)}$ cm, et $${T} \\in [${P}${Q}]$, donc $${P}${Q} = ${W(r1)} + ${W(r2)} = ${W(d)}$ cm.`,
            _v: { k: '6G1.sum', a: r1, b: r2 }
          });
        }
        return this._6E_q(ch, t, {
          title: 'Deux cercles qui se touchent : rayon inconnu',
          statement: `Deux cercles de centres $${P}$ et $${Q}$ se touchent en un seul point $${T}$ du segment $[${P}${Q}]$. On sait que $${P}${Q} = ${W(d)}$ cm et que le cercle de centre $${P}$ a pour rayon $${W(r1)}$ cm. **Quel est le rayon du cercle de centre $${Q}$, en cm ?**`,
          type: 'exact', answer: A(r2),
          hint1: `$${P}${Q} = ${P}${T} + ${T}${Q}$ avec $${P}${T} = ${W(r1)}$ cm.`,
          hint2: `Les points d'un cercle sont tous à la même distance du centre (le rayon) : $${P}${T}$ et $${T}${Q}$ sont des rayons.`,
          solution: `$${T}${Q} = ${P}${Q} - ${P}${T} = ${W(d)} - ${W(r1)} = ${W(r2)}$ cm : c'est le rayon cherché.`,
          _v: { k: '6G1.diff', a: d, b: r1 }
        });
      }
      const [P, Q] = this._6E_pts(2);
      const kind = this.randChoice(['two', 'two', 'one', 'zero_far', 'zero_in']);
      let r1, r2, d;
      do {
        r1 = this.randInt(2, 9); r2 = this.randInt(2, 9);
        if (kind === 'one') d = r1 + r2;
        else if (kind === 'two') d = this.randInt(Math.abs(r1 - r2) + 1, r1 + r2 - 1);
        else if (kind === 'zero_far') d = r1 + r2 + this.randInt(1, 4);
        else d = Math.abs(r1 - r2) - 1;
      } while (d <= 0);
      const opts = ['aucun point', 'un seul point', 'deux points', 'une infinité de points'];
      const som = r1 + r2, eca = Math.abs(r1 - r2);
      const n = (d < som && d > eca) ? 2 : (d === som || d === eca) ? 1 : 0;
      const correct = opts[n];
      const [gr, pe, cG] = r1 >= r2 ? [r1, r2, P] : [r2, r1, Q];
      const pourquoi = n === 2
        ? `$${eca} < ${d} < ${som}$ : la distance $${P}${Q}$ est strictement comprise entre l'écart et la somme des rayons, donc les cercles se coupent en **deux points**.`
        : n === 1
          ? (d === som
            ? `$${d} = ${som}$ : la distance entre les centres est égale à la somme des rayons : les cercles se touchent en **un seul point**, situé sur le segment $[${P}${Q}]$.`
            : `$${d} = ${eca}$ : la distance entre les centres est égale à l'écart des rayons : le petit cercle touche le grand de l'intérieur, en **un seul point**.`)
          : d > som
            ? `$${d} > ${som}$ : les centres sont trop éloignés. Si un même point était sur les deux cercles, le trajet de $${P}$ à $${Q}$ en passant par ce point mesurerait $${som}$ cm, moins que le segment $[${P}${Q}]$, qui est pourtant le plus court chemin de $${P}$ à $${Q}$. C'est impossible : il n'y a **aucun point**.`
            : `$${d} < ${eca}$ : les centres sont très proches et le petit cercle est entièrement à l'intérieur du grand. En effet, le point du petit cercle le plus éloigné de $${cG}$ n'est qu'à $${d} + ${pe} = ${d + pe}$ cm de $${cG}$, donc à moins de $${gr}$ cm, le rayon du grand cercle. Les deux cercles ne se touchent pas : il n'y a **aucun point**.`;
      return this._6E_mcq(ch, t, {
        title: 'Points à distances données de deux points',
        statement: `On a $${P}${Q} = ${d}$ cm. **Combien existe-t-il de points situés à la fois à $${r1}$ cm de $${P}$ et à $${r2}$ cm de $${Q}$ ?**`,
        hint1: `Ces points sont sur le cercle de centre $${P}$ de rayon $${r1}$ cm et sur le cercle de centre $${Q}$ de rayon $${r2}$ cm.`,
        hint2: `Compare $${P}${Q}$ avec la somme $${r1} + ${r2}$ et avec la différence des rayons.`,
        solution: `On cherche les points communs aux deux cercles. Ici $${P}${Q} = ${d}$, $${r1} + ${r2} = ${som}$ et l'écart des rayons vaut $${eca}$.\n${pourquoi}`,
        _v: { k: '6G1.inter', r1, r2, d }
      }, correct, opts.filter(o => o !== correct));
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6G1'];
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
const Hr = m => G._6mHour(m), D = m => G._6mDur(m);
G._6X_origWeight('6G1', 1, 3);
G._6X_add('6G1', 1, function () {
    const [A, B, C, Dp] = this._6E_pts(4);
    const kinds = [
      { d: 'a quatre angles droits et ses côtés consécutifs n\'ont pas la même longueur', c: 'un rectangle (non carré)', why: 'Un quadrilatère qui a quatre angles droits est un **rectangle**.' },
      { d: 'a quatre côtés de même longueur mais aucun angle droit', c: 'un losange (non carré)', why: 'Un quadrilatère qui a quatre côtés de même longueur est un **losange**.' },
      { d: 'a quatre angles droits et quatre côtés de même longueur', c: 'un carré', why: 'Un **carré** a quatre angles droits (c\'est un rectangle) et quatre côtés de même longueur (c\'est un losange).' }
    ];
    const kind = this.randInt(0, 2);
    const opts = kinds.map(k => k.c).concat(['un parallélogramme quelconque']);
    return this._6E_mcq('6G1', 1, {
      title: 'Reconnaître un quadrilatère particulier',
      statement: `Le quadrilatère $${A}${B}${C}${Dp}$ ${kinds[kind].d}.\n**Quelle est sa nature ?**`,
      hint1: 'Regarde séparément les angles (droits ou non) et les longueurs des côtés.',
      hint2: 'Rectangle : quatre angles droits. Losange : quatre côtés de même longueur. Carré : les deux à la fois.',
      solution: `${kinds[kind].why}\n$${A}${B}${C}${Dp}$ est donc **${kinds[kind].c}**.`,
      skill: 'Communiquer',
      _v: { k: '6G1.quadri', kind }
    }, kinds[kind].c, opts.filter(o => o !== kinds[kind].c));
  });
G._6X_origWeight('6G1', 2, 4);
G._6X_add('6G1', 2, function () {
    const naming = this.randInt(0, 2);
    let D;
    if (naming === 0) D = ['(d_1)', '(d_2)', '(d_3)'];
    else if (naming === 1) D = this.shuffle(['(d)', "(d')", "(d'')"]);
    else { const P = this._6E_pts(6); D = [`(${P[0]}${P[1]})`, `(${P[2]}${P[3]})`, `(${P[4]}${P[5]})`]; }
    const [d1, d2, d3] = D;
    const facts = [
      [`$${d1} \\perp ${d3}$`, `$${d2} \\perp ${d3}$`],
      [`$${d1} \\parallel ${d2}$`, `$${d3} \\perp ${d1}$`],
      [`$${d1} \\parallel ${d3}$`, `$${d2} \\parallel ${d3}$`]
    ];
    const cases = [
      { ask: `$${d1}$ et $${d2}$`, c: 'parallèles', p: 'Si deux droites sont perpendiculaires à une même troisième droite, alors elles sont parallèles entre elles.' },
      { ask: `$${d3}$ et $${d2}$`, c: 'perpendiculaires', p: 'Si deux droites sont parallèles, toute droite perpendiculaire à l\'une est perpendiculaire à l\'autre.' },
      { ask: `$${d1}$ et $${d2}$`, c: 'parallèles', p: 'Si deux droites sont parallèles à une même troisième droite, alors elles sont parallèles entre elles.' }
    ];
    const kind = this.randInt(0, 2);
    const cs = cases[kind];
    const f = this.shuffle(facts[kind].slice());
    const ctx = this.randChoice([
      `Trois droites distinctes $${d1}$, $${d2}$ et $${d3}$ vérifient : ${f[0]} et ${f[1]}.`,
      `On sait que ${f[0]} et que ${f[1]}, les trois droites étant distinctes.`,
      `Sur un plan, trois rues rectilignes distinctes sont représentées par les droites $${d1}$, $${d2}$ et $${d3}$. On sait que ${f[0]} et ${f[1]}.`,
      `${this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam'])} trace trois droites distinctes $${d1}$, $${d2}$ et $${d3}$ telles que ${f[0]} et ${f[1]}.`
    ]);
    const opts = ['parallèles', 'perpendiculaires', 'sécantes mais pas perpendiculaires', 'on ne peut pas savoir'];
    return this._6E_mcq('6G1', 2, {
      title: 'Droites parallèles et perpendiculaires',
      statement: `${ctx}\n**${this.randChoice(['Que peut-on dire des droites', 'Que peut-on affirmer pour les droites'])} ${cs.ask} ?**`,
      hint1: 'Fais un schéma à main levée en respectant les informations de l\'énoncé.',
      hint2: 'Rappel des symboles : $\\perp$ indique deux droites qui se coupent en formant un angle droit ; $\\parallel$ indique deux droites qui ne se coupent pas (ou sont confondues).',
      solution: `**Propriété :** ${cs.p}\nDonc les droites ${cs.ask} sont **${cs.c}**.`,
      _v: { k: '6G1.droites', kind }
    }, cs.c, opts.filter(o => o !== cs.c));
  });
G._6X_origWeight('6G1', 3, 3);
G._6X_add('6G1', 3, function () {
    const [A, B, C, Dp, O] = this._6E_pts(5);
    const x = Math.random() < 0.6 ? 2 * this.randInt(3, 20) : this.randInt(30, 150) / 5;
    const mode = this.randChoice(['half', 'other', 'fromhalf']);
    const W = v => this._6tex(this._6r(v));
    let stmt, ans, sol;
    if (mode === 'half') {
      stmt = `On sait que $${A}${C} = ${W(x)}$ cm. **Calcule $${O}${B}$, en cm.**`;
      ans = x / 2;
      sol = `**Étape 1 :** les diagonales d'un rectangle ont la même longueur : $${B}${Dp} = ${A}${C} = ${W(x)}$ cm.\n**Étape 2 :** elles se coupent en leur milieu $${O}$ : $${O}${B} = ${B}${Dp} \\div 2 = ${W(x / 2)}$ cm.`;
    } else if (mode === 'other') {
      stmt = `On sait que $${A}${C} = ${W(x)}$ cm. **Calcule $${B}${Dp}$, en cm.**`;
      ans = x;
      sol = `Les diagonales d'un rectangle ont **la même longueur** : $${B}${Dp} = ${A}${C} = ${W(x)}$ cm.`;
    } else {
      stmt = `On sait que $${O}${A} = ${W(x / 2)}$ cm. **Calcule $${B}${Dp}$, en cm.**`;
      ans = x;
      sol = `**Étape 1 :** $${O}$ est le milieu de $[${A}${C}]$ : $${A}${C} = 2 \\times ${W(x / 2)} = ${W(x)}$ cm.\n**Étape 2 :** les diagonales d'un rectangle ont la même longueur : $${B}${Dp} = ${A}${C} = ${W(x)}$ cm.`;
    }
    return this._6E_q('6G1', 3, {
      title: "Diagonales d'un rectangle",
      statement: `$${A}${B}${C}${Dp}$ est un rectangle ; ses diagonales $[${A}${C}]$ et $[${B}${Dp}]$ se coupent en $${O}$.\n${stmt}`,
      type: 'exact', answer: this._6ans(ans),
      hint1: 'Fais une figure à main levée et code les longueurs égales.',
      hint2: 'Les diagonales d\'un rectangle ont la même longueur et le même milieu.',
      solution: sol + `\nRéponse : **$${W(ans)}$ cm**.`,
      _v: { k: '6G1.diagrect', x, mode }
    });
  });
G._6X_origWeight('6G1', 4, 3);
G._6X_add('6G1', 4, function () {
    const [A, B, C, I, J] = this._6E_pts(5);
    const a = 2 * this.randInt(2, 12), b = 2 * this.randInt(2, 12);
    const y = (a + b) / 2;
    const ask = this.randChoice(['BC', 'AC']);
    const ans = ask === 'BC' ? b : a + b;
    return this._6E_q('6G1', 4, {
      title: 'Milieux de deux segments consécutifs',
      statement: `Les points $${A}$, $${B}$ et $${C}$ sont alignés dans cet ordre. $${I}$ est le milieu de $[${A}${B}]$ et $${J}$ est le milieu de $[${B}${C}]$.\nOn sait que ${ask === 'BC' ? `$${A}${B} = ${a}$ cm et ` : ''}$${I}${J} = ${y}$ cm. **Calcule $${ask === 'BC' ? `${B}${C}` : `${A}${C}`}$, en cm.**`,
      type: 'exact', answer: String(ans),
      hint1: `Décompose $${I}${J}$ en deux morceaux de part et d'autre de $${B}$.`,
      hint2: 'Le milieu d\'un segment le partage en deux segments de même longueur, égale à la moitié du segment.',
      solution: `$${I}${J} = ${I}${B} + ${B}${J}$, avec $${I}${B} = \\frac{${A}${B}}{2}$ et $${B}${J} = \\frac{${B}${C}}{2}$.\nDonc $${I}${J} = \\frac{${A}${B} + ${B}${C}}{2} = \\frac{${A}${C}}{2}$, c'est-à-dire $${A}${C} = 2 \\times ${I}${J} = ${a + b}$ cm.\n` +
        (ask === 'BC' ? `Enfin $${B}${C} = ${A}${C} - ${A}${B} = ${a + b} - ${a} = ${b}$ cm.\nRéponse : **${b} cm**.` : `Réponse : **${a + b} cm**.`),
      _v: { k: '6G1.milieux2', a, y, ask }
    });
  });
G._6X_add('6G1', 4, function () {
    const [O, H] = this._6E_pts(2);
    const r = this.randInt(3, 9);
    const n = this.randChoice([0, 1, 2, 2]);
    const h = n === 2 ? this.randInt(1, r - 1) : n === 1 ? r : this.randInt(r + 1, r + 5);
    return this._6E_q('6G1', 4, {
      title: 'Cercle et droite : combien de points communs ?',
      statement: `Le point $${H}$ est le pied de la perpendiculaire à la droite $(d)$ passant par $${O}$, et $${O}${H} = ${h}$ cm : c'est la distance du point $${O}$ à la droite $(d)$.\n**Combien de points de la droite $(d)$ sont situés à $${r}$ cm de $${O}$ ?** *(Répondre par un nombre.)*`,
      type: 'exact', answer: String(n), placeholder: 'Ex : 1',
      hint1: `Les points situés à $${r}$ cm de $${O}$ forment un cercle : cherche combien de fois ce cercle coupe $(d)$.`,
      hint2: `La distance d'un point à une droite est la plus courte distance entre ce point et un point de la droite : tout point de $(d)$ autre que $${H}$ est plus loin de $${O}$ que $${H}$.`,
      solution: `On cherche les points communs à $(d)$ et au cercle de centre $${O}$ et de rayon $${r}$ cm. Le point de $(d)$ le plus proche de $${O}$ est $${H}$, à $${h}$ cm.\n` +
        (n === 2 ? `Comme $${h} < ${r}$, $${H}$ est à l'intérieur du disque : la droite traverse le cercle en **2 points**.` :
          n === 1 ? `Comme $${O}${H} = ${r}$ cm, seul $${H}$ convient (la droite « touche » le cercle) : **1 point**.` :
            `Comme $${h} > ${r}$, tous les points de $(d)$ sont à plus de $${r}$ cm de $${O}$ : **0 point**.`),
      _v: { k: '6G1.cercledroite', r, h }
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
erreur_6G1() {
      const r = rnd(2, 9), D = 2 * r;
      return {
        type: 'relations', sujet: 'rayon et diamètre', intro: `$[AB]$ est un diamètre d'un cercle de centre $O$, et $AB = ${D}$ cm. $M$ est un point du cercle. ${nom()} cherche $OM$.`, fausse: 2,
        lignes: [{ t: `$[OM]$ est un rayon du cercle, comme $[OA]$ : $OM = OA$.`, c: 'OM = OA' }, { t: `Le rayon est le double du diamètre : $OA = 2 \\times ${D} = ${2 * D}$ cm.`, c: `OA = ${2 * D}` }, `$OM = ${2 * D}$`], v: { OM: r, OA: r, AB: D },
        pourquoi: 'C\'est l\'inverse : le **diamètre** est le double du rayon.',
        correction: `$OM = OA = ${D} \\div 2 = ${r}$ cm.`,
        demande: 'Combien mesure $OM$, en centimètres ?', reponse: r, cible: 'OM',
        indice: 'Fais un dessin et repasse $[AB]$, puis $[OM]$.', indice2: 'Le centre est le milieu de chaque diamètre.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const BLUE = 'var(--primary, #2563eb)';
const RED = 'var(--danger, #dc2626)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y) => `<circle cx="${R(x)}" cy="${R(y)}" r="3.4" fill="${INK}"/>`;
const polar = (cx, cy, r, t) => [cx + r * Math.sin(t * Math.PI / 180), cy - r * Math.cos(t * Math.PI / 180)];
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_6G1(tier) {
      if (tier > 2) return null;
      const r = rnd(2, 9), cx = 120, cy = 95, k = 72;
      if (tier === 1) {
        const versD = Math.random() < 0.5, [mx, my] = polar(cx, cy, k, 35);
        const fig = svg(240, 190, `Cercle de centre O. [AB] est un diamètre, M est un point du cercle. ${versD ? `OM = ${r} cm` : `AB = ${2 * r} cm`}.`,
          `<circle cx="${cx}" cy="${cy}" r="${k}" fill="none" stroke="${BLUE}" stroke-width="2.2"/>` + L(cx - k, cy, cx + k, cy) + L(cx, cy, mx, my, { c: RED }) + dot(cx, cy) + dot(cx - k, cy) + dot(cx + k, cy) + dot(mx, my)
          + T(cx - 4, cy + 18, 'O') + T(cx - k - 13, cy + 5, 'A') + T(cx + k + 13, cy + 5, 'B') + T(mx + 12, my - 4, 'M')
          + (versD ? T((cx + mx) / 2 - 24, (cy + my) / 2, `${r} cm`, { s: 13, c: RED }) : T(cx, 184, `AB = ${2 * r} cm`, { s: 13 })));
        return exo({
          title: versD ? 'Lire un diamètre sur une figure' : 'Lire un rayon sur une figure', skill: 'Relier rayon et diamètre d\'un cercle',
          statement: `${fig}$[AB]$ est un diamètre du cercle de centre $O$, et $M$ est un point du cercle. Combien mesure $${versD ? 'AB' : 'OM'}$, en centimètres ?`, answer: String(versD ? 2 * r : r),
          hint1: 'Repère le centre : quel segment est un rayon, quel segment est un diamètre ?', hint2: 'Le centre est le milieu de chaque diamètre.',
          solution: versD ? `$[OM]$ est un rayon et $[AB]$ est un diamètre : $AB = 2 \\times ${r} = ${2 * r}$ cm.` : `$[OM]$ est un rayon et $[AB]$ est un diamètre : $OM = ${2 * r} \\div 2 = ${r}$ cm.`
        });
      }
      const e = rnd(1, 7), nx = cx + 60 + 55, c0 = 80;
      const fig = svg(240, 170, `Cercle de centre O passant par A et M. M est sur le segment [ON]. OA = ${r} cm et ON = ${r + e} cm.`,
        `<circle cx="${c0}" cy="80" r="60" fill="none" stroke="${BLUE}" stroke-width="2.2"/>` + L(c0, 80, nx - 15, 80) + L(c0, 80, c0 - 42.4, 80 - 42.4, { c: RED }) + dot(c0, 80) + dot(c0 + 60, 80) + dot(nx - 15, 80) + dot(c0 - 42.4, 37.6)
        + T(c0, 98, 'O') + T(c0 + 70, 72, 'M') + T(nx, 85, 'N') + T(c0 - 53, 32, 'A') + T(c0 - 8, 50, `${r} cm`, { s: 13, c: RED, a: 'start' }) + T(130, 160, `ON = ${r + e} cm`, { s: 13 }));
      return exo({
        title: 'Distance d\'un point extérieur au cercle', skill: 'Utiliser l\'égalité des rayons d\'un cercle',
        statement: `${fig}$A$ et $M$ sont sur le cercle de centre $O$, et $M$ est sur le segment $[ON]$. Combien mesure $MN$, en centimètres ?`, answer: String(e),
        hint1: 'Que peut-on dire des longueurs $OA$ et $OM$ ?', hint2: 'Le segment $[ON]$ est partagé en deux morceaux par $M$.',
        solution: `$A$ et $M$ sont sur le même cercle de centre $O$ : $OM = OA = ${r}$ cm.\n\n$M$ est sur $[ON]$, donc $MN = ${r + e} - ${r} = ${e}$ cm.`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6G1"] = "e3afbc";
