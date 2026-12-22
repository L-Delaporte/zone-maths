// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsCapes.js, js/complementsCapesB.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
_cp_vec(v) {
    return `(${v.join(' ; ')})`;
  },
_cp_vecQ(num, den) {
    return `(${num.map((x) => this._cp_q(x, den)).join(';')})`;
  },
_cp_vecTex(num, den) {
    return `\\left(${num.map((x) => this.frac(x, den)).join(' ; ')}\\right)`;
  },
gen_capes_05(t) {
    if (this._cp_static()) return null;
    const C = 'capes-05';
    const rv = (z) => { let v; do { v = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)]; } while (z ? false : v.every((x) => x === 0)); return v; };
    const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
    if (t === 1 && this.randInt(0, 1)) {
      const nx = this.randInt(1, 5);
      const ny = this.randInt(1, 5);
      const ps = this.randInt(-nx * ny, nx * ny);
      const al = this.randNonZero(-3, 3);
      const be = this.randNonZero(-3, 3);
      const cr = 2 * al * be * ps;
      const val = al * al * nx * nx + cr + be * be * ny * ny;
      return this.makeExact(C, 1, 'Développement d\'une norme au carré',
        'Développer un carré scalaire par bilinéarité et symétrie',
        `Dans un espace préhilbertien réel, on a $\\|x\\| = ${nx}$, $\\|y\\| = ${ny}$ et $\\langle x, y\\rangle = ${ps}$. Calculer $\\|${this.poly([[al, 'x'], [be, 'y']])}\\|^2$.`,
        String(val),
        'Développe $\\langle \\alpha x + \\beta y, \\alpha x + \\beta y\\rangle$ à l\'aide de la bilinéarité et de la symétrie du produit scalaire.',
        `Le terme croisé vaut $2 \\times ${this.paren(al)} \\times ${this.paren(be)} \\times \\langle x, y\\rangle = ${cr}$.`,
        `Par bilinéarité et symétrie, $\\|\\alpha x + \\beta y\\|^2 = \\alpha^2\\|x\\|^2 + 2\\alpha\\beta\\langle x, y\\rangle + \\beta^2\\|y\\|^2$. Ici : $${this.paren(al)}^2 \\times ${nx * nx} + ${this.paren(cr)} + ${this.paren(be)}^2 \\times ${ny * ny} = ${val}$.`);
    }
    if (t === 3 && this.randInt(0, 1)) {
      const e1 = rv();
      let e2;
      do { e2 = rv(); } while (dot(e1, e2) !== 0);
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      let w;
      do { w = rv(); } while (dot(w, n) === 0 || (dot(w, e1) === 0 && dot(w, e2) === 0));
      const E1 = dot(e1, e1); const E2 = dot(e2, e2); const W = dot(w, w);
      const w1 = dot(w, e1); const w2 = dot(w, e2);
      const dn = W * E1 * E2 - w1 * w1 * E2 - w2 * w2 * E1;
      const dd = E1 * E2;
      return this.makeExact(C, 3, 'Distance à un plan de base orthogonale',
        'Calculer une distance par projection sur une base orthogonale',
        `Dans $\\mathbb{R}^3$ euclidien canonique, soit $P = \\mathrm{Vect}(e_1, e_2)$ avec $e_1 = ${this._cp_vec(e1)}$ et $e_2 = ${this._cp_vec(e2)}$, vecteurs orthogonaux. Calculer $d(w, P)^2$ pour $w = ${this._cp_vec(w)}$.`,
        this._cp_q(dn, dd),
        'La famille $(e_1, e_2)$ étant orthogonale, $\\|p_P(w)\\|^2 = \\frac{\\langle w, e_1\\rangle^2}{\\|e_1\\|^2} + \\frac{\\langle w, e_2\\rangle^2}{\\|e_2\\|^2}$, et le théorème de Pythagore donne $d(w, P)^2 = \\|w\\|^2 - \\|p_P(w)\\|^2$.',
        `Commence par $\\langle w, e_1\\rangle = ${w1}$ et $\\|e_1\\|^2 = ${E1}$.`,
        `$\\langle w, e_1\\rangle = ${w1}$, $\\|e_1\\|^2 = ${E1}$, $\\langle w, e_2\\rangle = ${w2}$, $\\|e_2\\|^2 = ${E2}$ et $\\|w\\|^2 = ${W}$. Donc $\\|p_P(w)\\|^2 = ${[[w1, E1], [w2, E2]].filter((u) => u[0] !== 0).map((u) => this.frac(u[0] * u[0], u[1])).join(' + ')}$ et, par Pythagore, $d(w, P)^2 = ${W} - \\|p_P(w)\\|^2 = ${this.frac(dn, dd)}$.`);
    }
    if (t === 1 || t === 3) {
      const u = rv(); let v = rv();
      while (dot(u, v) === 0 || u.every((x, i) => x * v[0] === v[i] * u[0]) && u.join() === v.join()) v = rv();
      const uv = dot(u, v); const vv = dot(v, v);
      if (t === 1) {
        return this.makeExact(C, 1, 'Projection orthogonale sur une droite',
          'Calculer un projeté orthogonal sur une droite vectorielle',
          `Dans $\\mathbb{R}^3$ muni du produit scalaire canonique, déterminer le projeté orthogonal $p(u)$ de $u = ${this._cp_vec(u)}$ sur la droite $\\mathbb{R}v$, où $v = ${this._cp_vec(v)}$.`,
          this._cp_vecQ(v.map((x) => x * uv), vv),
          '$p(u) = \\frac{\\langle u, v\\rangle}{\\|v\\|^2}v$.',
          `$\\langle u, v\\rangle = ${uv}$ et $\\|v\\|^2 = ${vv}$.`,
          `$p(u) = \\frac{\\langle u, v\\rangle}{\\|v\\|^2}v = ${this.frac(uv, vv)}\\,${this._cp_vec(v)} = ${this._cp_vecTex(v.map((x) => x * uv), vv)}$. On vérifie que $u - p(u)$ est orthogonal à $v$.`,
          { instruction: 'Saisir le triplet de coordonnées, par exemple (1;-2/3;0).' });
      }
      return this.makeExact(C, 3, 'Distance à un hyperplan',
        'Calculer une distance à l\'aide d\'un vecteur normal',
        `Dans $\\mathbb{R}^3$ euclidien canonique, soit $H = \\{x \\in \\mathbb{R}^3 \\mid \\langle x, v \\rangle = 0\\}$ avec $v = ${this._cp_vec(v)}$. Calculer $d(u, H)^2$ pour $u = ${this._cp_vec(u)}$.`,
        this._cp_q(uv * uv, vv),
        '$d(u, H)$ est la norme de la projection de $u$ sur $H^\\perp = \\mathbb{R}v$.',
        `$d(u, H) = \\frac{|\\langle u, v\\rangle|}{\\|v\\|}$ avec $\\langle u, v\\rangle = ${uv}$.`,
        `$H^\\perp = \\mathbb{R}v$, donc $d(u, H) = \\|p_{\\mathbb{R}v}(u)\\| = \\frac{|\\langle u, v\\rangle|}{\\|v\\|}$ et $d(u, H)^2 = \\frac{${this.paren(uv)}^2}{${vv}} = ${this.frac(uv * uv, vv)}$.`);
    }
    if (t === 2 && this.randInt(0, 1)) {
      let a; let b; let c;
      do { a = this.randNonZero(-4, 4); b = this.randNonZero(-4, 4); c = this.randNonZero(-3, 3); } while (a + 2 * b === 0);
      const A6 = 2 * a * c + 3 * b * c;
      const f = this.poly([[a, 't'], [b, '']]);
      const gc = this.poly([[c, 't']]);
      const u2 = a + 2 * b;
      const coM = this.frac(Math.abs(u2), 2);
      const mTerm = coM === '1' ? 'm' : `${coM}\\,m`;
      const lin = A6 === 0 ? `${u2 < 0 ? '-' : ''}${mTerm}` : `${this.frac(A6, 6)} ${u2 < 0 ? '-' : '+'} ${mTerm}`;
      return this.makeExact(C, 2, 'Orthogonalité de deux fonctions affines',
        'Traduire l\'orthogonalité par une équation',
        `Dans $\\mathcal{C}([0 ; 1], \\mathbb{R})$ muni de $\\langle f, g\\rangle = \\int_0^1 f(t)g(t)\\,dt$, on pose $f(t) = ${f}$ et $g(t) = ${gc} + m$. Déterminer le réel $m$ pour lequel $f$ et $g$ sont orthogonales.`,
        this._cp_q(-A6, 3 * (a + 2 * b)),
        'Développe $f(t)g(t)$ puis intègre terme à terme : $\\langle f, g\\rangle$ est une expression affine en $m$.',
        `On trouve $\\langle f, g\\rangle = ${lin}$.`,
        `En développant le produit $(${f})(${gc} + m)$ puis en utilisant $\\int_0^1 t^2\\,dt = \\frac{1}{3}$, $\\int_0^1 t\\,dt = \\frac{1}{2}$ et $\\int_0^1 dt = 1$, on obtient $\\langle f, g\\rangle = ${lin}$. Cette quantité est nulle si et seulement si $m = ${this.frac(-A6, 3 * u2)}$.`);
    }
    if (t === 2) {
      const v1 = rv(); let v2 = rv();
      while (v1[0] * v2[1] === v1[1] * v2[0] && v1[1] * v2[2] === v1[2] * v2[1] && v1[0] * v2[2] === v1[2] * v2[0]) v2 = rv();
      while (dot(v2, v1) === 0) v2 = v2.map((x, i) => x + v1[i]);
      const a = dot(v2, v1); const n = dot(v1, v1);
      const w = v2.map((x, i) => x * n - a * v1[i]);
      return this.makeExact(C, 2, 'Procédé de Gram-Schmidt',
        'Orthogonaliser une famille libre',
        `Dans $\\mathbb{R}^3$ euclidien canonique, on orthogonalise la famille $(v_1, v_2)$ avec $v_1 = ${this._cp_vec(v1)}$ et $v_2 = ${this._cp_vec(v2)}$ : $w_2 = v_2 - \\frac{\\langle v_2, v_1\\rangle}{\\|v_1\\|^2}v_1$. Déterminer $w_2$.`,
        this._cp_vecQ(w, n),
        '$w_2$ est $v_2$ moins son projeté orthogonal sur $\\mathbb{R}v_1$.',
        `$\\langle v_2, v_1\\rangle = ${a}$ et $\\|v_1\\|^2 = ${n}$.`,
        `$w_2 = ${this._cp_vec(v2)} ${a > 0 ? '-' : '+'} ${this.frac(Math.abs(a), n)}\\,${this._cp_vec(v1)} = ${this._cp_vecTex(w, n)}$. Contrôle : $\\langle w_2, v_1\\rangle = 0$.`,
        { instruction: 'Saisir le triplet de coordonnées, par exemple (1;-2/3;0).' });
    }
    if (this.randInt(0, 1)) {
      const k2 = this.randInt(2, 8);
      const c2 = this.randNonZero(-3, 3);
      const cf = c2 === 1 ? '' : c2 === -1 ? '-' : c2;
      const ad2 = (k2 + 1) * (k2 + 2);
      const an2 = 6 * k2 * c2;
      const bn2 = (2 - 2 * k2) * c2;
      const mn = c2 * c2 * ((k2 + 1) * (k2 + 1) * (k2 + 2) * (k2 + 2) - 6 * k2 * (2 * k2 + 1) * (k2 + 1) - (2 - 2 * k2) * (2 * k2 + 1) * (k2 + 2));
      const md = (2 * k2 + 1) * (k2 + 1) * (k2 + 1) * (k2 + 2) * (k2 + 2);
      return this.makeExact(C, 4, 'Minimum d\'une intégrale par projection orthogonale',
        'Exprimer un minimum comme le carré d\'une distance à un sous-espace',
        `Dans $\\mathcal{C}([0 ; 1], \\mathbb{R})$ muni de $\\langle f, g\\rangle = \\int_0^1 f(t)g(t)\\,dt$, déterminer $\\displaystyle \\min_{(a, b) \\in \\mathbb{R}^2} \\int_0^1 \\left(${cf}t^{${k2}} - at - b\\right)^2 dt$.`,
        this._cp_q(mn, md),
        'Ce minimum est $\\|f - p\\|^2$, où $p$ est la projection orthogonale de $f$ sur le sous-espace des fonctions affines : écris les équations normales $\\langle f - p, 1\\rangle = \\langle f - p, t\\rangle = 0$.',
        `Comme $f - p$ est orthogonal à $p$, on a $\\|f - p\\|^2 = \\|f\\|^2 - \\langle f, p\\rangle$, avec $\\|f\\|^2 = ${this.frac(c2 * c2, 2 * k2 + 1)}$.`,
        `Ici $f(t) = ${cf}t^{${k2}}$. Les équations normales $\\frac{a}{2} + b = ${this.frac(c2, k2 + 1)}$ et $\\frac{a}{3} + \\frac{b}{2} = ${this.frac(c2, k2 + 2)}$ donnent $a = ${this.frac(an2, ad2)}$ et $b = ${this.frac(bn2, ad2)}$. Comme $f - p$ est orthogonal à $p$ : $\\|f - p\\|^2 = \\|f\\|^2 - a\\langle f, t\\rangle - b\\langle f, 1\\rangle$, avec $\\|f\\|^2 = ${this.frac(c2 * c2, 2 * k2 + 1)}$, $\\langle f, t\\rangle = ${this.frac(c2, k2 + 2)}$ et $\\langle f, 1\\rangle = ${this.frac(c2, k2 + 1)}$. On obtient $${this.frac(mn, md)}$.`);
    }
    const k = this.randInt(2, 10); const c = this.randNonZero(-9, 9);
    const an = 6 * k * c; const ad = (k + 1) * (k + 2);
    const bn = (2 - 2 * k) * c; const bd = (k + 1) * (k + 2);
    return this.makeExact(C, 4, 'Meilleure approximation affine en moyenne quadratique',
      'Caractériser une projection orthogonale par les équations normales',
      `Dans $\\mathcal{C}([0 ; 1], \\mathbb{R})$ muni de $\\langle f, g\\rangle = \\int_0^1 f(t)g(t)\\,dt$, on cherche la projection orthogonale de $f(t) = ${c === 1 ? '' : c === -1 ? '-' : c}t^{${k}}$ sur le sous-espace des fonctions affines : $p(t) = at + b$. Donner $(a ; b)$.`,
      `(${this._cp_q(an, ad)};${this._cp_q(bn, bd)})`,
      '$f - p$ doit être orthogonal à $1$ et à $t$.',
      `Équations normales : $\\int_0^1 (f - p) = 0$ et $\\int_0^1 t(f - p) = 0$, avec $\\int_0^1 t^{${k}}\\,dt = ${this.frac(1, k + 1)}$.`,
      `Les conditions $\\langle f - p, 1\\rangle = 0$ et $\\langle f - p, t\\rangle = 0$ donnent $\\frac{a}{2} + b = ${this.frac(c, k + 1)}$ et $\\frac{a}{3} + \\frac{b}{2} = ${this.frac(c, k + 2)}$. On obtient $a = ${this.frac(an, ad)}$ et $b = ${this.frac(bn, bd)}$.`,
      { instruction: 'Saisir le couple (a ; b), par exemple (1;-1/6).' });
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list.slice());
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const nb = (x) => { const [e, d] = String(Math.abs(+x.toFixed(9))).split('.'); return `${x < 0 ? '-' : ''}${e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\\,') : e}${d ? `{,}${d}` : ''}`; };
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g + 0, b / g]; };
const fr = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
const ft = (a, b = 1) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
const lin = (T) => {
    let s = '';
    for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
    return s || '0';
  };
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const cpl = (l) => `(${l.join(' ; ')})`;
const rep = (l) => `(${l.join(';')})`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const juger = (o, vrai, faux, n = 4) => {
    const k = rnd(1, 3);
    return G._multiQuestion({
      titre: o.titre, competence: o.competence || 'Juger une affirmation et savoir la justifier', sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: melange(vrai).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(melange(faux).slice(0, n - k).map(([t, p]) => ({ t, v: false, p })))
    });
  };
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
const manque = (banque, indice, indice2) => {
    const b = pick(banque);
    return qcm({
      title: 'Hypothèse manquante', skill: 'Énoncer les hypothèses exactes d\'un théorème',
      statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\n**Quelle hypothèse suffit-il d'ajouter pour pouvoir conclure ?**`,
      options: b.h, hint1: indice, hint2: indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
    });
  };
