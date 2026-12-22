// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6E_iso(h, showFace = false) {
      const nx = h.length, ny = h[0].length;
      let hmax = 1;
      h.forEach(r => r.forEach(v => { if (v > hmax) hmax = v; }));
      const s = 26, a = 22.5, b = 13;
      const ox = 22 + ny * a, oy = 22 + hmax * s;
      const W = Math.round(44 + (nx + ny) * a), H = Math.round(44 + hmax * s + (nx + ny) * b + (showFace ? 18 : 0));
      const P = (i, j, k) => `${Math.round((ox + (i - j) * a) * 10) / 10},${Math.round((oy + (i + j) * b - k * s) * 10) / 10}`;
      const cubes = [];
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k = 0; k < h[i][j]; k++) cubes.push([i, j, k]);
      cubes.sort((u, v) => (u[0] + u[1] + u[2]) - (v[0] + v[1] + v[2]));
      const st = 'stroke="#1e3a8a" stroke-width="1.2" stroke-linejoin="round"';
      let inner = '';
      for (const [i, j, k] of cubes) {
        inner += `<polygon points="${P(i, j, k + 1)} ${P(i + 1, j, k + 1)} ${P(i + 1, j + 1, k + 1)} ${P(i, j + 1, k + 1)}" fill="#bfdbfe" ${st}/>`;
        inner += `<polygon points="${P(i + 1, j, k)} ${P(i + 1, j + 1, k)} ${P(i + 1, j + 1, k + 1)} ${P(i + 1, j, k + 1)}" fill="#3b82f6" ${st}/>`;
        inner += `<polygon points="${P(i, j + 1, k)} ${P(i + 1, j + 1, k)} ${P(i + 1, j + 1, k + 1)} ${P(i, j + 1, k + 1)}" fill="#93c5fd" ${st}/>`;
      }
      if (showFace) {
        const x = Math.round(ox + (nx / 2 - ny) * a - 18);
        const y = Math.round(oy + (nx / 2 + ny) * b + 24);
        inner += this._6svgText(x, y, 'FACE', { size: 12, fill: '#dc2626', weight: '800' });
      }
      return this._6svg(W, H, inner, 240);
    },
_6E_heap(nx, ny, hmax) {
      let h;
      do { h = this._6E_heapOnce(nx, ny, hmax); } while (h.flat().reduce((s, v) => s + v, 0) < nx * ny || h.flat().filter(v => v > 0).length < 3);
      return h;
    },
_6E_heapOnce(nx, ny, hmax) {
      const h = [];
      for (let i = 0; i < nx; i++) {
        h.push([]);
        for (let j = 0; j < ny; j++) {
          let m = hmax;
          if (i > 0) m = Math.min(m, h[i - 1][j]);
          if (j > 0) m = Math.min(m, h[i][j - 1]);
          const lo = (i === 0 && j === 0) ? 1 : 0;
          h[i].push(m < lo ? m : this.randInt(lo, m));
        }
      }
      if (h[0][0] < 2 && hmax >= 2) h[0][0] = 2;
      return h;
    },
