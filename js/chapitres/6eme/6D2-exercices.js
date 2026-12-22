// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6D2colors: [['rouge', 'rouges'], ['bleue', 'bleues'], ['verte', 'vertes'], ['jaune', 'jaunes'], ['noire', 'noires'], ['blanche', 'blanches']],
_6D2event(n, allowTrivial) {
      const kinds = ['pair', 'impair', 'mult3', 'geq', 'lt', 'eq', 'leq'];
      if (n >= 8) kinds.push('mult4');
      const kind = this.randChoice(kinds);
      let m = 0, txt = '';
      if (kind === 'pair') txt = 'obtenir un nombre pair';
      else if (kind === 'impair') txt = 'obtenir un nombre impair';
      else if (kind === 'mult3') txt = 'obtenir un multiple de 3';
      else if (kind === 'mult4') txt = 'obtenir un multiple de 4';
      else if (kind === 'geq') { m = allowTrivial ? this.randInt(1, n + 2) : this.randInt(2, n); txt = `obtenir un nombre supérieur ou égal à ${m}`; }
      else if (kind === 'lt') { m = allowTrivial ? this.randInt(1, n + 3) : this.randInt(2, n); txt = `obtenir un nombre strictement inférieur à ${m}`; }
      else if (kind === 'leq') { m = allowTrivial ? this.randInt(1, n + 3) : this.randInt(1, n - 1); txt = `obtenir un nombre inférieur ou égal à ${m}`; }
      else { m = allowTrivial ? this.randInt(1, n + 4) : this.randInt(1, n); txt = `obtenir le nombre ${m}`; }
      const fav = [];
      for (let f = 1; f <= n; f++) {
        const ok = kind === 'pair' ? f % 2 === 0 : kind === 'impair' ? f % 2 === 1 : kind === 'mult3' ? f % 3 === 0 : kind === 'mult4' ? f % 4 === 0
          : kind === 'geq' ? f >= m : kind === 'lt' ? f < m : kind === 'leq' ? f <= m : f === m;
        if (ok) fav.push(f);
      }
      return { kind, m, txt, fav };
    },
_6D2urn() {
      const nc = this.randInt(2, 3);
      const cols = this.shuffle(this._6D2colors).slice(0, nc);
      const counts = cols.map(() => this.randInt(1, 9));
      const desc = cols.map((c, i) => `${counts[i]} boule${counts[i] > 1 ? 's' : ''} ${counts[i] > 1 ? c[1] : c[0]}`);
      const txt = desc.length === 2 ? `${desc[0]} et ${desc[1]}` : `${desc[0]}, ${desc[1]} et ${desc[2]}`;
      return { cols, counts, txt };
    },
_6D2wheel(sectors) {
      const R = 70, cx = 90, cy = 85, n = sectors.length;
      const fills = { rouge: '#ef4444', bleu: '#3b82f6', vert: '#22c55e', jaune: '#facc15' };
      let inner = '';
      for (let i = 0; i < n; i++) {
        const a0 = (2 * Math.PI * i) / n - Math.PI / 2, a1 = (2 * Math.PI * (i + 1)) / n - Math.PI / 2;
        const x0 = (cx + R * Math.cos(a0)).toFixed(2), y0 = (cy + R * Math.sin(a0)).toFixed(2);
        const x1 = (cx + R * Math.cos(a1)).toFixed(2), y1 = (cy + R * Math.sin(a1)).toFixed(2);
        inner += `<path d="M${cx},${cy} L${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1} Z" fill="${fills[sectors[i]]}" fill-opacity="0.8" stroke="#ffffff" stroke-width="2"/>`;
      }
      inner += `<polygon points="${cx - 7},6 ${cx + 7},6 ${cx},20" fill="var(--text-main, #334155)"/>`;
      return this._6svg(180, 170, inner, 200);
    },
