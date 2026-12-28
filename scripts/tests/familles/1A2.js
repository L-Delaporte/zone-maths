'use strict';
/** 1A2 : chaque réponse est retrouvée d'après le seul énoncé affiché (ou la description de la figure), par une autre voie que le générateur. */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d) * (d < 0 ? -1 : 1); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2');
/** Points « (x ; y) » d'un texte */
const points = (s) => [...s.matchAll(/\((-?[\d.]+) ; (-?[\d.]+)\)/g)].map((m) => [+m[1], +m[2]]);
/** Polynôme qui passe par des points (Lagrange), puis pente au point x par différence centrée */
const courbe = (P) => (x) => P.reduce((s, [a, y], i) => s + P.reduce((p, [b], j) => (i === j ? p : p * (x - b) / (a - b)), y), 0);
const pente = (f, x, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h);
const rang = (l, juge) => l.map(juge);
/** Valeur d'un polynôme écrit en LaTeX, en x, h, q ou t */
const valeur = (s, x) => [...s.replace(/\s/g, '').replace(/\{,\}/g, '.').matchAll(/([+-]?)([\d.]*)([a-z]?)(?:\^(\d))?/g)].reduce((t, m) => (m[2] || m[3] ? t + (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]) * (m[3] ? x ** (m[4] || 1) : 1) : t), 0);

