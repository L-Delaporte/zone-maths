'use strict';
/**
 * Relations numériques écrites en LaTeX dans un cours, un corrigé ou un indice : « $\dfrac{3}{4} \times 8 = 6$ » est recalculé.
 *
 * fausses(texte) renvoie celles qui sont fausses : [{ tex, gauche, signe, droite }]. Signes lus : =, ≈, <, >, ≤, ≥, ≠, enchaînés ou
 * non, sur plusieurs lignes (aligned, gathered). Une expression qui contient une lettre, un mot ou une unité est ignorée : pas de fausse alerte.
 * Admis : degrés écrits d'un seul côté (360 \div 5 = 72^\circ), et une relation dite fausse par le texte voisin (« 15 < 12 est faux », « impossible »).
 * Utilisé par test_egalites.js (cours et exercices rédigés) et test_familles.js (corrigés tirés au sort).
 */
const RELATIONS = { '=': '=', '\\approx': '≈', '\\simeq': '≈', '<': '<', '>': '>', '\\lt': '<', '\\gt': '>', '\\leq': '≤', '\\leqslant': '≤', '\\le': '≤', '\\geq': '≥', '\\geqslant': '≥', '\\ge': '≥', '\\neq': '≠', '\\ne': '≠' };
const COUPURES = new Set(['\\iff', '\\Leftrightarrow', '\\Longleftrightarrow', '\\Rightarrow', '\\Longrightarrow', '\\implies', '\\quad', '\\qquad', '\\to', '\\in', '\\notin', '\\mapsto', ',', ';', '\\land', '\\lor', '\\equiv', '\\mid', '\\nmid']);
const FONCTIONS = { '\\ln': Math.log, '\\log': Math.log10, '\\exp': Math.exp, '\\cos': Math.cos, '\\sin': Math.sin, '\\tan': Math.tan };
const JETON = /(\s+|\\[,;:!]|~|&|\\(?:displaystyle|left|right|bigl|bigr|Bigl|Bigr|big|Big|limits|phantom\{[^{}]*\})(?![a-zA-Z]))|(\d+(?:(?:\\,|\{\\,\}|\\ )\d{3}(?!\d))*(?:\{,\}\d+(?:\\,\d{3})*|\.\d+)?)|(\\text\{[^{}]*\}|\\(?:mathrm|mathbf|textbf)\{[^{}]*\})|(\\[a-zA-Z]+|\\[%{}|\\ ])|([\s\S])/gy;

/** Découpe en jetons [{ t, v }] ; t : n nombre, x texte, c commande, s signe */
function jetons(tex) {
  const out = []; JETON.lastIndex = 0; let m; tex = tex.trim();
  while (JETON.lastIndex < tex.length && (m = JETON.exec(tex))) {
    if (m[1] !== undefined) continue;
    if (m[2] !== undefined) out.push({ t: 'n', v: Number(m[2].replace(/\\,|\{\\,\}|\\ /g, '').replace('{,}', '.')), brut: m[2] });
    else if (m[3] !== undefined) out.push({ t: 'x', v: m[3] });
    else if (m[4] !== undefined) out.push({ t: 'c', v: m[4] });
    else out.push({ t: 's', v: m[5] === '\u2212' ? '-' : m[5] });
  }
  return out;
}