generate6G5(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const ch = '6G5';
      const A = x => this._6ans(x), W = x => this._6tex(x);
      const rule = 'Il n’y a aucun trou : sous chaque cube visible, la colonne est remplie jusqu’au sol.';
      if (t === 1) {
        const sub = this.randChoice(['pave', 'heap', 'elem']);
        if (sub === 'pave') {
          const a = this.randInt(1, 4), b = this.randInt(1, 3), c = this.randInt(1, 3);
          const h = [];
          for (let i = 0; i < a; i++) h.push(Array(b).fill(c));
          return this._6E_q(ch, t, {
            title: 'Compter les cubes d’un pavé',
            statement: `Ce pavé droit est formé de cubes identiques.\n${this._6E_iso(h)}\n**Combien de cubes le composent ?** (${rule})`,
            type: 'exact', answer: A(a * b * c),
            hint1: 'Compte les cubes d’une couche (longueur × largeur), puis le nombre de couches.',
            hint2: 'Un pavé droit plein formé de cubes contient : (nombre de cubes d’une couche) × (nombre de couches).',
            solution: `Une couche : $${a} \\times ${b} = ${a * b}$ cubes ; il y a $${c}$ couche${c > 1 ? 's' : ''}. Total : $${a * b} \\times ${c} = ${a * b * c}$ cubes.`,
            skill: 'Représenter',
            _v: { k: '6G5.count', h }
          });
        }
        if (sub === 'heap') {
          const h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 2);
          return this._6E_q(ch, t, {
            title: 'Compter les cubes d’un assemblage',
            statement: `Voici un assemblage de cubes identiques.\n${this._6E_iso(h)}\n**Combien de cubes le composent ?** (${rule})`,
            type: 'exact', answer: A(h.flat().reduce((s, v) => s + v, 0)),
            hint1: 'Compte colonne par colonne : regarde la hauteur de chaque pile.',
            hint2: 'Additionne les hauteurs de toutes les piles.',
            solution: `Hauteurs des piles : $${h.flat().filter(v => v > 0).join(' + ')} = ${h.flat().reduce((s, v) => s + v, 0)}$ cubes.`,
            skill: 'Représenter',
            _v: { k: '6G5.count', h }
          });
        }
        const objs = [['un dé à jouer', 'cube'], ['un morceau de sucre en forme de cube', 'cube'], ['un Rubik’s cube', 'cube'],
          ['une boîte à chaussures', 'pavé droit'], ['une brique', 'pavé droit'], ['un carton de déménagement', 'pavé droit'], ['une boîte de mouchoirs', 'pavé droit']];
        const o = this.randChoice(objs);
        const prop = this.randInt(0, 2);
        const pn = ['faces', 'arêtes', 'sommets'][prop];
        const val = [6, 12, 8][prop];
        return this._6E_q(ch, t, {
          title: 'Faces, arêtes et sommets',
          statement: `On assimile ${o[0]} à un ${o[1]}. **Combien ${this._6D1de(pn)} possède ce solide ?**`,
          type: 'exact', answer: A(val), placeholder: 'Ex : 4',
          hint1: `Dessine le solide en perspective et compte méthodiquement ${['les faces : celle du dessus, celle du dessous, puis celles des côtés', 'les arêtes : celles du dessus, celles du dessous, puis celles qui relient le dessus au dessous', 'les sommets : ceux du dessus, puis ceux du dessous'][prop]}.`,
          hint2: 'Une face est une surface plane qui limite le solide ; une arête est le segment commun à deux faces ; un sommet est un point où se rejoignent plusieurs arêtes.',
          solution: `**Méthode :** on compte ${prop === 0 ? 'le dessus, le dessous et les 4 faces latérales' : prop === 1 ? 'les 4 arêtes du dessus, les 4 du dessous et les 4 arêtes verticales' : 'les 4 sommets du dessus et les 4 du dessous'}.\nUn ${o[1]} possède 6 faces, 12 arêtes et 8 sommets.\n**Conclusion :** la réponse est **${val}**.`,
          skill: 'Communiquer',
          _v: { k: '6G5.elem', prop }
        });
      }
      if (t === 2) {
        const sub = this.randChoice(['heap', 'dessus', 'grand']);
        if (sub === 'heap') {
          const h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
          const n = h.flat().reduce((s, v) => s + v, 0);
          return this._6E_q(ch, t, {
            title: 'Compter les cubes d’un assemblage',
            statement: `Voici un assemblage de cubes identiques.\n${this._6E_iso(h)}\n**Combien de cubes le composent ?** (${rule})`,
            type: 'exact', answer: A(n),
            hint1: 'Compte la hauteur de chaque pile, de l’arrière vers l’avant.',
            hint2: 'Additionne les hauteurs.',
            solution: `Somme des hauteurs des piles : $${h.flat().filter(v => v > 0).join(' + ')} = ${n}$ cubes.`,
            skill: 'Représenter',
            _v: { k: '6G5.count', h }
          });
        }
        if (sub === 'dessus') {
          const h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
          const n = h.flat().filter(v => v > 0).length;
          return this._6E_q(ch, t, {
            title: 'Vue de dessus d’un assemblage',
            statement: `Voici un assemblage de cubes identiques.\n${this._6E_iso(h)}\n**Combien de carrés voit-on sur la vue de dessus de cet assemblage ?** (${rule})`,
            type: 'exact', answer: A(n), placeholder: 'Ex : 5',
            hint1: 'Vu de dessus, chaque pile apparaît comme un seul carré, quelle que soit sa hauteur.',
            hint2: 'Compte le nombre de piles.',
            solution: `Il y a $${n}$ piles, donc $${n}$ carrés sur la vue de dessus.`,
            skill: 'Représenter',
            _v: { k: '6G5.dessus', h }
          });
        }
        const n = this.randInt(2, 7);
        const ask = this.randInt(0, 1);
        return this._6E_q(ch, t, {
          title: 'Grand cube formé de petits cubes',
          statement: `On construit un grand cube plein avec des petits cubes de $1$ cm d'arête. Le grand cube a une arête de $${n}$ cm. **${ask === 0 ? 'Combien de petits cubes faut-il ?' : 'Combien de petits cubes voit-on sur une seule face du grand cube ?'}**`,
          type: 'exact', answer: A(ask === 0 ? n * n * n : n * n),
          hint1: `Combien de petits cubes sont alignés le long d'une arête du grand cube ? ${ask === 0 ? 'Compte ensuite une couche, puis le nombre de couches.' : 'Une face est formée de rangées de petits cubes.'}`,
          hint2: ask === 0 ? 'Un cube plein formé de petits cubes en contient (cubes d’une couche) × (nombre de couches) ; ses trois dimensions sont égales.' : 'Une face d’un cube est un carré : autant de rangées que de petits cubes par rangée.',
          solution: ask === 0 ? `**Étape 1 :** une arête de $${n}$ cm contient $${n}$ petits cubes.\n**Étape 2 :** une couche contient $${n} \\times ${n} = ${n * n}$ cubes et il y a $${n}$ couches.\n**Conclusion :** $${n * n} \\times ${n} = ${n * n * n}$ petits cubes.` : `**Étape 1 :** une arête de $${n}$ cm contient $${n}$ petits cubes.\n**Étape 2 :** une face est un carré de $${n}$ rangées de $${n}$ cubes.\n**Conclusion :** $${n} \\times ${n} = ${n * n}$ petits cubes sur une face.`,
          _v: { k: '6G5.grand', n, ask }
        });
      }
      if (t === 3) {
        const sub = this.randChoice(['completer', 'face', 'aretes']);
        if (sub === 'completer') {
          const h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
          const nx = h.length, ny = h[0].length;
          const H = Math.max(...h.flat());
          const n = h.flat().reduce((s, v) => s + v, 0);
          return this._6E_q(ch, t, {
            title: 'Compléter un assemblage en pavé',
            statement: `Voici un assemblage de cubes identiques. ${rule}\n${this._6E_iso(h)}\n**Combien de cubes faut-il ajouter pour obtenir un pavé droit plein de $${nx}$ cubes sur $${ny}$ cubes et de $${H}$ cubes de haut ?**`,
            type: 'exact', answer: A(nx * ny * H - n),
            hint1: `Le pavé complet contient $${nx} \\times ${ny} \\times ${H}$ cubes.`,
            hint2: 'Soustrais le nombre de cubes déjà présents.',
            solution: `Pavé complet : $${nx} \\times ${ny} \\times ${H} = ${nx * ny * H}$ cubes. Cubes présents : $${n}$. À ajouter : $${nx * ny * H} - ${n} = ${nx * ny * H - n}$.`,
            skill: 'Chercher',
            _v: { k: '6G5.completer', h }
          });
        }
        if (sub === 'face') {
          const h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
          let n = 0;
          for (let i = 0; i < h.length; i++) n += Math.max(...h[i]);
          return this._6E_q(ch, t, {
            title: 'Vue de face d’un assemblage',
            statement: `Voici un assemblage de cubes identiques. ${rule}\n${this._6E_iso(h, true)}\n**On regarde l'assemblage du côté marqué FACE (en bas à gauche). Combien de carrés voit-on sur cette vue de face ?**`,
            type: 'exact', answer: A(n), placeholder: 'Ex : 5',
            hint1: 'Sur une vue de face, on ne voit pas la profondeur : chaque rangée verticale se réduit à sa pile la plus haute.',
            hint2: 'Pour chaque position de gauche à droite, garde la plus grande hauteur.',
            solution: `De gauche à droite, les plus grandes hauteurs sont $${h.map(r => Math.max(...r)).join('$, $')}$ : on voit $${n}$ carrés.`,
            skill: 'Représenter',
            _v: { k: '6G5.face', h }
          });
        }
        const L = this.randInt(3, 15), l = this.randInt(2, 12), hh = this.randInt(2, 10);
        return this._6E_q(ch, t, {
          title: 'Longueur totale des arêtes d’un pavé',
          statement: `On veut fabriquer le squelette d'un pavé droit en fil de fer. Le pavé mesure $${L}$ cm de long, $${l}$ cm de large et $${hh}$ cm de haut. **Quelle longueur totale de fil faut-il, en cm ?**`,
          type: 'exact', answer: A(4 * (L + l + hh)),
          hint1: 'Classe les arêtes du pavé selon leur longueur (longueurs, largeurs, hauteurs), compte combien il y en a de chaque sorte, puis additionne.',
          hint2: 'Un pavé droit a 12 arêtes : 4 arêtes pour la longueur, 4 pour la largeur et 4 pour la hauteur.',
          solution: `**Étape 1 :** $4$ arêtes de $${L}$ cm, $4$ de $${l}$ cm et $4$ de $${hh}$ cm.\n**Étape 2 :** $4 \\times ${L} + 4 \\times ${l} + 4 \\times ${hh} = 4 \\times (${L} + ${l} + ${hh}) = 4 \\times ${L + l + hh} = ${4 * (L + l + hh)}$.\n**Conclusion :** il faut $${4 * (L + l + hh)}$ cm de fil.`,
          skill: 'Modéliser',
          _v: { k: '6G5.aretes', L, l, h: hh }
        });
      }
      const a = this.randInt(2, 6), b = this.randInt(2, 6), c = this.randInt(3, 6);
      const kind = this.randInt(0, 2);
      const val = kind === 0 ? (a - 2) * (b - 2) * (c - 2)
        : kind === 1 ? 2 * ((a - 2) * (b - 2) + (b - 2) * (c - 2) + (a - 2) * (c - 2))
          : 4 * ((a - 2) + (b - 2) + (c - 2));
      const what = ['n’ont aucune face peinte', 'ont exactement une face peinte', 'ont exactement deux faces peintes'][kind];
      return this._6E_q(ch, t, {
        title: 'Le pavé peint',
        statement: `On assemble des petits cubes identiques pour former un pavé droit plein de $${a}$ cubes de long, $${b}$ cubes de large et $${c}$ cubes de haut. On peint entièrement l'extérieur du pavé, puis on le démonte. **Combien de petits cubes ${what} ?**`,
        type: 'exact', answer: A(val), placeholder: 'Ex : 8',
        hint1: kind === 0 ? 'Retire une couche de cubes de chaque côté du pavé, dans chacune des trois directions, et compte les cubes du pavé qui reste.' : kind === 1 ? 'Sur chaque face du pavé, enlève la bordure : compte les cubes du rectangle intérieur, puis additionne pour toutes les faces.' : 'Sur chaque arête du pavé, enlève les cubes des coins : compte ceux qui restent, puis additionne pour toutes les arêtes.',
        hint2: kind === 0 ? 'Un cube sans peinture ne touche aucune face extérieure du pavé : il est entièrement à l’intérieur.' : kind === 1 ? 'Un cube n’a qu’une face peinte s’il est sur une face du pavé sans être sur une arête ; un pavé droit a des faces opposées identiques.' : 'Un cube a exactement deux faces peintes s’il est sur une arête du pavé sans être un coin (les coins ont trois faces peintes) ; un pavé droit a douze arêtes, quatre de chaque longueur.',
        solution: kind === 0 ? `**Étape 1 :** on retire une couche de chaque côté : le pavé intérieur mesure $${a} - 2 = ${a - 2}$ sur $${b} - 2 = ${b - 2}$ sur $${c} - 2 = ${c - 2}$ cubes.\n**Étape 2 :** $${a - 2} \\times ${b - 2} \\times ${c - 2} = ${val}$.\n**Conclusion :** **${val}** cubes n'ont aucune face peinte.`
          : kind === 1 ? `**Étape 1 :** sur chaque face, on retire la bordure : rectangles intérieurs de $${a - 2} \\times ${b - 2}$, $${b - 2} \\times ${c - 2}$ et $${a - 2} \\times ${c - 2}$ cubes, chacun présent sur deux faces opposées.\n**Étape 2 :** $2 \\times (${(a - 2) * (b - 2)} + ${(b - 2) * (c - 2)} + ${(a - 2) * (c - 2)}) = ${val}$.\n**Conclusion :** **${val}** cubes ont exactement une face peinte.`
            : `**Étape 1 :** sur chaque arête, on retire les deux coins : il reste $${a - 2}$, $${b - 2}$ ou $${c - 2}$ cubes selon la direction.\n**Étape 2 :** il y a $4$ arêtes de chaque sorte : $4 \\times (${a - 2} + ${b - 2} + ${c - 2}) = ${val}$.\n**Conclusion :** **${val}** cubes ont exactement deux faces peintes.`,
        skill: 'Chercher',
        _v: { k: '6G5.peint', a, b, c, kind }
      });
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6G5'];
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
const GRID = 'var(--border-color, #cbd5e1)';
const sum = a => a.reduce((s, v) => s + v, 0);
const gridBase = (nx, ny, c, ox, oy) => {
    let inner = '';
    for (let i = 0; i <= nx; i++) inner += `<line x1="${ox + i * c}" y1="${oy}" x2="${ox + i * c}" y2="${oy + ny * c}" stroke="${GRID}" stroke-width="1"/>`;
    for (let j = 0; j <= ny; j++) inner += `<line x1="${ox}" y1="${oy + j * c}" x2="${ox + nx * c}" y2="${oy + j * c}" stroke="${GRID}" stroke-width="1"/>`;
    return { inner, X: i => ox + i * c, Y: j => oy + j * c };
  };
