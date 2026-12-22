// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
buildThalesEmboiteSvg({
    A = "A", B = "B", C = "C", M = "M", N = "N",
    lengths = {},
    unit = "cm"
  }) {
    const w = 290;
    const h = 195;
    const uSuffix = unit ? ` ${unit}` : '';
    const pA = { x: 140, y: 26 };
    const pB = { x: 38, y: 165 };
    const pC = { x: 252, y: 165 };
    const t = 0.44;
    const pM = { x: Math.round(pA.x + t * (pB.x - pA.x)), y: Math.round(pA.y + t * (pB.y - pA.y)) };
    const pN = { x: Math.round(pA.x + t * (pC.x - pA.x)), y: Math.round(pA.y + t * (pC.y - pA.y)) };
    const fmt = (v) => {
      if (v === null || v === undefined) return null;
      if (v === '?' || v === '? cm' || v === 'x') return String(v);
      return `${v}${uSuffix}`;
    };
    const isUnk = (v) => v === '?' || v === '? cm' || v === 'x';
    const pills = [];
    if (lengths.AM !== undefined && lengths.AM !== null) {
      pills.push(this.buildSvgPill(102, 52, fmt(lengths.AM), isUnk(lengths.AM)));
    }
    if (lengths.MB !== undefined && lengths.MB !== null) {
      pills.push(this.buildSvgPill(54, 126, fmt(lengths.MB), isUnk(lengths.MB)));
    }
    if (lengths.AB !== undefined && lengths.AB !== null) {
      pills.push(`
        <g>
          <line x1="22" y1="${pA.y + 4}" x2="22" y2="${pB.y}" stroke="var(--primary, #2563eb)" stroke-width="1.2" stroke-dasharray="2,2" />
          <line x1="17" y1="${pA.y + 4}" x2="27" y2="${pA.y + 4}" stroke="var(--primary, #2563eb)" stroke-width="1.2" />
          <line x1="17" y1="${pB.y}" x2="27" y2="${pB.y}" stroke="var(--primary, #2563eb)" stroke-width="1.2" />
          ${this.buildSvgPill(22, 95, fmt(lengths.AB), isUnk(lengths.AB))}
        </g>
      `);
    }
    if (lengths.AN !== undefined && lengths.AN !== null) {
      pills.push(this.buildSvgPill(176, 52, fmt(lengths.AN), isUnk(lengths.AN)));
    }
    if (lengths.NC !== undefined && lengths.NC !== null) {
      pills.push(this.buildSvgPill(228, 126, fmt(lengths.NC), isUnk(lengths.NC)));
    }
    if (lengths.AC !== undefined && lengths.AC !== null) {
      pills.push(`
        <g>
          <line x1="268" y1="${pA.y + 4}" x2="268" y2="${pC.y}" stroke="var(--primary, #2563eb)" stroke-width="1.2" stroke-dasharray="2,2" />
          <line x1="263" y1="${pA.y + 4}" x2="273" y2="${pA.y + 4}" stroke="var(--primary, #2563eb)" stroke-width="1.2" />
          <line x1="263" y1="${pC.y}" x2="273" y2="${pC.y}" stroke="var(--primary, #2563eb)" stroke-width="1.2" />
          ${this.buildSvgPill(268, 95, fmt(lengths.AC), isUnk(lengths.AC))}
        </g>
      `);
    }
    if (lengths.MN !== undefined && lengths.MN !== null) {
      pills.push(this.buildSvgPill(140, pM.y - 14, fmt(lengths.MN), isUnk(lengths.MN)));
    }
    if (lengths.BC !== undefined && lengths.BC !== null) {
      pills.push(this.buildSvgPill(145, pB.y + 17, fmt(lengths.BC), isUnk(lengths.BC)));
    }
    return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
      `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:280px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
      `  <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}" fill="rgba(59, 130, 246, 0.04)" stroke="var(--text-main, #334155)" stroke-width="2" stroke-linejoin="round" />\n` +
      `  <line x1="${pM.x}" y1="${pM.y}" x2="${pN.x}" y2="${pN.y}" stroke="var(--primary, #2563eb)" stroke-width="2.2" stroke-linecap="round" />\n` +
      `  <circle cx="${pA.x}" cy="${pA.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
      `  <circle cx="${pB.x}" cy="${pB.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
      `  <circle cx="${pC.x}" cy="${pC.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
      `  <circle cx="${pM.x}" cy="${pM.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
      `  <circle cx="${pN.x}" cy="${pN.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
      `  <text x="${pA.x}" y="${pA.y - 10}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${A}</text>\n` +
      `  <text x="${pB.x - 12}" y="${pB.y + 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${B}</text>\n` +
      `  <text x="${pC.x + 12}" y="${pC.y + 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${C}</text>\n` +
      `  <text x="${pM.x - 14}" y="${pM.y + 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${M}</text>\n` +
      `  <text x="${pN.x + 14}" y="${pN.y + 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${N}</text>\n` +
      `  ${pills.join('\n  ')}\n` +
      `</svg>\n</div>\n\n`;
  },
buildThalesPapillonSvg({
    O = "O", A = "A", B = "B", C = "C", D = "D",
    sec1 = "AB",
    sec2 = "CD",
    par1 = "AC",
    par2 = "BD",
    lengths = {},
    unit = "cm"
  }) {
    const w = 290;
    const h = 185;
    const uSuffix = unit ? ` ${unit}` : '';
    const pO = { x: 145, y: 95 };
    let pTopLeft, pTopRight, pBottomLeft, pBottomRight;
    let labelTopLeft, labelTopRight, labelBottomLeft, labelBottomRight;
    if (par1 === 'AC' && par2 === 'BD') {
      pTopLeft = { x: 65, y: 32 };
      pTopRight = { x: 225, y: 32 };
      pBottomLeft = { x: 65, y: 158 };
      pBottomRight = { x: 225, y: 158 };
      labelTopLeft = A;
      labelTopRight = C;
      labelBottomLeft = D;
      labelBottomRight = B;
    } else {
      pTopLeft = { x: 65, y: 32 };
      pTopRight = { x: 225, y: 32 };
      pBottomLeft = { x: 65, y: 158 };
      pBottomRight = { x: 225, y: 158 };
      labelTopLeft = A;
      labelTopRight = D;
      labelBottomLeft = C;
      labelBottomRight = B;
    }
    const fmt = (v) => {
      if (v === null || v === undefined) return null;
      if (v === '?' || v === '? cm' || v === 'x') return String(v);
      return `${v}${uSuffix}`;
    };
    const isUnk = (v) => v === '?' || v === '? cm' || v === 'x';
    const pills = [];
    if (lengths.OA !== undefined && lengths.OA !== null) {
      pills.push(this.buildSvgPill(90, 56, fmt(lengths.OA), isUnk(lengths.OA)));
    }
    if (lengths.OB !== undefined && lengths.OB !== null) {
      pills.push(this.buildSvgPill(195, 134, fmt(lengths.OB), isUnk(lengths.OB)));
    }
    if (lengths.OC !== undefined && lengths.OC !== null) {
      const isTopC = (labelTopRight === C);
      pills.push(this.buildSvgPill(isTopC ? 195 : 90, isTopC ? 56 : 134, fmt(lengths.OC), isUnk(lengths.OC)));
    }
    if (lengths.OD !== undefined && lengths.OD !== null) {
      const isBottomD = (labelBottomLeft === D);
      pills.push(this.buildSvgPill(isBottomD ? 90 : 195, isBottomD ? 134 : 56, fmt(lengths.OD), isUnk(lengths.OD)));
    }
    if (lengths[par1] !== undefined && lengths[par1] !== null) {
      pills.push(this.buildSvgPill(145, 18, fmt(lengths[par1]), isUnk(lengths[par1])));
    }
    if (lengths[par2] !== undefined && lengths[par2] !== null) {
      pills.push(this.buildSvgPill(145, 172, fmt(lengths[par2]), isUnk(lengths[par2])));
    }
    return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
      `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:280px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
      `  <line x1="${pTopLeft.x}" y1="${pTopLeft.y}" x2="${pBottomRight.x}" y2="${pBottomRight.y}" stroke="var(--text-main, #334155)" stroke-width="1.8" />\n` +
      `  <line x1="${pTopRight.x}" y1="${pTopRight.y}" x2="${pBottomLeft.x}" y2="${pBottomLeft.y}" stroke="var(--text-main, #334155)" stroke-width="1.8" />\n` +
      `  <line x1="${pTopLeft.x}" y1="${pTopLeft.y}" x2="${pTopRight.x}" y2="${pTopRight.y}" stroke="var(--primary, #2563eb)" stroke-width="2.2" stroke-linecap="round" />\n` +
      `  <line x1="${pBottomLeft.x}" y1="${pBottomLeft.y}" x2="${pBottomRight.x}" y2="${pBottomRight.y}" stroke="var(--primary, #2563eb)" stroke-width="2.2" stroke-linecap="round" />\n` +
      `  <circle cx="${pO.x}" cy="${pO.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
      `  <circle cx="${pTopLeft.x}" cy="${pTopLeft.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
      `  <circle cx="${pTopRight.x}" cy="${pTopRight.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
      `  <circle cx="${pBottomLeft.x}" cy="${pBottomLeft.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
      `  <circle cx="${pBottomRight.x}" cy="${pBottomRight.y}" r="3" fill="var(--primary, #2563eb)" />\n` +
      `  <text x="${pO.x}" y="${pO.y + 18}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${O}</text>\n` +
      `  <text x="${pTopLeft.x - 12}" y="${pTopLeft.y - 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${labelTopLeft}</text>\n` +
      `  <text x="${pTopRight.x + 12}" y="${pTopRight.y - 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${labelTopRight}</text>\n` +
      `  <text x="${pBottomLeft.x - 12}" y="${pBottomLeft.y + 12}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${labelBottomLeft}</text>\n` +
      `  <text x="${pBottomRight.x + 12}" y="${pBottomRight.y + 12}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${labelBottomRight}</text>\n` +
      `  ${pills.join('\n  ')}\n` +
      `</svg>\n</div>\n\n`;
  },
