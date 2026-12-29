/**
 * js/lyceeFiguresTale.js — familles de lecture graphique (Terminale : TA3, TA5, TA7, TA8, TA9).
 * Chaque famille est une méthode de window.MathsLyceeGenerators (préfixe _g3) inscrite dans le
 * mélangeur _LYX par reg(chapitre, palier, nom) : gen_<chapitre> la tire avec les familles existantes.
 * Chargé après js/lyceeGenerators.js (level-bundles d'index.html). Vérifications indépendantes :
 * scripts/tests/lycee_verify_figuresTale.js (chargé automatiquement par test_lycee_licence_generators.js).
 *
 * Convention : le libellé de chaque figure (role=img, aria-label) décrit exactement ce qui est tracé
 * (points de passage, droites, points marqués) ; il sert aux lecteurs d'écran et au recalcul des tests.
 * Les courbes sont exactes : polynômes de degré ≤ 3 par raccords de Bézier utilisant la vraie dérivée,
 * lignes brisées par segments, ln, sin et cos par polylignes fines (au moins 160 points).
 */
(function () {
  'use strict';
  const L = window.MathsLyceeGenerators;
  if (!L) return;
  const reg = (ch, tier, name) => {
    const t = (L._LYX[ch] = L._LYX[ch] || {});
    (t[tier] = t[tier] || []).push(name);
  };

  const r2 = (v) => Math.round(v * 100) / 100;
  const cl = (v) => Math.round(v * 1e6) / 1e6;
  /** nombre dans un libellé de figure ou une saisie : « -0,5 » */
  const lab = (v) => String(cl(v)).replace('.', ',');
  /** nombre en LaTeX : « -2{,}5 » */
  const tex = (v) => String(cl(v)).replace('.', '{,}');
  const pts = (P) => P.map(([x, y]) => `(${lab(x)} ; ${lab(y)})`).join(', ');
  const iv = (a, b) => `$[${a} ; ${b}]$`;
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  /** fraction n/d en LaTeX réduite */
  const ftex = (n, d = 1) => {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
  };
  /** x en unités de π/4 -> texte de libellé « -3π/2 » */
  const piLab = (k) => {
    if (k === 0) return '0';
    const g = gcd(k, 4);
    const n = k / g;
    const d = 4 / g;
    return `${n < 0 ? '-' : ''}${Math.abs(n) === 1 ? '' : Math.abs(n)}π${d > 1 ? '/' + d : ''}`;
  };

  Object.assign(L, {
    _G3_C1: 'var(--fig-bleu, #2563eb)',
    _G3_C2: 'var(--fig-rouge, #dc2626)',
    _G3_FILL: 'var(--fig-area, rgba(37, 99, 235, 0.2))',
    _G3_FILL2: 'var(--fig-area-2, rgba(220, 38, 38, 0.18))',

    _g3Dot(X, Y, x, y, name, dx = 8, dy = -7, color = this._G3_C2) {
      return `<circle cx="${r2(X(x))}" cy="${r2(Y(y))}" r="3.4" fill="${color}"/>${name ? this._figT(r2(X(x) + dx), r2(Y(y) + dy), name, { size: 12, weight: 700, fill: color, anchor: dx < 0 ? 'end' : 'start' }) : ''}`;
    },

    _g3Dash(x1, y1, x2, y2, color = this._G3_C2, w = 1.8) {
      return `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${color}" stroke-width="${w}" stroke-dasharray="6 4"/>`;
    },

    /** Polyligne fine de f sur [t0 ; t1] (n segments), coupée hors de [ymin ; ymax] */
    _g3Fine(f, t0, t1, X, Y, ymin, ymax, n = 200, color = this._G3_C1) {
      let d = '';
      let pen = false;
      for (let i = 0; i <= n; i++) {
        const t = t0 + ((t1 - t0) * i) / n;
        const y = f(t);
        if (!(y >= ymin - 1e-9 && y <= ymax + 1e-9)) { pen = false; continue; }
        d += `${pen ? 'L' : 'M'} ${r2(X(t))} ${r2(Y(y))} `;
        pen = true;
      }
      return `<path d="${d.trim()}" fill="none" stroke="${color}" stroke-width="2.2"/>`;
    },

    // =====================================================================
    // TA3 : continuité et corollaire du TVI
    // =====================================================================

    /** Tableau de variations (bornes infinies possibles) : nombre de solutions de f(x) = k */
    _g3TA3tab(tier) {
      // nombre de solutions visé : 0, 1, 2 et 3 se rencontrent tous
      const but = this.randChoice(tier === 1 ? [0, 1, 1, 2, 2, 3] : [0, 1, 1, 2, 2, 3, 3]);
      const np = tier === 1 && but < 3 ? this.randInt(2, 3) : 3;
      for (;;) {
        const leftInf = Math.random() < 0.6;
        const rightInf = Math.random() < 0.6;
        const xs = [this.randInt(-5, -1)];
        for (let i = 1; i <= np; i++) xs.push(xs[i - 1] + this.randInt(2, 4));
        const up0 = Math.random() < 0.5;
        const ys = [this.randInt(-4, 4)];
        for (let i = 1; i <= np; i++) ys.push(ys[i - 1] + ((i % 2 === 1) === up0 ? 1 : -1) * this.randInt(2, 6));
        if (ys.some((y) => Math.abs(y) > 9)) continue;
        const ups = [];
        for (let i = 0; i < np; i++) ups.push(ys[i + 1] > ys[i]);
        // valeurs affichées : limites infinies aux bornes infinies
        const V = ys.map(String);
        const xl = xs.map(String);
        if (leftInf) { xl[0] = '-∞'; V[0] = ups[0] ? '-∞' : '+∞'; }
        if (rightInf) { xl[np] = '+∞'; V[np] = ups[np - 1] ? '+∞' : '-∞'; }
        const num = (s) => (s === '-∞' ? -Infinity : s === '+∞' ? Infinity : +s);
        const fin = V.filter((s) => !/∞/.test(s)).map(Number);
        const k = this.randInt(Math.min(...fin) - 2, Math.max(...fin) + 2);
        if (fin.includes(k)) continue;
        const per = [];
        for (let i = 0; i < np; i++) {
          const lo = Math.min(num(V[i]), num(V[i + 1]));
          const hi = Math.max(num(V[i]), num(V[i + 1]));
          per.push(k > lo && k < hi);
        }
        const n = per.filter(Boolean).length;
        if (n !== but) continue;
        const levels = V.map((s, i) => {
          if (i === 0) return ups[0] ? 'l' : 'h';
          if (i === np) return ups[np - 1] ? 'h' : 'l';
          return ups[i - 1] ? 'h' : 'l';
        });
        const tab = this._figVarTable(xl, V, levels);
        const bd = (s) => s.replace('-∞', '-\\infty').replace('+∞', '+\\infty');
        const D = leftInf && rightInf ? '$\\mathbb{R}$' : `$${leftInf ? ']' : '['}${bd(xl[0])} ; ${bd(xl[np])}${rightInf ? '[' : ']'}$`;
        const ivp = (i) => {
          const a = bd(xl[i]);
          const b = bd(xl[i + 1]);
          return `$${i === 0 && leftInf ? ']' : '['}${a} ; ${b}${i === np - 1 && rightInf ? '[' : ']'}$`;
        };
        const vv = (s) => `$${bd(s)}$`;
        const lines = per.map((ok, i) => {
          const lim = (j) => (/∞/.test(V[j]) ? `tend vers ${vv(V[j])}` : `vaut ${vv(V[j])}`);
          const sens = ups[i] ? 'strictement croissante' : 'strictement décroissante';
          return ok
            ? `sur ${ivp(i)}, $f$ est continue et ${sens} ; elle ${lim(i)} en ${vv(xl[i])} et ${lim(i + 1)} en ${vv(xl[i + 1])}, et $${k}$ est strictement compris entre ces valeurs : d'après le corollaire du théorème des valeurs intermédiaires, l'équation y admet une unique solution`
            : `sur ${ivp(i)}, $f$ prend ses valeurs entre ${vv(V[i])} et ${vv(V[i + 1])} (valeurs ou limites aux bornes), et $${k}$ n'est pas compris entre les deux : aucune solution`;
        });
        return this.makeExact('TA3', tier, 'Nombre de solutions lu sur un tableau de variations',
          'Appliquer le corollaire du théorème des valeurs intermédiaires sur chaque intervalle de monotonie',
          `Une fonction $f$ est continue sur ${D} ; son tableau de variations est donné ci-dessous.\n${tab}Combien de solutions l'équation $f(x) = ${k}$ admet-elle sur ${D} ?`,
          String(n),
          'Découpe l\'ensemble de définition en intervalles sur lesquels $f$ est strictement monotone et applique le corollaire du théorème des valeurs intermédiaires sur chacun.',
          `Sur chaque flèche, regarde si $${k}$ est compris entre la valeur (ou la limite) de départ et celle d'arrivée.`,
          `${lines.map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join('. ')}. Au total, l'équation $f(x) = ${k}$ ${n === 0 ? 'n\'admet aucune solution' : n === 1 ? 'admet une seule solution' : `admet $${n}$ solutions`} sur ${D}.`,
          { instruction: 'Saisir le nombre de solutions (un entier).' });
      }
    },

    /** Courbe à nœuds entiers et droite y = k (k demi-entier) : encadrer une solution par deux entiers consécutifs */
    _g3TA3enc(tier) {
      for (;;) {
        const [xa, xb] = this._figDom();
        const nodes = this._figCurve(xa, xb, tier === 3 ? this.randInt(1, 2) : this.randInt(2, 3));
        const pieces = this._figPieces(nodes);
        const ys = nodes.map((p) => p.y);
        const cross = (k) => {
          const out = [];
          for (let i = 0; i < nodes.length - 1; i++) if ((nodes[i].y - k) * (nodes[i + 1].y - k) < 0) out.push(nodes[i].x);
          return out;
        };
        let k; let P = null; let sols; let target;
        if (tier === 3) {
          const cand = pieces.filter((p) => Math.abs(p.yb - p.ya) >= 2);
          if (!cand.length) continue;
          P = this.randChoice(cand);
          k = Math.min(P.ya, P.yb) + this.randInt(0, Math.abs(P.yb - P.ya) - 1) + 0.5;
          sols = cross(k);
          const inP = sols.filter((x) => x >= P.a && x < P.b);
          if (inP.length !== 1) continue;
          target = inP[0];
        } else {
          k = this.randInt(Math.min(...ys), Math.max(...ys) - 1) + 0.5;
          sols = cross(k);
          if (sols.length < 2) continue;
          target = sols[sols.length - 1];
        }
        if (k === -0.5) continue; // la droite passerait sur les graduations de l'axe des abscisses
        const ymin = Math.min(-1, Math.min(...ys) - 1);
        const ymax = Math.max(1, Math.max(...ys) + 1);
        const label = `Courbe de la fonction f sur l'intervalle [${xa} ; ${xb}], passant par les points ${nodes.map((p) => `(${p.x} ; ${p.y})`).join(', ')}. Droite en pointillés d'équation y = ${lab(k)}.`;
        const fig = this._figPlane({ xmin: xa - 1, xmax: xb + 1, ymin, ymax, label },
          (X, Y) => `<path d="${this._figPath(nodes, X, Y)}" fill="none" stroke="${this._G3_C1}" stroke-width="2.2"/>${this._figDots(nodes, X, Y, this._G3_C1)}`
            + this._g3Dash(X(xa - 1), Y(k), X(xb + 1), Y(k)));
        const ft = (x) => nodes.find((p) => p.x === x).y;
        const ans = `(${target};${target + 1})`;
        const enc = `$${target} < \\alpha < ${target + 1}$`;
        const lect = `on lit $f(${target}) = ${ft(target)}$ et $f(${target + 1}) = ${ft(target + 1)}$, et $${tex(k)}$ est strictement compris entre ces deux valeurs`;
        if (tier === 3) {
          const sens = P.yb > P.ya ? 'strictement croissante' : 'strictement décroissante';
          return this.makeExact('TA3', 3, 'Encadrer une solution par deux entiers consécutifs',
            'Justifier l\'existence et l\'unicité d\'une solution puis l\'encadrer par lecture graphique',
            `La courbe ci-dessous représente une fonction $f$ continue sur $[${xa} ; ${xb}]$.\n${fig}L'équation $f(x) = ${tex(k)}$ admet une unique solution $\\alpha$ sur $[${P.a} ; ${P.b}]$. Donner un encadrement de $\\alpha$ par deux entiers consécutifs.`,
            ans,
            `Sur $[${P.a} ; ${P.b}]$, $f$ est continue et strictement monotone : c'est le cadre du corollaire du théorème des valeurs intermédiaires.`,
            `Repère le point où la droite d'équation $y = ${tex(k)}$ coupe la courbe sur $[${P.a} ; ${P.b}]$, puis les deux entiers consécutifs qui l'entourent sur l'axe des abscisses.`,
            `Sur $[${P.a} ; ${P.b}]$, $f$ est continue et ${sens}, de $f(${P.a}) = ${P.ya}$ à $f(${P.b}) = ${P.yb}$ ; comme $${tex(k)}$ est compris entre ces deux valeurs, l'équation $f(x) = ${tex(k)}$ y admet une unique solution $\\alpha$. De plus ${lect} : donc ${enc}.`,
            { instruction: 'Saisir l\'encadrement sous la forme (n ; n + 1), par exemple (2;3).' });
        }
        return this.makeExact('TA3', 4, 'Encadrer la plus grande solution d\'une équation',
          'Localiser les solutions d\'une équation f(x) = k sur les intervalles de monotonie',
          `La courbe ci-dessous représente une fonction $f$ continue sur $[${xa} ; ${xb}]$.\n${fig}L'équation $f(x) = ${tex(k)}$ admet $${sols.length}$ solutions sur $[${xa} ; ${xb}]$ ; on note $\\alpha$ la plus grande. Donner un encadrement de $\\alpha$ par deux entiers consécutifs.`,
          ans,
          'Chaque intersection de la courbe avec la droite horizontale correspond à une solution ; sur un intervalle où $f$ est strictement monotone, il y en a au plus une.',
          `Repère l'intersection la plus à droite de la courbe et de la droite d'équation $y = ${tex(k)}$.`,
          `La droite d'équation $y = ${tex(k)}$ coupe la courbe en $${sols.length}$ points ; le plus à droite a une abscisse $\\alpha$ comprise entre $${target}$ et $${target + 1}$ : ${lect}, et $f$ est strictement monotone sur $[${target} ; ${target + 1}]$. Donc ${enc}.`,
          { instruction: 'Saisir l\'encadrement sous la forme (n ; n + 1), par exemple (2;3).' });
      }
    },

    // =====================================================================
    // TA5 : logarithme népérien
    // =====================================================================

    /** Courbe de x -> a ln(x) + b sur ]0 ; 8] avec A(1 ; b) et B(e^p ; pa + b) marqués ; seul : un seul point, M(e^p ; pa + b) */
    _g3LnFig(a, b, p = 1, seul = false) {
      const f = (x) => a * Math.log(x) + b;
      const vals = [0, ...(seul ? [] : [b]), a * p + b, f(8)];
      const ymin = Math.max(-5, Math.min(-1, Math.floor(Math.min(...vals)) - 1));
      const ymax = Math.min(5, Math.max(1, Math.ceil(Math.max(...vals)) + 1));
      const inv = (y) => Math.exp((y - b) / a);
      // portion visible : entrée et sortie de la fenêtre calculées exactement
      const x0 = inv(a > 0 ? ymin : ymax);
      const x1 = Math.min(8, inv(a > 0 ? ymax : ymin));
      const E = Math.exp(p); const ne = { '-1': '1/e', 0: '1', 1: 'e', 2: 'e²' }[p]; const app = { '-1': '0,368', 1: '2,718', 2: '7,389' }[p];
      const label = `Courbe de la fonction f sur ]0 ; 8]. ${seul ? `Point marqué : M(${ne} ; ${lab(p * a + b)})` : `Points marqués : A(1 ; ${b}) et B(${ne} ; ${lab(p * a + b)})`}${app ? `, le nombre ${ne} (environ ${app}) étant repéré sur l'axe des abscisses` : ''}.`;
      return this._figPlane({ xmin: -1, xmax: 8, ymin, ymax, label }, (X, Y) => {
        let d = '';
        const n = 220;
        for (let i = 0; i <= n; i++) {
          const x = x0 * Math.pow(x1 / x0, i / n);
          d += `${i ? 'L' : 'M'} ${r2(X(x))} ${r2(Y(f(x)))} `;
        }
        let s = `<path d="${d.trim()}" fill="none" stroke="${this._G3_C1}" stroke-width="2.2"/>`;
        const yB = a * p + b;
        if (yB !== 0) s += this._g3Dash(X(E), Y(0), X(E), Y(yB), this._FIG_INK, 1.2) + this._g3Dash(X(0), Y(yB), X(E), Y(yB), this._FIG_INK, 1.2);
        if (!seul && b !== 0) s += this._g3Dash(X(0), Y(b), X(1), Y(b), this._FIG_INK, 1.2);
        if (p !== 0) {
          s += `<line x1="${r2(X(E))}" y1="${r2(Y(0) - 4)}" x2="${r2(X(E))}" y2="${r2(Y(0) + 4)}" stroke="${this._FIG_INK}" stroke-width="1.5"/>`;
          const droite = yB > 0 && (p === 2 || (p < 0 && a > 0)); // nom de l'abscisse à droite du pointillé, au-dessus de l'axe : les graduations restent libres
          s += this._figT(r2(X(E) + (droite ? 4 : p < 0 ? 5 : -3)), r2(Y(0) + (yB > 0 && !droite ? 13 : -6)), ne, { size: 12, weight: 700, anchor: droite ? 'start' : p < 0 ? 'middle' : 'end' });
        }
        if (!seul) s += this._g3Dot(X, Y, 1, b, 'A', p < 0 ? 8 : -7, p < 0 ? (a > 0 ? 15 : -7) : a > 0 ? -7 : 15);
        s += this._g3Dot(X, Y, E, yB, seul ? 'M' : 'B', p < 0 ? (a > 0 && yB === 1 ? 14 : 9) : p === 2 ? -4 : 8, p === 2 ? (a > 0 && yB !== -1 ? -9 : 17) : a > 0 ? (p < 0 && yB === 1 ? 1 : 15) : -7);
        return s;
      });
    },

    /** a et b de f(x) = a ln(x) + b lus sur la courbe (A(1 ; b), B(e ; a + b)) */
    _g3TA5ab(tier) {
      if (tier === 1) {
        // le point donné a pour abscisse 1/e, 1, e ou e² : il faut calculer le logarithme de cette abscisse
        const p = this.randChoice(Math.random() < 0.5 ? [-1, 1, 2] : [-1, 0, 1, 2]); const deA = p !== 0 && Math.random() < 0.55;
        const xt = { '-1': '\\frac{1}{e}', 0: '1', 1: 'e', 2: 'e^2' }[p]; const lnx = `\\ln${p < 0 ? '\\left(\\frac{1}{e}\\right)' : `(${xt})`}`; const fx = p < 0 ? 'f\\left(\\frac{1}{e}\\right)' : `f(${xt})`;
        const pq = 'Saisir un nombre entier ou une fraction irréductible.';
        // une fois sur deux, on demande l'image de e^m au lieu du coefficient ou de la constante
        const m = Math.random() < 0.5 ? this.randChoice([-2, 3, 4]) : 0; const fm = `f(e^{${m}})`; const suivi = m ? ` Calcule ensuite $${fm}$ avec l'expression obtenue.` : '';
        if (deA) {
          const y = this.randNonZero(-4, 4);
          const at = ftex(y, p);
          return this.makeExact('TA5', 1, 'Coefficient de $a\\ln(x)$ lu sur la courbe',
            'Utiliser le logarithme d\'une puissance de $e$ pour exploiter une lecture graphique',
            `La courbe ci-dessous représente la fonction $f$ définie sur $]0 ; +\\infty[$ par $f(x) = a\\ln(x)$, où $a$ est un réel. Elle passe par les points $A$ et $B$ marqués.\n${this._g3LnFig(y / p, 0, p)}${m ? `Calculer $${fm}$` : 'Déterminer la valeur de $a$'}.`,
            m ? this._Tq(m * y, p) : this._Tq(y, p),
            'Le nombre $\\ln(e^n)$ vaut $n$, et $\\frac{1}{e} = e^{-1}$ : que vaut le logarithme de l\'abscisse de $B$ ?',
            `Lis l'ordonnée du point $B$ et exprime $${fx}$ en fonction de $a$.${suivi}`,
            `Le point $B$ a pour abscisse $${xt}$ et pour ordonnée $${y}$, donc $${fx} = ${y}$. Or $${lnx} = ${p}$, donc $${fx} = ${p === 1 ? 'a' : p === 2 ? '2a' : '-a'}$. On obtient $a = ${at}$.${m ? `\n\nOr $\\ln(e^{${m}}) = ${m}$, donc $${fm} = ${m} \\times ${y / p < 0 ? `\\left(${at}\\right)` : at} = ${ftex(m * y, p)}$.` : ''}`,
            { instruction: pq });
        }
        let b; let y;
        do { b = this.randNonZero(-4, 4); y = p + b; } while (y === 0 || Math.abs(y) > 4);
        return this.makeExact('TA5', 1, 'Constante de $\\ln(x) + b$ lue sur la courbe',
          'Utiliser le logarithme d\'une puissance de $e$ pour exploiter une lecture graphique',
          `La courbe ci-dessous représente la fonction $f$ définie sur $]0 ; +\\infty[$ par $f(x) = \\ln(x) + b$, où $b$ est un réel. Elle passe par le point $M$ marqué.\n${this._g3LnFig(1, b, p, true)}${m ? `Calculer $${fm}$` : 'Déterminer la valeur de $b$'}.`,
          String(m + b),
          'Le point $M$ est sur la courbe : remplace $x$ par son abscisse dans $\\ln(x) + b$.',
          `Lis l'ordonnée du point $M$. Que vaut $${lnx}$ ?${m ? ` Trouve $b$.${suivi}` : ''}`,
          `Le point $M$ a pour abscisse $${xt}$ et pour ordonnée $${y}$, donc $${fx} = ${y}$. Or $${lnx} = ${p}$, donc $${fx} = ${p === 0 ? 'b' : `${p} + b`}$. On obtient $b = ${p === 0 ? b : `${y} ${this.formatSign(-p)} = ${b}`}$.${m ? `\n\nOr $\\ln(e^{${m}}) = ${m}$, donc $${fm} = ${m} ${this.formatSign(b)} = ${m + b}$.` : ''}`,
          { instruction: m ? 'Saisir un nombre entier.' : 'Saisir la valeur de b (un entier).' });
      }
      // B a pour abscisse e, e² ou 1/e
      let a; let b; let p;
      do { p = this.randChoice([1, 1, 2, 2, -1]); a = this.randNonZero(-3, 3); b = this.randNonZero(-4, 4); } while (a * p + b === 0 || Math.abs(a * p + b) > 4 || a === b || (p < 0 && a < 0 && a * p + b === -1)); // dernier cas : le nom de B toucherait la graduation 1
      const y = a * p + b, xt = { '-1': '\\frac{1}{e}', 1: 'e', 2: 'e^2' }[p], at = p < 0 ? `\\left(${xt}\\right)` : `(${xt})`, pa = { '-1': '-a', 1: 'a', 2: '2a' }[p];
      const intro = `La courbe ci-dessous représente la fonction $f$ définie sur $]0 ; +\\infty[$ par $f(x) = a\\ln(x) + b$, où $a$ et $b$ sont des réels. Elle passe par les points $A$ et $B$ marqués.\n${this._g3LnFig(a, b, p)}`;
      return this.makeExact('TA5', 2, 'Retrouver $a$ et $b$ sur la courbe de $a\\ln(x) + b$',
        'Déterminer une expression de fonction logarithme à partir de deux points de sa courbe',
        `${intro}Déterminer $a$ et $b$.`,
        `(${a};${b})`,
        'Le logarithme de chacune des deux abscisses est un nombre entier : $\\ln(1) = 0$ et, pour tout entier $n$, $\\ln(e^n) = n$.',
        `Le point $A$ donne $b$ directement ; le point $B$ donne ensuite $${pa} + b$.`,
        `$A(1 ; ${b})$ est sur la courbe : $f(1) = a\\ln(1) + b = b$, donc $b = ${b}$. $B${p < 0 ? `\\left(${xt} ; ${y}\\right)` : `(${xt} ; ${y})`}$ est sur la courbe, et $\\ln${at} = ${p}$ : $f${at} = ${pa} ${this.formatSign(b)} = ${y}$, donc ${p === 1 ? '' : `$${pa} = ${y - b}$ et `}$a = ${a}$. Ainsi $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}\\ln(x) ${this.formatSign(b)}$.`,
        { instruction: 'Saisir le couple sous la forme (a ; b), par exemple (2;-1).' });
    },

    /** Lecture de a et b sur la courbe puis inéquation f(x) ≥ k ou f(x) ≤ k */
    _g3TA5res(tier) {
      for (;;) {
        const a = this.randChoice([-2, -1, 1, 2, 3]);
        const b = this.randChoice([-3, -2, -1, 1, 2, 3]);
        if (Math.abs(a + b) > 4 || a + b === 0) continue; // B hors de l'axe des abscisses : lecture dégagée
        const k = tier === 3 ? 0 : this.randInt(-3, 3);
        if (k === b) continue;
        const ge = Math.random() < 0.5;
        const p = k - b;
        const etex = (n, d) => {
          const g = gcd(n, d);
          n /= g; d /= g;
          if (d < 0) { n = -n; d = -d; }
          if (n === 0) return '1';
          if (n === 1 && d === 1) return 'e';
          return `e^{${ftex(n, d)}}`;
        };
        const t = etex(p, a);
        const t2 = etex(-p, a);
        const right = ge === (a > 0);
        const S = (th, r) => (r ? `$[${th} ; +\\infty[$` : `$]0 ; ${th}]$`);
        const ans = S(t, right);
        const fig = this._g3LnFig(a, b);
        const op = ge ? '\\ge' : '\\le';
        const sens = a > 0 ? 'strictement croissante' : 'strictement décroissante';
        const expr = `${a === 1 ? '' : a === -1 ? '-' : a}\\ln(x) ${this.formatSign(b)}`;
        const ineq = `${expr} ${op} ${k}`;
        const step2 = `${a === 1 ? '' : a === -1 ? '-' : a}\\ln(x) ${op} ${p}`;
        const fl = a > 0 ? op : (ge ? '\\le' : '\\ge');
        return this._xa('keep', 'TA5', tier, tier === 3 ? 'Lecture graphique puis inéquation $f(x) \\ge 0$ ou $f(x) \\le 0$' : 'Lecture graphique puis inéquation avec un logarithme',
          'Déterminer une expression de fonction logarithme par lecture graphique et résoudre une inéquation',
          `La courbe ci-dessous représente la fonction $f$ définie sur $]0 ; +\\infty[$ par $f(x) = a\\ln(x) + b$, où $a$ et $b$ sont des réels. Elle passe par les points $A$ et $B$ marqués.\n${fig}Après avoir déterminé $a$ et $b$, résoudre sur $]0 ; +\\infty[$ l'inéquation $f(x) ${op} ${k}$.`,
          ans,
          [S(t, !right), S(t2, right), S(t2, !right)],
          'Commence par lire $b = f(1)$ et $a + b = f(e)$, en te servant de $\\ln(1) = 0$ et $\\ln(e) = 1$.',
          `Isole $\\ln(x)$, puis applique la fonction exponentielle. Si tu divises par $a$, son signe décide : le sens de l'inégalité est-il gardé ou changé ?`,
          `On lit $A(1 ; ${b})$ donc $b = ${b}$, et $B(e ; ${a + b})$ donc $a + b = ${a + b}$ et $a = ${a}$ : $f(x) = ${expr}$. Sur $]0 ; +\\infty[$ : $${ineq} \\iff ${a === 1 ? '' : `${step2} \\iff `}\\ln(x) ${fl} ${ftex(p, a)} \\iff x ${fl} ${t}$, car la fonction exponentielle est strictement croissante${a < 0 ? ' (le sens change quand on divise par un nombre négatif)' : ''}. Donc $S = ${ans.slice(1, -1)}$. On le retrouve sur la courbe : $f$ est ${sens}.`);
      }
    },

    // =====================================================================
    // TA7 : intégrale et aires
    // =====================================================================

    /** Repère et lignes brisées (ou fonctions en escalier) ; series : [{ P, name, color, dash, step }] ; shade(X, Y) : surfaces */
    _g3Broken(series, label, shade) {
      const all = series.flatMap((s) => s.P);
      const xs = all.map((p) => p[0]);
      const ys = all.map((p) => p[1]);
      const xmin = Math.min(-1, Math.min(...xs) - 1);
      const xmax = Math.max(1, Math.max(...xs) + 1);
      const ymin = Math.min(-1, Math.min(...ys) - 1);
      const ymax = Math.max(1, Math.max(...ys) + 1);
      return this._figPlane({ xmin, xmax, ymin, ymax, label }, (X, Y) => {
        let s = shade ? shade(X, Y) : '';
        const traits = (S) => S.P.slice(1).map((p, i) => [X(S.P[i][0]), Y(S.P[i][1]), X(p[0]), Y(p[1])]);
        const ecart = (px, py, [a, b, c, d]) => {
          const l = (c - a) ** 2 + (d - b) ** 2;
          const t = l ? Math.max(0, Math.min(1, ((px - a) * (c - a) + (py - b) * (d - b)) / l)) : 0;
          return Math.hypot(px - a - t * (c - a), py - b - t * (d - b));
        };
        // Nom d'une courbe : près d'un de ses nœuds, loin des traits des deux courbes et des nombres écrits le long des axes
        const place = (S) => {
          let best = null;
          for (const [x, y] of S.P) for (const [dx, dy] of [[14, -13], [-14, -13], [14, 14], [-14, 14], [19, 0], [-19, 0]]) {
            const cx = X(x) + dx;
            const cy = Y(y) + dy;
            if (cx < X(xmin) + 9 || cx > X(xmax) - 9 || cy < Y(ymax) + 9 || cy > Y(ymin) - 9) continue;
            const loin = (T) => Math.min(...traits(T).map((g) => ecart(cx, cy, g)));
            const autres = series.filter((T) => T !== S).map(loin);
            const v = Math.min(loin(S), 13) + Math.min(...autres, 24) - (Math.abs(cy - Y(0) - 9) < 16 ? 9 : 0) - (Math.abs(cx - X(0) + 9) < 18 ? 9 : 0);
            if (!best || v > best.v) best = { v, cx, cy };
          }
          return best;
        };
        series.forEach((S) => {
          const c = S.color || this._G3_C1;
          if (S.step) {
            for (let i = 0; i < S.P.length - 1; i++) {
              const [x0, y] = S.P[i];
              const x1 = S.P[i + 1][0];
              s += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="${c}" stroke-width="2.4"/>`;
            }
          } else {
            s += `<polyline points="${S.P.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.2"${S.dash ? ' stroke-dasharray="6 4"' : ''}/>`;
            s += S.P.map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="2.6" fill="${c}"/>`).join('');
          }
        });
        series.forEach((S) => {
          const p = S.name && place(S);
          if (p) s += this._figT(p.cx, p.cy + 4, S.name, { size: 13, weight: 700, fill: S.color || this._G3_C1 });
        });
        return s;
      });
    },

    /** Surface entre la ligne brisée P et l'axe des abscisses, colorée selon le signe */
    _g3Shade(P, X, Y) {
      let s = '';
      for (let i = 0; i < P.length - 1; i++) {
        const [x0, y0] = P[i];
        const [x1, y1] = P[i + 1];
        if (y0 === 0 && y1 === 0) continue;
        const fill = y0 + y1 > 0 ? this._G3_FILL : this._G3_FILL2;
        s += `<polygon points="${X(x0)},${Y(0)} ${X(x0)},${Y(y0)} ${X(x1)},${Y(y1)} ${X(x1)},${Y(0)}" fill="${fill}" stroke="none"/>`;
      }
      return s;
    },

    _g3StepShade(P, X, Y) {
      let s = '';
      for (let i = 0; i < P.length - 1; i++) {
        const [x0, y] = P[i];
        const x1 = P[i + 1][0];
        s += `<rect x="${X(x0)}" y="${Math.min(Y(0), Y(y))}" width="${X(x1) - X(x0)}" height="${Math.abs(Y(y) - Y(0))}" fill="${y > 0 ? this._G3_FILL : this._G3_FILL2}" stroke="none"/>`;
      }
      return s;
    },

    /** Ligne brisée à nœuds entiers ; signed : valeurs négatives possibles (changements de signe aux nœuds seulement) */
    _g3Nodes(n, signed) {
      for (;;) {
        const x0 = this.randInt(-2, 1);
        const P = [];
        for (let i = 0; i <= n; i++) P.push([x0 + i, signed ? this.randInt(-3, 3) : this.randInt(0, 4)]);
        let ok = true;
        for (let i = 0; i < n; i++) if (P[i][1] * P[i + 1][1] < 0) ok = false;
        if (!ok) continue;
        if (signed && !(P.some((p) => p[1] > 0) && P.some((p) => p[1] < 0))) continue;
        if (!signed && P.filter((p) => p[1] > 0).length < 2) continue;
        if (P.every((p) => p[1] === P[0][1])) continue;
        return P;
      }
    },

    /** Aires élémentaires (trapèzes de largeur 1) */
    _g3Pieces(P) {
      const out = [];
      for (let i = 0; i < P.length - 1; i++) out.push((P[i][1] + P[i + 1][1]) / 2);
      return out;
    },

    _g3Sum(vals) {
      const nz = vals.filter((v) => v !== 0);
      if (!nz.length) return '0';
      return nz.map((v, i) => (i === 0 ? tex(v) : v < 0 ? `- ${tex(-v)}` : `+ ${tex(v)}`)).join(' ');
    },

    /** Intégrale d'une fonction positive affine par morceaux ou en escalier, lue comme une aire */
    _g3TA7aire() {
      const step = Math.random() < 0.35;
      if (step) {
        const x0 = this.randInt(-2, 1);
        const P = [[x0, this.randInt(1, 4)]];
        const k = this.randInt(3, 4);
        for (let i = 0; i < k; i++) {
          const x = P[P.length - 1][0] + this.randChoice([1, 1, 2]);
          let y;
          do { y = this.randInt(1, 4); } while (y === P[P.length - 1][1]);
          P.push([x, y]);
        }
        // le dernier point ne sert qu'à fermer le dernier palier
        const a = P[0][0];
        const b = P[P.length - 1][0];
        const rect = [];
        for (let i = 0; i < P.length - 1; i++) rect.push([P[i + 1][0] - P[i][0], P[i][1]]);
        const I = rect.reduce((s, [w, h]) => s + w * h, 0);
        const label = `Fonction en escalier f sur [${a} ; ${b}] : ${rect.map(([w, h], i) => `f(x) = ${h} pour x dans ]${P[i][0]} ; ${P[i + 1][0]}[`).join(', ')}. Le domaine sous la courbe est colorié.`;
        const fig = this._g3Broken([{ P, step: true }], label, (X, Y) => this._g3StepShade(P, X, Y));
        return this.makeExact('TA7', 1, 'Intégrale d\'une fonction en escalier',
          'Interpréter l\'intégrale d\'une fonction positive comme une aire',
          `La fonction $f$ représentée ci-dessous est positive et constante sur chacun des intervalles ouverts délimités par les sauts. Le repère est orthonormé : un carreau a pour aire $1$ unité d'aire.\n${fig}Déterminer $\\int_{${a}}^{${b}} f(x)\\,dx$.`,
          String(I),
          'Une fonction en escalier positive délimite avec l\'axe des abscisses une réunion de rectangles : son intégrale est l\'aire totale de ces rectangles.',
          'Le domaine colorié est formé de rectangles : additionne leurs aires (largeur × hauteur).',
          `Le domaine se décompose en rectangles d'aires ${rect.map(([w, h]) => `$${w} \\times ${h} = ${w * h}$`).join(', ')}. Donc $\\int_{${a}}^{${b}} f(x)\\,dx = ${rect.map(([w, h]) => w * h).join(' + ')} = ${I}$ unités d'aire.`,
          { instruction: 'Saisir la valeur exacte (un entier).' });
      }
      const P = this._g3Nodes(this.randInt(3, 5), false);
      const a = P[0][0];
      const b = P[P.length - 1][0];
      const pc = this._g3Pieces(P);
      const I = pc.reduce((s, v) => s + v, 0);
      const label = `Ligne brisée représentant f sur [${a} ; ${b}], reliant les points ${pts(P)}. Le domaine sous la courbe est colorié.`;
      const fig = this._g3Broken([{ P }], label, (X, Y) => this._g3Shade(P, X, Y));
      return this.makeExact('TA7', 1, 'Intégrale lue comme une aire sous une ligne brisée',
        'Interpréter l\'intégrale d\'une fonction positive comme une aire',
        `La fonction $f$ représentée ci-dessous est positive et affine entre deux points consécutifs marqués. Le repère est orthonormé : un carreau a pour aire $1$ unité d'aire.\n${fig}Déterminer $\\int_{${a}}^{${b}} f(x)\\,dx$.`,
        lab(I),
        'Pour une fonction positive, l\'intégrale est l\'aire, en unités d\'aire, du domaine compris entre la courbe, l\'axe des abscisses et les droites verticales aux bornes.',
        'Découpe le domaine colorié en bandes verticales de largeur $1$ : ce sont des trapèzes, des rectangles ou des triangles ; l\'aire d\'un trapèze vaut (petite base + grande base) × hauteur ÷ 2.',
        `Sur chaque intervalle de longueur $1$, l'aire vaut la moyenne des deux ordonnées : ${pc.map((v, i) => `$\\frac{${P[i][1]} + ${P[i + 1][1]}}{2} = ${tex(v)}$`).join(', ')}. Donc $\\int_{${a}}^{${b}} f(x)\\,dx = ${this._g3Sum(pc)} = ${tex(I)}$ unités d'aire.`,
        { instruction: 'Saisir la valeur exacte (entier ou décimal), par exemple 7,5.' });
    },

    /** Intégrale d'une fonction affine par morceaux qui change de signe : aires comptées algébriquement */
    _g3TA7sig() {
      const P = this._g3Nodes(this.randInt(4, 6), true);
      const a = P[0][0];
      const b = P[P.length - 1][0];
      const pc = this._g3Pieces(P);
      const I = pc.reduce((s, v) => s + v, 0);
      const Ap = pc.filter((v) => v > 0).reduce((s, v) => s + v, 0);
      const Am = -pc.filter((v) => v < 0).reduce((s, v) => s + v, 0);
      const label = `Ligne brisée représentant f sur [${a} ; ${b}], reliant les points ${pts(P)}. Les domaines entre la courbe et l'axe des abscisses sont coloriés.`;
      const fig = this._g3Broken([{ P }], label, (X, Y) => this._g3Shade(P, X, Y));
      return this.makeExact('TA7', 2, 'Intégrale d\'une fonction qui change de signe',
        'Interpréter une intégrale comme une somme d\'aires comptées algébriquement',
        `La fonction $f$ représentée ci-dessous est affine entre deux points consécutifs marqués. Le repère est orthonormé : un carreau a pour aire $1$ unité d'aire.\n${fig}Déterminer $\\int_{${a}}^{${b}} f(x)\\,dx$.`,
        lab(I),
        'Là où $f$ est négative, l\'aire du domaine compris entre la courbe et l\'axe des abscisses compte négativement dans l\'intégrale.',
        'Calcule séparément l\'aire totale au-dessus de l\'axe et l\'aire totale en dessous, puis fais la différence.',
        `Au-dessus de l'axe des abscisses, l'aire totale vaut $${tex(Ap)}$ ; en dessous, elle vaut $${tex(Am)}$ (aires des trapèzes et triangles de largeur $1$). Donc $\\int_{${a}}^{${b}} f(x)\\,dx = ${tex(Ap)} - ${tex(Am)} = ${tex(I)}$.`,
        { instruction: 'Saisir la valeur exacte (entier ou décimal, éventuellement négatif), par exemple -2,5.' });
    },

    /** Valeur moyenne d'une fonction affine par morceaux */
    _g3TA7moy() {
      const signed = Math.random() < 0.4;
      const P = this._g3Nodes(this.randInt(3, 6), signed);
      const a = P[0][0];
      const b = P[P.length - 1][0];
      const pc = this._g3Pieces(P);
      const I2 = pc.reduce((s, v) => s + 2 * v, 0); // 2 I, entier
      const n = b - a;
      const label = `Ligne brisée représentant f sur [${a} ; ${b}], reliant les points ${pts(P)}. Les domaines entre la courbe et l'axe des abscisses sont coloriés.`;
      const fig = this._g3Broken([{ P }], label, (X, Y) => this._g3Shade(P, X, Y));
      const m = this._Tq(I2, 2 * n);
      const mt = ftex(I2, 2 * n);
      return this.makeExact('TA7', 3, 'Valeur moyenne lue sur une ligne brisée',
        'Calculer la valeur moyenne d\'une fonction sur un intervalle à l\'aide d\'aires',
        `La fonction $f$ représentée ci-dessous est affine entre deux points consécutifs marqués. Le repère est orthonormé.\n${fig}Déterminer la valeur moyenne $\\mu$ de $f$ sur $[${a} ; ${b}]$.`,
        m,
        `La valeur moyenne de $f$ sur $[${a} ; ${b}]$ est $\\mu = \\frac{1}{${b} - ${this.paren(a)}} \\int_{${a}}^{${b}} f(x)\\,dx$.`,
        `Calcule d'abord l'intégrale à l'aide des aires (${signed ? 'les aires sous l\'axe comptent négativement' : 'trapèzes de largeur $1$'}), puis divise par la longueur de l'intervalle.`,
        `Par les aires : $\\int_{${a}}^{${b}} f(x)\\,dx = ${this._g3Sum(pc)} = ${tex(I2 / 2)}$. L'intervalle a pour longueur $${n}$, donc $\\mu = \\frac{1}{${n}} \\times ${tex(I2 / 2)} = ${mt}$.`,
        { instruction: 'Saisir la valeur exacte (entier, décimal ou fraction irréductible), par exemple 7/4.' });
    },

    /** Aire entre deux lignes brisées (C_f au-dessus de C_g) */
    _g3TA7deux() {
      for (;;) {
        const n = this.randInt(3, 5);
        const x0 = this.randInt(-2, 1);
        const line = Math.random() < 0.5;
        const g0 = this.randInt(-3, 1);
        const gs = this.randChoice([-1, 0, 0, 1]);
        const G = []; const F = [];
        let ok = true;
        for (let i = 0; i <= n; i++) {
          const gy = line ? g0 + gs * i : this.randInt(-3, 1);
          const fy = gy + this.randInt(0, 3);
          if (fy > 4 || gy < -3) ok = false;
          G.push([x0 + i, gy]);
          F.push([x0 + i, fy]);
        }
        if (!ok) continue;
        const D = F.map((p, i) => [p[0], p[1] - G[i][1]]);
        if (D.filter((p) => p[1] > 0).length < 2) continue;
        if (F.every((p, i) => i === 0 || p[1] - F[i - 1][1] === F[1][1] - F[0][1]) && line) continue; // f non affine
        const pc = this._g3Pieces(D);
        const A = pc.reduce((s, v) => s + v, 0);
        const a = x0;
        const b = x0 + n;
        const label = `Deux lignes brisées sur [${a} ; ${b}]. La courbe C_f relie les points ${pts(F)}. La courbe C_g, en pointillés, relie les points ${pts(G)}. Le domaine compris entre les deux courbes est colorié.`;
        const fig = this._g3Broken([
          { P: G, color: this._G3_C2, dash: true, name: 'C<tspan dy="3" font-size="10">g</tspan>' },
          { P: F, name: 'C<tspan dy="3" font-size="10">f</tspan>' }
        ], label, (X, Y) => `<polygon points="${[...F, ...G.slice().reverse()].map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="${this._G3_FILL}" stroke="none"/>`);
        return this.makeExact('TA7', 4, 'Aire entre deux courbes lue sur un graphique',
          'Calculer l\'aire comprise entre deux courbes comme une intégrale de f - g',
          `Les fonctions $f$ et $g$ représentées ci-dessous sont affines entre deux points consécutifs marqués, et $f(x) \\ge g(x)$ sur $[${a} ; ${b}]$. Le repère est orthonormé : un carreau a pour aire $1$ unité d'aire.\n${fig}Déterminer, en unités d'aire, l'aire $\\mathcal{A}$ du domaine compris entre $\\mathcal{C}_f$, $\\mathcal{C}_g$ et les droites d'équations $x = ${a}$ et $x = ${b}$.`,
          lab(A),
          `Comme $f \\ge g$ sur $[${a} ; ${b}]$, l'aire cherchée est $\\int_{${a}}^{${b}} \\left(f(x) - g(x)\\right)dx$.`,
          'La fonction $f - g$ est elle aussi affine entre deux abscisses entières consécutives : calcule ses valeurs aux nœuds, puis l\'aire sous sa courbe par des trapèzes.',
          `Aux abscisses $${F.map((p) => p[0]).join(' ; ')}$, la fonction $f - g$ prend les valeurs $${D.map((p) => p[1]).join(' ; ')}$. Sur chaque intervalle de longueur $1$, l'aire vaut la moyenne des deux valeurs : $\\mathcal{A} = ${this._g3Sum(pc)} = ${tex(A)}$ unités d'aire.`,
          { instruction: 'Saisir la valeur exacte (entier ou décimal), par exemple 7,5.' });
      }
    },

    // =====================================================================
    // TA8 : fonctions composées et dérivée seconde
    // =====================================================================

    /** Repère avec la courbe d'un polynôme de degré ≤ 3 sur [a ; b] ; tous les points d'abscisse entière dans le libellé */
    _g3PolyFig(f, df, a, b, descr, extra) {
      let lo = Infinity;
      let hi = -Infinity;
      for (let i = 0; i <= 240; i++) {
        const v = f(a + (i * (b - a)) / 240);
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
      }
      const P = [];
      for (let x = a; x <= b; x++) P.push([x, f(x)]);
      const label = `${descr} sur l'intervalle [${a} ; ${b}], passant par les points ${pts(P)}.${extra ? ' ' + extra.label : ''}`;
      return this._figPlane({ xmin: Math.min(-1, a - 1), xmax: Math.max(1, b + 1), ymin: Math.min(-1, Math.floor(lo) - 1), ymax: Math.max(1, Math.ceil(hi) + 1), label },
        (X, Y) => `<path d="${this._ta4Path(f, df, a, b, X, Y)}" fill="none" stroke="${this._G3_C1}" stroke-width="2.2"/>${extra ? extra.draw(X, Y) : ''}`);
    },

    /** T1 : courbe de f' (parabole) -> signe de f'' ; T4 : courbe de f'' -> extremum local de f' */
    _g3TA8fp(tier) {
      if (tier === 1) {
        const c = this.randInt(-2, 2);
        const r = this.randInt(1, 2);
        const s = this.randChoice([-1, 1]);
        const f = (x) => (s * ((x - c) ** 2 - r * r)) / 2;
        const df = (x) => s * (x - c);
        const neg = Math.random() < 0.5;
        const G = iv(c - 3, c);
        const D = iv(c, c + 3);
        // f'' = s(x - c) : négative à gauche de c si s > 0
        const ans = neg === (s > 0) ? G : D;
        const fig = this._g3PolyFig(f, df, c - 3, c + 3, 'Courbe de la fonction dérivée f\', parabole');
        const dec = s > 0 ? G : D;
        const cro = s > 0 ? D : G;
        return this._xa('keep', 'TA8', 1, 'Signe de $f\'\'$ lu sur la courbe de $f\'$',
          'Relier le signe de $f\'\'$ aux variations de $f\'$',
          `La courbe ci-dessous représente la **dérivée** $f'$ d'une fonction $f$ deux fois dérivable sur ${iv(c - 3, c + 3)}.\n${fig}Sur lequel de ces intervalles a-t-on $f''(x) ${neg ? '\\le' : '\\ge'} 0$ ?`,
          ans,
          [ans === G ? D : G, iv(c - r, c + r), iv(c - 3, c + 3)],
          '$f\'\'$ est la dérivée de $f\'$ : son signe donne le sens de variation de $f\'$.',
          'Ne regarde pas le signe de $f\'$ (au-dessus ou en dessous de l\'axe) mais si sa courbe monte ou descend.',
          `La courbe de $f'$ descend sur ${dec} et monte sur ${cro} : $f'$ est décroissante sur ${dec}, donc $f'' \\le 0$ sur cet intervalle, et croissante sur ${cro}, donc $f'' \\ge 0$ sur celui-ci. La réponse est ${ans}. L'intervalle ${iv(c - r, c + r)} est celui où $f'$ est ${s > 0 ? 'négative' : 'positive'} : il renseigne sur les variations de $f$, pas sur le signe de $f''$.`);
      }
      const r1 = this.randInt(-3, 1);
      const r2v = r1 + this.randInt(2, 3);
      const s = this.randChoice([-1, 1]);
      const f = (x) => (s * (x - r1) * (x - r2v)) / 2;
      const df = (x) => (s * (2 * x - r1 - r2v)) / 2;
      const max = Math.random() < 0.5;
      // s > 0 : f'' > 0, puis < 0, puis > 0 -> f' maximum local en r1, minimum local en r2
      const ans = max === (s > 0) ? r1 : r2v;
      const other = ans === r1 ? r2v : r1;
      const fig = this._g3PolyFig(f, df, r1 - 1, r2v + 1, 'Courbe de la fonction dérivée seconde f\'\', parabole');
      const sg = (v) => (v > 0 ? 'positive' : 'négative');
      return this.makeExact('TA8', 4, 'Extremum de $f\'$ lu sur la courbe de $f\'\'$',
        'Déduire les variations de $f\'$ du signe de $f\'\'$',
        `La courbe ci-dessous représente la **dérivée seconde** $f''$ d'une fonction $f$ deux fois dérivable sur ${iv(r1 - 1, r2v + 1)}.\n${fig}La fonction dérivée $f'$ admet un ${max ? 'maximum' : 'minimum'} local sur $]${r1 - 1} ; ${r2v + 1}[$. En quelle valeur de $x$ est-il atteint ?`,
        String(ans),
        '$f\'\'$ est la dérivée de $f\'$ : là où $f\'\' > 0$, $f\'$ est croissante ; là où $f\'\' < 0$, elle est décroissante.',
        `Un ${max ? 'maximum' : 'minimum'} local de $f'$ correspond à un changement de signe de $f''$ ${max ? 'de + vers −' : 'de − vers +'}.`,
        `On lit le signe de $f''$ : ${sg(s)} sur $[${r1 - 1} ; ${r1}[$, ${sg(-s)} sur $]${r1} ; ${r2v}[$, ${sg(s)} sur $]${r2v} ; ${r2v + 1}]$. Donc $f'$ est ${s > 0 ? 'croissante puis décroissante puis croissante' : 'décroissante puis croissante puis décroissante'} : elle admet un ${max ? 'maximum' : 'minimum'} local en $x = ${ans}$ (et un ${max ? 'minimum' : 'maximum'} local en $x = ${other}$).`,
        { instruction: 'Saisir la valeur de x (un entier).' });
    },

    /** Dérivée d'une composée g∘u en a, u(a) et u'(a) étant lus sur la courbe de u et sa tangente */
    _g3TA8u(tier) {
      const kinds = tier === 2 ? ['carre', 'cube', 'exp'] : ['racine', 'ln', 'inv'];
      for (;;) {
        const kind = this.randChoice(kinds);
        const a = this.randInt(-2, 2);
        const c = this.randChoice([-1, 1]) / 2;
        const m = this.randChoice([-2, -1, 1, 2]);
        const u0 = { carre: this.randChoice([-3, -2, -1, 1, 2, 3]), cube: this.randChoice([-2, -1, 1, 2]), exp: 0, racine: this.randChoice([1, 4]), ln: this.randInt(1, 4), inv: this.randChoice([-2, -1, 1, 2]) }[kind];
        const u = (x) => c * (x - a) ** 2 + m * (x - a) + u0;
        const du = (x) => 2 * c * (x - a) + m;
        const vs = [];
        for (let x = a - 2; x <= a + 2; x++) vs.push(u(x));
        if (Math.max(...vs) > 6 || Math.min(...vs) < -5) continue;
        const xB = a + 1;
        const yB = u0 + m;
        const T = (x) => u0 + m * (x - a);
        const ext = {
          label: `Tangente à la courbe de u au point A(${a} ; ${u0}) : droite en pointillés passant par les points A(${a} ; ${u0}) et B(${xB} ; ${yB}).`,
          draw: (X, Y) => {
            // tangente tracée sur [a - 2 ; a + 2], coupée à la fenêtre verticale de la figure
            const lo = Math.min(-1, Math.floor(Math.min(...vs)) - 1);
            const hi = Math.max(1, Math.ceil(Math.max(...vs)) + 1);
            let t0 = a - 2;
            let t1 = a + 2;
            const cut = (y) => a + (y - u0) / m;
            const ya = T(t0);
            const yb = T(t1);
            if (ya < lo || ya > hi) t0 = cut(ya < lo ? lo : hi);
            if (yb < lo || yb > hi) t1 = cut(yb < lo ? lo : hi);
            return this._g3Dash(X(t0), Y(T(t0)), X(t1), Y(T(t1))) + this._g3Dot(X, Y, a, u0, 'A', -8, -7) + this._g3Dot(X, Y, xB, yB, 'B', 8, m > 0 ? 15 : -7);
          }
        };
        const fig = this._g3PolyFig(u, du, a - 2, a + 2, 'Courbe de la fonction u, parabole', ext);
        const F = { carre: '\\left(u(x)\\right)^2', cube: '\\left(u(x)\\right)^3', exp: 'e^{u(x)}', racine: '\\sqrt{u(x)}', ln: '\\ln\\left(u(x)\\right)', inv: '\\frac{1}{u(x)}' }[kind];
        const formule = {
          carre: '\\left(u^2\\right)\' = 2u\'u', cube: '\\left(u^3\\right)\' = 3u\'u^2', exp: '\\left(e^{u}\\right)\' = u\'e^{u}',
          racine: '\\left(\\sqrt{u}\\right)\' = \\frac{u\'}{2\\sqrt{u}}', ln: '\\left(\\ln(u)\\right)\' = \\frac{u\'}{u}', inv: '\\left(\\frac{1}{u}\\right)\' = -\\frac{u\'}{u^2}'
        }[kind];
        const [n, d] = {
          carre: [2 * m * u0, 1], cube: [3 * m * u0 * u0, 1], exp: [m, 1], racine: [m, 2 * Math.sqrt(u0)], ln: [m, u0], inv: [-m, u0 * u0]
        }[kind];
        const P = (v) => this.paren(v);
        const calc = {
          carre: `2 \\times ${P(m)} \\times ${P(u0)}`, cube: `3 \\times ${P(m)} \\times ${P(u0)}^2`, exp: `${P(m)} \\times e^{0}`,
          racine: `\\frac{${m}}{2 \\times ${Math.sqrt(u0)}}`, ln: `\\frac{${m}}{${u0}}`, inv: `${m > 0 ? '-' : ''}\\frac{${Math.abs(m)}}{${P(u0)}^2}`
        }[kind];
        const dom = { racine: 'strictement positive', ln: 'strictement positive', inv: 'non nulle' }[kind];
        return this.makeExact('TA8', tier, 'Dérivée d\'une composée lue sur la courbe de $u$',
          'Appliquer la formule de dérivation d\'une fonction composée à partir d\'une lecture graphique',
          `On a tracé ci-dessous la courbe d'une fonction $u$ dérivable sur $\\mathbb{R}$ et sa tangente au point $A$ d'abscisse $${a}$ (en pointillés, elle passe aussi par le point $B$).\n${fig}${dom ? `La fonction $u$ est ${dom} au voisinage de $${a}$, et l` : 'L'}a fonction $f$ est définie au voisinage de $${a}$ par $f(x) = ${F}$. Calculer $f'(${a})$.`,
          this._Tq(n, d),
          `Il faut lire deux nombres : $u(${a})$, ordonnée du point $A$, et $u'(${a})$, coefficient directeur de la tangente en $A$.`,
          `Utilise la formule $${formule}$, puis remplace $u(${a})$ et $u'(${a})$ par les valeurs lues.`,
          `On lit $u(${a}) = ${u0}$. La tangente passe par $A(${a} ; ${u0})$ et $B(${xB} ; ${yB})$, donc $u'(${a}) = \\frac{${yB} - ${P(u0)}}{${xB} - ${P(a)}} = ${m}$. Avec $${formule}$ : $f'(${a}) = ${calc} = ${ftex(n, d)}$.`,
          { instruction: 'Saisir la valeur exacte (entier ou fraction irréductible).' });
      }
    },

    // =====================================================================
    // TA9 : fonctions sinus et cosinus
    // =====================================================================

    /** Repère gradué en π/2 (abscisses, de q0·π/2 à q1·π/2) et en 0,5 (ordonnées, de -ym à ym) */
    _g3Trig(q0, q1, ym, label, draw) {
      const ux = 34;
      const uy = 40;
      const ml = 30;
      const mt = 14;
      const W = ml + (q1 - q0) * ux + 18;
      const H = mt + 2 * ym * uy + 22;
      const X = (t) => ml + ((2 * t) / Math.PI - q0) * ux;
      const Y = (y) => mt + (ym - y) * uy;
      const t0 = (q0 * Math.PI) / 2;
      const t1 = (q1 * Math.PI) / 2;
      let s = '';
      for (let q = q0; q <= q1; q++) s += this._figL(r2(X((q * Math.PI) / 2)), Y(ym), r2(X((q * Math.PI) / 2)), Y(-ym), this._FIG_GRID);
      for (let j = -2 * ym; j <= 2 * ym; j++) s += this._figL(X(t0), Y(j / 2), r2(X(t1)), Y(j / 2), this._FIG_GRID);
      s += this._figL(X(t0), Y(0), r2(X(t1) + 10), Y(0), this._FIG_INK, 1.5) + this._figTip(r2(X(t1) + 12), Y(0), 0);
      s += this._figL(r2(X(0)), Y(-ym), r2(X(0)), Y(ym) - 8, this._FIG_INK, 1.5) + this._figTip(r2(X(0)), Y(ym) - 10, -90);
      for (let q = q0; q <= q1; q++) if (q) s += this._figT(r2(X((q * Math.PI) / 2)), Y(0) + 13, piLab(2 * q).replace('-', '−'), { size: 9 });
      for (let j = -2 * ym; j <= 2 * ym; j++) if (j) s += this._figT(r2(X(0) - 4), Y(j / 2) + 3.5, lab(j / 2).replace('-', '−'), { size: 9, anchor: 'end' });
      s += this._figT(r2(X(0) - 4), Y(0) + 13, '0', { size: 9, anchor: 'end' });
      s += draw(X, Y, t0, t1);
      return this._figWrap(r2(W), H, s, `${label} Repère : une graduation horizontale vaut π/2, une graduation verticale vaut 0,5.`, 340);
    },

    /** Points de la courbe de f aux multiples de stepQ·π/4 de q0·π/2 à q1·π/2 (libellé) */
    _g3TrigPts(f, q0, q1, stepQ) {
      const out = [];
      for (let k = 2 * q0; k <= 2 * q1; k += stepQ) out.push(`(${piLab(k)} ; ${lab(f((k * Math.PI) / 4))})`);
      return out.join(', ');
    },

    _g3TrigTex(k, a, fn) {
      return `${k === 1 ? '' : k === -1 ? '-' : k}\\${fn}(${a === 1 ? 'x' : a + 'x'})`;
    },

    /** Parité conjecturée sur la courbe (sinusoïde éventuellement décalée) */
    _g3TA9par() {
      const kind = this.randChoice(['imp', 'pair', 'ni']);
      const h = this.randChoice([2, 3, 4]);
      let k = this.randChoice([1, -1, 2, -2]);
      let a = this.randChoice([1, 2]);
      let c = 0;
      let fn = kind === 'imp' ? 'sin' : kind === 'pair' ? 'cos' : 'sin';
      if (kind === 'pair' && Math.random() < 0.4) { k = 1; c = this.randChoice([-0.5, 0.5]); }
      if (kind === 'ni') { k = 1; a = 1; c = this.randChoice([-1, -0.5, 0.5, 1]); fn = 'sin'; }
      const g = fn === 'sin' ? Math.sin : Math.cos;
      const f = (t) => k * g(a * t) + c;
      const ym = Math.ceil(2 * (Math.abs(k) + Math.abs(c))) / 2 + 0.5;
      const stepQ = a === 2 ? 1 : 2;
      const label = `Courbe de la fonction f sur [${piLab(-2 * h)} ; ${piLab(2 * h)}], passant par les points ${this._g3TrigPts(f, -h, h, stepQ)}.`;
      const fig = this._g3Trig(-h, h, ym, label, (X, Y, t0, t1) => this._g3Fine(f, t0, t1, X, Y, -ym, ym, 40 * 2 * h));
      const opt = { imp: '$f$ est impaire', pair: '$f$ est paire', ni: '$f$ n\'est ni paire ni impaire' };
      const v = (t) => tex(f(t));
      const x0 = a === 2 ? '\\frac{\\pi}{4}' : '\\frac{\\pi}{2}';
      const t0 = a === 2 ? Math.PI / 4 : Math.PI / 2;
      const why = {
        imp: `la courbe est symétrique par rapport à l'origine du repère : par exemple $f\\left(-${x0}\\right) = ${v(-t0)}$ et $f\\left(${x0}\\right) = ${v(t0)}$ sont opposés, et plus généralement $f(-x) = -f(x)$`,
        pair: `la courbe est symétrique par rapport à l'axe des ordonnées : par exemple $f\\left(-${x0}\\right) = f\\left(${x0}\\right) = ${v(t0)}$, et plus généralement $f(-x) = f(x)$`,
        ni: `$f\\left(-${x0}\\right) = ${v(-t0)}$ et $f\\left(${x0}\\right) = ${v(t0)}$ ne sont ni égaux ni opposés : la courbe n'est symétrique ni par rapport à l'axe des ordonnées, ni par rapport à l'origine`
      }[kind];
      return this._xa('keep', 'TA9', 1, 'Parité conjecturée sur une courbe trigonométrique',
        'Reconnaître graphiquement la parité d\'une fonction trigonométrique',
        `La courbe ci-dessous représente une fonction $f$ définie sur $\\mathbb{R}$, tracée sur $[${this._TA9_pi(-h, 2)} ; ${this._TA9_pi(h, 2)}]$.\n${fig}Que peut-on conjecturer sur la parité de $f$ ?`,
        opt[kind],
        Object.keys(opt).filter((x) => x !== kind).map((x) => opt[x]).concat(['$f$ est à la fois paire et impaire']),
        'Une fonction paire a une courbe symétrique par rapport à l\'axe des ordonnées ; une fonction impaire, une courbe symétrique par rapport à l\'origine.',
        'Compare les ordonnées de deux points d\'abscisses opposées, par exemple de part et d\'autre de l\'axe des ordonnées.',
        `On conjecture que ${opt[kind]} : ${why}.`);
    },

    /** Nombre de solutions de sin(x) = k ou cos(x) = k sur un intervalle (lecture des intersections) */
    _g3TA9nb() {
      const fn = this.randChoice(['sin', 'cos']);
      const g = fn === 'sin' ? Math.sin : Math.cos;
      const q0 = this.randInt(-4, 0);
      const q1 = Math.min(q0 + this.randInt(4, 8), 6);
      if (q1 - q0 < 4 || q1 < 1) return this._g3TA9nb();
      const big = Math.random() < 0.15;
      const k = this.randChoice([-1, 1]) * (big ? 1.5 : 0.5);
      const ym = big ? 2 : 1.5;
      const t0 = (q0 * Math.PI) / 2;
      const t1 = (q1 * Math.PI) / 2;
      let n = 0;
      const N = 4000;
      for (let i = 0; i < N; i++) {
        const u = t0 + ((t1 - t0) * i) / N;
        const w = u + (t1 - t0) / N;
        if ((g(u) - k) * (g(w) - k) < 0) n++;
      }
      const I = `[${this._TA9_pi(q0, 2)} ; ${this._TA9_pi(q1, 2)}]`;
      const kt = `${k < 0 ? '-' : ''}${big ? '\\frac{3}{2}' : '\\frac{1}{2}'}`;
      const nom = fn === 'sin' ? 'sinus' : 'cosinus';
      const label = `Courbe de la fonction ${nom} sur [${piLab(2 * q0)} ; ${piLab(2 * q1)}] et droite en pointillés d'équation y = ${lab(k)}.`;
      const fig = this._g3Trig(q0, q1, ym, label, (X, Y) => this._g3Fine(g, t0, t1, X, Y, -ym, ym, 60 * (q1 - q0)) + this._g3Dash(X(t0), Y(k), X(t1), Y(k)));
      return this.makeExact('TA9', 2, `Nombre de solutions de $\\${fn}(x) = k$ lu sur la courbe`,
        'Dénombrer graphiquement les solutions d\'une équation trigonométrique sur un intervalle',
        `On a tracé ci-dessous la courbe de la fonction ${nom} sur $I = ${I}$ et la droite d'équation $y = ${kt}$.\n${fig}Combien de solutions l'équation $\\${fn}(x) = ${kt}$ admet-elle sur $I$ ?`,
        String(n),
        `Les solutions de $\\${fn}(x) = ${kt}$ sont les abscisses des points d'intersection de la courbe et de la droite.`,
        big ? `Compare $${kt}$ aux valeurs extrêmes de la fonction ${nom}.` : 'Compte les intersections arche par arche, sans oublier les extrémités de l\'intervalle tracé.',
        big ? `Pour tout réel $x$, $-1 \\le \\${fn}(x) \\le 1$ : la droite d'équation $y = ${kt}$ ne coupe pas la courbe. L'équation n'a aucune solution sur $I$ : la réponse est $0$.`
          : `La droite d'équation $y = ${kt}$ coupe la courbe en $${n}$ points sur $I = ${I}$ (la fonction ${nom} est $2\\pi$-périodique : deux solutions par période). L'équation $\\${fn}(x) = ${kt}$ admet donc $${n}$ solutions sur $I$.`,
        { instruction: 'Saisir le nombre de solutions (un entier).' });
    },

    /** Zéros d'une fonction k sin(ax) ou k cos(x) lus sur sa courbe */
    _g3TA9zer() {
      const kind = this.randChoice(['sin1', 'sin2', 'cos1']);
      const k = this.randChoice([1, -1, 2, -2]);
      const a = kind === 'sin2' ? 2 : 1;
      const fn = kind === 'cos1' ? 'cos' : 'sin';
      const g = fn === 'sin' ? Math.sin : Math.cos;
      const f = (t) => k * g(a * t);
      const q0 = this.randInt(-4, 0);
      const q1 = Math.min(q0 + this.randInt(3, 8), 6);
      if (q1 - q0 < 3 || q1 < 1) return this._g3TA9zer();
      const ym = Math.abs(k) + 0.5;
      const stepQ = a === 2 ? 1 : 2;
      // zéros en unités de π/12 (multiples de π/2 ici)
      const sol = [];
      for (let q = q0; q <= q1; q++) if (Math.abs(f((q * Math.PI) / 2)) < 1e-9) sol.push(6 * q);
      if (sol.length > 4) return this._g3TA9zer(); // saisie lisible : au plus quatre solutions
      const I ={ lo: 6 * q0, hi: 6 * q1 };
      const It = `[${this._TA9_pi(q0, 2)} ; ${this._TA9_pi(q1, 2)}]`;
      const label = `Courbe de la fonction f sur [${piLab(2 * q0)} ; ${piLab(2 * q1)}], passant par les points ${this._g3TrigPts(f, q0, q1, stepQ)}.`;
      const fig = this._g3Trig(q0, q1, ym, label, (X, Y, t0, t1) => this._g3Fine(f, t0, t1, X, Y, -ym, ym, 60 * (q1 - q0)));
      const set = (ks) => `$${this._TA9_set(ks)}$`;
      const ans = set(sol);
      // pièges : extrémités oubliées, abscisses des extremums, zéros de l'autre fonction trigonométrique
      const inner = sol.filter((x) => x !== I.lo && x !== I.hi);
      const ext = [];
      for (let q = 2 * q0; q <= 2 * q1; q++) if (Math.abs(Math.abs(f((q * Math.PI) / 4)) - Math.abs(k)) < 1e-9) ext.push(3 * q);
      const g2 = fn === 'sin' ? Math.cos : Math.sin;
      const other = [];
      for (let q = q0; q <= q1; q++) if (Math.abs(g2((a * q * Math.PI) / 2)) < 1e-9) other.push(6 * q);
      const shifted = sol.map((x) => x + 6).filter((x) => x <= I.hi);
      const mir = sol.map((x) => -x).filter((x) => x >= I.lo && x <= I.hi).sort((x, y) => x - y);
      const both = sol.concat(ext).sort((x, y) => x - y);
      const wr = [...new Set([set(inner), set(ext), set(other), set(shifted), set(mir), set(sol.filter((x) => x >= 0)), set(both)])].filter((s) => s !== ans);
      return this._Tx(this.makeMcq('TA9', 3, 'Zéros d\'une fonction trigonométrique lus sur sa courbe',
        'Résoudre graphiquement une équation trigonométrique sur un intervalle',
        `La courbe ci-dessous représente une fonction $f$ définie sur $\\mathbb{R}$, tracée sur l'intervalle $I = ${It}$.\n${fig}Résoudre graphiquement l'équation $f(x) = 0$ sur $I$.`,
        ans, wr,
        'Les solutions de $f(x) = 0$ sont les abscisses des points où la courbe coupe l\'axe des abscisses.',
        `L'intervalle $I = ${It}$ est fermé : regarde aussi ce qui se passe à ses extrémités.`,
        `La courbe coupe (ou touche) l'axe des abscisses aux points d'abscisses ${sol.map((x) => `$${this._TA9_pi(x, 12)}$`).join(', ')}, qui sont des graduations de l'axe. Donc ${ans}.`),
      ...this._TA9_exact(sol));
    },

    /** Reconnaître l'expression k sin(ax) ou k cos(ax) d'une courbe (amplitude, période, valeur en 0) */
    _g3TA9expr() {
      const fn = this.randChoice(['sin', 'cos']);
      const k = this.randChoice([1, -1, 2, -2]);
      const a = this.randChoice([1, 2]);
      const g = fn === 'sin' ? Math.sin : Math.cos;
      const f = (t) => k * g(a * t);
      const [q0, q1] = this.randChoice([[-4, 4], [-2, 4], [-4, 2], [-2, 6]]);
      const ym = Math.abs(k) + 0.5;
      const label = `Courbe de la fonction f sur [${piLab(2 * q0)} ; ${piLab(2 * q1)}], passant par les points ${this._g3TrigPts(f, q0, q1, 1)}.`;
      const fig = this._g3Trig(q0, q1, ym, label, (X, Y, t0, t1) => this._g3Fine(f, t0, t1, X, Y, -ym, ym, 60 * (q1 - q0)));
      const E = (kk, aa, ff) => `$f(x) = ${this._g3TrigTex(kk, aa, ff)}$`;
      const of = fn === 'sin' ? 'cos' : 'sin';
      const ka = k > 0 ? 3 - k : -3 - k; // amplitude échangée (1 <-> 2), même signe
      const wr = this.shuffleArray([E(k, a, of), E(k, 3 - a, fn), E(-k, a, fn), E(ka, a, fn)]);
      const per = a === 1 ? '2\\pi' : '\\pi';
      return this._xa('keep', 'TA9', 4, 'Reconnaître une fonction trigonométrique sur sa courbe',
        'Relier amplitude, période et valeur en 0 à l\'expression $k\\sin(ax)$ ou $k\\cos(ax)$',
        `La courbe ci-dessous représente une fonction $f$ définie sur $\\mathbb{R}$, de la forme $x \\mapsto k\\sin(ax)$ ou $x \\mapsto k\\cos(ax)$ avec $k$ réel non nul et $a$ entier strictement positif.\n${fig}Quelle est l'expression de $f(x)$ ?`,
        E(k, a, fn),
        wr.slice(0, 3),
        'Trois lectures suffisent : la valeur en $0$, la valeur maximale et la période.',
        `Une fonction $x \\mapsto k\\sin(ax)$ s'annule en $0$, une fonction $x \\mapsto k\\cos(ax)$ y vaut $k$ ; la période est $\\frac{2\\pi}{a}$.`,
        `On lit $f(0) = ${f(0) === 0 ? 0 : k}$ : ${fn === 'sin' ? 'c\'est une fonction du type $k\\sin(ax)$' : `c'est une fonction du type $k\\cos(ax)$ avec $k = ${k}$`}. Les valeurs de $f$ restent entre $${-Math.abs(k)}$ et $${Math.abs(k)}$${fn === 'sin' ? ` et, juste après $0$, la courbe ${k > 0 ? 'monte' : 'descend'} : $k = ${k}$` : ''}. Le motif se répète tous les $${per}$, donc $\\frac{2\\pi}{a} = ${per}$ et $a = ${a}$. Ainsi ${E(k, a, fn)}.`);
    }
  });

  reg('TA3', 1, '_g3TA3tab');
  reg('TA3', 2, '_g3TA3tab');
  reg('TA3', 3, '_g3TA3enc');
  reg('TA3', 4, '_g3TA3enc');
  reg('TA5', 1, '_g3TA5ab');
  reg('TA5', 2, '_g3TA5ab');
  reg('TA5', 3, '_g3TA5res');
  reg('TA5', 4, '_g3TA5res');
  reg('TA7', 1, '_g3TA7aire');
  reg('TA7', 2, '_g3TA7sig');
  reg('TA7', 3, '_g3TA7moy');
  reg('TA7', 4, '_g3TA7deux');
  reg('TA8', 1, '_g3TA8fp');
  reg('TA8', 2, '_g3TA8u');
  reg('TA8', 3, '_g3TA8u');
  reg('TA8', 4, '_g3TA8fp');
  reg('TA9', 1, '_g3TA9par');
  reg('TA9', 2, '_g3TA9nb');
  reg('TA9', 3, '_g3TA9zer');
  reg('TA9', 4, '_g3TA9expr');
})();
