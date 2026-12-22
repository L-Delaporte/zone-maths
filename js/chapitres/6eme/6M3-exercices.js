// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6mPaveSvg(Ltxt, ltxt, htxt) {
      const dx = 45, dy = -30;
      let s = `<polygon points="40,60 190,60 190,140 40,140" fill="rgba(124, 58, 237, 0.10)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
      s += `<polygon points="40,60 ${40 + dx},${60 + dy} ${190 + dx},${60 + dy} 190,60" fill="rgba(124, 58, 237, 0.18)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
      s += `<polygon points="190,60 ${190 + dx},${60 + dy} ${190 + dx},${140 + dy} 190,140" fill="rgba(124, 58, 237, 0.25)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
      s += `<line x1="40" y1="140" x2="${40 + dx}" y2="${140 + dy}" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
      s += `<line x1="${40 + dx}" y1="${140 + dy}" x2="${190 + dx}" y2="${140 + dy}" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
      s += `<line x1="${40 + dx}" y1="${140 + dy}" x2="${40 + dx}" y2="${60 + dy}" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
      s += this._6svgText(115, 158, Ltxt);
      s += this._6svgText(34, 104, htxt, { anchor: 'end' });
      s += this._6svgText(222, 138, ltxt, { anchor: 'start' });
      return this._6svg(320, 168, s, 320);
    },