generate6D2(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const base = (title, extra) => Object.assign({ chapterId: '6D2', tier: t, title: t === 4 ? `Défi : ${title}` : title, skill: 'Raisonner' }, extra);
      const LBL = { c: 'Certain', i: 'Impossible', p: 'Possible (ni certain, ni impossible)' };
      if (t === 1) {
        const sub = this.randChoice(['vocabDe', 'vocabUrne', 'between', 'de']);
        if (sub === 'vocabDe' && Math.random() < 0.5) {
          const n = this.randChoice([6, 6, 8, 10, 12]);
          const cat = this.randChoice(['i', 'c', 'p']);
          const catOf = ev => ev.fav.length === 0 ? 'i' : ev.fav.length === n ? 'c' : 'p';
          let good = null;
          const bads = [];
          for (let it = 0; it < 400 && (!good || bads.length < 3); it++) {
            const ev = this._6D2event(n, true);
            if (good && ev.txt === good.txt) continue;
            if (bads.some(b => b.txt === ev.txt)) continue;
            if (catOf(ev) === cat) { if (!good) good = ev; }
            else if (bads.length < 3 && !(cat !== 'p' && bads.length === 2 && bads.every(b => catOf(b) === catOf(ev)))) bads.push(ev);
          }
          if (good && bads.length === 3) {
            const nomCat = { i: 'impossible', c: 'certain', p: 'possible sans être certain' }[cat];
            const why = ev => {
              const k = ev.fav.length;
              return k === 0 ? 'aucune face ne convient' : k === n ? 'toutes les faces conviennent' : k === 1 ? `seule la face ${ev.fav[0]} convient` : `seules les faces ${ev.fav.join(', ')} conviennent`;
            };
            const q = base("Vocabulaire du hasard (choisir l'événement)", {
              statement: `On lance un dé équilibré à ${n} faces numérotées de 1 à ${n}.\n**Parmi les événements suivants, lequel est ${nomCat} ?**`,
              hint1: "Un événement certain se réalise toujours ; un événement impossible ne se réalise jamais ; un événement possible se réalise parfois.",
              hint2: `Pour chaque événement, liste les faces du dé (de 1 à ${n}) qui le réalisent.`,
              solution: [good, ...bads].map(ev => `• « ${ev.txt} » : ${why(ev)}, l'événement est **${{ i: 'impossible', c: 'certain', p: 'possible' }[catOf(ev)]}**.`).join('\n') +
                `\n**Conclusion :** l'événement ${nomCat} est « ${good.txt} ».`,
              _v: { k: '6D2.vocabChoix', n, cat, txt: good.txt }
            });
            return this._6mcq(q, good.txt, bads.map(b => b.txt));
          }
        }
        if (sub === 'vocabDe') {
          const n = this.randChoice([6, 6, 8, 10, 12]);
          const ev = this._6D2event(n, true);
          const k = ev.fav.length;
          const ans = k === 0 ? LBL.i : k === n ? LBL.c : LBL.p;
          const q = base("Vocabulaire du hasard (dé)", {
            statement: `On lance un dé équilibré à ${n} faces numérotées de 1 à ${n}.\nL'événement « ${ev.txt} » est-il certain, impossible ou possible ?`,
            hint1: "Un événement certain se réalise toujours ; un événement impossible ne se réalise jamais.",
            hint2: `Liste les faces du dé (de 1 à ${n}) qui réalisent l'événement.`,
            solution: k === 0 ? `Aucune face ne convient : l'événement est **impossible**.` : k === n ? `Toutes les faces conviennent : l'événement est **certain**.` : `Certaines faces conviennent (${ev.fav.join(', ')}) mais pas toutes : l'événement est **possible** sans être certain.`,
            _v: { k: '6D2.vocabDe', n, kind: ev.kind, m: ev.m }
          });
          return this._6mcq(q, ans, [LBL.c, LBL.i, LBL.p]);
        }
        if (sub === 'vocabUrne') {
          const u = this._6D2urn();
          const mode = this.randChoice(['present', 'absent', 'any']);
          let color, txtEv;
          if (mode === 'present') { const j = this.randInt(0, u.cols.length - 1); color = u.cols[j][0]; txtEv = `tirer une boule ${color}`; }
          else if (mode === 'absent') { const others = this._6D2colors.filter(c => !u.cols.includes(c)); color = this.randChoice(others)[0]; txtEv = `tirer une boule ${color}`; }
          else { color = null; txtEv = `tirer une boule ${u.cols.map(c => c[0]).join(' ou ')}`; }
          const fav = color === null ? u.counts.reduce((a, b) => a + b, 0) : (u.cols.find(c => c[0] === color) ? u.counts[u.cols.findIndex(c => c[0] === color)] : 0);
          const tot = u.counts.reduce((a, b) => a + b, 0);
          const ans = fav === 0 ? LBL.i : fav === tot ? LBL.c : LBL.p;
          const q = base("Vocabulaire du hasard (urne)", {
            statement: `Une urne opaque contient ${u.txt}. On tire une boule au hasard.\nL'événement « ${txtEv} » est-il certain, impossible ou possible ?`,
            hint1: "Regarde quelles boules de l'urne réalisent l'événement.",
            hint2: "Un événement réalisé par toutes les issues est certain ; un événement réalisé par aucune issue ne peut jamais se produire ; sinon, il est seulement possible.",
            solution: fav === 0 ? "Aucune boule de l'urne n'est de cette couleur : l'événement ne peut jamais se réaliser, il est **impossible**." : fav === tot ? "Toutes les boules de l'urne réalisent l'événement : il se réalise à coup sûr, il est **certain**." : `$${fav}$ boule${fav > 1 ? 's' : ''} sur $${tot}$ réalise${fav > 1 ? 'nt' : ''} l'événement, mais pas toutes : l'événement est **possible** sans être certain.`,
            _v: { k: '6D2.vocabUrne', cols: u.cols.map(c => c[0]), counts: u.counts, color }
          });
          return this._6mcq(q, ans, [LBL.c, LBL.i, LBL.p]);
        }
        if (sub === 'between') {
          const good = this.randChoice([this.randInt(1, 99) / 100, this.randInt(1, 9) / 10, 0, 1]);
          const bads = this.shuffle([
            this.randInt(101, 190) / 100, this.randInt(11, 30) / 10, -this.randInt(1, 9) / 10, -this.randInt(1, 99) / 100, this.randInt(2, 15)
          ]).slice(0, 3);
          const opts = bads.map(x => this._6ans(x));
          const evt = this.randChoice([
            'tirer une boule rouge dans une urne', 'il pleut demain', 'le bus arrive en retard',
            'tirer un jeton gagnant dans un sac', 'la flèche de la roue s\'arrête sur le bleu',
            'gagner à une loterie', 'tirer une voyelle dans un sac de lettres'
          ]);
          const nom = this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan']);
          const stmt = this.randChoice([
            "Parmi les nombres suivants, **lequel peut être la probabilité d'un événement ?**",
            `Quatre élèves ont estimé la probabilité de l'événement « ${evt} ». Un seul résultat est possible. **Lequel ?**`,
            `${nom} cherche la probabilité de l'événement « ${evt} ». **Quel nombre peut être cette probabilité ?**`
          ]);
          const q = base("Une probabilité est comprise entre 0 et 1", {
            statement: stmt,
            hint1: "Une probabilité est toujours un nombre compris entre $0$ et $1$.",
            hint2: "Élimine les nombres négatifs et les nombres plus grands que $1$.",
            solution: `Une probabilité est comprise entre $0$ et $1$ (inclus). Seul $${this._6tex(good)}$ convient.`,
            _v: { k: '6D2.between', cands: [good, ...bads] }
          });
          return this._6mcq(q, this._6ans(good), opts);
        }
        const n = this.randChoice([4, 6, 8, 10, 12, 20]);
        const f = this.randInt(1, n);
        return base("Probabilité d'obtenir une face", {
          statement: `On lance un dé équilibré à ${n} faces numérotées de 1 à ${n}.\n**Quelle est la probabilité d'obtenir la face ${f} ?** (réponse sous forme de fraction a/b)`,
          type: 'exact', answer: `1/${n}`, placeholder: 'Ex : 1/6',
          hint1: "Le dé est équilibré : toutes les faces ont la même chance de sortir.",
          hint2: `Il y a $${n}$ issues possibles et une seule est favorable.`,
          solution: `Une issue favorable sur $${n}$ issues équiprobables :\n$$\\text{probabilité} = \\frac{1}{${n}}$$`,
          _v: { k: '6D2.de', n, f }
        });
      }
      if (t === 2) {
        const sub = this.randChoice(['urne', 'roue', 'deEvt']);
        if (sub === 'urne') {
          const u = this._6D2urn();
          const tot = u.counts.reduce((a, b) => a + b, 0);
          let j;
          do { j = this.randInt(0, u.cols.length - 1); } while (u.counts[j] === tot);
          const k = u.counts[j];
          return base("Probabilité dans une urne", {
            statement: `Une urne opaque contient ${u.txt}, indiscernables au toucher. On tire une boule au hasard.\n**Quelle est la probabilité de tirer une boule ${u.cols[j][0]} ?** (fraction simplifiée au maximum, écrite a/b)`,
            type: 'exact', answer: this._6fracAns(k, tot), placeholder: 'Ex : 2/5',
            hint1: "Compte toutes les boules de l'urne, puis celles de la couleur demandée.",
            hint2: "Quand les issues sont équiprobables, probabilité d'un événement = nombre d'issues favorables ÷ nombre total d'issues.",
            solution: `**Étape 1.** Les boules sont indiscernables au toucher : chaque boule a la même chance d'être tirée. Il y a $${u.counts.join(' + ')} = ${tot}$ boules en tout.\n**Étape 2.** $${k}$ d'entre elles sont ${k > 1 ? u.cols[j][1] : u.cols[j][0]} : la probabilité est $\\frac{${k}}{${tot}}${this.gcd(k, tot) > 1 ? ` = ${this.formatFraction(k, tot)}` : ''}$.\nLa probabilité de tirer une boule ${u.cols[j][0]} est **$${this.formatFraction(k, tot)}$**.`,
            _v: { k: '6D2.urne', counts: u.counts, j }
          });
        }
        if (sub === 'roue') {
          const n = this.randChoice([4, 5, 6, 8, 10]);
          const pal = this.shuffle(['rouge', 'bleu', 'vert', 'jaune']).slice(0, this.randInt(2, 3));
          let sectors;
          do { sectors = Array.from({ length: n }, () => this.randChoice(pal)); } while (new Set(sectors).size < 2);
          const color = this.randChoice([...new Set(sectors)]);
          const k = sectors.filter(s => s === color).length;
          return base("Probabilité avec une roue de loterie", {
            statement: `Une roue de loterie est partagée en ${n} secteurs identiques. On la fait tourner et on regarde le secteur indiqué par la flèche.\n${this._6D2wheel(sectors)}\n**Quelle est la probabilité que la flèche s'arrête sur un secteur ${color} ?** (fraction simplifiée au maximum, écrite a/b)`,
            type: 'exact', answer: this._6fracAns(k, n), placeholder: 'Ex : 3/8',
            hint1: "Les secteurs sont identiques : chacun a la même chance d'être désigné.",
            hint2: `Compte les secteurs de couleur ${color} parmi les $${n}$ secteurs.`,
            solution: `Il y a $${k}$ secteur${k > 1 ? 's' : ''} ${color}${k > 1 ? 's' : ''} sur $${n}$ :\n$$\\text{probabilité} = \\frac{${k}}{${n}}${this.gcd(k, n) > 1 ? ` = ${this.formatFraction(k, n)}` : ''}$$`,
            _v: { k: '6D2.roue', sectors, color }
          });
        }
        const n = this.randChoice([6, 8, 10, 12]);
        let ev;
        do { ev = this._6D2event(n, false); } while (ev.fav.length === 0 || ev.fav.length === n);
        const k = ev.fav.length;
        return base("Probabilité d'un événement avec un dé", {
          statement: `On lance un dé équilibré à ${n} faces numérotées de 1 à ${n}.\n**Quelle est la probabilité de l'événement « ${ev.txt} » ?** (fraction simplifiée au maximum, écrite a/b)`,
          type: 'exact', answer: this._6fracAns(k, n), placeholder: 'Ex : 1/2',
          hint1: "Liste les issues favorables à l'événement.",
          hint2: `Il y a $${n}$ issues équiprobables en tout.`,
          solution: `Issues favorables : ${ev.fav.join(' ; ')}, soit $${k}$ issue${k > 1 ? 's' : ''} sur $${n}$.\n$$\\text{probabilité} = \\frac{${k}}{${n}}${this.gcd(k, n) > 1 ? ` = ${this.formatFraction(k, n)}` : ''}$$`,
          _v: { k: '6D2.deEvt', n, kind: ev.kind, m: ev.m }
        });
      }
      if (t === 3) {
        const sub = this.randChoice(['contraire', 'compare', 'lettres']);
        if (sub === 'contraire') {
          const u = this._6D2urn();
          const tot = u.counts.reduce((a, b) => a + b, 0);
          const j = this.randInt(0, u.cols.length - 1);
          const k = tot - u.counts[j];
          return base("Probabilité de « ne pas obtenir »", {
            statement: `Une urne opaque contient ${u.txt}. On tire une boule au hasard.\n**Quelle est la probabilité de ne PAS tirer une boule ${u.cols[j][0]} ?** (fraction simplifiée au maximum, écrite a/b)`,
            type: 'exact', answer: this._6fracAns(k, tot), placeholder: 'Ex : 3/4',
            hint1: `Compte les boules qui ne sont pas ${u.cols[j][1]}.`,
            hint2: "Probabilité = nombre d'issues favorables ÷ nombre total d'issues ; ici les issues favorables sont toutes les boules d'une autre couleur.",
            solution: `Boules qui ne sont pas ${u.cols[j][1]} : $${tot} - ${u.counts[j]} = ${k}$.\n$$P = \\frac{${k}}{${tot}}${this.gcd(k, tot) > 1 ? ` = ${this.formatFraction(k, tot)}` : ''}$$`,
            _v: { k: '6D2.contraire', counts: u.counts, j }
          });
        }
        if (sub === 'compare') {
          const r1 = this.randInt(1, 8), b1 = this.randInt(1, 8);
          let r2 = this.randInt(1, 8), b2 = this.randInt(1, 8);
          if (Math.random() < 0.2) { const m = this.randInt(2, 3); r2 = r1 * m; b2 = b1 * m; }
          const A = "Urne A", B = "Urne B", E = "Les deux urnes donnent la même chance";
          const d1 = r1 + b1, d2 = r2 + b2;
          const same = d1 === d2;
          const L = d1 * d2 / this.gcd(d1, d2);
          const n1 = r1 * (L / d1), n2 = r2 * (L / d2);
          const lhs = r1 * d2, rhs = r2 * d1;
          const ans = lhs > rhs ? A : lhs < rhs ? B : E;
          const cmp = n1 > n2 ? '>' : n1 < n2 ? '<' : '=';
          const q = base("Comparer deux probabilités", {
            statement: `L'urne A contient ${r1} boule${r1 > 1 ? 's' : ''} rouge${r1 > 1 ? 's' : ''} et ${b1} boule${b1 > 1 ? 's' : ''} bleue${b1 > 1 ? 's' : ''}.\nL'urne B contient ${r2} boule${r2 > 1 ? 's' : ''} rouge${r2 > 1 ? 's' : ''} et ${b2} boule${b2 > 1 ? 's' : ''} bleue${b2 > 1 ? 's' : ''}.\nOn veut tirer une boule rouge. **Dans quelle urne a-t-on le plus de chances d'y parvenir ?**`,
            hint1: "Calcule la probabilité de tirer une boule rouge dans chaque urne.",
            hint2: same ? "Les deux fractions ont déjà le même dénominateur : compare leurs numérateurs." : "Pour comparer deux fractions, écris-les avec le plus petit dénominateur commun.",
            solution: `Urne A : $P = \\frac{${r1}}{${d1}}$. Urne B : $P = \\frac{${r2}}{${d2}}$.\n${same ? 'Les dénominateurs sont déjà égaux : on compare directement les numérateurs' : `Au même dénominateur $${L}$ : $\\frac{${n1}}{${L}}$ et $\\frac{${n2}}{${L}}$. On compare les numérateurs`} : $${n1} ${cmp} ${n2}$.\nRéponse : **${ans}**.`,
            _v: { k: '6D2.compare', r1, b1, r2, b2 }
          });
          return this._6mcq(q, ans, [A, B, E]);
        }
        const words = ['MATHEMATIQUES', 'GEOMETRIE', 'FRACTION', 'PROBABILITE', 'TRIANGLE', 'DECIMAL', 'CERCLE', 'COLLEGE', 'SIXIEME', 'PERIMETRE', 'ALGORITHME', 'RECTANGLE'];
        const w = this.randChoice(words);
        const mode = this.randChoice(['voyelle', 'consonne', 'lettre']);
        let letter = null;
        if (mode === 'lettre') letter = this.randChoice(w.split(''));
        const isV = ch => 'AEIOUY'.includes(ch);
        const k = w.split('').filter(ch => mode === 'voyelle' ? isV(ch) : mode === 'consonne' ? !isV(ch) : ch === letter).length;
        const evTxt = mode === 'voyelle' ? 'tirer une voyelle' : mode === 'consonne' ? 'tirer une consonne' : `tirer la lettre ${letter}`;
        return base("Probabilité avec des lettres", {
          statement: `On écrit chaque lettre du mot **${w}** sur un carton (un carton par lettre). On mélange les cartons et on en tire un au hasard.\n**Quelle est la probabilité de ${evTxt} ?** (fraction simplifiée au maximum, écrite a/b)${mode !== 'lettre' ? '\n*(Voyelles : A, E, I, O, U, Y.)*' : ''}`,
          type: 'exact', answer: this._6fracAns(k, w.length), placeholder: 'Ex : 2/7',
          hint1: "Compte les lettres du mot (un carton par lettre, lettres répétées comprises), puis les cartons qui réalisent l'événement.",
          hint2: "Chaque carton a la même chance d'être tiré : probabilité = nombre de cartons favorables ÷ nombre total de cartons.",
          solution: `Il y a $${k}$ carton${k > 1 ? 's' : ''} favorable${k > 1 ? 's' : ''} sur $${w.length}$ :\n$$P = \\frac{${k}}{${w.length}}${this.gcd(k, w.length) > 1 ? ` = ${this.formatFraction(k, w.length)}` : ''}$$`,
          _v: { k: '6D2.lettres', w, mode, letter }
        });
      }
      const sub = this.randChoice(['freq', 'ajout', 'freqProba']);
      if (sub === 'freq') {
        const N = this.randChoice([10, 20, 25, 40, 50, 100, 200]);
        const c = this.randInt(1, N - 1);
        const obj = this.randChoice([['une pièce de monnaie', 'Pile'], ['un dé à six faces', 'le 6'], ['une punaise', 'la pointe en l\'air'], ['un dé à quatre faces', 'le 1']]);
        const f = this._6r(c / N);
        return base("Fréquence observée", {
          statement: `On lance ${obj[0]} ${N} fois et on obtient ${obj[1]} ${c} fois.\n**Quelle est la fréquence d'apparition de ${obj[1]} ?** (écriture décimale)`,
          type: 'exact', answer: this._6ans(f), placeholder: 'Ex : 0,35',
          hint1: "Écris la fréquence sous forme de fraction, puis cherche son écriture décimale (dénominateur 10, 100 ou 1 000).",
          hint2: "La fréquence d'apparition d'un résultat est le quotient : nombre de fois où il est apparu ÷ nombre total d'essais.",
          solution: `**Étape 1.** ${obj[1].charAt(0).toUpperCase() + obj[1].slice(1)} est apparu $${c}$ fois sur $${N}$ lancers : $f = \\frac{${c}}{${N}}$.\n**Étape 2.** On divise : $${c} \\div ${N} = ${this._6tex(f)}$.\nLa fréquence observée est **$${this._6tex(f)}$**.`,
          _v: { k: '6D2.freq', c, N }
        });
      }
      if (sub === 'ajout') {
        const r = this.randInt(1, 6);
        const target = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]);
        const [p, qd] = target;
        let m, b, x;
        do {
          m = this.randInt(1, 8);
          b = m * (qd - p);
          x = p * m - r;
        } while (x < 1);
        return base("Ajouter des boules pour atteindre une probabilité", {
          statement: `Une urne contient ${r} boule${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''} et ${b} boule${b > 1 ? 's' : ''} bleue${b > 1 ? 's' : ''}. On ajoute des boules rouges.\n**Combien de boules rouges faut-il ajouter pour que la probabilité de tirer une boule rouge soit égale à $\\frac{${p}}{${qd}}$ ?**`,
          type: 'exact', answer: String(x), placeholder: 'Ex : 4',
          hint1: "Le nombre de boules bleues ne change pas : cherche combien il doit y avoir de boules en tout pour que les bleues occupent la bonne part.",
          hint2: `Tirer une rouge et tirer une bleue sont deux événements contraires : la somme de leurs probabilités est celle de l'événement certain. Si les rouges forment $${p}$ parts sur $${qd}$, les bleues forment les parts restantes.`,
          solution: `${m === 1 ? `Il faut $${r + x}$ boules rouges pour $${b}$ boule${b > 1 ? 's' : ''} bleue${b > 1 ? 's' : ''} (total $${r + x + b}$ : la probabilité vaut alors $\\frac{${p}}{${qd}}$).` : `Il faut $${p} \\times ${m} = ${r + x}$ boules rouges pour $${b}$ boules bleues (total $${r + x + b}$, et $\\frac{${r + x}}{${r + x + b}} = \\frac{${p}}{${qd}}$).`}\nOn doit ajouter $${r + x} - ${r} = ${x}$ boule${x > 1 ? 's' : ''} rouge${x > 1 ? 's' : ''}.`,
          _v: { k: '6D2.ajout', r, b, p, q: qd }
        });
      }
      const n = this.randChoice([2, 3, 4, 5, 6, 8, 10]);
      const N = this.randChoice([120, 300, 600, 1200].concat(n <= 6 ? [60] : []).filter(x => x % n === 0));
      const exp = N / n;
      const good = exp + this.randInt(-Math.floor(exp * 0.06), Math.floor(exp * 0.06));
      const bad = [];
      for (const b of this.shuffle([n, Math.round(N / 2), Math.round(exp * 0.4), Math.round(exp * 1.8), Math.round(exp * 2.6)])) {
        if (bad.length < 3 && !bad.includes(b) && Math.abs(b - exp) > Math.abs(good - exp) + 2) bad.push(b);
      }
      const objTxt = this.randChoice({
        2: ['une pièce équilibrée (Pile ou Face) et on compte les « Pile »', 'une pièce équilibrée (Pile ou Face) et on compte les « Face »'],
        3: ['une roue équilibrée à 3 secteurs identiques (rouge, vert, bleu) et on compte les « rouge »'],
        4: ['un dé équilibré à 4 faces et on compte les « 4 »', 'une roue équilibrée à 4 secteurs identiques (rouge, vert, bleu, jaune) et on compte les « jaune »'],
        5: ['une roue équilibrée à 5 secteurs identiques numérotés de 1 à 5 et on compte les « 5 »'],
        6: ['un dé équilibré à 6 faces et on compte les « 6 »', 'un dé équilibré à 6 faces et on compte les « 1 »'],
        8: ['un dé équilibré à 8 faces et on compte les « 8 »'],
        10: ['une roue équilibrée à 10 secteurs identiques numérotés de 0 à 9 et on compte les « 7 »']
      }[n]);
      const nom = this.randChoice(['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan']);
      const opts = bad.map(String);
      const q = base("Fréquence observée et probabilité", {
        statement: this.randChoice([
          `On lance ${N} fois ${objTxt}.\n**Lequel de ces nombres de succès est le plus vraisemblable ?**`,
          `${nom} fait simuler ${N} lancers par un tableur : on lance ${objTxt}.\n**Quel nombre de succès a-t-on le plus de chances d'observer ?**`
        ]),
        hint1: `La probabilité d'un succès est $\\frac{1}{${n}}$.`,
        hint2: 'Sur un grand nombre d\'essais, la fréquence observée d\'un résultat se rapproche de sa probabilité.',
        solution: `**Étape 1.** La probabilité d'un succès est $\\frac{1}{${n}}$. Sur ${N} essais, la fréquence observée doit être proche de $\\frac{1}{${n}}$, donc le nombre de succès proche de $\\frac{1}{${n}} \\times ${N} = ${exp}$.\n**Étape 2.** Parmi les propositions, la plus proche de $${exp}$ est $${good}$ (les autres sont beaucoup trop éloignées).\nLe nombre le plus vraisemblable est **$${good}$**.`,
        _v: { k: '6D2.freqProba', N, n, cands: [good, ...bad] }
      });
      return this._6mcq(q, String(good), opts);
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6D2'];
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
const sumOf = a => a.reduce((s, x) => s + x, 0);
const pl = (n, w, wp) => (n > 1 ? (wp || w + 's') : w);
const fracTex = (G0, k, n) => {
    const g = G0.gcd(k, n);
    return g > 1 ? `\\frac{${k}}{${n}} = \\frac{${k / g}}{${n / g}}` : `\\frac{${k}}{${n}}`;
  };
