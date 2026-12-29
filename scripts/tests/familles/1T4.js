'use strict';
/** 1T4 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (essais, balayage, exécution). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2');
/** Fonction écrite en LaTeX, calculée par remplacement : « -2(x + 1)(x - 3) », « 0{,}5x^2 - 2 » */
const F = (tex, v = 'x') => {
  const J = tex.replace(/\{,\}/g, '.').replace(/\s/g, '').match(/\d+(?:\.\d+)?|\^2|[()+-]|[a-z]/g);
  return (x) => {
    let i = 0;
    const atome = () => {
      let r; const t = J[i++];
      if (t === '(') { r = somme(); i++; } else if (t === v) r = x; else r = Number(t);
      if (J[i] === '^2') { i++; r *= r; }
      return r;
    };
    const produit = () => { let r = atome(); while (i < J.length && !/[)+-]/.test(J[i])) r *= atome(); return r; };
    const somme = () => { let r = 0, s = 1; if (J[i] === '-') { s = -1; i++; } r = s * produit(); while (J[i] === '+' || J[i] === '-') { s = J[i++] === '+' ? 1 : -1; r += s * produit(); } return r; };
    return somme();
  };
};
const nul = (x) => Math.abs(x) < 1e-7;
/** Sommet par trois valeurs : f(0), f(1), f(-1) */
const sommet = (f) => { const c = f(0), a = (f(1) + f(-1)) / 2 - c, b = (f(1) - f(-1)) / 2; let x = -60; while (!nul(f(x - 1) - f(x + 1)) && x < 60) x += 0.5; return [x, f(x), a, b, c]; };
const rond = (x) => Math.round(x * 1e6) / 1e6;

