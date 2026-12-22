// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
buildSvgPill(x, y, text, isUnknown = false) {
    if (text === null || text === undefined || text === '') return '';
    const str = String(text);
    const charWidth = 7.5;
    const width = Math.max(30, str.length * charWidth + 14);
    const height = 22;
    const rx = Math.round(x - width / 2);
    const ry = Math.round(y - height / 2);
    const bg = isUnknown ? '#fee2e2' : 'var(--bg-surface, #ffffff)';
    const border = isUnknown ? '#ef4444' : 'var(--border-color, #94a3b8)';
    const textColor = isUnknown ? '#dc2626' : 'var(--text-main, #0f172a)';
    const fontWeight = isUnknown ? '700' : '600';
    const strokeW = isUnknown ? '1.8' : '1';
    return `<g class="geo-pill">
      <rect x="${rx}" y="${ry}" width="${width}" height="${height}" rx="5" fill="${bg}" stroke="${border}" stroke-width="${strokeW}" />
      <text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="${fontWeight}" fill="${textColor}">${str}</text>
    </g>`;
  },
_h3b_mk(o) {
    const q = Object.assign({ type: 'exact' }, o);
    if (q.type === 'mcq') {
      const good = q.options[0];
      q.options = this.shuffle(q.options);
      q.correctIndex = q.options.indexOf(good);
      q.answer = good;
    } else {
      q.answer = String(q.answer);
    }
    return q;
  },
_h3b_pick(fams) {
    const list = fams.map(f => (Array.isArray(f) ? f : [f, 1]));
    const tot = list.reduce((s, f) => s + f[1], 0);
    let r = Math.random() * tot;
    for (const [fn, wt] of list) { r -= wt; if (r < 0) return fn(); }
    return list[list.length - 1][0]();
  },
_h3b_num(x, d = 2) {
    return String(+(+x).toFixed(d));
  },
_h3b_edge(x, d) {
    const y = Math.abs(x) * Math.pow(10, d); return Math.abs(y - Math.floor(y) - 0.5) < 0.03;
  },
_h3b_f(x, d = 2) {
    return this.formatDecimal(+(+x).toFixed(d));
  },
_h3b_ft(x, d = 2) {
    return this.formatDecimal(+(+x).toFixed(d), { text: true });
  },
_h3b_fixLegacy(q, hint2, h1map) {
    if (!q) return q;
    if (h1map) { for (const [re, h] of h1map) if (re.test(q.title || '')) { q.hint1 = h; break; } }
    if (!q.hint2 || !String(q.hint2).trim() || q.hint2 === q.hint1) q.hint2 = hint2;
    if (typeof q.title === 'string') q.title = q.title.replace(/^Défi Seconde\s*:\s*/, 'Défi : ');
    return q;
  },
_h3b_svg(w, h, inner, maxw) {
    return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
      `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:${maxw || w}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
      `${inner}\n</svg>\n</div>\n\n`;
  },
_h3b_ln(a, b, o = {}) {
    const r = v => Math.round(v * 10) / 10;
    return `<line x1="${r(a.x)}" y1="${r(a.y)}" x2="${r(b.x)}" y2="${r(b.y)}" stroke="${o.c || 'var(--text-main, #334155)'}" stroke-width="${o.w || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linecap="round" />`;
  },
_h3b_tx(x, y, s, o = {}) {
    const r = v => Math.round(v * 10) / 10;
    return `<text x="${r(x)}" y="${r(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.fs || 14}" font-weight="${o.fw || 700}" fill="${o.c || 'var(--text-main, #0f172a)'}"${o.it ? ' font-style="italic"' : ''}>${s}</text>`;
  },
_h3b_dot(p, o = {}) {
    const r = v => Math.round(v * 10) / 10;
    return `<circle cx="${r(p.x)}" cy="${r(p.y)}" r="${o.r || 3}" fill="${o.c || 'var(--primary, #2563eb)'}" />`;
  },