G._6X_origWeight('6D2', 2, 3);
G._6X_origWeight('6D2', 3, 3);
G._6X_origWeight('6D2', 4, 3);
G._6X_origWeight('6D2', 1, 4);
const chances = (a, b) => `${a} chance${a > 1 ? 's' : ''} sur ${b}`;
const chancesTex = (a, b) => `$${a}$ chance${a > 1 ? 's' : ''} sur $${b}$`;
const CH_FRAME = [
    p => `À la loterie de la kermesse, on a ${p} de tirer un ticket gagnant.`,
    p => `Le bulletin météo annonce ${p} qu'il pleuve demain.`,
    p => `Dans ce sac de billes, on a ${p} de tirer une bille rouge.`,
    p => `La flèche de cette roue a ${p} de s'arrêter sur le bleu.`,
    p => `Avec ce jeu de cartes, on a ${p} de tirer la carte gagnante.`
  ];
G._6X_add('6D2', 1, function () {
    const mode = this.randChoice(['fraction', 'decimal', 'pourcent', 'reciproque']);
    if (mode === 'decimal' || mode === 'pourcent') {
      const b = this.randChoice([2, 4, 5, 10, 20, 25, 50, 100]);
      const a = this.randInt(1, b - 1);
      const k = 100 / b;
      const p = a * k;
      const intro = this.randChoice(CH_FRAME)(chancesTex(a, b));
      if (mode === 'pourcent') {
        return this._6A_q('6D2', 1, 'Calculer', {
          title: 'Des chances au pourcentage',
          statement: `${intro}\n**Quelle est cette probabilité en pourcentage ?** (réponse sans le symbole %)`,
          type: 'exact', answer: String(p), placeholder: 'Ex : 30',
          hint1: 'Écris d\'abord la fraction : le nombre de chances au numérateur, le nombre total au dénominateur.',
          hint2: b === 100
            ? 'Un pourcentage est une fraction de dénominateur $100$ : regarde le dénominateur de la fraction obtenue.'
            : 'Un pourcentage est une fraction de dénominateur $100$ : cherche la fraction égale ayant ce dénominateur.',
          solution: b === 100
            ? `« ${chancesTex(a, b)} » s'écrit $\\frac{${a}}{100}$.\nCette fraction a déjà le dénominateur $100$ : il n'y a pas à l'amplifier.\nLa probabilité est de **$${p}\\,\\%$**.`
            : `« ${chancesTex(a, b)} » s'écrit $\\frac{${a}}{${b}}$.\n$$\\frac{${a}}{${b}} = \\frac{${a} \\times ${k}}{${b} \\times ${k}} = \\frac{${p}}{100}$$\nLa probabilité est de **$${p}\\,\\%$**.`,
          _v: { k: '6D2.chances', a, b, mode }
        });
      }
      const val = this._6r(a / b);
      return this._6A_q('6D2', 1, 'Calculer', {
        title: 'Des chances à l\'écriture décimale',
        statement: `${intro}\n**Quelle est cette probabilité, en écriture décimale ?**`,
        type: 'exact', answer: this._6ans(val), placeholder: 'Ex : 0,3',
        hint1: 'Écris d\'abord la fraction : le nombre de chances au numérateur, le nombre total au dénominateur.',
        hint2: 'Cherche la fraction égale de dénominateur $10$ ou $100$, ou divise le numérateur par le dénominateur.',
        solution: `« ${chancesTex(a, b)} » s'écrit $\\frac{${a}}{${b}}$.\n$$\\frac{${a}}{${b}} = ${a} \\div ${b} = ${this._6tex(val)}$$\nLa probabilité est **$${this._6tex(val)}$**.`,
        _v: { k: '6D2.chances', a, b, mode }
      });
    }
    let a, b;
    do { b = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10, 12, 20]); a = this.randInt(1, b - 1); } while (this.gcd(a, b) !== 1);
    if (mode === 'fraction') {
      return this._6A_q('6D2', 1, 'Représenter', {
        title: 'Des chances à la fraction',
        statement: `${this.randChoice(CH_FRAME)(chancesTex(a, b))}\n**Écris cette probabilité sous la forme d'une fraction.** (réponse sous la forme a/b)`,
        type: 'exact', answer: `${a}/${b}`, placeholder: 'Ex : 3/10',
        hint1: 'Dans « a chances sur b », a est le nombre de chances et b le nombre total de cas.',
        hint2: 'Le nombre de chances va au numérateur, le nombre total de cas au dénominateur.',
        solution: `« ${chancesTex(a, b)} » s'écrit avec le numérateur $${a}$ et le dénominateur $${b}$.\nLa probabilité est **$\\frac{${a}}{${b}}$**.`,
        _v: { k: '6D2.chances', a, b, mode }
      });
    }
    const q = this._6A_q('6D2', 1, 'Représenter', {
      title: 'De la fraction aux chances',
      statement: `Une probabilité est égale à $\\frac{${a}}{${b}}$.\n**Quelle phrase dit la même chose ?**`,
      hint1: 'Le numérateur donne le nombre de chances, le dénominateur le nombre total de cas.',
      hint2: 'On lit la fraction de haut en bas : « tant de chances sur tant ».',
      solution: `$\\frac{${a}}{${b}}$ se lit « ${chancesTex(a, b)} ».\nLa bonne phrase est **${chances(a, b)}**.`,
      _v: { k: '6D2.chances', a, b, mode }
    });
    return this._6mcq(q, chances(a, b), [chances(b, a), chances(a, a + b), chances(b - a, b)]);
  });
