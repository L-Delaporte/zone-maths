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
renderTrigFigure(opts = {}) {
    const gf = (typeof window !== 'undefined' && window.GeometryFigures) || (typeof GeometryFigures !== 'undefined' ? GeometryFigures : null);
    if (gf && typeof gf.drawTrigTriangle === 'function') {
      return gf.drawTrigTriangle(opts);
    }
    return '';
  },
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
generate4G2(tier = 1, mastery = 0) {
    return this._h4_run('4G2', tier, mastery);
  },
_h4_svgTri(V, extra = [], segs = [], marks = []) {
    const u = 26, X = x => 14 + x * u, Y = y => 14 + (7 - y) * u;
    let s = `<svg viewBox="0 0 ${28 + 10 * u} ${28 + 7 * u}" width="300" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figure">`;
    s += `<polygon points="${V.map(p => `${X(p.x)},${Y(p.y)}`).join(' ')}" fill="rgba(37,99,235,0.06)" stroke="#2563eb" stroke-width="2"/>`;
    for (const [a, b, dash] of segs) s += `<line x1="${X(a.x)}" y1="${Y(a.y)}" x2="${X(b.x)}" y2="${Y(b.y)}" stroke="#dc2626" stroke-width="2"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
    for (const m of marks) s += `<text x="${X(m.x)}" y="${Y(m.y)}" font-size="13" fill="#475569" text-anchor="middle">${m.t}</text>`;
    const cx = V.reduce((a, p) => a + p.x, 0) / V.length, cy = V.reduce((a, p) => a + p.y, 0) / V.length;
    for (const p of [...V, ...extra]) {
      const dx = p.x - cx, dy = p.y - cy, L = Math.hypot(dx, dy) || 1;
      s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3" fill="#0f172a"/><text x="${X(p.x) + 13 * dx / L}" y="${Y(p.y) - 13 * dy / L + 5}" font-size="14" font-weight="bold" text-anchor="middle" fill="#0f172a">${p.n}</text>`;
    }
    return s + '</svg>';
  },
_h4_base4G2(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const vtype = this.randChoice(['hyp_to_radius', 'radius_to_hyp', 'circumcenter_hyp']);
      if (vtype === 'hyp_to_radius') {
        const hyp = this.randInt(5, 15) * 2;
        return {
          chapterId: '4G2',
          tier: 1,
          title: "Rayon du cercle circonscrit (4ème)",
          statement: `Un triangle rectangle a une hypoténuse de longueur $${hyp}\\text{ cm}$.\n**Quel est le rayon de son cercle circonscrit en cm ?**`,
          type: "exact",
          answer: String(hyp / 2),
          hint1: "Dans un triangle rectangle, l'hypoténuse est un diamètre du cercle circonscrit. Le rayon vaut la moitié de l'hypoténuse.",
          solution: `$$R = \\frac{\\text{Hypoténuse}}{2} = \\frac{${hyp}}{2} = ${hyp / 2}\\text{ cm}$$`
        };
      } else if (vtype === 'radius_to_hyp') {
        const r = this.randChoice([3, 4, 5, 6, 7, 8, 9, 10]);
        const hyp = r * 2;
        return {
          chapterId: '4G2',
          tier: 1,
          title: "Longueur de l'hypoténuse via le cercle circonscrit (4ème)",
          statement: `Le cercle circonscrit à un triangle rectangle a un rayon $R = ${r}\\text{ cm}$.\n**Quelle est la longueur de l'hypoténuse de ce triangle en cm ?**`,
          type: "exact",
          answer: String(hyp),
          hint1: "L'hypoténuse est le diamètre du cercle circonscrit ($D = 2 \\times R$).",
          solution: `$$\\text{Hypoténuse} = 2 \\times R = 2 \\times ${r} = ${hyp}\\text{ cm}$$`
        };
      } else {
        const [X, Y, Z] = this.shuffle('ABCDEFGHIJKLMNPRSTUV'.split('')).slice(0, 3);
        const generic = this.randInt(0, 2) === 0;
        const ansT = generic ? "Au milieu de l'hypoténuse" : `Le milieu du segment $[${Y}${Z}]$`;
        const opts = this.shuffle(generic ? [
          ansT,
          "À l'intérieur du triangle sans être sur un côté",
          "Sur le sommet de l'angle droit",
          "Au milieu d'un des côtés de l'angle droit"
        ] : [ansT, `Le milieu du segment $[${X}${Y}]$`, `Le point $${X}$`, `Le milieu du segment $[${X}${Z}]$`]);
        return {
          chapterId: '4G2',
          tier: 1,
          title: "Position du centre du cercle circonscrit (4ème)",
          statement: generic ? `Dans un triangle rectangle, où est situé le centre de son cercle circonscrit ?`
            : `Le triangle $${X}${Y}${Z}$ est rectangle en $${X}$. **Quel est le centre de son cercle circonscrit ?**`,
          type: "mcq",
          options: opts,
          answer: ansT,
          correctIndex: opts.indexOf(ansT),
          hint1: "L'hypoténuse est un diamètre du cercle circonscrit.",
          solution: generic ? "Dans tout triangle rectangle, le centre du cercle circonscrit est exactement situé au milieu de son hypoténuse."
            : `Le triangle est rectangle en $${X}$, donc son hypoténuse est $[${Y}${Z}]$ (le côté opposé à l'angle droit).\nDans un triangle rectangle, le centre du cercle circonscrit est le milieu de l'hypoténuse : c'est le **milieu de $[${Y}${Z}]$**.`
        };
      }
    } else if (t === 2) {
      const vtype = this.randChoice(['median_len', 'reciprocal_median', 'distance_vertices']);
      if (vtype === 'median_len') {
        const hyp = this.randInt(5, 14) * 2;
        const triName = this.randChoice([
          { t: "ABC", right: "A", hyp: "BC" },
          { t: "EFG", right: "E", hyp: "FG" },
          { t: "MNP", right: "M", hyp: "NP" }
        ]);
        return {
          chapterId: '4G2',
          tier: 2,
          title: "Médiane issue de l'angle droit (4ème)",
          statement: `Dans un triangle $${triName.t}$ rectangle en $${triName.right}$, l'hypoténuse $[${triName.hyp}]$ mesure $${hyp}\\text{ cm}$.\n**Quelle est la longueur de la médiane issue de $${triName.right}$ en cm ?**`,
          type: "exact",
          answer: String(hyp / 2),
          hint1: "Dans un triangle rectangle, la médiane relative à l'hypoténuse mesure la moitié de l'hypoténuse.",
          solution: `$$m = \\frac{${triName.hyp}}{2} = \\frac{${hyp}}{2} = ${hyp / 2}\\text{ cm}$$`
        };
      } else if (vtype === 'reciprocal_median') {
        const m = this.randInt(4, 10);
        const bc = m * 2;
        const opts = this.shuffle([
          "Il est rectangle en A",
          "Il est équilatéral",
          "Il est isocèle en B",
          "On ne peut pas savoir"
        ]);
        return {
          chapterId: '4G2',
          tier: 2,
          title: "Réciproque de la médiane (4ème)",
          statement: `Dans un triangle $ABC$, $M$ est le milieu de $[BC]$. On mesure $BC = ${bc}\\text{ cm}$ et $AM = ${m}\\text{ cm}$.\n**Que peut-on affirmer sur la nature du triangle $ABC$ ?**`,
          type: "mcq",
          options: opts,
          answer: "Il est rectangle en A",
          correctIndex: opts.indexOf("Il est rectangle en A"),
          hint1: "Si dans un triangle, la médiane relative à un côté mesure la moitié de ce côté, alors ce triangle est rectangle.",
          solution: `On a $AM = ${m}\\text{ cm}$ et $\\frac{BC}{2} = \\frac{${bc}}{2} = ${m}\\text{ cm}$ : la médiane issue de $A$ mesure la moitié du côté opposé.\nD'après la réciproque de la propriété de la médiane, le triangle $ABC$ est rectangle en $A$ (en effet, $MA = MB = MC$, donc $A$ est sur le cercle de diamètre $[BC]$).`
        };
      } else {
        const r = this.randInt(4, 12);
        return {
          chapterId: '4G2',
          tier: 2,
          title: "Distance du centre du cercle aux sommets (4ème)",
          statement: `Dans un triangle $ABC$ rectangle en $A$, l'hypoténuse mesure $BC = ${r * 2}\\text{ cm}$ et $O$ est le milieu de $[BC]$.\n**Quelle est la distance $OA$ en cm ?**`,
          type: "exact",
          answer: String(r),
          hint1: "$O$ est le centre du cercle circonscrit, donc $OA = OB = OC = R$.",
          solution: `$$OA = \\frac{BC}{2} = \\frac{${r * 2}}{2} = ${r}\\text{ cm}$$`
        };
      }
    } else if (t === 3) {
      const vtype = this.randChoice(['midsegment_direct', 'midsegment_reciprocal', 'midsegment_perim']);
      if (vtype === 'midsegment_direct') {
        const bc = this.randInt(6, 18) * 2;
        return {
          chapterId: '4G2',
          tier: 3,
          title: "Théorème de la droite des milieux (4ème)",
          statement: `Dans un triangle $ABC$, $I$ et $J$ sont les milieux respectifs de $[AB]$ et $[AC]$. Sachant que $BC = ${bc}\\text{ cm}$, calculer la longueur $IJ$ en cm :`,
          type: "exact",
          answer: String(bc / 2),
          hint1: "D'après le théorème de la droite des milieux, la longueur du segment joignant les milieux de deux côtés est égale à la moitié de la longueur du troisième côté.",
          solution: `$$IJ = \\frac{BC}{2} = \\frac{${bc}}{2} = ${bc / 2}\\text{ cm}$$`
        };
      } else if (vtype === 'midsegment_reciprocal') {
        const ij = this.randInt(4, 15);
        const bc = ij * 2;
        return {
          chapterId: '4G2',
          tier: 3,
          title: "Calcul du troisième côté via les milieux (4ème)",
          statement: `Dans un triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ est le milieu de $[AC]$. On sait que $IJ = ${ij}\\text{ cm}$.\n**Quelle est la longueur de la base $BC$ en cm ?**`,
          type: "exact",
          answer: String(bc),
          hint1: "D'après le théorème de la droite des milieux : $BC = 2 \\times IJ$.",
          solution: `$$BC = 2 \\times IJ = 2 \\times ${ij} = ${bc}\\text{ cm}$$`
        };
      } else {
        const pGrand = this.randInt(12, 25) * 2;
        return {
          chapterId: '4G2',
          tier: 3,
          title: "Périmètre et droite des milieux (4ème)",
          statement: `Un triangle $ABC$ a un périmètre de $${pGrand}\\text{ cm}$. On relie les milieux de ses trois côtés pour former un petit triangle.\n**Quel est le périmètre de ce petit triangle en cm ?**`,
          type: "exact",
          answer: String(pGrand / 2),
          hint1: "Chaque côté du petit triangle mesure la moitié du côté correspondant du grand triangle.",
          solution: `$$P_{\\text{petit}} = \\frac{P_{\\text{grand}}}{2} = \\frac{${pGrand}}{2} = ${pGrand / 2}\\text{ cm}$$`
        };
      }
    } else {
      const vtype = this.randChoice(['semicircle_right', 'complementary_angles']);
      if (vtype === 'semicircle_right') {
        const tri = this.randChoice([
          { name: "MNP", d1: "M", d2: "N", opp: "P" },
          { name: "ABC", d1: "A", d2: "B", opp: "C" },
          { name: "EFG", d1: "E", d2: "G", opp: "F" },
          { name: "RST", d1: "S", d2: "T", opp: "R" }
        ]);
        const correct = `Il est rectangle en ${tri.opp}`;
        const wrong1 = `Il est rectangle en ${tri.d1}`;
        const wrong2 = "Il est équilatéral";
        const wrong3 = `Il est isocèle en ${tri.d2}`;
        const opts = this.shuffle([correct, wrong1, wrong2, wrong3]);
        return {
          chapterId: '4G2',
          tier: 4,
          title: "Défi : Triangle inscrit dans un demi-cercle (4ème)",
          statement: `Un triangle $${tri.name}$ est inscrit dans un cercle ayant pour diamètre le côté $[${tri.d1}${tri.d2}]$.\n**Que peut-on affirmer sur la nature du triangle $${tri.name}$ ?**`,
          type: "mcq",
          options: opts,
          answer: correct,
          correctIndex: opts.indexOf(correct),
          hint1: `Le côté $[${tri.d1}${tri.d2}]$ est un diamètre du cercle circonscrit. Le sommet opposé est $${tri.opp}$.`,
          solution: `Si un triangle est inscrit dans un cercle ayant pour diamètre l'un de ses côtés, alors il est rectangle au sommet opposé (en $${tri.opp}$).`
        };
      } else {
        const angleAigu = this.randInt(20, 70);
        const secondAngle = 90 - angleAigu;
        return {
          chapterId: '4G2',
          tier: 4,
          title: "Défi : Angles d'un triangle inscrit (4ème)",
          statement: `Un triangle $ABC$ est inscrit dans un cercle dont un diamètre est $[BC]$. L'angle $\\widehat{ABC}$ mesure $${angleAigu}^\\circ$.\n**Quelle est la mesure de l'angle $\\widehat{ACB}$ en degrés ?**`,
          type: "exact",
          answer: String(secondAngle),
          hint1: "Le triangle $ABC$ est rectangle en $A$ (car $[BC]$ est un diamètre). La somme des deux angles aigus vaut $90^\\circ$.",
          solution: `1. $[BC]$ étant un diamètre, le triangle $ABC$ est rectangle en $A$ (donc $\\widehat{BAC} = 90^\\circ$).\n2. Dans un triangle rectangle, les deux angles aigus sont complémentaires :\n$$\\widehat{ACB} = 90^\\circ - ${angleAigu}^\\circ = ${secondAngle}^\\circ$$`
        };
      }
    }
  },
