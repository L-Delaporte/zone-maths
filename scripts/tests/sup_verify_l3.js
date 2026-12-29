'use strict';
/**
 * Recalcul indépendant des familles de js/complementsL3.js (appelé par test_complements_sup.js).
 * Clé « chapitre | titre ». Chaque fonction relit l'énoncé et retrouve la réponse par une autre voie : groupes énumérés, corps finis
 * parcourus, intégrales et dérivées numériques, balayages. Outils communs : sup_tools.js.
 */
const { grab, num, matrices, ordre, multi, propositions, pgcd, simpson } = require('./sup_tools');

// ---------------------------------------------------------------- outils
const tuple = (l) => `(${l.join(';')})`;
const suite = (a, b) => [...Array(Math.max(0, b - a + 1))].map((_, i) => a + i);
const nums = (s) => (s.replace(/\{,\}/g, '.').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const proche = (a, b, e = 1e-6) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
const frac = (x) => { for (let d = 1; d <= 20000; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return d === 1 ? String(n + 0) : `${n}/${d}`; } throw new Error('fraction non trouvée : ' + x); };
const fracs = (l) => tuple(l.map(frac));
const seul = (l) => { if (l.length !== 1) throw new Error('solutions trouvées : ' + l); return l[0]; };
const premier = (n) => n > 1 && suite(2, n - 1).every((d) => n % d);
/** QCM : [expression de l'énoncé, expression de la bonne option] ; renvoie l'indice de l'option */
const choix = (q, table) => {
  const t = table.filter(([re]) => re.test(q.statement));
  if (t.length !== 1) throw new Error(`énoncé reconnu ${t.length} fois`);
  const hit = q.options.map((o, i) => [o, i]).filter(([o]) => t[0][1].test(o));
  if (hit.length !== 1) throw new Error(`option reconnue ${hit.length} fois`);
  return hit[0][1];
};
/** Rang de la première ligne fausse d'un raisonnement écrit : la ligne est reconnue par son texte, pas par son numéro */
const ligneFausse = (q, table) => {
  const lignes = [...q.statement.matchAll(/\*\*Ligne (\d)\*\* : ([^\n]*)/g)].map((m) => [m[1], m[2]]);
  const t = table.filter(([re]) => re.test(q.statement));
  if (t.length !== 1) throw new Error(`énoncé reconnu ${t.length} fois`);
  const hit = lignes.filter(([, s]) => t[0][1].test(s));
  if (hit.length !== 1) throw new Error(`ligne reconnue ${hit.length} fois`);
  return hit[0][0];
};
/** Expression LaTeX simple en fonction JavaScript des variables données : \frac, puissances, valeurs absolues, produits sans signe */
const fonction = (tex, vars) => {
  let s = tex.replace(/\\left|\\right|\\,|\\;|\s/g, '').replace(/\{,\}/g, '.').replace(/\\cdot|\\times/g, '*');
  for (let k = 0; k < 6; k++) s = s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/\\sqrt\{([^{}]*)\}/g, 'sqrt($1)').replace(/\^\{([^{}]*)\}/g, '**($1)').replace(/e\*\*/g, 'exp');
  s = s.replace(/\^(\d)/g, '**$1').replace(/\|([^|]*)\|/g, 'abs($1)').replace(/\\(sin|cos|ln|exp|arctan|tan|max|min)/g, '$1').replace(/\\pi/g, 'PI').replace(/ln/g, 'log').replace(/arctan/g, 'atan');
  s = s.replace(/(sin|cos|log|atan|tan)\(([^()]*)\)/g, '$1($2)');
  s = s.replace(/(^|\()-/g, '$10-');
  const v = vars.join('');
  s = s.replace(new RegExp(`(\\d|\\)|[${v}])(?=[${v}(]|sqrt|abs|sin|cos|log|atan|exp|max|PI)`, 'g'), (m, a, i, all) => (/[a-z]/i.test(a) && /[a-z]{2,}\d*$/i.test(all.slice(0, i + 1)) ? m : a + '*'));
  return new Function(...vars, `const { sin, cos, tan, atan, log, exp, sqrt, abs, max, min, PI } = Math; return ${s.replace(/;/g, ',')};`);
};

// Permutations de {1..n} : tableau des images
const cyclesTexte = (s) => [...s.matchAll(/\(([\d\\, ]+)\)/g)].map((m) => m[1].split(/\\,/).map(Number));
const appliquer = (listeCycles, x) => { for (let i = listeCycles.length - 1; i >= 0; i--) { const c = listeCycles[i], k = c.indexOf(x); if (k >= 0) x = c[(k + 1) % c.length]; } return x; };
const permTexte = (s, n) => { const c = cyclesTexte(s); return suite(1, n).map((x) => appliquer(c, x)); };
const comp = (s, t) => t.map((x) => s[x - 1]);
const inv = (s) => { const r = []; s.forEach((x, i) => { r[x - 1] = i + 1; }); return r; };
const ordrePerm = (s) => { let t = s, k = 1; while (t.some((x, i) => x !== i + 1)) { t = comp(t, s); k++; } return k; };
const signature = (s) => { let e = 1; s.forEach((x, i) => s.forEach((y, j) => { if (i < j && x > y) e = -e; })); return e; };
const permutations = (n) => { let out = [[]]; for (let k = 1; k <= n; k++) out = out.flatMap((p) => suite(0, p.length).map((i) => [...p.slice(0, i), k, ...p.slice(i)])); return out; };
/** Groupe engendré par des générateurs, pour une composition donnée ; éléments comparés par leur écriture */
const engendre = (gens, mul) => { const vu = new Map(gens.map((g) => [String(g), g])), file = [...vu.values()]; while (file.length) { const x = file.pop(); gens.forEach((g) => { const y = mul(x, g); if (!vu.has(String(y))) { vu.set(String(y), y); file.push(y); } }); } return [...vu.values()]; };
const distingue = (H, Gr, mul, inverse) => { const h = new Set(H.map(String)); return Gr.every((g) => H.every((x) => h.has(String(mul(mul(g, x), inverse(g)))))); };
/** Classes de conjugaison d'un groupe énuméré */
const classes = (Gr, mul, inverse) => { const vu = new Set(), out = []; Gr.forEach((x) => { if (vu.has(String(x))) return; const c = new Set(Gr.map((g) => String(mul(mul(g, x), inverse(g))))); c.forEach((y) => vu.add(y)); out.push(c.size); }); return out; };
/** Nombre d'orbites d'un ensemble d'éléments sous des générateurs */
const orbites = (X, gens) => { const vu = new Set(); let n = 0; X.forEach((x) => { if (vu.has(String(x))) return; n++; const file = [x]; vu.add(String(x)); while (file.length) { const y = file.pop(); gens.forEach((g) => { const z = g(y); if (!vu.has(String(z))) { vu.add(String(z)); file.push(z); } }); } }); return n; };

// ---------------------------------------------------------------- L3-GRP1
/** Ordres des éléments d'un petit groupe écrit en LaTeX : deux groupes abéliens finis sont isomorphes si et seulement si ces listes sont égales */
const ordresGroupe = (t) => {
  let m, l;
  if ((m = t.match(/^\(\\mathbb\{Z\}\/(\d+)\\mathbb\{Z\}\)\^\{\\times\}$/))) {
    const n = +m[1]; l = suite(1, n - 1).filter((k) => pgcd(k, n) === 1).map((a) => { let x = a, k = 1; while (x !== 1) { x = x * a % n; k++; } return k; });
  } else if ((m = t.match(/^\\mathfrak\{([SA])\}_(\d)$/))) l = permutations(+m[2]).filter((s) => m[1] === 'S' || signature(s) === 1).map(ordrePerm);
  else if ((m = t.match(/^\\mathbb\{U\}_\{(\d+)\}$/))) { const n = +m[1]; l = suite(0, n - 1).map((j) => { let k = 1; while (Math.abs(Math.sin(Math.PI * j * k / n)) > 1e-9) k++; return k; }); } else {
    const f = t.split(' \\times ').map((x) => +grab(x, /^\\mathbb\{Z\}\/(\d+)\\mathbb\{Z\}$/)[1]); let el = [[]];
    f.forEach((n) => { el = el.flatMap((e) => suite(0, n - 1).map((x) => [...e, x])); });
    l = el.map((e) => { let k = 1; while (e.some((x, i) => x * k % f[i])) k++; return k; });
  }
  return l.sort((a, b) => a - b).join(',');
};
const groupeTexte = (t, n) => {
  const m = t.match(/^\\mathfrak\{([SA])\}_(\d)$/);
  if (m) return permutations(+m[2]).filter((s) => m[1] === 'S' || signature(s) === 1);
  return engendre(grab(t, /^\\langle (.*) \\rangle$/)[1].split(/, \\; /).map((g) => permTexte(g, n)), comp);
};
const GRP1 = {
  'L3-GRP1 | Ordre et signature d\'une permutation donnée par ses images': (q) => { const s = matrices(q.statement)[0][1]; return tuple([ordrePerm(s), signature(s)]); },
  'L3-GRP1 | Classes modulo un sous-groupe': (q) => {
    const n = +grab(q.statement, /G = \\mathbb\{Z\}\/(\d+)/)[1], g = +grab(q.statement, /engendré par \$\\(?:bar|overline)\{(\d+)\}/)[1], a = +grab(q.statement, /classe \$\\(?:bar|overline)\{(\d+)\} \+ H/)[1];
    const H = new Set(suite(0, n - 1).map((k) => k * g % n)); return tuple([n / H.size, suite(0, n - 1).find((k) => H.has(((k - a) % n + n) % n))]);
  },
  'L3-GRP1 | Reconnaître les sous-groupes de Z/nZ': (q) => { const n = +grab(q.statement, /additif \$\\mathbb\{Z\}\/(\d+)/)[1]; return multi(q, (t) => { const l = nums(t); return l.every((a) => l.every((b) => l.includes(((a - b) % n + n) % n))); }); },
  'L3-GRP1 | Ordre d\'une classe dans un quotient': (q) => {
    const n = +grab(q.statement, /G = \\mathbb\{Z\}\/(\d+)/)[1], d = +grab(q.statement, /langle \\(?:bar|overline)\{(\d+)\}/)[1], x = +grab(q.statement, /classe \$\\(?:bar|overline)\{(\d+)\}/)[1];
    const H = new Set(suite(0, n - 1).map((k) => k * d % n)); let m = 1; while (!H.has(m * x % n)) m++; return m;
  },
  'L3-GRP1 | Ordre d\'un produit de cycles non disjoints': (q) => ordrePerm(permTexte(grab(q.statement, /\\sigma = ([^$]*)\$/)[1], 9)),
  'L3-GRP1 | Reste d\'une puissance avec le théorème d\'Euler': (q) => { const m = grab(q.statement, /de \$(\d+)\^\{(\d+)\}\$ par \$(\d+)\$/); return Number(BigInt(m[1]) ** BigInt(m[2]) % BigInt(m[3])); },
  'L3-GRP1 | Indice d\'un sous-groupe engendré': (q) => {
    const n = +grab(q.statement, /\(\\mathbb\{Z\}\/(\d+)/)[1], a = +grab(q.statement, /langle \\(?:bar|overline)\{(\d+)\}/)[1], I = suite(1, n - 1).filter((k) => suite(1, n - 1).some((j) => j * k % n === 1));
    return orbites(I, [(x) => x * a % n]); // les classes modulo H sont les orbites de la multiplication par a
  },
  'L3-GRP1 | Reconnaître les sous-groupes distingués': (q) => multi(q, (t) => { const [, h, g] = grab(t, /^\$(.*)\$ dans \$(.*)\$\.$/), n = Math.max(...nums(g), ...nums(h)); return distingue(groupeTexte(h, n), groupeTexte(g, n), comp, inv); }),
  'L3-GRP1 | Groupes isomorphes ou non': (q) => multi(q, (t) => { const [a, b] = grab(t, /^\$(.*)\$$/)[1].split(' \\simeq '); return ordresGroupe(a) === ordresGroupe(b); }),
  'L3-GRP1 | Groupes et quotients : juger des affirmations': (q) => multi(q, [
    [/^Si \$f : G/, true], [/^Tout sous-groupe d'un groupe cyclique/, true], [/^Si \$x\^2 = e\$/, true], [/^L'image réciproque/, true], [/^Le centre/, true], [/^Si \$\|G\| = 77/, true],
    [/^Si \$G\$ est fini et si \$d\$/, false], [/^La réunion/, false], [/^Si \$x\$ est d'ordre/, false], [/^Si \$K\$ est distingué/, false], [/^L'image directe/, false], [/^Un groupe dont tous/, false]]),
  'L3-GRP1 | Ordonner une preuve : un groupe d\'ordre premier est cyclique': (q) => ordre(q, [/^Comme \$p/, /^On considère/, /^Or \$p\$/, /^Donc/]),
  'L3-GRP1 | Ordonner une preuve : un groupe dont tous les carrés valent e est abélien': (q) => ordre(q, [/^Soit \$x/, /^Soient/, /^L'inverse d'un produit/, /^Chacun/]),
  'L3-GRP1 | Ordonner une preuve : un groupe est abélien si G/Z(G) est cyclique': (q) => ordre(q, [/^Soit \$aZ/, /^Soit \$x/, /^On revient/, /^On multiplie/, /^Cette dernière/]),
  'L3-GRP1 | Ordonner une preuve : un sous-groupe d\'indice 2 est distingué': (q) => ordre(q, [/^Il n'y a que deux/, /^On raisonne/, /^Il existe donc/, /^On simplifie/, /^Ainsi/]),
  'L3-GRP1 | Trouver l\'erreur : raisonnement sur un groupe': (q) => ligneFausse(q, [[/cherche l'ordre de \$xy/, /x\^2y\^2/], [/étudie le quotient/, /fait de \$G\/H\$ un groupe/], [/étudie le groupe \$\\mathfrak\{A\}_4/, /théorème de Lagrange/], [/morphisme injectif/, /on définit donc un morphisme/]]),
  'L3-GRP1 | Sous-groupes cycliques d\'un produit': (q) => {
    const [a, b, d] = grab(q.statement, /\/(\d+)\\mathbb\{Z\} \\times \\mathbb\{Z\}\/(\d+)\\mathbb\{Z\}\$ possède-t-il de sous-groupes cycliques d'ordre \$(\d+)/).slice(1).map(Number), S = new Set();
    suite(0, a - 1).forEach((x) => suite(0, b - 1).forEach((y) => { const h = new Set(suite(0, a * b).map((k) => `${k * x % a},${k * y % b}`)); if (h.size === d) S.add([...h].sort().join('|')); }));
    return S.size;
  },
  'L3-GRP1 | Quotient de Z² par deux vecteurs': (q) => {
    const [a, b] = nums(grab(q.statement, /u = \(([^)]*)\)/)[1]), [, d] = nums(grab(q.statement, /v = \(([^)]*)\)/)[1]);
    const dans = (x, y) => suite(-400, 400).some((k) => k * a === x && (y - k * b) % d === 0); // (x ; y) dans H ?
    let m = 1; while (!dans(m, 0)) m++;
    const rep = []; for (let x = 0; x < 9; x++) for (let y = 0; y < 12; y++) if (!rep.some(([u, v]) => dans(x - u, y - v))) rep.push([x, y]);
    return tuple([rep.length, m]);
  },
  'L3-GRP1 | Centre et groupe dérivé d\'un groupe d\'applications affines': (q) => {
    const n = +grab(q.statement, /bijections de \$\\mathbb\{Z\}\/(\d+)/)[1], C = nums(grab(q.statement, /c \\in \\\{([^}]*)\\\}/)[1]);
    const mul = ([c, b], [d, e]) => [c * d % n, (c * e + b) % n], Gr = C.flatMap((c) => suite(0, n - 1).map((b) => [c, b])), iv = (g) => Gr.find((h) => String(mul(g, h)) === '1,0');
    const Z = Gr.filter((z) => Gr.every((g) => String(mul(z, g)) === String(mul(g, z)))).length;
    return tuple([Z, engendre(Gr.flatMap((x) => Gr.map((y) => mul(mul(x, y), mul(iv(x), iv(y))))).filter((x, i, l) => l.findIndex((y) => String(y) === String(x)) === i), mul).length]);
  }
};

// ---------------------------------------------------------------- L3-GRP2
const S3 = permutations(3), memo = new Map(), cache = (k, f) => { if (!memo.has(k)) memo.set(k, f()); return memo.get(k); };
/** Une formule g·x est-elle une action de S3 ? Test des deux axiomes sur tous les éléments */
const actionS3 = (t) => {
  const loi = grab(t, /= ([^=]*)\$\.$/)[1], e = [1, 2, 3], fonc = /fonctions/.test(t);
  const lire = (mot, g, x) => [...mot.replace(/g\^\{-1\}/g, 'G').replace(/g\^2/g, 'gg')].reduce((p, c) => comp(p, c === 'g' ? g : c === 'G' ? inv(g) : x), e);
  if (fonc) { // (g.f)(x) = f(mot(g, x)) : une fonction sur G est un tableau de valeurs
    const mot = grab(loi, /^f\((.*)\)$/)[1], cle = String, agit = (g, f) => Object.fromEntries(S3.map((x) => [cle(x), f[cle(lire(mot, g, x))]])), f0 = Object.fromEntries(S3.map((x, i) => [cle(x), i]));
    return S3.every((g) => S3.every((h) => JSON.stringify(agit(g, agit(h, f0))) === JSON.stringify(agit(comp(g, h), f0))));
  }
  return S3.every((x) => String(lire(loi, e, x)) === String(x) && S3.every((g) => S3.every((h) => String(lire(loi, g, lire(loi, h, x))) === String(lire(loi, comp(g, h), x)))));
};
/** Coloriages d'un ensemble à n éléments, à k couleurs, sous des permutations de {0..n-1} */
const coloriages = (n, k, gens, garde = () => true) => {
  let X = [[]]; for (let i = 0; i < n; i++) X = X.flatMap((c) => suite(0, k - 1).map((x) => [...c, x]));
  return orbites(X.filter(garde), gens.map((g) => (c) => g.map((i) => c[i])));
};
/** Rotations d'un solide : action de deux générateurs de l'espace sur une liste de points */
const agir = (pts, f) => pts.map((p) => { const q = f(p); return pts.findIndex((r) => r.every((x, i) => Math.abs(x - q[i]) < 1e-9)); });
const QUART = ([x, y, z]) => [-y, x, z], TIERS = ([x, y, z]) => [y, z, x], DEMI = ([x, y, z]) => [-x, -y, z];
const axes = suite(0, 2).flatMap((i) => [1, -1].map((s) => [0, 1, 2].map((j) => (i === j ? s : 0))));
const cubeS = [1, -1].flatMap((x) => [1, -1].flatMap((y) => [1, -1].map((z) => [x, y, z]))), tetra = cubeS.filter(([x, y, z]) => x * y * z === 1);
const GRP2 = {
  'L3-GRP2 | Orbites d\'un groupe engendré par une permutation': (q) => {
    const s = matrices(q.statement)[0][1], k = +grab(q.statement, /l'orbite de \$(\d+)\$/)[1], o = new Set([k]); let x = k; for (let i = 0; i < 30; i++) { x = s[x - 1]; o.add(x); }
    return tuple([orbites(suite(1, s.length), [(y) => s[y - 1]]), o.size]);
  },
  'L3-GRP2 | Orbite et stabilisateur pour une multiplication': (q) => {
    const n = +grab(q.statement, /sous-groupe de \$\(\\mathbb\{Z\}\/(\d+)/)[1], a = +grab(q.statement, /langle \\(?:bar|overline)\{(\d+)\}/)[1], x = +grab(q.statement, /x = \\(?:bar|overline)\{(\d+)\}/)[1];
    const g = engendre([a], (u, v) => u * v % n); return tuple([new Set(g.map((y) => y * x % n)).size, g.filter((y) => y * x % n === x).length]);
  },
  'L3-GRP2 | Reconnaître une action de groupe': (q) => multi(q, actionS3),
  'L3-GRP2 | Compter les orbites à partir des points fixes': (q) => { // on retrouve les longueurs des cycles de sigma compatibles avec le tableau
    const fix = nums(grab(q.statement, /points fixes de \$\\sigma\^k\$ \| (.*) \|/)[1]), m = fix.length; let N = 0; const a = {};
    suite(1, m).filter((d) => m % d === 0).forEach((d) => { a[d] = (fix[d % m] - Object.keys(a).filter((e) => d % e === 0).reduce((s, e) => s + e * a[e], 0)) / d; N += a[d]; });
    if (Object.values(a).some((x) => x < 0 || x % 1)) throw new Error('tableau impossible'); return N;
  },
  'L3-GRP2 | Classe de conjugaison et centralisateur d\'une permutation': (q) => {
    const n = +grab(q.statement, /mathfrak\{S\}_\{(\d)\}/)[1], s = permTexte(grab(q.statement, /\\sigma = ([^$]*)\$/)[1], n);
    return cache('cc' + s, () => { const P = permutations(n); return tuple([new Set(P.map((t) => String(comp(comp(t, s), inv(t))))).size, P.filter((t) => String(comp(t, s)) === String(comp(s, t))).length]); });
  },
  'L3-GRP2 | Colorier une bande à demi-tour près': (q) => { const n = +grab(q.statement, /aria-label="Bande de (\d+) cases/)[1], k = +grab(q.statement, /couleur parmi \$(\d+)\$/)[1]; return cache(`bande${n},${k}`, () => coloriages(n, k, [suite(0, n - 1).reverse()])); },
  'L3-GRP2 | Calculer dans le groupe diédral': (q) => { // r : x -> x + 1 et s : x -> -x sur les sommets, numérotés modulo n
    const n = +grab(q.statement, /diédral \$D_\{(\d+)\}/)[1], mot = grab(q.statement, /produit \$g = ([^$]*)\$/)[1].split('\\,');
    const f = (x) => [...mot].reverse().reduce((y, m) => (m === 's' ? -y : y + (m === 'r' ? 1 : +grab(m, /r\^\{(\d+)\}/)[1])), x);
    const k = ((f(0) % n) + n) % n; if ((((f(1) - f(0)) % n) + n) % n !== 1) throw new Error('pas une rotation'); return k;
  },
  'L3-GRP2 | Compter les rotations d\'un solide régulier': (q) => { const [S, A] = grab(q.statement, /\$(\d+)\$ sommets et \$(\d+)\$ arêtes/).slice(1).map(Number); return tuple([2 * A, 2 * A / (/stabilisateur d'un sommet/.test(q.statement) ? S : A)]); }, // une rotation est déterminée par l'image d'une arête orientée
  'L3-GRP2 | Classes de conjugaison du groupe diédral': (q) => {
    const n = +grab(q.statement, /D_\{(\d+)\}/)[1], el = suite(0, n - 1).flatMap((k) => [[k, 1], [k, -1]]), mul = ([a, e], [b, f]) => [(a + e * b + n * n) % n, e * f], iv = (x) => el.find((y) => String(mul(x, y)) === '0,1');
    return classes(el, mul, iv).length;
  },
  'L3-GRP2 | Quand Sylow impose un sous-groupe distingué': (q) => multi(q, (t) => { const [N, p] = nums(t); let m = N; while (m % p === 0) m /= p; for (let k = p + 1; k <= m; k += p) if (m % k === 0) return false; return true; }),
  'L3-GRP2 | Nombre de p-Sylow d\'un groupe symétrique': (q) => { // on compte les sous-groupes engendrés par les éléments d'ordre p
    const n = +grab(q.statement, /mathfrak\{S\}_\{(\d)\}/)[1], p = +grab(q.statement, /de \$(\d)\$-sous-groupes/)[1];
    return cache(`syl${n},${p}`, () => { let c = 0; const vu = []; const poser = (s) => { if (s.length === n) { if (s.some((x, i) => x !== i + 1) && ordrePerm(s) === p) c++; return; } for (let x = 1; x <= n; x++) if (!vu[x]) { vu[x] = 1; poser([...s, x]); vu[x] = 0; } }; poser([]); return c / (p - 1); });
  },
  'L3-GRP2 | Actions et Sylow : juger des affirmations': (q) => multi(q, [
    [/ordre \$49\$/, true], [/ont le même ordre\.$/, true], [/ordre \$p\^2\$/, true], [/est distingué si et seulement/, true], [/^Dans \$\\mathfrak\{S\}_n\$/, true], [/un élément d'ordre \$p\$/, true],
    [/ordre \$15\$/, false], [/toujours le même stabilisateur/, false], [/le nombre d'orbites est/, false], [/unique sous-groupe d'ordre \$8\$/, false], [/ordre \$p\^3\$/, false], [/conjuguées dans \$\\mathfrak\{A\}_n/, false]]),
  'L3-GRP2 | Ordonner une preuve : théorème de Cayley': (q) => ordre(q, [/^Pour \$g/, /^L'application/, /^On cherche/, /^Le noyau est/, /^Enfin/]),
  'L3-GRP2 | Ordonner une preuve : relation orbite-stabilisateur': (q) => ordre(q, [/^Soient/, /^Cette condition/, /^Par cette équivalence/, /^Cette application/, /^Donc/]),
  'L3-GRP2 | Ordonner une preuve : stabilisateurs de deux points d\'une même orbite': (q) => ordre(q, [/^Soit \$h/, /^On fait agir/, /^Cette nouvelle/, /^Or \$h/]),
  'L3-GRP2 | Ordonner une preuve : le centre d\'un p-groupe n\'est pas réduit au neutre': (q) => ordre(q, [/^On fait agir/, /^L'orbite/, /^Les autres/, /^On additionne/, /^D'après/]),
  'L3-GRP2 | Ordonner une preuve : formule de Burnside': (q) => ordre(q, [/^On compte les couples/, /^On compte ces mêmes/, /^Dans cette seconde/, /^On regroupe/, /^Il reste/]),
  'L3-GRP2 | Ordonner une preuve : tout groupe d\'ordre p² est abélien': (q) => ordre(q, [/^\$G\$ est un/, /^D'après/, /^On suppose/, /^Un groupe dont/, /^Il ne reste que l'autre/]),
  'L3-GRP2 | Ordonner une preuve : tout groupe d\'ordre 15 est cyclique': (q) => ordre(q, [/^Les théorèmes/, /^Le \$3\$-Sylow/, /^Soient/, /^Ce commutateur/, /^On choisit/]),
  'L3-GRP2 | Trouver l\'erreur : actions de groupes et Sylow': (q) => ligneFausse(q, [[/coloriages des \$4\$ sommets/, /^Chaque orbite/], [/trois \$2\$-Sylow/, /n'ont que \$e\$ en commun/], [/ordre \$21\$/, /^\$n_3\$/], [/action de \$\\mathfrak\{S\}_4/, /^Ils sont donc égaux/]]),
  'L3-GRP2 | Colliers de perles de deux couleurs': (q) => {
    const [n, k] = grab(q.statement, /porte \$(\d+)\$ perles régulièrement espacées : \$(\d+)\$ rouges/).slice(1).map(Number);
    return cache(`col${n},${k}`, () => coloriages(n, 2, [suite(0, n - 1).map((i) => (i + 1) % n), suite(0, n - 1).map((i) => (n - i) % n)], (c) => c.reduce((s, x) => s + x, 0) === k));
  },
  'L3-GRP2 | Groupe non abélien d\'ordre p³': (q) => { // matrices triangulaires supérieures 3 x 3 à diagonale 1 sur F_p : (a, b, c)
    const p = Math.round(Math.cbrt(+grab(q.statement, /ordre \$(\d+) =/)[1]));
    return cache('h' + p, () => {
      const vu = new Uint8Array(p ** 3), id = (a, b, c) => (a * p + b) * p + c; let centre = 0, N = 0;
      suite(0, p - 1).forEach((a) => suite(0, p - 1).forEach((b) => suite(0, p - 1).forEach((c) => { // conjuguer (a, b, c) par (u, v, w) ajoute u c - a w au coin
        if (vu[id(a, b, c)]) return; let k = 0;
        for (let u = 0; u < p; u++) for (let w = 0; w < p; w++) { const y = id(a, (((b + u * c - a * w) % p) + p) % p, c); if (!vu[y]) { vu[y] = 1; k++; } }
        N++; if (k === 1) centre++;
      })));
      return tuple([centre, N]);
    });
  },
  'L3-GRP2 | Colorier un solide à rotation près': (q) => {
    const k = +grab(q.statement, /avec \$(\d+)\$ couleurs/)[1], quoi = grab(q.statement, /On colorie les \$\d+\$ ([^$]*) avec/)[1];
    const [pts, gens] = { 'faces d\'un cube': [axes, [QUART, TIERS]], 'sommets d\'un cube': [cubeS, [QUART, TIERS]], 'faces d\'un tétraèdre régulier': [tetra.map((p) => p.map((x) => -x)), [TIERS, DEMI]], 'arêtes d\'un tétraèdre régulier': [axes, [TIERS, DEMI]] }[quoi];
    return cache(quoi + k, () => coloriages(pts.length, k, gens.map((f) => agir(pts, f))));
  }
};

// ---------------------------------------------------------------- L3-ANN
/** Coefficients d'un polynôme écrit en LaTeX, par degrés croissants */
const coefs = (t, x = 'X') => {
  const c = [], s = t.replace(/\s|\{,\}/g, (m) => (m === '{,}' ? '.' : '')).replace(/-/g, '+-').split('+').filter(Boolean);
  s.forEach((m) => { const k = m.match(new RegExp(`^(-?[\\d.]*)(?:(${x})(?:\\^\\{?(\\d+)\\}?)?)?$`)); if (!k) throw new Error('monôme illisible : ' + m); const d = k[2] ? +(k[3] || 1) : 0, v = k[1] === '' ? 1 : k[1] === '-' ? -1 : +k[1]; c[d] = (c[d] || 0) + v; });
  return Array.from(c, (v) => v || 0);
};
const evalue = (c, x) => c.reduce((s, k, i) => s + k * x ** i, 0);
const modp = (a, n) => ((a % n) + n) % n;
/** Reste de la division d'un polynôme par un polynôme unitaire, modulo p */
const reste = (a, P, p) => { const c = a.map((x) => modp(x, p)), n = P.length - 1; for (let k = c.length - 1; k >= n; k--) { const t = c[k]; for (let j = 0; j <= n; j++) c[k - n + j] = modp(c[k - n + j] - t * P[j], p); } return suite(0, n - 1).map((i) => c[i] || 0); };
const prodPoly = (a, b) => { const c = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { c[i + j] += x * y; })); return c; };
const polynomeDe = (q) => coefs(grab(q.statement, /P = ([^$]*)\$/)[1]);
const irreductible = (P, p) => { // aucun diviseur unitaire de degré 1 à deg/2
  const n = P.length - 1; let l = [[1]];
  for (let d = 1; d <= n / 2; d++) { l = l.flatMap((t) => suite(0, p - 1).map((x) => [x, ...t])); if (l.some((D) => reste(P, D, p).every((x) => !x))) return false; }
  return true;
};
const ANN = {
  'L3-ANN | Racines d\'un polynôme dans un corps fini': (q) => { const p = +grab(q.statement, /mathbb\{F\}_\{(\d+)\}/)[1], P = polynomeDe(q); return suite(0, p - 1).filter((x) => reste(P, [modp(-x, p), 1], p)[0] === 0).length; },
  'L3-ANN | Cardinaux possibles d\'un corps fini': (q) => multi(q, (t) => { const n = nums(t)[0], d = suite(2, n).find((k) => n % k === 0); let m = n; while (m % d === 0) m /= d; return m === 1; }),
  'L3-ANN | Multiplier dans un quotient de Q[X]': (q) => { // on remplace x par les deux racines complexes de P
    const P = coefs(grab(q.statement, /\]\/\((.*?)\)\$/)[1]), [, f, g] = grab(q.statement, /produit \$\((.*?)\)\((.*?)\)\$/), c = prodPoly(coefs(f, 'x'), coefs(g, 'x'));
    const M = [[0, -P[0]], [1, -P[1]]], I = [[1, 0], [0, 1]], C = suite(0, 1).map((i) => suite(0, 1).map((j) => c[0] * I[i][j] + c[1] * M[i][j] + c[2] * (M[i][0] * M[0][j] + M[i][1] * M[1][j]))); // matrice compagnon
    return tuple([C[0][0], C[1][0]]);
  },
  'L3-ANN | Division euclidienne des entiers de Gauss': (q) => {
    const z = (k) => { const c = coefs(grab(q.statement, new RegExp(`\\$${k} = ([^$]*)\\$`))[1], 'i'); return [c[0], c[1]]; }, a = z('a'), b = z('b'); let best = [Infinity];
    suite(-9, 9).forEach((u) => suite(-9, 9).forEach((v) => { const s = [a[0] - b[0] * u + b[1] * v, a[1] - b[0] * v - b[1] * u], n = s[0] ** 2 + s[1] ** 2; if (n < best[0]) best = [n, u, v]; })); // le plus proche des entiers de Gauss
    return tuple([best[1], best[2], best[0]]);
  },
  'L3-ANN | Choisir le nombre premier du critère d\'Eisenstein': (q) => { const P = polynomeDe(q), n = P.length - 1; return seul(suite(2, 400).filter((p) => premier(p) && P[n] % p && P.slice(0, n).every((c) => c % p === 0) && P[0] % (p * p))); },
  'L3-ANN | Racine rationnelle d\'un polynôme à coefficients entiers': (q) => { const P = polynomeDe(q), S = new Set(); suite(1, 12).forEach((d) => suite(-60, 60).forEach((n) => { if (P.reduce((s, c, i) => s + c * n ** i * d ** (3 - i), 0) === 0) S.add(frac(n / d)); })); return seul([...S]); },
  'L3-ANN | Appartenir à un idéal engendré par deux éléments': (q) => { const [, n, l] = grab(q.statement, /I = \((\d+), \\; ([^$]*)\)\$/), P = polynomeDe(q); return suite(0, n - 1).find((k) => reste([P[0] + k, ...P.slice(1)], coefs(l), +n)[0] === 0); },
  'L3-ANN | Inverse dans un corps fini': (q) => {
    const p = +grab(q.statement, /mathbb\{F\}_\{(\d+)\}/)[1], P = polynomeDe(q), e = coefs(grab(q.statement, /l'inverse de \$([^$]*)\$/)[1], 'x');
    return tuple(seul(suite(0, p - 1).flatMap((a) => suite(0, p - 1).map((b) => [a, b])).filter((y) => String(reste(prodPoly(e, y), P, p)) === '1,0')));
  },
  'L3-ANN | Paramètre pour que le quotient soit un corps': (q) => { const p = +grab(q.statement, /mathbb\{F\}_\{(\d+)\}/)[1], P = coefs(grab(q.statement, /P_c = ([^$]*) \+ c\$/)[1]); return suite(0, p - 1).filter((c) => irreductible([c, ...P.slice(1)], p)).length; },
  'L3-ANN | Reconnaître les idéaux maximaux': (q) => multi(q, (t) => {
    let m;
    if ((m = t.match(/^\$(\d+)\\mathbb\{Z\}\$ dans/))) return premier(+m[1]);
    if ((m = t.match(/^\$\((\d+), X\)\$ dans \$\\mathbb\{Z\}\[X\]/))) return premier(+m[1]);
    if (/^\$\\\{0\\\}\$ dans \$\\mathbb\{Z\}\$/.test(t) || /\\mathbb\{R\}\[X, Y\]/.test(t) || /^\$\(X - \d\)\$ dans \$\\mathbb\{Z\}/.test(t)) return false; // quotients Z, R[Y], Z
    const P = coefs(grab(t, /^\$\(([^)]*)\)\$/)[1]); if (P.length === 2) return true;
    if ((m = t.match(/mathbb\{F\}_\{(\d+)\}/))) return irreductible(P, +m[1]);
    return /mathbb\{R\}/.test(t) ? P[0] > 0 : !suite(-30, 30).some((x) => evalue(P, x) === 0); // une racine rationnelle d'un polynôme unitaire est entière
  }),
  'L3-ANN | Degré d\'une extension engendrée par des racines': (q) => {
    const l = grab(q.statement, /mathbb\{Q\}\((.*)\)\$/)[1], c = [...l.matchAll(/\\sqrt\{(\d+)\}/g)].map((m) => +m[1]), k = [...l.matchAll(/\\sqrt\[3\]\{(\d+)\}/g)].map((m) => +m[1]);
    const parties = (t) => t.reduce((s, x) => s.concat(s.map((y) => [...y, x])), [[]]), pr = (t) => t.reduce((a, b) => a * b, 1); // théorie de Kummer : 2^n divisé par le nombre de produits carrés, idem pour les cubes
    const carres = parties(c).filter((t) => Number.isInteger(Math.sqrt(pr(t)))).length, cubes = parties(k.concat(k)).filter((t) => Math.round(Math.cbrt(pr(t))) ** 3 === pr(t));
    const exposants = k.length ? suite(0, 3 ** k.length - 1).filter((n) => { const v = pr(k.map((x, i) => x ** (Math.floor(n / 3 ** i) % 3))); return Math.round(Math.cbrt(v)) ** 3 === v; }).length : 1;
    if (!cubes.length) throw new Error('impossible'); return 2 ** c.length / carres * 3 ** k.length / exposants;
  },
  'L3-ANN | Anneaux et corps : juger des affirmations': (q) => multi(q, [
    [/^Tout corps fini/, true], [/idéal premier non nul est maximal/, true], [/nombre fini d'éléments/, true], [/degré \$3\$/, true], [/^Un morphisme d'anneaux/, true], [/^Le groupe multiplicatif/, true],
    [/^Un polynôme de \$\\mathbb\{Q\}\[X\]\$ sans racine/, false], [/^Si \$A\$ est principal/, false], [/^Le corps \$\\mathbb\{F\}_9/, false], [/tout élément irréductible est premier/, false], [/^Si le critère/, false], [/^Tout sous-anneau/, false]]),
  'L3-ANN | Ordonner une preuve : un anneau intègre fini est un corps': (q) => ordre(q, [/^Soit \$a/, /^On étudie/, /^Cette application injective/, /^En particulier/]),
  'L3-ANN | Ordonner une preuve : un élément premier est irréductible': (q) => ordre(q, [/^On suppose/, /^Comme \$p\$ est premier/, /^On écrit donc/, /^On obtient/, /^Donc/]),
  'L3-ANN | Ordonner une preuve : un anneau euclidien est principal': (q) => ordre(q, [/^Les stathmes/, /^Soit \$a/, /^Le reste/, /^Si ce reste/, /^Donc/]),
  'L3-ANN | Ordonner une preuve : critère d\'Eisenstein': (q) => ordre(q, [/^On suppose/, /^On réduit/, /^Les seuls diviseurs/, /^Comme \$k/, /^Alors/]),
  'L3-ANN | Ordonner une preuve : le quotient par un irréductible est un corps': (q) => ordre(q, [/^\$p\$ n'est pas/, /^On considère/, /^\$p\$ est irréductible/, /^Donc \$d\$/, /^On passe/]),
  'L3-ANN | Ordonner une preuve : racine carrée de 2 et racine cubique de 2': (q) => ordre(q, [/^\$X\^3/, /^C'est donc/, /^Ce degré/, /^La multiplicativité/, /^C'est faux/]),
  'L3-ANN | Trouver l\'erreur : irréductibilité et quotients': (q) => ligneFausse(q, [[/X\^4 \+ X\^2 \+ 1/, /^Comme il n'a pas de racine/], [/X\^3 \+ 2X\^2 \+ 4X \+ 8/, /^Le critère d'Eisenstein s'applique/], [/2X\^3 \+ 3X\^2/, /^Par réduction/], [/sqrt\{8\}\)\$ sur/, /polynôme minimal de \$\\sqrt\{8\}\$ sur/], [/corps à \$9\$ éléments\.\n\n\*\*Ligne 1/, /^Ce corps est/], [/l'idéal \$I = \(X\)/, /donc il est maximal/]]),
  'L3-ANN | Ordre d\'un élément dans un corps fini': (q) => {
    const p = +grab(q.statement, /mathbb\{F\}_\{(\d+)\}/)[1], P = polynomeDe(q), g = coefs(grab(q.statement, /ordre de \$g = ([^$]*)\$/)[1], 'x'); if (!irreductible(P, p)) throw new Error('P est réductible');
    let t = reste(g, P, p), k = 1; while (t[0] !== 1 || t.slice(1).some((x) => x)) { t = reste(prodPoly(t, g), P, p); if (++k > 200) throw new Error('ordre'); } return k;
  },
  'L3-ANN | Polynôme minimal d\'une somme de racines carrées': (q) => { // seul couple d'entiers (p, q) qui annule alpha
    const [, b, s, a] = grab(q.statement, /\\sqrt\{(\d+)\} ([+-]) \\sqrt\{(\d+)\}/), x = Math.sqrt(b) + (s === '+' ? 1 : -1) * Math.sqrt(a), out = [];
    suite(-80, 80).forEach((p) => { const k = -(x ** 4 + p * x * x); if (Math.abs(k - Math.round(k)) < 1e-9 * Math.max(1, x ** 4) && Math.abs(k) < 1000) out.push([p, Math.round(k) + 0]); });
    return tuple(seul(out));
  },
  'L3-ANN | Restes chinois pour des polynômes': (q) => { // trois équations linéaires : valeur en a, partie réelle et partie imaginaire en i racine(m)
    const s = q.statement, l = coefs(grab(s, /division par \$(X [^$]*)\$ est \$/)[1]), R = +grab(s, /division par \$X [^$]*\$ est \$(-?\d+)\$/)[1], m = coefs(grab(s, /division par \$(X\^2[^$]*)\$ est/)[1])[0], [v, u] = coefs(grab(s, /division par \$X\^2[^$]*\$ est \$([^$]*)\$/)[1]), a = -l[0];
    return tuple(seul(suite(-5, 5).filter((k) => k * a * a + u * a + (v + k * m) === R).map((k) => [k, u, v + k * m])));
  },
  'L3-ANN | Quotient de l\'anneau des entiers de Gauss': (q) => { // réseau engendré par z et iz : indice, puis k tel que i - k soit un multiple de z
    const [a, b] = coefs(grab(q.statement, /z = ([^$]*)\$/)[1], 'i'); let N = 0; for (let x = 0; x < 2 * (a * a + b * b); x++) if (x && (x * a) % (a * a + b * b) === 0 && (x * b) % (a * a + b * b) === 0) { N = x; break; }
    return tuple([N, seul(suite(0, N - 1).filter((k) => ((b - k * a) % N === 0) && ((a + k * b) % N === 0)))]);
  }
};

// ---------------------------------------------------------------- L3-MET
const grille = suite(-9, 9).flatMap((x) => suite(-9, 9).map((y) => [x, y])).filter(([x, y]) => x || y);
/** Expression en x et y (valeurs absolues, max, min, racines) */
const fxy = (t) => fonction(t.replace(/\\left|\\right/g, ''), ['x', 'y']);
const estNorme = (N) => N(0, 0) === 0 && grille.every(([x, y]) => N(x, y) > 1e-9 && [2, -3].every((l) => proche(N(l * x, l * y), Math.abs(l) * N(x, y))))
  && grille.filter((_, i) => i % 7 === 0).every(([x, y]) => grille.every(([u, v]) => N(x + u, y + v) <= N(x, y) + N(u, v) + 1e-9));
const extremes = (f, a, b, n = 40000) => { let lo = Infinity, hi = -Infinity; for (let i = 0; i <= n; i++) { const v = f(a + (b - a) * i / n); lo = Math.min(lo, v); hi = Math.max(hi, v); } return [lo, hi]; };
const segmentE = (q) => nums(grab(q.statement, /mathcal\{C\}\(\[([^\]]*)\]/)[1]);
const trinome = (q) => { const c = coefs(grab(q.statement, /f\(t\) = ([^$]*)\$/)[1], 't'); return (t) => evalue(c, t); };
/** Forme linéaire écrite avec f(0), f(1) et une intégrale */
const arrondi = (x) => { const r = Math.round(x * 2) / 2; if (Math.abs(x - r) > 1e-3) throw new Error('valeur imprévue ' + x); return r; };
const MET = {
  'L3-MET | Reconnaître une norme sur le plan': (q) => multi(q, (t) => cache(t, () => estNorme(fxy(grab(t, /= (.*)\$$/)[1])))),
  'L3-MET | Rayon de la plus grande boule contenue dans un ouvert': (q) => {
    const b = nums(grab(q.statement, /U = ([^$]*)\$/)[1]), x = +grab(q.statement, /B\((-?\d+),/)[1], dans = (t) => [0, 2, 4].some((i) => b[i] < t && t < b[i + 1]);
    let r = 0; while (suite(1, 2 * r + 1).every((k) => dans(x + k / 2) && dans(x - k / 2)) && r < 50) r++; return r;
  },
  'L3-MET | Norme uniforme d\'un trinôme sur un segment': (q) => { const [a, b] = segmentE(q), f = trinome(q); return arrondi(Math.max(...extremes(f, a, b).map(Math.abs))); },
  'L3-MET | Reconnaître des ouverts et des fermés du plan': (q) => {
    const T = [[/ < \d/, 1, 0], [/xy > /, 1, 0], [/y > x\^2/, 1, 0], [/\\neq/, 1, 0], [/xy = /, 0, 1], [/\\le /, 0, 1], [/y \\ge x/, 0, 1], [/\\mathbb\{Z\}/, 0, 1], [/\\times \\\{0\\\}/, 0, 1], [/\{\]0 ; \d\]\}/, 0, 0], [/x > 0/, 0, 0], [/tfrac/, 0, 0], [/\\mathbb\{Q\}/, 0, 0]];
    return multi(q, T.map(([re, o, f]) => [re, !!(/\*\*ouvertes\*\*/.test(q.statement) ? o : f)]));
  },
  'L3-MET | Compter les points de la frontière': (q) => { // test numérique de part et d'autre de chaque entier
    const s = grab(q.statement, /A = ([^$]*)\$/)[1], I = [...s.matchAll(/([[\]])(-?\d+) ; (-?\d+)([[\]])/g)].map((m) => [m[1] === '[', +m[2], +m[3], m[4] === ']']), P = nums(grab(s, /\\\{(.*)\\\}/)[1]);
    const dans = (x) => P.includes(x) || I.some(([g, a, b, d]) => (x > a && x < b) || (x === a && g) || (x === b && d)); let f = 0, iso = 0;
    suite(-15, 30).forEach((x) => { const v = [x - 0.01, x, x + 0.01].map(dans); if (v.some((t) => t) && v.some((t) => !t)) f++; if (v[1] && !v[0] && !v[2]) iso++; });
    return tuple([f, iso]);
  },
  'L3-MET | Paramètre pour lequel on n\'a pas une norme': (q) => { // valeur de t pour laquelle N s'annule sur un vecteur non nul
    const s = grab(q.statement, /N_t\(x ; y\) = ([^$]*)\$/)[1], N = fonction(s, ['x', 'y', 't']), S = new Set();
    suite(-40, 40).forEach((k) => grille.forEach(([x, y]) => { if (Math.abs(N(x, y, k / 2)) < 1e-12) S.add(frac(k / 2)); })); return seul([...S]);
  },
  'L3-MET | Norme d\'une forme linéaire sur les fonctions continues': (q) => { // sup sur les valeurs +-1 en 0, en 1 et sur le reste de l'intervalle
    const s = grab(q.statement, /varphi\(f\) = ([^$]*)\$/)[1].replace(/\s/g, ''), k = (re) => { const m = s.match(re); return m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : +m[1]; }, c = [k(/([+-]?\d*)f\(0\)/), k(/([+-]?\d*)f\(1\)/), k(/([+-]?\d*)\\int/)];
    return Math.max(...[1, -1].flatMap((a) => [1, -1].flatMap((b) => [1, -1].map((e) => a * c[0] + b * c[1] + e * c[2]))));
  },
  'L3-MET | Norme d\'une forme linéaire donnée par une intégrale': (q) => { const c = coefs(grab(q.statement, /int_0\^\{\\,1\} \(([^)]*)\)f\(t\)/)[1], 't'), z = -c[0] / c[1], g = (t) => Math.abs(evalue(c, t)); return frac(simpson(g, 0, z, 20) + simpson(g, z, 1, 20)); },
  'L3-MET | Meilleures constantes entre deux normes': (q) => {
    const N = fxy(grab(q.statement, /N\(x ; y\) = ([^$]*)\$/)[1]); let lo = [Infinity], hi = 0;
    for (let i = 0; i <= 200000; i++) { const s = i / 200000, v = N(s, 1 - s); if (v < lo[0]) lo = [v]; hi = Math.max(hi, v); }
    for (let d = 1; d < 20; d++) for (let n = 1; n < 82; n++) if (Math.abs(n / d - lo[0]) < 5e-5) return `(${n}${d > 1 ? '/' + d : ''};${hi})`; throw new Error('constante');
  },
  'L3-MET | Une suite de bosses et plusieurs normes': (q) => {
    const ex = (s) => { const f = fonction(s.replace(/n\\sqrt\{n\}/, 'n*sqrt(n)').replace(/n/g, 'x').replace(/\\dfrac/g, '\\frac').replace(/sqrt\(x\)|\\sqrt\{x\}/g, 'x**0.5').replace(/fraxc/g, 'frac'), ['x']); return Math.log10(f(1e6) / f(1e3)) / 3; }; // exposant de n
    const [, h, w] = grab(q.statement, /h_n = ([^$]*)\$ et \$w_n = ([^$]*)\$/), a = ex(h), b = ex(w), n1 = a + b, n2 = 2 * a + b;
    return multi(q, [[/pour \$\\\|\\cdot\\\|_1\$/, n1 < -0.01], [/pour \$\\\|\\cdot\\\|_2\$/, n2 < -0.01], [/pour \$\\\|\\cdot\\\|_\\infty\$/, a < -0.01], [/est bornée/, n2 < 0.01], [/^Pour tout/, b < -0.01]]);
  },
  'L3-MET | Espaces métriques : juger des affirmations': (q) => multi(q, [
    [/^Une partie complète/, true], [/^Toute suite de Cauchy/, true], [/varnothing/, true], [/^Une application linéaire/, true], [/image réciproque d'un fermé/, true], [/^Une réunion quelconque d'ouverts/, true],
    [/^Une partie qui n'est pas ouverte/, false], [/x_\{n\+1\}/, false], [/^Une réunion quelconque de fermés/, false], [/^L'image d'un fermé/, false], [/^Deux normes/, false], [/homéomorphisme/, false]]),
  'L3-MET | Hypothèse manquante': (q) => choix(q, [
    [/partie fermée d'un espace/, /E\$ est complet/], [/^\*\*On sait :\*\* \$\(x_n\)\$/, /suite extraite/], [/est linéaire/, /^\$E\$ est de dimension finie/], [/f, g : E/, /dense/], [/famille d'ouverts/, /ensemble fini/], [/deux normes/, /dimension finie/], [/d\(x, A\) = 0/, /fermée/], [/est continue et \$\(x_n\)/, /uniformément/]]),
  'L3-MET | Ordonner une preuve : un fermé contient les limites de ses suites': (q) => ordre(q, [/^On raisonne/, /^Comme \$F\$/, /^Comme \$x_n/, /^Pour ces indices/]),
  'L3-MET | Ordonner une preuve : une suite de Cauchy qui a une valeur d\'adhérence converge': (q) => ordre(q, [/^La suite est/, /^On fixe/, /^L'indice/, /^On ajoute/]),
  'L3-MET | Ordonner une preuve : une partie complète est fermée': (q) => ordre(q, [/^Soit/, /^Cette suite/, /^Puisqu'elle/, /^La suite a donc/]),
  'L3-MET | Ordonner une preuve : une application linéaire continue en 0 est lipschitzienne': (q) => ordre(q, [/^La continuité/, /^Soit/, /^Par linéarité/, /^On applique/]),
  'L3-MET | Ordonner une preuve : un sous-espace vectoriel ouvert est l\'espace entier': (q) => ordre(q, [/^Le vecteur nul/, /^Soit/, /^Ce vecteur/, /^Or/]),
  'L3-MET | Ordonner une preuve : image réciproque d\'un ouvert et continuité': (q) => ordre(q, [/^La boule/, /^Par hypothèse/, /^Cet ouvert/, /^Pour \$x/]),
  'L3-MET | Ordonner une preuve : l\'espace des fonctions continues n\'est pas complet pour la norme 1': (q) => ordre(q, [/^Pour \$p/, /^Cette majoration/, /^Sur/, /^Le même/, /^Ces deux/]),
  'L3-MET | Trouver l\'erreur : topologie et normes': (q) => ligneFausse(q, [[/A = \[0 ; 1\[/, /^Comme \$A\$ n'est pas ouverte/], [/l'intersection \$I\$/, /^Une intersection/], [/sqrt\{n\}\$\./, /^Les termes/], [/f_n\(t\) = t\^n/, /^Les normes de/], [/varphi\(f\) = f\(0\)/, /^Une application linéaire continue/]]),
  'L3-MET | Distance d\'une fonction aux fonctions constantes': (q) => { // recherche du meilleur k par dichotomie sur une fonction convexe
    const [a, b] = segmentE(q), f = trinome(q), [lo, hi] = extremes(f, a, b), d = (k) => Math.max(Math.abs(lo - k), Math.abs(hi - k)); let u = -200, v = 200;
    for (let i = 0; i < 200; i++) { const x = u + (v - u) / 3, y = v - (v - u) / 3; if (d(x) < d(y)) v = y; else u = x; } return frac(arrondi(d(u)));
  },
  'L3-MET | Norme subordonnée entre deux normes différentes': (q) => { const A = matrices(q.statement)[0], g = suite(-4, 4).map((k) => k / 4); let M = 0; g.forEach((x) => g.forEach((y) => g.forEach((z) => { M = Math.max(M, A.reduce((s, l) => s + Math.abs(l[0] * x + l[1] * y + l[2] * z), 0)); }))); return M; },
  'L3-MET | Valeurs du paramètre qui donnent une norme euclidienne': (q) => { // positivité testée sur un tour complet de directions
    const f = fonction(grab(q.statement, /q_t\(x ; y\) = ([^$]*)\$/)[1].replace('2txy', '2*t*x*y'), ['x', 'y', 't']);
    return suite(-20, 20).filter((t) => suite(0, 3999).every((k) => f(Math.cos(k * Math.PI / 4000), Math.sin(k * Math.PI / 4000), t) > 1e-4)).length;
  }
};

// ---------------------------------------------------------------- L3-BAN
const integ = (f, a = 0, b = 1) => simpson(f, a, b, 2000);
const trouve = (re) => (q) => { const m = grab(q.statement, re)[1], c = coefs(m, 't'); return (t) => evalue(c, t); };
const systeme = (M, b) => { const d = M[0][0] * M[1][1] - M[0][1] * M[1][0]; return [(b[0] * M[1][1] - b[1] * M[0][1]) / d, (M[0][0] * b[1] - M[1][0] * b[0]) / d]; };
/** Matrice « 1/d (…) » : coefficients divisés */
const matriceDiv = (s) => { const d = +grab(s, /A = \\dfrac\{1\}\{(\d+)\}/)[1]; return matrices(s)[0].map((l) => l.map((x) => x / d)); };
const BAN = {
  'L3-BAN | Projeter un point sur un convexe fermé': (q) => {
    const s = q.statement, x = nums(grab(s, /x = \(([^)]*)\)/)[1]), pave = s.match(/C = \[([^\]]*)\] \\times \[([^\]]*)\]/); let best = [Infinity];
    if (pave) { const [a, b] = nums(pave[1]), [c, d] = nums(pave[2]); suite(a, b).forEach((u) => suite(c, d).forEach((v) => { const n = (x[0] - u) ** 2 + (x[1] - v) ** 2; if (n < best[0]) best = [n, u, v]; })); return tuple(best.slice(1)); }
    const o = nums(grab(s, /Omega\(([^)]*)\)/)[1]), R = +grab(s, /rayon \$(\d+)\$/)[1], f = (t) => Math.hypot(x[0] - o[0] - R * Math.cos(t), x[1] - o[1] - R * Math.sin(t)); // meilleur angle, par dichotomie
    let t0 = 0; for (let k = 0; k < 720; k++) if (f(k * Math.PI / 360) < f(t0)) t0 = k * Math.PI / 360;
    let a = t0 - 0.02, b = t0 + 0.02; const df = (t) => -(x[0] - o[0]) * -Math.sin(t) - (x[1] - o[1]) * Math.cos(t); for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (df(m) > 0) b = m; else a = m; }
    return fracs([o[0] + R * Math.cos(a), o[1] + R * Math.sin(a)]);
  },
  'L3-BAN | Identité du parallélogramme': (q) => { const [A, B, S] = ['\\\\\\|x\\\\\\|', '\\\\\\|y\\\\\\|', '\\\\\\|x \\+ y\\\\\\|'].map((r) => +grab(q.statement, new RegExp(r + '\\^2 = (\\d+)'))[1]), ps = (S - A - B) / 2; return A + B - 2 * ps; },
  'L3-BAN | Norme d\'une forme linéaire sur l\'espace des suites de carré sommable': (q) => { // sommes partielles
    const t = grab(q.statement, /\\sum_\{n=0\}\^\{\+\\infty\} (.*?)\\,x_n\$/)[1].replace(/ \\times /, ''), c = +(t.match(/^\d+/) || [1])[0], m = t.match(/frac\{(-?\d+)\}\{(\d+)/) || t.match(/-\\frac/), neg = /-\\d?frac/.test(t), k = t.match(/frac\{(-?\d+)\}\{(\d+)/);
    if (!m) throw new Error('raison'); const ra = (neg ? -1 : 1) * k[1] / k[2]; let s = 0; for (let n = 0; n < 200; n++) s += (c * ra ** n) ** 2; return frac(s);
  },
  'L3-BAN | Projeter une fonction sur les constantes': (q) => { const f = trouve(/f\(t\) = ([^$]*)\$/)(q), m = integ(f); return fracs([m, integ((t) => (f(t) - m) ** 2)]); },
  'L3-BAN | Une contraction pour une norme, pas pour l\'autre': (q) => { // maximum sur des vecteurs unitaires
    const A = matriceDiv(q.statement), im = (x, y) => A.map((l) => l[0] * x + l[1] * y); let k1 = 0, ki = 0;
    for (let i = -100; i <= 100; i++) { const s = i / 100; [1, -1].forEach((e) => { const a = im(s, e * (1 - Math.abs(s))); k1 = Math.max(k1, Math.abs(a[0]) + Math.abs(a[1])); [[s, e], [e, s]].forEach((v) => { ki = Math.max(ki, ...im(...v).map(Math.abs)); }); }); }
    return fracs([k1, ki]);
  },
  'L3-BAN | Vérifier les hypothèses du théorème du point fixe': (q) => multi(q, (t) => cache(t, () => {
    const [, ex, X] = grab(t, /^\$f\(x\) = (.*?)\$ sur \$X = (.*)\$$/), f = fonction(ex, ['x']), I = X.match(/^([[\]])(-?\d+) ; (\\?\+?\\?\w+)([[\]])$/), a = I ? +I[2] : -400, b = I && /^\d+$/.test(I[3]) ? +I[3] : 400;
    if (I && I[1] === ']') return false; // intervalle non fermé : espace non complet
    const n = 40000, h = (b - a) / n; let k = 0, ok = true;
    for (let i = 0; i < n; i++) { const x = a + i * h, y = x + h, u = f(x), v = f(y); k = Math.max(k, Math.abs(u - v) / h); if (I && (u < a - 1e-9 || (b < 400 && u > b + 1e-9) || v < a - 1e-9 || (b < 400 && v > b + 1e-9))) ok = false; }
    return ok && k < 0.99;
  })),
  'L3-BAN | Somme d\'une série de Neumann': (q) => { const A = matriceDiv(q.statement), v = matrices(q.statement)[1].map((l) => l[0]); let s = [0, 0], t = v; for (let n = 0; n < 4000; n++) { s = [s[0] + t[0], s[1] + t[1]]; t = A.map((l) => l[0] * t[0] + l[1] * t[1]); } return tuple(s.map((x) => { const r = Math.round(x); if (Math.abs(x - r) > 1e-6) throw new Error('somme ' + x); return r; })); },
  'L3-BAN | Paramètre rendant un opérateur intégral contractant': (q) => {
    const s = grab(q.statement, /\\int_0\^\{\\,1\} (.*?)f\(t\)/)[1].replace(/^\((.*)\)$/, '$1'), K = fonction(s, ['x', 't']); let M = 0; for (let i = 0; i <= 20; i++) M = Math.max(M, integ((t) => Math.abs(K(i / 20, t)))); return frac(1 / M);
  },
  'L3-BAN | Projeter un polynôme sur les fonctions affines': (q) => { const f = trouve(/f\(t\) = ([^$]*)\$/)(q); return fracs(systeme([[1 / 3, 1 / 2], [1 / 2, 1]], [integ((t) => t * f(t)), integ(f)])); }, // équations normales
  'L3-BAN | Choisir le théorème à utiliser': (q) => choix(q, [
    [/deux normes/, /application ouverte/], [/suite d'applications linéaires continues/, /Steinhaus/], [/base algébrique/, /Baire/], [/K\| \\le/, /Picard/], [/fonctions en escalier/, /prolongement/], [/forme linéaire continue/, /Riesz/],
    [/fonctions positives/, /projection/], [/matrice carrée/, /séries/], [/fonction dérivable/, /Baire/], [/deux solutions/, /Lipschitz/]]),
  'L3-BAN | Espaces complets : juger des affirmations': (q) => multi(q, [
    [/dimension finie d'un espace normé/, true], [/f \\circ f/, true], [/^Le dual/, true], [/\(F\^\\perp\)\^\\perp/, true], [/^Si \$\\sum/, true], [/^\$\\mathbb\{R\}\$ n'est pas/, true],
    [/^Tout sous-espace vectoriel d'un espace de Banach/, false], [/< \|x - y\|/, false], [/^\$\\mathcal\{C\}/, false], [/^Pour tout sous-espace/, false], [/^La norme/, false], [/^Une réunion/, false]]),
  'L3-BAN | Hypothèse manquante': (q) => choix(q, [
    [/est contractante, et/, /X\$ est complet/], [/partie dense de \$E\$/, /uniformément/], [/est un sous-espace vectoriel/, /F\$ est fermé/], [/distance minimale/, /convexe/], [/mathcal\{L\}_c/, /F\$ est complet/], [/suite d'applications/, /E\$ est complet/], [/suite de fermés/, /E\$ est complet/], [/forme linéaire sur/, /continue/]]),
  'L3-BAN | Ordonner une preuve : théorème du point fixe de Picard': (q) => ordre(q, [/^Par récurrence/, /^On additionne/, /^Ce majorant/, /^Comme \$X/, /^\$f\$ est continue/]),
  'L3-BAN | Ordonner une preuve : point fixe quand une itérée est contractante': (q) => ordre(q, [/^Le théorème/, /^On calcule/, /^Ainsi/, /^Il reste/, /^Donc/]),
  'L3-BAN | Ordonner une preuve : un sous-espace fermé d\'un espace de Banach est complet': (q) => ordre(q, [/^Soit/, /^C'est aussi/, /^\$E\$ est complet/, /^Cette limite/]),
  'L3-BAN | Ordonner une preuve : les fonctions continues sur un segment forment un espace complet': (q) => ordre(q, [/^Pour chaque/, /^Elle converge/, /^Soit/, /^Le rang/, /^Une limite/]),
  'L3-BAN | Ordonner une preuve : existence du projeté sur un convexe fermé': (q) => ordre(q, [/^Par définition/, /^On applique/, /^Dans cette/, /^Donc/, /^L'espace/]),
  'L3-BAN | Ordonner une preuve : une série absolument convergente converge': (q) => ordre(q, [/^Soit/, /^Cette somme/, /^Ce reste/, /^Puisque/]),
  'L3-BAN | Ordonner une preuve : théorème de représentation de Riesz': (q) => ordre(q, [/^\$N/, /^On a donc/, /^Pour/, /^Ce vecteur/, /^On obtient/]),
  'L3-BAN | Trouver l\'erreur : complétude et point fixe': (q) => ligneFausse(q, [[/f\(x\) = x \+/, /contractante sur/], [/dfrac\{x\}\{2\}\$ sur/, /bornée de/], [/fonctions polynomiales/, /^Un sous-espace d'un espace complet/], [/cercle unité/, /^D'après le théorème de projection/], [/E = \\mathbb\{Q\}/, /^D'après le théorème de Baire/], [/nombre fini de termes/, /oplus/]]),
  'L3-BAN | Résoudre une équation intégrale à noyau produit': (q) => { // itérées de Picard sur f(x) = c + s x
    const m = grab(q.statement, /f\(x\) = (-?\d+) ([+-]) (.*?)\\displaystyle\\int/), c = +m[1], l = (m[2] === '-' ? -1 : 1) * (m[3] ? num(m[3]) : 1); let s = 0; for (let i = 0; i < 300; i++) { const u = s; s = l * integ((t) => t * (c + u * t)); } return frac(s);
  },
  'L3-BAN | Distance au noyau d\'une forme linéaire': (q) => { // g - k y est dans le noyau pour un k ; on retrouve la distance par la norme de k y
    const y = trouve(/varphi\(f\) = \\displaystyle\\int_0\^\{\\,1\} \(?([^()]*?)\)?f\(t\)/)(q), g = trouve(/g\(t\) = ([^$]*)\$\.\n/)(q); let a = -100, b = 100; const phi = (k) => integ((t) => y(t) * (g(t) - k * y(t)));
    for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (phi(m) > 0) a = m; else b = m; } return frac(integ((t) => (a * y(t)) ** 2));
  },
  'L3-BAN | Première itérée contractante d\'un opérateur de Volterra': (q) => { // on applique p fois l'opérateur à la fonction 1 (coefficients), puis on évalue au bord
    const a = +grab(q.statement, /\[0 ; (\d+)\]/)[1], L = +(grab(q.statement, /= 1 \+ (\d*)\\displaystyle/)[1] || 1); let c = [1], p = 0; do { c = [0, ...c.map((x, i) => L * x / (i + 1))]; p++; } while (evalue(c, a) >= 1); return p;
  }
};

// ---------------------------------------------------------------- L3-CMP
/** Nombre de composantes connexes d'un nuage de points, deux points voisins étant reliés */
const amas = (P, seuil) => { const vu = P.map(() => false); let n = 0; P.forEach((_, i) => { if (vu[i]) return; n++; const f = [i]; vu[i] = true; while (f.length) { const k = f.pop(); P.forEach((q, j) => { if (!vu[j] && Math.hypot(q[0] - P[k][0], q[1] - P[k][1]) < seuil) { vu[j] = true; f.push(j); } }); } }); return n; };
const CMP = {
  'L3-CMP | Compter les valeurs d\'adhérence d\'une suite': (q) => { // valeurs approchées des termes de très grand rang
    const s = q.statement, m = s.match(/u_n = (\d+)(\\cos\\left\(\\dfrac\{(\d*)n\\pi\}\{(\d+)\}|e\^\{\\frac\{(\d+)ni\\pi\}\{(\d+)\})/), a = +m[1], k = m[6] ? +m[5] : +(m[3] || 1), d = +(m[6] || m[4]), S = new Set();
    for (let n = 0; n < 4 * d; n++) { const t = ((k * n) % (2 * d)) * Math.PI / d; S.add((a * Math.cos(t)).toFixed(6).replace('-0.000000', '0.000000') + (m[6] ? '|' + (a * Math.sin(t)).toFixed(6).replace('-0.000000', '0.000000') : '')); } return S.size;
  },
  'L3-CMP | Image d\'un segment par une fonction continue': (q) => { const c = coefs(grab(q.statement, /f\(x\) = ([^$]*)\$/)[1], 'x'), [a, b] = nums(grab(q.statement, /K = \[([^\]]*)\]/)[1]); return tuple(extremes((x) => evalue(c, x), a, b, 1000 * (b - a)).map((x) => Math.round(x))); },
  'L3-CMP | Extraire un sous-recouvrement fini le plus petit possible': (q) => { // toutes les sous-familles, testées sur les demi-entiers
    const N = +grab(q.statement, /K = \[0 ; (\d+)\]/)[1], I = [...q.statement.matchAll(/U_\d = \](-?\d+) ; (-?\d+)\[/g)].map((m) => [+m[1], +m[2]]), pts = suite(0, 2 * N).map((k) => k / 2); let best = 99;
    for (let s = 1; s < 1 << I.length; s++) { const J = I.filter((_, i) => s >> i & 1); if (J.length < best && pts.every((x) => J.some(([a, b]) => a < x && x < b))) best = J.length; } return best;
  },
  'L3-CMP | Composantes connexes du plan privé de cercles': (q) => { // remplissage d'une grille fine
    const C = [...q.statement.matchAll(/centre \((-?\d+) ; (-?\d+)\) et de rayon (\d+)/g)].map((m) => m.slice(1).map(Number)), h = 0.05, W = 281, H = 201, cote = new Int8Array(W * H), vu = new Uint8Array(W * H);
    for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) { const x = -7 + i * h + 0.0137, y = -5 + j * h + 0.0091; cote[i * H + j] = C.reduce((s, [a, b, r], k) => s + ((x - a) ** 2 + (y - b) ** 2 < r * r ? 1 << k : 0), 0); }
    let n = 0; for (let k = 0; k < W * H; k++) { if (vu[k]) continue; let taille = 0; const f = [k]; vu[k] = 1; while (f.length) { const c = f.pop(), i = Math.floor(c / H), j = c % H; taille++; [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].map(([u, v]) => [i + u, j + v]).forEach(([a, b]) => { const e = a * H + b; if (a >= 0 && a < W && b >= 0 && b < H && !vu[e] && cote[e] === cote[c]) { vu[e] = 1; f.push(e); } }); } if (taille > 12) n++; } return n; // moins de 12 cases : pointe aiguë d'une région voisine
  },
  'L3-CMP | Retirer un point pour distinguer des espaces': (q) => { // points de la figure, sans un voisinage de O
    const l = grab(q.statement, /aria-label="([^"]*)"/)[1], fin = [...grab(l, /vers les points (.*)\.$/)[1].matchAll(/\(([^;]*) ; ([^)]*)\)/g)].map((m) => [m[1], m[2]].map((x) => +x.replace(',', '.').replace('−', '-'))), P = suite(0, 179).map((k) => [5 * Math.cos(k * Math.PI / 90), 5 * Math.sin(k * Math.PI / 90)]);
    fin.forEach(([x, y]) => { const L = Math.hypot(x, y); for (let t = 0.8; t < L; t += 0.15) P.push([x * t / L, y * t / L]); P.push([x, y]); }); return amas(P, 0.2);
  },
  'L3-CMP | Reconnaître les parties compactes': (q) => multi(q, [
    [/\d*y\^2 \\le \d+\\\}/, true], [/\|x\| \+ \|y\| = /, true], [/\\cup \\\{0\\\}/, true], [/y \\ge 0/, true], [/x \\in \\mathbb\{Z\}/, true], [/x\^4 \+ y\^4 = /, true],
    [/mid xy = /, false], [/y\^2 < /, false], [/n \\ge 1\\right\\\}\$$/, false], [/mid x \\ge 0,\\ \d+x/, false], [/mathbb\{Q\}/, false], [/x\^2 - y\^2 = /, false]]),
  'L3-CMP | Uniformément continue ou non': (q) => multi(q, (t) => cache(t, () => { // module de continuité pour un écart de 0,0001
    const [, ex, I] = grab(t, /^\$f\(x\) = (.*?)\$ sur \$(.*)\$$/), f = fonction(ex, ['x']), a = /^\[1/.test(I) ? 1 : /^[[\]]0/.test(I) ? 0 : 0, b = /; 1\]/.test(I) ? 1 : 1e5, h = 1e-4; let w = 0;
    for (let k = 0; k <= 60000; k++) { const x = a + 1e-9 * (b * 1e9) ** (k / 60000) - (a ? 1e-9 : 0); if (x + h > b + h / 2) break; const d = Math.abs(f(x + h) - f(x)); if (Number.isFinite(d)) w = Math.max(w, d); }
    if (w > 0.05 && w < 0.3) throw new Error('module douteux ' + w); return w < 0.05;
  })),
  'L3-CMP | Compacts dans un espace de matrices': (q) => multi(q, [
    [/text\{O\}_n/, true], [/coefficients positifs/, true], [/det\(A\) = 0/, true], [/projections orthogonales/, true], [/valeurs propres/, true],
    [/text\{SL\}/, false], [/text\{GL\}/, false], [/nilpotentes/, false], [/A\^2 = I_n/, false], [/A \\neq 0/, false]]),
  'L3-CMP | Compact, connexe : juger des affirmations': (q) => multi(q, [
    [/^Une réunion finie/, true], [/^Une partie fermée/, true], [/continue et bijective/, true], [/f \\ge m/, true], [/dans \$\\mathbb\{Z\}\$ est constante/, true], [/partie finie est connexe/, true],
    [/^Toute partie fermée et bornée/, false], [/^L'image réciproque/, false], [/^L'intersection/, false], [/^Tout espace connexe/, false], [/^L'image d'un fermé/, false], [/fermés disjoints/, false]]),
  'L3-CMP | Hypothèse manquante': (q) => choix(q, [
    [/atteint son maximum/, /^\$E\$ est compact/], [/\$f\$ est uniformément/, /^\$E\$ est compact/], [/s'annule/, /connexe/], [/est une partie fermée et bornée/, /dimension finie/], [/homéomorphisme/, /^\$E\$ est compact/], [/connexe par arcs/, /ouverte/], [/bigcap/, /compacte/]]),
  'L3-CMP | Ordonner une preuve : l\'image continue d\'un compact est compacte': (q) => ordre(q, [/^Soit/, /^Cette suite/, /^\$f\$ est/, /^Cela/]),
  'L3-CMP | Ordonner une preuve : l\'image continue d\'un connexe est connexe': (q) => ordre(q, [/^Soit/, /^On la compose/, /^\$E\$ est/, /^Tout/]),
  'L3-CMP | Ordonner une preuve : une fonction continue sur un compact atteint son maximum': (q) => ordre(q, [/^Par définition/, /^On extrait/, /^Par continuité/, /^Cette même suite/, /^Par unicité/]),
  'L3-CMP | Ordonner une preuve : connexe par arcs entraîne connexe': (q) => ordre(q, [/^Soit/, /^Il existe/, /^La fonction/, /^On compare/]),
  'L3-CMP | Ordonner une preuve : théorème de Heine': (q) => ordre(q, [/^On suppose/, /^\$K\$ est/, /^Comme/, /^\$f\$ est/, /^Leur/]),
  'L3-CMP | Ordonner une preuve : l\'adhérence d\'un connexe est connexe': (q) => ordre(q, [/^Soit \$f/, /^Restreinte/, /^Soit maintenant/, /^Pour tout/, /^Cela/]),
  'L3-CMP | Ordonner une preuve : existence d\'un minimum sans compacité': (q) => ordre(q, [/^Par hypothèse/, /^Pour ce/, /^\$f\$ est/, /^Hors/, /^Dans/]),
  'L3-CMP | Ordonner une preuve : compacts emboîtés': (q) => ordre(q, [/^Pour chaque/, /^\$K_0/, /^On fixe/, /^\$K_p/, /^Comme/]),
  'L3-CMP | Trouver l\'erreur : compacité et connexité': (q) => ligneFausse(q, [[/boule unité fermée/, /donc une partie compacte/], [/f\(x\) = \\dfrac\{1\}\{x\}/, /Heine/], [/étudie \$A = /, /d\(A, B\)\$\.$/], [/e\^x/, /est compact, comme/], [/dfrac\{3\}\{2\}/, /valeurs intermédiaires/], [/veut démontrer que/, /Borel-Lebesgue/]]),
  'L3-CMP | Espaces homéomorphes ou non': (q) => multi(q, [
    [/^\$\]0 ; 1\[\$ et \$\\mathbb/, true], [/^\$\[0 ; 1\[\$ et \$\[0/, true], [/^Un cercle privé/, true], [/bord d'un carré/, true], [/disque ouvert/, true], [/couronne/, true],
    [/^\$\]0 ; 1\[\$ et \$\[0/, false], [/^Un cercle et \$/, false], [/^\$\\mathbb\{R\}\$ et/, false], [/^\$\[0 ; 1\[\$ et \$\]/, false], [/^\$\\mathbb\{R\} \\setminus/, false], [/deux cercles tangents/, false]]),
  'L3-CMP | Meilleures constantes d\'une équivalence de normes': (q) => { // minimum par trisection sur chaque côté (fonction convexe), maximum aux extrémités
    const N = fxy(grab(q.statement, /N\(x ; y\) = ([^$]*)\$/)[1]); let lo = Infinity, hi = 0;
    [(t) => N(1, t), (t) => N(t, 1)].forEach((f) => { let a = -1, b = 1; for (let i = 0; i < 200; i++) { const u = a + (b - a) / 3, v = b - (b - a) / 3; if (f(u) <= f(v)) b = v; else a = u; } lo = Math.min(lo, f((a + b) / 2)); hi = Math.max(hi, ...extremes(f, -1, 1, 200)); }); return fracs([lo, hi]);
  },
  'L3-CMP | Distance d\'un point à une parabole': (q) => { const c = +(grab(q.statement, /y = (\d*)x\^2/)[1] || 1), a = +grab(q.statement, /A = \(0 ; (\d+)\)/)[1], g = (u) => u + (c * u - a) ** 2; let lo = 0, hi = 40; for (let i = 0; i < 300; i++) { const u = lo + (hi - lo) / 3, v = hi - (hi - lo) / 3; if (g(u) <= g(v)) hi = v; else lo = u; } return frac(g(lo)); }
};

// ---------------------------------------------------------------- L3-GDF
const vectoriel = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const ps = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
/** Dérivée partielle numérique (exacte pour un polynôme de degré 2 au plus) */
const partielle = (f, p, i, h = 0.5) => (f(...p.map((x, j) => x + (i === j ? h : 0))) - f(...p.map((x, j) => x - (i === j ? h : 0)))) / (2 * h);
/** Fonctions P et Q d'une forme « (P)\,dx + (Q)\,dy » */
const formePQ = (s) => { const m = grab(s, /omega = \((.*?)\)\\,dx \+ \((.*?)\)\\,dy/); return [m[1], m[2]]; };
const f3 = (t) => fonction(t, ['x', 'y', 'z']);
const GDF = {
  'L3-GDF | Paramètre rendant une forme différentielle fermée': (q) => { // d(omega) est affine en alpha : deux essais suffisent, puis contrôle en un autre point
    const [P, Q] = formePQ(q.statement), p = fxy(P), rot = (al, x, y) => { const g = fxy(Q.replace(/\\alpha /, `(${al})*`)), h = 1e-3; return (g(x + h, y) - g(x - h, y) - p(x, y + h) + p(x, y - h)) / (2 * h); };
    const sol = (x, y) => { const a = rot(0, x, y), b = rot(1, x, y); return a / (a - b); }, u = sol(1.3, 0.7), v = sol(-0.6, 1.9); if (Math.abs(u - v) > 1e-3) throw new Error('alpha dépend du point'); const r = Math.round(u * 60) / 60; if (Math.abs(u - r) > 1e-3) throw new Error('alpha ' + u); return frac(r);
  },
  'L3-GDF | Vecteurs tangents à une surface de niveau': (q) => { // variation de f le long de p + tv : nulle au premier ordre
    const s = q.statement, f = f3(grab(s, /équation \$(.*?) = /)[1]), p = nums(grab(s, /p = \(([^)]*)\)/)[1]); return multi(q, (t) => { const v = nums(t.replace(/^\$v = /, '')); return Math.abs(f(...p.map((x, i) => x + v[i])) - f(...p.map((x, i) => x - v[i]))) < 1e-9; });
  },
  'L3-GDF | Longueur d\'une hélice': (q) => { // longueur d'une ligne brisée fine, extrapolée
    const s = q.statement, R = +grab(s, /\((\d+)\\cos/)[1], k = +(grab(s, /theta = (\d*)t/)[1] || 1), b = +grab(s, /z = (\d+)t/)[1], T = +grab(s, /\[0 ; (\d+)\\pi\]/)[1] * Math.PI, X = (t) => [R * Math.cos(k * t), R * Math.sin(k * t), b * t]; let L = 0; const n = 20000; for (let i = 0; i < n; i++) { const a = X(T * i / n), c = X(T * (i + 1) / n); L += Math.hypot(...a.map((x, j) => x - c[j])); } return Math.round(L / Math.PI);
  },
  'L3-GDF | Droite tangente à l\'intersection de deux surfaces': (q) => { const s = q.statement, m = grab(s, /équations \$(.*?) = -?\d+\$ et \$(.*?) = -?\d+\$/), f = f3(m[1]), g = f3(m[2]), p = nums(grab(s, /p = \(([^)]*)\)/)[1]), d = (h) => [0, 1, 2].map((i) => partielle(h, p, i)), A = d(f), B = d(g); return fracs(systeme([[A[1], A[2]], [B[1], B[2]]], [-A[0], -B[0]])); },
  'L3-GDF | Intégrer une forme exacte sur un chemin': (q) => { // intégrale curviligne calculée directement
    const s = q.statement, [P, Q] = formePQ(s).map((t) => fxy(t)), m = grab(s, /gamma\(t\) = \\left\((.*?) ; (.*?)\\right\)/), x = coefs(m[1], 't'), y = coefs(m[2], 't'), d = (c) => c.slice(1).map((v, i) => (v || 0) * (i + 1)); const v = integ((t) => { const a = evalue(x, t), b = evalue(y, t); return P(a, b) * evalue(d(x), t) + Q(a, b) * evalue(d(y), t); }); if (Math.abs(v - Math.round(v)) > 1e-6) throw new Error('intégrale ' + v); return Math.round(v);
  },
  'L3-GDF | Courbure de Gauss et courbure moyenne': (q) => { // valeurs propres de la matrice de Weingarten
    const m = [...q.statement.matchAll(/\) = \(([^)]*)\)/g)].map((x) => nums(x[1])), [E, F, H] = m[0], [L, M, N] = m[1], c1 = systeme([[E, F], [F, H]], [L, M]), c2 = systeme([[E, F], [F, H]], [M, N]), W = [[c1[0], c2[0]], [c1[1], c2[1]]], t = W[0][0] + W[1][1], d = Math.sqrt(Math.max(0, (W[0][0] - W[1][1]) ** 2 + 4 * W[0][1] * W[1][0])), k = [(t - d) / 2, (t + d) / 2]; return fracs([k[0] * k[1], (k[0] + k[1]) / 2]);
  },
  'L3-GDF | Intégrer sur le bord d\'un polygone orienté': (q) => { // somme des intégrales sur les côtés (formule du point milieu, exacte pour des coefficients affines)
    const P = [...grab(q.statement, /aria-label="([^"]*)"/)[1].matchAll(/[A-D]\((-?\d+) ; (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]), [A, B] = formePQ(q.statement).map((t) => fxy(t)); return frac(P.reduce((s, p, i) => { const r = P[(i + 1) % P.length], m = [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2]; return s + A(...m) * (r[0] - p[0]) + B(...m) * (r[1] - p[1]); }, 0));
  },
  'L3-GDF | Genre d\'une surface triangulée': (q) => { const [f] = nums(grab(q.statement, /en \$(\d+)\$ triangles/)[1]), [s] = nums(grab(q.statement, /a \$(\d+)\$ sommets/)[1]); return seul(suite(0, 50).filter((g) => 2 * s - f === 4 - 4 * g)); },
  'L3-GDF | Niveaux qui ne sont pas des sous-variétés': (q) => { const f = fxy(grab(q.statement, /f\(x, y\) = ([^$]*)\$/)[1]), c = new Set(), h = 1e-4; for (let x = -9; x <= 9; x += 0.5) for (let y = -9; y <= 9; y += 0.5) if (Math.abs(f(x + h, y) - f(x - h, y)) < 1e-9 && Math.abs(f(x, y + h) - f(x, y - h)) < 1e-9) c.add(f(x, y)); return tuple([...c].sort((a, b) => a - b)); },
  'L3-GDF | Extrema d\'une forme quadratique sur un cercle': (q) => { const f = fxy(grab(q.statement, /F\(x, y\) = ([^$]*)\$/)[1]), R = Math.sqrt(+grab(q.statement, /x\^2 \+ y\^2 = (\d+)/)[1]); return tuple(extremes((t) => f(R * Math.cos(t), R * Math.sin(t)), 0, Math.PI, 40000).map((x) => { const r = Math.round(x); if (Math.abs(x - r) > 1e-5) throw new Error('extremum ' + x); return r; })); },
  'L3-GDF | Trouver les points en selle de cheval': (q) => { // dérivées secondes numériques
    const f = fxy(grab(q.statement, /z = ([^$]*)\$/)[1]), h = 0.01; return multi(q, (t) => { const [x, y] = nums(t), xx = (f(x + h, y) - 2 * f(x, y) + f(x - h, y)) / h / h, yy = (f(x, y + h) - 2 * f(x, y) + f(x, y - h)) / h / h, xy = (f(x + h, y + h) - f(x + h, y - h) - f(x - h, y + h) + f(x - h, y - h)) / 4 / h / h; return xx * yy - xy * xy < 0; });
  },
  'L3-GDF | Courbures principales à l\'origine': (q) => { // courbure des sections normales dans toutes les directions
    const f = fxy(grab(q.statement, /z = ([^$]*)\$/)[1]); return tuple(extremes((t) => 2 * f(Math.cos(t), Math.sin(t)), 0, Math.PI, 40000).map((x) => { const r = Math.round(x); if (Math.abs(x - r) > 1e-5) throw new Error('courbure ' + x); return r; }));
  },
  'L3-GDF | Surfaces et formes : juger des affirmations': (q) => multi(q, [
    [/même courbure de Gauss/, true], [/disque ouvert/, true], [/colinéaire à \$x_0/, true], [/genre \$0\$/, true], [/chemin fermé/, true], [/remplace la normale/, true],
    [/sur un ouvert de/, false], [/même courbure moyenne/, false], [/n'est pas une sous-variété/, false], [/vérifie la condition de Lagrange/, false], [/contenue dans un plan/, false], [/carte plane/, false]]),
  'L3-GDF | Hypothèse manquante': (q) => choix(q, [
    [/sous-variété de dimension/, /surjective/], [/est exacte sur/, /étoilé/], [/a un minimum en/, /nabla g/], [/voisinage de \$a\$/, /est inversible/], [/est inversible pour tout/, /injective/], [/homéomorphe à une sphère/, /en tout point/], [/éventuellement à bord/, /sans bord/]]),
  'L3-GDF | Ordonner une preuve : l\'espace tangent est le noyau de la différentielle': (q) => ordre(q, [/^Soit/, /^On dérive/, /^Il reste/, /^Par le théorème/, /^Cet espace/]),
  'L3-GDF | Ordonner une preuve : intégrale d\'une forme exacte sur un chemin': (q) => ordre(q, [/^On pose/, /^Cette fonction/, /^On reconnaît/, /^Cette dernière/]),
  'L3-GDF | Ordonner une preuve : une forme exacte du plan est fermée': (q) => ordre(q, [/^Par définition/, /^Comme/, /^On peut/, /^Cette égalité/]),
  'L3-GDF | Ordonner une preuve : le groupe spécial linéaire est une sous-variété': (q) => ordre(q, [/^On pose/, /^Soit/, /^On choisit/, /^On dérive/, /^Donc/]),
  'L3-GDF | Ordonner une preuve : multiplicateurs de Lagrange': (q) => ordre(q, [/^Comme/, /^Soit/, /^Le long/, /^On calcule/, /^Donc/]),
  'L3-GDF | Ordonner une preuve : une surface compacte a un point où la courbure est strictement positive': (q) => ordre(q, [/^\$S\$/, /^Soit/, /^L'égalité/, /^L'inégalité/, /^Ce produit/]),
  'L3-GDF | Ordonner une preuve : une matrice symétrique réelle a une valeur propre réelle': (q) => ordre(q, [/^On considère/, /^La contrainte/, /^Il existe/, /^Or/, /^Comme/]),
  'L3-GDF | Ordonner une preuve : une forme fermée qui n\'est pas exacte': (q) => ordre(q, [/^On raisonne/, /^Alors/, /^On teste/, /^Sur ce/, /^Or/]),
  'L3-GDF | Trouver l\'erreur : sous-variétés, formes et courbures': (q) => ligneFausse(q, [[/omega = /, /Poincaré/], [/le cône/, /ne s'annule en aucun point/], [/x\^3/, /extremum local/], [/un cylindre/, /Egregium/], [/un tore/, /en tout point de \$T/], [/courbures de la sphère/, /leur somme/]]),
  'L3-GDF | Courbure calculée avec la première forme seulement': (q) => { // formule du cours, dérivées par différences exactes sur des polynômes de degré 3
    const c = coefs(grab(q.statement, /g\(u\) = ([^$]*)\$/)[1], 'u'), u = +grab(q.statement, /u = (\d+)\$/)[1], g = (x) => evalue(c, x); return frac(-(g(u + 1) - 2 * g(u) + g(u - 1)) / g(u));
  },
  'L3-GDF | Courbure de Gauss en un point non critique': (q) => { // deux formes fondamentales calculées avec le paramétrage
    const f = fxy(grab(q.statement, /f\(x, y\) = ([^$]*)\$/)[1]), [x, y] = nums(grab(q.statement, /\(x ; y\) = \(([^)]*)\)/)[1]), X = (u, v) => [u, v, f(u, v)], c = (l) => [0, 1, 2].map((i) => l.reduce((s, [k, p]) => s + k * p[i], 0)), h = 1;
    const Xu = c([[0.5, X(x + h, y)], [-0.5, X(x - h, y)]]), Xv = c([[0.5, X(x, y + h)], [-0.5, X(x, y - h)]]), uu = c([[1, X(x + h, y)], [-2, X(x, y)], [1, X(x - h, y)]]), vv = c([[1, X(x, y + h)], [-2, X(x, y)], [1, X(x, y - h)]]), uv = c([[0.25, X(x + h, y + h)], [-0.25, X(x + h, y - h)], [-0.25, X(x - h, y + h)], [0.25, X(x - h, y - h)]]);
    const n = vectoriel(Xu, Xv), n2 = ps(n, n), EG = ps(Xu, Xu) * ps(Xv, Xv) - ps(Xu, Xv) ** 2; return frac((ps(uu, n) * ps(vv, n) - ps(uv, n) ** 2) / n2 / EG);
  },
  'L3-GDF | Maximum d\'un produit sous contrainte': (q) => { // trisections emboîtées
    const m = grab(q.statement, /et \$(\d*)x \+ (\d*)y \+ (\d*)z = (\d+)\$/), [a, b, c] = [1, 2, 3].map((i) => +(m[i] || 1)), S = +m[4]; const tri = (f, lo, hi) => { for (let i = 0; i < 90; i++) { const u = lo + (hi - lo) / 3, v = hi - (hi - lo) / 3; if (f(u) < f(v)) lo = u; else hi = v; } return f((lo + hi) / 2); };
    return frac(tri((x) => tri((y) => x * y * (S - a * x - b * y) / c, 0, (S - a * x) / b), 0, S / a));
  }
};

// ---------------------------------------------------------------- L3-PRF
/** Étape reconnue par son texte, et non par son numéro */
const etapeQui = (q, table) => {
  const s = q.statement, t = table.filter(([a, b]) => a.test(s) && b.test(grab(s, /le fait suivant : ([\s\S]*?) \?\*\*/)[1])); if (t.length !== 1) throw new Error(`fait reconnu ${t.length} fois`);
  const hit = [...s.matchAll(/\*\*Étape (\d)\.\*\* ([^\n]*)/g)].filter((m) => t[0][2].test(m[2])); if (hit.length !== 1) throw new Error(`étape reconnue ${hit.length} fois`); return hit[0][1];
};
const DOMI = /Convergence dominée/, BAI = /Théorème de Baire\./, BST = /Théorème de Banach/, INVL = /Inversion locale/, SYL = /Existence d'un/;
const PRF = {
  'L3-PRF | À quelle étape sert l\'hypothèse': (q) => etapeQui(q, [
    [DOMI, /intégrale finie/, /^On soustrait/], [DOMI, /sont positives/, /lemme de Fatou/],
    [BAI, /complet/, /converge donc/], [BAI, /dense/, /U_0/], [BAI, /fermées/, /limite de points/], [BAI, /rayons/, /2r_n/],
    [BST, /complet/, /Baire/], [BST, /continue/, /donc un fermé/], [BST, /bornée en chaque/, /^Tout/], [BST, /linéaire/, /x_0 \+/],
    [INVL, /continue en/, /^Il existe/], [INVL, /text\{Id\}/, /^On pose/], [INVL, /\\\|y/, /elle-même/], [INVL, /convexe/, /accroissements/], [INVL, /complète/, /Picard/],
    [SYL, /ne divise pas/, /^L'une des orbites/], [SYL, /simplifier/, /injective/], [SYL, /mathcal/, /est premier avec/]]),
  'L3-PRF | Retrouver l\'idée d\'une démonstration': (q) => choix(q, [
    [/convergence dominée/, /2g - /], [/théorème de Baire\./, /Emboîter/], [/théorème de Banach-Steinhaus/, /aux fermés/], [/bijective près/, /point fixe/], [/a un sous-groupe/, /ses parties/], [/sont conjugués/, /ensemble \$G\/P/], [/est congru à/, /par conjugaison/], [/ne divise pas/, /exposants/], [/limite simple/, /suite des normes/]]),
  'L3-PRF | Ordonner une preuve : corollaire du théorème de Baire': (q) => ordre(q, [/^On suppose/, /^Chaque/, /^On applique/, /^Ce point/]),
  'L3-PRF | Ordonner une preuve : une limite simple d\'applications linéaires continues': (q) => ordre(q, [/^On fixe/, /^Cela/, /^Avec ce/, /^On fait tendre/, /^Comme/]),
  'L3-PRF | Ordonner une preuve : un p-Sylow unique est distingué': (q) => ordre(q, [/^Soit/, /^La conjugaison/, /^Par ce calcul/, /^Il n'y en a/]),
  'L3-PRF | Ordonner une preuve : la réciproque locale est lipschitzienne': (q) => ordre(q, [/^Pour/, /^On prend/, /^On retranche/, /^On choisit/]),
  'L3-PRF | Reconnaître une domination correcte': (q) => multi(q, [
    [/cos\(nx\)e/, true], [/= x\^n\$/, true], [/n\\sin\(x\/n\)/, true], [/1 \+ nx\^2/, true], [/sqrt/, true], [/x\^2\/n/, true],
    [/cos\(nx\)\}\{x\}/, false], [/nx\^n/, false], [/e\^\{-nx\}/, false], [/mathbf/, false], [/sin\(nx\)\}\{x\}/, false], [/\\right\)\^n/, false]]),
  'L3-PRF | Refaire la preuve de l\'inversion locale avec un autre rapport': (q) => { // cas extrême en dimension 1 : f(x) = (1 - k)x, où les constantes sont atteintes
    const k = num(grab(q.statement, /\\\| \\le (.*?)\$ pour/)[1]), R = +grab(q.statement, /B_f\(0, (\d+)\)/)[1], f = (x) => x - k * x; return fracs([f(R), (R - 0) / (f(R) - f(0))]);
  },
  'L3-PRF | Suivre la constante dans la preuve de Banach-Steinhaus': (q) => { // plus grande pente d'une droite qui vaut -m au centre et n au bord
    const m = q.statement.match(/\\le (\d+)\$/g).map((s) => +s.match(/\d+/)[0]), rho = num(grab(q.statement, /rho = (.*?)\$/)[1]), g = (t) => -m[1] + (m[0] + m[1]) * t / rho; return frac(g(1) - g(0));
  },
  'L3-PRF | Contrôler les boules emboîtées de la preuve de Baire': (q) => { const m = grab(q.statement, /r_n = \\dfrac\{(\d+)\}\{(\d+)\^n\}/), e = 1 / +grab(q.statement, /\\dfrac\{1\}\{([\d\\,]+)\}/)[1].replace(/\\,/g, ''); let n = 0, r = +m[1]; while (2 * r > e * (1 + 1e-12)) { r /= +m[2]; n++; } return n; },
  'L3-PRF | Adapter le lemme arithmétique de Sylow': (q) => { // formule de Legendre
    const [, n, k] = grab(q.statement, /dbinom\{(\d+)\}\{(\d+)\}/).map(Number), p = +grab(q.statement, /v_\{(\d+)\}\(N\)/)[1], v = (x) => { let s = 0; for (let y = Math.floor(x / p); y; y = Math.floor(y / p)) s += y; return s; }; return v(n) - v(k) - v(n - k);
  },
  'L3-PRF | Choisir le contre-exemple': (q) => choix(q, [
    [/en tout point de \$\[0 ; 1\]/, /égale à \$n\$/], [/\|f_n\| \\le 1/, /\[n ; n\+1\]/], [/^[\s\S]*Dans tout espace métrique,/, /q_0/], [/famille d'applications/, /T_n\(P\) = na_n/], [/df\$ est inversible en tout/, /cos y/], [/f'\(0\)/, /sin/], [/divise l'ordre/, /d = 6\$$/], [/intersection quelconque/, /x \\in \\mathbb\{R\}/]].map(([a, b]) => (/divise/.test(a) ? [a, /mathfrak\{A\}_4\$ et \$d = 6/] : [a, b]))),
  'L3-PRF | Modifier une preuve : ce qui reste vrai': (q) => multi(q, [
    [/n \+ 1/, true], [/\{9\}\{10\}/, true], [/à partir d'un certain rang/, true], [/n'a pas besoin/, true], [/s'adapte/, true], [/au plus \$p/, true],
    [/g_n/, false], [/au lieu de \$E/, false], [/n'importe quelle/, false], [/inutile/, false], [/plusieurs valeurs/, false], [/boules ouvertes/, false]]),
  'L3-PRF | Trouver l\'erreur : grands théorèmes de L3': (q) => ligneFausse(q, [
    [/^Sur \$\]0/, /domination est donc vérifiée/], [/n\+1\]\}/, /intégrable sur/], [/n'est pas complet\.\n/, /Baire/], [/T_n\(P\)/, /Banach-Steinhaus/], [/ordre \$12/, /^On en déduit/], [/ordre \$36/, /neutre en commun/], [/étudiant pose/, /Pour tout \$y/], [/\*\*ouvertes/, /donc \$x \\in B\(/],
    [/de cardinal/, /^\$\d+\$ divise/], [/suite d'ouverts denses/, /^Le complémentaire \$F_n/], [/réciproque éventuelle/, /donc \$g\$ est de classe/], [/espace de Hilbert/, /Banach-Steinhaus/], [/n\^2xe/, /cela suffit/], [/e\^x\\cos/, /inversion locale/],
    [/étudiante étudie un groupe/, /produit direct/], [/\\setminus D\$/, /ne l'est pas/], [/\[0 ; n\]\}/, /Pour la même raison/], [/suite d'applications linéaires/, /T_n - T/]]),
  'L3-PRF | Ordonner une preuve : deux Sylow sont conjugués': (q) => ordre(q, [/^On fait agir/, /^\$Q\$/, /^Comme/, /^Pour tout/, /^Les deux/]),
  'L3-PRF | Ordonner une preuve : le nombre de Sylow est congru à un': (q) => ordre(q, [/^On choisit/, /^\$P\$/, /^Soit donc/, /^Dans ce/, /^Or/]),
  'L3-PRF | Ordonner une preuve : lemme arithmétique de Sylow': (q) => ordre(q, [/^On écrit/, /^On met/, /^Dans les/, /^Cette/, /^Dans chacun/]),
  'L3-PRF | Ordonner une preuve : un groupe d\'ordre 30 n\'est pas simple': (q) => ordre(q, [/^Les théorèmes/, /^Si/, /^Dans ce/, /^Cela/, /^Donc/]),
  'L3-PRF | Ordonner une preuve : convergence dominée, variante avec deux inégalités': (q) => ordre(q, [/^La domination/, /^Le lemme/, /^Comme/, /^On recommence/, /^En réunissant/]),
  'L3-PRF | Ordonner une preuve : théorème de convergence dominée': (q) => ordre(q, [/^En passant/, /^On a donc/, /^Comme/, /^\$\\int/, /^Ces/]),
  'L3-PRF | Ordonner une preuve : théorème de Baire': (q) => ordre(q, [/^\$U_0/, /^On continue/, /^Ces boules/, /^\$E\$/, /^Chaque/]),
  'L3-PRF | Ordonner une preuve : théorème de Banach-Steinhaus': (q) => ordre(q, [/^Pour/, /^Par hypothèse/, /^\$E\$/, /^Soit/, /^On divise/]),
  'L3-PRF | Ordonner une preuve : inversion locale, existence et unicité': (q) => ordre(q, [/^On pose/, /^La différentielle/, /^Cette boule/, /^On en déduit/, /^La boule fermée/]),
  'L3-PRF | Ordonner une preuve : existence d\'un p-Sylow': (q) => ordre(q, [/^On fait agir/, /^Les orbites/, /^Soit/, /^D'autre part/, /^Des deux/]),
  'L3-PRF | Ordonner une preuve : différentiabilité de la réciproque locale': (q) => ordre(q, [/^Pour/, /^On écrit/, /^On applique/, /^Comme/, /^On obtient/]),
  'L3-PRF | Compter les éléments pour une preuve de non-simplicité': (q) => { // balayage de tous les entiers congrus à 1
    const n = +grab(q.statement, /d'ordre \$(\d+) = /)[1], P = [...grab(q.statement, /l'absurde, que ([^.]*)\./)[1].matchAll(/n_\{(\d+)\}/g)].map((m) => +m[1]); return P.reduce((s, p) => { const k = suite(2, n).find((d) => (n / p) % d === 0 && d % p === 1); return s + k * p - k; }, 0);
  }
};

module.exports = Object.assign({}, GRP1, GRP2, ANN, MET, BAN, CMP, GDF, PRF);
