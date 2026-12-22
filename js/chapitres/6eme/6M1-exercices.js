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
_6mCircleSvg(lbl, isRadius) {
      let s = `<circle cx="150" cy="80" r="60" fill="rgba(59, 130, 246, 0.08)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
      s += `<circle cx="150" cy="80" r="2.5" fill="var(--text-main, #334155)"/>`;
      if (isRadius) {
        s += `<line x1="150" y1="80" x2="210" y2="80" stroke="#dc2626" stroke-width="2"/>`;
        s += this._6svgText(180, 72, lbl, { fill: '#dc2626' });
      } else {
        s += `<line x1="90" y1="80" x2="210" y2="80" stroke="#dc2626" stroke-width="2"/>`;
        s += this._6svgText(150, 72, lbl, { fill: '#dc2626' });
      }
      s += this._6svgText(146, 96, 'O', { size: 11 });
      return this._6svg(300, 160, s, 260);
    },
_6mStadeSvg(Ltxt, dtxt) {
      let s = `<path d="M 90 30 L 210 30 A 50 50 0 0 1 210 130 L 90 130 A 50 50 0 0 1 90 30 Z" fill="rgba(16, 185, 129, 0.12)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
      s += `<line x1="90" y1="30" x2="90" y2="130" stroke="var(--text-muted, #64748b)" stroke-dasharray="4 3"/>`;
      s += `<line x1="210" y1="30" x2="210" y2="130" stroke="var(--text-muted, #64748b)" stroke-dasharray="4 3"/>`;
      s += this._6svgText(150, 22, Ltxt);
      s += this._6svgText(96, 84, dtxt, { anchor: 'start', size: 11 });
      return this._6svg(300, 145, s, 300);
    },