class Illisible extends Error {}
/** Valeur d'une suite de jetons, ou null si ce n'est pas un calcul purement numérique */
function valeur(liste) {
  const J = liste.slice();
  let i = 0; const non = () => { throw new Illisible(); }; const voit = (v) => J[i] && J[i].v === v && J[i].t !== 'x';
  const groupe = () => { // argument de \frac, \sqrt, exposant
    if (voit('{')) { i++; const x = somme(); if (!voit('}')) non(); i++; return x; }
    const j = J[i++]; if (!j || j.t !== 'n' || !/^\d+$/.test(j.brut)) non();
    if (j.brut.length > 1) { J.splice(i, 0, { t: 'n', v: Number(j.brut.slice(1)), brut: j.brut.slice(1) }); return Number(j.brut[0]); }
    return j.v;
  };
  const somme = () => { let x = produit(); while (voit('+') || voit('-')) { const s = J[i++].v; const y = produit(); x = s === '+' ? x + y : x - y; } return x; };
  const debute = () => J[i] && (voit('(') || voit('\\{') || voit('[') || (J[i].t === 'c' && (/^\\(?:[dt]?frac|cfrac|sqrt|pi)$/.test(J[i].v) || FONCTIONS[J[i].v])));
  const produit = () => {
    let x = signe();
    for (;;) {
      if (voit('\\times') || voit('\\cdot') || voit('*')) { i++; x *= signe(); } else if (voit('\\div') || voit('/')) { i++; x /= signe(); } else if (debute()) x *= puissance(); else return x;
    }
  };
  const signe = () => (voit('-') ? (i++, -signe()) : voit('+') ? (i++, signe()) : puissance());
  const suite = (x) => { // facteurs accolés : factorielle, pourcentage, degré, exposant
    for (;;) {
      if (voit('!')) { i++; if (!Number.isInteger(x) || x < 0 || x > 170) non(); let f = 1; for (let k = 2; k <= x; k++) f *= k; x = f; }
      else if (voit('\\%')) { i++; x /= 100; }
      else if (voit('^')) {
        i++;
        if (voit('\\circ')) { i++; x *= Math.PI / 180; continue; }
        if (voit('{') && J[i + 1] && J[i + 1].v === '\\circ' && J[i + 2] && J[i + 2].v === '}') { i += 3; x *= Math.PI / 180; continue; }
        x = Math.pow(x, voit('-') ? (i++, -groupe()) : groupe());
      } else return x;
    }
  };
  const puissance = () => suite(atome());
  const atome = () => {
    const j = J[i]; if (!j) non();
    if (j.t === 'n') { i++; if (J[i] && J[i].t === 'n') non(); return j.v; }
    if (j.t === 'x') non();
    for (const [a, b] of [['(', ')'], ['[', ']'], ['{', '}'], ['\\{', '\\}'], ['|', '|']]) if (voit(a)) { i++; const x = somme(); if (!voit(b)) non(); i++; return a === '|' ? Math.abs(x) : x; }
    if (/^\\(?:[dt]?frac|cfrac)$/.test(j.v)) { i++; const a = groupe(), b = groupe(); if (b === 0) non(); return a / b; }
    if (j.v === '\\sqrt') { i++; let n = 2; if (voit('[')) { i++; n = somme(); if (!voit(']')) non(); i++; } const x = groupe(); return n % 2 && x < 0 ? -Math.pow(-x, 1 / n) : Math.pow(x, 1 / n); }
    if (j.v === '\\pi') { i++; return Math.PI; }
    if (FONCTIONS[j.v]) { i++; let e = 1; if (voit('^')) { i++; e = groupe(); } let x = debute() || (J[i] && J[i].t === 'n') ? suite(atome()) : non(); if (voit('\\pi')) { i++; x *= Math.PI; } return Math.pow(FONCTIONS[j.v](x), e); }
    if (j.v === 'e' && J[i + 1] && J[i + 1].v === '^') { i++; return Math.E; }
    return non();
  };
  try { if (!J.length) return null; const x = somme(); return i === J.length && Number.isFinite(x) ? x : null; } catch (e) { if (e instanceof Illisible) return null; throw e; }
}

/** Suites de relations d'une formule : [[morceau, signe, morceau, signe, …], …], chaque morceau étant une liste de jetons */
function chaines(tex) {
  if (/\\begin\{(?!aligned|gathered|align\*?|split)/.test(tex)) return []; // matrices, systèmes, tableaux
  if (/^\s*\+/.test(tex)) return []; // « la case de gauche $+ 6{,}3 = 10$ »
  const entier = /^\s*\{(.*)\}\s*$/s.exec(tex); // « ${2 + 3 = 5}$ » : accolades qui empêchent seulement une coupure de ligne
  if (entier && !/^[^{]*\}/.test(entier[1])) tex = entier[1];
  const J = jetons(tex.replace(/\\(?:begin|end)\{[a-z*]+\}(?:\{[^{}]*\}|\[[^\]]*\])?/g, ' ').replace(/\\\\(?:\[[^\]]*\])?/g, '\\\\'));
  const out = []; let c = [[]], prof = 0;
  const ferme = () => { if (c.length > 1) out.push(c); c = [[]]; };
  J.forEach((j, k) => {
    if (j.t !== 'x' && (j.v === '{' || j.v === '(' || j.v === '[')) prof++;
    if (j.t !== 'x' && (j.v === '}' || j.v === ')' || j.v === ']')) prof--;
    if (prof <= 0 && j.t !== 'n' && j.t !== 'x') {
      if (RELATIONS[j.v]) { c.push(RELATIONS[j.v], []); return; }
      if (j.v === '\\\\') { if (!(J[k + 1] && RELATIONS[J[k + 1].v] && J[k + 1].t !== 'x')) ferme(); return; } // ligne suivante : même calcul si elle commence par un signe
      if (COUPURES.has(j.v)) { ferme(); return; }
    }
    c[c.length - 1].push(j);
  });
  ferme();
  return out;
}