generate6M3(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const T = x => this._6tex(x), X = x => this._6txt(x), A = x => this._6ans(x);
      const mk = (o, sk) => this._6mQ('6M3', t, o, sk);
      const V = { 'L': 1000, 'dm³': 1000, 'cm³': 1, 'mL': 1, 'cL': 10, 'dL': 100, 'm³': 1000000 };
      const tex = u => u.endsWith('³') ? this._6mU(u.slice(0, -1), 3) : this._6mU(u);
      const conv = (decimal) => {
        const pairs = decimal
          ? [['L', 'mL'], ['mL', 'L'], ['cL', 'L'], ['L', 'cL'], ['dL', 'L'], ['L', 'dL'], ['dL', 'mL'], ['mL', 'cL'], ['cL', 'dL']]
          : [['L', 'mL'], ['mL', 'L'], ['L', 'cL'], ['cL', 'L'], ['L', 'dL'], ['dL', 'L'], ['dL', 'cL'], ['cL', 'mL']];
        let from, to, val, res;
        for (let guard = 0; guard < 80; guard++) {
          [from, to] = this.randChoice(pairs);
          if (decimal) val = this._6r(this.randInt(11, 999) / Math.pow(10, this.randInt(0, 2)));
          else val = V[from] >= V[to] ? this.randInt(2, 60) : this.randInt(1, 40) * (V[to] / V[from]);
          res = this._6r(val * V[from] / V[to]);
          const dec = (String(res).split('.')[1] || '').length;
          if (dec <= 3 && res < 1e7 && ![1, 10, 100, 1000].includes(res)) break;
        }
        return mk({
          title: decimal ? 'Contenances (décimaux)' : 'Contenances',
          statement: `Compléter :\n$$${T(val)}${tex(from)} = \\dots${tex(to)}$$\n*(Rappel : $1\\text{ L} = 10\\text{ dL} = 100\\text{ cL} = 1\\,000\\text{ mL}$.)*`,
          type: 'exact', answer: A(res),
          hint1: 'Range les unités dans l\'ordre L, dL, cL, mL : chaque unité vaut 10 fois la suivante.',
          hint2: `Des ${from} aux ${to}, l'unité est ${V[from] > V[to] ? 'plus petite' : 'plus grande'} : le nombre obtenu sera donc ${V[from] > V[to] ? 'plus grand' : 'plus petit'} que $${T(val)}$.`,
          solution: `On utilise $1\\text{ L} = 10\\text{ dL} = 100\\text{ cL} = 1\\,000\\text{ mL}$ :\n$$${T(val)}${tex(from)}${from === 'mL' || to === 'mL' ? '' : ` = ${T(this._6r(val * V[from]))}\\text{ mL}`} = ${T(res)}${tex(to)}$$\nRéponse : **$${T(res)}$** ${to}.`,
          _v: { k: '6M3.conv', val, from, to }
        }, 'Convertir');
      };
      if (t === 1) {
        const st = this.randChoice(['count', 'cube', 'conv']);
        if (st === 'conv') return conv(false);
        if (st === 'count') {
          const a = this.randInt(2, 7), b = this.randInt(2, 6), c = this.randInt(2, 6);
          return mk({
            title: 'Compter des cubes unités',
            statement: `Un pavé droit est construit avec des petits cubes identiques de $1\\text{ cm}^3$ : ${a} cubes dans la longueur, ${b} dans la largeur et ${c} dans la hauteur.\n${this._6mPaveSvg(`${a} cubes`, `${b} cubes`, `${c} cubes`)}\n**Quel est le volume de ce pavé, en cm³ ?**`,
            type: 'exact', answer: String(a * b * c),
            hint1: `Une couche contient ${a} × ${b} cubes.`,
            hint2: `Il y a ${c} couches identiques.`,
            solution: `Une couche : $${a} \\times ${b} = ${a * b}$ cubes. Avec ${c} couches :\n$$${a * b} \\times ${c} = ${a * b * c}\\text{ cubes, soit } ${a * b * c}\\text{ cm}^3$$`,
            _v: { k: '6M3.count', a, b, c }
          });
        }
        const c = this.randInt(2, 10);
        return mk({
          title: 'Un grand cube de petits cubes',
          statement: `Un grand cube plein est construit avec des petits cubes de $1\\text{ cm}^3$ : il y a ${c} petits cubes sur chaque arête.\n**Quel est le volume du grand cube, en cm³ ?**`,
          type: 'exact', answer: String(c * c * c),
          hint1: 'Compte les petits cubes d\'une couche, puis le nombre de couches.',
          hint2: `Une couche est un carré de ${c} rangées de ${c} petits cubes.`,
          solution: `Une couche : $${c} \\times ${c} = ${c * c}$ petits cubes. Il y a ${c} couches :\n$$${c * c} \\times ${c} = ${T(c * c * c)}\\text{ petits cubes, soit } ${T(c * c * c)}\\text{ cm}^3$$`,
          _v: { k: '6M3.cube', c }
        });
      }
      if (t === 2) {
        const st = this.randChoice(['pave', 'conv', 'height']);
        if (st === 'conv') return conv(true);
        if (st === 'pave') {
          const L = this.randInt(3, 15), l = this.randInt(2, 10), h = this.randInt(2, 12);
          return mk({
            title: 'Remplir un pavé avec des cubes',
            statement: `On remplit exactement un pavé droit de $${L}\\text{ cm}$ de long, $${l}\\text{ cm}$ de large et $${h}\\text{ cm}$ de haut avec des cubes de $1\\text{ cm}$ d'arête (figure non à l'échelle).\n${this._6mPaveSvg(`${L} cm`, `${l} cm`, `${h} cm`)}\n**Quel est son volume, en cm³ ?**`,
            type: 'exact', answer: String(L * l * h),
            hint1: 'Imagine le remplissage couche par couche : compte les cubes posés sur le fond, puis le nombre de couches.',
            hint2: `Sur le fond, il y a ${L} rangées de ${l} cubes.`,
            solution: `**Étape 1 :** une couche sur le fond contient $${L} \\times ${l} = ${L * l}$ cubes.\n**Étape 2 :** il y a ${h} couches : $$${L * l} \\times ${h} = ${T(L * l * h)}\\text{ cubes, soit } ${T(L * l * h)}\\text{ cm}^3$$`,
            _v: { k: '6M3.pave', L, l, h }
          });
        }
        const L = this.randInt(3, 15), l = this.randInt(2, 10), h = this.randInt(2, 12);
        const Vol = L * l * h;
        return mk({
          title: 'Retrouver le nombre de couches',
          statement: `Un pavé droit plein est formé de $${T(Vol)}$ cubes de $1\\text{ cm}^3$. Sa couche du bas compte ${L} cubes de long et ${l} cubes de large.\n**Combien de couches ce pavé a-t-il ?**`,
          type: 'exact', answer: String(h), placeholder: 'Ex : 5',
          hint1: 'Calcule d\'abord le nombre de cubes d\'une couche, puis cherche combien de couches il faut pour atteindre le total.',
          hint2: `Une couche contient ${L} × ${l} cubes : cherche par quel nombre la multiplier pour obtenir $${T(Vol)}$.`,
          solution: `**Étape 1 :** une couche contient $${L} \\times ${l} = ${L * l}$ cubes.\n**Étape 2 :** $${L * l} \\times n = ${T(Vol)}$, donc $n = ${T(Vol)} \\div ${L * l} = ${h}$.\nLe pavé a **${h} couches**.`,
          _v: { k: '6M3.height', V: Vol, L, l }
        }, 'Raisonner');
      }
      if (t === 3) {
        const st = this.randChoice(['remove', 'remove', 'aqua', 'pavedec']);
        if (st === 'aqua') {
          const L = 5 * this.randInt(6, 20), l = 5 * this.randInt(4, 10), h = 5 * this.randInt(4, 10);
          const res = this._6r(L * l * h / 1000);
          return mk({
            title: "Pour aller plus loin : contenance d'un aquarium",
            statement: `**Pour aller plus loin** : on admet que $1\\text{ L} = 1\\,000\\text{ cm}^3$.\nUn aquarium a la forme d'un pavé droit de $${L}\\text{ cm}$ de long, $${l}\\text{ cm}$ de large et $${h}\\text{ cm}$ de haut.\n${this._6mPaveSvg(`${L} cm`, `${l} cm`, `${h} cm`)}\n**Quelle est sa contenance, en litres ?**`,
            type: 'exact', answer: A(res),
            hint1: 'Calcule le volume en cm³, puis convertis : 1 L = 1 000 cm³.',
            hint2: `Une couche posée sur le fond contient ${L} × ${l} cubes de $1\\text{ cm}^3$, et il y a ${h} couches.`,
            solution: `**Étape 1 :** $$\\mathcal{V} = ${L} \\times ${l} \\times ${h} = ${T(L * l * h)}\\text{ cm}^3$$\n**Étape 2 :** $1\\text{ L} = 1\\,000\\text{ cm}^3$, donc on divise par $1\\,000$ : $${T(L * l * h)}\\text{ cm}^3 = ${T(res)}\\text{ L}$.\nL'aquarium contient **$${T(res)}\\text{ L}$**.`,
            _v: { k: '6M3.aqua', L, l, h }
          }, 'Modéliser');
        }
        if (st === 'pavedec') {
          const L = this._6r(this.randInt(15, 95) / 10), l = this.randInt(2, 8), h = this.randInt(2, 9);
          const res = this._6r(L * l * h);
          return mk({
            title: "Pour aller plus loin : volume d'un pavé (décimaux)",
            statement: `**Pour aller plus loin** : le volume d'un pavé droit se calcule en multipliant ses trois dimensions, même décimales.\nUn pavé droit mesure $${T(L)}\\text{ m}$ sur $${l}\\text{ m}$ sur $${h}\\text{ m}$.\n**Calculer son volume en m³.**`,
            type: 'exact', answer: A(res),
            hint1: 'Volume = Longueur × largeur × hauteur.',
            hint2: 'Pavé droit : $\\mathcal{V} = L \\times \\ell \\times h$. On peut multiplier dans l\'ordre que l\'on veut : commence par les deux entiers.',
            solution: `$$\\mathcal{V} = ${T(L)} \\times ${l} \\times ${h} = ${T(L)} \\times ${l * h} = ${T(res)}\\text{ m}^3$$`,
            _v: { k: '6M3.pave', L, l, h }
          });
        }
        const a = this.randInt(3, 7), b = this.randInt(2, 5), c = this.randInt(2, 5);
        const r = this.randInt(2, a * b - 1);
        return mk({
          title: 'Assemblage de cubes incomplet',
          statement: `Léa construit un pavé de ${a} cubes de long, ${b} cubes de large et ${c} cubes de haut, avec des cubes de $1\\text{ cm}^3$. Puis elle retire ${r} cubes de la couche du dessus.\n**Quel est le volume du solide obtenu, en cm³ ?**`,
          type: 'exact', answer: String(a * b * c - r),
          hint1: 'Calcule d\'abord le nombre de cubes du pavé complet.',
          hint2: `Une couche contient ${a} × ${b} cubes et il y a ${c} couches ; pense ensuite aux cubes retirés.`,
          solution: `Une couche : $${a} \\times ${b} = ${a * b}$ cubes. Avec ${c} couches : $${a * b} \\times ${c} = ${a * b * c}$ cubes.\nOn retire ${r} cubes : $$${a * b * c} - ${r} = ${a * b * c - r}\\text{ cubes, soit } ${a * b * c - r}\\text{ cm}^3$$`,
          _v: { k: '6M3.remove', a, b, c, r }
        }, 'Raisonner');
      }
      const st = this.randChoice(['fit', 'fit', 'fill', 'level']);
      if (st === 'fill') {
        let L, l, h, Vol, divs;
        do {
          L = this.randInt(4, 12); l = this.randInt(3, 8); h = this.randInt(3, 9);
          Vol = L * l * h;
          divs = [];
          for (let d = 4; d <= 30; d++) if (Vol % d === 0 && Vol / d >= 3) divs.push(d);
        } while (!divs.length);
        const d = this.randChoice(divs);
        return mk({
          title: 'Remplir une cuve',
          statement: `**Pour aller plus loin** : on admet que $1\\text{ dm}^3 = 1\\text{ L}$.\nUne cuve a la forme d'un pavé droit de $${L}\\text{ dm}$ sur $${l}\\text{ dm}$ sur $${h}\\text{ dm}$. Un robinet débite ${d} litres par minute.\n**Combien de minutes faut-il pour remplir la cuve vide ?**`,
          type: 'exact', answer: String(Vol / d),
          hint1: 'Calcule le volume de la cuve en litres, puis cherche combien de minutes il faut au robinet pour le fournir.',
          hint2: 'Pavé droit : $\\mathcal{V} = L \\times \\ell \\times h$ ; $1\\text{ dm}^3 = 1\\text{ L}$.',
          solution: `**Étape 1 :** $\\mathcal{V} = ${L} \\times ${l} \\times ${h} = ${Vol}\\text{ dm}^3 = ${Vol}\\text{ L}$.\n**Étape 2 :** chaque minute, le robinet verse ${d} L : $$${Vol} \\div ${d} = ${Vol / d}$$ Il faut **${Vol / d} minutes** pour remplir la cuve.`,
          _v: { k: '6M3.fill', L, l, h, d }
        }, 'Modéliser');
      }
      if (st === 'fit') {
        const s = this.randChoice([2, 3, 4, 5]);
        const p = this.randInt(2, 6), q2 = this.randInt(2, 5), r = this.randInt(2, 5);
        const L = s * p, l = s * q2, h = s * r;
        return mk({
          title: 'Ranger des cubes dans une boîte',
          statement: `Une boîte en forme de pavé droit mesure intérieurement $${L}\\text{ cm}$ sur $${l}\\text{ cm}$ sur $${h}\\text{ cm}$. On la remplit entièrement de cubes de $${s}\\text{ cm}$ d'arête.\n**Combien de cubes peut-on y ranger ?**`,
          type: 'exact', answer: String(p * q2 * r),
          hint1: `Combien de cubes de ${s} cm tiennent sur la longueur ? sur la largeur ? sur la hauteur ?`,
          hint2: 'Les cubes se rangent en couches : nombre total = (cubes en longueur) × (cubes en largeur) × (cubes en hauteur).',
          solution: `On aligne $${p}$ cubes sur la longueur, $${q2}$ sur la largeur et $${r}$ sur la hauteur :\n$$${p} \\times ${q2} \\times ${r} = ${p * q2 * r}\\text{ cubes}$$`,
          _v: { k: '6M3.fit', L, l, h, s }
        }, 'Raisonner');
      }
      const L = 10 * this.randInt(3, 10), l = 10 * this.randInt(2, 6), hh = this.randInt(5, 30);
      const Vl = this._6r(L * l * hh / 1000);
      return mk({
        title: "Hauteur d'eau dans un aquarium",
        statement: `**Pour aller plus loin** : on admet que $1\\text{ L} = 1\\,000\\text{ cm}^3$.\nLe fond d'un aquarium est un rectangle de $${L}\\text{ cm}$ sur $${l}\\text{ cm}$. On y verse $${T(Vl)}\\text{ L}$ d'eau.\n**À quelle hauteur, en cm, l'eau monte-t-elle ?**`,
        type: 'exact', answer: String(hh),
        hint1: 'Convertis le volume d\'eau en cm³ : 1 L = 1 000 cm³.',
        hint2: 'L\'eau forme un pavé droit : $\\mathcal{V} = (\\text{aire du fond}) \\times h$, donc $h = \\mathcal{V} \\div (\\text{aire du fond})$.',
        solution: `$${T(Vl)}\\text{ L} = ${T(L * l * hh)}\\text{ cm}^3$. Aire du fond : $${L} \\times ${l} = ${T(L * l)}\\text{ cm}^2$.\n$$h = ${T(L * l * hh)} \\div ${T(L * l)} = ${hh}\\text{ cm}$$`,
        _v: { k: '6M3.level', L, l, V: Vl }
      }, 'Modéliser');
    }
});
})();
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
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6M3'];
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
const PRENOMS = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo'];
const ISO_6M3 = 'Il n’y a aucun trou : sous chaque cube visible, la colonne est remplie jusqu’au sol.';
const sumH = h => h.flat().reduce((s, v) => s + v, 0);
const pilesH = h => h.flat().filter(v => v > 0).join(' + ');
const asmQ = (g, t, title, nx, ny, hm) => {
    const h = g._6E_heap(nx, ny, hm), n = sumH(h);
    return g._6mQ('6M3', t, {
      title,
      statement: `Cet assemblage est formé de cubes de $1\\text{ cm}$ d'arête.\n${g._6E_iso(h)}\n${ISO_6M3}\n**Quel est son volume, en cm³ ?**`,
      type: 'exact', answer: String(n), placeholder: 'Ex : 14',
      hint1: 'Compte pile par pile : regarde le nombre de cubes de chaque colonne.',
      hint2: 'Chaque cube a un volume de $1\\text{ cm}^3$ : le volume en cm³ est le nombre total de cubes.',
      solution: `Nombres de cubes des piles : $${pilesH(h)} = ${n}$ cubes.\nChaque cube a un volume de $1\\text{ cm}^3$, donc le volume est **$${n}\\text{ cm}^3$**.`,
      _v: { k: '6M3.asm', h }
    }, 'Représenter');
  };