_h3b_pg(pts, o = {}) {
    const r = v => Math.round(v * 10) / 10;
    return `<polygon points="${pts.map(p => `${r(p.x)},${r(p.y)}`).join(' ')}" fill="${o.fill || 'rgba(59, 130, 246, 0.06)'}" stroke="${o.c || 'var(--text-main, #334155)'}" stroke-width="${o.w || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linejoin="round" />`;
  },
_h3b_lbl(p, from, s, o = {}) {
    let dx = p.x - from.x, dy = p.y - from.y; const n = Math.hypot(dx, dy) || 1;
    const d = o.d || 13; dx /= n; dy /= n;
    return this._h3b_tx(p.x + d * dx, p.y + d * dy + 5, s, o);
  },
_h3b_arc(V, A, B, o = {}) {
    const a1 = Math.atan2(A.y - V.y, A.x - V.x); const a2 = Math.atan2(B.y - V.y, B.x - V.x);
    let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    const r0 = o.r || 16; const n = o.n || 1; const c = o.c || '#e11d48'; const rd = v => Math.round(v * 10) / 10;
    let s = '';
    for (let i = 0; i < n; i++) {
      const r = r0 + 4 * i;
      const p1 = { x: V.x + r * Math.cos(a1), y: V.y + r * Math.sin(a1) };
      const p2 = { x: V.x + r * Math.cos(a1 + d), y: V.y + r * Math.sin(a1 + d) };
      s += `<path d="M ${rd(p1.x)} ${rd(p1.y)} A ${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${rd(p2.x)} ${rd(p2.y)}" fill="none" stroke="${c}" stroke-width="1.8" />`;
    }
    if (o.label) {
      const m = a1 + d / 2; const rr = r0 + 4 * n + 12;
      s += this._h3b_tx(V.x + rr * Math.cos(m), V.y + rr * Math.sin(m) + 4, o.label, { fs: 11, c });
    }
    return s;
  },
_h3b_ra(V, A, B, s = 11) {
    const u = (P) => { const dx = P.x - V.x, dy = P.y - V.y, n = Math.hypot(dx, dy) || 1; return { x: dx / n, y: dy / n }; };
    const ua = u(A), ub = u(B); const rd = v => Math.round(v * 10) / 10;
    const p1 = { x: V.x + s * ua.x, y: V.y + s * ua.y }, p3 = { x: V.x + s * ub.x, y: V.y + s * ub.y };
    const p2 = { x: p1.x + s * ub.x, y: p1.y + s * ub.y };
    return `<path d="M ${rd(p1.x)} ${rd(p1.y)} L ${rd(p2.x)} ${rd(p2.y)} L ${rd(p3.x)} ${rd(p3.y)}" fill="rgba(37, 99, 235, 0.15)" stroke="var(--primary, #2563eb)" stroke-width="1.6" />`;
  },
_h3b_side(P, Q, G, text, unk) {
    const m = { x: (P.x + Q.x) / 2, y: (P.y + Q.y) / 2 };
    let dx = m.x - G.x, dy = m.y - G.y; const n = Math.hypot(dx, dy) || 1;
    return this.buildSvgPill(Math.round(m.x + 15 * dx / n), Math.round(m.y + 13 * dy / n), text, !!unk);
  },
_h3b_triFig(P, labels, o = {}) {
    const G = { x: (P[0].x + P[1].x + P[2].x) / 3, y: (P[0].y + P[1].y + P[2].y) / 3 };
    let s = this._h3b_pg(P, { fill: o.fill });
    if (o.right !== undefined) { const i = o.right; s += this._h3b_ra(P[i], P[(i + 1) % 3], P[(i + 2) % 3]); }
    for (const a of (o.arcs || [])) s += this._h3b_arc(P[a.i], P[(a.i + 1) % 3], P[(a.i + 2) % 3], a);
    for (let i = 0; i < 3; i++) s += this._h3b_lbl(P[i], G, labels[i], { d: 12 });
    for (const k of Object.keys(o.sides || {})) {
      const i = +k[0], j = +k[1];
      s += this._h3b_side(P[i], P[j], G, o.sides[k], o.unk === k);
    }
    return s;
  },
