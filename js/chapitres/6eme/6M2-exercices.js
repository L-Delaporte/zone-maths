// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6mRectSvg(Ltxt, ltxt, fill = 'rgba(59, 130, 246, 0.10)') {
      let s = `<rect x="40" y="22" width="180" height="90" fill="${fill}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
      s += this._6svgText(130, 134, Ltxt);
      s += this._6svgText(228, 72, ltxt, { anchor: 'start' });
      return this._6svg(300, 145, s, 300);
    },
_6mLShapeSvg(lb) {
      const pts = '40,130 220,130 220,70 150,70 150,25 40,25';
      let s = `<polygon points="${pts}" fill="rgba(16, 185, 129, 0.12)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
      if (lb.bottom) s += this._6svgText(130, 148, lb.bottom);
      if (lb.left) s += this._6svgText(34, 82, lb.left, { anchor: 'end' });
      if (lb.top) s += this._6svgText(95, 17, lb.top);
      if (lb.innerH) s += this._6svgText(185, 63, lb.innerH);
      if (lb.innerV) s += this._6svgText(156, 52, lb.innerV, { anchor: 'start' });
      if (lb.right) s += this._6svgText(226, 104, lb.right, { anchor: 'start' });
      return this._6svg(320, 158, s, 320);
    },
_6mFrameSvg(outerTxt, innerTxt) {
      let s = `<rect x="30" y="20" width="220" height="120" fill="rgba(245, 158, 11, 0.15)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
      s += `<rect x="90" y="50" width="100" height="60" fill="var(--bg-surface, #ffffff)" stroke="var(--text-main, #334155)" stroke-width="1.6" stroke-dasharray="5 3"/>`;
      s += this._6svgText(140, 156, outerTxt);
      s += this._6svgText(140, 84, innerTxt, { size: 11 });
      return this._6svg(280, 165, s, 300);
    },
_6mTriSvg(atxt, btxt) {
      let s = `<polygon points="50,130 230,130 50,30" fill="rgba(239, 68, 68, 0.10)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
      s += `<polyline points="50,116 64,116 64,130" fill="none" stroke="var(--text-main, #334155)" stroke-width="1.4"/>`;
      s += this._6svgText(140, 148, atxt);
      s += this._6svgText(44, 84, btxt, { anchor: 'end' });
      return this._6svg(280, 158, s, 280);
    },