G._6X_origWeight('6M3', 1, 3);
G._6X_add('6M3', 1, function () {
    const items = [
      ['le volume d\'un dé à jouer', 'cm³', 'un volume'], ['le volume d\'un morceau de sucre', 'cm³', 'un volume'],
      ['le volume d\'une petite gomme', 'cm³', 'un volume'],
      ['la contenance d\'une bouteille d\'eau', 'L', 'une contenance'], ['la contenance d\'un réservoir de voiture', 'L', 'une contenance'],
      ['la contenance d\'une cuillère à café', 'mL', 'une contenance'], ['la contenance d\'une seringue', 'mL', 'une contenance'],
      ['la longueur d\'un crayon', 'cm', 'une longueur'], ['l\'aire d\'une carte postale', 'cm²', 'une aire']
    ];
    const [obj, u, nature] = this.randChoice(items);
    const fmt = x => (x === 'cm³' ? '$\\text{cm}^3$' : x === 'cm²' ? '$\\text{cm}^2$' : `$\\text{${x}}$`);
    const others = { 'cm³': ['cm', 'cm²', 'L'], L: ['cm', 'cm²', 'mL'], mL: ['cm', 'cm²', 'L'], cm: ['cm²', 'cm³', 'L'], 'cm²': ['cm', 'cm³', 'L'] }[u];
    const q = this._6mQ('6M3', 1, {
      title: 'Choisir une unité adaptée',
      statement: `Quelle est l'unité la mieux adaptée pour exprimer **${obj}** ?`,
      hint1: 'Cherche d\'abord ce que l\'on mesure : une longueur, une aire, un volume ou une contenance.',
      hint2: 'Le cm mesure une longueur, le cm² une aire, le cm³ le volume d\'un solide ; le L et le mL mesurent la contenance d\'un récipient.',
      solution: `On mesure ici ${nature}. Compte tenu de la taille de l'objet, l'unité adaptée est **${fmt(u)}**.`,
      _v: { k: '6M3.unite', obj, u }
    }, 'Communiquer');
    return this._6mcq(q, fmt(u), others.map(fmt));
  });