_h4_fams4G2(t) {
    const Q = o => this._h4_Q('4G2', t, o);
    const fd = v => this.formatDecimal(v);
    const MIL = '**Théorème de la droite des milieux** : dans un triangle, si une droite passe par les milieux de deux côtés, alors elle est parallèle au troisième côté, et le segment qui joint ces deux milieux mesure la moitié du troisième côté.';
    const MIL3 = '**Propriété** : dans un triangle, si une droite passe par le milieu d\'un côté et est parallèle à un deuxième côté, alors elle coupe le troisième côté en son milieu.';
    const CERC = '**Cercle circonscrit à un triangle rectangle** : son centre est le milieu de l\'hypoténuse et son rayon est la moitié de l\'hypoténuse (l\'hypoténuse est un diamètre).';
    const A = { n: 'A', x: 3.2, y: 6.4 }, B = { n: 'B', x: 0.4, y: 0.6 }, C = { n: 'C', x: 9.4, y: 0.6 };
    const mid = (p, q, n) => ({ n, x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 });
    const figIJ = () => { const I = mid(A, B, 'I'), J = mid(A, C, 'J'); return this._h4_svgTri([A, B, C], [I, J], [[I, J]]); };
    const ft = v => this.formatDecimal(v, { text: true });
    const r4 = v => Math.round(v * 1e4) / 1e4;
    const thL = () => {
      const [S, B, C, M, N] = this.randChoice([['A', 'B', 'C', 'M', 'N'], ['A', 'B', 'C', 'D', 'E'], ['R', 'S', 'T', 'U', 'V'], ['E', 'F', 'G', 'K', 'L'], ['O', 'P', 'Q', 'I', 'J']]);
      return { S, B, C, M, N, SM: S + M, SB: S + B, SN: S + N, SC: S + C, MN: M + N, BC: B + C, MB: M + B, NC: N + C, tri: S + B + C };
    };
    const thFig = (L, lengths) => this.buildThalesEmboiteSvg({ A: L.S, B: L.B, C: L.C, M: L.M, N: L.N, lengths });
    const thHyp = L => `Dans le triangle $${L.tri}$, le point $${L.M}$ appartient au côté $[${L.SB}]$ et le point $${L.N}$ au côté $[${L.SC}]$`;
    const thSit = L => `Dans le triangle $${L.tri}$, $${L.M} \\in [${L.SB}]$, $${L.N} \\in [${L.SC}]$`;
    const thDr = L => `$(${L.MN})$ et $(${L.BC})$`;
    const thPar = L => `$(${L.MN}) \\parallel (${L.BC})$`;
    const thQ1 = L => `\\frac{${L.SM}}{${L.SB}}`, thQ2 = L => `\\frac{${L.SN}}{${L.SC}}`, thQ3 = L => `\\frac{${L.MN}}{${L.BC}}`;
    const thRap = L => `$$${thQ1(L)} = ${thQ2(L)} = ${thQ3(L)}$$`;
    const THD = L => `**Théorème de Thalès** : dans le triangle $${L.tri}$, si $${L.M} \\in [${L.SB}]$, $${L.N} \\in [${L.SC}]$ et $(${L.MN}) \\parallel (${L.BC})$, alors $${thQ1(L)} = ${thQ2(L)} = ${thQ3(L)}$.`;
    const THR = L => `**Réciproque du théorème de Thalès** : dans le triangle $${L.tri}$, si $${L.M} \\in [${L.SB}]$, $${L.N} \\in [${L.SC}]$ et $${thQ1(L)} = ${thQ2(L)}$, alors $(${L.MN}) \\parallel (${L.BC})$. Si ces deux quotients sont différents, les droites ne sont pas parallèles.`;
    const thNon = L => `Les deux quotients sont différents. Or, si les droites ${thDr(L)} étaient parallèles, le théorème de Thalès donnerait l'égalité de ces quotients. Donc elles **ne sont pas parallèles**.`;
    const thOui = L => `Les deux quotients sont égaux, avec $${L.M} \\in [${L.SB}]$ et $${L.N} \\in [${L.SC}]$. D'après la réciproque du théorème de Thalès, ${thPar(L)} : les droites sont **parallèles**.`;
    const qf = (n, d) => `\\frac{${fd(n)}}{${fd(d)}}`;
    const qSimp = (n, d) => { const s = this._h4_fr(n, d), raw = qf(n, d); return s === raw ? raw : `${raw} = ${s}`; };
    const pFin = (a, b, d, res) => `\\frac{${fd(a)} \\times ${fd(b)}}{${fd(d)}} = \\frac{${fd(r4(a * b))}}{${fd(d)}} = ${fd(res)}`;
    const THAL_R = [[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]];
    const THAL_U = [1.5, 2, 2.5, 3, 4, 5, 6];
    const NSP_MN = L => `On ne peut pas conclure sans connaître $${L.MN}$ et $${L.BC}$`;
    const egL = () => {
      const [p, q] = this.randChoice([['ABC', 'DEF'], ['MNP', 'RST'], ['EFG', 'IJK'], ['KLM', 'UVW']]);
      return { a: p.split(''), b: this.shuffle(q.split('')) };
    };
    const egS = (T1, i, j) => `${T1[i]}${T1[j]}`;
    const egA = (T1, i) => `\\widehat{${T1[(i + 1) % 3]}${T1[i]}${T1[(i + 2) % 3]}}`;
    const egSeg = (L, i, j) => `$${egS(L.a, i, j)} = ${egS(L.b, i, j)}$`;
    const egAng = (L, i) => `$${egA(L.a, i)} = ${egA(L.b, i)}$`;
    const egTris = L => `$${L.a.join('')}$ et $${L.b.join('')}$`;
    const egTri = () => { let s; do { s = [this.randInt(4, 15), this.randInt(4, 15), this.randInt(4, 15)]; } while (new Set(s).size < 3 || 2 * Math.max(...s) >= s[0] + s[1] + s[2]); return s; };
    const EGCAS = '**Cas d\'égalité** : deux triangles sont égaux s\'ils ont trois côtés respectivement égaux, ou un angle égal compris entre deux côtés respectivement égaux, ou un côté égal compris entre deux angles respectivement égaux.';
    const EGT = { ccc: 'Le cas des trois côtés', cac: 'Le cas de l\'angle compris entre deux côtés', aca: 'Le cas du côté compris entre deux angles' };
    const EGO = { ccc: 'Oui, d\'après le cas des trois côtés', cac: 'Oui, d\'après le cas de l\'angle compris entre deux côtés', aca: 'Oui, d\'après le cas du côté compris entre deux angles', non: 'Non, ces données ne permettent pas de l\'affirmer' };
    const egData = (L, kind) => {
      const i = this.randInt(0, 2), j = (i + 1) % 3, k = (i + 2) % 3;
      const list = kind === 'ccc' ? [egSeg(L, i, j), egSeg(L, j, k), egSeg(L, i, k)]
        : kind === 'cac' ? [egSeg(L, i, j), egSeg(L, i, k), egAng(L, i)]
          : kind === 'aca' ? [egSeg(L, j, k), egAng(L, j), egAng(L, k)]
            : kind === 'ssa' ? [egSeg(L, i, j), egSeg(L, j, k), egAng(L, i)]
              : [egAng(L, i), egAng(L, j), egAng(L, k)];
      return { i, j, k, txt: this.shuffle(list).join(' ; ') };
    };
    const egPourquoi = (L, kind, d) => {
      const { i, j, k } = d;
      if (kind === 'ccc') return 'Les données portent sur les trois côtés : ils sont respectivement de même longueur.\n**Conclusion :** les triangles sont égaux d\'après le cas des trois côtés.';
      if (kind === 'cac') return `Les côtés égaux $[${egS(L.a, i, j)}]$ et $[${egS(L.a, i, k)}]$ ont pour extrémité commune $${L.a[i]}$ : l'angle de sommet $${L.a[i]}$ est bien compris entre eux.\n**Conclusion :** les triangles sont égaux d'après le cas de l'angle compris entre deux côtés.`;
      if (kind === 'aca') return `Les angles égaux ont pour sommets $${L.a[j]}$ et $${L.a[k]}$, les extrémités du côté $[${egS(L.a, j, k)}]$ : ce côté est bien compris entre eux.\n**Conclusion :** les triangles sont égaux d'après le cas du côté compris entre deux angles.`;
      if (kind === 'ssa') return `L'angle donné a pour sommet $${L.a[i]}$, alors que les côtés donnés $[${egS(L.a, i, j)}]$ et $[${egS(L.a, j, k)}]$ ont pour extrémité commune $${L.a[j]}$ : l'angle **n'est pas compris** entre ces côtés. Aucun cas d'égalité ne s'applique.\n**Conclusion :** ces données ne permettent pas d'affirmer que les triangles sont égaux.`;
      return 'Trois angles de même mesure ne suffisent pas : un triangle et son agrandissement ont les mêmes angles sans être superposables.\n**Conclusion :** ces données ne permettent pas d\'affirmer que les triangles sont égaux.';
    };
    const T = {
      1: [
        () => {
          const L = egL(), kind = this.randChoice(['ccc', 'cac', 'aca']), d = egData(L, kind);
          return this._h4_mcq('4G2', t, {
            title: 'Cas d\'égalité : reconnaître le bon cas',
            statement: `Les triangles ${egTris(L)} vérifient : ${d.txt}.\n**Quel cas d'égalité permet d'affirmer que ces deux triangles sont égaux ?**`,
            hint1: 'Compte d\'abord les côtés et les angles cités, puis regarde si l\'angle (ou le côté) est encadré par les deux autres éléments.',
            hint2: EGCAS,
            solution: egPourquoi(L, kind, d),
            _v: { k: '4G2.egCas', kind }
          }, EGT[kind], [...Object.keys(EGT).filter(x => x !== kind).map(x => EGT[x]), 'Aucun cas d\'égalité ne s\'applique']);
        },
        () => {
          const L = egL(), s = egTri(), r = this.randInt(0, 2), pairs = [[0, 1], [1, 2], [0, 2]], [x, y] = pairs[r];
          return Q({
            title: 'Triangles égaux : côté homologue',
            statement: `Les triangles ${egTris(L)} sont égaux, écrits dans l'ordre des sommets homologues. On donne $${egS(L.a, 0, 1)} = ${s[0]}$ cm, $${egS(L.a, 1, 2)} = ${s[1]}$ cm et $${egS(L.a, 0, 2)} = ${s[2]}$ cm.\n**Combien mesure le côté $[${egS(L.b, x, y)}]$ (en cm) ?**`,
            answer: String(s[r]),
            hint1: 'Deux triangles égaux ont leurs côtés homologues de même longueur : associe d\'abord les sommets dans l\'ordre où les triangles sont écrits.',
            hint2: `$${L.b[x]}$ est l'homologue de $${L.a[x]}$ et $${L.b[y]}$ est l'homologue de $${L.a[y]}$. Cherche le côté du premier triangle qui joint ces deux sommets.`,
            solution: `Les triangles sont écrits dans l'ordre des sommets homologues : $${L.a[x]}$ correspond à $${L.b[x]}$ et $${L.a[y]}$ à $${L.b[y]}$.\nLe côté $[${egS(L.b, x, y)}]$ est donc l'homologue de $[${egS(L.a, x, y)}]$ : ils ont la même longueur.\n**Conclusion :** $${egS(L.b, x, y)} = ${s[r]}$ cm.`,
            _v: { k: '4G2.egCote', val: s[r] }
          });
        },
        () => {
          const bc = this.randInt(3, 30) * 2 + this.randChoice([0, 1]);
          const ij = bc / 2;
          return Q({
            title: 'Segment joignant les milieux de deux côtés',
            statement: `${figIJ()}Dans le triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ est le milieu de $[AC]$. On sait que $BC = ${bc}$ cm.\n**Calculer la longueur $IJ$ (en cm).**`,
            answer: String(ij),
            hint1: 'Le segment $[IJ]$ relie les milieux de deux côtés du triangle : à quel côté est-il associé, et dans quel rapport ?',
            hint2: MIL,
            solution: `Dans le triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ celui de $[AC]$. D'après le théorème de la droite des milieux :\n$$IJ = \\frac{BC}{2} = \\frac{${bc}}{2} = ${fd(ij)}$$\n**Conclusion :** $IJ = ${fd(ij)}$ cm.`,
            _v: { k: '4G2.ij', bc }
          });
        },
        () => {
          const L = thL(), [p, q] = this.randChoice(THAL_R), k = this.randInt(1, 6), z = this.randInt(2, 9);
          const sm = p * k, sb = q * k, bc = q * z, mn = p * z;
          return Q({
            title: 'Théorème de Thalès : longueur du segment parallèle',
            statement: `${thFig(L, { AM: ft(sm), AB: ft(sb), BC: ft(bc), MN: '?' })}${thHyp(L)}. Les droites ${thDr(L)} sont parallèles. On donne $${L.SM} = ${sm}$ cm, $${L.SB} = ${sb}$ cm et $${L.BC} = ${bc}$ cm.\n**Calculer la longueur $${L.MN}$ (en cm).**`,
            answer: String(mn),
            hint1: `Les droites ${thDr(L)} sont parallèles : écris les trois quotients égaux du théorème de Thalès, puis garde les deux qui contiennent $${L.MN}$ et des longueurs connues.`,
            hint2: `${THD(L)} Ici, $${qf(sm, sb)} = \\frac{${L.MN}}{${bc}}$ : termine avec un produit en croix.`,
            solution: `${thSit(L)} et ${thPar(L)}. D'après le théorème de Thalès :\n${thRap(L)}\nOn garde les deux quotients utiles : $${qf(sm, sb)} = \\frac{${L.MN}}{${bc}}$.\nPar produit en croix : $${L.MN} = ${pFin(sm, bc, sb, mn)}$.\n**Conclusion :** $${L.MN} = ${mn}$ cm.`,
            _v: { k: '4G2.thMN', sm, sb, bc }
          });
        },
        () => {
          const L = thL(), yes = this.randInt(0, 1) === 1, [p, q] = this.randChoice(THAL_R);
          const [k, j] = this.shuffle([2, 3, 4, 5, 6]).slice(0, 2);
          const sm = p * k, sb = q * k, sc = q * j;
          let sn = p * j;
          if (!yes) {
            const ecart = sc - (sb - sm);
            sn = (this.randInt(0, 1) === 1 && ecart > 0) ? ecart : sn + this.randChoice([-1, 1]);
          }
          const OUI = `Oui, car $${thQ1(L)} = ${thQ2(L)}$`, NON = `Non, car $${thQ1(L)} \\neq ${thQ2(L)}$`;
          return this._h4_mcq('4G2', t, {
            title: 'Réciproque de Thalès : les droites sont-elles parallèles ?',
            statement: `${thFig(L, { AM: ft(sm), AB: ft(sb), AN: ft(sn), AC: ft(sc) })}${thHyp(L)}. On donne $${L.SM} = ${sm}$ cm, $${L.SB} = ${sb}$ cm, $${L.SN} = ${sn}$ cm et $${L.SC} = ${sc}$ cm. La figure n'est pas à l'échelle.\n**Les droites ${thDr(L)} sont-elles parallèles ?**`,
            hint1: `Calcule séparément $${thQ1(L)}$ et $${thQ2(L)}$, par exemple sous forme de fractions simplifiées, puis compare-les.`,
            hint2: `${THR(L)} Ici, compare $${qf(sm, sb)}$ et $${qf(sn, sc)}$.`,
            solution: `On calcule séparément les deux quotients :\n$$${thQ1(L)} = ${qSimp(sm, sb)} \\quad \\text{et} \\quad ${thQ2(L)} = ${qSimp(sn, sc)}$$\n${yes ? thOui(L) : thNon(L)}`,
            _v: { k: '4G2.recQ', sm, sb, sn, sc, oui: OUI, non: NON }
          }, yes ? OUI : NON, [yes ? NON : OUI, NSP_MN(L), 'On ne peut pas conclure sans mesurer des angles']);
        }
      ],
      2: [
        () => {
          const L = egL(), kind = this.randChoice(['ccc', 'cac', 'aca', 'ssa', 'aaa']), d = egData(L, kind);
          const key = (kind === 'ssa' || kind === 'aaa') ? 'non' : kind;
          return this._h4_mcq('4G2', t, {
            title: 'Cas d\'égalité : les données suffisent-elles ?',
            statement: `Les triangles ${egTris(L)} vérifient : ${d.txt}.\n**Peut-on affirmer que ces deux triangles sont égaux ?**`,
            hint1: 'Repère combien de côtés et d\'angles sont cités, puis, s\'il y a un angle et deux côtés, vérifie que le sommet de l\'angle est l\'extrémité commune de ces côtés.',
            hint2: EGCAS,
            solution: egPourquoi(L, kind, d),
            _v: { k: '4G2.egSuff', kind }
          }, EGO[key], Object.keys(EGO).filter(x => x !== key).map(x => EGO[x]));
        },
        () => {
          const L = egL(), s = egTri(), i = this.randInt(0, 2), j = (i + 1) % 3, k = (i + 2) % 3, askJ = this.randChoice([true, false]);
          const ask = askJ ? [j, k] : [i, k], val = askJ ? s[1] : s[2];
          return Q({
            title: 'Triangles égaux : démontrer, puis en déduire un côté',
            statement: `Les triangles ${egTris(L)} vérifient : ${egSeg(L, i, j)}, ${egAng(L, i)} et ${egAng(L, j)}. De plus, $${egS(L.a, i, j)} = ${s[0]}$ cm, $${egS(L.a, j, k)} = ${s[1]}$ cm et $${egS(L.a, i, k)} = ${s[2]}$ cm.\n**Combien mesure le côté $[${egS(L.b, ask[0], ask[1])}]$ (en cm) ?**`,
            answer: String(val),
            hint1: 'Commence par démontrer que les deux triangles sont égaux à l\'aide d\'un cas d\'égalité. Quel côté est encadré par les deux angles cités ?',
            hint2: `Le côté $[${egS(L.a, i, j)}]$ est compris entre les angles de sommets $${L.a[i]}$ et $${L.a[j]}$. Une fois l'égalité établie, le côté cherché est l'homologue de $[${egS(L.a, ask[0], ask[1])}]$.`,
            solution: `**Étape 1.** On a ${egSeg(L, i, j)}, et ce côté est compris entre deux angles respectivement de même mesure. D'après le cas du côté compris entre deux angles, les triangles sont égaux.\n**Étape 2.** Les côtés homologues ont la même longueur : $${egS(L.b, ask[0], ask[1])} = ${egS(L.a, ask[0], ask[1])}$.\n**Conclusion :** $${egS(L.b, ask[0], ask[1])} = ${val}$ cm.`,
            _v: { k: '4G2.egCote', val }
          });
        },
        () => {
          const good = 'Elles sont parallèles';
          return this._h4_mcq('4G2', t, {
            title: 'Droite des milieux et parallélisme',
            statement: `${figIJ()}Dans le triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ est le milieu de $[AC]$.\n**Que peut-on affirmer des droites $(IJ)$ et $(BC)$ ?**`,
            hint1: 'La droite $(IJ)$ passe par les milieux de deux côtés du triangle : quelle propriété du cours parle exactement de cette situation ?',
            hint2: '**Théorème de la droite des milieux** (première partie) : dans un triangle, la droite qui passe par les milieux de deux côtés a une position particulière par rapport au troisième côté.',
            solution: `Dans le triangle $ABC$, la droite $(IJ)$ passe par les milieux $I$ de $[AB]$ et $J$ de $[AC]$.\nD'après le théorème de la droite des milieux, elle est **parallèle** au troisième côté : $(IJ) \\parallel (BC)$.`,
            _v: { k: '4G2.par' }
          }, good, ['Elles sont perpendiculaires', 'Elles sont sécantes en un point de $[BC]$', 'On ne peut rien affirmer sans mesurer']);
        },
        () => {
          const ac = this.randInt(3, 30) * 2 + this.randChoice([0, 1]);
          const I = mid(A, B, 'I'), J = mid(A, C, 'J');
          const svg = this._h4_svgTri([A, B, C], [I, J], [[I, J]]);
          return Q({
            title: 'Parallèle passant par un milieu',
            statement: `${svg}Dans le triangle $ABC$, $I$ est le milieu de $[AB]$. La parallèle à $(BC)$ passant par $I$ coupe $[AC]$ en $J$. On sait que $AC = ${ac}$ cm.\n**Calculer $AJ$ (en cm).**`,
            answer: String(ac / 2),
            hint1: 'On ne sait pas encore que $J$ est un milieu : c\'est justement ce que permet de démontrer une propriété du cours (milieu + parallèle).',
            hint2: MIL3,
            solution: `**Étape 1.** Dans le triangle $ABC$, la droite $(IJ)$ passe par le milieu $I$ de $[AB]$ et est parallèle à $(BC)$.\n**Étape 2.** D'après la propriété, elle coupe $[AC]$ en son milieu : $J$ est le milieu de $[AC]$.\n**Étape 3.** $AJ = \\frac{AC}{2} = \\frac{${ac}}{2} = ${fd(ac / 2)}$.\n**Conclusion :** $AJ = ${fd(ac / 2)}$ cm.`,
            _v: { k: '4G2.aj', ac }
          });
        },
        () => {
          const L = thL(), [p, q] = this.randChoice([[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [3, 8], [5, 8]]);
          const [u, w] = this.shuffle(THAL_U).slice(0, 2);
          const Pa = [{ s: L.SM, b: L.SB, ks: 'AM', kb: 'AB' }, { s: L.SN, b: L.SC, ks: 'AN', kb: 'AC' }, { s: L.MN, b: L.BC, ks: 'MN', kb: 'BC' }];
          const [i, j] = this.shuffle([0, 1, 2]).slice(0, 2), petit = this.randInt(0, 1) === 1;
          const a = Pa[i], x = Pa[j], ps = r4(p * u), pb = r4(q * u), xs = r4(p * w), xb = r4(q * w);
          const nom = petit ? x.s : x.b, connu = petit ? x.b : x.s, vc = petit ? xb : xs, res = petit ? xs : xb;
          const eg = petit ? `${qf(ps, pb)} = \\frac{${nom}}{${fd(xb)}}` : `${qf(ps, pb)} = \\frac{${fd(xs)}}{${nom}}`;
          const calc = petit ? pFin(ps, xb, pb, res) : pFin(pb, xs, ps, res);
          const lg = { [a.ks]: ft(ps), [a.kb]: ft(pb), [petit ? x.kb : x.ks]: ft(vc), [petit ? x.ks : x.kb]: '?' };
          return Q({
            title: 'Théorème de Thalès : produit en croix',
            statement: `${thFig(L, lg)}${thHyp(L)}. Les droites ${thDr(L)} sont parallèles. On donne $${a.s} = ${fd(ps)}$ cm, $${a.b} = ${fd(pb)}$ cm et $${connu} = ${fd(vc)}$ cm.\n**Calculer $${nom}$ (en cm).**`,
            answer: ft(res),
            hint1: `Écris les trois quotients égaux en partant du sommet commun $${L.S}$, puis choisis ceux qui font intervenir $${nom}$ et trois longueurs connues.`,
            hint2: `Ici, $${eg}$ : le produit en croix permet d'isoler $${nom}$.`,
            solution: `${thSit(L)} et ${thPar(L)}. D'après le théorème de Thalès :\n${thRap(L)}\nOn garde les deux quotients utiles : $${eg}$.\nPar produit en croix : $${nom} = ${calc}$.\n**Conclusion :** $${nom} = ${fd(res)}$ cm.`,
            _v: { k: '4G2.thInc', petit, ps, pb, c: vc }
          });
        },
        () => {
          const L = thL(), yes = this.randInt(0, 1) === 1;
          const RT = [[1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10]];
          const [p1, q1] = this.randChoice(RT);
          let [p2, q2] = [p1, q1];
          if (!yes) do { [p2, q2] = this.randChoice(RT); } while (p2 * q1 === p1 * q2);
          const [u1, u2] = this.shuffle([1.5, 2, 2.5, 3, 4, 5]).slice(0, 2);
          const sm = r4(p1 * u1), sb = r4(q1 * u1), sn = r4(p2 * u2), sc = r4(q2 * u2), r1 = r4(p1 / q1), r2 = r4(p2 / q2);
          const OUI = v => `Oui : les deux quotients valent $${fd(v)}$`, NON = (a, b) => `Non : les quotients valent $${fd(a)}$ et $${fd(b)}$`;
          const good = yes ? OUI(r1) : NON(r1, r2);
          const bad = yes ? [NON(r1, r4(1 - r1)), OUI(r4(1 - r1)), NSP_MN(L)] : [OUI(r1), OUI(r2), NSP_MN(L)];
          return this._h4_mcq('4G2', t, {
            title: 'Réciproque de Thalès : comparer deux quotients',
            statement: `${thFig(L, { AM: ft(sm), AB: ft(sb), AN: ft(sn), AC: ft(sc) })}${thHyp(L)}. On donne $${L.SM} = ${fd(sm)}$ cm, $${L.SB} = ${fd(sb)}$ cm, $${L.SN} = ${fd(sn)}$ cm et $${L.SC} = ${fd(sc)}$ cm. La figure n'est pas à l'échelle.\n**Les droites ${thDr(L)} sont-elles parallèles ?**`,
            hint1: `Effectue les deux divisions $${L.SM} \\div ${L.SB}$ et $${L.SN} \\div ${L.SC}$, l'une après l'autre, puis confronte les résultats à la réciproque du théorème de Thalès.`,
            hint2: `${THR(L)} Ici, calcule $${qf(sm, sb)}$ puis $${qf(sn, sc)}$.`,
            solution: `On calcule séparément les deux quotients :\n$$${thQ1(L)} = ${qf(sm, sb)} = ${fd(r1)} \\quad \\text{et} \\quad ${thQ2(L)} = ${qf(sn, sc)} = ${fd(r2)}$$\n${yes ? thOui(L) : thNon(L)}`,
            _v: { k: '4G2.recDec', sm, sb, sn, sc }
          }, good, bad);
        }
      ],
      3: [
        () => {
          const [S, U, V, H] = this.randChoice([['A', 'B', 'C', 'M'], ['R', 'S', 'T', 'H'], ['E', 'F', 'G', 'I'], ['K', 'L', 'N', 'P']]);
          const P1 = { n: S, x: 4.6, y: 6.5 }, P2 = { n: U, x: 1, y: 0.8 }, P3 = { n: V, x: 8.2, y: 0.8 }, P4 = { n: H, x: 4.6, y: 0.8 };
          const svg = this._h4_svgTri([P1, P2, P3], [P4], [[P1, P4]]);
          const sommet = this.randChoice([true, false]);
          const x = sommet ? 2 * this.randInt(15, 65) : this.randInt(25, 80);
          const val = sommet ? x / 2 : 90 - x;
          const base = `Le triangle $${S}${U}${V}$ est isocèle en $${S}$ et $${H}$ est le milieu de $[${U}${V}]$ (la figure n'est pas à l'échelle).`;
          const etape = `**Étape 1.** Dans les triangles $${S}${U}${H}$ et $${S}${V}${H}$ : $${S}${U} = ${S}${V}$ (triangle isocèle), $${U}${H} = ${V}${H}$ ($${H}$ milieu de $[${U}${V}]$) et le côté $[${S}${H}]$ est commun. D'après le cas des trois côtés, ces triangles sont égaux.`;
          return Q({
            title: 'Triangles égaux dans un triangle isocèle',
            statement: `${svg}${base} On sait que $\\widehat{${sommet ? U + S + V : S + U + V}} = ${x}^\\circ$.\n**Quelle est la mesure (en degrés) de l'angle $\\widehat{${U}${S}${H}}$ ?**`,
            answer: String(val),
            hint1: `Démontre que les triangles $${S}${U}${H}$ et $${S}${V}${H}$ sont égaux, puis compare leurs angles homologues.`,
            hint2: sommet ? `Les angles $\\widehat{${U}${S}${H}}$ et $\\widehat{${V}${S}${H}}$ sont homologues et, à eux deux, ils forment l'angle $\\widehat{${U}${S}${V}}$.`
              : `Les angles $\\widehat{${S}${H}${U}}$ et $\\widehat{${S}${H}${V}}$ sont homologues et supplémentaires : ils sont donc droits. Utilise ensuite la somme des angles du triangle $${S}${U}${H}$.`,
            solution: sommet
              ? `${etape}\n**Étape 2.** Les angles homologues $\\widehat{${U}${S}${H}}$ et $\\widehat{${V}${S}${H}}$ ont la même mesure, et leur somme vaut $${x}^\\circ$.\n**Conclusion :** $\\widehat{${U}${S}${H}} = \\frac{${x}}{2} = ${val}^\\circ$.`
              : `${etape}\n**Étape 2.** Les angles homologues $\\widehat{${S}${H}${U}}$ et $\\widehat{${S}${H}${V}}$ ont la même mesure et sont supplémentaires : chacun mesure $90^\\circ$.\n**Étape 3.** Dans le triangle $${S}${U}${H}$, la somme des angles vaut $180^\\circ$ : $\\widehat{${U}${S}${H}} = 180^\\circ - 90^\\circ - ${x}^\\circ = ${val}^\\circ$.\n**Conclusion :** $\\widehat{${U}${S}${H}} = ${val}^\\circ$.`,
            _v: { k: '4G2.egIso', sommet, x }
          });
        },
        () => {
          const L = egL(), s = egTri(), i = this.randInt(0, 2), j = (i + 1) % 3, k = (i + 2) % 3, direct = this.randChoice([true, false]);
          const per = s[0] + s[1] + s[2];
          const nom2 = L.b.join('');
          return Q({
            title: direct ? 'Triangles égaux : périmètre du second triangle' : 'Triangles égaux : se ramener au cas d\'égalité',
            statement: `Les triangles ${egTris(L)} vérifient : ${egSeg(L, i, j)}, ${egAng(L, i)} et ${direct ? egAng(L, j) : egAng(L, k)}. De plus, $${egS(L.a, i, j)} = ${s[0]}$ cm, $${egS(L.a, j, k)} = ${s[1]}$ cm et $${egS(L.a, i, k)} = ${s[2]}$ cm.\n**Calculer le périmètre du triangle $${nom2}$ (en cm).**`,
            answer: String(per),
            hint1: direct ? 'Démontre d\'abord que les deux triangles sont égaux : le côté cité est-il compris entre les deux angles cités ?'
              : 'Le côté cité n\'est pas compris entre les deux angles cités. Que peut-on dire du troisième angle de chaque triangle ?',
            hint2: direct ? 'Deux triangles égaux ont leurs côtés homologues de même longueur : ils ont donc aussi le même périmètre.'
              : `Dans chaque triangle, la somme des angles vaut $180^\\circ$ : les angles de sommets $${L.a[j]}$ et $${L.b[j]}$ ont donc la même mesure. Le côté cité est alors compris entre deux angles égaux.`,
            solution: `${direct ? '' : `**Étape préliminaire.** La somme des angles d'un triangle vaut $180^\\circ$. Les triangles ont deux angles respectivement de même mesure, donc leurs troisièmes angles sont aussi de même mesure : ${egAng(L, j)}.\n`}**Étape 1.** ${egSeg(L, i, j)} et ce côté est compris entre deux angles respectivement de même mesure. D'après le cas du côté compris entre deux angles, les triangles sont égaux.\n**Étape 2.** Leurs côtés homologues ont la même longueur, donc ils ont le même périmètre : $${s[0]} + ${s[1]} + ${s[2]} = ${per}$.\n**Conclusion :** le périmètre du triangle $${nom2}$ est de $${per}$ cm.`,
            _v: { k: '4G2.egPerim', p: s[0], q: s[1], r: s[2] }
          });
        },
        () => {
          const ab = this.randInt(4, 20), ac = this.randInt(4, 20); let bc; do { bc = this.randInt(4, 20); } while (bc >= ab + ac || ab >= bc + ac || ac >= ab + bc);
          const p = (ab + ac + bc) / 2;
          return Q({
            title: 'Périmètre du triangle formé avec deux milieux',
            statement: `${figIJ()}Le triangle $ABC$ a pour côtés $AB = ${ab}$ cm, $AC = ${ac}$ cm et $BC = ${bc}$ cm. $I$ et $J$ sont les milieux respectifs de $[AB]$ et $[AC]$.\n**Calculer le périmètre du triangle $AIJ$ (en cm).**`,
            answer: String(p),
            hint1: 'Il faut les trois côtés du triangle $AIJ$ : deux sont des moitiés de côtés de $ABC$ (définition du milieu), le troisième s\'obtient avec un théorème.',
            hint2: `${MIL} Et si $I$ est le milieu de $[AB]$, alors $AI = \\frac{AB}{2}$.`,
            solution: `**Étape 1 (milieux).** $AI = \\frac{${ab}}{2} = ${fd(ab / 2)}$ cm et $AJ = \\frac{${ac}}{2} = ${fd(ac / 2)}$ cm.\n**Étape 2 (théorème de la droite des milieux).** $IJ = \\frac{BC}{2} = \\frac{${bc}}{2} = ${fd(bc / 2)}$ cm.\n**Étape 3 (périmètre).** $${fd(ab / 2)} + ${fd(ac / 2)} + ${fd(bc / 2)} = ${fd(p)}$.\n**Conclusion :** le périmètre de $AIJ$ est $${fd(p)}$ cm.`,
            _v: { k: '4G2.perimAIJ', ab, ac, bc }
          });
        },
        () => {
          const [a, b, c] = this.randChoice([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [3, 4, 5], [20, 21, 29]]);
          return Q({
            title: 'Rayon du cercle circonscrit après Pythagore',
            statement: `Le triangle $EFG$ est rectangle en $E$, avec $EF = ${a}$ cm et $EG = ${b}$ cm.\n**Calculer le rayon (en cm) du cercle circonscrit au triangle $EFG$.**`,
            answer: String(c / 2),
            hint1: 'Le rayon dépend de l\'hypoténuse, qui n\'est pas donnée : calcule-la d\'abord.',
            hint2: `${CERC} Théorème de Pythagore : $FG^2 = EF^2 + EG^2$.`,
            solution: `**Étape 1 (Pythagore).** $EFG$ est rectangle en $E$ : $FG^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c * c}$, donc $FG = ${c}$ cm.\n**Étape 2 (cercle circonscrit).** L'hypoténuse $[FG]$ est un diamètre du cercle circonscrit, donc $R = \\frac{FG}{2} = \\frac{${c}}{2} = ${fd(c / 2)}$.\n**Conclusion :** le rayon est $${fd(c / 2)}$ cm.`,
            _v: { k: '4G2.rayonPyth', a, b }
          });
        },
        () => {
          const ang = this.randInt(25, 85);
          return Q({
            title: 'Droite des milieux et angles correspondants',
            statement: `${figIJ()}Dans le triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ est le milieu de $[AC]$. On sait que $\\widehat{ABC} = ${ang}^\\circ$.\n**Quelle est la mesure (en degrés) de l'angle $\\widehat{AIJ}$ ?**`,
            answer: String(ang),
            hint1: 'Démontre d\'abord que $(IJ)$ et $(BC)$ sont parallèles, puis repère la position des angles $\\widehat{AIJ}$ et $\\widehat{ABC}$ par rapport à la sécante $(AB)$.',
            hint2: `${MIL} Si deux droites parallèles sont coupées par une sécante, les angles correspondants ont la même mesure.`,
            solution: `**Étape 1.** D'après le théorème de la droite des milieux, $(IJ) \\parallel (BC)$.\n**Étape 2.** Les angles $\\widehat{AIJ}$ et $\\widehat{ABC}$ sont correspondants (sécante $(AB)$), et les droites sont parallèles : ils ont la même mesure.\n**Conclusion :** $\\widehat{AIJ} = ${ang}^\\circ$.`,
            _v: { k: '4G2.angle', ang }
          });
        },
        () => {
          const L = thL(), [p, q] = this.randChoice(THAL_R), [u, w] = this.shuffle(THAL_U).slice(0, 2), v = this.randInt(0, 2);
          const sm = r4(p * u), mb = r4((q - p) * u), sb = r4(q * u), pet = r4(p * w), gr = r4(q * w), reste = r4((q - p) * w);
          if (v === 0) {
            return Q({
              title: 'Théorème de Thalès : calculer d\'abord un côté',
              statement: `${thFig(L, { AM: ft(sm), MB: ft(mb), AN: ft(pet), AC: '?' })}${thHyp(L)}. Les droites ${thDr(L)} sont parallèles. On donne $${L.SM} = ${fd(sm)}$ cm, $${L.MB} = ${fd(mb)}$ cm et $${L.SN} = ${fd(pet)}$ cm.\n**Calculer $${L.SC}$ (en cm).**`,
              answer: ft(gr),
              hint1: `La longueur $${L.SB}$ n'est pas donnée : calcule-la à partir de $${L.SM}$ et $${L.MB}$, puis écris l'égalité de Thalès qui contient $${L.SC}$.`,
              hint2: `$${L.M}$ appartient à $[${L.SB}]$, donc $${L.SB} = ${fd(sm)} + ${fd(mb)}$. Ensuite, $${thQ1(L)} = ${thQ2(L)}$ : remplace les longueurs connues et fais un produit en croix.`,
              solution: `**Étape 1.** $${L.M} \\in [${L.SB}]$, donc $${L.SB} = ${fd(sm)} + ${fd(mb)} = ${fd(sb)}$ cm.\n**Étape 2.** ${thSit(L)} et ${thPar(L)}. D'après le théorème de Thalès, $${thQ1(L)} = ${thQ2(L)}$, soit $${qf(sm, sb)} = \\frac{${fd(pet)}}{${L.SC}}$.\n**Étape 3.** Par produit en croix, $${L.SC} = ${pFin(sb, pet, sm, gr)}$.\n**Conclusion :** $${L.SC} = ${fd(gr)}$ cm.`,
              _v: { k: '4G2.thCote', sm, mb, sn: pet }
            });
          }
          if (v === 1) {
            return Q({
              title: 'Théorème de Thalès : terminer par une soustraction',
              statement: `${thFig(L, { AM: ft(sm), AB: ft(sb), AC: ft(gr), NC: '?' })}${thHyp(L)}. Les droites ${thDr(L)} sont parallèles. On donne $${L.SM} = ${fd(sm)}$ cm, $${L.SB} = ${fd(sb)}$ cm et $${L.SC} = ${fd(gr)}$ cm.\n**Calculer $${L.NC}$ (en cm).**`,
              answer: ft(reste),
              hint1: `Calcule d'abord $${L.SN}$ avec le théorème de Thalès ; comme $${L.N}$ appartient à $[${L.SC}]$, $${L.NC}$ s'obtient ensuite par une soustraction.`,
              hint2: `Ici, $${qf(sm, sb)} = \\frac{${L.SN}}{${fd(gr)}}$ ; une fois $${L.SN}$ trouvée, utilise $${L.NC} = ${L.SC} - ${L.SN}$.`,
              solution: `**Étape 1.** ${thSit(L)} et ${thPar(L)}. D'après le théorème de Thalès, $${thQ1(L)} = ${thQ2(L)}$, soit $${qf(sm, sb)} = \\frac{${L.SN}}{${fd(gr)}}$.\n**Étape 2.** Par produit en croix, $${L.SN} = ${pFin(sm, gr, sb, pet)}$ cm.\n**Étape 3.** $${L.N} \\in [${L.SC}]$, donc $${L.NC} = ${fd(gr)} - ${fd(pet)} = ${fd(reste)}$.\n**Conclusion :** $${L.NC} = ${fd(reste)}$ cm.`,
              _v: { k: '4G2.thReste', sm, sb, sc: gr }
            });
          }
          return Q({
            title: 'Théorème de Thalès : côté en deux morceaux',
            statement: `${thFig(L, { AM: ft(sm), MB: ft(mb), BC: ft(gr), MN: '?' })}${thHyp(L)}. Les droites ${thDr(L)} sont parallèles. On donne $${L.SM} = ${fd(sm)}$ cm, $${L.MB} = ${fd(mb)}$ cm et $${L.BC} = ${fd(gr)}$ cm.\n**Calculer $${L.MN}$ (en cm).**`,
            answer: ft(pet),
            hint1: `Il te manque $${L.SB}$ pour écrire le quotient $${thQ1(L)}$ : additionne d'abord les deux morceaux du côté $[${L.SB}]$.`,
            hint2: `$${L.SB} = ${fd(sm)} + ${fd(mb)}$. Ensuite, le théorème de Thalès donne $${thQ1(L)} = ${thQ3(L)}$, avec $${L.BC} = ${fd(gr)}$.`,
            solution: `**Étape 1.** $${L.M} \\in [${L.SB}]$, donc $${L.SB} = ${fd(sm)} + ${fd(mb)} = ${fd(sb)}$ cm.\n**Étape 2.** ${thSit(L)} et ${thPar(L)}. D'après le théorème de Thalès, $${thQ1(L)} = ${thQ3(L)}$, soit $${qf(sm, sb)} = \\frac{${L.MN}}{${fd(gr)}}$.\n**Étape 3.** Par produit en croix, $${L.MN} = ${pFin(sm, gr, sb, pet)}$.\n**Conclusion :** $${L.MN} = ${fd(pet)}$ cm.`,
            _v: { k: '4G2.thBase', sm, mb, bc: gr }
          });
        },
        () => {
          const L = thL(), [p, q] = this.randChoice(THAL_R), [u, w] = this.shuffle(THAL_U).slice(0, 2), v = this.randInt(0, 1);
          const sm = r4(p * u), mb = r4((q - p) * u), sb = r4(q * u), sn = r4(p * w), sc = r4(q * w), nc = r4((q - p) * w);
          const reci = `$${thQ1(L)} = ${thQ2(L)}$`;
          if (v === 0) {
            return Q({
              title: 'Réciproque de Thalès : où placer le point ?',
              statement: `${thFig(L, { AM: ft(sm), AB: ft(sb), AC: ft(sc), AN: '?' })}${thHyp(L)}. On donne $${L.SM} = ${fd(sm)}$ cm, $${L.SB} = ${fd(sb)}$ cm et $${L.SC} = ${fd(sc)}$ cm.\n**Quelle doit être la longueur $${L.SN}$ (en cm) pour que les droites ${thDr(L)} soient parallèles ?**`,
              answer: ft(sn),
              hint1: `Cherche la valeur de $${L.SN}$ qui rend égaux les quotients $${thQ1(L)}$ et $${thQ2(L)}$ : c'est exactement la condition de la réciproque du théorème de Thalès.`,
              hint2: `Il faut que $${qf(sm, sb)} = \\frac{${L.SN}}{${fd(sc)}}$ : utilise le produit en croix.`,
              solution: `**Étape 1 (condition).** Si ${thPar(L)}, alors, d'après le théorème de Thalès, ${reci}, soit $${qf(sm, sb)} = \\frac{${L.SN}}{${fd(sc)}}$.\n**Étape 2 (calcul).** Par produit en croix, $${L.SN} = ${pFin(sm, sc, sb, sn)}$.\n**Étape 3 (réciproque).** Pour $${L.SN} = ${fd(sn)}$ cm, on a bien ${reci}, donc ${thPar(L)} d'après la réciproque du théorème de Thalès.\n**Conclusion :** il faut $${L.SN} = ${fd(sn)}$ cm.`,
              _v: { k: '4G2.recCible', sm, sb, sc }
            });
          }
          return Q({
            title: 'Réciproque de Thalès : quelle longueur reste-t-il ?',
            statement: `${thFig(L, { AM: ft(sm), MB: ft(mb), AC: ft(sc), NC: '?' })}${thHyp(L)}. On donne $${L.SM} = ${fd(sm)}$ cm, $${L.MB} = ${fd(mb)}$ cm et $${L.SC} = ${fd(sc)}$ cm.\n**Quelle doit être la longueur $${L.NC}$ (en cm) pour que les droites ${thDr(L)} soient parallèles ?**`,
            answer: ft(nc),
            hint1: `Calcule d'abord $${L.SB}$, puis cherche $${L.SN}$ pour que ${reci} (réciproque du théorème de Thalès). La longueur $${L.NC}$ vient en dernier.`,
            hint2: `$${L.SB} = ${fd(sm)} + ${fd(mb)}$ ; il faut ensuite $\\frac{${fd(sm)}}{${L.SB}} = \\frac{${L.SN}}{${fd(sc)}}$, puis $${L.NC} = ${L.SC} - ${L.SN}$.`,
            solution: `**Étape 1.** $${L.M} \\in [${L.SB}]$, donc $${L.SB} = ${fd(sm)} + ${fd(mb)} = ${fd(sb)}$ cm.\n**Étape 2 (condition).** Si ${thPar(L)}, alors, d'après le théorème de Thalès, ${reci}, soit $${qf(sm, sb)} = \\frac{${L.SN}}{${fd(sc)}}$.\n**Étape 3 (calcul).** Par produit en croix, $${L.SN} = ${pFin(sm, sc, sb, sn)}$ cm, donc $${L.NC} = ${fd(sc)} - ${fd(sn)} = ${fd(nc)}$ cm.\n**Étape 4 (réciproque).** Avec ces longueurs, ${reci}, donc ${thPar(L)} d'après la réciproque du théorème de Thalès.\n**Conclusion :** il faut $${L.NC} = ${fd(nc)}$ cm.`,
            _v: { k: '4G2.recReste', sm, mb, sc }
          });
        }
      ],
      4: [
        () => {
          const a = this.randChoice([60, 70, 80, 90, 100, 110, 120]), b = this.randChoice([70, 80, 90, 100, 110]), c = 360 - a - 2 * b;
          const P1 = { n: 'A', x: 1, y: 3.4 }, P2 = { n: 'B', x: 4.2, y: 6.2 }, P3 = { n: 'C', x: 9.2, y: 3.4 }, P4 = { n: 'D', x: 4.2, y: 0.6 };
          const svg = this._h4_svgTri([P1, P2, P3, P4], [], [[P1, P3, true]]);
          return Q({
            title: 'Défi : triangles égaux dans un cerf-volant',
            statement: `${svg}$ABCD$ est un quadrilatère convexe tel que $AB = AD$ et $CB = CD$ (la figure n'est pas à l'échelle). On sait que $\\widehat{BAD} = ${a}^\\circ$ et $\\widehat{ABC} = ${b}^\\circ$.\n**Quelle est la mesure (en degrés) de l'angle $\\widehat{BCD}$ ?**`,
            answer: String(c),
            hint1: 'La diagonale $[AC]$ partage le quadrilatère en deux triangles : compare-les, puis utilise la somme des angles d\'un quadrilatère.',
            hint2: 'Les triangles $ABC$ et $ADC$ ont leurs trois côtés respectivement égaux, car $[AC]$ est commun. Quel angle est homologue de $\\widehat{ABC}$ ?',
            solution: `**Étape 1.** Dans les triangles $ABC$ et $ADC$ : $AB = AD$, $CB = CD$ et le côté $[AC]$ est commun. D'après le cas des trois côtés, ces triangles sont égaux.\n**Étape 2.** Les angles homologues $\\widehat{ADC}$ et $\\widehat{ABC}$ ont la même mesure : $\\widehat{ADC} = ${b}^\\circ$.\n**Étape 3.** La diagonale $[AC]$ découpe le quadrilatère en deux triangles, donc la somme de ses angles vaut $360^\\circ$ : $\\widehat{BCD} = 360^\\circ - ${a}^\\circ - ${b}^\\circ - ${b}^\\circ = ${c}^\\circ$.\n**Conclusion :** $\\widehat{BCD} = ${c}^\\circ$.`,
            _v: { k: '4G2.egKite', a, b }
          });
        },
        () => {
          let b; do { b = this.randInt(50, 130); } while (b === 90);
          const P1 = { n: 'A', x: 2.6, y: 6 }, P2 = { n: 'B', x: 0.6, y: 1 }, P3 = { n: 'C', x: 7.2, y: 1 }, P4 = { n: 'D', x: 9.2, y: 6 };
          const svg = this._h4_svgTri([P1, P2, P3, P4], [], [[P1, P3, true]]);
          return Q({
            title: 'Défi : triangles égaux dans un parallélogramme',
            statement: `${svg}$ABCD$ est un parallélogramme (la figure n'est pas à l'échelle). On sait que $\\widehat{ABC} = ${b}^\\circ$.\n**En utilisant les triangles $ABC$ et $CDA$, déterminer la mesure (en degrés) de l'angle $\\widehat{BAD}$.**`,
            answer: String(180 - b),
            hint1: 'Les côtés opposés d\'un parallélogramme ont la même longueur : démontre que les triangles $ABC$ et $CDA$ sont égaux, puis découpe l\'angle $\\widehat{BAD}$ le long de la diagonale.',
            hint2: 'Dans les triangles égaux $ABC$ et $CDA$, l\'angle $\\widehat{CAD}$ est l\'homologue de $\\widehat{ACB}$. Écris ensuite la somme des angles du triangle $ABC$.',
            solution: `**Étape 1.** Dans les triangles $ABC$ et $CDA$ : $AB = CD$ et $BC = DA$ (côtés opposés d'un parallélogramme), et le côté $[AC]$ est commun. D'après le cas des trois côtés, ces triangles sont égaux.\n**Étape 2.** Dans l'ordre des sommets homologues, $A$ correspond à $C$, $B$ à $D$ et $C$ à $A$ ; donc $\\widehat{CAD} = \\widehat{ACB}$.\n**Étape 3.** $\\widehat{BAD} = \\widehat{BAC} + \\widehat{CAD} = \\widehat{BAC} + \\widehat{ACB}$. Dans le triangle $ABC$, la somme des angles vaut $180^\\circ$, donc $\\widehat{BAC} + \\widehat{ACB} = 180^\\circ - ${b}^\\circ = ${180 - b}^\\circ$.\n**Conclusion :** $\\widehat{BAD} = ${180 - b}^\\circ$.`,
            _v: { k: '4G2.egPara', b }
          });
        },
        () => {
          const d1 = this.randInt(5, 24), d2 = this.randInt(5, 24);
          const nm = 'ABCD';
          const P = [{ n: 'A', x: 1, y: 3.6 }, { n: 'B', x: 4.4, y: 6.6 }, { n: 'C', x: 9.4, y: 3 }, { n: 'D', x: 3.6, y: 0.4 }];
          const M = [mid(P[0], P[1], 'I'), mid(P[1], P[2], 'J'), mid(P[2], P[3], 'K'), mid(P[3], P[0], 'L')];
          const svg = this._h4_svgTri(P, M, [[M[0], M[1]], [M[1], M[2]], [M[2], M[3]], [M[3], M[0]], [P[0], P[2], true], [P[1], P[3], true]]);
          return Q({
            title: 'Défi : quadrilatère des milieux',
            statement: `${svg}$${nm}$ est un quadrilatère dont les diagonales mesurent $AC = ${d1}$ cm et $BD = ${d2}$ cm. $I$, $J$, $K$ et $L$ sont les milieux respectifs de $[AB]$, $[BC]$, $[CD]$ et $[DA]$.\n**Calculer le périmètre du quadrilatère $IJKL$ (en cm).**`,
            answer: String(d1 + d2),
            hint1: 'Chaque côté de $IJKL$ joint les milieux de deux côtés d\'un triangle formé par une diagonale : par exemple $[IJ]$ dans le triangle $ABC$.',
            hint2: MIL,
            solution: `**Étape 1.** Dans le triangle $ABC$ : $IJ = \\frac{AC}{2}$ ; dans le triangle $ACD$ : $KL = \\frac{AC}{2}$.\n**Étape 2.** Dans le triangle $ABD$ : $IL = \\frac{BD}{2}$ ; dans le triangle $BCD$ : $JK = \\frac{BD}{2}$.\n**Étape 3.** Périmètre $= 2 \\times \\frac{AC}{2} + 2 \\times \\frac{BD}{2} = AC + BD = ${d1} + ${d2} = ${d1 + d2}$.\n**Conclusion :** le périmètre de $IJKL$ est $${d1 + d2}$ cm.`,
            _v: { k: '4G2.varignon', d1, d2 }
          });
        },
        () => {
          const x = this.randInt(20, 70);
          return Q({
            title: 'Défi : angle au centre dans un triangle rectangle',
            statement: `Le triangle $ABC$ est rectangle en $A$ et $O$ est le milieu de son hypoténuse $[BC]$. On sait que $\\widehat{ABC} = ${x}^\\circ$.\n**Quelle est la mesure (en degrés) de l'angle $\\widehat{AOB}$ ?**`,
            answer: String(180 - 2 * x),
            hint1: 'Compare les longueurs $OA$ et $OB$ : quelle est alors la nature du triangle $AOB$ ? Utilise ensuite la somme des angles de ce triangle.',
            hint2: `${CERC} Dans un triangle isocèle, les angles à la base ont la même mesure ; la somme des angles d'un triangle vaut $180^\\circ$.`,
            solution: `**Étape 1.** $O$ est le centre du cercle circonscrit au triangle rectangle $ABC$, donc $OA = OB$ : le triangle $AOB$ est isocèle en $O$.\n**Étape 2.** Ses angles à la base sont égaux : $\\widehat{OAB} = \\widehat{OBA} = ${x}^\\circ$.\n**Étape 3.** $\\widehat{AOB} = 180^\\circ - 2 \\times ${x}^\\circ = ${180 - 2 * x}^\\circ$.\n**Conclusion :** $\\widehat{AOB} = ${180 - 2 * x}^\\circ$.`,
            _v: { k: '4G2.angleO', x }
          });
        },
        () => {
          const L = thL(), [p, q] = this.randChoice(THAL_R);
          if (this.randInt(0, 1) === 1) {
            const tr = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15]];
            let a, b, c, m;
            do { [a, b, c] = this.randChoice(tr); m = this.randInt(1, 2); } while (c * q * m > 75);
            const sb = a * q * m, bc = b * q * m, sc = c * q * m, sm = a * p * m, sn = c * p * m;
            const S0 = { n: L.S, x: 1.5, y: 6.4 }, B0 = { n: L.B, x: 1.5, y: 0.6 }, C0 = { n: L.C, x: 8.6, y: 0.6 };
            const M0 = { n: L.M, x: 1.5, y: 3.9 }, N0 = { n: L.N, x: 4.56, y: 3.9 };
            const svg = this._h4_svgTri([S0, B0, C0], [M0, N0], [[M0, N0], [{ x: 1.5, y: 1 }, { x: 1.9, y: 1 }], [{ x: 1.9, y: 1 }, { x: 1.9, y: 0.6 }]]);
            return Q({
              title: 'Défi : Pythagore puis Thalès',
              statement: `${svg}Le triangle $${L.tri}$ est rectangle en $${L.B}$, avec $${L.SB} = ${sb}$ cm et $${L.BC} = ${bc}$ cm. Le point $${L.M}$ appartient au côté $[${L.SB}]$ et le point $${L.N}$ au côté $[${L.SC}]$. Les droites ${thDr(L)} sont parallèles et $${L.SM} = ${sm}$ cm. La figure n'est pas à l'échelle.\n**Calculer $${L.SN}$ (en cm).**`,
              answer: String(sn),
              hint1: `Le théorème de Thalès demande $${L.SC}$, qui n'est pas donnée : le triangle étant rectangle, calcule-la d'abord avec le théorème de Pythagore.`,
              hint2: `$${L.SC}^2 = ${sb}^2 + ${bc}^2$. Ensuite, $${thQ1(L)} = ${thQ2(L)}$ avec $${L.SM} = ${sm}$ et $${L.SB} = ${sb}$.`,
              solution: `**Étape 1 (Pythagore).** Le triangle $${L.tri}$ est rectangle en $${L.B}$ : $${L.SC}^2 = ${sb}^2 + ${bc}^2 = ${sb * sb} + ${bc * bc} = ${sc * sc}$, donc $${L.SC} = \\sqrt{${sc * sc}} = ${sc}$ cm.\n**Étape 2 (Thalès).** ${thSit(L)} et ${thPar(L)}, donc $${thQ1(L)} = ${thQ2(L)}$, soit $${qf(sm, sb)} = \\frac{${L.SN}}{${sc}}$.\n**Étape 3.** Par produit en croix, $${L.SN} = ${pFin(sm, sc, sb, sn)}$.\n**Conclusion :** $${L.SN} = ${sn}$ cm.`,
              _v: { k: '4G2.thPyth', sb, bc, sm }
            });
          }
          const u = this.randInt(3, 7), w = this.randChoice([3, 4, 5, 6, 7].filter(x => x !== u));
          const z = this.randInt(Math.abs(u - w) + 1, Math.min(u + w - 1, 9));
          const sm = p * u, sb = q * u, sn = p * w, sc = q * w, bc = q * z, mn = p * z, mb = sb - sm, nc = sc - sn, per = mb + bc + nc + mn;
          return Q({
            title: 'Défi : périmètre d\'un trapèze',
            statement: `${thFig(L, { AM: ft(sm), AB: ft(sb), AC: ft(sc), BC: ft(bc) })}${thHyp(L)}. Les droites ${thDr(L)} sont parallèles. On donne $${L.SM} = ${sm}$ cm, $${L.SB} = ${sb}$ cm, $${L.SC} = ${sc}$ cm et $${L.BC} = ${bc}$ cm.\n**Calculer le périmètre du trapèze $${L.M}${L.B}${L.C}${L.N}$ (en cm).**`,
            answer: String(per),
            hint1: `Le contour du trapèze comporte quatre segments : $[${L.MB}]$, $[${L.BC}]$, $[${L.NC}]$ et $[${L.MN}]$. Le théorème de Thalès donne les longueurs qui te manquent.`,
            hint2: `Ici, $${qf(sm, sb)} = \\frac{${L.SN}}{${sc}} = \\frac{${L.MN}}{${bc}}$ ; ensuite, $${L.MB} = ${sb} - ${sm}$ et $${L.NC} = ${L.SC} - ${L.SN}$.`,
            solution: `**Étape 1 (Thalès).** ${thSit(L)} et ${thPar(L)}, donc :\n${thRap(L)}\nsoit $${qf(sm, sb)} = \\frac{${L.SN}}{${sc}} = \\frac{${L.MN}}{${bc}}$.\n**Étape 2.** Par produits en croix, $${L.SN} = ${pFin(sm, sc, sb, sn)}$ cm et $${L.MN} = ${pFin(sm, bc, sb, mn)}$ cm.\n**Étape 3.** $${L.MB} = ${sb} - ${sm} = ${mb}$ cm et $${L.NC} = ${sc} - ${sn} = ${nc}$ cm.\n**Étape 4.** Le périmètre vaut $${mb} + ${bc} + ${nc} + ${mn} = ${per}$.\n**Conclusion :** le périmètre du trapèze est de $${per}$ cm.`,
            _v: { k: '4G2.thTrap', sm, sb, sc, bc }
          });
        },
        () => {
          const L = thL(), [p, q] = this.randChoice(THAL_R), v = this.randInt(0, 1);
          const u = this.randInt(3, 7), w = this.randChoice([3, 4, 5, 6, 7].filter(x => x !== u));
          const z = this.randInt(Math.abs(u - w) + 1, Math.min(u + w - 1, 9));
          const sm = p * u, sb = q * u, sn = p * w, sc = q * w, bc = q * z, mn = p * z, mb = sb - sm, nc = sc - sn;
          const donnees = v === 0
            ? `$${L.SM} = ${sm}$ cm, $${L.SB} = ${sb}$ cm, $${L.SN} = ${sn}$ cm, $${L.SC} = ${sc}$ cm et $${L.BC} = ${bc}$ cm`
            : `$${L.SM} = ${sm}$ cm, $${L.MB} = ${mb}$ cm, $${L.SN} = ${sn}$ cm, $${L.NC} = ${nc}$ cm et $${L.BC} = ${bc}$ cm`;
          const fig = v === 0
            ? thFig(L, { AM: ft(sm), AB: ft(sb), AN: ft(sn), AC: ft(sc), BC: ft(bc), MN: '?' })
            : thFig(L, { AM: ft(sm), MB: ft(mb), AN: ft(sn), NC: ft(nc), BC: ft(bc), MN: '?' });
          const prep = v === 0 ? '' : `**Étape préliminaire.** $${L.M} \\in [${L.SB}]$ et $${L.N} \\in [${L.SC}]$, donc $${L.SB} = ${sm} + ${mb} = ${sb}$ cm et $${L.SC} = ${sn} + ${nc} = ${sc}$ cm.\n`;
          return Q({
            title: 'Défi : prouver le parallélisme, puis calculer une longueur',
            statement: `${fig}${thHyp(L)}. On donne ${donnees}. La figure n'est pas à l'échelle.\n**Justifier que les droites ${thDr(L)} sont parallèles, puis calculer $${L.MN}$ (en cm).**`,
            answer: String(mn),
            hint1: `Rien ne dit que les droites sont parallèles : commence par le prouver en comparant $${thQ1(L)}$ et $${thQ2(L)}$. Ce n'est qu'ensuite que le quotient $${thQ3(L)}$ peut être utilisé.`,
            hint2: v === 0
              ? `Compare $${qf(sm, sb)}$ et $${qf(sn, sc)}$. Une fois le parallélisme établi, $${thQ1(L)} = ${thQ3(L)}$, avec $${L.BC} = ${bc}$.`
              : `$${L.SB} = ${sm} + ${mb}$ et $${L.SC} = ${sn} + ${nc}$. Compare les deux quotients ; une fois le parallélisme établi, $${thQ1(L)} = ${thQ3(L)}$, avec $${L.BC} = ${bc}$.`,
            solution: `${prep}**Étape 1 (parallélisme).** $${thQ1(L)} = ${qSimp(sm, sb)}$ et $${thQ2(L)} = ${qSimp(sn, sc)}$ : ces deux quotients sont égaux, avec $${L.M} \\in [${L.SB}]$ et $${L.N} \\in [${L.SC}]$. D'après la réciproque du théorème de Thalès, ${thPar(L)}.\n**Étape 2 (longueur).** Les droites étant parallèles, le théorème de Thalès donne $${thQ1(L)} = ${thQ3(L)}$, soit $${qf(sm, sb)} = \\frac{${L.MN}}{${bc}}$.\n**Étape 3.** Par produit en croix, $${L.MN} = ${pFin(sm, bc, sb, mn)}$.\n**Conclusion :** $${L.MN} = ${mn}$ cm.`,
            _v: v === 0 ? { k: '4G2.recMN', sm, sb, sn, sc, bc } : { k: '4G2.recMN', sm, mb, sn, nc, bc }
          });
        }
      ]
    };
    return T[t].concat(this._h4_fams4G2b(t));
  },
