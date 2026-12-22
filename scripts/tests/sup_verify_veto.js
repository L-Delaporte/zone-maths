'use strict';
/**
 * Recalcul indépendant des familles de js/complementsVeto.js (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie ; outils : sup_tools.js.
 * Les programmes Python affichés sont réellement exécutés par un petit interpréteur (lance), aussi utilisé par sup_verify_vetob.js.
 */
const { grab, ordre, multi, propositions, simpson } = require('./sup_tools');

// --------------------------------------------------------------------- Interpréteur Python réduit (sous-ensemble du concours)
const dejaLus = new Map();
function jetons(s) {
  if (dejaLus.has(s)) return dejaLus.get(s);
  const out = [];
  const re = /\s*(?:(\d+\.\d+|\d+|\.\d+)|("[^"]*")|([A-Za-z_]\w*)|(\*\*|\/\/|==|!=|<=|>=|[-+*/%<>()[\],.:=]))/y;
  while (re.lastIndex < s.length && s.slice(re.lastIndex).trim()) {
    const m = re.exec(s);
    if (!m) throw new Error('Python illisible : ' + s);
    out.push(m[1] !== undefined ? { n: +m[1] } : m[2] ? { s: m[2].slice(1, -1) } : m[3] ? { id: m[3] } : { op: m[4] });
  }
  if (dejaLus.size > 5000) dejaLus.clear();
  dejaLus.set(s, out);
  return out;
}
const egal = (a, b) => (Array.isArray(a) && Array.isArray(b) ? JSON.stringify(a) === JSON.stringify(b) : a === b);
function evalue(src, env) {
  const t = jetons(src);
  let i = 0;
  const est = (o) => t[i] && t[i].op === o, mot = (w) => t[i] && t[i].id === w;
  const veut = (o) => { if (!est(o)) throw new Error(`« ${o} » attendu : ${src}`); i++; };
  const vrai = (x) => (Array.isArray(x) ? x.length > 0 : !!x);
  const ou = () => { let a = et(); while (mot('or')) { i++; const b = et(); a = vrai(a) ? a : b; } return a; };
  const et = () => { let a = non(); while (mot('and')) { i++; const b = non(); a = vrai(a) ? b : a; } return a; };
  const non = () => { if (mot('not')) { i++; return !vrai(non()); } return comp(); };
  const comp = () => {
    const a = somme(), k = t[i] && t[i].op;
    if (!['==', '!=', '<', '>', '<=', '>='].includes(k)) return a;
    i++;
    const b = somme();
    return k === '==' ? egal(a, b) : k === '!=' ? !egal(a, b) : k === '<' ? a < b : k === '>' ? a > b : k === '<=' ? a <= b : a >= b;
  };
  const somme = () => { let a = prod(); while (est('+') || est('-')) { const o = t[i++].op, b = prod(); a = o === '-' ? a - b : Array.isArray(a) ? a.concat(b) : a + b; } return a; };
  const prod = () => {
    let a = signe();
    while (est('*') || est('/') || est('//') || est('%')) {
      const o = t[i++].op, b = signe();
      a = o === '*' ? (Array.isArray(a) ? Array(b).fill(a).flat() : a * b) : o === '/' ? a / b : o === '//' ? Math.floor(a / b) : ((a % b) + b) % b;
    }
    return a;
  };
  const signe = () => { if (est('-')) { i++; return -signe(); } return puis(); };
  const puis = () => { const a = post(); if (est('**')) { i++; return a ** signe(); } return a; };
  const args = () => { const l = []; if (est(')')) { i++; return l; } for (;;) { l.push(ou()); if (est(',')) { i++; continue; } veut(')'); return l; } };
  const post = () => {
    let a = atome();
    for (;;) {
      if (est('(')) { i++; a = a(...args()); } else if (est('[')) {
        i++;
        let g = est(':') ? 0 : ou();
        if (est(':')) { i++; const d = est(']') ? a.length : ou(); veut(']'); a = a.slice(g, d); } else {
          veut(']'); if (g < 0) g += a.length;
          if (g >= a.length) throw new Error('indice hors de la liste');
          a = a[g];
        }
      } else if (est('.')) { i++; const m = t[i++].id, L = a; if (m !== 'append') throw new Error('méthode ' + m); a = (x) => { L.push(x); return null; }; } else return a;
    }
  };
  const suite = (fin) => { const l = []; if (est(fin)) { i++; return l; } for (;;) { l.push(ou()); if (est(',')) { i++; continue; } veut(fin); return l; } };
  const atome = () => {
    const x = t[i++];
    if (!x) throw new Error('fin inattendue : ' + src);
    if ('n' in x) return x.n;
    if ('s' in x) return x.s;
    if (x.op === '(') { const l = suite(')'); return l.length === 1 ? l[0] : l; }
    if (x.op === '[') return suite(']');
    if (x.id === 'True') return true;
    if (x.id === 'False') return false;
    if (x.id === 'None') return null;
    if (x.id && x.id in env) return env[x.id];
    throw new Error('nom inconnu : ' + (x.id || x.op));
  };
  const l = [ou()];
  while (est(',')) { i++; l.push(ou()); }
  if (i !== t.length) throw new Error('reste non lu : ' + src);
  return l.length === 1 ? l[0] : l;
}
/** Exécute un programme et renvoie son environnement (fonctions, variables, liste « sorties » des print). ajout : noms fournis (random…) */
function lance(code, ajout = {}) {
  const sorties = [];
  const env = Object.assign({
    range: (a, b, p = 1) => { if (b === undefined) { b = a; a = 0; } const l = []; for (let x = a; p > 0 ? x < b : x > b; x += p) l.push(x); return l; },
    len: (x) => x.length, abs: Math.abs, int: Math.trunc, max: (...a) => Math.max(...a.flat()), min: (...a) => Math.min(...a.flat()), sum: (l) => l.reduce((s, x) => s + x, 0),
    print: (...a) => { sorties.push(a.length === 1 ? a[0] : a); return null; }
  }, ajout);
  const lignes = code.split('\n').filter((l) => l.trim() && !/^\s*(?:#|from |import )/.test(l)).map((l) => ({ d: l.match(/^ */)[0].length, t: l.trim() }));
  let k = 0;
  const bloc = (d) => {
    const out = [];
    while (k < lignes.length && lignes[k].d === d) {
      const x = { t: lignes[k++].t };
      if (/:$/.test(x.t)) x.b = bloc(lignes[k].d);
      out.push(x);
    }
    if (k < lignes.length && lignes[k].d > d) throw new Error('décalage inattendu : ' + lignes[k].t);
    return out;
  };
  const prog = bloc(0);
  let tours = 0;
  const affecte = (cible, v, e) => {
    const ix = cible.match(/^(\w+)\[(.+)\]$/);
    if (ix) { const parts = ix[2].split(']['); let L = e[ix[1]]; for (const q of parts.slice(0, -1)) L = L[evalue(q, e)]; L[evalue(parts[parts.length - 1], e)] = v; } else e[cible] = v;
  };
  const execute = (b, e) => {
    let deja = false; // une branche du « if » en cours a été prise
    for (const x of b) {
      let m;
      if ((m = x.t.match(/^def (\w+)\(([^)]*)\):$/))) {
        const noms = m[2].split(',').map((s) => s.trim()).filter(Boolean);
        e[m[1]] = (...a) => { const loc = Object.create(env); noms.forEach((n, j) => { loc[n] = a[j]; }); const v = execute(x.b, loc); return v ? v.r : null; };
      } else if ((m = x.t.match(/^for (\w+) in (.+):$/))) {
        for (const v of [...evalue(m[2], e)]) { e[m[1]] = v; const s = execute(x.b, e); if (s) return s; }
      } else if ((m = x.t.match(/^while (.+):$/))) {
        while (evalue(m[1], e)) { if (++tours > 200000) throw new Error('boucle sans fin'); const s = execute(x.b, e); if (s) return s; }
      } else if ((m = x.t.match(/^(if|elif) (.+):$/)) || x.t === 'else:') {
        if (m && m[1] === 'if') deja = false;
        if (!deja && (!m || evalue(m[2], e))) { deja = true; const s = execute(x.b, e); if (s) return s; }
      } else if ((m = x.t.match(/^return(?: (.+))?$/))) return { r: m[1] ? evalue(m[1], e) : null };
      else if ((m = x.t.match(/^([A-Za-z_][\w, ]*(?:\[.+?\])*) = (.+)$/))) {
        const v = evalue(m[2], e);
        if (/^\w+(?:, \w+)+$/.test(m[1])) m[1].split(', ').forEach((n, j) => { e[n] = v[j]; }); else affecte(m[1], v, e);
      } else evalue(x.t, e);
    }
    return null;
  };
  execute(prog, env);
  env.sorties = sorties;
  return env;
}
const programme = (q) => grab(q.statement, /```python\n([\s\S]*?)\n```/)[1];
/** Valeur d'un appel (« f(3) ») après exécution du programme de l'énoncé */
const appel = (q, expr, ajout) => evalue(expr, lance(programme(q), ajout));

// --------------------------------------------------------------------- Lecture des formules
/** Valeur numérique d'une expression LaTeX : \frac, \sqrt, \times, puissances, \pi, \ln, produits implicites ; vars : valeurs des lettres */
const traduits = new Map();
const val = (tex, vars = {}) => {
  const cle = tex + '|' + Object.keys(vars).join(), env = Object.assign({ rac: Math.sqrt, ln: Math.log, cos: Math.cos, sin: Math.sin, arctan: Math.atan, pi: Math.PI, e: Math.E }, vars);
  if (traduits.has(cle)) return evalue(traduits.get(cle), env);
  let s = String(tex).replace(/(\d)\\,(?=\d)/g, '$1').replace(/\\,/g, ' ').replace(/\$|\\left|\\right|\\!|\\displaystyle/g, '').replace(/\{,\}/g, '.').replace(/\\(?:times|cdot)/g, '*').replace(/\\[dt]frac/g, '\\frac').replace(/\\pi/g, ' pi ').replace(/\\(ln|cos|sin|arctan)/g, ' $1 ');
  s = s.replace(/\\sqrt ?(\d)/g, '\\sqrt{$1}').replace(/\^(\w)/g, '^{$1}');
  let g = 0;
  while (/\\(?:sqrt|frac)|\^\{/.test(s) && g++ < 60) s = s.replace(/\\sqrt\{([^{}]*)\}/g, ' rac($1) ').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, ' (($1)/($2)) ').replace(/\^\{([^{}]*)\}/g, '**($1) ');
  s = s.replace(/\b(ln|cos|sin|arctan) +(\d+|[a-z])/g, '$1($2)').replace(/\b(ln|cos|sin|arctan) +\(/g, '$1(');
  // produits implicites : 2x, 3(…), )(, x e, …
  const noms = Object.keys(vars).concat('pi', 'e').join('|');
  for (let k = 0; k < 3; k++) s = s.replace(new RegExp(`(\\d|\\)|\\b(?:${noms})) *(?=\\(|(?:rac|ln|cos|sin|arctan)\\(|(?:${noms})\\b)`, 'g'), '$1*').replace(new RegExp(`(\\)|\\b(?:${noms})) *(?=\\d)`, 'g'), '$1*');
  if (traduits.size > 5000) traduits.clear();
  traduits.set(cle, s);
  return evalue(s, env);
};
const lignes = (q) => [...q.statement.matchAll(/\*\*Ligne (\d)\*\* : ([\s\S]*?)(?=\n\n)/g)].map((m) => m[2]);
const maths = (s) => [...s.matchAll(/\$([^$]+)\$/g)].map((m) => m[1]);
const proche = (a, b, e = 1e-6) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));
/** Rang de la première ligne fausse : juges[i](texte de la ligne) => vrai ou faux */
const premiereFausse = (q, juges) => {
  const l = lignes(q);
  if (l.length !== juges.length) throw new Error(`${l.length} lignes lues`);
  const k = l.findIndex((t, i) => !juges[i](t, l));
  if (k < 0) throw new Error('aucune ligne fausse');
  return k + 1;
};
/** Coefficients [constante, x, x²…] d'une expression polynomiale affichée, par interpolation sur des entiers */
const coefs = (tex, v = 'x', deg = 4) => {
  const xs = [...Array(deg + 1).keys()], ys = xs.map((x) => val(tex, { [v]: x })), c = Array(deg + 1).fill(0);
  xs.forEach((xi, i) => {
    let p = [1], d = 1;
    xs.forEach((xj, j) => { if (j === i) return; const n = Array(p.length + 1).fill(0); p.forEach((a, k) => { n[k + 1] += a; n[k] -= a * xj; }); p = n; d *= xi - xj; });
    p.forEach((a, k) => { c[k] += ys[i] * a / d; });
  });
  return c.map((x) => Math.round(x * 1e6) / 1e6 + 0);
};
const image = (c, x) => c.reduceRight((s, a) => s * x + a, 0);
/** Écriture irréductible d'un nombre rationnel */
const frac = (x, max = 200000) => { for (let d = 1; d <= max; d++) { const n = Math.round(x * d); if (Math.abs(x - n / d) < 1e-10 * Math.max(1, Math.abs(x))) return d === 1 ? `${n}` : `${n}/${d}`; } throw new Error('non rationnel : ' + x); };
/** Polynôme en texte brut à partir de ses coefficients croissants */
const ecrire = (c, v) => c.map((a, k) => [a, k]).filter(([a]) => a).reverse()
  .map(([a, k]) => `${a < 0 ? '-' : '+'}${k && Math.abs(a) === 1 ? '' : frac(Math.abs(a)) + (k ? '*' : '')}${k ? v + (k > 1 ? '^' + k : '') : ''}`).join('').replace(/^\+/, '') || '0';
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
const etiquette = (q) => grab(q.statement, /aria-label="([^"]*)"/)[1];