const PROCHE = (a, b, e) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
/** Un nombre écrit seul, ou en écriture scientifique : { v, pas } où pas est l'unité de son dernier chiffre écrit (300 : à la centaine) ; sinon null */
function seul(J) {
  let K = J.filter((j) => j.v !== '\\%' && j.v !== '\\circ'); if (K[0] && K[0].v === '-') K = K.slice(1);
  if (!K.length || K[0].t !== 'n') return null;
  const brut = K[0].brut.replace(/\\,|\{\\,\}|\\ /g, ''), d = (brut.split('{,}')[1] || '').length, pas = Math.pow(10, d ? -d : (brut.match(/0*$/)[0] || '').length);
  const reste = K.slice(1).filter((j) => j.v !== '^');
  if (!reste.length) return { pas: pas * (J.some((j) => j.v === '\\%') ? 0.01 : 1) };
  const dix = valeur(K.slice(2)); return K[1].v === '\\times' && K[2] && K[2].brut === '10' && K[3] && K[3].v === '^' && dix ? { pas: pas * dix } : null; // 1{,}6 \times 10^{19}
}
/** b (morceau J) est-il un arrondi de l'une des valeurs déjà écrites ? Calcul à droite : ordre de grandeur. Données elles-mêmes arrondies : une unité et demie du dernier chiffre. */
function arrondi(avant, b, J) {
  const n = seul(J);
  return avant.some(({ v, J: K }) => (n ? Math.abs(v - b) <= n.pas * (K.some((j) => j.t === 'n' && j.brut.includes('{,}')) ? 1.6 : 0.5001) + 1e-12 : Math.abs(v - b) <= 0.16 * Math.max(Math.abs(v), Math.abs(b)) + 1e-9));
}
const JUSTE = {
  '=': (a, b) => PROCHE(a, b, 1e-9), '<': (a, b) => a < b, '>': (a, b) => a > b, '≤': (a, b) => a <= b + 1e-12, '≥': (a, b) => a >= b - 1e-12, '≠': (a, b) => !PROCHE(a, b, 1e-12)
};
const DOTS = /^\\(?:l|c)?dots$/;
const estDegre = (J) => J.some((j) => j.v === '\\circ') && !J.some((j) => FONCTIONS[j.v]);
/** Relations fausses d'une suite de morceaux [jetons, signe, jetons, …] ; sansDegre : le signe ° n'est qu'une unité */
function verifie(c, sansDegre) {
  const out = [], points = c.map((x, k) => !(k % 2) && x.length > 1 && x.length < 4 && DOTS.test(x[x.length - 1].v)); // « 0,333… » est une valeur approchée
  const v = c.map((x, k) => {
    if (k % 2) return x;
    if (points[k]) x = x.slice(0, -1);
    if (x.some((j) => DOTS.test(j.v))) return null;
    return valeur(sansDegre && estDegre(x) ? x.filter((j) => j.v !== '\\circ' && j.v !== '^') : x);
  });
  for (let k = 1; k < c.length; k += 2) {
    const a = v[k - 1], b = v[k + 1], signe = v[k]; if (a === null || b === null) continue;
    let bon;
    if (signe === '≈' || (signe === '=' && (points[k - 1] || points[k + 1]))) {
      const avant = []; for (let i = k - 1; i >= 0 && (i === k - 1 || '=≈'.includes(v[i + 1])); i -= 2) if (v[i] !== null) avant.push({ v: v[i], J: c[i] });
      bon = signe === '≈' ? arrondi(avant, b, c[k + 1]) : PROCHE(a, b, 0.02);
    } else bon = JUSTE[signe](a, b);
    if (!bon) out.push({ gauche: a, signe, droite: b });
  }
  return out;
}