const critique = (o) => exo(Object.assign({
    title: `${o.juste ? 'Rectifier' : 'Critiquer'} une solution : ${o.titre}`, skill: o.juste ? 'Corriger une solution fausse' : 'Repérer la première étape fausse d\'une solution',
    statement: `**Énoncé.** ${o.enonce}\n\n**Solution proposée par un étudiant.**\n\n${o.etapes.map((e, i) => `**Étape ${i + 1}.** ${e}`).join('\n\n')}\n\n${o.juste ? `Cette solution contient une erreur. ${o.juste.demande}` : 'Cette solution contient une erreur. **Quelle est la première étape fausse ?**\n\n*Écrire seulement son numéro.*'}`,
    hint1: o.indice, hint2: o.indice2,
    solution: `La première étape fausse est l'**étape ${o.fausse}**. ${o.pourquoi}\n\n**Solution correcte.** ${o.correction}`
  }, o.juste ? { answer: o.juste.answer, placeholder: o.juste.placeholder } : { answer: String(o.fausse), acceptedAnswers: [`étape ${o.fausse}`], placeholder: 'Numéro de l\'étape' }));
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const plan = (xmin, xmax, ymin, ymax, u, gx = 16, gy = 14) => {
    const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
    let body = '';
    for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
    for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
    body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
    return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
  };