const ECH = {
    0: '0 : impossible',
    low: 'Entre 0 et 1/2 : peu probable',
    half: '1/2 : une chance sur deux',
    high: 'Entre 1/2 et 1 : très probable',
    1: '1 : certain'
  };
G._6X_add('6D2', 2, function () {
    const u = this._6D2urn();
    const tot = sumOf(u.counts);
    let j = this.randInt(0, u.cols.length - 1);
    let mode = this.randChoice(['one', 'one', 'one', 'notone']);
    let fav = mode === 'one' ? u.counts[j] : tot - u.counts[j];
    const ev = mode === 'one' ? `tirer une boule ${u.cols[j][0]}` : `ne pas tirer une boule ${u.cols[j][0]}`;
    const key = 2 * fav < tot ? 'low' : 2 * fav === tot ? 'half' : 'high';
    const q = this._6A_q('6D2', 2, 'Raisonner', {
      title: 'Placer un événement sur l\'échelle des probabilités',
      statement: `Une urne opaque contient ${u.txt}. On tire une boule au hasard.\nOù se place l'événement « ${ev} » sur l'échelle des probabilités ?`,
      hint1: 'Compte les boules favorables et compare-les à la moitié du nombre total de boules.',
      hint2: 'Une probabilité est un nombre entre 0 (événement impossible) et 1 (événement certain) ; elle vaut 1/2 quand il y a autant d\'issues favorables que d\'issues défavorables.',
      solution: `**Étape 1.** Il y a $${tot}$ boules en tout et $${fav}$ ${fav > 1 ? "réalisent" : "réalise"} l'événement : la probabilité est $${fracTex(this, fav, tot)}$.\n**Étape 2.** La moitié des boules est $${this._6tex(tot / 2)}$ ; or $${fav}$ ${key === 'low' ? '<' : key === 'half' ? '=' : '>'} $${this._6tex(tot / 2)}$.\nL'événement se place donc dans la zone **« ${ECH[key]} »**.`,
      _v: { k: '6D2.echelle', counts: u.counts, j, mode }
    });
    return this._6mcq(q, ECH[key], ['low', 'half', 'high', 0, 1].filter(x => x !== key).map(x => ECH[x]), 5);
  });