const NETS_OK = [
    [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]],
    [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2]], [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]],
    [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]],
    [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [1, 2]],
    [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]]
  ];
const NETS_KO = [
    [[0, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]],
    [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
    [[1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [3, 2]],
    [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [4, 1]], [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 0]]
  ];
const transformNet = (cells, rot, flip) => {
    let c = cells.map(([x, y]) => (flip ? [-x, y] : [x, y]));
    for (let k = 0; k < rot; k++) c = c.map(([x, y]) => [-y, x]);
    const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1]));
    return c.map(([x, y]) => [x - mx, y - my]);
  };
const netsSvg = (nets, texts) => {
    const s = 17, bw = 112, bh = 112;
    let inner = '';
    nets.forEach((cells, n) => {
      const ox = (n % 2) * (bw + 16) + 8, oy = Math.floor(n / 2) * (bh + 10) + 6;
      const w = Math.max(...cells.map(p => p[0])) + 1, h = Math.max(...cells.map(p => p[1])) + 1;
      const dx = ox + (bw - w * s) / 2, dy = oy + 18 + (bh - 18 - h * s) / 2;
      inner += G._6svgText(ox + bw / 2, oy + 11, `Figure ${n + 1}`, { size: 11, weight: '800' });
      cells.forEach(([x, y], i) => {
        inner += `<rect x="${dx + x * s}" y="${dy + y * s}" width="${s}" height="${s}" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.2"/>`;
        if (texts && texts[n] && texts[n][i] !== undefined) inner += G._6svgText(dx + x * s + s / 2, dy + y * s + s / 2 + 4, texts[n][i], { size: 11, weight: '800', fill: texts[n][i] === '?' ? '#dc2626' : '#1e3a8a' });
      });
    });
    const rows = Math.ceil(nets.length / 2);
    return G._6svg(2 * bw + 32, rows * (bh + 10) + 6, inner, 270);
  };
const viewSvg = (heights, title, s = 18, commonMax = 0) => {
    const hmax = commonMax || Math.max(...heights), w = heights.length;
    let inner = G._6svgText(8 + w * s / 2, 12, title, { size: 11, weight: '800' });
    heights.forEach((hgt, i) => {
      for (let k = 0; k < hgt; k++) inner += `<rect x="${8 + i * s}" y="${20 + (hmax - 1 - k) * s}" width="${s}" height="${s}" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.2"/>`;
    });
    inner += `<line x1="2" y1="${20 + hmax * s}" x2="${14 + w * s}" y2="${20 + hmax * s}" stroke="${INK}" stroke-width="1.6"/>`;
    return { inner, w: 16 + w * s, h: 26 + hmax * s };
  };