const fois = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
const ps = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const psTxt = (u, v) => u.map((x, i) => [x, v[i]]).filter(([a, b]) => a && b).map(([a, b]) => r`${par(a)} \times ${par(b)}`).join(' + ') || '0';
const eucPolar = () => {
    const a = rnd(1, 7), b = rnd(1, 7), s = rnd(-a * b, a * b), p = a * a + b * b + 2 * s, m = a * a + b * b - 2 * s, k = Math.random() < 0.5;
    if (Math.abs(s) === a * b) return eucPolar();
    return k ? exo({
      title: 'Produit scalaire retrouvé avec des normes', skill: 'Utiliser une identité de polarisation',
      statement: r`Dans un espace euclidien, deux vecteurs vérifient $\|x + y\|^2 = ${p}$ et $\|x - y\|^2 = ${m}$.

**Que vaut $\langle x, y \rangle$ ?**`,
      answer: String(s), placeholder: 'Un entier', hint1: r`Développer les deux carrés de normes, puis les soustraire.`, hint2: r`$\|x + y\|^2 - \|x - y\|^2 = 4\langle x, y \rangle$.`,
      solution: r`$\|x + y\|^2 = \|x\|^2 + 2\langle x, y \rangle + \|y\|^2$ et $\|x - y\|^2 = \|x\|^2 - 2\langle x, y \rangle + \|y\|^2$.

Par différence, $4\langle x, y \rangle = ${p} - ${m} = ${p - m}$, donc $\langle x, y \rangle = ${s}$.

Ce calcul montre qu'une norme euclidienne détermine son produit scalaire.`
    }) : exo({
      title: 'Produit scalaire retrouvé avec des normes', skill: 'Utiliser l\'identité du parallélogramme',
      statement: r`Dans un espace euclidien, deux vecteurs vérifient $\|x\| = ${a}$, $\|y\| = ${b}$ et $\|x + y\|^2 = ${p}$.

**Que vaut $\|x - y\|^2$ ?**`,
      answer: String(m), placeholder: 'Un entier', hint1: r`Chercher d'abord un lien entre $\|x + y\|^2$ et $\|x - y\|^2$.`, hint2: r`Identité du parallélogramme : $\|x + y\|^2 + \|x - y\|^2 = 2\left(\|x\|^2 + \|y\|^2\right)$.`,
      solution: r`En développant, les doubles produits se compensent : $\|x + y\|^2 + \|x - y\|^2 = 2\left(\|x\|^2 + \|y\|^2\right)$.

Donc $\|x - y\|^2 = 2 \times (${a * a} + ${b * b}) - ${p} = ${m}$.`
    });
  };