generateG1(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    const f = (x) => this._h3b_f(x), ft = (x) => this._h3b_ft(x);
    const H2T = "Rappel (théorème de Thalès) : si $M \\in (AB)$, $N \\in (AC)$ et $(MN) \\parallel (BC)$, alors $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$ (les côtés du petit triangle sont proportionnels à ceux du grand).";
    const H2Tg = "Rappel (théorème de Thalès) : lorsque deux droites sécantes sont coupées par deux droites parallèles, les deux triangles obtenus ont des côtés proportionnels : chaque côté du petit triangle divisé par le côté correspondant du grand donne le même quotient.";
    const H2R = "Rappel : si $\\frac{AM}{AB} = \\frac{AN}{AC}$ et si les points $A, M, B$ et $A, N, C$ sont alignés dans le même ordre, alors $(MN) \\parallel (BC)$ (réciproque du théorème de Thalès). Si les quotients sont différents, les droites ne sont pas parallèles.";
    const H2Pap = "Rappel (Thalès, configuration « papillon ») : si les droites $(AB)$ et $(CD)$ se coupent en $O$ et si $(AC) \\parallel (BD)$, alors $\\frac{OA}{OB} = \\frac{OC}{OD} = \\frac{AC}{BD}$.";
    const legacyH1 = [
      [/calcul de AC/, "Écris l'égalité des rapports de Thalès en partant du sommet commun $A$, puis utilise le produit en croix pour isoler $AC$."],
      [/calcul de AN/, "Écris l'égalité des rapports de Thalès en partant du sommet commun $A$, puis utilise le produit en croix pour isoler $AN$."],
      [/base BC/, "Choisis l'égalité de rapports qui contient la longueur cherchée $BC$ et deux longueurs connues, puis fais un produit en croix."],
      [/préalable de longueur/, "Commence par calculer la longueur totale $AB$ à partir de $AM$ et $MB$, puis compare les quotients $\\frac{AM}{AB}$ et $\\frac{AN}{AC}$."],
      [/(Réciproque|Contraposée).*papillon/, "Calcule séparément les quotients $\\frac{OA}{OB}$ et $\\frac{OC}{OD}$ (en écriture décimale ou en fractions simplifiées), puis compare-les."],
      [/(Réciproque|Contraposée)/, "Calcule séparément les quotients $\\frac{AM}{AB}$ et $\\frac{AN}{AC}$ (en écriture décimale ou en fractions simplifiées), puis compare-les."],
      [/longueur totale/, "Commence par calculer la longueur totale $AB$ à partir de $AM$ et $MB$, puis écris l'égalité des rapports de Thalès."]
    ];
    const legacy = () => {
      let q;
      for (let i = 0; i < 12; i++) { q = this._h3b_legacyG1(t); if (t !== 3 || q.type !== 'mcq') break; }
      this._h3b_fixLegacy(q, /papillon/.test(q.title) ? H2Pap : (/Réciproque|Contraposée/.test(q.title) ? H2R : H2T), legacyH1);
      if (/soustraction préalable/.test(q.title)) q.title = 'Thalès direct : calcul de MN';
      if (/inconnue/.test(q.title)) q.hint2 = "Rappel : produit en croix, si $\\frac{a}{b} = \\frac{c}{d}$ alors $a \\times d = b \\times c$ ; on développe puis on regroupe les termes en $x$ dans un même membre.";
      if (/(Réciproque|Contraposée) du théorème/.test(q.title)) return paral();
      if (/Réciproque|Contraposée/.test(q.title)) q.title ='Les droites sont-elles parallèles ?' + (/papillon/.test(q.title) ? ' (configuration papillon)' : (/préalable/.test(q.title) ? ' (calcul préalable)' : ''));
      return q;
    };
    const L3 = () => this.randChoice([['A', 'B', 'C', 'M', 'N'], ['S', 'T', 'U', 'E', 'F'], ['O', 'P', 'R', 'K', 'L'], ['A', 'D', 'E', 'G', 'H']]);
    const lettres = n => this.shuffle('ABCDEFGHKLMNPRSTUV'.split('')).slice(0, n);
    const rapports = () => {
      const [A, B, C, M, N] = lettres(5);
      const fr = (a, b) => `\\frac{${a}}{${b}}`;
      if (this.randInt(0, 1)) {
        const P = [[A + M, A + B], [A + N, A + C], [M + N, B + C]];
        const g = this.randInt(0, 2), a = this.randChoice([0, 1, 2].filter(i => i !== g)), o = 3 - g - a;
        const [nu, de] = P[a]; const tf = (x, y) => `$${fr(x, y)}$`;
        const third = a === 2 ? tf(nu, P[o][1]) : tf(nu, a === 0 ? M + B : N + C);
        return this._h3b_mk({
          title: "Écrire l'égalité de Thalès (triangles emboîtés)", type: 'mcq',
          statement: `${this.buildThalesEmboiteSvg({ A, B, C, M, N, lengths: {} })}Les points $${M}$ et $${N}$ appartiennent respectivement aux segments $[${A}${B}]$ et $[${A}${C}]$, et $(${M}${N}) \\parallel (${B}${C})$.\n**D'après le théorème de Thalès, quel quotient est égal à $${fr(...P[g])}$ ?**`,
          options: [tf(nu, de), tf(de, nu), tf(nu, P[g][1]), third],
          hint1: `Les numérateurs sont les côtés du petit triangle $${A}${M}${N}$ ; les dénominateurs sont les côtés correspondants du grand triangle $${A}${B}${C}$.`,
          hint2: H2Tg,
          solution: `Les triangles $${A}${M}${N}$ et $${A}${B}${C}$ ont des côtés proportionnels :\n$$${fr(A + M, A + B)} = ${fr(A + N, A + C)} = ${fr(M + N, B + C)}$$\nDonc $${fr(...P[g])} = ${fr(nu, de)}$ (on garde le même ordre : petit triangle au numérateur, grand triangle au dénominateur).`,
          _v: { k: 'G1.rapEmb1', A, B, C, M, N, a }
        });
      }
      const good = `$${fr(A + M, A + B)} = ${fr(A + N, A + C)} = ${fr(M + N, B + C)}$`;
      return this._h3b_mk({
        title: "Écrire l'égalité de Thalès (triangles emboîtés)", type: 'mcq',
        statement: `${this.buildThalesEmboiteSvg({ A, B, C, M, N, lengths: {} })}Les points $${M}$ et $${N}$ appartiennent respectivement aux segments $[${A}${B}]$ et $[${A}${C}]$, et $(${M}${N}) \\parallel (${B}${C})$.\n**Quelle égalité découle du théorème de Thalès ?**`,
        options: [good, `$${fr(A + M, M + B)} = ${fr(A + N, N + C)} = ${fr(M + N, B + C)}$`, `$${fr(A + M, A + B)} = ${fr(A + C, A + N)} = ${fr(M + N, B + C)}$`, `$${fr(A + B, A + M)} = ${fr(A + N, A + C)} = ${fr(B + C, M + N)}$`],
        hint1: `Les numérateurs sont les côtés du petit triangle $${A}${M}${N}$ ; les dénominateurs sont les côtés correspondants du grand triangle $${A}${B}${C}$, dans le même ordre.`,
        hint2: H2Tg,
        solution: `Le petit triangle $${A}${M}${N}$ et le grand triangle $${A}${B}${C}$ ont des côtés proportionnels. On écrit chaque côté du petit triangle sur le côté qui lui correspond dans le grand :\n$$${fr(A + M, A + B)} = ${fr(A + N, A + C)} = ${fr(M + N, B + C)}$$\nAttention : $${fr(A + M, M + B)}$ compare deux morceaux du même côté, ce n'est pas un rapport de Thalès.`,
        _v: { k: 'G1.rapEmb', A, B, C, M, N }
      });
    };
    const rapPap = () => {
      const fr = (a, b) => `\\frac{${a}}{${b}}`;
      const [O, A, B, C, D] = this.randInt(0, 2) ? lettres(5) : ['O', 'A', 'B', 'C', 'D'];
      const good = `$${fr(O + A, O + B)} = ${fr(O + C, O + D)} = ${fr(A + C, B + D)}$`;
      return this._h3b_mk({
        title: "Écrire l'égalité de Thalès (configuration papillon)", type: 'mcq',
        statement: `${this.buildThalesPapillonSvg({ O, A, B, C, D, lengths: {} })}Les droites $(${A}${B})$ et $(${C}${D})$ sont sécantes en $${O}$, et $(${A}${C}) \\parallel (${B}${D})$.\n**Quelle égalité découle du théorème de Thalès ?**`,
        options: [good, `$${fr(O + A, O + D)} = ${fr(O + C, O + B)} = ${fr(A + C, B + D)}$`, `$${fr(O + A, A + B)} = ${fr(O + C, C + D)} = ${fr(A + C, B + D)}$`, `$${fr(O + A, O + B)} = ${fr(O + D, O + C)} = ${fr(A + C, B + D)}$`],
        hint1: `Le triangle $${O}${A}${C}$ est associé au triangle $${O}${B}${D}$ : $${A}$ correspond à $${B}$ (même droite), $${C}$ correspond à $${D}$.`,
        hint2: "Rappel : en configuration « papillon », les deux triangles opposés par le sommet commun ont des côtés proportionnels ; on associe deux points situés sur une même droite passant par le sommet commun.",
        solution: `Les triangles $${O}${A}${C}$ et $${O}${B}${D}$ ont leurs côtés proportionnels. On associe $${A}$ et $${B}$ (sur la droite $(${A}${B})$), $${C}$ et $${D}$ (sur la droite $(${C}${D})$) :\n$$${fr(O + A, O + B)} = ${fr(O + C, O + D)} = ${fr(A + C, B + D)}$$`,
        _v: { k: 'G1.rapPap', O, A, B, C, D }
      });
    };
    const paral = () => {
      const pap = this.randInt(0, 1) === 1, yes = this.randInt(0, 1) === 1;
      const [p, q] = this.randChoice([[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [5, 8]]);
      const [u1, u2] = this.shuffle([0.5, 1, 1.2, 1.5, 2, 2.5, 3]).slice(0, 2);
      const a1 = +(p * u1).toFixed(2), b1 = +(q * u1).toFixed(2), b2 = +(q * u2).toFixed(2);
      let a2 = +(p * u2).toFixed(2);
      if (!yes) { a2 = +(a2 + this.randChoice([-0.5, 0.5, 1])).toFixed(2); if (a2 <= 0 || (!pap && a2 >= b2) || Math.abs(a1 * b2 - a2 * b1) < 1e-9) return paral(); }
      const [S, X, Y, Z, W] = lettres(5);
      const [nX, nY, nZ, nW] = [S + X, S + Y, S + Z, S + W];
      const fig = pap ? this.buildThalesPapillonSvg({ O: S, A: X, B: Y, C: Z, D: W, lengths: { OA: ft(a1), OB: ft(b1), OC: ft(a2), OD: ft(b2) } })
        : this.buildThalesEmboiteSvg({ A: S, M: X, B: Y, N: Z, C: W, lengths: { AM: ft(a1), AB: ft(b1), AN: ft(a2), AC: ft(b2) } });
      const d1 = `(${X}${Z})`, d2 = `(${Y}${W})`;
      const ordre = pap ? `$${X}, ${S}, ${Y}$ d'une part et $${Z}, ${S}, ${W}$ d'autre part` : `$${S}, ${X}, ${Y}$ d'une part et $${S}, ${Z}, ${W}$ d'autre part`;
      const OUI = `Oui : ${d1} et ${d2} sont parallèles (réciproque du théorème de Thalès)`, NON = `Non : ${d1} et ${d2} ne sont pas parallèles (contraposée du théorème de Thalès)`;
      const c1 = a1 * b2, c2 = b1 * a2;
      return this._h3b_mk({
        title: `Les droites sont-elles parallèles ?${pap ? ' (configuration papillon)' : ''}`, type: 'mcq',
        statement: `${fig}Les points ${ordre} sont alignés dans cet ordre. On donne $${nX} = ${f(a1)}\\text{ cm}$, $${nY} = ${f(b1)}\\text{ cm}$, $${nZ} = ${f(a2)}\\text{ cm}$ et $${nW} = ${f(b2)}\\text{ cm}$.\n**Les droites $${d1}$ et $${d2}$ sont-elles parallèles ?**`,
        options: yes ? [OUI, `Oui : ${d1} et ${d2} sont parallèles (théorème de Thalès)`, NON, 'On ne peut pas conclure sans mesurer des angles']
          : [NON, OUI, `Oui : ${d1} et ${d2} sont parallèles (théorème de Thalès)`, 'On ne peut pas conclure sans mesurer des angles'],
        hint1: `Calcule séparément $\\frac{${nX}}{${nY}}$ et $\\frac{${nZ}}{${nW}}$ (ou compare les produits en croix), puis compare.`,
        hint2: `Rappel : si $\\frac{${nX}}{${nY}} = \\frac{${nZ}}{${nW}}$ et si les points ${ordre} sont alignés dans le même ordre, alors ${d1} et ${d2} sont parallèles (réciproque du théorème de Thalès). Si les quotients sont différents, les droites ne sont pas parallèles.`,
        solution: `Produits en croix : $${f(a1)} \\times ${f(b2)} = ${f(c1, 4)}$ et $${f(b1)} \\times ${f(a2)} = ${f(c2, 4)}$.\n${yes ? `Les produits en croix sont égaux, donc $\\frac{${nX}}{${nY}} = \\frac{${nZ}}{${nW}}$ (les deux valent $${f(p / q, 4)}${Math.abs(p / q - +(p / q).toFixed(4)) > 1e-9 ? '\\ldots' : ''}$). De plus, les points ${ordre} sont alignés dans le même ordre. D'après la **réciproque du théorème de Thalès**, les droites $${d1}$ et $${d2}$ sont **parallèles**.` : `Les produits en croix sont différents, donc $\\frac{${nX}}{${nY}} \\neq \\frac{${nZ}}{${nW}}$. Si les droites étaient parallèles, ces quotients seraient égaux d'après le théorème de Thalès : d'après sa **contraposée**, les droites $${d1}$ et $${d2}$ **ne sont pas parallèles**.`}\nLe théorème de Thalès (sens direct) ne permet pas de démontrer un parallélisme : il suppose les droites parallèles.`,
        _v: { k: 'G1.paral', X, Y, Z, W, a1, b1, a2, b2 }
      });
    };
    const coefK = () => {
      const { p, q } = this.randChoice([[1, 2], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10]].map(x => ({ p: x[0], q: x[1] })));
      const u = this.randChoice([1, 2, 3, 1.5]); const AM = +(p * u).toFixed(2), AB = +(q * u).toFixed(2);
      const k = p / q;
      return this._h3b_mk({
        title: 'Coefficient de réduction dans une configuration de Thalès',
        statement: `${this.buildThalesEmboiteSvg({ lengths: { AM: ft(AM), AB: ft(AB) } })}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $AM = ${f(AM)}\\text{ cm}$ et $AB = ${f(AB)}\\text{ cm}$.\nLe triangle $AMN$ est une réduction du triangle $ABC$.\n**Quel est le coefficient de réduction (écriture décimale) ?**`,
        answer: this._h3b_num(k, 4),
        hint1: "Le coefficient de réduction est le quotient d'une longueur du petit triangle par la longueur correspondante du grand triangle.",
        hint2: H2T,
        solution: `D'après le théorème de Thalès, les longueurs du triangle $AMN$ sont proportionnelles à celles du triangle $ABC$. Le coefficient de réduction est :\n$$k = \\frac{AM}{AB} = \\frac{${f(AM)}}{${f(AB)}} = ${f(k)}$$\nLes longueurs du triangle $AMN$ s'obtiennent en multipliant celles de $ABC$ par $${f(k)}$.`,
        _v: { k: 'G1.coefK', AM, AB }
      });
    };
    const NC = () => {
      const { p, q } = this._h3b_thRatio(); const u = this.randInt(1, 3), w = this.randInt(2, 6);
      const AM = p * u, AB = q * u, AC = q * w, AN = p * w, nc = AC - AN;
      return this._h3b_mk({
        title: 'Thalès puis soustraction : calcul de NC',
        statement: `${this.buildThalesEmboiteSvg({ lengths: { AM, AB, AC, NC: '?' } })}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $AM = ${AM}\\text{ cm}$, $AB = ${AB}\\text{ cm}$ et $AC = ${AC}\\text{ cm}$.\n**Calculer la longueur $NC$ en cm.**`,
        answer: String(nc),
        hint1: "Le théorème de Thalès donne d'abord $AN$ ; comme $N$ est sur le segment $[AC]$, tu obtiens ensuite $NC$ par une soustraction.",
        hint2: H2T,
        solution: `Étape 1 : les droites $(MN)$ et $(BC)$ sont parallèles, donc d'après le théorème de Thalès : $\\frac{AM}{AB} = \\frac{AN}{AC}$, soit $\\frac{${AM}}{${AB}} = \\frac{AN}{${AC}}$.\n$$AN = \\frac{${AM} \\times ${AC}}{${AB}} = ${AN}$$\nÉtape 2 : $N \\in [AC]$, donc $NC = AC - AN = ${AC} - ${AN} = ${nc}$.\nConclusion : $NC = ${nc}\\text{ cm}$.`,
        _v: { k: 'G1.NC', AM, AB, AC }
      });
    };
    const ombre = () => {
      const b = this.randChoice([1, 1.2, 1.5, 2]); const s = this.randChoice([0.8, 1.2, 1.5, 2, 2.5, 3]);
      const k = this.randChoice([4, 5, 6, 8, 10, 12]); const S = +(s * k).toFixed(2); const h = +(b * k).toFixed(2);
      const obj = this.randChoice(['un arbre', 'un lampadaire', 'un mât', 'un immeuble']);
      return this._h3b_mk({
        title: "Problème : mesurer une hauteur grâce à l'ombre",
        statement: `Au même instant, un bâton vertical de $${f(b)}\\text{ m}$ a une ombre de $${f(s)}\\text{ m}$, et ${obj} vertical a une ombre de $${f(S)}\\text{ m}$. Le sol est horizontal et les rayons du soleil sont parallèles : on admet que la hauteur d'un objet vertical est proportionnelle à la longueur de son ombre (configuration de Thalès).\n**Quelle est la hauteur de ${obj}, en m ?**`,
        answer: this._h3b_num(h, 2),
        hint1: "Les deux triangles (objet, ombre, rayon) forment une configuration de Thalès : la hauteur est proportionnelle à la longueur de l'ombre.",
        hint2: H2Tg,
        solution: `Les rayons sont parallèles et les objets sont verticaux : d'après le théorème de Thalès, les longueurs sont proportionnelles :\n$$\\frac{h}{${f(b)}} = \\frac{${f(S)}}{${f(s)}}$$\n$$h = \\frac{${f(b)} \\times ${f(S)}}{${f(s)}} = ${f(h)}$$\nLa hauteur de ${obj} est $${f(h)}\\text{ m}$.`,
        _v: { k: 'G1.ombre', b, s, S }
      });
    };
    const ANpar = () => {
      const { p, q } = this._h3b_thRatio(); const u = this.randChoice([1, 1.5, 2, 3]), w = this.randChoice([2, 3, 4, 5, 2.5]);
      const AM = +(p * u).toFixed(2), AB = +(q * u).toFixed(2), AC = +(q * w).toFixed(2), AN = +(p * w).toFixed(2);
      return this._h3b_mk({
        title: 'Réciproque de Thalès : trouver la bonne position',
        statement: `${this.buildThalesEmboiteSvg({ lengths: { AM: ft(AM), AB: ft(AB), AC: ft(AC), AN: '?' } })}Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre. On donne $AM = ${f(AM)}\\text{ cm}$, $AB = ${f(AB)}\\text{ cm}$ et $AC = ${f(AC)}\\text{ cm}$.\n**Quelle doit être la longueur $AN$, en cm, pour que les droites $(MN)$ et $(BC)$ soient parallèles ?**`,
        answer: this._h3b_num(AN, 2),
        hint1: "Les droites seront parallèles si le quotient $\\frac{AN}{AC}$ est égal au quotient $\\frac{AM}{AB}$ : écris cette égalité et fais un produit en croix.",
        hint2: H2R,
        solution: `D'après la réciproque du théorème de Thalès (points alignés dans le même ordre), $(MN) \\parallel (BC)$ dès que $\\frac{AN}{AC} = \\frac{AM}{AB}$.\n$$\\frac{AN}{${f(AC)}} = \\frac{${f(AM)}}{${f(AB)}} \\quad \\text{donc} \\quad AN = \\frac{${f(AM)} \\times ${f(AC)}}{${f(AB)}} = ${f(AN)}$$\nIl faut $AN = ${f(AN)}\\text{ cm}$.`,
        _v: { k: 'G1.ANpar', AM, AB, AC }
      });
    };
    const papSub = () => {
      const { p, q } = this._h3b_thRatio(); const u = this.randInt(1, 4), w = this.randInt(1, 4);
      const OA = p * u, OB = q * u, OC = p * w, OD = q * w, AB = OA + OB;
      return this._h3b_mk({
        title: 'Thalès papillon avec calcul préalable',
        statement: `${this.buildThalesPapillonSvg({ lengths: { OA, OC, OD: '?' } })}Les droites $(AB)$ et $(CD)$ sont sécantes en $O$, et $(AC) \\parallel (BD)$. On donne $AB = ${AB}\\text{ cm}$, $OA = ${OA}\\text{ cm}$ et $OC = ${OC}\\text{ cm}$.\n**Calculer la longueur $OD$ en cm.**`,
        answer: String(OD),
        hint1: "Le point $O$ est entre $A$ et $B$ : calcule d'abord $OB$ à partir de $AB$ et $OA$, puis écris l'égalité des rapports.",
        hint2: H2Pap,
        solution: `Étape 1 : $O \\in [AB]$, donc $OB = AB - OA = ${AB} - ${OA} = ${OB}\\text{ cm}$.\nÉtape 2 : $(AC) \\parallel (BD)$, donc d'après le théorème de Thalès : $\\frac{OA}{OB} = \\frac{OC}{OD}$, soit $\\frac{${OA}}{${OB}} = \\frac{${OC}}{OD}$.\n$$OD = \\frac{${OB} \\times ${OC}}{${OA}} = ${OD}$$\nConclusion : $OD = ${OD}\\text{ cm}$.`,
        _v: { k: 'G1.papSub', AB, OA, OC }
      });
    };
    const perimK = () => {
      const { p, q } = this._h3b_thRatio(); const u = this.randInt(1, 6);
      const big = q * u, small = p * u; const PABC = q * this.randInt(2 * u + 1, 2 * u + 9);
      const PAMN = p * PABC / q;
      const onAC = this.randInt(0, 1) === 1, inv = this.randInt(0, 1) === 1;
      const S = onAC ? 'AN' : 'AM', L = onAC ? 'AC' : 'AB';
      const lengths = onAC ? { AN: small, AC: big } : { AM: small, AB: big };
      const known = inv ? `le périmètre du triangle $AMN$ vaut $${f(PAMN)}\\text{ cm}$` : `le périmètre du triangle $ABC$ vaut $${PABC}\\text{ cm}$`;
      const ask = inv ? 'ABC' : 'AMN';
      const res = inv ? PABC : PAMN;
      const calc = inv
        ? `$$\\mathcal{P}_{ABC} = ${f(PAMN)} \\div \\frac{${small}}{${big}} = ${f(PAMN)} \\times \\frac{${big}}{${small}} = ${f(PABC)}$$`
        : `$$\\mathcal{P}_{AMN} = \\frac{${small}}{${big}} \\times ${PABC} = ${f(PAMN)}$$`;
      return this._h3b_mk({
        title: 'Thalès et périmètres',
        statement: `${this.buildThalesEmboiteSvg({ lengths })}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $${S} = ${small}\\text{ cm}$, $${L} = ${big}\\text{ cm}$, et ${known}.\n**Calculer le périmètre du triangle $${ask}$, en cm.**`,
        answer: this._h3b_num(res, 4),
        hint1: inv
          ? "Les côtés de $AMN$ sont ceux de $ABC$ multipliés par un même coefficient : par quoi faut-il diviser le périmètre de $AMN$ pour retrouver celui de $ABC$ ?"
          : "Chaque côté du triangle $AMN$ s'obtient en multipliant le côté correspondant de $ABC$ par le même coefficient : que devient alors la somme des côtés ?",
        hint2: H2T,
        solution: `D'après le théorème de Thalès, $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC} = \\frac{${small}}{${big}}$.\nLes trois côtés de $AMN$ sont ceux de $ABC$ multipliés par $\\frac{${small}}{${big}}$, donc le périmètre aussi :\n${calc}\nLe périmètre du triangle $${ask}$ est $${f(res)}\\text{ cm}$.`,
        _v: inv ? { k: 'G1.perimInv', AM: small, AB: big, P: PAMN } : { k: 'G1.perimK', AM: small, AB: big, P: PABC }
      });
    };
    const riviere = () => {
      const OA = this.randChoice([3, 4, 5, 6, 8]); const OB = this.randChoice([12, 15, 18, 20, 24, 30]); const AC = this.randChoice([2, 2.5, 3, 4, 5]);
      const BD = AC * OB / OA;
      if (this._h3b_edge(BD, 1)) return riviere();
      return this._h3b_mk({
        title: "Problème type brevet : largeur d'une rivière",
        statement: `${this.buildThalesPapillonSvg({ lengths: { OA, OB, AC: ft(AC), BD: '?' }, unit: 'm' })}Pour mesurer la largeur $BD$ d'une rivière sans la traverser, Nora plante des piquets $A$, $C$ et $O$ sur sa rive, de sorte que les points $A, O, B$ soient alignés, ainsi que $C, O, D$, et que $(AC) \\parallel (BD)$. Elle mesure $OA = ${OA}\\text{ m}$, $OB = ${OB}\\text{ m}$ et $AC = ${f(AC)}\\text{ m}$.\n**Calculer la largeur $BD$ de la rivière, en m, arrondie au dixième si nécessaire.**`,
        answer: this._h3b_num(BD, 1),
        hint1: "Repère la configuration papillon de centre $O$ : quels triangles sont associés ? Écris l'égalité des rapports qui contient $BD$.",
        hint2: H2Pap,
        solution: `Les droites $(AB)$ et $(CD)$ sont sécantes en $O$ et $(AC) \\parallel (BD)$. D'après le théorème de Thalès :\n$$\\frac{OA}{OB} = \\frac{AC}{BD} \\quad \\text{soit} \\quad \\frac{${OA}}{${OB}} = \\frac{${f(AC)}}{BD}$$\n$$BD = \\frac{${OB} \\times ${f(AC)}}{${OA}} ${Math.abs(BD - +BD.toFixed(1)) < 1e-9 ? '=' : '\\approx'} ${f(+BD.toFixed(1))}$$\nLa rivière mesure ${Math.abs(BD - +BD.toFixed(1)) < 1e-9 ? '' : 'environ '}$${f(+BD.toFixed(1))}\\text{ m}$ de large.`,
        _v: { k: 'G1.riviere', OA, OB, AC }
      });
    };
    const pythThales = () => {
      const tr = this.randChoice([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]);
      const AB = tr[0], AC = tr[1], BC = tr[2]; const am = this.randInt(1, AB - 1);
      const MN = am * BC / AB;
      if (this._h3b_edge(MN, 1)) return pythThales();
      return this._h3b_mk({
        title: 'Problème type brevet : Pythagore puis Thalès',
        statement: `${this.buildThalesEmboiteSvg({ lengths: { AB, AC, AM: am, MN: '?' } })}Le triangle $ABC$ est rectangle en $A$ avec $AB = ${AB}\\text{ cm}$ et $AC = ${AC}\\text{ cm}$. Le point $M \\in [AB]$ vérifie $AM = ${am}\\text{ cm}$ ; la parallèle à $(BC)$ passant par $M$ coupe $[AC]$ en $N$.\n**Calculer $MN$, en cm, arrondi au dixième si nécessaire.**`,
        answer: this._h3b_num(MN, 1),
        hint1: "Il faut d'abord la longueur $BC$ (triangle rectangle en $A$), puis le théorème de Thalès avec le rapport $\\frac{AM}{AB}$.",
        hint2: "Rappels : théorème de Pythagore pour $BC$, puis " + H2T.replace('Rappel (théorème de Thalès) : ', ''),
        solution: `Étape 1 : $ABC$ est rectangle en $A$ ; d'après le théorème de Pythagore, $BC^2 = ${AB}^2 + ${AC}^2 = ${AB * AB} + ${AC * AC} = ${BC * BC}$, donc $BC = ${BC}\\text{ cm}$.\nÉtape 2 : $(MN) \\parallel (BC)$, donc d'après le théorème de Thalès $\\frac{AM}{AB} = \\frac{MN}{BC}$ :\n$$MN = \\frac{${am} \\times ${BC}}{${AB}} ${Math.abs(MN - +MN.toFixed(1)) < 1e-9 ? '=' : '\\approx'} ${f(+MN.toFixed(1))}$$\nConclusion : $MN ${Math.abs(MN - +MN.toFixed(1)) < 1e-9 ? '=' : '\\approx'} ${f(+MN.toFixed(1))}\\text{ cm}$.`,
        _v: { k: 'G1.pythThales', AB, AC, AM: am }
      });
    };
    const recipCalc = () => {
      const { p, q } = this._h3b_thRatio();
      let u, w, c;
      do { u = this.randInt(1, 6); w = this.randInt(1, 6); c = this.randInt(2, 9); } while (u === w && this.randInt(0, 2) > 0 || c >= u + w || c <= Math.abs(u - w));
      const AM = p * u, MB = (q - p) * u, AN = p * w, NC = (q - p) * w, BC = q * c;
      const MN = p * BC / q;
      const inv = this.randInt(0, 1) === 1;
      const lengths = inv ? { AM, MB, AN, NC, BC: '?', MN } : { AM, MB, AN, NC, BC, MN: '?' };
      const step2 = inv
        ? `2. D'après le théorème de Thalès : $\\frac{MN}{BC} = \\frac{${p}}{${q}}$, donc $BC = \\frac{${q} \\times ${f(MN)}}{${p}} = ${f(BC)}$.\nConclusion : $BC = ${f(BC)}\\text{ cm}$.`
        : `2. D'après le théorème de Thalès : $\\frac{MN}{BC} = \\frac{${p}}{${q}}$, donc $MN = \\frac{${p} \\times ${BC}}{${q}} = ${f(MN)}$.\nConclusion : $MN = ${f(MN)}\\text{ cm}$.`;
      return this._h3b_mk({
        title: 'Problème type brevet : réciproque puis calcul',
        statement: `${this.buildThalesEmboiteSvg({ lengths })}Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre. On donne $AM = ${AM}\\text{ cm}$, $MB = ${MB}\\text{ cm}$, $AN = ${AN}\\text{ cm}$, $NC = ${NC}\\text{ cm}$ et ${inv ? `$MN = ${f(MN)}\\text{ cm}$` : `$BC = ${BC}\\text{ cm}$`}.\n**Calculer $${inv ? 'BC' : 'MN'}$, en cm.**`,
        answer: this._h3b_num(inv ? BC : MN, 4),
        hint1: `Calcule $AB$ et $AC$, compare $\\frac{AM}{AB}$ et $\\frac{AN}{AC}$ (réciproque), puis utilise le théorème de Thalès pour $${inv ? 'BC' : 'MN'}$.`,
        hint2: H2R,
        solution: `1. $AB = ${AM} + ${MB} = ${AM + MB}$ et $AC = ${AN} + ${NC} = ${AN + NC}$.\n$\\frac{AM}{AB} = \\frac{${AM}}{${AM + MB}} = \\frac{${p}}{${q}}$ et $\\frac{AN}{AC} = \\frac{${AN}}{${AN + NC}} = \\frac{${p}}{${q}}$ : les quotients sont égaux et les points sont alignés dans le même ordre, donc d'après la réciproque du théorème de Thalès, $(MN) \\parallel (BC)$.\n${step2}`,
        _v: inv ? { k: 'G1.recipCalcInv', AM, MB, MN } : { k: 'G1.recipCalc', AM, MB, BC }
      });
    };
    const aireK = () => {
      const { p, q } = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]].map(x => ({ p: x[0], q: x[1] })));
      const u = this.randInt(1, 3); const AM = p * u, AB = q * u; const S = q * q * this.randInt(1, 6);
      const s = p * p * S / (q * q);
      return this._h3b_mk({
        title: 'Problème type brevet : Thalès et aires',
        statement: `${this.buildThalesEmboiteSvg({ lengths: { AM, AB } })}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $AM = ${AM}\\text{ cm}$ et $AB = ${AB}\\text{ cm}$. L'aire du triangle $ABC$ est $${S}\\text{ cm}^2$.\n**Calculer l'aire du triangle $AMN$, en $\\text{cm}^2$.**`,
        answer: this._h3b_num(s, 4),
        hint1: "Le triangle $AMN$ est une réduction de $ABC$ : trouve le coefficient $k$, puis souviens-toi de l'effet d'une réduction sur les aires.",
        hint2: "Rappel : dans une réduction (ou un agrandissement) de rapport $k$, les longueurs sont multipliées par $k$ et les aires par $k^2$.",
        solution: `Étape 1 : d'après le théorème de Thalès, $AMN$ est une réduction de $ABC$ de coefficient $k = \\frac{AM}{AB} = \\frac{${AM}}{${AB}} = \\frac{${p}}{${q}}$.\nÉtape 2 : les aires sont multipliées par $k^2 = \\frac{${p * p}}{${q * q}}$ :\n$$\\mathcal{A}_{AMN} = \\frac{${p * p}}{${q * q}} \\times ${S} = ${f(s)}$$\nL'aire du triangle $AMN$ est $${f(s)}\\text{ cm}^2$.`,
        _v: { k: 'G1.aireK', AM, AB, S }
      });
    };
    const fam = {
      1: [[legacy, 1.5], rapports, coefK, rapPap],
      2: [[legacy, 1.5], NC, ombre, perimK],
      3: [legacy, ANpar, papSub, ombre, perimK],
      4: [legacy, riviere, pythThales, recipCalc, aireK]
    };
    const q = this._h3b_pick(fam[t]);
    q.chapterId = 'G1'; q.tier = t;
    return q;
  },