G._6X_add('6D2', 2, function () {
    const tot = this.randChoice([4, 5, 10, 20, 25, 50]);
    const ctx = this.randChoice([
      { obj: 'tickets de tombola', win: 'gagnants', win1: 'gagnant', one: 'un ticket', ev: 'tirer un ticket gagnant' },
      { obj: 'cartes', win: 'rouges', win1: 'rouge', one: 'une carte', ev: 'tirer une carte rouge' },
      { obj: 'jetons', win: 'marqués d\'une étoile', win1: 'marqué d\'une étoile', one: 'un jeton', ev: 'tirer un jeton marqué d\'une étoile' }
    ]);
    const k = this.randInt(1, tot - 1);
    const p = this._6r(k / tot);
    return this._6A_q('6D2', 2, 'Calculer', {
      title: 'Probabilité en écriture décimale',
      statement: `Un sac contient ${tot} ${ctx.obj}, dont ${k} ${k > 1 ? ctx.win : ctx.win1}. On tire ${ctx.one} au hasard.\n**Quelle est la probabilité de ${ctx.ev} ?** (écriture décimale)`,
      type: 'exact', answer: this._6ans(p), placeholder: 'Ex : 0,25',
      hint1: 'Écris d\'abord la probabilité sous forme de fraction, puis transforme-la en écriture décimale.',
      hint2: 'Probabilité = nombre d\'issues favorables ÷ nombre d\'issues possibles (toutes équiprobables). Pour obtenir l\'écriture décimale, on cherche une fraction égale de dénominateur 10, 100…',
      solution: `**Étape 1.** Il y a $${tot}$ issues équiprobables, dont $${k}$ ${k > 1 ? 'favorables' : 'favorable'} : la probabilité est $\\frac{${k}}{${tot}}$.\n**Étape 2.** $\\frac{${k}}{${tot}} = \\frac{${k * (100 / tot)}}{100} = ${this._6tex(p)}$.\nLa probabilité est **$${this._6tex(p)}$**.`,
      _v: { k: '6D2.dec', k1: k, tot }
    });
  });