const eucCoord = () => {
    const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [6, 8, 10]]), g = pgcd(pgcd(a, b), c), [p, q, n] = [a / g, b / g, c / g], u = rnd(-3, 4), v = rnd(-3, 4, u ? [] : [0]), x = [u * p - v * q, u * q + v * p];
    if (!x[0] && !x[1]) return eucCoord();
    return exo({
      title: 'Coordonnées dans une base orthonormée', skill: 'Obtenir des coordonnées par des produits scalaires',
      statement: r`Dans $\mathbb{R}^2$ usuel, on pose $e_1 = \frac{1}{${n}}(${p} ; ${q})$ et $e_2 = \frac{1}{${n}}(${-q} ; ${p})$ : c'est une base orthonormée. Soit $x = (${x[0]} ; ${x[1]})$.

**Donner les coordonnées de $x$ dans la base $(e_1, e_2)$.**`,
      answer: rep([u * n, v * n].map((t) => t / 1)), placeholder: '(… ; …)', hint1: 'Aucun système n\'est nécessaire, car la base est orthonormée.', hint2: r`$x = \langle x, e_1 \rangle e_1 + \langle x, e_2 \rangle e_2$.`,
      solution: r`Dans une base orthonormée, les coordonnées sont des produits scalaires.

$\langle x, e_1 \rangle = \frac{1}{${n}}(${psTxt(x, [p, q])}) = ${u * n}$ et $\langle x, e_2 \rangle = \frac{1}{${n}}(${psTxt(x, [-q, p])}) = ${v * n}$.

Contrôle avec la norme : $${x.filter((t) => t).map((t) => `${par(t)}^2`).join(' + ')} = ${[u * n, v * n].filter((t) => t).map((t) => `${par(t)}^2`).join(' + ')} = ${x[0] ** 2 + x[1] ** 2}$.`
    });
  };
const eucAutre = () => {
    let A, u, v, w, s;
    do { const b = rnd(-2, 2, [0]), c = b * b + rnd(1, 4); A = [1, b, c]; u = [rnd(-3, 3, [0]), rnd(-3, 3, [0])]; w = [u[0] + b * u[1], b * u[0] + c * u[1]]; v = rnd(-4, 4, [0]); s = -v * w[1] / w[0]; } while (!w[0] || !w[1] || s % 1 || Math.abs(s) > 15);
    return exo({
      title: 'Orthogonalité pour un autre produit scalaire', skill: 'Appliquer la définition de l\'orthogonalité',
      statement: r`On munit $\mathbb{R}^2$ du produit scalaire $\langle x, y \rangle = ${lin([[1, 'x_1y_1'], [A[1], '(x_1y_2 + x_2y_1)'], [A[2], 'x_2y_2']])}$.

**Pour quelle valeur de $t$ les vecteurs $u = (${u[0]} ; ${u[1]})$ et $v = (t ; ${v})$ sont-ils orthogonaux ?**`,
      answer: String(s + 0), placeholder: 'Un entier', hint1: 'Remplacer les coordonnées dans la formule donnée, et non dans le produit scalaire usuel.', hint2: r`Deux vecteurs sont orthogonaux si $\langle u, v \rangle = 0$ : on obtient une équation du premier degré en $t$.`,
      solution: r`$\langle u, v \rangle = ${lin([[u[0], 't']])} ${A[1] < 0 ? '-' : '+'} ${Math.abs(A[1]) === 1 ? '' : Math.abs(A[1])}(${par(u[0])} \times ${par(v)} + ${lin([[u[1], 't']]).replace(/^(-.*)$/, '($1)')}) + ${A[2]} \times ${par(u[1])} \times ${par(v)}$.

On regroupe : $\langle u, v \rangle = ${lin([[w[0], 't'], [w[1] * v, '']])}$. Ce nombre est nul pour $t = ${s + 0}$.

L'orthogonalité dépend du produit scalaire choisi : le produit scalaire usuel donnerait une autre valeur de $t$${u[1] * v + u[0] * s ? '' : ' en général'}.`
    });
  };