G._6X_add('6M3', 1, function () {
    let A, B;
    do {
      A = [this.randInt(2, 6), this.randInt(2, 5), this.randInt(1, 4)];
      B = [this.randInt(2, 6), this.randInt(2, 5), this.randInt(1, 4)];
    } while (A[0] * A[1] * A[2] === B[0] * B[1] * B[2]);
    const vA = A[0] * A[1] * A[2], vB = B[0] * B[1] * B[2];
    return this._6mQ('6M3', 1, {
      title: 'Comparer deux volumes',
      statement: `Avec des cubes de $1\\text{ cm}^3$, ${this.randChoice(PRENOMS)} construit deux pavés droits :\n• le pavé A : ${A[0]} cubes de long, ${A[1]} de large et ${A[2]} de haut ;\n• le pavé B : ${B[0]} cubes de long, ${B[1]} de large et ${B[2]} de haut.\n**Quelle est la différence entre les deux volumes, en cm³ ?**`,
      type: 'exact', answer: String(Math.abs(vA - vB)), placeholder: 'Ex : 6',
      hint1: 'Calcule le nombre de cubes de chaque pavé (cubes par couche × nombre de couches), puis fais la différence.',
      hint2: `Pavé A : une couche contient ${A[0]} × ${A[1]} cubes, et il y a ${A[2]} couche${A[2] > 1 ? 's' : ''}.`,
      solution: `**Pavé A :** $${A[0]} \\times ${A[1]} \\times ${A[2]} = ${vA}$ cubes, soit $${vA}\\text{ cm}^3$.\n**Pavé B :** $${B[0]} \\times ${B[1]} \\times ${B[2]} = ${vB}$ cubes, soit $${vB}\\text{ cm}^3$.\nDifférence : $${Math.max(vA, vB)} - ${Math.min(vA, vB)} = ${Math.abs(vA - vB)}$. Le pavé ${vA > vB ? 'A' : 'B'} a **$${Math.abs(vA - vB)}\\text{ cm}^3$** de plus.`,
      _v: { k: '6M3.compare', A, B }
    }, 'Calculer');
  });
G._6X_add('6M3', 1, function () {
    return asmQ(this, 1, 'Volume d\'un assemblage de cubes', this.randInt(2, 3), this.randInt(2, 3), 3);
  });
G._6X_add('6M3', 1, function () {
    const wantEq = Math.random() < 0.3;
    let a, b, na, nb, tries = 0;
    do {
      a = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
      b = this._6E_heap(this.randInt(2, 3), this.randInt(2, 3), 3);
      na = sumH(a); nb = sumH(b);
    } while (((wantEq ? na !== nb : na === nb) || JSON.stringify(a) === JSON.stringify(b)) && ++tries < 300);
    const OA = 'L\'assemblage A', OB = 'L\'assemblage B', EQ = 'Ils ont le même volume';
    const correct = na > nb ? OA : na < nb ? OB : EQ;
    const q = this._6mQ('6M3', 1, {
      title: 'Comparer deux assemblages',
      statement: `Ces deux assemblages sont formés de cubes de $1\\text{ cm}$ d'arête.\n**Assemblage A :**\n${this._6E_iso(a)}\n**Assemblage B :**\n${this._6E_iso(b)}\n${ISO_6M3}\n**Lequel a le plus grand volume ?**`,
      hint1: 'Compte les cubes de chaque assemblage, pile par pile.',
      hint2: 'Le volume en cm³ est égal au nombre de cubes : compare les deux totaux.',
      solution: `**Assemblage A :** $${pilesH(a)} = ${na}$ cubes.\n**Assemblage B :** $${pilesH(b)} = ${nb}$ cubes.\n` + (na === nb ? `Les deux contiennent ${na} cubes : **ils ont le même volume**, même si leurs formes sont différentes.` : `$${Math.max(na, nb)} > ${Math.min(na, nb)}$ : **l'assemblage ${na > nb ? 'A' : 'B'}** a le plus grand volume.`),
      _v: { k: '6M3.asmcmp', a, b }
    }, 'Représenter');
    return this._6mcq(q, correct, [OA, OB, EQ, 'On ne peut pas comparer']);
  });
G._6X_add('6M3', 1, function () {
    const n = this.randInt(6, 30), c = this.randInt(2, 9);
    return this._6mQ('6M3', 1, {
      title: 'Compter par couches',
      statement: `Un pavé droit plein est formé de couches identiques de cubes de $1\\text{ cm}^3$. Chaque couche contient ${n} cubes et il y a ${c} couches.\n**Quel est le volume du pavé, en cm³ ?**`,
      type: 'exact', answer: String(n * c), placeholder: 'Ex : 48',
      hint1: 'Toutes les couches contiennent le même nombre de cubes : le nombre total s\'obtient par une multiplication.',
      hint2: `Il faut répéter ${c} fois la couche de ${n} cubes.`,
      solution: `$$${n} \\times ${c} = ${n * c}\\text{ cubes, soit } ${n * c}\\text{ cm}^3$$`,
      _v: { k: '6M3.couche', n, c }
    }, 'Calculer');
  });
G._6X_origWeight('6M3', 2, 3);
G._6X_add('6M3', 2, function () {
    const a = this.randInt(4, 10);
    const V = a * a * a;
    return this._6mQ('6M3', 2, {
      title: "Retrouver l'arête d'un grand cube",
      statement: `Un grand cube plein est formé de $${this._6tex(V)}$ petits cubes de $1\\text{ cm}^3$.\n**Combien de petits cubes y a-t-il sur une arête ?**`,
      type: 'exact', answer: String(a), placeholder: 'Ex : 4',
      hint1: 'Essaie des nombres entiers : $2 \\times 2 \\times 2$, $3 \\times 3 \\times 3$… jusqu\'à retrouver le nombre de petits cubes.',
      hint2: 'Si une arête compte $n$ petits cubes, il y a $n$ couches de $n \\times n$ petits cubes.',
      solution: `On cherche le nombre $n$ de petits cubes sur une arête, tel que $n \\times n \\times n = ${this._6tex(V)}$.\nOr $${a} \\times ${a} \\times ${a} = ${a * a} \\times ${a} = ${this._6tex(V)}$.\nIl y a **${a} petits cubes** sur chaque arête.`,
      _v: { k: '6M3.arete', V }
    }, 'Raisonner');
  });
