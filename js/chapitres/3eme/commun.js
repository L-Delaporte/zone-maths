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
buildBoxSvg({ L = 12, l = 4, h = 3, D = '?' }) {
    const w = 280;
    const height = 180;

    const A = { x: 50, y: 140 };
    const B = { x: 170, y: 140 };
    const F = { x: 170, y: 70 };
    const E = { x: 50, y: 70 };

    const D_pt = { x: 100, y: 110 };
    const C = { x: 220, y: 110 };
    const G = { x: 220, y: 40 };
    const H = { x: 100, y: 40 };

    return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">\n` +
      `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${height}" width="${w}" height="${height}" style="max-width:270px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">\n` +
      `  <line x1="${A.x}" y1="${A.y}" x2="${D_pt.x}" y2="${D_pt.y}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3" />\n` +
      `  <line x1="${D_pt.x}" y1="${D_pt.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3" />\n` +
      `  <line x1="${D_pt.x}" y1="${D_pt.y}" x2="${H.x}" y2="${H.y}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3" />\n` +
      `  <line x1="${A.x}" y1="${A.y}" x2="${G.x}" y2="${G.y}" stroke="#ef4444" stroke-width="2" stroke-dasharray="4,3" />\n` +
      `  <polygon points="${A.x},${A.y} ${B.x},${B.y} ${F.x},${F.y} ${E.x},${E.y}" fill="rgba(59, 130, 246, 0.05)" stroke="var(--text-main, #334155)" stroke-width="1.8" />\n` +
      `  <polygon points="${E.x},${E.y} ${F.x},${F.y} ${G.x},${G.y} ${H.x},${H.y}" fill="rgba(59, 130, 246, 0.08)" stroke="var(--text-main, #334155)" stroke-width="1.8" />\n` +
      `  <polygon points="${B.x},${B.y} ${C.x},${C.y} ${G.x},${G.y} ${F.x},${F.y}" fill="rgba(59, 130, 246, 0.03)" stroke="var(--text-main, #334155)" stroke-width="1.8" />\n` +
      `  <text x="${A.x - 12}" y="${A.y + 6}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="var(--text-main, #0f172a)">A</text>\n` +
      `  <text x="${B.x + 8}" y="${B.y + 6}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="var(--text-main, #0f172a)">B</text>\n` +
      `  <text x="${C.x + 8}" y="${C.y + 4}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="var(--text-main, #0f172a)">C</text>\n` +
      `  <text x="${G.x + 8}" y="${G.y}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="var(--text-main, #0f172a)">G</text>\n` +
      `  ${this.buildSvgPill(110, 155, `L = ${L} cm`, false)}\n` +
      `  ${this.buildSvgPill(206, 135, `l = ${l} cm`, false)}\n` +
      `  ${this.buildSvgPill(202, 75, `h = ${h} cm`, false)}\n` +
      `  ${this.buildSvgPill(130, 95, `AG = ?`, true)}\n` +
      `</svg>\n</div>\n\n`;
  },
_h3b_mk(o) {
    // Construit une question ; pour un QCM, options[0] est la bonne réponse (mélangée ici).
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
    // fams : liste de fonctions ou de couples [fonction, poids]
    const list = fams.map(f => (Array.isArray(f) ? f : [f, 1]));
    const tot = list.reduce((s, f) => s + f[1], 0);
    let r = Math.random() * tot;
    for (const [fn, wt] of list) { r -= wt; if (r < 0) return fn(); }
    return list[list.length - 1][0]();
  },
_h3b_num(x, d = 2) {
    // Réponse à saisir : nombre arrondi (point décimal accepté par le correcteur)
    return String(+(+x).toFixed(d));
  },
_h3b_edge(x, d) {
    // Vrai si x est (presque) à mi-chemin entre deux arrondis à 10^-d : on retire alors le tirage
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
    // Étiquette placée à distance d du point p, à l'opposé du point « from »
    let dx = p.x - from.x, dy = p.y - from.y; const n = Math.hypot(dx, dy) || 1;
    const d = o.d || 13; dx /= n; dy /= n;
    return this._h3b_tx(p.x + d * dx, p.y + d * dy + 5, s, o);
  },
_h3b_arc(V, A, B, o = {}) {
    // Arc d'angle au sommet V entre les demi-droites [VA) et [VB) ; o.n arcs (codage d'angles égaux)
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
    // Étiquette (pastille) d'un côté [PQ], décalée vers l'extérieur (G = centre de la figure)
    const m = { x: (P.x + Q.x) / 2, y: (P.y + Q.y) / 2 };
    let dx = m.x - G.x, dy = m.y - G.y; const n = Math.hypot(dx, dy) || 1;
    return this.buildSvgPill(Math.round(m.x + 15 * dx / n), Math.round(m.y + 13 * dy / n), text, !!unk);
  },
_h3b_triFig(P, labels, o = {}) {
    // Triangle P[0..2] (coordonnées SVG) ; o.sides = { '01': 'texte', ... }, o.unk = '01', o.right = indice,
    // o.arcs = [{ i, n, c, label }]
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
    // Renvoie une fonction (x, y) -> point SVG (axe des ordonnées vers le haut), même échelle sur les deux axes
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const sc = Math.min((w - 2 * pad) / ((x1 - x0) || 1), (h - 2 * pad) / ((y1 - y0) || 1));
    const ox = (w - sc * (x1 - x0)) / 2, oy = (h - sc * (y1 - y0)) / 2;
    return (x, y) => ({ x: ox + sc * (x - x0), y: h - (oy + sc * (y - y0)) });
  },