const eucReflexion = () => {
    const n = pick([[1, 1, 1], [1, -1, 1], [1, 1, -1], [1, 2, 2], [2, 1, -2], [2, -1, 2], [1, 1, 0], [1, 0, -1], [0, 1, 1], [1, 2, 0], [2, 0, 1]]), N = ps(n, n), k = rnd(-2, 2, [0]); let x; do x = [rnd(-5, 6), rnd(-5, 6), rnd(-5, 6)]; while (ps(x, n) !== k * N);
    const refl = Math.random() < 0.5, y = x.map((t, i) => t - (refl ? 2 : 1) * k * n[i] + 0);
    return exo({
      title: refl ? 'Symétrique d\'un vecteur par rapport à un plan' : 'Projeté d\'un vecteur sur un plan', skill: 'Utiliser un vecteur normal',
      statement: r`Dans $\mathbb{R}^3$ usuel, soit $P$ le plan vectoriel d'équation $${lin([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = 0$, et $u = (${x.join(' ; ')})$.

**Donner ${refl ? 'l\'image de $u$ par la réflexion de plan $P$' : 'le projeté orthogonal de $u$ sur $P$'}.**`,
      answer: rep(y), placeholder: '(… ; … ; …)', hint1: r`Un vecteur normal à $P$ est $n = (${n.join(' ; ')})$. Commencer par le projeté de $u$ sur la droite dirigée par $n$.`,
      hint2: refl ? r`On retire **deux fois** la composante normale : $s(u) = u - 2\frac{\langle u, n \rangle}{\|n\|^2}n$.` : r`On retire la composante normale : $p(u) = u - \frac{\langle u, n \rangle}{\|n\|^2}n$.`,
      solution: r`$n = (${n.join(' ; ')})$ est normal à $P$. $\langle u, n \rangle = ${k * N}$ et $\|n\|^2 = ${N}$ : la composante normale de $u$ est $${lin([[k, 'n']])}$.

${refl ? r`La réflexion change cette composante de signe : $s(u) = u ${lin([[1, 'x'], [-2 * k, 'n']]).slice(1)}` : r`Le projeté est ce qui reste quand on l'enlève : $p(u) = u ${lin([[1, 'x'], [-k, 'n']]).slice(1)}`} = ${cpl(y)}$.

Contrôle : ${refl ? r`$\|s(u)\|^2 = ${ps(y, y)} = \|u\|^2$, une réflexion conserve les normes.` : r`$\langle p(u), n \rangle = ${ps(y, n) + 0}$, donc $p(u)$ est bien dans $P$.`}`
    });
  };
const rotation = () => {
    for (;;) {
      const [a, b, c, d] = [rnd(0, 3), rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)], N = a * a + b * b + c * c + d * d, M = [[a * a + b * b - c * c - d * d, 2 * (b * c - a * d), 2 * (b * d + a * c)], [2 * (b * c + a * d), a * a - b * b + c * c - d * d, 2 * (c * d - a * b)], [2 * (b * d - a * c), 2 * (c * d + a * b), a * a - b * b - c * c + d * d]], g = M.flat().reduce(pgcd, N);
      if (N / g < 3 || N / g > 15 || [b, c, d].filter((x) => x).length < 2) continue;
      return { N: N / g, M: M.map((l) => l.map((x) => x / g + 0)) };
    }
  };
const eucColonne = () => {
    const { N, M } = rotation(), z = M.map((l) => l[2]), [a, b] = [0, 1].map((j) => M.map((l) => l[j]));
    return exo({
      title: 'Compléter une matrice de rotation', skill: 'Utiliser l\'orientation d\'une base orthonormée',
      statement: r`Soit $R = \frac{1}{${N}}${mat(M.map((l, i) => [l[0], l[1], 'xyz'[i]]))}$.

**Donner le triplet $(x ; y ; z)$ pour que $R$ soit la matrice d'une rotation de l'espace** (matrice orthogonale de déterminant $1$).`,
      answer: rep(z), placeholder: '(x ; y ; z)', hint1: 'Les colonnes d\'une matrice orthogonale forment une base orthonormée : la troisième est orthogonale aux deux premières.', hint2: 'Il reste deux possibilités, opposées. Le produit vectoriel des deux premières colonnes donne celle dont le déterminant vaut $1$.',
      solution: r`Les colonnes forment une base orthonormée, directe car le déterminant vaut $1$. La troisième est donc le produit vectoriel des deux premières.

$\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \frac{1}{${N}}${mat(a.map((t) => [t]))} \wedge ${mat(b.map((t) => [t]))} = \frac{1}{${N}}${mat(z.map((t) => [t * N]))} = ${mat(z.map((t) => [t]))}$.

La colonne opposée donnerait une matrice orthogonale de déterminant $-1$.`
    });
  };
const eucAngle = () => {
    const { N, M } = rotation(), t = M[0][0] + M[1][1] + M[2][2], c = [t - N, 2 * N];
    return exo({
      title: 'Angle d\'une rotation de l\'espace', skill: 'Lire l\'angle sur la trace',
      statement: r`La matrice $R = \frac{1}{${N}}${mat(M)}$ est celle d'une rotation de l'espace, d'angle $\theta$.

**Que vaut $\cos\theta$ ?**

*Entier ou fraction irréductible.*`,
      answer: ft(...c), placeholder: 'Un nombre', hint1: 'La trace ne dépend pas de la base : choisir une base orthonormée adaptée à l\'axe de la rotation.', hint2: r`Dans une telle base, la trace est $1 + 2\cos\theta$.`,
      solution: r`Dans une base orthonormée dont le premier vecteur dirige l'axe, la matrice de la rotation est $\begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos\theta & -\sin\theta \\ 0 & \sin\theta & \cos\theta \end{pmatrix}$, de trace $1 + 2\cos\theta$.

La trace de $R$ vaut $${fr(t, N)}$. Donc $\cos\theta = \frac{1}{2}\left(${fr(t, N)} - 1\right) = ${fr(...c)}$.`
    });
  };
const eucPositif = () => {
    const a = rnd(1, 5), b = rnd(1, 7), m = Math.floor(b * b / a) + 1, s = Math.random() < 0.5 ? 1 : -1;
    return exo({
      title: 'Condition pour avoir un produit scalaire', skill: 'Étudier une forme bilinéaire symétrique',
      statement: r`Pour un réel $m$, on pose sur $\mathbb{R}^2$ : $\varphi(x, y) = ${lin([[a, 'x_1y_1'], [s * b, '(x_1y_2 + x_2y_1)'], [1, 'mx_2y_2']])}$.

**Quel est le plus petit entier $m$ pour lequel $\varphi$ est un produit scalaire ?**`,
      answer: String(m), placeholder: 'Un entier', hint1: r`$\varphi$ est bilinéaire et symétrique : il reste à étudier le signe de $\varphi(x, x)$.`, hint2: r`Mettre $\varphi(x, x) = ${lin([[a, 'x_1^2'], [2 * s * b, 'x_{1}x_2'], [1, 'mx_2^2']])}$ sous forme canonique par rapport à $x_1$. Il faut $\varphi(x, x) > 0$ pour **tout** $x \neq 0$.`,
      solution: r`$\varphi(x, x) = ${lin([[a, 'x_1^2'], [2 * s * b, 'x_{1}x_2'], [1, 'mx_2^2']])} = ${a === 1 ? '' : a}\left(x_1 ${s < 0 ? '-' : '+'} ${fr(b, a) === '1' ? '' : fr(b, a)}x_2\right)^2 + \left(m - ${fr(b * b, a)}\right)x_2^2$.

Ce nombre est strictement positif pour tout $x \neq 0$ si et seulement si $m > ${fr(b * b, a)}$.

Le plus petit entier qui convient est $${m}$.${b * b % a ? '' : r` Pour $m = ${b * b / a}$, la forme est positive, mais elle s'annule pour un vecteur non nul : ce n'est pas un produit scalaire.`}`
    });
  };
const eucComposee = () => {
    const L = [[1, 0, 0], [0, 1, 1], [1, 1, 0], [1, 0, -1], [1, 1, 1], [1, -1, 1], [1, 2, 2], [2, -1, 2], [2, 1, 0], [1, 0, 3], [1, 1, 2], [1, 2, -1]], [m, n] = melange(L), s = ps(m, n), A = ps(m, m), B = ps(n, n), c = [2 * s * s - A * B, A * B], eq = (t) => `${lin([[t[0], 'x'], [t[1], 'y'], [t[2], 'z']])} = 0`;
    return exo({
      title: 'Composée de deux réflexions', skill: 'Reconnaître une rotation de l\'espace',
      statement: r`Dans $\mathbb{R}^3$ usuel, $P$ est le plan d'équation $${eq(m)}$ et $Q$ le plan d'équation $${eq(n)}$. On compose les réflexions de plans $P$ et $Q$ : on obtient une rotation, d'angle $\theta$.

**Que vaut $\cos\theta$ ?**

*Entier ou fraction irréductible.*`,
      answer: ft(...c), placeholder: 'Un nombre', hint1: r`L'axe est la droite $P \cap Q$. Raisonner dans le plan orthogonal à cet axe, qui contient les vecteurs normaux.`, hint2: r`Dans ce plan, on compose deux réflexions par rapport à des droites : l'angle de la rotation est le **double** de l'angle $\alpha$ des deux droites, et $\cos(2\alpha) = 2\cos^2\alpha - 1$.`,
      solution: r`Les vecteurs $m = ${cpl(m)}$ et $n = ${cpl(n)}$ sont normaux à $P$ et à $Q$. L'angle $\alpha$ des deux plans vérifie $\cos^2\alpha = \frac{\langle m, n \rangle^2}{\|m\|^2\|n\|^2} = \frac{${par(s)}^2}{${A} \times ${B}} = ${fr(s * s, A * B)}$.

La composée est une rotation d'axe $P \cap Q$ et d'angle $\theta = \pm 2\alpha$.

$\cos\theta = 2\cos^2\alpha - 1 = 2 \times ${fr(s * s, A * B)} - 1 = ${fr(...c)}$.${s ? '' : ' Les plans sont perpendiculaires : la composée est un demi-tour.'}`
    });
  };
