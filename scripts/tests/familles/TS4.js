'use strict';
/**
 * TS4 : chaque réponse est retrouvée d'après le seul énoncé affiché, en exécutant les programmes qu'il contient.
 * L'interprète ci-dessous est celui de 1S3 ; il suit les règles de Python, et toute écriture inconnue l'arrête.
 */

// ---------------------------------------------------------------- interprète Python
class Reel { constructor(v) { this.v = v; } }
const brut = (x) => (x instanceof Reel ? x.v : x === true ? 1 : x === false ? 0 : x);
const erreur = (t) => { throw new Error(t); };
const nombre = (x) => { const v = brut(x); return typeof v === 'number' ? v : erreur('TypeError'); };
const vrai = (x) => (Array.isArray(x) || typeof x === 'string' ? x.length > 0 : brut(x) !== 0);
const ecrit = (x, dedans) => (x instanceof Reel ? (Number.isInteger(x.v) ? `${x.v}.0` : String(x.v)) : x === true ? 'True' : x === false ? 'False' : Array.isArray(x) ? `[${x.map((y) => ecrit(y, true)).join(', ')}]` : typeof x === 'string' && dedans ? `'${x}'` : x === null || x === undefined ? 'None' : String(x));
const calcul = (op, a, b) => {
  if (op === '+' && typeof a === 'string' && typeof b === 'string') return a + b;
  if (op === '+' && Array.isArray(a) && Array.isArray(b)) return a.concat(b);
  const x = nombre(a), y = nombre(b), reel = a instanceof Reel || b instanceof Reel || op === '/' || (op === '**' && y < 0);
  if (/[/%]/.test(op) && !y) erreur('ZeroDivisionError');
  const r = { '+': () => x + y, '-': () => x - y, '*': () => x * y, '/': () => x / y, '//': () => Math.floor(x / y), '%': () => x - y * Math.floor(x / y), '**': () => x ** y }[op]();
  return reel ? new Reel(r) : r;
};
const egal = (a, b) => (Array.isArray(a) && Array.isArray(b) ? a.length === b.length && a.every((x, i) => egal(x, b[i])) : brut(a) === brut(b));
const compare = (op, a, b) => {
  if (op === '==') return egal(a, b);
  if (op === '!=') return !egal(a, b);
  const x = brut(a), y = brut(b);
  if (typeof x !== typeof y || typeof x === 'object') erreur('TypeError');
  return { '<': x < y, '>': x > y, '<=': x <= y, '>=': x >= y }[op];
};
const place = (l, i) => { if (!Array.isArray(l) || !Number.isInteger(i)) erreur('TypeError'); const k = i < 0 ? i + l.length : i; if (k < 0 || k >= l.length) erreur('IndexError'); return k; };
const JETON = /\s*(\d+\.\d+|\d+|[A-Za-z_]\w*|'[^']*'|"[^"]*"|\*\*|\/\/|[<>=!]=|[-+*/%<>()[\],.=:])/y;
const jetons = (s) => { const out = []; let i = 0; const t = s.trimEnd(); while (i < t.length) { JETON.lastIndex = i; const m = JETON.exec(t); if (!m) erreur('Python non lu : ' + s); out.push(m[1]); i = JETON.lastIndex; } return out; };