_6mSqHalfSvg(ctxt) {
      let s = `<path d="M 60 40 L 160 40 A 50 50 0 0 1 160 140 L 60 140 Z" fill="rgba(245, 158, 11, 0.15)" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
      s += `<line x1="160" y1="40" x2="160" y2="140" stroke="var(--text-muted, #64748b)" stroke-dasharray="4 3"/>`;
      s += this._6svgText(110, 32, ctxt);
      return this._6svg(260, 155, s, 260);
    },
generate6M1(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const U = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
      const T = x => this._6tex(x), X = x => this._6txt(x), A = x => this._6ans(x);
      const mk = (o, sk) => this._6mQ('6M1', t, o, sk);
      const conv = (decimal) => {
        let from, to, val, res;
        for (let guard = 0; guard < 50; guard++) {
          const i = this.randInt(0, 5);
          const j = this.randInt(i + 1, Math.min(6, i + 3));
          const toSmall = Math.random() < 0.55;
          from = toSmall ? i : j; to = toSmall ? j : i;
          if (decimal) {
            const dv = this.randInt(1, 2);
            val = this._6r(this.randInt(11, 999) / Math.pow(10, dv));
          } else {
            val = toSmall ? this.randInt(2, 95) : this.randInt(1, 99) * Math.pow(10, j - i);
          }
          res = this._6r(val * Math.pow(10, to - from));
          const dec = (String(res).split('.')[1] || '').length;
          if (dec <= 3 && res < 1e7 && val !== 1 && res !== 1 && res !== Math.pow(10, Math.abs(to - from))) break;
        }
        const k = Math.abs(to - from), F = Math.pow(10, k), big = U[Math.min(from, to)], small = U[Math.max(from, to)], down = to > from;
        return mk({
          title: decimal ? 'Conversion de longueurs (nombres décimaux)' : 'Conversion de longueurs',
          statement: `Compléter la conversion suivante :\n$$${T(val)}${this._6mU(U[from])} = \\dots${this._6mU(U[to])}$$\n*(Donner seulement le nombre.)*`,
          type: 'exact', answer: A(res),
          hint1: `Écris l'égalité qui relie les deux unités : combien de ${small} y a-t-il dans $1${this._6mU(big)}$ ? Dans l'ordre km, hm, dam, m, dm, cm, mm, chaque unité vaut dix fois celle qui la suit.`,
          hint2: `$1${this._6mU(big)} = ${T(F)}${this._6mU(small)}$. Tu passes à une unité plus ${down ? 'petite : il en faut davantage, donc multiplie' : 'grande : il en faut moins, donc divise'} par ce nombre.`,
          solution: `$1${this._6mU(big)} = ${T(F)}${this._6mU(small)}$, donc on ${down ? 'multiplie' : 'divise'} par $${T(F)}$ : chaque chiffre ${down ? 'avance' : 'recule'} ${k === 1 ? "d'un rang" : `de ${k} rangs`} vers la ${down ? 'gauche' : 'droite'}.\n$$${T(val)}${this._6mU(U[from])} = ${T(res)}${this._6mU(U[to])}$$`,
          _v: { k: '6M1.conv', val, from: U[from], to: U[to] }
        }, 'Convertir');
      };
      if (t === 1) {
        const st = this.randChoice(['conv', 'conv', 'rect', 'reg']);
        if (st === 'conv') return conv(false);
        if (st === 'rect') {
          const u = this.randChoice(['cm', 'm', 'mm', 'km']);
          const L = this.randInt(5, 24), l = this.randInt(2, L - 1);
          const P = 2 * (L + l);
          return mk({
            title: "Périmètre d'un rectangle",
            statement: `On considère le rectangle ci-dessous (figure non à l'échelle).\n${this._6mRectSvg(`${L} ${u}`, `${l} ${u}`)}\n**Calculer son périmètre en ${u}.**`,
            type: 'exact', answer: String(P),
            hint1: 'Le périmètre est la longueur du tour de la figure : on additionne les longueurs des 4 côtés.',
            hint2: `Formule : $P = 2 \\times (L + \\ell)$.`,
            solution: `$$P = 2 \\times (${L} + ${l}) = 2 \\times ${L + l} = ${P}${this._6mU(u)}$$`,
            _v: { k: '6M1.rect', L, l }
          });
        }
        const shapes = [
          { name: 'un carré', n: 4 }, { name: 'un losange', n: 4 },
          { name: 'un triangle équilatéral', n: 3 }, { name: 'un hexagone régulier', n: 6 },
          { name: 'un pentagone régulier', n: 5 }
        ];
        const sh = this.randChoice(shapes);
        const u = this.randChoice(['cm', 'm', 'mm']);
        const c = this.randInt(3, 25);
        return mk({
          title: "Périmètre d'un polygone à côtés égaux",
          statement: `${sh.name.charAt(0).toUpperCase() + sh.name.slice(1)} a des côtés de longueur $${c}${this._6mU(u)}$.\n**Quel est son périmètre en ${u} ?**`,
          type: 'exact', answer: String(sh.n * c),
          hint1: `Combien de côtés a ${sh.name} ? Ils ont tous la même longueur.`,
          hint2: 'Le périmètre est la longueur du contour : pour un polygone dont tous les côtés ont la même longueur, P = nombre de côtés × longueur d\'un côté.',
          solution: `${sh.name.charAt(0).toUpperCase() + sh.name.slice(1)} a ${sh.n} côtés de même longueur :\n$$P = ${sh.n} \\times ${c} = ${sh.n * c}${this._6mU(u)}$$`,
          _v: { k: '6M1.reg', n: sh.n, c }
        });
      }
      if (t === 2) {
        const st = this.randChoice(['conv', 'poly', 'mix', 'side']);
        if (st === 'conv') return conv(true);
        if (st === 'poly') {
          const n = this.randChoice([3, 4]);
          const names = n === 3 ? ['AB', 'BC', 'CA'] : ['AB', 'BC', 'CD', 'DA'];
          const sides = names.map(() => this._6r(this.randInt(15, 99) / 10));
          const P = this._6r(sides.reduce((a, b) => a + b, 0));
          const fig = n === 3 ? 'le triangle $ABC$' : 'le quadrilatère $ABCD$';
          return mk({
            title: "Périmètre d'un polygone (décimaux)",
            statement: `Dans ${fig}, on a : ${names.map((nm, i) => `$${nm} = ${T(sides[i])}\\text{ cm}$`).join(', ')}.\n**Calculer le périmètre de ${n === 3 ? 'ce triangle' : 'ce quadrilatère'} en cm.**`,
            type: 'exact', answer: A(P),
            hint1: 'Additionne les longueurs de tous les côtés.',
            hint2: 'Pose l\'addition en alignant les virgules.',
            solution: `$$P = ${sides.map(T).join(' + ')} = ${T(P)}\\text{ cm}$$`,
            _v: { k: '6M1.sum', sides }
          });
        }
        if (st === 'mix') {
          const Lm = this._6r(this.randInt(11, 49) / 10);
          const lcm = this.randInt(15, 95);
          const P = this._6r(2 * (Lm * 100 + lcm));
          return mk({
            title: 'Périmètre avec des unités différentes',
            statement: `Un rectangle mesure $${T(Lm)}\\text{ m}$ de longueur et $${lcm}\\text{ cm}$ de largeur.\n${this._6mRectSvg(`${X(Lm)} m`, `${lcm} cm`)}\n**Calculer son périmètre en cm.**`,
            type: 'exact', answer: A(P),
            hint1: 'Avant de calculer, il faut exprimer les deux longueurs dans la même unité (ici le cm).',
            hint2: 'Rappel : $1\\text{ m} = 100\\text{ cm}$ ; périmètre du rectangle : $P = 2 \\times (L + \\ell)$.',
            solution: `$${T(Lm)}\\text{ m} = ${T(this._6r(Lm * 100))}\\text{ cm}$.\n$$P = 2 \\times (${T(this._6r(Lm * 100))} + ${lcm}) = 2 \\times ${T(this._6r(Lm * 100 + lcm))} = ${T(P)}\\text{ cm}$$`,
            _v: { k: '6M1.rectmix', Lm, lcm }
          }, 'Convertir');
        }
        if (Math.random() < 0.5) {
          const c = this._6r(this.randInt(12, 150) / (Math.random() < 0.5 ? 1 : 10));
          const P = this._6r(4 * c);
          return mk({
            title: "Retrouver le côté d'un carré",
            statement: `Un carré a un périmètre de $${T(P)}\\text{ cm}$.\n**Quelle est la longueur de son côté, en cm ?**`,
            type: 'exact', answer: A(c),
            hint1: `On cherche le nombre qui, multiplié par quatre, donne ${X(P)}.`,
            hint2: 'Un carré a quatre côtés de même longueur : son périmètre vaut quatre fois la longueur d\'un côté.',
            solution: `**Étape 1 :** pour un carré de côté $c$, $P = 4 \\times c$.\n**Étape 2 :** $c = ${T(P)} \\div 4 = ${T(c)}$.\nLe côté du carré mesure **$${T(c)}\\text{ cm}$**.`,
            _v: { k: '6M1.sqside', P }
          }, 'Raisonner');
        }
        const L = this.randInt(8, 40), l = this.randInt(2, L - 1);
        const P = 2 * (L + l);
        return mk({
          title: "Retrouver la largeur d'un rectangle",
          statement: `Un rectangle a un périmètre de $${P}\\text{ m}$ et une longueur de $${L}\\text{ m}$.\n**Quelle est sa largeur, en m ?**`,
          type: 'exact', answer: String(l),
          hint1: 'La moitié du périmètre est égale à la longueur plus la largeur.',
          hint2: 'Le périmètre d\'un rectangle est le double de la somme « longueur + largeur » : cette somme est donc la moitié du périmètre.',
          solution: `**Étape 1 :** $P = 2 \\times (L + \\ell)$, donc $L + \\ell = ${P} \\div 2 = ${P / 2}\\text{ m}$ (demi-périmètre).\n**Étape 2 :** $\\ell = ${P / 2} - ${L} = ${l}\\text{ m}$.\nLa largeur du rectangle est **$${l}\\text{ m}$**.`,
          _v: { k: '6M1.rectside', P, L }
        }, 'Raisonner');
      }
      if (t === 3) {
        const st = this.randChoice(['circ', 'circExact', 'lshape', 'circInv']);
        if (st === 'circ') {
          const isR = Math.random() < 0.5;
          const r = this.randInt(2, 30);
          const d = isR ? 2 * r : this.randInt(3, 40);
          const res = this._6r(3.14 * d);
          const giv = isR ? `de rayon $${r}\\text{ cm}$` : `de diamètre $${d}\\text{ cm}$`;
          return mk({
            title: "Périmètre d'un disque (valeur approchée)",
            statement: `On considère un disque ${giv}.\n${this._6mCircleSvg(isR ? `${r} cm` : `${d} cm`, isR)}\n**Calculer le périmètre de ce disque en cm, en prenant $3{,}14$ comme valeur approchée de $\\pi$.**`,
            type: 'exact', answer: A(res),
            hint1: 'Le périmètre d\'un disque s\'obtient en multipliant son diamètre par $\\pi$ : $P = \\pi \\times d$.',
            hint2: isR ? 'Attention : on te donne le rayon. Le diamètre est le double du rayon, puis $P \\approx 3{,}14 \\times d$.' : 'On remplace $\\pi$ par $3{,}14$ : $P \\approx 3{,}14 \\times d$.',
            solution: `${isR ? `$d = 2 \\times ${r} = ${d}\\text{ cm}$.\n` : ''}$$P = \\pi \\times d \\approx 3{,}14 \\times ${d} = ${T(res)}\\text{ cm}$$`,
            _v: { k: '6M1.circ', d }
          });
        }
        if (st === 'circExact') {
          const r = this.randInt(2, 15);
          const u = this.randChoice(['cm', 'm', 'mm']);
          const isR = Math.random() < 0.5;
          const fmt = k => `$${k}\\pi${this._6mU(u)}$`;
          const correct = fmt(2 * r);
          const q = mk({
            title: "Périmètre exact d'un disque",
            statement: `Un disque a ${isR ? `un rayon de $${r}${this._6mU(u)}$` : `un diamètre de $${2 * r}${this._6mU(u)}$`}.\n**Quelle est la valeur exacte de son périmètre ?**`,
            hint1: 'Le périmètre d\'un disque de diamètre $d$ est $\\pi \\times d$.',
            hint2: isR ? 'On te donne le rayon : le diamètre en est le double. La valeur exacte s\'écrit avec la lettre $\\pi$.' : 'La valeur exacte garde la lettre $\\pi$ : on ne remplace pas $\\pi$ par $3{,}14$.',
            solution: `$$P = \\pi \\times ${2 * r} = ${2 * r}\\pi${this._6mU(u)}$$`,
            _v: { k: '6M1.circExact', r, u }
          });
          return this._6mcq(q, correct, [fmt(r), fmt(r * r), fmt(4 * r), fmt(2 * r + 2)]);
        }
        if (st === 'lshape') {
          const W = this.randInt(8, 18), H = this.randInt(6, 15);
          const a = this.randInt(2, W - 3), b = this.randInt(2, H - 3);
          return mk({
            title: 'Périmètre d\'une figure composée',
            statement: `Voici une figure dont tous les angles sont droits (dimensions en cm, figure non à l'échelle).\n${this._6mLShapeSvg({ bottom: `${W} cm`, left: `${H} cm`, top: `${W - a} cm`, innerV: `${b} cm` })}\n**Calculer le périmètre de cette figure en cm.**`,
            type: 'exact', answer: String(2 * (W + H)),
            hint1: 'Commence par trouver les deux longueurs manquantes à l\'aide des longueurs connues.',
            hint2: 'Dans une figure dont tous les angles sont droits, la somme des segments horizontaux du haut est égale à la longueur du bas (de même pour les segments verticaux).',
            solution: `Côtés manquants : $${W} - ${W - a} = ${a}\\text{ cm}$ et $${H} - ${b} = ${H - b}\\text{ cm}$.\n$$P = ${W} + ${H} + ${W - a} + ${b} + ${a} + ${H - b} = ${2 * (W + H)}\\text{ cm}$$`,
            _v: { k: '6M1.lshape', W, H }
          }, 'Raisonner');
        }
        const d = this.randInt(2, 40);
        const L = this._6r(3.14 * d);
        return mk({
          title: 'Retrouver le diamètre d\'un disque',
          statement: `En prenant $3{,}14$ comme valeur approchée de $\\pi$, on obtient pour le périmètre d'un disque la valeur $${T(L)}\\text{ cm}$.\n**Quel est son diamètre, en cm ?**`,
          type: 'exact', answer: String(d),
          hint1: 'Périmètre du disque $\\approx 3{,}14 \\times d$ : on cherche $d$.',
          hint2: 'Pour retrouver un facteur, on divise le produit par l\'autre facteur.',
          solution: `$3{,}14 \\times d \\approx ${T(L)}$, donc $d \\approx ${T(L)} \\div 3{,}14 = ${d}\\text{ cm}$.`,
          _v: { k: '6M1.circInv', L }
        }, 'Raisonner');
      }
      const st = this.randChoice(['stade', 'sqhalf', 'fence', 'wheel']);
      if (st === 'stade') {
        const L = this.randInt(20, 120), d = this.randInt(10, 60);
        const res = this._6r(2 * L + 3.14 * d);
        return mk({
          title: 'Périmètre d\'une piste',
          statement: `Une piste est formée de deux segments de longueur $${L}\\text{ m}$ et de deux demi-cercles de diamètre $${d}\\text{ m}$.\n${this._6mStadeSvg(`${L} m`, `${d} m`)}\n**Calculer la longueur d'un tour de piste en m (prendre $3{,}14$ pour $\\pi$).**`,
          type: 'exact', answer: A(res),
          hint1: 'Deux demi-cercles de même diamètre forment un cercle entier.',
          hint2: 'Périmètre d\'un disque de diamètre $d$ : $\\pi \\times d$. N\'oublie pas les deux segments droits.',
          solution: `Les deux demi-cercles forment un cercle de diamètre $${d}\\text{ m}$, qui mesure $\\pi \\times ${d} \\approx 3{,}14 \\times ${d} = ${T(this._6r(3.14 * d))}\\text{ m}$.\n$$\\text{Tour} \\approx 2 \\times ${L} + ${T(this._6r(3.14 * d))} = ${T(res)}\\text{ m}$$`,
          _v: { k: '6M1.stade', L, d }
        }, 'Modéliser');
      }
      if (st === 'sqhalf') {
        const c = 2 * this.randInt(2, 25);
        const res = this._6r(3 * c + 3.14 * c / 2);
        return mk({
          title: 'Carré surmonté d\'un demi-cercle',
          statement: `La figure est formée d'un carré de côté $${c}\\text{ cm}$ et d'un demi-cercle de diamètre égal au côté du carré.\n${this._6mSqHalfSvg(`${c} cm`)}\n**Calculer le périmètre de la figure en cm (prendre $3{,}14$ pour $\\pi$).**`,
          type: 'exact', answer: A(res),
          hint1: 'Le côté du carré en pointillés n\'est pas sur le contour : seuls 3 côtés comptent.',
          hint2: 'Un demi-cercle mesure la moitié du périmètre du disque de même diamètre : $\\pi \\times d \\div 2$.',
          solution: `Trois côtés du carré : $3 \\times ${c} = ${3 * c}\\text{ cm}$.\nDemi-cercle : $\\pi \\times ${c} \\div 2 \\approx 3{,}14 \\times ${c} \\div 2 = ${T(this._6r(3.14 * c / 2))}\\text{ cm}$.\n$$P \\approx ${3 * c} + ${T(this._6r(3.14 * c / 2))} = ${T(res)}\\text{ cm}$$`,
          _v: { k: '6M1.sqhalf', c }
        }, 'Modéliser');
      }
      if (st === 'fence') {
        const L = this.randInt(15, 60), l = this.randInt(8, L - 2), g = this.randInt(2, 5);
        const p = this._6r(this.randInt(25, 95) / 10);
        const len = 2 * (L + l) - g;
        const cost = this._6r(len * p);
        return mk({
          title: 'Clôturer un terrain',
          statement: `Un terrain rectangulaire mesure $${L}\\text{ m}$ sur $${l}\\text{ m}$. On veut le clôturer en laissant un portail de $${g}\\text{ m}$ sans grillage. Le grillage coûte ${X(p)} € le mètre.\n**Quel est le prix du grillage, en euros ?**`,
          type: 'exact', answer: A(cost),
          hint1: 'Calcule d\'abord le périmètre du terrain, puis retire la largeur du portail.',
          hint2: 'Périmètre du rectangle : $P = 2 \\times (L + \\ell)$. Ensuite, prix total = longueur × prix d\'un mètre.',
          solution: `Périmètre : $2 \\times (${L} + ${l}) = ${2 * (L + l)}\\text{ m}$. Grillage : $${2 * (L + l)} - ${g} = ${len}\\text{ m}$.\n$$\\text{Prix} = ${len} \\times ${T(p)} = ${T(cost)}$$ soit ${X(cost)} €.`,
          _v: { k: '6M1.fence', L, l, g, p }
        }, 'Modéliser');
      }
      const d = this.randInt(40, 75), n = this.randInt(10, 60);
      const res = this._6r(n * 3.14 * d);
      return mk({
        title: 'La roue de vélo',
        statement: `Une roue de vélo a un diamètre de $${d}\\text{ cm}$. Elle fait ${n} tours complets sans glisser.\n**Quelle distance le vélo a-t-il parcourue, en cm ? (prendre $3{,}14$ pour $\\pi$)**`,
        type: 'exact', answer: A(res),
        hint1: 'À chaque tour, le vélo avance d\'une distance égale au périmètre de la roue.',
        hint2: 'En un tour, la roue avance de son périmètre : $\\pi \\times d \\approx 3{,}14 \\times d$.',
        solution: `Un tour : $\\pi \\times ${d} \\approx 3{,}14 \\times ${d} = ${T(this._6r(3.14 * d))}\\text{ cm}$.\nLa distance parcourue vaut environ :\n$$${n} \\times ${T(this._6r(3.14 * d))} = ${T(res)}\\text{ cm}$$`,
        _v: { k: '6M1.wheel', d, n }
      }, 'Modéliser');
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6M1'];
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
G._6X_origWeight('6M1', 1, 3);
G._6X_add('6M1', 1, function () {
    const hs = gridHeights(this);
    const n = hs.length;
    let vert = hs[0] + hs[n - 1];
    for (let i = 0; i + 1 < n; i++) vert += Math.abs(hs[i] - hs[i + 1]);
    const per = 2 * n + vert;
    return this._6mQ('6M1', 1, {
      title: 'Périmètre sur un quadrillage',
      statement: `Sur le quadrillage ci-dessous, chaque carreau est un carré de $1\\text{ cm}$ de côté.\n${gridSvg(this, hs)}**Quel est le périmètre de la figure colorée, en cm ?**`,
      type: 'exact', answer: String(per), placeholder: 'Ex : 14',
      hint1: 'Fais le tour de la figure avec ton doigt en comptant les côtés de carreaux, sans en oublier ni en compter deux fois.',
      hint2: 'Le périmètre est la longueur du contour : seuls les côtés de carreaux situés sur le bord de la figure comptent.',
      solution: `**Méthode :** on parcourt le contour de la figure.\n` +
        `• Côtés horizontaux : la figure a ${n} colonnes, chacune donne un côté en haut et un côté en bas, soit $2 \\times ${n} = ${2 * n}$ côtés.\n` +
        `• Côtés verticaux : $${hs[0]}$ à gauche, $${hs[n - 1]}$ à droite et les « marches » entre colonnes, soit $${vert}$ côtés.\n` +
        `Le périmètre vaut $${2 * n} + ${vert} = ${per}$ côtés de carreau, donc **$${per}\\text{ cm}$**.`,
      _v: { k: '6M1.gridper', hs }
    }, 'Calculer');
  });
