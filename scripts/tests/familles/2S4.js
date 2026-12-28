'use strict';
/**
 * 2S4 : chaque réponse est retrouvée d'après le seul énoncé affiché, en exécutant les programmes qu'il contient.
 * L'interprète ci-dessous (celui de 1T2, avec range à trois nombres, int, str et randint) suit les règles de Python ;
 * toute écriture inconnue l'arrête.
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
  const L = texte.split('\n').filter((l) => l.trim()).map((l) => ({ d: l.length - l.trimStart().length, t: l.trim(), tk: jetons(l) })), sortie = [], v = Object.create(null);
  let pas = 0;
  v.len = (l) => (Array.isArray(l) || typeof l === 'string' ? l.length : erreur('TypeError'));
  v.int = (x) => (typeof x === 'string' ? (/^-?\d+$/.test(x) ? +x : erreur('ValueError')) : Math.trunc(nombre(x)));
  v.str = (x) => ecrit(x);
  v.range = (a, b, p = 1) => { const [x, y] = b === undefined ? [0, a] : [a, b]; if (![x, y, p].every(Number.isInteger) || !p) erreur('TypeError : range'); const l = []; for (let k = x; p > 0 ? k < y : k > y; k += p) l.push(k); return l; };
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
      if (t === 'from random import randint') { out.push((w) => { w.randint = (a, b) => (hasard ? hasard(a, b) : a + Math.floor(Math.random() * (b - a + 1))); }); continue; }
      if (tk[0] === 'return') { const e2 = expression(tk.slice(1)); out.push((w) => [e2(w)]); continue; }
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
/** Programmes de l'énoncé ; une ligne de plus de 36 signes est refusée : sa fin serait cachée sur un téléphone */
const programmes = (s) => { const l = [...s.matchAll(/```python\n([\s\S]*?)\n```/g)].map((m) => m[1]), long = l.join('\n').split('\n').find((x) => x.length > 36); return long ? erreur('ligne trop longue : ' + long) : l.length ? l : erreur('programme absent'); };
const affiche = (texte) => { const s = executer(texte).sortie; if (s.length !== 1) erreur(`${s.length} affichages`); return Number(s[0]); };
const codes = (s) => [...s.replace(/```[\s\S]*?```/g, '').matchAll(/`([^`]+)`/g)].map((m) => m[1]);
/** Résultat d'un programme, ou « refus » si Python s'arrête sur une erreur ou ne s'arrête pas */
const essai = (texte) => { try { return executer(texte).sortie.join('/'); } catch (e) { return 'refus'; } };
const nombres = (s) => (s.replace(/\\,/g, '').match(/-?\d+/g) || []).map(Number);
/** Une ligne en langage naturel devient une ligne Python */
const traduit = (l) => {
  const d = l.match(/^ */)[0], t = l.trim().replace(/−/g, '-'), e = (x) => x.replace(/×/g, '*').replace(/²/g, ' ** 2');
  let m;
  if ((m = t.match(/^(\w) ← (.*)$/))) return `${d}${m[1]} = ${e(m[2])}`;
  if ((m = t.match(/^Afficher (\w)$/))) return `${d}print(${m[1]})`;
  if ((m = t.match(/^Pour i allant de (\d+) à (\d+)/))) return `${d}for i in range(${m[1]}, ${m[2]} + 1):`;
  if ((m = t.match(/^(Tant que|Si) u ([<≤>≥]) (\d+)/))) return `${d}${m[1] === 'Si' ? 'if' : 'while'} u ${{ '≤': '<=', '≥': '>=' }[m[2]] || m[2]} ${m[3]}:`;
  if ((m = t.match(/^Répéter (\d+) fois/))) return `${d}for z in range(${m[1]}):`;
  if ((m = t.match(/^Si i est multiple de (\d+)/))) return `${d}if ${m[1]} * (i // ${m[1]}) == i:`;
  if ((m = t.match(/^Si i n'est pas multiple de (\d+)/))) return `${d}if ${m[1]} * (i // ${m[1]}) < i:`;
  if ((m = t.match(/^Si i est diviseur de (\d+)/))) return `${d}if i * (${m[1]} // i) == ${m[1]}:`;
  if ((m = t.match(/^Si i est égal à (\d+)/))) return `${d}if i == ${m[1]}:`;
  if ((m = t.match(/^Si i est plus petit que (\d+)/))) return `${d}if i < ${m[1]}:`;
  return erreur('langage naturel non lu : ' + l);
};
/** Résultat attendu d'une formule, trouvé sans elle : par comptage ou par une autre écriture */
const compter = (n, f) => { let c = 0; for (let i = 1; i <= n; i++) if (f(i)) c++; return c; };
const FORMULES = [
  [/taxi/, ({ a, p, d }) => { let s = a; for (let i = 0; i < d; i++) s += p; return s; }], [/périmètre/, ({ L, l }) => L + l + L + l], [/moyenne\./, ({ a, b, c }) => a / 3 + b / 3 + c / 3],
  [/cahiers/, ({ n, p }) => { let r = 20; for (let i = 0; i < n; i++) r -= p; return r; }], [/triangle/, ({ b, h }) => (b / 2) * h], [/film/, ({ h, m }) => compter(60 * h + m, () => true)],
  [/œufs/, ({ n }, s) => { const c = nombres(s)[0]; return compter(n, (i) => i % c === 0); }], [/cartes/, ({ n }, s) => { const c = nombres(s)[0]; while (n >= c) n -= c; return n; }],
  [/cube/, ({ a }) => a * a * a], [/vitesse/, ({ d, t }) => { let v = 0; while (v * t < d) v++; return v; }]
];
/** Ce que doit renvoyer chaque fonction, d'après la phrase de l'énoncé */
const BUTS = [
  [/`prix\(age\)`/, (s, [x]) => { const [K, p] = s.match(/avant \$(\d+)\$ ans, et \$(\d+)\$/).slice(1).map(Number); return x >= K ? p : 0; }],
  [/`maxi/, (s, x) => x.slice().sort((a, b) => b - a)[0]], [/exactement deux chiffres/, (s, [x]) => String(x).length === 2],
  [/bissextile/, (s, [x]) => new Date(Date.UTC(x, 1, 29)).getUTCMonth() === 1], [/multiple de \$6\$/, (s, [x]) => Number.isInteger(x / 6)], [/`dist/, (s, [a, b]) => Math.max(a, b) - Math.min(a, b)]
];

module.exports = {
  'Compléter un tableau d\'exécution': (q) => {
    const L = q.statement.split('\n').filter((l) => /^\| \d\./.test(l)).map((l) => l.slice(1, -1).split('|').map((c) => c.trim())), i = L.findIndex((l) => l.includes('$\\mathbf{?}$'));
    return executer(L.slice(0, i + 1).map((l) => codes(l[0])[0]).join('\n')).v['ab'[L[i].indexOf('$\\mathbf{?}$') - 1]];
  },
  'Suivre un organigramme': (q) => {
    const m = q.statement.match(/aria-label="Organigramme\. Départ : (.*?)\. Test : (.*?)\. Si le test est vrai : (.*?)\. Si le test est faux : (.*?)\. Ensuite, dans les deux cas : (.*?)\."/).slice(1).map((x) => x.replace(/−/g, '-'));
    const test = m[1].replace('plus petit que', '<').replace('supérieur ou égal à', '>=').replace('modulo', '%').replace('égal à', '==');
    return affiche([m[0], `if ${test}:`, `    ${m[2]}`, 'else:', `    ${m[3]}`, ...m[4].split(', puis ')].join('\n'));
  },
  'Écrire une formule avec des variables': (q) => {
    const [avant, apres] = q.statement.split('Par exemple'), v = {}, f = FORMULES.find(([re]) => re.test(avant))[1];
    codes(apres).forEach((c) => { const [n, x] = c.split(' = '); v[n] = +x; });
    const juste = f({ ...v }, avant), dit = +apres.match(/trouver \$([\d\\,]+)\$/)[1].replace(/\\,/g, '');
    if (Math.abs(juste - dit) > 1e-9) erreur(`exemple faux : ${dit} au lieu de ${juste}`);
    const x = avant.match(/ranger dans `(\w+)`/)[1], tete = Object.entries(v).map(([n, y]) => `${n} = ${y}`).join('\n');
    return q.options.map((o) => Math.abs(Number(essai(`${tete}\n${codes(o)[0]}\nprint(${x})`)) - juste) < 1e-9);
  },
  'Reconnaître une boucle d\'après son affichage': (q) => { const L = nombres(q.statement.match(/les nombres (.*?)\.\n/)[1]).join('/'), [p] = programmes(q.statement); return q.options.map((o) => essai(p.replace('___', codes(o)[0])) === L); },
  'Retrouver la valeur de départ': (q) => { const [p] = programmes(q.statement), r = +q.statement.match(/affiche \$(\d+)\$/)[1], l = []; for (let x = -50; x <= 200; x++) if (affiche(p.replace('___', x)) === r) l.push(x); return l.length === 1 ? l[0] : erreur('plusieurs départs'); },
  'Compter les lignes affichées': (q) => executer(programmes(q.statement)[0]).sortie.length,
  'Juger une boucle while': (q, o) => {
    const [p] = programmes(q.statement), base = executer(p), s = p.match(/while u < (\d+)/)[1], depart = p.replace(/^u = \d+/, `u = ${s}`);
    return o.multi(q, (t) => {
      const k = nombres(t.replace(/`[^`]*`/g, ''))[0], c = codes(t);
      if (/La boucle fait/.test(t)) return base.v.n === k;
      if (/À la fin/.test(t)) return base.v.u === k;
      if (/Sans la ligne/.test(t)) return essai(p.replace(`    ${c[0]}\n`, '')) === 'refus';
      if (/afficherait le même/.test(t)) return essai(p.replace(/while .*:/, c[0])) === base.sortie[0];
      if (/afficherait \$0\$/.test(t)) return affiche(depart) === 0;
      if (/ferait un tour/.test(t)) return executer(depart).v.n === 1;
      return erreur('affirmation non lue : ' + t);
    });
  },
  'Du langage naturel à Python': (q) => {
    const blocs = [...q.statement.matchAll(/```(\w+)\n([\s\S]*?)\n```/g)].map((m) => [m[1], m[2]]), enPy = ([l, t]) => (l === 'python' ? t : t.split('\n').map((x) => (/___/.test(x) ? x : traduit(x))).join('\n'));
    if (blocs.some(([, t]) => t.split('\n').some((l) => l.length > 36))) erreur('ligne trop longue');
    const but = essai(enPy(blocs[0]));
    return q.options.map((o) => essai(enPy(blocs[1]).replace('___', blocs[1][0] === 'python' ? codes(o)[0] : traduit(o.replace(/[«»]/g, '').trim()))) === but);
  },
  'Répartir avec des quotients et des restes': (q) => {
    const r = affiche(programmes(q.statement)[0]), s = q.statement.split('```')[0], [n, ...D] = nombres(s), P = D.length === 2 ? [...D, 1] : D; let k = 0, x = n;
    while (x > 0) { x -= P.find((d) => d <= x); k++; }
    return k === r ? r : erreur('le programme ne donne pas le nombre annoncé');
  },
  'Retrouver le seuil d\'une boucle': (q) => { const [p] = programmes(q.statement), n = +q.statement.match(/affiche \$(\d+)\$/)[1], l = []; for (let S = 1; S <= 1100; S++) if (affiche(p.replace('S:', `${S}:`)) === n) l.push(S); return /plus grande valeur/.test(q.statement) ? l[l.length - 1] : l[0]; },
  'Une fonction qui tire au hasard': (q) => {
    const p = programmes(q.statement)[0] + '\nprint(jeu())', V = new Set();
    for (let a = 1; a <= 12; a++) for (let b = 1; b <= 12; b++) { const l = [a, b]; let i = 0, bon = true; const r = executer(p, (x, y) => { const z = l[i++]; if (z < x || z > y) bon = false; return z; }).sortie[0]; if (bon) V.add(+r); }
    return /Combien/.test(q.statement) ? V.size : /plus grand/.test(q.statement) ? Math.max(...V) : Math.min(...V);
  },
  'Choisir un essai qui révèle l\'erreur': (q) => {
    const [p] = programmes(q.statement), avant = q.statement.split('```')[0], juste = BUTS.find(([re]) => re.test(avant))[1];
    return q.options.map((o) => { const c = codes(o)[0], v = juste(avant, nombres(c.slice(c.indexOf('(')))), d = v === true ? 'True' : v === false ? 'False' : String(v); return essai(`${p}\nprint(${c})`) !== d; });
  },
  'Chercher la première valeur qui convient': (q) => affiche(programmes(q.statement)[0])
};