const MODULAIRE = /modulo|\\pmod|\\mathbb\{[ZF]\}|\\mathbb [ZF]|congru|corps fini/; // 16 = -1 dans Z/17Z
/** Relation que le texte voisin dit fausse, ou suppose par l'absurde : « 15 < 12 est faux », « on aurait 1 = 0 » */
const DITE_FAUSSE = /\b(?:fau(?:x|sse)|impossible|absurde|contradiction|contredit|aucune solution|pas de solution|n'est pas|ne vérifie pas|et non|au lieu de|(?:aur|ser|donner|imposer|obtiendr|devr|vaudr|faudr|entraîner|signifier|voudr)ai(?:t|ent))|élève (?:trouve|écrit|affirme|calcule|répond|obtient)/i;
const HYPOTHESE = /\b(?:condition|non\b|si\b|sinon|arr[êe]te|toujours|jamais|vrai)/i; // pour une comparaison de deux nombres seulement
const CALCUL = /\d ?(?:\\times|\+|\\div)/;
function fausses(texte) {
  if (MODULAIRE.test(String(texte))) return [];
  const out = [], s = String(texte).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]+`/g, '');
  for (const m of s.matchAll(/\$\$([\s\S]+?)\$\$|\$((?:\\\$|[^$])+?)\$/g)) {
    const tex = m[1] || m[2], fin = m.index + m[0].length;
    if (!/[=<>≈]|\\(?:approx|simeq|leq|geq|le|ge|neq|ne|lt|gt)/.test(tex)) continue;
    // le contexte est la phrase : du dernier point (ou de la ligne) au suivant
    const debut = s.slice(Math.max(0, m.index - 140), m.index).split(/(?<=[.!?])\s|\n/).pop(), suite = s.slice(fin, fin + 70).split(/[.!?]\s|\n/)[0];
    if (DITE_FAUSSE.test(debut + ' ' + suite) || /impossible|absurde|contradiction|aucune solution/i.test(s.slice(fin, fin + 160)) || (!CALCUL.test(tex) && HYPOTHESE.test(debut.slice(-45) + ' ' + suite.slice(0, 60)))) continue;
    if (/^[^=]*\d = \d[\d\\,{} ]*$/.test(tex) && !CALCUL.test(tex) && /^\s[a-zà-ÿ]/i.test(s.slice(fin)) && !/[\\^]/.test(tex.replace(/\\,/g, ''))) continue; // « $1 = 10$ dixièmes »
    if (/^\s*\?/.test(s.slice(fin))) continue; // « A-t-on $\dfrac{1}{3} = 0{,}33$ ? »
    // « $\dfrac{1}{4} = 25$ % » : le signe % qui suit la formule compte ; « $30 + 20 = 50$ % » est admis aussi
    const avec = /^[\s\u00a0\u202f]*%/.test(s.slice(fin)) ? chaines(`${tex}\\%`) : null;
    chaines(tex).forEach((c, k) => {
      const lectures = [verifie(c), verifie(c, true)]; if (avec) lectures.push(verifie(avec[k] || c));
      if (lectures.every((l) => l.length)) for (const f of lectures[0]) out.push(Object.assign(f, { tex, autour: s.slice(Math.max(0, m.index - 60), m.index).replace(/\s+/g, ' ') }));
    });
  }
  return out;
}

module.exports = { fausses, chaines, valeur, jetons };
if (require.main === module) { // essai : node scripts/tests/egalites.js
  const assert = require('assert'), v = (t) => valeur(jetons(t));
  for (const [t, x] of [['3 \\times 5', 15], ['-3^2', -9], ['(-3)^2', 9], ['\\dfrac{2}{3} + \\dfrac{1}{3}', 1], ['2\\sqrt{9}', 6], ['12\\,500{,}5', 12500.5], ['25\\,\\%', 0.25], ['5!', 120], ['\\cos(60^\\circ)', 0.5], ['2(3+4)', 14],
    ['\\sqrt[3]{-8}', -2], ['x + 1', null], ['3 \\text{ cm}', null], ['2^{-1}', 0.5], ['\\left(1 - \\dfrac{1}{2}\\right) \\times 4', 2], ['10^3', 1000], ['\\frac12', 0.5], ['7 \\div 2', 3.5], ['1 + -', null]]) { const r = v(t); assert(x === null ? r === null : Math.abs(r - x) < 1e-9, `${t} : ${r}`); }
  for (const [t, n] of [['$3 = 3$', 0], ['$3 + 1 = 5$', 1], ['$\\begin{aligned} A &= 2 + 3 \\\\ &= 6 \\end{aligned}$', 1], ['$\\begin{gathered} 2 + 3 = 5 \\\\ 6 < 7 \\end{gathered}$', 0], ['$5 \\div 6 = 0{,}8333\\ldots$', 0], ['$x = 3$ et $\\pi \\approx 3{,}14$', 0], ['$\\sum_{k=1}^{3} k = 6$', 0], ['$14 < 15$', 0], ['$2 \\neq 2$', 1], ['$1\\,000 = 10^3 = 100$', 1], ['$f(2) = 2 \\times 2 + 1 = 6$', 1],
    ['$\\dfrac{2}{3} \\approx 0{,}67$', 0], ['$\\dfrac{2}{3} \\approx 0{,}66$', 1], ['$360 \\div 5 = 72^\\circ$', 0], ['$150^\\circ = \\frac{5\\pi}{6}$', 0], ['$10 \\times \\sin(30^\\circ) = 5$', 0], ['$\\frac{12}{30} = 40$ %', 0], ['$\\frac{7}{25} \\times 100 = 28\\,\\%$', 1],
    ['On aurait $3 + 2 = 0$.', 0], ['On a $3 + 2 = 0$.', 1], ['$1 = 10$ dixièmes', 0], ['$2^{64} \\approx 1{,}8 \\times 10^{19}$', 0], ['$2^{64} \\approx 1{,}9 \\times 10^{19}$', 1], ['$1{,}5 \\le 1{,}648\\ldots$', 0], ['$\\left(\\frac12 \\ \\ \\frac12\\right) = 1$', 0]]) assert.strictEqual(fausses(t).length, n, t);
  console.log('✔ egalites.js');
}