const eucCentre = () => {
    const [n, t] = pick([[90, [[0, -1], [1, 0]]], [-90, [[0, 1], [-1, 0]]], [180, [[-1, 0], [0, -1]]]]), w = [rnd(-5, 5), rnd(-5, 5)], b = [0, 1].map((i) => w[i] - ps(t[i], w)), f = (l, k) => `${lin([[l[0], 'x'], [l[1], 'y'], [k, '']])}`;
    if (!b[0] || !b[1]) return eucCentre();
    return exo({
      title: 'Centre d\'une rotation du plan', skill: 'Chercher un point invariant',
      statement: r`Dans le plan muni d'un repère orthonormé direct, l'application $f$ associe au point $M(x ; y)$ le point $M'(x' ; y')$ tel que $x' = ${f(t[0], b[0])}$ et $y' = ${f(t[1], b[1])}$. C'est une rotation.

**Donner les coordonnées de son centre.**`,
      answer: rep(w), placeholder: '(x ; y)', hint1: 'Le centre est le seul point confondu avec son image.', hint2: r`Résoudre $x' = x$ et $y' = y$.`,
      solution: r`Le centre $\Omega(x ; y)$ est invariant : $x = ${f(t[0], b[0])}$ et $y = ${f(t[1], b[1])}$.

La résolution de ce système donne $x = ${w[0]}$ et $y = ${w[1]}$.

La partie linéaire a pour matrice $${mat(t)}$ : c'est une rotation d'angle $${n === 180 ? r`\pi` : n > 0 ? r`\frac{\pi}{2}` : r`-\frac{\pi}{2}`}$, différente de l'identité. Le centre est donc unique.`
    });
  };
