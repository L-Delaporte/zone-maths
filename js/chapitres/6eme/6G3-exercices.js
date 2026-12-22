// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6E_rays(vertex, rays, arcs = [], lines = []) {
      const W = 300, H = 190, cx = 150, cy = 120, R = 105;
      const pt = (deg, r) => {
        const a = deg * Math.PI / 180;
        return [Math.round((cx + r * Math.cos(a)) * 10) / 10, Math.round((cy - r * Math.sin(a)) * 10) / 10];
      };
      let inner = '';
      for (const ln of lines) {
        const [x1, y1] = pt(ln, R);
        const [x2, y2] = pt(ln + 180, R);
        inner += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
      }
      for (const r of rays) {
        if (!r.noLine) {
          const [x, y] = pt(r.deg, R);
          inner += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
        }
        const [lx, ly] = pt(r.deg, R + 14);
        inner += this._6svgText(lx, ly + 4, r.label, { size: 13, weight: '800' });
      }
      arcs.forEach((ac, idx) => {
        const rr = 26 + idx * 9;
        const [x1, y1] = pt(ac.from, rr);
        const [x2, y2] = pt(ac.to, rr);
        const large = (ac.to - ac.from) > 180 ? 1 : 0;
        inner += `<path d="M ${x1} ${y1} A ${rr} ${rr} 0 ${large} 0 ${x2} ${y2}" fill="none" stroke="${ac.color || '#2563eb'}" stroke-width="2"/>`;
        const [tx, ty] = pt((ac.from + ac.to) / 2, rr + 24);
        inner += this._6svgText(tx, ty + 4, ac.text, { size: 12, fill: ac.color || '#2563eb', weight: '700' });
      });
      inner += `<circle cx="${cx}" cy="${cy}" r="3" fill="var(--text-main, #334155)"/>`;
      inner += this._6svgText(cx - 12, cy + 18, vertex, { size: 13, weight: '800' });
      return this._6svg(W, H, inner, 300);
    },
