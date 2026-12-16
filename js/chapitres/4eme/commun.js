// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js : ne pas modifier.
window.MathsGenerators.registerCollege({
getPythagoreanTriple(allowDecimals = true) {
    // Triplets « raisonnables » pour le collège : hypoténuse ≤ 60 (≤ 30 avec un facteur décimal),
    // carrés calculables sans calculatrice lourde.
    const primitiveTriples = [
      [3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]
    ];
    const scales = allowDecimals
      ? [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]
      : [1, 2, 3, 4, 5, 6, 8, 10];
    const pool = [];
    for (const base of primitiveTriples) {
      for (const k of scales) {
        const c = base[2] * k;
        if (c > 60) continue;
        if (!Number.isInteger(k) && c > 30) continue;
        pool.push([base, k]);
      }
    }
    const [base, k] = this.randChoice(pool);
    const a = +(base[0] * k).toFixed(2);
    const b = +(base[1] * k).toFixed(2);
    const c = +(base[2] * k).toFixed(2);
    return { a, b, c };
  },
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
buildRightTriangleSvg({
    name = "ABC",
    right = "A",
    hyp = "BC",
    s1 = "AB",
    s2 = "AC",
    lenHyp = null,
    lenS1 = null,
    lenS2 = null,
    unknown = null,
    showRightAngle = true,
    unit = "cm",
    orientation = 0
  }) {
    let o1 = hyp.replace(right, '')[0] || 'B';
    let o2 = hyp.replace(right, '').replace(o1, '')[0] || 'C';
    if (s1 && s1.includes(o2)) {
      const tmp = o1;
      o1 = o2;
      o2 = tmp;
    }

    const w = 270;
    const h = 175;
    const ori = (orientation !== undefined && orientation !== null) ? orientation : this.randInt(0, 3);

    let rPt, o1Pt, o2Pt;
    let rLabel, o1Label, o2Label;
    let s1LabelPt, s2LabelPt, hypLabelPt;
    let raSquare;

    if (ori === 0) {
      rPt = { x: 50, y: 135 };
      o1Pt = { x: 220, y: 135 };
      o2Pt = { x: 50, y: 35 };

      rLabel = { x: 34, y: 152 };
      o1Label = { x: 236, y: 140 };
      o2Label = { x: 50, y: 22 };

      s1LabelPt = { x: 135, y: 154 };
      s2LabelPt = { x: 28, y: 85 };
      hypLabelPt = { x: 148, y: 75 };

      raSquare = "M 50,123 L 62,123 L 62,135";
    } else if (ori === 1) {
      rPt = { x: 220, y: 135 };
      o1Pt = { x: 50, y: 135 };
      o2Pt = { x: 220, y: 35 };

      rLabel = { x: 236, y: 152 };
      o1Label = { x: 34, y: 140 };
      o2Label = { x: 220, y: 22 };

      s1LabelPt = { x: 135, y: 154 };
      s2LabelPt = { x: 242, y: 85 };
      hypLabelPt = { x: 122, y: 75 };

      raSquare = "M 220,123 L 208,123 L 208,135";
    } else if (ori === 2) {
      rPt = { x: 50, y: 40 };
      o1Pt = { x: 220, y: 40 };
      o2Pt = { x: 50, y: 140 };

      rLabel = { x: 34, y: 28 };
      o1Label = { x: 236, y: 44 };
      o2Label = { x: 48, y: 158 };

      s1LabelPt = { x: 135, y: 24 };
      s2LabelPt = { x: 28, y: 90 };
      hypLabelPt = { x: 148, y: 104 };

      raSquare = "M 50,52 L 62,52 L 62,40";
    } else {
      rPt = { x: 220, y: 40 };
      o1Pt = { x: 50, y: 40 };
      o2Pt = { x: 220, y: 140 };

      rLabel = { x: 236, y: 28 };
      o1Label = { x: 34, y: 44 };
      o2Label = { x: 220, y: 158 };

      s1LabelPt = { x: 135, y: 24 };
      s2LabelPt = { x: 242, y: 90 };
      hypLabelPt = { x: 122, y: 104 };

      raSquare = "M 220,52 L 208,52 L 208,40";
    }

    const uSuffix = unit ? ` ${unit}` : '';
    const textHyp = (unknown === 'hyp' || lenHyp === '?') ? `?${uSuffix}` : (lenHyp !== null ? `${lenHyp}${uSuffix}` : '');
    const textS1 = (unknown === 's1' || lenS1 === '?') ? `?${uSuffix}` : (lenS1 !== null ? `${lenS1}${uSuffix}` : '');
    const textS2 = (unknown === 's2' || lenS2 === '?') ? `?${uSuffix}` : (lenS2 !== null ? `${lenS2}${uSuffix}` : '');

    let highlightPath = '';
    if (unknown === 'hyp' || lenHyp === '?') {
      highlightPath = `<line x1="${o1Pt.x}" y1="${o1Pt.y}" x2="${o2Pt.x}" y2="${o2Pt.y}" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" />`;
    } else if (unknown === 's1' || lenS1 === '?') {
      highlightPath = `<line x1="${rPt.x}" y1="${rPt.y}" x2="${o1Pt.x}" y2="${o1Pt.y}" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" />`;
    } else if (unknown === 's2' || lenS2 === '?') {
      highlightPath = `<line x1="${rPt.x}" y1="${rPt.y}" x2="${o2Pt.x}" y2="${o2Pt.y}" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" />`;
    }

    return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
      `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:270px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
      `  <polygon points="${rPt.x},${rPt.y} ${o1Pt.x},${o1Pt.y} ${o2Pt.x},${o2Pt.y}" fill="rgba(59, 130, 246, 0.05)" stroke="var(--text-main, #334155)" stroke-width="2" stroke-linejoin="round" />\n` +
      (highlightPath ? `  ${highlightPath}\n` : '') +
      (showRightAngle ? `  <path d="${raSquare}" fill="rgba(37, 99, 235, 0.15)" stroke="var(--primary, #2563eb)" stroke-width="1.8" />\n` : '') +
      `  <text x="${rLabel.x}" y="${rLabel.y}" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${right}</text>\n` +
      `  <text x="${o1Label.x}" y="${o1Label.y}" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${o1}</text>\n` +
      `  <text x="${o2Label.x}" y="${o2Label.y}" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">${o2}</text>\n` +
      (textS1 ? `  ${this.buildSvgPill(s1LabelPt.x, s1LabelPt.y, textS1, unknown === 's1' || lenS1 === '?')}\n` : '') +
      (textS2 ? `  ${this.buildSvgPill(s2LabelPt.x, s2LabelPt.y, textS2, unknown === 's2' || lenS2 === '?')}\n` : '') +
      (textHyp ? `  ${this.buildSvgPill(hypLabelPt.x, hypLabelPt.y, textHyp, unknown === 'hyp' || lenHyp === '?')}\n` : '') +
      `</svg>\n</div>\n\n`;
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
buildLadderSvg({ L = 10, d = 6, h = '?', unknown = null }) {
    const w = 280;
    const height = 180;
    const pFoot = { x: 75, y: 145 };
    const pTop = { x: 210, y: 35 };

    const isUnkL = (unknown === 'L' || L === '?' || L === '? m');
    const isUnkH = (unknown === 'h' || h === '?' || h === '? m');
    const isUnkD = (unknown === 'd' || d === '?' || d === '? m');

    const strL = isUnkL ? 'L = ? m' : `L = ${L} m`;
    const strD = isUnkD ? 'd = ? m' : `d = ${d} m`;
    const strH = isUnkH ? 'h = ? m' : `h = ${h} m`;

    const ladderColor = isUnkL ? '#ef4444' : '#b45309';
    const rungColor = isUnkL ? '#dc2626' : '#d97706';

    const rungs = [];
    for (let i = 1; i <= 6; i++) {
      const t = i / 7;
      const rx = pFoot.x + t * (pTop.x - pFoot.x);
      const ry = pFoot.y + t * (pTop.y - pFoot.y);
      const dx = pTop.x - pFoot.x;
      const dy = pTop.y - pFoot.y;
      const len = Math.hypot(dx, dy);
      const nx = -dy / len * 6;
      const ny = dx / len * 6;
      rungs.push(`<line x1="${Math.round(rx - nx)}" y1="${Math.round(ry - ny)}" x2="${Math.round(rx + nx)}" y2="${Math.round(ry + ny)}" stroke="${rungColor}" stroke-width="1.8" />`);
    }

    return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
      `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${height}" width="${w}" height="${height}" style="max-width:270px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
      `  <line x1="20" y1="145" x2="265" y2="145" stroke="var(--text-main, #334155)" stroke-width="2.5" />\n` +
      `  <path d="M 30,145 L 20,155 M 70,145 L 60,155 M 110,145 L 100,155 M 150,145 L 140,155 M 190,145 L 180,155 M 230,145 L 220,155" stroke="#94a3b8" stroke-width="1.2" />\n` +
      `  <line x1="210" y1="20" x2="210" y2="145" stroke="#64748b" stroke-width="4" stroke-linecap="round" />\n` +
      `  <path d="M 210,133 L 198,133 L 198,145" fill="rgba(37, 99, 235, 0.15)" stroke="var(--primary, #2563eb)" stroke-width="1.6" />\n` +
      `  <line x1="${pFoot.x}" y1="${pFoot.y}" x2="${pTop.x}" y2="${pTop.y}" stroke="${ladderColor}" stroke-width="2.6" stroke-linecap="round" />\n` +
      `  ${rungs.join('\n  ')}\n` +
      `  ${this.buildSvgPill(130, 80, strL, isUnkL)}\n` +
      `  ${this.buildSvgPill(142, 163, strD, isUnkD)}\n` +
      `  ${this.buildSvgPill(238, 90, strH, isUnkH)}\n` +
      `</svg>\n</div>\n\n`;
  },
_h4_run(ch, tier, mastery) {
    const t = this.resolveTier(tier);
    const cfg = this._h4_cfg()[ch] || {};
    const fams = this['_h4_fams' + ch](t) || [];
    const wBase = cfg.bw && cfg.bw[t - 1] !== undefined ? cfg.bw[t - 1] : 2;
    let q = null;
    for (let k = 0; k < 20 && !q; k++) {
      const r = Math.random() * (fams.length + wBase);
      if (r < wBase) {
        q = this['_h4_base' + ch](t, mastery);
        if (q && cfg.skip && cfg.skip.test(q.title || '')) q = null;
      } else {
        q = fams[Math.min(fams.length - 1, Math.floor(r - wBase))].call(this);
      }
    }
    return this._h4_finish(ch, t, q, cfg);
  },
_h4_finish(ch, t, q, cfg) {
    if (!q) return q;
    q.chapterId = ch;
    q.tier = t;
    if (!q.type) q.type = 'exact';
    // Titres : pas de « (4ème) » ni de « Défi 3ème » dans un chapitre de 4e
    q.title = String(q.title || '').replace(/\s*\(\d+ème\)\s*$/, '').replace(/^Défi \d+ème\s*:\s*/, 'Défi : ');
    // Vocabulaire de 4e : on résout « l'équation », sans référence à l'ensemble des réels
    q.statement = String(q.statement).replace(/(Résoudre)\s+dans\s+\$\\mathbb\{R\}\$\s+/g, '$1 ');
    if (!q._v) {
      for (const [re, p] of (cfg.patch || [])) {
        if (!re.test(q.title)) continue;
        if (p.h1) q.hint1 = typeof p.h1 === 'function' ? p.h1.call(this, q) : p.h1;
        if (p.h2) q.hint2 = typeof p.h2 === 'function' ? p.h2.call(this, q) : p.h2;
        if (p.pre) q.solution = `${p.pre}\n\n${q.solution}`;
        if (p.post) q.solution = `${q.solution}\n\n${typeof p.post === 'function' ? p.post.call(this, q) : p.post}`;
        break;
      }
    }
    // Constantes de cours (60 min, 100 %, 180°…) citées dans un indice : coïncidence avec la réponse assumée
    if (/^(60|100|1000|90|180|360|3600)$/.test(String(q.answer))) q._hintLeakOk = true;
    if (!q.hint2 || q.hint2 === q.hint1) q.hint2 = cfg.h2 || 'Relis la propriété du cours correspondant à cette question, puis applique-la étape par étape.';
    // 4N2 : la forme irréductible relève de la 3e ; une fraction égale à la réponse, même partiellement simplifiée, est acceptée
    if ((ch === '4N2' || ch === '4D2') && q.acceptUnreduced !== false) q.acceptUnreduced = true;
    // 4G2 : droite des milieux et cercle circonscrit dépassent les repères de 4e (Thalès y reste au programme) : signalés « Pour aller plus loin »
    if (ch === '4G2' && !/Thalès/.test(q.title) && /milieu|cercle|médiane|centre|inscrit/i.test(q.title)) {
      const defi = q.title.startsWith('Défi : ');
      const titre = defi ? q.title.slice(7) : q.title;
      q.title = (defi ? 'Défi, pour aller plus loin : ' : 'Pour aller plus loin : ') + titre.charAt(0).toLowerCase() + titre.slice(1);
      q.statement = '**Pour aller plus loin** (non exigible en 4e).\n' + q.statement;
    }
    return q;
  },
_h4_Q(ch, t, o) {
    return Object.assign({ chapterId: ch, tier: t, type: 'exact' }, o);
  },
_h4_mcq(ch, t, o, good, bad) {
    const options = this.shuffle([good, ...bad]);
    return Object.assign({ chapterId: ch, tier: t, type: 'mcq', options, correctIndex: options.indexOf(good), answer: good }, o);
  },
_h4_r(v) {
    const s = this.formatDecimal(v);
    return v < 0 ? `(${s})` : s;
  },
_h4_fr(n, d, simp = true) {
    if (simp) return this.formatFraction(n, d);
    const neg = (n < 0) !== (d < 0) && n !== 0;
    return `${neg ? '-' : ''}\\frac{${Math.abs(n)}}{${Math.abs(d)}}`;
  },
_h4_prodSol(lhs, nums, dens, opts = {}) {
    const { lead = '', sign = '' } = opts;
    const N = nums.slice(), D = dens.slice(), fac = [];
    for (let i = 0; i < N.length; i++) { // facteurs identiques d'abord
      for (let j = 0; j < D.length; j++) {
        if (N[i] > 1 && N[i] === D[j]) { fac.push(N[i]); N[i] = 1; D[j] = 1; break; }
      }
    }
    for (let i = 0; i < N.length; i++) { // puis diviseurs communs : à l'issue de ce passage, tout numérateur est premier avec tout dénominateur
      for (let j = 0; j < D.length; j++) {
        const g = this.gcd(N[i], D[j]);
        if (g > 1) { fac.push(g); N[i] /= g; D[j] /= g; }
      }
    }
    const prod = a => a.reduce((x, y) => x * y, 1);
    const R = `${sign}${this.formatFraction(prod(N), prod(D))}`;
    const head = `${lhs} = ${lead ? `${lead} = ` : ''}${sign}\\frac{${nums.join(' \\times ')}}{${dens.join(' \\times ')}}`;
    if (!fac.length) return `$$${head} = ${R}$$`;
    const n1 = N.filter(x => x > 1), d1 = D.filter(x => x > 1);
    const pre = lhs ? `${lhs} = ` : '';
    let end;
    if (n1.length <= 1 && d1.length <= 1) end = `${pre}${R}`;
    else if (!d1.length) end = `${pre}${sign}${n1.join(' \\times ')} = ${R}`;
    else end = `${pre}${sign}\\frac{${n1.length ? n1.join(' \\times ') : '1'}}{${d1.join(' \\times ')}} = ${R}`;
    const names = fac.map(g => `$${g}$`);
    const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} et ${names[names.length - 1]}` : names[0];
    return `$$${head}$$\nOn simplifie avant de multiplier (facteur${fac.length > 1 ? 's' : ''} commun${fac.length > 1 ? 's' : ''} : ${list}) :\n$$${end}$$`;
  },
_h4_sumSol(lhs, a, b, op, p, q) {
    const L = b * q / this.gcd(b, q);
    const A = a * L / b, P = p * L / q, T = op === '+' ? A + P : A - P;
    const chain = [`${this._h4_fr(a, b)} ${op} ${this._h4_fr(p, q)}`];
    if (b !== L || q !== L) chain.push(`\\frac{${A}}{${L}} ${op} \\frac{${P}}{${L}}`);
    chain.push(this._h4_fr(T, L, false));
    if (this.gcd(Math.abs(T), L) > 1) chain.push(this._h4_fr(T, L));
    return `$$${lhs} = ${chain.join(' = ')}$$`;
  },
_h4_svgGrid(pts, polys = [], xmin = -6, xmax = 6, ymin = -5, ymax = 5) {
    const u = 22, W = (xmax - xmin) * u, H = (ymax - ymin) * u;
    const X = x => (x - xmin) * u, Y = y => (ymax - y) * u;
    // Marge de 20 : l'étiquette d'un point placé sur le bord droit ou haut du quadrillage reste lisible.
    let s = `<svg viewBox="-20 -20 ${W + 40} ${H + 40}" width="${Math.min(360, W + 40)}" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Repère quadrillé">`;
    for (let x = xmin; x <= xmax; x++) s += `<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}" stroke="#cbd5e1" stroke-width="${x === 0 ? 1.6 : 0.6}"/>`;
    for (let y = ymin; y <= ymax; y++) s += `<line x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}" stroke="#cbd5e1" stroke-width="${y === 0 ? 1.6 : 0.6}"/>`;
    if (xmin <= 0 && xmax >= 0 && ymin <= 0 && ymax >= 0) {
      s += `<text x="${X(0) - 10}" y="${Y(0) + 13}" font-size="11" fill="#64748b">0</text><text x="${X(1) - 3}" y="${Y(0) + 13}" font-size="11" fill="#64748b">1</text><text x="${X(0) - 10}" y="${Y(1) + 4}" font-size="11" fill="#64748b">1</text>`;
    }
    for (const pl of polys) {
      const d = pl.p.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ');
      s += `<${pl.closed ? 'polygon' : 'polyline'} points="${d}" fill="${pl.fill || 'none'}" stroke="${pl.c || '#2563eb'}" stroke-width="2"${pl.dash ? ' stroke-dasharray="5 4"' : ''}/>`;
    }
    for (const p of pts) {
      s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.5" fill="${p.c || '#0f172a'}"/><text x="${X(p.x) + 5}" y="${Y(p.y) - 6}" font-size="14" font-weight="bold" fill="${p.c || '#0f172a'}">${p.n}</text>`;
    }
    return s + '</svg>';
  },
_h4_svgCurve(pts, xs, ys, xLabel = 'x', yLabel = 'y') {
    const W = 300, H = 210, ml = 34, mb = 24, mt = 10, mr = 14;
    const X = x => ml + (x - xs.min) / (xs.max - xs.min) * (W - ml - mr);
    const Y = y => H - mb - (y - ys.min) / (ys.max - ys.min) * (H - mb - mt);
    const fmt = v => String(v).replace('.', ',');
    let s = `<svg viewBox="0 0 ${W} ${H}" width="320" style="max-width:100%;display:block;margin:0.5rem auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Représentation graphique">`;
    for (let x = xs.min; x <= xs.max + 1e-9; x += xs.step) s += `<line x1="${X(x)}" y1="${Y(ys.min)}" x2="${X(x)}" y2="${Y(ys.max)}" stroke="#e2e8f0"/><text x="${X(x)}" y="${H - 8}" font-size="10" text-anchor="middle" fill="#475569">${fmt(+x.toFixed(4))}</text>`;
    for (let y = ys.min; y <= ys.max + 1e-9; y += ys.step) s += `<line x1="${X(xs.min)}" y1="${Y(y)}" x2="${X(xs.max)}" y2="${Y(y)}" stroke="#e2e8f0"/><text x="${ml - 4}" y="${Y(y) + 3}" font-size="10" text-anchor="end" fill="#475569">${fmt(+y.toFixed(4))}</text>`;
    s += `<line x1="${X(xs.min)}" y1="${Y(ys.min)}" x2="${X(xs.max)}" y2="${Y(ys.min)}" stroke="#334155" stroke-width="1.4"/><line x1="${X(xs.min)}" y1="${Y(ys.min)}" x2="${X(xs.min)}" y2="${Y(ys.max)}" stroke="#334155" stroke-width="1.4"/>`;
    if (xs.min < 0 && xs.max > 0) s += `<line x1="${X(0)}" y1="${Y(ys.min)}" x2="${X(0)}" y2="${Y(ys.max)}" stroke="#334155" stroke-width="1.2"/>`;
    if (ys.min < 0 && ys.max > 0) s += `<line x1="${X(xs.min)}" y1="${Y(0)}" x2="${X(xs.max)}" y2="${Y(0)}" stroke="#334155" stroke-width="1.2"/>`;
    s += `<polyline points="${pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.4"/>`;
    s += `<text x="${W - 4}" y="${Y(ys.min) - 4}" font-size="11" text-anchor="end" fill="#0f172a">${xLabel}</text><text x="${ml + 4}" y="${mt + 8}" font-size="11" fill="#0f172a">${yLabel}</text>`;
    return s + '</svg>';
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
_h4_figStat(W, H, label, inner, maxW = 360) {
    return `<div class="geo-figure-wrapper" style="text-align:center; margin:0.85rem auto;"><svg class="geo-svg-figure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="max-width:${maxW}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${inner}</svg></div>\n`;
  },
_h4_svgPie(parts) {
    const W = 420, H = 236, cx = 210, cy = 118, r = 82, C = ['#2563eb', '#f59e0b', '#10b981', '#db2777', '#7c3aed'];
    const P = (a, R) => [cx + R * Math.sin(a * Math.PI / 180), cy - R * Math.cos(a * Math.PI / 180)];
    let inner = '', lab = '', a = 0;
    parts.forEach((p, i) => {
      const [x1, y1] = P(a, r), [x2, y2] = P(a + p.d, r), [lx, ly] = P(a + p.d / 2, r + 10), dx = lx - cx;
      inner += `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${p.d > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${C[i % C.length]}" fill-opacity="0.7" stroke="var(--text-main, #334155)" stroke-width="1.2"/>`;
      lab += this._h5_tx(lx, ly + 4, p.t, { anchor: Math.abs(dx) < 4 ? 'middle' : dx > 0 ? 'start' : 'end', size: 12 });
      a += p.d;
    });
    return this._h4_figStat(W, H, `Diagramme circulaire. ${parts.map(p => p.t).join(' ; ')}.`, inner + lab, 380);
  },
_h4_svgBatons(v, e, xLabel, yLabel = 'Effectif') {
    const W = 360, H = 240, ml = 40, mr = 16, mt = 26, mb = 46, top = Math.max(...e), y0 = H - mb;
    const Y = n => y0 - n * (H - mb - mt) / top, step = v.length > 1 ? (W - ml - mr - 52) / (v.length - 1) : 0, X = i => ml + 26 + i * step;
    let inner = '';
    for (let n = 0; n <= top; n++) inner += this._h5_ln(ml, Y(n), W - mr, Y(n), { stroke: 'var(--border-color, #cbd5e1)', w: 0.8 }) + this._h5_tx(ml - 6, Y(n) + 4, n, { anchor: 'end', size: 11, weight: 500 });
    inner += this._h5_ln(ml, y0, W - mr, y0) + this._h5_ln(ml, y0, ml, mt - 8);
    v.forEach((x, i) => { inner += this._h5_ln(X(i), y0, X(i), Y(e[i]), { stroke: '#2563eb', w: 6 }) + this._h5_ln(X(i), y0, X(i), y0 + 4, { w: 1.2 }) + this._h5_tx(X(i), y0 + 18, x, { size: 12 }); });
    inner += this._h5_tx(ml - 4, 14, yLabel, { anchor: 'start', size: 12 }) + this._h5_tx((ml + W - mr) / 2, H - 8, xLabel, { size: 12 });
    return this._h4_figStat(W, H, `Diagramme en bâtons. ${v.map((x, i) => `${x} : effectif ${e[i]}`).join(' ; ')}.`, inner);
  },
_h4_cfg() {
    if (this._h4_cfgCache) return this._h4_cfgCache;
    const C = {};
    {
      const VAR = 'Une variable contient une valeur ; « mettre [V] à … » remplace cette valeur, « ajouter … à [V] » l\'augmente. Les instructions s\'exécutent dans l\'ordre, de haut en bas.';
      const SI = 'Instruction « si … alors … sinon … » : si la condition est vraie, seul le bloc « alors » est exécuté ; sinon, seul le bloc « sinon ».';
      C['4A1'] = {
        bw: [2, 2, 2, 2],
        h2: VAR,
        patch: [
          [/Programme de calcul Scratch avec variables/, { h1: 'Suis les instructions dans l\'ordre en notant la valeur des variables après chaque ligne.', h2: `${VAR} Ici, la multiplication est faite avant l'ajout car elle est écrite avant dans le script.` }],
          [/Affectation d'une variable/, { h1: 'La variable a une valeur de départ, puis l\'instruction « ajouter » modifie cette valeur.', h2: VAR }],
          [/Test conditionnel Si/, { h1: 'Compare la valeur de la variable au nombre de la condition : la condition est-elle vraie ou fausse ?', h2: SI }],
          [/nombre relatif/, { h1: 'Exécute les deux instructions dans l\'ordre ; pour la multiplication, applique la règle des signes.', h2: `${VAR} Règle des signes : le produit de deux nombres de signes contraires est négatif.` }],
          [/Retrouver le nombre de départ/, { h1: 'Remonte le script en partant du résultat : chaque instruction est remplacée par l\'opération inverse, dans l\'ordre inverse.', h2: 'L\'opération inverse de « multiplier par $k$ » est « diviser par $k$ » ; celle de « ajouter $a$ » est « soustraire $a$ ».' }],
          [/variable et condition/, { h1: 'Teste la condition avec la valeur donnée, puis effectue uniquement le calcul de la branche correspondante.', h2: SI }],
          [/mise au carré/, { h1: 'Exécute les instructions dans l\'ordre : la mise au carré porte sur la nouvelle valeur de x.', h2: `${VAR} Mettre au carré : $x \\times x$.` }],
          [/Boucle répéter jusqu'à/, { h1: 'Note la valeur du compteur après chaque tour et arrête-toi dès que la condition devient vraie.', h2: 'Boucle « répéter jusqu\'à ce que condition » : la condition est testée avant chaque tour ; dès qu\'elle est vraie, la boucle s\'arrête.' }]
        ]
      };
    }
    {
      const MOY = 'Moyenne d\'une série : $\\bar{x} = \\frac{\\text{somme des valeurs}}{\\text{effectif total}}$.';
      const POND = 'Moyenne pondérée : $\\bar{x} = \\frac{\\text{somme des (valeur} \\times \\text{coefficient ou effectif)}}{\\text{somme des coefficients ou des effectifs}}$.';
      C['4D1'] = {
        bw: [1.5, 1.5, 0, 0],
        h2: MOY,
        patch: [
          [/Calcul de la moyenne d'une série/, { h1: 'Additionne toutes les valeurs de la série, puis divise par le nombre de valeurs.', h2: MOY }],
          [/Moyenne de \d+ notes/, { h1: 'Compte les notes, fais leur somme, puis partage cette somme équitablement entre les notes.', h2: MOY }],
          [/Note manquante/, { h1: 'Calcule le total des points nécessaire pour atteindre la moyenne visée sur toutes les notes, puis retire les points déjà obtenus.', h2: `${MOY} Donc somme des valeurs = moyenne $\\times$ effectif.` }],
          [/pondérée par les effectifs/, { h1: 'Chaque note compte autant de fois que d\'élèves l\'ont obtenue : multiplie chaque note par son effectif, additionne, puis divise par l\'effectif total.', h2: POND }],
          [/coefficients d'évaluation/, { h1: 'Multiplie chaque note par son coefficient, additionne, puis divise par la somme des coefficients.', h2: POND }]
        ]
      };
    }
    {
      const CONTR = 'Événement contraire : $P(\\text{non } A) = 1 - P(A)$. La somme des probabilités de toutes les issues d\'une expérience vaut 1.';
      const EQUI = 'Situation d\'équiprobabilité : $P = \\frac{\\text{nombre d\'issues favorables}}{\\text{nombre total d\'issues}}$.';
      const ARBRE = 'Sur un arbre, on multiplie les probabilités le long d\'un chemin, et on additionne les probabilités des chemins qui réalisent l\'événement.';
      C['4D2'] = {
        bw: [2.5, 2.5, 0.5, 0.5],
        h2: CONTR,
        patch: [
          [/Calcul de l'événement contraire/, { h1: 'L\'événement et son contraire se partagent toutes les issues : leurs probabilités se complètent jusqu\'à 1.', h2: CONTR }],
          [/contraire sous forme de fraction/, { h1: 'Écris 1 sous la forme d\'une fraction de même dénominateur, puis soustrais.', h2: `${CONTR} Et $1 = \\frac{n}{n}$.` }],
          [/Somme des probabilités/, { h1: 'Pense à un exemple simple (une pièce : pile ou face). Que vaut la somme des deux probabilités ?', h2: 'Une probabilité est comprise entre 0 et 1. L\'événement certain (« obtenir l\'une des issues possibles ») a pour probabilité 1.' }],
          [/Tirage sans succès/, { h1: 'Compte les billets perdants, ou utilise l\'événement contraire de « gagner ».', h2: `${CONTR} ${EQUI}` }],
          [/ne pas tirer une couleur/, { h1: 'Compte toutes les boules qui ne sont pas de la couleur citée, ou calcule la probabilité de cette couleur puis passe au contraire.', h2: `${CONTR} ${EQUI}` }],
          [/Ne pas obtenir un résultat donné/, { h1: 'Commence par la probabilité d\'obtenir ce résultat, puis utilise l\'événement contraire.', h2: `${CONTR} ${EQUI}` }],
          [/Deux lancers de pièces/, { h1: 'Dessine l\'arbre des deux lancers : combien y a-t-il de chemins, et lesquels conviennent ?', h2: `${ARBRE} Chaque chemin a ici la même probabilité.` }],
          [/deux épreuves successives/, { h1: 'Fais un arbre : première épreuve la pièce, deuxième épreuve le dé. Cherche la probabilité de chaque branche du chemin demandé.', h2: ARBRE }],
          [/tirage successif avec remise/i, { h1: 'Avec remise, la composition de l\'urne est la même aux deux tirages : la probabilité sur chaque branche du chemin est identique.', h2: ARBRE }],
          [/couleurs distinctes avec remise/, { h1: 'Deux chemins de l\'arbre donnent deux couleurs différentes (l\'ordre compte) : calcule chacun puis additionne.', h2: ARBRE }]
        ]
      };
    }
    {
      const TH = '**Théorème de Pythagore** : si un triangle est rectangle, alors le carré de la longueur de l\'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.';
      const REC = '**Réciproque** : si le carré du plus grand côté est égal à la somme des carrés des deux autres côtés, alors le triangle est rectangle (l\'angle droit est opposé au plus grand côté).';
      const CONTRAP = `${REC} **Pour aller plus loin** (contraposée) : s'il n'y a pas égalité, le triangle n'est pas rectangle.`;
      const HYP = 'Dans un triangle rectangle, l\'hypoténuse est le côté opposé à l\'angle droit ; c\'est le plus long des trois côtés.';
      C['4G1'] = {
        bw: [2, 1, 2, 2],
        h2: TH,
        patch: [
          [/Égalité de Pythagore/, { h1: 'Commence par repérer l\'angle droit sur la figure : le côté qui lui fait face joue un rôle particulier dans l\'égalité.', h2: `${HYP} ${TH}` }],
          [/Identifier l'hypoténuse/, { h1: 'Place ton doigt sur le sommet de l\'angle droit : l\'hypoténuse est le seul côté qui ne passe pas par ce sommet.', h2: HYP }],
          [/Sommet de l'angle droit/, { h1: 'Dans l\'égalité, un côté est seul dans un membre : c\'est l\'hypoténuse. Cherche ensuite le sommet commun aux deux autres côtés.', h2: `${TH} L'angle droit est le sommet opposé à l'hypoténuse.` }],
          [/Calcul de l'hypoténuse/, { h1: 'Écris l\'égalité de Pythagore en commençant par l\'hypoténuse, remplace les longueurs connues, puis termine par une racine carrée.', h2: TH }],
          [/Calcul d'un côté de l'angle droit/, { h1: 'L\'inconnue est un côté de l\'angle droit : après avoir écrit l\'égalité de Pythagore, isole son carré par une soustraction.', h2: `${TH} Si $a^2 = c^2 - b^2$ avec $a > 0$, alors $a = \\sqrt{c^2 - b^2}$.` }],
          [/Réciproque du théorème/, { h1: 'Repère le plus long côté, calcule séparément son carré et la somme des carrés des deux autres côtés, puis compare.', h2: REC }],
          [/contraposée du théorème/i, { h1: 'Calcule d\'une part le carré du plus long côté, d\'autre part la somme des carrés des deux autres côtés : les deux résultats sont-ils égaux ?', h2: CONTRAP }],
          [/Hauteur atteinte par une échelle/, { h1: 'Le mur et le sol sont perpendiculaires : l\'échelle est l\'hypoténuse du triangle rectangle et la hauteur cherchée est un côté de l\'angle droit.', h2: `${TH} Pour un côté de l'angle droit, on soustrait : $h^2 = L^2 - d^2$.` }],
          [/Longueur de l'échelle/, { h1: 'Le mur et le sol sont perpendiculaires : l\'échelle est l\'hypoténuse du triangle rectangle formé avec le mur et le sol.', h2: `${TH} Ici $L^2 = d^2 + h^2$.` }]
        ]
      };
    }
    {
      const CERC = '**Propriété** : si un triangle est rectangle, alors le centre de son cercle circonscrit est le milieu de l\'hypoténuse ; l\'hypoténuse est un diamètre et le rayon en est la moitié.';
      const MED = '**Propriété** : dans un triangle rectangle, la médiane issue du sommet de l\'angle droit mesure la moitié de l\'hypoténuse. **Réciproque** : si, dans un triangle, la médiane issue d\'un sommet mesure la moitié du côté opposé, alors le triangle est rectangle en ce sommet.';
      const MIL = '**Théorème de la droite des milieux** : dans un triangle, le segment qui joint les milieux de deux côtés est parallèle au troisième côté et mesure la moitié de sa longueur.';
      const INSC = '**Propriété** : si un triangle est inscrit dans un cercle et a pour côté un diamètre de ce cercle, alors il est rectangle et le diamètre est son hypoténuse.';
      C['4G2'] = {
        bw: [3, 3, 2, 2],
        h2: CERC,
        patch: [
          [/Rayon du cercle circonscrit/, { h1: 'Quel segment du triangle rectangle est un diamètre du cercle circonscrit ? Le rayon s\'en déduit.', h2: CERC }],
          [/hypoténuse via le cercle/, { h1: 'L\'hypoténuse est un diamètre du cercle circonscrit : compare un diamètre et un rayon.', h2: CERC }],
          [/Position du centre/, { h1: 'Le centre d\'un cercle est le milieu de chacun de ses diamètres. Quel côté du triangle rectangle est un diamètre ?', h2: 'Propriété : l\'hypoténuse d\'un triangle rectangle est un diamètre de son cercle circonscrit.' }],
          [/Médiane issue de l'angle droit/, { h1: 'La médiane cherchée relie le sommet de l\'angle droit au milieu de l\'hypoténuse : ce milieu est aussi le centre du cercle circonscrit.', h2: MED }],
          [/Réciproque de la médiane/, { h1: 'Compare la longueur de la médiane avec celle du côté opposé au sommet d\'où elle part.', h2: MED }],
          [/Distance du centre/, { h1: 'Le point $O$ est le centre du cercle circonscrit : il est à la même distance des trois sommets.', h2: CERC }],
          [/Théorème de la droite des milieux/, { h1: '$[IJ]$ relie les milieux de deux côtés : il est associé au troisième côté du triangle.', h2: MIL }],
          [/troisième côté via les milieux/, { h1: 'On connaît le segment qui joint deux milieux ; le troisième côté est dans le rapport inverse.', h2: MIL }],
          [/Périmètre et droite des milieux/, { h1: 'Applique le théorème de la droite des milieux à chacun des trois côtés du petit triangle, puis additionne.', h2: MIL }],
          [/demi-cercle/, { h1: 'Repère le côté qui est un diamètre du cercle : l\'angle droit est au sommet qui n\'appartient pas à ce côté.', h2: INSC }],
          [/Angles d'un triangle inscrit/, { h1: 'Commence par démontrer que le triangle est rectangle, puis utilise la somme des angles d\'un triangle.', h2: `${INSC} Dans un triangle rectangle, les deux angles aigus sont complémentaires (leur somme vaut $90^\\circ$).` }]
        ]
      };
    }
    {
      const CONS = '**Propriété** : une translation conserve les longueurs, les angles, les aires, le parallélisme et les milieux : l\'image d\'une figure est une figure superposable.';
      const DEF = 'Une translation fait glisser tous les points dans la même direction, dans le même sens et de la même longueur. Dans un repère, elle ajoute à chaque point le même décalage en abscisse et le même décalage en ordonnée.';
      C['4G3'] = {
        bw: [1, 2, 1, 0.6],
        h2: CONS,
        patch: [
          [/Conservation de la distance/, { h1: 'Une lettre et la même lettre avec un prime désignent un point et son image : repère le côté de départ qui correspond au côté demandé.', h2: CONS }],
          [/Conservation des angles/, { h1: 'Une lettre et la même lettre avec un prime désignent un point et son image : repère l\'angle de départ qui correspond à l\'angle demandé.', h2: CONS }],
          [/Conservation de l'aire/, { h1: 'L\'image d\'une figure par translation est superposable à la figure de départ : calcule l\'aire du rectangle de départ.', h2: CONS }],
          [/Image d'un point par une translation \(repère\)/, { h1: 'Calcule le décalage en abscisse et en ordonnée pour passer du premier point au deuxième, puis applique ce même décalage au troisième point.', h2: DEF }],
          [/Nature du quadrilatère/, { h1: 'Les segments joignant chaque point à son image sont parallèles, de même longueur et de même sens.', h2: '**Propriété** : si une translation transforme un premier point en un deuxième, et un troisième point en un quatrième, alors ces quatre points (pris dans l\'ordre point, image, image, point) forment un parallélogramme.' }],
          [/Image d'une droite/, { h1: 'Une translation fait glisser tous les points dans la même direction : la direction de la droite change-t-elle ?', h2: CONS }],
          [/Glissement d'une translation/, { h1: 'Une translation fait glisser une figure sans la tourner ni la déformer : compare le déplacement de chaque point.', h2: 'Tous les points d\'une figure subissent exactement le même déplacement que celui qui mène un point à son image.' }],
          [/Image d'un cercle et parallélogramme/, { h1: 'Les points $O$ et $M$ ont glissé de la même façon : quelle est la nature du quadrilatère $OO\'M\'M$ ?', h2: 'C\'est un parallélogramme : un de ses côtés a la longueur du glissement et un autre est un rayon du cercle.' }],
          [/Image du milieu/, { h1: 'Les points $A$ et $I$ ont glissé de la même façon : quelle est la nature du quadrilatère $AII\'A\'$ ?', h2: 'C\'est un parallélogramme : un de ses côtés est la moitié du segment $[AB]$ et un autre a la longueur du glissement.' }],
          [/Périmètre d'un parallélogramme formé/, { h1: 'Deux sommets du triangle ont glissé de la même façon : quelle est la nature du quadrilatère dont on cherche le périmètre ?', h2: 'C\'est un parallélogramme : un de ses côtés est un côté du triangle et un autre a la longueur du glissement.' }],
          [/Coordonnées et translation/, { h1: 'Ajoute le décalage horizontal à l\'abscisse et le décalage vertical à l\'ordonnée.', h2: DEF }],
          [/coordonnées négatives/, { h1: 'Un décalage vers la gauche diminue l\'abscisse ; un décalage vers le haut augmente l\'ordonnée.', h2: DEF }],
          [/Translation de points relatifs/, { h1: 'Ajoute à chaque coordonnée le décalage correspondant, en respectant les règles d\'addition des nombres relatifs.', h2: DEF }],
          [/Retrouver les coordonnées de départ/, { h1: 'Pour revenir au point de départ, on fait le déplacement inverse : on retranche chaque décalage.', h2: `${DEF} La translation inverse annule ce décalage.` }]
        ]
      };
    }
    {
      const PRISME = 'Volume d\'un prisme droit : $\\mathcal{V} = \\mathcal{B} \\times h$ (aire de la base $\\times$ hauteur).';
      const CYL = 'Volume d\'un cylindre de rayon $R$ et de hauteur $h$ : $\\mathcal{V} = \\mathcal{B} \\times h$, avec $\\mathcal{B} = \\pi R^2$.';
      const PYRA = 'Volume d\'une pyramide : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$ (aire de la base $\\times$ hauteur, le tout divisé par trois).';
      const CONE = 'Volume d\'un cône de rayon $R$ et de hauteur $h$ : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$, avec $\\mathcal{B} = \\pi R^2$.';
      const PYR = 'Volume d\'une pyramide ou d\'un cône : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$. Pour un cône de rayon $R$ : $\\mathcal{B} = \\pi R^2$.';
      C['4G4'] = {
        bw: [1, 1, 2, 0.5],
        h2: PYR,
        patch: [
          [/Volume d'un pavé droit/, { h1: 'Le pavé droit est un prisme dont la base est un rectangle : multiplie les trois dimensions.', h2: PRISME }],
          [/Volume d'un cube/, { h1: 'Les trois dimensions d\'un cube sont égales à son arête.', h2: `${PRISME} Pour un cube d'arête $c$ : $\\mathcal{V} = c^3$.` }],
          [/prisme droit à base triangulaire/, { h1: 'Calcule d\'abord l\'aire du triangle de base (triangle rectangle), puis multiplie par la hauteur du prisme.', h2: `${PRISME} Aire d'un triangle rectangle : produit des côtés de l'angle droit divisé par 2.` }],
          [/Volume d'un cylindre/, { h1: 'Calcule l\'aire du disque de base en gardant $\\pi$, puis multiplie par la hauteur.', h2: CYL }],
          [/Hauteur d'un cylindre/, { h1: 'Écris le volume sous la forme « aire de la base $\\times$ hauteur » : la hauteur s\'obtient par une division.', h2: CYL }],
          [/Aire de la base d'un cylindre/, { h1: 'La base d\'un cylindre est un disque : élève le rayon au carré.', h2: 'Aire d\'un disque de rayon $R$ : $\\mathcal{A} = \\pi R^2$.' }],
          [/Volume d'un cône de révolution/, { h1: 'Calcule d\'abord l\'aire du disque de base (en gardant $\\pi$), puis multiplie par la hauteur et divise par 3.', h2: CONE }],
          [/pyramide à base carrée/, { h1: 'L\'aire de la base est celle d\'un carré ; n\'oublie pas le facteur $\\frac{1}{3}$ propre aux pyramides.', h2: PYRA }],
          [/Contenance d'un prisme/, { h1: 'Pour obtenir directement des litres, convertis toutes les longueurs en décimètres avant de calculer.', h2: `${PRISME} Conversion : $1\\text{ L} = 1\\text{ dm}^3$.` }]
        ]
      };
    }
    {
      const SIG = "**Règle des signes** : le produit (ou le quotient) de deux nombres de même signe est positif ; de deux nombres de signes contraires, il est négatif.";
      const PRIO = "**Priorités opératoires** : parenthèses, puis puissances, puis multiplications et divisions (de gauche à droite), puis additions et soustractions.";
      C['4N1'] = {
        bw: [3, 3, 3, 1],
        h2: SIG,
        patch: [
          [/Produit de deux nombres|Quotient de deux nombres relatifs/, { h2: SIG, pre: '**Méthode.** On détermine le signe avec la règle des signes, puis on calcule le produit (ou le quotient) des distances à zéro.' }],
          [/Carré d'un nombre négatif entre parenthèses/, { h1: 'Le carré d\'un nombre est le produit de ce nombre par lui-même : écris ce produit en gardant les parenthèses.', h2: '$(-a)^2 = (-a) \\times (-a)$ : produit de deux nombres négatifs, donc positif.' }],
          [/Opposé d'un carré/, { h1: 'Sans parenthèses, l\'exposant ne porte que sur le nombre, pas sur le signe « $-$ ».', h2: 'Les puissances sont prioritaires : $-a^2 = -(a \\times a)$, alors que $(-a)^2 = (-a) \\times (-a)$.' }],
          [/Facteur manquant/, { h1: 'Pour trouver un facteur manquant, on divise le produit par le facteur connu.', h2: `Si $a \\times x = b$ (avec $a \\neq 0$), alors $x = \\frac{b}{a}$. ${SIG}`, pre: '**Méthode.** On cherche le nombre qui, multiplié par le facteur connu, donne le produit : c\'est un quotient.' }],
          [/Produit de trois nombres/, { h1: 'Avec trois facteurs : compte combien sont négatifs pour fixer le signe, puis multiplie les trois distances à zéro.', h2: 'Un produit de nombres relatifs non nuls est positif si le nombre de facteurs négatifs est pair, négatif s\'il est impair.' }],
          [/Produit de quatre nombres/, { h1: 'Regroupe les facteurs deux par deux : chaque paire de facteurs négatifs donne un produit positif. Il ne reste qu\'à regarder s\'il reste un signe « $-$ » isolé.', h2: 'Un produit de nombres relatifs non nuls est positif si le nombre de facteurs négatifs est pair, négatif s\'il est impair.' }],
          [/facteur nul/, { h2: 'Propriété : si l\'un des facteurs d\'un produit est nul, alors le produit est nul.' }],
          [/Signe d'un produit/, { h1: 'Les facteurs sans signe « $-$ » n\'influencent pas le signe du produit : concentre-toi uniquement sur les facteurs précédés d\'un signe « $-$ ».', h2: 'Regroupe ces facteurs deux par deux et applique la règle des signes à chaque paire ; regarde ensuite s\'il reste un facteur seul à la fin.' }],
          [/différence de deux produits/, { h1: 'Calcule séparément chacun des deux produits (attention aux signes), puis soustrais le second du premier.', h2: `Soustraire un nombre relatif, c'est ajouter son opposé : $a - (-b) = a + b$. ${PRIO}` }],
          [/addition et produit/, { h1: 'Le produit est prioritaire sur l\'addition : calcule-le d\'abord, puis ajoute le premier nombre.', h2: `${PRIO} ${SIG}` }],
          [/avec parenthèses/, { h1: 'Commence par la différence entre parenthèses, puis multiplie le résultat obtenu.', h2: `Soustraire un nombre, c'est ajouter son opposé. ${SIG}` }],
          [/Somme de deux produits/, { h1: 'Calcule séparément les deux produits en appliquant la règle des signes, puis additionne les deux résultats.', h2: `Pour additionner deux nombres de signes contraires, on soustrait les distances à zéro et on garde le signe de celui qui a la plus grande distance à zéro. ${PRIO}` }],
          [/Chaîne complexe/, { h1: 'Sépare l\'expression en deux blocs : la fraction d\'un côté, le produit de puissances de l\'autre. Pour chaque bloc, commence par le signe.', h2: `Puissances : $(-1)^n$ vaut $1$ si $n$ est pair et $-1$ si $n$ est impair. ${SIG}` }]
        ]
      };
    }
    {
      const PROD = 'Produit de fractions : $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$ ; on simplifie les facteurs communs au numérateur et au dénominateur.';
      const DIV = 'Diviser par un nombre non nul, c\'est multiplier par son inverse : $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.';
      const SUM = 'Somme de fractions : on les réduit au même dénominateur, puis on additionne les numérateurs en gardant ce dénominateur.';
      C['4N2'] = {
        bw: [2.5, 2.5, 2.5, 1],
        h2: PROD,
        patch: [
          [/^Produit de deux fractions/, { h1: 'Avant de multiplier, cherche si un numérateur et un dénominateur ont un diviseur commun : simplifier d\'abord évite les grands nombres.', h2: PROD }],
          [/Produit d'un entier et d'une fraction/, { h1: 'Un entier peut s\'écrire comme une fraction de dénominateur 1 : seul le numérateur est multiplié par l\'entier.', h2: `${PROD} Ici $n = \\frac{n}{1}$.` }],
          [/trois fractions en cascade/, { h1: 'Écris le produit sur une seule barre de fraction sans effectuer les multiplications, puis barre les facteurs présents à la fois en haut et en bas.', h2: PROD }],
          [/simplification croisée/, { h1: 'Repère le nombre qui apparaît à la fois dans un numérateur et dans un dénominateur : il se simplifie avant tout calcul.', h2: `${PROD} Un même facteur au numérateur et au dénominateur se simplifie : $\\frac{a \\times k}{k \\times b} = \\frac{a}{b}$.` }],
          [/Division de fractions/, { h1: 'Transforme la division en multiplication : garde la première fraction et renverse la seconde.', h2: DIV }],
          [/Division d'une fraction par un entier/, { h1: 'Écris l\'entier comme une fraction, puis multiplie par son inverse.', h2: `${DIV} L'inverse de l'entier $n$ est $\\frac{1}{n}$.` }],
          [/Division d'un entier par une fraction/, { h1: 'Remplace « diviser par la fraction » par « multiplier par la fraction renversée ».', h2: DIV }],
          [/Inverse d'une fraction/, { h1: 'Deux nombres sont inverses l\'un de l\'autre lorsque leur produit est égal à 1.', h2: 'L\'inverse de $\\frac{a}{b}$ (avec $a \\neq 0$ et $b \\neq 0$) est $\\frac{b}{a}$ : on échange numérateur et dénominateur.' }],
          [/soustraction et produit/, { h1: 'Le produit est prioritaire : commence par lui, puis soustrais en mettant au même dénominateur.', h2: `${PROD} ${SUM}` }],
          [/division puis addition/, { h1: 'La division est prioritaire sur l\'addition : remplace-la par une multiplication par l\'inverse, puis additionne.', h2: `${DIV} ${SUM}` }],
          [/addition et produit/, { h1: 'Ne commence pas par l\'addition : la multiplication est prioritaire.', h2: `${PROD} ${SUM}` }],
          [/parenthèses prioritaires/, { h1: 'Calcule d\'abord la somme entre parenthèses (même dénominateur), puis multiplie le résultat par la dernière fraction.', h2: `${SUM} ${PROD}` }],
          [/Fraction à étages/, { h1: 'Calcule séparément le numérateur et le dénominateur de la grande fraction, chacun sous la forme d\'une seule fraction, puis divise.', h2: `Une fraction de fractions est un quotient : $\\dfrac{\\frac{a}{b}}{\\frac{c}{d}} = \\frac{a}{b} \\times \\frac{d}{c}$. ${SUM}` }]
        ]
      };
    }
    {
      const P10 = 'Pour $n$ entier positif : $10^n = 1\\underbrace{0\\dots0}_{n \\text{ zéros}}$ et $10^{-n} = \\frac{1}{10^n}$, dont l\'écriture décimale a son chiffre 1 au $n$-ième rang après la virgule.';
      const R10 = 'Règles de calcul : $10^n \\times 10^m = 10^{n+m}$, $\\frac{10^n}{10^m} = 10^{n-m}$ et $(10^n)^m = 10^{n \\times m}$.';
      const SCI = 'Écriture scientifique : $a \\times 10^k$ avec $1 \\le a < 10$ et $k$ entier relatif.';
      C['4N3'] = {
        bw: [4, 2.5, 2, 1],
        h2: R10,
        patch: [
          [/Écriture décimale d'une puissance/, { h1: 'Regarde le signe de l\'exposant : positif, on écrit des zéros après le 1 ; négatif, le 1 se place après la virgule.', h2: P10 , pre: '**Méthode.** Pour $n > 0$, $10^n$ s\'écrit avec un 1 suivi de $n$ zéros et $10^{-n} = \\frac{1}{10^n}$ a son chiffre 1 au $n$-ième rang après la virgule.' }],
          [/Puissance d'un nombre entier/, { h1: 'L\'exposant indique combien de fois le nombre est écrit comme facteur : écris le produit puis calcule-le étape par étape.', h2: 'Pour $n$ entier positif, $a^n = a \\times a \\times \\dots \\times a$ ($n$ facteurs égaux à $a$).' , pre: '**Méthode.** On écrit la puissance comme un produit de facteurs égaux, puis on calcule de proche en proche.' }],
          [/Nombre de zéros/, { h1: 'Écris quelques puissances de 10 simples ($10^1$, $10^2$…) et observe le lien entre l\'exposant et le nombre de zéros.', h2: P10 , pre: '**Méthode.** Pour $n$ entier positif, $10^n$ s\'écrit avec un 1 suivi de $n$ zéros.' }],
          [/Exposant 0 ou 1/, { h1: 'Pense à la suite des puissances : chaque fois que l\'exposant diminue de 1, on divise par le nombre. Que se passe-t-il quand on descend jusqu\'aux petits exposants ?', h2: 'Une puissance d\'exposant $n$ est un produit de $n$ facteurs égaux. Avec un seul facteur, le nombre reste inchangé ; pour l\'exposant zéro, on prolonge la suite des puissances en divisant encore une fois par le nombre (la convention vaut pour tout nombre non nul).' }],
          [/Puissance d'un nombre négatif/, { h1: 'Écris la puissance comme un produit de facteurs négatifs et compte-les pour trouver le signe.', h2: 'Un produit de facteurs négatifs est positif si leur nombre est pair, négatif s\'il est impair. Attention : $(-a)^n$ n\'est pas $-a^n$.' , pre: '**Méthode.** On écrit le produit des facteurs négatifs ; le signe dépend de la parité de l\'exposant.' }],
          [/Regrouper des facteurs 2 et 5/, { h1: 'Écris chaque puissance sous forme développée, puis forme des paires $2 \\times 5$ : chaque paire vaut 10.', h2: 'Un produit de facteurs tous égaux à 10 s\'écrit comme une puissance de 10 : l\'exposant est le nombre de facteurs.' }],
          [/Puissance d'une puissance de/, { h1: 'Écris la puissance extérieure comme un produit de puissances de 10 identiques.', h2: R10 }],
          [/Calcul combiné de puissances/, { h1: 'Traite d\'abord le numérateur (produit de puissances de 10), puis la division.', h2: R10 }],
          [/Produit de puissances de/, { h1: 'Même base 10 : seuls les exposants se combinent. Attention aux exposants négatifs.', h2: R10 }],
          [/Quotient de puissances de/, { h1: 'Même base 10 : on soustrait l\'exposant du dénominateur à celui du numérateur, avec des parenthèses si l\'exposant est négatif.', h2: R10 }],
          [/Écriture décimale à partir/, { h1: 'Multiplier par une puissance de 10 d\'exposant positif revient à décaler la virgule vers la droite (en ajoutant des zéros).', h2: P10 , pre: '**Méthode.** Multiplier par $10^n$ ($n > 0$) décale la virgule de $n$ rangs vers la droite.' }],
          [/petit nombre décimal/, { h1: 'Repère le premier chiffre non nul : c\'est lui qui doit se retrouver seul avant la virgule. Compte de combien de rangs la virgule se déplace.', h2: `${SCI} Un nombre compris entre 0 et 1 a un exposant $k$ négatif.` , pre: '**Méthode.** On place la virgule après le premier chiffre non nul et on compte de combien de rangs elle s\'est déplacée vers la droite : l\'exposant est l\'opposé de ce nombre.' }],
          [/grand nombre/, { h1: 'Place la virgule juste après le premier chiffre et compte de combien de rangs elle s\'est déplacée vers la gauche.', h2: `${SCI} Un nombre supérieur à 10 a un exposant $k$ positif.` , pre: '**Méthode.** On place la virgule après le premier chiffre et on compte de combien de rangs elle s\'est déplacée vers la gauche : c\'est l\'exposant.' }],
          [/Grand quotient de puissances/, { h1: 'Regroupe les nombres décimaux d\'un côté et les puissances de 10 de l\'autre, puis normalise l\'écriture obtenue.', h2: `${R10} ${SCI}` }]
        ]
      };
    }
    {
      const DEF = 'Définition : pour $a \\ge 0$, $\\sqrt{a}$ est le nombre positif dont le carré vaut $a$. Ainsi $(\\sqrt{a})^2 = a$ et, pour $b \\ge 0$, $\\sqrt{b^2} = b$.';
      const CAR = 'Le carré d\'un nombre $a$ est $a^2 = a \\times a$ ; il est toujours positif ou nul.';
      C['4N4'] = {
        bw: [3, 3, 2, 1],
        h2: DEF,
        patch: [
          [/Carré d'un nombre entier/, { h1: 'Élever au carré, c\'est multiplier le nombre par lui-même.', h2: CAR , pre: '**Méthode.** Le carré d\'un nombre est le produit de ce nombre par lui-même.' }],
          [/Carré d'une dizaine/, { h1: 'Écris le nombre comme un produit par 10, puis élève chaque facteur au carré.', h2: `${CAR} De plus $(a \\times b)^2 = a^2 \\times b^2$ et $10^2 = 100$.` , pre: '**Méthode.** $(a \\times 10)^2 = a^2 \\times 10^2 = a^2 \\times 100$.' }],
          [/Carré d'un nombre négatif/, { h1: 'Écris le carré sous forme de produit de deux facteurs égaux, en gardant les parenthèses, puis applique la règle des signes.', h2: `${CAR} Le produit de deux nombres négatifs est positif.` , pre: '**Méthode.** $(-a)^2 = (-a) \\times (-a)$ : produit de deux nombres négatifs, donc positif.' }],
          [/Carré d'un nombre décimal/, { h1: 'Multiplie comme des entiers, puis place la virgule : le résultat a deux fois plus de chiffres après la virgule que le nombre de départ.', h2: CAR , pre: '**Méthode.** On multiplie comme des entiers puis on place la virgule (deux fois plus de décimales).' }],
          [/carré d'une racine carrée/, { h1: 'Relis la définition de la racine carrée : quel est le carré du nombre $\\sqrt{a}$ ?', h2: DEF , pre: '**Méthode.** Par définition, $\\sqrt{a}$ est le nombre positif dont le carré vaut $a$ : donc $(\\sqrt{a})^2 = a$.' }],
          [/Racine carrée exacte/, { h1: 'Cherche parmi les carrés que tu connais celui qui est égal au nombre sous le radical.', h2: DEF , pre: '**Méthode.** On cherche le nombre positif dont le carré est égal au nombre sous le radical.' }],
          [/centaine entière/, { h1: 'Le nombre sous la racine se termine par deux zéros : sa racine est un nombre terminé par un zéro. Utilise la table des carrés.', h2: `${DEF} Le carré d'un nombre terminé par un zéro se termine par deux zéros.` , pre: '**Méthode.** On cherche le nombre positif dont le carré est égal au nombre sous le radical (un multiple de 10).' }],
          [/somme de carrés/, { h1: 'Calcule d\'abord l\'expression sous le radical (carrés puis somme), puis cherche sa racine carrée.', h2: `${DEF} Attention : $\\sqrt{a^2 + b^2} \\neq a + b$.` }],
          [/Encadrement d'une racine/, { h1: 'Encadre le nombre sous le radical par deux carrés parfaits consécutifs.', h2: 'Pour des nombres positifs, $a^2 < N < b^2$ entraîne $a < \\sqrt{N} < b$.' }],
          [/Somme et différence de racines/, { h1: 'Chaque radical contient un carré parfait : remplace chaque racine par sa valeur entière, puis calcule de gauche à droite.', h2: `${DEF} Attention : $\\sqrt{a} + \\sqrt{b} \\neq \\sqrt{a + b}$.` }],
          [/différence de carrés/, { h1: 'Calcule les deux carrés, fais la différence sous le radical, puis cherche la racine carrée du résultat.', h2: `${DEF} Attention : $\\sqrt{a^2 - b^2} \\neq a - b$.` }],
          [/Opérations combinées sous le radical/, { h2: `${DEF} Priorités : on calcule sous le radical avant d'extraire la racine, puis les produits avant les sommes.` }]
        ]
      };
    }
    {
      const DIST = 'Distributivité : $k(a + b) = k \\times a + k \\times b$ et $k(a - b) = k \\times a - k \\times b$ (attention au signe de $k$).';
      const EQ = 'On ne change pas les solutions d\'une équation en ajoutant ou en soustrayant un même nombre aux deux membres, ni en les multipliant ou divisant par un même nombre non nul.';
      const DD = 'Double distributivité : $(a + b)(c + d) = ac + ad + bc + bd$.';
      C['4N5'] = {
        bw: [3, 3, 4, 3],
        skip: /degré 3|degré 4/,
        h2: EQ,
        patch: [
          [/simple distributivité/, { h1: 'Multiplie le facteur placé devant la parenthèse par chacun des termes de la parenthèse, en gardant le signe qui précède chaque terme.', h2: DIST }],
          [/Développer un produit par un nombre/, { h1: 'Écris les deux produits : le nombre placé devant la parenthèse fois le terme en $x$, puis ce nombre fois le second terme, avec son signe.', h2: DIST }],
          [/facteur négatif/, { h1: 'Le facteur devant la parenthèse est négatif : multiplie-le par chacun des deux termes de la parenthèse, en appliquant la règle des signes.', h2: `${DIST} Le produit de deux nombres de signes contraires est négatif.` }],
          [/Développer puis réduire avec constante/, { h1: 'Développe la parenthèse, puis regroupe les nombres sans $x$ entre eux.', h2: `${DIST} Réduire : on additionne les nombres entre eux et les termes en $x$ entre eux.` }],
          [/Factorisation par un facteur commun/, { h1: 'Factoriser, c\'est faire le chemin inverse du développement : quel nombre faut-il multiplier par le facteur commun pour retrouver le second terme ?', h2: 'Factorisation : $k \\times a + k \\times b = k(a + b)$.' }],
          [/ax \+ b = c/, { h1: 'Commence par éliminer le nombre ajouté au terme en $x$ (opération inverse dans les deux membres), puis divise par le coefficient de $x$.', h2: EQ }],
          [/ax - b = c/, { h1: 'Commence par éliminer le nombre soustrait (ajoute-le aux deux membres), puis divise par le coefficient de $x$.', h2: EQ }],
          [/b - ax = c/, { h1: 'Isole le terme en $x$ en soustrayant le nombre de gauche aux deux membres ; le coefficient de $x$ est alors négatif.', h2: `${EQ} Diviser par un nombre négatif change le signe du résultat.` }],
          [/quotient \$\\frac\{x\}\{a\} \+ b = c\$|Équation avec quotient(?!s)/, { h1: 'Isole d\'abord le quotient $\\frac{x}{a}$, puis multiplie les deux membres par son dénominateur.', h2: EQ }],
          [/Tester si un nombre est solution/, { h1: 'Remplace $x$ par la valeur proposée dans le membre de gauche, calcule, puis compare avec le membre de droite.', h2: 'Un nombre est solution d\'une équation si, en remplaçant l\'inconnue par ce nombre, les deux membres sont égaux.' }],
          [/inconnue des deux côtés \(terme/, { h1: 'Rassemble les termes en $x$ dans un même membre et les nombres dans l\'autre ; le coefficient obtenu peut être négatif.', h2: EQ }],
          [/l'inconnue des deux côtés/, { h1: 'Soustrais le plus petit terme en $x$ aux deux membres pour que $x$ n\'apparaisse plus que d\'un côté.', h2: EQ }],
          [/parenthèses \$k\(x \+ a\) = b\$|Équation avec parenthèses/, { h1: 'Deux méthodes : développer le membre de gauche, ou diviser d\'abord les deux membres par le facteur placé devant la parenthèse.', h2: `${DIST} ${EQ}` }],
          [/précédées d'un « - »/, { h1: 'Une parenthèse précédée d\'un signe « $-$ » : on la supprime en changeant le signe de chacun des termes qu\'elle contient.', h2: 'Règle de suppression des parenthèses : $a - (b + c) = a - b - c$ et $a - (b - c) = a - b + c$.' }],
          [/parenthèse et inconnue des deux côtés/, { h1: 'Développe d\'abord le membre de gauche, puis regroupe les termes en $x$ d\'un côté et les nombres de l\'autre.', h2: `${DIST} ${EQ}` }],
          [/forme fractionnaire/, { h1: 'Multiplie les deux membres par le dénominateur pour supprimer la fraction, puis résous l\'équation obtenue.', h2: EQ }],
          [/somme de deux parenthèses/, { h1: 'Développe les deux produits, réduis le membre de gauche, puis résous.', h2: `${DIST} ${EQ}` }],
          [/carré d'une parenthèse/, { h1: 'Écris le carré comme le produit de deux parenthèses identiques, puis multiplie chaque terme de la première par chaque terme de la seconde.', h2: `${DD} De plus $ax \\times ax = a^2x^2$.` }],
          [/produit de deux parenthèses/, { h1: 'Multiplie chaque terme de la première parenthèse par chaque terme de la seconde : tu obtiens quatre produits. Réduis ensuite les deux termes en $x$.', h2: `${DD} De plus $ax \\times cx = (a \\times c)x^2$.` }],
          [/distributivité des deux côtés/, { h1: 'Développe chacun des deux membres, puis regroupe les termes en $x$ d\'un côté et les nombres de l\'autre.', h2: `${DIST} ${EQ}` }],
          [/termes en \$x\^2\$ se simplifient/, { h1: 'Développe le membre de gauche par double distributivité : que remarques-tu pour les termes en $x^2$ des deux côtés ?', h2: `${DD} Si un même terme apparaît dans les deux membres, on peut le soustraire des deux côtés.` }],
          [/produits en croix/, { h1: 'Supprime les dénominateurs grâce à l\'égalité des produits en croix, puis développe et résous.', h2: `Pour $b \\neq 0$ et $d \\neq 0$ : $\\frac{a}{b} = \\frac{c}{d}$ équivaut à $a \\times d = b \\times c$. ${EQ}` }],
          [/Équation complexe : suppression/, { h1: 'Développe le premier produit, puis supprime la parenthèse précédée d\'un « $-$ » en changeant les signes de ses termes.', h2: `${DIST} Et $a - (b + c) = a - b - c$.` }]
        ]
      };
    }
    {
      const PROP = 'Dans une situation de proportionnalité, on passe d\'une grandeur à l\'autre en multipliant toujours par le même nombre (coefficient de proportionnalité) ; on peut aussi utiliser le passage à l\'unité.';
      const PCT = 'Prendre $t\\,\\%$ d\'une quantité $Q$, c\'est calculer $\\frac{t}{100} \\times Q$.';
      const VIT = 'Vitesse moyenne : $v = \\frac{d}{t}$, donc $d = v \\times t$ et $t = \\frac{d}{v}$ ; la durée doit être exprimée dans l\'unité de la vitesse (en heures pour des km/h).';
      C['4P1'] = {
        bw: [3, 2, 2.5, 1],
        h2: PROP,
        patch: [
          [/Quatrième proportionnelle/, { h1: 'Cherche par quel nombre on multiplie la première valeur pour obtenir celle qui lui correspond, puis applique ce même nombre.', h2: PROP }],
          [/recette de cuisine/, { h1: 'Passe par la quantité nécessaire pour une seule personne, puis multiplie.', h2: PROP }],
          [/Prix proportionnel/, { h1: 'Calcule le prix d\'un kilogramme (prix unitaire), puis multiplie par la masse voulue.', h2: PROP }],
          [/montant d'une réduction/, { h1: 'La réduction est un pourcentage du prix de départ : traduis « $p$ % de » par une multiplication.', h2: PCT }],
          [/Prix final après réduction/, { h1: 'Calcule le montant de la réduction, puis retire-le du prix de départ.', h2: PCT }],
          [/Montant d'une augmentation/, { h1: 'L\'augmentation est un pourcentage du loyer de départ : traduis « $p$ % de » par une multiplication.', h2: PCT }],
          [/Calculer un pourcentage/, { h1: 'Écris la proportion sous forme de fraction (partie sur total), puis exprime-la sur 100.', h2: 'Pourcentage $= \\frac{\\text{partie}}{\\text{total}} \\times 100$.' }],
          [/Vitesse moyenne sur un trajet de \d+h/, { h1: 'Convertis la durée en heures décimales (une demi-heure, c\'est 0,5 h), puis divise la distance par la durée.', h2: VIT }],
          [/Vitesse moyenne sur un trajet de \d+ min/, { h1: 'La vitesse est demandée en km/h : convertis d\'abord les minutes en fraction d\'heure (division par 60).', h2: VIT }],
          [/Distance parcourue/, { h1: 'Convertis la durée en heures décimales, puis multiplie par la vitesse.', h2: VIT }],
          [/Durée d'un trajet/, { h1: 'Calcule la durée en heures (distance divisée par vitesse), puis convertis-la en minutes.', h2: `${VIT} Et $1\\text{ h} = 60\\text{ min}$.` }],
          [/Vitesse moyenne sur deux étapes/, { h1: 'La vitesse moyenne n\'est pas la moyenne des deux vitesses : calcule la durée de chaque tronçon, puis divise la distance totale par la durée totale.', h2: VIT }]
        ]
      };
    }
    {
      const IMG = 'Pour calculer la valeur obtenue à partir d\'une formule, on remplace $x$ par la valeur de départ (entre parenthèses si elle est négative) et on respecte les priorités opératoires.';
      const ANT = 'Pour retrouver une valeur de départ, on remplace $y$ par la valeur obtenue dans la formule et on résout l\'équation ; dans un tableau de valeurs, on repère la colonne correspondante.';
      const PROG = 'Un programme de calcul s\'effectue étape par étape, dans l\'ordre ; chaque étape porte sur le résultat de l\'étape précédente.';
      C['4P2'] = {
        bw: [2.5, 2, 2, 2],
        h2: IMG,
        patch: [
          [/Calcul direct à partir d'une formule/, { h1: 'Remplace la lettre par le nombre donné, puis effectue d\'abord la multiplication.', h2: IMG }],
          [/Formule avec soustraction/, { h1: 'Après avoir remplacé $x$, la multiplication passe avant la soustraction.', h2: IMG }],
          [/Formule et valeur de départ négative/, { h1: 'Remplace $x$ par le nombre négatif entre parenthèses, applique la règle des signes au produit, puis ajoute.', h2: IMG }],
          [/Formule avec un carré/, { h1: 'Le carré ne porte que sur $x$ : calcule-le d\'abord, puis multiplie par le coefficient.', h2: `${IMG} Les puissances passent avant les multiplications.` }],
          [/Programme de calcul : résultat obtenu/, { h1: 'Suis le programme dans l\'ordre : la multiplication porte sur le résultat de l\'addition (pense aux parenthèses).', h2: PROG }],
          [/Programme de calcul à deux opérations/, { h1: 'Effectue les deux étapes du programme dans l\'ordre où elles sont écrites.', h2: PROG }],
          [/Lecture dans un tableau/, { h1: 'Dans un tableau de valeurs, la valeur obtenue se lit sous la valeur de départ, sur la ligne des $y$.', h2: 'Dans un tableau de valeurs, la première ligne contient les valeurs de départ $x$, la seconde les valeurs obtenues $y$.' }],
          [/Carré d'un nombre négatif dans une formule/, { h1: 'Remplace $x$ par le nombre négatif entre parenthèses : le carré d\'un nombre négatif est positif.', h2: `${IMG} Attention : $(-a)^2 = a^2$ alors que $-a^2$ est négatif.` }],
          [/parenthèse et carré/, { h1: 'Calcule d\'abord la parenthèse, puis le carré, et ajoute en dernier.', h2: `${IMG} Ordre : parenthèses, puissances, puis additions.` }],
          [/Retrouver une valeur de départ$/, { h1: 'Remplace $y$ par la valeur donnée : tu obtiens une équation d\'inconnue $x$ à résoudre.', h2: ANT }],
          [/Valeur de départ avec soustraction/, { h1: 'Écris l\'équation « formule = valeur donnée », puis isole $x$ en commençant par le nombre soustrait.', h2: ANT }],
          [/Lire une valeur de départ dans un tableau/, { h1: 'Cette fois, cherche le nombre sur la ligne des $y$, puis remonte sur la ligne des $x$.', h2: ANT }],
          [/Valeur de départ qui donne 0/, { h1: 'Écris l\'équation « formule = 0 », puis isole $x$.', h2: ANT }]
        ]
      };
    }
    this._h4_cfgCache = C;
    return C;
  },
_h3a_m(k, xs, lead = true) {
    // produit k × xs (xs déjà écrit, entre parenthèses s'il est négatif) sans « 1 × » ni « -1 × »
    if (k === 1) return lead ? xs.replace(/^\((.*)\)$/, '$1') : xs;
    if (k === -1) return lead ? `-${xs}` : `(-${xs})`;
    return `${this.formatDecimal(k)} \\times ${xs}`;
  },
_h5_pval(s) {
    const [a, b] = String(s).split('/').map(Number);
    return a / (b || 1);
  },
_h5_n(x) {
    const v = +(+x).toFixed(6);
    const neg = v < 0;
    const [ip, dp] = String(Math.abs(v)).split('.');
    return (neg ? '-' : '') + ip.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (dp ? `{,}${dp}` : '');
  },
_h5_tx(x, y, s, o = {}) {
    return `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${o.anchor || 'middle'}" font-family="system-ui, -apple-system, sans-serif" font-size="${o.size || 12}" font-weight="${o.weight || 600}" fill="${o.fill || 'var(--text-main, #0f172a)'}">${s}</text>`;
  },
_h5_ln(x1, y1, x2, y2, o = {}) {
    return `<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${o.stroke || 'var(--text-main, #334155)'}" stroke-width="${o.w || 1.6}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
  }
});