_h3b_fit(pts, w, h, pad = 30) {
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const sc = Math.min((w - 2 * pad) / ((x1 - x0) || 1), (h - 2 * pad) / ((y1 - y0) || 1));
    const ox = (w - sc * (x1 - x0)) / 2, oy = (h - sc * (y1 - y0)) / 2;
    return (x, y) => ({ x: ox + sc * (x - x0), y: h - (oy + sc * (y - y0)) });
  },
_h3b_names3() {
    const groups = ['ABC', 'DEF', 'EFG', 'IJK', 'KLM', 'MNP', 'RST', 'UVW', 'PQR', 'HIJ'];
    return this.shuffle(this.randChoice(groups).split(''));
  },
_h3a_run(chap, tier, mastery, table) {
    const t = this.resolveTier(tier);
    const list = table[t] || table[1];
    let total = 0;
    for (const f of list) total += Array.isArray(f) ? f[0] : 1;
    let r = Math.random() * total;
    let name = Array.isArray(list[0]) ? list[0][1] : list[0];
    for (const f of list) {
      const w = Array.isArray(f) ? f[0] : 1;
      if (r < w) { name = Array.isArray(f) ? f[1] : f; break; }
      r -= w;
    }
    const q = name === 'L' ? this._h3a_legacy(chap, t, mastery) : this['_h3a_' + chap + '_' + name](t);
    q.chapterId = chap;
    q.tier = t;
    if (!q.type) q.type = 'exact';
    return q;
  },
_h3a_legacy(chap, t, mastery) {
    const q = this['_h3a_orig' + chap](t, mastery);
    if (chap === 'N2bis' && q.type === 'mcq' && Array.isArray(q.options) && q.correctIndex !== undefined) {
      q.type = 'exact';
      q.answer = String(q.options[q.correctIndex]).replace(/\$|\s+/g, '');
      q.answerType = 'factorisation';
      delete q.options; delete q.choices; delete q.correctIndex; delete q.explanations;
    }
    if (q.type === 'mcq' && t >= 3 && Array.isArray(q.options) && q.correctIndex !== undefined) {
      const num = this._h3a_numFromTex(q.options[q.correctIndex]);
      if (num !== null) {
        q.type = 'exact';
        q.answer = num;
        delete q.options; delete q.choices; delete q.correctIndex; delete q.explanations;
        q.placeholder = /\//.test(num) ? 'Ex : 7/6' : 'Ex : 12';
      }
    }
    q.hint2 = q.h2 || this._h3a_course(chap, `${q.title || ''} ${q.statement || ''}`);
    delete q.h2;
    return this._h3a_legacyFix(chap, t, q);
  },
_h3a_numFromTex(s) {
    const t = String(s).replace(/\$/g, '').replace(/\\[dt]?frac/g, '\\frac').replace(/\s+/g, '').replace(/\{,\}/g, '.');
    let m = /^(-?)\\frac\{(\d+)\}\{(\d+)\}$/.exec(t);
    if (m) return `${m[1]}${m[2]}/${m[3]}`;
    m = /^-?\d+(\.\d+)?$/.exec(t);
    if (m) return t;
    return null;
  },
