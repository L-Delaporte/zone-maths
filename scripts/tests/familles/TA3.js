'use strict';
/** TA3 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (valeurs lointaines, balayage, simulation). */

const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const N = (s) => +String(s).replace(/\{,\}/g, '.').replace(/\\,/g, '').replace(',', '.').replace(/\s/g, '');
const points = (s) => [...s.matchAll(/\((-?[\d,]+) ; (-?[\d,]+)\)/g)].map((m) => [N(m[1]), N(m[2])]);

/** Expression en x ou t (LaTeX simple) -> fonction numérique */
const calcul = (t) => {
  let s = t.replace(/\{,\}/g, '.').replace(/\\[dt]?frac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, '(($1)/($2))').replace(/\\left|\\right|\\,/g, '');
  s = s.replace(/\\(sin|cos)\(x\)/g, '(Math.$1(x))').replace(/e\^\{([^}]*)\}/g, '(Math.exp($1))').replace(/e\^x/g, '(Math.exp(x))').replace(/\\pi/g, '(Math.PI)').replace(/\|([^|]*)\|/g, '(Math.abs($1))').replace(/([xth)])\^(\d)/g, '$1**$2').replace(/\((x[^()]*)\)\*\*2/g, '(($1)**2)');
  s = s.replace(/([\dxth)])\s*(?=\(|[xth](?![a-z]))/g, (m, c, i, z) => (/[a-z]/.test(z[i - 1] || '') && /[a-z]/.test(c) ? m : `${c}*`)).replace(/(Math\.\w+)\*/g, '$1').replace(/-x\*\*/g, '-1*x**').replace(/^-/, '-1*').replace(/\(-(?=x|\d)/g, '(-1*');
  return new Function('x', 't', 'h', `return ${s};`);
};
const classe = (v) => (v > 1e3 ? 'inf' : v < -1e3 ? '-inf' : v);
const vise = (c, v) => (/infty\$$/.test(c) ? (/-\\infty\$$/.test(c) ? '-inf' : 'inf') === v : typeof v === 'number' && Math.abs(calcul(c.replace(/^\$(.*= )?/, '').replace(/\$$/, ''))() - v) < 1e-2);
const racine = (f, k, a, b) => { const p = 1e-4, R = []; for (let x = a; x < b; x += p) if ((f(x) - k) * (f(x + p) - k) <= 0) R.push(x + p / 2); return R; };