_h4_fams4G2b(t) {
    const Q = o => this._h4_Q('4G2', t, o);
    const fd = v => this.formatDecimal(v);
    const ft = v => this.formatDecimal(v, { text: true });
    const TR = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29]];
    const noms = () => this.shuffle('ABCDEFGHIJKLMNPRSTUV'.split('')).slice(0, 3);
    const ang = (R, S, U) => `\\widehat{${R}${S}${U}}`;
    const cs = (R, S, U) => `\\cos(${ang(R, S, U)})`;
    const fig = (R, S, U, angleVal, lengths, hi) => this.renderTrigFigure({ vertices: [R, S, U], rightVertex: R, angleVertex: S, angleVal, lengths, highlightUnknown: hi });
    const rad = d => d * Math.PI / 180;
    const r1 = v => Math.round(v * 10) / 10;
    const deg = v => Math.round(Math.acos(v) * 180 / Math.PI);
    const H_FORM = 'Dans un triangle rectangle, le cosinus d\'un angle aigu est le quotient du côté adjacent à cet angle par l\'hypoténuse.';
    const H_MODE = 'Vérifie que ta calculatrice est en mode degré, et n\'arrondis qu\'à la fin.';
    const T = {
      1: [
        () => {
          const [R, S, U] = noms();
          return this._h4_mcq('4G2', t, {
            title: 'Repérer le côté adjacent',
            statement: `${fig(R, S, U, '', {}, '')}Le triangle $${R}${S}${U}$ est rectangle en $${R}$.\n**Quel est le côté adjacent à l'angle $${ang(R, S, U)}$ ?**`,
            hint1: 'Le côté adjacent à un angle aigu est l\'un des deux côtés qui forment cet angle, mais ce n\'est pas l\'hypoténuse.',
            hint2: 'Repère d\'abord l\'hypoténuse, en face de l\'angle droit. Parmi les deux autres côtés, cherche celui qui touche le sommet de l\'angle marqué.',
            solution: `L'hypoténuse est $[${S}${U}]$, en face de l'angle droit. Le côté $[${R}${U}]$ est opposé à l'angle $${ang(R, S, U)}$.\n**Conclusion :** le côté adjacent à $${ang(R, S, U)}$ est $[${R}${S}]$.`,
            _v: { k: '4G2.cosAdj', R, S }
          }, `$[${R}${S}]$`, [`$[${S}${U}]$`, `$[${R}${U}]$`]);
        },
        () => {
          const [R, S, U] = noms();
          return this._h4_mcq('4G2', t, {
            title: 'Écrire un cosinus',
            statement: `${fig(R, S, U, '', {}, '')}Le triangle $${R}${S}${U}$ est rectangle en $${R}$.\n**Quelle égalité est correcte ?**`,
            hint1: H_FORM,
            hint2: 'Identifie l\'hypoténuse (en face de l\'angle droit), puis le côté qui touche le sommet de l\'angle et n\'est pas l\'hypoténuse.',
            solution: `L'hypoténuse est $[${S}${U}]$ et le côté adjacent à l'angle $${ang(R, S, U)}$ est $[${R}${S}]$.\n**Conclusion :** $${cs(R, S, U)} = \\dfrac{${R}${S}}{${S}${U}}$.`,
            _v: { k: '4G2.cosForm', R, S, U }
          }, `$${cs(R, S, U)} = \\dfrac{${R}${S}}{${S}${U}}$`, [`$${cs(R, S, U)} = \\dfrac{${R}${U}}{${S}${U}}$`, `$${cs(R, S, U)} = \\dfrac{${S}${U}}{${R}${S}}$`, `$${cs(R, S, U)} = \\dfrac{${R}${S}}{${R}${U}}$`]);
        },
        () => {
          const [R, S, U] = noms();
          const [a, b, c] = this.randChoice(TR.slice(0, 6));
          const k = this.randInt(1, 3);
          const adj = a * k, opp = b * k, hyp = c * k;
          return Q({
            title: 'Valeur exacte d\'un cosinus',
            statement: `${fig(R, S, U, '', { [R + S]: `${adj} cm`, [R + U]: `${opp} cm`, [S + U]: `${hyp} cm` }, '')}Le triangle $${R}${S}${U}$ est rectangle en $${R}$, avec $${R}${S} = ${adj}$ cm, $${R}${U} = ${opp}$ cm et $${S}${U} = ${hyp}$ cm.\n**Donner la valeur exacte de $${cs(R, S, U)}$ sous forme de fraction.**`,
            answer: this.fracAnswer(adj, hyp),
            acceptUnreduced: true,
            hint1: H_FORM,
            hint2: 'L\'hypoténuse est le plus grand côté, en face de l\'angle droit. Attention à ne pas prendre le côté opposé à l\'angle au numérateur.',
            solution: `L'hypoténuse est $[${S}${U}]$ et le côté adjacent à l'angle $${ang(R, S, U)}$ est $[${R}${S}]$.\n$$${cs(R, S, U)} = \\frac{${R}${S}}{${S}${U}} = \\frac{${adj}}{${hyp}}${this.gcd(adj, hyp) > 1 ? ` = ${this.formatFraction(adj, hyp)}` : ''}$$\n**Conclusion :** $${cs(R, S, U)} = ${this.formatFraction(adj, hyp)}$.`,
            _v: { k: '4G2.cosVal', adj, hyp }
          });
        }
      ],
      2: [
        () => {
          const [R, S, U] = noms();
          const H = this.randInt(5, 20), a = this.randInt(20, 70);
          if (a === 60) return null;
          const x = r1(H * Math.cos(rad(a)));
          return Q({
            title: 'Calculer un côté adjacent',
            statement: `${fig(R, S, U, `${a}°`, { [S + U]: `${H} cm`, [R + S]: '?' }, R + S)}Le triangle $${R}${S}${U}$ est rectangle en $${R}$, avec $${S}${U} = ${H}$ cm et $${ang(R, S, U)} = ${a}^\\circ$.\n**Calculer $${R}${S}$, en cm, arrondi au dixième.**`,
            answer: String(x),
            hint1: `${H_FORM} Écris cette égalité avec les noms des côtés.`,
            hint2: `Le côté cherché est au numérateur : multiplie l'hypoténuse par le cosinus de l'angle. ${H_MODE}`,
            solution: `Dans le triangle $${R}${S}${U}$ rectangle en $${R}$ :\n$$${cs(R, S, U)} = \\frac{${R}${S}}{${S}${U}} \\quad\\text{donc}\\quad ${R}${S} = ${H} \\times \\cos(${a}^\\circ) \\approx ${fd(x)}$$\n**Conclusion :** $${R}${S} \\approx ${fd(x)}$ cm.`,
            _v: { k: '4G2.cosAdjL', H, a }
          });
        },
        () => {
          const [R, S, U] = noms();
          let adj, hyp, tries = 0;
          do { hyp = this.randInt(5, 16); adj = this.randInt(2, hyp - 1); } while (++tries < 50 && Math.abs(adj / hyp - 0.5) < 0.05);
          if (Math.abs(adj / hyp - 0.5) < 0.05) return null;
          const x = deg(adj / hyp);
          return Q({
            title: 'Calculer un angle avec le cosinus',
            statement: `${fig(R, S, U, '?', { [R + S]: `${adj} cm`, [S + U]: `${hyp} cm` }, '')}Le triangle $${R}${S}${U}$ est rectangle en $${R}$, avec $${R}${S} = ${adj}$ cm et $${S}${U} = ${hyp}$ cm.\n**Calculer la mesure de l'angle $${ang(R, S, U)}$, arrondie au degré.**`,
            answer: String(x),
            hint1: `${H_FORM} Écris sa valeur exacte sous forme de fraction.`,
            hint2: `Utilise ensuite la touche $\\cos^{-1}$ (ou Arccos) de la calculatrice avec cette fraction. ${H_MODE}`,
            solution: `Dans le triangle $${R}${S}${U}$ rectangle en $${R}$ :\n$$${cs(R, S, U)} = \\frac{${R}${S}}{${S}${U}} = \\frac{${adj}}{${hyp}}$$\nÀ la calculatrice (touche $\\cos^{-1}$), on obtient $${ang(R, S, U)} \\approx ${x}^\\circ$.\n**Conclusion :** l'angle mesure environ $${x}^\\circ$.`,
            _v: { k: '4G2.cosAngle', adj, hyp }
          });
        },
        () => {
          const [R, S, U] = noms();
          const H = this.randInt(4, 15), a = this.randChoice([25, 30, 35, 40, 50, 55, 65, 70]);
          const X = `${R}${S}`;
          return this._h4_mcq('4G2', t, {
            title: 'Choisir le bon calcul',
            statement: `${fig(R, S, U, `${a}°`, { [S + U]: `${H} cm`, [R + S]: '?' }, R + S)}Le triangle $${R}${S}${U}$ est rectangle en $${R}$, avec $${S}${U} = ${H}$ cm et $${ang(R, S, U)} = ${a}^\\circ$.\n**Quel calcul donne $${X}$ ?**`,
            hint1: `${H_FORM} Écris cette égalité avec les noms des côtés.`,
            hint2: 'Dans cette égalité, le côté cherché est au numérateur : pense au produit en croix pour l\'isoler.',
            solution: `$${cs(R, S, U)} = \\dfrac{${X}}{${S}${U}}$ et l'hypoténuse $[${S}${U}]$ est au dénominateur. On multiplie donc par sa longueur.\n**Conclusion :** $${X} = ${H} \\times \\cos(${a}^\\circ)$.`,
            _v: { k: '4G2.cosCalc', X, H, a }
          }, `$${X} = ${H} \\times \\cos(${a}^\\circ)$`, [`$${X} = \\dfrac{${H}}{\\cos(${a}^\\circ)}$`, `$${X} = \\dfrac{\\cos(${a}^\\circ)}{${H}}$`, `$${X} = ${a} \\times \\cos(${H}^\\circ)$`]);
        }
      ],
      3: [
        () => {
          const [R, S, U] = noms();
          const adj = this.randInt(3, 12), a = this.randInt(25, 75);
          if (a === 60) return null;
          const x = r1(adj / Math.cos(rad(a)));
          return Q({
            title: 'Calculer une hypoténuse',
            statement: `${fig(R, S, U, `${a}°`, { [R + S]: `${adj} cm`, [S + U]: '?' }, S + U)}Le triangle $${R}${S}${U}$ est rectangle en $${R}$, avec $${R}${S} = ${adj}$ cm et $${ang(R, S, U)} = ${a}^\\circ$.\n**Calculer $${S}${U}$, en cm, arrondi au dixième.**`,
            answer: String(x),
            hint1: `${H_FORM} Ici, c'est le dénominateur qui est inconnu.`,
            hint2: `Avec un produit en croix : la longueur cherchée multipliée par le cosinus est égale au côté adjacent. Divise donc le côté adjacent par le cosinus. ${H_MODE}`,
            solution: `Dans le triangle $${R}${S}${U}$ rectangle en $${R}$ :\n$$${cs(R, S, U)} = \\frac{${R}${S}}{${S}${U}} \\quad\\text{donc}\\quad ${S}${U} = \\frac{${adj}}{\\cos(${a}^\\circ)} \\approx ${fd(x)}$$\n**Conclusion :** $${S}${U} \\approx ${fd(x)}$ cm.`,
            _v: { k: '4G2.cosHyp', adj, a }
          });
        },
        () => {
          const [a, , c] = this.randChoice(TR.slice(0, 6));
          const [k1, k2] = this.randChoice([[2, 1], [3, 1], [3, 2], [4, 1], [4, 3], [5, 2], [5, 3], [5, 4]]);
          const AB = a * k1, AC = c * k1, AD = a * k2, AE = c * k2;
          const cosEmbSvg = (lAB, lAC, lAD) => {
            const T = (x, y, t, o = '') => `<text x="${x}" y="${y}" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="var(--text-main, #0f172a)"${o}>${t}</text>`;
            const L = (x, y, t, o = '') => `<text x="${x}" y="${y}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="var(--text-muted, #475569)"${o}>${t}</text>`;
            return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n<svg class="geo-svg-figure" viewBox="0 0 300 195" width="300" height="195" style="max-width:290px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangle ABC rectangle en B, avec D sur [AB] et E sur [AC]">`
              + '<polygon points="70,20 70,170 270,170" fill="rgba(59, 130, 246, 0.04)" stroke="var(--text-main, #334155)" stroke-width="2" stroke-linejoin="round"/>'
              + '<line x1="70" y1="110" x2="190" y2="110" stroke="var(--primary, #2563eb)" stroke-width="2.2"/>'
              + '<path d="M 70 158 L 82 158 L 82 170" fill="none" stroke="var(--primary, #2563eb)" stroke-width="1.6"/>'
              + '<line x1="40" y1="20" x2="40" y2="170" stroke="var(--primary, #2563eb)" stroke-width="1.2" stroke-dasharray="2,2"/><line x1="35" y1="20" x2="45" y2="20" stroke="var(--primary, #2563eb)" stroke-width="1.2"/><line x1="35" y1="170" x2="45" y2="170" stroke="var(--primary, #2563eb)" stroke-width="1.2"/>'
              + T(70, 13, 'A', ' text-anchor="middle"') + T(62, 186, 'B', ' text-anchor="middle"') + T(280, 186, 'C', ' text-anchor="middle"') + T(62, 115, 'D', ' text-anchor="end"') + T(196, 104, 'E')
              + L(30, 95, `${lAB} cm`, ' text-anchor="middle" transform="rotate(-90 30 95)"') + L(78, 72, `${lAD} cm`) + L(236, 126, `${lAC} cm`)
              + '</svg>\n</div>\n\n';
          };
          return Q({
            title: 'Cosinus et triangles emboîtés',
            statement: `${cosEmbSvg(ft(AB), ft(AC), ft(AD))}Le triangle $ABC$ est rectangle en $B$. Le point $D$ appartient à $[AB]$, le point $E$ à $[AC]$, et $(DE) \\parallel (BC)$. On donne $AB = ${AB}$ cm, $AC = ${AC}$ cm et $AD = ${AD}$ cm. La figure n'est pas à l'échelle.\n**En écrivant de deux façons le cosinus de l'angle $\\widehat{BAC}$, calculer $AE$ (en cm).**`,
            answer: String(AE),
            hint1: 'Comme $(DE) \\parallel (BC)$ et $(BC) \\perp (AB)$, le triangle $ADE$ est aussi rectangle, en $D$. L\'angle $\\widehat{BAC}$ appartient aux deux triangles.',
            hint2: 'Écris le cosinus de cet angle dans chaque triangle, puis égale les deux quotients et termine par un produit en croix.',
            solution: `$(DE) \\parallel (BC)$ et $(BC) \\perp (AB)$, donc $(DE) \\perp (AB)$ : le triangle $ADE$ est rectangle en $D$.\nL'angle $\\widehat{BAC}$ est commun aux deux triangles rectangles, donc :\n$$\\cos(\\widehat{BAC}) = \\frac{AB}{AC} = \\frac{AD}{AE}, \\quad\\text{soit}\\quad \\frac{${AB}}{${AC}} = \\frac{${AD}}{AE}$$\nPar produit en croix, $AE = \\dfrac{${AD} \\times ${AC}}{${AB}} = ${AE}$.\n**Conclusion :** $AE = ${AE}$ cm.`,
            _v: { k: '4G2.cosEmb', AB, AC, AD }
          });
        }
      ],
      4: [
        () => {
          const L = this.randChoice([3, 3.5, 4, 4.5, 5, 5.5, 6, 7, 8]), a = this.randInt(60, 80);
          const d = L * Math.cos(rad(a));
          const h = r1(Math.sqrt(L * L - d * d));
          return Q({
            title: 'Défi : la hauteur atteinte par une échelle',
            statement: `${fig('P', 'S', 'H', `${a}°`, { SH: `${ft(L)} m`, PH: '? m' }, 'PH')}Une échelle $[SH]$ de $${fd(L)}$ m est appuyée contre un mur vertical. Elle forme un angle de $${a}^\\circ$ avec le sol horizontal. Le point $P$ est le pied du mur.\n**À quelle hauteur $PH$ arrive-t-elle ? Donner le résultat en mètres, arrondi au dixième.**`,
            answer: String(h),
            hint1: 'Le cosinus donne d\'abord la distance $PS$ entre le pied de l\'échelle et le mur. Le théorème de Pythagore donne ensuite la hauteur.',
            hint2: 'Garde la valeur complète de $PS$ à la calculatrice : n\'arrondis qu\'à la toute fin, sinon le résultat peut changer.',
            solution: `**Étape 1 (cosinus).** Dans le triangle $PSH$ rectangle en $P$, $PS = ${fd(L)} \\times \\cos(${a}^\\circ)$, soit $PS \\approx ${fd(r1(d))}$ m (on garde la valeur complète en mémoire).\n**Étape 2 (Pythagore).** $PH^2 = SH^2 - PS^2 = ${fd(L)}^2 - PS^2$.\n**Étape 3.** À la calculatrice, $PH \\approx ${fd(h)}$.\n**Conclusion :** l'échelle arrive à environ $${fd(h)}$ m de hauteur.`,
            _v: { k: '4G2.cosEchelle', L, a }
          });
        },
        () => {
          const [a, b, c] = this.randChoice(TR);
          const k = this.randInt(1, 3);
          const AB = a * k, BC = b * k, AC = c * k;
          const x = deg(a / c);
          const P = [{ n: 'A', x: 0.6, y: 0.6 }, { n: 'B', x: 9.4, y: 0.6 }, { n: 'C', x: 9.4, y: 5.6 }, { n: 'D', x: 0.6, y: 5.6 }];
          return Q({
            title: 'Défi : angle dans un rectangle',
            statement: `${this._h4_svgTri(P, [], [[P[0], P[2], true]])}$ABCD$ est un rectangle tel que $AB = ${AB}$ cm et $BC = ${BC}$ cm. La figure n'est pas à l'échelle.\n**Calculer la mesure de l'angle $\\widehat{BAC}$, arrondie au degré.**`,
            answer: String(x),
            hint1: 'Le triangle $ABC$ est rectangle en $B$. Il te manque son hypoténuse : calcule-la d\'abord.',
            hint2: 'Le théorème de Pythagore donne la diagonale. Écris ensuite le cosinus de l\'angle sous forme de fraction, puis utilise la touche $\\cos^{-1}$ de la calculatrice.',
            solution: `**Étape 1 (Pythagore).** $ABCD$ est un rectangle, donc le triangle $ABC$ est rectangle en $B$ : $AC^2 = ${AB}^2 + ${BC}^2 = ${AB * AB} + ${BC * BC} = ${AC * AC}$, donc $AC = ${AC}$ cm.\n**Étape 2 (cosinus).** $\\cos(\\widehat{BAC}) = \\dfrac{AB}{AC} = \\dfrac{${AB}}{${AC}}$.\n**Étape 3.** À la calculatrice, $\\widehat{BAC} \\approx ${x}^\\circ$.\n**Conclusion :** l'angle mesure environ $${x}^\\circ$.`,
            _v: { k: '4G2.cosDiag', AB, BC }
          });
        }
      ]
    };
    return T[t];
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4G2() {
      const m = rnd(3, 9), h = 2 * m;
      if (Math.random() < 0.5) {
        return {
          type: 'relations', sujet: 'droite des milieux', intro: `**Pour aller plus loin** (non exigible en 4e).\n\nDans un triangle $ABC$, $M$ est le milieu de $[AB]$, $N$ celui de $[AC]$, et $MN = ${m}$ cm. ${nom()} cherche $BC$.`, fausse: 2, v: { MN: m, BC: h },
          lignes: [{ t: '$M$ et $N$ sont les milieux de deux côtés, donc $(MN)$ est parallèle à $(BC)$.', c: null }, { t: 'La droite des milieux donne $BC = MN \\div 2$.', c: `BC = MN/2` }, `$BC = ${dec(m / 2)}$`],
          pourquoi: 'C\'est $MN$ qui vaut la moitié de $BC$ : le petit segment est le segment des milieux.',
          correction: `$BC = 2 \\times ${m} = ${h}$ cm.`,
          demande: 'Combien mesure $BC$, en centimètres ?', reponse: h, cible: 'BC',
          indice: 'Sur une figure, lequel des deux segments est le plus long ?', indice2: 'Le segment qui joint deux milieux mesure la moitié du troisième côté.'
        };
      }
      return {
        type: 'relations', sujet: 'cercle circonscrit', intro: `**Pour aller plus loin** (non exigible en 4e).\n\nLe triangle $ABC$ est rectangle en $A$ et $BC = ${h}$ cm. $O$ est le centre de son cercle circonscrit. ${nom()} cherche $OA$.`, fausse: 2, v: { BC: h, OA: m, OB: m },
        lignes: [{ t: '$O$ est le milieu de l\'hypoténuse $[BC]$ : $OB = BC \\div 2$.', c: 'OB = BC/2' }, { t: '$[OA]$ est un diamètre du cercle : $OA = BC$.', c: 'OA = BC' }, `$OA = ${h}$`],
        pourquoi: '$O$ est le centre et $A$ est un point du cercle : $[OA]$ est un **rayon**.',
        correction: `$OA = OB = ${h} \\div 2 = ${m}$ cm.`,
        demande: 'Combien mesure $OA$, en centimètres ?', reponse: m, cible: 'OA',
        indice: 'Trace le cercle : quel segment est un diamètre ?', indice2: 'Un rayon relie le centre à un point du cercle.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4G2"] = "004ebf";