G._6X_origWeight('6M1', 2, 4);
G._6X_add('6M1', 2, function () {
    const T = x => this._6tex(x);
    if (Math.random() < 0.6) {
      const objet = this.randChoice([
        { nom: 'un verre', dmin: 6, dmax: 9 },
        { nom: 'une boîte de conserve', dmin: 7, dmax: 12 },
        { nom: 'un couvercle', dmin: 10, dmax: 16 },
        { nom: 'une assiette', dmin: 20, dmax: 27 },
        { nom: 'une horloge murale', dmin: 25, dmax: 35 },
        { nom: 'une roue de vélo', dmin: 55, dmax: 70 }
      ]);
      const d = this.randInt(objet.dmin, objet.dmax);
      const P = Math.round((Math.PI * d + this.randInt(-2, 2) * 0.1) * 2) / 2;
      const q = Math.round(P / d * 100) / 100;
      return this._6mQ('6M1', 2, {
        title: 'Mesurer le rapport du périmètre au diamètre',
        statement: `On entoure ${objet.nom} d'une ficelle pour mesurer son tour : on trouve $P = ${T(P)}\\text{ cm}$. Son diamètre mesure $d = ${d}\\text{ cm}$.\n**Calculer le quotient $P \\div d$, arrondi au centième.** *(Calculatrice permise.)*`,
        type: 'exact', answer: this._6ans(q), placeholder: 'Ex : 2,75',
        hint1: 'Divise la longueur du tour par le diamètre.',
        hint2: `Calcule $${T(P)} \\div ${d}$, puis regarde le troisième chiffre après la virgule pour arrondir au centième.`,
        solution: `$$P \\div d = ${T(P)} \\div ${d} \\approx ${T(q)}$$\nCe quotient est proche de $\\pi$, qui vaut environ $3{,}14$ : le périmètre d'un disque vaut un peu plus de $3$ fois son diamètre. Les petits écarts viennent de la précision des mesures.`,
        _v: { k: '6M1.rapport', P, d }
      }, 'Calculer');
    }
    const d = this.randInt(4, 40);
    const opt = (a, b) => `entre $${a}\\text{ cm}$ et $${b}\\text{ cm}$`;
    const q = this._6mQ('6M1', 2, {
      title: "Encadrer le périmètre d'un disque",
      statement: `Pour tout disque, le quotient du périmètre par le diamètre est le même : le périmètre vaut un peu plus de $3$ fois le diamètre.\nUn disque a pour diamètre $${d}\\text{ cm}$.\n**Sans utiliser la formule, entre quelles valeurs se trouve son périmètre ?**`,
      hint1: 'Multiplie le diamètre par le nombre indiqué dans l\'énoncé : le périmètre dépasse légèrement ce résultat.',
      hint2: `Calcule $3 \\times ${d}$ : c'est le plus petit des deux nombres cherchés.`,
      solution: `$3 \\times ${d} = ${3 * d}$ et $4 \\times ${d} = ${4 * d}$. Le périmètre vaut un peu plus de $3$ fois le diamètre, et moins de $4$ fois : il est compris **${opt(3 * d, 4 * d)}**.`,
      _v: { k: '6M1.encadre', d }
    }, 'Raisonner');
    return this._6mcq(q, opt(3 * d, 4 * d), [opt(d, 2 * d), opt(2 * d, 3 * d), opt(4 * d, 5 * d)]);
  });
