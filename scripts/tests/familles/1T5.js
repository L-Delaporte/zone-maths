'use strict';
/** 1T5 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur (pentes numériques, balayages, essais). */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2');
/** Polynôme écrit en LaTeX, calculé par remplacement ; k : valeur donnée à la lettre k */
const F = (tex, v = 'x', k = 0) => {
  const t = tex.replace(/\{,\}/g, '.').replace(/\\,/g, '').replace(/\s/g, ''), J = [...t.matchAll(/([+-]?)(\d*\.?\d*)(k?)([a-z]?)(?:\^(\d))?/g)].filter((m) => m[0]);
  return (x) => J.reduce((s, m) => s + (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : Number(m[2])) * (m[3] ? k : 1) * (m[4] === v ? x ** Number(m[5] || 1) : 1), 0);
};
/** Pente au point x : taux de variation symétrique, corrigé (exact pour un polynôme de degré 3) */
const pente = (f, x) => { const t = (h) => (f(x + h) - f(x - h)) / 2 / h; return (4 * t(0.5) - t(1)) / 3; };
const rond = (x) => Math.round(x * 1e6) / 1e6 + 0;
const nul = (x) => Math.abs(x) < 1e-7;
const fraction = (x) => { for (let d = 1; d < 20; d++) if (nul(x * d - Math.round(x * d))) return d === 1 ? String(Math.round(x) + 0) : `${Math.round(x * d)}/${d}`; return NaN; };

