'use strict';
/** 2N2 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (valeurs numériques, essais). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
/** Expression LaTeX en fonction de la lettre v ; les valeurs suffisent, rien n'est développé */
const fn = (tex, v = 'x') => {
  let s = tex.replace(/\\[,!]|&|\s/g, '').replace(/\{,\}/g, '.').replace(/\\times/g, '*').replace(/\[/g, '(').replace(/\]/g, ')').replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))');
  s = s.replace(/(\([^()]*\)|[a-z]|\d+)\^(\d)/g, 'POW$1,$2;').replace(/([\da-z)])(?=\(|[a-z]|POW)/g, '$1*').replace(/;(?=\(|[a-z\d]|POW)/g, ';*');
  s = s.replace(/POW(\([^()]*\)|[a-z]|\d+),(\d);/g, (_, b, e) => `(${Array(+e).fill(b).join('*')})`);
  if (/[^-+*/().\da-z]/.test(s)) throw new Error('expression non lue : ' + tex + ' → ' + s);
  return new Function(v, `return ${s};`); // eslint-disable-line no-new-func
};
const bloc = (q) => q.statement.match(/\$\$([\s\S]*?)\$\$/)[1];
const r6 = (x) => Math.round(x * 1e6) / 1e6;
/** Expression affine ou du second degré retrouvée par trois valeurs */
const poly = (f) => { const c = r6(f(0)), a = r6((f(1) + f(-1)) / 2 - c), b = r6((f(1) - f(-1)) / 2), t = (k, l) => (k ? `${k < 0 ? '-' : '+'}${Math.abs(k) === 1 && l ? '' : Math.abs(k)}${l}` : ''); return (t(a, 'x^2') + t(b, 'x') + t(c, '')).replace(/^\+/, '') || '0'; };
const essai = (f, juste, lo = 0, hi = 3000, pas = 1) => { const l = []; for (let x = lo; x <= hi; x += pas) if (juste(f(x), x)) l.push(x); return l; };
const seul = (l) => { if (l.length !== 1) throw new Error(`${l.length} solutions`); return l[0]; };
const meme = (f, g) => [-3, -1, 2, 5, 7].every((x) => Math.abs(f(x) - g(x)) < 1e-6);