_h3b_grid(o) {
    // Quadrillage repéré : o = { xmin, xmax, ymin, ymax, pts: [{x, y, l, c}], polys: [{pts, c, fill, dash}], segs: [] }
    const u = o.u || 22, pad = 18;
    const W = (o.xmax - o.xmin) * u + 2 * pad, H = (o.ymax - o.ymin) * u + 2 * pad;
    const P = (x, y) => ({ x: pad + (x - o.xmin) * u, y: H - pad - (y - o.ymin) * u });
    let s = '';
    for (let x = o.xmin; x <= o.xmax; x++) s += this._h3b_ln(P(x, o.ymin), P(x, o.ymax), { c: '#cbd5e1', w: x === 0 ? 1.6 : 0.8 });
    for (let y = o.ymin; y <= o.ymax; y++) s += this._h3b_ln(P(o.xmin, y), P(o.xmax, y), { c: '#cbd5e1', w: y === 0 ? 1.6 : 0.8 });
    if (o.axes !== false && o.xmin <= 0 && o.xmax >= 0 && o.ymin <= 0 && o.ymax >= 0) {
      s += this._h3b_ln(P(o.xmin, 0), P(o.xmax, 0), { c: '#64748b', w: 1.4 }) + this._h3b_ln(P(0, o.ymin), P(0, o.ymax), { c: '#64748b', w: 1.4 });
      s += this._h3b_tx(P(1, 0).x, P(1, 0).y + 14, '1', { fs: 11, fw: 600, c: '#64748b' }) + this._h3b_tx(P(0, 1).x - 9, P(0, 1).y + 4, '1', { fs: 11, fw: 600, c: '#64748b' });
    }
    for (const pl of (o.polys || [])) s += this._h3b_pg(pl.pts.map(p => P(p[0], p[1])), { c: pl.c || 'var(--primary, #2563eb)', fill: pl.fill || 'rgba(37, 99, 235, 0.15)', w: 2, dash: pl.dash });
    for (const sg of (o.segs || [])) s += this._h3b_ln(P(sg[0][0], sg[0][1]), P(sg[1][0], sg[1][1]), { c: sg[2] || '#94a3b8', w: 1.4, dash: '4,3' });
    for (const p of (o.pts || [])) {
      const q = P(p.x, p.y);
      s += this._h3b_dot(q, { c: p.c || '#e11d48', r: 3.5 }) + this._h3b_tx(q.x + (p.dx || 9), q.y - (p.dy || 7), p.l, { a: 'start', c: p.c || '#e11d48', fs: 13 });
    }
    return this._h3b_svg(Math.round(W), Math.round(H), s, Math.min(320, Math.round(W)));
  },
_h3b_trigFig(V, angleV, lengths, unk, angleVal, ori) {
    // Triangle rectangle en V[0] ; angle marqué en angleV (V[1] ou V[2]) ; lengths = { 'XY': 'texte' } ; ori : 0..3
    const base = [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 0, y: 2.4 }];
    const flipX = ori & 1, flipY = ori & 2;
    const pts = base.map(p => ({ x: flipX ? -p.x : p.x, y: flipY ? -p.y : p.y }));
    const f = this._h3b_fit(pts, 280, 175, 34);
    const P = pts.map(p => f(p.x, p.y));
    const idx = l => V.indexOf(l);
    const sides = {};
    let unkKey;
    for (const k of Object.keys(lengths)) {
      const i = idx(k[0]), j = idx(k[1]); const key = `${Math.min(i, j)}${Math.max(i, j)}`;
      sides[key] = lengths[k]; if (k === unk || k === unk.split('').reverse().join('')) unkKey = key;
    }
    const ai = idx(angleV);
    const arcs = [{ i: ai, n: 1, c: '#e11d48', label: angleVal || '' }];
    return this._h3b_svg(280, 175, this._h3b_triFig(P, V, { sides, unk: unkKey, right: 0, arcs }), 280);
  },
_h3b_names3() {
    const groups = ['ABC', 'DEF', 'EFG', 'IJK', 'KLM', 'MNP', 'RST', 'UVW', 'PQR', 'HIJ'];
    return this.shuffle(this.randChoice(groups).split(''));
  },
_h3b_rtFig(R, X, Y, lRX, lRY, lXY, unk) {
    const st = v => (v === null || v === undefined ? null : String(v).replace(/ cm$/, ''));
    lRX = st(lRX); lRY = st(lRY); lXY = st(lXY);
    // Triangle rectangle en R, hypoténuse [XY] ; longueurs en texte (null = non affichée), unk ∈ {'hyp','s1','s2',null}
    return this.buildRightTriangleSvg({
      name: R + X + Y, right: R, hyp: X + Y, s1: R + X, s2: R + Y,
      lenS1: lRX, lenS2: lRY, lenHyp: lXY, unknown: unk, orientation: this.randInt(0, 3)
    });
  },
_h3b_triples(maxC = 60, half = true) {
    // Triplets pythagoriciens (a < b < c), éventuellement à pas de 0,5
    const prim = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
    const out = [];
    for (const p of prim) for (const k of (half ? [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10] : [1, 2, 3, 4, 5, 6, 8, 10])) {
      if (p[2] * k <= maxC) out.push(p.map(v => +(v * k).toFixed(2)));
    }
    return out;
  },
_h3b_thRatio() {
    // Rapport de Thalès « agréable » p/q (p < q) et unités entières
    const [p, q] = this.randChoice([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8], [3, 10], [7, 10]]);
    return { p, q };
  },
_h3b_figLine(pts, pills) {
    // Points alignés sur une droite horizontale : pts = [{ x (abscisse), l }], pills = [{ a, b, t }] (distance entre a et b)
    const xs = pts.map(p => p.x); const x0 = Math.min(...xs), x1 = Math.max(...xs);
    const W = 300, Hh = pills.some(p => p.lv) ? 118 : 90, pad = 30; const sc = (W - 2 * pad) / ((x1 - x0) || 1);
    const X = x => pad + (x - x0) * sc; const y = 50;
    let s = this._h3b_ln({ x: 8, y }, { x: W - 8, y }, { c: '#94a3b8', w: 1.4 });
    for (const pl of pills) {
      const a = X(pl.a), b = X(pl.b);
      const dy = 16 + 28 * (pl.lv || 0);
      s += this._h3b_ln({ x: a, y: y + dy }, { x: b, y: y + dy }, { c: 'var(--primary, #2563eb)', w: 1.2, dash: '2,2' }) + this.buildSvgPill(Math.round((a + b) / 2), y + dy + 12, pl.t, !!pl.unk);
    }
    for (const p of pts) s += this._h3b_dot({ x: X(p.x), y }, { c: p.c || 'var(--primary, #2563eb)', r: 3.5 }) + this._h3b_tx(X(p.x), y - 12, p.l, { c: p.c });
    return this._h3b_svg(W, Hh, s, 300);
  },