_h3a_course(chap, txt) {
    const R = {
      N1: [
        [/divis|inverse|÷|\\div/i, "Rappel : diviser par une fraction non nulle, c'est multiplier par son inverse : $\\dfrac{a}{b} \\div \\dfrac{c}{d} = \\dfrac{a}{b} \\times \\dfrac{d}{c}$."],
        [/étages/i, "Rappel : une fraction « à étages » se calcule en simplifiant séparément le numérateur et le dénominateur, puis en multipliant le numérateur par l'inverse du dénominateur."],
        [/priorit|parenth/i, "Rappel des priorités : d'abord les calculs entre parenthèses, puis les multiplications et divisions, enfin les additions et soustractions (de gauche à droite)."],
        [/Multiplication|Produit|×|\\times/i, "Rappel : $\\dfrac{a}{b} \\times \\dfrac{c}{d} = \\dfrac{a \\times c}{b \\times d}$ ; simplifie avant de multiplier quand c'est possible."],
        [/./, "Rappel : pour additionner ou soustraire deux fractions, on les écrit avec le même dénominateur, puis on additionne (ou soustrait) les numérateurs : $\\dfrac{a}{d} + \\dfrac{b}{d} = \\dfrac{a + b}{d}$."]
      ],
      N2: [
        [/(Défi|carrés).*\^2|Différence de deux carrés/i, "Rappel : un carré s'écrit comme un produit, $(a + b)^2 = (a + b)(a + b)$, que l'on développe par double distributivité. Un signe « $-$ » devant une parenthèse change tous les signes à l'intérieur."],
        [/somme par une différence/i, "Rappel : $(a - b)(a + b) = a^2 - b^2$, car les deux termes croisés s'annulent."],
        [/carré/i, "Rappel : un carré s'écrit comme un produit, $(a + b)^2 = (a + b)(a + b)$, que l'on développe par double distributivité."],
        [/identit/i, "Rappel : $(a - b)(a + b) = a^2 - b^2$ ; un carré s'écrit comme un produit, $(a + b)^2 = (a + b)(a + b)$, que l'on développe par double distributivité."],
        [/Double/i, "Rappel (double distributivité) : $(a + b)(c + d) = ac + ad + bc + bd$."],
        [/valeur/i, "Rappel : pour calculer une expression pour une valeur de $x$, on remplace chaque $x$ par cette valeur (entre parenthèses si elle est négative) et on respecte les priorités."],
        [/./, "Rappel : $k(a + b) = ka + kb$ ; un signe « $-$ » devant une parenthèse change le signe de chaque terme quand on la supprime."]
      ],
      N2bis: [
        [/commun issu|commun parenth/i, "Rappel : $k \\times a + k \\times b = k(a + b)$, même quand le facteur commun $k$ est une parenthèse, et $k^2 = k \\times k$. Écris le facteur commun une fois, puis ce qui reste de chaque terme entre crochets."],
        [/carr/i, "Rappel : $a^2 - b^2 = (a - b)(a + b)$. Repère ce qui est élevé au carré : $a$ et $b$ peuvent être des nombres, des monômes ou des parenthèses."],
        [/./, "Rappel : factoriser, c'est transformer une somme en produit : $ka + kb = k(a + b)$. Le facteur commun peut être un nombre, une lettre ou les deux."]
      ],
      N3: [
        [/scientifique|Brevet/i, "Rappel : la notation scientifique d'un nombre positif est $a \\times 10^n$ avec $1 \\leq a < 10$ et $n$ entier relatif."],
        [/préfixe/i, "Rappel des préfixes : giga $= 10^9$, méga $= 10^6$, kilo $= 10^3$, milli $= 10^{-3}$, micro $= 10^{-6}$, nano $= 10^{-9}$."],
        [/./, "Rappel : $a^n$ est le produit de $n$ facteurs égaux à $a$, et $a^{-n} = \\dfrac{1}{a^n}$ (pour $a \\neq 0$). Écris les facteurs et compte-les : un produit les met bout à bout, un quotient en simplifie."]
      ],
      N4: [
        [/produit nul|factoris/i, "Rappel : un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul : $A \\times B = 0 \\iff A = 0$ ou $B = 0$."],
        [/x\^2|carré/i, "Rappel : si $a > 0$, l'équation $x^2 = a$ a deux solutions $\\sqrt{a}$ et $-\\sqrt{a}$ ; si $a = 0$, une seule solution $0$ ; si $a < 0$, aucune solution."],
        [/./, "Rappel : on ne change pas les solutions d'une équation en ajoutant (ou soustrayant) un même nombre aux deux membres, ni en les multipliant (ou divisant) par un même nombre non nul."]
      ],
      N5: [
        [/premier|composé/i, "Rappel : un nombre premier est un entier qui a exactement deux diviseurs : 1 et lui-même (1 n'est donc pas premier)."],
        [/divisible|critère/i, "Rappel des critères : divisible par 2 si le chiffre des unités est pair ; par 5 s'il finit par 0 ou 5 ; par 3 (ou 9) si la somme des chiffres est divisible par 3 (ou 9)."],
        [/décomposition|irréductible/i, "Rappel : tout entier supérieur ou égal à 2 se décompose de façon unique en produit de facteurs premiers ; pour rendre une fraction irréductible, on supprime les facteurs premiers communs."],
        [/./, "Rappel : pour répartir sans reste deux quantités en groupes identiques, le nombre de groupes doit être un diviseur commun des deux quantités ; le plus grand possible est leur plus grand diviseur commun."]
      ],
      Org1: [
        [/antécédent/i, "Rappel : un antécédent de $b$ par $f$ est un nombre $x$ tel que $f(x) = b$. Graphiquement, on part de $b$ sur l'axe des ordonnées."],
        [/intersection/i, "Rappel : les abscisses des points d'intersection des courbes de $f$ et $g$ sont les solutions de l'équation $f(x) = g(x)$."],
        [/nombre manquant/i, "Rappel : dire que $f(x_0) = y_0$, c'est dire qu'en remplaçant $x$ par $x_0$ dans la formule, on obtient $y_0$."],
        [/./, "Rappel : l'image de $x$ par $f$ est le nombre $f(x)$ ; on l'obtient en remplaçant $x$ par sa valeur dans la formule (ou en lisant l'ordonnée du point d'abscisse $x$)."]
      ],
      Org2: [
        [/médiane/i, "Rappel : la médiane partage la série ordonnée en deux groupes de même effectif. Effectif $N$ impair : valeur de rang $\\dfrac{N + 1}{2}$ ; $N$ pair : moyenne des valeurs de rangs $\\dfrac{N}{2}$ et $\\dfrac{N}{2} + 1$."],
        [/étendue/i, "Rappel : étendue = plus grande valeur $-$ plus petite valeur."],
        [/./, "Rappel : moyenne pondérée $= \\dfrac{\\text{somme des produits valeur} \\times \\text{coefficient}}{\\text{somme des coefficients}}$."]
      ],
      Org3: [
        [/coefficient|variation/i, "Rappel : pour $f(x) = ax + b$, le coefficient directeur est $a = \\dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$ ; si $a > 0$ la droite « monte », si $a < 0$ elle « descend »."],
        [/ordonnée/i, "Rappel : l'ordonnée à l'origine $b$ est l'ordonnée du point d'intersection de la droite avec l'axe des ordonnées : $b = f(0)$."],
        [/./, "Rappel : une fonction linéaire s'écrit $f(x) = ax$ (situation de proportionnalité) ; une fonction affine s'écrit $f(x) = ax + b$."]
      ],
      Org4: [
        [/remise/i, "Rappel : on range les issues dans un tableau à double entrée (diagonale barrée si le tirage est sans remise) ; les cases étant équiprobables, $P = \\dfrac{\\text{nombre de cases favorables}}{\\text{nombre total de cases}}$."],
        [/contraire/i, "Rappel : $P(\\overline{A}) = 1 - P(A)$."],
        [/./, "Rappel : dans une situation d'équiprobabilité, $P(A) = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre total d'issues}}$."]
      ],
      Algo: [
        [/tant que|while/i, "Rappel : une boucle « tant que » répète son bloc tant que la condition est vraie ; la condition est testée avant chaque passage."],
        [/si |condition/i, "Rappel : dans « si … alors … sinon … », on teste la condition avec la valeur actuelle de la variable, puis on n'exécute qu'une seule des deux branches."],
        [/inverse|départ/i, "Rappel : pour remonter un programme de calcul, on part du résultat et on applique les opérations inverses dans l'ordre inverse (ou on résout une équation)."],
        [/./, "Rappel : une variable ne contient qu'une valeur à la fois ; chaque instruction « mettre » remplace l'ancienne valeur. Exécute le script ligne par ligne en notant les valeurs dans un tableau."]
      ]
    };
    const list = R[chap] || [[/./, '']];
    for (const [re, txt2] of list) if (re.test(txt)) return txt2;
    return list[list.length - 1][1];
  },