G._6X_add('6M3', 2, function () {
    const L = this.randChoice([10, 20, 25, 30, 40, 50]), l = this.randChoice([5, 8, 10, 12, 15, 20]), h = this.randChoice([4, 5, 6, 10, 12, 15]);
    const V = L * l * h;
    const res = this._6r(V / 1000);
    if ([1, 3, 1000].includes(res)) return null;
    return this._6mQ('6M3', 2, {
      title: "Pour aller plus loin : contenance d'une boîte en litres",
      statement: `**Pour aller plus loin** : on admet que $1\\text{ L} = 1\\,000\\text{ cm}^3$.\nUne boîte en forme de pavé droit mesure intérieurement $${L}\\text{ cm}$ sur $${l}\\text{ cm}$ sur $${h}\\text{ cm}$.\n**Quelle est sa contenance, en litres ?**`,
      type: 'exact', answer: this._6ans(res), placeholder: 'Ex : 1,5',
      hint1: 'Calcule d\'abord le volume en cm³, puis convertis-le en litres.',
      hint2: `Une couche sur le fond contient ${L} × ${l} cubes de $1\\text{ cm}^3$, et il y a ${h} couches.`,
      solution: `**Étape 1 :** $\\mathcal{V} = ${L} \\times ${l} \\times ${h} = ${this._6tex(V)}\\text{ cm}^3$.\n**Étape 2 :** $1\\text{ L} = 1\\,000\\text{ cm}^3$, donc on divise par $1\\,000$ : $${this._6tex(V)} \\div 1\\,000 = ${this._6tex(res)}$.\nLa boîte contient **$${this._6tex(res)}\\text{ L}$**.`,
      _v: { k: '6M3.boiteL', L, l, h }
    }, 'Calculer');
  });
G._6X_add('6M3', 2, function () {
    return asmQ(this, 2, 'Volume d\'un grand assemblage', this.randInt(3, 4), this.randInt(2, 3), this.randInt(3, 4));
  });
G._6X_add('6M3', 2, function () {
    const nx = this.randInt(2, 3), ny = this.randInt(2, 3), hm = this.randInt(2, 3);
    const P = nx * ny * hm;
    let h, n;
    do {
      h = this._6E_heap(nx, ny, hm).map(r => r.map(v => Math.max(v, 1)));
      h[0][0] = hm;
      n = sumH(h);
    } while (n >= P);
    const ans = P - n;
    return this._6mQ('6M3', 2, {
      title: 'Compléter pour obtenir un pavé',
      statement: `Cet assemblage est formé de cubes de $1\\text{ cm}$ d'arête.\n${this._6E_iso(h)}\n${ISO_6M3}\nOn veut le compléter pour obtenir un pavé droit plein de ${hm} couches, chaque couche contenant ${nx * ny} cubes.\n**Combien de cubes faut-il ajouter ?**`,
      type: 'exact', answer: String(ans), placeholder: 'Ex : 7',
      hint1: 'Calcule le nombre de cubes du pavé complet, puis celui de l\'assemblage, et fais la différence.',
      hint2: `Le pavé complet a ${hm} couches de ${nx * ny} cubes.`,
      solution: `**Étape 1 :** pavé complet : $${nx * ny} \\times ${hm} = ${P}$ cubes.\n**Étape 2 :** assemblage : $${pilesH(h)} = ${n}$ cubes.\n**Étape 3 :** $${P} - ${n} = ${ans}$. Il faut ajouter **${ans} cube${ans > 1 ? 's' : ''}**.`,
      _v: { k: '6M3.completer', h, nx, ny, hm }
    }, 'Raisonner');
  });
G._6X_add('6M3', 2, function () {
    const m = this.randInt(3, 6), p = this.randInt(2, 4);
    const h = [];
    for (let i = 0; i < m; i++) h.push(Array(p).fill(m - i));
    const tr = []; let S = 0;
    for (let k = m; k >= 1; k--) { tr.push(k); S += k; }
    return this._6mQ('6M3', 2, {
      title: 'Les cubes d\'un escalier',
      statement: `Cet escalier est formé de cubes de $1\\text{ cm}$ d'arête : il a ${m} marches et il est large de ${p} cubes.\n${this._6E_iso(h)}\n${ISO_6M3}\n**Quel est son volume, en cm³ ?**`,
      type: 'exact', answer: String(S * p), placeholder: 'Ex : 30',
      hint1: 'Compte les cubes d\'une tranche de l\'escalier vue de côté, puis multiplie par le nombre de tranches.',
      hint2: `Dans une tranche, la colonne la plus haute a ${m} cubes, puis chaque colonne a un cube de moins que la précédente.`,
      solution: `**Étape 1 :** une tranche contient $${tr.join(' + ')} = ${S}$ cubes.\n**Étape 2 :** il y a ${p} tranches : $$${S} \\times ${p} = ${S * p}\\text{ cubes, soit } ${S * p}\\text{ cm}^3$$`,
      _v: { k: '6M3.escalier', m, p }
    }, 'Raisonner');
  });
G._6X_add('6M3', 2, function () {
    const a = this.randInt(2, 6), b = this.randInt(2, 6), c = this.randInt(2, 6), V = a * b * c;
    const key = x => x.slice().sort((p, q) => p - q).join(',');
    const opts = [];
    for (let L = 2; L <= 12; L++) for (let l = 2; l <= L; l++) {
      if (V % (L * l) !== 0) continue;
      const hh = V / (L * l);
      if (hh >= 2 && hh <= 12 && key([L, l, hh]) !== key([a, b, c])) opts.push([L, l, hh]);
    }
    if (!opts.length) return null;
    const [L, l, hh] = this.randChoice(opts);
    return this._6mQ('6M3', 2, {
      title: 'Même nombre de cubes, autre forme',
      statement: `${this.randChoice(PRENOMS)} construit un pavé droit plein avec des cubes de $1\\text{ cm}^3$ : ${a} cubes de long, ${b} de large et ${c} de haut.\nLe pavé est ensuite démonté et tous les cubes sont réutilisés pour construire un autre pavé plein, dont chaque couche compte ${L} cubes de long et ${l} cubes de large.\n**Combien de couches ce nouveau pavé a-t-il ?**`,
      type: 'exact', answer: String(hh), placeholder: 'Ex : 3',
      hint1: 'Le nombre de cubes ne change pas : calcule-le, puis cherche le nombre de couches du nouveau pavé.',
      hint2: `Chaque couche du nouveau pavé contient ${L} × ${l} cubes.`,
      solution: `**Étape 1 :** nombre de cubes : $${a} \\times ${b} \\times ${c} = ${V}$.\n**Étape 2 :** une couche du nouveau pavé : $${L} \\times ${l} = ${L * l}$ cubes.\n**Étape 3 :** $${V} \\div ${L * l} = ${hh}$. Le nouveau pavé a **${hh} couches** : les deux pavés ont le même volume, $${V}\\text{ cm}^3$, avec des formes différentes.`,
      _v: { k: '6M3.memevol', a, b, c, L, l }
    }, 'Raisonner');
  });