generate6M2(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const U = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
      const T = x => this._6tex(x), X = x => this._6txt(x), A = x => this._6ans(x);
      const mk = (o, sk) => this._6mQ('6M2', t, o, sk);
      const conv = (level) => {
        let from, to, val, res;
        for (let guard = 0; guard < 80; guard++) {
          const i = this.randInt(3, 4), j = i + 1;
          const toSmall = Math.random() < 0.55;
          from = toSmall ? i : j; to = toSmall ? j : i;
          if (level === 1) val = toSmall ? this.randInt(2, 95) : this.randInt(1, 99) * 100;
          else val = this._6r(this.randInt(11, 999) / Math.pow(10, this.randInt(0, 2)));
          res = this._6r(val * Math.pow(100, to - from));
          const dec = (String(res).split('.')[1] || '').length;
          if (dec <= 3 && res < 1e7 && res !== 10 && res !== 100 && val !== 100) break;
        }
        const big = U[Math.min(from, to)], small = U[Math.max(from, to)];
        return mk({
          title: level === 1 ? "Conversion d'aires" : "Conversion d'aires (nombres décimaux)",
          statement: `Compléter la conversion suivante :\n$$${T(val)}${this._6mU(U[from], 2)} = \\dots${this._6mU(U[to], 2)}$$\n*(Donner seulement le nombre.)*`,
          type: 'exact', answer: A(res),
          hint1: `Imagine un carré de $1${this._6mU(big)}$ de côté, pavé par des carrés de $1${this._6mU(small)}$ de côté : combien de rangées, et combien de carreaux dans chaque rangée ?`,
          hint2: `Comme $1${this._6mU(big)} = 10${this._6mU(small)}$, on a $1${this._6mU(big, 2)} = 10 \\times 10${this._6mU(small, 2)}$. Demande-toi si tu passes à une unité plus petite (il en faut davantage) ou plus grande (il en faut moins).`,
          solution: `Comme $1${this._6mU(big, 2)} = 100${this._6mU(small, 2)}$, on ${to > from ? 'multiplie' : 'divise'} par $100$ :\n$$${T(val)}${this._6mU(U[from], 2)} = ${T(res)}${this._6mU(U[to], 2)}$$`,
          _v: { k: '6M2.conv', val, from: U[from], to: U[to] }
        }, 'Convertir');
      };
      if (t === 1) {
        const st = this.randChoice(['rect', 'sq', 'conv']);
        if (st === 'conv') return conv(1);
        const u = this.randChoice(['cm', 'm', 'mm', 'km']);
        if (st === 'rect') {
          const L = this.randInt(4, 20), l = this.randInt(2, L - 1);
          return mk({
            title: "Aire d'un rectangle",
            statement: `Calculer l'aire du rectangle ci-dessous, en ${u}² (figure non à l'échelle).\n${this._6mRectSvg(`${L} ${u}`, `${l} ${u}`)}`,
            type: 'exact', answer: String(L * l),
            hint1: "L'aire d'un rectangle est égale à Longueur × largeur.",
            hint2: 'Rectangle de longueur $L$ et de largeur $\\ell$ : $\\mathcal{A} = L \\times \\ell$, en unités « carrées ».',
            solution: `$$\\mathcal{A} = L \\times \\ell = ${L} \\times ${l} = ${L * l}${this._6mU(u, 2)}$$`,
            _v: { k: '6M2.rect', L, l }
          });
        }
        const c = this.randInt(2, 15);
        return mk({
          title: "Aire d'un carré",
          statement: `Un carré a pour côté $${c}${this._6mU(u)}$.\n**Calculer son aire en ${u}².**`,
          type: 'exact', answer: String(c * c),
          hint1: "L'aire d'un carré est égale à côté × côté.",
          hint2: 'Carré de côté $c$ : $\\mathcal{A} = c \\times c$ ; l\'aire s\'exprime en unités « carrées ».',
          solution: `$$\\mathcal{A} = c \\times c = ${c} \\times ${c} = ${c * c}${this._6mU(u, 2)}$$`,
          _v: { k: '6M2.sq', c }
        });
      }
      if (t === 2) {
        const st = this.randChoice(['conv', 'rectdec', 'side', 'aireperi']);
        if (st === 'conv') return conv(2);
        if (st === 'rectdec') {
          const L = this._6r(this.randInt(15, 99) / 10), l = this.randInt(2, 9);
          const res = this._6r(L * l);
          return mk({
            title: "Aire d'un rectangle (décimaux)",
            statement: `Un rectangle mesure $${T(L)}\\text{ m}$ de longueur et $${l}\\text{ m}$ de largeur.\n**Calculer son aire en m².**`,
            type: 'exact', answer: A(res),
            hint1: "Aire du rectangle = Longueur × largeur.",
            hint2: 'Rectangle : $\\mathcal{A} = L \\times \\ell$. Pour multiplier un décimal par un entier, calcule comme avec des entiers puis place la virgule.',
            solution: `$$\\mathcal{A} = ${T(L)} \\times ${l} = ${T(res)}\\text{ m}^2$$`,
            _v: { k: '6M2.rect', L, l }
          });
        }
        if (st === 'side') {
          const L = this.randInt(6, 25), l = this.randInt(2, L - 1);
          const Ar = L * l;
          return mk({
            title: 'Retrouver une dimension',
            statement: `Un rectangle a une aire de $${Ar}\\text{ cm}^2$ et une longueur de $${L}\\text{ cm}$.\n**Quelle est sa largeur, en cm ?**`,
            type: 'exact', answer: String(l),
            hint1: `On cherche le nombre qui, multiplié par ${L}, donne ${Ar}.`,
            hint2: 'Aire du rectangle : $\\mathcal{A} = L \\times \\ell$ ; un facteur manquant s\'obtient par une division.',
            solution: `$${L} \\times \\ell = ${Ar}$, donc $\\ell = ${Ar} \\div ${L} = ${l}\\text{ cm}$.`,
            _v: { k: '6M2.side', A: Ar, L }
          }, 'Raisonner');
        }
        const L = this.randInt(3, 20), l = this.randInt(2, L);
        const what = this.randChoice(['aire', 'périmètre']);
        const fa = v => `$${v}\\text{ cm}^2$`, fp = v => `$${v}\\text{ cm}$`;
        const area = L * l, per = 2 * (L + l);
        const correct = what === 'aire' ? fa(area) : fp(per);
        const shape = L === l ? `un carré de côté $${L}\\text{ cm}$` : `un rectangle de $${L}\\text{ cm}$ sur $${l}\\text{ cm}$`;
        const q = mk({
          title: 'Ne pas confondre aire et périmètre',
          statement: `On considère ${shape}.\n**${what === 'aire' ? 'Quelle' : 'Quel'} est son ${what} ?**`,
          hint1: "Le périmètre est une longueur (le tour, en cm) ; l'aire mesure la surface (en cm²).",
          hint2: 'Rectangle : périmètre $P = 2 \\times (L + \\ell)$ (en cm) ; aire $\\mathcal{A} = L \\times \\ell$ (en cm²).',
          solution: what === 'aire'
            ? `$$\\mathcal{A} = ${L} \\times ${l} = ${area}\\text{ cm}^2$$ (le périmètre, lui, vaut $${per}\\text{ cm}$).`
            : `$$P = 2 \\times (${L} + ${l}) = ${per}\\text{ cm}$$ (l'aire, elle, vaut $${area}\\text{ cm}^2$).`,
          _v: { k: '6M2.aireperi', L, l, what }
        });
        const distr = what === 'aire' ? [fa(per), fp(area), fa(L + l), fa(2 * L * l)] : [fp(area), fa(per), fp(L + l), fp(2 * L + l)];
        return this._6mcq(q, correct, distr);
      }
      if (t === 3) {
        const st = this.randChoice(['lshape', 'frame', 'mix']);
        if (st === 'lshape') {
          const W = this.randInt(8, 18), H = this.randInt(6, 15);
          const a = this.randInt(2, W - 3), b = this.randInt(2, H - 3);
          const res = W * H - a * b;
          return mk({
            title: "Aire d'une figure composée",
            statement: `Tous les angles de cette figure sont droits (dimensions en cm, figure non à l'échelle).\n${this._6mLShapeSvg({ bottom: `${W} cm`, left: `${H} cm`, innerH: `${a} cm`, innerV: `${b} cm` })}\n**Calculer l'aire de cette figure en cm².**`,
            type: 'exact', answer: String(res),
            hint1: 'La figure est un grand rectangle auquel on a enlevé un petit rectangle dans un coin.',
            hint2: 'Aire par différence : aire de la figure = aire du grand rectangle − aire de la partie enlevée.',
            solution: `Grand rectangle : $${W} \\times ${H} = ${W * H}\\text{ cm}^2$. Rectangle enlevé : $${a} \\times ${b} = ${a * b}\\text{ cm}^2$.\n$$\\mathcal{A} = ${W * H} - ${a * b} = ${res}\\text{ cm}^2$$`,
            _v: { k: '6M2.lshape', W, H, a, b }
          }, 'Raisonner');
        }
        if (st === 'frame') {
          const W = this.randInt(12, 30), H = this.randInt(8, W - 2);
          const w = this.randInt(3, W - 4), h = this.randInt(2, H - 3);
          const res = W * H - w * h;
          return mk({
            title: 'Aire d\'un cadre',
            statement: `Un cadre rectangulaire mesure $${W}\\text{ cm}$ sur $${H}\\text{ cm}$. On découpe en son centre une ouverture rectangulaire de $${w}\\text{ cm}$ sur $${h}\\text{ cm}$.\n${this._6mFrameSvg(`${W} cm × ${H} cm`, `${w} cm × ${h} cm`)}\n**Quelle est l'aire de la partie colorée, en cm² ?**`,
            type: 'exact', answer: String(res),
            hint1: "On calcule l'aire du grand rectangle, puis on retire celle de l'ouverture.",
            hint2: 'Aire par différence : aire colorée = aire du grand rectangle − aire de l\'ouverture, avec $\\mathcal{A} = L \\times \\ell$.',
            solution: `$$\\mathcal{A} = ${W} \\times ${H} - ${w} \\times ${h} = ${W * H} - ${w * h} = ${res}\\text{ cm}^2$$`,
            _v: { k: '6M2.frame', W, H, w, h }
          }, 'Raisonner');
        }
        const Lm = this._6r(this.randInt(11, 39) / 10), lcm = this.randInt(12, 90);
        const res = this._6r(Lm * 100 * lcm);
        return mk({
          title: 'Aire avec des unités différentes',
          statement: `Une planche rectangulaire mesure $${T(Lm)}\\text{ m}$ de long et $${lcm}\\text{ cm}$ de large.\n**Calculer son aire en cm².**`,
          type: 'exact', answer: A(res),
          hint1: 'Exprime d\'abord les deux dimensions dans la même unité : le cm.',
          hint2: 'Rappel : $1\\text{ m} = 100\\text{ cm}$ ; aire du rectangle $\\mathcal{A} = L \\times \\ell$.',
          solution: `$${T(Lm)}\\text{ m} = ${T(this._6r(Lm * 100))}\\text{ cm}$.\n$$\\mathcal{A} = ${T(this._6r(Lm * 100))} \\times ${lcm} = ${T(res)}\\text{ cm}^2$$`,
          _v: { k: '6M2.mix', Lm, lcm }
        }, 'Convertir');
      }
      const st = this.randChoice(['tri', 'paint', 'sameperi', 'tiles']);
      if (st === 'tri') {
        const a = this.randInt(3, 20), b = this.randInt(3, 20);
        const res = this._6r(a * b / 2);
        return mk({
          title: "Défi : aire d'un triangle rectangle (pour aller plus loin)",
          statement: `Le triangle ci-dessous est rectangle ; ses côtés de l'angle droit mesurent $${a}\\text{ cm}$ et $${b}\\text{ cm}$.\n${this._6mTriSvg(`${a} cm`, `${b} cm`)}\n**Calculer son aire en cm².** *(Astuce : c'est la moitié d'un rectangle.)*`,
          type: 'exact', answer: A(res),
          hint1: `Deux triangles identiques à celui-ci forment un rectangle de $${a}\\text{ cm}$ sur $${b}\\text{ cm}$.`,
          hint2: 'Un triangle rectangle est la moitié d\'un rectangle de mêmes dimensions : calcule l\'aire de ce rectangle, puis prends-en la moitié.',
          solution: `Rectangle : $${a} \\times ${b} = ${a * b}\\text{ cm}^2$. Le triangle en est la moitié :\n$$\\mathcal{A} = ${a * b} \\div 2 = ${T(res)}\\text{ cm}^2$$`,
          _v: { k: '6M2.tri', a, b }
        }, 'Raisonner');
      }
      if (st === 'paint') {
        const W = this.randInt(4, 9), H = this.randInt(2, 3);
        const w = this._6r(this.randInt(8, 15) / 10), h = this._6r(this.randInt(8, 12) / 10);
        const c = this.randChoice([2, 3, 4, 5]);
        const area = this._6r(W * H - w * h);
        const pots = Math.ceil(this._6r(area / c) - 1e-9);
        return mk({
          title: 'Peindre un mur',
          statement: `Un mur rectangulaire mesure $${W}\\text{ m}$ sur $${H}\\text{ m}$. Il contient une fenêtre de $${T(w)}\\text{ m}$ sur $${T(h)}\\text{ m}$ qu'on ne peint pas. Un pot de peinture permet de couvrir $${c}\\text{ m}^2$.\n**Combien de pots faut-il acheter au minimum ?**`,
          type: 'exact', answer: String(pots),
          hint1: 'Calcule l\'aire à peindre : aire du mur moins aire de la fenêtre.',
          hint2: 'Aire d\'un rectangle : $L \\times \\ell$. On ne peut acheter qu\'un nombre entier de pots : on arrondit au nombre entier supérieur.',
          solution: `Aire à peindre : $${W} \\times ${H} - ${T(w)} \\times ${T(h)} = ${W * H} - ${T(this._6r(w * h))} = ${T(area)}\\text{ m}^2$.\nNombre de pots : $${T(area)} \\div ${c} \\approx ${T(this._6r(Math.floor(area / c * 100) / 100))}$, donc il faut **${pots} pots**.`,
          _v: { k: '6M2.paint', W, H, w, h, c }
        }, 'Modéliser');
      }
      if (st === 'sameperi') {
        let L, l;
        do { L = this.randInt(5, 24); l = this.randInt(2, L - 1); } while ((L + l) % 2 !== 0);
        const c = (L + l) / 2;
        return mk({
          title: 'Même périmètre, aires différentes',
          statement: `Un rectangle mesure $${L}\\text{ cm}$ sur $${l}\\text{ cm}$. Un carré a le **même périmètre** que ce rectangle.\n**Quelle est l'aire du carré, en cm² ?**`,
          type: 'exact', answer: String(c * c),
          hint1: 'Calcule le périmètre du rectangle, puis déduis-en le côté du carré.',
          hint2: 'Rectangle : $P = 2 \\times (L + \\ell)$. Carré : $P = 4 \\times c$ et $\\mathcal{A} = c \\times c$.',
          solution: `**Étape 1 :** périmètre du rectangle : $2 \\times (${L} + ${l}) = ${2 * (L + l)}\\text{ cm}$.\n**Étape 2 :** le carré a le même périmètre, donc son côté mesure $${2 * (L + l)} \\div 4 = ${c}\\text{ cm}$.\n**Étape 3 :** $$\\mathcal{A} = ${c} \\times ${c} = ${c * c}\\text{ cm}^2$$ L'aire du carré est **$${c * c}\\text{ cm}^2$** (le rectangle n'a que $${L * l}\\text{ cm}^2$ : même périmètre ne veut pas dire même aire).`,
          _v: { k: '6M2.sameperi', L, l }
        }, 'Raisonner');
      }
      const c = this.randChoice([10, 20, 25, 50]);
      const perM = 100 / c;
      const L = this.randInt(2, 8), l = this.randInt(2, 6);
      const n = L * perM * l * perM;
      return mk({
        title: 'Carreler une pièce',
        statement: `Le sol d'une pièce rectangulaire mesure $${L}\\text{ m}$ sur $${l}\\text{ m}$. On le recouvre de carreaux carrés de $${c}\\text{ cm}$ de côté, sans découpe.\n**Combien de carreaux faut-il ?**`,
        type: 'exact', answer: String(n),
        hint1: 'Cherche combien de carreaux on peut aligner sur un mètre, puis sur la longueur et sur la largeur de la pièce.',
        hint2: 'Rappel : un mètre vaut cent centimètres. Les carreaux forment des rangées : nombre total = nombre de rangées × nombre de carreaux par rangée.',
        solution: `**Étape 1 :** on convertit : $${L}\\text{ m} = ${L * 100}\\text{ cm}$ et $${l}\\text{ m} = ${l * 100}\\text{ cm}$.\n**Étape 2 :** sur la longueur : $${L * 100} \\div ${c} = ${L * perM}$ carreaux ; sur la largeur : $${l * 100} \\div ${c} = ${l * perM}$ carreaux.\n**Étape 3 :** $$${L * perM} \\times ${l * perM} = ${n}\\text{ carreaux}$$ Il faut **${n} carreaux**.`,
        _v: { k: '6M2.tiles', L, l, c }
      }, 'Modéliser');
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6M2'];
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
const gridHeights = (g) => {
    let hs;
    do {
      const n = g.randInt(3, 6);
      hs = [];
      for (let i = 0; i < n; i++) hs.push(g.randInt(1, 4));
    } while (new Set(hs).size < 2);
    return hs;
  };
const gridSvg = (g, hs) => {
    const c = 24, n = hs.length, hm = Math.max(...hs);
    const nx = n + 2, ny = hm + 2;
    let s = '';
    for (let i = 0; i <= nx; i++) s += `<line x1="${i * c}" y1="0" x2="${i * c}" y2="${ny * c}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
    for (let j = 0; j <= ny; j++) s += `<line x1="0" y1="${j * c}" x2="${nx * c}" y2="${j * c}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
    hs.forEach((h, i) => {
      for (let k = 0; k < h; k++) {
        s += `<rect x="${(i + 1) * c}" y="${(ny - 1 - (k + 1)) * c}" width="${c}" height="${c}" fill="rgba(37, 99, 235, 0.35)" stroke="#1e3a8a" stroke-width="1.4"/>`;
      }
    });
    return g._6svg(nx * c, ny * c, s, 260);
  };
G._6X_origWeight('6M2', 1, 3);
G._6X_add('6M2', 1, function () {
    const hs = gridHeights(this);
    const area = hs.reduce((a, b) => a + b, 0);
    return this._6mQ('6M2', 1, {
      title: 'Aire par comptage de carreaux',
      statement: `Sur le quadrillage ci-dessous, chaque carreau a une aire de $1\\text{ cm}^2$.\n${gridSvg(this, hs)}**Quelle est l'aire de la figure colorée, en cm² ?**`,
      type: 'exact', answer: String(area), placeholder: 'Ex : 12',
      hint1: 'Compte les carreaux colonne par colonne, puis additionne.',
      hint2: "L'aire mesure la surface : c'est le nombre de carreaux unités recouverts par la figure (et non le nombre de côtés du contour).",
      solution: `On compte les carreaux colonne par colonne : $${hs.join(' + ')} = ${area}$.\nLa figure recouvre ${area} carreaux de $1\\text{ cm}^2$ : son aire est **$${area}\\text{ cm}^2$**.`,
      _v: { k: '6M2.gridaire', hs }
    }, 'Calculer');
  });
G._6X_add('6M2', 1, function () {
    const items = [
      ['la surface d\'un terrain de football', 'm²'], ['la surface d\'une page de cahier', 'cm²'],
      ['la surface de la tête d\'une épingle', 'mm²'], ['la surface d\'une région française', 'km²'],
      ['la surface d\'une carte à jouer', 'cm²'],
      ['le tour d\'un jardin', 'm'], ['la superficie d\'un appartement', 'm²']
    ];
    const [obj, u] = this.randChoice(items);
    const all = ['m²', 'cm²', 'mm²', 'km²', 'm'];
    const fmt = x => (x.includes('²') ? `$\\text{${x.replace('²', '')}}^2$` : `$\\text{${x}}$`);
    const q = this._6mQ('6M2', 1, {
      title: 'Choisir une unité adaptée',
      statement: `Quelle est l'unité la mieux adaptée pour exprimer **${obj}** ?`,
      hint1: 'Demande-toi d\'abord s\'il s\'agit d\'une aire (une surface) ou d\'une longueur (un contour), puis estime l\'ordre de grandeur.',
      hint2: 'Une aire s\'exprime dans une unité « carrée » (mm², cm², m², km²) ; une longueur dans une unité simple (mm, cm, m, km).',
      solution: u === 'm'
        ? `Le tour d'un jardin est une **longueur** (un périmètre) : on l'exprime en mètres, donc **${fmt(u)}**.`
        : `Il s'agit d'une **aire**, donc d'une unité « carrée ». Compte tenu de la taille de l'objet, l'unité adaptée est **${fmt(u)}**.`,
      _v: { k: '6M2.unite', obj, u }
    }, 'Communiquer');
    const opts = this.shuffle(all.filter(x => x !== u)).slice(0, 3).map(fmt);
    return this._6mcq(q, fmt(u), opts);
  });
G._6X_add('6M2', 1, function () {
    const want = this.randChoice(['A', 'B', 'egal']);
    const tot = hs => hs.reduce((s, x) => s + x, 0);
    let hsA, hsB, a, b;
    do {
      hsA = gridHeights(this); hsB = gridHeights(this);
      a = tot(hsA); b = tot(hsB);
    } while (hsA.join() === hsB.join() || (want === 'egal' ? a !== b : want === 'A' ? a <= b : a >= b));
    const c = 20, gap = 2, hm = Math.max(...hsA, ...hsB), nA = hsA.length, nB = hsB.length;
    const nx = nA + nB + gap + 2, ny = hm + 2;
    let s = '';
    for (let i = 0; i <= nx; i++) s += `<line x1="${i * c}" y1="0" x2="${i * c}" y2="${ny * c}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
    for (let j = 0; j <= ny; j++) s += `<line x1="0" y1="${j * c}" x2="${nx * c}" y2="${j * c}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
    const draw = (hs, ox, col, edge) => hs.forEach((h, i) => {
      for (let k = 0; k < h; k++) s += `<rect x="${(ox + i) * c}" y="${(ny - 1 - (k + 1)) * c}" width="${c}" height="${c}" fill="${col}" stroke="${edge}" stroke-width="1.4"/>`;
    });
    draw(hsA, 1, 'rgba(37, 99, 235, 0.35)', '#1e3a8a');
    draw(hsB, nA + 1 + gap, 'rgba(16, 185, 129, 0.35)', '#065f46');
    s += this._6svgText((1 + nA / 2) * c, ny * c - 5, 'A', { size: 13, weight: '800' });
    s += this._6svgText((nA + 1 + gap + nB / 2) * c, ny * c - 5, 'B', { size: 13, weight: '800' });
    const fig = this._6svg(nx * c, ny * c, s, 320);
    const opts = ['la figure $A$', 'la figure $B$', 'les deux figures ont la même aire'];
    const correct = want === 'A' ? opts[0] : want === 'B' ? opts[1] : opts[2];
    const q = this._6mQ('6M2', 1, {
      title: 'Comparer deux aires en comptant les carreaux',
      statement: `Les figures $A$ et $B$ sont dessinées sur le même quadrillage.\n${fig}**Laquelle a la plus grande aire ?**`,
      hint1: 'Compte les carreaux recouverts par chaque figure, puis compare les deux nombres.',
      hint2: 'Deux figures recouvrant le même nombre de carreaux identiques ont la même aire, même si leurs formes sont différentes.',
      solution: `On compte les carreaux, colonne par colonne.\n• Figure $A$ : $${hsA.join(' + ')} = ${a}$ carreaux.\n• Figure $B$ : $${hsB.join(' + ')} = ${b}$ carreaux.\n${want === 'egal' ? `Les deux figures recouvrent le même nombre de carreaux : **elles ont la même aire**.` : `Comme $${Math.max(a, b)} > ${Math.min(a, b)}$, c'est **la figure $${want}$** qui a la plus grande aire.`}`,
      _v: { k: '6M2.cmppav', hsA, hsB }
    }, 'Raisonner');
    return this._6mcq(q, correct, opts.filter(o => o !== correct));
  });
G._6X_origWeight('6M2', 2, 4);
G._6X_add('6M2', 2, function () {
    const same = Math.random() < 0.35;
    let w, h, c;
    do { w = this.randInt(4, 9); h = this.randInt(1, 4); c = this.randInt(Math.ceil(w / 2), w - 1); } while ((h === w - c) !== same);
    const u = 20, nx = w + c + 4, ny = 2 * h + 2;
    const X0 = (w + 3) * u, yB = (2 * h + 1) * u, yM = yB - h * u, yT = yB - 2 * h * u;
    let s = '';
    for (let i = 0; i <= nx; i++) s += `<line x1="${i * u}" y1="0" x2="${i * u}" y2="${ny * u}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
    for (let j = 0; j <= ny; j++) s += `<line x1="0" y1="${j * u}" x2="${nx * u}" y2="${j * u}" stroke="var(--border-color, #cbd5e1)" stroke-width="1"/>`;
    const blue = 'rgba(37, 99, 235, 0.35)', green = 'rgba(16, 185, 129, 0.35)', ink = 'var(--text-main, #334155)';
    s += `<rect x="${u}" y="${yM}" width="${c * u}" height="${h * u}" fill="${blue}"/><rect x="${(1 + c) * u}" y="${yM}" width="${(w - c) * u}" height="${h * u}" fill="${green}"/>`;
    s += `<rect x="${u}" y="${yM}" width="${w * u}" height="${h * u}" fill="none" stroke="${ink}" stroke-width="2"/>`;
    s += `<line x1="${(1 + c) * u}" y1="${yM}" x2="${(1 + c) * u}" y2="${yB}" stroke="${ink}" stroke-width="1.8" stroke-dasharray="5 4"/>`;
    s += `<rect x="${X0}" y="${yM}" width="${c * u}" height="${h * u}" fill="${blue}"/><rect x="${X0}" y="${yT}" width="${(w - c) * u}" height="${h * u}" fill="${green}"/>`;
    s += `<polygon points="${X0},${yT} ${X0 + (w - c) * u},${yT} ${X0 + (w - c) * u},${yM} ${X0 + c * u},${yM} ${X0 + c * u},${yB} ${X0},${yB}" fill="none" stroke="${ink}" stroke-width="2"/>`;
    s += `<line x1="${X0}" y1="${yM}" x2="${X0 + (w - c) * u}" y2="${yM}" stroke="${ink}" stroke-width="1.8" stroke-dasharray="5 4"/>`;
    s += this._6svgText((1 + w / 2) * u, ny * u - 5, 'Figure 1', { size: 13, weight: '700' });
    s += this._6svgText(X0 + c * u / 2, ny * u - 5, 'Figure 2', { size: 13, weight: '700' });
    const fig = this._6svg(nx * u, ny * u, s, 360);
    const OK_SAME = 'elle a la même aire et le même périmètre', OK_DIFF = 'elle a la même aire, mais un périmètre différent';
    const correct = same ? OK_SAME : OK_DIFF;
    const p1 = 2 * (w + h), p2 = 2 * c + 4 * h;
    const sides = [w - c, h, 2 * c - w, h, c, 2 * h].filter(x => x > 0);
    const q = this._6mQ('6M2', 2, {
      title: 'Découper et recoller : aire et périmètre',
      statement: `La figure 2 est obtenue en découpant la figure 1 le long du pointillé, puis en recollant les deux morceaux sans trou ni chevauchement.\n${fig}**Que peut-on dire de la figure 2 par rapport à la figure 1 ?**`,
      hint1: 'Les morceaux sont les mêmes : demande-toi ce que cela entraîne pour la surface, puis compte les côtés de carreaux sur le contour de chaque figure.',
      hint2: 'Découper et recoller sans trou ni chevauchement ne change pas l\'aire ; le périmètre, lui, peut changer : fais le tour de chaque figure.',
      solution: `**Aire :** les deux figures sont formées des mêmes morceaux, recollés sans trou ni chevauchement, donc elles ont la même aire ($${w * h}$ carreaux).\n**Périmètre**, en côtés de carreau :\n• Figure 1 : $2 \\times (${w} + ${h}) = ${p1}$.\n• Figure 2, en faisant le tour du contour : $${sides.join(' + ')} = ${p2}$.\n**Conclusion :** ${same ? `les deux périmètres sont égaux : la figure 2 a **la même aire et le même périmètre**.` : `$${p1} \\neq ${p2}$ : la figure 2 a **la même aire, mais un périmètre différent**.`}`,
      _v: { k: '6M2.recolle', w, h, c }
    }, 'Raisonner');
    return this._6mcq(q, correct, this.shuffle([same ? OK_DIFF : OK_SAME, 'elle a une aire différente, mais le même périmètre', 'elle a une aire et un périmètre différents']));
  });
G._6X_add('6M2', 2, function () {
    let a, b, c;
    do {
      a = this.randInt(2, 15); b = this.randInt(1, a - 1); c = this.randInt(2, 12);
    } while (c * c === a * b && 2 * c === a + b || 2 * c === a + b && Math.random() < 0.7);
    const ask = this.randChoice(['aire', 'périmètre']);
    const vR = ask === 'aire' ? a * b : 2 * (a + b), vC = ask === 'aire' ? c * c : 4 * c;
    const opts = ['le rectangle', 'le carré', 'ils sont égaux'];
    const correct = vR > vC ? opts[0] : vR < vC ? opts[1] : opts[2];
    const u = ask === 'aire' ? '\\text{ cm}^2' : '\\text{ cm}';
    const q = this._6mQ('6M2', 2, {
      title: 'Comparer les aires ou les périmètres de deux figures',
      statement: `Un rectangle mesure $${a}\\text{ cm}$ sur $${b}\\text{ cm}$. Un carré a pour côté $${c}\\text{ cm}$.\n**Laquelle de ces deux figures a ${ask === 'aire' ? 'la plus grande aire' : 'le plus grand périmètre'} ?**`,
      hint1: `Calcule ${ask === 'aire' ? "l'aire" : 'le périmètre'} de chaque figure, puis compare les deux nombres.`,
      hint2: ask === 'aire' ? 'Aire du rectangle : $L \\times \\ell$ ; aire du carré : $c \\times c$.' : 'Périmètre du rectangle : $2 \\times (L + \\ell)$ ; périmètre du carré : $4 \\times c$.',
      solution: `**Rectangle :** ${ask === 'aire' ? `$${a} \\times ${b} = ${vR}${u}$` : `$2 \\times (${a} + ${b}) = ${vR}${u}$`}.\n` +
        `**Carré :** ${ask === 'aire' ? `$${c} \\times ${c} = ${vC}${u}$` : `$4 \\times ${c} = ${vC}${u}$`}.\n` +
        `On compare $${vR}$ et $${vC}$ : la réponse est **${correct}**.\n*(Attention : une figure peut avoir la plus grande aire sans avoir le plus grand périmètre.)*`,
      _v: { k: '6M2.cmpfig', a, b, c, ask }
    }, 'Raisonner');
    return this._6mcq(q, correct, opts.filter(o => o !== correct));
  });
G._6X_add('6M2', 2, function () {
    const c = this.randInt(3, 25);
    const P = 4 * c;
    return this._6mQ('6M2', 2, {
      title: "Du périmètre à l'aire d'un carré",
      statement: `Un carré a un périmètre de $${P}\\text{ cm}$.\n**Quelle est son aire, en cm² ?**`,
      type: 'exact', answer: String(c * c), placeholder: 'Ex : 49',
      hint1: "On ne peut pas calculer l'aire directement : cherche d'abord la longueur du côté.",
      hint2: 'Carré de côté $c$ : périmètre $P = 4 \\times c$ et aire $\\mathcal{A} = c \\times c$.',
      solution: `**Étape 1 :** $P = 4 \\times c$, donc $c = ${P} \\div 4 = ${c}\\text{ cm}$.\n**Étape 2 :** $$\\mathcal{A} = ${c} \\times ${c} = ${c * c}\\text{ cm}^2$$\nL'aire du carré est **$${c * c}\\text{ cm}^2$**.`,
      _v: { k: '6M2.per2aire', P }
    }, 'Calculer');
  });