_h3b_legacyG1(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const vtype = this.randChoice(['find_ac', 'find_an', 'find_bc']);
      const am = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 7, 8]);
      const k = this.randChoice([1.5, 2, 2.5, 3, 3.5, 4]);
      const an = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7]);
      const mn = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5]);
      const ab = +(am * k).toFixed(2);
      const ac = +(an * k).toFixed(2);
      const bc = +(mn * k).toFixed(2);
      if (vtype === 'find_ac') {
        const figSvg = this.buildThalesEmboiteSvg({
          A: "A", B: "B", C: "C", M: "M", N: "N",
          lengths: { AM: am, AB: ab, AN: an, AC: '?' }
        });
        return {
          chapterId: 'G1',
          tier: 1,
          title: "Thalès direct : calcul de AC (Configuration emboîtée)",
          statement: `${figSvg}Soit un triangle $ABC$ avec $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$.\nOn donne $AM = ${am}\\text{ cm}$, $AB = ${ab}\\text{ cm}$ et $AN = ${an}\\text{ cm}$.\n**Calculer la longueur $AC$ en cm.**`,
          type: 'exact',
          answer: String(ac),
          hint1: `D'après le théorème de Thalès : $\\frac{AM}{AB} = \\frac{AN}{AC}$. Utilise le produit en croix.`,
          solution: `Les points $A, M, B$ et $A, N, C$ sont alignés dans cet ordre, et $(MN) \\parallel (BC)$.\nD'après le théorème de Thalès :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} \\implies \\frac{${am}}{${ab}} = \\frac{${an}}{AC}$$\n$$AC = \\frac{${ab} \\times ${an}}{${am}} = ${ac}\\text{ cm}$$`
        };
      } else if (vtype === 'find_an') {
        const figSvg = this.buildThalesEmboiteSvg({
          A: "A", B: "B", C: "C", M: "M", N: "N",
          lengths: { AM: am, AB: ab, AC: ac, AN: '?' }
        });
        return {
          chapterId: 'G1',
          tier: 1,
          title: "Thalès direct : calcul de AN (Configuration emboîtée)",
          statement: `${figSvg}Dans un triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$.\nOn sait que $AM = ${am}\\text{ cm}$, $AB = ${ab}\\text{ cm}$ et $AC = ${ac}\\text{ cm}$.\n**Calculer la longueur $AN$ en cm.**`,
          type: 'exact',
          answer: String(an),
          hint1: `$\\frac{AM}{AB} = \\frac{AN}{AC} \\implies AN = \\frac{AM \\times AC}{AB}$.`,
          solution: `D'après le théorème de Thalès :\n$$\\frac{AN}{AC} = \\frac{AM}{AB} \\implies AN = \\frac{${am} \\times ${ac}}{${ab}} = ${an}\\text{ cm}$$`
        };
      } else {
        const figSvg = this.buildThalesEmboiteSvg({
          A: "A", B: "B", C: "C", M: "M", N: "N",
          lengths: { AM: am, AB: ab, MN: mn, BC: '?' }
        });
        return {
          chapterId: 'G1',
          tier: 1,
          title: "Thalès direct : calcul de la base BC",
          statement: `${figSvg}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$.\nOn donne $AM = ${am}\\text{ cm}$, $AB = ${ab}\\text{ cm}$ et $MN = ${mn}\\text{ cm}$.\n**Calculer la longueur $BC$ en cm.**`,
          type: 'exact',
          answer: String(bc),
          hint1: `$\\frac{AM}{AB} = \\frac{MN}{BC} \\implies BC = \\frac{AB \\times MN}{AM}$.`,
          solution: `D'après le théorème de Thalès :\n$$\\frac{AM}{AB} = \\frac{MN}{BC} \\implies BC = \\frac{${ab} \\times ${mn}}{${am}} = ${bc}\\text{ cm}$$`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['reciproque_emboite', 'contraposee_emboite', 'sum_segment', 'diff_segment']);
      if (subType === 'reciproque_emboite') {
        const recipEmboitePairs = [
          { am: 3, ab: 7.5, an: 4, ac: 10, rStr: "0{,}4" },
          { am: 2.5, ab: 5, an: 3.5, ac: 7, rStr: "0{,}5" },
          { am: 4, ab: 10, an: 6, ac: 15, rStr: "0{,}4" },
          { am: 3, ab: 12, an: 2.5, ac: 10, rStr: "0{,}25" },
          { am: 4.5, ab: 9, an: 3, ac: 6, rStr: "0{,}5" },
          { am: 3.5, ab: 14, an: 2, ac: 8, rStr: "0{,}25" },
          { am: 5, ab: 8, an: 7.5, ac: 12, rStr: "0{,}625" },
          { am: 4.8, ab: 12, an: 3.2, ac: 8, rStr: "0{,}4" },
          { am: 6, ab: 15, an: 4, ac: 10, rStr: "0{,}4" }
        ];
        const item = this.randChoice(recipEmboitePairs);
        const figSvg = this.buildThalesEmboiteSvg({
          A: "A", B: "B", C: "C", M: "M", N: "N",
          lengths: { AM: item.am, AB: item.ab, AN: item.an, AC: item.ac }
        });
        const correctOpt = "Oui, les droites (MN) et (BC) sont parallèles";
        const wrongOpt = "Non, les droites (MN) et (BC) ne sont pas parallèles";
        const opts = this.shuffle([correctOpt, wrongOpt]);
        return {
          chapterId: 'G1',
          tier: 2,
          title: "Réciproque du théorème de Thalès (Configuration emboîtée)",
          statement: `${figSvg}Soit un triangle $ABC$. Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre.\nOn donne $AM = ${item.am}\\text{ cm}$, $AB = ${item.ab}\\text{ cm}$, $AN = ${item.an}\\text{ cm}$ et $AC = ${item.ac}\\text{ cm}$.\n**Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?**`,
          type: "mcq",
          options: opts,
          answer: correctOpt,
          correctIndex: opts.indexOf(correctOpt),
          hint1: `Calcule séparément $\\frac{AM}{AB} = \\frac{${item.am}}{${item.ab}}$ et $\\frac{AN}{AC} = \\frac{${item.an}}{${item.ac}}$. Compare les deux quotients.`,
          solution: `Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre.\n1. D'une part : $$\\frac{AM}{AB} = \\frac{${item.am}}{${item.ab}} = ${item.rStr}$$\n2. D'autre part : $$\\frac{AN}{AC} = \\frac{${item.an}}{${item.ac}} = ${item.rStr}$$\n3. Comme $\\frac{AM}{AB} = \\frac{AN}{AC}$ et que les points sont alignés dans le même ordre, d'après la **réciproque du théorème de Thalès**, les droites $(MN)$ et $(BC)$ sont **parallèles**.`
        };
      } else if (subType === 'contraposee_emboite') {
        const contraEmboitePairs = [
          { am: 3, ab: 8, an: 4, ac: 10, r1: "0{,}375", r2: "0{,}4", cp1: "3 \\times 10 = 30", cp2: "8 \\times 4 = 32" },
          { am: 2.5, ab: 6, an: 3, ac: 7, r1: "\\approx 0{,}417", r2: "\\approx 0{,}429", cp1: "2{,}5 \\times 7 = 17{,}5", cp2: "6 \\times 3 = 18" },
          { am: 4, ab: 9, an: 5, ac: 10, r1: "\\approx 0{,}444", r2: "0{,}5", cp1: "4 \\times 10 = 40", cp2: "9 \\times 5 = 45" },
          { am: 5, ab: 12, an: 4, ac: 10, r1: "\\approx 0{,}417", r2: "0{,}4", cp1: "5 \\times 10 = 50", cp2: "12 \\times 4 = 48" },
          { am: 3.5, ab: 8, an: 4, ac: 10, r1: "0{,}4375", r2: "0{,}4", cp1: "3{,}5 \\times 10 = 35", cp2: "8 \\times 4 = 32" },
          { am: 6, ab: 15, an: 5, ac: 12, r1: "0{,}4", r2: "\\approx 0{,}417", cp1: "6 \\times 12 = 72", cp2: "15 \\times 5 = 75" },
          { am: 4, ab: 10, an: 5, ac: 11, r1: "0{,}4", r2: "\\approx 0{,}455", cp1: "4 \\times 11 = 44", cp2: "10 \\times 5 = 50" }
        ];
        const item = this.randChoice(contraEmboitePairs);
        const figSvg = this.buildThalesEmboiteSvg({
          A: "A", B: "B", C: "C", M: "M", N: "N",
          lengths: { AM: item.am, AB: item.ab, AN: item.an, AC: item.ac }
        });
        const correctOpt = "Non, les droites (MN) et (BC) ne sont pas parallèles";
        const wrongOpt = "Oui, les droites (MN) et (BC) sont parallèles";
        const opts = this.shuffle([correctOpt, wrongOpt]);
        return {
          chapterId: 'G1',
          tier: 2,
          title: "Contraposée du théorème de Thalès (Configuration emboîtée)",
          statement: `${figSvg}Soit un triangle $ABC$. Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre.\nOn donne $AM = ${item.am}\\text{ cm}$, $AB = ${item.ab}\\text{ cm}$, $AN = ${item.an}\\text{ cm}$ et $AC = ${item.ac}\\text{ cm}$.\n**Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?**`,
          type: "mcq",
          options: opts,
          answer: correctOpt,
          correctIndex: opts.indexOf(correctOpt),
          hint1: `Calcule séparément $\\frac{AM}{AB} = \\frac{${item.am}}{${item.ab}}$ et $\\frac{AN}{AC} = \\frac{${item.an}}{${item.ac}}$. Les quotients sont-ils égaux ?`,
          solution: `Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre.\n1. D'une part : $$\\frac{AM}{AB} = \\frac{${item.am}}{${item.ab}} = ${item.r1}$$\n2. D'autre part : $$\\frac{AN}{AC} = \\frac{${item.an}}{${item.ac}} = ${item.r2}$$\n*(Vérification par produit en croix : $${item.cp1}$ et $${item.cp2}$ ; les produits en croix sont distincts)*.\n3. Comme $\\frac{AM}{AB} \\neq \\frac{AN}{AC}$, d'après la **contraposée du théorème de Thalès**, les droites $(MN)$ et $(BC)$ **ne sont pas parallèles**.`
        };
      } else if (subType === 'sum_segment') {
        const trueAm = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6]);
        const mult = this.randChoice([1.5, 2, 2.5, 3, 3.5, 4]);
        const mn = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5]);
        const trueAb = +(trueAm * mult).toFixed(2);
        const trueMb = +(trueAb - trueAm).toFixed(2);
        const trueBc = +(mn * mult).toFixed(2);
        const figSvg = this.buildThalesEmboiteSvg({
          A: "A", B: "B", C: "C", M: "M", N: "N",
          lengths: { AM: trueAm, MB: trueMb, MN: mn, BC: '?' }
        });
        return {
          chapterId: 'G1',
          tier: 2,
          title: "Thalès avec calcul de longueur totale",
          statement: `${figSvg}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$.\nOn donne $AM = ${trueAm}\\text{ cm}$, $MB = ${trueMb}\\text{ cm}$ et $MN = ${mn}\\text{ cm}$.\n**Calculer la longueur de la base $BC$ en cm.**`,
          type: 'exact',
          answer: String(trueBc),
          hint1: `Calcule d'abord la longueur totale $AB = AM + MB = ${trueAm} + ${trueMb} = ${trueAb}\\text{ cm}$. Puis applique Thalès.`,
          solution: `1. Calcul de $AB$ : $AB = AM + MB = ${trueAm} + ${trueMb} = ${trueAb}\\text{ cm}$.\n2. D'après le théorème de Thalès :\n$$\\frac{AM}{AB} = \\frac{MN}{BC} \\implies \\frac{${trueAm}}{${trueAb}} = \\frac{${mn}}{BC}$$\n$$BC = \\frac{${trueAb} \\times ${mn}}{${trueAm}} = ${trueBc}\\text{ cm}$$`
        };
      } else {
        const trueAm = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6]);
        const mult = this.randChoice([1.5, 2, 2.5, 3, 3.5, 4]);
        const mn = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5]);
        const trueAb = +(trueAm * mult).toFixed(2);
        const trueBc = +(mn * mult).toFixed(2);
        const figSvg = this.buildThalesEmboiteSvg({
          A: "A", B: "B", C: "C", M: "M", N: "N",
          lengths: { AB: trueAb, AM: trueAm, BC: trueBc, MN: '?' }
        });
        return {
          chapterId: 'G1',
          tier: 2,
          title: "Thalès avec soustraction préalable",
          statement: `${figSvg}Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$.\nOn donne $AB = ${trueAb}\\text{ cm}$, $AM = ${trueAm}\\text{ cm}$ et $BC = ${trueBc}\\text{ cm}$.\n**Calculer la longueur $MN$ en cm.**`,
          type: 'exact',
          answer: String(mn),
          hint1: `Applique Thalès : $\\frac{AM}{AB} = \\frac{MN}{BC}$.`,
          solution: `D'après le théorème de Thalès :\n$$\\frac{AM}{AB} = \\frac{MN}{BC} \\implies MN = \\frac{${trueAm} \\times ${trueBc}}{${trueAb}} = ${mn}\\text{ cm}$$`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice([
        'papillon_calc',
        'reciproque_papillon',
        'contraposee_papillon',
        'reciproque_emboite_brevet',
        'contraposee_emboite_brevet'
      ]);
      if (subType === 'papillon_calc') {
        const oa = this.randChoice([2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8]);
        const k = this.randChoice([1.5, 2, 2.5, 3, 3.5, 4]);
        const om = this.randChoice([2, 2.5, 3, 3.5, 4, 5, 6]);
        const ob = +(oa * k).toFixed(2);
        const on = +(om * k).toFixed(2);
        const figSvg = this.buildThalesPapillonSvg({
          O: "O", A: "A", B: "B", C: "C", D: "D",
          par1: "AC", par2: "BD",
          lengths: { OA: oa, OB: ob, OC: om, OD: '?' }
        });
        return {
          chapterId: 'G1',
          tier: 3,
          title: "Thalès en configuration papillon (Droites sécantes)",
          statement: `${figSvg}Les droites $(AB)$ et $(CD)$ sont sécantes en $O$, et $(AC) \\parallel (BD)$.\nOn donne $OA = ${oa}\\text{ cm}$, $OB = ${ob}\\text{ cm}$ et $OC = ${om}\\text{ cm}$.\n**Calculer la longueur $OD$ en cm.**`,
          type: 'exact',
          answer: String(on),
          hint1: `Dans la configuration papillon de sommet $O$ : $\\frac{OA}{OB} = \\frac{OC}{OD}$.`,
          solution: `Les droites $(AB)$ et $(CD)$ sont sécantes en $O$, et $(AC) \\parallel (BD)$.\nD'après le théorème de Thalès :\n$$\\frac{OA}{OB} = \\frac{OC}{OD} \\implies \\frac{${oa}}{${ob}} = \\frac{${om}}{OD}$$\n$$OD = \\frac{${ob} \\times ${om}}{${oa}} = ${on}\\text{ cm}$$`
        };
      } else if (subType === 'reciproque_papillon') {
        const recipPapPairs = [
          { oa: 4, ob: 6, oc: 6, od: 9, rStr: "\\frac{2}{3}" },
          { oa: 3, ob: 7.5, oc: 4, od: 10, rStr: "0{,}4" },
          { oa: 5, ob: 10, oc: 3.5, od: 7, rStr: "0{,}5" },
          { oa: 4, ob: 10, oc: 6, od: 15, rStr: "0{,}4" },
          { oa: 6, ob: 8, oc: 9, od: 12, rStr: "0{,}75" },
          { oa: 2.5, ob: 5, oc: 4, od: 8, rStr: "0{,}5" },
          { oa: 4.5, ob: 9, oc: 3, od: 6, rStr: "0{,}5" }
        ];
        const item = this.randChoice(recipPapPairs);
        const figSvg = this.buildThalesPapillonSvg({
          O: "O", A: "A", B: "B", C: "C", D: "D",
          par1: "AC", par2: "BD",
          lengths: { OA: item.oa, OB: item.ob, OC: item.oc, OD: item.od }
        });
        const correctOpt = "Oui, les droites (AC) et (BD) sont parallèles";
        const wrongOpt = "Non, les droites (AC) et (BD) ne sont pas parallèles";
        const opts = this.shuffle([correctOpt, wrongOpt]);
        return {
          chapterId: 'G1',
          tier: 3,
          title: "Réciproque du théorème de Thalès (Configuration papillon)",
          statement: `${figSvg}Les droites $(AB)$ et $(CD)$ sont sécantes en $O$. Les points $A, O, B$ d'une part et $C, O, D$ d'autre part sont alignés dans cet ordre.\nOn donne $OA = ${item.oa}\\text{ cm}$, $OB = ${item.ob}\\text{ cm}$, $OC = ${item.oc}\\text{ cm}$ et $OD = ${item.od}\\text{ cm}$.\n**Les droites $(AC)$ et $(BD)$ sont-elles parallèles ?**`,
          type: "mcq",
          options: opts,
          answer: correctOpt,
          correctIndex: opts.indexOf(correctOpt),
          hint1: `Calcule séparément $\\frac{OA}{OB} = \\frac{${item.oa}}{${item.ob}}$ et $\\frac{OC}{OD} = \\frac{${item.oc}}{${item.od}}$.`,
          solution: `Les droites $(AB)$ et $(CD)$ sont sécantes en $O$. Les points $A, O, B$ d'une part et $C, O, D$ d'autre part sont alignés dans cet ordre.\n1. D'une part : $$\\frac{OA}{OB} = \\frac{${item.oa}}{${item.ob}} = ${item.rStr}$$\n2. D'autre part : $$\\frac{OC}{OD} = \\frac{${item.oc}}{${item.od}} = ${item.rStr}$$\n3. Comme $\\frac{OA}{OB} = \\frac{OC}{OD}$ et que les points sont alignés dans le même ordre, d'après la **réciproque du théorème de Thalès**, les droites $(AC)$ et $(BD)$ sont **parallèles**.`
        };
      } else if (subType === 'contraposee_papillon') {
        const contraPapPairs = [
          { oa: 4, ob: 9, oc: 5, od: 10, r1: "\\approx 0{,}444", r2: "0{,}5", cp1: "4 \\times 10 = 40", cp2: "9 \\times 5 = 45" },
          { oa: 3, ob: 8, oc: 4, od: 10, r1: "0{,}375", r2: "0{,}4", cp1: "3 \\times 10 = 30", cp2: "8 \\times 4 = 32" },
          { oa: 6, ob: 15, oc: 5, od: 12, r1: "0{,}4", r2: "\\approx 0{,}417", cp1: "6 \\times 12 = 72", cp2: "15 \\times 5 = 75" },
          { oa: 3.5, ob: 8, oc: 4, od: 10, r1: "0{,}4375", r2: "0{,}4", cp1: "3{,}5 \\times 10 = 35", cp2: "8 \\times 4 = 32" },
          { oa: 5, ob: 8, oc: 7, od: 11, r1: "0{,}625", r2: "\\approx 0{,}636", cp1: "5 \\times 11 = 55", cp2: "8 \\times 7 = 56" }
        ];
        const item = this.randChoice(contraPapPairs);
        const figSvg = this.buildThalesPapillonSvg({
          O: "O", A: "A", B: "B", C: "C", D: "D",
          par1: "AC", par2: "BD",
          lengths: { OA: item.oa, OB: item.ob, OC: item.oc, OD: item.od }
        });
        const correctOpt = "Non, les droites (AC) et (BD) ne sont pas parallèles";
        const wrongOpt = "Oui, les droites (AC) et (BD) sont parallèles";
        const opts = this.shuffle([correctOpt, wrongOpt]);
        return {
          chapterId: 'G1',
          tier: 3,
          title: "Contraposée du théorème de Thalès (Configuration papillon)",
          statement: `${figSvg}Les droites $(AB)$ et $(CD)$ sont sécantes en $O$. Les points $A, O, B$ d'une part et $C, O, D$ d'autre part sont alignés dans cet ordre.\nOn donne $OA = ${item.oa}\\text{ cm}$, $OB = ${item.ob}\\text{ cm}$, $OC = ${item.oc}\\text{ cm}$ et $OD = ${item.od}\\text{ cm}$.\n**Les droites $(AC)$ et $(BD)$ sont-elles parallèles ?**`,
          type: "mcq",
          options: opts,
          answer: correctOpt,
          correctIndex: opts.indexOf(correctOpt),
          hint1: `Calcule séparément $\\frac{OA}{OB} = \\frac{${item.oa}}{${item.ob}}$ et $\\frac{OC}{OD} = \\frac{${item.oc}}{${item.od}}$.`,
          solution: `Les droites $(AB)$ et $(CD)$ sont sécantes en $O$. Les points $A, O, B$ d'une part et $C, O, D$ d'autre part sont alignés dans cet ordre.\n1. D'une part : $$\\frac{OA}{OB} = \\frac{${item.oa}}{${item.ob}} = ${item.r1}$$\n2. D'autre part : $$\\frac{OC}{OD} = \\frac{${item.oc}}{${item.od}} = ${item.r2}$$\n*(Vérification par produit en croix : $${item.cp1}$ et $${item.cp2}$ ; les produits en croix sont différents)*.\n3. Comme $\\frac{OA}{OB} \\neq \\frac{OC}{OD}$, d'après la **contraposée du théorème de Thalès**, les droites $(AC)$ et $(BD)$ **ne sont pas parallèles**.`
        };
      } else if (subType === 'reciproque_emboite_brevet') {
        const brevetRecipPairs = [
          { am: 3, mb: 4.5, an: 4, nc: 6, ab: 7.5, ac: 10, rStr: "0{,}4" },
          { am: 2.5, mb: 2.5, an: 3.5, nc: 3.5, ab: 5, ac: 7, rStr: "0{,}5" },
          { am: 4, mb: 6, an: 6, nc: 9, ab: 10, ac: 15, rStr: "0{,}4" },
          { am: 3, mb: 9, an: 2.5, nc: 7.5, ab: 12, ac: 10, rStr: "0{,}25" },
          { am: 4.5, mb: 4.5, an: 3, nc: 3, ab: 9, ac: 6, rStr: "0{,}5" },
          { am: 5, mb: 3, an: 7.5, nc: 4.5, ab: 8, ac: 12, rStr: "0{,}625" }
        ];
        const item = this.randChoice(brevetRecipPairs);
        const figSvg = this.buildThalesEmboiteSvg({
          A: "A", B: "B", C: "C", M: "M", N: "N",
          lengths: { AM: item.am, MB: item.mb, AN: item.an, AC: item.ac }
        });
        const correctOpt = "Oui, les droites (MN) et (BC) sont parallèles";
        const wrongOpt = "Non, les droites (MN) et (BC) ne sont pas parallèles";
        const opts = this.shuffle([correctOpt, wrongOpt]);
        return {
          chapterId: 'G1',
          tier: 3,
          title: "Réciproque de Thalès avec calcul préalable de longueur (Brevet)",
          statement: `${figSvg}Soit un triangle $ABC$ avec $M \\in [AB]$ et $N \\in [AC]$. Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre.\nOn donne $AM = ${item.am}\\text{ cm}$, $MB = ${item.mb}\\text{ cm}$, $AN = ${item.an}\\text{ cm}$ et $AC = ${item.ac}\\text{ cm}$.\n**Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?**`,
          type: "mcq",
          options: opts,
          answer: correctOpt,
          correctIndex: opts.indexOf(correctOpt),
          hint1: `Calcule d'abord la longueur totale $AB = AM + MB = ${item.am} + ${item.mb} = ${item.ab}\\text{ cm}$. Puis compare $\\frac{AM}{AB}$ et $\\frac{AN}{AC}$.`,
          solution: `1. Calcul de la longueur $AB$ : $AB = AM + MB = ${item.am} + ${item.mb} = ${item.ab}\\text{ cm}$.\n2. Les points $A, M, B$ et $A, N, C$ sont alignés dans cet ordre.\n• D'une part : $\\frac{AM}{AB} = \\frac{${item.am}}{${item.ab}} = ${item.rStr}$\n• D'autre part : $\\frac{AN}{AC} = \\frac{${item.an}}{${item.ac}} = ${item.rStr}$\n3. Comme $\\frac{AM}{AB} = \\frac{AN}{AC}$ et que les points sont alignés dans le même ordre, d'après la **réciproque du théorème de Thalès**, les droites $(MN)$ et $(BC)$ sont **parallèles**.`
        };
      } else {
        const brevetContraPairs = [
          { am: 3, mb: 5, an: 4, nc: 6, ab: 8, ac: 10, r1: "0{,}375", r2: "0{,}4", cp1: "3 \\times 10 = 30", cp2: "8 \\times 4 = 32" },
          { am: 4, mb: 5, an: 5, nc: 5, ab: 9, ac: 10, r1: "\\approx 0{,}444", r2: "0{,}5", cp1: "4 \\times 10 = 40", cp2: "9 \\times 5 = 45" },
          { am: 5, mb: 7, an: 4, nc: 6, ab: 12, ac: 10, r1: "\\approx 0{,}417", r2: "0{,}4", cp1: "5 \\times 10 = 50", cp2: "12 \\times 4 = 48" },
          { am: 3.5, mb: 4.5, an: 4, nc: 6, ab: 8, ac: 10, r1: "0{,}4375", r2: "0{,}4", cp1: "3{,}5 \\times 10 = 35", cp2: "8 \\times 4 = 32" }
        ];
        const item = this.randChoice(brevetContraPairs);
        const figSvg = this.buildThalesEmboiteSvg({
          A: "A", B: "B", C: "C", M: "M", N: "N",
          lengths: { AM: item.am, MB: item.mb, AN: item.an, AC: item.ac }
        });
        const correctOpt = "Non, les droites (MN) et (BC) ne sont pas parallèles";
        const wrongOpt = "Oui, les droites (MN) et (BC) sont parallèles";
        const opts = this.shuffle([correctOpt, wrongOpt]);
        return {
          chapterId: 'G1',
          tier: 3,
          title: "Contraposée de Thalès avec calcul préalable de longueur (Brevet)",
          statement: `${figSvg}Soit un triangle $ABC$ avec $M \\in [AB]$ et $N \\in [AC]$. Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont alignés dans cet ordre.\nOn donne $AM = ${item.am}\\text{ cm}$, $MB = ${item.mb}\\text{ cm}$, $AN = ${item.an}\\text{ cm}$ et $AC = ${item.ac}\\text{ cm}$.\n**Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?**`,
          type: "mcq",
          options: opts,
          answer: correctOpt,
          correctIndex: opts.indexOf(correctOpt),
          hint1: `Calcule d'abord $AB = AM + MB = ${item.am} + ${item.mb} = ${item.ab}\\text{ cm}$. Puis compare $\\frac{AM}{AB}$ et $\\frac{AN}{AC}$.`,
          solution: `1. Calcul de la longueur $AB$ : $AB = AM + MB = ${item.am} + ${item.mb} = ${item.ab}\\text{ cm}$.\n2. Les points $A, M, B$ et $A, N, C$ sont alignés dans cet ordre.\n• D'une part : $\\frac{AM}{AB} = \\frac{${item.am}}{${item.ab}} = ${item.r1}$\n• D'autre part : $\\frac{AN}{AC} = \\frac{${item.an}}{${item.ac}} = ${item.r2}$\n*(Produit en croix : $${item.cp1}$ et $${item.cp2}$ ; les produits en croix sont différents)*.\n3. Comme $\\frac{AM}{AB} \\neq \\frac{AN}{AC}$, d'après la **contraposée du théorème de Thalès**, les droites $(MN)$ et $(BC)$ **ne sont pas parallèles**.`
        };
      }
    } else {
      const b = this.randChoice([2, 3, 4]);
      const k = this.randInt(2, 5);
      const c = b * k;
      const a = this.randInt(3, 6);
      const x = a * k;
      const abVal = x + c;
      const acVal = a + b;
      const figSvg = this.buildThalesEmboiteSvg({
        A: "A", B: "B", C: "C", M: "M", N: "N",
        lengths: { AM: 'x', MB: c, AN: a, NC: b }
      });
      return {
        chapterId: 'G1',
        tier: 4,
        title: "Défi Seconde : Thalès algébrique avec inconnue $x$",
        statement: `${figSvg}Dans un triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$.\nOn note $AM = x$. On sait que $MB = ${c}\\text{ cm}$, $AN = ${a}\\text{ cm}$ et $NC = ${b}\\text{ cm}$.\n*(On a donc $AB = x + ${c}$ et $AC = ${a} + ${b} = ${acVal}$)*\n\n**Résoudre l'égalité de Thalès pour trouver la valeur exacte de $x$.**`,
        type: 'exact',
        answer: String(x),
        hint1: `Écris l'égalité de Thalès : $\\frac{AM}{AB} = \\frac{AN}{AC}$, c'est-à-dire $\\frac{x}{x + ${c}} = \\frac{${a}}{${acVal}}$. Fais le produit en croix pour former une équation en $x$.`,
        hint2: `Produit en croix : $${acVal} \\times x = ${a} \\times (x + ${c}) \\implies ${acVal}x = ${a}x + ${a*c}$. Soustrais $${a}x$.`,
        solution: `D'après le théorème de Thalès :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} \\implies \\frac{x}{x + ${c}} = \\frac{${a}}{${acVal}}$$\nProduit en croix :\n$$${acVal} \\times x = ${a}(x + ${c})$$\n$$${acVal}x = ${a}x + ${a*c}$$\n$$${acVal}x - ${a}x = ${a*c}$$\n$$${b}x = ${a*c} \\implies x = \\frac{${a*c}}{${b}} = ${x}\\text{ cm}$$`
      };
    }
  },