G._6X_origWeight('6M1', 3, 4);
G._6X_add('6M1', 3, function () {
    const d = this.randInt(4, 40);
    const half = this._6r(3.14 * d / 2);
    const per = this._6r(d + half);
    const T = x => this._6tex(x);
    return this._6mQ('6M1', 3, {
      title: "Périmètre d'un demi-disque",
      statement: `Un demi-disque a pour diamètre $${d}\\text{ cm}$.\n**Calculer son périmètre en cm, en prenant $3{,}14$ comme valeur approchée de $\\pi$.**`,
      type: 'exact', answer: this._6ans(per),
      hint1: "Le contour d'un demi-disque est formé de deux parties : un demi-cercle et… un segment. Lequel ?",
      hint2: 'Périmètre d\'un disque de diamètre $d$ : $\\pi \\times d$ ; un demi-cercle en mesure la moitié.',
      solution: `**Étape 1 :** le demi-cercle mesure la moitié du périmètre du disque : $\\pi \\times ${d} \\div 2 \\approx 3{,}14 \\times ${d} \\div 2 = ${T(half)}\\text{ cm}$.\n` +
        `**Étape 2 :** le contour comprend aussi le diamètre, qui mesure $${d}\\text{ cm}$.\n` +
        `$$P \\approx ${T(half)} + ${d} = ${T(per)}\\text{ cm}$$\nLe périmètre du demi-disque est d'environ **$${T(per)}\\text{ cm}$**.`,
      _v: { k: '6M1.demidisque', d }
    }, 'Calculer');
  });
