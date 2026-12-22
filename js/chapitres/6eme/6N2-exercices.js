// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6numberLine({ start = 0, step = 1, nTicks = 10, points = [], shown = null, sub = 1 }) {
      const W = 340, H = 80, x0 = 20, x1 = 320, y = 46;
      const total = nTicks * sub;
      const px = (v) => x0 + ((v - start) / (step * nTicks)) * (x1 - x0);
      let inner = `<line x1="${x0}" y1="${y}" x2="${x1 + 12}" y2="${y}" stroke="var(--text-main, #334155)" stroke-width="2"/>`;
      inner += `<polygon points="${x1 + 12},${y - 4} ${x1 + 18},${y} ${x1 + 12},${y + 4}" fill="var(--text-main, #334155)"/>`;
      for (let i = 0; i <= total; i++) {
        const v = start + (i * step) / sub;
        const x = px(v);
        const major = i % sub === 0;
        inner += `<line x1="${x}" y1="${y - (major ? 7 : 4)}" x2="${x}" y2="${y + (major ? 7 : 4)}" stroke="var(--text-main, #334155)" stroke-width="${major ? 1.6 : 1}"/>`;
      }
      const shownVals = shown || [start, start + step];
      for (const v of shownVals) {
        inner += this._6svgText(px(v), y + 24, this._6txt(v), { size: 11 });
      }
      for (const p of points) {
        const x = px(p.value);
        inner += `<circle cx="${x}" cy="${y}" r="3.5" fill="#dc2626"/>`;
        inner += this._6svgText(x, y - 14, p.label, { size: 13, fill: '#dc2626', weight: '800' });
      }
      return this._6svg(W, H, inner, 340);
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const PRENOMS6 = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina', 'Yanis', 'Emma'];
const PH_DEC = 'Ex : 12,5';
const PH_INT = 'Ex : 24';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6A_fix2(h) {
      return `${Math.floor(h / 100)}{,}${String(h % 100).padStart(2, '0')}`;
    },