_h3a_mcq(q, correct, wrongs, max = 4) {
    const seen = new Set([String(correct).replace(/\s+/g, '')]);
    const opts = [correct];
    for (const w of wrongs) {
      const k = String(w).replace(/\s+/g, '');
      if (!seen.has(k) && opts.length < max) { seen.add(k); opts.push(w); }
    }
    const sh = this.shuffle(opts);
    q.type = 'mcq';
    q.options = sh;
    q.correctIndex = sh.indexOf(correct);
    q.answer = correct;
    return q;
  },
_h3a_p(n) {
    const s = this.formatDecimal(n);
    return n < 0 ? `(${s})` : s;
  },
_h3a_fr(n, d) {
    const [a, b] = this.simplifyFraction(n, d);
    if (b === 1) return `${a}`;
    return `${a < 0 ? '-' : ''}\\dfrac{${Math.abs(a)}}{${b}}`;
  },
_h3a_svgWrap(W, H, inner, maxW = 340) {
    return `\n<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">` +
      `<svg class="geo-svg-figure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="max-width:${Math.min(W, maxW)}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">` +
      inner + `</svg></div>\n\n`;
  },
_h3a_factors(n) {
    const f = [];
    let m = Math.abs(n);
    for (let p = 2; p * p <= m; p++) while (m % p === 0) { f.push(p); m /= p; }
    if (m > 1) f.push(m);
    return f;
  },