G._6X_origWeight('6M3', 3, 3);
G._6X_add('6M3', 3, function () {
    const a = this.randInt(4, 10), b = this.randInt(2, 6), h1 = this.randInt(1, 4);
    const c = this.randInt(1, a - 1), h2 = this.randInt(1, 4);
    const v1 = a * b * h1, v2 = c * b * h2, tot = v1 + v2;
    return this._6mQ('6M3', 3, {
      title: 'Volume d\'un assemblage de deux blocs',
      statement: `Avec des cubes de $1\\text{ cm}$ d'arête, ${this.randChoice(PRENOMS)} construit un solide formé de deux pavés droits posés l'un sur l'autre :\n• en bas, un pavé de ${a} cubes de long, ${b} de large et ${h1} de haut ;\n• au-dessus, un pavé de ${c} cube${c > 1 ? 's' : ''} de long, ${b} de large et ${h2} de haut.\n**Quel est le volume du solide, en cm³ ?**`,
      type: 'exact', answer: String(tot), placeholder: 'Ex : 84',
      hint1: 'Compte les cubes de chaque pavé séparément, puis additionne.',
      hint2: `Pavé du bas : des couches de ${a} × ${b} cubes, et il y a ${h1} couche${h1 > 1 ? 's' : ''}.`,
      solution: `**Étape 1 :** pavé du bas : $${a} \\times ${b} \\times ${h1} = ${v1}$ cubes.\n**Étape 2 :** pavé du haut : $${c} \\times ${b} \\times ${h2} = ${v2}$ cubes.\n**Étape 3 :** $$${v1} + ${v2} = ${tot}\\text{ cubes, soit } ${tot}\\text{ cm}^3$$`,
      _v: { k: '6M3.compose', a, b, h1, c, h2 }
    }, 'Modéliser');
  });
G._6X_add('6M3', 3, function () {
    const verre = this.randChoice([20, 25, 10]);
    const nb = this.randChoice([4, 5, 6, 8, 9, 12, 15, 16, 18, 20, 24, 30]);
    const totCl = verre * nb;
    const V = totCl * 10;
    const choices = [];
    for (const L of [10, 20, 25, 30, 40, 50]) for (const l of [5, 10, 15, 20, 25]) if (V % (L * l) === 0 && V / (L * l) >= 2 && V / (L * l) <= 40) choices.push([L, l, V / (L * l)]);
    if (!choices.length) return null;
    const [L, l, h] = this.randChoice(choices);
    return this._6mQ('6M3', 3, {
      title: 'Pour aller plus loin : remplir des verres',
      statement: `**Pour aller plus loin** : on admet que $1\\text{ cm}^3 = 1\\text{ mL}$.\nUn récipient en forme de pavé droit mesure intérieurement $${L}\\text{ cm}$ sur $${l}\\text{ cm}$ sur $${h}\\text{ cm}$. Il est plein de jus de fruits.\n**Combien de verres de $${verre}\\text{ cL}$ peut-on remplir ?**`,
      type: 'exact', answer: String(nb), placeholder: 'Ex : 12',
      hint1: 'Calcule le volume en cm³, convertis-le en centilitres, puis partage en verres.',
      hint2: '$1\\text{ cm}^3 = 1\\text{ mL}$ et $1\\text{ cL} = 10\\text{ mL}$.',
      solution: `**Étape 1 :** $\\mathcal{V} = ${L} \\times ${l} \\times ${h} = ${this._6tex(V)}\\text{ cm}^3 = ${this._6tex(V)}\\text{ mL}$.\n**Étape 2 :** $${this._6tex(V)}\\text{ mL} = ${this._6tex(totCl)}\\text{ cL}$ (on divise par 10).\n**Étape 3 :** $${this._6tex(totCl)} \\div ${verre} = ${nb}$.\nOn peut remplir **${nb} verres**.`,
      _v: { k: '6M3.verres', L, l, h, verre }
    }, 'Modéliser');
  });
G._6X_add('6M3', 3, function () {
    return asmQ(this, 3, 'Volume d\'un assemblage', this.randInt(3, 4), this.randInt(3, 4), this.randInt(3, 4));
  });
G._6X_add('6M3', 3, function () {
    const n = this.randInt(3, 5), e = this.randInt(2, Math.min(n, 4));
    const h = [];
    for (let i = 0; i < n; i++) { h.push([]); for (let j = 0; j < n; j++) h[i].push(Math.min(e, n - Math.max(i, j))); }
    const cs = []; let tot = 0;
    for (let k = 0; k < e; k++) { cs.push((n - k) * (n - k)); tot += (n - k) * (n - k); }
    return this._6mQ('6M3', 3, {
      title: 'Un empilement de couches carrées',
      statement: `Cet empilement est formé de cubes de $1\\text{ cm}$ d'arête. La couche du bas est un carré de ${n} cubes de côté et chaque couche posée au-dessus a un côté plus court d'un cube. Il y a ${e} couches.\n${this._6E_iso(h)}\n**Quel est son volume, en cm³ ?**`,
      type: 'exact', answer: String(tot), placeholder: 'Ex : 30',
      hint1: 'Calcule le nombre de cubes de chaque couche, en partant du bas, puis additionne.',
      hint2: `La couche du bas contient ${n} × ${n} cubes ; la suivante est un carré de ${n - 1} cubes de côté.`,
      solution: `Couche par couche, en partant du bas : $${cs.join(' + ')} = ${tot}$ cubes.\nLe volume est **$${tot}\\text{ cm}^3$**.`,
      _v: { k: '6M3.pyramide', n, e }
    }, 'Raisonner');
  });