const SG = {};

// ===================================================================== veto-01
/** Toutes les séquences de longueur n sur {A, C, G, T} */
const sequences = (n) => { let l = ['']; for (let i = 0; i < n; i++) l = l.flatMap((s) => [...'ACGT'].map((c) => s + c)); return l; };
Object.assign(SG, {
  'veto-01 | Somme d\'une constante': (q) => { const m = grab(q.statement, /k=(\d+)\}\^\{(\d+)\} \(?(-?\d+)\)?\$/); let s = 0; for (let k = +m[1]; k <= +m[2]; k++) s += +m[3]; return s; },
  'veto-01 | Bornes après un changement d\'indice': (q) => { const m = grab(q.statement, /k=(\d+)\}\^\{(\d+)\} u_\{k ([+-]) (\d+)\}/), d = (m[3] === '-' ? -1 : 1) * m[4], l = []; for (let k = +m[1]; k <= +m[2]; k++) l.push(k + d); return `(${Math.min(...l)} ; ${Math.max(...l)})`; },
  'veto-01 | Valeur absolue et intervalle': (q) => {
    const m = grab(q.statement, /\|x ([+-]) (\d+)\| (\\le|<) (\d+)/), f = (x) => Math.abs(x + (m[1] === '-' ? -1 : 1) * m[2]), l = [];
    for (let x = -80; x <= 80; x++) if (m[3] === '<' ? f(x / 4) < +m[4] : f(x / 4) <= +m[4]) l.push(x / 4); // balayage au quart
    return m[3] === '<' ? `]${l[0] - 0.25} ; ${l[l.length - 1] + 0.25}[` : `[${l[0]} ; ${l[l.length - 1]}]`;
  },
  'veto-01 | Compter les contre-exemples d\'une règle': (q) => {
    const row = grab(q.statement, /\n\| (Vacciné|Traitée|Arrosée|Stérilisé) \| \$(\d+)\$ \| \$(\d+)\$ \|/), tete = grab(q.statement, /\|\s+\| ([^|]+) \| ([^|]+) \|/);
    return /^(?:Non|Sans)/.test(tete[2]) ? +row[3] : +row[2];
  },
  'veto-01 | Nombre de tours d\'une boucle': (q) => lance(programme(q)).L.length,
  'veto-01 | Écrire un intervalle avec une valeur absolue': (q) => { const m = grab(q.statement, /\[(-?\d+) ; (-?\d+)\]/), a = +m[1], b = +m[2]; for (let c = -30; c <= 30; c += 0.5) if (c - a === b - c) return `(${c} ; ${b - c})`; throw new Error('milieu'); },
  'veto-01 | Somme double sur un triangle': (q) => { const m = grab(q.statement, /i=1\}\^\{(\d+)\} \\sum_\{j=1\}\^\{i\} (\d*)([ij]?)\$/); let s = 0; for (let i = 1; i <= +m[1]; i++) for (let j = 1; j <= i; j++) s += (m[2] ? +m[2] : 1) * (m[3] === 'i' ? i : m[3] === 'j' ? j : 1); return s; },
  'veto-01 | Programme : deux boucles imbriquées': (q) => appel(q, grab(q.statement, /renvoie (f\(\d+\))/)[1]),
  'veto-01 | Intervertir une somme double': (q) => {
    const m = grab(q.statement, /i=1\}\^\{(\d+)\} \\sum_\{j=i\}\^\{\d+\} \\dfrac\{(\d*)(i?)\}\{(j|j\(j\+1\))\}/); let s = 0;
    for (let i = 1; i <= +m[1]; i++) for (let j = i; j <= +m[1]; j++) s += (m[2] ? +m[2] : 1) * (m[3] ? i : 1) / (m[4] === 'j' ? j : j * (j + 1));
    return Math.round(s * 1e6) / 1e6;
  },
  'veto-01 | Trouver l\'erreur : somme géométrique': (q) => {
    const m = grab(q.statement, /k=0\}\^\{(\d+)\} (\d+)\^k/), j = (t) => proche(val(maths(t)[0].replace('S =', '')), S); let S = 0;
    for (let k = 0; k <= +m[1]; k++) S += (+m[2]) ** k;
    return premiereFausse(q, [(t) => +grab(t, /somme de \$(\d+)\$/)[1] === +m[1] + 1 && t.includes(`raison est $${m[2]}$`), j, j, j]);
  },
  'veto-01 | Trouver l\'erreur : linéarité d\'une somme': (q) => {
    const m = grab(q.statement, /k=1\}\^\{(\d+)\} \((\d+)k \+ (\d+)\)/), n = +m[1], j = (t) => proche(val(maths(t)[0].replace('S =', '')), S); let S = 0;
    for (let k = 1; k <= n; k++) S += +m[2] * k + +m[3];
    return premiereFausse(q, [(t) => t.includes(`$S = ${m[2]}\\displaystyle\\sum_{k=1}^{${n}} k + \\sum_{k=1}^{${n}} ${m[3]}$`), j, j, j]);
  },
  'veto-01 | Logique et ensembles : juger des affirmations': (q) => multi(q, [
    [/^La négation de « \$\\forall/, true], [/^Pour démontrer/, true], [/sont injectives/, true], [/majorée de \$\\mathbb\{R\}\$ a une borne/, true], [/à \$10\$ éléments/, true], [/\|x \+ y\|/, true],
    [/^La négation de \$P/, false], [/^Si \$P/, false], [/a un maximum/, false], [/lfloor x \+ y/, false], [/card/, false], [/alors \$g\$ est injective/, false], [/ont le même sens/, false]]),
  'veto-01 | Ordonner une preuve : une inégalité par récurrence': (q) => ordre(q, [/Initialisation/, /Hérédité/, /multiplie cette hypothèse/, /^Or/, /Conclusion/]),
  'veto-01 | Ordonner une preuve : l\'irrationalité de la racine de 2': (q) => ordre(q, [/^On suppose/, /^En élevant/, /p = 2k/, /^Alors/, /c'est absurde/]),
  'veto-01 | Ordonner une preuve : injectivité et composition': (q) => ordre(q, [/^Soient/, /^On applique/, /^Cela s'écrit/, /^Comme/]),
  'veto-01 | Télescopage avec des factorielles': (q) => { // calcul exact en entiers longs
    const m = grab(q.statement, /k=(\d+)\}\^\{(\d+)\}/), p = +m[1], n = +m[2], F = (x) => { let f = 1n; for (let i = 2n; i <= BigInt(x); i++) f *= i; return f; };
    if (/dfrac\{k\}/.test(q.statement)) { // tout au dénominateur (n + 1)!
      const D = F(n + 1); let S = 0n; for (let k = p; k <= n; k++) S += BigInt(k) * D / F(k + 1);
      for (let a = 1; a <= 6; a++) for (let b = a + 1; b <= n + 1; b++) if (D / F(a) - D / F(b) === S) return `(${a} ; ${b})`;
    } else {
      let S = 0n; for (let k = p; k <= n; k++) S += BigInt(k) * F(k);
      for (let a = n; a <= n + 2; a++) for (let b = 1; b <= 6; b++) if (F(a) - F(b) === S) return `(${a} ; ${b})`;
    }
    throw new Error('décomposition');
  },
  'veto-01 | Séquences d\'ADN évitant un motif': (q) => {
    const n = +grab(q.statement, /Calcule \$u_\{(\d+)\}/)[1], re = /deux purines/.test(q.statement) ? /[AG]{2}/ : /deux pyrimidines/.test(q.statement) ? /[CT]{2}/ : new RegExp(grab(q.statement, /deux ([AT]) consécutifs/)[1] + '{2}');
    return sequences(n).filter((s) => !re.test(s)).length;
  }
});

// ===================================================================== veto-02
/** Complexe [re, im] d'une écriture algébrique affichée (« -1 + i√3 », « 2 - 3i ») : valeur en i = 0 et en i = 1 */
const cpx = (tex) => { const s = tex.replace(/i\\sqrt\{(\d+)\}/g, '\\sqrt{$1} i').replace(/(?<![a-z\\])i(?![a-z])/g, ' i '), a = val(s, { i: 0 }); return [a, val(s, { i: 1 }) - a]; };
const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const mod = (a) => Math.hypot(...a);
const FR = String.raw`(-?(?:\\dfrac\{\d+\}\{\d+\}|\d+))`;
Object.assign(SG, {
  'veto-02 | Cosinus de l\'angle double': (q) => { const m = grab(q.statement, new RegExp(String.raw`\\(cos|sin) a = ${FR}\$`)), v = val(m[2]); return frac(Math.cos(2 * (m[1] === 'cos' ? Math.acos(v) : Math.asin(v)))); },
  'veto-02 | Module d\'un produit ou d\'un quotient': (q) => {
    const m = q.statement.match(/z = \((.+?)\)\((.+?)\)\$/); if (m) return Math.round(mod(mul(cpx(m[1]), cpx(m[2]))) * 1e6) / 1e6;
    const d = grab(q.statement, /dfrac\{(.+?)\}\{(.+?)\}\$/), b = cpx(d[2]), n = b[0] ** 2 + b[1] ** 2; return frac(mod(mul(cpx(d[1]), [b[0] / n, -b[1] / n]))); // quotient calculé sous forme algébrique
  },
  'veto-02 | Degré d\'une somme et d\'un produit': (q) => {
    const [P, Q] = [...q.statement.matchAll(/[PQ] = ([^$]+)\$/g)].map((m) => coefs(m[1], 'X', 7)), deg = (c) => c.reduce((d, x, i) => (Math.abs(x) > 1e-3 ? i : d), -1);
    const S = P.map((x, i) => x + Q[i]), prod = Array(15).fill(0); P.forEach((x, i) => Q.forEach((y, j) => { prod[i + j] += x * y; }));
    return `(${deg(S)} ; ${deg(prod)})`;
  },
  'veto-02 | Somme et produit des solutions': (q) => { const c = coefs(grab(q.statement, /complexes de \$(.+?) = 0/)[1], 'z', 2), D = 4 * c[2] * c[0] - c[1] ** 2, re = -c[1] / (2 * c[2]), im = Math.sqrt(D) / (2 * c[2]); return `(${frac(2 * re)} ; ${frac(re * re + im * im)})`; },
  'veto-02 | Du cosinus au sinus, avec le bon signe': (q) => {
    const c = val(grab(q.statement, new RegExp(String.raw`cos a = ${FR}\$`))[1]), a = (/\]-\\pi ; 0\[/.test(q.statement) ? -1 : 1) * Math.acos(c);
    return frac(/Calcule \$\\sin a/.test(q.statement) ? Math.sin(a) : /Calcule \$\\tan/.test(q.statement) ? Math.tan(a) : Math.sin(2 * a));
  },
  'veto-02 | Passer de la tangente au cosinus': (q) => { const a = Math.atan(val(grab(q.statement, new RegExp(String.raw`tan a = ${FR}\$`))[1])); return frac(/cos\^2/.test(q.statement) ? Math.cos(a) ** 2 : Math.cos(2 * a)); },
  'veto-02 | Rendre un produit réel ou imaginaire pur': (q) => {
    const m = grab(q.statement, /z = \(x( [+-] \d*i)?\)\((.+?)\)\$/), k = /nombre réel/.test(q.statement) ? 1 : 0, a = m[1] ? cpx(m[1].replace(/^ \+ /, '').replace(/^ - /, '-'))[1] : 0;
    const ok = []; for (let x = -40; x <= 40; x++) if (Math.abs(mul([x, a], cpx(m[2]))[k]) < 1e-9) ok.push(x); if (ok.length !== 1) throw new Error('solutions ' + ok); return ok[0];
  },
  'veto-02 | Quotient d\'un polynôme par X − α': (q) => { // division euclidienne (Horner)
    const m = grab(q.statement, /réel \$(-?\d+)\$ est racine de \$P = ([^$]+)\$/), a = +m[1], c = coefs(m[2], 'X', 3).reverse(), out = []; c.forEach((x, i) => out.push(x + (i ? a * out[i - 1] : 0)));
    if (Math.abs(out[3]) > 1e-6) throw new Error('pas racine'); return ecrire(out.slice(0, 3).reverse(), 'X');
  },
  'veto-02 | Lire des affixes dans le plan complexe': (q) => {
    const m = [...etiquette(q).matchAll(/point ([AB]) d'abscisse (-?\d+) et d'ordonnée (-?\d+)/g)].map((x) => [+x[2], +x[3]]);
    return /z_B - z_A/.test(q.statement) ? Math.round(Math.hypot(m[1][0] - m[0][0], m[1][1] - m[0][1]) ** 2) : /overline/.test(q.statement) ? 2 * m[0][0] : mul(m[0], m[1])[0];
  },
  'veto-02 | Programme : compter les racines réelles': (q) => appel(q, grab(q.statement, /renvoie (total\(.+?\)) \?/)[1]),
  'veto-02 | Complexes et polynômes : juger des affirmations': (q) => multi(q, [
    [/polynôme nul/, true], [/^Pour tous complexes.*\|zz'\|/, true], [/2 \+ i/, true], [/si et seulement si/, true], [/non constant/, true], [/sin\(\\pi - x\)/, true],
    [/\|z \+ z'\| =/, false], [/deg\(P \+ Q\)/, false], [/racine multiple/, false], [/arccos/, false], [/z\^2 = \|z\|\^2/, false], [/arctan/, false]]),
  'veto-02 | Racine carrée d\'un complexe': (q) => { const w = cpx(grab(q.statement, /z\^2 = (.+?)\$/)[1]); for (let x = 1; x < 20; x++) for (let y = -20; y < 20; y++) { const z = mul([x, y], [x, y]); if (Math.abs(z[0] - w[0]) + Math.abs(z[1] - w[1]) < 1e-9) return `(${x} ; ${y})`; } throw new Error('racine'); },
  'veto-02 | Paramètres pour une racine double': (q) => { // P = (X - a)²(X - b), b lu sur le coefficient de X²
    const m = grab(q.statement, /réel \$(-?\d+)\$ est.*P = X\^3 (?:([+-]) (\d*)X\^2 )?\+ pX/), a = +m[1], s = m[2] ? (m[2] === '-' ? -1 : 1) * (m[3] || 1) : 0, b = -s - 2 * a, c = [1]; let p = c;
    for (const x of [a, a, b]) { const n = Array(p.length + 1).fill(0); p.forEach((y, k) => { n[k + 1] += y; n[k] -= y * x; }); p = n; } return `(${p[1]} ; ${p[0]})`;
  },
  'veto-02 | Trouver l\'erreur : argument et puissance d\'un complexe': (q) => {
    const z = cpx(grab(q.statement, /étudiant sur \$z = (.+?)\$/)[1]), r = mod(z), A = Math.atan2(z[1], z[0]), eg = (a, b) => Math.abs(Math.cos(a) - Math.cos(b)) + Math.abs(Math.sin(a) - Math.sin(b)) < 1e-9;
    return premiereFausse(q, [
      (t) => proche(val(grab(t, /\|z\| = (.+?)\$/)[1]), r), (t) => proche(val(grab(t, /cos\\theta = (.+?)\$/)[1]), Math.cos(A)) && proche(val(grab(t, /sin\\theta = (.+?)\$/)[1]), Math.sin(A)),
      (t) => eg(val(grab(t, /theta = (.+?)\$/)[1]), A), (t) => { const m = grab(t, /z\^\{(\d)\} = (.+?)\\,e.*\\theta' = (.+?)\$/); return proche(val(m[2]), r ** m[1]) && eg(val(m[3]), m[1] * A); }]);
  },
  'veto-02 | Nombre de solutions sur un intervalle': (q) => { // balayage : changements de signe, et contacts quand la valeur est extrême
    const m = grab(q.statement, new RegExp(String.raw`\\(cos|sin)\((\d)x\) = ${FR}\$.*\[0 ; (2?)\\pi\[`)), c = val(m[3]), k = +m[2], fin = (m[4] ? 2 : 1) * Math.PI, f = (x) => (m[1] === 'cos' ? Math.cos(k * x) : Math.sin(k * x)), N = 7200 * k; let n = 0;
    if (Math.abs(c) === 1) { for (let i = 0; i < N; i++) if (Math.abs(f(i * fin / N) - c) < 1e-12) n++; return n; }
    for (let i = 0; i < N; i++) { const a = f((i + 0.37) * fin / N) - c, b = f((i + 1.37) * fin / N) - c; if (i < N - 1 && a * b < 0) n++; } const a = f(0) - c, b = f(0.37 * fin / N) - c; if (a * b <= 0) n++; if ((f((N - 0.63) * fin / N) - c) * (f(fin - 1e-9) - c) < 0) n++;
    return n;
  },
  'veto-02 | Ordonner une preuve : le conjugué d\'une racine': (q) => ordre(q, [/^Comme/, /^On prend le conjugué/, /^Le conjugué d'une somme/, /^Les coefficients/, /^Le membre/]),
  'veto-02 | Ordonner une preuve : le module d\'un produit': (q) => ordre(q, [/^On calcule/, /^On remplace/, /^On regroupe/, /^Les nombres/]),
  'veto-02 | Ordonner une preuve : réduire a cos x + b sin x': (q) => ordre(q, [/^On pose/, /^On met/, /^La somme des carrés/, /^Avec cet/, /^On reconnaît/]),
  'veto-02 | Retrouver un polynôme à partir de ses racines': (q) => {
    const m = grab(q.statement, /racines \$(-?\d+)\$ et \$(.+?)\$/), z = cpx(m[2]); let p = [[1, 0]];
    for (const x of [[+m[1], 0], z, [z[0], -z[1]]]) { const n = Array(p.length + 1).fill(0).map(() => [0, 0]); p.forEach((y, k) => { const w = mul(y, x); n[k + 1][0] += y[0]; n[k + 1][1] += y[1]; n[k][0] -= w[0]; n[k][1] -= w[1]; }); p = n; }
    if (p.some((x) => Math.abs(x[1]) > 1e-9)) throw new Error('coefficients non réels'); return ecrire(p.map((x) => x[0]), 'X');
  },
  'veto-02 | Plus petite puissance réelle ou imaginaire': (q) => {
    const z = cpx(grab(q.statement, /Soit \$z = (.+?)\$/)[1]), r = mod(z), u = [z[0] / r, z[1] / r]; let w = u;
    for (let n = 1; n < 40; n++) { if (/un nombre réel/.test(q.statement) ? Math.abs(w[1]) < 1e-9 : /positif/.test(q.statement) ? Math.abs(w[1]) < 1e-9 && w[0] > 0 : Math.abs(w[0]) < 1e-9) return n; w = mul(w, u); } throw new Error('aucune');
  },
  'veto-02 | Polynôme vérifiant P(X + 1) − P(X) donné': (q) => { const c = coefs(grab(q.statement, /P\(X\) = (.+?)\$/)[1], 'X', 1), P = (n) => { let s = 0; for (let k = 0; k < n; k++) s += image(c, k); return s; }, a = (P(2) - 2 * P(1)) / 2; return ecrire([0, P(1) - a, a], 'X'); }
});

// ===================================================================== veto-03
/** Relation u_{n+2} = a u_{n+1} + b u_n affichée : fonction (u_n, u_{n+1}) => u_{n+2} */
const recurrence2 = (s) => { const t = grab(s, /u_\{n\+2\} = ([^$]+)\$/)[1].replace('u_{n+1}', 'y').replace('u_n', 'x'); return (x, y) => val(t, { x, y }); };
Object.assign(SG, {
  'veto-03 | Suite constante solution': (q) => { const t = grab(q.statement, /u_\{n\+1\} = ([^$]+)\$/)[1].replace('u_n', 'x'), b = val(t, { x: 0 }), a = val(t, { x: 1 }) - b; let l = 0; if (Math.abs(a) < 1) for (let i = 0; i < 400; i++) l = a * l + b; else for (let i = 0; i < 400; i++) l = (l - b) / a; return Math.round(l * 1e6) / 1e6; },
  'veto-03 | Racines de l\'équation caractéristique': (q) => { const f = recurrence2(q.statement), ok = []; for (let r = -12; r <= 12; r++) if (r && Math.abs(f(1, r) - r * r) < 1e-9 && Math.abs(f(r, r * r) - r ** 3) < 1e-9) ok.push(r); return `(${ok.join(' ; ')})`; },
  'veto-03 | Équivalent d\'un quotient': (q) => { const m = grab(q.statement, /\\dfrac\{(.+?)\}\{(.+?)\}\$ est/), f = (n) => val(m[1], { n }) / val(m[2], { n }), p = Math.round(Math.log(f(2e6) / f(1e6)) / Math.log(2)); return `(${Math.round(f(1e6) / 1e6 ** p * 1000) / 1000} ; ${p})`; },
  'veto-03 | Lire les termes d\'une suite sur une courbe': (q) => { const f = {}; for (const m of etiquette(q).matchAll(/\((\d) ; (\d)\)/g)) f[m[1]] = +m[2]; let u = +grab(q.statement, /u_0 = (\d)/)[1]; for (let i = 0; i < +grab(q.statement, /valeur de \$u_\{(\d)\}/)[1]; i++) u = f[u]; return u; },
  'veto-03 | Programme : chercher un seuil': (q) => appel(q, grab(q.statement, /renvoie (seuil\(\d+\))/)[1]),
  'veto-03 | Ranger des suites selon leur croissance': (q) => { // logarithme de chaque suite pour n = 10^4 (n! par Stirling)
    const n = 1e4, l = Math.log(n), V = { '\\ln n': Math.log(l), '(\\ln n)^3': 3 * Math.log(l), '\\sqrt{n}': l / 2, n: l, 'n^2': 2 * l, 'n^5': 5 * l, '1{,}1^n': n * Math.log(1.1), '2^n': n * Math.log(2), '5^n': n * Math.log(5), 'n!': n * l - n };
    // (ln n)^3 dépasse √n pour n = 10^4 : comparaison faite à n = 10^30 pour les suites lentes
    const L = Math.log(1e30); Object.assign(V, { '\\ln n': Math.log(L) / 1e3, '(\\ln n)^3': 3 * Math.log(L) / 1e3, '\\sqrt{n}': L / 2e3, n: L / 1e3, 'n^2': 2 * L / 1e3, 'n^5': 5 * L / 1e3 });
    return propositions(q).map(([k, t]) => [k, V[t.replace(/\$/g, '')]]).sort((a, b) => a[1] - b[1]).map((x) => x[0]).join('');
  },
  'veto-03 | Constantes d\'une récurrence d\'ordre 2': (q) => {
    const f = recurrence2(q.statement), m = grab(q.statement, /u_0 = (-?\d+)\$ et \$u_1 = (-?\d+)/), t = grab(q.statement, /s'écrit \$u_n = ([^$]+)\$/)[1].replace('\\lambda', 'a').replace('\\mu', 'b'), u = [+m[1], +m[2]]; while (u.length < 6) u.push(f(u[u.length - 2], u[u.length - 1]));
    for (let a = -10; a <= 10; a++) for (let b = -10; b <= 10; b++) if (u.every((x, n) => Math.abs(val(t, { a, b, n }) - x) < 1e-6)) return `(${a} ; ${b})`; throw new Error('constantes');
  },
  'veto-03 | Étude guidée : quelle limite ?': (q) => { const t = grab(q.statement, /f\(x\) = ([^$]+)\$/)[1], c = coefs(t, 'x', 2).map(() => 0); c[0] = val(t, { x: 0 }); const p = val(t, { x: 1 }) - c[0], m = val(t, { x: -1 }) - c[0]; c[2] = (p + m) / 2; c[1] = (p - m) / 2; let u = +grab(q.statement, /u_0 = (\d+)/)[1]; for (let i = 0; i < 20000 && u < 1e6; i++) u = c[2] * u * u + c[1] * u + c[0]; return u >= 1e6 ? '+∞' : Math.round(u * 1e3) / 1e3; },
  'veto-03 | Rang garanti par une majoration': (q) => { const m = grab(q.statement, /\\le (\d*)\\left\(\\dfrac\{1\}\{(\d+)\}\\right\)\^n/), e = +grab(q.statement, /10\^\{-(\d)\}/)[1]; return Math.ceil(Math.log((m[1] || 1) * 10 ** e) / Math.log(+m[2]) - 1e-9); },
  'veto-03 | Somme d\'une série exponentielle': (q) => { const m = grab(q.statement, /\\infty\} \((.+?)\)\\,\\dfrac\{(\d)\^n\}/); let S = 0, t = 1; for (let n = 0; n < 60; n++) { S += val(m[1], { n }) * t; t *= +m[2] / (n + 1); } return Math.round(S / Math.exp(+m[2]) * 1e6) / 1e6; },
  'veto-03 | Suites et séries : juger des affirmations': (q) => multi(q, [
    [/^Toute suite croissante et majorée converge/, true], [/^Si \$\(u_\{2n\}/, true], [/^Si la série/, true], [/^Si \$\|u_n\|/, true], [/même nature/, true], [/et si \$v_n \\to 0/, true],
    [/^Si \$u_n \\to 0\$, alors la série/, false], [/majorée par \$5\$/, false], [/u_\{n\+1\} - u_n/, false], [/u_n - v_n/, false], [/bornée/, false], [/lim u_n </, false]]),
  'veto-03 | Ordonner une preuve : un encadrement par récurrence': (q) => ordre(q, [/Initialisation/, /Hérédité/, /^On ajoute/, /^La fonction racine/, /^Comme/]),
  'veto-03 | Ordonner une preuve : le terme d\'une série convergente': (q) => ordre(q, [/^On suppose/, /^La suite décalée/, /^Or/, /^En passant/]),
  'veto-03 | Ordonner une preuve : la divergence de la série harmonique': (q) => ordre(q, [/^On suppose/, /^Alors/, /^Or/, /^Ces/, /^En passant/]),
  'veto-03 | Trouver l\'erreur : suite arithmético-géométrique': (q) => {
    const m = grab(q.statement, /u_0 = (-?\d+)\$ et \$u_\{n\+1\} = (.+?)u_n \+ (\d+)/), a = val(m[2]), b = +m[3], u = [+m[1]]; for (let i = 0; i < 5; i++) u.push(a * u[i] + b); let l0;
    return premiereFausse(q, [(t) => { l0 = +grab(t, /ell = (-?\d+)\$/)[1]; return proche(a * l0 + b, l0); }, (t) => proche(val(grab(t, /raison \$(.+?)\$/)[1]), a), (t) => +grab(t, /v_0 = (-?\d+)/)[1] === Math.round(u[0] - b / (1 - a)), (t) => { const e = grab(t, /u_n = (.+?)\$/)[1]; return u.every((x, n) => proche(val(e, { n }), x)); }]);
  },
  'veto-03 | Suite auxiliaire inverse': (q) => { const m = grab(q.statement, /1 \+ (\d*)u_n\}\$, avec \$u_0 = (.+?)\$/), N = +grab(q.statement, /Calcule \$u_\{(\d+)\}/)[1]; let u = val(m[2]); for (let i = 0; i < N; i++) u = u / (1 + (m[1] || 1) * u); return frac(u); },
  'veto-03 | Modèle de Beverton-Holt : effectif limite': (q) => { const m = grab(q.statement, /dfrac\{(\d+)N_n\}\{1 \+ \\dfrac\{N_n\}\{(\d+)\}\}/); let N = 7; for (let i = 0; i < 500; i++) N = m[1] * N / (1 + N / m[2]); return Math.round(N * 1e6) / 1e6; }
});

// ===================================================================== veto-04
/** Dérivée numérique d'ordre 1 (différence centrée à cinq points) */
const pente = (f, x, h = 1e-3) => (f(x - 2 * h) - 8 * f(x - h) + 8 * f(x + h) - f(x + 2 * h)) / (12 * h);
const suiteEntiers = (a, b) => [...Array(b - a + 1).keys()].map((i) => a + i);
/** Points (x ; y) d'une étiquette de figure */
const points = (s) => [...s.matchAll(/\((-?\d+(?:,\d+)?) ; (-?\d+(?:,\d+)?)\)/g)].map((m) => [+m[1].replace(',', '.'), +m[2].replace(',', '.')]);
Object.assign(SG, {
  'veto-04 | Dérivée d\'une arctangente en un point': (q) => { const m = grab(q.statement, /f\(x\) = (.+?)\$.*f'\((-?\d+)\)/); return frac(Math.round(pente((x) => val(m[1], { x }), +m[2]) * 1e7) / 1e7 === 0 ? 0 : (() => { const v = pente((x) => val(m[1], { x }), +m[2], 2e-3); for (let d = 1; d < 600; d++) if (Math.abs(v - Math.round(v * d) / d) < 1e-7) return Math.round(v * d) / d; throw new Error('non reconnu ' + v); })()); },
  'veto-04 | Équation d\'une tangente': (q) => { const m = grab(q.statement, /f\(x\) = (.+?)\$.*abscisse \$(-?\d+)\$/), c = coefs(m[1], 'x', 3), a = +m[2], p = c[1] + 2 * c[2] * a + 3 * c[3] * a * a; return `y=${p}x${image(c, a) - p * a < 0 ? '' : '+'}${image(c, a) - p * a}`; },
  'veto-04 | Puissance d\'exposant fractionnaire': (q) => { const m = grab(q.statement, /calculatrice \$([\d\\,]+)\^\{\\,(-?)(\d)\/(\d)\}/), x = +m[1].replace(/\\,/g, ''); return frac(Math.exp((m[2] ? -1 : 1) * m[3] / m[4] * Math.log(x)), 2000); },
  'veto-04 | Paramètre pour une fonction continue': (q) => { const m = grab(q.statement, /f\(x\) = (.+?)\$ si \$x \\le (-?\d+)\$, et \$f\(x\) = (.+?)\$/), x = +m[2], g = val(m[1], { x }), d0 = val(m[3], { m: 0, x }), d1 = val(m[3], { m: 1, x }); return frac((g - d0) / (d1 - d0)); },
  'veto-04 | Nombre de solutions lu sur une courbe': (q) => { const p = points(etiquette(q)), m = +grab(q.statement, /f\(x\) = (-?\d+)\$ a-t-elle/)[1], s = new Set(); for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], t = (m - a[1]) / (b[1] - a[1]); if (t >= -1e-12 && t <= 1 + 1e-12) s.add((a[0] + t * (b[0] - a[0])).toFixed(6)); } return s.size; },
  'veto-04 | Programme : suivre une dichotomie': (q) => appel(q, grab(q.statement, /renvoie (dicho\(.+?\)) \?/)[1]),
  'veto-04 | Instant du pic de concentration': (q) => { const t0 = grab(q.statement, /C\(t\) = (.+?)\$/)[1], C = (t) => val(t0, { t }); let a = 0, b = 60; for (let i = 0; i < 200; i++) { const u = a + (b - a) / 3, v = b - (b - a) / 3; if (C(u) < C(v)) a = u; else b = v; } const x = (a + b) / 2; for (let d = 1; d < 12; d++) if (Math.abs(x * d - Math.round(x * d)) < 1e-4) return frac(Math.round(x * d) / d); throw new Error('pic ' + x); },
  'veto-04 | Équivalent en 0 par développement limité': (q) => {
    const t = grab(q.statement, /f\(x\) = (.+?)\$ est équivalente/)[1], f = (x) => val(t, { x });
    for (const p of [1, 2, 3]) { // extrapolation de f(x)/x^p symétrisée quand x → 0
      const g = (h) => (f(h) / h ** p + f(-h) / (-h) ** p) / 2, h = 0.012, c = (64 * g(h / 4) - 20 * g(h / 2) + g(h)) / 45; if (Math.abs(c) < 1e-4) continue; for (const d of [1, 2, 3, 6]) if (Math.abs(c * d - Math.round(c * d)) < 2e-3) return `(${frac(Math.round(c * d) / d)} ; ${p})`;
    } throw new Error('équivalent');
  },
  'veto-04 | Dériver une puissance d\'exposant variable': (q) => { const m = grab(q.statement, /f\(x\) = (?:x|\(x\^(\d)\))\^\{(.+?)\}\$/); return Math.round(pente((x) => (x ** (m[1] || 1)) ** val(m[2], { x }), 1) * 1e5) / 1e5; },
  'veto-04 | Raccorder une droite sans angle': (q) => { const m = grab(q.statement, /f\(x\) = (.+?)\$ si \$x \\le (-?\d+)\$/), c = coefs(m[1], 'x', 2), x = +m[2], p = c[1] + 2 * c[2] * x; return `(${p} ; ${image(c, x) - p * x})`; },
  'veto-04 | Nombre de solutions selon un paramètre': (q) => { // extremums locaux trouvés par balayage
    const c = coefs(grab(q.statement, /f\(x\) = (.+?)\$/)[1], 'x', 3), e = []; for (let i = -500; i <= 500; i++) { const x = i / 100, a = image(c, x - 0.01), b = image(c, x), d = image(c, x + 0.01); if ((b - a) * (d - b) < 0) e.push(Math.round(b * 1e6) / 1e6); } if (e.length !== 2) throw new Error('extremums'); return `]${Math.min(...e)} ; ${Math.max(...e)}[`;
  },
  'veto-04 | Maximum d\'une différence d\'exponentielles': (q) => { const m = grab(q.statement, /C\(t\) = (\d+)\\left\(e\^\{-t\/(\d+)\} - e\^\{-2t\/(\d+)\}/); if (m[2] !== m[3]) throw new Error('taux'); let b = 0, tb = 0; for (let t = 0; t < 40; t += 0.0005) { const v = m[1] * (Math.exp(-t / m[2]) - Math.exp(-2 * t / m[2])); if (v > b) { b = v; tb = t; } } return /ln q/.test(q.statement) ? Math.round(Math.exp(tb / +grab(q.statement, /t = (\d+)\\ln q/)[1]) * 100) / 100 : Math.round(b * 1e4) / 1e4; },
  'veto-04 | Continuité et dérivée : juger des affirmations': (q) => multi(q, [
    [/^Si \$f\$ est dérivable en/, true], [/au moins une solution/, true], [/segment/, true], [/\\le 4/, true], [/ln\(1 \+ x\)/, true], [/paire/, true],
    [/^Si \$f\$ est continue en \$a\$/, false], [/extremum/, false], [/unique solution/, false], [/mathbb\{R\}\^\*/, false], [/cos x/, false], [/arctan/, false]]),
  'veto-04 | Ordonner une preuve : de Rolle aux accroissements finis': (q) => ordre(q, [/^On retranche/, /^Cette fonction/, /^Toutes/, /^Or/]),
  'veto-04 | Ordonner une preuve : une unique solution': (q) => {
    const m = grab(q.statement, /f\(x\) = (.+?)\$.*0 < \\alpha < (\d)/), f = (x) => val(m[1], { x }); if (!(f(0) < 0 && f(+m[2]) > 0)) throw new Error('signes');
    return ordre(q, [/polynôme/, /^Cette dérivée/, /^Il reste/, /valeurs intermédiaires/, /^Ces deux parties/]);
  },
  'veto-04 | Ordonner une preuve : une dérivée positive et une fonction croissante': (q) => ordre(q, [/^On prend/, /^Comme/, /^On peut/, /^Dans ce produit/, /^On a montré/]),
  'veto-04 | Trouver l\'erreur : dériver un produit avec une exponentielle': (q) => {
    const t0 = grab(q.statement, /étudie \$f\(x\) = (.+?)\$/)[1], f = (x) => val(t0, { x }), xs = [-0.6, 0.3, 0.8], bon = (e) => xs.every((x) => proche(val(e, { x }), pente(f, x), 1e-5));
    return premiereFausse(q, [(t) => { const u = grab(t, /u\(x\) = (.+?)\$/)[1], v = grab(t, /v\(x\) = (.+?)\$/)[1], d = +grab(t, /u'\(x\) = (-?\d+)/)[1]; return xs.every((x) => proche(val(u, { x }) * val(v, { x }), f(x)) && proche(pente((y) => val(u, { x: y }), x), d)); },
      (t) => bon(grab(t, /= (.+)\$/)[1]), (t) => bon(grab(t, /= (.+)\$/)[1]), (t) => Math.abs(pente(f, val(grab(t, /x = (.+?)\$/)[1]))) < 1e-5]);
  }
});

// ===================================================================== veto-05
const arr = (x, d = 6) => Math.round(x * 10 ** d) / 10 ** d + 0;
/** Fonction de t (ou d'une autre lettre) lue dans une formule */
const fonction = (tex, v = 't') => (x) => val(tex, { [v]: x });
Object.assign(SG, {
  'veto-05 | Primitive avec une condition': (q) => { const m = grab(q.statement, /f\(x\) = (.+?)\$ sur.*F\((-?\d+)\) = (-?\d+)\$.*Calcule \$F\((-?\d+)\)/); return arr(+m[3] + simpson(fonction(m[1], 'x'), +m[2], +m[4], 200)); },
  'veto-05 | Chasles et linéarité': (q) => { // une fonction test : constante sur [a ; b], puis sur [b ; c]
    const L = [...q.statement.matchAll(/int_\{(-?\d+)\}\^\{(-?\d+)\} (.+?)\\,dt(?: = (-?\d+))?/g)], a = +L[0][1], b = +L[0][2], c = +L[1][2], h1 = L[0][4] / (b - a), h2 = (L[1][4] - L[0][4]) / (c - b);
    const g = L[2][3], F = (t) => (t < b ? h1 : h2), expr = (t) => (g === 'f(t)' ? F(t) : val(g.replace('f(t)', 'y'), { y: F(t) })), p = +L[2][1], r = +L[2][2]; let s = 0;
    for (const [u, v] of [[a, b], [b, c]]) { const lo = Math.max(u, Math.min(p, r)), hi = Math.min(v, Math.max(p, r)); if (hi > lo) s += expr((lo + hi) / 2) * (hi - lo); } return arr(p < r ? s : -s, 6);
  },
  'veto-05 | Intégrale et parité': (q) => {
    const m = q.statement.match(/int_\{-(\d)\}\^\{\d\} \((.+?)\)\\,dt/); if (m) return arr(simpson(fonction(m[2]), -m[1], +m[1], 400));
    const p = grab(q.statement, /int_0\^\{(\d)\} g\(t\)\\,dt = (\d+)/), e = grab(q.statement, /left\((.+)\\right\)dt/)[1].replace('g(t)', 'y'), a = +p[1], G2 = (t) => 3 * p[2] / a ** 3 * t * t; // paire, d'intégrale donnée
    return arr(simpson((t) => val(e, { y: G2(t), t }), -a, a, 2000), 4);
  },
  'veto-05 | Dériver une fonction définie par une intégrale': (q) => { const m = grab(q.statement, /int_\{(\d)\}\^\{(x(?:\^2)?)\} (.+?)\\,dt.*F'\((\d)\)/), f = fonction(m[3]), c = +m[4], F = (x) => simpson(f, +m[1], m[2] === 'x' ? x : x * x, 600), d = pente(F, c, 5e-3); for (let k = 1; k < 200; k++) if (Math.abs(d * k - Math.round(d * k)) < 1e-6 * k) return frac(Math.round(d * k) / k); throw new Error('dérivée ' + d); },
  'veto-05 | Lire une intégrale sur une courbe': (q) => { const p = points(etiquette(q)); let s = 0; for (let i = 1; i < p.length; i++) s += (p[i][0] - p[i - 1][0]) * (p[i][1] + p[i - 1][1]) / 2; return s; },
  'veto-05 | Programme : aire sous une courbe de concentration': (q) => appel(q, 'aire(T, C)'),
  'veto-05 | Changement de variable affine': (q) => { const m = grab(q.statement, /int_\{(-?\d+)\}\^\{(-?\d+)\} f\(u\)\\,du = (-?\d+).*int_\{(-?\d+)\}\^\{(-?\d+)\} f\((.+?)\)\\,dt/), k = m[3] / (m[2] - m[1]), w = (x) => 3 * k * ((2 * x - +m[1] - +m[2]) / (m[2] - m[1])) ** 2; const v = simpson((t) => w(val(m[6], { t })), +m[4], +m[5], 400); for (const d of [1, 2, 3, 4, 5]) if (Math.abs(v * d - Math.round(v * d)) < 1e-6) return frac(Math.round(v * d) / d); throw new Error('' + v); },
  'veto-05 | Changement de variable avec une racine': (q) => { const m = grab(q.statement, /int_0\^\{(\d+)\} (\d?)e\^/), n = Math.sqrt(+m[1]), I = simpson((t) => 2 * t * (m[2] || 1) * Math.exp(t), 0, n, 1000); for (let a = 0; a < 60; a++) for (let b = -20; b < 20; b++) if (Math.abs(a * Math.exp(n) + b - I) < 1e-4) return `(${a} ; ${b})`; throw new Error('I = ' + I); },
  'veto-05 | Se ramener à l\'intégrale de Gauss': (q) => { const t0 = grab(q.statement, /On a alors \$\\displaystyle\\int_\{-\\infty\}\^\{\+\\infty\} (.+?)\\,dx/)[1].replace(/e\^\{-\\frac\{(.*?)\}\{(\d+)\}\}/, 'e^{-($1)/$2}'), v = simpson(fonction(t0, 'x'), -60, 80, 4000) / Math.sqrt(2 * Math.PI); for (let d = 1; d < 8; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-4) return frac(Math.round(v * d) / d); throw new Error('K = ' + v); },
  'veto-05 | Où couper une intégrale infinie ?': (q) => {
    const e = +grab(q.statement, /10\^\{-(\d)\}/)[1]; let m = q.statement.match(/par \$\\dfrac\{(\d+)\}\{t\^2\}/); if (m) { let A = 1; while (m[1] / A > 10 ** -e + 1e-15) A++; return A; }
    m = grab(q.statement, /v\(t\) = (.+?)\$/); const v = fonction(m[1]); let A = 0, R = simpson(v, 0, 300, 6000); while (R > 10 ** -e) { R -= simpson(v, A, A + 1, 40); A++; } return A;
  },
  'veto-05 | Suite d\'intégrales avec un logarithme': (q) => { const m = grab(q.statement, /On a \$(\d?)I_\{(\d)\}/), I = (m[1] || 1) * simpson((x) => Math.log(x) ** m[2], 1, Math.E, 1000), ok = []; for (let a = -200; a <= 200; a++) { const b = I - a * Math.E; if (Math.abs(b - Math.round(b)) < 1e-6 && Math.abs(b) < 800) ok.push(`(${a} ; ${Math.round(b) + 0})`); } if (ok.length !== 1) throw new Error('couples ' + ok); return ok[0]; },
  'veto-05 | Exposition totale à un médicament': (q) => { const f = fonction(grab(q.statement, /C\(t\) = (.+?)\$/)[1]), E = simpson(f, 0, 200, 4000), m = q.statement.match(/éliminée est \$(\d+) \\times E/); return arr(E * (m ? +m[1] : 1), 3); },
  'veto-05 | Intégrales : juger des affirmations': (q) => multi(q, [
    [/\^\{\+\\infty\} \\dfrac\{dt\}\{t\^2\}\$ converge/, true], [/continue et positive/, true], [/théor|est dérivable, de dérivée/, true], [/impaire/, true], [/f \\le g/, true], [/Deux primitives/, true],
    [/\\to 0\$ quand/, false], [/^Si \$f\$ est continue sur \$\[0 ; 1\]\$ avec/, false], [/\\times/, false], [/= -2/, false], [/left\|/, false], [/longueur finie/, false]]),
  'veto-05 | Ordonner une preuve : l\'intégrale d\'une fonction impaire': (q) => ordre(q, [/Chasles/, /^Dans la première/, /^On remet/, /est impaire, donc/, /^La somme/]),
  'veto-05 | Ordonner une preuve : convergence sans primitive connue': (q) => ordre(q, [/^Pour \$t/, /^On intègre/, /^La dernière/, /^De plus/, /^Croissante/]),
  'veto-05 | Ordonner une preuve : une somme minorée par une intégrale': (q) => ordre(q, [/^Soit/, /^On intègre/, /^On ajoute/, /^Le membre/]),
  'veto-05 | Trouver l\'erreur : une intégration par parties': (q) => {
    const P = grab(q.statement, /int_0\^\{1\} \((.+?)\)\\,e\^t/)[1], p = fonction(P), I = simpson((t) => p(t) * Math.exp(t), 0, 1, 400), a = p(1) - p(0), J = a * (Math.E - 1), C = p(1) * Math.E - p(0);
    return premiereFausse(q, [(t) => +grab(t, /v'\(t\) = (-?\d+)/)[1] === a, (t) => proche(C + (/_0\^\{1\} -/.test(t) ? -J : J), I), (t) => proche(val(grab(t, /_0\^\{1\} = (.+?)\$/)[1]), C), (t) => proche(val(grab(t, /dt = (.+?)\$/)[1]), J), (t) => proche(val(grab(t, /I = (.+?)\$/)[1]), I)]);
  }
});

// ===================================================================== veto-06
/** Solution numérique (Runge-Kutta d'ordre 4) de y' = F(t, y) */
const rk4 = (F, t0, y0, t1, n = 2000) => { let t = t0, y = y0; const h = (t1 - t0) / n; for (let i = 0; i < n; i++) { const a = F(t, y), b = F(t + h / 2, y + h / 2 * a), c = F(t + h / 2, y + h / 2 * b), d = F(t + h, y + h * c); y += h / 6 * (a + 2 * b + 2 * c + d); t += h; } return y; };
Object.assign(SG, {
  'veto-06 | Retrouver l\'équation à partir d\'une solution': (q) => { const y = fonction(grab(q.statement, /y\(x\) = (.+?)\$/)[1], 'x'), d = (x) => pente(y, x), a = -(d(0.4) - d(0)) / (y(0.4) - y(0)), A = Math.round(a * 1e4) / 1e4; return `(${arr(A)} ; ${arr(d(0) + A * y(0), 4)})`; },
  'veto-06 | Pente d\'une courbe solution': (q) => { const m = grab(q.statement, /équation \$(.+?)\$ vérifie \$y\((-?\d+)\) = (-?\d+)/), [g, d] = m[1].replace('xy', 'x y').split(' = '), x = +m[2], y = +m[3]; if (g === 'y\'') return arr(val(d, { x, y })); return arr(val(d, { x, y }) - val(g.replace('y\'', '0'), { x, y })); },
  'veto-06 | Demi-vie d\'un médicament': (q) => { const T = +grab(q.statement, /demi-vie est de \$(\d+)\$/)[1], C0 = +grab(q.statement, /C\(0\) = (\d+)/)[1], k = Math.log(2) / T, m = q.statement.match(/bout de \$(\d+)\$ heures/); if (m) return arr(C0 * Math.exp(-k * m[1])); return arr(Math.log(C0 / +grab(q.statement, /est-elle de \$(\d+)\$/)[1]) / k); },
  'veto-06 | Lire l\'évolution d\'une solution sur la courbe de F': (q) => {
    const p = points(etiquette(q)), F = (y) => { const i = Math.min(5, Math.max(0, Math.floor(y))); return p[i][1] + (y - i) * (p[i + 1][1] - p[i][1]); }, suit = (y) => { for (let i = 0; i < 40000; i++) { y += 0.002 * F(y); if (y < 0 || y > 6) return NaN; } return Math.round(y * 1e3) / 1e3; };
    const m = q.statement.match(/y\(0\) = (\d+)/); if (m) return suit(+m[1]);
    const ok = p.map((a) => a[0]).filter((c) => p[c][1] === 0 && (c === 0 || suit(c - 0.3) === c) && (c === 6 || suit(c + 0.3) === c)); if (ok.length !== 1) throw new Error('stables ' + ok); return ok[0];
  },
  'veto-06 | Combiner deux solutions': (q) => { const p = +grab(q.statement, /fonction \$(-?\d+)u \+ kv/)[1], but = /homogène/.test(q.statement) ? 0 : 1; for (let k = -20; k < 20; k++) if (p * 7 + k * 7 === but * 7) return k; throw new Error('k'); },
  'veto-06 | Coefficient en 1/x': (q) => { const m = grab(q.statement, /y' ([+-]) \\dfrac\{(\d)\}\{x\}\\,y = 0\$ et \$y\(1\) = (\d+)\$.*Calcule \$y\((\d)\)/), a = (m[1] === '+' ? 1 : -1) * m[2]; return arr(rk4((x, y) => -a / x * y, 1, +m[3], +m[4]), 5); },
  'veto-06 | Programme : Euler jusqu\'à un seuil': (q) => appel(q, grab(q.statement, /renvoie (euler\(.+?\)) \?/)[1]),
  'veto-06 | Solution particulière sinusoïdale': (q) => { // le résidu de l'équation doit être nul en plusieurs points
    const m = grab(q.statement, /équation \$(.+?) = (\d+)\\(cos|sin)\((\d?)t\)\$/), w = +(m[4] || 1), F = +m[2], g = m[1].replace('y\'\'', 'u').replace('y\'', 'v'), ts = [0.1, 0.7, 1.3], ok = [];
    for (let A = -30; A <= 30; A++) for (let B = -30; B <= 30; B++) { if (ts.every((t) => { const c = Math.cos(w * t), s = Math.sin(w * t), y = A * c + B * s; return Math.abs(val(g, { u: -w * w * y, v: w * (B * c - A * s), y }) - F * (m[3] === 'cos' ? c : s)) < 1e-7; })) ok.push(`(${A} ; ${B})`); }
    if (ok.length !== 1) throw new Error('couples ' + ok); return ok[0];
  },
  'veto-06 | Poser y = z(x)e^{−ax}': (q) => { const m = grab(q.statement, /solution de \$y' ([+-]) (\d?)y = (.+?)\$ telle que \$y\(0\) = (-?\d+)/), a = (m[1] === '+' ? 1 : -1) * (m[2] || 1), f = fonction(m[3], 'x'), k = grab(q.statement, /y\((\d)\) = K\\,e(?:\^\{(-?\d+)\})?/); return arr(rk4((x, y) => f(x) - a * y, 0, +m[4], +k[1], 600) / Math.exp(+(k[2] || 1)), 4); },
  'veto-06 | Population avec prélèvement constant': (q) => { const F = fonction(grab(q.statement, /N' = (.+?)\$/)[1], 'N'), z = suiteEntiers(0, 12).filter((n) => Math.abs(F(n)) < 1e-9); if (z.length !== 2) throw new Error('équilibres ' + z); const st = z.filter((n) => F(n - 0.1) > 0 && F(n + 0.1) < 0), ins = z.filter((n) => F(n - 0.1) < 0 && F(n + 0.1) > 0); return `(${ins[0]} ; ${st[0]})`; },
  'veto-06 | Perfusion : temps pour atteindre le plateau': (q) => { const T = +grab(q.statement, /ln 2\}\{(\d+)\}/)[1], p = +grab(q.statement, /moins \$(\d+)/)[1] / 100, k = Math.log(2) / T; let n = 1; while (1 - Math.exp(-k * n * T) < p - 1e-12) n++; return n; },
  'veto-06 | De l\'intestin au sang : deux compartiments': (q) => { const m = grab(q.statement, /x' = -(\d?)x\$ avec \$x\(0\) = (\d+)\$, et \$y' = (\d?)x - (\d?)y/), a = +(m[1] || 1), b = +(m[4] || 1), X = +m[2]; const y = rk4((t, u) => (+(m[3] || 1)) * X * Math.exp(-a * t) - b * u, 0, 0, 1, 800); return arr(y / (Math.exp(-a) - Math.exp(-b)), 4); },
  'veto-06 | Équations différentielles : juger des affirmations': (q) => multi(q, [
    [/^La différence/, true], [/s'annule en un point/, true], [/^Si \$F\(c\)/, true], [/tendent vers \$\\dfrac/, true], [/pm 3i/, true], [/reste constante/, true],
    [/^La somme/, false], [/lambda e\^\{3x\}/, false], [/4y = 0/, false], [/^Tout équilibre/, false], [/temps fini/, false], [/Euler/, false]]),
  'veto-06 | Ordonner une preuve : toutes les solutions de y\' + ay = 0': (q) => ordre(q, [/^Soit/, /^On dérive/, /^L'exponentielle/, /^Sur l'intervalle/, /^En revenant/]),
  'veto-06 | Ordonner une preuve : la structure des solutions': (q) => ordre(q, [/^Soit/, /^On calcule/, /^Les deux parenthèses/, /^Donc/]),
  'veto-06 | Ordonner une preuve : résoudre le modèle logistique': (q) => ordre(q, [/ne s'annule pas, donc/, /^On remplace/, /^Cette équation/, /^La condition/, /^On revient/]),
  'veto-06 | Trouver l\'erreur : équation d\'ordre 1 avec condition initiale': (q) => {
    const m = grab(q.statement, /résout \$y' = (.+?)\$, avec \$y\(0\) = (-?\d+)/), F = (y) => val(m[1], { y }), y0 = +m[2], a = F(1) - F(0); let c;
    return premiereFausse(q, [(t) => { const h = fonction(grab(t, /lambda (e.+?)\$/)[1], 'x'); return proche(pente(h, 0.2), a * h(0.2), 1e-5); }, (t) => { c = +grab(t, /égale à \$(-?\d+)/)[1]; return F(c) === 0; }, (t) => +grab(t, /lambda = (-?\d+)/)[1] === y0 - c, (t) => { const y = fonction(grab(t, /y\(x\) = (.+?)\$/)[1], 'x'); return proche(y(0), y0) && proche(pente(y, 0.2), F(y(0.2)), 1e-5); }]);
  }
});

// ===================================================================== veto-07
/** f(x, y) lue dans l'énoncé (« xy » découpé en produit) */
const deuxVar = (tex) => { const s = tex.replace(/([xym](?:\^\d)?)(?=[xy])/g, '$1 ').replace(/([xym](?:\^\d)?)(?=[xy])/g, '$1 '); return (x, y, autres = {}) => val(s, Object.assign({ x, y }, autres)); };
const d1 = (f, x, y, h = 1e-3) => pente((t) => f(t, y), x, h), d2 = (f, x, y, h = 1e-3) => pente((t) => f(x, t), y, h);
Object.assign(SG, {
  'veto-07 | Niveau de la ligne qui passe par un point': (q) => { const f = deuxVar(grab(q.statement, /f\(x, y\) = (.+?)\$/)[1]), p = [...q.statement.matchAll(/[AB]\((-?\d+) ; (-?\d+)\)/g)].map((m) => f(+m[1], +m[2])); return p.length === 2 ? (p[0] === p[1] ? 'oui' : 'non') : p[0]; },
  'veto-07 | Dériver deux fois par rapport à la même variable': (q) => { const f = deuxVar(grab(q.statement, /f\(x, y\) = (.+?)\$/)[1]), m = grab(q.statement, /partial ([xy])\^2\}\((-?\d+), (-?\d+)\)/), x = +m[2], y = +m[3], h = 0.01, g = (t) => (m[1] === 'x' ? f(x + t, y) : f(x, y + t)); return arr((g(h) - 2 * g(0) + g(-h)) / h ** 2, 3); },
  'veto-07 | Estimer une valeur avec le gradient': (q) => { const m = grab(q.statement, /f\((\d), (\d)\) = (\d+)\$ et .*? = \((-?\d+), (-?\d+)\)/), n = grab(q.statement, /approchée de \$f\((.+?) ; (.+?)\)\$/); return arr(+m[3] + (val(n[1]) - m[1]) * m[4] + (val(n[2]) - m[2]) * m[5], 6); },
  'veto-07 | Lire un gradient sur une carte': (q) => { const e = etiquette(q), L = [...e.matchAll(/niveau (\d+), droite passant par \((\d) ; 0\) et \(0 ; (\d)\)/g)].map((m) => m.slice(1).map(Number)), c = +grab(e, /le niveau est (\d+)/)[1]; const S = new Set(L.map(([n, x, y]) => `(${arr((n - c) / x)} ; ${arr((n - c) / y)})`)); if (S.size !== 1) throw new Error('lignes incohérentes'); return [...S][0]; },
  'veto-07 | Effet de deux petites variations relatives': (q) => { // rapport exact pour des variations mille fois plus petites
    const f = deuxVar(grab(q.statement, /\$[VIDSP]\(x, y\) = (.+?)\$/)[1]), v = [...q.statement.matchAll(/(augmente|diminue) de \$(\d)/g)].map((m) => (m[1] === 'augmente' ? 1 : -1) * m[2] * 1e-5); return arr((f(2 * (1 + v[0]), 3 * (1 + v[1])) / f(2, 3) - 1) * 1e5, 2); },
  'veto-07 | Retrouver une fonction par son gradient': (q) => { // on suit le segment de (0, 0) au point
    const p = deuxVar(grab(q.statement, /partial_1 f\(x, y\) = (.+?)\$/)[1]), r = deuxVar(grab(q.statement, /partial_2 f\(x, y\) = (.+?)\$/)[1]), c = +grab(q.statement, /f\(0, 0\) = (-?\d+)/)[1], m = grab(q.statement, /Calcule \$f\((-?\d+), (-?\d+)\)/), a = +m[1], b = +m[2]; return arr(c + simpson((t) => a * p(a * t, b * t) + b * r(a * t, b * t), 0, 1, 10), 6);
  },
  'veto-07 | Une ligne de niveau qui est un cercle': (q) => { const f = deuxVar(grab(q.statement, /f\(x, y\) = (.+?)\$/)[1]), k = +grab(q.statement, /niveau \$(-?\d+)\$/)[1], a = -(f(1, 0) - f(-1, 0)) / 4, b = -(f(0, 1) - f(0, -1)) / 4; return arr(k - f(a, b)); },
  'veto-07 | Point le plus proche de trois points': (q) => { const P = [...q.statement.matchAll(/[ABC]\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]); let b = null; for (let x = -6; x <= 8; x++) for (let y = -6; y <= 8; y++) { const s = P.reduce((t, p) => t + (x - p[0]) ** 2 + (y - p[1]) ** 2, 0); if (!b || s < b[0]) b = [s, x, y]; } return `(${b[1]} ; ${b[2]})`; },
  'veto-07 | Imposer un point critique': (q) => { const t = grab(q.statement, /f\(x, y\) = (.+?) \+ px \+ qy\$/)[1], f = deuxVar(t), m = grab(q.statement, /point \$\((-?\d+), (-?\d+)\)\$/); return `(${arr(-d1(f, +m[1], +m[2]), 4)} ; ${arr(-d2(f, +m[1], +m[2]), 4)})`; },
  'veto-07 | Paramètre : minimum ou point col ?': (q) => { const f = deuxVar(grab(q.statement, /f\(x, y\) = (.+?)\$/)[1]), ok = (m) => { for (let i = 0; i < 720; i++) if (f(Math.cos(i * Math.PI / 720), Math.sin(i * Math.PI / 720), { m }) < 1e-9) return false; return f(-m, 2 * f(1, 0, { m }), { m }) > 1e-9; }; let m = 0; while (ok(m + 1)) m++; return m; },
  'veto-07 | Répartir une ressource': (q) => { const c = deuxVar(grab(q.statement, /racines : \$(.+?) = \d+\$/)[1]), S = +grab(q.statement, /racines : \$.+? = (\d+)\$/)[1], f = deuxVar(grab(q.statement, /f\(x, y\) = (.+?)\$/)[1]), p = c(1, 0), r = c(0, 1); let b = [-1]; for (let i = 0; i <= S * 12; i++) { const x = i / 12, y = (S - p * x) / r; if (y < -1e-9) break; const v = f(x, y); if (v > b[0] + 1e-9) b = [v, x, y]; } return `(${arr(b[1])} ; ${arr(b[2])})`; },
  'veto-07 | Deux variables : juger des affirmations': (q) => multi(q, [
    [/sur un ouvert/, true], [/^Si \$f\$ est de classe \$C\^2/, true], [/est la dérivée en \$a\$/, true], [/niveau \$9\$/, true], [/minimum global/, true], [/reste sur une ligne/, true],
    [/^Tout point critique/, false], [/2xy \+ x\^2/, false], [/f\(h, 0\)/, false], [/est le nombre/, false], [/g\(t\)/, false], [/carré/, false]]),
  'veto-07 | Ordonner une preuve : le gradient s\'annule en un extremum': (q) => ordre(q, [/^On fixe/, /^Pour \$x\$ proche/, /^Cette fonction/, /^Or/, /^On recommence/]),
  'veto-07 | Ordonner une preuve : un point critique qui n\'est pas un extremum': (q) => ordre(q, [/^On calcule/, /^Ces deux/, /^On compare/, /^Le long/, /^Aussi près/]),
  'veto-07 | Ordonner une preuve : un minimum global par forme canonique': (q) => { const f = deuxVar(grab(q.statement, /f\(x, y\) = (.+?)\$/)[1]), g = deuxVar(grab(q.statement, /dans \$f\$ : \$f\(x, y\) = (.+?)\$/)[1]); for (const [x, y] of [[1, 2], [3, -1], [-2, 5]]) if (f(x, y) !== g(x, y) || f(x, y) <= 0) throw new Error('forme canonique'); return ordre(q, [/^On regroupe/, /^On remplace/, /^C'est une somme/, /^Si/, /^On en déduit/]); },
  'veto-07 | Trouver l\'erreur : recherche d\'un point critique': (q) => {
    const f = deuxVar(grab(q.statement, /critique de \$f\(x, y\) = (.+?)\$/)[1]), pts = [[1, 2], [-1, 3], [0.5, -2]]; let P;
    return premiereFausse(q, [(t) => { const g = deuxVar(grab(t, /= (.+?)\$/)[1]); return pts.every((p) => proche(g(...p), d1(f, ...p), 1e-5)); }, (t) => { const g = deuxVar(grab(t, /= (.+?)\$/)[1]); return pts.every((p) => proche(g(...p), d2(f, ...p), 1e-5)); }, (t) => { const m = grab(t, /= \((-?\d+), (-?\d+)\)/); P = [+m[1], +m[2]]; return Math.abs(d1(f, ...P)) + Math.abs(d2(f, ...P)) < 1e-5; }, (t) => proche(f(...P), val(grab(t, /vaut \$(.+?)\$/)[1]))]);
  }
});

// Borne supérieure 1 des intégrales : affichée {{1}}, relue {1}
const net = (table) => { for (const k of Object.keys(table)) { const f = table[k]; table[k] = (q) => f(Object.assign({}, q, { statement: q.statement.replace(/\{\{1\}\}/g, '{1}').replace(/renvoie `([^`]+)`/g, 'renvoie $1') })); } return table; };
module.exports = net(SG);
// Outils réutilisés par sup_verify_vetob.js, non énumérables : le test ne lit que les recalculs
Object.defineProperty(module.exports, 'outils', { enumerable: false, value: { lance, programme, appel, evalue, val, lignes, maths, proche, premiereFausse, coefs, image, frac, ecrire, fact, etiquette, pente, points, arr, fonction, net, rk4, suiteEntiers } });
