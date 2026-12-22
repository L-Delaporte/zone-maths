// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6E_grid({ vertical, axis, px, py, label }) {
      const c = 22, nx = 10, ny = 7, ox = 12, oy = 12;
      let inner = '';
      for (let i = 0; i <= nx; i++) inner += `<line x1="${ox + i * c}" y1="${oy}" x2="${ox + i * c}" y2="${oy + ny * c}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
      for (let j = 0; j <= ny; j++) inner += `<line x1="${ox}" y1="${oy + j * c}" x2="${ox + nx * c}" y2="${oy + j * c}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
      if (vertical) {
        inner += `<line x1="${ox + axis * c}" y1="${oy - 6}" x2="${ox + axis * c}" y2="${oy + ny * c + 6}" stroke="#2563eb" stroke-width="3"/>`;
        inner += this._6svgText(ox + axis * c + 14, oy + ny * c + 2, '(d)', { size: 12, fill: '#2563eb', weight: '800' });
      } else {
        inner += `<line x1="${ox - 6}" y1="${oy + axis * c}" x2="${ox + nx * c + 6}" y2="${oy + axis * c}" stroke="#2563eb" stroke-width="3"/>`;
        inner += this._6svgText(ox + nx * c - 10, oy + axis * c - 6, '(d)', { size: 12, fill: '#2563eb', weight: '800' });
      }
      inner += `<circle cx="${ox + px * c}" cy="${oy + py * c}" r="4" fill="#dc2626"/>`;
      inner += this._6svgText(ox + px * c + 9, oy + py * c - 7, label, { size: 13, fill: '#dc2626', weight: '800' });
      return this._6svg(nx * c + 2 * ox, ny * c + 2 * oy, inner, 260);
    },