G._6X_add('6M3', 3, function () {
    const a = this.randInt(3, 7), b = this.randInt(2, 5), c = this.randInt(2, 5);
    const r = this.randInt(2, Math.min(a * b - 1, 6));
    const tot = a * b * c, ans = tot - r * c;
    return this._6mQ('6M3', 3, {
      title: 'Retirer des colonnes de cubes',
      statement: `Un pavé droit plein est formé de cubes de $1\\text{ cm}^3$ : ${a} cubes de long, ${b} de large et ${c} de haut. On retire ${r} colonnes entières, chacune allant du haut du pavé jusqu'au sol.\n**Quel est le volume du solide obtenu, en cm³ ?**`,
      type: 'exact', answer: String(ans), placeholder: 'Ex : 36',
      hint1: 'Calcule le nombre de cubes du pavé complet, puis le nombre de cubes retirés.',
      hint2: `Une colonne contient autant de cubes que le pavé a de couches, soit ${c} cubes.`,
      solution: `**Étape 1 :** pavé complet : $${a} \\times ${b} \\times ${c} = ${tot}$ cubes.\n**Étape 2 :** cubes retirés : $${r} \\times ${c} = ${r * c}$.\n**Étape 3 :** $$${tot} - ${r * c} = ${ans}\\text{ cubes, soit } ${ans}\\text{ cm}^3$$`,
      _v: { k: '6M3.trou', a, b, c, r }
    }, 'Raisonner');
  });
G._6X_add('6M3', 3, function () {
    const h = this._6E_heap(3, this.randInt(2, 3), 3), n = sumH(h);
    let p, q, r;
    do { p = this.randInt(3, 5); q = this.randInt(2, 4); r = this.randInt(2, 4); } while (p * q * r - n < 2);
    const ans = p * q * r - n;
    return this._6mQ('6M3', 3, {
      title: 'Comparer un assemblage et un pavé',
      statement: `Voici un assemblage de cubes de $1\\text{ cm}^3$.\n${this._6E_iso(h)}\n${ISO_6M3}\nUn pavé droit plein mesure ${p} cubes de long, ${q} de large et ${r} de haut.\n**De combien de cm³ le volume du pavé dépasse-t-il celui de l'assemblage ?**`,
      type: 'exact', answer: String(ans), placeholder: 'Ex : 12',
      hint1: 'Compte les cubes de chaque solide, puis fais la différence.',
      hint2: `Pavé : une couche contient ${p} × ${q} cubes, et il y a ${r} couches.`,
      solution: `**Assemblage :** $${pilesH(h)} = ${n}$ cubes.\n**Pavé :** $${p} \\times ${q} \\times ${r} = ${p * q * r}$ cubes.\nDifférence : $${p * q * r} - ${n} = ${ans}$. Le pavé a **$${ans}\\text{ cm}^3$** de plus.`,
      _v: { k: '6M3.cmpdiff', h, p, q, r }
    }, 'Raisonner');
  });
G._6X_origWeight('6M3', 4, 3);
G._6X_add('6M3', 4, function () {
    const a = this.randInt(2, 6), k = this.randChoice([2, 3]);
    const V1 = a * a * a, V2 = Math.pow(k * a, 3);
    const ask = this.randChoice(['vol', 'fois']);
    const mot = k === 2 ? 'double' : 'triple';
    return this._6mQ('6M3', 4, {
      title: 'Agrandir un cube',
      statement: `Un cube plein est formé de petits cubes de $1\\text{ cm}^3$, avec ${a} petits cubes sur chaque arête. On construit un second cube avec le ${mot} de petits cubes sur chaque arête.\n` +
        (ask === 'vol' ? '**Quel est le volume du second cube, en cm³ ?**' : '**Par combien le volume a-t-il été multiplié ?**'),
      type: 'exact', answer: String(ask === 'vol' ? V2 : V2 / V1), placeholder: 'Ex : 8',
      hint1: 'Calcule le nouveau nombre de petits cubes sur une arête, puis le nombre de petits cubes des deux solides. Le volume n\'est pas multiplié par le même nombre que l\'arête !',
      hint2: 'Un cube de $n$ petits cubes par arête contient $n$ couches de $n \\times n$ petits cubes.',
      solution: `**Étape 1 :** nouvelle arête : $${k} \\times ${a} = ${k * a}$ petits cubes.\n**Étape 2 :** premier cube : $${a} \\times ${a} \\times ${a} = ${V1}$ petits cubes ; second cube : $${k * a} \\times ${k * a} \\times ${k * a} = ${this._6tex(V2)}$ petits cubes.\n` +
        (ask === 'vol' ? `Le second cube a un volume de **$${this._6tex(V2)}\\text{ cm}^3$**.` : `**Étape 3 :** $${this._6tex(V2)} \\div ${V1} = ${V2 / V1}$ : le volume est multiplié par **${V2 / V1}** ($= ${k} \\times ${k} \\times ${k}$), et non par ${k}.`),
      _v: { k: '6M3.agrandir', a, kf: k, ask }
    }, 'Raisonner');
  });
G._6X_add('6M3', 4, function () {
    const n = this.randInt(3, 7), ask = this.randChoice(['deux', 'une', 'aucune']), k = n - 2;
    const pc = x => `${x} petit${x > 1 ? 's' : ''} cube${x > 1 ? 's' : ''}`;
    const d = {
      deux: {
        q: 'ont exactement deux faces peintes', fin: 'avec exactement deux faces peintes', ans: 12 * k,
        h2: `Ces petits cubes sont sur les arêtes du grand cube, sans les sommets : sur une arête de ${n} petits cubes, on retire ceux des deux extrémités.`,
        sol: `Ils sont sur les arêtes, sans les sommets. Sur une arête, il y en a $${n} - 2 = ${k}$. Le grand cube a $12$ arêtes : $$12 \\times ${k} = ${12 * k}$$`
      },
      une: {
        q: 'ont exactement une face peinte', fin: 'avec exactement une face peinte', ans: 6 * k * k,
        h2: 'Ces petits cubes sont sur les faces du grand cube, sans toucher aucune arête : sur chaque face, on retire le contour.',
        sol: `Ils sont sur les faces, sans toucher aucune arête. Sur chaque face, il reste un carré dont le côté compte $${n} - 2 = ${k}$ petit${k > 1 ? 's' : ''} cube${k > 1 ? 's' : ''}, soit $${k} \\times ${k} = ${k * k}$ par face. Le grand cube a $6$ faces : $$6 \\times ${k * k} = ${6 * k * k}$$`
      },
      aucune: {
        q: 'n\'ont aucune face peinte', fin: 'sans aucune face peinte', ans: k * k * k,
        h2: 'Ces petits cubes sont à l\'intérieur : ils forment un cube plus petit, plus court de deux petits cubes sur chaque arête.',
        sol: `Ils forment un cube intérieur dont l'arête compte $${n} - 2 = ${k}$ petit${k > 1 ? 's' : ''} cube${k > 1 ? 's' : ''} : $$${k} \\times ${k} \\times ${k} = ${k * k * k}$$`
      }
    }[ask];
    return this._6mQ('6M3', 4, {
      title: 'Un grand cube peint',
      statement: `Un grand cube plein est formé de petits cubes de $1\\text{ cm}^3$, avec ${n} petits cubes sur chaque arête. On peint toutes les faces extérieures du grand cube.\n**Combien de petits cubes ${d.q} ?**`,
      type: 'exact', answer: String(d.ans), placeholder: 'Ex : 24',
      hint1: 'Repère où se trouvent ces petits cubes : aux sommets, sur les arêtes, sur les faces ou à l\'intérieur du grand cube.',
      hint2: d.h2,
      solution: `${d.sol}\nIl y a **${pc(d.ans)}** ${d.fin}.`,
      _v: { k: '6M3.peint', n, ask }
    }, 'Raisonner');
  });