/** Une expression devient une fonction de l'environnement */
function expression(tk) {
  let i = 0;
  const vu = (x) => (tk[i] === x ? (i++, true) : false), attend = (x) => { if (!vu(x)) erreur(`SyntaxError : ${x} attendu dans ${tk.join(' ')}`); };
  const suite = (fin) => { const l = []; if (vu(fin)) return l; do l.push(ou()); while (vu(',')); attend(fin); return l; };
  const atome = () => {
    const t = tk[i++];
    if (t === undefined) return erreur('SyntaxError : fin de ligne');
    if (/^\d+\.\d+$/.test(t)) return () => new Reel(+t);
    if (/^\d+$/.test(t)) return () => +t;
    if (/^['"]/.test(t)) return () => t.slice(1, -1);
    if (t === '(') { const e = ou(); attend(')'); return e; }
    if (t === '[') {
      if (vu(']')) return () => [];
      const e = ou();
      if (vu('for')) { const x = tk[i++]; attend('in'); const l = ou(), c = vu('if') ? ou() : () => true; attend(']'); return (v) => { const w = Object.create(v); return l(v).filter((y) => { w[x] = y; return vrai(c(w)); }).map((y) => { w[x] = y; return e(w); }); }; }
      const r = [e]; while (vu(',')) r.push(ou()); attend(']'); return (v) => r.map((f) => f(v));
    }
    if (/^(?:True|False)$/.test(t)) return () => t === 'True';
    if (!/^[A-Za-z_]\w*$/.test(t) || /^(?:for|in|if|else|while|and|or|not|def|return)$/.test(t)) return erreur('SyntaxError : ' + tk.join(' '));
    return (v) => (t in v ? v[t] : erreur('NameError : ' + t));
  };
  const appel = () => {
    let e = atome();
    for (;;) {
      const f = e;
      if (vu('(')) { const a = suite(')'); e = (v) => { const g = f(v); return typeof g === 'function' ? g(...a.map((x) => x(v))) : erreur('TypeError : appel'); }; } else if (vu('[')) { const k = ou(); attend(']'); e = (v) => { const l = f(v); return l[place(l, brut(k(v)))]; }; } else if (vu('.')) {
        const m = tk[i++]; attend('('); const a = suite(')');
        e = (v) => {
          const l = f(v), p = a.map((x) => x(v)); if (!Array.isArray(l)) erreur('AttributeError');
          if (m === 'append' && p.length === 1) { l.push(p[0]); return null; }
          if (m === 'insert' && p.length === 2) { const k = brut(p[0]); l.splice(k < 0 ? Math.max(0, k + l.length) : k, 0, p[1]); return null; }
          if (m === 'pop' && p.length < 2) return l.splice(place(l, p.length ? brut(p[0]) : -1), 1)[0];
          if (m === 'remove' && p.length === 1) { const k = l.findIndex((x) => egal(x, p[0])); if (k < 0) erreur('ValueError'); l.splice(k, 1); return null; }
          return erreur('AttributeError : ' + m);
        };
      } else return e;
    }
  };
  const puissance = () => { const a = appel(); if (!vu('**')) return a; const b = oppose(); return (v) => calcul('**', a(v), b(v)); };
  const oppose = () => { if (!vu('-')) return puissance(); const a = oppose(); return (v) => calcul('*', -1, a(v)); };
  const gauche = (plus, ops) => () => { let a = plus(); while (ops.includes(tk[i])) { const op = tk[i++], x = a, b = plus(); a = (v) => calcul(op, x(v), b(v)); } return a; };
  const produit = gauche(oppose, ['*', '/', '//', '%']), somme = gauche(produit, ['+', '-']);
  const relation = () => { const a = somme(), l = []; while (/^(?:[<>=!]=|<|>)$/.test(tk[i] || '')) l.push([tk[i++], somme()]); return l.length ? (v) => { let x = a(v); for (const [op, f] of l) { const y = f(v); if (!compare(op, x, y)) return false; x = y; } return true; } : a; };
  const non = () => { if (!vu('not')) return relation(); const a = non(); return (v) => !vrai(a(v)); };
  const et = () => { let a = non(); while (vu('and')) { const x = a, b = non(); a = (v) => { const y = x(v); return vrai(y) ? b(v) : y; }; } return a; };
  const ou = () => { let a = et(); while (vu('or')) { const x = a, b = et(); a = (v) => { const y = x(v); return vrai(y) ? y : b(v); }; } return a; };
  const l = [ou()]; while (vu(',')) l.push(ou());
  if (i !== tk.length) erreur('SyntaxError : ' + tk.join(' '));
  return l.length > 1 ? (v) => l.map((f) => f(v)) : l[0];
}

/** Exécute un programme : { sortie: lignes affichées, v: variables } ; hasard(a, b) : remplace randint */
function executer(texte, hasard) {
  // une liste écrite sur plusieurs lignes
  const joint = texte.replace(/\[[^[\]]*\]/g, (m) => m.replace(/\s*\n\s*/g, ' '));
  const L = joint.split('\n').filter((l) => l.trim()).map((l) => ({ d: l.length - l.trimStart().length, t: l.trim(), tk: jetons(l) })), sortie = [], v = Object.create(null);
  let pas = 0;
  v.len = (l) => (Array.isArray(l) || typeof l === 'string' ? l.length : erreur('TypeError'));
  v.int = (x) => (typeof x === 'string' ? (/^-?\d+$/.test(x) ? +x : erreur('ValueError')) : Math.trunc(nombre(x)));
  v.str = (x) => ecrit(x);
  v.range = (a, b, p = 1) => { const [x, y] = b === undefined ? [0, a] : [a, b]; if (![x, y, p].every(Number.isInteger) || !p) erreur('TypeError : range'); const l = []; for (let k = x; p > 0 ? k < y : k > y; k += p) l.push(k); return l; };
  v.sum = (l) => l.reduce((a, b) => calcul('+', a, b), 0);
  v.max = (l) => l.reduce((a, b) => (compare('>', b, a) ? b : a));
  v.print = (...a) => { sortie.push(a.map((x) => ecrit(x)).join(' ')); return null; };
  const bloc = (i, d) => { // lignes i, i + 1… de décalage d : liste d'instructions, puis rang de la ligne suivante
    const out = [];
    while (i < L.length && L[i].d >= d) {
      const { d: e, t, tk } = L[i];
      if (e !== d) erreur('IndentationError : ' + t);
      if (tk[tk.length - 1] === ':') {
        if (!L[i + 1] || L[i + 1].d !== d + 4) erreur('IndentationError après : ' + t);
        const [corps, suivant] = bloc(i + 1, d + 4), mot = tk[0], dit = tk.slice(1, -1); i = suivant;
        if (mot === 'if') { const cas = [[expression(dit), corps]]; while (i < L.length && L[i].d === d && /^(?:elif|else)$/.test(L[i].tk[0])) { const c = L[i].tk[0] === 'else' ? () => true : expression(L[i].tk.slice(1, -1)), [b, s] = bloc(i + 1, d + 4); cas.push([c, b]); i = s; } out.push((w) => { const k = cas.find(([c]) => vrai(c(w))); return k ? suivre(k[1], w) : undefined; }); } else if (mot === 'while') { const c = expression(dit); out.push((w) => { while (vrai(c(w))) { const r = suivre(corps, w); if (r) return r; } return undefined; }); } else if (mot === 'for' && dit[1] === 'in') { const l = expression(dit.slice(2)); out.push((w) => { let x = l(w); if (typeof x === 'string') x = [...x]; if (!Array.isArray(x)) erreur('TypeError : boucle'); for (const y of x) { w[dit[0]] = y; const r = suivre(corps, w); if (r) return r; } return undefined; }); } else if (mot === 'def') { const p = dit.slice(2, -1).filter((x) => x !== ','); out.push((w) => { w[dit[0]] = (...a) => { if (a.length !== p.length) erreur('TypeError : nombre d\'entrées'); const z = Object.create(w); p.forEach((x, k) => { z[x] = a[k]; }); const r = suivre(corps, z); return r ? r[0] : null; }; }); } else erreur('SyntaxError : ' + t);
        continue;
      }
      i++;
      if (t === 'from random import random') { out.push((w) => { w.random = () => (hasard ? hasard() : new Reel(Math.random())); }); continue; }
      if (t === 'from random import randint') { out.push((w) => { w.randint = (a, b) => (hasard ? hasard(a, b) : a + Math.floor(Math.random() * (b - a + 1))); }); continue; }
      if (tk[0] === 'return') { const e2 = expression(tk.slice(1)); out.push((w) => [e2(w)]); continue; }
      if (tk[0] === 'del') { const e2 = expression(tk.slice(3, -1)); out.push((w) => { const l = w[tk[1]]; l.splice(place(l, brut(e2(w))), 1); }); continue; }
      const k = tk.indexOf('=');
      if (k < 0) { const e2 = expression(tk); out.push((w) => { e2(w); }); continue; }
      const valeur = expression(tk.slice(k + 1)), g = tk.slice(0, k);
      if (g.length === 1 && /^[A-Za-z_]\w*$/.test(g[0])) out.push((w) => { w[g[0]] = valeur(w); });
      else if (g[1] === ',' && g.every((x, j) => (j % 2 ? x === ',' : /^[A-Za-z_]\w*$/.test(x)))) out.push((w) => { const x = valeur(w); g.filter((_, j) => j % 2 === 0).forEach((n, j) => { w[n] = x[j]; }); });
      else if (g[1] === '[' && g[g.length - 1] === ']') { const r = expression(g.slice(2, -1)); out.push((w) => { const l = w[g[0]] || erreur('NameError'); l[place(l, brut(r(w)))] = valeur(w); }); } else erreur('SyntaxError : ' + t);
    }
    return [out, i];
  };
  const suivre = (l, w) => { for (const f of l) { if (++pas > 60000) erreur('boucle sans fin'); const r = f(w); if (r) return r; } return undefined; };
  const [tout, fin] = bloc(0, 0);
  if (fin !== L.length) erreur('IndentationError');
  if (suivre(tout, v)) erreur('return hors d\'une fonction');
  return { sortie, v };
}

// ---------------------------------------------------------------- lecture de l'énoncé
/** Programme de l'énoncé ; une ligne de plus de 36 signes est refusée : sa fin serait cachée sur un téléphone */
const programme = (q) => { const m = q.statement.match(/```python\n([\s\S]*?)\n```/); if (!m) erreur('programme absent'); const long = m[1].split('\n').find((x) => x.length > 36); return long ? erreur('ligne trop longue : ' + long) : m[1]; };
const affiche = (texte, hasard) => { const s = executer(texte, hasard).sortie; return s.length === 1 ? Number(s[0]) : erreur(`${s.length} affichages`); };
const essai = (texte) => { try { return executer(texte).sortie.join('/'); } catch (e) { return /boucle sans fin/.test(e.message) ? 'sans fin' : 'refus'; } };
const code = (t) => [...t.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
const num = (t) => Number(t.replace(/\\,/g, '').replace('{,}', '.'));
const nombres = (t) => [...t.matchAll(/\$(-?\d[\d\\,{}]*)\$/g)].map((m) => num(m[1]));
const fraction = (x) => { for (let d = 1; d < 13; d++) { const n = Math.round(x * d); if (Math.abs(x - n / d) < 1e-3) return d === 1 ? String(n) : `${n}/${d}`; } return erreur('fraction introuvable : ' + x); };
/** Premier entier qui, écrit à la place des pointillés, donne le résultat voulu */
const cherche = (p, bon) => { for (let k = 0; k < 400; k++) { let r; try { r = executer(p.replace('...', String(k))); } catch (e) { continue; } if (bon(r)) return k; } return erreur('aucun entier ne convient'); };

module.exports = {
  'Suivre une liste modifiée pas à pas': (q) => affiche(programme(q)),
  // on essaie les bornes une par une
  'Choisir la borne d\'un range': (q) => {
    const p = programme(q), n = nombres(q.statement);
    if (/additionner/.test(q.statement)) { let s = 0; for (let k = n[0]; k <= n[1]; k++) s += k; return cherche(p, (r) => Number(r.sortie[0]) === s); }
    if (/tours/.test(q.statement)) return cherche(p, (r) => r.sortie.length === n[0] && Number(r.sortie[0]) === n[1]);
    if (/suite/.test(q.statement)) { const d = Number(q.statement.match(/\$u_\{(\d+)\}\$/)[1]); return cherche(p, (r) => r.v.L.length === d + 1); }
    const L = executer(p.split('\n')[0]).v.L; return cherche(p, (r) => r.sortie.length === L.length);
  },
  // la description donne la case où la courbe coupe l'axe : on cherche l'intervalle d'amplitude 2 qui la contient
  'Deux étapes de dichotomie sur une courbe': (q) => {
    const l = q.statement.match(/aria-label="([^"]*)"/)[1].replace(/−/g, '-'), [, a, b] = l.match(/intervalle de (-?\d+) à (-?\d+)/).map(Number), [, u, v] = l.match(/entre (-?\d+) et (-?\d+)/).map(Number);
    for (let x = a; x < b; x += (b - a) / 4) if (x <= u && v <= x + (b - a) / 4) return `[${x};${x + (b - a) / 4}]`;
    return erreur('intervalle introuvable');
  },
  // chaque condition est essayée sur 1000 valeurs régulières de random(), ou sur les 20 entiers
  'Simuler un événement de probabilité donnée': (q) => {
    const p = num(q.statement.match(/probabilité \$([\d{},]+)\$/)[1]);
    return q.options.map((c) => { const N = /randint/.test(c) ? 20 : 1000; let k = 0, i = 0; executer(`for z in range(${N}):\n    if ${code(c)[0]}:\n        print(1)`.replace(/random\(\)|randint\(1, 20\)/, 'randint(1, 20)').replace(/^/, 'from random import randint\n'), () => { i++; return N === 20 ? i : new Reel((i - 0.5) / N); }).sortie.forEach(() => { k++; }); return Math.abs(k / N - p) < 1e-9; });
  },
  // le bon rang est compté à part, puis chaque ligne est essayée
  'Traduire « au moins » dans un while': (q) => {
    const p = programme(q), [, but, S0] = q.statement.match(/\*\*(au moins|plus de|au plus|moins de)\*\* \$([^$]+)\$/), S = num(S0), v = executer(p.split('\n')[0]).v, e = p.match(/ {4}u = (.*)/)[1]; let n = 0;
    const ok = (u) => ({ 'au moins': u >= S, 'plus de': u > S, 'au plus': u <= S, 'moins de': u < S }[but]);
    while (!ok(brut(v.u))) { v.u = brut(executer(`u = ${brut(v.u)}\nu = ${e}`).v.u); n++; }
    return q.options.map((c) => essai(p.replace('while .....:', code(c)[0])) === String(n));
  },
  'Supprimer pendant le parcours': (q) => affiche(programme(q)),
  // les points de la figure sont comptés un par un, avec la frontière dessinée
  'Compter des points pour estimer une aire': (q, o) => {
    const s = q.statement, B = s.match(/<polygon[^>]* points="([^"]*)"/)[1].trim().split(/\s+/).map((c) => c.split(',').map(Number)), P = [...s.matchAll(/<circle[^>]*>/g)].map(([c]) => [Number(c.match(/cx="([^"]*)"/)[1]), Number(c.match(/cy="([^"]*)"/)[1])]);
    const dans = ([x, y]) => B.reduce((d, [x1, y1], i) => { const [x2, y2] = B[(i + 1) % B.length]; return (y1 > y) !== (y2 > y) && x < x1 + (y - y1) * (x2 - x1) / (y2 - y1) ? !d : d; }, false);
    const [, X, H] = o.grab(s, /mesure \$(\d+)\$ m sur \$(\d+)\$ m/).map(Number), c = P.filter(dans).length;
    if (!s.includes(`: ${c} dans la zone coloriée et ${P.length - c} en dehors`)) erreur('description fausse');
    return Math.round(X * H * c / P.length * 1e4) / 1e4;
  },
  // terme calculé directement, puis chaque choix est exécuté
  'Compléter une affectation simultanée': (q) => {
    const s = q.statement, [, u0, u1] = s.match(/u_0 = (-?\d+)\$, \$u_1 = (-?\d+)/).map(Number), [, p, sg, r] = s.match(/u_\{n\+2\} = (\d*)u_\{n\+1\} ([+-]) (\d*)u_n/), N = Number(s.match(/afficher \$u_\{(\d+)\}/)[1]), U = [u0, u1];
    while (U.length <= N) U.push(Number(p || 1) * U[U.length - 1] + (sg === '-' ? -1 : 1) * Number(r || 1) * U[U.length - 2]);
    return q.options.map((c) => essai(programme(q).replace('.....', code(c)[0])) === String(U[N]));
  },
  // on applique chaque changement et on compare au résultat attendu, trouvé sans le programme
  'Réparer un programme en changeant une ligne': (q) => {
    const p = programme(q), s = q.statement, L = p.match(/T = \[(.*)\]/), T = L && L[1].split(',').map(Number); let bon;
    if (/encadrement/.test(s)) { const [, k, e] = s.match(/sqrt\{(\d+)\}\$, d'amplitude au plus \$([^$]+)\$/), x = Math.sqrt(Number(k)); bon = (t) => { const [a, b] = t.split(' ').map(Number); return a <= x && x <= b && b - a <= num(e) && b - a > num(e) / 2; }; }
    else if (T) { const r = /plus haute/.test(s) ? Math.max(...T) : /plus petit/.test(s) ? Math.min(...T) : T.filter((x) => x > Number(s.match(/dépassent \$(\d+)\$/)[1])).length; bon = (t) => t === String(r); }
    else { const S = num(s.match(/au moins \$([^$]+)\$/)[1]), u0 = nombres(s)[0], [, pc, h] = s.match(/augmente de \$(\d+)\\,\\%\$, puis de \$(\d+)\$/).map(Number); let u = u0, n = 0; while (u < S) { u = u * (100 + pc) / 100 + h; n++; } bon = (t) => t === String(n); }
    if (bon(essai(p))) erreur('le programme affiché est déjà juste');
    return q.options.map((c) => { const [x, y] = code(c), l = p.split('\n'), i = l.findIndex((z) => z.trim() === x); if (i < 0) erreur('ligne absente : ' + x); l[i] = l[i].replace(x, () => y); return bon(essai(l.join('\n'))); });
  },
  // pire des cas, calculé de proche en proche
  'Une recherche par moitiés': (q, o) => {
    const pire = [0, 0]; for (let k = 2; k < 1100; k++) pire[k] = 1 + pire[Math.ceil(k / 2)];
    if (/plus grand nombre/.test(q.statement)) { const n = Number(o.grab(q.statement, /pour que \$(\d+)\$/)[1]); let k = 1; while (pire[k + 1] <= n) k++; return k; }
    return pire[nombres(q.statement)[0]];
  },
  'Rendre une simulation plus précise': (q) => {
    const [n, e, x] = nombres(q.statement);
    if (/Quel est l'écart/.test(q.statement)) return Math.round(e * Math.sqrt(n) / Math.sqrt(x) * 1e8) / 1e8;
    return Math.round((e * Math.sqrt(n) / x) ** 2);
  },
  // aire du domaine : somme des longueurs verticales où la condition est vraie, colonne par colonne
  'Quelle aire ce programme estime-t-il ?': (q) => {
    const p = programme(q), X = Number(p.match(/x = (\d+) \*/)[1]), Y = Number(p.match(/y = (\d+) \*/)[1]), S = Number(p.match(/print\((\d+) \*/)[1]), c = p.match(/if (.*):/)[1], N = 20000; let A = 0;
    const val = (t, x) => { const m = t.match(/^(?:(\d+) \* )?x$/); return t === 'x ** 2' ? x * x : m ? Number(m[1] || 1) * x : Number(t); };
    for (let i = 0; i < N; i++) {
      const x = (i + 0.5) * X / N, d = c.match(/^(\d+) <= d <= (\d+)$/), l = c.match(/^(.+) <= y <= (.+)$/), g = c.match(/^y >= (.+)$/); let [u, v] = [0, 0];
      if (d) [u, v] = [Math.sqrt(Math.max(0, d[1] - x * x)), Math.sqrt(Math.max(0, d[2] - x * x))]; else if (l) [u, v] = [val(l[1], x), val(l[2], x)]; else if (g) [u, v] = [val(g[1], x), Y]; else erreur('condition non lue');
      A += Math.max(0, Math.min(v, Y) - Math.max(u, 0)) * X / N;
    }
    A *= S / (X * Y);
    if (/d = x/.test(p)) { const [n, d = '1'] = fraction(A / Math.PI).split('/'); return `${n === '1' ? '' : n}π${d === '1' ? '' : `/${d}`}`; }
    return fraction(A);
  },
  // moyenne exacte de gain() sur 1000 valeurs régulières de random()
  'Régler un jeu pour qu\'il soit équitable': (q) => {
    const p = programme(q), moy = (t) => { let i = 0; return affiche(`from random import random\n${t}\ns = 0\nfor z in range(1000):\n    s = s + gain()\nprint(s / 1000)`, () => new Reel((i++ + 0.5) / 1000)); };
    if (!p.includes('...')) return Math.round(moy(p) * 1e6) / 1e6;
    const prix = num(q.statement.match(/coûte \$([^$]+)\$/)[1]); let g = 0; while (Math.abs(moy(p.replace('...', String(g))) - prix) > 1e-6) if (++g > 200) erreur('gros lot introuvable'); return g;
  },
  'Quand l\'une rattrape l\'autre': (q) => affiche(programme(q)),
  'Compter les tours de boucles imbriquées': (q) => {
    const p = programme(q), v = q.statement.match(/Le programme affiche \$([^$]+)\$/);
    if (!v) return affiche(p);
    let n = 1; while (affiche(`n = ${n}\n${p}`) !== num(v[1])) if (++n > 60) erreur('n introuvable'); return n;
  }
};