module.exports = {
  // la ligne brisée qui joint les points du tableau a le moins de solutions possible ; variations et unicité ne se lisent pas sur quatre valeurs
  'Ce que garantit le théorème des valeurs intermédiaires': (q, o) => {
    const l = (r) => q.statement.match(r)[1].match(/-?\d+/g).map(Number), X = l(/\| \$x\$ \|(.*)\|/), V = l(/\| \$f\(x\)\$ \|(.*)\|/), f = (x) => { const i = Math.max(0, X.findIndex((b, j) => j && x <= b) - 1); return V[i] + (V[i + 1] - V[i]) * (x - X[i]) / (X[i + 1] - X[i]); };
    return o.multi(q, (t) => { const n = ['une', 'deux', 'trois', 'quatre'].indexOf((t.match(/au moins (\w+)/) || [])[1]) + 1; if (!n) return false; const [a, b] = t.match(/\[(-?\d+) ; (-?\d+)\]/).slice(1).map(Number), k = N(t.match(/f\(x\) = (-?\d+)/)[1]); let c = 0; for (let i = 0; i < 6000; i++) { const u = a + (b - a) * (i + 0.137) / 6000, v = u + (b - a) / 6000; if (v < b && (f(u) - k) * (f(v) - k) < 0) c++; } return c >= n; });
  },
  // valeurs très loin : elles restent serrées, partent à l'infini ou restent dispersées
  'Limite d\'une expression avec un sinus ou un cosinus': (q) => {
    const f = calcul(q.statement.match(/f\(x\) = (.*?)\$/)[1]), v = [0, 1, 2, 3, 4, 5, 6].map((i) => f(1e6 + i)), stable = Math.max(...v) - Math.min(...v) < 1e-2;
    return q.options.map((c) => (/pas de limite/.test(c) ? !stable && Math.abs(v[0]) < 1e3 : (stable || Math.abs(v[0]) > 1e3) && vise(c, classe(v[0]))));
  },
  'Qui l\'emporte : l\'exponentielle ou la puissance ?': (q) => { const [, e, s] = q.statement.match(/f\(x\) = (.*?)\$ quand \$x\$ tend vers \$([+-])/), v = classe(calcul(e)(s === '+' ? 60 : -60)); return q.options.map((c) => vise(c, v)); },
  // on fait tourner la boucle
  'Nombre de tours d\'une dichotomie': (q) => { const [, a, b] = q.statement.match(/a, b = (\d+), (\d+)/).map(Number), p = +q.statement.match(/b - a > ([\d.]+)/)[1]; let l = b - a, n = 0; while (l > p) { l /= 2; n++; } return n; },
  // chaque condition est essayée : une seule mène à la solution
  'Condition à compléter dans une dichotomie': (q) => {
    const s = q.statement, py = (e) => new Function('x', `return ${e};`), f = py(s.match(/return (.*)/)[1]), k = N(s.match(/équation \$f\(x\) = (-?\d+)/)[1]), [, a0, b0] = s.match(/a, b = (\d+), (\d+)/).map(Number), haut = /\.\.\.\.\. :\s+a = m/.test(s);
    return q.options.map((c) => { const [, g, op, d] = c.replace(/&lt;/g, '<').replace(/&gt;/g, '>').match(/(f\(m\)|m) ([<>]) (-?\d+)/); let a = a0, b = b0; while (b - a > 0.001) { const m = (a + b) / 2, y = g === 'm' ? m : f(m), ok = op === '<' ? y < +d : y > +d; if (ok === haut) a = m; else b = m; } return (f(a) - k) * (f(b) - k) <= 0; });
  },
  // l'ordre : chaque étape reprend un objet introduit par la précédente
  'Démonstration sur les limites ou la continuité à reconstituer': (q, o) => {
    const S = [[/On pose \$g/, /négative avant/, /Ce minimum/, /comparaison donnent/], [/taux de variation/, /premier facteur/, /Par produit de ces/, /Donc \$f\(x\)\$ tend/], [/inégalité connue/, /au carré/, /On divise/, /membre de droite/], [/On pose \$f/, /Cette dérivée est strictement/, /D'après ce signe/, /De plus/, /Le corollaire/]];
    return o.ordre(q, S.find((l) => l.every((r) => r.test(q.statement))));
  },
  // profil numérique de chaque fonction, comparé à l'affirmation
  'Contre-exemple : quelle fonction le prouve ?': (q) => {
    const A = q.statement.match(/« (.*?) »/)[1];
    return q.options.map((c) => {
      const saut = c.match(/si \$x < (\d)/), f = saut ? (x) => (x < +saut[1] ? -1 : 1) : calcul(c.match(/f\(x\) = (.*?)\$/)[1]), X = [...Array(8001).keys()].map((i) => i / 200 - 20), Y = X.map((x) => f(x)), loin = [5000, 5001, 5002, 5003].map((x) => f(Math.min(x, 700))), L = [700, 701, 702, 703].map((x) => f(x));
      const zeros = Y.slice(1).filter((y, i) => Y[i] === 0 || (Y[i] * y < 0 && Math.abs(y - Y[i]) < 1.5)).length, touche = X.filter((x, i) => i && i < 8000 && Math.abs(Y[i]) < 1e-9 && Y[i - 1] * Y[i + 1] > 0).length;
      const P = { continu: !(saut && Y.slice(1).some((y, i) => Math.abs(y - Y[i]) > 1)), angle: X.some((x) => Math.abs((f(x + 1e-6) - 2 * f(x) + f(x - 1e-6)) / 1e-6) > 0.5 && Math.abs(x) < 9), croit: X.slice(1).every((x, i) => Math.abs(x) > 15 || f(x) > f(X[i])), croitPos: X.slice(1).every((x, i) => X[i] < 0 || f(x) >= f(X[i]) - 1e-12), infini: Math.min(...L) > 500, borne: Math.max(...Y.map(Math.abs)) < 10, limite: Math.max(...L) - Math.min(...L) < 1e-6 || Math.min(...L) > 500, neg: Y.some((y) => y < 0), pos: Y.some((y) => y > 0), zero: zeros > 0 || touche > 0, n: zeros };
      if (/dérivable/.test(A)) return P.continu && P.angle;
      if (/^Toute fonction strictement/.test(A)) return P.croit && !P.infini;
      if (/^Toute fonction qui tend/.test(A)) return P.infini && !P.croitPos;
      if (/restent comprises/.test(A)) return P.borne && !P.limite;
      if (/valeur négative/.test(A)) return P.neg && P.pos && !P.zero;
      if (/s'annule une seule fois, alors/.test(A)) return P.continu && P.zero && P.n + touche < 3 && !(P.neg && P.pos);
      return P.continu && P.neg && P.pos && P.n > 1;
    });
  },
  // b est cherché par essais : le seul entier pour lequel la courbe passe par A
  'Fonction retrouvée à partir de ses asymptotes': (q, o) => {
    const s = q.statement, p = N(s.match(/x = (-?\d+)\$/)[1]), h = N(s.match(/y = (-?\d+)\$/)[1]), [u, v] = s.match(/A\((-?\d+) ; (-?\d+)\)/).slice(1).map(Number); let b = -200; while (Math.abs((h * u + b) / (u - p) - v) > 1e-9) b++;
    if (/vaut \$b\$/.test(s)) return b;
    for (let d = 1; d < 9; d++) for (let n = -200; n <= 200; n++) if (h * n + b * d === 0) return d === 1 ? String(n) : `${n}/${d}`;
  },
  // pour chaque entier k, on compte les changements de signe de f - k sur une grille décalée
  'Pour quelles valeurs de k y a-t-il trois solutions ?': (q) => {
    const f = calcul(q.statement.match(/f\(x\) = (.*?)\$/)[1]), G = [...Array(5200).keys()].map((i) => f(-13 + 0.0013 + i / 200)), K = [];
    for (let k = -130; k <= 130; k++) { let c = 0; for (let i = 1; i < G.length; i++) if ((G[i] - k) * (G[i - 1] - k) < 0) c++; if (c === 3) { const e = [...Array(17).keys()].some((i) => f(i - 8) === k && f(i - 8 + 1e-4) >= k === f(i - 8 - 1e-4) >= k); if (!e) K.push(k); } }
    return /Combien/.test(q.statement) ? K.length : /plus grand/.test(q.statement) ? K[K.length - 1] : K[0];
  },
  'Concentration d\'un médicament dans le sang': (q) => { const s = q.statement, f = calcul(s.match(/C\(t\) = (.*?)\$/)[1].replace(/t/g, 'x')), R = racine(f, N(s.match(/dépasse \$(\d+)\$/)[1]), 0, 40); return String(Math.round((/Pendant/.test(s) ? R[1] - R[0] : R[1]) * 10) / 10).replace('.', ','); },
  // volume obtenu en empilant de fines tranches d'eau
  'Hauteur d\'eau dans une cuve sphérique': (q) => { const r = N(q.statement.match(/rayon \$(.*?)\$/)[1]), V = N(q.statement.match(/verse dans la cuve \$(.*?)\$/)[1]), d = 1e-5; let h = 0, v = 0; while (v < V) { const z = h + d / 2; v += Math.PI * (r * r - (r - z) * (r - z)) * d; h += d; } return Math.round(h * 100); },
  // on lit les points : loin, la hauteur se rapproche de la droite ; près de la verticale, elle s'en éloigne
  'Lire une limite sur une courbe': (q) => {
    const t = label(q), [, d] = t.match(/y = (-?\d+)/).map(Number), [g, r] = t.split('À droite, elle').map(points), ou = q.statement.match(/x \\to ([^}]*(?:\{[+-]\})?)\} f\(x\)\$ \?/)[1];
    const P = /\+/.test(ou) ? r : g, pres = P.reduce((u, v) => (Math.abs(v[1] - d) > Math.abs(u[1] - d) ? v : u));
    const bon = /infty/.test(ou) ? String(d) : pres[1] > d ? '+\\infty' : '-\\infty';
    return q.options.map((c) => c === `$${bon}$`);
  },
  'Limites et valeur en un point': (q) => {
    const t = label(q), a = N(t.match(/finit en \((-?\d+)/)[1]), Q = q.statement.split('Combien vaut')[1], h = (re) => N(t.match(re)[1]);
    if (/lim/.test(Q)) return /\^\{-\}/.test(Q) ? h(/finit en \(-?\d+ ; (-?\d+)\)/) : h(/commence en \(-?\d+ ; (-?\d+)\)/);
    return N(t.match(new RegExp(`\\(${a} ; (-?\\d+)\\), avec un rond plein|rond plein, est placé en \\(${a} ; (-?\\d+)\\)`)).slice(1).find(Boolean));
  },
  // une fonction d'essai pour la limite annoncée : on regarde vers quelle droite partent ses points
  'Relier une limite et une asymptote': (q) => {
    const type = (s) => { const [, x, y] = s.match(/x \\to (.*?)\} f\(x\) = (.*?)\$/); const X = /infty/.test(x), Y = /infty/.test(y); return X && !Y ? `y = ${y}` : !X && Y ? `x = ${x.replace(/\^.*/, '')}` : 'rien'; };
    const droite = q.statement.match(/droite d'équation \$(.*?)\$/);
    if (droite) return q.options.map((c) => type(c) === droite[1]);
    const r = type(q.statement);
    return q.options.map((c) => (r === 'rien' ? /^Aucune/.test(c) : c === `La droite d'équation $${r}$`));
  },
  // fonction affine d'essai passant par le point du milieu : on cherche où elle atteint k
  'Un pas de dichotomie': (q) => {
    const s = q.statement, [a, b] = s.match(/sur \$\[(.*?) ; (.*?)\]\$/).slice(1).map(N), k = N(s.match(/f\(x\) = (-?\d+)\$/)[1]), [m, y] = s.match(/calcule \$f\((.*?)\) = (.*?)\$/).slice(1).map(N), p = / croissante/.test(s) ? 1 : -1, x = m + (k - y) * p, w = (v) => String(v).replace('.', ',');
    return x > m ? `[${w(m)};${w(b)}]` : `[${w(a)};${w(m)}]`;
  }
};