_h3b_figHomo(k) {
    // Triangle ABC et son image A'B'C' par l'homothétie de centre O et de rapport k (dessin à l'échelle)
    const T = [{ x: 1, y: 0.4 }, { x: 2.6, y: 0.6 }, { x: 1.6, y: 1.8 }];
    const I = T.map(p => ({ x: k * p.x, y: k * p.y }));
    const all = [{ x: 0, y: 0 }, ...T, ...I];
    const fit = this._h3b_fit(all, 300, 200, 26); const P = T.map(p => fit(p.x, p.y)), Q = I.map(p => fit(p.x, p.y)), O = fit(0, 0);
    let s = '';
    for (let i = 0; i < 3; i++) s += this._h3b_ln(Q[i], P[i], { c: '#cbd5e1', w: 1, dash: '3,3' }) + this._h3b_ln(O, P[i], { c: '#cbd5e1', w: 1, dash: '3,3' });
    s += this._h3b_pg(P, { fill: 'rgba(37, 99, 235, 0.12)' }) + this._h3b_pg(Q, { c: '#e11d48', fill: 'rgba(225, 29, 72, 0.10)' });
    const gP = { x: (P[0].x + P[1].x + P[2].x) / 3, y: (P[0].y + P[1].y + P[2].y) / 3 }, gQ = { x: (Q[0].x + Q[1].x + Q[2].x) / 3, y: (Q[0].y + Q[1].y + Q[2].y) / 3 };
    ['A', 'B', 'C'].forEach((l, i) => { s += this._h3b_lbl(P[i], gP, l, { fs: 12 }) + this._h3b_lbl(Q[i], gQ, l + "'", { fs: 12, c: '#e11d48' }); });
    s += this._h3b_dot(O, { c: '#0f172a', r: 3.5 }) + this._h3b_tx(O.x - 10, O.y + 16, 'O');
    return this._h3b_svg(300, 200, s, 300);
  },
_h3b_figPlani(lat, lon, label = 'M') {
    // Planisphère simplifié : quadrillage tous les 30°, équateur et méridien de Greenwich mis en valeur
    const W = 320, H = 196, x0 = 44, y0 = 14, w = 260, h = 150;
    const X = lo => x0 + (lo + 180) / 360 * w, Y = la => y0 + (90 - la) / 180 * h;
    let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="rgba(59, 130, 246, 0.06)" stroke="#94a3b8" stroke-width="1" />`;
    for (let lo = -150; lo <= 150; lo += 30) s += this._h3b_ln({ x: X(lo), y: Y(90) }, { x: X(lo), y: Y(-90) }, { c: lo === 0 ? '#e11d48' : '#cbd5e1', w: lo === 0 ? 1.8 : 0.8 });
    for (let la = -60; la <= 60; la += 30) s += this._h3b_ln({ x: X(-180), y: Y(la) }, { x: X(180), y: Y(la) }, { c: la === 0 ? 'var(--primary, #2563eb)' : '#cbd5e1', w: la === 0 ? 1.8 : 0.8 });
    for (const la of [60, 30, 0, -30, -60]) s += this._h3b_tx(x0 - 4, Y(la) + 4, la === 0 ? '0°' : `${Math.abs(la)}° ${la > 0 ? 'N' : 'S'}`, { a: 'end', fs: 10, fw: 600, c: '#64748b' });
    for (const lo of [-120, -60, 0, 60, 120]) s += this._h3b_tx(X(lo), y0 + h + 14, lo === 0 ? '0°' : `${Math.abs(lo)}° ${lo > 0 ? 'E' : 'O'}`, { fs: 10, fw: 600, c: '#64748b' });
    s += this._h3b_tx(X(0) + 4, y0 + 10, 'Greenwich', { a: 'start', fs: 10, c: '#e11d48' }) + this._h3b_tx(X(-180) + 4, Y(0) - 4, 'Équateur', { a: 'start', fs: 10, c: 'var(--primary, #2563eb)' });
    if (lat !== null) { const p = { x: X(lon), y: Y(lat) }; s += this._h3b_dot(p, { c: '#0f172a', r: 4 }) + this._h3b_tx(p.x + 7, p.y - 6, label, { a: 'start', fs: 13 }); }
    return this._h3b_svg(W, H, s, 320);
  },
_h3b_figSphere(lab) {
    // Sphère de centre O coupée par un plan : cercle de section de centre H passant par M ; lab = { OM, OH, HM } (textes)
    const c = { x: 150, y: 112 }, R = 82, d = 40, r = Math.sqrt(R * R - d * d);
    const Hp = { x: c.x, y: c.y - d }, M = { x: c.x + r, y: c.y - d };
    let s = `<circle cx="${c.x}" cy="${c.y}" r="${R}" fill="rgba(59, 130, 246, 0.06)" stroke="var(--text-main, #334155)" stroke-width="2" />`;
    s += `<ellipse cx="${c.x}" cy="${c.y}" rx="${R}" ry="16" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3" />`;
    s += `<ellipse cx="${Hp.x}" cy="${Hp.y}" rx="${Math.round(r)}" ry="12" fill="rgba(225, 29, 72, 0.08)" stroke="#e11d48" stroke-width="1.8" />`;
    s += this._h3b_ln(c, Hp, { dash: '4,3', c: 'var(--primary, #2563eb)', w: 1.6 }) + this._h3b_ln(Hp, M, { c: '#e11d48', w: 1.8 }) + this._h3b_ln(c, M, { c: 'var(--primary, #2563eb)', w: 1.6 });
    s += this._h3b_ra(Hp, M, c, 9);
    s += this._h3b_dot(c, { c: '#0f172a' }) + this._h3b_dot(Hp, { c: '#0f172a' }) + this._h3b_dot(M, { c: '#0f172a' });
    s += this._h3b_tx(c.x - 12, c.y + 6, 'O') + this._h3b_tx(Hp.x - 12, Hp.y - 4, 'H') + this._h3b_tx(M.x + 10, M.y - 4, 'M');
    if (lab.OH) s += this.buildSvgPill(c.x - 30, (c.y + Hp.y) / 2 + 4, lab.OH, lab.OH.startsWith('?'));
    if (lab.HM) s += this.buildSvgPill((Hp.x + M.x) / 2, Hp.y - 22, lab.HM, lab.HM.startsWith('?'));
    if (lab.OM) s += this.buildSvgPill((c.x + M.x) / 2 + 22, (c.y + M.y) / 2 + 14, lab.OM, lab.OM.startsWith('?'));
    return this._h3b_svg(300, 210, s, 280);
  },