const WCOL = { rouge: '#ef4444', bleu: '#3b82f6', vert: '#22c55e', jaune: '#facc15' };
const wheelUneven = (G0, parts, n) => {
    const R = 72, cx = 95, cy = 92;
    let inner = '', acc = 0;
    for (const [col, k] of parts) {
      const a0 = (2 * Math.PI * acc) / n - Math.PI / 2, a1 = (2 * Math.PI * (acc + k)) / n - Math.PI / 2;
      const large = k / n > 0.5 ? 1 : 0;
      const p = a => [(cx + R * Math.cos(a)).toFixed(2), (cy + R * Math.sin(a)).toFixed(2)];
      const [x0, y0] = p(a0), [x1, y1] = p(a1);
      inner += `<path d="M${cx},${cy} L${x0},${y0} A${R},${R} 0 ${large} 1 ${x1},${y1} Z" fill="${WCOL[col]}" fill-opacity="0.8" stroke="#ffffff" stroke-width="2"/>`;
      const am = (a0 + a1) / 2;
      inner += G0._6svgText((cx + 0.6 * R * Math.cos(am)).toFixed(1), (cy + 0.6 * R * Math.sin(am) + 4).toFixed(1), `${(360 * k) / n}°`, { size: 11, weight: '800', fill: '#0f172a' });
      acc += k;
    }
    inner += `<polygon points="${cx - 7},8 ${cx + 7},8 ${cx},22" fill="var(--text-main, #334155)"/>`;
    return G0._6svg(190, 175, inner, 210);
  };