module.exports = {
  'Image ou nombre dérivé sur une figure': (q, o) => {
    const [, d, x] = o.grab(q.statement, /Lire \$f('?)\((-?\d+)\)/), P = [...label(q).matchAll(/en [AB]\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]), Q = [...label(q).matchAll(/passe aussi par \((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]), i = P.findIndex((p) => p[0] === Number(x));
    return d ? fraction((Q[i][1] - P[i][1]) / (Q[i][0] - P[i][0])) : P[i][1];
  },
  'Signe d\'un nombre dérivé lu sur une courbe': (q, o) => {
    const t = label(q), [, m, a, b] = t.match(/Elle (monte|descend) jusqu'au point \((-?\d+) ; (-?\d+)\)/), [, c, d] = t.match(/, (?:monte|descend) jusqu'au point \((-?\d+) ; (-?\d+)\)/), s = m === 'monte' ? 1 : -1;
    const D = (x) => (x === +a || x === +c ? 0 : x > +a && x < +c ? -s : s), H = (x) => (x === +a ? +b : x === +c ? +d : /au-dessus/.test(t.match(new RegExp(`l'abscisse ${x}, elle est (\\S+)`))[1]) ? 1 : -1);
    return o.multi(q, (p) => { const [, e, x, r] = p.match(/f('?)\((-?\d+)\) ([<>=])/), v = (e ? D : H)(Number(x)); return r === '=' ? v === 0 : r === '>' ? v > 0 : v < 0; });
  },
  'Retrouver une fonction d\'après sa dérivée': (q, o) => { const g = F(o.grab(q.statement, /f'\(x\) = ([^$]+)\$/)[1]); return q.options.map((t) => { const f = F(t.match(/= ([^$]+)/)[1]); return [-2, 0, 1, 3].every((x) => nul(pente(f, x) - g(x))); }); },
  'Nombre dérivé avec un tableau de taux': (q, o) => { // le taux est affine en h : la droite par deux colonnes, puis h = 0
    const L = (re) => o.grab(q.statement, re)[1].match(/-?[\d{},]+/g).map((s) => Number(s.replace('{,}', '.'))), h = L(/\n\| \$h\$ \|([^\n]*)/), t = L(/\n\| taux \|([^\n]*)/);
    return rond(t[3] - h[3] * (t[3] - t[2]) / (h[3] - h[2]));
  },
  'Un autre point de la tangente': (q, o) => { // on avance demi-pas par demi-pas
    const [, a, y] = o.grab(q.statement, /f\((-?\d+)\) = (-?\d+)\$/).map(Number), m = o.num(o.grab(q.statement, /f'\(-?\d+\) = ([^$]+)\$/)[1]), c = q.statement.match(/point d'(abscisse|ordonnée) \$(-?[\d{},]+)\$\. Quelle/);
    for (let i = -60; i <= 60; i++) { const x = a + i / 2, z = y + m * i / 2; if (nul((c[1] === 'abscisse' ? x : z) - o.num(c[2]))) return c[1] === 'abscisse' ? z : x; }
    return NaN;
  },
  'Coût marginal d\'une production': (q, o) => rond(pente(F(o.grab(q.statement, /C\(q\) = ([^$]+)\$/)[1], 'q'), Number(o.grab(q.statement, /pour \$q = (\d+)\$/)[1]))),
  'Lire un tableau de signes de la dérivée': (q, o) => { // fonction affine par morceaux qui suit le tableau
    const L = (re) => o.grab(q.statement, re)[1], x = L(/\n\| *\$x\$ *\|([^\n]*)/).match(/-?\d+/g).map(Number), s = L(/\n\| *\$f'\(x\)\$ *\|([^\n]*)/).match(/\$[+-]\$/g).map((t) => (t === '$+$' ? 1 : -1));
    const f = (u) => { let y = 0; for (let i = 0; i < 3; i++) y += s[i] * Math.max(0, Math.min(u, x[i + 1]) - x[i]); return y; };
    return o.multi(q, (t) => {
      const n = (t.match(/-?\d+/g) || []).map(Number);
      if (/croissante/.test(t)) return (f(n[1]) > f(n[0])) !== /décroissante/.test(t);
      if (/local/.test(t)) { const [g, d] = [f(n[0]) - f(n[0] - 0.5), f(n[0]) - f(n[0] + 0.5)]; return /maximum/.test(t) ? g > 0 && d > 0 : g < 0 && d < 0; }
      if (/horizontale/.test(t)) return x.indexOf(n[0]) === 1 || x.indexOf(n[0]) === 2;
      if (/coupe/.test(t)) return false;
      return / < /.test(t) ? f(n[0]) < f(n[1]) : f(n[0]) > f(n[1]);
    });
  },
  'Variations lues sur la courbe de la dérivée': (q) => { // on additionne les pentes, puis on cherche le sommet
    const t = label(q), [, u, v] = t.match(/en (-?\d+) et (-?\d+)\./).map(Number), s = /vers le haut/.test(t) ? 1 : -1, g = (x) => s * (x - u) * (x - v), max = /un maximum local/.test(q.statement);
    return [u, v].find((r) => (g(r - 0.1) > 0 && g(r + 0.1) < 0) === max);
  },
  'Distance de freinage': (q, o) => { const f = F(o.grab(q.statement, /d\(t\) = ([^$]+)\$/)[1], 't'); let m = 0; for (let i = 0; i <= 4000; i++) m = Math.max(m, f(i / 40)); return rond(m); },
  'Étude de variations à contrôler': (q, o) => {
    const s = q.statement, f = F(o.grab(s, /Soit \$f\(x\) = ([^$]+)\$/)[1]), g = F(o.grab(s, /1\*\* : \$f'\(x\) = ([^$]+)\$/)[1]);
    if (![-1, 0, 2].every((x) => nul(pente(f, x) - g(x)))) return 1;
    const z = Number(o.grab(s, /s'annule en \$(-?\d+)\$/)[1]); if (!nul(g(z))) return 2;
    if ((g(z - 1) > 0) !== /est positif avant/.test(s)) return 3;
    const [, e, v] = o.grab(s, /admet un (\w+), égal à \$(-?\d+)\$/); return nul(f(z) - v) && (e === 'minimum') === f(z + 1) > f(z) ? 0 : 4;
  },
  'Coefficient à retrouver': (q, o) => {
    const t = o.grab(q.statement, /Soit \$f\(x\) = ([^$]+)\$/)[1], a = Number(o.grab(q.statement, /point d'abscisse \$(-?\d+)\$/)[1]), m = /horizontale/.test(q.statement) ? 0 : Number(o.grab(q.statement, /directeur \$(-?\d+)\$/)[1]);
    for (let k = -20; k <= 20; k++) if (nul(pente(F(t, 'x', k), a) - m)) return k; return NaN;
  },
  'Sortie de piste en ligne droite': (q, o) => { // on suit la tangente à petits pas
    const f = F(o.grab(q.statement, /f\(x\) = ([^$]+)\$/)[1]), a = Number(o.grab(q.statement, /d'abscisse \$(\d+)\$/)[1]), m = pente(f, a); let i = 0; while (f(a) + m * i / 100 > 1e-7 && i < 3000) i++; return rond(a + i / 100);
  },
  'Plus grande ou plus petite valeur sur un intervalle': (q, o) => { // balayage au centième
    const f = F(o.grab(q.statement, /f\(x\) = ([^$]+)\$/)[1]), [, A, B] = o.grab(q.statement, /définie sur \$\[(-?\d+) ; (-?\d+)\]/).map(Number), Y = []; for (let i = 100 * A; i <= 100 * B; i++) Y.push(f(i / 100));
    return rond(/plus grande valeur/.test(q.statement) ? Math.max(...Y) : Math.min(...Y));
  },
  'Profil d\'une glissière': (q, o) => { // la pente varie régulièrement jusqu'à 0 : on descend par tranches, en partant de la hauteur connue
    const s = q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ''), p = o.num(o.grab(s, /f'\(0\) = ([^$]+)\$/)[1]), D = Number(o.grab(s, /à \$x = (\d+)\$/)[1]), dit = label(q);
    const chute = (X) => { let y = 0; for (let i = 0; i < 2000; i++) { const x = (i + 0.5) / 2000 * X; y += p * (1 - x / D) * X / 2000; } return y; };
    if (!dit.includes(`${D} m plus loin`)) throw new Error('longueur de la figure');
    if (/se trouve le départ/.test(s)) { const e = o.num(o.grab(s, /, à \$([^$]+)\$ m de hauteur/)[1]); if (!dit.includes(`à ${e} m de hauteur`)) throw new Error('hauteur de la figure'); return rond(e - chute(D)); }
    const h = o.num(o.grab(s, /départ est à \$([^$]+)\$/)[1]); if (!dit.includes(`à ${h} m de hauteur`)) throw new Error('hauteur de la figure');
    return rond(h + chute(/mi-parcours/.test(s) ? o.num(o.grab(s, /pour \$x = ([^$]+)\$/)[1]) : D));
  },
  'Bénéfice maximal et coût marginal': (q, o) => { const f = F(o.grab(q.statement, /C\(q\) = ([^$]+)\$/)[1], 'q'), p = Number(o.grab(q.statement, /vendu \$(\d+)\$/)[1]); let m = -1e9; for (let n = 0; n < 1000; n++) m = Math.max(m, p * n - f(n)); return rond(m); }
};