const SOLIDES = [
    ['six faces, toutes des carrés de même taille', 'un cube'],
    ['six faces rectangulaires, qui ne sont pas toutes des carrés', 'un pavé droit'],
    ['deux bases en forme de disque reliées par une surface courbe', 'un cylindre'],
    ['une base polygonale et des faces triangulaires qui se rejoignent en un même sommet', 'une pyramide'],
    ['une base en forme de disque et un sommet, reliés par une surface courbe', 'un cône'],
    ['une seule surface courbe, dont tous les points sont à la même distance du centre', 'une boule'],
    ['deux bases polygonales identiques et parallèles reliées par des faces rectangulaires', 'un prisme droit']
  ];
G._6X_origWeight('6G5', 1, 3);
const SOLIDES_BIS = [
    ['12 arêtes de même longueur et 6 faces carrées', '8 sommets et 6 faces qui sont toutes des carrés superposables'],
    ['6 faces, 12 arêtes et 8 sommets, avec des faces rectangulaires qui ne sont pas toutes des carrés', 'la forme d\'une boîte à chaussures'],
    ['deux faces planes en forme de disque, superposables, et une face courbe', 'la forme d\'une boîte de conserve'],
    ['un seul sommet principal, d\'où partent des faces triangulaires, et une base qui est un polygone', 'une base carrée et quatre faces triangulaires qui se rejoignent en un même point'],
    ['une seule face plane, en forme de disque, et une face courbe qui se termine en pointe', 'la forme d\'un cornet de glace (sans la glace)'],
    ['aucune face plane, aucune arête et aucun sommet', 'la forme d\'une bille'],
    ['deux bases triangulaires superposables et parallèles, reliées par trois faces rectangulaires', 'deux bases hexagonales superposables et parallèles, reliées par six faces rectangulaires']
  ];
const SOLIDES_PIEGE = [[3, 2], [0, 3], [6, 4], [4, 6], [3, 2], [2, 4], [2, 3]];
const SOLIDES_EXCLUS = [[1, 6], [6], [], [], [], [], []];
G._6X_add('6G5', 1, function () {
    const i = this.randInt(0, SOLIDES.length - 1);
    const correct = SOLIDES[i][1];
    const others = SOLIDES_PIEGE[i].map(j => SOLIDES[j][1]).concat(this.shuffle(SOLIDES.filter((_, j) => j !== i && !SOLIDES_EXCLUS[i].includes(j)).map(s => s[1])));
    const desc = this.randChoice([SOLIDES[i][0], ...SOLIDES_BIS[i]]);
    const avoir = /^la forme/.test(desc) ? 'a' : 'possède';
    const stmt = this.randChoice([
      `Un solide ${avoir} ${desc}. **De quel solide s'agit-il ?**`,
      `Je suis un solide et j'ai ${desc}. **Qui suis-je ?**`,
      `${this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam'])} décrit un solide : « il ${avoir} ${desc} ». **De quel solide s'agit-il ?**`
    ]);
    return this._6E_mcq('6G5', 1, {
      title: 'Reconnaître un solide d’après sa description',
      statement: stmt,
      hint1: 'Demande-toi si le solide a des faces planes, une surface courbe, un sommet où tout se rejoint…',
      hint2: 'Cube : 6 faces carrées. Pavé droit : 6 faces rectangulaires. Prisme droit : 2 bases polygonales et des faces rectangulaires. Pyramide : une base et des faces triangulaires. Cylindre, cône, boule : surfaces courbes.',
      solution: `**Indice décisif :** ${desc}.${desc === SOLIDES[i][0] ? '' : `\nAutrement dit, le solide possède ${SOLIDES[i][0]}.`}\n**Conclusion :** c'est **${correct}**.`,
      skill: 'Communiquer',
      _v: { k: '6G5.solide', i }
    }, correct, others);
  });
G._6X_add('6G5', 1, function () {
    const a = Math.random() < 0.6 ? this.randInt(2, 15) : this.randInt(11, 59) / 10;
    return this._6E_q('6G5', 1, {
      title: 'Longueur totale des arêtes d’un cube',
      statement: `On fabrique le squelette d'un cube d'arête $${this._6tex(a)}$ cm avec des baguettes. **Quelle longueur totale de baguettes faut-il, en cm ?**`,
      type: 'exact', answer: this._6ans(12 * a), placeholder: 'Ex : 36',
      hint1: 'Compte les arêtes du cube (dessus, dessous, et verticales) : elles ont toutes la même longueur.',
      hint2: 'Un cube a 6 faces carrées, 12 arêtes de même longueur et 8 sommets.',
      solution: `**Étape 1 :** un cube possède $12$ arêtes, toutes de longueur $${this._6tex(a)}$ cm.\n**Étape 2 :** $12 \\times ${this._6tex(a)} = ${this._6tex(12 * a)}$.\n**Conclusion :** il faut $${this._6tex(12 * a)}$ cm de baguettes.`,
      skill: 'Calculer',
      _v: { k: '6G5.aretescube', a }
    });
  });
G._6X_origWeight('6G5', 2, 3);
G._6X_add('6G5', 2, function () {
    const ok = transformNet(this.randChoice(NETS_OK), this.randInt(0, 3), Math.random() < 0.5);
    const kos = this.shuffle(NETS_KO.slice()).slice(0, 3).map(n => transformNet(n, this.randInt(0, 3), Math.random() < 0.5));
    const pos = this.randInt(0, 3);
    const nets = kos.slice(); nets.splice(pos, 0, ok);
    const fig = netsSvg(nets);
    const correct = `la figure ${pos + 1}`;
    return this._6E_mcq('6G5', 2, {
      title: 'Reconnaître un patron de cube',
      statement: `Chacune des figures ci-dessous est formée de six carrés identiques.\n${fig}\n**Laquelle est un patron de cube ?**`,
      hint1: 'Imagine le pliage : choisis un carré comme base et rabats les autres autour. Deux carrés ne doivent jamais arriver sur la même face.',
      hint2: 'Un patron de cube est formé de 6 carrés qui, après pliage, recouvrent chacun une face différente. Une figure contenant 2 × 2 carrés en bloc ou 5 carrés alignés n’est jamais un patron de cube.',
      solution: `**Étape 1 :** on élimine les figures où deux carrés se superposent au pliage (bloc de $2 \\times 2$ carrés, $5$ carrés alignés, deux carrés repliés du même côté d'une bande de $4$…).\n**Étape 2 :** dans ${correct}, en pliant autour d'un carré de base, les six carrés couvrent les six faces du cube.\n**Conclusion :** le patron de cube est **${correct}**.`,
      skill: 'Représenter',
      _v: { k: '6G5.patron', nets }
    }, correct, [0, 1, 2, 3].filter(i => i !== pos).map(i => `la figure ${i + 1}`));
  });