_h3b_figPave(L, l, h, o = {}) {
    // Pavé droit ABCDEFGH (ABCD base, E au-dessus de A…), projection cavalière ; o.dims : afficher L, l, h ;
    // o.axes : repère (A ; x, y, z) ; o.poly : liste de sommets d'une section à colorer
    const c = { A: [0, 0, 0], B: [L, 0, 0], C: [L, l, 0], D: [0, l, 0], E: [0, 0, h], F: [L, 0, h], G: [L, l, h], H: [0, l, h] };
    const k = 0.55, ang = Math.PI / 6;
    const pr = p => ({ x: p[0] + k * p[1] * Math.cos(ang), y: p[2] + k * p[1] * Math.sin(ang) });
    const pts = Object.values(c).map(pr);
    const fit = this._h3b_fit(pts, 300, 200, 34); const P = {}; for (const n in c) { const q = pr(c[n]); P[n] = fit(q.x, q.y); }
    const vis = [['A', 'B'], ['B', 'C'], ['B', 'F'], ['C', 'G'], ['E', 'F'], ['F', 'G'], ['G', 'H'], ['H', 'E'], ['A', 'E']];
    const hid = [['A', 'D'], ['D', 'C'], ['D', 'H']];
    let s = '';
    if (o.poly) s += this._h3b_pg(o.poly.map(n => P[n]), { c: '#e11d48', fill: 'rgba(225, 29, 72, 0.18)', w: 1.6 });
    for (const [a, b] of hid) s += this._h3b_ln(P[a], P[b], { c: '#94a3b8', w: 1.3, dash: '4,3' });
    for (const [a, b] of vis) s += this._h3b_ln(P[a], P[b], { w: 1.8 });
    const G = { x: (P.A.x + P.G.x) / 2, y: (P.A.y + P.G.y) / 2 };
    for (const n in P) s += this._h3b_lbl(P[n], G, n, { d: 11, fs: 12 });
    if (o.dims) s += this._h3b_side(P.A, P.B, G, o.dims[0]) + this._h3b_side(P.B, P.C, G, o.dims[1]) + this._h3b_side(P.B, P.F, { x: G.x + 60, y: G.y }, o.dims[2]);
    if (o.axes) s += this._h3b_tx((P.A.x + P.B.x) / 2, P.A.y + 30, 'x →', { fs: 11, c: '#64748b' }) + this._h3b_tx(P.A.x - 18, (P.A.y + P.E.y) / 2, 'z', { fs: 11, c: '#64748b' }) + this._h3b_tx((P.A.x + P.D.x) / 2 - 10, (P.A.y + P.D.y) / 2 - 2, 'y', { fs: 11, c: '#64748b' });
    return this._h3b_svg(300, 200, s, 300);
  },
_h3b_figCone(kind, frac, lab = {}) {
    // Cône (kind 'cone') ou pyramide à base carrée ('pyr') coupé par un plan parallèle à la base, au niveau frac (0 = sommet)
    const S = { x: 150, y: 22 }, by = 168; let s = '';
    if (kind === 'cone') {
      const R = 82; const yy = S.y + frac * (by - S.y), rr = R * frac;
      s += `<ellipse cx="150" cy="${by}" rx="${R}" ry="18" fill="rgba(59, 130, 246, 0.06)" stroke="var(--text-main, #334155)" stroke-width="1.8" />`;
      s += this._h3b_ln(S, { x: 150 - R, y: by }, { w: 1.8 }) + this._h3b_ln(S, { x: 150 + R, y: by }, { w: 1.8 });
      s += `<ellipse cx="150" cy="${yy.toFixed(1)}" rx="${rr.toFixed(1)}" ry="${(18 * frac).toFixed(1)}" fill="rgba(225, 29, 72, 0.15)" stroke="#e11d48" stroke-width="1.8" />`;
      s += this._h3b_ln(S, { x: 150, y: by }, { dash: '4,3', c: 'var(--primary, #2563eb)', w: 1.4 }) + this._h3b_ln({ x: 150, y: by }, { x: 150 + R, y: by }, { dash: '4,3', c: '#64748b', w: 1.2 });
      s += this._h3b_ln({ x: 150, y: yy }, { x: 150 + rr, y: yy }, { dash: '3,3', c: '#e11d48', w: 1.2 });
      s += this._h3b_tx(150, S.y - 6, 'S') + this._h3b_tx(140, by + 4, 'O', { fs: 12 }) + this._h3b_tx(141, yy + 4, "O'", { fs: 12, c: '#e11d48' });
      if (lab.R) s += this.buildSvgPill(150 + R / 2, by + 26, lab.R);
      if (lab.r) s += this.buildSvgPill(150 + rr / 2 + 26, yy - 12, lab.r, lab.r.startsWith('?'));
    } else {
      const B = [{ x: 62, y: 168 }, { x: 196, y: 168 }, { x: 246, y: 128 }, { x: 112, y: 128 }];
      const top = { x: 154, y: 22 }; const sec = B.map(p => ({ x: top.x + frac * (p.x - top.x), y: top.y + frac * (p.y - top.y) }));
      s += this._h3b_pg(sec, { c: '#e11d48', fill: 'rgba(225, 29, 72, 0.15)', w: 1.6 });
      s += this._h3b_ln(B[0], B[1], { w: 1.8 }) + this._h3b_ln(B[1], B[2], { w: 1.8 }) + this._h3b_ln(B[2], B[3], { c: '#94a3b8', w: 1.2, dash: '4,3' }) + this._h3b_ln(B[3], B[0], { c: '#94a3b8', w: 1.2, dash: '4,3' });
      s += this._h3b_ln(top, B[0], { w: 1.8 }) + this._h3b_ln(top, B[1], { w: 1.8 }) + this._h3b_ln(top, B[2], { w: 1.8 }) + this._h3b_ln(top, B[3], { c: '#94a3b8', w: 1.2, dash: '4,3' });
      s += this._h3b_tx(top.x, top.y - 6, 'S');
      ['A', 'B', 'C', 'D'].forEach((n, i) => { s += this._h3b_lbl(B[i], { x: 154, y: 148 }, n, { fs: 12 }); });
      if (lab.R) s += this.buildSvgPill(129, 186, lab.R);
      if (lab.r) s += this.buildSvgPill((sec[0].x + sec[1].x) / 2 - 40, (sec[0].y + sec[1].y) / 2 + 2, lab.r, lab.r.startsWith('?'));
    }
    return this._h3b_svg(300, 200, s, 280);
  },
