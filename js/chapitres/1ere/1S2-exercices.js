// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/lyceeFigures1ere.js, js/erreursLycee.js, js/schemas.js, js/methodes.js, js/lyceeFigures2nde.js, js/complementsLycee.js : ne pas modifier.
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
_xtab(head, rows) {
    const line = (r) => `| ${r.join(' | ')} |`;
    return `\n\n${line(head)}\n|${head.map(() => ':---:').join('|')}|\n${rows.map(line).join('\n')}\n\n`;
  },
_1re_p(c) {
    return this.dec(c / 100);
  },
_x1S2cum(tier) {
    const k = this.randInt(4, 5);
    const xs = this.pickDistinct([-5, -3, -2, -1, 0, 1, 2, 3, 4, 5, 8, 10], k).sort((u, v) => u - v);
    let ps;
    do {
      ps = Array.from({ length: k - 1 }, () => this.randInt(1, 6) * 5);
      ps.push(100 - ps.reduce((s, x) => s + x, 0));
    } while (ps[k - 1] < 5 || ps[k - 1] > 40);
    const a = xs[this.randInt(1, k - 2)];
    const op = this.randChoice(['\\le', '<', '>', '\\ge']);
    const ok = (x) => (op === '\\le' ? x <= a : op === '<' ? x < a : op === '>' ? x > a : x >= a);
    const res = xs.reduce((s, x, i) => s + (ok(x) ? ps[i] : 0), 0) / 100;
    return this.makeExact('1S2', tier, 'Probabilité d\'un événement $\\{X \\le a\\}$',
      'Interpréter et calculer $P(X \\le a)$ à partir de la loi de $X$',
      `La loi de probabilité d'une variable aléatoire $X$ est donnée par le tableau :${this._xtab(['$x_i$', ...xs.map((x) => `$${x}$`)], [['$P(X = x_i)$', ...ps.map((p) => `$${this.dec(p / 100)}$`)]])}Calculer $P(X ${op} ${a})$.`,
      this._xd(res),
      `L'événement $\\{X ${op} ${a}\\}$ est réalisé pour certaines valeurs $x_i$ seulement.`,
      `Repère les valeurs $x_i$ telles que $x_i ${op} ${a}$${op === '<' || op === '>' ? ` (attention : $${a}$ est exclu)` : ` (attention : $${a}$ est inclus)`}, puis additionne leurs probabilités.`,
      xs.filter(ok).length === 1
        ? `Seule la valeur $${xs.filter(ok)[0]}$ convient. Donc $P(X ${op} ${a}) = P(X = ${xs.filter(ok)[0]}) = ${this.dec(res)}$.`
        : `Les valeurs qui conviennent sont $${xs.filter(ok).join('$, $')}$. Donc $P(X ${op} ${a}) = ${xs.map((x, i) => (ok(x) ? this.dec(ps[i] / 100) : null)).filter((v) => v !== null).join(' + ')} = ${this.dec(res)}$.`,
      { instruction: 'Saisir un nombre décimal, par exemple 0,45.' });
  },
_x1S2jeu() {
    const faces = 6;
    const win = this.randInt(1, 3);
    const g = this.randInt(2, 10);
    const m = this.randInt(1, 4);
    const ask = this.randInt(0, 1);
    const pw = this.frac(win, faces);
    return this.makeExact('1S2', 2, 'Loi d\'un gain',
      'Modéliser un jeu par une variable aléatoire et déterminer sa loi',
      `On lance un dé équilibré à 6 faces. Si l'on obtient ${win === 1 ? 'un 6' : win === 2 ? 'un 5 ou un 6' : 'un 4, un 5 ou un 6'}, on gagne $${g}$ € ; sinon on perd $${m}$ €. On note $X$ le gain algébrique. ${ask === 0 ? `Calculer $P(X = ${g})$.` : `Calculer $P(X = -${m})$.`}`,
      ask === 0 ? this._xf(win, faces) : this._xf(faces - win, faces),
      'Les six faces sont équiprobables.',
      ask === 0 ? 'Compte les faces qui font gagner.' : 'Compte les faces qui font perdre.',
      `$X$ prend les valeurs $${g}$ et $-${m}$. $P(X = ${g}) = ${pw}$ et $P(X = -${m}) = ${this.frac(faces - win, faces)}$ (la somme vaut 1).`,
      { instruction: 'Saisir une fraction irréductible, par exemple 1/3.' });
  },