G._6X_origWeight('6M2', 3, 4);
G._6X_add('6M2', 3, function () {
    let w, h;
    do {
      w = [this.randInt(2, 6), this.randInt(2, 6), this.randInt(2, 6)];
      h = [this.randInt(6, 12), this.randInt(4, 9), this.randInt(2, 6)];
    } while (!(h[0] > h[1] && h[1] > h[2]) || w[0] + w[1] + w[2] > 14);
    const areas = [w[0] * h[0], w[1] * h[1], w[2] * h[2]];
    const tot = areas[0] + areas[1] + areas[2];
    const sw = w[0] + w[1] + w[2], sx = 260 / sw, sy = 120 / h[0], x0 = 14, yB = 134;
    const r = v => Math.round(v * 10) / 10;
    const X = [x0, r(x0 + w[0] * sx), r(x0 + (w[0] + w[1]) * sx), r(x0 + sw * sx)];
    const Y = [r(yB - h[0] * sy), r(yB - h[1] * sy), r(yB - h[2] * sy)];
    const ink = 'var(--text-main, #334155)';
    let s = `<polygon points="${X[0]},${yB} ${X[0]},${Y[0]} ${X[1]},${Y[0]} ${X[1]},${Y[1]} ${X[2]},${Y[1]} ${X[2]},${Y[2]} ${X[3]},${Y[2]} ${X[3]},${yB}" fill="rgba(16, 185, 129, 0.15)" stroke="${ink}" stroke-width="2"/>`;
    s += `<line x1="${X[1]}" y1="${Y[1]}" x2="${X[1]}" y2="${yB}" stroke="${ink}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    s += `<line x1="${X[2]}" y1="${Y[2]}" x2="${X[2]}" y2="${yB}" stroke="${ink}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    for (let i = 0; i < 3; i++) {
      const mx = r((X[i] + X[i + 1]) / 2);
      s += this._6svgText(mx, yB + 16, `${w[i]} cm`);
      s += this._6svgText(mx, r((Y[i] + yB) / 2) + 4, `${h[i]} cm`);
    }
    const fig = this._6svg(290, 156, s, 340);
    return this._6mQ('6M2', 3, {
      title: 'Aire d’une figure découpée en rectangles',
      statement: `Tous les angles de cette figure sont droits (figure non à l'échelle). Les pointillés la partagent en trois rectangles : la largeur de chacun est indiquée en dessous, sa hauteur à l'intérieur.\n${fig}**Calculer l'aire de cette figure en cm².**`,
      type: 'exact', answer: String(tot), placeholder: 'Ex : 86',
      hint1: 'Calcule séparément l\'aire de chacun des trois rectangles, puis additionne.',
      hint2: 'Pour chaque rectangle, multiplie la largeur indiquée en dessous par la hauteur indiquée à l\'intérieur. Commence par le rectangle de gauche.',
      solution: `**Étape 1 :** rectangle de gauche : $${w[0]} \\times ${h[0]} = ${areas[0]}\\text{ cm}^2$.\n**Étape 2 :** rectangle du milieu : $${w[1]} \\times ${h[1]} = ${areas[1]}\\text{ cm}^2$.\n**Étape 3 :** rectangle de droite : $${w[2]} \\times ${h[2]} = ${areas[2]}\\text{ cm}^2$.\n**Conclusion :** $$\\mathcal{A} = ${areas[0]} + ${areas[1]} + ${areas[2]} = ${tot}\\text{ cm}^2$$`,
      _v: { k: '6M2.decoupe', w, h }
    }, 'Modéliser');
  });