G._6X_add('6G5', 2, function () {
    let a, b, c;
    do { a = this.randInt(1, 4); b = this.randInt(1, 4); c = this.randInt(1, 4); } while (a === b && b === c);
    const h = [];
    for (let i = 0; i < a; i++) h.push(Array(b).fill(c));
    const m = Math.max(a, b, c);
    return this._6E_q('6G5', 2, {
      title: 'Transformer un pavé en cube',
      statement: `Ce pavé droit plein est formé de cubes identiques.\n${this._6E_iso(h)}\n**Combien de cubes faut-il ajouter, au minimum, pour obtenir un cube plein ?**`,
      type: 'exact', answer: String(m * m * m - a * b * c), placeholder: 'Ex : 19',
      hint1: 'Compte les cubes du pavé (longueur, largeur, hauteur), puis cherche le plus petit grand cube qui peut le contenir.',
      hint2: 'Un pavé droit de $L$ sur $\\ell$ sur $h$ cubes contient $L \\times \\ell \\times h$ cubes ; un cube a ses trois dimensions égales.',
      solution: `**Étape 1 :** le pavé mesure $${a}$ sur $${b}$ sur $${c}$ cubes : il contient $${a} \\times ${b} \\times ${c} = ${a * b * c}$ cubes.\n**Étape 2 :** le plus petit cube qui le contient a pour arête la plus grande dimension, $${m}$ cubes : il contient $${m} \\times ${m} \\times ${m} = ${m * m * m}$ cubes.\n**Étape 3 :** $${m * m * m} - ${a * b * c} = ${m * m * m - a * b * c}$.\n**Conclusion :** il faut ajouter $${m * m * m - a * b * c}$ cubes.`,
      skill: 'Chercher',
      _v: { k: '6G5.verscube', a, b, c }
    });
  });
const CAV_EDGES = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
const CAV_NAMES = ['ABCDEFGH', 'MNPQRSTU', 'EFGHIJKL'];
const cavSvg = (names, dir, drawn, L, Ht) => {
    const fx = 38, fy = 28, m = 30;
    const x0 = m + (dir > 0 ? 0 : fx), y0 = m + fy;
    const front = [[x0, y0 + Ht], [x0 + L, y0 + Ht], [x0 + L, y0], [x0, y0]];
    const pts = front.concat(front.map(([x, y]) => [x + dir * fx, y - fy]));
    const cache = dir > 0 ? 4 : 5, coin = dir > 0 ? 2 : 3;
    const cx = x0 + L / 2 + dir * fx / 2, cy = y0 + Ht / 2 - fy / 2;
    let inner = '';
    CAV_EDGES.forEach((e, i) => {
      if (!drawn.includes(i)) return;
      const [[x1, y1], [x2, y2]] = e.map(v => pts[v]);
      inner += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2563eb" stroke-width="2"${e.includes(cache) ? ' stroke-dasharray="5 4"' : ''}/>`;
    });
    pts.forEach(([x, y], v) => {
      const dedans = v === cache || v === coin;
      const lx = dedans ? x + dir * 12 : x + (x < cx ? -11 : 11);
      const ly = dedans ? y + 15 : (y < cy ? y - 7 : y + 16);
      inner += G._6svgText(lx, ly, names[v], { size: 13, weight: '800', fill: INK });
    });
    return G._6svg(2 * m + L + fx, 2 * m + fy + Ht, inner, 280);
  };
G._6X_add('6G5', 2, function () {
    const names = this.randChoice(CAV_NAMES), dir = this.randChoice([1, -1]);
    const L = this.randChoice([100, 120, 140]), Ht = this.randChoice([60, 70, 80]);
    const qui = this.randChoice(['Sacha', 'Lina', 'Noé', 'Inès']);
    const cache = dir > 0 ? 4 : 5, S = names[cache];
    const seg = i => `$[${names[CAV_EDGES[i][0]]}${names[CAV_EDGES[i][1]]}]$`;
    const liste = a => a.length > 1 ? `${a.slice(0, -1).map(seg).join(', ')} et ${seg(a[a.length - 1])}` : seg(a[0]);
    const tous = [...CAV_EDGES.keys()];
    const estCachee = i => CAV_EDGES[i].includes(cache);
    const cachees = tous.filter(estCachee), visibles = tous.filter(i => !estCachee(i));
    const ask = this.randChoice(['manque', 'manque', 'reste', 'pointilles']);
    if (ask === 'manque') {
      const m = this.randChoice(Math.random() < 0.5 ? cachees : visibles);
      const drawn = tous.filter(i => i !== m);
      const style = estCachee(m) ? 'pointillés' : 'trait plein', autre = estCachee(m) ? 'trait plein' : 'pointillés';
      const para = this.randChoice([[0, 2, 4, 6], [1, 3, 5, 7], [8, 9, 10, 11]].find(g => g.includes(m)).filter(i => i !== m));
      const [da, db] = this.randChoice([[0, 2], [1, 3], [4, 6], [5, 7], [0, 5], [1, 4], [2, 7], [3, 6], [0, 7], [3, 4], [1, 6], [2, 5]]);
      const correct = `${seg(m)} en ${style}`;
      return this._6E_mcq('6G5', 2, {
        title: 'Perspective cavalière : terminer un dessin',
        statement: `${qui} dessine à main levée un pavé droit en perspective cavalière. Il ne reste plus qu'une seule arête à tracer pour terminer le dessin.\n${cavSvg(names, dir, drawn, L, Ht)}\n**Quelle arête faut-il encore tracer, et comment ?**`,
        placeholder: '',
        hint1: 'Un pavé droit a 4 arêtes sur la face de devant, 4 sur la face de derrière et 4 arêtes obliques qui relient ces deux faces : cherche celle qui n\'apparaît pas.',
        hint2: `Le sommet que l'on ne voit pas est ${S} : seules les arêtes qui partent de ce sommet sont en pointillés.`,
        solution: `**Étape 1 :** un pavé droit a $12$ arêtes et le dessin n'en montre que $11$ : il manque ${seg(m)}.\n**Étape 2 :** le sommet caché est $${S}$ ; seules les arêtes qui en partent sont en pointillés. L'arête ${seg(m)} ${estCachee(m) ? 'part' : 'ne part pas'} de ce sommet.\n**Conclusion :** il faut tracer ${correct}.`,
        skill: 'Représenter',
        _v: { k: '6G5.cavaliere', ask, dir, names, drawn }
      }, correct, [`${seg(m)} en ${autre}`, `${seg(para)} en ${estCachee(para) ? 'pointillés' : 'trait plein'}`, `$[${names[da]}${names[db]}]$ en trait plein`]);
    }
    let drawn, restantes;
    do {
      const autres = this.shuffle(tous.slice(4)).slice(0, this.randInt(1, 4));
      drawn = [0, 1, 2, 3].concat(autres).sort((a, b) => a - b);
      restantes = tous.filter(i => !drawn.includes(i));
    } while (ask === 'pointilles' && !restantes.some(estCachee));
    const fig = cavSvg(names, dir, drawn, L, Ht);
    const intro = `${qui} a commencé à dessiner à main levée un pavé droit en perspective cavalière.\n${fig}`;
    if (ask === 'reste') {
      const r = restantes.length;
      return this._6E_q('6G5', 2, {
        title: 'Perspective cavalière : arêtes à tracer',
        statement: `${intro}\n**Combien d'arêtes reste-t-il à tracer pour terminer le dessin ?**`,
        type: 'exact', answer: String(r), placeholder: 'Ex : 5',
        hint1: 'Sur le dessin terminé, toutes les arêtes du pavé droit apparaissent, en traits pleins ou en pointillés : combien un pavé droit a-t-il d\'arêtes ?',
        hint2: 'Compte les traits déjà tracés, y compris ceux en pointillés, puis soustrais.',
        solution: `**Étape 1 :** un pavé droit a $12$ arêtes, et toutes apparaissent sur le dessin terminé.\n**Étape 2 :** on compte $${drawn.length}$ arêtes déjà tracées.\n**Étape 3 :** $12 - ${drawn.length} = ${r}$.\n**Conclusion :** il reste $${r}$ arêtes à tracer : ${liste(restantes)}.`,
        skill: 'Représenter',
        _v: { k: '6G5.cavaliere', ask, dir, names, drawn }
      });
    }
    const aFaire = restantes.filter(estCachee), faites = cachees.filter(i => drawn.includes(i));
    return this._6E_q('6G5', 2, {
      title: 'Perspective cavalière : arêtes cachées',
      statement: `${intro}\n**Parmi les arêtes qui restent à tracer, combien devront être dessinées en pointillés ?**`,
      type: 'exact', answer: String(aFaire.length), placeholder: 'Ex : 2',
      hint1: 'Les arêtes en pointillés sont celles que l\'on ne voit pas : elles partent toutes du sommet caché du pavé droit.',
      hint2: `Le sommet caché est ${S}. Cherche, parmi les arêtes qui en partent, celles qui ne sont pas encore tracées.`,
      solution: `**Étape 1 :** les arêtes cachées sont celles qui partent du sommet caché $${S}$ : ${liste(cachees)}.\n**Étape 2 :** ${faites.length ? `${faites.length > 1 ? 'sont déjà tracées' : 'est déjà tracée'} : ${liste(faites)} ; ` : 'aucune n\'est encore tracée ; '}${aFaire.length > 1 ? 'restent à tracer' : 'reste à tracer'} : ${liste(aFaire)}.\n**Conclusion :** $${aFaire.length}$ ${aFaire.length > 1 ? 'arêtes devront être dessinées' : 'arête devra être dessinée'} en pointillés.`,
      skill: 'Représenter',
      _v: { k: '6G5.cavaliere', ask, dir, names, drawn }
    });
  });