_h3b_figPolyReg(n, names) {
    // Polygone régulier de centre O, sommets nommés dans le sens inverse des aiguilles d'une montre
    const c = { x: 150, y: 105 }, R = 78; const P = [];
    for (let i = 0; i < n; i++) { const a = Math.PI / 2 + 2 * Math.PI * i / n; P.push({ x: c.x + R * Math.cos(a), y: c.y - R * Math.sin(a) }); }
    let s = this._h3b_pg(P);
    for (const p of P) s += this._h3b_ln(c, p, { c: '#cbd5e1', w: 1, dash: '3,3' });
    P.forEach((p, i) => { s += this._h3b_dot(p, { r: 2.5 }) + this._h3b_lbl(p, c, names[i], { d: 13 }); });
    s += this._h3b_dot(c, { c: '#0f172a' }) + this._h3b_tx(c.x + 10, c.y + 16, 'O');
    s += `<path d="M ${c.x + 26} ${c.y} A 26 26 0 0 0 ${(c.x + 26 * Math.cos(1)).toFixed(1)} ${(c.y - 26 * Math.sin(1)).toFixed(1)}" fill="none" stroke="#e11d48" stroke-width="1.4" marker-end="url(#h3bArr)" />`;
    const defs = `<defs><marker id="h3bArr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#e11d48" /></marker></defs>`;
    return this._h3b_svg(300, 210, defs + s, 280);
  },
