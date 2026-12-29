'use strict';
/** 1T1 : chaque réponse est retrouvée d'après le seul énoncé affiché, par une autre voie que le générateur. */
const label = (q) => q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-');
const sans = (q) => q.statement.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
const op = { '<': (a, b) => a < b, '>': (a, b) => a > b, '\\leqslant': (a, b) => a <= b, '\\geqslant': (a, b) => a >= b };
/** Appartenance d'un nombre à un intervalle écrit « [-3 ; 2[ » */
const dans = (s) => { const [, g, a, b, d] = s.match(/([[\]])(-?\d+) ; (-?\d+)([[\]])/); return (n) => (g === '[' ? n >= +a : n > +a) && (d === ']' ? n <= +b : n < +b); };
/** Valeur d'une expression en x écrite en LaTeX simple */
const valeur = (e, x) => {
  let s = e.replace(/\s/g, '').replace(/−/g, '-'), i = 0;
  const somme = () => { let v = 0, g = 1; if (s[i] === '-') { g = -1; i++; } v = g * produit(); while (s[i] === '+' || s[i] === '-') { const h = s[i++] === '+' ? 1 : -1; v += h * produit(); } return v; };
  const produit = () => { let v = 1; while (i < s.length && /[\dx(]/.test(s[i])) v *= puissance(); return v; };
  const puissance = () => { let v; if (s[i] === '(') { i++; v = somme(); i++; } else if (s[i] === 'x') { i++; v = x; } else { const m = s.slice(i).match(/^\d+/)[0]; i += m.length; v = +m; } if (s[i] === '^') { v **= +s[i + 1]; i += 2; } return v; };
  return somme();
};
/** Phrase avec « tous », « aucun »… : vraie ou fausse pour k objets sur 10 */
const phrase = (t) => (k) => (/^(Tous|Toutes)/.test(t) ? k === 10 : /^Aucun/.test(t) ? k === 0 : /^Au moins/.test(t) ? (/ n'est pas /.test(t) ? k < 10 : k > 0) : / n'est pas /.test(t) ? k === 9 : k === 1);
/** Fait et contraire des énigmes en chaîne */
const CONTRAIRES = [['le capteur est mouillé', 'le capteur est sec'], ['l\'alarme sonne', 'l\'alarme ne sonne pas'], ['le tapis est à l\'arrêt', 'le tapis avance'], ['la porte est ouverte', 'la porte est fermée'], ['le coffre est vide', 'le coffre n\'est pas vide'], ['la grille est levée', 'la grille est baissée'], ['le dragon est réveillé', 'le dragon dort'], ['la musique est rapide', 'la musique est lente'],
  ['le disque est plein', 'le disque n\'est pas plein'], ['la sauvegarde échoue', 'la sauvegarde réussit'], ['le voyant est rouge', 'le voyant est vert'], ['un message est envoyé', 'aucun message n\'est envoyé'], ['l\'orage est annoncé', 'l\'orage n\'est pas annoncé'], ['le spectacle est annulé', 'le spectacle a lieu'], ['la billetterie est fermée', 'la billetterie est ouverte'], ['le parking est gratuit', 'le parking est payant']];
const fait = (s) => { const t = s.trim().replace(/^./, (c) => c.toLowerCase()), i = CONTRAIRES.findIndex((c) => c.includes(t)); if (i < 0) throw new Error(`fait inconnu : ${t}`); return [i, CONTRAIRES[i][0] === t]; };

module.exports = {
  'Effectifs lus sur un diagramme de Venn': (q) => {
    const [a, i, b, z] = label(q).match(/\d+/g).map(Number), t = sans(q).split('Combien')[1], gens = [[a, true, false], [i, true, true], [b, false, true], [z, false, false]];
    const f = / mais pas /.test(t) ? (x, y) => x && !y : / seule? /.test(t) ? (x, y) => x !== y : / ou /.test(t) ? (x, y) => x || y : / ne | n'ont pas /.test(t) ? (x) => !x : (x) => x;
    return gens.reduce((s, [n, x, y]) => s + (f(x, y) ? n : 0), 0);
  },
  'Intervalle lu sur une droite graduée': (q) => { const [, a, x, b, y] = label(q).match(/va de (-?\d+), rond (plein|vide), à (-?\d+), rond (plein|vide)/); return `${x === 'plein' ? '[' : ']'}${a};${b}${y === 'plein' ? ']' : '['}`; },
  'Le contraire d\'une phrase': (q) => { const p = phrase(q.statement.match(/affirme : « (.*?) »/)[1]); return q.options.map((t) => [...Array(11)].every((_, k) => phrase(t)(k) !== p(k))); },
  'Exposant d\'un produit et d\'un quotient': (q) => { const [B, a, , b, , c] = q.statement.match(/\$\$([\s\S]*?)\$\$/)[1].match(/-?\d+/g).map(Number); const v = B ** a * B ** b / B ** c; return Math.round(Math.log(v) / Math.log(B)); },
  'Nommer la partie colorée d\'un diagramme': (q) => {
    const d = label(q).split('Parties colorées : ')[1], [x, y] = [...sans(q).matchAll(/\$([A-Z])\$/g)].map((m) => m[1]).filter((u) => u !== 'E').slice(-2);
    const col = (p, r) => (p && r ? /à la fois/.test(d) : p ? d.includes(`dans ${x} seulement`) : r ? d.includes(`dans ${y} seulement`) : /hors des deux/.test(d));
    const lit = (s, p, r) => { const m = s.match(/^\\overline\{(. \\c[au]p .)\}$/); if (m) return !lit(m[1], p, r); const v = (u) => { const w = u.includes(x) ? p : r; return /overline/.test(u) ? !w : w; }, [u, w] = s.split(/ \\c[au]p /); return !w ? v(u) : /\\cap/.test(s) ? v(u) && v(w) : v(u) || v(w); };
    return q.options.map((t) => [[1, 1], [1, 0], [0, 1], [0, 0]].every(([p, r]) => lit(t.replace(/\$/g, ''), !!p, !!r) === col(p, r)));
  },
  'Vraie pour toutes les valeurs, ou pas': (q, o) => o.multi(q, (t) => { const [g, d] = t.replace(/\$/g, '').split(' = '); return [-3, -1, 0, 1, 2, 7].every((x) => valeur(g, x) === valeur(d, x)); }),
  'Appartenance ou inclusion': (q, o) => {
    const liste = (s) => s.match(/\d+/g).map(Number), A = new Set(liste(q.statement.match(/\\\{([^}]*)\\\}/)[1]));
    return o.multi(q, (t) => {
      if (/Card/.test(t)) return +t.match(/= (\d+)/)[1] === A.size;
      const e = /\\\{/.test(t), l = liste(t);
      return /\\subset/.test(t) ? e && l.every((x) => A.has(x)) : !e && A.has(l[0]) === !/\\notin/.test(t);
    });
  },
  'Compter des couples': (q, o) => {
    const N = [...sans(q).matchAll(/\$([\d\\,]+)\$/g)].map((m) => o.num(m[1]));
    if (/Il y a \$/.test(q.statement)) { let n = 0; for (let i = 0; i < N[0]; i++) for (let j = 0; j < N[1]; j++) n++; return n; }
    let k = 0, s = 0; while (s < N[1]) { s += N[0]; k++; } return s === N[1] ? k : NaN;
  },
  'Filtrer un tableau avec ET, OU, NON': (q) => {
    const L = [...q.statement.matchAll(/^\| [^|]* \| \$(-?\d+)\$ \| \$(-?\d+)\$ \|$/gm)].map((m) => [+m[1], +m[2]]), c = q.statement.split('vérifient :')[1], [f, g] = [...c.matchAll(/\$(<|>|\\leqslant|\\geqslant) (\d+)\$/g)].map((m) => (v) => op[m[1]](v, +m[2]));
    if (L.length !== 8) return NaN;
    return L.filter(([x, y]) => { const p = f(x), r = g(y); if (/ET NON/.test(c)) return p && !r; if (/NON/.test(c)) return !p && !r; return /ET/.test(c) ? p && r : p || r; }).length;
  },
  'Le contraire d\'une condition double': (q) => {
    const lire = (t) => { const [[, o1, a], [, o2, b]] = [...t.matchAll(/\$[a-zA-Z] (<|>|\\leqslant|\\geqslant) (\d+)\$/g)], ou = /\$ ou \$/.test(t); return { a: +a, b: +b, f: (x, y) => { const p = op[o1](x, +a), r = op[o2](y, +b); return ou ? p || r : p && r; } }; };
    const d = lire(q.statement), J = [-1, 0, 1].flatMap((i) => [-1, 0, 1].map((j) => [d.a + i, d.b + j]));
    return q.options.map((t) => { const e = lire(t); return J.every(([x, y]) => e.f(x, y) !== d.f(x, y)); });
  },
  'Compter les entiers d\'un ensemble': (q) => {
    const I = dans(q.statement.match(/I = ([^$]*)\$/)[1]), J = dans(q.statement.match(/J = ([^$]*)\$/)[1]), e = q.statement.match(/l'ensemble \$([^$]*)\$/)[1]; let k = 0;
    for (let n = -30; n <= 30; n++) { const p = I(n), r = J(n); if (/cup/.test(e) ? p || r : (/overline\{I/.test(e) ? !p : p) && (/overline\{J/.test(e) ? !r : r)) k++; }
    return k;
  },
  // une information à contrôler : une face cachée possible viole la règle
  'Que faut-il vérifier ?': (q, o) => {
    const c = q.statement.match(/« Si une carte porte (.*?), alors elle porte (.*?) sur l'autre face\. »/);
    if (!c) return o.multi(q, (t) => /tarif réduit|contient du verre|utilise la scie|n'a pas de carte|sans étiquette|sans lunettes/.test(t));
    const est = (p, x) => (/voyelle/.test(p) ? 'AEIOUY'.includes(x) : /consonne/.test(p) ? /[A-Z]/.test(x) && !'AEIOUY'.includes(x) : /impair/.test(p) ? /\d/.test(x) && x % 2 === 1 : /\d/.test(x) && x % 2 === 0);
    const viole = (l, n) => [[l, n], [n, l]].some(([x, y]) => est(c[1], x) && !est(c[2], y));
    return o.multi(q, (t) => { const x = t.match(/« \$(?:\\text\{)?([A-Z]|\d+)\}?\$ »/)[1]; return (/\d/.test(x) ? ['A', 'B'].map((l) => [l, x]) : ['2', '3'].map((n) => [x, n])).some(([l, n]) => viole(l, n)); });
  },
  'Enquête : de qui s\'agit-il ?': (q) => {
    const noms = q.statement.match(/: c'est (.*?)\. Trois/)[1].split(/, | ou /), P = [...q.statement.matchAll(/^- \*\*(.*?)\*\* : « (.*?)\. »/gm)].map((m) => [m[1], m[2]]), v = /est \*\*vraie\*\*/.test(q.statement);
    const dit = ([qui, s], c) => { if (s === 'Ce n\'est pas moi') return c !== qui; const l = s.replace(/^C'est |^Ce n'est pas /, '').split(' ou '); return /^Ce/.test(s) && /pas/.test(s) ? !l.includes(c) : l.includes(c); };
    const ok = noms.filter((c) => P.filter((p) => dit(p, c) === v).length === 1);
    return ok.length === 1 && P.length === 3 ? q.options.map((t) => t === ok[0]) : [];
  },
  'Trois disques à remplir': (q) => {
    const [n, A, B, D, AB, AC, BC, g] = [...q.statement.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]), t = q.statement.split('Combien')[1], un = A + B + D - 2 * (AB + AC + BC) + 3 * g;
    return / aucune? des/.test(t) ? n - (A + B + D - AB - AC - BC + g) : /exactement deux/.test(t) ? AB + AC + BC - 3 * g : /aucune? autre/.test(t) ? A - AB - AC + g : un;
  },
  // on essaie toutes les tailles possibles de la partie commune
  'Le minimum ou le maximum possible': (q) => {
    const [n, a, b] = [...q.statement.matchAll(/\$(\d+)\$/g)].map((m) => +m[1]), P = [];
    for (let c = 0; c <= n; c++) { const x = a - c, y = b - c, z = n - x - y - c; if (x >= 0 && y >= 0 && z >= 0) P.push([c, z]); }
    const t = q.statement.split('nombre possible')[1], j = /les deux/.test(t) ? 0 : 1, l = P.map((p) => p[j]);
    return /\*\*petit\*\*/.test(q.statement) ? Math.min(...l) : Math.max(...l);
  },
  'Le plus petit contre-exemple': (q) => {
    const e = q.statement.match(/le nombre \$([^$]*)\$/)[1].replace(/n/g, 'x'); let n = 0;
    for (;; n++) { const v = valeur(e, n); let d = 0; for (let k = 1; k <= v; k++) if (v % k === 0) d++; if (d !== 2) return n; }
  },
  // toutes les situations compatibles avec les règles et le constat
  'Enchaîner des règles': (q, o) => {
    const R = [...q.statement.matchAll(/^- Si (.*?), alors (.*?)\.$/gm)].map((m) => [fait(m[1]), fait(m[2])]), c = fait(q.statement.match(/On constate : \*\*(.*?)\*\*/)[1]), V = [...new Set(R.flat().map((x) => x[0]))];
    const M = [...Array(2 ** V.length)].map((_, k) => Object.fromEntries(V.map((v, i) => [v, !!(k >> i & 1)]))).filter((m) => m[c[0]] === c[1] && R.every(([p, r]) => m[p[0]] !== p[1] || m[r[0]] === r[1]));
    return o.multi(q, (t) => { const [v, b] = fait(t.replace(/\.$/, '')); return M.every((m) => m[v] === b); });
  }
};