_h3a_legacyFix(chap, t, q) {
    const title = q.title || '';
    if (chap === 'N3' && /Préfixes/.test(title)) {
      q.hint1 = "Demande-toi d'abord si ce préfixe désigne un multiple (plus grand que l'unité) ou une fraction de l'unité : l'exposant sera positif ou négatif.";
      q.hint2 = "Rappel : les préfixes usuels vont de trois en trois puissances de 10 : kilo = mille, méga = million, giga = milliard ; milli = millième, micro = millionième, nano = milliardième.";
    }
    if (chap === 'N3' && /combinés|Puissance de puissance et quotient|Puissances imbriquées/.test(title)) {
      q.hint1 = /imbriquées|Puissance de puissance/.test(title)
        ? "Procède par étapes : d'abord la puissance de puissance, ensuite le produit éventuel au numérateur, enfin le quotient. Attention aux exposants négatifs."
        : "Compte les facteurs $10$ : un exposant négatif place les facteurs de l'autre côté de la fraction ($10^{-3} = \\dfrac{1}{10^{3}}$). Simplifie ensuite les facteurs communs au numérateur et au dénominateur.";
    }
    if (chap === 'N4') {
      const H = [
        [/\$x \+ a = b\$/, "Pour isoler $x$, soustrais aux deux membres le nombre qui est ajouté à $x$."],
        [/\$x - a = b\$/, "Pour isoler $x$, ajoute aux deux membres le nombre qui est soustrait à $x$."],
        [/\$a - x = b\$/, "Soustrais d'abord aux deux membres le nombre écrit devant $-x$ pour isoler $-x$, puis passe à l'opposé."],
        [/\$ax \+ c = b\$/, "Isole d'abord le terme en $x$ en soustrayant le terme constant aux deux membres, puis divise par le coefficient de $x$."],
        [/\$ax - c = b\$/, "Isole d'abord le terme en $x$ en ajoutant aux deux membres le nombre soustrait, puis divise par le coefficient de $x$."],
        [/\$c - ax = b\$/, "Soustrais d'abord aux deux membres le nombre seul du membre de gauche, puis divise par le coefficient de $x$ (attention : il est négatif)."],
        [/quotient/, "Isole d'abord le quotient en soustrayant le terme constant aux deux membres, puis multiplie les deux membres par le dénominateur."],
        [/\(ax - b\)\(x \+ c\)/, "Écris les deux équations du premier degré obtenues en annulant chaque facteur, puis résous chacune d'elles."],
        [/terme en \$x\$ négatif/, "Regroupe les termes en $x$ dans un membre et les nombres dans l'autre, en ajoutant ou soustrayant le même terme aux deux membres."]
      ];
      for (const [re, h] of H) if (re.test(title)) { q.hint1 = h; break; }
    }
    if (chap === 'Org2') {
      if (/Rétro-calcul/.test(title)) q.hint1 = "Calcule le total des coefficients (examen final compris), puis le total de points nécessaire pour atteindre la moyenne visée ; la note de l'examen doit combler la différence avec les points déjà obtenus.";
      else if (/médiane \(effectif pair\)/.test(title)) q.hint1 = "L'effectif est pair : repère les deux valeurs situées au milieu de la série rangée, puis calcule leur moyenne.";
      else if (/médiane \(effectif impair\)/.test(title)) q.hint1 = "L'effectif est impair : repère la valeur située exactement au milieu de la série rangée (autant de valeurs avant qu'après).";
    }
    if (chap === 'Org4') {
      const H = [
        [/SANS remise \(Même couleur\)/, "Imagine le tableau à double entrée des boules numérotées (1er tirage en ligne, 2e tirage en colonne) : une boule ne sort pas deux fois, donc la diagonale est barrée. Compte les cases « deux rouges » et les cases « deux vertes », puis divise par le nombre de cases non barrées."],
        [/SANS remise \(Couleurs différentes\)/, "Imagine le tableau à double entrée des boules numérotées, diagonale barrée (une boule ne sort pas deux fois). Compte les cases « rouge puis verte » et les cases « verte puis rouge », puis divise par le nombre de cases non barrées."],
        [/SANS remise/, "Imagine le tableau à double entrée des boules numérotées, diagonale barrée (une boule ne sort pas deux fois). Compte les cases « deux rouges », puis divise par le nombre de cases non barrées."],
        [/deux couleurs différentes/, "Avec remise, toutes les cases du tableau à double entrée des billes numérotées sont possibles. Compte les cases « rouge puis verte » et les cases « verte puis rouge », puis divise par le nombre total de cases."],
        [/avec remise/, "Avec remise, toutes les cases du tableau à double entrée des billes numérotées (une ligne et une colonne par bille) sont possibles. Compte les cases qui conviennent, puis divise par le nombre total de cases."],
        [/contraire/, "Calcule d'abord la probabilité de l'événement « tirer une boule gagnante », puis déduis celle de son contraire."],
        [/tirage dans une urne/, "Compte les boules de la couleur demandée, puis le nombre total de boules : chaque boule a la même chance d'être tirée."],
        [/événement simple/, "Écris la liste des faces du dé qui réalisent l'événement (attention à « inférieur ou égal » / « strictement »), puis compare au nombre total de faces."],
        [/Probabilit/, "Compte les issues favorables à l'événement, puis le nombre total d'issues possibles (toutes équiprobables), et forme le quotient avant de le simplifier."]
      ];
      for (const [re, h] of H) if (re.test(title)) { q.hint1 = h; break; }
    }
    const MAP = {
      N1: [
        [/Addition de fractions \(même/, "Les deux fractions ont déjà le même dénominateur : garde-le et additionne seulement les numérateurs, puis simplifie si possible."],
        [/Soustraction de fractions \(même/, "Les deux fractions ont déjà le même dénominateur : garde-le et soustrais seulement les numérateurs, puis simplifie si possible."],
        [/Soustraction avec dénominateurs multiples/, "L'un des dénominateurs est un multiple de l'autre : transforme la fraction qui a le plus petit dénominateur pour obtenir le même dénominateur que l'autre."],
        [/Addition avec dénominateurs multiples/, "L'un des dénominateurs est un multiple de l'autre : c'est lui le dénominateur commun. Transforme l'autre fraction, puis additionne les numérateurs."],
        [/Division de fractions/, "Remplace la division par une multiplication par l'inverse de la seconde fraction, puis simplifie avant de multiplier."],
        [/parenthèses prioritaires/, "Commence par le calcul entre parenthèses (mise au même dénominateur), puis effectue la multiplication et simplifie."],
        [/Priorité de la multiplication/, "La multiplication est prioritaire : calcule d'abord le produit des deux dernières fractions, puis fais l'addition en mettant au même dénominateur."]
      ],
      Org1: [
        [/Calcul d'image par une fonction affine/, "Remplace $x$ par le nombre donné dans la formule, puis calcule en commençant par la multiplication."],
        [/Image d'un nombre négatif/, "Le nombre de départ est négatif : écris-le entre parenthèses à la place de $x$ et applique la règle des signes pour le produit avant d'ajouter."],
        [/Image par une fonction linéaire/, "Pour une fonction linéaire $g$, définie par $g(x) = ax$, l'image d'un nombre s'obtient en le multipliant par le coefficient $a$."],
        [/nombre manquant/, "Remplace $x$ et $f(x)$ par les valeurs connues : tu obtiens une équation d'inconnue $b$, qu'il reste à résoudre."],
        [/Point d'une représentation/, "L'abscisse du point est connue : remplace $x$ par cette valeur (entre parenthèses si elle est négative) et calcule le carré avant le produit."],
        [/intersection/, "Au point d'intersection, les deux fonctions prennent la même valeur : écris l'équation $f(x) = g(x)$ et résous-la."]
      ],
      Org3: [
        [/Image par une fonction affine/, "Remplace $x$ par le nombre donné (entre parenthèses s'il est négatif) : effectue d'abord la multiplication, puis l'addition."],
        [/Image par une fonction linéaire/, "Remplace $x$ par le nombre donné dans $f(x) = ax$ : il suffit de le multiplier par le coefficient."],
        [/Antécédent par une fonction linéaire/, "Chercher un antécédent, c'est résoudre $f(x) = $ (valeur donnée) : ici, il suffit de diviser par le coefficient."],
        [/Antécédent par une fonction affine/, "Résous l'équation $f(x) = $ (valeur donnée) : soustrais d'abord le terme constant aux deux membres, puis divise par le coefficient de $x$."],
        [/Calcul du coefficient directeur/, "Utilise les coordonnées des deux points : différence des ordonnées divisée par la différence des abscisses, en gardant le même ordre."],
        [/Déterminer l'ordonnée à l'origine/, "Le point donné appartient à la droite : remplace ses coordonnées dans $f(x) = ax + b$ (avec la valeur connue de $a$), puis isole $b$."]
      ],
      Algo: [
        [/Programme de calcul Scratch \(Cycle 4\)/, "Applique les instructions du script dans l'ordre au nombre choisi, en notant le résultat après chaque bloc."],
        [/Boucle de répétition/, "Compte combien de fois le bloc « ajouter » est exécuté et ce qu'il ajoute à chaque passage, sans oublier la valeur de départ de la variable."],
        [/Si \/ Alors \/ Sinon/, "Teste d'abord la condition avec la valeur de départ de la variable : une seule des deux branches est exécutée."],
        [/avec relatifs/, "Applique les blocs dans l'ordre au nombre choisi : attention aux règles de signes lors de la soustraction et de la multiplication."],
        [/Boucle et calcul de puissances/, "Note la valeur de $x$ après chaque passage dans la boucle : à chaque tour, elle est multipliée par le même nombre."],
        [/Égalité de deux programmes/, "Écris l'expression obtenue par chaque programme à partir d'un nombre $x$, puis cherche $x$ pour que les deux expressions soient égales."]
      ],
      N5: [
        [/Fraction irréductible via décomposition/, "Décompose le numérateur et le dénominateur en produits de facteurs premiers, puis supprime les facteurs premiers communs."],
        [/Pavage/, "Le côté des dalles doit diviser les deux dimensions de la pièce : prends le plus grand diviseur commun, puis compte les dalles en longueur et en largeur."]
      ]
    };
    for (const [re, h] of (MAP[chap] || [])) if (re.test(title)) { q.hint1 = h; break; }
    return q;
  }
});
(window.MathsCommuns = window.MathsCommuns || {})["3eme"] = "16bca6";
