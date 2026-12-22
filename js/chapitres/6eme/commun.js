// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6r(x, d = 6) {
      const p = Math.pow(10, d);
      return Math.round(x * p) / p;
    },
_6ans(x) {
      const v = this._6r(x);
      return String(v).replace('.', ',');
    },
_6group(intStr, sep) {
      return intStr.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
    },
_6tex(x) {
      const v = this._6r(x);
      const neg = v < 0;
      const [ip, dp] = String(Math.abs(v)).split('.');
      const s = this._6group(ip, '\\,') + (dp ? `{,}${dp}` : '');
      return (neg ? '-' : '') + s;
    },
_6txt(x) {
      const v = this._6r(x);
      const neg = v < 0;
      const [ip, dp] = String(Math.abs(v)).split('.');
      const s = this._6group(ip, ' ') + (dp ? `,${dp}` : '');
      return (neg ? '-' : '') + s;
    },
_6fracAns(n, d) {
      const [a, b] = this.simplifyFraction(n, d);
      return b === 1 ? String(a) : `${a}/${b}`;
    },
_6mcq(q, correct, distractors, max = 4) {
      const opts = [correct];
      for (const d of distractors) {
        if (opts.length >= max) break;
        if (d === undefined || d === null) continue;
        if (!opts.includes(d)) opts.push(d);
      }
      const shuffled = this.shuffle(opts);
      q.type = 'mcq';
      q.options = shuffled;
      q.correctIndex = shuffled.indexOf(correct);
      q.answer = correct;
      return q;
    },
_6svg(w, h, inner, maxW = 320) {
      return `<div class="geo-figure-wrapper" style="text-align:center; margin:0.85rem auto;">` +
        `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:${maxW}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">` +
        inner + `</svg></div>\n`;
    },
_6svgText(x, y, txt, opts = {}) {
      const size = opts.size || 12;
      const anchor = opts.anchor || 'middle';
      const fill = opts.fill || 'var(--text-main, #0f172a)';
      const weight = opts.weight || '600';
      return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="system-ui, -apple-system, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}">${txt}</text>`;
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6A_q(id, t, skill, o) {
      const q = Object.assign({ chapterId: id, tier: t, skill }, o);
      if (t === 4 && q.title && !/^Défi/.test(q.title)) q.title = `Défi : ${q.title}`;
      return q;
    },
_6A_money(c) {
      return `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')}`;
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6qB(ch, t, o) {
      const q = Object.assign({ chapterId: ch, tier: t, skill: 'Calculer' }, o);
      if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12';
      return q;
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6mQ(ch, t, o, skill = 'Calculer') {
      const q = Object.assign({ chapterId: ch, tier: t, skill }, o);
      if (t === 4 && q.title && !/^Défi/.test(q.title)) q.title = `Défi : ${q.title}`;
      if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12,5';
      return q;
    },
_6mU(u, p = 1) {
      return `\\text{ ${u}}` + (p > 1 ? `^${p}` : '');
    },
_6mDur(min) {
      const h = Math.floor(min / 60), m = min % 60;
      if (h === 0) return `${m} min`;
      if (m === 0) return `${h} h`;
      return `${h} h ${m} min`;
    },
_6mHour(totalMin) {
      const t = ((totalMin % 1440) + 1440) % 1440;
      const h = Math.floor(t / 60), m = t % 60;
      return `${h} h ${String(m).padStart(2, '0')}`;
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6E_pts(n) {
      return this.shuffle('ABCDEFGHKLMNPRSTUVZ'.split('')).slice(0, n);
    },
_6E_q(ch, t, o) {
      const q = Object.assign({ chapterId: ch, tier: t, skill: 'Raisonner' }, o);
      if (t === 4 && !/^Défi/.test(q.title)) q.title = 'Défi : ' + q.title;
      if (q.type === 'exact' && !q.placeholder) q.placeholder = 'Ex : 12';
      return q;
    },
_6E_mcq(ch, t, o, correct, distractors) {
      const q = this._6E_q(ch, t, o);
      return this._6mcq(q, correct, distractors);
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6D1de(unit) { return (/^[aeiouyàâéèêî]/i.test(unit) ? "d'" : 'de ') + unit; }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const REG = G._6X_reg = G._6X_reg || {};
const slot = (id, t) => {
    REG[id] = REG[id] || {};
    REG[id][t] = REG[id][t] || { fams: [], w: 3, drop: new Set() };
    return REG[id][t];
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6X_add(id, t, fn) { slot(id, t).fams.push(fn); },
_6X_origWeight(id, t, w) { slot(id, t).w = w; }
});
})();
(window.MathsCommuns = window.MathsCommuns || {})["6eme"] = "e3afbc";