module.exports = {
  // on essaie toutes les pentes simples : celle qui mène de A à B
  "Pente d'une sécante lue sur un graphique": (q) => {
    const [[a, y], [b, z]] = points(label(q));
    for (let n = 1; n < 6; n++) for (let p = -9; p < 10; p++) if (y * n + p * (b - a) === z * n) return irr(p, n);
    throw new Error('pente non trouvée');
  },
  // la courbe est un polynôme de degré 3 : on le reconstruit avec quatre points, et on compare sa pente en A à celle de chaque droite
  'Reconnaître la tangente parmi trois droites': (q) => {
    const P = points(label(q)), f = courbe(P.slice(0, 4)), [a, y] = P[5], m = pente(f, a), e = P.slice(6).map(([u, v]) => Math.abs((v - y) / (u - a) - m));
    if (Math.abs(f(a) - y) > 0.01 || Math.min(...e) > 0.01 || e.filter((x) => x < 0.3).length > 1) throw new Error('figure ambiguë');
    return rang(q.options, (o) => o === `La droite $d_${e.indexOf(Math.min(...e)) + 1}$`);
  },
  // le sens de variation est lu entre les deux points les plus hauts et les plus bas de la description
  'Signe du nombre dérivé lu sur une courbe': (q) => {
    const s = label(q), monte = /elle monte jusqu'au point \(-2/.test(s), mot = q.statement.match(/est-il \*\*(\S+)\*\*/)[1];
    const signe = (x) => (Math.abs(x) === 2 ? 'nul' : (Math.abs(x) > 2) === monte ? 'positif' : 'négatif');
    const N = [...s.matchAll(/([MNPQ]) \((-?[\d.]+) ;/g)].map((m) => [m[1], signe(+m[2])]);
    return rang(q.options, (o) => N.find(([k]) => `$${k}$` === o)[1] === mot);
  },
  // la phrase juste dit l'instant, une vitesse (« par … ») et le sens de variation
  'Traduire un nombre dérivé par une phrase': (q, o) => {
    const [, a, v] = o.grab(q.statement, /'\((\d+)\) = (-?\d+)\$/).map(Number);
    return rang(q.options, (t) => new RegExp(`^Au bout de \\$${a}\\$ .*${v > 0 ? 'augmente' : 'baisse'} de \\$${Math.abs(v)}\\$ .* par \\S+\\.$`).test(t));
  },

  // chaque affirmation est jugée avec les vraies valeurs, sans parler de variations
  'Racine carrée et cube : trier des affirmations': (q, o) => o.multi(q, (s) => {
    const n = (s.match(/-?\d+/g) || []).map(Number); let m;
    if ((m = s.match(/^\$\\sqrt\{(\d+)\} ([<>]) \\sqrt\{(\d+)\}\$$/))) return (Math.sqrt(m[1]) < Math.sqrt(m[3])) === (m[2] === '<');
    if ((m = s.match(/^\$\((-\d+)\)\^3 ([<>]) \((-\d+)\)\^3\$$/))) return (m[1] * m[1] * m[1] < m[3] * m[3] * m[3]) === (m[2] === '<');
    if (/^L'image de .* par la fonction cube est /.test(s)) return n[0] * n[0] * n[0] === n[1];
    if (/racine carrée passe par le point/.test(s)) return n[1] >= 0 && n[1] * n[1] === n[0];
    if (/a une image par la fonction/.test(s)) return Number.isFinite(/cube/.test(s) ? Math.cbrt(n[0]) : Math.sqrt(n[0]));
    throw new Error('affirmation inconnue');
  }),
  // toutes les abscisses entières sont essayées ; la pente est approchée par des taux de variation
  'Point de pente donnée : racine carrée ou cube': (q, o) => {
    const [, nom, , cote, s] = o.grab(q.statement, /fonction (cube|racine carrée)\. En quel point (d'abscisse \*\*(positive|négative)\*\* )?la tangente[\s\S]*d'équation \$y = (.+?)x [+-] \d+\$/);
    const f = nom === 'cube' ? (x) => x * x * x : Math.sqrt, d = s.match(/\{(\d+)\}\{(\d+)\}/), m = d ? d[1] / d[2] : Number(s), B = [];
    for (let x = nom === 'cube' ? -150 : 1; x <= 150; x++) if (Math.abs(pente(f, x) - m) < 1e-5 && (!cote || (x > 0) === (cote === 'positive'))) B.push(`(${x};${f(x)})`);
    if (B.length !== 1) throw new Error(`${B.length} points`);
    return B[0];
  },

  // l'expression développée doit donner les mêmes nombres que f(a + h), pour plusieurs h
  "Développer l'image de a + h": (q, o) => {
    const [, f, a] = o.grab(q.statement, /f\(x\) = ([^$]+)\$[\s\S]*f\{\((-?\d+) \+ h\)\}/);
    return rang(q.options, (t) => [0.3, -1.7, 2.9].every((h) => Math.abs(valeur(t.replace(/\$/g, ''), h) - valeur(f, +a + h)) < 1e-9));
  },
  // pente de chaque droite qui joint A à un autre point, comparée au nombre dérivé donné
  'Trouver un second point de la tangente': (q, o) => {
    const [[a, y], ...P] = points(label(q)), [, s, n, d = '1'] = q.statement.match(/f'\(-?\d+\) = (-?)(?:\\dfrac\{)?(\d+)(?:\}\{(\d+)\})?\$/), m = Number(s + n) / d;
    if (!q.statement.includes(`f'(${a})`)) throw new Error('abscisse');
    return rang(q.options, (t) => { const [u, v] = P['PQRS'.indexOf(t[1])]; return Math.abs((v - y) / (u - a) - m) < 1e-9; });
  },
  // tangente obtenue par une pente approchée, sans formule de dérivée
  'Valeur approchée grâce à la tangente': (q, o) => {
    const [, nom, a] = o.grab(q.statement, /de la fonction (carré|inverse|racine carrée) par sa tangente au point d'abscisse \$(\d+)\$/);
    const x = o.num(o.grab(q.statement, /\d+\{,\}\d+/)[0]), f = { carré: (t) => t * t, inverse: (t) => 1 / t, 'racine carrée': Math.sqrt }[nom];
    return f(+a) + pente(f, +a) * (x - a);
  },

  // courbe et tangente comparées abscisse par abscisse ; on contrôle aussi que la droite est bien la tangente et que la factorisation admise est juste
  'Position de la courbe et de sa tangente': (q, o) => {
    const [, f, a, t] = o.grab(q.statement, /f\(x\) = ([^$]+)\$[\s\S]*abscisse \$(-?\d+)\$ a pour équation \$y = ([^$]+)\$/), [, s, u, v] = o.grab(q.statement, /\) = (-?)\((x [+-] \d+)\)\^2\((x [+-] \d+)\)\$\$/);
    const F = (x) => valeur(f, x), ecart = (x) => F(x) - valeur(t, x), haut = /\*\*au-dessus\*\*/.test(q.statement);
    if (Math.abs(ecart(+a)) > 1e-9 || Math.abs(pente(ecart, +a)) > 1e-5) throw new Error('la droite n\'est pas tangente');
    const X = []; for (let x = -12; x <= 12.001; x += 0.5) X.push(x);
    if (X.some((x) => Math.abs(ecart(x) - (s ? -1 : 1) * valeur(u, x) ** 2 * valeur(v, x)) > 1e-6)) throw new Error('factorisation fausse');
    const bon = X.filter((x) => (haut ? ecart(x) > 1e-9 : ecart(x) < -1e-9)), g = bon[0], d = bon[bon.length - 1];
    if (bon.length !== (d - g) * 2 + 1) throw new Error('plusieurs intervalles');
    return g === -12 ? `]-∞;${d + 0.5}[` : `]${g - 0.5};+∞[`;
  },
  // seul ce qui se lit au point de contact, ou tout près, est certain
  "Ce qu'une tangente dit de la fonction": (q, o) => {
    const [, t, a] = o.grab(q.statement, /d'équation \$y = ([^$]+)\$[\s\S]*?d'abscisse \$(-?\d+)\$/), T = (x) => valeur(t, x);
    return o.multi(q, (s) => {
      const m = s.match(/^\$f('?)\((-?\d+)\) = (-?\d+)\$$/), p = s.match(/^Quand \$h\$ se rapproche de \$0\$, le taux de variation de \$f\$ entre \$(-?\d+)\$ et \$(-?\d+) \+ h\$ se rapproche de \$(-?\d+)\$\.$/);
      if (p) return p[1] === a && p[2] === a && Math.abs((T(+a + 0.5) - T(+a)) / 0.5 - p[3]) < 1e-9;
      return !!m && m[2] === a && Math.abs((m[1] ? T(1) - T(0) : T(+a)) - m[3]) < 1e-9;
    });
  },
  // le programme est exécuté pas à pas
  'Programme des pentes de sécantes': (q, o) => {
    const [, s, b, n, a, , d] = o.grab(q.statement, /x \*\* 2 ([+-]) (?:(\d+) \* )?x\s+h = 1\s+for k in range\((\d+)\):\s+print\(\(f\((-?\d+) \+ h\) - f\((-?\d+)\)\) \/ h\)\s+h = h \/ (\d+)/);
    const f = (x) => x ** 2 + (s === '-' ? -1 : 1) * (b || 1) * x; let h = 1, vu;
    for (let k = 0; k < n; k++) { vu = (f(+a + h) - f(+a)) / h; h /= d; }
    return Math.round(vu * 1e6) / 1e6;
  },
  // taux calculés avec de vrais nombres négatifs
  'Taux de variation à gauche de zéro': (q, o) => {
    const [, k, s, m] = o.grab(q.statement, /f\(x\) = (-?\d*)\|x\| ([+-]) (\d*)x\$/), n = (t) => (t === '' ? 1 : t === '-' ? -1 : +t), f = (x) => n(k) * Math.abs(x) + (s === '-' ? -1 : 1) * n(m) * x, T = [-3, -0.5, -0.01].map((h) => (f(h) - f(0)) / h);
    if (Math.max(...T) - Math.min(...T) > 1e-9) throw new Error('taux non constant');
    return T[0];
  },

  // on essaie toutes les positions de la voiture : la tangente passe par S, et S est devant
  'Panneau éclairé par des phares': (q, o) => {
    const [, k, x, y] = o.grab(q.statement, /d'équation \$y = (.*?)x\^2\$[\s\S]*S\((-?\d+) ; (-?\d+)\)\$/), n = k ? o.num(k) : 1, f = (t) => n * t * t, M = [];
    for (let a = -12; a <= 12; a++) if (a < +x && Math.abs(f(a) + pente(f, a) * (x - a) - y) < 1e-6) M.push(a);
    if (M.length !== 1) throw new Error(`${M.length} positions`);
    return M[0];
  },
  // la vitesse instantanée est approchée instant par instant, puis comparée à la vitesse moyenne
  'Vitesse instantanée égale à la vitesse moyenne': (q, o) => {
    const [, e, t, z] = o.grab(q.statement, /d\(t\) = ([^$]+)\$[\s\S]*instants \$(\d+)\$ s et \$(\d+)\$ s/), d = (x) => valeur(e, x), V = (d(+z) - d(+t)) / (z - t);
    let g = +t, h = +z; while (h - g > 1e-9) { const c = (g + h) / 2; if (pente(d, c) < V) g = c; else h = c; }
    return Math.round(g * 1e5) / 1e5;
  },
  // on avance pas à pas le long de la droite qui prolonge la courbe, jusqu'à la hauteur voulue
  'Tremplin raccordé sans angle': (q, o) => {
    const [, e, a, H] = o.grab(q.statement, /d'équation \$y = ([^$]+)\$[\s\S]*à \$x = (\d+)\$[\s\S]*hauteur de \$([^$]+)\$ m/), f = (x) => valeur(e, x), m = pente(f, +a);
    let x = +a, y = f(x); while (y < o.num(H) - 1e-6) { x += 0.01; y += 0.01 * m; }
    return Math.round(x * 100) / 100;
  },
  // aire sous la tangente, découpée en bandes fines entre les deux axes
  'Triangle découpé par une tangente': (q, o) => {
    const [, k, a] = o.grab(q.statement, /dfrac\{(\d+)\}\{x\}[\s\S]*d'abscisse \$(\d+)\$/), f = (x) => k / x, m = pente(f, +a, 1e-5), t = (x) => f(+a) + m * (x - a);
    let S = 0; for (let x = 0.0005; t(x) > 0; x += 0.001) S += t(x) * 0.001;
    return Math.round(S * 1000) / 1000;
  },
  // tous les couples d'entiers sont essayés
  "Retrouver une fonction d'après sa tangente": (q, o) => {
    const [, a, t] = o.grab(q.statement, /d'abscisse \$(-?\d+)\$, la droite d'équation \$y = ([^$]+)\$/), B = [];
    for (let b = -30; b <= 30; b++) for (let c = -30; c <= 30; c++) { const e = (x) => x * x + b * x + c - valeur(t, x); if (!e(+a) && Math.abs(pente(e, +a)) < 1e-6) B.push(`(${b};${c})`); }
    if (B.length !== 1) throw new Error(`${B.length} couples`);
    return B[0];
  }
};