_h3b_figSim(n1, n2, k, s1 = {}, s2 = {}, flip = false) {
    // Deux triangles semblables : n1[i] et n2[i] sont des sommets homologues (angles codés de la même façon) ;
    // s1 / s2 = { '01': 'texte' } ; le second est agrandi (k) et éventuellement retourné
    const base = [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 1.3, y: 2.4 }];
    const kk = Math.min(Math.max(k, 0.7), 1.6);
    const T2 = base.map(p => ({ x: 6 + (flip ? (4 - p.x) : p.x) * kk, y: p.y * kk }));
    const all = [...base, ...T2];
    const fit = this._h3b_fit(all, 330, 190, 30); const P = base.map(p => fit(p.x, p.y)), Q = T2.map(p => fit(p.x, p.y));
    const cols = ['#e11d48', '#2563eb', '#16a34a'];
    const arcs = [0, 1, 2].map(i => ({ i, n: i + 1, c: cols[i], r: 13 }));
    let s = this._h3b_triFig(P, n1, { sides: s1, arcs }) + this._h3b_triFig(Q, n2, { sides: s2, arcs, fill: 'rgba(225, 29, 72, 0.05)' });
    return this._h3b_svg(330, 190, s, 330);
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
    // Familles historiques conservées : rappel de cours ciblé en hint2 ; QCM à réponse numérique -> saisie aux paliers 3-4
    const q = this['_h3a_orig' + chap](t, mastery);
    if (chap === 'N2bis' && q.type === 'mcq' && Array.isArray(q.options) && q.correctIndex !== undefined) {
      // Factorisation : saisie entière et forme complète exigée, à tous les paliers.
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
    // q.h2 : indice propre au gabarit (sinon, rappel de cours ciblé)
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
_h3a_cnt(B, num, den) {
    // Quotient de puissances d'un même nombre B traité par comptage des facteurs (pas de formule générale, repères de 3e).
    // num, den : exposants entiers non nuls écrits au numérateur et au dénominateur.
    const pw = e => `${B}^{${e}}`;
    const prod = l => (l.length ? l.map(pw).join(' \\times ') : '1');
    const frac = (n, d) => (d.length ? `\\dfrac{${prod(n)}}{${prod(d)}}` : prod(n));
    const N = num.filter(e => e > 0).concat(den.filter(e => e < 0).map(e => -e));
    const D = den.filter(e => e > 0).concat(num.filter(e => e < 0).map(e => -e));
    const moved = num.some(e => e < 0) || den.some(e => e < 0);
    const sN = N.reduce((s, e) => s + e, 0), sD = D.reduce((s, e) => s + e, 0);
    const k = sN - sD;
    const pl = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
    const steps = [frac(num, den)];
    if (moved) steps.push(frac(N, D));
    if (N.length > 1 || D.length > 1) steps.push(frac(sN ? [sN] : [], sD ? [sD] : []));
    if (k > 0) steps.push(pw(k));
    else if (k < 0) steps.push(`\\dfrac{1}{${pw(-k)}}`, pw(k));
    else steps.push('1', pw(0));
    const tex = steps.filter((s, i) => i === 0 || s !== steps[i - 1]).join(' = ');
    let expl = moved ? `Un exposant négatif place les facteurs $${B}$ de l'autre côté de la fraction : $${pw(-2)} = \\dfrac{1}{${pw(2)}}$ et $\\dfrac{1}{${pw(-2)}} = ${pw(2)}$. ` : '';
    if (sD === 0) expl += `On compte ${pl(sN, 'facteur')} $${B}$ : le résultat est $${pw(k)}$.`;
    else if (sN === 0) expl += `On compte ${pl(sD, 'facteur')} $${B}$ au dénominateur et aucun au numérateur : le résultat est $\\dfrac{1}{${pw(sD)}} = ${pw(k)}$.`;
    else {
      const s = Math.min(sN, sD);
      expl += `On compte ${pl(sN, 'facteur')} $${B}$ au numérateur et ${sD} au dénominateur ; on en simplifie ${s}, `
        + (k > 0 ? `il en reste ${k} au numérateur : $${pw(k)}$.` : k < 0 ? `il en reste ${-k} au dénominateur : $\\dfrac{1}{${pw(-k)}} = ${pw(k)}$.` : `il n'en reste aucun : le quotient vaut $1 = ${pw(0)}$.`);
    }
    return { k, tex, expl };
  },
_h3a_p(n) {
    // nombre en écriture LaTeX, entre parenthèses s'il est négatif
    const s = this.formatDecimal(n);
    return n < 0 ? `(${s})` : s;
  },
_h3a_d(u, v) {
    // différence u − v en écriture LaTeX ; « u − 0 » s'écrit simplement u
    return v === 0 ? this.formatDecimal(u) : `${this.formatDecimal(u)} - ${this._h3a_p(v)}`;
  },
_h3a_m(k, xs, lead = true) {
    // produit k × xs (xs déjà écrit, entre parenthèses s'il est négatif) sans « 1 × » ni « -1 × »
    if (k === 1) return lead ? xs.replace(/^\((.*)\)$/, '$1') : xs;
    if (k === -1) return lead ? `-${xs}` : `(-${xs})`;
    return `${this.formatDecimal(k)} \\times ${xs}`;
  },
_h3a_sd(u, v, r) {
    // chaîne « u − v = r » sans « 0 − … » ni « … − 0 », ni égalité redondante
    const s = v === 0 ? this.formatDecimal(u) : u === 0 ? (v < 0 ? `-${this._h3a_p(v)}` : this.formatDecimal(-v)) : `${this.formatDecimal(u)} - ${this._h3a_p(v)}`;
    const rs = this.formatDecimal(r);
    return s === rs ? rs : `${s} = ${rs}`;
  },
_h3a_coprime(min, max, d) {
    // numérateur tiré dans [min ; max], premier avec d : la fraction écrite dans l'énoncé est irréductible
    let n, i = 0;
    do { n = this.randInt(min, max); } while (this.gcd(n, d) !== 1 && ++i < 300);
    return n;
  },
_h3a_fr(n, d) {
    // fraction irréductible en LaTeX (dfrac), signe devant
    const [a, b] = this.simplifyFraction(n, d);
    if (b === 1) return `${a}`;
    return `${a < 0 ? '-' : ''}\\dfrac{${Math.abs(a)}}{${b}}`;
  },
_h3a_svgWrap(W, H, inner, maxW = 340) {
    return `\n<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;">` +
      `<svg class="geo-svg-figure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="max-width:${Math.min(W, maxW)}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">` +
      inner + `</svg></div>\n\n`;
  },
_h3a_graphSvg({ xmin = -5, xmax = 5, ymin = -4, ymax = 6, curves = [], lines = [], pts = [], step = 1, labels = [] }) {
    // Repère quadrillé ; curves : listes de points [x, y] reliés ; lines : [a, b] pour y = ax + b ; pts : [x, y, nom]
    const u = 26, pad = 24;
    const W = (xmax - xmin) * u + 2 * pad, H = (ymax - ymin) * u + 2 * pad;
    const X = x => +(pad + (x - xmin) * u).toFixed(1), Y = y => +(pad + (ymax - y) * u).toFixed(1);
    let g = '';
    for (let x = xmin; x <= xmax; x++) g += `<line x1="${X(x)}" y1="${Y(ymin)}" x2="${X(x)}" y2="${Y(ymax)}" stroke="#cbd5e1" stroke-width="0.7"/>`;
    for (let y = ymin; y <= ymax; y++) g += `<line x1="${X(xmin)}" y1="${Y(y)}" x2="${X(xmax)}" y2="${Y(y)}" stroke="#cbd5e1" stroke-width="0.7"/>`;
    const ax = 'var(--text-main, #334155)';
    if (ymin <= 0 && ymax >= 0) g += `<line x1="${X(xmin)}" y1="${Y(0)}" x2="${X(xmax)}" y2="${Y(0)}" stroke="${ax}" stroke-width="1.4"/>`;
    if (xmin <= 0 && xmax >= 0) g += `<line x1="${X(0)}" y1="${Y(ymin)}" x2="${X(0)}" y2="${Y(ymax)}" stroke="${ax}" stroke-width="1.4"/>`;
    const tx = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="system-ui, sans-serif" font-size="10" fill="${ax}">${s}</text>`;
    const y0 = Math.min(Math.max(0, ymin), ymax), x0 = Math.min(Math.max(0, xmin), xmax);
    for (let x = xmin; x <= xmax; x += step) if (x !== 0) g += tx(X(x), Y(y0) + 12, x);
    for (let y = ymin; y <= ymax; y += step) if (y !== 0) g += tx(X(x0) - 4, Y(y) + 3.5, y, 'end');
    g += tx(X(x0) - 4, Y(y0) + 12, '0', 'end');
    const col = ['var(--primary, #2563eb)', '#dc2626', '#059669'];
    curves.forEach((c, i) => {
      g += `<polyline points="${c.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="${col[i % 3]}" stroke-width="2.2" stroke-linejoin="round"/>`;
    });
    lines.forEach(([a, b], i) => {
      let x1 = xmin, x2 = xmax;
      if (a !== 0) {
        const xa = (ymin - b) / a, xb = (ymax - b) / a;
        x1 = Math.max(xmin, Math.min(xa, xb)); x2 = Math.min(xmax, Math.max(xa, xb));
      }
      g += `<line x1="${X(x1)}" y1="${Y(a * x1 + b)}" x2="${X(x2)}" y2="${Y(a * x2 + b)}" stroke="${col[(i + curves.length) % 3]}" stroke-width="2.2"/>`;
    });
    labels.forEach(([x, y, n, i]) => { // nom d'une droite, de la couleur de la droite
      g += `<text x="${X(x)}" y="${Y(y)}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="${col[(i + curves.length) % 3]}">${n}</text>`;
    });
    pts.forEach(([x, y, n]) => {
      g += `<circle cx="${X(x)}" cy="${Y(y)}" r="3.2" fill="${ax}"/>`;
      if (n) g += `<text x="${X(x) + 6}" y="${Y(y) - 6}" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="${ax}">${n}</text>`;
    });
    return this._h3a_svgWrap(W, H, g, 360);
  },