module.exports = {
  'Un morceau du carré découpé': (q) => {
    const d = label(q), [, p, r] = d.match(/longueurs, (\d+)x et (\d+)/).map(Number);
    return /coloriée : le grand carré/.test(d) ? poly((x) => (p * x) * (p * x)) : poly((x) => { const S = p * x + r, reste = S * S - (p * x) * (p * x) - r * r; return /les deux rectangles/.test(d.split('coloriée')[1]) ? reste : reste / 2; });
  },
  'Retrouver le côté d\'un carré découpé': (q) => {
    const d = label(q), p = Math.sqrt(+(d.match(/premier carré : (\d*)x²/)[1] || 1)), m = d.match(/second carré : (\d+)/), R = d.match(/rectangle : (\d+)x/);
    return `${p === 1 ? '' : p}x+${m ? Math.sqrt(+m[1]) : +R[1] / p}`;
  },
  'Somme ou produit ?': (q, o) => o.multi(q, (t) => { let n = 0, som = false; const s = t.replace(/\$|\s/g, ''); [...s].forEach((c, i) => { if (c === '(') n++; else if (c === ')') n--; else if (i && !n && /[+-]/.test(c)) som = true; }); return !som; }),
  'Terme manquant d\'une identité': (q) => { const e = bloc(q); return seul(essai((n) => n, (n) => { const [g, d] = e.replace(/\\square/g, String(n)).split('='); return meme(fn(g), fn(d)); }, 0, 200)); },
  'Calculer de tête avec une identité': (q, o) => fn(o.grab(q.statement, /calculer \$([^$]*)\$/)[1])(0),
  'Valeur interdite d\'un quotient': (q) => { const D = fn(bloc(q).match(/\}\{([^{}]*)\}$/)[1]); return seul(essai(D, (y) => y === 0, -50, 50)); },
  'Choisir la première étape': (q) => {
    const e = bloc(q).trim(), f = fn(e), a2 = r6((f(1) + f(-1)) / 2 - f(0)), b = r6((f(1) - f(-1)) / 2), c = f(0), car = (x) => x > 0 && Number.isInteger(Math.sqrt(x)), g = (x, y) => (y ? g(y, x % y) : Math.abs(x));
    let k;
    const L = [...e.matchAll(/\([^)]*\)/g)].map((m) => m[0]);
    if (L.length > 1 && L.some((x, i) => L.indexOf(x) !== i)) k = 0; else if (/^\([^)]*\)\^2 - \d+$/.test(e)) k = car(+e.match(/(\d+)$/)[1]) ? 1 : -1;
    else if (c === 0 || g(g(a2, b), c) > 1) k = 0; else if (b === 0) k = car(Math.abs(a2)) && car(Math.abs(c)) && a2 * c < 0 ? 1 : -1; else k = car(a2) && car(c) && b * b === 4 * a2 * c ? (b > 0 ? 2 : 3) : -1;
    return q.options.map((t) => [/facteur commun/, /a\^2 - b\^2/, /a\^2 \+ 2ab/, /a\^2 - 2ab/].findIndex((re) => re.test(t)) === k);
  },
  'Un carré évidé devient un rectangle': (q, o) => {
    const [, p, r] = o.grab(label(q), /côté (\d+)x .*?côté (\d+)\./).map(Number), s = q.statement; // aire conservée : longueur × hauteur = a² - b²
    if (/factorisée/.test(s)) return `(${p}x-${r})(${p}x+${r})`;
    return /la hauteur/.test(s) ? poly((x) => ((p * x) ** 2 - r * r) / (p * x + r)) : poly((x) => ((p * x) ** 2 - r * r) / (p * x - r));
  },
  'Compléter un carré': (q, o) => { const f = fn(o.grab(q.statement, /ajouter à \$([^$]*)\$/)[1]), p = Math.sqrt((f(1) + f(-1)) / 2); return seul(essai((n) => n, (n) => { const r = Math.sqrt(n); return Number.isInteger(r) && r > 0 && meme((x) => f(x) + n, (x) => (p * x + r) ** 2); }, 0, 1000)); },
  'Un contre-exemple à trouver': (q, o) => { const [g, d] = o.grab(q.statement, /réel \$x\$, \$([^$]*)\$/)[1].split('=').map((t) => fn(t)); return q.options.map((t) => { const x = +t.match(/= (-?\d+)/)[1]; return g(x) !== d(x); }); },
  'Vérifier une factorisation ligne par ligne': (q) => { const l = [...q.statement.matchAll(/\*\*Ligne \d\*\* : \$=? ?([^$]*)\$/g)].map((m) => fn(m[1])); return l.findIndex((f) => !meme(f, l[0])) + 1; },
  'Simplifier un quotient en factorisant': (q) => { const f = fn(bloc(q)), v = (x) => f(x + 0.5), a = v(20) - v(19), b = v(20) - 20.5 * a; return `${r6(a) === 1 ? '' : r6(a) === -1 ? '-' : r6(a)}x${r6(b) < 0 ? '' : '+'}${r6(b)}`; },
  'Trois formes pour la hauteur d\'une balle': (q) => {
    const h = fn(bloc(q).split('\\\\')[0].split('=')[1], 't'), T = Array.from({ length: 1400 }, (_, i) => (i + 1) / 100), z = T.find((t) => Math.abs(h(t)) < 1e-6), S = T.filter((t) => t <= z), top = S.reduce((a, t) => (h(t) > h(a) ? t : a), 0), s = q.statement;
    return r6(/\*\*maximale\*\*/.test(s) ? h(top) : /touche-t-elle/.test(s) ? z : /repasse/.test(s) ? S.find((t) => Math.abs(h(t) - h(0)) < 1e-6) : top);
  },
  'Une propriété des entiers à démontrer': (q, o) => o.ordre(q, [/s'écrivent/, /s'écrit \$/, /^En développant/, /^En (mettant|réduisant|supprimant|distribuant)/, /^Donc/]),
  'Une boucle sur les puissances': (q, o) => {
    const c = q.statement, [, p0] = o.grab(c, /\np = (\d+)/), [, op, lim] = o.grab(c, /while p (<=|<|>=|>) (\d+):/), [, f, k] = o.grab(c, /p = p ([*/]) (\d+)/); let p = +p0, n = 0;
    const T = { '<': (a, b) => a < b, '<=': (a, b) => a <= b, '>': (a, b) => a > b, '>=': (a, b) => a >= b }[op];
    while (T(p, +lim)) { p = f === '*' ? p * +k : p / +k; n++; if (n > 99) throw new Error('boucle'); }
    return /print\(p\)/.test(c) ? p : n;
  },
  'Deux entiers et la différence de leurs carrés': (q, o) => {
    const s = q.statement, k = /se suivent/.test(s) ? 1 : +o.grab(s, /entiers naturels est \$(\d+)\$/)[1], D = +o.grab(s, /carrés est \$(\d+)\$/)[1], n = seul(essai((x) => (x + k) ** 2 - x * x, (y) => y === D));
    return /\*\*grand\*\*/.test(s) ? n + k : n;
  },
  'Un carré dans un tableau de nombres': (q, o) => { // tableau écrit, carré pris au hasard
    const m = +o.grab(q.statement, /carré de \$(\d+)\$ lignes/)[1], D = +o.grab(q.statement, /= (\d+)\$/)[1];
    return seul(essai((w) => { const N = (i, j) => i * w + j + 1; return N(2, m) * N(m + 1, 1) - N(2, 1) * N(m + 1, m); }, (y, w) => y === D && w >= m, 1, 200));
  },
  'La diagonale d\'un rectangle inconnu': (q, o) => { // côtés calculés, puis Pythagore
    const [, P, A] = o.grab(q.statement, /périmètre \$(\d+)\$ cm et pour aire \$(\d+)\$/).map(Number); let lo = 0, hi = P / 4; for (let i = 0; i < 200; i++) { const x = (lo + hi) / 2; if (x * (P / 2 - x) < A) lo = x; else hi = x; } return r6(lo * lo + (P / 2 - lo) ** 2);
  },
  'Un grand calcul sans calculatrice': (q) => fn(bloc(q))(0),
  'Un quotient qui doit être entier': (q) => { const f = fn(bloc(q), 'n'); return Math.max(...essai(f, (y) => Math.abs(y - Math.round(y)) < 1e-9, 0, 1000)); },
  'Le prix qui rapporte le plus': (q, o) => {
    const [, p] = o.grab(q.statement, /l'entrée \$(\d+)\$ €/), [, n] = o.grab(q.statement, /accueille \$(\d+)\$/), [, g] = o.grab(q.statement, /prévoit \$(\d+)\$/), R = (prix) => prix * (+n + g * (p - prix));
    const l = essai(R, () => true, 0, +p), best = l.reduce((a, x) => (R(x) > R(a) ? x : a), 0);
    return /\*\*maximale\*\*/.test(q.statement) ? R(best) : /\*\*autre prix\*\*/.test(q.statement) ? l.find((x) => x !== +p && R(x) === R(+p)) : best;
  }
};