G._6X_add('6M2', 3, function () {
    let a, b, h;
    do { a = this.randInt(3, 14); b = this.randInt(2, 10); h = this.randInt(2, 10); } while ((b * h) % 2 !== 0);
    const rect = a * h, tri = b * h / 2, tot = rect + tri;
    const sc = 160 / (a + b), x0 = 30, y0 = 20, H = Math.max(40, h * sc), y1 = y0 + H;
    const xa = x0 + a * sc, xb = x0 + (a + b) * sc;
    let s = `<polygon points="${x0},${y0} ${xa},${y0} ${xb},${y1} ${x0},${y1}" fill="rgba(16, 185, 129, 0.15)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
    s += `<line x1="${xa}" y1="${y0}" x2="${xa}" y2="${y1}" stroke="var(--text-muted, #64748b)" stroke-dasharray="4 3"/>`;
    s += `<polyline points="${x0},${y1 - 10} ${x0 + 10},${y1 - 10} ${x0 + 10},${y1}" fill="none" stroke="var(--text-main, #334155)" stroke-width="1.2"/>`;
    s += `<polyline points="${x0},${y0 + 10} ${x0 + 10},${y0 + 10} ${x0 + 10},${y0}" fill="none" stroke="var(--text-main, #334155)" stroke-width="1.2"/>`;
    s += this._6svgText((x0 + xa) / 2, y0 - 6, `${a} cm`);
    s += this._6svgText((x0 + xb) / 2, y1 + 16, `${a + b} cm`);
    s += this._6svgText(x0 - 6, (y0 + y1) / 2 + 4, `${h} cm`, { anchor: 'end' });
    const fig = this._6svg(240, Math.round(y1 + 26), s, 300);
    return this._6mQ('6M2', 3, {
      title: 'Pour aller plus loin : aire par découpage en rectangle et triangle rectangle',
      statement: `La figure ci-dessous a deux angles droits (dimensions en cm, figure non à l'échelle). Le pointillé la partage en un rectangle et un triangle rectangle.\n${fig}**Calculer l'aire de cette figure en cm².**`,
      type: 'exact', answer: this._6ans(tot),
      hint1: 'Calcule séparément l\'aire du rectangle et celle du triangle rectangle (cherche d\'abord la base du triangle), puis additionne.',
      hint2: 'Une diagonale coupe un rectangle en deux triangles rectangles identiques : le triangle est la moitié d\'un rectangle dont tu peux calculer l\'aire.',
      solution: `**Étape 1 (rectangle) :** $${a} \\times ${h} = ${rect}\\text{ cm}^2$.\n` +
        `**Étape 2 (triangle rectangle) :** sa base mesure $${a + b} - ${a} = ${b}\\text{ cm}$ et sa hauteur $${h}\\text{ cm}$ ; c'est la moitié d'un rectangle de $${b}\\text{ cm}$ sur $${h}\\text{ cm}$ : $${b} \\times ${h} \\div 2 = ${this._6tex(tri)}\\text{ cm}^2$.\n` +
        `**Étape 3 :** $$\\mathcal{A} = ${rect} + ${this._6tex(tri)} = ${this._6tex(tot)}\\text{ cm}^2$$`,
      _v: { k: '6M2.trapeze', a, b, h }
    }, 'Modéliser');
  });
const Hr = m => G._6mHour(m), D = m => G._6mDur(m);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6M2() {
      const a = rnd(3, 9), b = 2 * rnd(2, 6);
      if (a * b === 2 * (a + b)) return this.erreur_6M2();
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'aire d\'un triangle rectangle', intro: `**Pour aller plus loin** (non exigible en 6e).\n\nLes côtés de l'angle droit d'un triangle rectangle mesurent $${a}$ cm et $${b}$ cm. ${nom()} calcule son aire.`, fausse: 2,
          lignes: [{ t: `Le rectangle de côtés $${a}$ cm et $${b}$ cm a pour aire $${a} \\times ${b} = ${a * b}$ cm².`, c: `${a}*${b} = ${a * b}` }, { t: `Le triangle a la même aire que ce rectangle : $${a * b}$ cm².`, c: `${a * b} = ${a * b / 2}` }],
          pourquoi: 'La diagonale partage le rectangle en **deux** triangles superposables : le triangle en est la moitié.',
          correction: `$${a * b} \\div 2 = ${a * b / 2}$ cm².`,
          demande: 'Quelle est l\'aire du triangle, en cm² ?', reponse: a * b / 2, cible: `${a}*${b}/2`,
          indice: 'Dessine le rectangle et trace une diagonale.', indice2: 'Combien de triangles rectangles identiques forment le rectangle ?'
        };
      }
      return {
        type: 'relations', sujet: 'aire ou périmètre', intro: `Un rectangle mesure $${a}$ cm sur $${b}$ cm. ${nom()} calcule son périmètre, puis son aire.`, fausse: 3,
        lignes: [`$${a} + ${b} = ${a + b}$`, { t: `Le périmètre est $2 \\times ${a + b} = ${2 * (a + b)}$ cm.`, c: `2*(${a}+${b}) = ${2 * (a + b)}` }, { t: `L'aire est donc $${2 * (a + b)}$ cm².`, c: `${2 * (a + b)} = ${a * b}` }],
        pourquoi: 'Le périmètre mesure le tour, l\'aire mesure la surface : l\'un ne donne pas l\'autre.',
        correction: `L'aire est $${a} \\times ${b} = ${a * b}$ cm².`,
        demande: 'Quelle est l\'aire du rectangle, en cm² ?', reponse: a * b, cible: `${a}*${b}`,
        indice: 'Quelle grandeur mesure-t-on avec des carreaux ?', indice2: 'Compte les carreaux de $1$ cm de côté dans une rangée, puis le nombre de rangées.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6M2"] = "e3afbc";
