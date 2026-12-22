// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6eurTexB(x) {
      const v = this._6r(x);
      return Number.isInteger(v) ? this._6tex(v) : v.toFixed(2).replace('.', '{,}');
    },
_6matchRowB(nMax, shape) {
      const s = 18, gap = 26;
      let inner = '';
      let x = 10;
      for (let n = 1; n <= nMax; n++) {
        if (shape === 'triangles') {
          const h = this._6r(s * 0.87);
          const B = k => `${x + k * s},60`, T = k => `${x + s / 2 + k * s},${60 - h}`;
          for (let i = 0; i < n; i++) {
            const j = Math.floor(i / 2);
            const pts = i % 2 === 0 ? [B(j), B(j + 1), T(j)] : [T(j), T(j + 1), B(j + 1)];
            inner += `<polygon points="${pts.join(' ')}" fill="none" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>`;
          }
          const w = ((n + 1) * s) / 2;
          inner += this._6svgText(x + w / 2, 80, `Étape ${n}`, { size: 10 });
          x += w + gap;
        } else {
          for (let i = 0; i < n; i++) {
            inner += `<rect x="${x + i * s}" y="${60 - s}" width="${s}" height="${s}" fill="none" stroke="#b45309" stroke-width="2.2"/>`;
          }
          inner += this._6svgText(x + (n * s) / 2, 80, `Étape ${n}`, { size: 10 });
          x += n * s + gap;
        }
      }
      return this._6svg(x, 90, inner, 340);
    },
