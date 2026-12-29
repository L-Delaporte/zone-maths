// Copie allégée de js/generatorsCore.js (scripts/build_versions.js) : modifier la source.
window.MathsGenerators = {
_recentGeneratedStatements: {},
_recentStorageKey: 'maths_recent_rituel_statements_v2',
_statementKey(statement) {
const s = String(statement);
let h = 0x811c9dc5;
for (let i = 0; i < s.length; i++) {
h ^= s.charCodeAt(i);
h = Math.imul(h, 0x01000193);
}
return '#' + (h >>> 0).toString(36);
},
seededRandom(text) {
let h = 1779033703 ^ text.length;
for (let i = 0; i < text.length; i++) {
h = Math.imul(h ^ text.charCodeAt(i), 3432918353);
h = (h << 13) | (h >>> 19);
}
h = Math.imul(h ^ (h >>> 16), 2246822507);
h = Math.imul(h ^ (h >>> 13), 3266489909);
h ^= h >>> 16;
return () => {
h = (h + 0x6D2B79F5) | 0;
let t = Math.imul(h ^ (h >>> 15), 1 | h);
t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
},
withSeed(text, fn) {
const saved = Math.random;
Math.random = this.seededRandom(text);
try {
return fn();
} finally {
Math.random = saved;
}
},
_getRecentHistory(chapterId) {
return this._sharedHistory || this._personalHistory(chapterId);
},
_personalHistory(chapterId) {
if (!this._recentGeneratedStatements) this._recentGeneratedStatements = {};
if (!this._recentGeneratedStatements[chapterId]) {
try {
if (typeof window !== 'undefined' && window.localStorage) {
const raw = window.localStorage.getItem(this._recentStorageKey);
if (raw) {
const parsed = JSON.parse(raw);
if (parsed && typeof parsed === 'object') {
Object.keys(parsed).forEach(k => {
parsed[k] = Array.isArray(parsed[k]) ? parsed[k].map(e => (/^#[0-9a-z]{1,7}$/.test(e) ? e : this._statementKey(e))) : [];
});
this._recentGeneratedStatements = parsed;
}
}
}
} catch (e) { }
if (!this._recentGeneratedStatements[chapterId]) {
this._recentGeneratedStatements[chapterId] = [];
}
}
return this._recentGeneratedStatements[chapterId] || [];
},
_saveRecentStatement(chapterId, statement) {
if (!statement) return;
const list = this._personalHistory(chapterId);
const key = this._statementKey(statement);
const already = list.indexOf(key);
if (already !== -1) list.splice(already, 1); 
list.push(key);
if (list.length > 50) list.shift();
this._recentGeneratedStatements[chapterId] = list;
try {
if (typeof window !== 'undefined' && window.localStorage) {
window.localStorage.setItem(this._recentStorageKey, JSON.stringify(this._recentGeneratedStatements));
}
} catch (e) { }
},
randInt(min, max, exclude = []) {
let val;
do {
val = Math.floor(Math.random() * (max - min + 1)) + min;
} while (exclude.includes(val));
return val;
},
randChoice(arr) {
return arr[Math.floor(Math.random() * arr.length)];
},
shuffle(arr) {
const copy = [...arr];
for (let i = copy.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[copy[i], copy[j]] = [copy[j], copy[i]];
}
return copy;
},
gcd(a, b) {
a = Math.abs(a);
b = Math.abs(b);
while (b) {
const t = b;
b = a % b;
a = t;
}
return a;
},
simplifyFraction(num, den) {
if (den < 0) {
num = -num;
den = -den;
}
const g = this.gcd(num, den);
return [num / g, den / g];
},
formatFraction(num, den) {
const [n, d] = this.simplifyFraction(num, den);
if (d === 1) return `${n}`;
if (n < 0) return `-\\frac{${Math.abs(n)}}{${d}}`;
return `\\frac{${n}}{${d}}`;
},
formatSigned(n) {
return n >= 0 ? `+ ${n}` : `- ${Math.abs(n)}`;
},
formatSignedTerm(coeff, variable = 'x') {
if (coeff === 0) return '';
const sign = coeff > 0 ? '+ ' : '- ';
const absC = Math.abs(coeff);
const coeffStr = (absC === 1 && variable) ? '' : String(absC);
return `${sign}${coeffStr}${variable}`;
},
formatPoly(a, b, c) {
let coeffs;
if (Array.isArray(a)) {
coeffs = a;
} else if (c === undefined && b !== undefined) {
coeffs = [a, b];
} else {
coeffs = [a || 0, b || 0, c || 0];
}
const n = coeffs.length;
const parts = [];
for (let i = 0; i < n; i++) {
const coeff = coeffs[i];
if (coeff === 0) continue;
const power = n - 1 - i;
let varStr = '';
if (power === 1) varStr = 'x';
else if (power > 1) varStr = `x^${power}`;
if (parts.length === 0) {
if (power === 0) {
parts.push(String(coeff));
} else if (coeff === 1) {
parts.push(varStr);
} else if (coeff === -1) {
parts.push(`-${varStr}`);
} else {
parts.push(`${coeff}${varStr}`);
}
} else {
const sign = coeff > 0 ? '+ ' : '- ';
const absVal = Math.abs(coeff);
if (power === 0) {
parts.push(`${sign}${absVal}`);
} else if (absVal === 1) {
parts.push(`${sign}${varStr}`);
} else {
parts.push(`${sign}${absVal}${varStr}`);
}
}
}
return parts.length ? parts.join(' ') : '0';
},
formatCoef(a) {
if (a === 1) return '';
if (a === -1) return '-';
return this.formatDecimal(a);
},
roundNum(x, digits = 10) {
if (!Number.isFinite(x)) return x;
return +(+x).toFixed(digits);
},
formatDecimal(x, opts = {}) {
const { text = false, maxDecimals = 10 } = opts;
if (typeof x === 'string') x = parseFloat(x.replace(',', '.'));
if (!Number.isFinite(x)) return String(x);
const v = +x.toFixed(maxDecimals);
const s = String(Object.is(v, -0) ? 0 : v);
if (/e/i.test(s)) return s;
return s.replace('.', text ? ',' : '{,}');
},
eqOrApprox(num, den, dec = 2) {
const v = num / den;
const r = this.roundNum(v, dec);
return Math.abs(r - v) < 1e-9 ? `= ${this.formatDecimal(r)}` : `\\approx ${this.formatDecimal(r)}`;
},
formatThousands(n) {
const sign = n < 0 ? '-' : '';
return sign + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
},
fracAnswer(num, den) {
const [n, d] = this.simplifyFraction(num, den);
return d === 1 ? `${n}` : `${n}/${d}`;
},
_polishMath(tex) {
let s = tex;
const signe = (r) => (m, exposant) => (exposant ? m : r);
s = s.replace(/([\^_]\s*)?\+\s*-\s*(?!>)/g, signe('- ')).replace(/([\^_]\s*)?-\s*-\s*(?!>)/g, signe('+ ')).replace(/([\^_]\s*)?\+\s*\+\s*/g, signe('+ ')).replace(/([\^_]\s*)?-\s*\+\s*/g, signe('- ')); 
s = s.replace(/(^|[\s(\[=+\-])1([xyn])(?![a-zA-Z])/g, '$1$2');
s = s.replace(/((?![CHLRSTW])[a-zA-Z])\^(?:\{1\}(?!\d)|1(?![\d{]))/g, (m, c, i, all) => {
const estIdentite = !/[\w\\]$/.test(all.slice(0, i)) && new RegExp(`^\\s*=\\s*${c}(?![\\w{^])`).test(all.slice(i + m.length));
return estIdentite ? m : c;
});
s = s.replace(/(\d)\.(\d)/g, '$1{,}$2');
s = s.replace(/\\left\((\d+(?:\{,\}\d+)?|\\d?frac\{\d+\}\{\d+\})\\right\)|\((\d+(?:\{,\}\d+)?)\)/g, (m, a, b, i, all) => {
const before = all.slice(0, i).trimEnd();
const after = all.slice(i + m.length).trimStart();
if (!before && !after) return m; 
const leftOk = !before || /(?:=|\+|\(|\\times|\\div|\\implies|\\iff|\\approx)$/.test(before)
|| /[\w)}\]]\s*-$/.test(before);
const rightOk = !after || /^(?:=|\+|-|\)|\}|\]|,|;|<|>|\\times|\\div|\\implies|\\iff|\\approx|\\le|\\ge|\\right)/.test(after)
|| (after[0] === '^' && /^\d+$/.test(a || b)); 
return leftOk && rightOk ? (a || b) : m;
});
const membres = s.split('=');
if (membres.length > 2) s = membres.filter((m, i) => !i || m.trim() !== membres[i - 1].trim()).join('=').trimEnd();
return s;
},
_polishText(str) {
if (typeof str !== 'string' || !str) return str;
const re = /(<svg[\s\S]*?<\/svg>)|(<[^>]*>|```[\s\S]*?```|`[^`\n]*`)|(\$\$[\s\S]*?\$\$)|(\$[^$]*?\$)/g;
let out = '';
let last = 0;
let m;
const fixText = (t) => t.replace(/(\d)\.(\d)/g, '$1,$2');
str = str.replace(/(^|[\s(*:;,.])[Ll]es (?=(?:\*\*)?\$\\[dt]?frac\{1\}\{\d+\}\$)/g, '$1');
while ((m = re.exec(str))) {
out += fixText(str.slice(last, m.index));
if (m[1]) {
out += m[1]
.replace(/<[^>]*>/g, tag => tag.replace(/-?\d+(?:\.\d+)?e-\d+|-?\d+\.\d{3,}/gi, n => String(+(+n).toFixed(2))))
.replace(/>([^<]*)</g, (mm, txt) => '>' + fixText(txt) + '<');
} else if (m[2]) {
out += m[2];
} else if (m[3]) {
out += '$$' + this._polishMath(m[3].slice(2, -2)) + '$$';
} else {
out += '$' + this._polishMath(m[4].slice(1, -1)) + '$';
}
last = m.index + m[0].length;
}
out += fixText(str.slice(last));
return out;
},
UN_NOMS: 'élèves|personnes|patients|malades|individus|femmes|hommes|filles|garçons|enfants|médecins|fumeurs|visiteurs|passagers|candidats|abonnés|adhérents|habitants|animaux|chiens|oiseaux|poissons|amis|ans|années|jours|heures|minutes|secondes|semaines|séances|euros|centimes|litres|tonnes|mètres|unités|dizaines|centaines|milliers|dixièmes|centièmes|parts|morceaux|cubes|carreaux|carrés|cases|triangles|rectangles|angles|côtés|arêtes|faces|sommets|segments|intervalles|graduations|rangs|arcs|tours|lignes|colonnes|rangées|couches|secteurs|points|valeurs|nombres|entiers|chiffres|multiples|diviseurs|facteurs|termes|coefficients|éléments|solutions|racines|zéros|issues|possibilités|façons|tirages|lancers|essais|boules|billes|jetons|cartes|perles|tests|guérisons|réponses|notes|livres|cahiers|crayons|stylos|photos|pages|œufs|bouteilles|balles|boîtes|cartons|paquets|sachets|places|sièges|tables|objets|articles|jouets|chocolats|bonbons|biscuits|gâteaux|fleurs|roses|tulipes|arbres|lettres|mots|étapes',
UN_ADJECTIFS: 'bleues|bleus|rouges|vertes|verts|jaunes|blanches|noires|noirs|positifs|négatifs|traités|allergiques|complètes|complets|coloriées|restantes|restants|égales|égaux|entières|favorables|possibles|supplémentaires|différentes|différents|gagnantes|gagnants',
_accordUn(str) {
if (typeof str !== 'string' || !/(?:^|[\s(«:*])\$?1\$?\*{0,2}[ \u00a0\u202f]/.test(str)) return str;
const re = this._unPluriel || (this._unPluriel = new RegExp(`(^|[\\s(«:*])(\\$1\\$|1)(\\*{0,2}[ \\u00a0\\u202f])((?:petites|grandes|petits|grands) )?(${this.UN_NOMS})( (?:${this.UN_ADJECTIFS}))?(?![A-Za-zÀ-ÖØ-öø-ÿœ'’-])`, 'g'));
const seul = (w) => (w === 'animaux' ? 'animal' : w === 'égaux' ? 'égal' : w.replace(/[sx]$/, ''));
return str.replace(re, (m, a, un, sp, petit, nom, adj, i) => {
const avant = str.slice(Math.max(0, i - 6), i + a.length);
if (/(?:[\d,−–+×÷/<>-]|[\d,−–+×÷/<>-]\$|(?:^|\s)(?:et|ou|sur))\s*\*{0,2}$/.test(avant)) return m;
return a + un + sp + (petit ? seul(petit.trim()) + ' ' : '') + seul(nom) + (adj ? ' ' + seul(adj.trim()) : '');
});
},
_exempleNeutre(q) {
if (!q || q.type !== 'exact' || typeof q.statement !== 'string' || !q.statement.includes('par exemple')) return q;
const plat = (s) => String(s).replace(/[\s$]/g, '').replace(/\{,\}/g, ',').replace(/(\d)\.(\d)/g, '$1,$2'), juste = plat(q.answer);
if (!juste || juste.length > 24) return q;
q.statement = q.statement.replace(/(par exemple :? ?\$?)((?:(?!par exemple)[^*\n])*)/g, (m, avant, suite) => {
let fin = 0;
for (let i = 1; i <= Math.min(suite.length, 40); i++) if (plat(suite.slice(0, i)) === juste && !/^(?:[\wà-ÿπ√∞°^]|[.,/]\d|\{,\}|\s*[;+*])/.test(suite.slice(i))) { fin = i; break; }
return fin ? avant + this._autreExemple(suite.slice(0, fin), q.answerType === 'lettres') + suite.slice(fin) : m;
});
return q;
},
_autreExemple(s, choix) {
const signe = /^-/.test(s) ? '-' : '';
if (/^[A-H]+$/.test(s)) return choix ? (s === 'BD' ? 'ACD' : 'BD') : s.length > 1 ? s.slice(1) + s[0] : s === 'A' ? 'B' : 'A';
if (/π/.test(s)) return signe + (/2π\/3/.test(s) ? '3π/4' : '2π/3');
if (/^-?\d+\/\d+$/.test(s)) return signe + (/3\/4/.test(s) ? '2/7' : '3/4');
if (/^-?\d*√\d+(?:\/\d+)?$/.test(s)) { const [un, autre] = s.includes('/') ? ['√3/2', '√2/2'] : ['3√2', '2√5']; return signe + (s.includes(un) ? autre : un); }
const liste = s.match(/^([([\]])(.*)([)[\]])$/);
if (liste) {
const l = liste[2].split(';'), n = l.map((v) => (/^\s*-?\d+\s*$/.test(v) ? Number(v) : NaN)), plus = (k) => { l[k] = l[k].replace(/-?\d+/, (d) => Number(d) + 1); };
if (n[1] === n[0] + 1) { plus(0); plus(1); } 
else if (n.some((v) => !Number.isNaN(v))) plus(n.findIndex((v) => !Number.isNaN(v)));
else l[0] = l[0].replace(/\d+(?!.*\d)/, (d) => Number(d) + 1);
return liste[1] + l.join(';') + liste[3];
}
return s.replace(/\d(?!.*\d)/, (d) => (d === '0' ? 5 : d === '1' ? 2 : d - 1)); 
},
_polishQuestion(q) {
if (!q || typeof q !== 'object') return q;
for (const f of ['statement', 'solution', 'hint1', 'hint2', 'hint3', 'title']) {
if (typeof q[f] === 'string') q[f] = this._polishText(q[f]);
}
if (Array.isArray(q.hints)) q.hints = q.hints.map(h => this._polishText(h));
if (Array.isArray(q.explanations)) q.explanations = q.explanations.map(e => this._polishText(e));
if (Array.isArray(q.fautes)) q.fautes = q.fautes.map(f => ({ ...f, a: q.options && typeof f.a === 'string' ? this._polishText(f.a) : f.a, m: this._polishText(f.m) }));
if (Array.isArray(q.steps)) {
q.steps.forEach(st => {
for (const f of ['label', 'question', 'hint', 'explanation']) {
if (typeof st[f] === 'string') st[f] = this._polishText(st[f]);
}
if (Array.isArray(st.options)) st.options = st.options.map(o => this._polishText(o));
});
}
if (Array.isArray(q.options)) {
const ans = q.answer;
const ci = (q.correctIndex !== undefined) ? q.correctIndex : q.options.indexOf(ans);
q.options = q.options.map(o => this._polishText(o));
if (q.choices) q.choices = q.options;
if (q.type === 'mcq' && ci >= 0 && ans !== undefined) q.answer = q.options[ci];
} else if (typeof q.answer === 'string' && q.answer.includes('$')) {
q.answer = this._polishText(q.answer);
}
return q;
},
resolveTier(tier) {
const t = parseInt(tier, 10);
return (t >= 1 && t <= 4) ? t : 1;
},
renderScratch(lines) {
const sr = (typeof window !== 'undefined' && window.ScratchRenderer) || (typeof ScratchRenderer !== 'undefined' ? ScratchRenderer : null);
if (sr && typeof sr.renderScript === 'function') {
return sr.renderScript(lines);
}
return `\`\`\`text\n${lines.join('\n')}\n\`\`\``;
},
registerCollege(methods) {
const G = this;
Object.keys(methods).forEach((key) => {
const original = methods[key];
G[key] = /^generate\w+$/.test(key)
? function (...args) { return G._polishQuestion(original.apply(this, args)); }
: original;
});
},
COLLEGE_CHAPTERS: [
'5N1', '5N2', '5N3', '5N4', '5N5', '5G1', '5G2', '5G3', '5G4', '5G5', '5G7', '5G6', '5D1', '5D2', '5P1', '5P2', '5A1',
'4N1', '4N2', '4N3', '4N4', '4N5', '4G1', '4G2', '4G3', '4G4', '4D1', '4D2', '4P1', '4P2', '4A1',
'N1', 'N2', 'N2bis', 'N3', 'N4', 'N5', 'G0', 'G1', 'G2', 'G2bis', 'G3', 'G4', 'G5', 'G6', 'G7', 'Org1', 'Org2', 'Org3', 'Org4', 'Algo', '3T1'
],
generate(chapterId, tier = null) {
return this.generateForChapter(chapterId, tier);
},
_orderQuestion(o) {
const n = o.etapes.length, place = [...Array(n).keys()];
do { for (let i = n - 1; i > 0; i--) { const j = this.randInt(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i) || (n > 2 && place.every((x, i) => x === n - 1 - i)));
const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
return {
type: 'exact', title: o.titre || (o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`),
skill: o.competence || (o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement'),
statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} étapes ?**\n\n*Écrire les ${n} lettres dans l'ordre, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
hint1: o.indice || 'Chercher d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
};
},
_multiQuestion(o) {
const list = this.shuffle(o.propositions.slice()), L = 'ABCDE';
const rep = list.map((x, i) => (x.v ? L[i] : '')).join('');
return {
type: 'exact', answerType: 'lettres', title: o.titre, skill: o.competence || 'Juger chaque proposition',
statement: `${o.sujet}\n\n${list.map((x, i) => `**${L[i]}.** ${x.t}`).join('\n\n')}\n\n**${o.question || 'Quelles sont les propositions justes ?'}**\n\n*Une ou plusieurs réponses possibles. Écrire leurs lettres, par exemple ACD.*`,
answer: rep, placeholder: 'Ex. : ACD', hint1: o.indice, hint2: o.indice2 || `Il y a ${rep.length} proposition${rep.length > 1 ? 's justes' : ' juste'}.`,
solution: `Réponse : **${rep}**.\n\n${list.map((x, i) => `**${L[i]}. ${x.v ? 'Juste' : 'Faux'}.** ${x.p}`).join('\n\n')}`
};
},
ERROR_RATE: 0.12,
SCHEMA_RATE: 0.18,
METHODE_RATE: 0.1,
COMPLEMENT_RATE: 0.18,
FAMILY_RATE: 0.11,
FAMILY_MAX: 0.5,
_familyRate: undefined,
COMPLEMENT_RATE_SUP: 0.45, 
_complementRate: undefined,
_errorQuestion(spec, chapterId, tier) {
if (!spec) return null;
const fix = spec.reponse !== undefined && Math.random() < 0.8;
const work = spec.lignes.map((l, i) => `**Ligne ${i + 1}** : ${l.t || l}`).join('\n\n');
const ask = fix ? `Ce travail contient une erreur. ${spec.demande}`
: 'Ce travail contient une erreur. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*';
return Object.assign({
chapterId, tier, type: 'exact',
title: `${fix ? 'Corriger' : 'Trouver'} l'erreur : ${spec.sujet}`,
skill: spec.competence || 'Repérer et corriger une erreur',
statement: `${spec.intro}\n\n${work}\n\n${ask}`,
hint1: spec.indice, hint2: spec.indice2,
solution: `La première ligne fausse est la **ligne ${spec.fausse}**. ${spec.pourquoi}\n\n**Travail corrigé.** ${spec.correction}`,
_erreur: { type: spec.type, lignes: spec.lignes, fausse: spec.fausse, corriger: fix, reponse: spec.reponse, v: spec.v, cible: spec.cible, arrondi: spec.arrondi }
}, fix ? Object.assign({ answer: String(spec.reponse), placeholder: 'Le résultat juste' }, spec.plus)
: { answer: String(spec.fausse), acceptedAnswers: [`ligne ${spec.fausse}`], placeholder: 'Numéro de la ligne' });
},
generateForChapter(chapterId, tier = null, mastery = null, _variationAttempt = 0) {
let resolvedTier = 1;
if (tier !== null && tier !== undefined) {
resolvedTier = parseInt(tier, 10);
} else if (mastery !== null && mastery !== undefined) {
const m = parseFloat(mastery);
if (m < 25) resolvedTier = 1;
else if (m < 50) resolvedTier = 2;
else if (m < 75) resolvedTier = 3;
else resolvedTier = 4;
} else if (typeof window !== 'undefined' && window.MathsAdaptiveEngine && window.MathsAdaptiveEngine.state) {
resolvedTier = window.MathsAdaptiveEngine.state.currentTier || 1;
}
if (isNaN(resolvedTier) || resolvedTier < 1 || resolvedTier > 4) {
resolvedTier = 1;
}
const loader = typeof window !== 'undefined' && window.MathsDataLoader;
if (loader && typeof loader.isMissing === 'function' && loader.isMissing(chapterId)) {
console.error(`[Générateurs] Chapitre ${chapterId} non chargé`);
return null;
}
let q;
const collegeGen = this.COLLEGE_CHAPTERS.includes(chapterId) ? this['generate' + chapterId] : null;
if (collegeGen === undefined) {
console.error(`[Générateurs] Chapitre ${chapterId} non chargé`);
return null;
}
const errorGen = this['erreur_' + chapterId], schemaGen = this['schema_' + chapterId], methodeGen = this['methode_' + chapterId], chance = Math.random(), draw = this._formDraw !== undefined ? this._formDraw : chance;
let form = 'socle';
const familyTable = this['familles_' + chapterId], families = (typeof familyTable === 'function' && familyTable.call(this)[resolvedTier]) || [];
if (families.length && Math.random() < (this._familyRate !== undefined ? this._familyRate : Math.min(this.FAMILY_MAX, this.FAMILY_RATE * families.length))) {
q = this._polishQuestion(this.randChoice(families)());
if (q) form = 'famille';
}
if (q) { } else if (typeof errorGen === 'function' && (resolvedTier === 2 || resolvedTier === 3) && draw < this.ERROR_RATE) {
q = this._polishQuestion(this._errorQuestion(errorGen.call(this, resolvedTier), chapterId, resolvedTier));
if (q) form = 'erreur';
} else if (typeof schemaGen === 'function' && resolvedTier < 4 && draw > 1 - this.SCHEMA_RATE) {
q = this._polishQuestion(schemaGen.call(this, resolvedTier));
if (q) form = 'schema';
} else if (typeof methodeGen === 'function' && resolvedTier < 4 && draw >= this.ERROR_RATE && draw < this.ERROR_RATE + this.METHODE_RATE) {
q = methodeGen.call(this, resolvedTier);
if (q) { q = this._polishQuestion(q); form = 'methode'; }
}
const complementGen = this['complement_' + chapterId];
if (!q && typeof complementGen === 'function' && Math.random() < (!/^(?:L[123]|capes|agreg|crpe|sante|pass|veto)-/.test(chapterId) ? this.COMPLEMENT_RATE : this._complementRate !== undefined ? this._complementRate : /^(?:L[23]-PRF|L1-CAL|L3-HOL|L3-EDQ|pass-12|agreg-28)$/.test(chapterId) ? 0.85 : this.COMPLEMENT_RATE_SUP)) {
q = complementGen.call(this, resolvedTier);
if (q) { q = this._polishQuestion(q); form = 'complement'; }
}
switch (q ? 'done' : typeof collegeGen === 'function' ? 'college' : 'other') {
case 'done': break;
case 'college': q = collegeGen.call(this, resolvedTier, mastery); break;
default: {
const dynName = 'generate' + chapterId;
if (chapterId && chapterId !== 'ForChapter' && chapterId !== 'Series' && typeof this[dynName] === 'function') {
const dyn = this._polishQuestion(this[dynName](resolvedTier, mastery));
if (dyn) {
q = dyn;
break;
}
}
if (typeof window !== 'undefined' && window.MathsAdvancedGenerators && typeof window.MathsAdvancedGenerators.generate === 'function') {
const adv = window.MathsAdvancedGenerators.generate(chapterId, resolvedTier);
if (adv) {
q = adv;
break;
}
}
const capesExos = (typeof window !== 'undefined' && window.CAPES_EXERCISES && window.CAPES_EXERCISES[chapterId]) ? window.CAPES_EXERCISES[chapterId] : null;
const proofExos = (typeof window !== 'undefined' && window.PROOF_EXERCISES && window.PROOF_EXERCISES[chapterId]) ? window.PROOF_EXERCISES[chapterId] : null;
const exos = ((typeof window !== 'undefined' && window.MATHS_EXERCISES && window.MATHS_EXERCISES[chapterId]) ? window.MATHS_EXERCISES[chapterId] : null) || capesExos || proofExos || [];
if (exos.length) {
const matchingTierExos = exos.filter(e => e.tier === resolvedTier);
const pool = matchingTierExos.length > 0 ? matchingTierExos : exos;
const seen = this._getRecentHistory(chapterId);
const seenRank = e => seen.indexOf(this._statementKey(e.statement));
const unseen = pool.filter(e => seenRank(e) === -1);
const oldest = pool.slice().sort((a, b) => seenRank(a) - seenRank(b))
.slice(0, Math.ceil(pool.length / 2));
const base = this.randChoice(unseen.length > 0 ? unseen : oldest);
if (typeof window !== 'undefined' && window.MathsAdvancedGenerators && typeof window.MathsAdvancedGenerators.mutateExercise === 'function') {
q = window.MathsAdvancedGenerators.mutateExercise(base, resolvedTier);
} else {
q = JSON.parse(JSON.stringify(base));
q.id = `${base.id}-dyn-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}
} else {
if (chapterId.startsWith('capes-') || chapterId.startsWith('agreg-') || chapterId.includes('-PRF') || chapterId.startsWith('L1-') || chapterId.startsWith('L2-') || chapterId.startsWith('L3-')) {
const prefix = chapterId.split('-')[0];
const allExosObj = Object.assign({}, (typeof window !== 'undefined' && window.MATHS_EXERCISES) || {}, (typeof window !== 'undefined' && window.CAPES_EXERCISES) || {}, (typeof window !== 'undefined' && window.PROOF_EXERCISES) || {});
const fallbackKey = Object.keys(allExosObj).find(k => k.startsWith(prefix) && allExosObj[k].length > 0);
if (fallbackKey && allExosObj[fallbackKey].length > 0) {
const base = this.randChoice(allExosObj[fallbackKey]);
q = JSON.parse(JSON.stringify(base));
q.id = `${chapterId}-fallback-${Date.now()}`;
q.chapterId = chapterId;
} else {
const capesPool = (typeof window !== 'undefined' && window.CAPES_EXERCISES && window.CAPES_EXERCISES['capes-01']) ? window.CAPES_EXERCISES['capes-01'] : [];
if (capesPool.length > 0) {
const base = this.randChoice(capesPool);
q = JSON.parse(JSON.stringify(base));
q.id = `${chapterId}-capesfallback-${Date.now()}`;
q.chapterId = chapterId;
} else {
q = null;
}
}
} else {
q = typeof this.generateN1 === 'function' ? this.generateN1(resolvedTier, mastery) : null;
}
}
break;
}
}
if (q) for (const f of ['statement', 'solution', 'hint1', 'hint2', 'hint3']) if (typeof q[f] === 'string') q[f] = this._accordUn(q[f]);
this._exempleNeutre(q);
if (q && q.statement) {
const recent = this._getRecentHistory(chapterId);
if (recent.includes(this._statementKey(q.statement)) && _variationAttempt < 15) {
return this.generateForChapter(chapterId, resolvedTier, mastery, _variationAttempt + 1);
}
if (!this._noRecentSave) this._saveRecentStatement(chapterId, q.statement);
}
if (q) {
q.form = form; 
if (!q.id) {
q.id = `${chapterId}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}
if (!q.chapterId) {
q.chapterId = chapterId;
}
if (!q.tier) {
q.tier = resolvedTier;
}
if (q.type === 'mcq') {
this.shuffleMcq(q);
}
}
return q;
},
shuffleMcq(exo) {
if (!exo || exo.type !== 'mcq') return exo;
if (!exo.options && exo.choices) {
exo.options = [...exo.choices];
}
if (!exo.options || exo.options.length <= 1) return exo;
let correctIdx = (exo.correctIndex !== undefined) ? exo.correctIndex : exo.options.indexOf(exo.answer);
if (correctIdx < 0 || correctIdx >= exo.options.length) {
console.error('QCM non mélangé (bonne réponse introuvable) :', exo.id || exo.statement);
return exo;
}
const uniqueOptions = [];
const uniqueExplanations = [];
let newCorrectIdx = 0;
exo.options.forEach((opt, idx) => {
const existingIdx = uniqueOptions.indexOf(opt);
if (existingIdx === -1) {
if (idx === correctIdx) newCorrectIdx = uniqueOptions.length;
uniqueOptions.push(opt);
if (exo.explanations) uniqueExplanations.push(exo.explanations[idx]);
} else if (idx === correctIdx) {
newCorrectIdx = existingIdx;
}
});
const items = uniqueOptions.map((opt, i) => ({
opt,
exp: uniqueExplanations[i] !== undefined ? uniqueExplanations[i] : null,
isCorrect: i === newCorrectIdx
}));
for (let i = items.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[items[i], items[j]] = [items[j], items[i]];
}
exo.options = items.map(it => it.opt);
exo.choices = exo.options;
if (exo.explanations) {
exo.explanations = items.map(it => it.exp);
}
exo.correctIndex = items.findIndex(it => it.isCorrect);
exo.answer = exo.options[exo.correctIndex];
exo._mcqShuffled = true;
return exo;
},
_ritualLength(q) {
return String(q.statement)
.replace(/<svg[\s\S]*?<\/svg>/gi, '')
.replace(/<[^>]+>/g, '')
.replace(/^\s*\*\(?Saisir[^\n]*\*\s*$/gim, '')
.replace(/\s+/g, ' ')
.trim().length;
},
_ritualNeedsCalculator(q) {
const tools = typeof window !== 'undefined' ? window.MathsExamTools : null;
return tools && typeof tools.needsCalculator === 'function'
? tools.needsCalculator(q)
: /calculatrice|arrondi|valeur approch|\\approx|≈|Arc(cos|sin|tan)/i.test(`${q.statement}\n${q.solution || ''}\n${q.hint1 || ''}`);
},
isRitualQuestion(q) {
if (!q || !q.statement) return false;
if (this._ritualNeedsCalculator(q)) return false;
return this._ritualLength(q) <= this.RITUAL_MAX_LENGTH;
},
RITUAL_MAX_LENGTH: 260,
pickRitualQuestion(chapterId, tier = 1, used = null) {
const prev = this._noRecentSave;
this._noRecentSave = true;
let q = null;
try { q = this._pickRitualCandidate(chapterId, tier, used); } finally { this._noRecentSave = prev; }
if (q && q.statement && !prev) this._saveRecentStatement(chapterId, q.statement);
return q;
},
pickByTitle(chapterId, tier, title, { typed = '', tries = 600 } = {}) {
const prev = this._noRecentSave;
this._noRecentSave = true;
try {
for (let k = 0; k < tries; k++) {
let q = null;
this._complementRate = k % 4 === 3 ? 1 : 0;
this._familyRate = k < tries / 2 ? 0 : 1; 
try { q = this.generateForChapter(chapterId, tier); } catch (e) { q = null; }
if (!q || q.title !== title) continue;
if (typed) q = this._typedFromMcq(q, typed);
if (q && q.type === 'exact') return q;
}
} finally { this._noRecentSave = prev; this._complementRate = undefined; this._familyRate = undefined; }
return null;
},
drawTwin(exercise, chapterId, { tries = 400, maxMs = 300 } = {}) {
const tier = parseInt(exercise.tier, 10) || 1;
const end = Date.now() + maxMs; 
const prev = this._noRecentSave;
this._noRecentSave = true;
const aim = { erreur: 0, schema: 1, methode: this.ERROR_RATE + this.METHODE_RATE / 2, socle: 0.5, complement: 0.5 }[exercise.form];
try {
for (let k = 0; k < tries && Date.now() < end; k++) {
let q = null;
this._complementRate = k % 2;
this._formDraw = k % 4 < 2 ? aim : undefined;
this._familyRate = exercise.form === 'famille' ? 1 : 0;
try { q = this.generateForChapter(chapterId, tier); } catch (e) { q = null; }
if (q && q.title === exercise.title && q.solution && q.statement && q.statement !== exercise.statement) return Object.assign(q, { tier });
}
} finally { this._noRecentSave = prev; this._complementRate = undefined; this._familyRate = undefined; this._formDraw = undefined; }
return null;
},
_typedFromMcq(q, note) {
const { options, correctIndex, mcq, explanations, answerTex, ...rest } = q;
const statement = `${q.statement.replace(/\s*\*Saisir[^*]*\*\s*$/, '')}\n\n*${note}*`;
if (q.type === 'exact') return { ...rest, statement };
const tex = String((options || [])[correctIndex] || '').replace(/\$/g, '').split('=').pop().trim();
if (!/^-?(?:\\frac\{\d*(?:\\sqrt\{\d+\}|\\pi|\d)\}\{\d+\}|\d*(?:\\sqrt\{\d+\}|\\pi|\d))$/.test(tex)) return null;
const answer = tex.replace(/\\frac\{(.+)\}\{(\d+)\}$/, '$1/$2').replace(/\\sqrt\{(\d+)\}/, '√$1').replace('\\pi', 'π');
return { ...rest, type: 'exact', answer, statement };
},
_pickRitualCandidate(chapterId, tier = 1, used = null) {
const candidates = [];
const tryTier = (t, tries) => {
for (let k = 0; k < tries; k++) {
let q = null;
try { q = this.generateForChapter(chapterId, t); } catch (e) { q = null; }
if (!q || !q.statement) continue;
if (used && used.has(q.statement)) continue;
if (this.isRitualQuestion(q)) return q;
candidates.push(q);
}
return null;
};
const start = Math.max(1, Math.min(4, tier || 1));
for (let t = start; t >= Math.max(1, start - 1); t--) {
const q = tryTier(t, t === start ? 6 : 4);
if (q) return q;
}
if (!candidates.length) {
let q = null;
try { q = this.generateForChapter(chapterId, start); } catch (e) { q = null; }
return q;
}
const calc = q => (this._ritualNeedsCalculator(q) ? 1 : 0);
candidates.sort((a, b) => (calc(a) - calc(b)) || (this._ritualLength(a) - this._ritualLength(b)));
if (calc(candidates[0])) {
for (let t = Math.max(1, start - 1); t >= 1; t--) {
for (let k = 0; k < 24; k++) {
let q = null;
try { q = this.generateForChapter(chapterId, t); } catch (e) { q = null; }
if (q && q.statement && !(used && used.has(q.statement)) && !this._ritualNeedsCalculator(q)) return q;
}
}
}
return candidates[0];
},
generateSeries(chapterIds = ['N1'], count = 5, options = {}) {
const ritual = !!(options && options.ritual);
const series = [];
const usedStatementsInSeries = new Set();
const validChaps = (chapterIds && chapterIds.length) ? chapterIds : ['N1'];
let chapterPlan = [];
while (chapterPlan.length < count) {
const batch = this.shuffle(validChaps);
chapterPlan = chapterPlan.concat(batch);
}
chapterPlan = chapterPlan.slice(0, count);
for (let i = 0; i < count; i++) {
const cid = chapterPlan[i];
let tier = 1;
const progress = i / Math.max(1, count - 1);
if (progress >= 0.8) tier = 4;
else if (progress >= 0.5) tier = 3;
else if (progress >= 0.25) tier = 2;
else tier = 1;
if (Math.random() < 0.35) {
const delta = Math.random() < 0.5 ? -1 : 1;
tier = Math.max(1, Math.min(4, tier + delta));
}
let q = ritual ? this.pickRitualQuestion(cid, tier, usedStatementsInSeries) : this.generateForChapter(cid, tier);
let attempts = 0;
while (!ritual && q && q.statement && usedStatementsInSeries.has(q.statement) && attempts < 16) {
const altTier = attempts < 5 ? tier : ((attempts % 4) + 1);
q = this.generateForChapter(cid, altTier);
attempts++;
}
if (q && q.statement) {
usedStatementsInSeries.add(q.statement);
this._saveRecentStatement(cid, q.statement);
}
if (q) {
q.seriesIndex = i + 1;
series.push(q);
}
}
return series;
}
};