const eucCritique = (juste) => {
    let u, w, k, v, a, b, nrm, x;
    do {
      [u, w, nrm] = pick([[[1, 1, 0], [1, -1, 0], [0, 0, 1]], [[1, 1, 1], [1, -1, 0], [1, 1, -2]], [[1, 0, 1], [1, 0, -1], [0, 1, 0]], [[1, 1, 1], [0, 1, -1], [-2, 1, 1]], [[0, 1, 1], [1, 0, 0], [0, 1, -1]], [[1, 2, 2], [2, 1, -2], [2, -2, 1]], [[1, -1, 1], [1, 1, 0], [1, -1, -2]]]);
      k = rnd(-2, 2, [0]); v = w.map((t, i) => t + k * u[i]); a = rnd(-3, 3, [0]); b = rnd(-3, 3, [0]); const c = rnd(-2, 2, [0]); x = u.map((t, i) => a * t + b * w[i] + c * nrm[i]);
    } while (v.every((t) => !t) || Math.max(...x.map(Math.abs)) > 9);
    const U = ps(u, u), W = ps(w, w), bad = juste === true ? pick([1, 3]) : rnd(1, 3), y = u.map((t, i) => a * t + b * w[i] + 0), kb = bad === 1 ? k * U : k, wb = v.map((t, i) => t - kb * u[i] + 0), V = ps(v, v);
    if (bad === 1 && U === 1 || wb.every((t) => !t) || (bad === 3 && (b * W + a * k * U) * W === b * W * V)) return eucCritique(juste);
    return critique({
      titre: 'projection orthogonale', enonce: r`Dans $\mathbb{R}^3$ usuel, on donne $u = ${cpl(u)}$ et $v = ${cpl(v)}$. Calculer le projeté orthogonal de $x = ${cpl(x)}$ sur $F = \mathrm{Vect}(u, v)$.`,
      etapes: [bad === 1 ? r`On orthogonalise. Avec $\langle u, v \rangle = ${k * U}$, on pose $w = v ${lin([[1, 'x'], [-k * U, 'u']]).slice(1)}$ : ce vecteur est orthogonal à $u$.` : r`On orthogonalise. Avec $\langle u, v \rangle = ${k * U}$ et $\|u\|^2 = ${U}$, on pose $w = v ${lin([[1, 'x'], [-k, 'u']]).slice(1)}$ : ce vecteur est orthogonal à $u$.`,
        bad === 2 ? r`On trouve $w = ${cpl(wb)}$. La famille $(u, w)$ est donc une base **orthonormée** de $F$.` : r`On trouve $w = ${cpl(wb)}$. La famille $(u, w)$ est une base de $F$.`,
        bad === 2 ? r`Donc $p(x) = \langle x, u \rangle u + \langle x, w \rangle w$, avec $\langle x, u \rangle = ${a * U}$ et $\langle x, w \rangle = ${b * W}$.` : bad === 3 ? r`Donc $p(x) = \frac{\langle x, u \rangle}{\|u\|^2}u + \frac{\langle x, v \rangle}{\|v\|^2}v$, avec $\langle x, u \rangle = ${a * U}$ et $\langle x, v \rangle = ${b * W + a * k * U}$.` : r`Donc $p(x) = \frac{\langle x, u \rangle}{\|u\|^2}u + \frac{\langle x, w \rangle}{\|w\|^2}w$.`,
        'Il reste à remplacer les vecteurs par leurs coordonnées pour obtenir $p(x)$.'],
      fausse: bad,
      pourquoi: [r`Le coefficient est $\frac{\langle u, v \rangle}{\|u\|^2} = \frac{${k * U}}{${U}} = ${k}$. Avec $w = ${cpl(wb)}$, on aurait $\langle u, w \rangle = ${ps(u, wb)} \neq 0$.`,
        r`La famille est orthogonale, mais pas orthonormée : $\|u\|^2 = ${U}$ et $\|w\|^2 = ${W}$. Il faut diviser par ces deux nombres dans la formule du projeté.`,
        r`Cette formule demande une base **orthogonale** de $F$. Or $\langle u, v \rangle = ${k * U} \neq 0$ : il fallait utiliser $w$, qui venait d'être calculé.`][bad - 1],
      correction: r`$w = v ${lin([[1, 'x'], [-k, 'u']]).slice(1)} = ${cpl(w)}$. Alors $p(x) = \frac{${a * U}}{${U}}u + \frac{${b * W}}{${W}}w = ${lin([[a, 'u'], [b, 'w']])} = ${cpl(y)}$. Contrôle : $x - p(x) = ${cpl(x.map((t, i) => t - y[i] + 0))}$ est orthogonal à $u$ et à $v$.`,
      indice: 'Vérifier chaque orthogonalité annoncée par un produit scalaire.', indice2: r`Dans une base orthogonale $(u, w)$ de $F$ : $p(x) = \frac{\langle x, u \rangle}{\|u\|^2}u + \frac{\langle x, w \rangle}{\|w\|^2}w$.`,
      juste: juste === true ? { demande: r`**Donner les coordonnées exactes de $p(x)$.**`, answer: rep(y), placeholder: '(… ; … ; …)' } : null
    });
  };
const eucRectifier = () => eucCritique(true);
const eucManque = () => manque([
    { s: r`$(u_1, \ldots, u_p)$ est une famille orthogonale d'un espace préhilbertien.`, c: 'Cette famille est libre.', h: [r`Aucun des vecteurs $u_i$ n'est nul.`, r`Les vecteurs $u_i$ sont deux à deux distincts.`, r`$p$ est inférieur à la dimension de l'espace.`, r`La somme des $u_i$ n'est pas nulle.`],
      p: r`La famille $(0, u)$ avec $u \neq 0$ est orthogonale, formée de vecteurs distincts, de somme non nulle, et elle est liée.` },
    { s: r`$F$ est un sous-espace vectoriel d'un espace préhilbertien $E$, de dimension quelconque.`, c: r`$E = F \oplus F^\perp$.`, h: [r`$F$ est de dimension finie.`, r`$F$ est différent de $\{0\}$ et de $E$.`, r`$E$ n'est pas de dimension finie.`, r`$F^\perp$ est différent de $\{0\}$.`],
      p: r`Avec une base orthonormée finie de $F$, on construit le projeté orthogonal, donc la décomposition. En dimension infinie, $F$ et $F^\perp$ sont toujours en somme directe, mais leur somme peut être différente de $E$.` },
    { s: r`$A \in \mathcal{M}_2(\mathbb{R})$ vérifie $A^{\top}A = I$.`, c: r`$A$ est la matrice d'une rotation dans toute base orthonormée directe.`, h: [r`$\det A = 1$.`, r`$\det A \neq 0$.`, r`$A$ est inversible et $A^{-1} = A^{\top}$.`, r`$A$ est symétrique.`],
      p: r`$A^{\top}A = I$ donne déjà $\det A = \pm 1$ et $A^{-1} = A^{\top}$ : ces conditions n'apportent rien. Une réflexion les vérifie, avec $\det A = -1$.` },
    { s: r`$\varphi$ est une forme bilinéaire symétrique sur $E$, avec $\varphi(x, x) \ge 0$ pour tout $x$.`, c: r`$\varphi$ est un produit scalaire.`, h: [r`$\varphi(x, x) = 0$ seulement si $x = 0$.`, r`$\varphi(0, 0) = 0$.`, r`$\varphi(x, y) = \varphi(y, x)$ pour tous $x$ et $y$.`, r`$\varphi$ n'est pas la forme nulle.`],
      p: r`Sur $\mathbb{R}^2$, $\varphi(x, y) = x_1y_1$ est bilinéaire, symétrique, positive et non nulle, mais $\varphi(e_2, e_2) = 0$ avec $e_2 = (0 ; 1)$.` }
  ], 'Certaines propositions se déduisent déjà de ce qu\'on sait : elles n\'apportent rien.', 'Pour les autres, chercher un cas où le vecteur nul ou une réflexion fait échouer la conclusion.');