G._6X_origWeight('6G5', 3, 3);
G._6X_add('6G5', 3, function () {
    const flapsTop = this.randInt(0, 3), flapsBot = this.randInt(0, 3);
    const cells = [[0, 1], [1, 1], [2, 1], [3, 1], [flapsTop, 0], [flapsBot, 2]];
    const pairs = [[0, 2], [1, 3], [4, 5]];
    const vals = this.shuffle([[1, 6], [2, 5], [3, 4]]);
    const num = Array(6);
    pairs.forEach(([u, v], i) => { const sw = Math.random() < 0.5; num[u] = vals[i][sw ? 1 : 0]; num[v] = vals[i][sw ? 0 : 1]; });
    const hole = this.randInt(0, 5);
    const texts = num.map((v, i) => (i === hole ? '?' : String(v)));
    const fig = netsSvg([cells], [texts]).replace('Figure 1', 'Patron');
    const opp = pairs.find(p => p.includes(hole)).find(i => i !== hole);
    return this._6E_q('6G5', 3, {
      title: 'Patron d’un dé : face opposée',
      statement: `Sur un dé à six faces, la somme des nombres de deux faces opposées est toujours égale à $7$. Voici un patron de ce dé, où une face n'est pas encore numérotée.\n${fig}\n**Quel nombre faut-il écrire à la place du point d'interrogation ?**`,
      type: 'exact', answer: String(7 - num[opp]), placeholder: 'Ex : 3',
      hint1: 'Plie le patron dans ta tête : dans une bande de quatre carrés, deux carrés séparés par un autre carré deviennent des faces opposées. Les deux carrés hors de la bande sont opposés entre eux.',
      hint2: 'Sur un cube, chaque face a une seule face opposée (parallèle) : les deux ne se touchent pas.',
      solution: `**Étape 1 :** on repère la face opposée à la face « ? » : ${hole >= 4 ? 'les deux carrés situés hors de la bande se replient l\'un en face de l\'autre' : 'dans la bande de quatre carrés, les faces séparées par un carré sont opposées'} ; la face opposée porte le nombre $${num[opp]}$.\n**Étape 2 :** deux faces opposées ont pour somme $7$ : $7 - ${num[opp]} = ${7 - num[opp]}$.\n**Conclusion :** il faut écrire **${7 - num[opp]}**.`,
      skill: 'Représenter',
      _v: { k: '6G5.de', cells, texts }
    });
  });
G._6X_add('6G5', 3, function () {
    const nr = this.randInt(2, 3), nc = this.randInt(2, 4);
    const h = [];
    for (let r = 0; r < nr; r++) { h.push([]); for (let c = 0; c < nc; c++) h[r].push(this.randInt(1, 4)); }
    const ask = this.randChoice(['total', 'face']);
    const s = 30, ox = 30, oy = 22;
    const g = gridBase(nc, nr, s, ox, oy);
    let inner = '';
    for (let r = 0; r < nr; r++) for (let c = 0; c < nc; c++) {
      inner += `<rect x="${g.X(c)}" y="${g.Y(r)}" width="${s}" height="${s}" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.2"/>`;
      inner += G._6svgText(g.X(c) + s / 2, g.Y(r) + s / 2 + 5, String(h[r][c]), { size: 14, weight: '800', fill: '#1e3a8a' });
    }
    inner += G._6svgText(ox + nc * s / 2, oy + nr * s + 22, 'FACE ↑ (on regarde depuis ce côté)', { size: 10, fill: '#dc2626', weight: '800' });
    const fig = this._6svg(nc * s + 2 * ox + 40, nr * s + oy + 34, inner, 260);
    const tot = sum(h.flat());
    const face = [...Array(nc).keys()].map(c => Math.max(...h.map(r => r[c])));
    return this._6E_q('6G5', 3, {
      title: ask === 'total' ? 'Vue de dessus codée : compter les cubes' : 'Vue de dessus codée : vue de face',
      statement: `Voici la vue de dessus d'un assemblage de cubes identiques posé sur une table. Le nombre écrit dans chaque case indique combien de cubes sont empilés à cet endroit.\n${fig}\n**${ask === 'total' ? 'Combien de cubes compte cet assemblage ?' : 'Combien de carrés voit-on sur la vue de face (côté marqué FACE) ?'}**`,
      type: 'exact', answer: String(ask === 'total' ? tot : sum(face)), placeholder: 'Ex : 12',
      hint1: ask === 'total' ? 'Chaque nombre est la hauteur d’une pile : il faut tenir compte de toutes les piles.' : 'Sur la vue de face, chaque colonne de la grille (de gauche à droite) devient une colonne de carrés : seule la pile la plus haute de cette colonne compte.',
      hint2: ask === 'total' ? 'Le nombre de cubes d’un assemblage est la somme des hauteurs de toutes ses piles.' : 'Une vue de face ne montre pas la profondeur : les piles situées les unes derrière les autres se cachent.',
      solution: ask === 'total'
        ? `**Étape 1 :** on additionne les hauteurs ligne par ligne : ${h.map(r => `$${r.join(' + ')} = ${sum(r)}$`).join(' ; ')}.\n**Étape 2 :** $${h.map(r => sum(r)).join(' + ')} = ${tot}$.\n**Conclusion :** l'assemblage compte $${tot}$ cubes.`
        : `**Étape 1 :** pour chaque colonne (de gauche à droite), on garde la plus grande hauteur : $${face.join('$, $')}$.\n**Étape 2 :** $${face.join(' + ')} = ${sum(face)}$.\n**Conclusion :** on voit $${sum(face)}$ carrés sur la vue de face.`,
      skill: 'Représenter',
      _v: { k: '6G5.cotee', h, ask }
    });
  });