G._6X_add('6D2', 3, function () {
    const n = this.randChoice([4, 6, 8, 12]);
    const cols = this.shuffle(Object.keys(WCOL)).slice(0, this.randInt(2, 3));
    let ks;
    do { ks = cols.map(() => this.randInt(1, n - 1)); } while (sumOf(ks) !== n || new Set(ks).size < 2);
    const parts = cols.map((c, i) => [c, ks[i]]);
    const j = this.randInt(0, cols.length - 1);
    const ang = (360 * ks[j]) / n;
    return this._6A_q('6D2', 3, 'Raisonner', {
      title: 'Roue de loterie à secteurs inégaux',
      statement: `Une roue de loterie est partagée en secteurs **de tailles différentes** (les angles sont indiqués). On la fait tourner et on regarde la couleur indiquée par la flèche.\n${wheelUneven(this, parts, n)}\n**Quelle est la probabilité que la flèche s'arrête sur le ${cols[j]} ?** (fraction simplifiée au maximum, écrite a/b)`,
      type: 'exact', answer: this._6fracAns(ks[j], n), placeholder: 'Ex : 3/8',
      hint1: 'Les couleurs n\'ont pas la même chance de sortir : la probabilité dépend de la part du disque occupée par la couleur.',
      hint2: 'Un tour complet mesure $360^\\circ$ : un secteur d\'angle $a^\\circ$ occupe la fraction $\\frac{a}{360}$ du disque.',
      solution: `**Étape 1.** Le secteur ${cols[j]} mesure $${ang}^\\circ$ sur un tour complet de $360^\\circ$.\n**Étape 2.** $P = \\frac{${ang}}{360}${this.gcd(ang, 360) > 1 ? ` = ${this.formatFraction(ang, 360)}` : ''}$.\nLa probabilité d'obtenir le ${cols[j]} est **$${this.formatFraction(ang, 360)}$**.`,
      _v: { k: '6D2.roueInegale', ks, n, j }
    });
  });
G._6X_add('6D2', 3, function () {
    const [p, qd] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 5]]);
    const m = this.randInt(1, 6);
    const r = p * m, b = (qd - p) * m;
    return this._6A_q('6D2', 3, 'Raisonner', {
      title: 'Retrouver la composition d\'une urne',
      statement: `Une urne contient ${r} ${pl(r, 'boule rouge', 'boules rouges')} et des boules bleues, indiscernables au toucher. On tire une boule au hasard.\nLa probabilité de tirer une boule rouge est $\\frac{${p}}{${qd}}$.\n**Combien y a-t-il de boules bleues dans l'urne ?**`,
      type: 'exact', answer: String(b), placeholder: 'Ex : 6',
      hint1: `La fraction $\\frac{${p}}{${qd}}$ est égale à « nombre de boules rouges ÷ nombre total de boules » : trouve d'abord le nombre total de boules.`,
      hint2: 'Probabilité = nombre d\'issues favorables ÷ nombre total d\'issues. Deux fractions égales s\'obtiennent en multipliant numérateur et dénominateur par un même nombre.',
      solution: `**Étape 1.** $\\frac{${p}}{${qd}} = \\frac{${r}}{\\dots}$ : on a multiplié le numérateur par $${m}$, donc le nombre total de boules est $${qd} \\times ${m} = ${qd * m}$.\n**Étape 2.** Boules bleues : $${qd * m} - ${r} = ${b}$.\nIl y a **$${b}$** boules bleues.`,
      _v: { k: '6D2.bleues', r, p, q: qd }
    });
  });