_x1S2sd() {
    const xs = this.pickDistinct([-4, -2, -1, 0, 1, 2, 3, 5, 6], 3).sort((u, v) => u - v);
    let ps;
    do { ps = [this.randInt(1, 8), this.randInt(1, 8)].map((x) => x * 10); } while (ps[0] + ps[1] >= 100);
    ps.push(100 - ps[0] - ps[1]);
    const E = xs.reduce((s, x, i) => s + x * ps[i], 0) / 100;
    const Vv = xs.reduce((s, x, i) => s + (x - E) ** 2 * ps[i], 0) / 100;
    if (Vv === 0) return this._x1S2sd();
    return this.makeExact('1S2', 4, 'Écart type d\'une variable aléatoire',
      'Calculer l\'écart type $\\sigma(X) = \\sqrt{V(X)}$',
      `La loi de $X$ est donnée par :${this._xtab(['$x_i$', ...xs.map((x) => `$${x}$`)], [['$P(X = x_i)$', ...ps.map((p) => `$${this.dec(p / 100)}$`)]])}Calculer l'écart type $\\sigma(X)$, arrondi au centième.`,
      this._xd(Math.round(Math.sqrt(Vv) * 100) / 100, 2),
      'Calcule d\'abord l\'espérance $E(X)$.',
      '$V(X) = \\sum p_i (x_i - E(X))^2$ (ou $E(X^2) - E(X)^2$), puis $\\sigma(X) = \\sqrt{V(X)}$.',
      `$E(X) = ${xs.map((x, i) => `${this.dec(ps[i] / 100)} \\times ${this.paren(x)}`).join(' + ')} = ${this.dec(E)}$. $V(X) = ${this.dec(Vv, 6)}$, donc $\\sigma(X) = \\sqrt{${this.dec(Vv, 6)}} \\approx ${this.dec(Math.sqrt(Vv), 2)}$.`,
      { instruction: 'Saisir la valeur arrondie au centième, par exemple 1,73.' });
  },
_x1S2urne() {
    const cols = [['rouge', 'rouges'], ['verte', 'vertes'], ['bleue', 'bleues']];
    const n = [this.randInt(1, 8), this.randInt(1, 8), this.randInt(1, 8)];
    const N = n[0] + n[1] + n[2];
    const pool = [-5, -4, -3, -2, 0, 2, 3, 4, 5, 6, 8, 10];
    const g = [this.randChoice(pool)];
    do { g[1] = this.randChoice(pool); } while (g[1] === g[0]);
    do { g[2] = this.randChoice(pool); } while (g[2] === g[0] || g[2] === g[1]);
    const shared = Math.random() < 0.35;
    if (shared) g[1] = g[0];
    const val = shared && Math.random() < 0.8 ? g[0] : this.randChoice(g);
    const idx = [0, 1, 2].filter((i) => g[i] === val);
    const k = idx.reduce((t, i) => t + n[i], 0);
    const G = (i) => `Une boule ${cols[i][0]} ${g[i] > 0 ? `rapporte $${g[i]}$ euros` : g[i] < 0 ? `fait perdre $${-g[i]}$ euros` : 'ne rapporte rien'}.`;
    const B = (i) => `$${n[i]}$ boule${n[i] > 1 ? 's' : ''} ${cols[i][n[i] > 1 ? 1 : 0]}`;
    return this.makeExact('1S2', 1, 'Loi de probabilité à partir d\'une urne',
      'Calculer une probabilité $P(X = a)$ dans une situation d\'équiprobabilité',
      `Une urne contient ${B(0)}, ${B(1)} et ${B(2)}, indiscernables au toucher. On tire une boule au hasard. ${G(0)} ${G(1)} ${G(2)} On note $X$ le gain algébrique, en euros. Calculer $P(X = ${val})$.`,
      this._xf(k, N),
      'Les boules ont toutes la même probabilité d\'être tirées : $P(X = a) = \\dfrac{\\text{nombre de boules donnant le gain } a}{\\text{nombre total de boules}}$.',
      `L'urne contient $${n[0]} + ${n[1]} + ${n[2]} = ${N}$ boules. Repère les couleurs qui donnent un gain de $${val}$ euros.`,
      `L'urne contient $${N}$ boules. L'événement $\\{X = ${val}\\}$ est réalisé quand on tire ${idx.length > 1 ? `une boule ${idx.map((i) => cols[i][0]).join(' ou ')}` : `une boule ${cols[idx[0]][0]}`} : il y a $${idx.map((i) => n[i]).join(' + ')}${idx.length > 1 ? ` = ${k}` : ''}$ boule${k > 1 ? 's' : ''} favorable${k > 1 ? 's' : ''}. Donc $P(X = ${val}) = \\dfrac{${k}}{${N}}${this.frac(k, N) === `\\frac{${k}}{${N}}` ? '' : ` = ${this.frac(k, N)}`}$.`,
      { instruction: 'Saisir une fraction irréductible, par exemple 1/3.' });
  },