_h3b_thRatio() {
    const [p, q] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8], [3, 10], [7, 10]]);
    return { p, q };
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const fr = (n, d) => `\\dfrac{${n}}{${d}}`;
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_G1() {
      const AM = rnd(2, 5), MB = rnd(2, 6, [AM]), k = rnd(1, 3), AB = AM + MB, BC = AB * k, MN = AM * k;
      return {
        type: 'relations', sujet: 'théorème de Thalès', intro: `$M$ est sur $[AB]$, $N$ est sur $[AC]$ et $(MN)$ est parallèle à $(BC)$. On sait que $AM = ${AM}$ cm, $MB = ${MB}$ cm et $BC = ${BC}$ cm. ${nom()} calcule $MN$.`, fausse: 2, v: { AM, MB, AB, BC, MN },
        lignes: ['$\\dfrac{AM}{AB} = \\dfrac{MN}{BC}$', `$${fr(AM, MB)} = ${fr('MN', BC)}$`, `$MN = ${G.formatFraction(AM * BC, MB)}$`],
        pourquoi: `Le rapport utilise le côté entier : $AB = ${AM} + ${MB} = ${AB}$ cm, et non $MB$.`,
        correction: `$${fr(AM, AB)} = ${fr('MN', BC)}$, donc $MN = ${fr(`${AM} \\times ${BC}`, AB)} = ${MN}$ cm.`,
        demande: 'Combien mesure $MN$, en centimètres ?', reponse: MN, cible: 'MN',
        indice: 'Vérifie que chaque lettre a été remplacée par la bonne longueur.', indice2: 'Les longueurs du triangle $ABC$ partent du sommet commun $A$.'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const ordre = (o) => {
    const n = o.etapes.length, place = [...Array(n).keys()];
    do { for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i));
    const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
    const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
    return {
      type: 'exact', title: o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`,
      skill: o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement',
      statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} ${o.code ? 'lignes' : 'étapes'} ?**\n\n*Écrire les ${n} lettres à la suite, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
      answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
      hint1: o.indice || 'Cherche d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
      hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
      solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
    };
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
methode_G1(tier) {
      if (tier < 2 || tier > 3) return null;
      const k = rnd(2, 4), am = rnd(2, 6), an = rnd(3, 7, [am]), ab = am * k, ac = an * k;
      return ordre({
        redaction: true, sujet: `Le point $M$ est sur le segment $[AB]$, le point $N$ est sur le segment $[AC]$, et $(MN) \\parallel (BC)$. On donne $AM = ${am}$, $AB = ${ab}$ et $AN = ${an}$ (en cm). On veut calculer $AC$. Les étapes sont mélangées.`,
        etapes: ['Les droites $(MB)$ et $(NC)$ se coupent en $A$ et les droites $(MN)$ et $(BC)$ sont parallèles.', 'Ces deux conditions permettent d\'appliquer le théorème de Thalès : $\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$.', `On garde les deux premiers rapports et on remplace les longueurs connues : $\\dfrac{${am}}{${ab}} = \\dfrac{${an}}{AC}$.`, `On utilise l'égalité des produits en croix : $AC = \\dfrac{${an} \\times ${ab}}{${am}}$.`, `La longueur $AC$ est donc égale à $${ac}$ cm.`],
        retenir: 'On vérifie les conditions du théorème avant d\'écrire les rapports, et on n\'utilise ensuite que ceux qui contiennent des longueurs connues.'
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G1"] = "16bca6";