generate6N2(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const id = '6N2';
      const sk = 'Raisonner';
      const tx = v => this._6tex(v);
      const SYM = ['$<$', '$>$', '$=$'];
      if (t === 1) {
        const sub = this.randChoice(['comparer', 'abscisse', 'arrondi_unite']);
        if (sub === 'comparer') {
          const a = this.randInt(0, 50);
          const x = a * 100 + this.randInt(1, 9) * 10;
          let y = Math.random() < 0.15 ? x : a * 100 + this.randInt(1, 99);
          if (y !== x && Math.random() < 0.3) y = (a + this.randChoice([-1, 1])) * 100 + this.randInt(1, 99);
          if (y < 0) y = x + 7;
          const correct = x < y ? '$<$' : x > y ? '$>$' : '$=$';
          const q = this._6A_q(id, t, 'Comparer', {
            title: 'Comparer deux nombres décimaux',
            statement: `Choisir le symbole qui convient :\n$$${tx(x / 100)} \\dots ${this._6A_fix2(y)}$$`,
            hint1: 'Compare d\'abord les parties entières, puis les dixièmes, puis les centièmes.',
            hint2: 'Tu peux ajouter des zéros à droite de la partie décimale pour avoir autant de chiffres après la virgule.',
            solution: `On écrit les deux nombres avec deux décimales : $${this._6A_fix2(x)}$ et $${this._6A_fix2(y)}$.\nDonc $${tx(x / 100)}$ ${correct} $${this._6A_fix2(y)}$.`,
            _v: { k: '6N2.comparer', x, y }
          });
          return this._6mcq(q, correct, SYM);
        }
        if (sub === 'abscisse') {
          const s = this.randInt(0, 20);
          let k = this.randInt(1, 29);
          if (k % 10 === 0) k += 3;
          const val = this._6r(s + k / 10);
          const fig = this._6numberLine({ start: s, step: 1, nTicks: 3, sub: 10, points: [{ label: 'A', value: val }], shown: [s, s + 1] });
          return this._6A_q(id, t, 'Représenter', {
            title: 'Lire une abscisse sur une demi-droite graduée',
            statement: `Sur la demi-droite graduée ci-dessous, l'unité est partagée en 10 parts égales.\n${fig}\n**Quelle est l'abscisse du point A ?**`,
            type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
            hint1: 'Entre deux graduations entières, il y a 10 petits intervalles : chacun vaut un dixième.',
            hint2: 'Repère la graduation entière située juste avant le point, puis compte les petites graduations à partir d\'elle.',
            solution: `Chaque petite graduation vaut $0{,}1$. Le point A est à ${k} graduation${k > 1 ? 's' : ''} de $${s}$ : son abscisse est **$${tx(val)}$**.`,
            _v: { k: '6N2.abscisse', s, j: k, div: 10 }
          });
        }
        let x = this.randInt(100, 99999);
        if (x % 100 === 50) x += 1;
        const ans = Math.round(x / 100);
        return this._6A_q(id, t, 'Calculer', {
          title: 'Arrondir à l\'unité',
          statement: `Donner l'arrondi à l'unité de $${tx(x / 100)}$.`,
          type: 'exact', answer: String(ans), placeholder: PH_INT,
          hint1: 'Encadre le nombre entre deux entiers consécutifs, puis choisis le plus proche.',
          hint2: 'On regarde le chiffre des dixièmes : de zéro à quatre, on garde l\'entier inférieur ; de cinq à neuf, on passe à l\'entier supérieur.',
          solution: `$${Math.floor(x / 100)} < ${tx(x / 100)} < ${Math.floor(x / 100) + 1}$ et le chiffre des dixièmes est ${Math.floor(x / 10) % 10}.\nL'arrondi à l'unité est **${ans}**.`,
          _v: { k: '6N2.arrondi', x, scale: 100, prec: 0 }
        });
      }
      if (t === 2) {
        const sub = this.randChoice(['arrondi', 'encadrement', 'abscisse_fine', 'extremum']);
        if (sub === 'arrondi') {
          const prec = this.randChoice([1, 2]);
          let x = this.randInt(1001, 99999);
          if (prec === 1 && x % 100 === 50) x += 3;
          if (prec === 2 && x % 10 === 5) x += 1;
          const ans = Math.round(x / Math.pow(10, 3 - prec)) / Math.pow(10, prec);
          const nom = prec === 1 ? 'au dixième' : 'au centième';
          return this._6A_q(id, t, 'Calculer', {
            title: `Arrondir ${nom}`,
            statement: `Donner l'arrondi ${nom} de $${tx(x / 1000)}$.`,
            type: 'exact', answer: this._6ans(ans), placeholder: PH_DEC,
            hint1: `Encadre le nombre ${nom} près, puis choisis la valeur la plus proche.`,
            hint2: `On regarde le chiffre ${prec === 1 ? 'des centièmes' : 'des millièmes'} : de zéro à quatre, on garde ; de cinq à neuf, on arrondit au-dessus.`,
            solution: `Le chiffre ${prec === 1 ? 'des centièmes' : 'des millièmes'} de $${tx(x / 1000)}$ est ${prec === 1 ? Math.floor(x / 10) % 10 : x % 10}.\nL'arrondi ${nom} est **$${tx(ans)}$**.`,
            _v: { k: '6N2.arrondi', x, scale: 1000, prec }
          });
        }
        if (sub === 'encadrement') {
          const prec = this.randChoice([0, 1, 2]);
          let x = this.randInt(1001, 999999);
          const st = Math.pow(10, 3 - prec);
          if (x % st === 0) x += 1;
          const lo = Math.floor(x / st) * st;
          const enc = (a, b) => `$${tx(a / 1000)} < ${tx(x / 1000)} < ${tx(b / 1000)}$`;
          const nom = ['à l\'unité', 'au dixième', 'au centième'][prec];
          const correct = enc(lo, lo + st);
          const other = prec === 0 ? 100 : prec === 1 ? 10 : 1000;
          const lo2 = Math.floor(x / other) * other;
          const q = this._6A_q(id, t, sk, {
            title: `Encadrer ${nom}`,
            statement: `Quel est l'encadrement de $${tx(x / 1000)}$ ${nom} ?`,
            hint1: `Les deux bornes doivent être consécutives ${nom} près.`,
            hint2: 'La borne de gauche s\'obtient en « coupant » le nombre au bon rang.',
            solution: `Encadrement ${nom} : ${correct}.`,
            _v: { k: '6N2.encadrement', x, prec }
          });
          return this._6mcq(q, correct, [enc(lo2, lo2 + other), enc(lo - st, lo), enc(lo + st, lo + 2 * st), enc(lo, lo + 2 * st)]);
        }
        if (sub === 'abscisse_fine') {
          const s10 = this.randInt(0, 99);
          let k = this.randInt(1, 29);
          if (k % 10 === 0) k += 1;
          const s = s10 / 10;
          const val = this._6r(s + k / 100);
          const fig = this._6numberLine({ start: s, step: 0.1, nTicks: 3, sub: 10, points: [{ label: 'B', value: val }], shown: [s, this._6r(s + 0.1)] });
          return this._6A_q(id, t, 'Représenter', {
            title: 'Lire une abscisse au centième',
            statement: `Lire l'abscisse du point B.\n${fig}`,
            type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
            hint1: 'Calcule l\'écart entre les deux graduations numérotées, puis divise-le par le nombre de petits intervalles.',
            hint2: 'Un dixième partagé en 10 parts égales donne des centièmes : chaque petite graduation vaut un centième.',
            solution: `Chaque petite graduation vaut $0{,}01$. B est à ${k} graduation${k > 1 ? 's' : ''} de $${tx(s)}$ : $${tx(s)} + ${tx(k / 100)} = ${tx(val)}$.`,
            _v: { k: '6N2.abscisse', s: s10 / 10, j: k, div: 100 }
          });
        }
        const a = this.randInt(0, 30);
        let ds;
        do {
          ds = [this.randInt(1, 9) * 100, this.randInt(10, 99) * 10, this.randInt(100, 999), this.randInt(1, 9) * 100 + this.randInt(1, 9)];
        } while (new Set(ds).size < 4);
        const mode = this.randChoice(['max', 'min']);
        const vals = ds.map(d => a * 1000 + d);
        const target = mode === 'max' ? Math.max(...vals) : Math.min(...vals);
        const strs = vals.map(v => `$${tx(v / 1000)}$`);
        const noms = this.shuffle(PRENOMS6).slice(0, 4);
        const ctx = this.randChoice([
          { u: 'kg', s: 'Quatre colis ont été pesés', max: 'Quelle est la masse du colis le plus lourd ?', min: 'Quelle est la masse du colis le plus léger ?' },
          { u: 'm', s: 'Quatre rouleaux de ficelle ont été mesurés', max: 'Quelle est la longueur du rouleau le plus long ?', min: 'Quelle est la longueur du rouleau le plus court ?' },
          { u: 'L', s: 'Quatre récipients ont été remplis d\'eau', max: 'Quel est le volume du récipient le plus rempli ?', min: 'Quel est le volume du récipient le moins rempli ?' },
          { u: 'km', s: 'Quatre randonneurs ont noté la distance parcourue dans la journée', max: 'Quelle est la plus grande distance parcourue ?', min: 'Quelle est la plus petite distance parcourue ?' },
          { u: '', s: '', max: '', min: '' }
        ]);
        const stmt = ctx.u
          ? `${ctx.s} :\n${vals.map((v, j) => `• ${noms[j]} : $${tx(v / 1000)}$ ${ctx.u}`).join('\n')}\n**${ctx[mode]}**`
          : `Parmi les nombres ${strs.join(' ; ')}, lequel est **le plus ${mode === 'max' ? 'grand' : 'petit'}** ?`;
        const q = this._6A_q(id, t, 'Comparer', {
          title: mode === 'max' ? 'Trouver le plus grand décimal' : 'Trouver le plus petit décimal',
          statement: stmt,
          hint1: 'Le nombre de chiffres après la virgule ne dit rien de la taille du nombre !',
          hint2: 'Complète avec des zéros pour avoir trois chiffres après la virgule, puis compare.',
          solution: `Avec trois décimales : ${vals.map(v => `$${tx(v / 1000)}$ → $${Math.floor(v / 1000)}{,}${String(v % 1000).padStart(3, '0')}$`).join(' ; ')}.\nLe plus ${mode === 'max' ? 'grand' : 'petit'} est **$${tx(target / 1000)}$**.`,
          _v: { k: '6N2.extremum', a, ds, mode }
        });
        return this._6mcq(q, `$${tx(target / 1000)}$`, strs);
      }
      if (t === 3) {
        const sub = this.randChoice(['intercaler', 'ranger', 'pas', 'arrondi_dizaine']);
        if (sub === 'intercaler') {
          const n = this.randInt(10, 199);
          let k; do { k = this.randInt(1, 9); } while (k === n % 10);
          const correct = `$${tx((n * 10 + k) / 100)}$`;
          const q = this._6A_q(id, t, sk, {
            title: 'Intercaler un nombre décimal',
            statement: `Quel nombre est compris entre $${tx(n / 10)}$ et $${tx((n + 1) / 10)}$ ?`,
            hint1: `Écris les deux bornes avec deux décimales : $${this._6A_fix2(n * 10)}$ et $${this._6A_fix2(n * 10 + 10)}$.`,
            hint2: 'Entre deux dixièmes consécutifs, on peut toujours intercaler des centièmes.',
            solution: `$${this._6A_fix2(n * 10)} < ${tx((n * 10 + k) / 100)} < ${this._6A_fix2(n * 10 + 10)}$, donc la réponse est ${correct}.`,
            _v: { k: '6N2.intercaler', n, j: k }
          });
          return this._6mcq(q, correct, [
            `$${tx((n * 10 + 10 + k) / 100)}$`,
            `$${tx((n * 10 - 10 + k) / 100)}$`,
            `$${tx((Math.floor(n / 10) * 100 + k * 10 + n % 10) / 100)}$`
          ]);
        }
        if (sub === 'ranger') {
          const a = this.randInt(0, 20);
          let ds;
          do {
            ds = [this.randInt(1, 9) * 100, this.randInt(1, 9) * 10 + this.randInt(1, 9) * 100, this.randInt(101, 999), this.randInt(1, 9) * 10];
          } while (new Set(ds).size < 4 || new Set(ds.map(d => String(d).replace(/0+$/, '').length)).size < 2);
          const vals = ds.map(d => a * 1000 + d);
          const str = arr => `$${arr.map(v => tx(v / 1000)).join(' < ')}$`;
          const sorted = vals.slice().sort((p, q2) => p - q2);
          const correct = str(sorted);
          const decPart = v => parseInt(String(this._6r(v / 1000)).split('.')[1] || '0', 10);
          const wrong1 = str(vals.slice().sort((p, q2) => decPart(p) - decPart(q2) || p - q2));
          const wrong2 = str(sorted.slice().reverse());
          const wrong3 = str([sorted[1], sorted[0], sorted[2], sorted[3]]);
          const wrong4 = str([sorted[0], sorted[2], sorted[1], sorted[3]]);
          const q = this._6A_q(id, t, sk, {
            title: 'Ranger des décimaux dans l\'ordre croissant',
            statement: `Ranger dans l'ordre **croissant** les nombres : $${vals.map(v => tx(v / 1000)).join(' \\; ; \\; ')}$.`,
            hint1: 'Ordre croissant : du plus petit au plus grand.',
            hint2: 'Écris tous les nombres avec trois chiffres après la virgule pour les comparer.',
            solution: `Avec trois décimales, on compare facilement : ${correct}.`,
            _v: { k: '6N2.ranger', a, ds }
          });
          return this._6mcq(q, correct, [wrong1, wrong2, wrong3, wrong4]);
        }
        if (sub === 'pas') {
          let step, n;
          do {
            step = this.randChoice([0.1, 0.2, 0.25, 0.5, 2, 2.5, 5]);
            n = this.randInt(2, 10);
          } while (Math.abs(this._6r(step * n) - Math.round(step * n)) > 1e-9);
          const A = this.randInt(0, 30);
          const B = A + Math.round(step * n);
          return this._6A_q(id, t, 'Représenter', {
            title: 'Trouver le pas d\'une graduation',
            statement: `Sur une demi-droite graduée, l'intervalle entre les graduations $${A}$ et $${B}$ est partagé en $${n}$ parts égales.\n**Quelle est la valeur d'une part ?**`,
            type: 'exact', answer: this._6ans(step), placeholder: PH_DEC,
            hint1: 'Calcule d\'abord l\'écart entre les deux graduations, puis partage-le équitablement.',
            hint2: 'Valeur d\'une part = écart entre les graduations ÷ nombre de parts égales.',
            solution: `$$(${B} - ${A}) \\div ${n} = ${B - A} \\div ${n} = ${tx(step)}$$`,
            _v: { k: '6N2.pas', A, B, n }
          });
        }
        const prec = this.randChoice([10, 100]);
        let x = this.randInt(1600, 99999);
        if (x % (prec * 10) === prec * 5) x += 1;
        const ans = Math.round(x / (prec * 10)) * prec;
        return this._6A_q(id, t, 'Calculer', {
          title: `Arrondir à la ${prec === 10 ? 'dizaine' : 'centaine'}`,
          statement: `Donner l'arrondi à la ${prec === 10 ? 'dizaine' : 'centaine'} de $${tx(x / 10)}$.`,
          type: 'exact', answer: String(ans), placeholder: PH_INT,
          hint1: `Encadre le nombre entre deux multiples de ${prec} consécutifs.`,
          hint2: 'Choisis la borne la plus proche du nombre.',
          solution: `$${Math.floor(x / (prec * 10)) * prec} < ${tx(x / 10)} < ${Math.floor(x / (prec * 10)) * prec + prec}$ ; le plus proche est **${ans}**.`,
          _v: { k: '6N2.arrondi', x, scale: 10, prec: prec === 10 ? -1 : -2 }
        });
      }
      const sub = this.randChoice(['chiffre_manquant', 'abscisse_fine', 'arrondi_possible', 'infinite']);
      if (sub === 'chiffre_manquant') {
        const a = this.randInt(1, 30), d = this.randInt(1, 8);
        let t1 = this.randInt(0, 9), t2 = this.randInt(0, 9);
        if (t1 === t2) t2 = (t2 + 3) % 10;
        const mode = this.randChoice(['max', 'min']);
        const ans = mode === 'max' ? (t1 < t2 ? d : d - 1) : (t1 > t2 ? d : d + 1);
        const rel = mode === 'max' ? '<' : '>';
        return this._6A_q(id, t, sk, {
          title: 'Chiffre manquant',
          statement: `Quel est le **plus ${mode === 'max' ? 'grand' : 'petit'}** chiffre que l'on peut écrire à la place de $\\square$ pour que :\n$$${a}{,}\\square ${t1} ${rel} ${a}{,}${d}${t2}$$`,
          type: 'exact', answer: String(ans), placeholder: 'Ex : 4',
          hint1: 'Les parties entières sont égales : compare d\'abord les chiffres des dixièmes.',
          hint2: 'Deux décimaux de même partie entière se comparent par les dixièmes ; si les dixièmes sont égaux, ce sont les centièmes qui départagent.',
          solution: `**Étape 1 :** si le chiffre des dixièmes $\\square$ est ${mode === 'max' ? 'plus petit' : 'plus grand'} que $${d}$, l'inégalité est toujours vraie.\n**Étape 2 :** si $\\square = ${d}$, on compare les centièmes $${t1}$ et $${t2}$ : $${a}{,}${d}${t1}$ ${(t1 < t2) === (mode === 'max') ? 'convient' : 'ne convient pas'}.\n**Conclusion :** le ${mode === 'max' ? 'plus grand' : 'plus petit'} chiffre possible est **${ans}** ($${a}{,}${ans}${t1} ${rel} ${a}{,}${d}${t2}$).`,
          _v: { k: '6N2.manquant', d, t1, t2, mode }
        });
      }
      if (sub === 'abscisse_fine') {
        const s100 = this.randInt(1, 999);
        let k = this.randInt(1, 29);
        if (k % 10 === 0) k += 1;
        const s = s100 / 100;
        const val = this._6r(s + k / 1000);
        const fig = this._6numberLine({ start: s, step: 0.01, nTicks: 3, sub: 10, points: [{ label: 'C', value: val }], shown: [s, this._6r(s + 0.01)] });
        return this._6A_q(id, t, 'Représenter', {
          title: 'Lire une abscisse au millième',
          statement: `Lire l'abscisse du point C.\n${fig}`,
          type: 'exact', answer: this._6ans(val), placeholder: PH_DEC,
          hint1: `L'écart entre les deux graduations repérées est $0{,}01$, partagé en 10 parts égales.`,
          hint2: 'Chaque petite graduation vaut donc un millième : $0{,}001$.',
          solution: `Chaque petite graduation vaut $0{,}001$. C est à ${k} graduation${k > 1 ? 's' : ''} de $${tx(s)}$ : $${tx(s)} + ${tx(k / 1000)} = ${tx(val)}$.`,
          _v: { k: '6N2.abscisse', s, j: k, div: 1000 }
        });
      }
      if (sub === 'arrondi_possible') {
        const tt = this.randInt(11, 499);
        const c = tt * 10 + this.randChoice([-4, -3, -2, -1, 1, 2, 3, 4]);
        const correct = `$${tx(c / 100)}$`;
        const q = this._6A_q(id, t, sk, {
          title: 'Retrouver un nombre à partir de son arrondi',
          statement: `L'arrondi au dixième d'un nombre est $${tx(tt / 10)}$.\n**Lequel de ces nombres peut-il être ?**`,
          hint1: `Les nombres dont l'arrondi au dixième est $${tx(tt / 10)}$ sont plus proches de $${tx(tt / 10)}$ que des dixièmes voisins.`,
          hint2: 'Pour arrondir au dixième, on regarde le chiffre des centièmes : de 0 à 4, on garde le dixième ; de 5 à 9, on passe au dixième supérieur.',
          solution: `Un nombre a pour arrondi au dixième $${tx(tt / 10)}$ lorsqu'il est plus proche de $${tx(tt / 10)}$ que de $${tx((tt - 1) / 10)}$ et de $${tx((tt + 1) / 10)}$ : il faut $${tx((tt * 10 - 5) / 100)} \\le x < ${tx((tt * 10 + 5) / 100)}$.\nParmi les propositions, seul ${correct} est dans cet intervalle.`,
          _v: { k: '6N2.arrondipossible', tt, c }
        });
        return this._6mcq(q, correct, [`$${tx((tt * 10 - 6) / 100)}$`, `$${tx((tt * 10 + 5) / 100)}$`, `$${tx((tt * 10 + 12) / 100)}$`, `$${tx((tt * 10 - 13) / 100)}$`]);
      }
      const a10 = this.randInt(1, 999);
      const q = this._6A_q(id, t, sk, {
        title: 'Combien de décimaux entre deux nombres ?',
        statement: `Combien existe-t-il de nombres décimaux compris entre $${tx(a10 / 10)}$ et $${tx((a10 + 1) / 10)}$ ?`,
        hint1: 'Pense aux centièmes, puis aux millièmes, puis aux dix-millièmes…',
        hint2: `Entre deux décimaux différents, on peut toujours en intercaler un autre.`,
        solution: `On peut intercaler $${tx((a10 * 10 + 5) / 100)}$, puis $${tx((a10 * 100 + 51) / 1000)}$, et ainsi de suite sans fin : il y en a **une infinité**.`,
        _v: { k: '6N2.infini', a10 }
      });
      return this._6mcq(q, 'Une infinité', ['9', '10', 'Aucun']);
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N2'];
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
const PH_INT = 'Ex : 24';
G._6X_add('6N2', 1, function () {
    const s = this.randInt(0, 30);
    let j;
    do { j = this.randInt(1, 9); } while (j === 5);
    const cand = [j, 10 - j, j + 10, j + 1].filter((v, i, a) => a.indexOf(v) === i && v > 0 && v < 20);
    while (cand.length < 4) { const v = this.randInt(1, 19); if (!cand.includes(v) && v !== 10) cand.push(v); }
    const labels = ['A', 'B', 'C', 'D'];
    const sorted = cand.slice().sort((a, b) => a - b);
    const pts = sorted.map((v, i) => [labels[i], v]);
    const x = this._6r(s + j / 10);
    const fig = this._6numberLine({ start: s, step: 1, nTicks: 2, sub: 10, points: pts.map(([l, v]) => ({ label: l, value: this._6r(s + v / 10) })), shown: [s, s + 1, s + 2] });
    const correct = pts.find(p => p[1] === j)[0];
    const q = this._6A_q('6N2', 1, 'Représenter', {
      title: 'Repérer un point d\'abscisse donnée',
      statement: `Sur cette demi-droite graduée, chaque unité est partagée en 10 parts égales.\n${fig}\n**Quel point a pour abscisse $${this._6tex(x)}$ ?**`,
      hint1: 'Repère d\'abord la bonne graduation entière, puis compte les petites graduations vers la droite.',
      hint2: 'Une unité partagée en 10 parts égales : chaque petite graduation vaut un dixième.',
      solution: `Chaque petite graduation vaut $0{,}1$. $${this._6tex(x)} = ${s} + ${this._6tex(j / 10)}$ : on part de $${s}$ et on avance de ${j} petites graduations.\nC'est le point **${correct}**.`,
      _v: { k: '6N2.placer', s, j, pts }
    });
    return this._6mcq(q, correct, labels.filter(l => l !== correct));
  });
G._6X_add('6N2', 1, function () {
    let t10;
    do { t10 = this.randInt(11, 499); } while (t10 % 10 === 0);
    const lo = t10 * 10 - this.randInt(1, 9), hi = t10 * 10 + this.randInt(1, 9);
    return this._6A_q('6N2', 1, 'Chercher', {
      title: 'Intercaler un nombre à un chiffre après la virgule',
      statement: `Donner le nombre décimal qui s'écrit avec **un seul chiffre après la virgule** (non nul) et qui est compris entre $${this._6tex(lo / 100)}$ et $${this._6tex(hi / 100)}$.`,
      type: 'exact', answer: this._6ans(t10 / 10), placeholder: PH_DEC,
      hint1: 'Écris les deux bornes avec deux chiffres après la virgule et cherche un dixième « rond » entre elles.',
      hint2: 'Pour comparer deux décimaux, on compare d\'abord les parties entières, puis les dixièmes, puis les centièmes.',
      solution: `On encadre les bornes au dixième : $${this._6tex((t10 - 1) / 10)} < ${this._6tex(lo / 100)}$ et $${this._6tex(hi / 100)} < ${this._6tex((t10 + 1) / 10)}$.\nLe seul nombre à un chiffre après la virgule situé entre les deux bornes est donc $${this._6tex(t10 / 10)}$ : $${this._6tex(lo / 100)} < ${this._6tex(t10 / 10)} < ${this._6tex(hi / 100)}$.\nRéponse : **$${this._6tex(t10 / 10)}$**.`,
      _v: { k: '6N2.intercale1', lo, hi }
    });
  });
G._6X_origWeight('6N2', 1, 3);
G._6X_add('6N2', 4, function () {
    const a = this.randInt(10, 900);
    const w = this.randInt(2, 14);
    const b = a + w;
    const ans = w * 10 - 1;
    return this._6A_q('6N2', 4, 'Raisonner', {
      title: 'Combien de nombres au centième entre deux décimaux ?',
      statement: `On s'intéresse aux nombres qui s'écrivent avec au plus deux chiffres après la virgule (comme $${this._6tex((a * 10 + 3) / 100)}$ ou $${this._6tex((a + 1) / 10)}$).\n**Combien de ces nombres sont strictement compris entre $${this._6tex(a / 10)}$ et $${this._6tex(b / 10)}$ ?**`,
      type: 'exact', answer: String(ans), placeholder: PH_INT,
      hint1: 'Écris les deux bornes en centièmes : combien de centièmes séparent-elles ?',
      hint2: 'Entre deux nombres entiers distants de n, il y a n − 1 entiers strictement compris entre eux.',
      solution: `**Étape 1 :** en centièmes, $${this._6tex(a / 10)} = \\frac{${a * 10}}{100}$ et $${this._6tex(b / 10)} = \\frac{${b * 10}}{100}$.\n**Étape 2 :** les nombres cherchés correspondent aux entiers strictement compris entre $${a * 10}$ et $${b * 10}$ : il y en a $${b * 10} - ${a * 10} - 1 = ${ans}$.\nRéponse : **${ans}** nombres.`,
      _v: { k: '6N2.nbentre', a, b }
    });
  });
G._6X_origWeight('6N2', 4, 4);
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
erreur_6N2() {
      const e = rnd(2, 19), d = rnd(4, 8), c1 = rnd(1, d - 2), c2 = rnd(2, 9), z = rnd(1, 9);
      const A = `${e}{,}${d}`, B = `${e}{,}${c1}${c2}`, C = `${e}{,}0${z}`;
      return {
        type: 'relations', sujet: 'comparer des décimaux', intro: `${nom()} range $${A}$ ; $${B}$ et $${C}$ dans l'ordre croissant.`, fausse: 2,
        lignes: [`$${C} < ${B}$`, `$${A} < ${B}$, car $${d} < ${c1}${c2}$`, { t: `L'ordre croissant commence par $${C}$ et finit par $${B}$.`, c: `${e}.${d} < ${e}.${c1}${c2}` }],
        pourquoi: `On ne compare pas les parties décimales comme des entiers : $${A} = ${A}0$, et $${d}0$ centièmes, c'est plus que $${c1}${c2}$ centièmes.`,
        correction: `$${C} < ${B} < ${A}$.`,
        demande: 'Quel est le plus grand des trois nombres ?', reponse: `${e},${d}`, cible: `${e}.${d}`,
        indice: 'Compare d\'abord les chiffres des dixièmes.', indice2: 'Écris les trois nombres avec autant de chiffres après la virgule : tu peux ajouter des zéros à droite.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N2"] = "e3afbc";