_x1S2espm() {
    const m = this.randInt(3, 4);
    let xs;
    do { xs = Array.from({ length: m }, () => this.randInt(-10, 20)).sort((u, v) => u - v); } while (new Set(xs).size < m);
    let ps;
    do { ps = Array.from({ length: m }, () => this.randInt(1, 6)); } while (ps.reduce((t, p) => t + p, 0) !== 10);
    const k = this.randInt(0, m - 1);
    const S = xs.reduce((t, x, i) => t + x * ps[i], 0);
    const E = S / 10;
    const known = S - xs[k] * ps[k];
    const P = (p) => this.dec(p / 10);
    const lhs = known === 0 ? `${P(ps[k])}a` : `${this.dec(known / 10)} + ${P(ps[k])}a`;
    const tab = this._xtab(['$x_i$', ...xs.map((x, i) => (i === k ? '$a$' : `$${x}$`))], [['$P(X = x_i)$', ...ps.map((p) => `$${P(p)}$`)]]);
    const terms = xs.map((x, i) => (i === k ? `${P(ps[i])}a` : `${this.paren(x)} \\times ${P(ps[i])}`)).join(' + ');
    return this.makeExact('1S2', 2, 'Espérance : valeur manquante',
      'Utiliser l\'espérance pour retrouver une valeur de la loi',
      `La loi de probabilité d'une variable aléatoire $X$ est donnée ci-dessous, où $a$ est un nombre réel.${tab}On sait que $E(X) = ${this.dec(E)}$. Déterminer $a$.`,
      String(xs[k]),
      '$E(X) = \\sum x_i \\, P(X = x_i)$ : écris cette somme avec l\'inconnue $a$, puis résous l\'équation obtenue.',
      `$${terms} = ${this.dec(E)}$.`,
      `$E(X) = ${terms} = ${lhs}$. ${known === 0 ? `L'équation $${lhs} = ${this.dec(E)}$ donne` : `L'équation $${lhs} = ${this.dec(E)}$ donne $${P(ps[k])}a = ${this.dec((S - known) / 10)}$, donc`} $a = ${xs[k]}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_x1S2kh() {
    const E = this.randNonZero(-30, 40) / 10;
    const Vv = this.randInt(1, 60) / 10;
    const m2 = Math.round((Vv + E * E) * 100) / 100;
    return this.makeExact('1S2', 3, 'Formule de König-Huygens',
      'Calculer une variance avec $V(X) = E(X^2) - E(X)^2$',
      `Pour une variable aléatoire $X$, on sait que $E(X) = ${this.dec(E)}$ et $E(X^2) = ${this.dec(m2)}$. Calculer $V(X)$.`,
      this._xd(m2 - E * E),
      'Formule de König-Huygens : $V(X) = E(X^2) - \\left(E(X)\\right)^2$.',
      `Calcule d'abord $\\left(E(X)\\right)^2 = ${this.paren(this.dec(E))}^2$.`,
      `$V(X) = ${this.dec(m2)} - ${this.paren(this.dec(E))}^2 = ${this.dec(m2)} - ${this.dec(E * E)} = ${this.dec(m2 - E * E)}$.`,
      { instruction: 'Saisir un nombre décimal.' });
  },
_1S2_law(k, step = 5) {
    const vals = this.pickDistinct([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 8, 10], k).sort((a, b) => a - b);
    const units = 100 / step;
    let cuts;
    do {
      cuts = this.pickDistinct([...Array(units - 1).keys()].map((i) => i + 1), k - 1).sort((a, b) => a - b);
    } while (false);
    const pr = [];
    let prev = 0;
    for (const c of [...cuts, units]) { pr.push((c - prev) * step); prev = c; }
    return { vals, pr };
  },
_1S2_lawText(vals, pr, hideIdx = -1) {
    return vals.map((v, i) => `$P(X = ${v}) = ${i === hideIdx ? 'p' : this._1re_p(pr[i])}$`).join(', ');
  },