G._6X_origWeight('6M1', 4, 4);
G._6X_add('6M1', 4, function () {
    const d = this.randChoice([50, 60, 64, 70, 72, 80]);
    const Dm = this.randInt(2, 30) * 50;
    const tour = this._6r(3.14 * d);
    const nb = Math.floor(Dm * 100 / tour);
    const T = x => this._6tex(x);
    return this._6mQ('6M1', 4, {
      title: 'Combien de tours de roue ?',
      statement: `Une roue a un diamètre de $${d}\\text{ cm}$. Le vélo doit parcourir $${T(Dm)}\\text{ m}$.\n**Combien de tours complets la roue fait-elle sur ce trajet ?** *(Prendre $3{,}14$ pour $\\pi$.)*`,
      type: 'exact', answer: String(nb), placeholder: 'Ex : 250',
      hint1: 'Calcule la distance parcourue en un tour de roue, puis cherche combien de fois elle « rentre » dans la distance totale (même unité !).',
      hint2: "En un tour, la roue avance de son périmètre : $\\pi \\times d$. Et $1\\text{ m} = 100\\text{ cm}$.",
      solution: `**Étape 1 :** un tour de roue : $\\pi \\times ${d} \\approx 3{,}14 \\times ${d} = ${T(tour)}\\text{ cm}$.\n` +
        `**Étape 2 :** on convertit : $${T(Dm)}\\text{ m} = ${T(Dm * 100)}\\text{ cm}$.\n` +
        `**Étape 3 :** $${T(Dm * 100)} \\div ${T(tour)} \\approx ${T(Math.floor(Dm * 100 / tour * 100) / 100)}$.\n` +
        `La roue fait donc **${nb} tours complets** (le tour suivant n'est pas terminé).`,
      _v: { k: '6M1.tours', d, Dm }
    }, 'Modéliser');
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
erreur_6M1() {
      const m = rnd(2, 6), c = rnd(3, 9) * 10;
      const P = 2 * (m * 100 + c);
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'périmètre et unités', intro: `Un rectangle mesure $${m}$ m sur $${c}$ cm. ${nom()} calcule son périmètre en centimètres.`, fausse: 1,
          lignes: [{ t: `$${m}$ m $= ${m * 10}$ cm`, c: `${m * 100} = ${m * 10}` }, `$${m * 10} + ${c} = ${m * 10 + c}$`, { t: `Le périmètre est $2 \\times ${m * 10 + c} = ${2 * (m * 10 + c)}$ cm.`, c: `${2 * (m * 10 + c)} = ${P}` }],
          pourquoi: `Dans un mètre, il y a $100$ centimètres : $${m}$ m $= ${m * 100}$ cm.`,
          correction: `$${m * 100} + ${c} = ${m * 100 + c}$, puis $2 \\times ${m * 100 + c} = ${P}$ cm.`,
          demande: 'Quel est le périmètre, en centimètres ?', reponse: P, cible: String(P),
          indice: 'Commence par vérifier les unités.', indice2: 'Combien de centimètres y a-t-il dans un mètre ?'
        };
      }
      return {
        type: 'relations', sujet: 'périmètre et unités', intro: `Un rectangle mesure $${m}$ m sur $${c}$ cm. ${nom()} calcule son périmètre en centimètres.`, fausse: 3,
        lignes: [{ t: `$${m}$ m $= ${m * 100}$ cm`, c: `${m * 100} = ${m * 100}` }, `$${m * 100} + ${c} = ${m * 100 + c}$`, { t: `Le périmètre est donc $${m * 100 + c}$ cm.`, c: `${m * 100 + c} = ${P}` }],
        pourquoi: 'Longueur plus largeur, ce n\'est que la moitié du tour : un rectangle a deux longueurs et deux largeurs.',
        correction: `$2 \\times ${m * 100 + c} = ${P}$ cm.`,
        demande: 'Quel est le périmètre, en centimètres ?', reponse: P, cible: String(P),
        indice: 'Dessine le rectangle et repasse tout son contour.', indice2: 'Combien de côtés as-tu comptés ?'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6M1"] = "e3afbc";