G._6X_add('6G5', 3, function () {
    const mode = this.randChoice(['code', 'code', 'iso']), side = this.randChoice(['gauche', 'droite']);
    let h, rows, cols;
    if (mode === 'code') {
      const nr = this.randInt(2, 3), nc = this.randInt(2, 3);
      do {
        h = Array.from({ length: nr }, () => Array.from({ length: nc }, () => this.randInt(1, 4)));
        rows = h.map(r => Math.max(...r));
      } while (rows.join() === rows.slice().reverse().join());
      cols = h[0].map((_, c) => Math.max(...h.map(r => r[c])));
    } else {
      do {
        h = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
        rows = h[0].map((_, j) => Math.max(...h.map(col => col[j])));
        cols = h.map(col => Math.max(...col));
      } while (Math.min(...rows, ...cols) < 1 || rows.join() === rows.slice().reverse().join());
    }
    let fig;
    if (mode === 'code') {
      const s = 30, ox = 30, oy = 22, nr = h.length, nc = h[0].length;
      const g = gridBase(nc, nr, s, ox, oy);
      let inner = '';
      for (let r = 0; r < nr; r++) for (let c = 0; c < nc; c++) {
        inner += `<rect x="${g.X(c)}" y="${g.Y(r)}" width="${s}" height="${s}" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.2"/>`;
        inner += G._6svgText(g.X(c) + s / 2, g.Y(r) + s / 2 + 5, String(h[r][c]), { size: 14, weight: '800', fill: '#1e3a8a' });
      }
      inner += G._6svgText(ox + nc * s / 2, oy + nr * s + 22, 'FACE ↑', { size: 11, fill: '#dc2626', weight: '800' });
      fig = this._6svg(nc * s + 2 * ox, nr * s + oy + 34, inner, 200);
    } else {
      fig = this._6E_iso(h, true);
    }
    const gauche = rows.slice(), droite = rows.slice().reverse();
    const cible = side === 'gauche' ? gauche : droite, miroir = side === 'gauche' ? droite : gauche;
    const cands = [cible, miroir];
    const tryAdd = a => { if (cands.length < 4 && !cands.some(c => c.join() === a.join())) cands.push(a); };
    tryAdd(cols);
    while (cands.length < 4) {
      const v = this.randChoice([cible, miroir]).slice(), i = this.randInt(0, v.length - 1);
      v[i] += v[i] >= 4 ? -1 : (v[i] <= 1 ? 1 : this.randChoice([-1, 1]));
      tryAdd(v);
    }
    const order = this.shuffle(cands), common = Math.max(...order.flat());
    const LET = 'ABCD';
    let inner = '', x = 0;
    order.forEach((c, i) => {
      const v = viewSvg(c, `Vue ${LET[i]}`, 16, common);
      inner += `<g transform="translate(${x},0)">${v.inner}</g>`;
      x += v.w + 14;
    });
    const views = this._6svg(x - 14, 30 + common * 16, inner, 340);
    const correct = `Vue ${LET[order.indexOf(cible)]}`;
    return this._6E_mcq('6G5', 3, {
      title: `Reconnaître la vue de ${side}`,
      statement: `${mode === 'code' ? 'Voici la vue de dessus d\'un assemblage de cubes identiques posé sur une table. Le nombre écrit dans chaque case indique combien de cubes sont empilés à cet endroit.' : 'Voici un assemblage de cubes identiques posé sur une table.'} La gauche et la droite sont celles d'une personne placée du côté marqué FACE.\n${fig}\nVoici quatre dessins.\n${views}\n**Lequel est la vue de ${side} de cet assemblage ?**`,
      placeholder: '',
      hint1: 'La vue de gauche et la vue de droite montrent les rangées, du fond jusqu\'au devant : dans chaque rangée, seule la pile la plus haute compte.',
      hint2: `Place-toi à ${side} de l'assemblage : la rangée de devant se trouve alors ${side === 'gauche' ? 'à ta droite' : 'à ta gauche'}.`,
      solution: `**Étape 1 :** dans chaque rangée, du fond vers le devant, on garde la pile la plus haute : $${rows.join('$, $')}$.\n**Étape 2 :** placé à ${side}, on a la rangée de devant ${side === 'gauche' ? 'à sa droite et le fond à sa gauche' : 'à sa gauche et le fond à sa droite'}. De gauche à droite, les colonnes de la vue de ${side} ont donc pour hauteurs $${cible.join('$, $')}$.\n**Conclusion :** la vue de ${side} est la ${correct.replace('Vue', 'vue')}.`,
      skill: 'Représenter',
      _v: { k: '6G5.vuelat', mode, h, side, cands: order }
    }, correct, LET.split('').map(l => `Vue ${l}`).filter(o => o !== correct));
  });