const CONC = {
    peu: 'On ne peut pas conclure : il y a trop peu de lancers',
    truque: 'Le dé est très probablement truqué',
    ok: 'Rien n\'indique que le dé est truqué'
  };
G._6X_add('6D2', 4, function () {
    const mode = this.randChoice(['peu', 'truque', 'ok']);
    let N, c;
    if (mode === 'peu') { N = this.randChoice([6, 10, 12, 15, 20]); c = Math.round(N / 6) + this.randInt(2, 3); }
    else if (mode === 'truque') { N = this.randChoice([3000, 6000, 12000]); c = Math.round(N * this.randChoice([0.3, 0.35, 0.05, 0.4])); }
    else { N = this.randChoice([3000, 6000, 12000]); c = N / 6 + this.randInt(-Math.floor(N / 200), Math.floor(N / 200)); }
    const nom = this.randChoice(['Tom', 'Inès', 'Hugo', 'Jade']);
    const f = this._6r(c / N);
    const q = this._6A_q('6D2', 4, 'Raisonner', {
      title: 'Fréquence observée : peut-on conclure ?',
      statement: `${nom} lance ${N} fois un dé à six faces et obtient ${c} fois le 6.\n**Que peut-on dire de ce dé ?**`,
      hint1: 'Calcule la fréquence d\'apparition du 6, compare-la à la probabilité théorique $\\frac{1}{6}$, et tiens compte du nombre de lancers.',
      hint2: 'Sur un grand nombre d\'essais, la fréquence observée se rapproche de la probabilité. Sur peu d\'essais, elle peut en être très éloignée par simple hasard.',
      solution: `**Étape 1.** Fréquence du 6 : $\\frac{${c}}{${N}} ${Math.round(f * 100) / 100 === f ? '=' : '\\approx'} ${this._6tex(Math.round(f * 100) / 100)}$, à comparer à $\\frac{1}{6} \\approx 0{,}17$.\n**Étape 2.** ${mode === 'peu' ? `Avec seulement ${N} lancers, un tel écart peut être dû au hasard.` : mode === 'truque' ? `Avec ${N} lancers (un très grand nombre), la fréquence devrait être proche de $0{,}17$ : l'écart est trop important pour être dû au hasard.` : `Avec ${N} lancers, la fréquence est très proche de $\\frac{1}{6}$, comme attendu pour un dé équilibré.`}\nConclusion : **${CONC[mode]}**.`,
      _v: { k: '6D2.conclure', N, c }
    });
    return this._6mcq(q, CONC[mode], Object.keys(CONC).filter(x => x !== mode).map(x => CONC[x]));
  });
G._6X_add('6D2', 4, function () {
    let u, a, b, x;
    do {
      u = this._6D2urn();
      a = this.randInt(0, u.cols.length - 1);
      b = this.randInt(0, u.cols.length - 1);
    } while (u.counts[a] < 3);
    x = this.randInt(1, u.counts[a] - 1);
    const tot = sumOf(u.counts) - x;
    const fav = u.counts[b] - (a === b ? x : 0);
    return this._6A_q('6D2', 4, 'Raisonner', {
      title: 'Modifier le contenu d\'une urne',
      statement: `Une urne opaque contient ${u.txt}. Avant le tirage, on **retire ${x} ${pl(x, 'boule ' + u.cols[a][0], 'boules ' + u.cols[a][1])}** de l'urne. On tire ensuite une boule au hasard.\n**Quelle est la probabilité de tirer une boule ${u.cols[b][0]} ?** (fraction simplifiée au maximum, écrite a/b)`,
      type: 'exact', answer: this._6fracAns(fav, tot), placeholder: 'Ex : 3/10',
      hint1: 'Commence par écrire le nouveau contenu de l\'urne : combien de boules de chaque couleur, et combien en tout ?',
      hint2: 'Probabilité = nombre d\'issues favorables ÷ nombre total d\'issues, calculée avec le contenu de l\'urne au moment du tirage.',
      solution: `**Étape 1.** Après le retrait, il reste $${sumOf(u.counts)} - ${x} = ${tot}$ boules, dont $${fav}$ ${pl(fav, u.cols[b][0], u.cols[b][1])}.\n**Étape 2.** $P = ${fracTex(this, fav, tot)}$.\nLa probabilité de tirer une boule ${u.cols[b][0]} est **$${this.formatFraction(fav, tot)}$**.`,
      _v: { k: '6D2.retrait', counts: u.counts, a, b, x }
    });
  });
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const qa = (n, d) => G.fracAnswer(n, d);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6D2() {
      const r = rnd(2, 5), b = rnd(3, 8, [r]);
      return {
        type: 'relations', sujet: 'probabilité', intro: `Un sac contient $${r}$ boules rouges et $${b}$ boules bleues, indiscernables au toucher. On tire une boule au hasard. ${nom()} cherche la probabilité d'obtenir une rouge.`, fausse: 3,
        lignes: [{ t: `Il y a $${r}$ boules rouges.`, c: `${r} = ${r}` }, { t: `Il y a $${b}$ boules bleues.`, c: `${b} = ${b}` }, { t: `La probabilité d'obtenir une rouge est $${fr(r, b)}$.`, c: `${r}/${b} = ${r}/${r + b}` }],
        pourquoi: `On compare les rouges à **toutes** les boules, et non aux seules bleues : il y a $${r} + ${b} = ${r + b}$ boules.`,
        correction: `La probabilité est $${fr(r, r + b)}$.`,
        demande: 'Quelle est la probabilité d\'obtenir une boule rouge ?\n\n*Écrire une fraction irréductible, par exemple 3/4.*', reponse: qa(r, r + b), cible: `${r}/${r + b}`,
        indice: 'Combien de tirages différents sont possibles ?', indice2: 'Au dénominateur : le nombre total d\'issues.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6D2"] = "e3afbc";