generate6N8(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const mk = (o) => this._6qB('6N8', t, Object.assign({ skill: 'Raisonner' }, o));
      const S = '\\square';
      if (t === 1) {
        const sub = this.randChoice(['add', 'sub1', 'sub2', 'mult', 'div']);
        let a, b, ans, eq, sol;
        if (sub === 'add') { a = this.randInt(12, 250); ans = this.randInt(5, 250); b = a + ans; eq = Math.random() < 0.5 ? `${a} + ${S} = ${b}` : `${S} + ${a} = ${b}`; sol = `${S} = ${b} - ${a} = ${ans}`; }
        else if (sub === 'sub1') { a = this.randInt(5, 150); b = this.randInt(5, 200); ans = a + b; eq = `${S} - ${a} = ${b}`; sol = `${S} = ${b} + ${a} = ${ans}`; }
        else if (sub === 'sub2') { ans = this.randInt(5, 150); b = this.randInt(5, 200); a = ans + b; eq = `${a} - ${S} = ${b}`; sol = `${S} = ${a} - ${b} = ${ans}`; }
        else if (sub === 'mult') { a = this.randInt(2, 12); ans = this.randInt(2, 12); b = a * ans; eq = Math.random() < 0.5 ? `${a} \\times ${S} = ${b}` : `${S} \\times ${a} = ${b}`; sol = `${S} = ${b} \\div ${a} = ${ans}`; }
        else { a = this.randInt(2, 10); b = this.randInt(2, 12); ans = a * b; eq = `${S} \\div ${a} = ${b}`; sol = `${S} = ${b} \\times ${a} = ${ans}`; }
        return mk({
          title: 'Égalité à trou',
          statement: `Quel nombre faut-il écrire dans la case pour que l'égalité soit vraie ?\n$$${eq}$$`,
          type: 'exact', answer: String(ans),
          hint1: sub === 'add' ? 'Pour retrouver un terme manquant d\'une somme, on effectue une soustraction.'
            : (sub === 'mult' ? 'Pour retrouver un facteur manquant, on effectue une division.' : 'Utilise l\'opération « inverse » pour retrouver le nombre manquant.'),
          hint2: 'Rappel : l\'addition et la soustraction sont des opérations contraires, tout comme la multiplication et la division.',
          solution: `Étape 1 : on utilise l'opération contraire :\n$$${sol}$$\nÉtape 2 (vérification) : en remplaçant la case par $${ans}$, l'égalité est vraie.\nLe nombre manquant est $${ans}$.`,
          _v: { k: '6N8.hole', sub, a, b }
        });
      }
      if (t === 2) {
        const sub = this.randChoice(['prog', 'hole_dec', 'pattern', 'think']);
        if (sub === 'prog') {
          const a = this.randInt(2, 9), b = this.randInt(1, 20), x = this.randInt(2, 15);
          const order = Math.random() < 0.5;
          const r = order ? a * x + b : (x + b) * a;
          const steps = order ? [`Multiplier par $${a}$`, `Ajouter $${b}$`] : [`Ajouter $${b}$`, `Multiplier par $${a}$`];
          return mk({
            title: 'Programme de calcul',
            statement: `Voici un programme de calcul :\n• Choisir un nombre.\n• ${steps[0]}.\n• ${steps[1]}.\n**Quel résultat obtient-on en choisissant $${x}$ ?**`,
            type: 'exact', answer: String(r),
            hint1: 'Applique les étapes dans l\'ordre, une par une.',
            hint2: 'Rappel : dans un programme de calcul, chaque instruction s\'applique au résultat de l\'instruction précédente.',
            solution: (order ? `Étape 1 : $${x} \\times ${a} = ${a * x}$.\nÉtape 2 : $${a * x} + ${b} = ${r}$.` : `Étape 1 : $${x} + ${b} = ${x + b}$.\nÉtape 2 : $${x + b} \\times ${a} = ${r}$.`) + `\nEn choisissant $${x}$, on obtient $${r}$.`,
            skill: 'Calculer',
            _v: { k: '6N8.prog', a, b, x, order }
          });
        }
        if (sub === 'hole_dec') {
          const a = this.randInt(11, 199) / 10, ans = this.randInt(3, 150) / 10;
          const b = this._6r(a + ans);
          return mk({
            title: 'Égalité à trou avec des décimaux',
            statement: `Compléter l'égalité :\n$$${this._6tex(a)} + ${S} = ${this._6tex(b)}$$`,
            type: 'exact', answer: this._6ans(ans), placeholder: 'Ex : 4,7',
            hint1: 'Le nombre manquant est la différence entre le résultat et le terme connu.',
            hint2: 'Rappel : pour soustraire des décimaux, on aligne les virgules (on peut compléter par des zéros).',
            solution: `Étape 1 : le terme manquant d'une somme s'obtient par soustraction :\n$$${S} = ${this._6tex(b)} - ${this._6tex(a)} = ${this._6tex(ans)}$$\nÉtape 2 (vérification) : $${this._6tex(a)} + ${this._6tex(ans)} = ${this._6tex(b)}$.\nLe nombre manquant est $${this._6tex(ans)}$.`,
            skill: 'Calculer',
            _v: { k: '6N8.hole', sub: 'add', a, b }
          });
        }
        if (sub === 'pattern') {
          const a = this.randInt(3, 9), d = this.randInt(2, 6), n = this.randInt(4, 8);
          const thing = this.randChoice(['jetons', 'carreaux', 'allumettes', 'perles']);
          return mk({
            title: 'Motif évolutif',
            statement: `On construit une suite de motifs. L'étape $1$ compte $${a}$ ${thing}. À chaque nouvelle étape, on ajoute $${d}$ ${thing}.\n**Combien ${this._6D1de(thing)} compte l'étape $${n}$ ?**`,
            type: 'exact', answer: String(a + (n - 1) * d),
            hint1: `De l'étape $1$ à l'étape $${n}$, on ajoute des ${thing} $${n - 1}$ fois.`,
            hint2: 'Rappel : dans un motif régulier, on ajoute toujours le même nombre d\'objets pour passer d\'une étape à la suivante.',
            solution: `Étape 1 : de l'étape $1$ à l'étape $${n}$, on ajoute $${d}$ ${thing} $${n - 1}$ fois : $${n - 1} \\times ${d} = ${(n - 1) * d}$.\nÉtape 2 : $${a} + ${(n - 1) * d} = ${a + (n - 1) * d}$.\nL'étape $${n}$ compte $${a + (n - 1) * d}$ ${thing}.`,
            _v: { k: '6N8.pattern', a, d, n }
          });
        }
        const a = this.randInt(2, 9), b = this.randInt(1, 30), x = this.randInt(2, 20);
        return mk({
          title: 'Je pense à un nombre',
          statement: `Je pense à un nombre. Je le multiplie par $${a}$ puis j'ajoute $${b}$. J'obtiens $${a * x + b}$.\n**À quel nombre ai-je pensé ?**`,
          type: 'exact', answer: String(x),
          hint1: 'Remonte le programme à l\'envers en utilisant les opérations inverses.',
          hint2: 'Rappel : on « défait » d\'abord la dernière opération ; le contraire d\'ajouter est soustraire, le contraire de multiplier est diviser.',
          solution: `Étape 1 : on défait « ajouter $${b}$ » : $${a * x + b} - ${b} = ${a * x}$.\nÉtape 2 : on défait « multiplier par $${a}$ » : $${a * x} \\div ${a} = ${x}$.\nVérification : $${x} \\times ${a} + ${b} = ${a * x + b}$. J'ai pensé à $${x}$.`,
          _v: { k: '6N8.think', a, b, r: a * x + b }
        });
      }
      if (t === 3) {
        const sub = this.randChoice(['reverse', 'bar_sum', 'bar_diff', 'pattern_far']);
        if (sub === 'reverse') {
          const a = this.randInt(2, 9), b = this.randInt(1, 15), x = this.randInt(2, 25);
          const r = (x + b) * a;
          return mk({
            title: 'Retrouver le nombre de départ',
            statement: `Un programme de calcul consiste à ajouter $${b}$ au nombre choisi, puis à multiplier le résultat par $${a}$.\nOn obtient $${r}$.\n**Quel nombre a été choisi au départ ?**`,
            type: 'exact', answer: String(x),
            hint1: 'Parcours le programme à l\'envers : la dernière étape est défaite en premier.',
            hint2: 'Rappel : pour remonter un programme, on applique les opérations contraires dans l\'ordre inverse (diviser défait multiplier, soustraire défait ajouter).',
            solution: `Étape 1 : on défait « multiplier par $${a}$ » : $${r} \\div ${a} = ${x + b}$.\nÉtape 2 : on défait « ajouter $${b}$ » : $${x + b} - ${b} = ${x}$.\nVérification : $(${x} + ${b}) \\times ${a} = ${r}$. Le nombre choisi est $${x}$.`,
            _v: { k: '6N8.reverse', a, b, r }
          });
        }
        if (sub === 'bar_sum') {
          const k = this.randInt(2, 6), u = this.randInt(3, 40);
          const ctx = this.randChoice([
            ['Lou et son frère ont ensemble', 'billes', 'Lou en a', 'fois plus que son frère', 'Combien de billes a son frère ?'],
            ['Un panier contient en tout', 'fruits', 'Il y a', 'fois plus de pommes que de poires', 'Combien y a-t-il de poires ?'],
            ['Deux classes récoltent en tout', 'bouchons', 'La première en récolte', 'fois plus que la seconde', 'Combien la seconde classe en a-t-elle récolté ?']
          ]);
          return mk({
            title: 'Problème à nombre inconnu (schéma en barres)',
            statement: `${ctx[0]} $${u * (k + 1)}$ ${ctx[1]}. ${ctx[2]} $${k}$ ${ctx[3]}.\n**${ctx[4]}**`,
            type: 'exact', answer: String(u),
            hint1: `Fais un schéma en barres : la petite quantité est une barre, la grande en vaut $${k}$.`,
            hint2: 'Rappel : dans un schéma en barres, le total est partagé en barres de même valeur ; une barre vaut le total divisé par le nombre de barres.',
            solution: `Étape 1 : la petite quantité vaut $1$ barre, la grande $${k}$ barres : en tout $1 + ${k} = ${k + 1}$ barres.\nÉtape 2 : $${k + 1}$ barres valent $${u * (k + 1)}$, donc une barre vaut $${u * (k + 1)} \\div ${k + 1} = ${u}$.\nLa réponse est $${u}$.`,
            skill: 'Modéliser',
            _v: { k: '6N8.barsum', kk: k, s: u * (k + 1) }
          });
        }
        if (sub === 'bar_diff') {
          const k = this.randInt(2, 6), u = this.randInt(3, 40);
          const name = this.randChoice(['Inès', 'Paul', 'Zoé', 'Ilan', 'Maëlle', 'Tom']);
          return mk({
            title: 'Problème à nombre inconnu (écart)',
            statement: `${name} a $${k}$ fois plus d'images que sa cousine. ${name} en a $${u * (k - 1)}$ de plus qu'elle.\n**Combien d'images a sa cousine ?**`,
            type: 'exact', answer: String(u),
            hint1: `Fais un schéma en barres : la cousine a 1 barre, ${name} en a $${k}$. Combien de barres l'écart représente-t-il ?`,
            hint2: 'Rappel : l\'écart entre les deux quantités correspond exactement aux barres que l\'une possède en plus de l\'autre.',
            solution: `L'écart de $${u * (k - 1)}$ correspond à $${k - 1}$ barre${k - 1 > 1 ? 's' : ''} : une barre vaut $${u * (k - 1)} \\div ${k - 1} = ${u}$.\nLa cousine a $${u}$ images.`,
            skill: 'Modéliser',
            _v: { k: '6N8.bardiff', kk: k, dd: u * (k - 1) }
          });
        }
        const a = this.randInt(3, 12), d = this.randInt(2, 9), n = this.randInt(10, 60);
        const thing = this.randChoice(['jetons', 'carreaux', 'allumettes', 'cubes']);
        return mk({
          title: 'Motif évolutif : étape éloignée',
          statement: `Dans une suite de motifs, l'étape $1$ compte $${a}$ ${thing} et l'on ajoute $${d}$ ${thing} à chaque étape.\n**Combien ${this._6D1de(thing)} compte l'étape $${n}$ ?**`,
          type: 'exact', answer: String(a + (n - 1) * d),
          hint1: 'Inutile de dessiner toutes les étapes : cherche une règle de calcul.',
          hint2: 'Rappel : entre l\'étape 1 et l\'étape $n$, on effectue $n - 1$ ajouts identiques.',
          solution: `Étape 1 : de l'étape $1$ à l'étape $${n}$, on fait $${n} - 1 = ${n - 1}$ ajouts de $${d}$ ${thing} : $${n - 1} \\times ${d} = ${(n - 1) * d}$.\nÉtape 2 : $${a} + ${(n - 1) * d} = ${a + (n - 1) * d}$.\nL'étape $${n}$ compte $${a + (n - 1) * d}$ ${thing}.`,
          _v: { k: '6N8.pattern', a, d, n }
        });
      }
      const sub = this.randChoice(['matches', 'pattern_rev', 'balance', 'two_prices']);
      if (sub === 'matches') {
        const shape = this.randChoice(['squares', 'triangles']);
        const n = this.randInt(6, 50);
        const per = shape === 'squares' ? 3 : 2;
        const fig = this._6matchRowB(3, shape);
        return mk({
          title: 'Défi : motif d\'allumettes',
          statement: `On construit une rangée de ${shape === 'squares' ? 'carrés' : 'triangles'} accolés avec des allumettes :\n${fig}**Combien d'allumettes faut-il pour l'étape $${n}$ ?**`,
          type: 'exact', answer: String(per * n + 1),
          hint1: shape === 'squares' ? 'Compte : étape 1 → 4, étape 2 → 7, étape 3 → 10. De combien augmente-t-on à chaque étape ?' : 'Compte : étape 1 → 3, étape 2 → 5, étape 3 → 7. De combien augmente-t-on à chaque étape ?',
          hint2: `On ajoute $${per}$ allumettes à chaque étape, à partir de $${per + 1}$ allumettes.`,
          solution: `Il faut $1$ allumette de départ puis $${per}$ allumettes par ${shape === 'squares' ? 'carré' : 'triangle'} : $${per} \\times ${n} + 1 = ${per * n + 1}$ allumettes.`,
          skill: 'Chercher',
          _v: { k: '6N8.matches', per, n }
        });
      }
      if (sub === 'pattern_rev') {
        const a = this.randInt(3, 12), d = this.randInt(2, 8), n = this.randInt(8, 40);
        const N = a + (n - 1) * d;
        return mk({
          title: 'Défi : retrouver l\'étape',
          statement: `Dans une suite de motifs, l'étape $1$ compte $${a}$ jetons et l'on ajoute $${d}$ jetons à chaque étape.\n**À quelle étape le motif compte-t-il $${N}$ jetons ?**`,
          type: 'exact', answer: String(n),
          hint1: `Combien de jetons ont été ajoutés depuis l'étape $1$ ?`,
          hint2: 'Rappel : le nombre de jetons à l\'étape $n$ est celui de l\'étape 1 augmenté de $n - 1$ ajouts identiques.',
          solution: `$${N} - ${a} = ${N - a}$ et $${N - a} \\div ${d} = ${n - 1}$ ajouts : c'est l'étape $${n - 1} + 1 = ${n}$.`,
          _v: { k: '6N8.patternrev', a, d, N }
        });
      }
      if (sub === 'balance') {
        const k = this.randInt(2, 7), x = this.randInt(3, 30), a = this.randInt(2, 40);
        return mk({
          title: 'Défi : la balance',
          statement: `Sur une balance en équilibre, on a d'un côté $${k}$ sacs identiques et une masse de $${a}$ g, de l'autre côté une masse de $${k * x + a}$ g.\n**Quelle est la masse d'un sac, en grammes ?**`,
          type: 'exact', answer: String(x),
          hint1: `Traduis par une égalité à trou : $${k} \\times ${S} + ${a} = ${k * x + a}$.`,
          hint2: 'Rappel : une balance reste en équilibre si l\'on retire la même masse des deux plateaux.',
          solution: `$${k} \\times ${S} = ${k * x + a} - ${a} = ${k * x}$ donc $${S} = ${k * x} \\div ${k} = ${x}$. Un sac pèse $${x}$ g.`,
          skill: 'Modéliser',
          _v: { k: '6N8.balance', kk: k, a, tot: k * x + a }
        });
      }
      const p = this.randInt(4, 60) / 2, dd = this.randInt(1, 20) / 2;
      const s = this._6r(2 * p + dd);
      const [o1, o2] = this.randChoice([['une gomme', 'un cahier'], ['un stylo', 'un classeur'], ['un ballon', 'une raquette'], ['une règle', 'un compas']]);
      return mk({
        title: 'Défi : deux prix inconnus',
        statement: `Ensemble, ${o1} et ${o2} coûtent $${this._6eurTexB(s)}$ €. ${o2.charAt(0).toUpperCase() + o2.slice(1)} coûte $${this._6eurTexB(dd)}$ € de plus qu'${o1}.\n**Quel est le prix d'${o1}, en euros ?**`,
        type: 'exact', answer: this._6ans(p), placeholder: 'Ex : 3,5',
        hint1: 'Schéma en barres : deux barres égales (le prix le plus bas) et un morceau en plus (l\'écart).',
        hint2: 'Rappel : si l\'on retire l\'écart du prix total, il reste deux fois le prix le plus bas.',
        solution: `$${this._6eurTexB(s)} - ${this._6eurTexB(dd)} = ${this._6eurTexB(2 * p)}$ puis $${this._6eurTexB(2 * p)} \\div 2 = ${this._6eurTexB(p)}$. ${o1.charAt(0).toUpperCase() + o1.slice(1)} coûte $${this._6eurTexB(p)}$ €.`,
        skill: 'Modéliser',
        _v: { k: '6N8.twoprices', s, dd }
      });
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N8'];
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
const PRENOMS = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina'];
const mk = (id, t, o) => {
    const q = Object.assign({ chapterId: id, tier: t, skill: 'Calculer' }, o);
    if (t === 4 && q.title && !/^Défi/.test(q.title)) q.title = `Défi : ${q.title}`;
    if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12';
    return q;
  };
const MOTIFS = {
    L: { nom: 'en forme de L', cells: n => { const a = []; for (let y = 0; y <= n; y++) a.push([0, y]); for (let x = 1; x <= n; x++) a.push([x, n]); return a; } },
    croix: { nom: 'en forme de croix', cells: n => { const a = [[0, 0]]; for (let i = 1; i <= n; i++) a.push([i, 0], [-i, 0], [0, i], [0, -i]); return a; } },
    T: { nom: 'en forme de T', cells: n => { const a = []; for (let x = -n; x <= n; x++) a.push([x, 0]); for (let y = 1; y <= n; y++) a.push([0, y]); return a; } },
    double: { nom: 'en double rangée', cells: n => { const a = []; for (let x = 0; x <= n; x++) a.push([x, 0], [x, 1]); return a; } }
  };
const motifSvg = (g, shape) => {
    const s = 11, steps = [1, 2, 3].map(n => MOTIFS[shape].cells(n));
    const box = steps.map(c => {
      const xs = c.map(p => p[0]), ys = c.map(p => p[1]);
      return { minx: Math.min(...xs), maxx: Math.max(...xs), miny: Math.min(...ys), maxy: Math.max(...ys) };
    });
    const H = Math.max(...box.map(b => (b.maxy - b.miny + 1) * s));
    let inner = '', ox = 12;
    steps.forEach((c, i) => {
      const b = box[i], w = (b.maxx - b.minx + 1) * s, h = (b.maxy - b.miny + 1) * s, top = 10 + H - h;
      for (const [x, y] of c) inner += `<rect x="${ox + (x - b.minx) * s}" y="${top + (y - b.miny) * s}" width="${s}" height="${s}" fill="rgba(16, 185, 129, 0.35)" stroke="var(--text-main, #334155)" stroke-width="1.2"/>`;
      inner += g._6svgText(ox + w / 2, 10 + H + 18, `Étape ${i + 1}`, { size: 11 });
      ox += Math.max(w, 44) + 30;
    });
    return g._6svg(ox, H + 40, inner, 340);
  };
const motifCount = (shape, n) => MOTIFS[shape].cells(n).length;
const motifInfo = (shape) => {
    const c1 = motifCount(shape, 1), d = motifCount(shape, 2) - c1;
    return { c1, d };
  };
G._6X_origWeight('6N8', 1, 1.5);
G._6X_add('6N8', 1, function () {
    const a = this.randInt(2, 5), b = this.randInt(1, 10), x = this.randInt(1, 10);
    const add = Math.random() < 0.6;
    const r = add ? a * x + b : a * x - b;
    if (r <= 0) return null;
    const step2 = add ? `Ajouter $${b}$` : `Soustraire $${b}$`;
    return mk('6N8', 1, {
      title: 'Appliquer un programme de calcul',
      statement: `Voici un programme de calcul :\n• Choisir un nombre.\n• Le multiplier par $${a}$.\n• ${step2} au résultat.\n**Quel nombre obtient-on si l'on choisit $${x}$ au départ ?**`,
      type: 'exact', answer: String(r),
      hint1: 'Effectue les instructions une par une, dans l\'ordre, en partant du nombre choisi.',
      hint2: 'Dans un programme de calcul, chaque étape s\'applique au résultat de l\'étape précédente.',
      solution: `Étape 1 : $${x} \\times ${a} = ${a * x}$.\nÉtape 2 : $${a * x} ${add ? '+' : '-'} ${b} = ${r}$.\nEn choisissant $${x}$, on obtient $${r}$.`,
      _v: { k: '6N8.prog1', a, b, x, add }
    });
  });
G._6X_add('6N8', 1, function () {
    const d = this.randInt(2, 12), len = this.randInt(4, 5), up = Math.random() < 0.65;
    const u0 = up ? this.randInt(1, 30) : d * (len + 1) + this.randInt(0, 40);
    const terms = []; for (let i = 0; i < len; i++) terms.push(u0 + (up ? d : -d) * i);
    const next = terms[len - 1] + (up ? d : -d);
    return mk('6N8', 1, {
      title: 'Compléter une suite de nombres',
      statement: `Dans cette suite, on passe d'un nombre au suivant en ${up ? 'ajoutant' : 'soustrayant'} toujours le même nombre :\n$$${terms.join(' \\; ; \\; ')} \\; ; \\; \\dots$$\n**Quel est le nombre suivant ?**`,
      type: 'exact', answer: String(next),
      hint1: 'Calcule l\'écart entre deux nombres qui se suivent.',
      hint2: 'Une suite régulière garde le même écart entre deux termes consécutifs : on le vérifie sur plusieurs couples de nombres.',
      solution: `Étape 1 : écart entre deux nombres consécutifs : $${up ? `${terms[1]} - ${terms[0]}` : `${terms[0]} - ${terms[1]}`} = ${d}$ (on vérifie : il est le même partout).\nÉtape 2 : $${terms[len - 1]} ${up ? '+' : '-'} ${d} = ${next}$.\nLe nombre suivant est $${next}$.`,
      skill: 'Chercher',
      _v: { k: '6N8.seq', terms }
    });
  });
G._6X_add('6N8', 1, function () {
    const shape = this.randChoice(Object.keys(MOTIFS));
    const n = this.randInt(4, 6), ans = motifCount(shape, n);
    const { c1, d } = motifInfo(shape);
    const steps = [1, 2, 3].map(k => motifCount(shape, k));
    return mk('6N8', 1, {
      title: 'Motif évolutif dessiné',
      statement: `Voici les trois premières étapes d'un motif ${MOTIFS[shape].nom} :\n${motifSvg(this, shape)}**Combien de carreaux compte l'étape $${n}$ ?**`,
      type: 'exact', answer: String(ans),
      hint1: 'Compte les carreaux des étapes 1, 2 et 3 : que remarques-tu d\'une étape à la suivante ?',
      hint2: 'Dans un motif régulier, on ajoute toujours le même nombre de carreaux pour passer d\'une étape à la suivante.',
      solution: `Étape 1 : on compte $${steps.join('$, $')}$ carreaux : on ajoute $${d}$ carreaux à chaque étape.\nÉtape 2 : on continue : ${[4, 5, 6].slice(0, n - 3).map((k) => `étape $${k}$ : $${motifCount(shape, k - 1)} + ${d} = ${motifCount(shape, k)}$`).join(' ; ')}.\nL'étape $${n}$ compte $${ans}$ carreaux (on peut aussi calculer $${c1} + ${n - 1} \\times ${d} = ${ans}$).`,
      skill: 'Chercher',
      _v: { k: '6N8.motif', shape, n }
    });
  });
G._6X_add('6N8', 1, function () {
    const op = this.randChoice(['add', 'sub', 'mul', 'half']);
    let x, a, r, txt, inv, invTxt;
    if (op === 'add') { x = this.randInt(3, 80); a = this.randInt(5, 60); r = x + a; txt = `Je lui ajoute $${a}$`; inv = `${r} - ${a}`; invTxt = 'Le contraire de « ajouter » est « soustraire »'; }
    else if (op === 'sub') { x = this.randInt(20, 99); a = this.randInt(3, x - 1); r = x - a; txt = `Je lui soustrais $${a}$`; inv = `${r} + ${a}`; invTxt = 'Le contraire de « soustraire » est « ajouter »'; }
    else if (op === 'mul') { x = this.randInt(2, 12); a = this.randInt(2, 9); r = x * a; txt = `Je le multiplie par $${a}$`; inv = `${r} \\div ${a}`; invTxt = 'Le contraire de « multiplier » est « diviser »'; }
    else { x = 2 * this.randInt(3, 40); a = 2; r = x / 2; txt = 'J\'en prends la moitié'; inv = `${r} \\times 2`; invTxt = 'Le contraire de « prendre la moitié » est « doubler »'; }
    return mk('6N8', 1, {
      title: 'Je pense à un nombre',
      statement: `Je pense à un nombre. ${txt}. J'obtiens $${r}$.\n**À quel nombre ai-je pensé ?**`,
      type: 'exact', answer: String(x),
      hint1: 'Pour retrouver le nombre de départ, on effectue l\'opération contraire.',
      hint2: 'Addition et soustraction se « défont » l\'une l\'autre, de même que multiplication et division.',
      solution: `Étape 1 : ${invTxt}.\nÉtape 2 : $${inv} = ${x}$.\nJ'ai pensé à $${x}$ (vérification : on retrouve bien $${r}$).`,
      _v: { k: '6N8.think1', op, a, r }
    });
  });
G._6X_origWeight('6N8', 2, 4);
G._6X_add('6N8', 2, function () {
    const d = this.randInt(3, 25), len = 5, u0 = this.randInt(1, 50);
    const terms = []; for (let i = 0; i < len; i++) terms.push(u0 + d * i);
    const gap = this.randInt(1, 3);
    const shown = terms.map((x, i) => (i === gap ? '\\square' : String(x)));
    return mk('6N8', 2, {
      title: 'Nombre manquant dans une suite régulière',
      statement: `Dans cette suite, on ajoute toujours le même nombre pour passer d'un terme au suivant :\n$$${shown.join(' \\; ; \\; ')}$$\n**Quel nombre faut-il écrire dans la case ?**`,
      type: 'exact', answer: String(terms[gap]),
      hint1: 'Repère deux nombres connus qui se suivent pour trouver le nombre ajouté à chaque fois.',
      hint2: 'Dans une suite régulière, l\'écart entre deux termes consécutifs est toujours le même.',
      solution: `Étape 1 : écart constant : $${gap >= 2 ? `${terms[1]} - ${terms[0]}` : `${terms[4]} - ${terms[3]}`} = ${d}$.\nÉtape 2 : le terme manquant vaut $${terms[gap - 1]} + ${d} = ${terms[gap]}$.\nVérification : $${terms[gap]} + ${d} = ${terms[gap + 1]}$. Le nombre manquant est $${terms[gap]}$.`,
      skill: 'Chercher',
      _v: { k: '6N8.seqgap', shown: shown.map(s => (s === '\\square' ? null : +s)) }
    });
  });
G._6X_add('6N8', 2, function () {
    const a = this.randInt(2, 9), x = this.randInt(2, 15), b = this.randInt(1, 30);
    const c = a * x + b;
    return mk('6N8', 2, {
      title: 'Égalité à trou en deux étapes',
      statement: `Quel nombre faut-il écrire dans la case pour que l'égalité soit vraie ?\n$$${a} \\times \\square + ${b} = ${c}$$`,
      type: 'exact', answer: String(x),
      hint1: `Commence par trouver la valeur de $${a} \\times \\square$.`,
      hint2: 'Terme manquant d\'une somme : on soustrait. Facteur manquant d\'un produit : on divise.',
      solution: `Étape 1 : $${a} \\times \\square + ${b} = ${c}$ donc $${a} \\times \\square = ${c} - ${b} = ${a * x}$.\nÉtape 2 : $\\square = ${a * x} \\div ${a} = ${x}$.\nVérification : $${a} \\times ${x} + ${b} = ${a * x} + ${b} = ${c}$. Le nombre est $${x}$.`,
      _v: { k: '6N8.hole2', a, b, c }
    });
  });
G._6X_origWeight('6N8', 3, 4);
G._6X_add('6N8', 3, function () {
    const small = this.randInt(5, 60), D = this.randInt(2, 30), big = small + D, S = small + big;
    const [p1, p2] = this.shuffle(PRENOMS).slice(0, 2);
    const obj = this.randChoice(['billes', 'cartes', 'timbres', 'images']);
    const askBig = Math.random() < 0.5;
    const voyelle = /^[AEIOUH]/.test(p1);
    return mk('6N8', 3, {
      title: 'Somme et différence de deux nombres inconnus',
      statement: `Ensemble, ${p1} et ${p2} ont $${S}$ ${obj}. ${p2} en a $${D}$ de plus ${voyelle ? "qu'" : 'que '}${p1}.\n**Combien ${this._6D1de(obj)} a ${askBig ? p2 : p1} ?**`,
      type: 'exact', answer: String(askBig ? big : small),
      hint1: `Fais un schéma en barres : la barre ${/^[AEIOUH]/.test(p2) ? "d'" : 'de '}${p2} est celle ${voyelle ? "d'" : 'de '}${p1} avec un morceau de $${D}$ en plus.`,
      hint2: 'Si l\'on retire l\'écart du total, il reste deux parts égales.',
      solution: `Étape 1 : on retire l'écart : $${S} - ${D} = ${2 * small}$ ; il reste deux parts égales à la part ${voyelle ? "d'" : 'de '}${p1}.\nÉtape 2 : ${p1} a $${2 * small} \\div 2 = ${small}$ ${obj}.\nÉtape 3 : ${p2} a $${small} + ${D} = ${big}$ ${obj}.\nVérification : $${small} + ${big} = ${S}$. Réponse : $${askBig ? big : small}$ ${obj}.`,
      skill: 'Modéliser',
      _v: { k: '6N8.sumdiff', S, D, askBig }
    });
  });
G._6X_add('6N8', 3, function () {
    const shape = this.randChoice(Object.keys(MOTIFS));
    const n = this.randInt(10, 40), ans = motifCount(shape, n);
    const { c1, d } = motifInfo(shape);
    return mk('6N8', 3, {
      title: 'Motif dessiné : étape éloignée',
      statement: `Voici les trois premières étapes d'un motif ${MOTIFS[shape].nom} :\n${motifSvg(this, shape)}**Combien de carreaux compte l'étape $${n}$ ?**`,
      type: 'exact', answer: String(ans),
      hint1: 'Inutile de dessiner toutes les étapes : cherche combien de carreaux on ajoute à chaque étape et combien de fois on les ajoute.',
      hint2: 'Entre l\'étape 1 et l\'étape $n$, on effectue $n - 1$ ajouts identiques.',
      solution: `Étape 1 : l'étape 1 compte $${c1}$ carreaux et on ajoute $${d}$ carreaux à chaque étape.\nÉtape 2 : de l'étape 1 à l'étape $${n}$, on fait $${n - 1}$ ajouts : $${n - 1} \\times ${d} = ${(n - 1) * d}$.\nÉtape 3 : $${c1} + ${(n - 1) * d} = ${ans}$.\nL'étape $${n}$ compte $${ans}$ carreaux.`,
      skill: 'Chercher',
      _v: { k: '6N8.motif', shape, n }
    });
  });
G._6X_origWeight('6N8', 4, 4);
G._6X_add('6N8', 4, function () {
    let a, b, c, d, x;
    do { a = this.randInt(3, 9); c = this.randInt(2, a - 1); x = this.randInt(2, 12); b = this.randInt(1, 20); d = (a - c) * x + b; } while (d > 120);
    const tbl = [0, 1, 2].map(k => `$${k}$ donne $${a * k + b}$ avec A et $${c * k + d}$ avec B`).join(' ; ');
    return mk('6N8', 4, {
      title: 'Deux programmes, un même résultat',
      statement: `• **Programme A** : choisir un nombre, le multiplier par $${a}$, puis ajouter $${b}$.\n• **Programme B** : choisir un nombre, le multiplier par $${c}$, puis ajouter $${d}$.\n**Quel nombre faut-il choisir pour obtenir le même résultat avec les deux programmes ?**`,
      type: 'exact', answer: String(x),
      hint1: 'Teste quelques nombres entiers avec les deux programmes et observe comment évolue l\'écart entre les résultats.',
      hint2: `Quand le nombre choisi augmente de 1, le résultat de A augmente de $${a}$ et celui de B de $${c}$ : l'écart se réduit donc de $${a} - ${c}$ à chaque fois.`,
      solution: `Étape 1 : essais : ${tbl}.\nÉtape 2 : avec $0$, l'écart est $${d} - ${b} = ${d - b}$ ; il diminue de $${a - c}$ quand le nombre augmente de 1. Il s'annule après $${d - b} \\div ${a - c} = ${x}$ augmentations.\nÉtape 3 : vérification avec $${x}$ : $${a} \\times ${x} + ${b} = ${a * x + b}$ et $${c} \\times ${x} + ${d} = ${c * x + d}$.\nIl faut choisir $${x}$.`,
      skill: 'Raisonner',
      _v: { k: '6N8.twoprogs', a, b, c, d }
    });
  });
G._6X_add('6N8', 4, function () {
    const shape = this.randChoice(Object.keys(MOTIFS));
    const n = this.randInt(12, 60), N = motifCount(shape, n);
    const { c1, d } = motifInfo(shape);
    return mk('6N8', 4, {
      title: 'Motif : retrouver le numéro de l\'étape',
      statement: `Voici les trois premières étapes d'un motif ${MOTIFS[shape].nom} :\n${motifSvg(this, shape)}**À quelle étape le motif compte-t-il $${N}$ carreaux ?**`,
      type: 'exact', answer: String(n),
      hint1: 'Trouve d\'abord combien de carreaux on ajoute à chaque étape, puis combien de carreaux ont été ajoutés depuis l\'étape 1.',
      hint2: 'Le nombre de carreaux à l\'étape $n$ est égal au nombre de l\'étape 1 augmenté de $n - 1$ ajouts identiques.',
      solution: `Étape 1 : l'étape 1 compte $${c1}$ carreaux et on en ajoute $${d}$ à chaque étape.\nÉtape 2 : carreaux ajoutés depuis l'étape 1 : $${N} - ${c1} = ${N - c1}$, soit $${N - c1} \\div ${d} = ${n - 1}$ ajouts.\nÉtape 3 : après $${n - 1}$ ajouts, on est à l'étape $${n - 1} + 1 = ${n}$.\nLe motif compte $${N}$ carreaux à l'étape $${n}$.`,
      skill: 'Chercher',
      _v: { k: '6N8.motifrev', shape, N }
    });
  });
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6N8() {
      const a = rnd(2, 6), n = rnd(3, 12), c = a * rnd(1, 4), b = a * n + c;
      return {
        type: 'relations', sujet: 'retrouver un nombre', intro: `Je pense à un nombre $n$, je le multiplie par $${a}$, j'ajoute $${c}$ et je trouve $${b}$. Voici la recherche ${de(nom())}.`, fausse: 2, v: { n },
        lignes: [`$${a} \\times n + ${c} = ${b}$`, `$${a} \\times n = ${b} + ${c}$`, `$${a} \\times n = ${b + c}$`, `$n = ${(b + c) / a}$`],
        pourquoi: `Pour revenir en arrière, on fait l'opération inverse : on a ajouté $${c}$, il faut donc le **soustraire**.`,
        correction: `$${a} \\times n = ${b} - ${c} = ${b - c}$, donc $n = ${b - c} \\div ${a} = ${n}$.`,
        demande: 'Quel est ce nombre $n$ ?', reponse: n, cible: 'n',
        indice: 'Essaie la réponse finale dans l\'énoncé : que trouves-tu ?', indice2: 'Remonte le programme en partant de la fin, avec les opérations inverses.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const exo = (o) => Object.assign({ type: 'exact' }, o);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_6N8(tier) {
      if (tier > 3) return null;
      const u = rnd(1, 20), r = rnd(2, 9), n = tier === 1 ? rnd(4, 6) : rnd(8, 15);
      if (tier < 3) {
        return exo({
          title: 'Suite de nombres au tableur', skill: 'Comprendre une formule recopiée',
          statement: `Dans un tableur, la cellule **A1** contient $${u}$. Dans **A2**, on écrit la formule \`=A1+${r}\`, puis on la recopie vers le bas : chaque cellule ajoute $${r}$ à celle du dessus. Quel nombre s'affiche dans la cellule **A${n}** ?`, answer: String(u + (n - 1) * r),
          hint1: 'Écris les premières valeurs : A1, A2, A3…', hint2: `Combien de fois ajoute-t-on $${r}$ pour passer de A1 à A${n} ?`,
          solution: `De A1 à A${n}, on ajoute $${n - 1}$ fois $${r}$ : $${u} + ${n - 1} \\times ${r} = ${u} + ${(n - 1) * r} = ${u + (n - 1) * r}$.`
        });
      }
      const k = pick([2, 3]), d = rnd(1, 6), t = [d, d * k, d * k * k, d * k ** 3];
      return exo({
        title: 'Retrouver la règle d\'une suite au tableur', skill: 'Trouver une régularité',
        statement: `Dans un tableur, une formule a été recopiée vers le bas à partir de **A2**. On lit : A1 : $${t[0]}$ ; A2 : $${t[1]}$ ; A3 : $${t[2]}$ ; A4 : $${t[3]}$. Quel nombre s'affiche dans **A5** ?`, answer: String(d * k ** 4),
        hint1: 'Compare chaque nombre au précédent : ajoute-t-on toujours la même quantité ?', hint2: 'Cherche par quel nombre on multiplie à chaque étape.',
        solution: `$${t[1]} \\div ${t[0]} = ${k}$, $${t[2]} \\div ${t[1]} = ${k}$ et $${t[3]} \\div ${t[2]} = ${k}$ : chaque cellule est égale à $${k}$ fois celle du dessus.\n\nDans A5 : $${t[3]} \\times ${k} = ${d * k ** 4}$.`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N8"] = "e3afbc";