gen_1S2(tier) {
    const xq = this._lyX('1S2', tier, [1, 1, 2, 1][tier - 1]);
    if (xq) return xq;
    const P = (c) => this._1re_p(c);
    if (tier === 1) {
      const k = this.randInt(3, 4);
      const { vals, pr } = this._1S2_law(k);
      const h = this.randInt(0, k - 1);
      const s = 100 - pr[h];
      return this.makeMcq('1S2', 1, 'Loi de probabilité : probabilité manquante',
        "Utiliser que la somme des probabilités vaut 1",
        `Une variable aléatoire $X$ prend les valeurs ${vals.map((v) => `$${v}$`).join(', ')} avec ${this._1S2_lawText(vals, pr, h)}. Que vaut $p$ ?`,
        `$p = ${P(pr[h])}$`,
        [`$p = ${P(s)}$`, `$p = ${P(Math.max(5, pr[h] - 10))}$`, `$p = ${P(Math.min(95, pr[h] + 10))}$`, `$p = ${P(Math.round(100 / k))}$`],
        "La somme des probabilités d'une loi vaut 1.",
        `Les probabilités connues ont pour somme $${P(s)}$.`,
        `$p = 1 - ${P(s)} = ${P(pr[h])}$.`
      );
    }
    if (tier === 2) {
      const k = this.randInt(3, 4);
      const { vals, pr } = this._1S2_law(k);
      const E = vals.reduce((a, v, i) => a + v * pr[i], 0);
      return this.makeMcq('1S2', 2, 'Calcul de l\'espérance',
        "Appliquer $E(X) = \\sum x_i P(X = x_i)$",
        `Une variable aléatoire $X$ suit la loi : ${this._1S2_lawText(vals, pr)}. Calculer $E(X)$.`,
        `$E(X) = ${P(E)}$`,
        [`$E(X) = ${this.dec(vals.reduce((a, v) => a + v, 0) / k, 2)}$`, `$E(X) = ${P(-E)}$`, `$E(X) = ${P(E + 50)}$`, `$E(X) = ${P(vals.reduce((a, v, i) => a + Math.abs(v) * pr[i], 0))}$`, `$E(X) = ${P(E - 30)}$`],
        "$E(X) = x_1 P(X = x_1) + x_2 P(X = x_2) + \\dots$",
        "Fais la somme des produits valeur × probabilité.",
        `$E(X) = ${vals.map((v, i) => `${this.paren(v)} \\times ${P(pr[i])}`).join(' + ')} = ${P(E)}$.`
      );
    }
    if (tier === 3) {
      if (this.randInt(0, 1) === 0) {
        const a = this.randNonZero(-5, 5); const b = this.randInt(-9, 9);
        const E = this.randInt(-30, 30) / 10;
        const Y = this.poly([[a, 'X'], [b, '']]);
        return this.makeMcq('1S2', 3, 'Espérance de $aX + b$',
            "Utiliser la linéarité $E(aX + b) = aE(X) + b$",
            `On sait que $E(X) = ${this.dec(E)}$. On pose $Y = ${Y}$. Calculer $E(Y)$.`,
            `$E(Y) = ${this.dec(a * E + b)}$`,
            [`$E(Y) = ${this.dec(a * E)}$`, `$E(Y) = ${this.dec(a * a * E + b)}$`, `$E(Y) = ${this.dec(a * E - b)}$`, `$E(Y) = ${this.dec(a * (E + b))}$`],
            "$E(aX + b) = aE(X) + b$.",
            `Ici $a = ${a}$ et $b = ${b}$.`,
            `$E(Y) = ${a} \\times ${this.paren(this.dec(E))}${this._1re_sg(b)} = ${this.dec(a * E + b)}$.`
          );
      }
      const k = 3;
      const { vals, pr } = this._1S2_law(k, 10);
      const gains = vals.map((v) => Math.abs(v) * this.randChoice([1, 2, 5]) + this.randInt(0, 3));
      const G = gains.reduce((a, g, i) => a + g * pr[i], 0);
      return this.makeMcq('1S2', 3, 'Jeu équitable',
        "Un jeu est équitable si l'espérance du gain algébrique est nulle",
        `Un jeu rapporte ${gains.map((g, i) => `$${g}$ € avec la probabilité $${P(pr[i])}$`).join(', ')}. Quelle mise $m$ (en euros) faut-il demander pour que le jeu soit équitable ?`,
        `$m = ${P(G)}$`,
        [`$m = ${this.dec(gains.reduce((a, g) => a + g, 0) / k, 2)}$`, `$m = ${P(G + 100)}$`, `$m = ${P(G / 2)}$`, `$m = ${Math.max(...gains)}$`, `$m = ${P(Math.max(0, G - 50))}$`],
        "Le gain algébrique est $X - m$ ; le jeu est équitable si $E(X - m) = 0$.",
        "$E(X - m) = E(X) - m$.",
        `$E(X) = ${gains.map((g, i) => `${g} \\times ${P(pr[i])}`).join(' + ')} = ${P(G)}$. Le jeu est équitable si $E(X) - m = 0$, soit $m = ${P(G)}$ €.`
      );
    }
    const k = this.randInt(2, 3);
    const { vals, pr } = this._1S2_law(k, k === 2 ? 10 : 10);
    const E = vals.reduce((a, v, i) => a + v * pr[i], 0) / 100;
    const E2 = vals.reduce((a, v, i) => a + v * v * pr[i], 0) / 100;
    const Vv = E2 - E * E;
    const askSigma = false;
    return this.makeMcq('1S2', 4, 'Calcul de la variance',
      "Utiliser $V(X) = E(X^2) - E(X)^2$ (formule de König-Huygens)",
      `Une variable aléatoire $X$ suit la loi : ${this._1S2_lawText(vals, pr)}. Calculer $V(X)$.`,
      `$V(X) = ${this.dec(Vv)}$`,
      [`$V(X) = ${this.dec(E2)}$`, `$V(X) = ${this.dec(E2 + E * E)}$`, `$V(X) = ${this.dec(Math.sqrt(Math.abs(Vv)))}`.replace(/$/, '$'), `$V(X) = ${this.dec(Vv + 1)}$`, `$V(X) = ${this.dec(E2 - E)}$`],
      "Calcule $E(X)$ puis $E(X^2) = \\sum x_i^2 P(X = x_i)$.",
      "Calcule $E(X)$ et $E(X^2)$, puis retranche $E(X)^2$ à $E(X^2)$.",
      `$E(X) = ${this.dec(E)}$, $E(X^2) = ${vals.map((v, i) => `${this.paren(v)}^2 \\times ${P(pr[i])}`).join(' + ')} = ${this.dec(E2)}$. Donc $V(X) = ${this.dec(E2)} - ${this.paren(this.dec(E))}^2 = ${this.dec(Vv)}$${askSigma ? '' : ''}.`
    );
  },