G._6X_add('6M3', 4, function () {
    const n = this.randChoice([3, 5, 7, 9]), t = this.randInt(1, 3);
    const N = n * n * n, R = t * n - (t - 1), ans = N - R;
    const txt = t === 1 ? 'un tunnel qui passe' : t === 2 ? 'deux tunnels perpendiculaires qui passent' : 'trois tunnels perpendiculaires deux à deux qui passent';
    return this._6mQ('6M3', 4, {
      title: 'Percer un grand cube',
      statement: `Un grand cube plein est formé de petits cubes de $1\\text{ cm}^3$, avec ${n} petits cubes sur chaque arête. On perce ${txt} par le petit cube central : un tunnel retire une file droite de petits cubes, d'une face du grand cube à la face opposée.\n**Combien de petits cubes reste-t-il ?**`,
      type: 'exact', answer: String(ans), placeholder: 'Ex : 120',
      hint1: t === 1 ? 'Calcule le nombre de petits cubes du grand cube, puis retire ceux de la file.' : 'Calcule le nombre de petits cubes du grand cube, puis ceux qui sont retirés : les tunnels ont en commun le petit cube central, qu\'il ne faut compter qu\'une fois.',
      hint2: `Une file d'une face à la face opposée contient ${n} petits cubes.`,
      solution: `**Étape 1 :** grand cube : $${n} \\times ${n} \\times ${n} = ${this._6tex(N)}$ petits cubes.\n**Étape 2 :** petits cubes retirés : ` + (t === 1 ? `$${n}$.` : `$${Array(t).fill(n).join(' + ')} - ${t - 1} = ${R}$ (le petit cube central n'est compté qu'une fois).`) + `\n**Étape 3 :** $${this._6tex(N)} - ${R} = ${this._6tex(ans)}$. Il reste **${this._6tex(ans)} petits cubes**.`,
      _v: { k: '6M3.tunnel', n, t }
    }, 'Raisonner');
  });
G._6X_add('6M3', 4, function () {
    const m = this.randInt(5, 14), T = m * (m + 1) / 2;
    const liste = Array.from({ length: m }, (_, i) => i + 1).join(' + ');
    return this._6mQ('6M3', 4, {
      title: 'Retrouver le nombre de marches',
      statement: `On construit un escalier avec des cubes de $1\\text{ cm}^3$, en posant côte à côte une colonne de $1$ cube, une colonne de $2$ cubes, une colonne de $3$ cubes, et ainsi de suite. On a utilisé ${T} cubes en tout.\n**Combien de colonnes cet escalier a-t-il ?**`,
      type: 'exact', answer: String(m), placeholder: 'Ex : 6',
      hint1: 'Ajoute les colonnes l\'une après l\'autre : $1 + 2 + 3 + \\dots$ jusqu\'à atteindre le total.',
      hint2: `Note la somme obtenue après chaque nouvelle colonne et arrête-toi quand elle atteint ${T}.`,
      solution: `$$${liste} = ${T}$$\nL'escalier a **${m} colonnes**.`,
      _v: { k: '6M3.escalierInv', T }
    }, 'Raisonner');
  });
G._6X_add('6M3', 4, function () {
    const a = this.randChoice([5, 10]);
    const [L, l] = this.randChoice([[25, 20], [50, 20], [40, 25], [50, 40], [20, 20], [50, 50]]);
    const rise = this._6r(a * a * a / (L * l));
    return this._6mQ('6M3', 4, {
      title: "Plonger un cube dans l'eau",
      statement: `**Pour aller plus loin** : le volume d'un pavé droit est égal à l'aire de son fond multipliée par sa hauteur.\nUn aquarium a un fond rectangulaire de $${L}\\text{ cm}$ sur $${l}\\text{ cm}$ ; il contient de l'eau. On y plonge entièrement un cube plein de $${a}\\text{ cm}$ d'arête (l'eau ne déborde pas).\n**De combien de centimètres le niveau de l'eau monte-t-il ?**`,
      type: 'exact', answer: this._6ans(rise), placeholder: 'Ex : 0,5',
      hint1: "Le cube prend la place d'un volume d'eau égal à son propre volume : cette eau « monte » en formant un pavé de même fond que l'aquarium.",
      hint2: 'Volume d\'un pavé = aire du fond × hauteur, donc hauteur = volume ÷ aire du fond.',
      solution: `**Étape 1 :** volume du cube : $${a} \\times ${a} \\times ${a} = ${this._6tex(a * a * a)}\\text{ cm}^3$.\n**Étape 2 :** aire du fond : $${L} \\times ${l} = ${this._6tex(L * l)}\\text{ cm}^2$.\n**Étape 3 :** l'eau déplacée forme un pavé de hauteur $${this._6tex(a * a * a)} \\div ${this._6tex(L * l)} = ${this._6tex(rise)}$.\nLe niveau monte de **$${this._6tex(rise)}\\text{ cm}$**.`,
      _v: { k: '6M3.immersion', a, L, l }
    }, 'Modéliser');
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
erreur_6M3() {
      const a = rnd(3, 8), b = rnd(2, 6), c = rnd(2, 5), V = a * b * c;
      return {
        type: 'relations', sujet: 'volume et contenance', intro: `Un aquarium a la forme d'un pavé droit de $${a}$ dm sur $${b}$ dm sur $${c}$ dm. ${nom()} cherche sa contenance en litres.`, fausse: 3,
        lignes: [`$${a} \\times ${b} = ${a * b}$`, { t: `Le volume est $${a * b} \\times ${c} = ${V}$ dm³.`, c: `${a * b}*${c} = ${V}` }, { t: `$1$ dm³ $= 10$ L, donc la contenance est $${V * 10}$ L.`, c: `${V * 10} = ${V}` }],
        pourquoi: 'Un cube de $1$ dm de côté contient exactement **un** litre : $1$ dm³ $= 1$ L.',
        correction: `$${V}$ dm³ $= ${V}$ L.`,
        demande: 'Quelle est la contenance, en litres ?', reponse: V, cible: `${a}*${b}*${c}`,
        indice: 'Vérifie la correspondance entre les unités de volume et de contenance.', indice2: 'Pense à une brique de lait : elle tient dans un cube de $10$ cm de côté environ.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6M3"] = "e3afbc";
