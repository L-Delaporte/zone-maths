'use strict';
/** 5N3 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const frs = (s) => [...s.matchAll(/\\dfrac\{(\d+)\}\{(\d+)\}/g)].map((m) => [+m[1], +m[2]]);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const lu = (t) => { const [n, d = 1] = t.trim().split('/').map(Number); return n / d; };
/** Écrit un nombre positif comme fraction de petit dénominateur, par essais successifs */
const essai = (x) => { for (let d = 1; d < 200; d++) if (Math.abs(x * d - Math.round(x * d)) < 1e-9) return irr(Math.round(x * d), d); return null; };
/** Vaut une ligne de calcul : somme de fractions dont chaque terme est un nombre ou un produit */
const ligne = (s) => [...s.matchAll(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g)].reduce((t, m) => { const p = (e) => e.split('\\times').reduce((a, x) => a * Number(x), 1); return t + p(m[1]) / p(m[2]); }, 0);

module.exports = {
  'Compléter une multiplication à trou': (q) => {
    const s = q.statement, m = s.match(/\$(\d+) \\times \\ldots = (\d+)\$/) || s.match(/multiplier \$(\d+)\$ pour obtenir \$(\d+)\$/), t = s.match(/ruban de \$(\d+)\$ m en \$(\d+)\$/);
    const [b, a] = m ? [+m[1], +m[2]] : [+t[2], +t[1]];
    return essai(a / b);
  },
  "Situer une fraction d'un coup d'œil": (q) => { const [[n, d]] = frs(q.statement), v = q.options.map((o) => (/dfrac/.test(o) ? 0.5 : Number(o.replace(/\$/g, '')))), e = v.map((x) => Math.abs(x - n / d)); return e.indexOf(Math.min(...e)); },
  "Des fractions d'heure et de jour": (q) => { const [[a, b]] = frs(q.statement), U = /d'heure\./.test(q.statement) ? 60 : 24; let r = 0; while (r * b < a * U) r++; return r; },
  "Trouver l'écriture fausse": (q) => {
    const v = q.options.map((o) => { const s = o.replace(/\$/g, ''), f = frs(s)[0], e = s.replace(/\\dfrac\{\d+\}\{\d+\}/, '').replace('\\,\\%', '').replace('{,}', '.').replace('+', '').trim(); return (Number(e || 0) + (f ? f[0] / f[1] : 0)) / (/%/.test(s) ? 100 : 1); });
    return v.map((x) => v.filter((y) => Math.abs(x - y) < 1e-9).length === 1);
  },
  'Une somme comparée à 1, sans la calculer': (q, o) => { const g = /sommes sont plus grandes/.test(q.statement); return o.multi(q, (t) => { const s = frs(t).reduce((u, [n, d]) => u + n / d, 0); return g ? s > 1 : s < 1; }); },
  'Un partage qui tombe juste': (q) => { const F = frs(q.statement); let n = 1; while (F.some(([a, b]) => (n * a) % b)) n++; return n; },
  'Compléter une mesure de musique': (q) => {
    const t = label(q).match(/droite : (.*)\./)[1].split(';').map((s) => s.trim()).filter((s) => s !== '?').map(lu), [f] = frs(q.statement.replace(/<svg[\s\S]*<\/svg>/, ''));
    return essai((f ? f[0] / f[1] : 1) - t.reduce((a, b) => a + b, 0));
  },
  'Quelle est la première ligne fausse ?': (q) => { const v = [...q.statement.matchAll(/\*\*Ligne \d\*\* : (.*)/g)].map((m) => ligne(m[1])); return v.findIndex((x) => Math.abs(x - v[0]) > 1e-9) + 1; },
  'Glisser une fraction entre deux autres': (q) => { const [[a, b], [c, d]] = frs(q.statement), D = +q.statement.match(/\{x\}\{(\d+)\}/)[1], l = []; for (let x = 0; x < 100; x++) if (x * b > a * D && x * d < c * D) l.push(x); return l.length === 1 ? l[0] : null; },
  'Un carré magique de fractions': (q) => {
    const c = label(q).split('Ligne ').slice(1).flatMap((s) => s.split(' : ')[1].replace(/\.\s*$/, '').split(';').map((x) => x.trim())), R = ['012', '345', '678', '036', '147', '258', '048', '246'].map((r) => [...r].map(Number));
    const val = (i) => lu(c[i]), S = R.find((r) => r.every((i) => /\d/.test(c[i]))).reduce((s, i) => s + val(i), 0), r = R.find((l) => l.some((i) => c[i] === '?') && l.filter((i) => /\d/.test(c[i])).length === 2);
    return essai(S - r.filter((i) => c[i] !== '?').reduce((s, i) => s + val(i), 0));
  },
  'Retrouver la quantité de départ': (q) => { const F = frs(q.statement), R = +q.statement.match(/reste \$(\d+)\$/)[1]; for (let n = R; n < 2000; n++) if (Math.abs(n - F.reduce((s, [a, b]) => s + n * a / b, 0) - R) < 1e-6) return n; return null; },
  "L'escargot et le mur": (q) => { const [[a, b], [c, d]] = frs(q.statement), H = +q.statement.match(/mur de \$(\d+)\$/)[1]; let h = 0; for (let j = 1; j < 60; j++) { h += a * d; if (h >= H * b * d) return j; h -= c * b; } return null; },
  // chaque étape est reconnue à ce qu'elle affirme, puis replacée à son rang
  'Reconstruire une démonstration avec des lettres': (q) => {
    const rang = [/multiplie la différence|On appelle/, /On distribue|Par définition/, /Dans cette expression|deux nombres égaux/, /différence de départ|change l'ordre/, /Le nombre \$q\$/];
    return [...q.statement.matchAll(/\*\*([A-E])\*?\*?[^\n]*/g)].map((m) => [m[1], rang.findIndex((r) => r.test(m[0]))]).filter((x) => x[1] >= 0).sort((x, y) => x[1] - y[1]).map((x) => x[0]).join('');
  }
};