_x1S2equi(tier) {
    let n; let k; let m;
    do { n = this.randChoice([4, 5, 6, 8, 10]); k = this.randInt(1, n - 1); m = this.randInt(1, 5); } while ((m * n * 100) % k !== 0);
    const G = m * n / k;
    return this.makeExact('1S2', tier, 'Rendre un jeu équitable',
      'Déterminer un paramètre pour que l\'espérance du gain soit nulle',
      `Une roue est partagée en $${n}$ secteurs de même taille, dont $${k}$ ${k === 1 ? 'est gagnant' : 'sont gagnants'}. Une partie coûte $${m}$ € ; si la roue s'arrête sur un secteur gagnant, le joueur reçoit $G$ € (sa mise ne lui est pas rendue), sinon il ne reçoit rien. On note $X$ le gain algébrique du joueur (somme reçue moins la mise). Quelle valeur de $G$ rend le jeu équitable ?`,
      this._xd(G, 2),
      'Le jeu est équitable lorsque l\'espérance du gain algébrique est nulle : $E(X) = 0$.',
      `$X$ prend la valeur $G - ${m}$ avec la probabilité $${this.frac(k, n)}$ et la valeur $-${m}$ avec la probabilité $${this.frac(n - k, n)}$.`,
      `$E(X) = ${this.frac(k, n)}(G - ${m}) + ${this.frac(n - k, n)} \\times (-${m}) = ${this.frac(k, n)}G - ${m}$. Donc $E(X) = 0 \\iff G = ${m} \\times ${this.frac(n, k)} = ${this.dec(G)}$ €.`,
      { instruction: 'Saisir un nombre décimal, par exemple 7,5.' });
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({
'1S2': { 1: ['_x1S2cum', '_x1S2urne'], 2: ['_x1S2jeu', '_x1S2espm'], 3: ['_x1S2kh'], 4: ['_x1S2sd', '_x1S2equi'] }
}, window.MathsLyceeGenerators._LYX);
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_1S2() {
      const x1 = -rnd(1, 4), x2 = rnd(1, 4), x3 = rnd(5, 12), [p1, p2, p3] = pick([[0.5, 0.3, 0.2], [0.6, 0.3, 0.1], [0.4, 0.4, 0.2], [0.7, 0.2, 0.1]]);
      const S = r4(x1 * p1 + x2 * p2 + x3 * p3);
      if (S === 0) return this.erreur_1S2();
      return {
        type: 'relations', sujet: 'espérance', intro: `$X$ prend les valeurs $${x1}$, $${x2}$ et $${x3}$ avec les probabilités $${dec(p1)}$, $${dec(p2)}$ et $${dec(p3)}$. ${nom()} calcule son espérance.`, fausse: 3, v: { 'E(X)': S },
        lignes: [`$${dec(p1)} + ${dec(p2)} + ${dec(p3)} = 1$`, `$${x1} \\times ${dec(p1)} + ${x2} \\times ${dec(p2)} + ${x3} \\times ${dec(p3)} = ${dec(S)}$`, { t: `Il y a trois valeurs, donc $E(X) = ${fr(dec(S), 3)}$.`, c: `E(X) = ${S}/3` }],
        pourquoi: 'Les probabilités jouent déjà le rôle des poids, et leur somme vaut $1$ : il n\'y a plus rien à diviser.',
        correction: `$E(X) = ${dec(S)}$.`,
        demande: 'Combien vaut $E(X)$ ?', reponse: txt(S), cible: 'E(X)',
        indice: 'Dans une moyenne pondérée, par quoi divise-t-on ?', indice2: 'La somme des poids est ici la somme des probabilités.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)';
const SOFT = 'var(--text-muted, #64748b)';
const BLUE = 'var(--primary, #2563eb)';
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = {}) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" fill="${fill}" fill-opacity="${o.f || 0.18}" stroke="${o.c || INK}" stroke-width="${o.w || 1.6}"/>`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const un = { personnes: 'une personne', messages: 'un message', pièces: 'une pièce' };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
schema_1S2(tier) {
      if (tier > 3) return null;
      const xs = tier === 1 ? [0, 1, 2, 3] : [-2, 0, 1, 5], p = pick([[1, 2, 3, 4], [2, 3, 4, 1], [4, 3, 2, 1], [3, 3, 2, 2], [1, 4, 3, 2], [5, 2, 2, 1]]);
      const E = xs.reduce((s, x, i) => s + x * p[i], 0), t = tier === 3 ? pick([1, 2]) : null;
      const X = (i) => 70 + 58 * i, Y = (v) => 160 - 24 * v;
      let body = '';
      for (let v = 0; v <= 5; v++) body += L(40, Y(v), 280, Y(v), { c: SOFT, w: 0.6 }) + T(32, Y(v) + 4, v === 0 ? '0' : `0,${v}`, { s: 12, w: 500, a: 'end' });
      xs.forEach((x, i) => { body += rect(X(i) - 8, Y(p[i]), 16, 24 * p[i], BLUE, { f: 0.5 }) + T(X(i), 178, String(x), { s: 13 }); });
      body += L(40, Y(0), 280, Y(0)) + L(40, Y(0), 40, Y(5.4));
      const fig = svg(300, 188, `Diagramme en bâtons d'une loi. ${xs.map((x, i) => `P(X = ${x}) = 0,${p[i]}`).join(' ; ')}.`, body);
      const cumul = p.reduce((s, q, i) => s + (xs[i] >= t ? q : 0), 0);
      if (tier === 3) {
        return exo({
          title: 'Probabilité lue sur un diagramme en bâtons', skill: 'Lire une loi de probabilité sur un diagramme',
          statement: `${fig}Ce diagramme donne la loi d'une variable aléatoire $X$. Calculer $P(X \\geqslant ${t})$, en écriture décimale.`, answer: G.formatDecimal(cumul / 10, { text: true }),
          hint1: `Quelles valeurs de $X$ sont supérieures ou égales à $${t}$ ?`, hint2: 'Additionne les hauteurs des bâtons qui conviennent.',
          solution: `$P(X \\geqslant ${t}) = ${xs.map((x, i) => [x, p[i]]).filter(([x]) => x >= t).map(([, q]) => `0{,}${q}`).join(' + ')} = ${G.formatDecimal(cumul / 10)}$.`
        });
      }
      return exo({
        title: 'Espérance lue sur un diagramme en bâtons', skill: 'Calculer une espérance à partir d\'un diagramme',
        statement: `${fig}Ce diagramme donne la loi d'une variable aléatoire $X$. Calculer $E(X)$, en écriture décimale.`, answer: G.formatDecimal(E / 10, { text: true }),
        hint1: 'Lis la probabilité de chaque valeur : la somme doit être égale à $1$.', hint2: 'Multiplie chaque valeur par sa probabilité, puis ajoute les produits.',
        solution: `$E(X) = ${xs.map((x, i) => `${x < 0 && i ? `(${x})` : x} \\times 0{,}${p[i]}`).join(' + ')} = ${G.formatDecimal(E / 10)}$.`
      });
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const R = (v) => Math.round(v * 100) / 100;
const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
const total = (t) => G.roundNum(t.reduce((s, v) => s + v, 0), 8);
const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
const ligne = (list) => list.map((x) => `$${nb(x)}$`).join(' ; ');
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const code = (lignes) => `\n\n\`\`\`python\n${lignes.join('\n')}\n\`\`\`\n\n`;
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_1S2(tier) {
      const X = pick(['le gain, en euros, à un jeu', 'la durée, en minutes, d\'un trajet', 'la masse, en grammes, d\'une pomme', 'le nombre de points marqués en une partie']);
      const mu = rnd(5, 40) * (/masse/.test(X) ? 5 : 1), rac = pick([5, 10, 20]), n = rac * rac, sigma = pick([1, 1.5, 2, 2.5, 3, 4, 5]) * (/masse/.test(X) ? 5 : 1), e = G.roundNum(2 * sigma / rac, 6), N = pick([200, 500, 1000, 2000]);
      const pose = `Soit $X$ ${X}. Son espérance est $\\mu = ${nb(mu)}$ et son écart-type est $\\sigma = ${nb(sigma)}$.`;
      const calcul = `$\\dfrac{2\\sigma}{\\sqrt{n}} = \\dfrac{2 \\times ${nb(sigma)}}{\\sqrt{${n}}} = \\dfrac{${nb(2 * sigma)}}{${rac}} = ${nb(e)}$`;
      const ecart = () => exo({
        title: 'Moyenne d\'un échantillon : calculer l\'écart $\\frac{2\\sigma}{\\sqrt{n}}$', skill: 'Comparer la moyenne d\'un échantillon à l\'espérance',
        statement: `${pose} On simule des échantillons de taille $n = ${n}$ de $X$.\n\nCalculer $\\dfrac{2\\sigma}{\\sqrt{n}}$.\n\n*Donner un nombre décimal.*`, answer: txt(e),
        hint1: 'Remplace $\\sigma$ et $n$ par leurs valeurs, en commençant par la racine carrée.', hint2: `Quel nombre positif a pour carré $${n}$ ?`,
        solution: `${calcul}.\n\nLa moyenne d'un échantillon de cette taille est le plus souvent à une distance d'au plus $${nb(e)}$ de l'espérance.`
      });
      const proportion = () => {
        const c = Math.round(N * (0.94 + rnd(0, 25) / 1000)), dehors = tier === 2;
        return exo({
          title: 'Proportion d\'échantillons proches de l\'espérance', skill: 'Interpréter une simulation de N échantillons',
          statement: `${pose} On simule $N = ${nb(N)}$ échantillons de taille $n = ${n}$ de $X$ et l'on calcule la moyenne $m$ de chacun. ${dehors ? `Pour $${N - c}$ échantillons, la moyenne $m$ est à une distance strictement supérieure à $\\dfrac{2\\sigma}{\\sqrt{n}}$ de $\\mu$.` : `Pour $${nb(c)}$ d'entre eux, la moyenne $m$ est à une distance d'au plus $\\dfrac{2\\sigma}{\\sqrt{n}}$ de $\\mu$.`}\n\nQuelle est la proportion d'échantillons pour lesquels $|m - \\mu| \\leqslant \\dfrac{2\\sigma}{\\sqrt{n}}$ ?\n\n*Donner un nombre décimal.*`, answer: txt(c / N),
          hint1: 'On compte des échantillons : l\'effectif total est le nombre $N$ d\'échantillons, pas leur taille $n$.', hint2: dehors ? 'Cherche d\'abord combien d\'échantillons vérifient la condition.' : 'Une proportion est le quotient d\'un effectif par l\'effectif total.',
          solution: `${dehors ? `Le nombre d'échantillons qui vérifient la condition est $${nb(N)} - ${N - c} = ${nb(c)}$.\n\n` : ''}La proportion est $\\dfrac{${nb(c)}}{${nb(N)}} = ${nb(c / N)}$.\n\nElle est proche de $0{,}95$, comme c'est le cas en général pour ce type de simulation.`
        });
      };
      const bornes = () => exo({
        title: 'Moyenne d\'un échantillon : intervalle autour de l\'espérance', skill: 'Déterminer l\'intervalle des moyennes proches de l\'espérance', answerType: 'intervalle',
        statement: `${pose} On note $m$ la moyenne d'un échantillon de taille $n = ${n}$ de $X$.\n\nLa condition $|m - \\mu| \\leqslant \\dfrac{2\\sigma}{\\sqrt{n}}$ signifie que $m$ appartient à un intervalle. Lequel ?\n\n*Écrire les bornes sous forme décimale.*`, answer: `[${txt(mu - e)};${txt(mu + e)}]`,
        hint1: 'L\'intervalle est centré en $\\mu$. Calcule d\'abord $\\dfrac{2\\sigma}{\\sqrt{n}}$.', hint2: 'La distance entre $m$ et $\\mu$ peut être égale à la valeur maximale : dans quel sens faut-il mettre les crochets ?',
        solution: `${calcul}.\n\nLa distance entre $m$ et $${nb(mu)}$ est au plus $${nb(e)}$ : $${nb(mu)} - ${nb(e)} = ${nb(mu - e)}$ et $${nb(mu)} + ${nb(e)} = ${nb(mu + e)}$.\n\nDonc $m \\in [${nb(mu - e)} ; ${nb(mu + e)}]$.`
      });
      const programme = () => {
        const k = 10, bons = rnd(6, 9), pas = e / 10, dedans = (i) => i < bons;
        const v = melange(suite(k, (i) => G.roundNum(mu + (Math.random() < 0.5 ? -1 : 1) * pas * (dedans(i) ? rnd(0, 9) : rnd(12, 19)), 4)));
        return exo({
          title: 'Lire un programme sur les moyennes d\'échantillons', skill: 'Lire un programme de simulation en Python',
          statement: `${pose} La liste \`moyennes\` contient les moyennes de $${k}$ échantillons de taille $n = ${n}$ de $X$.${code(['from math import sqrt', '', `moyennes = [${v.join(', ')}]`, `mu, sigma, n = ${mu}, ${sigma}, ${n}`, 'c = 0', 'for m in moyennes:', '    if abs(m - mu) <= 2 * sigma / sqrt(n):', '        c = c + 1', 'print(c / len(moyennes))'])}Quel nombre ce programme affiche-t-il ?`, answer: txt(bons / k),
          hint1: 'La variable `c` compte les moyennes qui vérifient la condition du test.', hint2: 'Calcule la valeur de `2 * sigma / sqrt(n)`, puis l\'intervalle dans lequel la moyenne doit se trouver.',
          solution: `${calcul} : le programme compte les moyennes comprises entre $${nb(mu - e)}$ et $${nb(mu + e)}$.\n\nCelles qui conviennent sont ${ligne(v.filter((x) => Math.abs(x - mu) <= e))} : il y en a $${bons}$.\n\nLe programme affiche la proportion $\\dfrac{${bons}}{${k}} = ${nb(bons / k)}$.`
        });
      };
      const completer = () => qcm({
        title: 'Compléter un programme sur les moyennes d\'échantillons', skill: 'Compléter un programme de simulation en Python',
        statement: `${pose} La fonction \`moyenne(n)\` simule un échantillon de taille \`n\` de $X$ et renvoie sa moyenne. On veut afficher la proportion d'échantillons de taille $${n}$ dont la moyenne est à une distance d'au plus $\\dfrac{2\\sigma}{\\sqrt{n}}$ de $\\mu$.${code(['c = 0', `for j in range(${N}):`, `    m = moyenne(${n})`, '    if ___:', '        c = c + 1', `print(c / ${N})`])}Par quoi faut-il remplacer \`___\` ?`,
        options: [`\`abs(m - ${mu}) <= 2 * ${sigma} / sqrt(${n})\``, `\`abs(m - ${mu}) >= 2 * ${sigma} / sqrt(${n})\``, `\`m - ${mu} <= 2 * ${sigma} / sqrt(${n})\``, `\`abs(m - ${mu}) <= 2 * ${sigma} / ${n}\``],
        hint1: 'La distance entre deux nombres est la valeur absolue de leur différence.', hint2: 'Le compteur doit augmenter lorsque la moyenne est proche de l\'espérance, que ce soit au-dessus ou au-dessous.',
        solution: `La distance entre $m$ et $\\mu$ se calcule par \`abs(m - ${mu})\`. Elle doit être inférieure ou égale à $\\dfrac{2\\sigma}{\\sqrt{n}}$, qui s'écrit \`2 * ${sigma} / sqrt(${n})\`.\n\nSans la valeur absolue, on compterait aussi des moyennes beaucoup trop petites. Avec \`>=\`, on compterait les échantillons éloignés de l'espérance.`
      });
      const taille = () => {
        const k = rnd(4, 20), d = pick([0.1, 0.2, 0.5, 1]), s = G.roundNum(k * d / 2, 6);
        return exo({
          title: 'Moyenne d\'un échantillon : choisir la taille', skill: 'Relier la taille d\'un échantillon et l\'écart à l\'espérance',
          statement: `Une variable aléatoire $X$ a pour écart-type $\\sigma = ${nb(s)}$. On simule des échantillons de taille $n$ de $X$.\n\nQuelle est la plus petite taille $n$ pour laquelle $\\dfrac{2\\sigma}{\\sqrt{n}} \\leqslant ${nb(d)}$ ?`, answer: String(k * k),
          hint1: 'Isole d\'abord $\\sqrt{n}$ dans l\'inéquation. Les deux membres sont strictement positifs.', hint2: 'Élève ensuite les deux membres au carré.',
          solution: `$\\dfrac{2 \\times ${nb(s)}}{\\sqrt{n}} \\leqslant ${nb(d)}$ équivaut à $\\sqrt{n} \\geqslant \\dfrac{${nb(2 * s)}}{${nb(d)}}$, soit $\\sqrt{n} \\geqslant ${k}$.\n\nCela équivaut à $n \\geqslant ${k}^2$. La plus petite taille est $${k}^2 = ${k * k}$.`
        });
      };
      const diviser = () => {
        const k = rnd(2, 6), n0 = pick([25, 50, 100, 200, 400]);
        return exo({
          title: 'Moyenne d\'un échantillon : choisir la taille', skill: 'Relier la taille d\'un échantillon et l\'écart à l\'espérance',
          statement: `Une variable aléatoire $X$ a pour écart-type $\\sigma$. Pour des échantillons de taille $${n0}$, on calcule $\\dfrac{2\\sigma}{\\sqrt{n}}$.\n\nQuelle taille d'échantillon faut-il choisir pour que ce nombre soit $${k}$ fois plus petit ?`, answer: String(n0 * k * k),
          hint1: `Par combien faut-il multiplier $\\sqrt{n}$ pour que le quotient soit $${k}$ fois plus petit ?`, hint2: 'Si l\'on multiplie $n$ par un nombre $a$ strictement positif, $\\sqrt{n}$ est multiplié par $\\sqrt{a}$.',
          solution: `Il faut multiplier $\\sqrt{n}$ par $${k}$, donc multiplier $n$ par $${k}^2 = ${k * k}$.\n\n$${n0} \\times ${k * k} = ${n0 * k * k}$ : il faut des échantillons de taille $${nb(n0 * k * k)}$.`
        });
      };
      return tire(tier, { 1: [ecart, proportion], 2: [bornes, proportion], 3: [programme, completer], 4: [taille, diviser] });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["1S2"] = "d1ac43";