generate6G2(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const ch = '6G2';
      const W = x => this._6tex(x), A = x => this._6ans(x);
      const len = (lo, hi) => (Math.random() < 0.6 ? this.randInt(lo, hi) : this.randInt(lo * 10, hi * 10) / 10);
      if (t === 1) {
        const sub = this.randChoice(['def', 'dist', 'conserv', 'axes']);
        if (sub === 'def') {
          const form = this.randChoice(['def', 'nom', 'contre', 'equi', 'figure']);
          if (form === 'figure') {
            const [P, Q, I] = this._6E_pts(3);
            const th = this.randChoice([-25, -15, -8, 0, 8, 15, 25]) * Math.PI / 180;
            const sg = this.randChoice([-1, 1]);
            const phi = this.randInt(115, 125);
            const cx = 170, cy = 128;
            const u = [Math.cos(th), -Math.sin(th)], n = [-Math.sin(th), -Math.cos(th)];
            const at = (a, b) => [Math.round((cx + a * u[0] + b * n[0]) * 10) / 10, Math.round((cy + a * u[1] + b * n[1]) * 10) / 10];
            const noms = this.shuffle(['1', '2', '3', '4']);
            const lignes = [
              { nom: noms[0], off: 0, ang: 90, role: 'med' },
              { nom: noms[1], off: 50 * sg, ang: 90, role: 'perp' },
              { nom: noms[2], off: -80 * sg, ang: 90, role: 'bout' },
              { nom: noms[3], off: 0, ang: sg > 0 ? phi : 180 - phi, role: 'obli' }
            ];
            const trait = 'stroke="var(--text-main, #334155)" stroke-width="1.6"';
            let s = '';
            for (const l of lignes) {
              const a = l.ang * Math.PI / 180, va = Math.cos(a), vb = Math.sin(a);
              const [x1, y1] = at(l.off - 85 * va, -85 * vb), [x2, y2] = at(l.off + 85 * va, 85 * vb);
              s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2563eb" stroke-width="1.8"/>`;
              const [tx, ty] = at(l.off + 99 * va, 99 * vb);
              s += this._6svgText(tx, ty + 4, `(d${'₀₁₂₃₄'[+l.nom]})`, { size: 13, fill: '#2563eb', weight: '700' });
              if (l.ang === 90) {
                const d = l.off > 0 ? -9 : 9;
                const [ax, ay] = at(l.off + d, 0), [bx, by] = at(l.off + d, 9), [ex, ey] = at(l.off, 9);
                s += `<polyline points="${ax},${ay} ${bx},${by} ${ex},${ey}" fill="none" ${trait}/>`;
              }
            }
            const [px, py] = at(-80, 0), [qx, qy] = at(80, 0);
            s += `<line x1="${px}" y1="${py}" x2="${qx}" y2="${qy}" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/>`;
            for (const e of [-80, 80]) {
              const [a1, b1] = at(e, -5), [a2, b2] = at(e, 5);
              s += `<line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}" stroke="var(--text-main, #0f172a)" stroke-width="2"/>`;
            }
            for (const e of [-30, 30]) {
              const [a1, b1] = at(e - 2, -6), [a2, b2] = at(e + 2, 6);
              s += `<line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}" stroke="#dc2626" stroke-width="2"/>`;
            }
            const [ix, iy] = at(0, 0);
            s += `<circle cx="${ix}" cy="${iy}" r="2.6" fill="var(--text-main, #0f172a)"/>`;
            const [lpx, lpy] = at(-95, -14), [lqx, lqy] = at(95, -14), [lix, liy] = at(-14 * sg, -17);
            s += this._6svgText(lpx, lpy + 4, P, { size: 14, weight: '700' }) + this._6svgText(lqx, lqy + 4, Q, { size: 14, weight: '700' }) + this._6svgText(lix, liy + 4, I, { size: 13, weight: '700' });
            const fig = this._6svg(340, 256, s, 340);
            const dn = role => `$(d_${lignes.find(l => l.role === role).nom})$`;
            const correct = `la droite ${dn('med')}`;
            return this._6E_mcq(ch, t, {
              title: 'Reconnaître la médiatrice sur une figure',
              statement: `Sur la figure codée ci-dessous, le point $${I}$ est le milieu du segment $[${P}${Q}]$.\n${fig}\n**Laquelle de ces droites est la médiatrice du segment $[${P}${Q}]$ ?**`,
              hint1: 'La médiatrice d\'un segment doit remplir deux conditions à la fois : être perpendiculaire au segment (codage de l\'angle droit) et passer par son milieu (codage des longueurs égales).',
              hint2: `Ici, la droite ${dn('obli')} passe bien par $${I}$, mais elle n'est pas perpendiculaire à $[${P}${Q}]$ : ce n'est pas elle. Regarde maintenant les droites qui portent un angle droit.`,
              solution: `**Étape 1 :** les droites ${dn('med')}, ${dn('perp')} et ${dn('bout')} sont perpendiculaires à $[${P}${Q}]$ (angle droit codé) ; ${dn('obli')} ne l'est pas.\n**Étape 2 :** parmi ces trois droites, seule ${dn('med')} passe par le milieu $${I}$ de $[${P}${Q}]$ : ${dn('perp')} coupe le segment ailleurs et ${dn('bout')} passe par une extrémité.\n**Conclusion :** la médiatrice de $[${P}${Q}]$ est ${correct}.`,
              skill: 'Chercher',
              _v: { k: '6G2.fig', lignes: lignes.map(l => ({ nom: l.nom, off: l.off, ang: l.ang })) }
            }, correct, lignes.filter(l => l.role !== 'med').map(l => `la droite $(d_${l.nom})$`));
          }
          if (form === 'nom') {
            const [P, Q] = this._6E_pts(2);
            const correct = `la médiatrice du segment $[${P}${Q}]$`;
            return this._6E_mcq(ch, t, {
              title: 'Nommer la médiatrice',
              statement: `La droite $(d)$ est perpendiculaire au segment $[${P}${Q}]$ et passe par son milieu. **Comment appelle-t-on la droite $(d)$ ?**`,
              hint1: 'Relis la définition des droites particulières liées à un segment : laquelle est caractérisée par un angle droit et par le milieu ?',
              hint2: `Le milieu de $[${P}${Q}]$ est un point, pas une droite ; et $(d)$ coupe $(${P}${Q})$ en formant un angle droit.`,
              solution: `Une droite perpendiculaire à un segment en son milieu est, par définition, la **médiatrice** de ce segment.\n**Conclusion :** $(d)$ est ${correct}.`,
              skill: 'Communiquer',
              _v: { k: '6G2.nom', P, Q }
            }, correct, [
              `le milieu du segment $[${P}${Q}]$`,
              `une parallèle à la droite $(${P}${Q})$`,
              `la droite $(${P}${Q})$`
            ]);
          }
          if (form === 'contre') {
            const [P, Q, I] = this._6E_pts(3);
            const manque = this.randChoice(['perp', 'milieu']);
            let donnees, _v;
            if (manque === 'perp') {
              const a = this.randChoice([this.randInt(30, 80), this.randInt(100, 150)]);
              donnees = `La droite $(d)$ coupe le segment $[${P}${Q}]$ en son milieu $${I}$, et l'un des angles formés par $(d)$ et $[${P}${Q}]$ mesure $${a}^\\circ$.`;
              _v = { k: '6G2.contre', manque, a, P, Q };
            } else {
              const u = this.randInt(2, 9), v = u + this.randChoice([1, 2, 3, 4, 5]);
              const [x, y] = this.randInt(0, 1) ? [u, v] : [v, u];
              donnees = `La droite $(d)$ est perpendiculaire au segment $[${P}${Q}]$ et le coupe au point $${I}$, avec $${P}${I} = ${x}$ cm et $${I}${Q} = ${y}$ cm.`;
              _v = { k: '6G2.contre', manque, x, y, P, Q };
            }
            const correct = manque === 'perp'
              ? `Non, car $(d)$ n'est pas perpendiculaire à $[${P}${Q}]$.`
              : `Non, car $(d)$ ne passe pas par le milieu de $[${P}${Q}]$.`;
            return this._6E_mcq(ch, t, {
              title: 'Reconnaître une médiatrice',
              statement: `${donnees}\n**La droite $(d)$ est-elle la médiatrice du segment $[${P}${Q}]$ ?**`,
              hint1: 'La médiatrice doit remplir deux conditions à la fois : être perpendiculaire au segment et passer par son milieu. Vérifie-les une par une.',
              hint2: manque === 'perp'
                ? `$(d)$ passe bien par le milieu de $[${P}${Q}]$. Regarde maintenant l'angle qu'elle forme avec le segment.`
                : `$(d)$ est bien perpendiculaire à $[${P}${Q}]$. Regarde maintenant si $${I}$ est le milieu du segment.`,
              solution: manque === 'perp'
                ? `**Étape 1 :** $(d)$ passe par le milieu $${I}$ de $[${P}${Q}]$ : cette condition est remplie.\n**Étape 2 :** un angle de $${_v.a}^\\circ$ n'est pas un angle droit : $(d)$ n'est pas perpendiculaire à $[${P}${Q}]$.\n**Conclusion :** ${correct}`
                : `**Étape 1 :** $(d)$ est perpendiculaire à $[${P}${Q}]$ : cette condition est remplie.\n**Étape 2 :** $${P}${I} = ${_v.x}$ cm et $${I}${Q} = ${_v.y}$ cm ne sont pas égales : $${I}$ n'est pas le milieu de $[${P}${Q}]$.\n**Conclusion :** ${correct}`,
              skill: 'Raisonner',
              _v
            }, correct, [
              `Oui, car $(d)$ coupe le segment $[${P}${Q}]$.`,
              manque === 'perp' ? `Oui, car $(d)$ passe par le milieu de $[${P}${Q}]$.` : `Oui, car $(d)$ est perpendiculaire à $[${P}${Q}]$.`,
              manque === 'perp' ? `Non, car $(d)$ ne passe pas par le milieu de $[${P}${Q}]$.` : `Non, car $(d)$ n'est pas perpendiculaire à $[${P}${Q}]$.`
            ]);
          }
          if (form === 'equi') {
            const [P, Q, M] = this._6E_pts(3);
            const x = this.randInt(3, 12), pq = this.randInt(2, 2 * x - 1);
            const correct = `$${M}$ appartient à la médiatrice du segment $[${P}${Q}]$.`;
            return this._6E_mcq(ch, t, {
              title: 'Point à égale distance de deux points',
              statement: `On a $${P}${Q} = ${pq}$ cm. Le point $${M}$ vérifie $${M}${P} = ${x}$ cm et $${M}${Q} = ${x}$ cm. **Que peut-on affirmer ?**`,
              hint1: `Compare les distances $${M}${P}$ et $${M}${Q}$, puis rappelle-toi la propriété caractéristique de la médiatrice.`,
              hint2: `$${M}$ est à la même distance de $${P}$ et de $${Q}$. Pour le milieu, compare $${M}${P} + ${M}${Q}$ avec $${P}${Q}$.`,
              solution: `**Étape 1 :** $${M}${P} = ${M}${Q} = ${x}$ cm : $${M}$ est équidistant de $${P}$ et de $${Q}$.\n**Étape 2 :** tout point équidistant des extrémités d'un segment appartient à sa médiatrice.\n**Étape 3 :** $${M}$ n'est pas le milieu de $[${P}${Q}]$ : sinon on aurait $${M}${P} + ${M}${Q} = ${P}${Q}$, or $${x} + ${x} = ${2 * x}$ et $${P}${Q} = ${pq}$.\n**Conclusion :** ${correct}`,
              skill: 'Raisonner',
              _v: { k: '6G2.equi', x, pq, P, Q, M }
            }, correct, [
              `$${M}$ est le milieu du segment $[${P}${Q}]$.`,
              `$${M}$ appartient à la droite $(${P}${Q})$.`,
              `$${M}$ appartient à la perpendiculaire à $(${P}${Q})$ passant par $${P}$.`
            ]);
          }
          const [P, Q] = this._6E_pts(2);
          const correct = `la droite perpendiculaire à $[${P}${Q}]$ en son milieu`;
          return this._6E_mcq(ch, t, {
            title: 'Définition de la médiatrice',
            statement: `**Qu'est-ce que la médiatrice du segment $[${P}${Q}]$ ?**`,
            hint1: 'La médiatrice est une droite liée à deux conditions : un angle droit et un point particulier du segment.',
            hint2: 'Elle coupe le segment en son milieu.',
            solution: `La médiatrice de $[${P}${Q}]$ est ${correct}.`,
            skill: 'Communiquer',
            _v: { k: '6G2.def', P, Q }
          }, correct, [
            `la droite perpendiculaire à $[${P}${Q}]$ passant par $${P}$`,
            `la droite parallèle à $[${P}${Q}]$ passant par son milieu`,
            `la droite $(${P}${Q})$`
          ]);
        }
        if (sub === 'dist') {
          const [P, Q, M] = this._6E_pts(3);
          const x = len(2, 15);
          return this._6E_q(ch, t, {
            title: 'Propriété de la médiatrice',
            statement: `Le point $${M}$ appartient à la médiatrice du segment $[${P}${Q}]$ et $${M}${P} = ${W(x)}$ cm. **Quelle est la longueur $${M}${Q}$, en cm ?**`,
            type: 'exact', answer: A(x),
            hint1: `Repère sur quelle droite se trouve le point $${M}$ et ce que cela impose à ses distances aux points $${P}$ et $${Q}$.`,
            hint2: 'Propriété : tout point de la médiatrice d’un segment est équidistant (à la même distance) des deux extrémités de ce segment.',
            solution: `**Étape 1 :** $${M}$ appartient à la médiatrice du segment $[${P}${Q}]$.\n**Étape 2 :** or tout point de la médiatrice d'un segment est équidistant de ses extrémités, donc $${M}${Q} = ${M}${P}$.\n**Conclusion :** $${M}${Q} = ${W(x)}$ cm.`,
            _v: { k: '6G2.same', x }
          });
        }
        if (sub === 'conserv') {
          const [P, Q, R] = this._6E_pts(3);
          const kind = this.randInt(0, 2);
          const x = kind === 1 ? this.randInt(15, 165) : len(2, 30);
          const txt = [
            { s: `le segment $[${P}${Q}]$ mesure $${W(x)}$ cm. **Combien mesure son symétrique $[${P}'${Q}']$, en cm ?**`, w: 'Les longueurs' },
            { s: `l'angle $\\widehat{${P}${Q}${R}}$ mesure $${x}^\\circ$. **Combien mesure son symétrique $\\widehat{${P}'${Q}'${R}'}$, en degrés ?**`, w: 'Les angles' },
            { s: `la figure $\\mathcal{F}$ a une aire de $${W(x)}$ cm². **Quelle est l'aire de sa symétrique $\\mathcal{F}'$, en cm² ?**`, w: 'Les aires' }
          ][kind];
          return this._6E_q(ch, t, {
            title: 'La symétrie axiale conserve les mesures',
            statement: `Par une symétrie axiale d'axe $(d)$, ${txt.s}`,
            type: 'exact', answer: A(x),
            hint1: 'Imagine le pliage le long de l’axe : la figure et son symétrique se superposent-ils exactement ?',
            hint2: 'Propriété : la symétrie axiale conserve les longueurs, les mesures d’angles et les aires.',
            solution: `**Étape 1 :** la figure et sa symétrique se superposent par pliage le long de $(d)$.\n**Étape 2 :** ${txt.w.toLowerCase()} sont donc ${kind === 1 ? 'conservés' : 'conservées'} par la symétrie axiale.\n**Conclusion :** la mesure cherchée est $${W(x)}$ ${kind === 1 ? 'degrés' : kind === 0 ? 'cm' : 'cm²'}.`,
            _v: { k: '6G2.same', x }
          });
        }
        const figs = [
          ['un carré', '4'], ['un rectangle qui n’est pas un carré', '2'], ['un losange qui n’est pas un carré', '2'],
          ['un triangle équilatéral', '3'], ['un triangle isocèle qui n’est pas équilatéral', '1'], ['un cercle', 'une infinité'],
          ['un segment', '2'], ['un parallélogramme quelconque', 'aucun'], ['un hexagone régulier', '6'], ['un triangle quelconque', 'aucun']
        ];
        const idx = this.randInt(0, figs.length - 1);
        const correct = figs[idx][1];
        const typical = { 0: ['2', '8'], 1: ['4', 'aucun'], 2: ['4', 'aucun'], 3: ['1', '6'], 4: ['3', 'aucun'], 5: ['2', '4'], 6: ['1', 'une infinité'], 7: ['2', '4'], 8: ['3', '12'], 9: ['1', '3'] }[idx];
        const pool = typical.concat(this.shuffle(['aucun', '1', '2', '3', '4', '6', 'une infinité'])).filter(o => o !== correct);
        const pts = this._6E_pts(6);
        const nm = {
          0: `le carré $${pts.slice(0, 4).join('')}$`, 1: `le rectangle $${pts.slice(0, 4).join('')}$ (qui n’est pas un carré)`,
          2: `le losange $${pts.slice(0, 4).join('')}$ (qui n’est pas un carré)`, 3: `le triangle équilatéral $${pts.slice(0, 3).join('')}$`,
          4: `le triangle $${pts.slice(0, 3).join('')}$, isocèle en $${pts[0]}$ mais pas équilatéral`, 5: `un cercle de centre $${pts[0]}$`,
          6: `le segment $[${pts[0]}${pts[1]}]$`, 7: `le parallélogramme $${pts.slice(0, 4).join('')}$ (ni rectangle, ni losange)`,
          8: `l’hexagone régulier $${pts.join('')}$`, 9: `le triangle $${pts.slice(0, 3).join('')}$, dont les trois côtés ont des longueurs différentes`
        }[idx];
        const stmt = this.randChoice([
          `**Combien d'axes de symétrie possède ${figs[idx][0]} ?**`,
          `On considère ${nm}. **Combien possède-t-il d'axes de symétrie ?**`,
          `${this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam'])} a tracé ${nm} sur une feuille de papier calque. **Selon combien de droites différentes peut-on plier la figure pour que les deux parties se superposent exactement ?**`,
          `**Combien de droites sont des axes de symétrie ${nm.startsWith("le ") ? "du " + nm.slice(3) : nm.startsWith("un ") ? "d’" + nm : "de " + nm} ?**`
        ]);
        return this._6E_mcq(ch, t, {
          title: 'Axes de symétrie des figures usuelles',
          statement: stmt,
          hint1: 'Dessine la figure à main levée et cherche toutes les droites de pliage possibles, sans en oublier ni en compter deux fois.',
          hint2: 'Un axe de symétrie est une droite de pliage pour laquelle les deux parties se superposent exactement. Pour un polygone, on teste les diagonales et les médiatrices des côtés ; pour un cercle, les droites passant par son centre.',
          solution: `On cherche les droites de pliage qui superposent exactement les deux moitiés de la figure.\n**Conclusion :** ${figs[idx][0]} possède **${correct === 'aucun' ? 'aucun axe' : correct === 'une infinité' ? "une infinité d'axes" : correct === '1' ? 'un seul axe' : correct + ' axes'}** de symétrie${correct === 'une infinité' ? ' (toutes les droites passant par son centre)' : ''}.`,
          skill: 'Chercher',
          _v: { k: '6G2.axes', idx }
        }, correct, this.shuffle(pool));
      }
      if (t === 2) {
        const sub = this.randChoice(['grid', 'prop', 'perim']);
        if (sub === 'grid') {
          const vertical = Math.random() < 0.5;
          const [L] = this._6E_pts(1);
          let axis, px, py, n;
          if (vertical) {
            axis = this.randInt(3, 7); n = this.randInt(1, Math.min(axis, 10 - axis));
            px = axis + this.randChoice([-1, 1]) * n; py = this.randInt(1, 6);
            if (px < 0 || px > 10) px = axis + n;
          } else {
            axis = this.randInt(2, 5); n = this.randInt(1, Math.min(axis, 7 - axis));
            py = axis + this.randChoice([-1, 1]) * n; px = this.randInt(1, 9);
          }
          const fig = this._6E_grid({ vertical, axis, px, py, label: L });
          return this._6E_q(ch, t, {
            title: 'Symétrique d’un point sur quadrillage',
            statement: `Sur ce quadrillage, on construit le point $${L}'$, symétrique du point $${L}$ par rapport à la droite $(d)$.\n${fig}\n**Combien de carreaux sépare-t-il $${L}$ de $${L}'$ ?**`,
            type: 'exact', answer: A(2 * n),
            hint1: `Compte le nombre de carreaux entre $${L}$ et l'axe $(d)$, perpendiculairement à l'axe.`,
            hint2: `$${L}'$ est de l'autre côté de $(d)$, à la même distance : l'axe est la médiatrice de $[${L}${L}']$.`,
            solution: `$${L}$ est à $${n}$ carreau${n > 1 ? 'x' : ''} de $(d)$, donc $${L}'$ aussi, de l'autre côté. Ils sont séparés de $2 \\times ${n} = ${2 * n}$ carreaux.`,
            skill: 'Représenter',
            _v: { k: '6G2.grid', vertical, axis, px, py }
          });
        }
        if (sub === 'prop') {
          const [P, Q, M] = this._6E_pts(3);
          const x = this.randInt(3, 12);
          const y = this.randInt(2, 2 * x - 1);
          const correct = `Il appartient à la médiatrice de $[${P}${Q}]$.`;
          return this._6E_mcq(ch, t, {
            title: 'Point équidistant de deux points',
            statement: `On sait que $${P}${Q} = ${y}$ cm et que $${M}${P} = ${M}${Q} = ${x}$ cm. **Que peut-on affirmer sur le point $${M}$ ?**`,
            hint1: `Le point $${M}$ est à la même distance de $${P}$ et de $${Q}$.`,
            hint2: 'Propriété caractéristique : les points équidistants des extrémités d’un segment sont sur sa médiatrice.',
            solution: `$${M}${P} = ${M}${Q}$ : $${M}$ est équidistant de $${P}$ et $${Q}$, donc il appartient à la médiatrice de $[${P}${Q}]$. (Ce n'est pas le milieu, car $${x} \\neq ${W(y / 2)}$.)`,
            _v: { k: '6G2.prop', P, Q }
          }, correct, [`Il est le milieu de $[${P}${Q}]$.`, `Il appartient à la droite $(${P}${Q})$.`, `Il est sur le cercle de centre $${P}$ passant par $${Q}$.`]);
        }
        const [P, Q, R] = this._6E_pts(3);
        let a, b, c;
        do { a = len(2, 12); b = len(2, 12); c = len(2, 12); } while (!(a < b + c && b < a + c && c < a + b));
        return this._6E_q(ch, t, {
          title: 'Périmètre du symétrique d’un triangle',
          statement: `Le triangle $${P}${Q}${R}$ a pour côtés $${P}${Q} = ${W(a)}$ cm, $${Q}${R} = ${W(b)}$ cm et $${P}${R} = ${W(c)}$ cm. On construit son symétrique $${P}'${Q}'${R}'$ par rapport à une droite $(d)$. **Quel est le périmètre du triangle $${P}'${Q}'${R}'$, en cm ?**`,
          type: 'exact', answer: A(a + b + c),
          hint1: 'La symétrie axiale conserve les longueurs.',
          hint2: 'Le symétrique a donc le même périmètre que le triangle de départ.',
          solution: `Les longueurs sont conservées : périmètre $= ${W(a)} + ${W(b)} + ${W(c)} = ${W(this._6r(a + b + c))}$ cm.`,
          _v: { k: '6G2.sum', list: [a, b, c] }
        });
      }
      if (t === 3) {
        const sub = this.randChoice(['triangle', 'rect', 'axe']);
        if (sub === 'triangle') {
          const [P, Q, M] = this._6E_pts(3);
          const x = len(3, 12);
          const y = this.randInt(2, Math.max(2, Math.floor(2 * x) - 1));
          return this._6E_q(ch, t, {
            title: 'Médiatrice et périmètre',
            statement: `Le point $${M}$ est sur la médiatrice de $[${P}${Q}]$, avec $${M}${P} = ${W(x)}$ cm et $${P}${Q} = ${y}$ cm. **Calcule le périmètre du triangle $${M}${P}${Q}$, en cm.**`,
            type: 'exact', answer: A(2 * x + y),
            hint1: `$${M}$ est sur la médiatrice de $[${P}${Q}]$ : $${M}${Q} = ${M}${P}$.`,
            hint2: `Périmètre $= ${M}${P} + ${M}${Q} + ${P}${Q}$.`,
            solution: `$${M}${Q} = ${M}${P} = ${W(x)}$ cm.\nPérimètre $= ${W(x)} + ${W(x)} + ${y} = ${W(this._6r(2 * x + y))}$ cm.`,
            _v: { k: '6G2.sum', list: [x, x, y] }
          });
        }
        if (sub === 'rect') {
          const L = this.randInt(3, 15), l = this.randInt(2, L);
          const ask = this.randInt(0, 1);
          return this._6E_q(ch, t, {
            title: 'Symétrique d’un rectangle',
            statement: `Un rectangle de longueur $${L}$ cm et de largeur $${l}$ cm a pour symétrique, par rapport à une droite $(d)$, le rectangle $\\mathcal{R}'$. **Quel est ${ask === 0 ? "l'aire de $\\mathcal{R}'$, en cm²" : "le périmètre de $\\mathcal{R}'$, en cm"} ?**`,
            type: 'exact', answer: A(ask === 0 ? L * l : 2 * (L + l)),
            hint1: 'La symétrie axiale conserve les longueurs et les aires.',
            hint2: ask === 0 ? `Aire d'un rectangle : $L \\times \\ell$.` : `Périmètre d'un rectangle : $2 \\times (L + \\ell)$.`,
            solution: ask === 0 ? `Même aire que le rectangle de départ : $${L} \\times ${l} = ${L * l}$ cm².` : `Même périmètre que le rectangle de départ : $2 \\times (${L} + ${l}) = ${2 * (L + l)}$ cm.`,
            _v: { k: '6G2.rect', L, l, ask }
          });
        }
        const [P, U, V] = this._6E_pts(3);
        const kind = this.randInt(0, 1);
        const ax = this.randChoice(['(d)', '(\\Delta)', `(${U}${V})`]);
        const axTxt = `la droite $${ax}$`;
        if (kind === 0) {
          const correct = `le point $${P}$ lui-même`;
          const stmt = this.randChoice([
            `Le point $${P}$ appartient à l'axe de symétrie $${ax}$. **Quel est le symétrique de $${P}$ par rapport à $${ax}$ ?**`,
            `On construit le symétrique de la figure par rapport à ${axTxt}. Le point $${P}$ est situé sur $${ax}$. **Quel est son symétrique ?**`,
            `Le point $${P}$ est sur ${axTxt}. ${this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam'])} plie la feuille le long de $${ax}$. **Avec quel point le point $${P}$ se superpose-t-il ?**`,
            `Une figure est symétrique par rapport à ${axTxt}. Le point $${P}$ de cette figure est situé sur $${ax}$. **Quel est le symétrique de $${P}$ par rapport à $${ax}$ ?**`
          ]);
          return this._6E_mcq(ch, t, {
            title: 'Point situé sur l’axe',
            statement: stmt,
            hint1: 'Quand on plie le long de l’axe, que devient un point situé sur la ligne de pliage ?',
            hint2: 'Un point de l’axe ne bouge pas.',
            solution: `Un point de l'axe est son propre symétrique : c'est **${correct}**.`,
            _v: { k: '6G2.axe', kind, P }
          }, correct, ['il n’a pas de symétrique', `un point de $${ax}$ différent de $${P}$`, `un point situé à $1$ cm de $${P}$`]);
        }
        const correct = `la médiatrice du segment $[${P}${P}']$`;
        const stmt = this.randChoice([
          `Le point $${P}'$ est le symétrique du point $${P}$ par rapport à ${axTxt}, et $${P}$ n'est pas sur $${ax}$. **Que représente la droite $${ax}$ pour le segment $[${P}${P}']$ ?**`,
          `On a construit le point $${P}'$, symétrique de $${P}$ par rapport à $${ax}$ (le point $${P}$ n'étant pas sur $${ax}$), puis on a tracé le segment $[${P}${P}']$. **Que peut-on dire de $${ax}$ pour ce segment ?**`,
          `En pliant la feuille le long de $${ax}$, le point $${P}$ vient se superposer au point $${P}'$, distinct de $${P}$. **Que représente $${ax}$ pour le segment $[${P}${P}']$ ?**`
        ]);
        return this._6E_mcq(ch, t, {
          title: 'Axe de symétrie et médiatrice',
          statement: stmt,
          hint1: `$(d)$ coupe $[${P}${P}']$ perpendiculairement…`,
          hint2: '… et en son milieu.',
          solution: `Par définition du symétrique, $(d)$ est **${correct}**.`,
          _v: { k: '6G2.axe', kind, P }
        }, correct, [`une droite perpendiculaire à $[${P}${P}']$, sans passer forcément par son milieu`, `une droite passant par le milieu de $[${P}${P}']$, sans lui être forcément perpendiculaire`, `une droite parallèle à $(${P}${P}')$`, `la droite $(${P}${P}')$ elle-même`]);
      }
      const sub = this.randChoice(['two_med', 'kite', 'cerf']);
      if (sub === 'two_med') {
        const [P, Q, R, M] = this._6E_pts(4);
        const x = len(2, 15);
        const ask = this.randInt(0, 1);
        return this._6E_q(ch, t, {
          title: 'Point commun à deux médiatrices',
          statement: `Le point $${M}$ appartient à la fois à la médiatrice de $[${P}${Q}]$ et à la médiatrice de $[${Q}${R}]$. On sait que $${M}${P} = ${W(x)}$ cm. **Calcule ${ask === 0 ? `$${M}${R}$` : `$${M}${P} + ${M}${Q} + ${M}${R}$`}, en cm.**`,
          type: 'exact', answer: A(ask === 0 ? x : 3 * x),
          hint1: `$${M}$ sur la médiatrice de $[${P}${Q}]$ : $${M}${P} = ${M}${Q}$.`,
          hint2: `$${M}$ sur la médiatrice de $[${Q}${R}]$ : $${M}${Q} = ${M}${R}$.`,
          solution: `$${M}${P} = ${M}${Q} = ${M}${R} = ${W(x)}$ cm.` + (ask === 0 ? '' : `\nSomme : $3 \\times ${W(x)} = ${W(3 * x)}$ cm.`),
          _v: { k: '6G2.twomed', x, ask }
        });
      }
      if (sub === 'kite') {
        const [P, Q, C, D] = this._6E_pts(4);
        const correct = `la médiatrice de $[${P}${Q}]$`;
        return this._6E_mcq(ch, t, {
          title: 'Construire une médiatrice avec deux points',
          statement: `Les points distincts $${C}$ et $${D}$ vérifient $${C}${P} = ${C}${Q}$ et $${D}${P} = ${D}${Q}$. **Que représente la droite $(${C}${D})$ ?**`,
          hint1: `$${C}$ et $${D}$ sont chacun équidistants de $${P}$ et $${Q}$.`,
          hint2: 'Deux points distincts suffisent à définir une droite.',
          solution: `$${C}$ et $${D}$ appartiennent tous deux à la médiatrice de $[${P}${Q}]$ ; comme ils sont distincts, $(${C}${D})$ est **${correct}**. C'est la méthode de construction au compas.`,
          _v: { k: '6G2.kite', P, Q }
        }, correct, [`une droite parallèle à $(${P}${Q})$`, `la droite $(${P}${Q})$`, `la perpendiculaire à $(${P}${Q})$ passant par $${P}$`]);
      }
      const [P, Q, R, S] = this._6E_pts(4);
      const a = len(3, 12), b = len(3, 12);
      return this._6E_q(ch, t, {
        title: 'Quadrilatère obtenu par symétrie',
        statement: `Dans le triangle $${P}${Q}${R}$, on a $${P}${R} = ${W(a)}$ cm et $${Q}${R} = ${W(b)}$ cm. Le point $${S}$ est le symétrique de $${R}$ par rapport à la droite $(${P}${Q})$. **Calcule le périmètre du quadrilatère $${P}${R}${Q}${S}$, en cm.**`,
        type: 'exact', answer: A(2 * (a + b)),
        hint1: `La symétrie d'axe $(${P}${Q})$ laisse $${P}$ et $${Q}$ fixes et envoie $${R}$ sur $${S}$.`,
        hint2: `Donc $${P}${S} = ${P}${R}$ et $${Q}${S} = ${Q}${R}$.`,
        solution: `$${P}${S} = ${P}${R} = ${W(a)}$ cm et $${Q}${S} = ${Q}${R} = ${W(b)}$ cm.\nPérimètre $= 2 \\times (${W(a)} + ${W(b)}) = ${W(this._6r(2 * (a + b)))}$ cm.`,
        _v: { k: '6G2.sum', list: [a, a, b, b] }
      });
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6G2'];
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
const GRID = 'var(--border-color, #cbd5e1)';
const ang = (P, O, Q) => `\\widehat{${P}${O}${Q}}`;
const gridBase = (nx, ny, c, ox, oy) => {
    let inner = '';
    for (let i = 0; i <= nx; i++) inner += `<line x1="${ox + i * c}" y1="${oy}" x2="${ox + i * c}" y2="${oy + ny * c}" stroke="${GRID}" stroke-width="1"/>`;
    for (let j = 0; j <= ny; j++) inner += `<line x1="${ox}" y1="${oy + j * c}" x2="${ox + nx * c}" y2="${oy + j * c}" stroke="${GRID}" stroke-width="1"/>`;
    return { inner, X: i => ox + i * c, Y: j => oy + j * c };
  };
const LETTERS_AXE = 'ABCDEHIKMOTUVWXY';
const LETTERS_NO = 'FGJLNPQRSZ';
G._6X_origWeight('6G2', 1, 4);
G._6X_add('6G2', 1, function () {
    const nYes = this.randInt(1, 4), nNo = 5 - nYes;
    const yes = this.shuffle(LETTERS_AXE.split('')).slice(0, nYes);
    const no = this.shuffle(LETTERS_NO.split('')).slice(0, nNo);
    const list = this.shuffle(yes.concat(no));
    return this._6E_q('6G2', 1, {
      title: 'Lettres et axes de symétrie',
      statement: `On considère les lettres majuscules d'imprimerie (sans empattements) :\n$$${list.map(l => `\\mathsf{${l}}`).join(' \\quad ')}$$\n**Combien de ces lettres possèdent au moins un axe de symétrie ?**`,
      type: 'exact', answer: String(nYes), placeholder: 'Ex : 3',
      hint1: 'Pour chaque lettre, imagine un pliage vertical, puis un pliage horizontal : les deux moitiés se superposent-elles ?',
      hint2: 'Une figure possède un axe de symétrie si, en la pliant le long de cette droite, les deux parties se superposent exactement.',
      solution: `**Étape 1 :** on teste chaque lettre.\n• Lettres avec au moins un axe : ${yes.map(l => `$\\mathsf{${l}}$`).join(', ')}.\n• Lettres sans axe : ${no.map(l => `$\\mathsf{${l}}$`).join(', ')}.\n**Conclusion :** **${nYes}** lettre${nYes > 1 ? 's possèdent' : ' possède'} au moins un axe de symétrie.`,
      skill: 'Chercher',
      _v: { k: '6G2.lettres', list }
    });
  });
G._6X_origWeight('6G2', 2, 3);
G._6X_add('6G2', 2, function () {
    const [P] = this._6E_pts(1);
    const x = this.randChoice([this.randInt(2, 20), this.randInt(11, 99) / 10 * 2]);
    const xr = Math.round(x * 10) / 10;
    return this._6E_q('6G2', 2, {
      title: 'Distance d’un point à l’axe de symétrie',
      statement: `Le point $${P}'$ est le symétrique du point $${P}$ par rapport à la droite $(d)$, et $${P}${P}' = ${this._6tex(xr)}$ cm. **À quelle distance de la droite $(d)$ se trouve le point $${P}$, en cm ?**`,
      type: 'exact', answer: this._6ans(xr / 2), placeholder: 'Ex : 3,5',
      hint1: `Fais un schéma : où la droite $(d)$ coupe-t-elle le segment $[${P}${P}']$ ?`,
      hint2: `Définition : $${P}'$ est le symétrique de $${P}$ par rapport à $(d)$ lorsque $(d)$ est la médiatrice de $[${P}${P}']$ (perpendiculaire à $[${P}${P}']$ en son milieu).`,
      solution: `**Étape 1 :** $(d)$ est la médiatrice de $[${P}${P}']$ : elle coupe ce segment perpendiculairement en son milieu $I$.\n**Étape 2 :** la distance de $${P}$ à $(d)$ est donc $${P}I = ${this._6tex(xr)} \\div 2 = ${this._6tex(xr / 2)}$ cm.\n**Conclusion :** le point $${P}$ est à **$${this._6tex(xr / 2)}$ cm** de $(d)$.`,
      skill: 'Raisonner',
      _v: { k: '6G2.distaxe', x: xr }
    });
  });
G._6X_add('6G2', 2, function () {
    const nx = 10, ny = 6, axis = 5;
    const n = this.randInt(3, 7);
    const cells = new Set();
    let c = [this.randInt(1, 4), this.randInt(1, 4)];
    cells.add(c.join(','));
    let guard = 0;
    while (cells.size < n && guard++ < 200) {
      const [dx, dy] = this.randChoice([[1, 0], [-1, 0], [0, 1], [0, -1]]);
      const nc = [c[0] + dx, c[1] + dy];
      if (nc[0] < 0 || nc[0] > axis - 1 || nc[1] < 0 || nc[1] > ny - 1) continue;
      c = nc; cells.add(c.join(','));
    }
    const list = [...cells].map(s => s.split(',').map(Number));
    const g = gridBase(nx, ny, 22, 12, 12);
    let inner = g.inner;
    for (const [i, j] of list) inner += `<rect x="${g.X(i)}" y="${g.Y(j)}" width="22" height="22" fill="#f59e0b" fill-opacity="0.75" stroke="#b45309"/>`;
    inner += `<line x1="${g.X(axis)}" y1="6" x2="${g.X(axis)}" y2="${g.Y(ny) + 6}" stroke="#2563eb" stroke-width="3"/>` + G._6svgText(g.X(axis) + 14, g.Y(ny) + 2, '(d)', { size: 12, fill: '#2563eb', weight: '800' });
    const fig = this._6svg(nx * 22 + 24, ny * 22 + 24, inner, 260);
    const m = list.length;
    return this._6E_q('6G2', 2, {
      title: 'Compléter une figure par symétrie',
      statement: `On complète la figure coloriée par son symétrique par rapport à la droite $(d)$.\n${fig}\n**Combien de carreaux la figure complète (figure de départ et son symétrique) couvre-t-elle ?**`,
      type: 'exact', answer: String(2 * m), placeholder: 'Ex : 10',
      hint1: 'Compte les carreaux de la figure de départ, puis demande-toi combien de carreaux possède son symétrique.',
      hint2: 'La symétrie axiale conserve les longueurs et les aires : le symétrique d’une figure lui est superposable.',
      solution: `**Étape 1 :** la figure de départ compte $${m}$ carreaux, tous situés à gauche de $(d)$.\n**Étape 2 :** son symétrique a la même aire, donc $${m}$ carreaux, situés à droite de $(d)$ (ils ne se chevauchent pas).\n**Conclusion :** $${m} + ${m} = ${2 * m}$ carreaux.`,
      skill: 'Représenter',
      _v: { k: '6G2.carreaux', cells: list }
    });
  });
G._6X_origWeight('6G2', 3, 3);
G._6X_add('6G2', 3, function () {
    const nx = 12, ny = 5;
    const a = this.randInt(3, 9);
    const dmax = Math.min(a, nx - a);
    const d = this.randInt(1, dmax) * this.randChoice([-1, 1]);
    const x = a + d, y = this.randInt(1, ny - 1);
    const g = gridBase(nx, ny, 22, 14, 10);
    let inner = g.inner;
    for (let i = 0; i <= nx; i++) inner += G._6svgText(g.X(i), g.Y(ny) + 16, String(i), { size: 10, weight: '600' });
    inner += `<line x1="${g.X(a)}" y1="4" x2="${g.X(a)}" y2="${g.Y(ny) + 4}" stroke="#2563eb" stroke-width="3"/>` + G._6svgText(g.X(a) + 14, 16, '(d)', { size: 12, fill: '#2563eb', weight: '800' });
    inner += `<circle cx="${g.X(x)}" cy="${g.Y(y)}" r="4" fill="#dc2626"/>` + G._6svgText(g.X(x) + 9, g.Y(y) - 7, 'M', { size: 13, fill: '#dc2626', weight: '800' });
    const fig = this._6svg(nx * 22 + 28, ny * 22 + 32, inner, 300);
    const ans = 2 * a - x;
    return this._6E_q('6G2', 3, {
      title: 'Symétrique sur un quadrillage repéré',
      statement: `Les lignes verticales du quadrillage sont numérotées de $0$ à $${nx}$. L'axe $(d)$ est la ligne numéro $${a}$.\n${fig}\n**Sur quelle ligne verticale (donner son numéro) se trouve le point $M'$, symétrique de $M$ par rapport à $(d)$ ?**`,
      type: 'exact', answer: String(ans), placeholder: 'Ex : 7',
      hint1: `Compte de combien de carreaux $M$ est éloigné de l'axe, et de quel côté.`,
      hint2: 'Un point et son symétrique sont de part et d’autre de l’axe, à la même distance de l’axe, sur une même perpendiculaire à l’axe.',
      solution: `**Étape 1 :** $M$ est sur la ligne $${x}$, donc à $${Math.abs(d)}$ carreau${Math.abs(d) > 1 ? 'x' : ''} ${d > 0 ? 'à droite' : 'à gauche'} de l'axe (ligne $${a}$).\n**Étape 2 :** $M'$ est à la même distance, de l'autre côté : ${d > 0 ? `$${a} - ${Math.abs(d)} = ${ans}$` : `$${a} + ${Math.abs(d)} = ${ans}$`}.\n**Conclusion :** $M'$ est sur la ligne verticale numéro **${ans}** (même ligne horizontale que $M$).`,
      skill: 'Représenter',
      _v: { k: '6G2.repere', a, x }
    });
  });
G._6X_add('6G2', 3, function () {
    const [P, Q, R] = this._6E_pts(3);
    let a, b;
    do { a = this.randInt(25, 110); b = this.randInt(25, 110); } while (a + b > 160);
    return this._6E_q('6G2', 3, {
      title: 'Symétrie axiale et angles d’un triangle',
      statement: `Le triangle $${P}'${Q}'${R}'$ est le symétrique du triangle $${P}${Q}${R}$ par rapport à une droite $(d)$. On sait que $${ang(Q, P, R)} = ${a}^\\circ$ et $${ang(P, Q, R)} = ${b}^\\circ$. **Combien mesure l'angle $${ang(P + "'", R + "'", Q + "'")}$, en degrés ?**`,
      type: 'exact', answer: String(180 - a - b), placeholder: 'Ex : 50',
      hint1: `Cherche d'abord l'angle $${ang(P, R, Q)}$ dans le triangle de départ, puis utilise la symétrie.`,
      hint2: 'La symétrie axiale conserve les mesures d’angles ; dans un triangle, la somme des mesures des trois angles vaut $180^\\circ$.',
      solution: `**Étape 1 :** dans le triangle $${P}${Q}${R}$ : $${ang(P, R, Q)} = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${180 - a - b}^\\circ$.\n**Étape 2 :** la symétrie axiale conserve les angles, donc $${ang(P + "'", R + "'", Q + "'")} = ${ang(P, R, Q)}$.\n**Conclusion :** $${ang(P + "'", R + "'", Q + "'")} = ${180 - a - b}^\\circ$.`,
      skill: 'Raisonner',
      _v: { k: '6G2.angtri', a, b }
    });
  });
G._6X_origWeight('6G2', 4, 3);
G._6X_add('6G2', 4, function () {
    const e = this.randInt(2, 9), x = this.randInt(1, 6);
    const [A] = this._6E_pts(1);
    return this._6E_q('6G2', 4, {
      title: 'Deux symétries successives',
      statement: `Les droites $(d_1)$ et $(d_2)$ sont parallèles et distantes de $${e}$ cm. Le point $${A}$ est à $${x}$ cm de $(d_1)$, du côté opposé à $(d_2)$. On construit $${A}'$, symétrique de $${A}$ par rapport à $(d_1)$, puis $${A}''$, symétrique de $${A}'$ par rapport à $(d_2)$. **Calcule la distance $${A}${A}''$, en cm.**`,
      type: 'exact', answer: String(2 * e), placeholder: 'Ex : 12',
      hint1: `Trace une perpendiculaire commune aux deux droites passant par $${A}$ et repère les positions comme sur une règle graduée (par exemple $(d_1)$ en $0$ et $(d_2)$ en $${e}$).`,
      hint2: 'Le symétrique d’un point est sur la perpendiculaire à l’axe passant par ce point, de l’autre côté, à la même distance de l’axe.',
      solution: `On repère les points sur une perpendiculaire commune : $(d_1)$ en $0$, $(d_2)$ en $${e}$.\n**Étape 1 :** $${A}$ est en $-${x}$ ; son symétrique par rapport à $(d_1)$ est en $${x}$.\n**Étape 2 :** $${A}'$ est à $|${e} - ${x}| = ${Math.abs(e - x)}$ cm de $(d_2)$ ; son symétrique $${A}''$ est en $2 \\times ${e} - ${x} = ${2 * e - x}$.\n**Étape 3 :** $${A}${A}'' = ${2 * e - x} - (-${x}) = ${2 * e}$ cm.\n**Conclusion :** $${A}${A}'' = ${2 * e}$ cm, le double de la distance entre les axes (quelle que soit la position de $${A}$ !).`,
      skill: 'Chercher',
      _v: { k: '6G2.deuxsym', e, x }
    });
  });
G._6X_add('6G2', 4, function () {
    const n = this.randInt(5, 12);
    const names = { 5: 'pentagone', 6: 'hexagone', 7: 'heptagone', 8: 'octogone', 9: 'ennéagone', 10: 'décagone', 11: 'hendécagone', 12: 'dodécagone' };
    return this._6E_q('6G2', 4, {
      title: 'Axes de symétrie d’un polygone régulier',
      statement: `Un polygone régulier a tous ses côtés de même longueur et tous ses angles de même mesure. **Combien d'axes de symétrie possède un ${names[n]} régulier ($${n}$ côtés) ?**`,
      type: 'exact', answer: String(n), placeholder: 'Ex : 4',
      hint1: 'Commence par des cas connus : combien d’axes pour le triangle équilatéral ? pour le carré ? Cherche une régularité.',
      hint2: 'Dans un polygone régulier, la médiatrice de chaque côté et la droite joignant chaque sommet au centre sont des axes de symétrie.',
      solution: `**Étape 1 :** cas connus : triangle équilatéral, $3$ axes ; carré, $4$ axes ; hexagone régulier, $6$ axes.\n**Étape 2 :** un polygone régulier à $n$ côtés possède $n$ axes : ${n % 2 === 0 ? `pour $n = ${n}$ pair, $${n / 2}$ axes passent par deux sommets opposés et $${n / 2}$ axes sont des médiatrices de deux côtés opposés` : `pour $n = ${n}$ impair, chaque axe passe par un sommet et le milieu du côté opposé`}.\n**Conclusion :** ${/^[eho]/.test(names[n]) ? "l'" : 'le '}${names[n]} régulier possède **${n}** axes de symétrie.`,
      skill: 'Raisonner',
      _v: { k: '6G2.polyreg', n }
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
erreur_6G2() {
      const h = rnd(2, 6), AB = 2 * h, MA = rnd(h + 1, h + 6);
      return {
        type: 'relations', sujet: 'médiatrice', intro: `La médiatrice de $[AB]$ coupe ce segment en $I$. $M$ est un autre point de cette médiatrice, avec $AB = ${AB}$ cm et $MA = ${MA}$ cm. Voici le travail ${de(nom())}.`, fausse: 2, v: { MA, MB: MA, AB, IA: h, IB: h },
        lignes: [{ t: `$M$ est sur la médiatrice de $[AB]$, donc $MB = MA = ${MA}$ cm.`, c: `MB = ${MA}` }, { t: `$I$ est sur la médiatrice, donc $IA = AB = ${AB}$ cm.`, c: `IA = ${AB}` }, { t: `Le trajet $M \\to A \\to I$ mesure $${MA} + ${AB} = ${MA + AB}$ cm.`, c: `MA + IA = ${MA + AB}` }],
        pourquoi: '$I$ est à égale distance de $A$ et de $B$ : c\'est le **milieu** de $[AB]$.',
        correction: `$IA = ${AB} \\div 2 = ${h}$ cm, et le trajet mesure $${MA} + ${h} = ${MA + h}$ cm.`,
        demande: 'Combien mesure $IA$, en centimètres ?', reponse: h, cible: 'IA',
        indice: 'Place $I$ sur un dessin.', indice2: 'La médiatrice coupe le segment en son milieu, à angle droit.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6G2"] = "e3afbc";