module.exports = {
  'Taux de variation d\'une grandeur': (q, o) => { // on cherche le nombre qui, ajouté h fois, mène de la première valeur à la seconde
    const [, , u, y, v, z] = o.grab(q.statement, /que \$([A-Z])\((\d+)\) = (-?\d+)\$ et \$[A-Z]\((\d+)\) = (-?\d+)/).reduce((l, x, i) => { l.push(i < 2 ? x : Number(x)); return l; }, []);
    let m = -100; while (m < 100) { let s = y; for (let t = u; t < v; t++) s += m; if (nul(s - z)) return m; m += 0.5; } return NaN;
  },
  'Lire une information sur une parabole': (q) => {
    const [, u, v, x, y] = label(q).match(/en (-?[\d.]+) et (-?[\d.]+)\. Son sommet est le point \((-?[\d.]+) ; (-?[\d.]+)\)/).map(Number);
    return /petite racine/.test(q.statement) ? Math.min(u, v) : /grande racine/.test(q.statement) ? Math.max(u, v) : /abscisse du sommet/.test(q.statement) ? x : y;
  },
  'Parabole et expression du type ax² + c': (q) => {
    const [, c] = label(q).match(/sommet \(0 ; (-?[\d.]+)\)/), [, y] = label(q).match(/ordonnée (-?[\d.]+)\.$/);
    return q.options.map((t) => { const f = F(t.match(/= ([^$]+)/)[1]); return nul(f(0) - c) && nul(f(1) - y) && nul(f(-1) - y); });
  },
  'Reconnaître une racine': (q, o) => { const f = F(o.grab(q.statement, /f\(x\) = ([^$]+)\$/)[1]); return q.options.map((t) => nul(f(Number(t.replace(/\$/g, ''))))); },
  'Signe d\'un taux avec un tableau de variations': (q, o) => { // fonction affine par morceaux qui suit le tableau
    const ligne = (re) => o.grab(q.statement, re)[1].match(/-?\d+/g).map(Number), X = ligne(/\n\| *\$x\$ *\|([^\n]*)/), Y = ligne(/\n\| *\$f\(x\)\$ *\|([^\n]*)/);
    const f = (t) => { const i = t < X[1] ? 0 : 1; return Y[i] + (Y[i + 1] - Y[i]) * (t - X[i]) / (X[i + 1] - X[i]); };
    return o.multi(q, (t) => { const [a, b] = t.match(/-?\d+/g).map(Number); return (f(b) - f(a)) / (b - a) > 0; });
  },
  'Axe de symétrie en résolvant f(x) = c': (q, o) => sommet(F(o.grab(q.statement, /f\(x\) = ([^$]+)\$/)[1]))[0],
  'Parabole et forme factorisée': (q) => {
    const [, sens, u, v] = label(q).match(/vers le (haut|bas)\..* en (-?\d+) et (-?\d+)\./), s = sens === 'haut' ? 1 : -1;
    return q.options.map((t) => { const f = F(t.match(/= ([^$]+)/)[1]); return nul(f(+u)) && nul(f(+v)) && f(50) * s > 0; });
  },
  'Construire une fonction bénéfice': (q, o) => { // trois valeurs du bénéfice, puis différences
    const C = F(o.grab(q.statement, /C\(x\) = ([^$]+)\$/)[1]), p = Number(o.grab(q.statement, /vendu \$(\d+)\$/)[1]), B = (x) => p * x - C(x);
    const a = (B(2) - 2 * B(1) + B(0)) / 2, b = B(1) - B(0) - a, c = B(0), S = (k, t) => `${k < 0 ? '-' : '+'}${Math.abs(k) === 1 && t ? '' : Math.abs(k)}${t}`;
    return (S(a, 'x^2') + S(b, 'x') + S(c, '')).replace(/^\+/, '');
  },
  'Étude de signe à contrôler': (q, o) => {
    const s = q.statement, f = F(o.grab(s, /f\(x\) = ([^$]+)\$/)[1]), u = Number(o.grab(s, /que \$(-?\d+)\$ est une racine/)[1]);
    const R = Array.from({ length: 121 }, (_, i) => i - 60).filter((x) => nul(f(x))), v = R.find((x) => x !== u);
    const m = o.grab(s, /constant donne \$(.*?) \\times x_2 = (-?\d+)\$/), k = m[1].match(/-?\d+/g).reduce((r, x) => r * x, 1);
    if (k * v !== f(0)) return 1;
    if (Number(o.grab(s, /est \$x_2 = (-?\d+)\$/)[1]) !== v) return 2;
    const g = F(o.grab(s, /factorisée est \$f\(x\) = ([^$]+)\$/)[1]);
    if (![0, 1, 2, 7].every((x) => nul(f(x) - g(x)))) return 3;
    const S = o.grab(s, /solutions est \$S = ([^$]+)\$/)[1], [i, j] = S.replace(/\\infty/g, '').match(/-?\d+/g).map(Number), pos = / > 0\$/.test(s);
    const dans = (x) => (/cup/.test(S) ? x < i || x > j : x > i && x < j);
    return [-40.5, 40.5, (R[0] + R[1]) / 2].every((x) => dans(x) === ((f(x) > 0) === pos)) ? 0 : 4;
  },
  'Au-dessus d\'une hauteur donnée': (q, o) => { // balayage au millième
    const m = o.grab(q.statement, /h\(([tx])\) = ([^$]+)\$/), f = F(m[2], m[1]), k = o.num(o.grab(q.statement, /plus de \$([^$]+)\$ m/)[1]);
    let n = 0; for (let i = 0; i < 40000; i++) if (f((i + 0.5) / 1000) > k) n++;
    return Math.round(n / 10) / 100;
  },
  'Sommet d\'une forme développée': (q, o) => { const [x, y] = sommet(F(o.grab(q.statement, /f\(x\) = ([^$]+)\$/)[1])); return `(${x};${y})`; },
  'Sens de variation démontré avec le taux': (q, o) => o.ordre(q, [/^On prend deux nombres/, /^On écrit le taux/, /^On réduit/, /^On simplifie/, /^Or /]),
  'Prix de vente le plus avantageux': (q, o) => { // tous les prix, un par un
    const [, n, p] = o.grab(q.statement, /vend \$(\d+)\$ .*? à \$(\d+)\$ €/).map(Number), k = Number(o.grab(q.statement, /perdre \$(\d+)\$/)[1]);
    let best = p; for (let x = p; n - k * (x - p) >= 0; x += 0.5) if (x * (n - k * (x - p)) > best * (n - k * (best - p))) best = x;
    return best;
  },
  'Le plus grand rectangle dans un triangle': (q, o) => { // aires pour mille valeurs de x, avec Thalès
    const [, D, H] = o.grab(q.statement, /AB = (\d+)\$ cm et \$AC = (\d+)\$/).map(Number); let m = 0;
    for (let i = 0; i <= 1000; i++) { const x = D * i / 1000; m = Math.max(m, x * H * (D - x) / D); }
    return rond(m);
  },
  'Hauteur disponible sous un tunnel': (q, o) => { // distance au sommet : la hauteur perdue est proportionnelle au carré de l'écart au milieu
    const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ''), D = Number(o.grab(s, /large de \$(\d+)\$ m au sol/)[1]), H = o.num(o.grab(s, /haut de \$([^$]+)\$/)[1]), w = Number(o.grab(s, /convoi rectangulaire large de \$(\d+)\$/)[1]);
    return rond(H - H * (w / D) ** 2);
  },
  'Balayage en Python': (q, o) => { // on exécute la boucle
    const code = o.grab(q.statement, /return ([^\n]+)/)[1], f = F(code.replace(/\*\*2/g, '^2').replace(/\*/g, '')), op = o.grab(q.statement, /while f\(x\) ([<>]) 0/)[1];
    let x = 0; while (op === '<' ? f(x) < 0 : f(x) > 0) x += 1;
    return /print\(x - 1\)/.test(q.statement) ? x - 1 : x;
  },
  'Déduire sans connaître l\'expression': (q, o) => {
    const [p, k, u, m] = [...q.statement.matchAll(/f\((-?\d+)\) = (-?\d+)/g)].slice(0, 2).flatMap((r) => [+r[1], +r[2]]), A = (k - m) / (p - u) ** 2, f = (x) => A * (x - u) ** 2 + m;
    const nb = (y) => { const z = (y - m) / A; return z > 0 ? 2 : z === 0 ? 1 : 0; };
    return o.multi(q, (t) => {
      const n = (t.match(/-?\d+/g) || []).map(Number);
      if (/axe de symétrie/.test(t)) return nul(f(n[0] - 1) - f(n[0] + 1));
      if (/admet un/.test(t)) return /minimum/.test(t) === A > 0;
      if (/exactement deux/.test(t)) return nb(n[0]) === 2;
      if (/coupe/.test(t)) return /ne coupe pas/.test(t) ? nb(0) === 0 : nb(0) > 0;
      return nul(f(n[0]) - f(n[1]));
    });
  }
};
