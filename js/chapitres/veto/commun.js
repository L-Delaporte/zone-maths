// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/lyceeGenerators.js, js/santeGenerators.js, js/vetoGenerators.js, js/complementsVeto.js, js/complementsVetoB.js : ne pas modifier.
(function () {
const U = {
    randInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    randNonZero(min, max) {
      let v = 0;
      while (v === 0) v = U.randInt(min, max);
      return v;
    },
    randChoice(arr) {
      if (!arr || !arr.length) return null;
      return arr[Math.floor(Math.random() * arr.length)];
    },
    shuffleArray(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    },
    pickDistinct(arr, k) {
      return U.shuffleArray(arr).slice(0, k);
    },
    gcd(a, b) {
      a = Math.abs(a);
      b = Math.abs(b);
      while (b) {
        const t = b;
        b = a % b;
        a = t;
      }
      return a || 1;
    },
    lcm(a, b) {
      return Math.abs(a * b) / U.gcd(a, b);
    },
    frac(num, den, opts) {
      if (den === 0) throw new Error('frac: dénominateur nul');
      if (den < 0) { num = -num; den = -den; }
      if (num === 0) return '0';
      const g = U.gcd(num, den);
      num /= g;
      den /= g;
      if (den === 1) return String(num);
      const cmd = opts && opts.d ? '\\dfrac' : '\\frac';
      return (num < 0 ? '-' : '') + `${cmd}{${Math.abs(num)}}{${den}}`;
    },
    simplifyFrac(num, den) {
      return U.frac(num, den);
    },
    round(x, digits = 0) {
      const s = 10 ** digits, v = x * s;
      if (!Number.isFinite(v) || Math.abs(v) >= 1e15) return x;
      const f = Math.floor(v), tol = Math.max(1e-9, Math.abs(v) * 1e-14);
      return (Math.abs(v - f - 0.5) <= tol ? f + 1 : Math.round(v)) / s;
    },
    dec(x, digits = 4) {
      let s = U.round(x, digits).toFixed(digits);
      if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
      if (s === '-0') s = '0';
      return s.replace('.', '{,}');
    },
    decText(x, digits = 4) {
      return U.dec(x, digits).replace('{,}', ',');
    },
    isDecimal(x, digits = 4) {
      return Math.abs(Math.round(x * 10 ** digits) - x * 10 ** digits) < 1e-7;
    },
    formatSign(val, withSpace = true) {
      if (val >= 0) return withSpace ? `+ ${val}` : `+${val}`;
      return withSpace ? `- ${Math.abs(val)}` : `-${Math.abs(val)}`;
    },
    paren(v) {
      return (typeof v === 'number' ? v < 0 : /^-/.test(String(v))) ? `(${v})` : String(v);
    },
    poly(terms) {
      let out = '';
      for (const [c, m] of terms) {
        if (c === 0 || c === '0') continue;
        let neg, abs;
        if (typeof c === 'number') { neg = c < 0; abs = Math.abs(c); }
        else { neg = /^-/.test(c); abs = c.replace(/^-/, ''); }
        let body;
        if (m && (abs === 1 || abs === '1')) body = m;
        else body = `${abs}${m || ''}`;
        if (!out) out = (neg ? '-' : '') + body;
        else out += (neg ? ' - ' : ' + ') + body;
      }
      return out || '0';
    },
    polyX(coeffs, v = 'x') {
      const n = coeffs.length - 1;
      return U.poly(coeffs.map((c, i) => {
        const d = n - i;
        return [c, d === 0 ? '' : d === 1 ? v : `${v}^{${d}}`];
      }).map(([c, m]) => [c, m.replace(/\^\{(\d)\}$/, '^$1')]));
    },
    polyPlain(coeffs, v = 'x') {
      const n = coeffs.length - 1;
      let out = '';
      coeffs.forEach((c, i) => {
        let [a, b] = Array.isArray(c) ? c : [c, 1];
        if (b < 0) { a = -a; b = -b; }
        const g = U.gcd(Math.abs(a), b) || 1;
        a /= g; b /= g;
        if (a === 0) return;
        const d = n - i;
        const m = d === 0 ? '' : d === 1 ? v : `${v}^${d}`;
        const abs = Math.abs(a);
        const coef = b !== 1 ? `${abs}/${b}` : m && abs === 1 ? '' : String(abs);
        out += (a < 0 ? '-' : out ? '+' : '') + coef + m;
      });
      return out || '0';
    },
    coefStr(c, m) {
      return U.poly([[c, m]]);
    },
    pow(base, e) {
      if (e === 0 || e === '0') return '1';
      if (e === 1 || e === '1') return base;
      return `${base}^{${e}}`;
    },
    numValue(s) {
      s = String(s).trim().replace(/^\$+|\$+$/g, '').trim();
      s = s.replace(/^[A-Za-z_\\{}'()0-9]*\s*(=|\\approx)\s*/, '').trim();
      let m;
      if ((m = s.match(/^(-?)\\[dt]?frac\{(-?\d+)\}\{(-?\d+)\}$/))) return (m[1] ? -1 : 1) * m[2] / m[3];
      if (/^-?\d+(\{,\}|[.,])?\d*$/.test(s)) return parseFloat(s.replace('{,}', '.').replace(',', '.'));
      return null;
    },
    normOption(s) {
      return String(s).replace(/\s+/g, '').replace(/\\[,;!:]/g, '');
    },
    makeMcq(chapterId, tier, title, skill, statement, correctAnswer, distractors, hint1, hint2, solution) {
      const seen = new Set([U.normOption(correctAnswer)]);
      const cVal = U.numValue(correctAnswer);
      const ok = (d) => {
        if (d === null || d === undefined || d === '') return false;
        const n = U.normOption(d);
        if (seen.has(n)) return false;
        const v = U.numValue(d);
        if (cVal !== null && v !== null && Math.abs(v - cVal) < 1e-9) return false;
        return true;
      };
      const unique = [];
      for (const d of distractors || []) {
        if (ok(d)) { unique.push(d); seen.add(U.normOption(d)); }
      }
      let offset = 1;
      const ans = String(correctAnswer);
      const allNums = [];
      const numRe = /-?\\[dt]?frac\{(-?\d+)\}\{(\d+)\}|-?\d+(?:\{,\}\d+|[.,]\d+)?(?![\d]*\}\{)/g;
      for (let m; (m = numRe.exec(ans));) {
        if (m[1] === undefined && m.index > 0 && /[_\d]/.test(ans[m.index - 1])) { numRe.lastIndex = m.index + 1; continue; }
        if (!/_\{?$/.test(ans.slice(0, m.index))) allNums.push(m);
      }
      const numMatch = allNums.length ? allNums[allNums.length - 1] : null;
      while (unique.length < 3 && numMatch && offset <= 12) {
        const raw = numMatch[0];
        const delta = offset % 2 === 1 ? Math.ceil(offset / 2) : -Math.ceil(offset / 2);
        let nvStr;
        if (numMatch[1] !== undefined) {
          const sgn = raw.startsWith('-') ? -1 : 1;
          const n = sgn * +numMatch[1]; const d = +numMatch[2];
          nvStr = U.frac(n + delta * d, d);
        } else {
          const val = parseFloat(raw.replace('{,}', '.').replace(',', '.'));
          const nv = val + delta;
          nvStr = raw.includes('{,}') ? U.dec(nv) : raw.includes(',') ? U.decText(nv) : String(Math.round(nv * 1e6) / 1e6);
        }
        let synthetic = ans.slice(0, numMatch.index) + nvStr + ans.slice(numMatch.index + raw.length);
        synthetic = synthetic.replace(/\+\s*-/g, '- ').replace(/-\s*-/g, '+ ');
        const ugly = /\\sqrt\{[01]\}|[+-]\s*0(?![\d{,.])|\^\{?[01](?![\d{,.])|(^|[^\d.,}])[01]\s?[a-zA-Z(]/.test(synthetic.replace(/\\[a-zA-Z]+/g, ' '));
        if (!ugly && ok(synthetic)) { unique.push(synthetic); seen.add(U.normOption(synthetic)); }
        offset++;
      }
      const picked = U.shuffleArray(unique).slice(0, 3);
      const allOptions = U.shuffleArray([correctAnswer, ...picked]);
      return {
        id: `${chapterId}-gen-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
        chapterId,
        tier,
        type: 'mcq',
        title,
        skill,
        statement,
        options: allOptions,
        choices: allOptions,
        correctIndex: allOptions.indexOf(correctAnswer),
        answer: correctAnswer,
        hint1,
        hint2,
        solution
      };
    },
    makeExact(chapterId, tier, title, skill, statement, answer, hint1, hint2, solution, opts) {
      const o = opts || {};
      const instr = o.instruction === false ? '' : (o.instruction || U.exactInstruction(String(answer), statement));
      const q = {
        id: `${chapterId}-gen-x-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
        chapterId,
        tier,
        type: 'exact',
        title,
        skill,
        statement: instr ? `${statement}\n\n*${instr}*` : statement,
        answer: String(answer),
        hint1,
        hint2,
        solution
      };
      if (o.answerTex) q.answerTex = o.answerTex;
      return q;
    },
    EXACT_RATE: { 1: 0.8, 2: 0.8, 3: 0.75, 4: 0.55 },
    EXACT_RATE_SUP: { 1: 0.8, 2: 0.8, 3: 0.9, 4: 0.95 },
    SUP_CHAPTER_RE: /^(L[123]|sante|pass|veto|agreg)-/,
    EXACT_RATE_LYCEE: { 1: 0.8, 2: 0.8, 3: 0.9, 4: 0.95 },
    LYCEE_CHAPTER_RE: /^(?:[12][NAGS]|1TC?|T[AGSX])\d$/,
    forceMode: null,
    CONCEPTUAL_RE: /parmi|laquelle|lequel|lesquel|proposition|affirmation|ci-dessous|quelle (écriture|expression|égalité|relation|forme|méthode|formule|est la bonne)|\bvraie?s?\b|\bfau(x|sses?)\b|cocher|choisir|correcte?s?\b|exacte?s?\s*\?/i,
    texToInput(tex) {
      let s = String(tex).trim();
      if (!/^\$[^$]+\$$/.test(s)) return null;
      s = s.slice(1, -1).replace(/\\[dt]frac/g, '\\frac').replace(/\\left|\\right/g, '').replace(/\\[,;!: ]|~/g, ' ').replace(/\s+/g, ' ').trim();
      const parts = s.split(/\s*(?:=|\\approx)\s*/);
      const approx = /\\approx/.test(s);
      let r = parts[parts.length - 1].trim();
      const topLevelOp = (t) => {
        let depth = 0;
        for (let i = 0; i < t.length; i++) {
          const c = t[i];
          if ('({['.includes(c)) depth++;
          else if (')}]'.includes(c)) depth--;
          else if (depth === 0 && (c === '+' || c === '-') && i > 0 && /\S/.test(t.slice(0, i))) return true;
        }
        return false;
      };
      if (parts.slice(0, -1).some((p) => topLevelOp(p.trim()) || /[<>]|\\[lg]e/.test(p))) return null;
      if (parts.length > 1 && /^[yz]$/.test(parts[0].trim())) return null;
      const num = (t) => {
        t = t.trim();
        let m;
        if ((m = t.match(/^([+-]?)\s*\\frac\{(\d+)\}\{(\d+)\}$/))) return `${m[1] === '-' ? '-' : ''}${m[2]}/${m[3]}`;
        if ((m = t.match(/^\\frac\{(-\d+)\}\{(\d+)\}$/))) return `${m[1]}/${m[2]}`;
        if ((m = t.match(/^([+-]?)\s*(\d+(?:\s\d{3})*)(?:\{,\}|,)?(\d*)$/))) {
          const ip = m[2].replace(/\s/g, '');
          return `${m[1] === '-' ? '-' : ''}${ip}${m[3] ? ',' + m[3] : ''}`;
        }
        return null;
      };
      let out = null;
      let m;
      if ((m = r.match(/^(?:[A-Za-z](?:_\{?\w+\}?)?'*|\\vec\{?\w+\}?|\\overrightarrow\{\w+\})?\s*\((.*)\)$/)) && m[1].includes(';')) {
        const comps = m[1].split(';').map(num);
        if (comps.length >= 2 && comps.length <= 4 && comps.every((c) => c !== null)) out = `(${comps.join(';')})`;
      } else if ((m = r.match(/^(.*?)\s*\\times\s*10\^\{?(-?\d+)\}?$/))) {
        const mant = num(m[1]);
        if (mant !== null && !mant.includes('/')) out = `${mant}×10^${m[2]}`;
      } else {
        out = num(r);
      }
      if (out === null) return null;
      return { input: out, approx };
    },
    exactInstruction(input, statement) {
      const s = String(input);
      if (/^\(.*;.*\)$/.test(s)) {
        const n = s.split(';').length;
        const letters = ['a', 'b', 'c', 'd'].slice(0, n).join(' ; ');
        return `Saisir la réponse sous la forme (${letters}), par exemple (${['2', '-1/3', '0', '5'].slice(0, n).join(';')}).`;
      }
      if (/×10\^/.test(s)) return 'Saisir le résultat en écriture scientifique, par exemple 3,2×10^-4 ou 3,2*10^-4.';
      if (/arrondi|\bprès|approch|décimale/i.test(statement || '')) return 'Saisir la valeur arrondie demandée (virgule décimale), par exemple 3,14.';
      if (/^-?\d+$/.test(s) && /combien|nombre de|nombre \$[A-Za-z]\$ d[e']|nombre (?:minimal|maximal)|chiffre des unités|\bpgcd|\bppcm|dimension|rang|ordre|degré|cardinal|plus (?:petit|grand) (?:entier|\$n\$)/i.test(statement || '')) return 'Saisir un nombre entier.';
      return 'Saisir la valeur exacte : entier, décimal ou fraction irréductible (par exemple -7/3).';
    },
    toExact(q, input, instruction, explicit) {
      const ex = Object.assign({}, q);
      ['options', 'choices', 'correctIndex', 'exactAnswer', 'keepMcq', 'exactInstruction', 'exactAnswerType'].forEach((k) => delete ex[k]);
      ex.type = 'exact';
      if (q.exactAnswerType) ex.answerType = q.exactAnswerType;
      ex.mcq = { statement: q.statement, answer: q.answer, options: q.options };
      if (explicit) ex.mcq.explicit = true;
      ex.answerTex = q.answer;
      ex.answer = String(input);
      ex.id = String(q.id || `${q.chapterId}-gen-${Date.now()}`).replace('-gen-', '-gen-x-');
      const instr = instruction || U.exactInstruction(ex.answer, q.statement);
      ex.statement = q.exactAnswerType ? `${q.statement}\n**${instr}**` : `${q.statement}\n\n*${instr}*`;
      return ex;
    },
    applyExactPolicy(q, tier) {
      if (!q || q.type !== 'mcq') return q;
      const clean = (x) => { ['exactAnswer', 'keepMcq', 'exactInstruction', 'acceptedAnswers', 'exactAnswerType'].forEach((k) => delete x[k]); return x; };
      if (q.keepMcq || U.forceMode === 'mcq') return clean(q);
      let input = null;
      const explicit = q.exactAnswer !== undefined && q.exactAnswer !== null;
      if (q.exactAnswer !== undefined && q.exactAnswer !== null) {
        input = String(q.exactAnswer);
      } else {
        if (U.CONCEPTUAL_RE.test(String(q.statement).replace(/\$[^$]*\$/g, ' '))) return clean(q);
        const r = U.texToInput(q.answer);
        if (!r) return clean(q);
        if (r.approx && !/arrondi|\bprès|approch|décimale/i.test(q.statement)) return clean(q);
        input = r.input;
        const val = (t) => { const m = String(t).match(/^(-?\d+)\/(\d+)$/); return m ? +m[1] / +m[2] : parseFloat(String(t).replace(',', '.')); };
        const v0 = val(input);
        if (Number.isFinite(v0) && (Math.abs(v0) < 1e-3 && v0 !== 0)) return clean(q);
        if (Number.isFinite(v0) && (q.options || []).some((o) => {
          if (o === q.answer) return false;
          const ro = U.texToInput(o);
          const vo = ro ? val(ro.input) : NaN;
          return Number.isFinite(vo) && Math.abs(vo - v0) < 1e-4;
        })) return clean(q);
      }
      const cid = String(q.chapterId || '');
      const rates = U.SUP_CHAPTER_RE.test(cid) ? U.EXACT_RATE_SUP : U.LYCEE_CHAPTER_RE.test(cid) ? U.EXACT_RATE_LYCEE : U.EXACT_RATE;
      const rate = rates[tier] !== undefined ? rates[tier] : 0.6;
      if (U.forceMode !== 'exact' && Math.random() >= rate) return clean(q);
      return U.toExact(q, input, q.exactInstruction, explicit);
    }
  };
window.MathsGenUtils = U;
})();
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
...window.MathsGenUtils,
generate(chapterId, tier = 1) {
    const t = (tier >= 1 && tier <= 4) ? parseInt(tier, 10) : 1;
    return this.applyExactPolicy(this._generateRaw(chapterId, t), t);
  },
_generateRaw(chapterId, t) {
    if (/^capes-/.test(chapterId)) {
      const fn = this['gen_' + chapterId.replace(/-/g, '_')];
      return typeof fn === 'function' ? fn.call(this, t) : null;
    }
    switch (chapterId) {
      case 'L1-LOG': return this.generateL1_LOG(t);
      case 'L1-CMP': return this.generateL1_CMP(t);
      case 'L1-MAT': return this.generateL1_MAT(t);
      case 'L1-EV1': return this.generateL1_EV1(t);
      case 'L1-APP': return this.generateL1_APP(t);
      case 'L1-REL': return this.generateL1_REL(t);
      case 'L1-SUI': return this.generateL1_SUI(t);
      case 'L1-CNT': return this.generateL1_CNT(t);
      case 'L1-TAY': return this.generateL1_TAY(t);
      case 'L1-INT': return this.generateL1_INT(t);
      case 'L1-GEO': return this.generateL1_GEO(t);
      case 'L1-PRF': return this.generateL1_PRF(t);
      case 'L2-RED1': return this.generateL2_RED1(t);
      case 'L2-PRE':  return this.generateL2_PRE(t);
      case 'L2-SER':  return this.generateL2_SER(t);
      case 'L2-CAL':  return this.generateL2_CAL(t);
      case 'L2-DET':  return this.generateL2_DET(t);
      case 'L2-RED2': return this.generateL2_RED2(t);
      case 'L2-DUA':  return this.generateL2_DUA(t);
      case 'L2-SYM':  return this.generateL2_SYM(t);
      case 'L2-RIE':  return this.generateL2_RIE(t);
      case 'L2-ING':  return this.generateL2_ING(t);
      case 'L2-EDO':  return this.generateL2_EDO(t);
      case 'L2-PAR':  return this.generateL2_PAR(t);
      case 'L2-MUL':  return this.generateL2_MUL(t);
      case 'L2-CRB':  return this.generateL2_CRB(t);
      case 'L2-PRB':  return this.generateL2_PRB(t);
      case 'L2-PRF':  return this.generateL2_PRF(t);
      case 'L3-GRP1': return this.generateL3_GRP1(t);
      case 'L3-MET':  return this.generateL3_MET(t);
      case 'L3-CMP':  return this.generateL3_CMP(t);
      case 'L3-MES':  return this.generateL3_MES(t);
      case 'L3-GRP2': return this.generateL3_GRP2(t);
      case 'L3-ANN':  return this.generateL3_ANN(t);
      case 'L3-BAN':  return this.generateL3_BAN(t);
      case 'L3-SDF':  return this.generateL3_SDF(t);
      case 'L3-SER':  return this.generateL3_SER(t);
      case 'L3-FOU':  return this.generateL3_FOU(t);
      case 'L3-GPR':  return this.generateL3_GPR(t);
      case 'L3-GDF':  return this.generateL3_GDF(t);
      case 'L3-NUM':  return this.generateL3_NUM(t);
      case 'L3-PROG': return this.generateL3_PROG(t);
      case 'L3-PRC':  return this.generateL3_PRC(t);
      case 'L3-PRF':  return this.generateL3_PRF(t);
      default:
        if (/^(2[NAGS]|1[AGS]|1TC?|T[AGSX])\d/.test(chapterId)) {
          return this.generateLycee(chapterId, t);
        }
        return null;
    }
  },
_L2_pm(M) {
    return '\\begin{pmatrix} ' + M.map((r) => r.join(' & ')).join(' \\\\ ') + ' \\end{pmatrix}';
  },
_L1Q() {
    const Q = (n, d = 1) => {
      if (d < 0) { n = -n; d = -d; }
      const k = this.gcd(n, d);
      return [n / k, d / k];
    };
    return {
      Q,
      add: (x, y) => Q(x[0] * y[1] + y[0] * x[1], x[1] * y[1]),
      sub: (x, y) => Q(x[0] * y[1] - y[0] * x[1], x[1] * y[1]),
      mul: (x, y) => Q(x[0] * y[0], x[1] * y[1]),
      neg: (x) => [-x[0], x[1]],
      s: (x) => this.frac(x[0], x[1]),
      isZero: (x) => x[0] === 0
    };
  },
_L1x(q, input, instruction, answerType) {
    if (q && q.type === 'mcq') {
      q.exactAnswer = typeof input === 'string' ? input : this._L1in(input);
      if (instruction) q.exactInstruction = instruction;
      if (answerType) q.exactAnswerType = answerType;
    }
    return q;
  },
_L1in(x) {
    if (!Array.isArray(x)) return String(x);
    let [n, d] = x;
    if (d < 0) { n = -n; d = -d; }
    const g = this.gcd(Math.abs(n), d) || 1;
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n}/${d}`;
  },
_L1tag(q) {
    if (!q || q.type !== 'mcq' || q.exactAnswer !== undefined) return q;
    const t = q.title; const A = String(q.answer); let m;
    const set = (inp, ins) => this._L1x(q, inp, ins);
    if (/image d'un vecteur par une application linéaire/.test(t) && (m = A.match(/= \((-?\d+), (-?\d+)\)\$$/))) return set(`(${m[1]};${m[2]})`, 'Saisir les coordonnées (a ; b) de l\'image, par exemple (3;-1).');
    if (/dérivation concrète/.test(t) && (m = A.match(/D\(P\) = (-?\d*)X(?: ([+-]) (\d+))?\$$/))) {
      const a = m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1]; const b = m[2] ? (m[2] === '-' ? -1 : 1) * +m[3] : 0;
      return this._L1x(q, this.polyPlain([a, b], 'X'), 'Écrire $D(P)$ sous forme développée et réduite.', 'developpement');
    }
    if (/Théorème du rang (appliqué|: Dimension)/.test(t) && (m = A.match(/rg\}\(f\) = (\d+)/))) return set(m[1], 'Saisir la valeur de rg(f) (nombre entier).');
    if (/Matrice d'un endomorphisme dans la base canonique|Matrice de passage entre deux bases/.test(t) && (m = A.match(/\\begin\{pmatrix\} (-?\d+) & (-?\d+) \\\\ (-?\d+) & (-?\d+) \\end\{pmatrix\}\$$/))) return set(`(${m[1]};${m[2]};${m[3]};${m[4]})`, 'Saisir les coefficients (a ; b ; c ; d) de la matrice $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, par exemple (2;0;-1;3).');
    if (/Liberté de deux vecteurs|Base de \$\\mathbb\{R\}\^3\$ et liberté/.test(t) && (m = A.match(/\\det\((u, v(?:, w)?)\) = (-?\d+)/))) return set(m[2], `Saisir la valeur de $\\det(${m[1]})$ (la famille est libre si et seulement si ce déterminant est non nul).`);
    if (/^Rang d'une matrice \$3/.test(t) && (m = A.match(/rg\}\(M\) = (\d)/))) return set(m[1], 'Saisir le rang (nombre entier).');
    if (/Nombre de racines réelles d'un polynôme/.test(t)) {
      const n = /^Trois/.test(A) ? 3 : /^Deux/.test(A) ? 2 : /^Une seule/.test(A) ? 1 : null;
      if (n) return set(String(n), 'Saisir le nombre de racines réelles (nombre entier).');
    }
    if (/Nombre de classes d'une relation|Classe d'équivalence modulo n sur un ensemble fini/.test(t) && (m = A.match(/^\$(\d+)\$ (classes?|éléments?)$/))) return set(m[1], 'Saisir le nombre demandé (nombre entier).');
    if (/Image directe d'un intervalle/.test(t) && (m = A.match(/^\$\[(-?\d+) ; (-?\d+)\]\$$/))) return set(`(${m[1]};${m[2]})`, '$f(A)$ est un segment $[a ; b]$ : saisir (a ; b), par exemple (-1;9).');
    return q;
  },
_L1tup(arr) {
    return `(${arr.map((x) => this._L1in(x)).join(';')})`;
  },
_L1fac(r, v = 'X') {
    return r === 0 ? v : r > 0 ? `(${v} - ${r})` : `(${v} + ${-r})`;
  },
_cp_q(n, d = 1) {
    if (d < 0) { n = -n; d = -d; }
    const g = this.gcd(n, d);
    n /= g; d /= g;
    return d === 1 ? String(n) : `${n}/${d}`;
  },
_cp_static() {
    return Math.random() < 0.25;
  },
_PSA_more(code, tier) {
    const g = this[`_${code}_psa`];
    const d = g ? g.call(this, tier) : null;
    if (!d || !d.f || !d.f.length || Math.random() >= d.p) return null;
    return this.randChoice(d.f).call(this, tier);
  },
_L23_more(code, tier) {
    const f = this[`_${code}_fams`];
    const fams = f ? f.call(this, tier) || [] : [];
    if (!fams.length || Math.random() >= fams.length / (fams.length + 1)) return null;
    return this.randChoice(fams).call(this, tier);
  },
_L23_tup(v) {
    return '(' + v.map((x) => (typeof x === 'number' ? String(x) : x)).join(' ; ') + ')';
  },
_L23_mcq(ch, tier, title, skill, st, ans, distr, h1, h2, sol, exact, instr) {
    const q = this.makeMcq(ch, tier, title, skill, st, ans, distr, h1, h2, sol);
    if (exact !== undefined && exact !== null) q.exactAnswer = exact;
    if (instr) q.exactInstruction = instr;
    return q;
  },
generateLycee(chapterId, tier) {
    if (typeof window !== 'undefined' && window.MathsLyceeGenerators) {
      return window.MathsLyceeGenerators.generate(chapterId, tier);
    }
    return null;
  },
mutateExercise(base, tier) {
    if (!base) return null;
    const exo = JSON.parse(JSON.stringify(base));
    if (exo.variants && Array.isArray(exo.variants) && exo.variants.length > 0) {
      const allChoices = [exo, ...exo.variants];
      const selected = this.randChoice(allChoices);
      Object.assign(exo, selected);
    }
    exo.id = `${exo.id || 'exo'}-dyn-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    exo.tier = tier || exo.tier || 1;
    if (exo.type === 'mcq' && Array.isArray(exo.options) && exo.options.length > 1) {
      const correctIdx = exo.correctIndex !== undefined ? exo.correctIndex : (exo.answer ? exo.options.indexOf(exo.answer) : 0);
      if (correctIdx < 0 || correctIdx >= exo.options.length) {
        console.error('QCM non mélangé (bonne réponse introuvable) :', exo.id);
        return exo;
      }
      const order = this.shuffleArray(exo.options.map((_, i) => i));
      const options = order.map((i) => exo.options[i]);
      if (Array.isArray(exo.explanations)) exo.explanations = order.map((i) => exo.explanations[i]);
      exo.options = options;
      exo.choices = options;
      exo.correctIndex = order.indexOf(correctIdx);
      exo.answer = options[exo.correctIndex];
    }
    return exo;
  }
});
window.MathsLyceeGenerators = Object.assign(window.MathsLyceeGenerators || {}, {
generate(chapterId, tier = 1) {
    const t = (tier >= 1 && tier <= 4) ? parseInt(tier, 10) : 1;
    const fn = this['gen_' + chapterId];
    if (typeof fn === 'function') return this._lyIv(fn.call(this, t), t);
    const alt = window.MathsPremiereVoiesGenerators;
    const altFn = alt && alt['gen_' + chapterId];
    if (typeof altFn === 'function') return this._lyIv(altFn.call(alt, t), t);
    return null;
  },
_XIV: 'Écrire l\'ensemble sous forme d\'intervalle ou de réunion d\'intervalles, avec des bornes exactes (fractions irréductibles).',
_xIv(tex) {
    let s = String(tex == null ? '' : tex).trim();
    if (!/^\$[^$]*\$$/.test(s)) return null;
    s = s.slice(1, -1).replace(/^\s*S\s*=\s*/, '').replace(/\\left|\\right/g, '').trim();
    if (/^\\(?:emptyset|varnothing)$/.test(s)) return '∅';
    if (/^\\mathbb\{R\}$/.test(s)) return ']-∞;+∞[';
    s = s.replace(/\\sqrt\{(\d+)\}/g, '√$1');
    let bad = false;
    s = s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, (m, n, d) => {
      if (!/^\d+$/.test(d.trim())) bad = true;
      return `${/[+-]/.test(n.trim().replace(/^-/, '')) ? `(${n.trim()})` : n.trim()}/${d.trim()}`;
    });
    if (bad) return null;
    s = s.replace(/\\pi/g, 'π').replace(/\\infty/g, '∞').replace(/\\cup/g, '∪').replace(/\{,\}/g, ',').replace(/\s+/g, '');
    if (/[\\{}a-zA-Z]/.test(s)) return null;
    const one = '[[\\]][^;[\\]∪]+;[^;[\\]∪]+[[\\]]';
    return new RegExp(`^${one}(?:∪${one})*$`).test(s) ? s : null;
  },
_lyIv(q, tier) {
    if (!q || tier < 3 || q.type !== 'mcq' || q.keepMcq || (q.exactAnswer !== undefined && q.exactAnswer !== null)) return q;
    if (/parmi|affirmation|proposition|ci-dessous|\bvraie?s?\b|\bfau(?:x|sses?)\b|cocher|choisir|correcte?s?\b|exacte?s?\s*\?/i.test(String(q.statement).replace(/\$[^$]*\$/g, ' '))) return q;
    const ans = this._xIv(q.answer);
    if (!ans || !(q.options || []).every((o) => this._xIv(o) !== null)) return q;
    const st = String(q.statement).replace(/\$[^$]*\$/g, ' ');
    const ins = /sur quel intervalle/i.test(st) && !/plus grand/i.test(st)
      ? 'Donner le plus grand intervalle qui convient (bornes incluses lorsqu\'elles conviennent), avec des bornes exactes (fractions irréductibles).'
      : this._XIV;
    return this._Tx(q, ans, ins, null, 'intervalle');
  },
_lyX(ch, tier, nOld) {
    const names = ((this._LYX || {})[ch] || {})[tier];
    if (!names || !names.length) return null;
    if (nOld > 0 && Math.random() >= names.length / (names.length + nOld)) return null;
    return this[this.randChoice(names)](tier);
  },
_XQ: 'Saisir la valeur exacte (entier ou fraction irréductible).',
_XDEC: 'Saisir la valeur exacte (nombre décimal), par exemple 0,35.',
_xd(x, k = 4) {
    return this.decText(x, k);
  },
_Tq(n, d = 1) {
    if (d < 0) { n = -n; d = -d; }
    if (n === 0) return '0';
    const g = this.gcd(n, d);
    return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
  },
_Tx(q, ans, instruction, accepted, answerType) {
    q.exactAnswer = Array.isArray(ans) ? `(${ans.join(';')})` : String(ans);
    if (instruction) q.exactInstruction = instruction;
    if (accepted && accepted.length) q.acceptedAnswers = accepted;
    if (answerType) q.exactAnswerType = answerType;
    return q;
  }
});
window.MathsLyceeGenerators = window.MathsLyceeGenerators || {};
window.MathsLyceeGenerators._LYX = Object.assign({

}, window.MathsLyceeGenerators._LYX);
['randInt', 'randNonZero', 'randChoice', 'shuffleArray', 'pickDistinct', 'gcd', 'lcm', 'frac', 'simplifyFrac',
  'dec', 'decText', 'isDecimal', 'formatSign', 'paren', 'poly', 'polyX', 'polyPlain', 'coefStr', 'pow', 'numValue',
  'normOption', 'makeMcq', 'makeExact'].forEach((name) => {
  window.MathsLyceeGenerators[name] = function (...args) {
    return window.MathsGenUtils[name](...args);
  };
});
(window.MathsCommuns = window.MathsCommuns || {})["veto"] = "7f5dd9";