_h3a_barSvg(labels, values, unitLabel = 'Effectif') {
    const vmax = Math.max(...values);
    const step = vmax <= 10 ? 1 : vmax <= 20 ? 2 : vmax <= 50 ? 5 : 10;
    const top = Math.ceil(vmax / step) * step;
    const bw = 34, gap = 16, left = 40, H = 190, bottom = 160, hTop = 20;
    const W = left + labels.length * (bw + gap) + 10;
    const Y = v => +(bottom - (v / top) * (bottom - hTop)).toFixed(1);
    const ax = 'var(--text-main, #334155)';
    let g = '';
    for (let v = 0; v <= top; v += step) {
      g += `<line x1="${left}" y1="${Y(v)}" x2="${W - 5}" y2="${Y(v)}" stroke="#cbd5e1" stroke-width="0.7"/>`;
      g += `<text x="${left - 5}" y="${Y(v) + 3.5}" text-anchor="end" font-family="system-ui, sans-serif" font-size="10" fill="${ax}">${v}</text>`;
    }
    labels.forEach((lab, i) => {
      const x = left + gap / 2 + i * (bw + gap);
      g += `<rect x="${x}" y="${Y(values[i])}" width="${bw}" height="${(bottom - Y(values[i])).toFixed(1)}" fill="rgba(37, 99, 235, 0.55)" stroke="var(--primary, #2563eb)" stroke-width="1"/>`;
      g += `<text x="${x + bw / 2}" y="${bottom + 14}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="${ax}">${lab}</text>`;
    });
    g += `<line x1="${left}" y1="${bottom}" x2="${W - 5}" y2="${bottom}" stroke="${ax}" stroke-width="1.3"/><line x1="${left}" y1="${bottom}" x2="${left}" y2="${hTop - 8}" stroke="${ax}" stroke-width="1.3"/>`;
    g += `<text x="${left + 4}" y="${hTop - 10}" font-family="system-ui, sans-serif" font-size="10" fill="${ax}">${unitLabel}</text>`;
    return this._h3a_svgWrap(W, H, g, 380);
  },
_h3a_histSvg(b, effs, xLabel, hide = -1) {
    const shown = effs.filter((_, i) => i !== hide);
    const vmax = Math.max(...shown);
    const step = vmax > 20 && shown.every(e => e % 5 === 0) ? 5 : vmax > 14 && shown.every(e => e % 2 === 0) ? 2 : 1;
    const top = Math.ceil(vmax / step) * step;
    const every = top / step > 14 ? 2 : 1;
    const k = effs.length, bw = 48, left = 40, H = 205, bottom = 160, hTop = 20;
    const W = left + 12 + k * bw + 24;
    const Y = v => +(bottom - (v / top) * (bottom - hTop)).toFixed(1);
    const X = i => left + 12 + i * bw;
    const ax = 'var(--text-main, #334155)', font = 'font-family="system-ui, sans-serif"';
    let g = '';
    for (let n = 0, v = 0; v <= top; n++, v += step) {
      g += `<line x1="${left}" y1="${Y(v)}" x2="${W - 8}" y2="${Y(v)}" stroke="#cbd5e1" stroke-width="0.7"/>`;
      if (n % every === 0) g += `<text x="${left - 5}" y="${Y(v) + 3.5}" text-anchor="end" ${font} font-size="10" fill="${ax}">${v}</text>`;
    }
    effs.forEach((e, i) => {
      if (i === hide) {
        g += `<text x="${X(i) + bw / 2}" y="${bottom - 8}" text-anchor="middle" ${font} font-size="16" font-weight="700" fill="#d97706">?</text>`;
      } else {
        g += `<rect x="${X(i)}" y="${Y(e)}" width="${bw}" height="${(bottom - Y(e)).toFixed(1)}" fill="rgba(37, 99, 235, 0.55)" stroke="var(--primary, #2563eb)" stroke-width="1"/>`;
      }
    });
    b.forEach((v, i) => {
      g += `<line x1="${X(i)}" y1="${bottom}" x2="${X(i)}" y2="${bottom + 4}" stroke="${ax}" stroke-width="1.1"/>`;
      g += `<text x="${X(i)}" y="${bottom + 16}" text-anchor="middle" ${font} font-size="11" fill="${ax}">${v}</text> `;
    });
    g += `<line x1="${left}" y1="${bottom}" x2="${W - 8}" y2="${bottom}" stroke="${ax}" stroke-width="1.3"/><line x1="${left}" y1="${bottom}" x2="${left}" y2="${hTop - 8}" stroke="${ax}" stroke-width="1.3"/>`;
    g += `<text x="${left + 4}" y="${hTop - 10}" ${font} font-size="10" fill="${ax}">Effectif</text>`;
    g += `<text x="${X(k / 2)}" y="${bottom + 36}" text-anchor="middle" ${font} font-size="11" fill="${ax}">${xLabel}</text>`;
    return this._h3a_svgWrap(W, H, g, 400);
  },
