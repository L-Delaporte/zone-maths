'use strict';
/** 6N7 : chaque réponse est retrouvée d'après le seul énoncé affiché (texte et dessin), par une autre voie que le générateur. */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const irr = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1];
const texte = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
/** Toutes les valeurs « 3/4 », « 2 » ou « \dfrac{3}{4} » d'un texte, en 5040es (multiple de tous les dénominateurs utiles) */
const M = 5040;
const lire = (s) => [...s.matchAll(/\\dfrac\{(\d+)\}\{(\d+)\}|(\d+)\/(\d+)|(\d+)/g)].map((m) => Math.round(M * (m[1] || m[3] || m[5]) / (m[2] || m[4] || 1)));
const entier = (s, re) => Number(s.match(re)[1]);
/** Rectangles réellement tracés */
const rects = (q) => [...q.statement.matchAll(/<rect x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="([^"]+)"/g)].map((m) => ({ x: +m[1], y: +m[2], l: +m[3], c: m[5] }));
const large = (l) => l.reduce((s, r) => s + r.l, 0);
/** Fraction de dénominateur au plus 60 égale à une longueur mesurée */
const fraction = (v) => { for (let d = 1; d <= 60; d++) if (Math.abs(v * d - Math.round(v * d)) < 0.02) return irr(Math.round(v * d), d); throw new Error(`longueur ${v}`); };
/** Le seul candidat qui convient */
const seul = (l, ok) => { const r = l.filter(ok); if (r.length !== 1) throw new Error(`${r.length} solutions`); return r[0]; };

module.exports = {
  'Une bande à deux couleurs': (q) => { // longueurs coloriées, mesurées sur le dessin
    const R = rects(q), [bleu, orange] = ['bleu', 'orange'].map((c) => large(R.filter((r) => r.c.includes(c))));
    return fraction((/en tout/.test(texte(q)) ? bleu + orange : bleu - orange) / large(R));
  },
  'Des paquets tous pareils': (q) => { // on compte les ronds dessinés, puis on cherche combien en font a/b
    const T = (q.statement.match(/<circle/g) || []).length, [f] = lire(texte(q));
    return String(seul([...Array(T).keys()], (n) => n * M === f * T));
  },
  'Demis et quarts de tête': (q) => { // on essaie toutes les valeurs, de quart en quart
    const [g, d] = q.statement.match(/\$\$(.*?)\$\$/)[1].split('='), val = (s, x) => s.replace('\\ldots', () => `${x}/4`).split('-').map((t) => lire(t).reduce((u, v) => u + v, 0)).reduce((u, v) => u - v);
    return irr(seul([...Array(20).keys()], (x) => val(g, x) === val(d, x)), 4);
  },
  'Deux bandes pour la même unité': (q) => { // longueurs mesurées sur le dessin
    const R = rects(q), [bleu, orange] = ['bleu', 'orange'].map((c) => large(R.filter((r) => r.c.includes(c)))), U = large(R.filter((r) => r.y < 20));
    return fraction((/bout à bout/.test(texte(q)) ? bleu + orange : bleu - orange) / U);
  },
  'Le bon calcul pour une fraction d\'une quantité': (q) => { // valeur de chaque calcul, comparée à la quantité cherchée
    const s = texte(q), N = entier(s, /\$(\d+)\$/), [f] = lire(s.match(/\\dfrac\{\d+\}\{\d+\}/)[0]), reste = /restent|\*\*reste|libres/.test(s), v = (reste ? M - f : f) * N / M;
    return q.options.map((o) => { const [a, b, c = 1] = o.match(/\d+/g).map(Number); return Math.abs(a / b * c - v) < 1e-9; });
  },
  'Plus ou moins qu\'une unité ?': (q, o) => o.multi(q, (t) => { const [a, b] = lire(t); return a + b > M; }),
  'Y en aura-t-il assez ?': (q) => { // on retire la fraction autant de fois qu'il le faut
    const s = texte(q), [f] = lire(s.match(/\\dfrac\{\d+\}\{\d+\}/)[0]); let r = M * entier(s, / a \$(\d+)\$/);
    for (let k = entier(s, /(?:prépare|repeint|coud) \$(\d+)\$/); k; k--) r -= f;
    if (r < 0) throw new Error('quantité insuffisante');
    return irr(r, M);
  },
  'La première étape fausse': (q) => {
    const s = texte(q), N = entier(s, /\$(\d+)\$/), [n, b] = s.match(/les \$\\dfrac\{(\d+)\}\{(\d+)\}/).slice(1).map(Number), E = s.split('**Étape').slice(1).map((t) => t.split('$')[1]);
    const juste = [() => lire(E[0].split('=')[1])[0] * b === (b - n) * M, () => E[1].startsWith(`${N} \\div ${b} =`) && +E[1].split('=')[1] * b === N, () => +E[2].split('=')[1] * b === N * (b - n), () => +E[3].split('=')[1] * b === N * n];
    // chaque étape recopiée doit aussi être un calcul exact
    [E[1].replace('\\div', '/'), E[2].replace('\\times', '*'), E[3]].forEach((e) => { const [x, op, y] = e.split('=')[0].trim().split(' '), z = +e.split('=')[1]; if (({ '/': x / y, '*': x * y, '-': x - y })[op] !== z) throw new Error(`calcul faux : ${e}`); });
    return String(1 + juste.findIndex((f) => !f()));
  },
  'Le détour': (q) => { // les longueurs sont lues sur le plan ; le dessin doit les respecter
    const [p, c, e] = lire(label(q).replace(/\s/g, ' ').replace(/km/g, ' ')), [A, B, P] = q.statement.match(/<polygon points="([^"]+)"/)[1].trim().split(/\s+/).map((z) => z.split(',').map(Number)), L = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]);
    if (Math.abs(L(A, P) / L(A, B) - p / e) > 0.02 || Math.abs(L(P, B) / L(A, B) - c / e) > 0.02) throw new Error('plan inexact');
    return irr(p + c - e, M);
  },
  'Défi : la case du bas d\'une pyramide': (q) => { // on essaie toutes les fractions, en remontant la pyramide
    const [t, a, c] = lire(label(q).replace('En haut', '').replace(/six|trois|deux/g, '')), pas = M / 360;
    return irr(seul([...Array(720).keys()], (x) => (a + x * pas) + (x * pas + c) === t), 360);
  },
  'Défi : combien sont-ils en tout ?': (q) => { // on essaie tous les effectifs où chaque groupe est entier
    const s = texte(q), [f, g] = [...s.matchAll(/\\dfrac\{\d+\}\{\d+\}/g)].map((m) => lire(m[0])[0]), autres = entier(s, /Les \$(\d+)\$ autres/);
    return String(seul([...Array(400).keys()].slice(1), (n) => n * f % M === 0 && n * g % M === 0 && n - n * f / M - n * g / M === autres));
  },
  'Défi : la carte de trop': (q) => { // on retire chaque carte, l'une après l'autre
    const cartes = lire(q.statement.match(/\$\$(.*?)\$\$/)[1]), [but] = lire(q.statement.match(/égale à \$(.*?)\$/)[1]);
    if (cartes.length !== 5) throw new Error(`${cartes.length} cartes`);
    return irr(cartes[seul([0, 1, 2, 3, 4], (i) => cartes.reduce((s, x, j) => (j === i ? s : s + x), 0) === but)], M);
  }
};