generate6G3(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const ch = '6G3';
      const A = x => this._6ans(x), W = x => this._6tex(x);
      const ang = (P, O, Q) => `\\widehat{${P}${O}${Q}}`;
      if (t === 1) {
        const sub = this.randChoice(['nature', 'nature', 'sommet', 'cotes']);
        if (sub === 'nature') {
          const cat = this.randInt(0, 3);
          const x = [this.randInt(5, 85), 90, this.randInt(95, 175), 180][cat];
          const opts = ['un angle aigu', 'un angle droit', 'un angle obtus', 'un angle plat'];
          const correct = opts[cat];
          const [P, O, Q] = this._6E_pts(3);
          return this._6E_mcq(ch, t, {
            title: 'Nature d’un angle',
            statement: `L'angle $${ang(P, O, Q)}$ mesure $${x}^\\circ$. **De quelle nature est cet angle ?**`,
            hint1: `Situe la mesure $${x}^\\circ$ par rapport aux deux mesures de référence de l'équerre et de la règle (90° et 180°).`,
            hint2: 'Angle aigu : mesure strictement comprise entre 0° et 90°. Angle droit : 90°. Angle obtus : strictement comprise entre 90° et 180°. Angle plat : 180°.',
            solution: `**Étape 1 :** on compare $${x}^\\circ$ à $90^\\circ$ (angle droit) et à $180^\\circ$ (angle plat).\n**Conclusion :** un angle de $${x}^\\circ$ est **${correct}**.`,
            skill: 'Communiquer',
            _v: { k: '6G3.nature', x }
          }, correct, opts.filter(o => o !== correct));
        }
        const [P, O, Q, Z] = this._6E_pts(4);
        if (sub === 'sommet') {
          return this._6E_mcq(ch, t, {
            title: 'Sommet d’un angle',
            statement: `**Quel est le sommet de l'angle $${ang(P, O, Q)}$ ?**`,
            hint1: 'Dans la notation à trois lettres, une seule lettre a une place particulière : cherche laquelle.',
            hint2: 'Un angle est formé de deux demi-droites de même origine, appelée sommet ; dans la notation avec un chapeau, le sommet est toujours écrit au milieu.',
            solution: `Le sommet est la lettre du milieu : **le point $${O}$**. Les côtés sont $[${O}${P})$ et $[${O}${Q})$.`,
            skill: 'Représenter',
            _v: { k: '6G3.sommet', O }
          }, `le point $${O}$`, [`le point $${P}$`, `le point $${Q}$`, `le point $${Z}$`]);
        }
        return this._6E_mcq(ch, t, {
          title: 'Côtés d’un angle',
          statement: `**Quels sont les côtés de l'angle $${ang(P, O, Q)}$ ?**`,
          hint1: 'Trouve d’abord le sommet de l’angle, puis écris les deux demi-droites qui partent de ce point.',
          hint2: 'Les côtés d’un angle sont deux demi-droites de même origine, le sommet. Une demi-droite se note en commençant par son origine, avec un crochet de ce côté.',
          solution: `Les côtés sont les demi-droites **$[${O}${P})$ et $[${O}${Q})$**.`,
          skill: 'Représenter',
          _v: { k: '6G3.cotes', P, O, Q }
        }, `$[${O}${P})$ et $[${O}${Q})$`, [`$[${P}${O})$ et $[${Q}${O})$`, `$[${O}${P}]$ et $[${P}${Q}]$`, `$(${O}${P})$ et $(${P}${Q})$`]);
      }
      if (t === 2) {
        const sub = this.randChoice(['supp', 'plat', 'adj', 'opp']);
        const [P, O, Q, R, S] = this._6E_pts(5);
        if (sub === 'supp') {
          const x = this.randInt(12, 168);
          return this._6E_q(ch, t, {
            title: 'Angles supplémentaires',
            statement: `Deux angles sont supplémentaires. L'un mesure $${x}^\\circ$. **Combien mesure l'autre, en degrés ?**`,
            type: 'exact', answer: A(180 - x),
            hint1: 'Cherche ce qu’il faut ajouter à la mesure donnée pour obtenir la somme de deux angles supplémentaires.',
            hint2: 'Deux angles sont supplémentaires lorsque la somme de leurs mesures est égale à 180°.',
            solution: `**Étape 1 :** les deux angles sont supplémentaires, donc la somme de leurs mesures vaut $180^\\circ$.\n**Étape 2 :** $180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$.\n**Conclusion :** l'autre angle mesure $${180 - x}^\\circ$.`,
            _v: { k: '6G3.sub', tot: 180, parts: [x] }
          });
        }
        if (sub === 'plat') {
          const x = this.randInt(20, 160);
          const fig = this._6E_rays(O, [{ deg: 0, label: Q }, { deg: 180, label: P }, { deg: 180 - x, label: R }], [{ from: 180 - x, to: 180, text: `${x}°` }, { from: 0, to: 180 - x, text: '?', color: '#dc2626' }]);
          return this._6E_q(ch, t, {
            title: 'Angle plat partagé en deux',
            statement: `Les points $${P}$, $${O}$ et $${Q}$ sont alignés, et $${ang(P, O, R)} = ${x}^\\circ$.\n${fig}\n**Calcule la mesure de l'angle $${ang(R, O, Q)}$, en degrés.**`,
            type: 'exact', answer: A(180 - x),
            hint1: `Les angles $${ang(P, O, R)}$ et $${ang(R, O, Q)}$ sont adjacents : ensemble, ils forment l'angle $${ang(P, O, Q)}$. Quelle est sa nature ?`,
            hint2: 'Trois points alignés forment un angle plat, qui mesure 180° ; deux angles adjacents qui forment un angle plat sont supplémentaires.',
            solution: `**Étape 1 :** $${P}$, $${O}$, $${Q}$ sont alignés, donc $${ang(P, O, Q)}$ est un angle plat : $180^\\circ$.\n**Étape 2 :** $${ang(P, O, R)}$ et $${ang(R, O, Q)}$ sont adjacents et forment cet angle plat : $${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$.\n**Conclusion :** $${ang(R, O, Q)} = ${180 - x}^\\circ$.`,
            _v: { k: '6G3.sub', tot: 180, parts: [x] }
          });
        }
        if (sub === 'adj') {
          const a = this.randInt(15, 80), b = this.randInt(15, 85);
          const fig = this._6E_rays(O, [{ deg: 0, label: P }, { deg: a, label: Q }, { deg: a + b, label: R }], [{ from: 0, to: a, text: `${a}°` }, { from: a, to: a + b, text: `${b}°`, color: '#059669' }]);
          return this._6E_q(ch, t, {
            title: 'Angles adjacents',
            statement: `Les angles $${ang(P, O, Q)}$ et $${ang(Q, O, R)}$ sont adjacents, avec $${ang(P, O, Q)} = ${a}^\\circ$ et $${ang(Q, O, R)} = ${b}^\\circ$.\n${fig}\n**Calcule la mesure de l'angle $${ang(P, O, R)}$, en degrés.**`,
            type: 'exact', answer: A(a + b),
            hint1: `Repère le côté commun $[${O}${Q})$ : l'angle $${ang(P, O, R)}$ est composé des deux angles donnés.`,
            hint2: 'Deux angles adjacents ont le même sommet, un côté commun et sont de part et d’autre de ce côté ; la mesure de l’angle qu’ils forment ensemble est la somme de leurs mesures.',
            solution: `**Étape 1 :** $${ang(P, O, Q)}$ et $${ang(Q, O, R)}$ sont adjacents (côté commun $[${O}${Q})$).\n**Étape 2 :** $${ang(P, O, R)} = ${a}^\\circ + ${b}^\\circ = ${a + b}^\\circ$.\n**Conclusion :** $${ang(P, O, R)} = ${a + b}^\\circ$.`,
            _v: { k: '6G3.add', parts: [a, b] }
          });
        }
        const x = this.randInt(20, 160);
        const fig = this._6E_rays(O, [{ deg: 0, label: Q, noLine: true }, { deg: 180, label: P, noLine: true }, { deg: x, label: S, noLine: true }, { deg: 180 + x, label: R, noLine: true }], [{ from: 180, to: 180 + x, text: `${x}°` }], [0, x]);
        return this._6E_q(ch, t, {
          title: 'Angles opposés par le sommet',
          statement: `Les droites $(${P}${Q})$ et $(${R}${S})$ se coupent en $${O}$, et $${ang(P, O, R)} = ${x}^\\circ$.\n${fig}\n**Combien mesure l'angle $${ang(Q, O, S)}$, en degrés ?**`,
          type: 'exact', answer: A(x),
          hint1: `$${ang(P, O, R)}$ et $${ang(Q, O, S)}$ sont opposés par le sommet.`,
          hint2: 'Deux angles opposés par le sommet ont la même mesure.',
          solution: `**Étape 1 :** les angles $${ang(P, O, R)}$ et $${ang(Q, O, S)}$ ont le même sommet $${O}$ et leurs côtés sont dans le prolongement l'un de l'autre : ils sont opposés par le sommet.\n**Étape 2 :** deux angles opposés par le sommet ont la même mesure.\n**Conclusion :** $${ang(Q, O, S)} = ${x}^\\circ$.`,
          _v: { k: '6G3.same', x }
        });
      }
      if (t === 3) {
        const sub = this.randChoice(['biss', 'biss_inv', 'tour']);
        const [P, O, Q, M, R] = this._6E_pts(5);
        if (sub === 'biss') {
          const x = this.randInt(20, 170);
          return this._6E_q(ch, t, {
            title: 'Bissectrice d’un angle',
            statement: `La demi-droite $[${O}${M})$ est la bissectrice de l'angle $${ang(P, O, Q)}$, qui mesure $${x}^\\circ$. **Combien mesure l'angle $${ang(P, O, M)}$, en degrés ?**`,
            type: 'exact', answer: A(x / 2), placeholder: 'Ex : 35',
            hint1: `Fais un schéma à main levée : la bissectrice $[${O}${M})$ coupe l'angle $${ang(P, O, Q)}$ en deux morceaux. Que peux-tu dire de ces deux morceaux ?`,
            hint2: 'La bissectrice d’un angle partage cet angle en deux angles adjacents de même mesure.',
            solution: `**Étape 1 :** $[${O}${M})$ est la bissectrice de $${ang(P, O, Q)}$, donc $${ang(P, O, M)} = ${ang(M, O, Q)}$.\n**Étape 2 :** ces deux angles se partagent $${x}^\\circ$ : $${ang(P, O, M)} = ${x}^\\circ \\div 2 = ${W(x / 2)}^\\circ$.\n**Conclusion :** $${ang(P, O, M)} = ${W(x / 2)}^\\circ$.`,
            _v: { k: '6G3.half', x }
          });
        }
        if (sub === 'biss_inv') {
          const y = this.randInt(10, 89);
          return this._6E_q(ch, t, {
            title: 'Retrouver un angle à partir de sa bissectrice',
            statement: `La demi-droite $[${O}${M})$ est la bissectrice de l'angle $${ang(P, O, Q)}$ et $${ang(M, O, Q)} = ${y}^\\circ$. **Combien mesure l'angle $${ang(P, O, Q)}$, en degrés ?**`,
            type: 'exact', answer: A(2 * y),
            hint1: `L'angle $${ang(P, O, Q)}$ est formé de deux angles adjacents, $${ang(P, O, M)}$ et $${ang(M, O, Q)}$ : que sais-tu de leurs mesures ?`,
            hint2: 'La bissectrice d’un angle le partage en deux angles adjacents de même mesure : chacun vaut la moitié de l’angle.',
            solution: `**Étape 1 :** $[${O}${M})$ est la bissectrice, donc $${ang(P, O, M)} = ${ang(M, O, Q)} = ${y}^\\circ$.\n**Étape 2 :** $${ang(P, O, Q)} = ${y}^\\circ + ${y}^\\circ = 2 \\times ${y}^\\circ = ${2 * y}^\\circ$.\n**Conclusion :** $${ang(P, O, Q)} = ${2 * y}^\\circ$.`,
            _v: { k: '6G3.add', parts: [y, y] }
          });
        }
        let a, b;
        do { a = this.randInt(40, 170); b = this.randInt(40, 170); } while (360 - a - b < 30 || a + b <= 180);
        const fig = this._6E_rays(O, [{ deg: 0, label: P }, { deg: a, label: Q }, { deg: a + b, label: R }], [{ from: 0, to: a, text: `${a}°` }, { from: a, to: a + b, text: `${b}°`, color: '#059669' }, { from: a + b, to: 360, text: '?', color: '#dc2626' }]);
        return this._6E_q(ch, t, {
          title: 'Angles autour d’un point',
          statement: `Trois angles adjacents $${ang(P, O, Q)}$, $${ang(Q, O, R)}$ et $${ang(R, O, P)}$ font le tour complet du point $${O}$. On a $${ang(P, O, Q)} = ${a}^\\circ$ et $${ang(Q, O, R)} = ${b}^\\circ$.\n${fig}\n**Combien mesure l'angle $${ang(R, O, P)}$, en degrés ?**`,
          type: 'exact', answer: A(360 - a - b),
          hint1: `Les trois angles remplissent tout le tour du point $${O}$ : additionne les deux angles connus, puis cherche ce qui manque.`,
          hint2: 'Un tour complet autour d’un point (angle plein) mesure 360°.',
          solution: `**Étape 1 :** les trois angles font le tour complet du point $${O}$ : leur somme vaut $360^\\circ$.\n**Étape 2 :** $${a}^\\circ + ${b}^\\circ = ${a + b}^\\circ$.\n**Étape 3 :** $${ang(R, O, P)} = 360^\\circ - ${a + b}^\\circ = ${360 - a - b}^\\circ$.\n**Conclusion :** $${ang(R, O, P)} = ${360 - a - b}^\\circ$.`,
          _v: { k: '6G3.sub', tot: 360, parts: [a, b] }
        });
      }
      const sub = this.randChoice(['secantes', 'biss_plat', 'horloge']);
      const [P, O, Q, R, S, D] = this._6E_pts(6);
      if (sub === 'secantes') {
        const x = 2 * this.randInt(13, 77);
        const halfQ = (180 - x) / 2;
        return this._6E_q(ch, t, {
          title: 'Droites sécantes et bissectrice',
          statement: `Les droites $(${P}${Q})$ et $(${R}${S})$ se coupent en $${O}$ (les points $${P}$, $${O}$, $${Q}$ sont alignés, ainsi que $${R}$, $${O}$, $${S}$). On sait que $${ang(P, O, R)} = ${x}^\\circ$. La demi-droite $[${O}${D})$ partage l'angle $${ang(R, O, Q)}$ en deux angles de même mesure. **Combien mesure l'angle $${ang(D, O, S)}$, en degrés ?**`,
          type: 'exact', answer: A(x + halfQ),
          hint1: `Cherche d'abord $${ang(R, O, Q)}$, qui forme un angle plat avec $${ang(P, O, R)}$, puis $${ang(Q, O, S)}$, qui est opposé par le sommet à $${ang(P, O, R)}$.`,
          hint2: `$${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ$ ; prends-en la moitié pour obtenir $${ang(D, O, Q)}$, puis décompose $${ang(D, O, S)}$ en deux angles adjacents.`,
          solution: `**Étape 1 :** $${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$, car $${ang(P, O, R)}$ et $${ang(R, O, Q)}$ sont adjacents et forment un angle plat.\n**Étape 2 :** $[${O}${D})$ partage cet angle en deux angles égaux, donc $${ang(D, O, Q)} = ${180 - x}^\\circ \\div 2 = ${halfQ}^\\circ$.\n**Étape 3 :** $${ang(Q, O, S)}$ et $${ang(P, O, R)}$ sont opposés par le sommet : $${ang(Q, O, S)} = ${x}^\\circ$.\n**Étape 4 :** $${ang(D, O, S)} = ${ang(D, O, Q)} + ${ang(Q, O, S)} = ${halfQ}^\\circ + ${x}^\\circ = ${x + halfQ}^\\circ$.`,
          _v: { k: '6G3.bissplat', x }
        });
      }
      if (sub === 'biss_plat') {
        const x = 2 * this.randInt(10, 80);
        const half = (180 - x) / 2;
        return this._6E_q(ch, t, {
          title: 'Angle plat et bissectrice',
          statement: `Les points $${P}$, $${O}$ et $${Q}$ sont alignés dans cet ordre. Le point $${R}$ est tel que $${ang(P, O, R)} = ${x}^\\circ$, et $[${O}${D})$ est la bissectrice de l'angle $${ang(R, O, Q)}$. **Calcule la mesure de l'angle $${ang(P, O, D)}$, en degrés.**`,
          type: 'exact', answer: A(x + half),
          hint1: `Calcule d'abord $${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ$.`,
          hint2: `Puis $${ang(R, O, D)} = ${ang(R, O, Q)} \\div 2$, et $${ang(P, O, D)} = ${ang(P, O, R)} + ${ang(R, O, D)}$.`,
          solution: `$${ang(R, O, Q)} = 180^\\circ - ${x}^\\circ = ${180 - x}^\\circ$, donc $${ang(R, O, D)} = ${half}^\\circ$.\n$${ang(P, O, D)} = ${x}^\\circ + ${half}^\\circ = ${x + half}^\\circ$.`,
          _v: { k: '6G3.bissplat', x }
        });
      }
      const h = this.randInt(1, 11);
      const half = Math.random() < 0.4;
      const hourDeg = half ? 30 * h + 15 : 30 * h;
      const minDeg = half ? 180 : 0;
      let diff = Math.abs(hourDeg - minDeg);
      if (diff > 180) diff = 360 - diff;
      const hh = half ? `${h} h 30` : `${h} h`;
      return this._6E_q(ch, t, {
        title: 'Angle entre les aiguilles d’une horloge',
        statement: `Il est exactement ${hh}. **Quelle est la mesure, en degrés, du plus petit angle formé par les deux aiguilles de l'horloge ?**`,
        type: 'exact', answer: A(diff),
        hint1: 'Le cadran est partagé en 12 intervalles égaux : calcule l’angle d’un intervalle, puis repère la position de chaque aiguille à partir du 12.',
        hint2: half ? "Un tour complet mesure 360°. À la demie, la grande aiguille pointe sur le 6 et la petite aiguille est à mi-chemin entre deux nombres consécutifs." : "Un tour complet mesure 360°. À une heure « pile », la grande aiguille pointe sur le 12 et la petite exactement sur le nombre de l'heure.",
        solution: `La petite aiguille est à $${hourDeg}^\\circ$ du 12 et la grande à $${minDeg}^\\circ$. L'écart est de $${Math.abs(hourDeg - minDeg)}^\\circ$` + (Math.abs(hourDeg - minDeg) > 180 ? `, et le plus petit angle vaut $360^\\circ - ${Math.abs(hourDeg - minDeg)}^\\circ = ${diff}^\\circ$.` : `, soit $${diff}^\\circ$.`),
        skill: 'Modéliser',
        _v: { k: '6G3.horloge', h, half }
      });
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6G3'];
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
const INK = 'var(--text-main, #334155)';
const ang = (P, O, Q) => `\\widehat{${P}${O}${Q}}`;
const protractor = (rays, double, labels) => {
    const cx = 160, cy = 160, R = 130;
    const pt = (deg, r) => [Math.round((cx + r * Math.cos(deg * Math.PI / 180)) * 10) / 10, Math.round((cy - r * Math.sin(deg * Math.PI / 180)) * 10) / 10];
    let inner = `<path d="M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z" fill="#fef9c3" fill-opacity="0.55" stroke="#a16207" stroke-width="1.5"/>`;
    for (let d = 0; d <= 180; d += 5) {
      const big = d % 10 === 0;
      const [x1, y1] = pt(d, R), [x2, y2] = pt(d, R - (big ? 10 : 5));
      inner += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#a16207" stroke-width="${big ? 1.3 : 0.8}"/>`;
      if (d % 20 === 0) {
        const [tx, ty] = pt(d, R - 20);
        inner += G._6svgText(tx, ty + 4, String(d), { size: 9, fill: '#a16207', weight: '700' });
        if (double) {
          const [ux, uy] = pt(d, R - 36);
          inner += G._6svgText(ux, uy + 4, String(180 - d), { size: 8, fill: '#2563eb', weight: '600' });
        }
      }
    }
    rays.forEach((d, i) => {
      const [x, y] = pt(d, R + 22);
      inner += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#dc2626" stroke-width="2.4"/>`;
      const [lx, ly] = pt(d, R + 34);
      inner += G._6svgText(lx, ly + 4, labels[i + 1], { size: 13, weight: '800', fill: '#dc2626' });
    });
    inner += `<circle cx="${cx}" cy="${cy}" r="3" fill="${INK}"/>` + G._6svgText(cx, cy + 18, labels[0], { size: 13, weight: '800' });
    return G._6svg(320, 190, inner, 320);
  };
G._6X_origWeight('6G3', 1, 3);
G._6X_add('6G3', 1, function () {
    const x = 5 * this.randInt(2, 34);
    const [O, P, Q] = this._6E_pts(3);
    const fig = protractor([0, x], false, [O, P, Q]);
    return this._6E_q('6G3', 1, {
      title: 'Lire la mesure d’un angle au rapporteur',
      statement: `Le centre du rapporteur est placé sur le sommet $${O}$ et le côté $[${O}${P})$ passe par le $0$.\n${fig}\n**Quelle est la mesure de l'angle $${ang(P, O, Q)}$, en degrés ?**`,
      type: 'exact', answer: String(x), placeholder: 'Ex : 40',
      hint1: `Pars du $0$ situé sur le côté $[${O}${P})$ et suis la graduation jusqu'au côté $[${O}${Q})$ ; les petits traits valent $5^\\circ$.`,
      hint2: 'Pour mesurer un angle : centre du rapporteur sur le sommet, un côté sur le zéro, puis lecture sur la graduation qui part de ce zéro.',
      solution: `**Étape 1 :** le côté $[${O}${P})$ passe par la graduation $0$.\n**Étape 2 :** le côté $[${O}${Q})$ passe par la graduation $${x}$ (${x % 10 === 0 ? 'grand trait' : 'petit trait entre deux grands traits'}).\n**Conclusion :** $${ang(P, O, Q)} = ${x}^\\circ$ ; c'est un angle ${x < 90 ? 'aigu' : x === 90 ? 'droit' : 'obtus'}.`,
      skill: 'Représenter',
      _v: { k: '6G3.rapp', x, inner: false }
    });
  });
G._6X_add('6G3', 1, function () {
    const kind = this.randChoice(['aigus', 'obtus']);
    const n = 6;
    let list;
    do {
      list = [];
      for (let i = 0; i < n; i++) list.push(this.randChoice([this.randInt(5, 89), this.randInt(91, 179), 90, 180, this.randInt(80, 100)]));
    } while (new Set(list).size < 5 || !list.some(x => (kind === 'aigus' ? x < 90 : x > 90 && x < 180)));
    const cnt = list.filter(x => (kind === 'aigus' ? x < 90 : x > 90 && x < 180)).length;
    return this._6E_q('6G3', 1, {
      title: `Compter les angles ${kind}`,
      statement: `Voici les mesures de six angles :\n$$${list.map(x => `${x}^\\circ`).join(' \\; ; \\; ')}$$\n**Combien de ces angles sont ${kind} ?**`,
      type: 'exact', answer: String(cnt), placeholder: 'Ex : 2',
      hint1: 'Compare chaque mesure à $90^\\circ$ (et à $180^\\circ$), une par une, en cochant celles qui conviennent.',
      hint2: 'Angle aigu : mesure strictement comprise entre $0^\\circ$ et $90^\\circ$. Angle droit : $90^\\circ$. Angle obtus : mesure strictement comprise entre $90^\\circ$ et $180^\\circ$. Angle plat : $180^\\circ$.',
      solution: `On classe chaque angle :\n${list.map(x => `• $${x}^\\circ$ : ${x < 90 ? 'aigu' : x === 90 ? 'droit' : x < 180 ? 'obtus' : 'plat'}`).join('\n')}\n**Conclusion :** il y a **${cnt}** angle${cnt > 1 ? 's' : ''} ${kind}${kind === 'obtus' ? '' : ''}.`,
      skill: 'Chercher',
      _v: { k: '6G3.compte', list, kind }
    });
  });
G._6X_origWeight('6G3', 2, 4);
G._6X_add('6G3', 2, function () {
    const phi = 5 * this.randInt(2, 34);
    const [O, P, Q] = this._6E_pts(3);
    const fig = protractor([180, phi], true, [O, P, Q]);
    const x = 180 - phi;
    return this._6E_q('6G3', 2, {
      title: 'Lire un angle sur la double graduation',
      statement: `Le centre du rapporteur est sur le sommet $${O}$ ; le côté $[${O}${P})$ est à **gauche**, sur le zéro de la graduation intérieure (en bleu).\n${fig}\n**Quelle est la mesure de l'angle $${ang(P, O, Q)}$, en degrés ?**`,
      type: 'exact', answer: String(x), placeholder: 'Ex : 40',
      hint1: `Repère la graduation dont le $0$ est sur le côté $[${O}${P})$ : c'est celle qu'il faut lire, pas l'autre !`,
      hint2: 'Un rapporteur porte deux graduations en sens contraires ; on lit toujours celle qui part de $0$ sur le premier côté de l’angle. Vérifie ensuite : l’angle est-il aigu ou obtus ?',
      solution: `**Étape 1 :** le côté $[${O}${P})$ passe par le $0$ de la graduation intérieure.\n**Étape 2 :** sur cette graduation, le côté $[${O}${Q})$ indique $${x}$ (la graduation extérieure indique $${phi}$, c'est le piège).\n**Étape 3 (contrôle) :** l'angle est visiblement ${x < 90 ? 'aigu' : x === 90 ? 'droit' : 'obtus'}, ce qui est cohérent.\n**Conclusion :** $${ang(P, O, Q)} = ${x}^\\circ$.`,
      skill: 'Représenter',
      _v: { k: '6G3.rapp', x, inner: true }
    });
  });
G._6X_add('6G3', 2, function () {
    const x = this.randInt(12, 78);
    const [O, P, Q, R] = this._6E_pts(4);
    const fig = this._6E_rays(O, [{ deg: 0, label: P }, { deg: 90, label: Q }, { deg: x, label: R }], [{ from: 0, to: x, text: `${x}°` }, { from: x, to: 90, text: '?', color: '#dc2626' }]);
    return this._6E_q('6G3', 2, {
      title: 'Angle droit partagé en deux',
      statement: `L'angle $${ang(P, O, Q)}$ est droit et la demi-droite $[${O}${R})$ est à l'intérieur de cet angle, avec $${ang(P, O, R)} = ${x}^\\circ$.\n${fig}\n**Calcule la mesure de l'angle $${ang(R, O, Q)}$, en degrés.**`,
      type: 'exact', answer: String(90 - x), placeholder: 'Ex : 35',
      hint1: `Les angles $${ang(P, O, R)}$ et $${ang(R, O, Q)}$ sont adjacents : ensemble, ils forment l'angle $${ang(P, O, Q)}$.`,
      hint2: 'Un angle droit mesure $90^\\circ$ ; la mesure d’un angle formé de deux angles adjacents est la somme de leurs mesures.',
      solution: `**Étape 1 :** $${ang(P, O, R)} + ${ang(R, O, Q)} = ${ang(P, O, Q)} = 90^\\circ$ (angles adjacents).\n**Étape 2 :** $${ang(R, O, Q)} = 90^\\circ - ${x}^\\circ = ${90 - x}^\\circ$.\n**Conclusion :** $${ang(R, O, Q)} = ${90 - x}^\\circ$.`,
      skill: 'Calculer',
      _v: { k: '6G3.droit', x }
    });
  });
G._6X_origWeight('6G3', 3, 3);
G._6X_add('6G3', 3, function () {
    let a, b;
    do { a = this.randInt(20, 100); b = 2 * this.randInt(15, 60); } while (a + b > 170);
    const [O, P, Q, R, M] = this._6E_pts(5);
    const fig = this._6E_rays(O, [{ deg: 0, label: P }, { deg: a, label: Q }, { deg: a + b, label: R }, { deg: a + b / 2, label: M }], [{ from: 0, to: a, text: `${a}°` }, { from: a, to: a + b, text: `${b}°`, color: '#059669' }]);
    return this._6E_q('6G3', 3, {
      title: 'Bissectrice et angles adjacents',
      statement: `Les angles $${ang(P, O, Q)}$ et $${ang(Q, O, R)}$ sont adjacents, avec $${ang(P, O, Q)} = ${a}^\\circ$ et $${ang(Q, O, R)} = ${b}^\\circ$. La demi-droite $[${O}${M})$ est la bissectrice de l'angle $${ang(Q, O, R)}$.\n${fig}\n**Calcule la mesure de l'angle $${ang(P, O, M)}$, en degrés.**`,
      type: 'exact', answer: String(a + b / 2), placeholder: 'Ex : 75',
      hint1: `Décompose : $${ang(P, O, M)}$ est formé de $${ang(P, O, Q)}$ et de $${ang(Q, O, M)}$. Calcule d'abord $${ang(Q, O, M)}$.`,
      hint2: 'La bissectrice d’un angle le partage en deux angles adjacents de même mesure (chacun vaut la moitié de l’angle).',
      solution: `**Étape 1 :** $[${O}${M})$ est la bissectrice de $${ang(Q, O, R)}$, donc $${ang(Q, O, M)} = ${b}^\\circ \\div 2 = ${b / 2}^\\circ$.\n**Étape 2 :** $${ang(P, O, Q)}$ et $${ang(Q, O, M)}$ sont adjacents : $${ang(P, O, M)} = ${a}^\\circ + ${b / 2}^\\circ = ${a + b / 2}^\\circ$.\n**Conclusion :** $${ang(P, O, M)} = ${a + b / 2}^\\circ$.`,
      skill: 'Raisonner',
      _v: { k: '6G3.bissadj', a, b }
    });
  });
G._6X_add('6G3', 3, function () {
    let a, b;
    do { a = this.randInt(25, 100); b = this.randInt(20, 100); } while (a + b > 160);
    const [O, P, Q, R, S] = this._6E_pts(5);
    const fig = this._6E_rays(O, [{ deg: 0, label: Q }, { deg: 180, label: P }, { deg: 180 - a, label: R }, { deg: 180 - a - b, label: S }], [{ from: 180 - a, to: 180, text: `${a}°` }, { from: 180 - a - b, to: 180 - a, text: `${b}°`, color: '#059669' }, { from: 0, to: 180 - a - b, text: '?', color: '#dc2626' }]);
    return this._6E_q('6G3', 3, {
      title: 'Angle plat partagé en trois',
      statement: `Les points $${P}$, $${O}$ et $${Q}$ sont alignés. On a $${ang(P, O, R)} = ${a}^\\circ$ et $${ang(R, O, S)} = ${b}^\\circ$.\n${fig}\n**Calcule la mesure de l'angle $${ang(S, O, Q)}$, en degrés.**`,
      type: 'exact', answer: String(180 - a - b), placeholder: 'Ex : 50',
      hint1: `Les trois angles $${ang(P, O, R)}$, $${ang(R, O, S)}$ et $${ang(S, O, Q)}$ sont adjacents et remplissent l'angle $${ang(P, O, Q)}$.`,
      hint2: 'Trois points alignés forment un angle plat, qui mesure $180^\\circ$.',
      solution: `**Étape 1 :** $${P}$, $${O}$, $${Q}$ alignés, donc $${ang(P, O, Q)} = 180^\\circ$.\n**Étape 2 :** $${ang(P, O, R)} + ${ang(R, O, S)} = ${a}^\\circ + ${b}^\\circ = ${a + b}^\\circ$.\n**Étape 3 :** $${ang(S, O, Q)} = 180^\\circ - ${a + b}^\\circ = ${180 - a - b}^\\circ$.\n**Conclusion :** $${ang(S, O, Q)} = ${180 - a - b}^\\circ$.`,
      skill: 'Calculer',
      _v: { k: '6G3.plat3', a, b }
    });
  });
G._6X_add('6G3', 3, function () {
    const x = 2 * this.randInt(12, 85);
    const [O, P, Q, M] = this._6E_pts(4);
    const from = this.randInt(0, 1) === 0 ? P : Q;
    return this._6E_q('6G3', 3, {
      title: 'Construire une bissectrice au rapporteur',
      statement: `On veut construire au rapporteur la bissectrice $[${O}${M})$ de l'angle $${ang(P, O, Q)}$, qui mesure $${x}^\\circ$. On place le centre du rapporteur sur le sommet $${O}$ et le zéro d'une graduation sur le côté $[${O}${from})$.\n**Sur cette graduation, à quelle mesure, en degrés, faut-il marquer le point $${M}$ ?**`,
      type: 'exact', answer: String(x / 2), placeholder: 'Ex : 35',
      hint1: `La bissectrice partage l'angle en deux angles adjacents de même mesure. Fais un schéma à main levée.`,
      hint2: `Le zéro est sur le côté $[${O}${from})$ : la graduation à marquer est la mesure de l'angle entre ce côté et $[${O}${M})$, qui est la moitié de l'angle $${ang(P, O, Q)}$.`,
      solution: `**Étape 1 :** la bissectrice partage l'angle en deux angles adjacents de même mesure : chacun mesure $${x}^\\circ \\div 2 = ${x / 2}^\\circ$.\n**Étape 2 :** le zéro de la graduation étant sur $[${O}${from})$, on marque $${M}$ en face de la mesure $${x / 2}^\\circ$ de cette graduation, à l'intérieur de l'angle, puis on trace $[${O}${M})$.\n**Conclusion :** il faut marquer $${M}$ à $${x / 2}^\\circ$.`,
      skill: 'Représenter',
      _v: { k: '6G3.half', x }
    });
  });
G._6X_add('6G3', 3, function () {
    const [O, P, Q, M] = this._6E_pts(4);
    const kind = this.randInt(0, 1);
    if (kind === 0) {
      const correct = `en faisant passer le pli par $${O}$ et en superposant les côtés $[${O}${P})$ et $[${O}${Q})$`;
      return this._6E_mcq('6G3', 3, {
        title: 'Obtenir une bissectrice par pliage',
        statement: `L'angle $${ang(P, O, Q)}$ est tracé sur une feuille de papier.\n**Comment obtenir sa bissectrice par pliage ?**`,
        hint1: `La bissectrice part du sommet $${O}$ et partage l'angle en deux angles de même mesure.`,
        hint2: `Après le pliage, les deux moitiés de l'angle situées de part et d'autre du pli doivent coïncider exactement.`,
        solution: `La droite qui porte la bissectrice est l'axe de symétrie de l'angle : elle passe par le sommet $${O}$.\nEn pliant la feuille de façon que le pli passe par $${O}$ et que les côtés $[${O}${P})$ et $[${O}${Q})$ se superposent, les deux angles obtenus coïncident, donc ils ont la même mesure : le pli porte la bissectrice.`,
        skill: 'Représenter',
        _v: { k: '6G3.pliage', kind, O, P, Q }
      }, correct, [
        `en faisant passer le pli par les points $${P}$ et $${Q}$`,
        `en pliant le long du côté $[${O}${P})$`,
        `en faisant passer le pli par $${O}$, perpendiculairement au côté $[${O}${P})$`
      ]);
    }
    return this._6E_mcq('6G3', 3, {
      title: 'Bissectrice et axe de symétrie',
      statement: `La demi-droite $[${O}${M})$ est la bissectrice de l'angle $${ang(P, O, Q)}$.\n**Quel est le symétrique de la demi-droite $[${O}${P})$ par rapport à la droite $(${O}${M})$ ?**`,
      hint1: `La droite qui porte la bissectrice est l'axe de symétrie de l'angle.`,
      hint2: `Imagine que tu plies la feuille le long de la droite $(${O}${M})$ : sur quoi vient se poser le côté $[${O}${P})$ ?`,
      solution: `La droite $(${O}${M})$ porte la bissectrice de l'angle $${ang(P, O, Q)}$ : c'est l'axe de symétrie de cet angle.\nEn pliant la feuille le long de cette droite, le côté $[${O}${P})$ se superpose au côté $[${O}${Q})$. Le symétrique de $[${O}${P})$ est donc la demi-droite **$[${O}${Q})$**.`,
      skill: 'Raisonner',
      _v: { k: '6G3.pliage', kind, O, P, Q }
    }, `$[${O}${Q})$`, [`$[${O}${P})$`, `$[${O}${M})$`, `$[${Q}${O})$`]);
  });
G._6X_origWeight('6G3', 4, 3);
G._6X_add('6G3', 4, function () {
    let a, b;
    do { a = 2 * this.randInt(10, 60); b = 2 * this.randInt(10, 60); } while (a + b > 180 || a === b);
    const [O, P, Q, R, M, N] = this._6E_pts(6);
    return this._6E_q('6G3', 4, {
      title: 'Angle formé par deux bissectrices',
      statement: `Les angles $${ang(P, O, Q)} = ${a}^\\circ$ et $${ang(Q, O, R)} = ${b}^\\circ$ sont adjacents. On trace $[${O}${M})$, bissectrice de $${ang(P, O, Q)}$, et $[${O}${N})$, bissectrice de $${ang(Q, O, R)}$. **Calcule la mesure de l'angle $${ang(M, O, N)}$, en degrés.**`,
      type: 'exact', answer: String((a + b) / 2), placeholder: 'Ex : 65',
      hint1: `Fais une figure à main levée. L'angle $${ang(M, O, N)}$ est formé de deux morceaux de part et d'autre de $[${O}${Q})$.`,
      hint2: 'La bissectrice d’un angle le partage en deux angles adjacents de même mesure.',
      solution: `**Étape 1 :** $${ang(M, O, Q)} = ${a}^\\circ \\div 2 = ${a / 2}^\\circ$ (bissectrice de $${ang(P, O, Q)}$).\n**Étape 2 :** $${ang(Q, O, N)} = ${b}^\\circ \\div 2 = ${b / 2}^\\circ$ (bissectrice de $${ang(Q, O, R)}$).\n**Étape 3 :** ces deux angles sont adjacents : $${ang(M, O, N)} = ${a / 2}^\\circ + ${b / 2}^\\circ = ${(a + b) / 2}^\\circ$.\n**Conclusion :** $${ang(M, O, N)} = ${(a + b) / 2}^\\circ$, la moitié de $${ang(P, O, R)} = ${a + b}^\\circ$.`,
      skill: 'Raisonner',
      _v: { k: '6G3.deuxbiss', a, b }
    });
  });
G._6X_add('6G3', 4, function () {
    const n = this.randChoice([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 36]);
    const k = this.randInt(2, Math.floor(n / 2));
    const ctx = this.randChoice(['Une roue de vélo possède', 'Un parapluie ouvert possède', 'Une grande roue de fête foraine possède']);
    return this._6E_q('6G3', 4, {
      title: 'Partager un tour en angles égaux',
      statement: `${ctx} $${n}$ rayons régulièrement espacés autour du centre $O$ (deux rayons voisins forment toujours le même angle). **Quelle est la mesure, en degrés, de l'angle formé par deux rayons séparés par $${k}$ intervalles ?**`,
      type: 'exact', answer: this._6ans(360 * k / n), placeholder: 'Ex : 72',
      hint1: 'Calcule d’abord l’angle entre deux rayons voisins, puis multiplie par le nombre d’intervalles.',
      hint2: 'Un tour complet autour d’un point mesure $360^\\circ$.',
      solution: `**Étape 1 :** les $${n}$ rayons partagent le tour complet en $${n}$ angles égaux : $360^\\circ \\div ${n} = ${this._6tex(360 / n)}^\\circ$.\n**Étape 2 :** pour $${k}$ intervalles : $${k} \\times ${this._6tex(360 / n)}^\\circ = ${this._6tex(360 * k / n)}^\\circ$.\n**Conclusion :** l'angle mesure $${this._6tex(360 * k / n)}^\\circ$.`,
      skill: 'Modéliser',
      _v: { k: '6G3.tour', n, m: k }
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
erreur_6G3() {
      const a = rnd(4, 8) * 5, b = rnd(3, 7) * 5, x = 180 - a - b;
      return {
        type: 'relations', sujet: 'angle plat', intro: `Trois angles de même sommet, posés côte à côte, forment un angle plat. Deux d'entre eux mesurent $${a}^\\circ$ et $${b}^\\circ$. ${nom()} cherche le troisième.`, fausse: 2,
        lignes: [`$${a} + ${b} = ${a + b}$`, { t: 'Un angle plat mesure $90^\\circ$.', c: '90 = 180' }, { t: `Le troisième angle mesure $90 - ${a + b} = ${90 - a - b}^\\circ$.`, c: `${90 - a - b} = ${x}` }],
        pourquoi: 'Un angle de $90^\\circ$ est un angle **droit**. Un angle plat mesure $180^\\circ$.',
        correction: `$180 - ${a + b} = ${x}$ : le troisième angle mesure $${x}^\\circ$.`,
        demande: 'Combien mesure le troisième angle, en degrés ?', reponse: x, cible: String(x),
        indice: 'Dessine un angle plat, puis un angle droit.', indice2: 'Un angle plat contient deux angles droits.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6G3"] = "e3afbc";