_h3a_treeSvg(l1, l2) {
    // Arbre à deux niveaux : l1 = [[nom, proba], …] ; l2[i] = [[nom, proba], …] (probabilités sous forme de texte)
    const W = 330, H = 40 + l1.length * l2[0].length * 36;
    const ax = 'var(--text-main, #334155)';
    const leaves = l1.length * l2[0].length;
    const yLeaf = k => 26 + k * ((H - 40) / (leaves - 1 || 1));
    let g = '', k = 0;
    const lab = (x, y, s, c = ax, fw = 700) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="${fw}" fill="${c}">${s}</text>`;
    const pr = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#b45309">${s}</text>`;
    const root = { x: 18, y: H / 2 };
    l1.forEach(([n1, p1], i) => {
      const ys = [];
      for (let j = 0; j < l2[i].length; j++) ys.push(yLeaf(k + j));
      const node = { x: 140, y: (ys[0] + ys[ys.length - 1]) / 2 };
      g += `<line x1="${root.x}" y1="${root.y}" x2="${node.x - 12}" y2="${node.y}" stroke="${ax}" stroke-width="1.2"/>`;
      g += pr((root.x + node.x) / 2 - 4, (root.y + node.y) / 2 - 6, p1) + lab(node.x, node.y + 4, n1);
      l2[i].forEach(([n2, p2], j) => {
        const leaf = { x: 290, y: ys[j] };
        g += `<line x1="${node.x + 12}" y1="${node.y}" x2="${leaf.x - 12}" y2="${leaf.y}" stroke="${ax}" stroke-width="1.2"/>`;
        g += pr((node.x + leaf.x) / 2, (node.y + leaf.y) / 2 - 6, p2) + lab(leaf.x, leaf.y + 4, n2);
      });
      k += l2[i].length;
    });
    return this._h3a_svgWrap(W, H, g, 340);
  },
_h3a_sheet(cols, rows) {
    // Tableur : cols = ['A', 'B', …] ; rows = [[n°, cell, cell…]] ; une cellule commençant par « = » est une formule
    const cell = c => (c === '' || c === null || c === undefined) ? '' : (String(c).startsWith('=') ? `\\texttt{${c}}` : (typeof c === 'number' ? this.formatDecimal(c) : `\\text{${c}}`));
    let s = `$$\\begin{array}{|c|${cols.map(() => 'c').join('|')}|}\\hline & ${cols.map(c => `\\textbf{${c}}`).join(' & ')} \\\\ \\hline `;
    for (const r of rows) s += `\\textbf{${r[0]}} & ${r.slice(1).map(cell).join(' & ')} \\\\ \\hline `;
    return s + '\\end{array}$$';
  },
_h3a_factors(n) {
    const f = [];
    let m = Math.abs(n);
    for (let p = 2; p * p <= m; p++) while (m % p === 0) { f.push(p); m /= p; }
    if (m > 1) f.push(m);
    return f;
  },
_h3a_factTex(n) {
    // 360 -> "2^{3} \\times 3^{2} \\times 5"
    const f = this._h3a_factors(n);
    const c = {};
    for (const p of f) c[p] = (c[p] || 0) + 1;
    return Object.keys(c).map(Number).sort((a, b) => a - b).map(p => (c[p] > 1 ? `${p}^{${c[p]}}` : `${p}`)).join(' \\times ');
  },
_h3a_lcm(a, b) {
    return Math.abs(a * b) / this.gcd(a, b);
  },
_h3a_legacyFix(chap, t, q) {
    // Corrections ciblées d'indices des familles historiques (indice qui livrait la réponse, nombre étranger…)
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
  },
_scratchPolyFig() {
    return '<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;"><svg class="geo-svg-figure" viewBox="0 0 300 250" width="300" height="250" style="max-width:300px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Le lutin trace un polygone régulier : à chaque sommet, il tourne du même angle."><polygon points="118.0,186.7 88.9,97.3 165.0,42.0 241.1,97.3 212.0,186.7" fill="rgba(59,130,246,0.06)" stroke="var(--text-main, #334155)" stroke-width="2.2" stroke-linejoin="round"/><polygon points="99.2,129.0 107.7,135.7 96.3,139.4" fill="var(--primary, #2563eb)"/><line x1="88.9" y1="97.3" x2="75.3" y2="55.4" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M80.9,72.6 A26 26 0 0 1 109.9,82.0" fill="none" stroke="#ef4444" stroke-width="3"/><polygon points="114.7,88.5 112.6,78.8 106.1,83.5" fill="#ef4444"/><polygon points="138.0,61.6 134.3,71.7 127.2,62.0" fill="var(--primary, #2563eb)"/><line x1="165.0" y1="42.0" x2="200.6" y2="16.1" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M186.0,26.7 A26 26 0 0 1 186.0,57.3" fill="none" stroke="#ef4444" stroke-width="3"/><polygon points="181.3,63.8 189.9,58.8 183.4,54.1" fill="#ef4444"/><polygon points="214.1,77.7 203.3,77.3 210.4,67.5" fill="var(--primary, #2563eb)"/><line x1="241.1" y1="97.3" x2="276.7" y2="123.1" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M262.1,112.6 A26 26 0 0 1 233.1,122.0" fill="none" stroke="#ef4444" stroke-width="3"/><polygon points="225.4,119.5 232.8,126.1 235.2,118.5" fill="#ef4444"/><polygon points="222.3,155.0 219.4,144.6 230.8,148.3" fill="var(--primary, #2563eb)"/><line x1="212.0" y1="186.7" x2="198.4" y2="228.6" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M204.0,211.4 A26 26 0 0 1 186.0,186.7" fill="none" stroke="#ef4444" stroke-width="3"/><polygon points="186.0,178.7 182.0,187.7 190.0,187.7" fill="#ef4444"/><polygon points="151.3,186.7 160.3,180.7 160.3,192.7" fill="var(--primary, #2563eb)"/><line x1="118.0" y1="186.7" x2="74.0" y2="186.7" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M92.0,186.7 A26 26 0 0 1 109.9,162.0" fill="none" stroke="#ef4444" stroke-width="3"/><polygon points="117.6,159.5 107.8,158.5 110.2,166.1" fill="#ef4444"/><circle cx="118.0" cy="186.7" r="4.5" fill="#16a34a"/><text x="110.0" y="204.7" text-anchor="end" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#16a34a">départ</text><text x="71.3" y="60.4" text-anchor="end" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#ef4444">rotation</text></svg></div>';
  }
});