const eucJuger = (n) => juger({
    titre: 'Espaces euclidiens : juger des affirmations', sujet: r`$E$ est un espace euclidien de dimension $n \ge 2$, $x$ et $y$ sont des vecteurs de $E$, $F$ est un sous-espace vectoriel de $E$.`,
    indice: r`Faire une figure dans le plan, ou développer un carré de norme.`, indice2: r`Attention aux sens des implications, et au vecteur nul.`
  }, [
    [r`Si $\|x + y\|^2 = \|x\|^2 + \|y\|^2$, alors $x$ et $y$ sont orthogonaux.`, r`En développant, il reste $2\langle x, y \rangle = 0$ : dans un espace réel, le théorème de Pythagore est une équivalence.`],
    [r`$|\langle x, y \rangle| = \|x\|\,\|y\|$ si et seulement si $x$ et $y$ sont colinéaires.`, r`C'est le cas d'égalité de Cauchy-Schwarz.`],
    [r`$\dim F + \dim F^\perp = n$.`, r`En dimension finie, $E = F \oplus F^\perp$.`],
    [r`Si $\|x\| = \|y\|$, alors $x + y$ et $x - y$ sont orthogonaux.`, r`$\langle x + y, x - y \rangle = \|x\|^2 - \|y\|^2 = 0$ : ce sont les diagonales d'un losange.`],
    [r`Si $\langle x, z \rangle = \langle y, z \rangle$ pour **tout** $z \in E$, alors $x = y$.`, r`On choisit $z = x - y$ : $\|x - y\|^2 = 0$.`],
    [r`Une application linéaire qui conserve les normes conserve aussi le produit scalaire.`, r`Le produit scalaire s'exprime avec des normes : $4\langle x, y \rangle = \|x + y\|^2 - \|x - y\|^2$.`]
  ], [
    [r`$|\langle x, y \rangle| = \|x\|\,\|y\|$ pour tous vecteurs $x$ et $y$.`, r`C'est une inégalité en général : pour deux vecteurs orthogonaux non nuls, le premier membre est nul.`],
    [r`$\|x + y\| = \|x\| + \|y\|$ pour tous vecteurs $x$ et $y$.`, r`C'est l'inégalité triangulaire, stricte en général : avec $y = -x \neq 0$, le premier membre est nul.`],
    [r`Si $\langle x, z \rangle = \langle y, z \rangle$ pour **un** vecteur $z$ non nul, alors $x = y$.`, r`Cela dit seulement que $x - y$ est orthogonal à $z$.`],
    [r`Toute matrice de déterminant $1$ est orthogonale.`, r`Faux pour $\begin{pmatrix} 2 & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$ : elle ne conserve pas les normes.`],
    [r`Une projection orthogonale est une isométrie.`, r`Elle diminue les normes : $\|p(x)\| \le \|x\|$, et son noyau n'est pas réduit à $\{0\}$ en général.`],
    [r`Toute famille orthogonale est libre.`, r`Il faut préciser que ses vecteurs ne sont pas nuls.`]
  ], n);
const eucOrdre = () => pick([
    () => preuve('inégalité de Cauchy-Schwarz', r`Soit $x$ et $y$ deux vecteurs d'un espace préhilbertien réel, avec $y \neq 0$. On veut démontrer que $\langle x, y \rangle^2 \le \|x\|^2\|y\|^2$.`, [
      r`Pour tout réel $t$, on pose $P(t) = \|x + ty\|^2$. C'est un nombre positif.`, r`On développe : $P(t) = \|y\|^2t^2 + 2t\langle x, y \rangle + \|x\|^2$.`, r`Comme $y \neq 0$, cette expression est un polynôme du second degré en $t$, et il ne change pas de signe.`, r`Son discriminant est donc négatif ou nul : $4\langle x, y \rangle^2 - 4\|x\|^2\|y\|^2 \le 0$.`, r`On divise cette inégalité par $4$ et on obtient le résultat.`
    ], r`L'hypothèse $y \neq 0$ sert à parler d'un polynôme du second degré. Le cas $y = 0$ se traite à part : les deux membres sont nuls.`),
    () => preuve('une famille orthogonale est libre', r`Soit $(u_1, \ldots, u_p)$ une famille orthogonale de vecteurs **non nuls**. On veut démontrer qu'elle est libre.`, [
      r`Soit $\lambda_1, \ldots, \lambda_p$ des réels tels que $\lambda_1u_1 + \ldots + \lambda_pu_p = 0$.`, r`On fixe un indice $j$ et on prend le produit scalaire de cette égalité avec $u_j$ : $\sum_i \lambda_i\langle u_i, u_j \rangle = 0$.`, r`La famille est orthogonale, donc dans cette somme il ne reste que le terme $i = j$ : $\lambda_j\|u_j\|^2 = 0$.`, r`Comme $u_j \neq 0$, on a $\|u_j\|^2 \neq 0$, et donc $\lambda_j = 0$.`, r`L'indice $j$ était quelconque : tous les coefficients sont nuls et la famille est libre.`
    ], 'Le produit scalaire avec un vecteur de la famille isole un seul coefficient. C\'est aussi ce qui donne les coordonnées dans une base orthonormée.'),
    () => preuve('le projeté orthogonal est le point le plus proche', r`Soit $F$ un sous-espace de dimension finie, $x \in E$ et $p$ le projeté orthogonal de $x$ sur $F$. On veut démontrer que $\|x - p\| \le \|x - y\|$ pour tout $y \in F$.`, [
      r`Soit $y \in F$. On décompose : $x - y = (x - p) + (p - y)$.`, r`Dans cette somme, $x - p$ est dans $F^\perp$ par définition de $p$, et $p - y$ est dans $F$.`, r`Ces deux vecteurs sont donc orthogonaux, et le théorème de Pythagore donne $\|x - y\|^2 = \|x - p\|^2 + \|p - y\|^2$.`, r`Le dernier carré est positif, donc $\|x - y\|^2 \ge \|x - p\|^2$.`, r`On passe aux racines carrées, car les normes sont positives : $\|x - p\| \le \|x - y\|$.`
    ], r`L'égalité a lieu seulement si $\|p - y\| = 0$ : le projeté est le **seul** point de $F$ le plus proche de $x$.`)
  ])();
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_capes-05'(tier) {
      return tire(tier, {
        1: [eucPolar, eucCoord, eucAutre],
        2: [eucReflexion, eucColonne, eucCentre, eucCritique],
        3: [eucAngle, eucCritique, eucManque, () => eucJuger(4), eucOrdre],
        4: [eucPositif, eucComposee, eucRectifier, () => eucJuger(5), eucOrdre]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["capes-05"] = "6d206a";