G._6X_origWeight('6G5', 4, 1);
G._6X_add('6G5', 4, function () {
    let f, s;
    do {
      f = Array.from({ length: this.randInt(2, 4) }, () => this.randInt(1, 4));
      s = Array.from({ length: this.randInt(2, 3) }, () => this.randInt(1, 4));
    } while (Math.max(...f) !== Math.max(...s) || Math.max(...f) < 2);
    const vf = viewSvg(f, 'Vue de face'), vs = viewSvg(s, 'Vue de droite');
    const inner = vf.inner + `<g transform="translate(${vf.w + 24},0)">${vs.inner}</g>`;
    const W = vf.w + 24 + vs.w, H = Math.max(vf.h, vs.h);
    const fig = this._6svg(W, H + 6, inner, 300);
    let max = 0;
    for (const a of f) for (const b of s) max += Math.min(a, b);
    return this._6E_q('6G5', 4, {
      title: 'Nombre maximal de cubes d’après deux vues',
      statement: `Un assemblage de cubes identiques est posé sur une table. Sa vue de dessus est un rectangle plein de $${f.length}$ carrés de large et $${s.length}$ carrés de profondeur (chaque emplacement porte au moins un cube). Voici sa vue de face et sa vue de droite.\n${fig}\n**Quel est le nombre maximal de cubes que peut contenir cet assemblage ?**`,
      type: 'exact', answer: String(max), placeholder: 'Ex : 15',
      hint1: 'Chaque emplacement de la vue de dessus est à la croisée d’une colonne de la vue de face et d’une colonne de la vue de droite : sa pile ne peut dépasser aucune des deux hauteurs.',
      hint2: 'Une vue de face (ou de droite) montre, pour chaque colonne, la hauteur de la pile la plus haute de cette rangée.',
      solution: `**Étape 1 :** pour l'emplacement situé dans la colonne de hauteur $a$ (vue de face) et la rangée de hauteur $b$ (vue de droite), la pile mesure au plus le plus petit des deux nombres.\n**Étape 2 :** on additionne ces maximums :\n${s.map(b => `• rangée de hauteur $${b}$ : $${f.map(a => Math.min(a, b)).join(' + ')} = ${sum(f.map(a => Math.min(a, b)))}$`).join('\n')}\n**Étape 3 :** total $= ${s.map(b => sum(f.map(a => Math.min(a, b)))).join(' + ')} = ${max}$ (et cet assemblage a bien les deux vues demandées).\n**Conclusion :** au maximum $${max}$ cubes.`,
      skill: 'Chercher',
      _v: { k: '6G5.maxvues', f, s }
    });
  });
G._6X_add('6G5', 4, function () {
    const L = this.randInt(2, 15), l = this.randInt(2, 12), hh = this.randInt(2, 10);
    const A = 2 * (L * l + l * hh + L * hh);
    return this._6E_q('6G5', 4, {
      title: 'Aire du patron d’un pavé droit',
      statement: `On découpe dans du carton le patron d'un pavé droit de $${L}$ cm de long, $${l}$ cm de large et $${hh}$ cm de haut (sans languettes de collage). **Quelle est l'aire du patron, en cm² ?**`,
      type: 'exact', answer: String(A), placeholder: 'Ex : 148',
      hint1: 'Le patron est formé des 6 faces du pavé : repère les faces identiques deux à deux et calcule l’aire de chaque sorte de face.',
      hint2: 'Un pavé droit a 6 faces rectangulaires, opposées deux à deux et superposables ; l’aire d’un rectangle est longueur × largeur.',
      solution: `**Étape 1 :** deux faces de $${L}$ cm sur $${l}$ cm : $2 \\times ${L * l} = ${2 * L * l}$ cm².\n**Étape 2 :** deux faces de $${l}$ cm sur $${hh}$ cm : $2 \\times ${l * hh} = ${2 * l * hh}$ cm².\n**Étape 3 :** deux faces de $${L}$ cm sur $${hh}$ cm : $2 \\times ${L * hh} = ${2 * L * hh}$ cm².\n**Conclusion :** aire du patron $= ${2 * L * l} + ${2 * l * hh} + ${2 * L * hh} = ${A}$ cm².`,
      skill: 'Modéliser',
      _v: { k: '6G5.airepatron', L, l, h: hh }
    });
  });
G._6X_add('6G5', 4, function () {
    const n = this.randInt(3, 12);
    const kind = this.randChoice(['pile', 'rangee']);
    const ans = kind === 'pile' ? 4 * n + 1 : 3 * n + 2;
    const h = kind === 'pile' ? [[n]] : Array.from({ length: Math.min(n, 6) }, () => [1]);
    return this._6E_q('6G5', 4, {
      title: kind === 'pile' ? 'Faces visibles d’une tour de cubes' : 'Faces visibles d’une rangée de cubes',
      statement: kind === 'pile'
        ? `On empile $${n}$ cubes identiques les uns sur les autres pour former une tour posée sur une table. On peut tourner autour de la tour. **Combien de faces de petits cubes sont visibles ?** (Les faces collées entre deux cubes et la face posée sur la table ne sont pas visibles.)`
        : `On aligne $${n}$ cubes identiques, côte à côte, sur une table pour former une rangée. On peut tourner autour de la rangée. **Combien de faces de petits cubes sont visibles ?** (Les faces collées entre deux cubes et les faces posées sur la table ne sont pas visibles.)${n <= 6 ? `\n${this._6E_iso(h)}` : ''}`,
      type: 'exact', answer: String(ans), placeholder: 'Ex : 13',
      hint1: 'Commence par de petits cas (1 cube, 2 cubes, 3 cubes) et cherche la régularité, ou compte direction par direction (dessus, devant, derrière, côtés).',
      hint2: 'Un cube a 6 faces. Quand deux cubes sont collés, deux faces (une de chaque cube) deviennent invisibles.',
      solution: kind === 'pile'
        ? `**Étape 1 :** chaque cube montre ses $4$ faces latérales (devant, derrière, gauche, droite) : $4 \\times ${n} = ${4 * n}$ faces.\n**Étape 2 :** on voit en plus la face du dessus du cube le plus haut : $1$ face.\n**Conclusion :** $${4 * n} + 1 = ${ans}$ faces visibles.`
        : `**Étape 1 :** chaque cube montre sa face du dessus, sa face avant et sa face arrière : $3 \\times ${n} = ${3 * n}$ faces.\n**Étape 2 :** on voit aussi les deux faces des extrémités de la rangée : $2$ faces.\n**Conclusion :** $${3 * n} + 2 = ${ans}$ faces visibles.`,
      skill: 'Chercher',
      _v: { k: '6G5.visibles', n, kind }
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
erreur_6G5() {
      const a = rnd(3, 12);
      const [n, objet] = pick([[8, 'sommets'], [6, 'faces']]);
      return {
        type: 'relations', sujet: 'arêtes d\'un cube', intro: `${nom()} construit en fil de fer un cube d'arête $${a}$ cm et cherche la longueur de fil nécessaire.`, fausse: 1,
        lignes: [{ t: `Un cube a $${n}$ arêtes.`, c: `${n} = 12` }, { t: `Chaque arête mesure $${a}$ cm.`, c: `${a} = ${a}` }, { t: `Il faut $${n} \\times ${a} = ${n * a}$ cm de fil.`, c: `${n * a} = ${12 * a}` }],
        pourquoi: `$${n}$, c'est le nombre de ${objet}. Un cube a $12$ arêtes : $4$ en haut, $4$ en bas et $4$ verticales.`,
        correction: `$12 \\times ${a} = ${12 * a}$ cm de fil.`,
        demande: 'Quelle longueur de fil faut-il, en centimètres ?', reponse: 12 * a, cible: `12*${a}`,
        indice: 'Distingue faces, arêtes et sommets.', indice2: 'Compte les arêtes du dessus, celles du dessous, puis celles qui les relient.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6G5"] = "e3afbc";
